---
title: Statistical power, designing a study that can answer
school: statistics
level: Advanced
minutes: 35
prereqs: [hypothesis-tests]
lab: power
summary: The chance of finding an effect that is really there, how to plan for it, and why small studies exaggerate what they do find.
objectives:
  - Define type I error, type II error and power
  - Calculate an approximate sample size for two groups
  - Explain why significant results from low-power studies overestimate effects
concepts: [power, type I error, type II error, effect size, sample size]
refs: [cohen1992, button2013]
---
## The question
A teacher tries a new method with 10 pupils and the usual one with 10 others. "No significant difference", says the software. Did the method fail, or did the study?

## The idea
A study is a detector. **Power** is the probability that it sounds the alarm when there really is something to find. A smoke detector that notices only house fires will report "no smoke" in a room full of smoke.

|  | Effect absent | Effect present |
|---|---|---|
| Test says "effect" | Type I error, rate $\alpha$ | Correct, probability = power |
| Test says nothing | Correct | Type II error, rate $\beta$ = 1 − power |

Four quantities are tied together: effect size, noise, sample size and $\alpha$. Fix three and a chosen power determines the fourth.

## Formally
For two groups of size $n$, common standard deviation $\sigma$ and true difference $\delta$, let $d = \delta/\sigma$. The estimated difference has standard error $\sigma\sqrt{2/n}$. Using normal approximations, a two-sided test has power $1-\beta$ when

$$\frac{\delta}{\sigma\sqrt{2/n}} \approx z_{1-\alpha/2} + z_{1-\beta} \quad\Rightarrow\quad n \approx \frac{2\,(z_{1-\alpha/2}+z_{1-\beta})^2}{d^2}$$

For $\alpha = 0.05$ and 80% power the bracket is $(1.96+0.84)^2 \approx 7.85$, so $n \approx 15.7/d^2$ per group. For $d=0.5$ that is **63** per group. The exact calculation with the $t$ distribution gives **{{power.n_exact}}**. For $d = 0.25$ you need four times as many.

```python run
import numpy as np
from scipy import stats

def power(n, d, alpha=0.05):
    """Exact power of the two-sided two-sample t test (equal n, equal variance)."""
    df, shift = 2 * n - 2, d * np.sqrt(n / 2)
    t = stats.t.ppf(1 - alpha / 2, df)
    return 1 - stats.nct.cdf(t, df, shift) + stats.nct.cdf(-t, df, shift)

for n in (10, 30, 64, 100):
    print(f"n per group {n:3d}: power for d=0.5 is {power(n, 0.5):.3f}")

# What do the "successful" small studies report?
rng = np.random.default_rng(5)
a, b = rng.normal(0, 1, (40_000, 10)), rng.normal(0.5, 1, (40_000, 10))
p = stats.ttest_ind(b, a, axis=1).pvalue
gap = b.mean(axis=1) - a.mean(axis=1)
print(f"true gap 0.50; average gap among significant results: {gap[p < 0.05].mean():.2f}")
```

With 10 per group the teacher had less than a one-in-five chance of detecting a medium effect. And the small studies that *do* reach significance report roughly twice the real effect, because only exaggerated samples clear the bar. This is often called the winner's curse.

## What goes wrong
- **Post-hoc "observed power".** Computed from your own estimate, it is just the p-value in another costume. Use a confidence interval instead.
- **Choosing the effect size that makes the sample affordable.** Choose the smallest effect that would *matter*.
- **Forgetting drop-outs.** Plan for the number who finish.

## What this cannot tell you
High power protects against missing an effect. It does nothing about bias. A huge badly designed study is reliably wrong.

## Explain it back
Why should a surprising result from a tiny study make you *less* confident about its size?
