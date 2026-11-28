const { chromium } = require("playwright");
const { mkdtemp, rm } = require("node:fs/promises");
const path = require("node:path");
const assert = require("node:assert/strict");

(async () => {
  const extension = path.join(__dirname, "browser-bridge/extension");
  const profile = await mkdtemp("/tmp/opencode/page-share-");
  const browser = await chromium.launchPersistentContext(profile, {
    channel: "chromium",
    headless: true,
    args: [
      `--disable-extensions-except=${extension}`,
      `--load-extension=${extension}`,
    ],
  });
  try {
    await browser.route(/^https?:/, (route) =>
      route.fulfill({
        contentType: "text/html",
        body: "<title>Fixture</title><h1>Page visible text</h1><textarea>Private form value</textarea>",
      }),
    );
    const worker =
      browser.serviceWorkers()[0] ||
      (await browser.waitForEvent("serviceworker"));
    await worker.evaluate(() => {
      globalThis.replies = [];
      globalThis.networkDown = false;
      globalThis.openRequested = false;
      globalThis.dispatched = new Set();
      globalThis.linkRequest = null;
      globalThis.fetch = async (url, options) => {
        if (globalThis.networkDown) throw new TypeError("Failed to fetch");
        if (url === "https://inventashif.tech/api/browser/pair")
          return Response.json({
            token: "fixture-token",
            device: { name: "Fixture Chrome" },
          });
        if (
          url !== "https://inventashif.tech/api/browser/device" ||
          options.headers.Authorization !== "Bearer fixture-token"
        )
          throw new Error("Unexpected request");
        const body = JSON.parse(options.body);
        if (body.action === "dispatch") {
          const allowed = !globalThis.dispatched.has(body.commandId);
          globalThis.dispatched.add(body.commandId);
          return Response.json({ allowed });
        }
        if (body.action === "result") {
          globalThis.replies.push(body);
          if (body.commandId === globalThis.linkRequest?.id)
            globalThis.linkRequest = null;
        }
        if (body.action === "poll" && body.enabled && body.reviewedNavigation)
          if (globalThis.linkRequest)
            return Response.json({ command: globalThis.linkRequest });
        if (
          body.action === "poll" &&
          body.enabled &&
          body.youtube &&
          globalThis.openRequested
        )
          return Response.json({
            command: {
              id: "open",
              kind: "open_youtube",
              expiresAt: Date.now() + 90000,
            },
          });
        if (
          body.action === "poll" &&
          body.enabled &&
          !globalThis.replies.length
        ) {
          return Response.json({
            command: { id: "fixture", expiresAt: Date.now() + 90000 },
          });
        }
        return Response.json({ command: null, allowed: true });
      };
    });
    const page = await browser.newPage();
    await page.goto("https://inventashif.tech/fixture?private=query");
    const tab = await worker.evaluate(
      async () =>
        (await chrome.tabs.query({ url: "https://inventashif.tech/*" }))[0].id,
    );
    const popup = await browser.newPage();
    await popup.goto(
      `chrome-extension://${new URL(worker.url()).host}/web-popup.html`,
    );
    // The popup runs in a test tab. Substitute only the toolbar's active-tab lookup.
    await popup.evaluate((id) => {
      chrome.tabs.query = async () => [{ id }];
    }, tab);
    await popup.locator("#code").fill("012345");
    await popup.locator("#pair").click();
    await popup
      .getByText("Fixture Chrome · Pairing saved · Connected")
      .waitFor();
    await popup.locator("#preview").click();
    await popup.waitForFunction(
      () => document.querySelector("#text").value.length > 0,
    );
    const preview = await popup.locator("#text").inputValue();
    assert.match(preview, /Page visible text/);
    assert.doesNotMatch(preview, /Private form value|private=query/);
    await popup.setViewportSize({ width: 390, height: 850 });
    await popup.screenshot({
      path: "/tmp/opencode/inventashif-page-share-fixture.png",
      fullPage: true,
    });
    assert.deepEqual(await worker.evaluate(() => globalThis.replies), []);
    await popup.locator("#text").fill("Reviewed excerpt only");
    await popup.locator("#share").click();
    await popup.getByText("Reviewed text shared.", { exact: true }).waitFor();
    assert.deepEqual(await worker.evaluate(() => globalThis.replies), [
      {
        action: "result",
        commandId: "fixture",
        result: "Reviewed excerpt only",
      },
    ]);
    await worker.evaluate(() => {
      globalThis.networkDown = true;
    });
    await popup.locator("#check").click();
    await popup
      .locator("#device")
      .getByText(/Cannot reach inventashif.tech/)
      .waitFor();
    await worker.evaluate(() => {
      globalThis.networkDown = false;
    });
    await popup.locator("#check").click();
    await popup
      .getByText("Fixture Chrome · Pairing saved · Connected", { exact: true })
      .waitFor();
    await popup.locator("#youtube").check();
    await worker.evaluate(() => {
      globalThis.openRequested = true;
    });
    const opened = browser.waitForEvent("page");
    await popup.locator("#check").click();
    await (await opened).waitForURL("https://www.youtube.com/");
    await popup.locator("#check").click();
    assert.equal(
      browser
        .pages()
        .filter((page) => page.url() === "https://www.youtube.com/").length,
      1,
    );
    assert.deepEqual((await worker.evaluate(() => globalThis.replies)).at(-1), {
      action: "result",
      commandId: "open",
      result: "opened",
    });
    const destination = "https://example.com/approved";
    const queueLink = (id) =>
      worker.evaluate(
        ({ id, destination }) => {
          globalThis.openRequested = false;
          globalThis.linkRequest = {
            id,
            destination,
            kind: "open_link",
            expiresAt: Date.now() + 90000,
          };
        },
        { id, destination },
      );
    const tabsBeforeApproval = browser.pages().length;
    await queueLink("declined-link");
    await popup.locator("#check").click();
    await popup.locator("#destination").getByText(destination).waitFor();
    assert.equal(browser.pages().length, tabsBeforeApproval);
    await popup.locator("#deny").click();
    await popup.getByText("Declined.", { exact: true }).waitFor();
    assert.equal(browser.pages().length, tabsBeforeApproval);
    await queueLink("approved-link");
    await popup.locator("#check").click();
    await popup.locator("#destination").getByText(destination).waitFor();
    assert.equal(browser.pages().length, tabsBeforeApproval);
    const approvedTab = browser.waitForEvent("page");
    await popup.locator("#approve-link").click();
    await (await approvedTab).waitForURL(destination);
    await popup
      .getByText("Chrome opened a new tab.", { exact: true })
      .waitFor();
    assert.deepEqual((await worker.evaluate(() => globalThis.replies)).at(-1), {
      action: "result",
      commandId: "approved-link",
      result: "opened",
    });
    await popup.locator("#stop").click();
    await popup.getByText("Stopped waiting.", { exact: true }).waitFor();
    console.log(
      "PASS: six-digit pairing, reconnect indicators, manual sharing, opt-in YouTube without duplicate, exact HTTPS link review and decline, Stop; fixture transport.",
    );
  } finally {
    await browser.close();
    await rm(profile, { recursive: true, force: true });
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
