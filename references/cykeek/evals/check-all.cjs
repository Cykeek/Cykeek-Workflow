const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const root = path.resolve(__dirname, '..', '..', '..');
const refs = path.join(root, 'references');
const folders = ['cykeek','android','apple-design','design','motion','glass','code','domain','infra','integrations','rea','rust','gpui','rune','windows','security'];
const required = ['frame','decompose','dispatch','combine','review','curate','gates','close'];
const expectedCases = 211;
const expectedIds = {"android":[67,68,69,70,193,194,195,196,197,198,199,200,201,202],"apple-design":[143],"code":[40,41,74,75,76,77,126,128,161,162,163,164],"cykeek":[1,3,5,6,8,9,12,13,14,20,21,22,23,24,28,29,30,31,32,33,34,35,36,37,38,39,42,43,44,45,57,58,59,60,61,62,72,73,78,91,92,95,96,97,98,99,102,103,104,105,106,107,112,113,114,115,116,117,125,135,136,139,147,148,149,150,151,152,153,155,157,158,181,182,183,184,185,186,187,188,189,190,191,192,203,204,205,206,207,208,209,210,211],"design":[2,4,10,11,15,16,17,19,46,47,48,49,50,51,52,56,64,71,85,86,87,88,89,90,100,101,127,129,130,133,134,154,156,159,160,168,169,170,171,172,173,174,175,176,177,178,179,180],"domain":[],"glass":[137,138],"gpui":[118,119,120],"infra":[144,145,146],"integrations":[],"motion":[7,18,25,26,27,53,54,55,63,65,66,93,94],"rea":[140,141,142],"rune":[165,166,167],"rust":[108,109,110,111,131,132],"security":[79,80,81,82,83,84],"windows":[121,122,123,124]};
const oldFlat = ['process','agents','context','workspace','review','design','ui-traps','ui-sdk','platform','motion','motion-stack','graphics','glass','apple-design','android','windows','gpui','rune','rust','code','domain','security','infra','integrations','rea-targets','rea-evidence','rea-environments','rea-development'];
const errors = [];
const fail = (m) => errors.push(m);
const walk = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
};
const rel = (p) => path.relative(root, p).replace(/\\/g, '/');
const lineCount = (s) => s.replace(/\r?\n$/, '').split(/\r?\n/).length;
const tailSource = (file) => {
  const lines = fs.readFileSync(file, 'utf8').trimEnd().split(/\r?\n/);
  return /^<!-- source: .+ -->$/.test(lines[lines.length - 1] || '');
};
const allowedRoot = new Set(['.cykeek','.git','.gitattributes','.gitignore','references','SKILL.md','AGENTS.md','README.md','HEARTBEAT.md']);
for (const e of fs.readdirSync(root)) if (!allowedRoot.has(e)) fail('unexpected root entry ' + e);
for (const stale of ['evals','assets']) if (fs.existsSync(path.join(root, stale))) fail('stale root dir ' + stale);
const actualFolders = fs.readdirSync(refs, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name).sort();
if (JSON.stringify(actualFolders) !== JSON.stringify([...folders].sort())) fail('knowledge folders differ: ' + actualFolders.join(','));
const index = path.join(refs, 'INDEX.md');
if (!fs.existsSync(index) || !tailSource(index)) fail('references/INDEX.md missing or no source line');
let pipelineCanon = null;
const seenIds = new Set();
let totalCases = 0;
for (const k of folders) {
  const dir = path.join(refs, k);
  if (!fs.existsSync(dir)) continue;
  const hub = path.join(dir, k + '.md');
  if (!fs.existsSync(hub)) fail(k + ': missing hub ' + k + '.md');
  else {
    const n = lineCount(fs.readFileSync(hub, 'utf8'));
    if (n > 300) fail(k + ': hub ' + n + ' lines > 300');
    if (!tailSource(hub)) fail(k + ': hub lacks source line');
  }
  for (const need of ['deps.md','evals/evals.json','evals/check.cjs','evals/README.md']) {
    const p = path.join(dir, need);
    if (!fs.existsSync(p)) fail(k + ': missing ' + need);
  }
  for (const p of walk(dir)) {
    const r = rel(p);
    const name = path.basename(p);
    if (p.endsWith('.md')) {
      const n = lineCount(fs.readFileSync(p, 'utf8'));
      if (n > 300) fail(r + ': ' + n + ' lines > 300');
      if (!tailSource(p)) fail(r + ': missing source line');
    }
    if (!/\.(md|json|cjs|html|ts)$/.test(name)) fail(r + ': unexpected file type');
    if (/^(package(-lock)?\.json|node_modules|\.git)/.test(r.split('/').slice(2).join('/'))) fail(r + ': generated/dependency artifact');
  }
  const evalsPath = path.join(dir, 'evals', 'evals.json');
  if (!fs.existsSync(evalsPath)) continue;
  let data;
  try { data = JSON.parse(fs.readFileSync(evalsPath, 'utf8')); } catch (e) { fail(k + ': invalid JSON ' + e.message); continue; }
  if (data.skill !== 'cykeek') fail(k + ': skill != cykeek');
  if (data.knowledge !== k) fail(k + ': knowledge != ' + k);
  if (!Array.isArray(data.evals)) { fail(k + ': evals not array'); continue; }
  totalCases += data.evals.length;
  if (JSON.stringify(data.evals.map(e => e.id)) !== JSON.stringify(expectedIds[k])) fail(k + ': case IDs/order differ from original');
  for (const e of data.evals) {
    if (!Number.isInteger(e.id) || e.id < 1) fail(k + ': bad case id ' + e.id);
    if (seenIds.has(e.id)) fail('duplicate global case id ' + e.id);
    seenIds.add(e.id);
    if (typeof e.prompt !== 'string' || !e.prompt.trim()) fail(k + ': empty prompt ' + e.id);
    if (!Array.isArray(e.assertions) || !e.assertions.length || e.assertions.some(a => typeof a !== 'string' || !a.trim())) fail(k + ': bad assertions ' + e.id);
  }
  if (!Array.isArray(data.pipeline)) { fail(k + ': pipeline not array'); continue; }
  const keys = data.pipeline.map(p => p && p.check);
  for (const r of required) if (!keys.includes(r)) fail(k + ': missing pipeline ' + r);
  if (new Set(keys).size !== keys.length) fail(k + ': duplicate pipeline key');
  for (const p of data.pipeline) if (!p || typeof p.assertion !== 'string' || !p.assertion.trim()) fail(k + ': empty pipeline assertion');
  const canon = JSON.stringify(data.pipeline);
  if (pipelineCanon === null) pipelineCanon = canon;
  else if (canon !== pipelineCanon) fail(k + ': pipeline assertions drift from cykeek');
  const run = spawnSync(process.execPath, [path.join(dir, 'evals', 'check.cjs')], { encoding: 'utf8' });
  if (run.status !== 0) fail(k + ': local check failed: ' + (run.stderr || run.stdout).trim());
}
if (totalCases !== expectedCases) fail('total cases ' + totalCases + ' != ' + expectedCases);
if (seenIds.size !== expectedCases) fail('unique ids ' + seenIds.size + ' != ' + expectedCases);
const prose = [path.join(root, 'SKILL.md'), path.join(root, 'README.md'), path.join(root, 'AGENTS.md'), index, ...walk(refs).filter(p => /\.(md|json)$/.test(p))];
for (const p of prose) {
  const s = fs.readFileSync(p, 'utf8');
  const r = rel(p);
  if (p === path.join(root, 'SKILL.md') && lineCount(s) > 496) fail('SKILL.md > 496 lines');
  if (p === path.join(root, 'AGENTS.md') && lineCount(s) > 240) fail('AGENTS.md > 240 lines');
  for (const ln of s.split(/\r?\n/)) {
    if (ln.includes('github.com/') || ln.includes('<!-- source:')) continue;
    for (const m of ln.matchAll(/references\/[A-Za-z0-9_.\-\/]+\.(?:md|html|json|cjs)/g)) {
      if (!fs.existsSync(path.join(root, m[0]))) fail(r + ': missing path ' + m[0]);
    }
    for (const n of oldFlat) {
      const re = new RegExp('(?<![A-Za-z0-9_./-])references/' + n.replace(/-/g, '\\-') + '\\.md\\b');
      if (re.test(ln)) fail(r + ': stale flat path references/' + n + '.md');
    }
  }
}
const hb = path.join(root, 'HEARTBEAT.md');
if (lineCount(fs.readFileSync(hb, 'utf8')) > 40) fail('HEARTBEAT.md > 40 lines');
const agents = fs.readFileSync(path.join(root, 'AGENTS.md'), 'utf8');
if ((agents.match(/<!-- cykeek:begin -->/g) || []).length !== 1 || (agents.match(/<!-- cykeek:end -->/g) || []).length !== 1) fail('AGENTS.md markers not balanced');
const gateFile = fs.readFileSync(path.join(refs, 'cykeek', 'references', 'process.md'), 'utf8');
for (const g of ['Orient','Frame','Route','Contract','Slice','Prove','Show','Close']) if (!new RegExp('\\| \\d \\| ' + g + ' \\|').test(gateFile)) fail('process gates missing ' + g);
if (errors.length) { console.error('FAIL (' + errors.length + ')\n' + errors.map(e => ' - ' + e).join('\n')); process.exit(1); }
console.log('PASS references: ' + folders.length + ' knowledge folders, ' + totalCases + ' unique domain cases, ' + required.length + ' shared pipeline checks, paths/caps/source lines valid');
