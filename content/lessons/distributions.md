---
title: Probability distributions, shapes that uncertainty takes
school: probability
level: Intermediate
minutes: 35
prereqs: [expected-value, functions]
lab: distribution-explorer
summary: Binomial, Poisson and normal, the story each one tells, and how to check whether real data tells the same story.
objectives:
  - Choose a distribution from the process that produced the data
  - Read a density as area, not height
  - Compare a model with data and spot misfit
concepts: [distribution, density, binomial, Poisson, normal]
refs: [wasserman, openstax-stats]
---
## The question
A bakery sells about 12 almond croissants a day. It bakes 15. How often will it run out? The average alone cannot tell you. You need the *shape* of the variation around it.

## The idea
A distribution lists what can happen and how probability is shared out. Named distributions are worth learning because each comes from a story:

- **Binomial.** A fixed number of independent tries, each succeeding with the same probability. *How many of 20 seeds sprout?*
- **Poisson.** Events that arrive independently at a steady average rate. *How many croissant buyers today?*
- **Normal.** Many small independent influences added together. *How long is a flipper?*

Match the story first. The formula follows.

## Formally
$$P(X=k) = \binom{n}{k}p^k(1-p)^{n-k} \qquad P(X=k)=\frac{\lambda^k e^{-\lambda}}{k!} \qquad f(x) = \frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$$

For discrete variables the bars are probabilities. For continuous ones, $f(x)$ is a **density**: probability is the *area* under the curve, $P(a<X<b) = \int_a^b f(x)\,dx$. A density can exceed 1. The chance of any exact value is zero.

The croissants: with $\lambda = 12$, $P(X > 15) = 1 - \sum_{k=0}^{15} \frac{12^k e^{-12}}{k!} = {{pois.p_gt15}}$. If the Poisson story holds, the bakery runs short on about one day in six.

## With real data
Does flipper length look normal? If it does, about 68% of birds should lie within one standard deviation of the mean and about 95% within two. Check within one species and then in all three together.

```python run
import pandas as pd

p = pd.read_csv("penguins.csv").dropna(subset=["flipper_length_mm"])

def check(name, x):
    z = (x - x.mean()) / x.std()
    print(f"{name:12} n={len(x):3d}  within 1 sd {(z.abs() < 1).mean():.3f}  within 2 sd {(z.abs() < 2).mean():.3f}  skew {x.skew():+.2f}")

check("all birds", p["flipper_length_mm"])
for species, group in p.groupby("species"):
    check(species, group["flipper_length_mm"])
```

Within each species the shares are close to 68% and 95%. The mixture of all three has two humps, because it pools groups with different centers. Two humps are often a sign that a hidden group is waiting to be found.

## What goes wrong
- **Reading density as probability.** Height is not chance. Area is.
- **Using a Poisson when events cluster.** Buses that bunch and customers who come in groups vary more than a Poisson allows.
- **"Everything is normal."** Incomes, city sizes and waiting times are strongly skewed.

## What this cannot tell you
Passing the 68/95 check does not *prove* normality, and small samples can pass while the tails are badly wrong. The model is a description that may be good enough for a purpose.

## Explain it back
Pick something you can count this week. Which story fits, and which assumption worries you most?
