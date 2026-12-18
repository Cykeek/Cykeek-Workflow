const fs = require('fs');
const path = require('path');
const required = ['frame','decompose','dispatch','combine','review','curate','gates','close'];
const folder = path.basename(path.resolve(__dirname, '..'));
const file = process.argv[2] || path.join(__dirname, 'evals.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const fail = (m) => { console.error('FAIL: ' + m); process.exit(1); };
if (!data || typeof data.skill !== 'string' || data.skill !== 'cykeek') fail('skill must be cykeek');
if (data.knowledge !== folder) fail('knowledge ' + data.knowledge + ' != folder ' + folder);
if (!Array.isArray(data.evals)) fail('evals array missing');
if (!Array.isArray(data.pipeline)) fail('pipeline array missing');
const ids = new Set();
for (const e of data.evals) {
  if (!Number.isInteger(e.id) || e.id < 1) fail('case id not positive integer');
  if (ids.has(e.id)) fail('duplicate id ' + e.id);
  ids.add(e.id);
  if (typeof e.prompt !== 'string' || !e.prompt.trim()) fail('empty prompt ' + e.id);
  if (!Array.isArray(e.assertions) || !e.assertions.length || e.assertions.some(a => typeof a !== 'string' || !a.trim())) fail('bad assertions ' + e.id);
}
const checks = new Map();
for (const p of data.pipeline) {
  if (!p || typeof p.check !== 'string' || typeof p.assertion !== 'string' || !p.assertion.trim()) fail('bad pipeline entry');
  if (checks.has(p.check)) fail('duplicate pipeline check ' + p.check);
  checks.set(p.check, p.assertion);
}
for (const k of required) if (!checks.has(k)) fail('missing pipeline check ' + k);
if (!/Frame/.test(checks.get('frame') || '')) fail('frame check lost Frame');
if (!/independent reviewer/.test(checks.get('review') || '')) fail('review check lost independent reviewer');
if (!/audit-only/.test(checks.get('dispatch') || '')) fail('dispatch check lost audit-only');
if (!/Curates/.test(checks.get('curate') || '')) fail('curate check lost curation');
console.log('PASS ' + data.knowledge + ': ' + data.evals.length + ' cases, ' + checks.size + ' pipeline checks');
