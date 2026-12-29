// R in the reader's browser, through webR. Loaded only when somebody presses Run.
const CDN = 'https://cdn.jsdelivr.net/npm/webr@0.6.1/dist/'; let R: any = null, sh: any; const seen = new Set<string>();
onmessage = async ({ data: { code, base } }) => { const say = (s: string) => postMessage({ state: s });
  try {
    if (!R) { say('Loading R, about 20 MB the first time'); const { WebR, ChannelType } = await import(/* @vite-ignore */ CDN + 'webr.mjs'); R = new WebR({ baseUrl: CDN, channelType: ChannelType.PostMessage }); await R.init(); sh = await new R.Shelter(); await R.evalRVoid('options(width=100)'); }
    for (const [, f] of code.matchAll(/["']([\w-]+\.csv)["']/g)) if (!seen.has(f)) { const r = await fetch(`${base}datasets/${f}`); if (r.ok) { await R.FS.writeFile(`/home/web_user/${f}`, new Uint8Array(await r.arrayBuffer())); seen.add(f); } }
    say('Running'); postMessage({ started: true }); let out = '', err = '';
    try { const c = await sh.captureR(code, { withAutoprint: true, captureGraphics: false }); out = c.output.filter((o: any) => o.type === 'stdout').map((o: any) => o.data).join('\n'); err = c.output.filter((o: any) => o.type === 'stderr').map((o: any) => o.data).join('\n'); } catch (e: any) { err = String(e.message); } finally { await sh.purge(); }
    postMessage({ done: true, out: out.slice(0, 60000), err, engine: await R.evalRString('R.version.string') + ' (webR)' });
  } catch (e: any) { postMessage({ fail: String(e?.message ?? e) }); } };
export {};
