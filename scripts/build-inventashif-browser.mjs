import JSZip from "jszip";
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir, rename } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
const root = fileURLToPath(new URL("../", import.meta.url));
const source = join(root, "packages/inventashif-browser");
const output = join(root, ".next/inventashif-browser");
const zip = new JSZip();
const manifest = JSON.parse(
  await readFile(join(source, "manifest.json"), "utf8"),
);
const id = createHash("sha256")
  .update(Buffer.from(manifest.key, "base64"))
  .digest("hex")
  .slice(0, 32)
  .replace(/./g, (c) => String.fromCharCode(97 + parseInt(c, 16)));
const protocol = await readFile(
  join(root, "lib/browser-bridge/protocol.ts"),
  "utf8",
);
if (!protocol.includes('"' + id + '"'))
  throw Error("Mismatched extension identity");
async function add(name, path = join(source, name)) {
  const bytes = await readFile(path);
  zip.file(name, bytes, {
    date: new Date("2025-01-01T00:00:00Z"),
    createFolders: false,
  });
  await mkdir(join(output, name, ".."), { recursive: true });
  await writeFile(join(output, name), bytes);
}
// Deliberately do not package the legacy worker, bridge, or private workspace files.
for (const name of [
  "manifest.json",
  "panel.html",
  "panel.css",
  "panel.js",
  "commands.js",
  "debug.js",
  "local.js",
  "permissions.js",
  "worker.js",
  "devtools.html",
  "devtools.js",
  "performance.html",
  "performance.js",
])
  await add(name);
await add("mark.svg", join(root, "public/inventashif-mark.svg"));
for (const size of [16, 32, 64, 128])
  await add(
    "icons/icon" + size + ".png",
    join(
      root,
      "packages/desktop/src-tauri/icons/icon.iconset/icon_" +
        size +
        "x" +
        size +
        ".png",
    ),
  );
const ocr = join(
  root,
  "packages/inventahsif-security-extention-for-referance/browser-bridge/extension/ocr",
);
for (const name of [
  "eng.traineddata.gz",
  "worker.min.js",
  "worker.min.js.LICENSE.txt",
  "tesseract-core-lstm.wasm.js",
  "tesseract.min.js",
  "tesseract.min.js.LICENSE.txt",
  "LICENSE",
  "LICENSE.md",
])
  await add("ocr/" + name, join(ocr, name));
await add(
  "pdf.mjs",
  join(root, "node_modules/pdfjs-serverless/dist/index.mjs"),
);
await add("jszip.min.js", join(root, "node_modules/jszip/dist/jszip.min.js"));
await add("jszip.LICENSE", join(root, "node_modules/jszip/LICENSE.markdown"));
await add("pdf.LICENSE", join(root, "node_modules/pdfjs-serverless/LICENSE"));
const data = await zip.generateAsync({
  type: "nodebuffer",
  compression: "DEFLATE",
  compressionOptions: { level: 9 },
});
const target = join(root, "public/inventashif-browser.zip");
await writeFile(target + ".tmp", data);
await rename(target + ".tmp", target);
console.log(
  "Inventashif Browser",
  manifest.version,
  id,
  data.length,
  "bytes",
  createHash("sha256").update(data).digest("hex"),
);
