---
title: Confounding, the hidden third thing
school: econometrics
level: Intermediate
minutes: 45
prereqs: [linear-regression]
lab: confounding
summary: When a common cause creates or hides an association, how adjustment works, and when adjusting makes matters worse.
objectives:
  - Draw a causal graph and find a confounder
  - Calculate omitted-variable bias
  - Recognize a collider and leave it alone
concepts: [confounder, causal graph, collider, omitted variable bias, Simpson's paradox]
refs: [mhe, mixtape, bookofwhy]
---
## The question
Among all the penguins in the sample, birds with *longer* bills have *shallower* bills ($r = {{penguins.r_all}}$). Within every single species the relationship is the opposite: longer bills are *deeper*. How can a pattern be true overall and false in every group?

## The idea
Species influences both measurements. Gentoos have long, shallow bills and Adelies short, deep ones. Pool them, and the comparison between species overwhelms the comparison within species. This reversal is **Simpson's paradox**. The third variable behind it is a **confounder**: a common cause of the two things you are comparing.

Draw arrows from causes to effects:

`length ← species → depth`

Information flows along that path even if length and depth do nothing to each other. Holding species fixed blocks it.

## Formally
Suppose the true model is $Y = \alpha + \beta X + \gamma Z + \varepsilon$, with $\varepsilon$ uncorrelated with $X$ and $Z$, and you leave out $Z$. In large samples the short regression slope tends to

$$\tilde\beta = \beta + \gamma\,\delta, \qquad \delta = \frac{\operatorname{Cov}(X,Z)}{\operatorname{Var}(X)}$$

The bias $\gamma\delta$ vanishes only if $Z$ does not affect $Y$ ($\gamma=0$) or is unrelated to $X$ ($\delta = 0$). Randomizing $X$ makes $\delta=0$ for *every* $Z$, including those you never thought of. That is why experiments are powerful.

## With real data
```python run
import numpy as np
import pandas as pd

p = pd.read_csv("penguins.csv").dropna(subset=["bill_length_mm", "bill_depth_mm"])
x, y = p["bill_length_mm"], p["bill_depth_mm"]
print(f"pooled slope           {np.polyfit(x, y, 1)[0]:+.3f}")

for name, g in p.groupby("species"):
    print(f"  within {name:10}    {np.polyfit(g['bill_length_mm'], g['bill_depth_mm'], 1)[0]:+.3f}")

# One regression with a separate intercept per species ("fixed effects"):
dx = x - x.groupby(p["species"]).transform("mean")
dy = y - y.groupby(p["species"]).transform("mean")
print(f"adjusted for species   {(dx * dy).sum() / (dx ** 2).sum():+.3f}")
```

In R, a separate intercept per species takes one extra term:

```r run
p <- read.csv("penguins.csv")
round(coef(lm(bill_depth_mm ~ bill_length_mm, data = p))["bill_length_mm"], 3)
round(coef(lm(bill_depth_mm ~ bill_length_mm + species, data = p))["bill_length_mm"], 3)
```

## Do not adjust for everything
A **collider** is a common *effect*: `talent → fame ← looks`. In the whole population talent and looks may be unrelated. Look only at famous people and they become negatively related, because someone famous without looks probably got there by talent. Conditioning on a collider **creates** an association.

Nor should you adjust for a **mediator** ($X \to M \to Y$) if you want the total effect of $X$. That removes part of the very effect you are measuring.

| Structure | Adjust for it? |
|---|---|
| Confounder $X \leftarrow Z \to Y$ | Yes |
| Mediator $X \to Z \to Y$ | Not for the total effect |
| Collider $X \to Z \leftarrow Y$ | No |

## What goes wrong
- **"We controlled for everything."** You controlled for what you measured.
- **Letting the computer choose controls by significance.** Data alone cannot tell a confounder from a collider. The arrows come from knowledge of the subject.

## What this cannot tell you
Whether your graph is right. Adjustment gives a causal answer *if* the graph is correct. The honest report shows the graph so that others can attack it.

## Explain it back
Ice-cream sales and drownings rise together. Draw the graph. Then explain why a regression that includes temperature is a better guide.
