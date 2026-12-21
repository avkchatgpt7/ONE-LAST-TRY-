import assert from "node:assert/strict";
import { activeSubjects, SUBJECTS, NIGHTS, TOTAL_TASKS, TASK_INDEX, TRIAGE, dateOf, campaignClock, taskId } from "../src/data";
import { derive, freshSave, reducer, dueGates, gateColour, taskBaseXp, type Save } from "../src/game/logic";

const windows: Record<string, [number, number]> = {
  anat: [1, 50], organs: [1, 50], neuro: [1, 50], micro: [1, 25], bg: [1, 15], social: [1, 17], stats: [16, 32], ethics: [26, 38],
};
assert.equal(NIGHTS, 50);
assert.equal(SUBJECTS.length, 8);
assert.deepEqual([dateOf(1).getFullYear(), dateOf(1).getMonth(), dateOf(1).getDate()], [2026, 11, 21]);
assert.deepEqual([dateOf(50).getFullYear(), dateOf(50).getMonth(), dateOf(50).getDate()], [2027, 1, 8]);
assert.equal(campaignClock(new Date(2026, 11, 21)).night, 1);
assert.equal(campaignClock(new Date(2027, 1, 8)).night, 50);
assert.equal(campaignClock(new Date(2027, 1, 9)).phase, "post");
assert.equal(TRIAGE.length, 0, "recall is represented by explicit source-plan quests, not generic filler tasks");
for (let day = 1; day <= NIGHTS; day++) {
  const visible = activeSubjects(day);
  assert.deepEqual(visible.map(s => s.id), SUBJECTS.filter(s => s.days[day - 1].tasks.length > 0).map(s => s.id));
  assert.ok(visible.length >= 3 && visible.length <= 6, `visible subject count on day ${day}`);
}

const ids = new Set<string>();
for (const s of SUBJECTS) {
  assert.equal(s.days.length, 50);
  const [first, last] = windows[s.id];
  for (let day = 1; day <= 50; day++) {
    const plan = s.days[day - 1];
    assert.equal(plan.tasks.length > 0, day >= first && day <= last, `${s.id} activation window on day ${day}`);
    if (!plan.tasks.length) continue;
    assert.ok(plan.title && plan.brief?.length);
    for (const t of plan.tasks) {
      assert.ok(t.title && t.guide && t.members?.length && taskBaseXp(t.kind) > 0);
      assert.ok(!ids.has(t.id!), `unique task id ${t.id}`); ids.add(t.id!);
    }
  }
}
assert.equal(ids.size, TOTAL_TASKS);
assert.equal(TOTAL_TASKS, 1178);
const anat = SUBJECTS.find(s => s.id === "anat")!;
const organs = SUBJECTS.find(s => s.id === "organs")!;
const neuro = SUBJECTS.find(s => s.id === "neuro")!;
const micro = SUBJECTS.find(s => s.id === "micro")!;
assert.equal(anat.days.flatMap(d => d.tasks).filter(t => /^TOPIC \d+/.test(t.title)).length, 121);
assert.equal(organs.days.flatMap(d => d.tasks).filter(t => /^Theory — \d+\./.test(t.title)).length, 45);
assert.equal(neuro.days.flatMap(d => d.tasks).filter(t => /^TOPIC \d+/.test(t.title)).length, 74);
assert.equal(micro.days.flatMap(d => d.tasks).filter(t => /^TOPIC \d+/.test(t.title)).length, 196);
assert.ok(SUBJECTS.find(s => s.id === "stats")!.days[15].tasks.length > 0);
assert.ok(SUBJECTS.find(s => s.id === "ethics")!.days[25].tasks.length > 0);

const now = 1_800_000_000_000;
const secure = (s: Save, id: string): Save => {
  const m = TASK_INDEX.get(id)!;
  return reducer(s, m.sid === "neuro" && m.task.kind === "theory"
    ? { type: "assess", id, mask: 7, at: now, xp: taskBaseXp(m.task.kind, m.task.members?.length ?? 1) }
    : { type: "toggle", id, at: now, xp: taskBaseXp(m.task.kind, m.task.members?.length ?? 1) });
};
let save = freshSave();
const firstNeuro = taskId("neuro", 1, 0);
save = reducer(save, { type: "assess", id: firstNeuro, mask: 3, at: now, xp: 0 });
assert.equal(gateColour(3), "amber");
assert.equal(dueGates(save, 2).length, 1);
save = secure(save, firstNeuro);
assert.equal(dueGates(save, 2).length, 0);

for (let day = 1; day <= NIGHTS; day++) {
  for (const subject of SUBJECTS) {
    subject.days[day - 1].tasks.forEach((_, i) => { const id = taskId(subject.id, day, i); if (!save.done[id]) save = secure(save, id); });
  }
}
const result = derive(save);
assert.equal(result.doneCount, TOTAL_TASKS);
assert.equal(result.streak, 50);
assert.equal(result.campaignDone, true);
assert.equal(reducer(save, { type: "day", day: 99 }).day, 50);
console.log(`PASS: ${TOTAL_TASKS} quests across 50 days; eight subject windows; all 121 anatomy, 42 organs, 74 neuro, 98 microbiology topic mappings; save, gate, XP and campaign completion.`);

