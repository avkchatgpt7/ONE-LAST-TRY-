import { neuro, anatomy, micro, bulgarian, organs, social } from "./clusters";

export { BUNDLES } from "./clusters";
import type { Kind, Subject, Task } from "./types";

export * from "./types";

export const SUBJECTS: Subject[] = [anatomy, bulgarian, organs, micro, neuro, social];
export const NIGHTS = 25;
export const START = new Date(2026, 11, 5);

export const dateOf = (day: number) => new Date(2026, 11, day + 4);
export const fmtDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).toUpperCase().replace(/,/g, "");

export function campaignClock(now = new Date()) {
  const a = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.round((a - Date.UTC(2026, 11, 5)) / 86400000) + 1;
  return { night: Math.min(NIGHTS, Math.max(1, diff)), phase: diff < 1 ? "pre" : diff > NIGHTS ? "post" : "live", tminus: 1 - diff };
}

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

export const TRIAGE: { sid: string; title: string; guide: string }[] = [
  { sid: "neuro", title: "Neuroanatomy · three-gate review", guide: "Use the day's cumulative recall schedule, then re-test amber and red topics. Recall 80% of the key points, redraw the diagram and explain the sequence aloud for 2-3 minutes." },
  { sid: "anat", title: "Anatomy · pin recall", guide: "Log misses as identification, Latin, orientation or relationship errors. Five pins is the emergency minimum. On Days 6 and 10 the mixed pin test/full mock replaces daily recall." },
  { sid: "micro", title: "Microbiology · retrieval and error log", guide: "Start with scheduled retrieval, rehearse the listed practicals and revisit recorded errors. Finish with eight MCQ stems, the day's essay outline and a blank-page summary." },
  { sid: "bg", title: "Bulgarian · recall + speaking", guide: "Recall earlier days with no rereading, read aloud in whole phrases, then 5 self-test questions before sleep. Repeated errors → red list. Log one win." },
  { sid: "organs", title: "Organs & Histology · revision queue", guide: "Closed-book recall per today's schedule, diagrams from memory. Every failed item enters the revision queue. If the day overruns, move only the diagram step. Never cut sleep." },
  { sid: "social", title: "Social Medicine · retrieval and calculations", guide: "Recall yesterday’s concepts, practise the listed MCQs and calculations, and log errors by cause." },
];

export const QUOTES: { q: string; by: string }[] = [
  { q: "It's not who I am underneath, but what I do that defines me.", by: "BRUCE WAYNE" },
  { q: "Why do we fall, sir? So that we can learn to pick ourselves up.", by: "ALFRED PENNYWORTH" },
  { q: "The night is darkest just before the dawn. And I promise you, the dawn is coming.", by: "HARVEY DENT" },
  { q: "Endure, Master Wayne. Take it. They'll hate you for it, but that's the point.", by: "ALFRED PENNYWORTH" },
  { q: "A hero can be anyone. Even a man doing something as simple as studying while the city sleeps.", by: "GOTHAM PROTOCOL" },
  { q: "You don't need superpowers. You need discipline, and a reason that doesn't blink.", by: "GOTHAM PROTOCOL" },
  { q: "The training is nothing. The will is everything. The will to act.", by: "RA'S AL GHUL" },
  { q: "Fear is a tool. Wiring, tracts, stains — learned well, they become yours.", by: "GOTHAM PROTOCOL" },
  { q: "One page from memory is worth more than ten pages recognised.", by: "GOTHAM PROTOCOL" },
  { q: "Ten days. One promise. Show up for the work.", by: "GOTHAM PROTOCOL" },
];

export const RANKS: { xp: number; name: string }[] = [
  { xp: 0, name: "INITIATE" },
  { xp: 1200, name: "SHADOW" },
  { xp: 3000, name: "VIGILANTE" },
  { xp: 6000, name: "OPERATIVE" },
  { xp: 10500, name: "GUARDIAN" },
  { xp: 17000, name: "SENTINEL" },
  { xp: 26000, name: "PROTECTOR" },
  { xp: 38000, name: "SILENT GUARDIAN" },
  { xp: 54000, name: "DARK KNIGHT" },
  { xp: 78000, name: "LEGEND OF GOTHAM" },
];

export function loadTone(load: string): { label: string; cls: string } {
  const l = load.toLowerCase();
  if (l === "final") return { label: "FINAL NIGHT", cls: "text-[#6FD8FF] border-[#6FD8FF]/40 bg-[#6FD8FF]/10" };
  if (l === "heavy") return { label: "HEAVY", cls: "text-[#FF5D6C] border-[#FF5D6C]/40 bg-[#FF5D6C]/10" };
  if (l.includes("medium-heavy")) return { label: "MEDIUM-HEAVY", cls: "text-[#FFB648] border-[#FFB648]/40 bg-[#FFB648]/10" };
  if (l === "light") return { label: "LIGHT", cls: "text-[#C7D3E4] border-[#C7D3E4]/30 bg-[#C7D3E4]/5" };
  return { label: l.toUpperCase(), cls: "text-[#2F9DFF] border-[#2F9DFF]/40 bg-[#2F9DFF]/10" };
}
