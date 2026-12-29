"""Computes every number quoted in lesson prose as {{key}}. Writes registry/facts.json. The site build stops on an unknown key."""
import json, pathlib
import numpy as np, pandas as pd
from scipy import stats
R = pathlib.Path(__file__).resolve().parents[1]; D = R / "public/datasets"
rd = lambda n: pd.read_csv(D / f"{n}.csv")
f = {}
def put(k, v): f[k] = str(v)
c = lambda v, d=0: f"{v:,.{d}f}".replace("-", "−")

p = rd("penguins"); m = p.dropna(subset=["body_mass_g", "flipper_length_mm"])
put("penguins.n", len(m)); put("penguins.flip_min", int(m.flipper_length_mm.min())); put("penguins.flip_max", int(m.flipper_length_mm.max()))
put("penguins.missing_sex", int(p.sex.isna().sum()))
r = stats.linregress(m.flipper_length_mm, m.body_mass_g); t = stats.t.ppf(.975, len(m) - 2)
put("mass_fit.a", c(r.intercept)); put("mass_fit.b", c(r.slope, 1)); put("mass_fit.lo", c(r.slope - t*r.stderr, 1)); put("mass_fit.hi", c(r.slope + t*r.stderr, 1))
b = p.dropna(subset=["bill_length_mm"]); put("penguins.r_all", c(b.bill_length_mm.corr(b.bill_depth_mm), 2))
assert all(g.bill_length_mm.corr(g.bill_depth_mm) > 0 for _, g in b.groupby("species"))
tab = pd.crosstab(p.island, p.species)
for i in tab.index:
    for s in tab.columns: put(f"isl.{i}.{s}", int(tab.loc[i, s]))
    put(f"isl.{i}.t", int(tab.loc[i].sum()))
put("isl.p_chin_dream", c(tab.loc["Dream", "Chinstrap"] / tab.loc["Dream"].sum(), 2)); put("isl.p_chin", c(tab.Chinstrap.sum() / len(p), 2))
a = m[m.species == "Adelie"].body_mass_g; ch = m[m.species == "Chinstrap"].body_mass_g
h = stats.t.ppf(.975, len(a) - 1) * a.std() / np.sqrt(len(a))
put("adelie.n", len(a)); put("adelie.mean", c(a.mean(), 1)); put("adelie.sd", c(a.std(), 1)); put("adelie.lo", c(a.mean() - h)); put("adelie.hi", c(a.mean() + h))
put("chin.diff", c(ch.mean() - a.mean())); put("chin.p", c(stats.ttest_ind(ch, a, equal_var=False).pvalue, 2))
g = p[p.species == "Gentoo"][["bill_length_mm", "bill_depth_mm"]].dropna(); w = np.linalg.eigvalsh(np.cov(g.T)); put("pca.gentoo_share", f"{w[-1]/w.sum():.0%}")
k = rd("countries-2022"); lx, ly = np.log(k.gdp_per_capita), np.log(k.co2_per_capita); q = stats.linregress(lx, ly)
put("countries.n", len(k)); put("countries.gdp_mean", c(k.gdp_per_capita.mean())); put("countries.gdp_median", c(k.gdp_per_capita.median()))
put("countries.co2_mean", c(k.co2_per_capita.mean(), 1)); put("countries.co2_median", c(k.co2_per_capita.median(), 1))
put("countries.r_raw", c(k.gdp_per_capita.corr(k.co2_per_capita), 2)); put("countries.r_log", c(q.rvalue, 2)); put("countries.log_a", c(q.intercept, 2)); put("countries.log_b", c(q.slope, 2))
put("nile.mean", c(rd("nile-flow").volume.mean(), 2)); put("pois.p_gt15", c(stats.poisson.sf(15, 12), 3))
n = 2
def power(n, d):
    df, s = 2*n - 2, d*np.sqrt(n/2); x = stats.t.ppf(.975, df); return stats.nct.sf(x, df, s) + stats.nct.cdf(-x, df, s)
while power(n, .5) < .8: n += 1
put("power.n_exact", n)
s = rd("us-states-2009"); q = stats.linregress(s.hs_grad, s.poverty); t = stats.t.ppf(.975, len(s) - 2)
put("states.a", c(q.intercept, 1)); put("states.b_signed", c(q.slope, 2).replace("−", "- ")); put("states.b_abs", c(-q.slope, 2))
put("states.b_lo", c(q.slope - t*q.stderr, 2)); put("states.b_hi", c(q.slope + t*q.stderr, 2)); put("states.r2", c(q.rvalue**2, 2)); put("states.r2_pct", c(100*q.rvalue**2)); put("states.hs_min", c(s.hs_grad.min(), 1))
u = rd("cell-nuclei"); put("cells.n", len(u)); put("cells.mal", int(u.malignant.sum()))
e = rd("emissions-panel").set_index(["iso_code", "year"])
x, y = e.loc[("GBR", 1990)], e.loc[("GBR", 2022)]; put("kaya.GBR.drop", c(100*(1 - y.co2/x.co2))); put("kaya.GBR.gdp", c(100*(y.gdp/x.gdp - 1)))
x, y = e.loc[("IND", 1990)], e.loc[("IND", 2022)]; put("kaya.IND.rise", c(100*(y.co2/x.co2 - 1)))
x, y = e.loc[("CHN", 1990)], e.loc[("CHN", 2022)]; L = (y.co2 - x.co2)/np.log(y.co2/x.co2); put("kaya.CHN.income", c(round(L*np.log((y.gdp/y.population)/(x.gdp/x.population)), -2)))
g = rd("global-temperature"); g = g[g.year.between(1980, 2025)]; put("temp.decade", c(10*stats.linregress(g.year, g.anomaly_c).slope, 2))
(R / "registry/facts.json").write_text(json.dumps(f, indent=1, ensure_ascii=False, sort_keys=True) + "\n"); print(len(f), "facts")
