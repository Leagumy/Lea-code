const { chromium } = require("playwright-core");

const EXEC = "/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell";

(async () => {
  const browser = await chromium.launch({
    executablePath: EXEC,
    args: ["--no-sandbox", "--ignore-certificate-errors"],
    ignoreHTTPSErrors: true,
  });

  // ── Desktop ──
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: "no-preference",
  });
  const page = await ctx.newPage();
  page.on("console", (m) => console.log("PAGE:", m.type(), m.text()));
  await page.goto("http://localhost:3001/", { waitUntil: "domcontentloaded", timeout: 60_000 });

  // Wait until the canvas has actually drawn its first frame
  await page.waitForFunction(() => {
    const c = document.querySelector("canvas");
    if (!c) return false;
    try {
      const ctx = c.getContext("2d", { willReadFrequently: true });
      // Sample a pixel — if it's non-zero alpha, a frame was drawn
      const px = ctx.getImageData(c.width / 2, c.height / 2, 1, 1).data;
      return px[3] > 0 && (px[0] + px[1] + px[2]) > 0;
    } catch { return false; }
  }, { timeout: 30_000 });
  console.log("canvas painted");

  // Let entry animation finish
  await page.waitForTimeout(2500);
  await page.screenshot({ path: "/tmp/shots/01-hero-entry.png" });

  // Drive the scrub by real scrolling. Section is ~3.2x viewport tall (height = 4.2 * 100vh).
  const total = await page.evaluate(() => document.body.scrollHeight);
  console.log("scrollHeight =", total);

  const stops = [
    { y: Math.floor(total * 0.12), name: "02-scrub-12pct" },
    { y: Math.floor(total * 0.22), name: "03-scrub-22pct" },
    { y: Math.floor(total * 0.32), name: "04-scrub-32pct" },
    { y: Math.floor(total * 0.45), name: "05-scrub-45pct" },
    { y: Math.floor(total * 0.58), name: "06-scrub-58pct" },
    { y: Math.floor(total * 0.72), name: "07-scrub-72pct" },
    { y: Math.floor(total * 0.85), name: "08-scrub-85pct" },
  ];

  for (const s of stops) {
    await page.evaluate((y) => {
      window.scrollTo(0, y);
      window.dispatchEvent(new Event("scroll"));
    }, s.y);
    // ScrollTrigger uses scrub 0.4 — wait for smoothing to settle
    await page.waitForTimeout(1400);
    await page.screenshot({ path: `/tmp/shots/${s.name}.png` });
    console.log("captured", s.name, "at y=", s.y);
  }

  // Bottom — collection panel
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1200);
  await page.screenshot({ path: "/tmp/shots/09-collection.png" });

  await ctx.close();

  // ── Mobile ──
  const mCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  });
  const mPage = await mCtx.newPage();
  await mPage.goto("http://localhost:3001/", { waitUntil: "domcontentloaded", timeout: 60_000 });
  await mPage.waitForFunction(() => {
    const c = document.querySelector("canvas");
    if (!c) return false;
    try {
      const ctx = c.getContext("2d", { willReadFrequently: true });
      const px = ctx.getImageData(c.width / 2, c.height / 2, 1, 1).data;
      return px[3] > 0 && (px[0] + px[1] + px[2]) > 0;
    } catch { return false; }
  }, { timeout: 30_000 });
  await mPage.waitForTimeout(2500);
  await mPage.screenshot({ path: "/tmp/shots/10-mobile-entry.png" });

  const mTotal = await mPage.evaluate(() => document.body.scrollHeight);
  await mPage.evaluate((y) => window.scrollTo(0, y), Math.floor(mTotal * 0.5));
  await mPage.waitForTimeout(1400);
  await mPage.screenshot({ path: "/tmp/shots/11-mobile-immerse.png" });

  await browser.close();
  console.log("done");
})().catch((e) => { console.error(e); process.exit(1); });
