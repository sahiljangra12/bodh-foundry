import { rng, mean, median } from './stats';
export interface DQ { id: string; kind: string; minutes: number; lesson: string; q: string; answer?: number; tol?: number; hint: string; solution: string; bank?: string }
const n = (x: number, d = 3) => Number(x.toFixed(d)).toString().replace('-', '−');
type Gen = (r: () => number) => Omit<DQ, 'id' | 'minutes' | 'kind'>;
const int = (r: () => number, a: number, b: number) => a + Math.floor(r() * (b - a + 1));
/** Every generator returns its own answer. tests/unit/daily.test.ts recomputes each one by a different route for two years of dates. */
export const puzzles: Gen[] = [
  r => { const p = int(r, 5, 40) / 100, g = int(r, 5, 40) / 100, a = ((1 + p) * (1 - g) - 1) * 100; return { lesson: 'emissions-decomposition', q: `A price rises by ${Math.round(p * 100)}% and then falls by ${Math.round(g * 100)}%. What is the total change in percent? Use a minus sign for a fall and give one decimal.`, answer: a, tol: 0.06, hint: 'Multiply the two factors. Do not add the percentages.', solution: `${n(1 + p)} × ${n(1 - g)} = ${n((1 + p) * (1 - g), 4)}, a change of ${n(a, 1)}%.` }; },
  r => { const a = int(r, 2, 9), b = -int(r, 1, 6) * 2 * a, x = -b / (2 * a); return { lesson: 'derivatives', q: `At which x does f(x) = ${a}x² − ${-b}x + ${int(r, 1, 20)} reach its minimum?`, answer: x, tol: 0.005, hint: 'Set the derivative to zero.', solution: `f′(x) = ${2 * a}x − ${-b} = 0 gives x = ${n(x)}. The second derivative, ${2 * a}, is positive, so it is a minimum.` }; },
  r => { const g = int(r, 2, 12) / 100, a = Math.log(2) / Math.log(1 + g); return { lesson: 'logarithms', q: `Something grows by ${Math.round(g * 100)}% a year. After how many years has it doubled? Give one decimal.`, answer: a, tol: 0.06, hint: `Solve ${n(1 + g)}ᵗ = 2 with logarithms.`, solution: `t = ln 2 ÷ ln ${n(1 + g)} = ${n(a, 1)} years.` }; },
  r => { const m = [int(r, 1, 5), int(r, -4, 4), int(r, -4, 4), int(r, 1, 5)], a = m[0] * m[3] - m[1] * m[2]; return { lesson: 'matrices', q: `What is the determinant of the matrix with rows (${m[0]}, ${n(m[1])}) and (${n(m[2])}, ${m[3]})?`, answer: a, tol: 0.001, hint: 'Multiply along the main diagonal and subtract the product of the other two.', solution: `${m[0]} × ${m[3]} − (${n(m[1])}) × (${n(m[2])}) = ${n(a)}.` }; },
];
export const stats: Gen[] = [
  r => { const b = int(r, 1, 10) / 100, s = int(r, 80, 99) / 100, f = int(r, 2, 15) / 100, a = b * s / (b * s + f * (1 - b)); return { lesson: 'bayes-rule', q: `${Math.round(b * 100)}% of parts are faulty. A scanner flags ${Math.round(s * 100)}% of faulty parts and ${Math.round(f * 100)}% of good ones. What is the probability that a flagged part is faulty? Give two decimals.`, answer: a, tol: 0.006, hint: 'Imagine 10,000 parts and count the flagged ones of each kind.', solution: `${n(1e4 * b * s, 0)} faulty and ${n(1e4 * f * (1 - b), 0)} good parts are flagged out of 10,000. The share that is faulty is ${n(a, 2)}.` }; },
  r => { const s = int(r, 5, 30), k = int(r, 3, 12), a = s / k; return { lesson: 'sampling-clt', q: `A measurement has standard deviation ${s}. What is the standard error of the mean of ${k * k} independent measurements? Give two decimals.`, answer: a, tol: 0.006, hint: 'Divide by the square root of the sample size.', solution: `${s} ÷ √${k * k} = ${s} ÷ ${k} = ${n(a, 2)}.` }; },
  r => { const x = [int(r, 1, 9), int(r, 10, 19), int(r, 10, 19), int(r, 20, 29), int(r, 60, 99)], y = [x[3], x[0], x[4], x[1], x[2]], a = mean(x) - median(x); return { lesson: 'describing-data', q: `Values: ${y.join(', ')}. By how much is the mean larger than the median? Give one decimal.`, answer: a, tol: 0.06, hint: 'Sort before you look for the middle.', solution: `The mean is ${n(mean(x), 1)} and the median is ${n(median(x), 1)}, so the difference is ${n(a, 1)}. One large value pulls the mean.` }; },
  r => { const p = int(r, 1, 10) / 100, k = int(r, 5, 40), a = 1 - (1 - p) ** k; return { lesson: 'hypothesis-tests', q: `Each of ${k} independent checks has a ${Math.round(p * 100)}% chance of a false alarm. What is the probability of at least one? Give two decimals.`, answer: a, tol: 0.006, hint: 'First find the probability that none of them raises an alarm.', solution: `1 − ${n(1 - p)}^${k} = ${n(a, 2)}.` }; },
];
export const charts: Gen[] = [
  r => { const s = int(r, 2, 8) * 10, a = s + int(r, 2, 6), b = a + int(r, 2, 8), v = (b - s) / (a - s); return { lesson: 'honest-charts', q: `The axis of a bar chart starts at ${s}. Two bars show ${a} and ${b}. How many times as long does the second bar look? Give two decimals.`, answer: v, tol: 0.006, hint: 'Measure both bars from the start of the axis.', solution: `(${b} − ${s}) ÷ (${a} − ${s}) = ${n(v, 2)}. The true ratio is ${n(b / a, 2)}.` }; },
  r => { const e = int(r, 0, 2), a = 10 ** (e + 0.5); return { lesson: 'logarithms', q: `On a logarithmic axis, which value lies exactly halfway between ${10 ** e} and ${10 ** (e + 1)}? Give one decimal.`, answer: a, tol: a * 0.01 + 0.05, hint: 'Equal distances on a log axis are equal ratios.', solution: `√(${10 ** e} × ${10 ** (e + 1)}) = ${n(a, 1)}, not ${n((10 ** e + 10 ** (e + 1)) / 2, 1)}.` }; },
];
const hash = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
export const dayNumber = (d: string) => Math.floor(Date.parse(d + 'T00:00:00Z') / 86400000);
/** The date in New York, which is when a new set begins for everyone. */
export const today = (now = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(now);
export interface BankItem { id: string; lesson: string; minutes: number }
/** The set for a date: always the same for everyone, and never random at load time. */
export const daily = (date: string, code: BankItem[], research: BankItem[]): DQ[] => {
  const k = dayNumber(date), r = rng(hash(date)), g = (list: Gen[], kind: string, i: number): DQ => ({ ...list[(k + i) % list.length](r), id: `${date}-${i}`, kind, minutes: 3 }), b = (list: BankItem[], kind: string, i: number): DQ => { const q = list[(k * 5 + i) % list.length]; return { id: `${date}-${i}`, kind, minutes: Math.ceil(q.minutes), lesson: q.lesson, q: '', hint: '', solution: '', bank: q.id }; };
  return [g(puzzles, 'Mathematical puzzle', 0), g(stats, 'Statistical interpretation', 1), g(charts, 'Reading a chart', 2), b(code, 'Programming', 3), b(research, 'Research reasoning', 4)];
};
/** Number of tasks that fit a chosen time. */
export const fit = (qs: DQ[], minutes: number) => { let t = 0; const o: DQ[] = []; for (const q of qs) if (o.length === 0 || t + q.minutes <= minutes) { o.push(q); t += q.minutes; } return o; };
