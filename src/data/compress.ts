import { D, type Brief, type DayPlan, type Subject, type Task } from "./types";

/**
 * The supplied dossiers were written as 14 sessions. This layer folds them into
 * campaign days without dropping a single topic: grouped sessions simply carry the
 * tasks, guidance and assessments of both source sessions, and every internal
 * "Day N" cross-reference is renumbered to the compressed calendar.
 */

const LOAD_RANK: Record<string, number> = {
  light: 0, standard: 1, medium: 1, "medium-heavy": 2, heavy: 3, final: 4,
};

const DAY_TOKEN = /\b(Days?|Nights?)\s+((?:\d{1,2}\s*(?:,|-|–|and|to)?\s*)+)/g;

export function remapDayNumbers(text: string, map: number[]): string {
  return text.replace(DAY_TOKEN, (_whole, word: string, nums: string) =>
    `${word} ${nums.replace(/\d{1,2}/g, (n) => {
      const v = Number(n);
      return v >= 1 && v <= map.length ? String(map[v - 1]) : n;
    })}`);
}

function referencedDays(text: string): number[] {
  const out: number[] = [];
  for (const m of text.matchAll(DAY_TOKEN)) {
    for (const n of m[2].matchAll(/\d{1,2}/g)) out.push(Number(n[0]));
  }
  return out;
}

function mergeBriefs(items: Brief[], merged: boolean, night: number): Brief[] {
  const order: string[] = [];
  const acc = new Map<string, string[]>();
  for (const [label, text] of items) {
    if (!acc.has(label)) { acc.set(label, []); order.push(label); }
    acc.get(label)!.push(text);
  }
  const out: Brief[] = order.map(label => [label, acc.get(label)!.join(" ")] as Brief);
  if (merged) {
    out.unshift([
      "Merged session",
      `Night ${night} folds two sessions of the original dossier into one. Nothing was cut: every topic, practical, slide and assessment from both is listed below, in the printed order. Treat the assessment as the closing gate, and if the night overruns carry the last item into the next recall rather than skipping it.`,
    ]);
  }
  return out;
}

function buildRecall(sources: DayPlan[], map: number[], night: number, merged: boolean): string {
  if (!merged) return remapDayNumbers(sources[0].recall || "", map);
  const prior = new Set<number>();
  for (const s of sources) {
    for (const d of referencedDays(s.recall || "")) {
      if (d >= 1 && d <= map.length) {
        const next = map[d - 1];
        if (next !== night) prior.add(next);
      }
    }
  }
  const list = [...prior].sort((a, b) => b - a);
  const head = list.length
    ? `Closed-book recall of Night${list.length > 1 ? "s" : ""} ${list.join(", ")}`
    : "Closed-book recall of the preceding night";
  return `${head}, then re-test every open amber or red item. Both folded sessions are in scope.`;
}

export interface CompressOptions {
  titles?: Record<number, string>;
  loads?: Record<number, string>;
  handoff?: Brief[];
}

export function compressSubject(subject: Subject, groups: number[][], options: CompressOptions = {}): Subject {
  const total = subject.days.length;
  const flat = groups.flat();
  if (flat.length !== total || new Set(flat).size !== total || flat.some(d => d < 1 || d > total)) {
    throw new Error(`${subject.id}: compression must cover every source session exactly once`);
  }

  const map: number[] = new Array(total);
  groups.forEach((group, i) => group.forEach(d => { map[d - 1] = i + 1; }));

  const days: DayPlan[] = groups.map((group, i) => {
    const night = i + 1;
    const sources = group.map(d => subject.days[d - 1]);
    const merged = group.length > 1;

    const load = options.loads?.[night] ?? sources.reduce(
      (best, s) => ((LOAD_RANK[s.load.toLowerCase()] ?? 1) > (LOAD_RANK[best.toLowerCase()] ?? 1) ? s.load : best),
      sources[0].load,
    );

    let tasks: Task[] = sources.flatMap(s => s.tasks);
    // On a folded night the assessment closes the session rather than sitting
    // between the two halves.
    if (merged) tasks = [...tasks.filter(t => t.kind !== "exam"), ...tasks.filter(t => t.kind === "exam")];
    tasks = tasks.map(t => ({ ...t, guide: remapDayNumbers(t.guide, map) }));

    const brief = mergeBriefs(
      sources.flatMap(s => (s.brief || []).map(([l, t]) => [l, remapDayNumbers(t, map)] as Brief)),
      merged, night,
    );

    const title = merged
      ? (options.titles?.[night] ?? sources.map(s => s.title).join(" + "))
      : sources[0].title;

    return D(title, load, tasks, brief, buildRecall(sources, map, night, merged), sources.some(s => s.replacesRecall));
  });

  return {
    ...subject,
    days,
    protocol: subject.protocol?.map(([l, t]) => [l, remapDayNumbers(t, map)] as Brief),
    handoff: options.handoff ?? subject.handoff?.map(([l, t]) => [l, remapDayNumbers(t, map)] as Brief),
  };
}