---
title: Hypothesis tests, what a p-value answers
school: statistics
level: Intermediate
minutes: 40
prereqs: [sampling-clt]
lab: permutation-test
summary: A p-value measures surprise in a world where nothing is going on. Build one by shuffling labels, with no formula at all.
objectives:
  - Define a p-value without misstating it
  - Run a permutation test and explain its assumption
  - Separate statistical significance from importance
concepts: [null hypothesis, p-value, permutation test, effect size]
refs: [asa2016, greenland2016]
---
## The question
Chinstrap penguins in the sample are on average {{chin.diff}} g heavier than Adelies. Would you expect a gap of that size even if the two species had the same body mass?

## The idea
Imagine a world where species has nothing to do with mass. Then the labels "Adelie" and "Chinstrap" are just stickers, and we could shuffle them without changing anything important. So shuffle them. Compute the gap. Shuffle again, thousands of times. Now you know which gaps arise from *nothing*. Compare yours.

If your gap is ordinary in that world, the data do not contradict it. If it is rare there, the data and that world fit together badly.

## Formally
The **null hypothesis** $H_0$ describes the world where nothing is going on. For a test statistic $T$ with observed value $t_{obs}$, the two-sided p-value is

$$p = P\big(|T| \ge |t_{obs}| \;\big|\; H_0 \text{ and all the model's assumptions}\big)$$

It is a probability about *data*, given a *hypothesis*. It is not the probability of the hypothesis. (You know from Bayes' rule that swapping the two sides of the bar changes everything.)

For a permutation test with $B$ shuffles, use $p = \dfrac{1 + \#\{|t_b| \ge |t_{obs}|\}}{B+1}$. The added 1 counts the observed arrangement itself, so $p$ is never reported as zero.

```python run
import numpy as np
import pandas as pd

p = pd.read_csv("penguins.csv").dropna(subset=["body_mass_g"])
rng = np.random.default_rng(3)

def permutation_p(a, b, B=20_000):
    pooled, n = np.concatenate([a, b]), len(a)
    observed = b.mean() - a.mean()
    gaps = np.empty(B)
    for i in range(B):
        rng.shuffle(pooled)
        gaps[i] = pooled[n:].mean() - pooled[:n].mean()
    return observed, (1 + np.sum(np.abs(gaps) >= abs(observed))) / (B + 1)

mass = {s: g["body_mass_g"].to_numpy(float).copy() for s, g in p.groupby("species")}
for other in ("Chinstrap", "Gentoo"):
    gap, pval = permutation_p(mass["Adelie"], mass[other])
    print(f"{other:10} minus Adelie: {gap:7.1f} g   p = {pval:.5f}")
```

The Chinstrap gap is commonplace under shuffling ($p \approx {{chin.p}}$ by a Welch t-test on the same data). The Gentoo gap was never matched in 20,000 shuffles, so the reported p-value sits at the smallest value this many shuffles can give.

## What goes wrong
- **"$p = 0.03$ means a 3% chance the null is true."** The p-value was *calculated by assuming* the null.
- **"$p > 0.05$ proves no difference."** It may mean the study was too small to see one. Report the interval.
- **"Highly significant means large."** With enough data, a trivial gap has a tiny p-value.
- **Trying twenty comparisons and reporting the best.** If all twenty nulls are true and the tests are independent, the chance of at least one $p<0.05$ is $1-0.95^{20} \approx 0.64$.

## What this cannot tell you
A small p-value says that data and null model fit badly. It does not say *which* assumption failed, or why the groups differ.

## Explain it back
A headline says "Study proves coffee has no effect (p = 0.20)". Write two sentences to the editor.
