import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const subjects = JSON.parse(await readFile(new URL('../src/data/kurukshetraPlan.json', import.meta.url), 'utf8'));
const windows = { anat:[1,46], organs:[1,46], neuro:[1,46], micro:[1,21], bg:[1,11], social:[1,13], stats:[12,28], ethics:[22,34] };
const ids = new Set(); let total = 0;
assert.equal(subjects.length,8);
for (const s of subjects) { assert.equal(s.days.length,46); const [a,b]=windows[s.id]; for(let n=1;n<=46;n++){ const d=s.days[n-1]; assert.equal(d.tasks.length>0,n>=a&&n<=b, s.id+' day '+n); for(const t of d.tasks){ assert.ok(t.title&&t.kind&&t.guide&&t.members?.length); assert.ok(t.id&&!ids.has(t.id)); ids.add(t.id); total++; } } }
assert.ok(total>0); console.log('PASS: '+total+' unique quests, 8 subjects, 46 days and all subject windows.');
