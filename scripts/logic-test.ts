import assert from "node:assert/strict";
import { activeSubjects, SUBJECTS, NIGHTS, TOTAL_TASKS, dateOf, campaignClock, taskId } from "../src/data";
import { freshSave, reducer, derive, type Save } from "../src/game/logic";
const windows: Record<string,[number,number]>={anat:[1,45],organs:[1,45],neuro:[1,45],micro:[1,20],bg:[1,10],social:[1,13],stats:[11,27],ethics:[21,33]};
assert.equal(NIGHTS,45); assert.equal(SUBJECTS.length,8);
assert.deepEqual([dateOf(1).getFullYear(),dateOf(1).getMonth(),dateOf(1).getDate()],[2026,11,25]);
assert.deepEqual([dateOf(45).getFullYear(),dateOf(46).getMonth(),dateOf(46).getDate()],[2027,1,8]);
assert.equal(campaignClock(new Date(2026,11,26)).night,1); assert.equal(campaignClock(new Date(2027,1,8)).night,45);
const ids=new Set<string>(); for(const s of SUBJECTS){assert.equal(s.days.length,45);const [a,b]=windows[s.id];for(let day=1;day<=45;day++){const d=s.days[day-1];assert.equal(d.tasks.length>0,day>=a&&day<=b,s.id+' day '+day);if(d.tasks.length)assert.ok(d.brief?.length);for(const t of d.tasks){assert.ok(t.members?.length&&t.guide&&t.id&&!ids.has(t.id!));ids.add(t.id!);}}}
assert.equal(ids.size,TOTAL_TASKS); assert.ok(activeSubjects(1).length>=3); assert.ok(activeSubjects(45).length===3);
const now=1800000000000;let save=freshSave();for(let day=1;day<=46;day++)for(const s of SUBJECTS)s.days[day-1].tasks.forEach((t,i)=>{const id=taskId(s.id,day,i);save=reducer(save,s.id==="neuro"&&t.kind==="theory"?{type:"assess",id,mask:7,at:now,xp:100}:{type:"toggle",id,at:now,xp:100});});
assert.equal(derive(save).doneCount,TOTAL_TASKS); assert.equal(derive(save).campaignDone,true); console.log('PASS: '+TOTAL_TASKS+' quests across 45 days; schedule, dates, task IDs and save reducer.');
