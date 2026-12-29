// The learning engine: pure functions, so that every rule can be tested and explained to the learner.
export interface Attempt { q: string; lesson: string | null; ok: boolean; t: number; conf?: number }
export interface State { v: 1; lessons: Record<string, { started?: number; done?: number; note?: string; reflect?: string }>; attempts: Attempt[]; cards: Record<string, { box: number; due: number }>; saved: { formulas: string[]; lessons: string[] }; prefs: { goal?: string; path?: string; level?: string; lang?: string; hours?: number; style?: string; interests?: string[] }; projects: Record<string, { steps: number[]; done?: number; note?: string }>; assess: { id: string; score: number; max: number; t: number }[]; daily: Record<string, number>; goals: { text: string; done: boolean }[]; portfolio: { name?: string; about?: string; entries: { title: string; question: string; finding: string; link: string; skills: string }[] } }
export const empty = (): State => ({ v: 1, lessons: {}, attempts: [], cards: {}, saved: { formulas: [], lessons: [] }, prefs: {}, projects: {}, assess: [], daily: {}, goals: [], portfolio: { entries: [] } });
const obj = (x: any) => x && typeof x === 'object' && !Array.isArray(x);
/** Accepts only a well-formed record, so that an imported file cannot break the site. */
export const parseState = (s: string | null): State | null => { try { const x = JSON.parse(s ?? ''); if (!obj(x) || x.v !== 1) return null; const e = empty(); for (const k of Object.keys(e) as (keyof State)[]) { if (!(k in x) || Array.isArray(x[k]) !== Array.isArray(e[k]) || typeof x[k] !== typeof e[k] || x[k] === null) x[k] = e[k]; } x.saved = { formulas: Array.isArray(x.saved.formulas) ? x.saved.formulas : [], lessons: Array.isArray(x.saved.lessons) ? x.saved.lessons : [] }; if (!Array.isArray(x.portfolio.entries)) x.portfolio.entries = []; x.attempts = x.attempts.filter((a: any) => obj(a) && typeof a.q === 'string' && typeof a.ok === 'boolean' && Number.isFinite(a.t)); return Object.fromEntries(Object.keys(e).map(k => [k, x[k]])) as any; } catch { return null; } };
export const DAY = 86400000;
/** Leitner boxes: each success moves a card to a longer wait, each miss sends it back to tomorrow. */
export const WAITS = [1, 3, 7, 16, 35, 70];
export const review = (c: { box: number; due: number } | undefined, ok: boolean, now: number) => { const box = ok ? Math.min((c?.box ?? -1) + 1, WAITS.length - 1) : 0; return { box, due: now + WAITS[box] * DAY }; };
/** Share of the last five answers per lesson that were right. Fewer than two answers: not enough to say. */
export const strength = (s: State, lesson: string) => { const a = s.attempts.filter(x => x.lesson === lesson).slice(-5); return a.length < 2 ? null : a.filter(x => x.ok).length / a.length; };
export interface Rec { id: string; why: string; kind: 'revise' | 'continue' | 'next' | 'gap' }
export const recommend = (s: State, graph: Record<string, string[]>, path: string[], titles: Record<string, string>, n = 4): Rec[] => {
  const out: Rec[] = [], add = (r: Rec) => { if (!out.some(o => o.id === r.id)) out.push(r); }, done = (i: string) => !!s.lessons[i]?.done, T = (i: string) => titles[i] ?? i;
  for (const i of Object.keys(graph)) { const q = strength(s, i); if (q !== null && q < 0.6) { const gap = graph[i].find(p => !done(p)); if (gap) add({ id: gap, kind: 'gap', why: `You missed several questions on "${T(i)}", which builds on this lesson, and you have not finished this one.` }); else add({ id: i, kind: 'revise', why: `You answered ${Math.round(q * 100)}% of your most recent questions here correctly.` }); } }
  Object.entries(s.lessons).filter(([i, v]) => graph[i] && v.started && !v.done).sort((a, b) => b[1].started! - a[1].started!).slice(0, 2).forEach(([i]) => add({ id: i, kind: 'continue', why: 'You started this lesson and have not marked it as finished.' }));
  const ready = (i: string) => !done(i) && graph[i].every(done);
  for (const i of path) if (graph[i] && ready(i)) add({ id: i, kind: 'next', why: graph[i].length ? `It is next on your path, and you have finished what it needs: ${graph[i].map(T).join(', ')}.` : 'It is next on your path and needs no earlier lesson.' });
  for (const i of Object.keys(graph)) if (ready(i)) add({ id: i, kind: 'next', why: graph[i].length ? `You have finished what it needs: ${graph[i].map(T).join(', ')}.` : 'It needs no earlier lesson.' });
  return out.slice(0, n);
};
/** Turns diagnostic answers into a path. The rule is shown to the learner on the result page. */
export const placePath = (r: Record<string, [number, number]>) => { const p = (k: string) => r[k] ? r[k][0] / r[k][1] : 0; if (p('maths') < 0.5 && p('statistics') < 0.5) return 'absolute-beginner'; if (p('statistics') < 0.6) return 'statistics-for-researchers'; if (p('maths') < 0.6) return 'maths-for-data-science'; if (p('programming') < 1) return 'junior-data-analyst'; if (p('research') < 1) return 'independent-researcher'; return 'data-scientist'; };
/** Weeks needed at a given pace, always rounded up. */
export const schedule = (lessons: { id: string; minutes: number }[], hoursPerWeek: number) => { const cap = Math.max(0.5, hoursPerWeek) * 60; const weeks: string[][] = [[]]; let used = 0; for (const l of lessons) { const need = l.minutes * 1.5; if (used > 0 && used + need > cap) { weeks.push([]); used = 0; } weeks[weeks.length - 1].push(l.id); used += need; } return weeks; };
const FR = /^\s*([+-]?[\d.,]+)\s*\/\s*([\d.,]+)\s*$/;
export const parseNumber = (s: string): number => { s = s.trim().replace(/−/g, '-').replace(/^\$/, '').replace(/\s*%$/, ''); const m = s.match(FR); const one = (v: string) => { v = v.replace(/,(?=\d{3}(\D|$))/g, ''); if (/^[+-]?\d+,\d+$/.test(v)) v = v.replace(',', '.'); return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(v) ? Number(v) : NaN; }; return m ? one(m[1]) / one(m[2]) : one(s); };
export interface Q { id: string; type: string; answer?: any; tol?: number; options?: { ok: boolean }[] }
/** Returns true or false, or null when the answer cannot be graded automatically or cannot be read. */
export const grade = (q: Q, given: any): boolean | null => {
  if (q.type === 'num') { const v = parseNumber(String(given)); return Number.isFinite(v) ? Math.abs(v - q.answer) <= q.tol! + 1e-9 : null; }
  if (q.type === 'tf') return typeof given === 'boolean' ? given === q.answer : null;
  if (q.type === 'mc') return typeof given === 'number' ? !!q.options![given]?.ok : null;
  if (q.type === 'multi') return Array.isArray(given) ? q.options!.every((o, i) => o.ok === given.includes(i)) : null;
  if (q.type === 'code') { const t = String(given).trim().toLowerCase().replace(/\s+/g, ' ').replace(/[;()]+$/, ''); return t ? t === q.answer : null; }
  return null;
};
