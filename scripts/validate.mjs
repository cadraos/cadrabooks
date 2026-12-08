// Offline checks for the plugin repo. No dependencies.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const errors = [];
const fail = (m) => errors.push(m);
const json = (p) => {
  try { return JSON.parse(readFileSync(join(root, p), 'utf8')); }
  catch (e) { fail(p + ': ' + e.message); return null; }
};

const SKILL_MAX = 2500;
const DESC_MAX = 300;
const SLUGS = ['ledger-journals','invoices-bills','contacts','bank-reconciliation','reports','consolidation-interco','settings'];

const mk = json('.claude-plugin/marketplace.json');
if (mk) {
  if (!mk.name) fail('marketplace.json: name missing');
  if (!mk.owner?.name) fail('marketplace.json: owner.name missing');
  if (!Array.isArray(mk.plugins) || mk.plugins.length !== 1) fail('marketplace.json: exactly one plugin expected');
  else {
    const p = mk.plugins[0];
    if (p.name !== 'cadrabooks') fail('marketplace.json: plugin name must be cadrabooks');
    if (p.source !== './plugins/cadrabooks') fail('marketplace.json: source must be ./plugins/cadrabooks');
  }
}
const pj = json('plugins/cadrabooks/.claude-plugin/plugin.json');
if (pj) {
  if (pj.name !== 'cadrabooks') fail('plugin.json: name must be cadrabooks');
  if (!/^\d+\.\d+\.\d+/.test(pj.version ?? '')) fail('plugin.json: semver version required');
  if (!pj.description) fail('plugin.json: description missing');
}
const mcp = json('plugins/cadrabooks/.mcp.json');
if (mcp) {
  const s = mcp.mcpServers?.cadrabooks;
  if (!s) fail('.mcp.json: mcpServers.cadrabooks missing');
  else {
    if (s.type !== 'http') fail('.mcp.json: type must be http');
    if (!/^https:\/\/[^\s@?#]+$/.test(s.url ?? '')) fail('.mcp.json: url must be a plain https URL');
    const extra = Object.keys(s).filter((k) => !['type', 'url'].includes(k));
    if (extra.length) fail('.mcp.json: only type and url allowed, found ' + extra.join(','));
  }
}

const skillsDir = join(root, 'plugins/cadrabooks/skills');
const walk = (d) => readdirSync(d).flatMap((n) => {
  const p = join(d, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const files = existsSync(skillsDir) ? walk(skillsDir) : [];
const skillDirs = existsSync(skillsDir) ? readdirSync(skillsDir).filter((n) => statSync(join(skillsDir, n)).isDirectory()) : [];
if (skillDirs.length && [...skillDirs].sort().join() !== [...SLUGS].sort().join()) fail('skills: expected slugs ' + SLUGS.join(',') + ' got ' + skillDirs.join(','));
for (const d of skillDirs) {
  const f = join(skillsDir, d, 'SKILL.md');
  if (!existsSync(f)) { fail(d + ': SKILL.md missing'); continue; }
  const t = readFileSync(f, 'utf8');
  const m = t.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) { fail(d + ': frontmatter missing'); continue; }
  const name = m[1].match(/^name:\s*(.+)$/m)?.[1].trim();
  const desc = m[1].match(/^description:\s*(.+)$/m)?.[1].trim().replace(/^["']|["']$/g, '');
  if (name !== d) fail(d + ': frontmatter name must equal folder');
  if (!desc) fail(d + ': description missing');
  else if (desc.length > DESC_MAX) fail(d + ': description ' + desc.length + ' > ' + DESC_MAX);
  if (t.length > SKILL_MAX) fail(d + ': SKILL.md ' + t.length + ' > ' + SKILL_MAX);
}

const patterns = [
  [/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/, 'email address'],
  [/\b(sk|pk|rk)_(live|test)_[A-Za-z0-9]{8,}/, 'secret-shaped string'],
  [/\bacck[_-][A-Za-z0-9]{8,}/, 'api key'],
  [/\bBearer\s+[A-Za-z0-9._-]{16,}/, 'bearer token'],
  [/\b(?:\d{1,3}\.){3}\d{1,3}\b/, 'IP address'],
  [/\b[A-Za-z0-9]{32,}\b/, 'long token-like string'],
  [/(api[_-]?key|secret|password|token)\s*[:=]\s*["']?[A-Za-z0-9+\/_-]{12,}/i, 'credential assignment'],
  [/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i, 'uuid'],
];
for (const f of walk(join(root, 'plugins'))) {
  const t = readFileSync(f, 'utf8');
  for (const [re, what] of patterns) if (re.test(t)) fail(relative(root, f) + ': contains ' + what);
}

if (errors.length) { console.error(errors.map((e) => 'FAIL ' + e).join('\n')); process.exit(1); }
console.log('ok: ' + files.length + ' skill files, ' + skillDirs.length + ' skills');
