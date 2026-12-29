---
title: Missing data, the values that are not there
school: data-science
level: Intermediate
minutes: 35
prereqs: [describing-data]
lab: missing-data
summary: Why a value is missing matters more than how many are missing. Three mechanisms, and what each does to your average.
objectives:
  - Distinguish MCAR, MAR and MNAR with examples
  - Show why mean imputation shrinks the spread
  - Write an honest sentence about missing values
concepts: [missing data, MCAR, MAR, MNAR, imputation]
refs: [rubin1976, r4ds]
---
## The question
A survey asks about income. One person in five leaves it blank. You average the rest. Is your average too high, too low or fine?

## The idea
It depends on **why** they left it blank.

- **MCAR, missing completely at random.** A printer smudged some forms. The rest are still a fair sample, only smaller.
- **MAR, missing at random given what you observed.** Younger people skip the question more often, but among people *of the same age* skipping has nothing to do with income. You can adjust using age.
- **MNAR, missing not at random.** People skip *because* their income is very high or very low. The blank itself carries information you do not have.

The names are unhelpful ("at random" does not mean "completely at random"), but the distinction decides what you may do.

## Formally
Let $R=1$ when $Y$ is observed and $X$ be variables always observed.

$$\text{MCAR: } R \perp (X,Y) \qquad \text{MAR: } R \perp Y \mid X \qquad \text{MNAR: neither}$$

The data alone cannot distinguish MAR from MNAR, because the test would need the very values that are missing.

**Why not fill in the mean?** Suppose $m$ of $n$ values are replaced by $\bar y$. The mean stays, but those values add zero to the sum of squares while increasing $n$. The standard deviation shrinks, standard errors become too small, and correlations weaken.

## With real data
The penguin file has {{penguins.missing_sex}} birds with no recorded sex. Are they a random handful?

```python run
import numpy as np
import pandas as pd

p = pd.read_csv("penguins.csv")
print(p.isna().sum()[lambda s: s > 0].to_string())
print()
print(p.assign(sex_missing=p["sex"].isna()).groupby("species")["sex_missing"].agg(["sum", "count"]).to_string())

# What mean imputation does, on a column where we delete 30% at random on purpose
rng = np.random.default_rng(4)
y = p["flipper_length_mm"].dropna().to_numpy()
holes = np.where(rng.random(len(y)) < 0.3, np.nan, y)
filled = np.where(np.isnan(holes), np.nanmean(holes), holes)
print(f"\nsd: complete {y.std(ddof=1):.2f}, observed only {np.nanstd(holes, ddof=1):.2f}, mean-filled {filled.std(ddof=1):.2f}")
```

All 11 are Adelie or Gentoo birds. With so few that could be chance, but it is the kind of pattern to report.

Mean-filling makes the birds look more alike than they are, because a third of them were given identical flippers.

## What goes wrong
- **Treating blanks as zero.** Zero is a measurement and blank is the absence of one. Codes like 999 have ruined many averages.
- **Dropping rows without saying so.** Always report how many rows left and which kinds.
- **"Only 5% missing, so ignore it."** Five percent concentrated in one group can matter.

## What this cannot tell you
No method recovers MNAR data without outside assumptions. The honest response is a sensitivity analysis: how wrong would the missing values have to be to change the conclusion?

## Explain it back
A fitness app reports that its users average 9,000 steps a day. Who is missing?
