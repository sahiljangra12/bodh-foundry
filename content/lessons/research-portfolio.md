---
title: A research portfolio that speaks for you
school: professional-development
level: Beginner
minutes: 25
prereqs: [reproducible-work]
summary: What a reader looks for in the first minute, a README that answers it, and how to describe your part honestly.
objectives:
  - Write a README that states question, finding, method and limits
  - Describe your own contribution accurately
  - Check a project against a release list before sharing it
concepts: [portfolio, README, reproducibility, authorship]
refs: [wilson2017, craft]
---
## The question
A professor or a recruiter opens your project page. They have about a minute. What must they learn before they close the tab?

## The idea
Most project pages describe *tools*: "a Python project using pandas and scikit-learn". Readers care about something else. **What did you want to know, what did you find, and can I trust it?** One finished project with a clear question is worth more than ten copied tutorials.

## The first screen of a README
```text
# Does the Nile record contain a sudden change?

QUESTION   Did the river's yearly flow change level between 1871 and 1970?
FINDING    Average flow was about 1,098 before 1899 and 850 after
           (10^8 cubic meters), a drop of roughly 23%.
DATA       100 yearly totals, Cobb (1978), public domain.
METHOD     Compared every possible break year; checked with a permutation test
           that repeats the whole search.
LIMITS     The break year was chosen from the same data. One river, one gauge.
RUN IT     pip install -r requirements.txt && python run.py
```

Notice the line marked LIMITS. Stating what could be wrong shows more skill than hiding it.

## Check the finding yourself
The README above claims something that a careless analyst would get wrong. The break year was picked *because* it gave the biggest gap, so an ordinary test would exaggerate. The permutation test below repeats the search on shuffled data.

```python run
import numpy as np
import pandas as pd

d = pd.read_csv("nile-flow.csv")
y = d["volume"].to_numpy(float)

def best_break(v):
    cuts = np.arange(5, len(v) - 5)
    total, c = v.sum(), v.cumsum()
    left = c[cuts - 1] / cuts
    right = (total - c[cuts - 1]) / (len(v) - cuts)
    gain = cuts * (len(v) - cuts) / len(v) * (left - right) ** 2
    k = cuts[gain.argmax()]
    return k, gain.max()

k, gain = best_break(y)
rng = np.random.default_rng(1899)
null = [best_break(rng.permutation(y))[1] for _ in range(5_000)]
p = (1 + sum(g >= gain for g in null)) / 5_001
print(f"largest change: {d['year'][k]} onwards")
print(f"mean before {y[:k].mean():.0f}, after {y[k:].mean():.0f} ({(y[k:].mean() / y[:k].mean() - 1):.0%})")
print(f"p-value that accounts for the search: {p:.4f}")
```

## Describe your part
- **Working with others:** name them, and say what *you* did. "I wrote the cleaning code and the regression. M. designed the survey."
- **Following a tutorial:** say so and link to it, then say what you changed.
- **Using AI tools:** say what you used them for and how you checked the output.

## Before you share
- It runs from a clean copy on another computer.
- No passwords, keys or personal data anywhere in the history.
- The license of the data allows what you are doing, and the source is credited.
- Every number in the text is produced by the code.

## What goes wrong
- **A wall of badges and no finding.**
- **Claims larger than the project.** "Solved" is a word for later in your career.

## What this cannot tell you
A strong portfolio helps people judge your work. It guarantees neither a job, nor an admission, nor a publication.

## Explain it back
Say your project in one sentence, starting with "I wanted to know whether".
