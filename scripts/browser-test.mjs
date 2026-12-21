import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
const url = process.env.BASE_URL || "http://localhost:4173";
const issues=[];
try {
  const context=await browser.newContext({viewport:{width:1440,height:950},reducedMotion:"reduce"});
  const page=await context.newPage(); page.on("pageerror",e=>issues.push(e.message));
  await page.goto(url); await page.evaluate(()=>document.fonts.ready);
  assert.match(await page.title(),/JARVIS.*Kurukshetra/i);
  assert.equal(await page.locator(".dossier-button").count(),8);
  assert.equal(await page.locator(".timeline-dates button").count(),50);
  assert.match(await page.locator(".mission-dates").innerText(),/21 DEC 2026.*08 FEB 2027/s);
  await page.getByRole("button",{name:/Initiate level 01/i}).click();
  assert.equal(await page.locator('nav[aria-label="Sectors"] button').count(),8);
  assert.ok(await page.getByRole("button",{name:/KRISHNA'S COUNSEL/i}).isVisible());
  await page.getByRole("button",{name:/KRISHNA'S COUNSEL/i}).click();
  assert.match(await page.locator("body").innerText(),/Bring the wandering mind back/i);
  await page.keyboard.press("ArrowRight");
  assert.match(await page.locator(".hud-day").innerText(),/DAY 02/);
  for(const width of [360,390,768,1024,1440]){
    await page.setViewportSize({width,height:844});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),`No horizontal overflow at ${width}px`);
  }
  assert.deepEqual(issues,[]);
  console.log("PASS: JARVIS title, eight subjects, 50-day calendar, Krishna's Counsel, day navigation, responsive widths and no uncaught page errors.");
} finally { await browser.close(); }
