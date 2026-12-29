"""Parses content/questions/bank.txt, evaluates every C: check, and writes registry/questions.json.
Fails on a wrong numerical key, a missing part, a duplicate, or a practice question reused in an assessment."""
import hashlib, json, math, pathlib, re, sqlite3, sys
import numpy as np
R = pathlib.Path(__file__).resolve().parents[1]
POOL = {"p": "practice", "h": "assessment", "d": "diagnostic"}; MIN = {"num": 3, "mc": 1.5, "multi": 2, "tf": 2, "code": 1, "open": 6}
lessons = {f.stem for f in sorted((R / "content/lessons").glob("*.md"))}; objectives = {}
for f in sorted((R / "content/lessons").glob("*.md")):
    objectives[f.stem] = [l[4:].strip() for l in f.read_text().split("objectives:\n")[1].split("concepts:")[0].splitlines()]
out, errs, count = [], [], {}
for part in re.split(r"^@ ", (R / "content/questions/bank.txt").read_text(), flags=re.M)[1:]:
    head, *lines = part.strip().split("\n"); lesson, kind, level, pool = head.split()
    n = count[lesson] = count.get(lesson, 0) + 1; q = {"id": f"{lesson.replace(':', '-')}-{n}", "lesson": lesson if lesson in lessons else None, "area": lesson.removeprefix("diag:"), "type": kind, "level": level, "pool": POOL[pool], "minutes": MIN[kind]}
    if pool != "d" and lesson not in lessons: errs.append(f"{q['id']}: unknown lesson")
    opts, calc = [], None
    for l in lines:
        k, v = l.split(" ", 1)
        if k == "Q:": q["q"] = v
        elif k == "S:": q["solution"] = v
        elif k == "M:": q["misconception"] = v
        elif k == "R:": q["rubric"] = [x.strip() for x in v.split(";;")]
        elif k == "C:": calc = v
        elif k in ("O+", "O-"):
            t, _, why = v.partition(" || "); opts.append({"t": t, "ok": k == "O+", "why": why})
        elif k == "A:":
            if kind == "num": a, t = v.split(" ~ "); q["answer"], q["tol"] = float(a), float(t)
            elif kind == "tf": q["answer"] = {"true": True, "false": False}[v]
            else: q["answer"] = v
        else: errs.append(f"{q['id']}: line {l[:40]}")
    if opts: q["options"] = opts
    q["objective"] = (objectives.get(lesson) or ["Find a suitable starting point"])[min(n - 1, 2) if lesson in lessons else 0]
    for need in ("q", "solution", "misconception"):
        if not q.get(need): errs.append(f"{q['id']}: no {need}")
    if kind in ("mc", "multi"):
        ok = sum(o["ok"] for o in opts)
        if len(opts) < 3 or (kind == "mc" and ok != 1) or (kind == "multi" and not 1 < ok < len(opts)) or not all(o["why"] for o in opts) or len({o["t"] for o in opts}) != len(opts): errs.append(f"{q['id']}: options")
    if kind == "open" and not q.get("rubric"): errs.append(f"{q['id']}: no rubric")
    q["verified"] = "author-checked"
    if kind == "num" and not calc: errs.append(f"{q['id']}: numeric without a check")
    if calc:
        v = eval(calc, {"math": math, "np": np, "sqlite3": sqlite3, "abs": abs, "max": max, "len": len, "float": float})
        good = abs(v - q["answer"]) <= q["tol"] if kind == "num" else bool(v) is True
        if not good: errs.append(f"{q['id']}: key {q.get('answer')} but computed {v}")
        q["verified"] = "numerically verified"; q["check"] = calc
    out.append(q)
texts = [q["q"] for q in out]
if len(set(texts)) != len(texts): errs.append("duplicate question text")
for l in lessons:
    if count.get(l, 0) < 3: errs.append(f"{l}: fewer than 3 questions")
if errs: print("\n".join(errs)); sys.exit(1)
(R / "registry/questions.json").write_text(json.dumps(out, ensure_ascii=False, indent=0) + "\n")
from collections import Counter
print(len(out), "questions;", dict(Counter(q["pool"] for q in out)), dict(Counter(q["type"] for q in out)), dict(Counter(q["verified"] for q in out)))
