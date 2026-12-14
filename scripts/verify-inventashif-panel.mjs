// Run after pnpm browser:build. No account, storage service or model is used.
// The worker is simulated: this checks the packaged panel's permission UX,
// approval flow and command round-trips, not Chrome's debugging API.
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
        if (message.type === "permission") window.permissionsSent.push(message);
        if (message.type === "command") {
          window.commandsSent.push(message);
          // Simulate the worker: ask first (when the test wants that), then
          // answer the command once the approval is sent back.
          if (window.askNext) {
            window.askNext = false;
            window.deliver({
              type: "approval",
              id: message.id,
              operation: message.command.operation,
              label: message.command.operation,
              chatId: "one",
              fullAccessAvailable: true,
            });
          } else {
            setTimeout(
              () =>
                window.deliver({
                  type: "command",
                  id: message.id,
                  ok: true,
                  result: { echoed: message.command.operation },
                }),
              0,
            );
          }
        }
        if (message.type === "approval") {
          window.approvalsSent.push(message);
          const command = window.commandsSent.at(-1);
          setTimeout(
            () =>
              window.deliver({
                type: "command",
                id: command.id,
                ok: true,
                result: { echoed: command.command.operation },
              }),
            0,
          );
        }
      },
    };
    window.outbox = [];
    window.permissionsSent = [];
    window.approvalsSent = [];
    window.commandsSent = [];
    window.chrome.runtime = { connect: () => port };
    window.chrome.storage = {
      local: { get: async () => ({}), set: async () => {} },
    };
    window.chrome.tabs = {
      query: async () => [{ id: 7, url: "https://example.org/" }],
      onActivated: { addListener() {} },
    };
    window.chrome.permissions = {
      contains: async () => true,
      request: async () => true,
    };
  });
  await page.goto("https://panel.test/panel.html");
  await page.locator("#settings").click();
  const mode = page.locator("#mode");
  assert(await mode.isDisabled());
  const permissions = async (state) => {
    await page.evaluate(
      (value) => window.deliver({ type: "permissions", ...value }),
      state,
    );
    // The worker mirrors the mode into the dropdown.
    if (state.mode) await mode.selectOption(state.mode);
  };
  const connect = async (chatId) => {
    await page.evaluate((id) => {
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
    await permissions({ mode: "ask", grant: null, alwaysAllow: {} });
  };
  await connect("one");

  // Full access is one click: no dialog, granted immediately.
  await mode.selectOption("task");
  const sentGrant = await page.evaluate(() => window.permissionsSent);
  assert.equal(sentGrant.at(-1).action, "grant");
  assert.equal(sentGrant.at(-1).profileAcknowledged, true);
  assert(await page.locator("#permission").isHidden());
  await permissions({
    mode: "task",
    grant: { chatId: "one", until: Date.now() + 86400000, at: Date.now() },
    alwaysAllow: {},
  });
  assert.match(await page.textContent("#grantTitle"), /browser tools/);
  assert.equal(await page.textContent("#modeLabel"), "Full access");
  assert(await page.locator("#grantWarning").isVisible());

  // Ask mode: an action asks every time, with no Always allow checkbox.
  await permissions({ mode: "ask", grant: null, alwaysAllow: {} });
  await page.evaluate(() => (window.askNext = true));
  await page.click("#console");
  assert(await page.locator("#approve").isVisible());
  assert(await page.locator("#alwaysCheck").isHidden());
  await page.click("#approveOnce");
  assert.equal(
    await page.evaluate(() => window.approvalsSent.at(-1).always),
    false,
  );
  await page.waitForFunction(() =>
    document.getElementById("output").textContent.includes("read_console"),
  );

  // Auto mode: approving once with Always allow is remembered.
  await permissions({ mode: "auto", grant: null, alwaysAllow: {} });
  await page.evaluate(() => (window.askNext = true));
  await page.click("#network");
  assert(await page.locator("#alwaysCheck").isVisible());
  await page.check("#alwaysCheck");
  await page.click("#approveOnce");
  assert.equal(
    await page.evaluate(() => window.approvalsSent.at(-1).always),
    true,
  );

  // With a remembered approval the worker never asks again for that action.
  await permissions({
    mode: "auto",
    grant: null,
    alwaysAllow: { "one:read_network": { at: Date.now() } },
  });
  assert.match(await page.textContent("#alwaysCount"), /1 action/);
  await page.click("#network");
  assert(await page.locator("#approve").isHidden());
  await page.click("#clearAlways");
  assert.equal(
    await page.evaluate(() => window.permissionsSent.at(-1).action),
    "clearAlways",
  );

  // Reviewed link opening still requires the destination dialog.
  await page.fill("#input", "open example.org in my browser");
  await page.click("#send");
  assert.equal(await page.textContent("#address"), "https://example.org/");
  await page.click("#cancelSite");
  await page.fill("#input", "open javascript:alert(1)");
  await page.click("#send");
  assert(await page.locator("#openSite").isHidden());

  // A chat change ends Full access: the panel asks again.
  await permissions({
    mode: "task",
    grant: { chatId: "one", until: Date.now() + 86400000, at: Date.now() },
    alwaysAllow: {},
  });
  await connect("two");
  assert.equal(await page.textContent("#modeLabel"), "Ask");

  // Local only hides the composer and disables sending.
  await page.selectOption("#privacy", "local");
  assert(await mode.isDisabled());
  assert(await page.locator("#composer").isHidden());
  console.log("Packaged panel verified: permissions, approvals and commands.");
} finally {
  await browser.close();
}
