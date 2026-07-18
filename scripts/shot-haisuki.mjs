/** Screenshot the password-protected Haisuki dev store via Playwright. */
import { chromium } from "playwright";

const OUT = "public/shots/haisuki.png";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

await page.goto("https://haisuki-collectibles.myshopify.com/", { waitUntil: "networkidle" });

if (page.url().includes("/password")) {
  await page.fill('input[type="password"]', "nayshu");
  await page.click('button[type="submit"]');
  await page.waitForLoadState("networkidle");
}

// settle images/fonts
await page.waitForTimeout(2500);
await page.screenshot({ path: OUT });
console.log("saved", OUT, page.url());
await browser.close();
