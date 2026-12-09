import {
  SUBJECTS, NIGHTS, TASK_INDEX, TOTAL_TASKS, TRIAGE, RANKS,
  XP, SECTOR_BONUS, TRIAGE_BONUS, NIGHT_BONUS, STREAK_STEP, VIGIL_XP, VIGIL_BLOCK,
  taskId, triageId, recallAssessment, type Kind,
} from "../data";
import legacyReferences from "../data/legacy-refs.json";

export interface Completion { at: number; xp: number }
export interface NightRecord { day: number; xp: number; at: number; run?: number; legacy?: boolean }
export interface FieldNote { id: string; sid: string; day: number; text: string; category: string; resolved: boolean }
export interface Save {
  v: number;
  done: Record<string, Completion>;
  muted: boolean;
  day: number;
  seen: string[];
  vigil: number;
  gates: Record<string, number>;
  notes: FieldNote[];
  migrated?: number;
  records: { best: number; nights: NightRecord[]; campaigns: number };
}

export const SAVE_KEY = "gotham-protocol-one-last-try-20261203-v1";
export function freshSave(campaigns = 1): Save {
  return { v: 3, done: {}, muted: false, day: 1, seen: [], vigil: 0, notes: [], gates: {}, records: { best: 0, nights: [], campaigns } };
}
const validCompletion = (c: Completion) => c && Number.isFinite(c.at) && Number.isFinite(c.xp) && c.xp >= 0;
export function migrateLegacy(old: Save): Save {
  const next = freshSave((old.records?.campaigns || 1) + 1);
  const stable = new Map<string, string[]>();
  for (const [id, m] of TASK_INDEX) {
    const refs = m.task.sourceRefs?.length ? m.task.sourceRefs : [m.task.ref];
    for (const ref of refs) {
      if (!ref) continue;
      const key = `${m.sid}:${ref}`;
      stable.set(key, [...(stable.get(key) ?? []), id]);
    }
  }
  // Positional IDs changed. Only carry over unambiguous syllabus references.
  for (const [oldId, c] of Object.entries(old.done || {})) {
    const ref = (legacyReferences as Record<string, string>)[oldId];
    const matches = stable.get(ref);
    // A merged quest is not completed merely because one of its members was
    // previously checked. Single-topic matches migrate unambiguously.
    if (matches?.length === 1 && (TASK_INDEX.get(matches[0])?.task.members?.length ?? 1) <= 1 && validCompletion(c)) next.done[matches[0]] = c;
  }
  next.migrated = Object.keys(next.done).length;
  next.day = Math.max(1, Math.min(NIGHTS, (old.day || 1) - 1));
  next.muted = Boolean(old.muted);
  next.vigil = Math.max(0, Number(old.vigil) || 0);
  next.records.best = old.records?.best || 0;
  next.records.nights = (old.records?.nights || []).map(n => ({ ...n, legacy: true }));
  return next;
}
export function loadSave(): Save {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) {
      const previousCampaign = localStorage.getItem("gotham-protocol-p1-20261201-v1");
      if (previousCampaign) {
        const old = JSON.parse(previousCampaign) as Save;
        return migrateLegacy(old);
      }
      const previous = localStorage.getItem("gotham-protocol-p1-14-v2");
      if (previous) {
        const old = JSON.parse(previous) as Save;
        const next = freshSave((old.records?.campaigns || 1) + 1);
        next.muted = Boolean(old.muted);
        next.vigil = Math.max(0, Number(old.vigil) || 0);
        next.records.best = old.records?.best || 0;
        next.records.nights = (old.records?.nights || []).map(n => ({ ...n, legacy: true }));
        return next;
      }
      const legacy = localStorage.getItem("gotham-protocol-v1");
      if (!legacy) return freshSave();
      const old = JSON.parse(legacy) as Save;
      const next = freshSave((old.records?.campaigns || 1) + 1);
      next.muted = Boolean(old.muted);
      next.vigil = Math.max(0, Number(old.vigil) || 0);
      next.records.best = old.records?.best || 0;
      next.records.nights = (old.records?.nights || []).map(n => ({ ...n, legacy: true }));
      return next;
    }
    const s = JSON.parse(raw) as Save;
    if (!s || s.v !== 3 || !s.done) return freshSave();
    const done = Object.fromEntries(Object.entries(s.done).filter(([id, c]) => validCompletion(c) && (TASK_INDEX.has(id) || /^tri:(neuro|anat|micro|bg|organs|social):([1-9]|1\d|2[0-5])$/.test(id))));
    return { ...freshSave(), ...s, done, notes: Array.isArray(s.notes) ? s.notes : [], gates: s.gates || {}, day: Math.min(NIGHTS, Math.max(1, Math.floor(s.day) || 1)), records: { ...freshSave().records, ...s.records } };
  } catch { return freshSave(); }
}
export function persist(s: Save) { try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); return true; } catch { return false; } }

export function gateColour(mask: number) {
  return mask === 7 ? "green" : [3, 5, 6].includes(mask) ? "amber" : "red";
}
export function dueGates(s: Save, day: number) {
  return Object.entries(s.gates).filter(([id, mask]) => mask !== 7 && (TASK_INDEX.get(id)?.day ?? Infinity) < day);
}
// Resolved by reference, not by a hardcoded night, so the heart gate survives
// any renumbering of the campaign calendar.
const HEART_GATE = (() => {
  const anat = SUBJECTS.find(s => s.id === "anat");
  if (!anat) return null;
  for (let d = 0; d < anat.days.length; d++) {
    const i = anat.days[d].tasks.findIndex(t => t.ref === "PIN-D1" || t.title.startsWith("Pin drill —"));
    if (i >= 0) return { day: d + 1, id: taskId("anat", d + 1, i) };
  }
  return null;
})();

export function prerequisite(s: Save, id: string) {
  const m = TASK_INDEX.get(id);
  if (!HEART_GATE || m?.sid !== "anat" || m.day !== HEART_GATE.day) return null;
  if (m.task.cluster !== "B" && m.task.ref !== "PIN B") return null;
  return s.done[HEART_GATE.id] ? null : "Name the Block A structures on the specimen and secure its practical first.";
}

export type Action =
  | { type: "toggle"; id: string; xp: number; at: number }
  | { type: "assess"; id: string; mask: number; xp: number; at: number }
  | { type: "note-add"; note: FieldNote }
  | { type: "note-toggle"; id: string }
  | { type: "note-delete"; id: string }
  | { type: "day"; day: number }
  | { type: "mute" }
  | { type: "vigil"; sec: number }
  | { type: "seen"; ids: string[] }
  | { type: "record"; rec: NightRecord; best: number }
  | { type: "reset" }
  | { type: "hydrate"; save: Save };

export function partOneComplete(s: Save) {
  return [...TASK_INDEX.entries()].filter(([, m]) => m.day <= 10).every(([id]) => Boolean(s.done[id]));
}

export function reducer(s: Save, a: Action): Save {
  switch (a.type) {
    case "toggle": {
      const done = { ...s.done };
      const gates = { ...s.gates };
      if (done[a.id]) { delete done[a.id]; delete gates[a.id]; }
      else {
        const meta = TASK_INDEX.get(a.id);
        if (meta && meta.day > 10 && !partOneComplete(s)) return s;
        if (meta?.sid === "neuro" && meta.task.kind === "theory" || prerequisite(s, a.id)) return s;
        if (a.id.startsWith("tri:")) {
          const [, sub, day] = a.id.split(":");
          if (recallAssessment(sub, Number(day))) return s;
        } else if (!meta) return s;
        done[a.id] = { at: a.at, xp: a.xp };
      }
      return { ...s, done, gates };
    }
    case "assess": {
      const meta = TASK_INDEX.get(a.id);
      if (meta?.sid !== "neuro" || meta.task.kind !== "theory" || !Number.isInteger(a.mask) || a.mask < 0 || a.mask > 7) return s;
      const done = { ...s.done };
      if (a.mask === 7) done[a.id] ??= { xp: a.xp, at: a.at };
      else delete done[a.id];
      return { ...s, gates: { ...s.gates, [a.id]: a.mask }, done };
    }
    case "note-add": return { ...s, notes: [...s.notes, a.note] };
    case "note-toggle": return { ...s, notes: s.notes.map(n => n.id === a.id ? { ...n, resolved: !n.resolved } : n) };
    case "note-delete": return { ...s, notes: s.notes.filter(n => n.id !== a.id) };
    case "day": return { ...s, day: Math.min(partOneComplete(s) ? NIGHTS : 10, Math.max(1, a.day)) };
    case "mute": return { ...s, muted: !s.muted };
    case "vigil": return { ...s, vigil: s.vigil + a.sec };
    case "seen": return { ...s, seen: [...new Set([...s.seen, ...a.ids])] };
    case "record": {
      const rec = { ...a.rec, run: s.records.campaigns };
      const previous = s.records.nights.find(n => n.day === rec.day && n.run === rec.run && !n.legacy);
      const nights = [...s.records.nights.filter(n => n !== previous), previous && previous.xp > rec.xp ? previous : rec]
        .sort((x, y) => y.xp - x.xp).slice(0, 7);
      return { ...s, records: { ...s.records, nights, best: Math.max(s.records.best, a.best) } };
    }
    case "reset": return { ...freshSave(), muted: s.muted, records: { ...s.records, campaigns: s.records.campaigns + 1 } };
    case "hydrate": return a.save;
    default: return s;
  }
}

export interface Derived {
  totalXp: number;
  rankIdx: number;
  rankName: string;
  nextRankXp: number | null;
  rankProgress: number;
  sector: Record<string, { done: number; total: number; secured: boolean }[]>; // [day-1]
  triageDone: boolean[][]; // [day-1][triageIndex]
  triageCount: number[];
  nightTasksDone: number[];
  nightTasksTotal: number[];
  nightPct: number[];
  secured: boolean[];
  runEndingAt: number[];
  streak: number;
  bestRun: number;
  nightXp: number[];
  doneCount: number;
  kindCount: Record<string, number>;
  vigilBlocks: number;
  campaignDone: boolean;
}

export function derive(s: Save): Derived {
  const sector: Derived["sector"] = {};
  for (const sub of SUBJECTS) sector[sub.id] = sub.days.map(() => ({ done: 0, total: 0, secured: false }));
  for (const sub of SUBJECTS) sub.days.forEach((d, di) => { sector[sub.id][di].total = d.tasks.length; });

  const triageDone: boolean[][] = Array.from({ length: NIGHTS }, () => TRIAGE.map(() => false));
  const nightXp = Array(NIGHTS).fill(0);
  const kindCount: Record<string, number> = {};
  let doneCount = 0;

  for (const [id, c] of Object.entries(s.done)) {
    if (id.startsWith("tri:")) {
      const [, sid, d] = id.split(":");
      const di = Number(d) - 1;
      const ti = TRIAGE.findIndex(t => t.sid === sid);
      if (ti >= 0 && di >= 0 && di < NIGHTS) { triageDone[di][ti] = true; nightXp[di] += c.xp; }
      kindCount.triage = (kindCount.triage || 0) + 1;
      continue;
    }
    const meta = TASK_INDEX.get(id);
    if (!meta) continue;
    doneCount++;
    sector[meta.sid][meta.day - 1].done++;
    nightXp[meta.day - 1] += c.xp;
    const k = meta.task.kind;
    kindCount[k] = (kindCount[k] || 0) + 1;
  }

  for (let di = 0; di < NIGHTS; di++) {
    TRIAGE.forEach((t, ti) => {
      const exam = recallAssessment(t.sid, di + 1);
      if (exam) triageDone[di][ti] = !!s.done[exam];
    });
  }
  const triageCount = triageDone.map(r => r.filter(Boolean).length);
  for (let d = 0; d < NIGHTS; d++) {
    for (const sub of SUBJECTS) {
      const sec = sector[sub.id][d];
      sec.secured = sec.total > 0 && sec.done >= sec.total;
      if (sec.secured) nightXp[d] += SECTOR_BONUS;
    }
    if (triageCount[d] === TRIAGE.length) nightXp[d] += TRIAGE_BONUS;
  }

  const secured = Array.from({ length: NIGHTS }, (_, d) =>
    SUBJECTS.every(sub => sector[sub.id][d].secured) && triageCount[d] === TRIAGE.length);

  const runEndingAt = Array(NIGHTS).fill(0);
  let bestRun = 0;
  for (let d = 0; d < NIGHTS; d++) {
    runEndingAt[d] = secured[d] ? (d > 0 ? runEndingAt[d - 1] : 0) + 1 : 0;
    bestRun = Math.max(bestRun, runEndingAt[d]);
  }
  let streak = 0;
  for (let d = NIGHTS - 1; d >= 0; d--) { if (secured[d]) { streak = runEndingAt[d]; break; } }

  for (let d = 0; d < NIGHTS; d++) if (secured[d]) nightXp[d] += NIGHT_BONUS + STREAK_STEP * runEndingAt[d];

  const vigilBlocks = Math.floor(s.vigil / VIGIL_BLOCK);
  const totalXp = nightXp.reduce((sum: number, value: number) => sum + value, 0) + vigilBlocks * VIGIL_XP;
  let rankIdx = 0;
  for (let i = 0; i < RANKS.length; i++) if (totalXp >= RANKS[i].xp) rankIdx = i;
  const nextRankXp = rankIdx < RANKS.length - 1 ? RANKS[rankIdx + 1].xp : null;
  const base = RANKS[rankIdx].xp;
  const rankProgress = nextRankXp === null ? 1 : Math.min(1, (totalXp - base) / (nextRankXp - base));

  const nightTasksDone = Array(NIGHTS).fill(0);
  const nightTasksTotal = Array(NIGHTS).fill(0);
  for (const sub of SUBJECTS) for (let d = 0; d < NIGHTS; d++) {
    nightTasksDone[d] += sector[sub.id][d].done;
    nightTasksTotal[d] += sector[sub.id][d].total;
  }
  const nightPct = Array.from({ length: NIGHTS }, (_, d) =>
    (nightTasksDone[d] + triageCount[d]) / (nightTasksTotal[d] + TRIAGE.length));

  return {
    totalXp, rankIdx, rankName: RANKS[rankIdx].name, nextRankXp, rankProgress,
    sector, triageDone, triageCount, nightTasksDone, nightTasksTotal, nightPct,
    secured, runEndingAt, streak, bestRun, nightXp, doneCount, kindCount, vigilBlocks,
    campaignDone: secured.every(Boolean),
  };
}

export interface Badge { id: string; name: string; desc: string; test: (d: Derived, s: Save) => boolean }
export const BADGES: Badge[] = [
  { id: "first", name: "FIRST STRIKE", desc: "Secure your first objective.", test: d => d.doneCount >= 1 },
  { id: "sector", name: "SECTOR SECURED", desc: "Clear every quest of one subject in a night.", test: d => SUBJECTS.some(su => d.sector[su.id].some(x => x.secured)) },
  { id: "night1", name: "CLEAN SWEEP", desc: "Fully secure a night — all five sectors plus triage.", test: d => d.secured.some(Boolean) },
  { id: "prac10", name: "HANDS OF STEEL", desc: "Complete 10 practicals or labs.", test: d => ((d.kindCount.practical || 0) + (d.kindCount.lab || 0)) >= 10 },
  { id: "slide15", name: "EVIDENCE LOCKER", desc: "Identify 15 slides.", test: d => (d.kindCount.slide || 0) >= 15 },
  { id: "exam5", name: "TRIAL BY FIRE", desc: "Pass 5 checkpoints or mocks.", test: d => (d.kindCount.exam || 0) >= 5 },
  { id: "streak3", name: "THREE NIGHT PATROL", desc: "Secure 3 consecutive nights.", test: d => Math.max(d.bestRun, 0) >= 3 },
  { id: "streak7", name: "WEEK OF SHADOWS", desc: "Secure 7 consecutive nights.", test: d => d.bestRun >= 7 },
  { id: "tasks100", name: "CENTURION", desc: "Secure 100 objectives.", test: d => d.doneCount >= 100 },
  { id: "half", name: "THE LONG HALLOWEEN", desc: `Secure half the campaign (${Math.floor(TOTAL_TASKS / 2)} objectives).`, test: d => d.doneCount >= Math.floor(TOTAL_TASKS / 2) },
  { id: "vigil", name: "NIGHT WATCH", desc: "Log 2 hours of focused vigil.", test: (_d, s) => s.vigil >= 7200 },
  { id: "legend", name: "LEGEND OF GOTHAM", desc: `Secure all ${NIGHTS} nights. The city is safe.`, test: d => d.campaignDone },
];

export function unlockedBadges(d: Derived, s: Save): string[] {
  return BADGES.filter(b => b.test(d, s)).map(b => b.id);
}

export function taskBaseXp(kind: Kind, members = 1): number {
  // A cluster pays for its additional study load without counting as extra
  // quests. Later members use a smaller increment than the first member.
  return Math.round(XP[kind] * (1 + Math.max(0, members - 1) * 0.65) / 10) * 10;
}
export function comboXp(kind: Kind, chain: number, members = 1): number {
  const mult = Math.min(2, 1 + 0.1 * Math.max(0, chain - 1));
  return Math.round((taskBaseXp(kind, members) * mult) / 10) * 10;
}
export { taskId, triageId };
