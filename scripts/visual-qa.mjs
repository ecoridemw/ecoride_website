import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

// Use an installed Puppeteer, or an absolute module path supplied by the QA environment.
const { default: puppeteer } = await import(
  process.env.PUPPETEER_MODULE ?? "puppeteer"
);
const baseUrl = process.env.ECORIDE_QA_URL ?? "http://127.0.0.1:3011";
const output =
  process.env.ECORIDE_QA_OUTPUT ?? "/tmp/ecoride-website-visual-qa";
const routes = [
  "/",
  "/ride",
  "/drive",
  "/corporate",
  "/about",
  "/about/terms",
  "/about/privacy-policy",
  "/drive/payments",
  "/ecoride-user/delete-me",
];
await mkdir(output, { recursive: true });
const browser = await puppeteer.launch({ headless: true });
const results = [];
try {
  const page = await browser.newPage();
  await page.setCacheEnabled(false);
  const errors = [];
  const lcpWarnings = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.text().includes("Largest Contentful Paint"))
      lcpWarnings.push(message.text());
  });
  // Check public pages only; never submit a form or call a mutation endpoint.
  await page.setRequestInterception(true);
  page.on("request", (request) => {
    if (!["GET", "HEAD"].includes(request.method())) return request.abort();
    if (request.isNavigationRequest() && request.frame() !== page.mainFrame())
      return request.abort();
    return request.continue();
  });

  for (const route of routes) {
    const widths =
      route === "/" ? [1440, 390, 320, 768, 1024, 1920] : [1440, 390];
    for (const width of widths) {
      await page.setViewport({ width, height: width === 390 ? 844 : 1000 });
      const response = await page.goto(new URL(route, baseUrl).href, {
        waitUntil: "domcontentloaded",
      });
      assert.equal(response.status(), 200, route);
      await page.evaluate(() => document.fonts.ready);
      const metrics = await page.evaluate(() => {
        const header = document.querySelector("header > div");
        const h1 = document.querySelector("main h1, main h2");
        const rect = (element) => {
          const r = element.getBoundingClientRect();
          return { x: r.x, y: r.y, width: r.width, height: r.height };
        };
        const grids = [...document.querySelectorAll("main .grid, footer .grid")]
          .filter((element) => element.getBoundingClientRect().width > 0)
          .filter((element) =>
            [...element.classList].some(
              (name) =>
                (innerWidth >= 1024 && name.startsWith("lg:grid-cols-[")) ||
                (innerWidth >= 768 && name.startsWith("md:grid-cols-[")),
            ),
          )
          .map((element) => ({
            classes: element.className,
            columns: getComputedStyle(element).gridTemplateColumns,
          }));
        return {
          viewport: innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          header: rect(header),
          heading: rect(h1),
          font: getComputedStyle(h1).fontFamily,
          fontLoaded: document.fonts.check('500 48px "Plus Jakarta Sans"'),
          headingColor: getComputedStyle(h1).color,
          grids,
          eager: [...document.querySelectorAll('main img[loading="eager"]')]
            .length,
          lazy: [...document.querySelectorAll('main img[loading="lazy"]')]
            .length,
        };
      });
      assert.match(
        metrics.font,
        /Plus Jakarta Sans/,
        `${route}: requested font`,
      );
      assert.ok(metrics.fontLoaded, `${route}: requested font has loaded`);
      assert.ok(
        metrics.scrollWidth <= width,
        `${route}: horizontal page overflow`,
      );
      assert.ok(
        Math.abs(metrics.header.x - (width - metrics.header.width) / 2) < 1,
        `${route}: centered shell`,
      );
      for (const grid of metrics.grids) {
        assert.ok(
          grid.columns.split(" ").length >= 2,
          `${route}: collapsed grid ${grid.classes}`,
        );
      }
      if (route === "/") {
        const hero = await page.evaluate(() => {
          const img = document.querySelector('img[alt="Ecoride App Preview"]');
          const headingLogo = document.querySelector("h1 img");
          const link = document.querySelector(
            'main section a[href="/corporate"]',
          );
          const navLink = document.querySelector("header nav a");
          return {
            loading: img.loading,
            priority: img.fetchPriority,
            opacity: getComputedStyle(img.parentElement).opacity,
            ratio:
              Number(img.getAttribute("width")) /
              Number(img.getAttribute("height")),
            display: getComputedStyle(headingLogo).display,
            linkColor: getComputedStyle(link).color,
            navColor: getComputedStyle(navLink).color,
            paragraphMargin: getComputedStyle(
              document.querySelector("main section p"),
            ).marginTop,
          };
        });
        assert.equal(hero.loading, "eager");
        assert.equal(hero.priority, "high");
        assert.equal(
          hero.opacity,
          "1",
          "hero must be visible before any five-second timer",
        );
        assert.equal(
          hero.ratio,
          1,
          "hero reserves the square source aspect ratio",
        );
        assert.equal(
          hero.display,
          "inline-flex",
          "reset must not override logo display",
        );
        assert.notEqual(
          hero.linkColor,
          "rgb(255, 255, 255)",
          "light CTA must be legible",
        );
        assert.notEqual(
          hero.navColor,
          "rgb(255, 255, 255)",
          "light navigation must be legible",
        );
        assert.ok(
          parseFloat(hero.paragraphMargin) > 0,
          "spacing utilities survive the reset",
        );
        assert.equal(
          metrics.eager,
          2,
          "only the hero and heading logo are eager on Home",
        );
        assert.equal(metrics.lazy, 14, "lower-page galleries remain lazy");
        if (width < 1024) {
          const stacked = await page.evaluate(() => {
            const image = document.querySelector(
              'img[alt="Ecoride App Preview"]',
            );
            const cta = document.querySelector(
              'main section a[href="/corporate"]',
            );
            return (
              cta.getBoundingClientRect().bottom <
              image.getBoundingClientRect().top
            );
          });
          assert.ok(
            stacked,
            "tablet/mobile hero image must not cover the actions",
          );
        }
        if (width === 390) {
          await page.click('button[aria-label="Open navigation menu"]');
          await page.waitForSelector("header > div:nth-child(2)", {
            visible: true,
          });
          const menu = await page.$("header > div:nth-child(2)");
          const links = await menu.$$eval("a", (elements) =>
            elements.map((element) => element.textContent),
          );
          assert.ok(
            links.includes("Ride") && links.includes("Drive"),
            "mobile menu links",
          );
          await page.screenshot({ path: `${output}/home-mobile-menu.png` });
          await page.click('button[aria-label="Open navigation menu"]');
        }
      }
      if (route === "/ride" || route === "/drive") {
        assert.equal(metrics.eager, 2, "first two hero screenshots are eager");
        assert.equal(metrics.lazy, 5, "remaining hero screenshots stay lazy");
      }
      const slug = route === "/" ? "home" : route.slice(1).replaceAll("/", "-");
      await page.screenshot({
        path: `${output}/${slug}-${width}.png`,
        fullPage: true,
      });
      results.push({ route, width, ...metrics });
    }
  }

  // The Home layout and eager image must also work without hydration and with reduced motion.
  await page.setJavaScriptEnabled(false);
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ]);
  await page.setViewport({ width: 1440, height: 1000 });
  await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  assert.equal(
    await page.$eval(
      'img[alt="Ecoride App Preview"]',
      (img) => getComputedStyle(img.parentElement).opacity,
    ),
    "1",
  );
  await page.screenshot({ path: `${output}/home-without-js.png` });
  assert.deepEqual(errors, [], "browser runtime errors");
  assert.deepEqual(lcpWarnings, [], "hero loading warnings");
  await writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
  console.log(
    `Passed ${results.length} route/viewport checks, mobile navigation, and server-rendered hero checks. Screenshots: ${output}`,
  );
} finally {
  await browser.close();
}
