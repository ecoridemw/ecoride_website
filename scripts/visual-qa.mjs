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
const results = [];
const screens = {
  "/": ["start", "search", "confirm", "pay", "pin", "safety"],
  "/drive": ["online", "shift", "details", "favorites", "account", "payout"],
  "/corporate": ["company", "policy", "confirm"],
};
screens["/ride"] = screens["/"];
const stores = [];
for (const path of ["/download", "/driver-download"]) {
  for (const agent of ["iPhone", "Android"]) {
    const response = await fetch(new URL(path, baseUrl), {
      redirect: "manual",
      headers: { "user-agent": agent },
    });
    assert.equal(response.status, 302);
    stores.push(response.headers.get("location"));
  }
}
assert.deepEqual(stores, [
  "https://apps.apple.com/za/app/ecoride/id6764668342",
  "https://play.google.com/store/apps/details?id=com.computemore.ecoride",
  "https://apps.apple.com/za/app/ecoride-driver/id6765518718",
  "https://play.google.com/store/apps/details?id=com.computemore.ecoridedriver",
]);
const browser = await puppeteer.launch({ headless: true });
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
      await page.evaluate(() =>
        document.fonts.load('500 48px "Plus Jakarta Sans"').then(() => true),
      );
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
      const campaign = ["/", "/ride", "/drive", "/corporate"].includes(route);
      const links = await page.$$eval("header details a", (el) =>
        el.map((a) => a.href),
      );
      for (const url of stores) assert.ok(links.includes(url), url);
      if (campaign) {
        const audience =
          route === "/drive"
            ? "driver"
            : route === "/corporate"
              ? "corporate"
              : "rider";
        assert.ok(await page.$('.campaign[data-audience="' + audience + '"]'));
        const hero = await page.$eval(".campaign-image", async (img) => {
          await img.decode();
          return {
            loading: img.loading,
            priority: img.fetchPriority,
            opacity: getComputedStyle(img).opacity,
            width: img.naturalWidth,
            height: img.naturalHeight,
            headingMargin: getComputedStyle(
              document.querySelector(".campaign p"),
            ).marginTop,
            actionVisible: [...document.querySelectorAll(".campaign a")].every(
              (el) => {
                const r = el.getBoundingClientRect();
                return (
                  r.x >= 0 &&
                  r.right <= innerWidth &&
                  r.height >= 44 &&
                  el.contains(
                    document.elementFromPoint(
                      r.x + r.width / 2,
                      r.y + r.height / 2,
                    ),
                  )
                );
              },
            ),
          };
        });
        assert.equal(hero.loading, "eager");
        assert.equal(hero.priority, "high");
        assert.equal(hero.opacity, "1");
        assert.ok(hero.width > hero.height);
        assert.notEqual(hero.headingMargin, "0px");
        assert.ok(hero.actionVisible, route + " actions at " + width);
        assert.equal(metrics.eager, 1);
        assert.ok(
          await page.$$eval(".story-controls button", (buttons) =>
            buttons.every(
              (button) => button.offsetWidth >= 44 && button.offsetHeight >= 44,
            ),
          ),
        );
        const steps = screens[route];
        assert.ok(metrics.lazy >= steps.length);
        assert.equal(
          await page.$$eval(
            ".phone img",
            (imgs) => imgs.filter((i) => i.loading === "lazy").length,
          ),
          steps.length,
        );
        if (route !== "/corporate") {
          const badges = await page.$$eval(".stores img", async (imgs) =>
            Promise.all(
              imgs.map(async (img) => {
                await img.decode();
                return {
                  href: img.closest("a").href,
                  height: img.getBoundingClientRect().height,
                };
              }),
            ),
          );
          assert.deepEqual(
            badges.map((b) => b.href),
            route === "/drive" ? stores.slice(2) : stores.slice(0, 2),
          );
          assert.ok(
            badges[0].height >= 40 &&
              Math.abs(badges[0].height - badges[1].height) < 2,
            "balanced store badges at " + width,
          );
        } else
          assert.ok(
            await page.$('.campaign a[href^="mailto:support@ecoridemw.com"]'),
          );
        if (route === "/drive")
          assert.ok(await page.$('main a[href="/drive/payments"]'));
        if (route === "/" && width === 390) {
          await page.click("header summary");
          await page.waitForSelector("header details[open] nav", {
            visible: true,
          });
          assert.deepEqual(
            await page.$$eval("header details nav a", (els) =>
              els.map((e) => e.textContent),
            ),
            ["Ride", "Drive", "Corporate", "About", "Log in"],
          );
          await page.screenshot({ path: output + "/home-mobile-menu.png" });
          await page.keyboard.press("Escape");
          await page.waitForSelector("header details:not([open])");
          assert.equal(
            await page.evaluate(() => document.activeElement.tagName),
            "SUMMARY",
          );
        }
      }
      if (route === "/about") {
        for (const id of [
          "about-us",
          "how-ecoride-works",
          "partners",
          "blog",
          "explore",
          "corporate-overview",
        ])
          assert.ok(await page.$("main #" + id));
        assert.ok(await page.$('main a[href^="mailto:"]'));
      }
      const slug = route === "/" ? "home" : route.slice(1).replaceAll("/", "-");
      await page.screenshot({
        path: `${output}/${slug}-${width}.png`,
        fullPage: true,
      });
      results.push({ route, width, ...metrics });
    }
  }

  for (const [route, steps] of Object.entries(screens)) {
    for (const reduced of [false, true]) {
      await page.emulateMediaFeatures([
        {
          name: "prefers-reduced-motion",
          value: reduced ? "reduce" : "no-preference",
        },
      ]);
      await page.setViewport({ width: reduced ? 390 : 1440, height: 900 });
      await page.goto(new URL(route, baseUrl).href, { waitUntil: "load" });
      await page.waitForFunction(
        () =>
          document.querySelector("header summary") !== null &&
          document.readyState === "complete",
      );
      if (route === "/" || route === "/ride") {
        const photos =
          route === "/"
            ? ["rider", "driver", "corporate"]
            : ["passenger", "booking", "journey"];
        for (const [direction, target] of [
          ["Previous", 2],
          ["Next", 0],
          ["Next", 1],
        ]) {
          await page.click('button[aria-label="' + direction + ' story"]');
          await page.waitForSelector(
            '.campaign-image[data-photo="' +
              photos[target] +
              '"][data-active=true]',
          );
          const audience = route === "/" ? photos[target] : "rider";
          assert.ok(
            await page.$('.campaign[data-audience="' + audience + '"]'),
          );
          const actions = await page.$$eval(".campaign a", (els) =>
            els.map((e) => e.href),
          );
          if (route === "/" && target === 2)
            assert.match(actions[0], /^mailto:/);
          else
            assert.deepEqual(
              actions,
              route === "/" && target === 1
                ? stores.slice(2)
                : stores.slice(0, 2),
            );
        }
      }
      await page.$eval("#tour", (el) =>
        el.scrollIntoView({ behavior: "instant" }),
      );
      await page.waitForSelector(".phone-stage[data-revealed]");
      assert.ok(
        await page.$eval(
          "header",
          (el) => el.getBoundingClientRect().top === 0,
        ),
      );
      const current = async (name) => {
        await page.waitForSelector(
          '.phone[data-position=current] img[src$="/' + name + '.webp"]',
          { timeout: 4000 },
        );
        await page.$eval(".phone[data-position=current] img", (el) =>
          el.decode(),
        );
        assert.equal(
          await page.$$eval(".phone[aria-hidden=false]", (el) => el.length),
          1,
        );
      };
      await current(steps[0]);
      const buttons = await page.$$(
        "#tour button[aria-current], #tour button.group",
      );
      assert.equal(buttons.length, steps.length);
      for (const [index, button] of buttons.entries()) {
        await button.focus();
        await page.keyboard.press("Enter");
        await current(steps[index]);
      }
      await page.evaluate(() => {
        for (const dir of ["Next", "Previous", "Next"])
          document
            .querySelector('button[aria-label="' + dir + ' step"]')
            .click();
      });
      await current(steps[0]);
      if (reduced)
        assert.equal(
          await page.evaluate(
            () =>
              document.querySelector("main").getAnimations({ subtree: true })
                .length,
          ),
          0,
        );
    }
  }
  const missing = await page.goto(new URL("/missing-page-check", baseUrl).href);
  assert.equal(missing.status(), 404);
  assert.ok(await page.$('main a[href="/"]'));
  // The Home layout and eager image must also work without hydration and with reduced motion.
  await page.setJavaScriptEnabled(false);
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ]);
  await page.setViewport({ width: 1440, height: 1000 });
  await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  assert.equal(
    await page.$eval(".campaign-image", (img) => getComputedStyle(img).opacity),
    "1",
  );
  await page.screenshot({ path: `${output}/home-without-js.png` });
  assert.ok(await page.$(".campaign .stores a"));
  assert.ok(await page.$("#tour noscript li"));
  assert.deepEqual(errors, [], "browser runtime errors");
  assert.deepEqual(lcpWarnings, [], "hero loading warnings");
  await writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
  console.log(
    `Passed ${results.length} route/viewport checks, mobile navigation, and server-rendered hero checks. Screenshots: ${output}`,
  );
} finally {
  await browser.close();
}
