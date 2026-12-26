import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const subjects = JSON.parse(await readFile(new URL('../src/data/kurukshetraPlan.json', import.meta.url), 'utf8'));
const dataIndex = await readFile(new URL('../src/data/index.ts', import.meta.url), 'utf8');
const windows = { anat:[1,45], organs:[1,45], neuro:[1,45], micro:[1,20], bg:[1,10], social:[1,13], stats:[11,27], ethics:[21,33] };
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
      assert.ok(Array.isArray(t.sourceRefs)&&t.sourceRefs.length,sid+' day '+n+' task lacks source traceability: '+t.title);
    }
  }
}

const numericRefs=(s,first,last,kind='theory')=>s.days.slice(first-1,last).flatMap(d=>d.tasks.filter(t=>t.kind===kind).map(t=>String(t.ref)));
const numericTopicRefs=(s,first,last)=>numericRefs(s,first,last).filter(ref=>/^\\d+$/.test(ref));
const exactRange=(refs,start,end)=>Array.from({length:end-start+1},(_,i)=>String(start+i)).filter(x=>!refs.includes(x));
const anatomyExpected=[...Array.from({length:45},(_,i)=>String(i+1)),...Array.from({length:34},(_,i)=>String(i+88)),...Array.from({length:42},(_,i)=>String(i+196))];
assert.deepEqual(anatomyExpected.filter(x=>!numericTopicRefs(byId.get('anat'),1,30).includes(x)),[],'Anatomy learning phase must cover all 121 syllabus topics.');
assert.equal(new Set(numericTopicRefs(byId.get('anat'),1,30)).size,121,'Anatomy must contain 121 unique first-pass topics.');
assert.equal(new Set(numericTopicRefs(byId.get('organs'),1,30)).size,42,'Internal organs must contain topics 46–87 exactly once in the learning phase.');
assert.equal(new Set(numericTopicRefs(byId.get('neuro'),1,30)).size,74,'Neuroanatomy must contain 74 unique topics in the learning phase.');
assert.equal(new Set(numericRefs(byId.get('micro'),1,13)).size,98,'Microbiology must contain 98 unique theory topics in the learning phase.');
assert.equal(new Set(numericRefs(byId.get('stats'),11,20)).size,75,'Medical Statistics must contain 75 unique first-pass items.');
assert.equal(new Set(numericTopicRefs(byId.get('social'),1,10)).size,41,'Social Medicine must contain all 41 numbered topics.');

const socialDays=[
 ['1','2','3','4'],['5','6','7'],['8','9','10','11'],['12','13','14','15'],
 ['16','17','18','19','20'],['21','22','23','38'],['39','40','41','37'],
 ['24','25','26'],['27','28','29','30','31'],['32','33','34','35','36']
];
for(let day=1;day<=10;day++){
 const refs=byId.get('social').days[day-1].tasks.filter(t=>t.kind==='theory').map(t=>String(t.ref));
 assert.deepEqual(refs,socialDays[day-1],'Social Medicine source topic allocation mismatch on day '+day);
}
for(let day=11;day<=13;day++) assert.ok(byId.get('social').days[day-1].tasks.every(t=>t.kind!=='theory'),'Social Medicine revision day '+day+' must not introduce new theory.');

for(const [sid,first,last] of [['anat',31,39],['organs',31,40],['neuro',31,43],['micro',14,19]]){
 for(let day=first;day<=last;day++) assert.ok(byId.get(sid).days[day-1].tasks.every(t=>t.kind!=='theory'),sid+' revision day '+day+' incorrectly labels revision as first-pass theory.');
}
const statsTitles=byId.get('stats').days.slice(20,27).flatMap(d=>d.tasks.map(t=>t.title)).join(' ');
for(const phrase of ['research, bias, sampling and scaling','graphs, descriptive statistics and the normal curve','standard error, estimation, correlation and regression','hypothesis testing, Z, t, F and chi-square','Full mock','fix weak areas','light final day']) assert.ok(statsTitles.toLowerCase().includes(phrase.toLowerCase()),'Statistics revision plan missing: '+phrase);

const ethicsRevision=byId.get('ethics').days.slice(28,32).flatMap(d=>d.tasks.map(t=>t.title)).join(' ');
for(const phrase of ['Topics 1–8','Topics 9–14','Topics 15–22','Topics 23–26']) assert.ok(ethicsRevision.includes(phrase),'Ethics revision block missing: '+phrase);

for(let day=1;day<=30;day++) assert.ok(byId.get('neuro').days[day-1].tasks.some(t=>t.kind==='theory'),'Neuroanatomy day '+day+' must contain first-pass theory.');
assert.ok(total>0);
console.log('PASS: '+total+' unique task IDs; 8 source-traced subject windows; exact Social Medicine day mapping; topic coverage; revision classification; detailed Statistics and Ethics revision blocks; 45-day campaign (26 Dec 2026–8 Feb 2027).');
