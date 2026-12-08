import { mkdir } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "@playwright/test";

const origin = process.env.RESPONSIVE_BASE_URL ?? "http://127.0.0.1:43157";
const routes = ["/", "/about", "/partner", "/watch"];
const widths = [320, 390, 430, 768, 834, 1024, 1180, 1280, 1440, 1920];
const screenshotsDirectory = path.resolve(".screenshots");
const screenshotsAt = new Set([390, 834, 1440]);

async function gotoPage(page, url) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      return await page.goto(url, { waitUntil: "domcontentloaded" });
    } catch (error) {
      if (!String(error).includes("ERR_ABORTED") || attempt === 2) throw error;
      await delay(500);
    }
  }
}

await mkdir(screenshotsDirectory, { recursive: true });

const server = process.env.RESPONSIVE_BASE_URL
  ? undefined
  : spawn(
      process.execPath,
      ["node_modules/next/dist/bin/next", "dev", "--hostname", "127.0.0.1", "--port", "43157"],
      { stdio: ["ignore", "pipe", "pipe"] },
    );
let serverOutput = "";
server?.stdout.setEncoding("utf8").on("data", (chunk) => {
  serverOutput += chunk;
});
server?.stderr.setEncoding("utf8").on("data", (chunk) => {
  serverOutput += chunk;
});

let browser;
const failures = [];

try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (server && server.exitCode !== null) {
      throw new Error(`Next.js exited before becoming ready.\n${serverOutput}`);
    }

    try {
      const response = await fetch(origin);
      if (response.ok) {
        ready = true;
        break;
      }
    } catch {
      await delay(500);
    }
  }
  if (!ready) throw new Error(`Timed out waiting for Next.js.\n${serverOutput}`);

  browser = await chromium.launch({ headless: true });

  for (const route of routes) {
    const page = await browser.newPage();
    page.on("pageerror", (error) => failures.push(`${route}: browser error: ${error.message}`));

    const viewports = [
      ...widths.map((width) => ({ width, height: 900, label: `${width}x900` })),
      { width: 844, height: 390, label: "844x390 landscape" },
    ];

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      const response = await gotoPage(page, `${origin}${route}`);
      if (!response?.ok()) {
        failures.push(`${route} at ${viewport.label}: HTTP ${response?.status() ?? "no response"}`);
        continue;
      }
      await page.evaluate(() => document.fonts.ready);

      const result = await page.evaluate(() => {
        const documentWidth = document.documentElement.clientWidth;
        const scrollWidth = document.documentElement.scrollWidth;
        const elements = Array.from(document.querySelectorAll("body *"))
          .map((element) => {
            const rect = element.getBoundingClientRect();
            return {
              tag: element.tagName.toLowerCase(),
              id: element.id,
              className:
                typeof element.className === "string" ? element.className.slice(0, 120) : "",
              left: Math.round(rect.left),
              right: Math.round(rect.right),
            };
          })
          .filter((element) => element.left < -1 || element.right > documentWidth + 1)
          .slice(0, 10);
        return { documentWidth, scrollWidth, elements };
      });

      if (result.scrollWidth > result.documentWidth + 1) {
        failures.push(
          `${route} at ${viewport.label}: document scrollWidth ${result.scrollWidth}, viewport ${result.documentWidth}; elements: ${JSON.stringify(result.elements)}`,
        );
      }

      if (screenshotsAt.has(viewport.width) || viewport.label === "844x390 landscape") {
        const filename = `${route === "/" ? "home" : route.slice(1)}-${viewport.label.replaceAll(" ", "-")}.png`;
        await page.screenshot({
          path: path.join(screenshotsDirectory, filename),
          fullPage: true,
        });
      }
    }
    await page.close();
  }

  const modalChecks = [
    {
      route: "/",
      trigger: async (page) => {
        await page
          .getByRole("button", { name: "Join as a Family" })
          .evaluate((button) => button.click());
      },
      selectedTab: "I have a home",
      submit: "Join Waitlist Now",
      screenshot: "home-waitlist-family-390x844.png",
    },
    {
      route: "/",
      trigger: async (page) => {
        await page
          .getByRole("button", { name: "Join as a Design Creative" })
          .evaluate((button) => button.click());
      },
      selectedTab: "I am a Creative Designer",
      submit: "Join Waitlist Now",
      screenshot: "home-waitlist-designer-390x844.png",
    },
    {
      route: "/partner",
      trigger: async (page) => {
        await page
          .getByRole("button", { name: /Request the sponsorship deck/i })
          .evaluate((button) => button.click());
      },
      submit: "Request partner pack (PDF)",
      screenshot: "partner-pack-390x844.png",
    },
  ];

  for (const check of modalChecks) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await gotoPage(page, `${origin}${check.route}`);
    await page.waitForLoadState("networkidle");
    await check.trigger(page);

    const dialog = page.getByRole("dialog");
    const submit = dialog.getByRole("button", { name: check.submit });
    await dialog.waitFor({ state: "visible" });
    if (check.selectedTab) {
      const selected = dialog.getByRole("radio", { name: check.selectedTab });
      if (!(await selected.isChecked())) {
        failures.push(`${check.route}: waitlist did not select "${check.selectedTab}"`);
      }
    }

    if (!(await submit.isVisible())) {
      failures.push(`${check.route}: modal submit button is not visible on a 390x844 viewport`);
    } else {
      const positions = await submit.evaluate((element) => {
        const button = element.getBoundingClientRect();
        const dialogRect = element.closest('[role="dialog"]').getBoundingClientRect();
        return { buttonBottom: button.bottom, dialogBottom: dialogRect.bottom };
      });
      if (positions.dialogBottom - positions.buttonBottom > 80) {
        failures.push(
          `${check.route}: modal submit button is not held at the bottom of the sheet (${JSON.stringify(positions)})`,
        );
      }
    }

    const overflow = await dialog.evaluate((element) => element.scrollWidth > element.clientWidth);
    if (overflow) failures.push(`${check.route}: modal content overflows horizontally`);

    await page.screenshot({
      path: path.join(screenshotsDirectory, check.screenshot),
      fullPage: false,
    });
    await page.keyboard.press("Escape");
    if (await dialog.isVisible()) failures.push(`${check.route}: Escape did not close the modal`);
    await page.close();
  }
} finally {
  await browser?.close();
  server?.kill();
}

if (failures.length) {
  console.error(`Responsive overflow check failed (${failures.length} issue(s)):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(
    `Responsive overflow check passed: ${routes.length} routes at ${widths.length} widths and 844x390 landscape.`,
  );
  console.log(`Screenshots saved to ${screenshotsDirectory}`);
}
