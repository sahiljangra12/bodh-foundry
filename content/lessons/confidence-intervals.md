---
title: Confidence intervals, how a method earns trust
school: statistics
level: Intermediate
minutes: 40
prereqs: [sampling-clt]
lab: confidence-intervals
summary: The 95% belongs to the procedure, not to your one interval. Watch a hundred intervals try to catch the truth.
objectives:
  - Build a t interval for a mean
  - Interpret coverage correctly
  - Check coverage by simulation, allowing for simulation error
concepts: [confidence interval, coverage, standard error, t distribution]
refs: [openstax-stats, greenland2016]
---
## The question
A poll says 52%, "plus or minus 3". Plus or minus 3 in what sense? Is the truth guaranteed to be inside? Is there a 95% chance?

## The idea
Think of throwing a hoop at a peg you cannot see. The peg does not move. Your hoop lands somewhere different each time. If your technique lands the hoop round the peg in 95 of 100 throws, you can trust the *technique*. For the one hoop on the ground, either it has caught the peg or it has not.

A confidence interval is the hoop. The unknown parameter is the peg.

## Formally
For independent observations from a normal population with unknown $\sigma$, or for the mean of a reasonably large sample:

$$\bar x \pm t^*_{n-1}\,\frac{s}{\sqrt n}$$

Where it comes from: $T = \dfrac{\bar X - \mu}{S/\sqrt n}$ follows a $t$ distribution with $n-1$ degrees of freedom, so $P(-t^* < T < t^*) = 0.95$. Rearranging the inequality to isolate $\mu$ gives an interval with **random endpoints** around a **fixed** $\mu$. That is why the probability belongs to the interval-making procedure before the data are seen.

## With real data
The mean body mass of Adelie penguins in this sample: $n = {{adelie.n}}$, $\bar x = {{adelie.mean}}$ g, $s = {{adelie.sd}}$ g. The 95% interval runs from **{{adelie.lo}} to {{adelie.hi}} g**.

```python run
import numpy as np
import pandas as pd
from scipy import stats

m = pd.read_csv("penguins.csv").query("species == 'Adelie'")["body_mass_g"].dropna()
se = m.std() / np.sqrt(len(m))
t = stats.t.ppf(0.975, df=len(m) - 1)
print(f"n={len(m)}  mean={m.mean():.1f}  se={se:.2f}  t*={t:.3f}")
print(f"95% CI: {m.mean() - t * se:.1f} to {m.mean() + t * se:.1f} g")

# Does the method deliver? Simulate a population where the truth is known.
rng = np.random.default_rng(11)
x = rng.normal(3700, 458, size=(10_000, 20))
half = stats.t.ppf(0.975, 19) * x.std(axis=1, ddof=1) / np.sqrt(20)
covered = np.abs(x.mean(axis=1) - 3700) < half
print(f"coverage in 10,000 repeats: {covered.mean():.4f}")
```

The simulated coverage will not be exactly 0.95. With 10,000 repeats its own standard error is $\sqrt{0.95 \cdot 0.05/10{,}000} \approx 0.002$, so anything from about 0.946 to 0.954 is unremarkable.

The same interval in R:

```r run
birds <- read.csv("penguins.csv")
adelie <- birds$body_mass_g[birds$species == "Adelie"]
result <- t.test(adelie)          # drops missing values by default
print(round(result$conf.int, 1))
```

## What goes wrong
- **"There is a 95% probability that $\mu$ is in this interval."** Under this definition $\mu$ is not random. A Bayesian credible interval does make that kind of statement, but it needs a prior.
- **"95% of penguins weigh between these values."** The interval is for the *mean*. Individual birds vary far more.
- **"The intervals overlap, so there is no difference."** Two 95% intervals can overlap slightly while the difference is still statistically significant. Compute an interval for the difference itself.

## What this cannot tell you
The interval accounts for random sampling error only. It knows nothing about a faulty scale or about birds that were easier to catch.

## Explain it back
Rewrite this newspaper sentence so that it is correct: "Scientists are 95% certain the average lies between 3,627 and 3,774."
