import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const subjects = JSON.parse(await readFile(new URL('../src/data/kurukshetraPlan.json', import.meta.url), 'utf8'));
const windows = { anat:[1,50], organs:[1,50], neuro:[1,50], micro:[1,25], bg:[1,15], social:[1,17], stats:[16,32], ethics:[26,38] };
const ids = new Set(); let total = 0;
assert.equal(subjects.length, 8);
for (const s of subjects) {
  assert.equal(s.days.length,50,`${s.id} has 50 calendar slots`);
  const [a,b]=windows[s.id];
  for(let n=1;n<=50;n++){
    const d=s.days[n-1]; const active=d.tasks.length>0;
    assert.equal(active,n>=a&&n<=b,`${s.id} activation on campaign day ${n}`);
    for(const t of d.tasks){
      assert.ok(t.title&&t.kind&&t.guide&&t.members?.length,`${s.id} day ${n} task metadata`);
      assert.ok(!ids.has(t.id),`duplicate id ${t.id}`); ids.add(t.id); total++;
    }
  }
}
assert.equal(total,1178);
const get=id=>subjects.find(s=>s.id===id);
const count=(id,rx)=>get(id).days.flatMap(d=>d.tasks).filter(t=>rx.test(t.title)).length;
assert.equal(count('anat',/^TOPIC \d+/),121);
assert.equal(count('organs',/^Theory — \d+\./),45);
assert.equal(count('neuro',/^TOPIC \d+/),74);
assert.equal(count('micro',/^TOPIC \d+/),196);
assert.equal(new Set(get('organs').days.flatMap(d=>d.tasks).filter(t=>t.kind==='theory').map(t=>(t.title.match(/(\d+)\./)||[])[1]).filter(Boolean)).size,42);
assert.equal(new Set(get('micro').days.flatMap(d=>d.tasks).filter(t=>t.kind==='practical').map(t=>t.ref)).size,30);
assert.equal(get('stats').days[15].tasks.length>0,true);
assert.equal(get('stats').days[31].tasks.length>0,true);
assert.equal(get('ethics').days[25].tasks.length>0,true);
assert.equal(get('ethics').days[37].tasks.length>0,true);
console.log(`PASS: ${total} quests, 8 subjects, 50 campaign days, all subject activation windows and topic counts.`);
