import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const subjects = JSON.parse(await readFile(new URL('../src/data/kurukshetraPlan.json', import.meta.url), 'utf8'));
const dataIndex = await readFile(new URL('../src/data/index.ts', import.meta.url), 'utf8');
const windows = { anat:[1,45], organs:[1,45], neuro:[1,45], micro:[1,20], bg:[1,10], social:[1,13], stats:[11,27], ethics:[21,33] };
const expectedPrimaryRefs = { anat:121, organs:43, neuro:74, micro:98, bg:33, social:41, stats:75, ethics:26 };
const byId = new Map(subjects.map(s => [s.id,s]));
const ids = new Set();
let total = 0;

assert.equal(subjects.length,8,'Exactly eight subjects must be configured.');
assert.match(dataIndex,/export const NIGHTS = 45;/,'Campaign must contain 45 days.');
assert.match(dataIndex,/export const START = new Date\(2026, 11, 26\);/,'Campaign must start on 26 December 2026.');
const lastDay = new Date(2026,11,26); lastDay.setDate(lastDay.getDate()+44);
assert.equal(lastDay.toISOString().slice(0,10),'2027-02-08','Day 45 must be 8 February 2027.');

for (const [sid,[first,last]] of Object.entries(windows)) {
  const s=byId.get(sid); assert.ok(s,'Missing subject '+sid); assert.equal(s.days.length,45,sid+' must have a 45-day calendar.');
  for(let n=1;n<=45;n++) {
    const d=s.days[n-1];
    assert.equal(d.tasks.length>0,n>=first&&n<=last,sid+' active window mismatch on day '+n);
    for(const t of d.tasks) {
      assert.ok(t.title&&t.kind&&t.guide&&t.members?.length,sid+' day '+n+' has an incomplete task.');
      assert.ok(t.id&&!ids.has(t.id),'Duplicate or missing task id: '+t.id); ids.add(t.id); total++;
    }
  }
  const theory=s.days.flatMap(d=>d.tasks.filter(t=>t.kind==='theory'));
  let primary=theory.map(t=>String(t.ref)).filter(ref=>!/-REV$/.test(ref));
  if(sid==='micro') primary=primary.filter(ref=>/^T\d+$/.test(ref));
  const unique=new Set(primary);
  assert.equal(unique.size,expectedPrimaryRefs[sid],sid+' primary theory reference coverage mismatch.');
}

const neuro=byId.get('neuro');
const neuroRefs=new Set(neuro.days.flatMap(d=>d.tasks.filter(t=>t.kind==='theory').map(t=>String(t.ref))).filter(ref=>/^\d+$/.test(ref)));
assert.deepEqual(Array.from({length:74},(_,i)=>String(i+122)).filter(ref=>!neuroRefs.has(ref)),[],'Neuroanatomy topics 122–195 must all be represented.');
for(let day=1;day<=30;day++) assert.ok(neuro.days[day-1].tasks.some(t=>t.kind==='theory'),'Neuroanatomy day '+day+' must contain theory.');
console.log('PASS: '+total+' unique task IDs; 8 subject windows; 45-day campaign (26 Dec 2026–8 Feb 2027); primary theory reference counts checked.');
