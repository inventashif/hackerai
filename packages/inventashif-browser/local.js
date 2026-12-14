// Only called directly by buttons in the extension's own UI.
export const LIMIT = 16000;
export function minimize(text, privacy = "private") {
  let safe = text
    .replace(
      /-----BEGIN [^-]*PRIVATE KEY-----[\s\S]*?(?:-----END [^-]*PRIVATE KEY-----|$)/gi,
      "[private key removed]",
    )
    .replace(
      /(?:^|\n)\s*(?:set-cookie|cookie|authorization|proxy-authorization)\s*:[^\n]*/gi,
      "\n[credentials removed]",
    )
    .replace(
      /\b(?:bearer\s+\S+|sk-[a-z0-9_-]{12,}|eyJ[\w-]+\.[\w-]+\.[\w-]*)/gi,
      "[token removed]",
    )
    .replace(
      /["']?(?:password|passwd|api[-_]?key|access[-_]?token|refresh[-_]?token|client[-_]?secret|session[-_]?id)["']?\s*[:=]\s*[^\r\n]*/gi,
      "[secret removed]",
    )
    .replace(
      /https?:\/\/[^\s?#]+[?#]\S+/gi,
      (url) => url.split(/[?#]/)[0] + " [parameters removed]",
    );
  if (privacy !== "standard")
    safe = safe
      .replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, "[email]")
      .replace(/\b(?:\d[ -]?){10,18}\b/g, "[number]");
  return safe;
}

async function activeTab(id) {
  const tab = id
    ? await chrome.tabs.get(id)
    : (await chrome.tabs.query({ active: true, currentWindow: true }))[0];
  if (
    !tab?.id ||
    !tab.url?.startsWith("https://") ||
    tab.incognito ||
    new URL(tab.url).origin === "https://app.inventashif.tech"
  )
    throw Error(
      "Choose an HTTPS page outside Inventashif and click the extension icon there.",
    );
  return tab;
}

// Run the read-only page helper in a specific tab. The helper refuses form
// values, hidden content and page-defined code.
export async function readTab(tabId, kind, query = "") {
  const tab = await activeTab(tabId);
  const [frame] = await chrome.scripting
    .executeScript({
      target: { tabId: tab.id },
      func: readPage,
      args: [kind, query, LIMIT, tab.url],
    })
    .catch(() => {
      throw Error("Click the Inventashif icon on this page to grant access.");
    });
  if (!frame?.result)
    throw Error(
      kind === "find"
        ? "No visible match."
        : "No readable text. Select text on the page and try again.",
    );
  return frame.result;
}

// This function runs in Chrome's isolated world. No page-defined code,
// form values, hidden attributes, links or page HTML cross the boundary.
function readPage(kind, query, limit, expected) {
  if (location.href !== expected || document.visibilityState !== "visible")
    return null;
  const omit =
    "script,style,noscript,input,select,option,textarea,button,iframe,[hidden],[inert],[aria-hidden=true],[contenteditable],[role=textbox]";
  if (kind === "structure") {
    const description = ["Page structure"];
    for (const tag of [
      "main",
      "nav",
      "h1",
      "h2",
      "h3",
      "section",
      "article",
      "img",
      "table",
      "form",
      "button",
      "a",
    ]) {
      description.push(tag + " · " + document.getElementsByTagName(tag).length);
    }
    description.push(
      "Images missing alt text · " +
        document.querySelectorAll("img:not([alt])").length,
    );
    return description.join("\n");
  }
  const range =
    kind === "selection" && window.getSelection()?.rangeCount
      ? window.getSelection().getRangeAt(0)
      : null;
  if (kind === "selection" && (!range || range.collapsed)) return "";
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let out = "",
    node,
    visited = 0;
  while (
    (node = walker.nextNode()) &&
    visited++ < 40000 &&
    out.length < limit
  ) {
    if (range && !range.intersectsNode(node)) continue;
    const el = node.parentElement;
    if (
      !el ||
      el.closest(omit) ||
      !node.data.trim() ||
      !el.getClientRects().length ||
      getComputedStyle(el).visibility !== "visible"
    )
      continue;
    if (kind === "find") {
      const start = node.data.toLowerCase().indexOf(query.toLowerCase());
      if (start < 0) continue;
      const hit = document.createRange();
      hit.setStart(node, start);
      hit.setEnd(node, Math.min(start + query.length, node.length));
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(hit);
      el.scrollIntoView({ block: "center" });
      return "Found";
    }
    const fragment = node.data
      .slice(
        node === range?.startContainer ? range.startOffset : 0,
        node === range?.endContainer ? range.endOffset : undefined,
      )
      .trim();
    if (fragment) out += fragment + "\n";
  }
  return out.slice(0, limit).trim();
}

export async function fromPage(kind, query = "") {
  return readTab(undefined, kind, query);
}

async function recognize(image) {
  if (!globalThis.Tesseract)
    await new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.onload = resolve;
      script.onerror = () => reject(Error("OCR could not load."));
      script.src = "ocr/tesseract.min.js";
      document.head.append(script);
    });
  const base = chrome.runtime.getURL("ocr/");
  const worker = await globalThis.Tesseract.createWorker("eng", 1, {
    workerPath: base + "worker.min.js",
    corePath: base + "tesseract-core-lstm.wasm.js",
    langPath: base,
    workerBlobURL: false,
    cacheMethod: "none",
  });
  try {
    const { data } = await worker.recognize(image);
    return data.text.trim().slice(0, LIMIT);
  } finally {
    await worker.terminate();
  }
}

export async function screenText() {
  const tab = await activeTab();
  const image = await chrome.tabs.captureVisibleTab(tab.windowId, {
    format: "png",
  });
  const after = await activeTab();
  if (after.id !== tab.id || after.url !== tab.url)
    throw Error("The tab changed. Try again.");
  return recognize(image);
}

// Read only the Word document body. Embedded files, external references,
// comments and macros are never opened. Bound decompression before parsing XML.
async function wordText(file) {
  const zip = await globalThis.JSZip.loadAsync(await file.arrayBuffer());
  const body = zip.file("word/document.xml");
  if (!body) throw Error("Missing document body");
  const bytes = await new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    const stream = body.internalStream("uint8array");
    stream
      .on("data", (chunk) => {
        size += chunk.length;
        if (size > 8 * 1024 * 1024) {
          stream.pause();
          reject(Error("Expanded file is too large"));
          return;
        }
        chunks.push(chunk);
      })
      .on("error", reject)
      .on("end", () => resolve(new Blob(chunks)))
      .resume();
  });
  const xml = await bytes.text();
  if (/<!DOCTYPE|<!ENTITY/i.test(xml)) throw Error("Unsupported XML");
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  if (
    doc.documentElement.localName !== "document" ||
    doc.querySelector("parsererror")
  )
    throw Error("Invalid document");
  const walker = doc.createTreeWalker(doc, NodeFilter.SHOW_ELEMENT);
  const ns = doc.documentElement.namespaceURI;
  let text = "",
    el,
    visited = 0;
  while ((el = walker.nextNode()) && text.length < LIMIT) {
    if (++visited > 250000) throw Error("Too many elements");
    if (el.namespaceURI !== ns) continue;
    switch (el.localName) {
      case "p":
      case "br":
      case "cr":
        text += "\n";
        break;
      case "tab":
        text += "\t";
        break;
      case "t":
        text += el.textContent;
        break;
    }
  }
  return text.trim();
}

async function pdfText(file) {
  const { getDocument } = await import("./pdf.mjs");
  const loading = getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
    isEvalSupported: false,
    disableFontFace: true,
  });
  try {
    const pdf = await loading.promise;
    let text = "",
      count = 0,
      empty = 0;
    while (count < Math.min(40, pdf.numPages) && text.length < LIMIT) {
      const page = await pdf.getPage(++count);
      try {
        const { items } = await page.getTextContent();
        const content = items
          .map((item) =>
            item.str ? item.str + (item.hasEOL ? "\n" : " ") : "",
          )
          .join("")
          .trim();
        if (!content) empty++;
        else text += (text ? "\n\n" : "") + content;
      } finally {
        page.cleanup();
      }
    }
    return {
      text,
      notice:
        `Read ${count} of ${pdf.numPages} pages.` +
        (empty ? ` ${empty} had no extractable text.` : ""),
    };
  } finally {
    await loading.destroy();
  }
}

export async function fileText(file) {
  if (file.size > 8 * 1024 * 1024) throw Error("Select a file up to 8 MB.");
  const ext = file.name.toLowerCase().split(".").pop();
  if (["png", "jpg", "jpeg", "webp"].includes(ext)) {
    try {
      const bitmap = await createImageBitmap(file);
      bitmap.close();
      return await recognize(file);
    } catch {
      throw Error("Could not read this image. Try a smaller PNG or JPEG.");
    }
  }
  if (ext === "pdf" || ext === "docx") {
    let result;
    try {
      result =
        ext === "pdf"
          ? await pdfText(file)
          : { text: await wordText(file), notice: "Word document body only." };
    } catch {
      throw Error(
        "Could not read this " +
          ext.toUpperCase() +
          ". Try a smaller, unlocked copy.",
      );
    }
    if (!result.text.trim())
      throw Error(
        "No readable text. For scans, open a page and use Screen OCR.",
      );
    return result;
  }
  if (!["txt", "json", "jsonl", "csv", "tsv", "md", "log"].includes(ext))
    throw Error("Choose a PDF, DOCX, text, Markdown, CSV, JSON or image file.");
  return (await file.text()).slice(0, LIMIT);
}
