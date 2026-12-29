export interface Theme { ink: string; soft: string; line: string; a: string; b: string; c: string; d: string; e: string; bg: string; font: string }
const nice = (span: number, n: number) => { const r = span / n, m = 10 ** Math.floor(Math.log10(r)), f = r / m; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * m; };
export interface Axes { x: [number, number]; y: [number, number]; xl?: string; yl?: string; equal?: boolean; xt?: [number, string][]; yt?: [number, string][]; box?: [number, number, number, number] }
/** A small canvas chart: every mark is given in data units. */
export class Plot {
  L = 0; T = 0; R = 0; B = 0; ax!: Axes;
  constructor(public g: CanvasRenderingContext2D, public w: number, public h: number, public t: Theme) {}
  axes(ax: Axes) {
    const g = this.g, [bx, by, bw, bh] = ax.box ?? [0, 0, 1, 1]; this.ax = ax;
    this.L = bx * this.w + 48; this.R = (bx + bw) * this.w - 14; this.T = by * this.h + 26; this.B = (by + bh) * this.h - 40;
    if (ax.equal) { const s = Math.min((this.R - this.L) / (ax.x[1] - ax.x[0]), (this.B - this.T) / (ax.y[1] - ax.y[0])), cx = (this.L + this.R) / 2, cy = (this.T + this.B) / 2, hw = s * (ax.x[1] - ax.x[0]) / 2, hh = s * (ax.y[1] - ax.y[0]) / 2; this.L = cx - hw; this.R = cx + hw; this.T = cy - hh; this.B = cy + hh; }
    g.font = `12px ${this.t.font}`; g.lineWidth = 1;
    const ticks = (a: number, b: number, n: number): [number, string][] => { const s = nice(b - a, n), o: [number, string][] = []; for (let v = Math.ceil(a / s - 1e-9) * s; v <= b + s * 1e-6; v += s) { const d = Math.max(0, -Math.floor(Math.log10(s) + 1e-9)); o.push([v, Math.abs(v) < s * 1e-6 ? '0' : v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−')]); } return o; };
    g.textBaseline = 'middle'; g.textAlign = 'right';
    for (const [v, s] of ax.yt ?? ticks(ax.y[0], ax.y[1], 5)) { const y = this.Y(v); g.strokeStyle = this.t.line; g.beginPath(); g.moveTo(this.L, y); g.lineTo(this.R, y); g.stroke(); g.fillStyle = this.t.soft; g.fillText(s, this.L - 7, y); }
    g.textAlign = 'center'; g.textBaseline = 'top';
    for (const [v, s] of ax.xt ?? ticks(ax.x[0], ax.x[1], Math.max(3, Math.min(8, (this.R - this.L) / 72)))) { g.fillStyle = this.t.soft; g.fillText(s, this.X(v), this.B + 7); }
    g.strokeStyle = this.t.soft; g.beginPath(); g.moveTo(this.L, this.B); g.lineTo(this.R, this.B); g.stroke();
    if (ax.xl) g.fillText(ax.xl, (this.L + this.R) / 2, this.B + 23);
    if (ax.yl) { g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(ax.yl, Math.max(bx * this.w + 4, this.L - 44), this.T - 22); }
    return this;
  }
  X = (v: number) => this.L + (v - this.ax.x[0]) / (this.ax.x[1] - this.ax.x[0]) * (this.R - this.L);
  Y = (v: number) => this.B - (v - this.ax.y[0]) / (this.ax.y[1] - this.ax.y[0]) * (this.B - this.T);
  clip(f: () => void) { const g = this.g; g.save(); g.beginPath(); g.rect(this.L - 1, this.T - 6, this.R - this.L + 2, this.B - this.T + 7); g.clip(); f(); g.restore(); return this; }
  line(p: [number, number][], c: string, w = 2.25, dash: number[] = []) { return this.clip(() => { const g = this.g; g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.setLineDash(dash); g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(this.X(x), this.Y(y)) : g.moveTo(this.X(x), this.Y(y))); g.stroke(); g.setLineDash([]); }); }
  area(p: [number, number][], c: string, o = 0.25, base = 0) { return this.clip(() => { const g = this.g; if (!p.length) return; g.globalAlpha = o; g.fillStyle = c; g.beginPath(); g.moveTo(this.X(p[0][0]), this.Y(base)); p.forEach(([x, y]) => g.lineTo(this.X(x), this.Y(y))); g.lineTo(this.X(p[p.length - 1][0]), this.Y(base)); g.fill(); g.globalAlpha = 1; }); }
  dots(p: [number, number][], c: string, r = 3.5, o = 0.75, shape = 0) { return this.clip(() => { const g = this.g; g.fillStyle = c; g.globalAlpha = o; for (const [a, b] of p) { const x = this.X(a), y = this.Y(b); g.beginPath(); if (shape === 1) g.rect(x - r * .9, y - r * .9, r * 1.8, r * 1.8); else if (shape === 2) { g.moveTo(x, y - r * 1.25); g.lineTo(x + r * 1.15, y + r * .85); g.lineTo(x - r * 1.15, y + r * .85); g.closePath(); } else g.arc(x, y, r, 0, 7); g.fill(); } g.globalAlpha = 1; }); }
  bar(x0: number, x1: number, y0: number, y1: number, c: string, o = 1, gap = 1) { return this.clip(() => { const g = this.g; g.globalAlpha = o; g.fillStyle = c; const a = this.X(x0) + gap / 2, b = this.X(x1) - gap / 2; g.fillRect(a, Math.min(this.Y(y0), this.Y(y1)), Math.max(b - a, .5), Math.abs(this.Y(y1) - this.Y(y0))); g.globalAlpha = 1; }); }
  vline(x: number, c: string, label = '', dash: number[] = [5, 4]) { const g = this.g; g.strokeStyle = c; g.lineWidth = 1.75; g.setLineDash(dash); g.beginPath(); g.moveTo(this.X(x), this.T); g.lineTo(this.X(x), this.B); g.stroke(); g.setLineDash([]); if (label) this.text(x, this.ax.y[1], label, c, this.X(x) > (this.L + this.R) / 2 ? 'right' : 'left', 6); return this; }
  hline(y: number, c: string, label = '') { const g = this.g; g.strokeStyle = c; g.lineWidth = 1.75; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(this.L, this.Y(y)); g.lineTo(this.R, this.Y(y)); g.stroke(); g.setLineDash([]); if (label) { g.fillStyle = c; g.font = `600 12px ${this.t.font}`; g.textAlign = 'right'; g.textBaseline = 'bottom'; g.fillText(label, this.R, this.Y(y) - 4); } return this; }
  text(x: number, y: number, s: string, c: string, align: CanvasTextAlign = 'left', dy = 0) { const g = this.g; g.fillStyle = c; g.font = `600 12px ${this.t.font}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, this.X(x) + (align === 'left' ? 6 : align === 'right' ? -6 : 0), this.Y(y) + dy); return this; }
  key(items: [string, string][]) { const g = this.g; g.font = `600 12px ${this.t.font}`; g.textAlign = 'left'; g.textBaseline = 'middle'; const w = items.map(([s]) => g.measureText(s).width + 28); let x = this.R - w.reduce((a, b) => a + b, 0); if (x < this.L + 40) x = this.L + 40; items.forEach(([s, c], i) => { g.fillStyle = c; g.fillRect(x, this.T - 17, 11, 11); g.fillStyle = this.t.ink; g.fillText(s, x + 16, this.T - 11); x += w[i]; }); return this; }
}
