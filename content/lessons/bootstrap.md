---
title: The bootstrap, uncertainty without a formula
school: statistics
level: Advanced
minutes: 30
prereqs: [confidence-intervals]
lab: bootstrap
summary: Resample your own data to see how much a statistic would wobble, and learn when that trick fails.
objectives:
  - Explain why we resample with replacement
  - Build a percentile interval for a median
  - Name two situations where the simple bootstrap fails
concepts: [bootstrap, resampling, percentile interval, median]
refs: [efron1979, wasserman]
---
## The question
You know a formula for the standard error of a mean. What is the standard error of a *median*, or of the ratio of two medians? For many useful statistics there is no simple formula. What then?

## The idea
Ideally you would draw thousands of new samples from the population. You cannot. But your sample is your best picture of the population, so treat it as one: draw a new sample of the same size **from your sample, with replacement**, compute the statistic, and repeat.

With replacement matters. Without it, every resample would be the same data in a different order and nothing would vary.

## Formally
Let $\hat\theta = T(x_1,\dots,x_n)$. For $b = 1,\dots,B$ draw $x^{*b}$ by sampling $n$ values with replacement and compute $\hat\theta^{*b} = T(x^{*b})$. Then

$$\widehat{\operatorname{SE}} = \operatorname{sd}(\hat\theta^{*1},\dots,\hat\theta^{*B})$$

and the 2.5th and 97.5th percentiles of the $\hat\theta^{*b}$ form a simple 95% **percentile interval**. It is an approximation, and in small samples its real coverage is often a little below 95%.

A useful fact: the chance that a given observation is missing from a resample is $(1-1/n)^n \to e^{-1} \approx 0.368$.

## With real data
In 1857 Ernst Engel studied Belgian working-class households. What share of income did the median household spend on food?

```python run
import numpy as np
import pandas as pd

h = pd.read_csv("engel-food.csv")
share = (h["foodexp"] / h["income"]).to_numpy()
rng = np.random.default_rng(1857)
medians = np.array([np.median(rng.choice(share, len(share))) for _ in range(10_000)])
lo, hi = np.percentile(medians, [2.5, 97.5])
print(f"{len(share)} households, median food share {np.median(share):.3f}")
print(f"bootstrap SE {medians.std(ddof=1):.4f}, 95% interval {lo:.3f} to {hi:.3f}")
```

Around two thirds of income went on food. That number says more about nineteenth-century life than a mean income would.

## What goes wrong
- **"The bootstrap creates new information."** It reveals the uncertainty already present in the sample. More resamples reduce simulation noise, not sampling error.
- **Bootstrapping a maximum.** The resampled maximum can never exceed the observed one, so the method misjudges the uncertainty.
- **Resampling rows of a time series one at a time.** That destroys the order. Use block methods.

## What this cannot tell you
If the sample misrepresents the population, the bootstrap faithfully reproduces the misrepresentation.

## Explain it back
Why resample *n* values and not, say, 50?
