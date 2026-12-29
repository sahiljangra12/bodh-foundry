"""Runs every ```python run``` and ```sql run``` block in the lessons and in content/tools, and stores the real output.
--check fails if any output differs from the stored one. R blocks are run by run_r.mjs (webR, real R in WebAssembly)."""
import contextlib, hashlib, io, json, os, pathlib, re, sqlite3, sys, platform, datetime, warnings
import numpy, pandas as pd, scipy
warnings.filterwarnings("ignore")
R = pathlib.Path(__file__).resolve().parents[1]; OUT = R / "registry/outputs.json"; check = "--check" in sys.argv
os.chdir(R / "public/datasets"); pd.set_option("display.width", 200)
def blocks():
    for f in sorted((R / "content/lessons").glob("*.md")) + sorted((R / "content/tools").glob("*.md")):
        for lang, code in re.findall(r"^```(python|sql) run\n(.*?)^```", f.read_text(), re.S | re.M): yield f.stem, lang, code.rstrip("\n")
key = lambda lang, code: hashlib.sha256((lang + "\n" + code).encode()).hexdigest()[:16]
con = sqlite3.connect(":memory:")
for f in pathlib.Path(".").glob("*.csv"): pd.read_csv(f).to_sql(f.stem.replace("-", "_"), con, index=False)
def fmt(v): return "NULL" if v is None else (repr(v) if isinstance(v, float) else str(v))
def sql(code):
    cur = con.execute(code); rows = [[d[0] for d in cur.description]] + [[fmt(v) for v in r] for r in cur.fetchall()]
    w = [max(len(r[i]) for r in rows) for i in range(len(rows[0]))]
    return "\n".join("  ".join(v.ljust(w[i]) for i, v in enumerate(r)).rstrip() for r in rows)
def py(code):
    b = io.StringIO()
    with contextlib.redirect_stdout(b): exec(compile(code, "example", "exec"), {"__name__": "__main__"})
    return b.getvalue().rstrip("\n")
old = json.loads(OUT.read_text()) if OUT.exists() else {}; new = {k: v for k, v in old.items() if v["lang"] == "r"}; bad = 0; n = 0
eng = {"python": f"Python {platform.python_version()}, NumPy {numpy.__version__}, pandas {pd.__version__}, SciPy {scipy.__version__}", "sql": f"SQLite {sqlite3.sqlite_version}"}
for stem, lang, code in blocks():
    n += 1; out = (py if lang == "python" else sql)(code); k = key(lang, code)
    if check and old.get(k, {}).get("output") != out: bad += 1; print("DIFFERS", stem, lang, "\n--- stored\n", old.get(k, {}).get("output"), "\n--- now\n", out)
    keep = old.get(k, {}); new[k] = {"lang": lang, "lesson": stem, "output": out, "engine": eng[lang], "date": keep.get("date") if keep.get("output") == out else datetime.date.today().isoformat()}
    if "-v" in sys.argv: print(f"##### {stem} [{lang}]\n{out}")
if not check: OUT.write_text(json.dumps(new, indent=1, ensure_ascii=False, sort_keys=True) + "\n")
print(f"{n} python/sql examples executed, {bad} differ"); sys.exit(1 if bad else 0)
