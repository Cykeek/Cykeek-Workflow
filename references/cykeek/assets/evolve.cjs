const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const DEFAULT_INBOX = path.join(os.homedir(), '.cykeek', 'evolution', 'inbox');
const KINDS = new Set(['rule', 'mechanism', 'trap', 'route', 'eval-gap']);
const AUTHORITIES = new Set(['user', 'session', 'reproduced']);
const STATUSES = new Set(['proposed', 'held', 'promoted', 'rejected', 'expired']);
const ID_RE = /^ev-\d{8}-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HASH_RE = /^(?:sha256:)?[a-f0-9]{64}$/;
const SESSION_RE = /^(?:sha256:)?[a-f0-9]{8,64}$/;
const CREATED_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/;
const SECRET_PATTERNS = [
  [/(?:^|[^A-Za-z0-9])sk-[A-Za-z0-9]/, 'secret pattern sk-'],
  [/ghp_/, 'secret pattern ghp_'],
  [/AKIA[0-9A-Z]{4,}/, 'secret pattern AKIA'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'private key header'],
  [/password=/i, 'secret pattern password='],
];
const PATH_PATTERNS = [
  [/(?:^|[^A-Za-z0-9])[A-Za-z]:[\\/]/, 'absolute path'],
  [/\\\\[A-Za-z0-9._-]+\\/, 'absolute path'],
  [/\\Users\\/i, 'absolute user path'],
  [/(?:^|[^A-Za-z0-9])\/(?:Users|home)\//, 'absolute user path'],
  [/~[\\/]/, 'user path'],
];

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith('--')) {
      positional.push(arg);
      continue;
    }
    const body = arg.slice(2);
    if (body.includes('=')) {
      const at = body.indexOf('=');
      flags[body.slice(0, at)] = body.slice(at + 1);
    } else if (i + 1 < argv.length && !argv[i + 1].startsWith('--')) {
      flags[body] = argv[++i];
    } else {
      flags[body] = true;
    }
  }
  return { positional, flags };
}

function opt(flags, name, fallback) {
  const value = flags[name];
  if (value === undefined) return fallback;
  if (value === true) {
    console.error('--' + name + ' requires a value');
    process.exit(2);
  }
  return value;
}

function listJson(inbox) {
  if (!fs.existsSync(inbox)) return [];
  return fs.readdirSync(inbox)
    .filter(name => name.endsWith('.json'))
    .sort()
    .map(name => path.join(inbox, name));
}

function normalize(text) {
  if (text === undefined || text === null) return '';
  return String(text).normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim().replace(/[.;:]+$/, '');
}

function fingerprintOf(card) {
  if (typeof card.fingerprint === 'string' && card.fingerprint) return card.fingerprint.replace(/^sha256:/, '');
  const target = card.target && typeof card.target === 'object' ? card.target : {};
  const basis = [normalize(card.kind), normalize(target.knowledge) + '#' + normalize(target.section), normalize(card.claim)].join('|');
  return crypto.createHash('sha256').update(basis).digest('hex');
}

function collectStrings(value, out = []) {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) for (const item of value) collectStrings(item, out);
  else if (value && typeof value === 'object') for (const item of Object.values(value)) collectStrings(item, out);
  return out;
}

function scanCard(card) {
  const reasons = [];
  for (const text of collectStrings(card)) {
    for (const [pattern, reason] of SECRET_PATTERNS) if (pattern.test(text)) reasons.push(reason);
    for (const [pattern, reason] of PATH_PATTERNS) if (pattern.test(text)) reasons.push(reason);
    if (/ses_/.test(text)) reasons.push('raw session id');
  }
  return [...new Set(reasons)];
}

function validateCard(card) {
  if (!card || typeof card !== 'object' || Array.isArray(card)) return ['card must be a JSON object'];
  const reasons = [];
  if (card.schema !== 1) reasons.push('schema must be 1');
  if (typeof card.id !== 'string' || !ID_RE.test(card.id)) reasons.push('id must match ev-YYYYMMDD-<slug>');
  if (card.fingerprint !== undefined && card.fingerprint !== null && (typeof card.fingerprint !== 'string' || !HASH_RE.test(card.fingerprint))) reasons.push('fingerprint must be a bare 64-hex sha256 (a sha256: prefix is normalized away)');
  if (typeof card.created !== 'string' || !CREATED_RE.test(card.created) || isNaN(Date.parse(card.created))) reasons.push('created must be an ISO timestamp');
  if (!KINDS.has(card.kind)) reasons.push('kind must be rule|mechanism|trap|route|eval-gap');
  const target = card.target;
  if (!target || typeof target !== 'object' || typeof target.knowledge !== 'string' || !target.knowledge.trim() || typeof target.hub !== 'string' || !target.hub.trim() || typeof target.section !== 'string' || !target.section.trim()) reasons.push('target must have knowledge, hub and section');
  if (typeof card.claim !== 'string' || !card.claim.trim()) reasons.push('claim must be non-empty');
  if (typeof card.failure !== 'string' || !card.failure.trim()) reasons.push('failure must be non-empty');
  if (!AUTHORITIES.has(card.authority)) reasons.push('authority must be user|session|reproduced');
  if (!Array.isArray(card.sessions) || card.sessions.some(session => typeof session !== 'string' || !SESSION_RE.test(session))) reasons.push('sessions must be 8-64 hex hashes');
  if (!Array.isArray(card.evidence)) reasons.push('evidence must be an array');
  if (card.scope === undefined || card.scope === null || (typeof card.scope === 'string' && !card.scope.trim())) reasons.push('scope is required');
  const proposal = card.proposal;
  if (!proposal || typeof proposal !== 'object' || Array.isArray(proposal)) {
    reasons.push('proposal is required');
  } else {
    if (typeof proposal.anchor !== 'string' || !proposal.anchor.trim()) reasons.push('proposal.anchor must be non-empty');
    if (typeof proposal.markdown !== 'string' || !proposal.markdown.trim()) reasons.push('proposal.markdown must be non-empty');
    const spec = proposal.eval;
    if (!spec || typeof spec !== 'object' || Array.isArray(spec)) {
      reasons.push('proposal.eval is required');
    } else {
      if (typeof spec.prompt !== 'string' || !spec.prompt.trim()) reasons.push('proposal.eval.prompt must be non-empty');
      if (!Array.isArray(spec.assertions) || !spec.assertions.length || spec.assertions.some(assertion => typeof assertion !== 'string' || !assertion.trim())) reasons.push('proposal.eval.assertions must be non-empty strings');
    }
  }
  if (!STATUSES.has(card.status)) reasons.push('status must be proposed|held|promoted|rejected|expired');
  const redactionsOk = Array.isArray(card.redactions) && card.redactions.every(entry => typeof entry === 'string' && entry.trim());
  if (!redactionsOk) reasons.push('redactions must be an array of field paths');
  return reasons;
}

function cmdValidate(flags) {
  const inbox = opt(flags, 'inbox', DEFAULT_INBOX);
  const failures = [];
  let count = 0;
  for (const file of listJson(inbox)) {
    let card;
    try {
      card = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (err) {
      failures.push(file + ': invalid JSON: ' + err.message);
      continue;
    }
    const reasons = [...new Set([...validateCard(card), ...scanCard(card)])];
    if (reasons.length) for (const reason of reasons) failures.push(file + ': ' + reason);
    else count++;
  }
  if (failures.length) {
    for (const line of failures) console.error(line);
    process.exitCode = 1;
    return;
  }
  console.log('PASS ' + count + ' cards');
}

function groupCards(cards) {
  const groups = new Map();
  for (const card of cards) {
    const fingerprint = fingerprintOf(card);
    let group = groups.get(fingerprint);
    if (!group) {
      group = {
        fingerprint,
        target: card.target && typeof card.target === 'object' ? card.target : {},
        claim: typeof card.claim === 'string' ? card.claim : '',
        sessions: new Set(),
        cards: new Set(),
        authority: new Set(),
      };
      groups.set(fingerprint, group);
    }
    if (Array.isArray(card.sessions)) for (const session of card.sessions) if (typeof session === 'string') group.sessions.add(session.replace(/^sha256:/, ''));
    if (typeof card.id === 'string') group.cards.add(card.id);
    if (typeof card.authority === 'string') group.authority.add(card.authority);
  }
  const keyOf = group => JSON.stringify([group.target.knowledge || '', group.target.hub || '', group.target.section || '', group.claim]);
  const fingerprintsByKey = new Map();
  for (const group of groups.values()) {
    const key = keyOf(group);
    if (!fingerprintsByKey.has(key)) fingerprintsByKey.set(key, new Set());
    fingerprintsByKey.get(key).add(group.fingerprint);
  }
  const rows = [];
  for (const group of groups.values()) {
    const conflict = fingerprintsByKey.get(keyOf(group)).size > 1;
    const ready = group.authority.has('user') || group.authority.has('reproduced') || group.sessions.size >= 2;
    let status = 'pending';
    if (conflict) status = 'held';
    else if (ready) status = 'ready';
    rows.push({
      status,
      target: group.target,
      claim: group.claim,
      sessions: group.sessions.size,
      cards: [...group.cards].sort(),
      fingerprint: group.fingerprint,
    });
  }
  rows.sort((a, b) => a.status.localeCompare(b.status) || a.fingerprint.localeCompare(b.fingerprint));
  return rows;
}

function oneLine(text) {
  return String(text).replace(/\s+/g, ' ').trim();
}

function targetText(target) {
  return [target.knowledge, target.hub, target.section].filter(value => typeof value === 'string' && value).join('/');
}

function cmdPlan(flags) {
  const inbox = opt(flags, 'inbox', DEFAULT_INBOX);
  const cards = [];
  for (const file of listJson(inbox)) {
    let card;
    try {
      card = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (err) {
      console.error(file + ': invalid JSON');
      continue;
    }
    if (!card || typeof card !== 'object' || Array.isArray(card)) {
      console.error(file + ': card must be an object');
      continue;
    }
    cards.push(card);
  }
  const rows = groupCards(cards);
  if (flags.json) {
    console.log(JSON.stringify(rows, null, 2));
    return;
  }
  for (const row of rows) {
    console.log([row.status, targetText(row.target), oneLine(row.claim), 'sessions=' + row.sessions, 'cards=' + row.cards.join(',')].join('\t'));
  }
}

function refuse(reason) {
  console.error('refused: ' + reason);
  process.exit(1);
}

function git(repo, args) {
  return spawnSync('git', args, { cwd: repo, encoding: 'utf8' });
}

function firstString(...values) {
  for (const value of values) if (typeof value === 'string' && value.trim()) return value;
  return '';
}

function defaultBase(repo) {
  for (const name of ['main', 'master']) {
    const found = spawnSync('git', ['rev-parse', '--verify', '--quiet', 'refs/heads/' + name], { cwd: repo });
    if (found.status === 0) return name;
  }
  return 'main';
}

function shellQuote(value) {
  const text = String(value);
  if (/^[A-Za-z0-9_.,:/=@%+-]+$/.test(text)) return text;
  return '"' + text.replace(/([\\$"`])/g, '\\$1') + '"';
}

function ghState() {
  const version = spawnSync('gh', ['--version'], { encoding: 'utf8' });
  if (version.error || version.status !== 0) return { ok: false, reason: 'gh absent' };
  const auth = spawnSync('gh', ['auth', 'status'], { encoding: 'utf8' });
  if (auth.status !== 0) return { ok: false, reason: 'gh unauthenticated' };
  return { ok: true };
}

function runStep(command, args, repo) {
  const result = spawnSync(command, args, { cwd: repo, stdio: 'inherit' });
  if (result.error) {
    console.error(command + ': ' + result.error.message);
    process.exit(127);
  }
  if (result.status !== 0) process.exit(result.status === null ? 1 : result.status);
}

function autoProposal(inbox) {
  const cards = [];
  for (const file of listJson(inbox)) {
    let card;
    try {
      card = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (err) {
      continue;
    }
    if (card && typeof card === 'object' && !Array.isArray(card)) cards.push(card);
  }
  const ready = groupCards(cards).find(row => row.status === 'ready');
  if (!ready) refuse('auto: no ready group in ' + inbox);
  const members = cards.filter(card => fingerprintOf(card) === ready.fingerprint);
  const base = members[0];
  const created = members.map(card => card.created).filter(value => typeof value === 'string').sort()[0];
  return {
    ...base,
    created: created || base.created,
    sessions: [...new Set(members.flatMap(card => Array.isArray(card.sessions) ? card.sessions : []))],
    evidence: members.flatMap(card => Array.isArray(card.evidence) ? card.evidence : []),
    proposal: members.map(card => card.proposal).find(value => value && typeof value === 'object'),
  };
}

function cmdPr(flags) {
  const repo = opt(flags, 'repo', process.cwd());
  const proposalFile = opt(flags, 'proposal', null);
  if (!proposalFile && !flags.auto) refuse('--proposal FILE is required');
  const reviewFile = opt(flags, 'review', flags.auto ? path.join(repo, '.cykeek', 'verify', 'evolve-review.md') : null);
  if (!reviewFile) refuse('--review FILE is required');
  let proposal;
  if (proposalFile) {
    try {
      proposal = JSON.parse(fs.readFileSync(proposalFile, 'utf8'));
    } catch (err) {
      refuse('proposal: ' + err.message);
    }
  } else {
    proposal = autoProposal(opt(flags, 'inbox', DEFAULT_INBOX));
  }
  let review;
  try {
    review = fs.readFileSync(reviewFile, 'utf8');
  } catch (err) {
    refuse('review: ' + err.message);
  }
  const verdict = review.split(/\r?\n/).map(line => line.trim()).find(line => line);
  if (verdict !== 'PASS') refuse('review: first non-empty line must be PASS');
  const head = git(repo, ['rev-parse', '--abbrev-ref', 'HEAD']);
  if (head.status !== 0) refuse('repo: ' + (head.stderr || head.stdout || 'not a git repository').trim());
  const current = head.stdout.trim();
  if (current === 'main' || current === 'master') refuse('current branch ' + current + ' is protected');
  if (current === 'HEAD') refuse('detached HEAD');
  const dirty = git(repo, ['status', '--porcelain']);
  if (dirty.status !== 0) refuse('repo: ' + (dirty.stderr || '').trim());
  if (dirty.stdout.trim()) refuse('worktree is dirty');
  const nested = proposal.proposal && typeof proposal.proposal === 'object' ? proposal.proposal : {};
  const branch = firstString(proposal.branch, nested.branch) || current;
  const base = firstString(proposal.base, nested.base) || defaultBase(repo);
  const title = firstString(proposal.title, proposal.claim, nested.anchor, proposal.id) || branch;
  const body = firstString(proposal.body, nested.markdown, proposal.summary);
  const pushArgs = ['push', '-u', 'origin', branch];
  const createArgs = ['pr', 'create', '--base', base, '--head', branch, '--title', title, '--body', body];
  if (!flags.execute) {
    console.log('git ' + pushArgs.map(shellQuote).join(' '));
    console.log('gh ' + createArgs.map(shellQuote).join(' '));
    const gh = ghState();
    if (!gh.ok) console.error('UNVERIFIED ' + gh.reason);
    return;
  }
  if (!/^evolve\//.test(branch) || branch === 'main' || branch === 'master') refuse('execute requires an evolve/ branch, got ' + branch);
  const gh = ghState();
  if (!gh.ok) {
    console.error('UNVERIFIED ' + gh.reason);
    process.exit(1);
  }
  runStep('git', pushArgs, repo);
  runStep('gh', createArgs, repo);
}

function main() {
  const { positional, flags } = parseArgs(process.argv.slice(2));
  const command = positional[0];
  if (command === 'validate') return cmdValidate(flags);
  if (command === 'plan') return cmdPlan(flags);
  if (command === 'pr') return cmdPr(flags);
  console.error('usage: evolve.cjs validate|plan|pr [options]');
  process.exit(2);
}

main();
