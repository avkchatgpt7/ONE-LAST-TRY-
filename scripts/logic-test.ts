import assert from "node:assert/strict";
import { SUBJECTS, NIGHTS, TOTAL_TASKS, TASK_INDEX, TRIAGE, TRIAGE_XP, taskId, triageId, dateOf, campaignClock, recallAssessment } from "../src/data";
import { derive, freshSave, reducer, dueGates, gateColour, comboXp, taskBaseXp, type Save } from "../src/game/logic";

const byId = (id: string) => SUBJECTS.find(s => s.id === id)!;
const [neuro, anatomy, micro, bg, organs] = SUBJECTS;
assert.equal(NIGHTS, 12);
assert.equal(SUBJECTS.length, 5);
assert.equal(dateOf(1).getDate(), 29);
assert.equal(dateOf(1).getMonth(), 10);
assert.equal(dateOf(1).getDay(), 0);
assert.equal(dateOf(12).getDate(), 10);
assert.equal(dateOf(12).getMonth(), 11);
assert.equal(dateOf(12).getFullYear(), 2026);
assert.equal(campaignClock(new Date(2026, 10, 28)).phase, "pre");
assert.equal(campaignClock(new Date(2026, 10, 29)).night, 1);
assert.equal(campaignClock(new Date(2026, 11, 10)).night, 12);
assert.equal(campaignClock(new Date(2026, 11, 11)).phase, "post");

for (const subject of SUBJECTS) {
  assert.equal(subject.days.length, 12, `${subject.name}: 12 days`);
  assert.ok(subject.protocol?.length && subject.handoff?.length, `${subject.name}: protocol and handoff`);
  for (const day of subject.days) {
    assert.ok(day.title && day.tasks.length && day.brief?.length, `${subject.name}: populated day`);
    for (const task of day.tasks) assert.ok(task.title && task.guide && task.ref && taskBaseXp(task.kind) > 0);
    if (day.replacesRecall) assert.ok(day.tasks.some(t => t.kind === "exam"), `${subject.name}: linked assessment exists`);
  }
}

const count = (s: typeof neuro, kind: string) => s.days.flatMap(d => d.tasks).filter(t => t.kind === kind).length;
assert.equal(count(anatomy, "theory"), 51, "all 51 limb topics are separate quests");
assert.equal(count(micro, "theory"), 46, "all 46 microbiology theory topics are retained");
assert.equal(count(micro, "lab"), 28, "all 28 microbiology practicals are independently checkable");
assert.equal(count(neuro, "theory"), 46, "neuroanatomy topic coverage");
assert.equal(count(neuro, "practical"), 11, "daily neuroanatomy practicals for Days 1–11");
assert.equal(count(neuro, "slide"), 3, "neuro slide sets");
assert.equal(count(organs, "theory"), 22, "internal organs theory topics");
assert.equal(count(organs, "slide"), 8, "histology slide sets");
assert.equal(count(bg, "theory"), 57, "Bulgarian unit quests");
assert.equal(count(bg, "drill"), 12, "daily Bulgarian speaking practice");
assert.equal(count(bg, "exam"), 1, "three-semester Bulgarian mock");
assert.equal(TRIAGE.length, 6, "daily review exists for all six subjects");
assert.ok(TOTAL_TASKS > 300, `major objectives tracked: ${TOTAL_TASKS}`);

const neuroDay7Mock = recallAssessment("neuro", 7)!;
const anatomyDay6Mock = recallAssessment("anat", 6)!;
const microbiologyDay12Mock = recallAssessment("micro", 12)!;
const bgDay12Mock = recallAssessment("bg", 12)!;
const organsDay10Mock = recallAssessment("organs", 10)!;
assert.ok(neuroDay7Mock && anatomyDay6Mock && microbiologyDay12Mock && bgDay12Mock && organsDay10Mock);
assert.equal(recallAssessment("anat", 5), undefined);

const now = 1_800_000_000_000;
const secure = (s: Save, id: string): Save => {
  const m = TASK_INDEX.get(id)!;
  const xp = taskBaseXp(m.task.kind);
  return reducer(s, m.sid === "neuro" && m.task.kind === "theory"
    ? { type: "assess", id, mask: 7, at: now, xp }
    : { type: "toggle", id, at: now, xp });
};
function clearNight(s: Save, day: number) {
  for (const subject of SUBJECTS) subject.days[day - 1].tasks.forEach((_, i) => {
    const id = taskId(subject.id, day, i);
    if (!s.done[id]) s = secure(s, id);
  });
  for (const item of TRIAGE) if (!recallAssessment(item.sid, day)) {
    s = reducer(s, { type: "toggle", id: triageId(item.sid, day), xp: TRIAGE_XP, at: now });
  }
  return s;
}

let save = freshSave();
assert.equal(derive(save).totalXp, 0);
const neuroTask = taskId("neuro", 1, 0);
save = reducer(save, { type: "assess", id: neuroTask, mask: 3, at: now, xp: 0 });
assert.equal(gateColour(3), "amber");
assert.equal(gateColour(1), "red");
assert.equal(derive(save).totalXp, 0);
assert.equal(dueGates(save, 2)[0][0], neuroTask);
save = secure(save, neuroTask);
assert.equal(derive(save).doneCount, 1);
assert.equal(dueGates(save, 2).length, 0);
assert.equal(comboXp("theory", 99), 200);
assert.equal(taskBaseXp("lab"), 150);

save = clearNight(save, 1);
assert.equal(derive(save).streak, 1);
save = clearNight(save, 2);
assert.equal(derive(save).streak, 2);
save = clearNight(save, 4);
assert.equal(derive(save).streak, 1, "missed calendar night breaks the streak");

const exam = recallAssessment("organs", 10)!;
save = secure(save, exam);
assert.equal(derive(save).triageCount[9], 1, "assessment automatically clears linked triage");
save = reducer(save, { type: "toggle", id: triageId("organs", 10), xp: TRIAGE_XP, at: now });
assert.equal(derive(save).triageCount[9], 1, "linked triage cannot be double-claimed");

save = freshSave();
for (let day = 1; day <= NIGHTS; day++) save = clearNight(save, day);
const result = derive(save);
assert.equal(result.doneCount, TOTAL_TASKS);
assert.equal(result.streak, NIGHTS);
assert.ok(result.campaignDone);
assert.equal(result.totalXp, result.nightXp.reduce((a, b) => a + b, 0));
assert.equal(reducer(save, { type: "day", day: 99 }).day, NIGHTS);
console.log(`PASS: ${TOTAL_TASKS} major quests across 12 days; 51 anatomy topics, 28 microbiology practicals, neuro practicals and slides, 22 histology topics, Bulgarian units and daily triage.`);
console.log("PASS: three-gate neuro assessment, linked mock/triage, XP, streaks and full campaign victory.");
