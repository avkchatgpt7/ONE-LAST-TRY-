import RAW from "./kurukshetraPlan.json";
import type { Kind, Subject } from "./types";

export * from "./types";
export const SUBJECTS = RAW as unknown as Subject[];
/** Subjects with scheduled quests on the selected campaign day. */
export const activeSubjects = (day: number) => SUBJECTS.filter(subject => (subject.days[day - 1]?.tasks.length ?? 0) > 0);
export const NIGHTS = 45;
export const START = new Date(2026, 11, 26);
export const dateOf = (day: number) => new Date(START.getFullYear(), START.getMonth(), START.getDate() + day - 1);
export const fmtDate = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).toUpperCase().replace(/,/g, "");
export function campaignClock(now = new Date()) {
  const a = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.round((a - Date.UTC(2026, 11, 26)) / 86400000) + 1;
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
 { q: "You have the right to work, but not to the fruits of work. Let the work itself be your offering.", by: "BHAGAVAD GITA · 2.47 (PARAPHRASED)" },
 { q: "When your mind wanders, bring it back. Again. That return is the practice.", by: "KRISHNA'S COUNSEL · GITA 6 (PARAPHRASED)" },
 { q: "The task before you is yours. Do it with steadiness, not fear of the result.", by: "KRISHNA'S COUNSEL" },
 { q: "Genius is one percent inspiration and ninety-nine percent perspiration.", by: "THOMAS EDISON" },
 { q: "Great things are done by a series of small things brought together.", by: "VINCENT VAN GOGH" },
 { q: "The secret of getting ahead is getting started.", by: "MARK TWAIN" },
 { q: "Do not wait for the perfect day. Build the next useful hour.", by: "JARVIS FIELD NOTE" },
 { q: "You are not required to win the whole war today. Win this next action.", by: "KRISHNA'S COUNSEL" },
 { q: "It always seems impossible until it's done.", by: "NELSON MANDELA" },
 { q: "Discipline is choosing what you want most over what you want now.", by: "JARVIS FIELD NOTE" },
];
export const RANKS: { xp: number; name: string }[] = [
 { xp: 0, name: "INITIATE" }, { xp: 1200, name: "FIELD ENGINEER" }, { xp: 3000, name: "ARC OPERATIVE" }, { xp: 6000, name: "TACTICAL SCHOLAR" }, { xp: 10500, name: "STARK PROTOTYPE" }, { xp: 17000, name: "IRON LEGION" }, { xp: 26000, name: "COMMANDER" }, { xp: 38000, name: "ARJUNA'S DISCIPLE" }, { xp: 54000, name: "KURUKSHETRA VETERAN" }, { xp: 78000, name: "THE VICTOR" },
];
export function loadTone(load: string): { label: string; cls: string } {
 const l=load.toLowerCase(); if(l.includes("final")) return {label:"FINAL CAMPAIGN",cls:"text-[#F3C66A] border-[#F3C66A]/40 bg-[#F3C66A]/10"};
 if(l.includes("heavy")) return {label:"HEAVY",cls:"text-[#FF6A63] border-[#FF6A63]/40 bg-[#FF6A63]/10"};
 if(l.includes("light")) return {label:"LIGHT",cls:"text-[#C7D3E4] border-[#C7D3E4]/30 bg-[#C7D3E4]/5"};
 return {label:l.toUpperCase(),cls:"text-[#55C7FF] border-[#55C7FF]/40 bg-[#55C7FF]/10"};
}
