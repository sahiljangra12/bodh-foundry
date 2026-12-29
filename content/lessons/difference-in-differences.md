---
title: Difference-in-differences, using change as a comparison
school: econometrics
level: Advanced
minutes: 40
prereqs: [confounding]
lab: did
summary: Compare how two groups changed, not how they differ. The parallel-trends assumption carries all the weight.
objectives:
  - Compute a two-by-two difference-in-differences estimate
  - State the parallel-trends assumption precisely
  - Describe evidence that would weaken it
concepts: [difference-in-differences, parallel trends, counterfactual, panel data]
refs: [mhe, mixtape, cardkrueger1994]
---
## The question
One city makes buses free. A year later, ridership there is up 12%. Did free fares do it? Fuel prices rose that year too.

## The idea
The city's *before and after* mixes the policy with everything else that happened that year. Comparing it with another city *after* mixes the policy with lasting differences between cities. Combine them: see how much a similar city without the policy changed, and subtract. The comparison city stands in for something nobody can observe, namely what would have happened in the first city **without** the policy.

## Formally
| Trips per person | Before | After | Change |
|---|---|---|---|
| Free-fare city | 100 | 112 | +12 |
| Comparison city | 80 | 85 | +5 |

$$\widehat{\text{DiD}} = (112-100) - (85-80) = 7$$

The two cities started at different levels, and that is allowed. What must hold is **parallel trends**: without the policy, the average outcome of the treated group would have changed by the same amount as that of the comparison group.

$$E[Y_{\text{after}}(0)-Y_{\text{before}}(0)\mid \text{treated}] = E[Y_{\text{after}}(0)-Y_{\text{before}}(0)\mid \text{comparison}]$$

$Y(0)$ is the outcome without treatment. For the treated group after the policy, it is never observed. So **parallel trends cannot be proved from data**. As a regression, with $T$ marking the treated group and $P$ the period after:

$$Y = \beta_0 + \beta_1 T + \beta_2 P + \beta_3\,(T\times P) + \varepsilon$$

and $\beta_3$ is the difference-in-differences.

## Watch it work, and fail
These data are **simulated**, so that we know the true effect (7).

```python run
import numpy as np

rng = np.random.default_rng(8)

def did(extra_trend, n=100_000):
    noise = lambda: rng.normal(0, 15, n)
    before_t, after_t = 100 + noise(), 100 + 5 + extra_trend + 7 + noise()
    before_c, after_c = 80 + noise(), 80 + 5 + noise()
    return (after_t.mean() - before_t.mean()) - (after_c.mean() - before_c.mean())

print("trends parallel          estimate", round(did(0), 2), " truth 7")
print("treated already growing  estimate", round(did(4), 2), " truth 7")
```

In the second case the city was already growing faster by 4 a year. The method credits the policy with that growth. The formula runs without complaint.

## What goes wrong
- **Skipping the earlier years.** Plot several periods before the policy. Diverging lines are a warning. Parallel lines are reassuring, not proof.
- **Spillovers.** If people drive in from the comparison city to ride free buses, it is affected too.
- **Standard errors that treat every person as independent** when the policy varies by city. Two cities are two clusters, however many riders you survey.

## What this cannot tell you
The estimate is an average effect *on the treated group* in that period. Another city may respond differently.

## Explain it back
What exactly is the comparison group standing in for? Answer without the word "control".
