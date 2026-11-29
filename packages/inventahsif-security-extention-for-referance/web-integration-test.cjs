const { chromium } = require("playwright");
const { mkdtemp, rm } = require("node:fs/promises");
const path = require("node:path");
const { tmpdir } = require("node:os");
const assert = require("node:assert/strict");

(async () => {
  const extension = path.join(__dirname, "browser-bridge/extension");
  const profile = await mkdtemp(path.join(tmpdir(), "hackerai-page-share-"));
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
        body: '<title>Fixture</title><h1>Page visible text</h1><textarea>Private form value</textarea><button aria-label="Inspect fixture">Go</button><a href="/hidden" hidden>Hidden link</a>',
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
          if (body.commandId === "dispatch-error")
            return Response.json(
              { error: "Fixture dispatch unavailable." },
              { status: 503 },
            );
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
              id: globalThis.openRequested,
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
    const panel = await browser.newPage();
    await panel.addInitScript(() => {
      const event = () => {
        const listeners = new Set();
        return {
          addListener: (listener) => listeners.add(listener),
          removeListener: (listener) => listeners.delete(listener),
          fire: (value) => listeners.forEach((listener) => listener(value)),
        };
      };
      chrome.devtools = {
        inspectedWindow: {
          eval: (_, callback) => callback("https://ui.example.com"),
        },
        network: { onNavigated: event(), onRequestFinished: event() },
      };
    });
    await panel.goto(
      `chrome-extension://${new URL(worker.url()).host}/network.html`,
    );
    await panel.getByText("Idle · ui.example.com").waitFor();
    await panel.locator("#scope").fill("*.com");
    await panel.locator("#approve").click();
    await panel.getByText(/below a public suffix/).waitFor();
    await panel.locator("#scope").fill("*.example.com");
    await panel.locator("#approve").click();
    await panel.getByText("Revoke *.example.com").waitFor();
    await panel.locator("#enabled").check();
    await panel.getByText("Inspecting ui.example.com").waitFor();
    const emit = () =>
      panel.evaluate(() => {
        for (const host of ["api.example.com", "example.com.attacker.net"]) {
          chrome.devtools.network.onRequestFinished.fire({
            startedDateTime: new Date().toISOString(),
            time: 10,
            timings: { dns: -1, wait: 6, receive: 4 },
            request: {
              method: "GET",
              url: `https://${host}/items?secret=private`,
              headers: [{ name: "Authorization", value: "private" }],
            },
            response: {
              status: 200,
              headers: [{ name: "Content-Type", value: "text/plain" }],
              cookies: [{ name: "session", value: "private", httpOnly: true }],
            },
          });
        }
      });
    await emit();
    assert.equal(await panel.locator("#traffic li").count(), 1);
    await panel.locator("#traffic summary").click();
    const trace = await panel.locator("#traffic").innerText();
    assert.match(trace, /Timing: wait: 6 ms, receive: 4 ms/);
    assert.doesNotMatch(trace, /dns: -1/);
    assert.match(trace, /api\.example\.com\/items/);
    assert.match(trace, /HttpOnly/);
    assert.doesNotMatch(trace, /attacker|private|secret|Authorization|session/);
    await panel.locator("#pause").click();
    await panel.getByText("Idle · ui.example.com").waitFor();
    await emit();
    assert.equal(await panel.locator("#traffic li").count(), 0);
    await panel.locator("#enabled").check();
    await panel.getByText("Inspecting ui.example.com").waitFor();
    await panel.getByText("Revoke *.example.com").click();
    await panel.getByText("Idle · ui.example.com").waitFor();
    await emit();
    assert.equal(await panel.locator("#traffic li").count(), 0);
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
    await popup.getByText("Inspect this tab locally").click();
    await page.evaluate(() => {
      const host = document.body.appendChild(document.createElement("div"));
      const root = host.attachShadow({ mode: "open" });
      const element = root.appendChild(document.createElement("aside"));
      element.dataset.private = "private attribute";
      element.textContent = "private shadow text";
    });
    await popup.locator("#inspect-dom").click();
    await popup.waitForFunction(() =>
      document.querySelector("#inspection").textContent.includes("<aside>"),
    );
    assert.doesNotMatch(
      await popup.locator("#inspection").innerText(),
      /private/i,
    );
    await popup.locator("#inspect").click();
    const center = await page.getByRole("button").boundingBox();
    assert.ok(center);
    await popup
      .getByText(
        `button (${Math.floor(center.x + center.width / 2)}, ${Math.floor(center.y + center.height / 2)}): Inspect fixture`,
        { exact: true },
      )
      .waitFor();
    const image = await page.evaluate(() => {
      const canvas = document.createElement("canvas");
      canvas.width = 550;
      canvas.height = 100;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "black";
      ctx.font = "40px sans-serif";
      ctx.fillText("Browser inspection", 20, 65);
      return canvas.toDataURL("image/png").split(",")[1];
    });
    await popup.locator("#ocr-image").setInputFiles({
      name: "fixture.png",
      mimeType: "image/png",
      buffer: Buffer.from(image, "base64"),
    });
    await popup
      .locator("#inspection")
      .getByText("Browser inspection")
      .waitFor();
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
      path: path.join(tmpdir(), "inventashif-page-share-fixture.png"),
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
      globalThis.linkRequest = {
        id: "batch-fixture",
        expiresAt: Date.now() + 90000,
      };
    });
    await panel.locator("#approve").click();
    await panel.getByText("Inspecting ui.example.com").waitFor();
    await emit();
    await emit();
    for (const row of await panel.locator("#traffic input").all())
      await row.check();
    await panel.locator("#prepare").click();
    await panel.locator("#evidence").waitFor();
    assert.equal(
      (await panel.locator("#evidence").inputValue()).split("GET ").length,
      3,
    );
    assert.equal(await worker.evaluate(() => globalThis.replies.length), 1);
    await panel.locator("#evidence").fill("Reviewed request batch");
    await panel.locator("#submit").click();
    await panel.getByText("Reviewed batch shared.").waitFor();
    assert.deepEqual((await worker.evaluate(() => globalThis.replies)).at(-1), {
      action: "result",
      commandId: "batch-fixture",
      result: "Reviewed request batch",
    });
    await panel.close();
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
      globalThis.openRequested = "dispatch-error";
    });
    await popup.locator("#check").click();
    await popup.getByText("Fixture dispatch unavailable.").waitFor();
    await popup
      .getByText("Fixture Chrome · Pairing saved · Connected", { exact: true })
      .waitFor();
    assert.equal(
      await worker.evaluate(() => chrome.action.getBadgeText({})),
      "ON",
    );
    await worker.evaluate(() => {
      globalThis.openRequested = "open";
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
    await worker.evaluate(() => {
      globalThis.networkDown = true;
    });
    await popup.locator("#stop").click();
    await popup.getByText("Stopped waiting.", { exact: true }).waitFor();
    await popup
      .getByText(/Paused locally · Website confirmation pending/)
      .waitFor();
    assert.equal(
      await worker.evaluate(() => chrome.action.getBadgeText({})),
      "OFF",
    );
    await popup.locator("#wait").click();
    await popup.getByText(/Still paused\. Reconnect/).waitFor();
    await worker.evaluate(async () => {
      globalThis.networkDown = false;
      await chrome.alarms.create("paired-browser-listener", {
        when: Date.now() + 200,
      });
    });
    await popup
      .getByText("Fixture Chrome · Pairing saved · Paused", {
        exact: true,
      })
      .waitFor();
    assert.equal(
      await worker.evaluate(async () => {
        const { listening } = await chrome.storage.local.get("listening");
        return listening;
      }),
      false,
    );
    await popup.locator("#wait").click();
    await popup
      .getByText("Fixture Chrome · Pairing saved · Connected", {
        exact: true,
      })
      .waitFor();
    console.log(
      "PASS: pairing, heartbeat and command failure indicators, manual sharing, opt-in YouTube without duplicates, exact HTTPS link review and decline, offline Pause retry and Resume; fixture transport.",
    );
  } finally {
    await browser.close();
    await rm(profile, { recursive: true, force: true });
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
