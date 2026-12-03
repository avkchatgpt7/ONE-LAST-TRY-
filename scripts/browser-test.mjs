import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { unzipSync } from "fflate";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
const url = process.env.BASE_URL || "http://localhost:4173";
const key = "gotham-protocol-p1-14-v2";
const issues = [];
const context = await browser.newContext({ viewport: { width: 1440, height: 950 }, reducedMotion: "reduce" });
const page = await context.newPage();
page.on("pageerror", e => issues.push(e.message));
page.setDefaultTimeout(5000);
const state = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
const button = (name, exact = true) => page.getByRole("button", { name, exact });
const task = title => button(`Secure: ${title}`);
const noOverflow = () => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);

try {
  await page.goto(url); await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator('.dossier-button').count(), 5);
  assert.equal(await page.locator('.timeline-dates button').count(), 12);
  assert.match(await page.locator('.mission-dates').innerText(), /29 NOV/);
  await button("Mission briefing").click(); await button("Part 2 handoff").click();
  assert.match(await page.getByRole("dialog").innerText(), /11-25 December/);
  await page.keyboard.press("Escape"); await button("Initiate night 01").click();
  await task("Organisation and development of the nervous system").click();
  await page.locator('.gate-options button').nth(0).click();await page.locator('.gate-options button').nth(1).click();
  await button("Save for recall").click();
  assert.equal((await state()).gates["neuro:1:0"],3);assert.equal((await state()).done["neuro:1:0"],undefined);
  await button("Night briefing").click(); assert.match(await page.locator('.study-sheet').innerText(),/CSF circuit/);
  await button("Next night").click();await page.locator('.recall-alert').click();await page.locator('.recall-entry').click();
  await button("Confirm all three passed").click(); assert.equal((await state()).done["neuro:1:0"].xp,100);
  await button("Next night").click();
  await task("Cerebral cortex: function and microscopic structure").click();
  assert.match(await page.getByRole("dialog").innerText(), /2 topics in this quest/);
  assert.match(await page.getByRole("dialog").innerText(), /137.*Cortical function.*136.*Microscopic structure/s);
  assert.match(await page.getByRole("dialog").innerText(), /every included topic/);
  await button("Confirm all three passed").click();
  // 170 base for a two-topic bundle, plus any active momentum multiplier.
  const bundleXp = (await state()).done["neuro:3:0"].xp;
  assert.ok(bundleXp >= 170 && bundleXp <= 340, `bundle XP within range: ${bundleXp}`);
  assert.equal(await page.locator('[aria-label="Unsecure: Cortical function and cerebral asymmetry"]').count(),0);
  await page.keyboard.press("2"); await task("Elbow joint and forearm connections").click();
  await button("Recall & notes").click();await page.getByLabel("Error dimension").selectOption("O / Orientation");
  await page.getByLabel("What needs another pass?").fill("Recheck the left and right glenoid fossae.");
  await page.keyboard.type(" 123fm");assert.equal((await state()).day,3);
  await button("Add field note").click();assert.equal((await state()).notes[0].sid,"anat");
  await button("Mark note rechecked").click();await button("Show cleared").click();assert.equal(await page.locator('.saved-note.resolved').count(),1);
  const handoffPromise=page.waitForEvent("download");await button("Export all subjects' Part 2 handoff").click();
  const handoff=await handoffPromise;assert.match(await readFile(await handoff.path(),"utf8"),/glenoid fossae/);
  await page.keyboard.press("f");await page.waitForTimeout(1100);
  await page.keyboard.press("p");assert.equal(await page.getByRole('dialog',{name:'Session paused'}).count(),1);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("gotham-vigil-14")).running),false);
  await button("Resume session").click();assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("gotham-vigil-14")).running),true);
  await button("Records & commendations").click();
  assert.match(await page.getByRole("dialog").innerText(), /FIRST STRIKE/);await page.keyboard.press("Escape");
  await button("Campaign map").click();
  assert.equal(await page.getByRole("dialog").getByRole("button",{name:/Deploy to night/}).count(),12);
  await button(/Deploy to night 12,/).click();assert.equal((await state()).day,12);
  assert.equal(await button("Next night").isDisabled(),true);
  await page.keyboard.press("5");await task("Mixed test 3").click();
  assert.equal(await page.locator('[aria-label^="Triage: Organs"]').getAttribute("aria-pressed"),"true");
  await page.reload();await button("Resume night 12").click();assert.ok((await state()).done["neuro:1:0"]);
  assert.ok((await state()).done["neuro:3:0"].xp >= 170);
  assert.equal((await state()).notes.length,1);
  console.log("PASS: desktop deployment, gate grading/recall, topic completion, error log export, pause/resume, persistence, map and assessment-linked triage.");

  for (const width of [360,390,768,1024,1440]) {
    await page.setViewportSize({width,height:844});
    assert.ok(await noOverflow(),`Study board fits ${width}px`);
    await button("Return to command center").click();assert.ok(await noOverflow(),`Home fits ${width}px`);
    await button("Open Microbiology dossier").click();
    assert.match(await page.locator('main h2').innerText(),/mycology/i);
  }
  await page.setViewportSize({width:390,height:844});await button("Return to command center").click();
  await button("Campaign map").click();await button(/Deploy to night 1,/).click();
  // Clubbed quests: open by title so the assertion targets the real bundle.
  const openBriefing = async (title) => {
    const row = page.locator('[data-kind]', { has: page.locator(`button[aria-label="Secure: ${title}"]`) }).first();
    await row.locator('button[aria-label="Toggle briefing"]').click();
    return row.locator('.task-guide.open').innerText();
  };
  await page.keyboard.press("3");
  assert.match(await openBriefing("Bacterial structure, taxonomy and special features"), /ONE COMBINED QUEST \/ 2 STUDY PARTS/);

  await button("Campaign map").click(); await button(/Deploy to night 2,/).click();
  await page.keyboard.press("4");
  assert.match(await openBriefing("Nouns, articles, pronouns and university vocabulary"), /ONE COMBINED QUEST \/ 4 STUDY PARTS/);
  await page.keyboard.press("5");
  assert.match(await openBriefing("Salivary glands: parotid, submandibular and sublingual"), /ONE COMBINED QUEST \/ 3 STUDY PARTS/);

  await button("Campaign map").click(); await button(/Deploy to night 12,/).click();
  assert.match(await openBriefing("Heart: myocardium and conducting tissue"), /Purkinje/);
  await page.keyboard.press("4");
  assert.match(await openBriefing("Semester 4 preview: present perfect and passive"), /passive/i);

  // Anatomy keeps every topic separate.
  await page.keyboard.press("2");
  assert.equal(await page.locator('.quest-bundle-label').count(), 0);
  await button("Return to command center").click();await button("Home screen setup").click();
  const zipPromise=page.waitForEvent("download");await button("Download offline site package").click();const archive=await zipPromise;
  const files=unzipSync(new Uint8Array(await readFile(await archive.path())));
  assert.ok(files['index.html'].length>100000 && files['icons/icon-192.png'] && files['sw.js']);
  assert.match(new TextDecoder().decode(files['manifest.webmanifest']),/12-Night/);
  await page.keyboard.press("Escape");
  console.log("PASS: mobile buttons, 360-1440px page bounds, downloadable offline ZIP and home-screen assets.");

  if (!process.env.SKIP_OFFLINE) {
    await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await context.setOffline(true);await page.reload({waitUntil:"domcontentloaded"});
    await button("Open Anatomy dossier").click();
    await button("Campaign map").click(); await button(/Deploy to night 1,/).click();
    await task("Bone as an organ").click();
    assert.ok((await state()).done["anat:1:0"]);await context.setOffline(false);
    console.log("PASS: offline reload, embedded artwork/fonts, and persistent offline quest completion.");
  }
  assert.deepEqual(issues,[]);console.log("All browser checks passed; no uncaught runtime errors.");
} finally {await browser.close();}