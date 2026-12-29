// Python in the reader's browser. Pyodide is loaded only when somebody presses Run.
const V = '314.0.8', CDN = `https://cdn.jsdelivr.net/pyodide/v${V}/full/`; let py: any = null; const seen = new Set<string>();
onmessage = async ({ data: { code, base } }) => { const say = (s: string) => postMessage({ state: s });
  try {
    if (!py) { say('Loading Python, about 6 MB the first time'); const { loadPyodide } = await import(/* @vite-ignore */ CDN + 'pyodide.mjs'); py = await loadPyodide({ indexURL: CDN }); }
    say('Loading the libraries this code needs'); await py.loadPackagesFromImports(code);
    for (const [, f] of code.matchAll(/["']([\w-]+\.csv)["']/g)) if (!seen.has(f)) { const r = await fetch(`${base}datasets/${f}`); if (r.ok) { py.FS.writeFile(f, new Uint8Array(await r.arrayBuffer())); seen.add(f); } }
    say('Running'); postMessage({ started: true }); const out: string[] = []; let size = 0; const w = (s: string) => { if (size < 60000) out.push(s); size += s.length; };
    py.setStdout({ batched: w }); py.setStderr({ batched: w }); const g = py.globals.get('dict')(); g.set('__name__', '__main__');
    let err = ''; try { await py.runPythonAsync(code, { globals: g }); } catch (e: any) { const L = String(e.message).trim().split('\n'), i = L.findIndex(l => l.includes('<exec>')); err = L.slice(i < 0 ? -1 : i).join('\n'); } finally { g.destroy(); }
    postMessage({ done: true, out: out.join('\n'), err, engine: `Python ${py.runPython('import sys; sys.version.split()[0]')} (Pyodide ${V})` });
  } catch (e: any) { postMessage({ fail: String(e?.message ?? e) }); } };
export {};
