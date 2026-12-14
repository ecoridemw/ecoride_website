import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";

// Use an installed Puppeteer, or an absolute module path supplied by the QA environment.
const { default: puppeteer } = await import(
  process.env.PUPPETEER_MODULE ?? "puppeteer"
);
const baseUrl = process.env.ECORIDE_QA_URL ?? "http://127.0.0.1:3011";
const output =
  process.env.ECORIDE_QA_OUTPUT ?? "/tmp/ecoride-website-visual-qa";
const { version } = JSON.parse(
  await readFile(new URL("../package.json", import.meta.url), "utf8"),
);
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
async function checkDownloads(page, route) {
  const apps =
    route === "/ride"
      ? ["Rider"]
      : route === "/drive"
        ? ["Driver"]
        : ["Rider", "Driver"];
  const expected = apps.flatMap((app) =>
    app === "Rider" ? stores.slice(0, 2) : stores.slice(2),
  );
  const footer = await page.$$eval("footer a", (links) =>
    links.map((a) => a.href),
  );
  assert.deepEqual(
    footer.filter((url) => stores.includes(url)),
    expected,
    route + " footer downloads",
  );

  await page.click("header summary");
  await page.waitForSelector("header details[open]");
  const buttons = await page.$$eval("header details a[aria-label]", (links) =>
    links.map((link) => {
      const { top, left, right, height } = link.getBoundingClientRect();
      return {
        name: link.getAttribute("aria-label"),
        href: link.href,
        top,
        left,
        right,
        icon: Boolean(
          link.querySelector('svg[aria-hidden="true"]')?.getBoundingClientRect()
            .width,
        ),
        fits:
          height >= 44 &&
          left >= 0 &&
          right <= innerWidth &&
          link.scrollWidth <= link.clientWidth &&
          getComputedStyle(link).whiteSpace === "nowrap",
      };
    }),
  );
  assert.deepEqual(
    buttons.map((b) => b.href),
    expected,
    route + " menu destinations",
  );
  assert.deepEqual(
    buttons.map((b) => b.name),
    apps.flatMap((app) => [app + " on the App Store", app + " on Google Play"]),
  );
  assert.ok(
    buttons.every((b) => b.icon && b.fits),
    route + " compact buttons",
  );
  for (let i = 0; i < buttons.length; i += 2) {
    assert.equal(buttons[i].top, buttons[i + 1].top, route + " store row");
    assert.ok(buttons[i].right < buttons[i + 1].left);
  }
  await page.keyboard.press("Escape");
  await page.waitForSelector("header details:not([open])");
}

async function checkGutters(page, route) {
  for (const scroll of [0, 160]) {
    const edges = await page.evaluate(async (scroll) => {
      window.scrollTo({ top: scroll, behavior: "instant" });
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
      const rect = (selector) =>
        document.querySelector(selector).getBoundingClientRect();
      const main = rect("main .story-width");
      const footer = rect("footer > div");
      const logo = rect("header a");
      const action = rect("header summary");
      const menu = document.querySelector("header details");
      menu.open = true;
      const panel = rect("header details > div");
      menu.open = false;
      return {
        scrollY,
        headerTop: rect("header").top,
        panelRight: panel.right,
        panelLeft: panel.left,
        mobile: innerWidth < 1024,
        left: main.left,
        right: main.right,
        logo: logo.left,
        action: action.right,
        footerLeft: footer.left,
        footerRight: footer.right,
      };
    }, scroll);
    assert.equal(edges.scrollY, scroll, route + " scroll position");
    assert.equal(edges.headerTop, 0, route + " sticky header");
    assert.ok(
      edges.panelLeft >= edges.left - 1,
      route + " panel within content",
    );
    if (edges.mobile)
      assert.ok(
        Math.abs(edges.panelLeft - edges.left) < 1,
        route + " mobile menu",
      );
    for (const [key, expected] of [
      ["panelRight", edges.right],
      ["logo", edges.left],
      ["action", edges.right],
      ["footerLeft", edges.left],
      ["footerRight", edges.right],
    ]) {
      assert.ok(
        Math.abs(edges[key] - expected) < 1,
        `${route}: ${key} at scroll ${scroll} should align to ${expected}, found ${edges[key]}`,
      );
    }
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
}

async function checkTourLimit(page, playback) {
  // Drive a fresh run without making the browser suite wait two minutes.
  await page.evaluate(() => {
    const interval = window.setInterval;
    window.setInterval = (callback, delay, ...args) => {
      if (delay !== 3000) return interval(callback, delay, ...args);
      const id = interval(callback, delay, ...args);
      window.setInterval = interval;
      window.tickTour = callback;
      return id;
    };
  });
  await playback.click();
  await page.waitForFunction(() => typeof window.tickTour === "function");
  await page.evaluate(() => {
    for (let tick = 1; tick < 40; tick++) window.tickTour();
  });
  await page.waitForSelector("#tour button.group:nth-child(4)[aria-current]");
  assert.match(await playback.evaluate((button) => button.innerText), /^Stop/);
  await page.evaluate(() => {
    window.tickTour();
    delete window.tickTour;
  });
  await page.waitForSelector("#tour button.group:nth-child(5)[aria-current]");
  assert.match(await playback.evaluate((button) => button.innerText), /^Play/);
}

async function checkPhoneHover(page) {
  const widths = () =>
    page.$$eval('.phone:not([data-position="away"])', (phones) =>
      phones.map((phone) => phone.getBoundingClientRect().width),
    );
  const settle = () =>
    page.waitForFunction(() =>
      [...document.querySelectorAll(".phone-stage, .phone")].every(
        (element) => !element.getAnimations().length,
      ),
    );
  await page.mouse.move(0, 0);
  await settle();
  const resting = await widths();
  assert.equal(resting.length, 2);
  for (const [index, position] of ["current", "next"].entries()) {
    const selector = '.phone[data-position="' + position + '"]';
    await page.hover(selector);
    await settle();
    const hovered = await widths();
    assert.ok(
      Math.abs(hovered[index] / resting[index] - 1.1) < 0.02,
      position + " zoom",
    );
    assert.equal(hovered[1 - index], resting[1 - index]);
    await page.mouse.move(0, 0);
    await settle();
    assert.deepEqual(await widths(), resting);
  }
}

async function jumpToSection(page, selector) {
  // Do not start a second smooth scroll to a distant link while testing its target.
  const hash = await page.$eval(selector, (link) => {
    link.focus({ preventScroll: true });
    return link.hash;
  });
  // Chrome can report the final pixel before smooth scrolling has finished.
  const scroll = await page.evaluateHandle(() => {
    const state = { start: scrollY, ended: false };
    document.addEventListener(
      "scrollend",
      () => {
        state.ended = true;
      },
      { once: true },
    );
    return state;
  });
  await page.keyboard.press("Enter");
  await page.waitForFunction(
    (hash, scroll) => {
      // An already aligned target does not trigger a scroll event.
      if (scrollY !== scroll.start && !scroll.ended) return false;
      const target = document.getElementById(hash.slice(1));
      if (!target || location.hash !== hash) return false;
      const { top } = target.getBoundingClientRect();
      const destination = Math.min(
        document.documentElement.scrollHeight - innerHeight,
        Math.max(
          0,
          scrollY + top - parseFloat(getComputedStyle(target).scrollMarginTop),
        ),
      );
      if (Math.abs(scrollY - destination) > 1) return false;
      return (
        top >=
          document.querySelector("header").getBoundingClientRect().bottom &&
        top < innerHeight / 2
      );
    },
    { timeout: 5000 },
    hash,
    scroll,
  );
  await scroll.dispose();
}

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
      await checkDownloads(page, route);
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
        if (route === "/" || route === "/ride") {
          assert.equal(
            await page.$eval(".campaign-image[data-active=true]", (img) =>
              img.getAttribute("src"),
            ),
            "/journeys/passenger.webp",
          );
          assert.equal(
            await page.$eval(
              ".story-controls > span",
              (label) => label.innerText,
            ),
            "Ride",
          );
        }
        if (route === "/") {
          assert.equal(
            await page.$eval(".campaign h1", (heading) =>
              heading.innerText.replace(/\s+/g, " ").trim(),
            ),
            "A ride simplified",
          );
        }
        assert.equal(
          await page.$eval(
            "#tour h2",
            (heading) =>
              getComputedStyle(heading.parentElement).borderBottomWidth,
          ),
          "0px",
          route + " tour heading divider",
        );
        if (route === "/corporate") {
          assert.equal(
            await page.$eval("#tour h2", (heading) => heading.textContent),
            "Corporate - in Ecoride Rider",
          );
          assert.deepEqual(
            await page.$$eval("#tour h2 a", (links) =>
              links.map((link) => [link.innerText, link.getAttribute("href")]),
            ),
            [["Ecoride Rider", "/ride"]],
          );
        }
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
      if (route === "/drive/payments") {
        const flow = await page.$eval(
          "#payout-flow",
          (section) => section.innerText,
        );
        assert.match(flow, /1–3 minutes/);
        assert.doesNotMatch(flow, /payout window/i);
        assert.equal((await page.$$("#payout-flow li")).length, 3);
        for (const selector of [
          'main a[href="#payout-methods"]',
          "header summary",
        ]) {
          assert.ok(
            await page.$eval(selector, (control) => {
              const style = getComputedStyle(control);
              return [
                style.borderTopLeftRadius,
                style.borderTopRightRadius,
                style.borderBottomLeftRadius,
                style.borderBottomRightRadius,
              ].every(
                (radius) => parseFloat(radius) >= control.offsetHeight / 2,
              );
            }),
            selector + " has pill ends",
          );
        }
        assert.deepEqual(
          await page.$$eval("main .stores a", (links) =>
            links.map((link) => link.href),
          ),
          stores.slice(2),
        );
        assert.ok(
          await page.$(
            "#payout-methods video[controls][playsinline][src][poster]",
          ),
        );
        assert.ok(
          await page.$("#payout-methods ol li"),
          "Written payout guide",
        );
        await page.$eval("#payout-methods video", async (video) => {
          const poster = new Image();
          poster.src = video.poster;
          await poster.decode();
        });
        await jumpToSection(page, 'main a[href="#payout-methods"]');
      }
      if (route === "/ecoride-user/delete-me") {
        assert.ok(await page.$("main #future-actions"));
        assert.equal(await page.$("main form"), null);
        assert.ok(await page.$('main a[href="/about/privacy-policy"]'));
        assert.ok(await page.$('#help-and-support a[href^="mailto:"]'));
        assert.equal(
          (await page.$$('#help-and-support a[href^="tel:"]')).length,
          2,
        );
        await jumpToSection(page, 'main a[href="#deletion-flow"]');
        await jumpToSection(page, '#deletion-flow a[href="#help-and-support"]');
      }
      if (route.startsWith("/about/")) {
        const other =
          route === "/about/terms" ? "/about/privacy-policy" : "/about/terms";
        assert.ok(
          await page.$(`main nav a[href="${route}"][aria-current="page"]`),
        );
        assert.ok(await page.$(`main nav a[href="${other}"]`));
        const mobile = width < 1024;
        if (mobile) {
          assert.ok(await page.$("aside details:not([open])"));
          await page.focus("aside summary");
          await page.keyboard.press("Enter");
          await page.waitForSelector("aside details[open]");
        }
        const selector = mobile ? "aside details nav a" : "aside > div nav a";
        const headings = await page.$$eval("article [id]", (nodes) =>
          nodes.map((el) => "#" + el.id),
        );
        assert.ok(headings.length > 1);
        assert.deepEqual(
          await page.$$eval(selector, (links) => links.map((el) => el.hash)),
          headings,
        );
        await jumpToSection(page, selector + ":nth-child(2)");
        await jumpToSection(page, 'main a[href="#document"]');
        if (mobile) {
          await page.focus("aside summary");
          await page.keyboard.press("Enter");
          await page.waitForSelector("aside details:not([open])");
        }
      }
      await page.evaluate(() =>
        window.scrollTo({ top: 0, behavior: "instant" }),
      );
      const slug = route === "/" ? "home" : route.slice(1).replaceAll("/", "-");
      await page.screenshot({
        path: `${output}/${slug}-${width}.png`,
        fullPage: true,
      });
      await checkGutters(page, route);
      assert.equal(
        await page.$eval('footer nav[aria-label="Legal"] small', (label) =>
          label.checkVisibility() ? label.innerText : "",
        ),
        "Website v" + version,
        route + " footer version at " + width,
      );
      const socials = await page.$$eval(
        'footer nav[aria-label="Social media"] a',
        (links) =>
          links.map((link) => {
            const icon = link.querySelector('svg[aria-hidden="true"]');
            const rect = link.getBoundingClientRect();
            return {
              name: link.innerText.trim(),
              url: link.href,
              visible:
                Boolean(icon?.getBoundingClientRect().width) &&
                rect.height >= 44 &&
                rect.left >= 0 &&
                rect.right <= innerWidth,
            };
          }),
      );
      assert.deepEqual(
        socials,
        [
          {
            name: "Facebook",
            url: "https://www.facebook.com/ecoride",
            visible: true,
          },
          {
            name: "Instagram",
            url: "https://www.instagram.com/ecoride_mw",
            visible: true,
          },
          { name: "X", url: "https://www.twitter.com/ecoride1", visible: true },
        ],
        route + " footer at " + width,
      );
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
      await page.setViewport({
        width: reduced ? 390 : 1440,
        height: 900,
        hasTouch: reduced,
      });
      await page.goto(new URL(route, baseUrl).href, { waitUntil: "load" });
      await page.waitForFunction(
        () =>
          document.querySelector("header summary") !== null &&
          document.readyState === "complete",
      );
      const carousel = route === "/" || route === "/ride";
      const selectors = await page.$$(".campaign button");
      assert.equal(
        selectors.length,
        carousel ? 3 : 0,
        route + " hero controls",
      );
      if (carousel) {
        const photos =
          route === "/"
            ? ["passenger", "driver", "corporate"]
            : ["passenger", "booking", "journey"];
        for (const [distance, target] of [
          [120, 2],
          [-120, 0],
          [-120, 1],
          [12, 1],
        ]) {
          const x = page.viewport().width / 2;
          if (reduced) {
            await page.touchscreen.touchStart(x, 240);
            await page.touchscreen.touchMove(x + distance, 240);
            await page.touchscreen.touchEnd();
          } else {
            await page.mouse.move(x, 240);
            await page.mouse.down();
            await page.mouse.move(x + distance, 240, { steps: 5 });
            await page.mouse.up();
          }
          await page.waitForSelector(
            '.campaign-image[data-photo="' +
              photos[target] +
              '"][data-active=true]',
          );
          const audience =
            route === "/" ? ["rider", "driver", "corporate"][target] : "rider";
          const label =
            route === "/" ? ["Ride", "Drive", "Corporate"][target] : "Ride";
          assert.equal(
            await page.$eval(
              ".story-controls > span",
              (el) => el.checkVisibility() && el.innerText,
            ),
            label,
          );
          assert.equal(
            await page.$eval(
              '.story-controls button[aria-current="true"]',
              (el) => el.getAttribute("aria-label"),
            ),
            route === "/"
              ? label
              : ["Your ride, your way", "Book for later", "Share the journey"][
                  target
                ],
          );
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
        await selectors[0].focus();
        await page.keyboard.press("Enter");
        await page.waitForSelector(
          '.campaign-image[data-photo="passenger"][data-active=true]',
        );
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
        assert.doesNotMatch(
          await page.$eval("#tour .story-copy", (copy) => copy.innerText),
          /\b\d+\s*\/\s*\d+\b/,
          route + " tour counter on " + name,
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
      const playback = await page.waitForSelector("#tour button:has(.sr-only)");
      assert.equal(
        await playback.evaluate(
          (button) => button.innerText.trim().split(/\s/)[0],
        ),
        reduced ? "Play" : "Stop",
      );
      if (!reduced) {
        await current(steps[1]);
        await playback.click();
        if (route === "/") {
          await page.click("#tour button.group");
          await checkTourLimit(page, playback);
          await page.click("#tour button.group:nth-child(2)");
        }
        await page.click('#tour button[aria-label="Previous step"]');
        await current(steps[0]);
        await checkPhoneHover(page);
      }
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
  for (const width of [390, 1440]) {
    await page.setViewport({ width, height: 650 });
    await checkGutters(page, "404");
    await checkDownloads(page, "404");
  }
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
