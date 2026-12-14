// Run after pnpm browser:build. No account, storage service or model is used.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import JSZip from "jszip";
import { readFile } from "node:fs/promises";

const bundle = await JSZip.loadAsync(
  await readFile(new URL("../public/inventashif-browser.zip", import.meta.url)),
);
const browser = await chromium.launch({ channel: "chromium" });
try {
  const page = await browser.newPage({ viewport: { width: 350, height: 700 } });
  page.setDefaultTimeout(5000);
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    const file = bundle.file(url.pathname.slice(1));
    if (url.origin !== "https://panel.test" || !file) return route.abort();
    const ext = file.name.split(".").pop();
    await route.fulfill({
      body: await file.async("nodebuffer"),
      contentType: {
        js: "text/javascript",
        html: "text/html",
        css: "text/css",
        svg: "image/svg+xml",
      }[ext],
    });
  });
  await page.addInitScript(() => {
    const port = {
      onDisconnect: { addListener() {} },
      onMessage: {
        addListener(handler) {
          window.deliver = handler;
        },
      },
      postMessage(message) {
        if (message.type === "check") window.checked = message.chatId;
        if (message.type === "submit") window.outbox.push(message);
      },
    };
    window.outbox = [];
    window.chrome.runtime = { connect: () => port };
    window.chrome.storage = {
      local: { get: async () => ({}), set: async () => {} },
    };
  });
  await page.goto("https://panel.test/panel.html");
  await page.locator("#settings").click();
  const mode = page.locator("#mode");
  assert(await mode.isDisabled());
  const connect = async (chatId) =>
    page.evaluate((id) => {
      window.deliver({
        type: "connected",
        chatId: id,
        expires: Date.now() + 50000,
      });
      window.deliver({
        type: "state",
        chatId: id,
        model: "Test",
        messages: [],
        status: "ready",
      });
    }, chatId);
  await connect("one");
  await page.fill("#input", "hi do you have access to browser");
  await page.click("#send");
  assert.equal(await page.evaluate(() => window.checked), "one");
  assert.match(await page.textContent("#status"), /Checking Chrome/);
  await connect("one");
  assert.match(await page.textContent("#status"), /Chrome verified this chat/);
  await page.fill("#input", "open example.org in my browser");
  await page.click("#send");
  assert.equal(await page.textContent("#address"), "https://example.org/");
  assert.equal(
    await page.getAttribute("#destination", "href"),
    "https://example.org/",
  );
  assert.equal(
    await page.getAttribute("#destination", "rel"),
    "noopener noreferrer",
  );
  assert.equal(page.context().pages().length, 1);
  await page.click("#cancelSite");
  assert.equal(
    await page.inputValue("#input"),
    "open example.org in my browser",
  );
  await page.fill("#input", "open javascript:alert(1)");
  await page.click("#send");
  assert(await page.locator("#openSite").isHidden());
  assert.match(await page.textContent("#status"), /HTTPS website/);
  assert.equal(await page.evaluate(() => window.outbox.length), 0);
  await page.fill("#input", "Summarize");
  await page.click("#send");
  assert(await page.locator("#review").isVisible());
  await page.click("#cancel");
  const doc = new JSZip();
  doc.file(
    "word/document.xml",
    '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>Review sample</w:t></w:r></w:p></w:body></w:document>',
  );
  await mode.selectOption("auto");
  await page.setInputFiles("#upload", {
    name: "example.docx",
    mimeType: "application/octet-stream",
    buffer: await doc.generateAsync({ type: "nodebuffer" }),
  });
  assert.equal(await page.inputValue("#clips textarea"), "Review sample");
  await page.click("#send");
  assert.match(await page.inputValue("#outgoing"), /Review sample/);
  await page.click("#cancel");
  await mode.selectOption("task");
  assert.equal(await mode.inputValue(), "ask");
  assert.equal(
    await page.textContent("#permissionTitle"),
    "USE THIS IN SEPARATE TEST BROWSER PROFILE",
  );
  assert(await page.locator("#allow").isDisabled());
  await page.keyboard.press("Escape");
  assert.equal(await mode.inputValue(), "ask");
  await mode.selectOption("task");
  await page.check("#profileCheck");
  await page.click("#allow");
  assert.equal(await mode.inputValue(), "task");
  await page.fill("#input", "open example.org");
  await page.click("#send");
  assert(await page.locator("#openSite").isVisible());
  assert.equal(await page.evaluate(() => window.outbox.length), 0);
  await page.keyboard.press("Escape");
  assert.equal(await page.inputValue("#clips textarea"), "Review sample");
  await page.fill("#input", "Summarize");
  await page.click("#send");
  const sent = await page.evaluate(() => window.outbox);
  assert.equal(sent.length, 1);
  assert.match(sent[0].text, /Review sample/);
  await page.evaluate(
    (id) => window.deliver({ type: "receipt", id, accepted: true }),
    sent[0].id,
  );
  assert.equal(await page.locator("#clips textarea").count(), 1);
  await page.click("#revoke");
  assert.equal(await mode.inputValue(), "ask");
  assert.equal(await page.locator("#clips textarea").count(), 0);
  await mode.selectOption("task");
  await page.check("#profileCheck");
  await connect("two");
  assert.equal(await mode.inputValue(), "ask");
  assert(await page.locator("#permission").isHidden());
  await page.selectOption("#privacy", "local");
  assert(await mode.isDisabled());
  assert(await page.locator("#composer").isHidden());
  assert.equal(await page.evaluate(() => window.outbox.length), 1);
  console.log("Packaged panel verified with a simulated chat connection.");
} finally {
  await browser.close();
}
