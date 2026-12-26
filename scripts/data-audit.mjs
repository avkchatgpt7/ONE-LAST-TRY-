import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const subjects = JSON.parse(await readFile(new URL('../src/data/kurukshetraPlan.json', import.meta.url), 'utf8'));
const windows = { anat:[1,46], organs:[1,46], neuro:[1,46], micro:[1,21], bg:[1,11], social:[1,13], stats:[12,28], ethics:[22,34] };
const ids = new Set(); let total = 0;
assert.equal(subjects.length,8);
for (const s of subjects) { assert.equal(s.days.length,46); const [a,b]=windows[s.id]; for(let n=1;n<=46;n++){ const d=s.days[n-1]; assert.equal(d.tasks.length>0,n>=a&&n<=b, s.id+' day '+n); for(const t of d.tasks){ assert.ok(t.title&&t.kind&&t.guide&&t.members?.length); assert.ok(t.id&&!ids.has(t.id)); ids.add(t.id); total++; } } }
const neuro = subjects.find(s => s.id === 'neuro');
const neuroTopics = neuro.days.slice(0,31).flatMap(d => d.tasks.filter(t => t.kind === 'theory').map(t => Number(t.title.match(/^(\\d+)\\./)?.[1])).filter(Number.isFinite));
const neuroUnique = [...new Set(neuroTopics)].sort((a,b) => a-b);
assert.equal(neuroUnique.length, 74, 'Neuroanatomy must include all 74 unique syllabus topics numbered 122–195');
assert.deepEqual(Array.from({length:74}, (_,i) => i+122).filter(n => !neuroUnique.includes(n)), [], 'Neuroanatomy syllabus topic missing');
for (let day=1; day<=31; day++) assert.ok(neuro.days[day-1].tasks.some(t => t.kind === 'theory'), 'Neuroanatomy day '+day+' must contain theory topics');
assert.ok(total>0); console.log('PASS: '+total+' unique quests, 8 subjects, 46 days, all subject windows, and 74 Neuroanatomy topics across 31 learning days.');
