"""Asks Crossref whether each DOI exists and carries the title we cite, and whether every other reference link opens.
Writes a table to the job summary. Exit code 1 only for a DOI that is missing or belongs to another work."""
import difflib, json, os, pathlib, re, sys, time, urllib.error, urllib.parse, urllib.request
import yaml
R = pathlib.Path(__file__).resolve().parents[1]; refs = yaml.safe_load((R / "content/library/refs.yaml").read_text()); data = yaml.safe_load((R / "content/library/datasets.yaml").read_text())
UA = {"User-Agent": "BodhFoundry reference check (https://github.com/sahiljangra12/bodh-foundry)"}
def get(u, n=3):
    for i in range(n):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40) as r: return r.status, r.read(400000)
        except urllib.error.HTTPError as e:
            if e.code in (404, 410) or i == n - 1: return e.code, b""
        except Exception as e:
            if i == n - 1: return type(e).__name__, b""
        time.sleep(3 * (i + 1))
norm = lambda s: " ".join(re.sub(r"[^a-z0-9]+", " ", re.sub(r"<.*?>", "", s).lower()).split()); rows, bad = [], 0
for k, r in refs.items():
    if r.get("doi"):
        c, b = get("https://api.crossref.org/works/" + urllib.parse.quote(str(r["doi"])))
        if c == 200:
            m = json.loads(b)["message"]; t = " ".join(m.get("title", []) + m.get("subtitle", [])); a, z = norm(r["t"]), norm(t)
            ok = difflib.SequenceMatcher(None, a, z).ratio() > .75 or a.startswith(norm((m.get("title") or [""])[0])) or z.startswith(a); y = (m.get("published") or m.get("issued") or {}).get("date-parts", [[None]])[0][0]
            rows.append((k, "DOI matches" if ok else "WRONG WORK", " ".join(t.split())[:90], y)); bad += not ok
        else: rows.append((k, f"DOI answer {c}", r["doi"], "")); bad += c == 404
        time.sleep(.3)
    else: c, _ = get(r["u"]); rows.append((k, "link opens" if c == 200 else f"link answer {c}", r["u"], ""))
for d in data: c, _ = get(d["url"]); rows.append((d["id"], "link opens" if c == 200 else f"link answer {c}", d["url"], ""))
out = "### References and data sources\n\n| Key | Result | Found | Year |\n|---|---|---|---|\n" + "\n".join("| " + " | ".join(map(str, r)) + " |" for r in rows) + "\n\nSome publishers refuse automatic requests (403). That is not proof that a link is broken.\n"
print(out)
if os.environ.get("GITHUB_STEP_SUMMARY"): open(os.environ["GITHUB_STEP_SUMMARY"], "a").write(out)
sys.exit(1 if bad else 0)
