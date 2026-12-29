"""Builds public/datasets/*.csv and registry/datasets.stats.json from the official or curated sources.

Usage: python3 scripts/prepare_data.py --raw DIR   (DIR caches the downloaded files)
Nothing is imputed, smoothed or invented. Rows are only dropped by the rules written next to each dataset.
"""
import argparse, hashlib, json, pathlib, urllib.request
import pandas as pd
import statsmodels.api as sm
from sklearn.datasets import load_breast_cancer, load_wine

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / "public/datasets"
URLS = {
    "penguins.csv": "https://raw.githubusercontent.com/allisonhorst/palmerpenguins/main/inst/extdata/penguins.csv",
    "gistemp.csv": "https://raw.githubusercontent.com/datasets/global-temp/main/data/annual.csv",
    "co2ppm.csv": "https://raw.githubusercontent.com/datasets/co2-ppm/main/data/co2-annmean-mlo.csv",
    "owid_co2.csv": "https://raw.githubusercontent.com/owid/co2-data/master/owid-co2-data.csv",
    "owid_energy.csv": "https://raw.githubusercontent.com/owid/energy-data/master/owid-energy-data.csv",
}

def fetch(raw, name):
    p = raw / name
    if not p.exists():
        for attempt in range(3):  # bounded retries
            try:
                with urllib.request.urlopen(URLS[name], timeout=120) as r: p.write_bytes(r.read()); break
            except Exception:
                if attempt == 2: raise
    return p

def main():
    a = argparse.ArgumentParser(); a.add_argument("--raw", default=".cache/raw"); a = a.parse_args()
    raw = pathlib.Path(a.raw); raw.mkdir(parents=True, exist_ok=True); OUT.mkdir(parents=True, exist_ok=True)
    d = {}
    d["penguins"] = pd.read_csv(fetch(raw, "penguins.csv"))
    s = sm.datasets.statecrime.load_pandas().data.reset_index()
    # The race column in the source is not needed for any lesson here and is left out.
    d["us-states-2009"] = s[["state", "hs_grad", "poverty", "single", "urban", "violent", "murder"]]
    g = pd.read_csv(fetch(raw, "gistemp.csv")); g = g[g.Source == "GISTEMP"].sort_values("Year")
    d["global-temperature"] = g.rename(columns={"Year": "year", "Mean": "anomaly_c"})[["year", "anomaly_c"]]
    d["co2-mauna-loa"] = pd.read_csv(fetch(raw, "co2ppm.csv")).rename(columns={"Year": "year", "Mean": "co2_ppm", "Uncertainty": "uncertainty_ppm"})
    o = pd.read_csv(fetch(raw, "owid_co2.csv")); o = o[o.iso_code.notna()]  # drops world regions and income groups
    c = o[o.year == 2022][["iso_code", "country", "population", "gdp", "co2"]].dropna()  # 2022: last year with GDP in the source
    c = c[c.population >= 1e6]
    c["gdp_per_capita"] = (c.gdp / c.population).round(1); c["co2_per_capita"] = (c.co2 * 1e6 / c.population).round(3)
    c["population"] = c.population.astype("int64"); c["gdp"] = c.gdp.astype("int64")
    d["countries-2022"] = c.sort_values("iso_code")
    k = o[o.iso_code.isin(["USA", "CHN", "IND", "GBR", "DEU", "BRA", "ZAF", "NGA"]) & o.year.between(1990, 2022)]
    d["emissions-panel"] = k[["iso_code", "country", "year", "population", "gdp", "co2"]].dropna()
    e = pd.read_csv(fetch(raw, "owid_energy.csv")); e = e[e.iso_code.notna() & (e.year == 2023)]
    d["electricity-2023"] = e[["iso_code", "country", "electricity_generation", "renewables_share_elec", "fossil_share_elec", "nuclear_share_elec", "carbon_intensity_elec"]].dropna().sort_values("iso_code")
    b = load_breast_cancer(as_frame=True); f = b.frame.copy()
    keep = ["mean radius", "mean texture", "mean smoothness", "mean concavity", "mean symmetry"]
    f = f[keep].rename(columns=lambda x: x.replace(" ", "_")); f["malignant"] = (b.target == 0).astype(int)
    d["cell-nuclei"] = f
    w = load_wine(as_frame=True); f = w.frame.rename(columns={"od280/od315_of_diluted_wines": "od280_od315", "target": "cultivar"}); f["cultivar"] += 1
    d["wine-chemistry"] = f
    d["engel-food"] = sm.datasets.engel.load_pandas().data.round(2)
    m = sm.datasets.macrodata.load_pandas().data[["year", "quarter", "realgdp", "realcons", "unemp", "infl"]]
    d["us-macro"] = m.astype({"year": int, "quarter": int})
    n = sm.datasets.nile.load_pandas().data.astype(int); d["nile-flow"] = n
    stats = {}
    for name, df in d.items():
        p = OUT / f"{name}.csv"; df.to_csv(p, index=False, lineterminator="\n")
        back = pd.read_csv(p)
        stats[name] = {"rows": len(back), "columns": [
            {"name": col, "type": "number" if pd.api.types.is_numeric_dtype(back[col]) else "text", "missing": int(back[col].isna().sum()),
             **({"min": round(float(back[col].min()), 4), "median": round(float(back[col].median()), 4), "max": round(float(back[col].max()), 4)} if pd.api.types.is_numeric_dtype(back[col]) else {"distinct": int(back[col].nunique())})}
            for col in back.columns], "bytes": p.stat().st_size, "sha256": hashlib.sha256(p.read_bytes()).hexdigest(),
            "preview": json.loads(back.head(6).to_json(orient="records"))}
        print(f"{name:22}{len(back):5} rows  missing {int(back.isna().sum().sum())}")
    (ROOT / "registry/datasets.stats.json").write_text(json.dumps(stats, indent=1) + "\n")

if __name__ == "__main__": main()
