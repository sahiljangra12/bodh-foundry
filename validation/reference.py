"""Independent reference values from SciPy, statsmodels and scikit-learn for the site's own numerical library."""
import json, pathlib
import numpy as np, pandas as pd, statsmodels.api as sm
from scipy import stats
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.metrics import roc_auc_score, precision_score, recall_score
from sklearn.decomposition import PCA
from sklearn.cluster import KMeans
from statsmodels.stats.power import TTestIndPower
from statsmodels.stats.proportion import proportion_confint
R = pathlib.Path(__file__).resolve().parents[1]; D = R / "public/datasets"; f = float
s = pd.read_csv(D / "us-states-2009.csv"); p = pd.read_csv(D / "penguins.csv"); c = pd.read_csv(D / "cell-nuclei.csv"); t = pd.read_csv(D / "global-temperature.csv").query("year>=1980")
g = p[p.species == "Gentoo"][["bill_length_mm", "bill_depth_mm"]].dropna()
x = np.linspace(0, 1, 12); y = np.sin(2*np.pi*x) + .1*np.cos(9*x); X = np.column_stack([np.polynomial.legendre.Legendre.basis(k, domain=[0, 1])(x) for k in range(1, 7)])
ridge = Ridge(alpha=.3, solver="svd").fit(X, y); ols = sm.OLS(s.poverty, sm.add_constant(s.hs_grad)).fit()
w = pd.read_csv(D / "wine-chemistry.csv").drop(columns="cultivar"); w = (w - w.mean()) / w.std(ddof=0)
out = {"normCdf": [[z, f(stats.norm.cdf(z))] for z in (-4, -1.96, -.3, 0, 1, 2.5)], "normInv": [[q, f(stats.norm.ppf(q))] for q in (.001, .025, .5, .8, .975)],
  "tCdf": [[a, b, f(stats.t.cdf(a, b))] for a, b in ((-2.1, 3), (0.5, 1), (2, 24), (1.97, 200))], "tInv": [[q, d, f(stats.t.ppf(q, d))] for q, d in ((.975, 2), (.975, 24), (.95, 10), (.995, 150))],
  "binom": [[k, n, q, f(stats.binom.pmf(k, n, q))] for k, n, q in ((3, 5, .5), (0, 20, .1), (30, 60, .5))], "pois": [[k, l, f(stats.poisson.pmf(k, l))] for k, l in ((0, 2), (15, 12), (40, 40))],
  "power": [[n, d, a, f(TTestIndPower().power(d, n, a))] for n, d, a in ((10, .5, .05), (64, .5, .05), (30, .8, .01), (200, .25, .05), (4, 1.2, .1))], "wilson": [[45, 60, *map(f, proportion_confint(45, 60, method="wilson"))], [0, 20, *map(f, proportion_confint(0, 20, method="wilson"))]],
  "ridge": {"x": x.tolist(), "y": y.tolist(), "lambda": .3, "coef": [f(ridge.intercept_), *map(f, ridge.coef_)]}, "ols": {"a": f(ols.params.iloc[0]), "b": f(ols.params.iloc[1]), "sse": f(ols.ssr)},
  "auc": f(roc_auc_score(c.malignant, c.mean_radius)), "recall15": f(recall_score(c.malignant, c.mean_radius > 15)), "precision15": f(precision_score(c.malignant, c.mean_radius > 15)),
  "pcaTop": f(PCA().fit(g).explained_variance_[0]), "trend": f(stats.linregress(t.year, t.anomaly_c).slope), "kmeansWine": f(KMeans(3, n_init=20, random_state=0).fit(w).inertia_),
  "quantile": [[q, f(np.quantile(s.poverty, q))] for q in (.025, .25, .5, .9)], "poverty": s.poverty.tolist()}
(R / "tests/unit/reference.json").write_text(json.dumps(out) + "\n"); print("reference values written")
