import { neuro, anatomy, micro, bulgarian, organs, social } from "./clusters";

export { BUNDLES } from "./clusters";
import type { Kind, Subject, Task } from "./types";

export * from "./types";

export const SUBJECTS: Subject[] = [anatomy, bulgarian, organs, micro, neuro, social];
export const NIGHTS = 2;



export const fmtDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).toUpperCase().replace(/,/g, "");

export function campaignClock() { return { night: 1, phase: "live", tminus: 0 }; }

export const XP: Record<Kind, number> = { theory: 100, practical: 150, lab: 150, slide: 80, exam: 250, drill: 90 };
export const KIND_LABEL: Record<Kind, string> = { theory: "THEORY", practical: "PRACTICAL", lab: "LAB", slide: "SLIDE", exam: "CHECKPOINT", drill: "DRILL" };
export const SECTOR_BONUS = 250;
export const TRIAGE_XP = 60;
export const TRIAGE_BONUS = 200;
export const NIGHT_BONUS = 1000;
export const STREAK_STEP = 100;
export const VIGIL_XP = 150;
export const VIGIL_BLOCK = 25 * 60;

export const taskId = (sid: string, day: number, i: number) => {
  const task = SUBJECTS.find(subject => subject.id === sid)?.days[day - 1]?.tasks[i];
  return task?.id || `gotham-atomic-${sid}-${day}-${i + 1}`;
};
export const triageId = (sid: string, day: number) => `tri:${sid}:${day}`;

export const TASK_INDEX = new Map<string, { task: Task; sid: string; day: number }>();
for (const s of SUBJECTS) s.days.forEach((d, di) => d.tasks.forEach((t, ti) => TASK_INDEX.set(taskId(s.id, di + 1, ti), { task: t, sid: s.id, day: di + 1 })));
export const TOTAL_TASKS = TASK_INDEX.size;

export function recallAssessment(sid: string, day: number) {
  const plan = SUBJECTS.find(s => s.id === sid)?.days[day - 1];
  if (!plan?.replacesRecall) return undefined;
  const index = plan.tasks.findIndex(t => t.kind === "exam");
  return index < 0 ? undefined : taskId(sid, day, index);
}

export const TRIAGE: { sid: string; title: string; guide: string }[] = [];

export const QUOTES: { q: string; by: string }[] = [
  { q: "The mistake is not the end. It is the evidence that tells you where to begin again.", by: "MISSION MISTAKE" },
  { q: "Two days. Six subjects. No task left behind.", by: "MISSION MISTAKE" },
];

export const RANKS: { xp: number; name: string }[] = [
  { xp: 0, name: "INITIATE" }, { xp: 1200, name: "SHADOW" }, { xp: 3000, name: "VIGILANTE" }, { xp: 6000, name: "OPERATIVE" }, { xp: 10500, name: "GUARDIAN" }, { xp: 17000, name: "SENTINEL" }, { xp: 26000, name: "PROTECTOR" }, { xp: 38000, name: "SILENT GUARDIAN" }, { xp: 54000, name: "DARK KNIGHT" }, { xp: 78000, name: "LEGEND OF GOTHAM" },
];

export function loadTone(load: string): { label: string; cls: string } {
  const l = load.toLowerCase();
  if (l === "final") return { label: "FINAL NIGHT", cls: "text-[#6FD8FF] border-[#6FD8FF]/40 bg-[#6FD8FF]/10" };
  if (l === "heavy") return { label: "HEAVY", cls: "text-[#FF5D6C] border-[#FF5D6C]/40 bg-[#FF5D6C]/10" };
  if (l.includes("medium-heavy")) return { label: "MEDIUM-HEAVY", cls: "text-[#FFB648] border-[#FFB648]/40 bg-[#FFB648]/10" };
  if (l === "light") return { label: "LIGHT", cls: "text-[#C7D3E4] border-[#C7D3E4]/30 bg-[#C7D3E4]/5" };
  return { label: l.toUpperCase(), cls: "text-[#2F9DFF] border-[#2F9DFF]/40 bg-[#2F9DFF]/10" };
}