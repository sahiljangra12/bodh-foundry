// Small, dependency-free numerical library. Checked against SciPy in tests/unit/stats.test.ts.
export type Rng = () => number;
export const rng = (seed: number): Rng => { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const gauss = (r: Rng) => { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); };
export const sum = (x: number[]) => { let s = 0; for (const v of x) s += v; return s; };
export const mean = (x: number[]) => sum(x) / x.length;
export const sd = (x: number[], ddof = 1) => { const m = mean(x); let s = 0; for (const v of x) s += (v - m) ** 2; return Math.sqrt(s / (x.length - ddof)); };
export const quantile = (x: number[], q: number) => { const s = [...x].sort((a, b) => a - b), h = (s.length - 1) * q, i = Math.floor(h); return s[i] + (h - i) * ((s[i + 1] ?? s[i]) - s[i]); };
export const median = (x: number[]) => quantile(x, 0.5);
export const cov = (x: number[], y: number[]) => { const a = mean(x), b = mean(y); let s = 0; for (let i = 0; i < x.length; i++) s += (x[i] - a) * (y[i] - b); return s / (x.length - 1); };
export const corr = (x: number[], y: number[]) => cov(x, y) / (sd(x) * sd(y));
export const ols = (x: number[], y: number[]) => { const b = cov(x, y) / sd(x) ** 2, a = mean(y) - b * mean(x); return { a, b, sse: sum(x.map((v, i) => (y[i] - a - b * v) ** 2)) }; };
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export const linspace = (a: number, b: number, n: number) => range(n).map(i => a + (b - a) * i / (n - 1));
export const lgamma = (z: number): number => { if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgamma(1 - z); z -= 1; const g = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]; let x = g[0]; for (let i = 1; i < 9; i++) x += g[i] / (z + i); const t = z + 7.5; return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x); };
export const normPdf = (x: number, m = 0, s = 1) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
/** Regularized incomplete beta function by continued fraction. */
export const betainc = (a: number, b: number, x: number): number => { if (x <= 0) return 0; if (x >= 1) return 1; if (x > (a + 1) / (a + b + 2)) return 1 - betainc(b, a, 1 - x); const f0 = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x)) / a; let c = 1, d = 1 - (a + b) * x / (a + 1); d = 1 / (Math.abs(d) < 1e-300 ? 1e-300 : d); let f = d; for (let m = 1; m < 400; m++) { for (const n of [m * (b - m) * x / ((a + 2 * m - 1) * (a + 2 * m)), -(a + m) * (a + b + m) * x / ((a + 2 * m) * (a + 2 * m + 1))]) { d = 1 + n * d; d = 1 / (Math.abs(d) < 1e-300 ? 1e-300 : d); c = 1 + n / c; if (Math.abs(c) < 1e-300) c = 1e-300; f *= c * d; } if (Math.abs(c * d - 1) < 1e-14) break; } return f0 * f; };
/** Regularized lower incomplete gamma function. */
export const gammainc = (a: number, x: number): number => { if (x <= 0) return 0; const k = Math.exp(-x + a * Math.log(x) - lgamma(a)); if (x < a + 1) { let t = 1 / a, s = t; for (let n = 1; n < 1000; n++) { t *= x / (a + n); s += t; if (t < s * 1e-16) break; } return s * k; } let b = x + 1 - a, c = 1e300, d = 1 / b, h = d; for (let i = 1; i < 1000; i++) { const an = -i * (i - a); b += 2; d = 1 / (an * d + b); c = b + an / c; const e = c * d; h *= e; if (Math.abs(e - 1) < 1e-15) break; } return 1 - k * h; };
export const normCdf = (z: number) => z < 0 ? 0.5 * (1 - gammainc(0.5, z * z / 2)) : 0.5 * (1 + gammainc(0.5, z * z / 2));
export const tCdf = (t: number, df: number) => { const p = 0.5 * betainc(df / 2, 0.5, df / (df + t * t)); return t < 0 ? p : 1 - p; };
const invert = (F: (x: number) => number, p: number, lo: number, hi: number) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (F(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
export const normInv = (p: number) => invert(normCdf, p, -40, 40);
export const tInv = (p: number, df: number) => invert(t => tCdf(t, df), p, -1e4, 1e4);
export const binomPmf = (k: number, n: number, p: number) => p === 0 ? +(k === 0) : p === 1 ? +(k === n) : Math.exp(lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1) + k * Math.log(p) + (n - k) * Math.log(1 - p));
export const poisPmf = (k: number, l: number) => Math.exp(k * Math.log(l) - l - lgamma(k + 1));
/** Power of the two-sided two-sample t test with equal n: integrates the noncentral t over the variance estimate. */
export const tPower = (n: number, d: number, alpha: number) => { const df = 2 * n - 2, tc = tInv(1 - alpha / 2, df), nc = d * Math.sqrt(n / 2), lg = lgamma(df / 2); let s = 0; const lo = Math.max(1e-9, 1 - 9 / Math.sqrt(2 * df)), hi = 1 + 9 / Math.sqrt(2 * df), N = 1200, h = (hi - lo) / N; for (let i = 0; i <= N; i++) { const w = lo + i * h, u = df * w * w, dens = Math.exp((df / 2 - 1) * Math.log(u) - u / 2 - (df / 2) * Math.LN2 - lg) * 2 * df * w; s += (i === 0 || i === N ? 1 : i % 2 ? 4 : 2) * dens * (1 - normCdf(tc * w - nc) + normCdf(-tc * w - nc)); } return s * h / 3; };
export const shuffle = <T,>(x: T[], r: Rng) => { const a = [...x]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** Solves A x = b by Gaussian elimination with partial pivoting. */
export const solve = (A: number[][], b: number[]) => { const n = b.length, M = A.map((r, i) => [...r, b[i]]); for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; [M[c], M[p]] = [M[p], M[c]]; for (let r = c + 1; r < n; r++) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; } } const x = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let s = M[i][n]; for (let k = i + 1; k < n; k++) s -= M[i][k] * x[k]; x[i] = s / M[i][i]; } return x; };
/** Legendre polynomials on [0, 1]: a well-conditioned basis for polynomial regression. */
export const legendre = (x: number, d: number) => { const t = 2 * x - 1, p = [1, t]; for (let k = 2; k <= d; k++) p[k] = ((2 * k - 1) * t * p[k - 1] - (k - 1) * p[k - 2]) / k; return p.slice(0, d + 1); };
/** Least squares with an optional ridge penalty that leaves the intercept (first column) alone. */
export const lstsq = (X: number[][], y: number[], lambda = 0) => { const p = X[0].length, A = range(p).map(i => range(p).map(j => sum(X.map(r => r[i] * r[j])) + (i === j && i > 0 ? lambda : 0))); return solve(A, range(p).map(i => sum(X.map((r, k) => r[i] * y[k])))); };
export const dot = (a: number[], b: number[]) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };
export const histogram = (x: number[], lo: number, hi: number, bins: number) => { const h = Array(bins).fill(0); for (const v of x) { const i = Math.floor((v - lo) / (hi - lo) * bins); if (i >= 0 && i < bins) h[i]++; else if (v === hi) h[bins - 1]++; } return h as number[]; };
export const wilson = (k: number, n: number, z = 1.959964) => { const p = k / n, c = (p + z * z / (2 * n)) / (1 + z * z / n), h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n); return [c - h, c + h]; };
