// SQLite in the reader's browser. The engine is served by this site.
import initSqlJs from 'sql.js'; let db: any = null, ver = ''; const have = new Set<string>();
const T = ['penguins', 'us-states-2009', 'countries-2022', 'emissions-panel', 'electricity-2023', 'global-temperature', 'co2-mauna-loa', 'cell-nuclei', 'wine-chemistry', 'engel-food', 'us-macro', 'nile-flow'];
const fmt = (v: any) => v === null ? 'NULL' : String(v);
onmessage = async ({ data: { code, base } }) => {
  try {
    if (!db) { postMessage({ state: 'Loading SQLite' }); const S = await initSqlJs({ locateFile: () => `${base}vendor/sql-wasm.wasm` }); db = new S.Database(); ver = db.exec('select sqlite_version()')[0].values[0][0]; }
    for (const t of T) { const name = t.replace(/-/g, '_'); if (have.has(t) || !new RegExp(`\\b${name}\\b`, 'i').test(code)) continue; const r = await fetch(`${base}datasets/${t}.csv`); if (!r.ok) throw new Error(`The table ${name} could not be loaded.`); const [h, ...rows] = (await r.text()).trim().split('\n').map(l => l.split(',')); const num = h.map((_, i) => rows.every(q => q[i] === '' || !Number.isNaN(+q[i]))), whole = h.map((_, i) => num[i] && rows.every(q => /^-?\d+$/.test(q[i]))); db.run(`CREATE TABLE ${name} (${h.map((c, i) => `"${c}" ${whole[i] ? 'INTEGER' : num[i] ? 'REAL' : 'TEXT'}`).join(',')})`); db.run('BEGIN'); const st = db.prepare(`INSERT INTO ${name} VALUES (${h.map(() => '?').join(',')})`); for (const q of rows) st.run(q.map((v, i) => v === '' ? null : num[i] ? +v : v)); st.free(); db.run('COMMIT'); have.add(t); }
    postMessage({ state: 'Running' }); postMessage({ started: true }); let out = '', err = '';
    try { out = db.exec(code).map((r: any) => { const rows = [r.columns, ...r.values.slice(0, 500).map((q: any[]) => q.map(fmt))], w = r.columns.map((_: any, i: number) => Math.max(...rows.map((q: any) => q[i].length))); return rows.map((q: any) => q.map((v: string, i: number) => v.padEnd(w[i])).join('  ').trimEnd()).join('\n') + (r.values.length > 500 ? `\n(${r.values.length} rows, first 500 shown)` : ''); }).join('\n\n') || 'The statement ran and returned no rows.'; } catch (e: any) { err = e.message; }
    postMessage({ done: true, out, err, engine: `SQLite ${ver}` });
  } catch (e: any) { postMessage({ fail: String(e?.message ?? e) }); } };
