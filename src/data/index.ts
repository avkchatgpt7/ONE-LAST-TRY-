import RAW from "./kurukshetraPlan.json";
import type { Kind, Subject } from "./types";

export * from "./types";
const SOURCE_SUBJECTS = RAW as unknown as Subject[];

// Keep neuroanatomy pins grouped by region/day instead of turning every
// structure into a separate checkbox. Topic and slide entries stay intact.
function arrangeNeuroDay(day: any, dayIndex: number) {
  if (dayIndex >= 25 || !day.tasks?.length) return day;
  const topicTasks = day.tasks.filter((t: any) =>
    /^\d+\.\s/.test(t.title) && !/^Recall:/i.test(t.title)
  );
  const recallTasks = day.tasks.filter((t: any) => /^Recall:/i.test(t.title));
  const pinItems = day.tasks.filter((t: any) =>
    !/^Topics?:$/i.test(t.title) &&
    !/^Pins?(?:\/slides?)?:?$/i.test(t.title) &&
    !/^Recall:/i.test(t.title) &&
    !/^All days:/i.test(t.title) &&
    !/^\d+\.\s/.test(t.title) &&
    !/^Slides?:/i.test(t.title) &&
    !/^Slide\s/i.test(t.title)
  );
  const slideItems = day.tasks.filter((t: any) =>
    /^Slides?:/i.test(t.title) || /^Slide\s/i.test(t.title)
  );
  const grouped: any[] = [...topicTasks];
  if (pinItems.length) {
    grouped.push({
      id: `ult27-neuro-${dayIndex + 1}-pins-group`,
      ref: `NEURO-${dayIndex + 1}-PINS`,
      title: "Pins: identify all listed structures",
      guide: pinItems.map((t: any) => t.title.replace(/^Pins?:\s*/i, "")).join(" • "),
      kind: "practical",
      sourceRefs: [...new Set(pinItems.flatMap((t: any) => t.sourceRefs ?? []))],
    });
  }
  if (slideItems.length) {
    grouped.push({
      id: `ult27-neuro-${dayIndex + 1}-slides-group`,
      ref: `NEURO-${dayIndex + 1}-SLIDES`,
      title: "Slides: identify all listed histology slides",
      guide: slideItems.map((t: any) => t.title).join(" • "),
      kind: "slide",
      sourceRefs: [...new Set(slideItems.flatMap((t: any) => t.sourceRefs ?? []))],
    });
  }
  grouped.push(...recallTasks);
  return { ...day, tasks: grouped };
}

function arrangeSocialDay(day: any, dayIndex: number) {
  if (!day.tasks?.length) return day;
  const topics = day.tasks.filter((t: any) => /^\[\s*\]\s*\d+\.\s/.test(t.title));
  const sourceRefs = [...new Set(day.tasks.flatMap((t: any) => t.sourceRefs ?? []))];
  const recall = {
    id: `ult27-social-${dayIndex + 1}-recall`,
    ref: `SOCIAL-${dayIndex + 1}-RECALL`,
    title: "Recall",
    guide: "Recall today's original topic names and key points with notes closed.",
    kind: "drill",
    sourceRefs,
  };
  return { ...day, tasks: [...topics, recall] };
}

function singleTaskDay(day: any, dayIndex: number, title: string, activeDays: number[]) {
  const campaignDay = dayIndex + 1;
  const active = activeDays.includes(campaignDay);
  return {
    ...day,
    tasks: active ? [{
      id: `ult27-${title.toLowerCase().replace(/\s+/g, "-")}-day-${campaignDay}`,
      ref: `ULT27-${title.toUpperCase().replace(/\s+/g, "-")}-D${campaignDay}`,
      title,
      guide: title,
      kind: "theory" as const,
    }] : [],
  };
}

export const SUBJECTS: Subject[] = SOURCE_SUBJECTS.map(subject => {
  if (subject.id === "neuro") return { ...subject, days: subject.days.map(arrangeNeuroDay) };
  if (subject.id === "bg") return {
    ...subject,
    days: subject.days.map((day, i) => singleTaskDay(day, i, "Learn Bulgarian", [2, 3])),
  };
  if (subject.id === "social") return {
    ...subject,
    days: subject.days.map((day, i) => singleTaskDay(day, i, "Learn Social Medicine", [4, 5, 6])),
  };
  return subject;
});
/** Subjects with scheduled quests on the selected campaign day. */
export const activeSubjects = (day: number) => SUBJECTS.filter(subject => (subject.days[day - 1]?.tasks.length ?? 0) > 0);
export const NIGHTS = 40;
export const START = new Date(2027, 0, 1);
export const dateOf = (day: number) => new Date(START.getFullYear(), START.getMonth(), START.getDate() + day - 1);
export const fmtDate = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).toUpperCase().replace(/,/g, "");
export function campaignClock(now = new Date()) {
  const a = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.round((a - Date.UTC(2027, 0, 1)) / 86400000) + 1;
  return { night: Math.min(NIGHTS, Math.max(1, diff)), phase: diff < 1 ? "pre" : diff > NIGHTS ? "post" : "live", tminus: 1 - diff };
}
export const XP: Record<Kind, number> = { theory: 100, practical: 150, lab: 150, slide: 80, exam: 250, drill: 90 };
export const KIND_LABEL: Record<Kind, string> = { theory: "THEORY", practical: "PRACTICAL", lab: "LAB", slide: "SLIDE", exam: "CHECKPOINT", drill: "RECALL / DRILL" };
export const SECTOR_BONUS = 250;
export const TRIAGE_XP = 60;
export const TRIAGE_BONUS = 0;
export const NIGHT_BONUS = 1000;
export const STREAK_STEP = 100;
export const VIGIL_XP = 150;
export const VIGIL_BLOCK = 25 * 60;
export const taskId = (sid: string, day: number, i: number) => SUBJECTS.find(subject => subject.id === sid)?.days[day - 1]?.tasks[i]?.id || `kurukshetra-${sid}-${day}-${i + 1}`;
export const triageId = (sid: string, day: number) => `tri:${sid}:${day}`;
export const TASK_INDEX = new Map<string, { task: any; sid: string; day: number }>();
for (const s of SUBJECTS) s.days.forEach((d, di) => d.tasks.forEach((t, ti) => TASK_INDEX.set(taskId(s.id, di + 1, ti), { task: t, sid: s.id, day: di + 1 })));
export const TOTAL_TASKS = TASK_INDEX.size;
export function recallAssessment(_sid: string, _day: number) { return undefined; }
export const TRIAGE: { sid: string; title: string; guide: string }[] = [];
export const QUOTES: { q: string; by: string }[] = [
 { q: "Your right is to the work, not to command its result. Give this hour your honest effort.", by: "BHAGAVAD GITA · 2.47 (PARAPHRASED)" },
 { q: "When the mind wanders, bring it back. The return is not failure; the return is the practice.", by: "BHAGAVAD GITA · 6.26 (PARAPHRASED)" },
 { q: "Lift yourself by your own effort. Do not become the voice that keeps you down.", by: "BHAGAVAD GITA · 6.5 (PARAPHRASED)" },
 { q: "A restless mind can be trained through practice and patient detachment. Begin again.", by: "BHAGAVAD GITA · 6.35 (PARAPHRASED)" },
 { q: "Do the duty in front of you with steadiness. Do not let fear of the result steal the work.", by: "BHAGAVAD GITA · 2.48 (PARAPHRASED)" },
 { q: "Do not fight all forty days at once. Face the next duty with a steady mind.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "A missed hour is not a ruined day. Return to the page; do not punish yourself with delay.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "Do not wait until you feel fearless. Let preparation be the answer you give to fear.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "You may rest without surrendering. Recover with intention, then return to your duty.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "Do not confuse a difficult beginning with an impossible task. Start with one honest step.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "When the outcome pulls at your mind, bring your attention back to the next question.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "Do not measure today's effort against tomorrow's rank. Measure it by the work you actually did.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "A plan is a map, not the journey. Close the planning tab and study the first topic.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "You do not need perfect concentration. Notice the distraction, return, and continue.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "Do not let one weak answer become a judgement on your ability. Find the gap and repair it.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "The mind becomes steadier by repetition. Retrieve, correct, and retrieve again.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "Act without bargaining with the task. Ten focused minutes can break the spell of avoidance.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "Your responsibility is sincere effort, not controlling every circumstance around you.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "Do not carry yesterday's unfinished work as shame. Carry its lesson into today's action.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "Steadiness is stronger than a dramatic burst. Keep a pace you can return to tomorrow.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "If you cannot do the whole chapter, do the next page properly. Small duty is still duty.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "The exam is not sitting in front of you right now. This paragraph is. Attend to it.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "Do not turn discomfort into an order to quit. Pause, breathe, and choose the next useful action.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "Let discipline guide you, not cruelty. A steady mind learns better than a frightened one.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "You are not asked to win the whole war today. Win the next action with integrity.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "Knowledge grows when you test it. Close the book, speak what you know, then correct what you missed.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
 { q: "Do not envy another person's pace. Fulfil your own duty with care and consistency.", by: "BHAGAVAD GITA · 3.35 (PARAPHRASED)" },
 { q: "The disciplined return is a victory: again to the book, again to the question, again to the work.", by: "KRISHNA'S COUNSEL · ORIGINAL" },
];
export const RANKS: { xp: number; name: string }[] = [
 { xp: 0, name: "INITIATE" }, { xp: 1200, name: "FIELD ENGINEER" }, { xp: 3000, name: "ARC OPERATIVE" }, { xp: 6000, name: "TACTICAL SCHOLAR" }, { xp: 10500, name: "STARK PROTOTYPE" }, { xp: 17000, name: "IRON LEGION" }, { xp: 26000, name: "COMMANDER" }, { xp: 38000, name: "ARJUNA'S DISCIPLE" }, { xp: 54000, name: "KURUKSHETRA VETERAN" }, { xp: 78000, name: "THE VICTOR" },
];
export function loadTone(load: string): { label: string; cls: string } {
 const l=load.toLowerCase(); if(l.includes("final")) return {label:"FINAL CAMPAIGN",cls:"text-[#9B83FF] border-[#9B83FF]/40 bg-[#9B83FF]/10"};
 if(l.includes("heavy")) return {label:"HEAVY",cls:"text-[#FF6A63] border-[#FF6A63]/40 bg-[#FF6A63]/10"};
 if(l.includes("light")) return {label:"LIGHT",cls:"text-[#C7D3E4] border-[#C7D3E4]/30 bg-[#C7D3E4]/5"};
 return {label:l.toUpperCase(),cls:"text-[#65D9FF] border-[#65D9FF]/40 bg-[#65D9FF]/10"};
}
