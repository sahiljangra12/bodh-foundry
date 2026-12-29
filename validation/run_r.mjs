// Runs every ```r run``` block in real R (webR, R compiled to WebAssembly) and stores the output. --check compares only.
import { WebR } from 'webr'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const check = process.argv.includes('--check'), OUT = 'registry/outputs.json', store = JSON.parse(fs.readFileSync(OUT, 'utf8'));
const files = ['content/lessons', 'content/tools'].flatMap(d => fs.readdirSync(d).map(f => path.join(d, f))).filter(f => f.endsWith('.md'));
const R = new WebR(); await R.init(); await R.evalRVoid('options(width=100)');
await R.FS.mkdir('/home/web_user/w').catch(() => {}); await R.evalRVoid('setwd("/home/web_user/w")');
for (const f of fs.readdirSync('public/datasets')) await R.FS.writeFile('/home/web_user/w/' + f, new Uint8Array(fs.readFileSync('public/datasets/' + f)));
const ver = await R.evalRString('R.version.string'); const sh = await new R.Shelter(); let n = 0, bad = 0; const live = new Set();
for (const f of files) for (const m of fs.readFileSync(f, 'utf8').matchAll(/^```r run\n([\s\S]*?)^```/gm)) {
  const code = m[1].replace(/\s+$/, ''), key = crypto.createHash('sha256').update('r\n' + code).digest('hex').slice(0, 16);
  const c = await sh.captureR(code, { withAutoprint: true }); const errs = c.output.filter(o => o.type === 'stderr' || o.type === 'error'); if (errs.length) console.log('stderr', errs.map(e => e.data));
  const out = c.output.filter(o => o.type === 'stdout').map(o => o.data).join('\n').trimEnd(); n++; live.add(key);
  if (check && store[key]?.output !== out) { bad++; console.log('DIFFERS', f, '\n', out); }
  if (process.argv.includes('-v')) console.log('#####', f, '\n' + out);
  store[key] = { lang: 'r', lesson: path.basename(f, '.md'), output: out, engine: ver + ' (webR)', date: store[key]?.output === out ? store[key].date : new Date().toISOString().slice(0, 10) };
}
for (const k of Object.keys(store)) if (store[k].lang === 'r' && !live.has(k)) delete store[k];
if (!check) fs.writeFileSync(OUT, JSON.stringify(Object.fromEntries(Object.entries(store).sort(([a], [b]) => a < b ? -1 : 1)), null, 1) + '\n');
console.log(`${n} R examples executed in ${ver}, ${bad} differ`); process.exit(bad ? 1 : 0);
