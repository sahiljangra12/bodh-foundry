---
title: Reproducible work, so that next year's you can trust it
school: programming
level: Beginner
minutes: 25
prereqs: [python-first-analysis]
summary: Folders, seeds, versions and Git. Small habits that make an analysis checkable by someone else, including you.
objectives:
  - Organize a project so that raw data are never edited
  - Use a seed correctly and know what it does not fix
  - Record versions and write a useful commit message
concepts: [reproducibility, random seed, version control, environment]
refs: [wilson2017, r4ds]
---
## The question
You open a project from last year. There are four files: `final.csv`, `final2.csv`, `final_FINAL.csv` and `final_use_this.csv`. Your professor asks how you got the number in Table 2. Can you answer?

## The idea
**Reproducible** means that someone with your data and code gets your numbers. **Replicable** is a harder test: someone with *new* data reaches a consistent conclusion. You control the first completely, and it costs a few habits.

1. **Raw data are read-only.** Every change happens in code, so it can be seen and undone.
2. **One command rebuilds everything** from the raw data to the figures.
3. **Randomness is seeded and versions are recorded.**
4. **History is kept** by a version-control tool, not by file names.

```text
project/
  data/raw/        never edited by hand
  data/clean/      written by code, safe to delete
  src/             01_clean.py, 02_model.py, 03_figures.py
  outputs/         written by code
  README.md        question, how to run, what you found
  requirements.txt exact versions
```

## Seeds
```python run
import numpy as np

print(np.random.default_rng(42).normal(size=3).round(3))
print(np.random.default_rng(42).normal(size=3).round(3), "same seed, same numbers")
print(np.random.default_rng(43).normal(size=3).round(3), "new seed")

# Does the conclusion depend on the seed? It should not.
results = [np.random.default_rng(s).binomial(100, 0.5, 2000).mean() for s in range(5)]
print("mean of 2,000 simulations under five seeds:", np.round(results, 2))
```

A seed makes a run repeatable. It does not make it right. If your finding appears with seed 42 and disappears with seed 43, you have found a property of 42.

## Fingerprint your data
```python run
import hashlib, sys
import pandas as pd

raw = open("nile-flow.csv", "rb").read()
print("sha256", hashlib.sha256(raw).hexdigest()[:16], "...")
print("rows  ", len(pd.read_csv("nile-flow.csv")))
print("pandas version recorded:", bool(pd.__version__), "| python 3:", sys.version_info.major == 3)
```

If one digit in the file changes, the fingerprint changes completely. Write it in your README.

## Git in four commands
```bash
git init
git add src README.md requirements.txt
git commit -m "Drop 11 birds with unknown sex; explain why in README"
git log --oneline
```

A good message says *why*. The change itself is already recorded. Never commit passwords, keys or personal data: deleting them later does not remove them from the history.

## What goes wrong
- **Editing the spreadsheet "just once".** That edit is now invisible.
- **Notebook cells run out of order.** Restart and run everything before you share.
- **Absolute paths** such as `C:\Users\me\...`, which work on exactly one computer.

## What this cannot tell you
Reproducible does not mean correct. A wrong analysis can be perfectly reproducible, but only a reproducible one can be *found* to be wrong.

## Explain it back
What is the difference between "I got the same number" and "I found the same thing"?
