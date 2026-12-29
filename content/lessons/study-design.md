---
title: Study design, deciding before the data
school: research-methodology
level: Intermediate
minutes: 40
prereqs: [research-questions]
lab: randomization
summary: What randomization buys, what blinding protects, and why writing the plan down first makes a result worth more.
objectives:
  - Explain what random assignment balances and what it does not
  - Tell random sampling from random assignment
  - Write a one-page analysis plan
concepts: [randomization, control group, blinding, preregistration, validity]
refs: [nosek2018, craft]
---
## The question
Students who use a revision app score higher. The company is delighted. What kind of student downloads a revision app?

## The idea
People who choose a treatment differ from those who do not: motivation, money, time. If *they* choose, those differences travel with the treatment. If a **coin** chooses, nothing about the person can influence the group they land in, so the groups are alike on average in everything, measured or not.

Do not confuse two kinds of randomness:

|  | Random **assignment** | No random assignment |
|---|---|---|
| Random **sampling** | Causal and general | General, not causal |
| No random sampling | Causal for these participants | Neither, without more argument |

Sampling decides *whom you can speak about*. Assignment decides *whether you can say "because"*.

## Formally
Each unit has two potential outcomes, $Y_i(1)$ and $Y_i(0)$, and we see only one. The average effect is $\tau = E[Y(1)-Y(0)]$. If $T$ is assigned at random, $T \perp (Y(0),Y(1))$, so

$$E[Y\mid T=1]-E[Y\mid T=0] = E[Y(1)]-E[Y(0)] = \tau$$

Without randomization the left side equals the effect on the treated **plus** selection bias, $E[Y(0)\mid T=1]-E[Y(0)\mid T=0]$, which is how different the groups would have been anyway.

```python run
import numpy as np

rng = np.random.default_rng(21)
n = 100_000
motivation = rng.normal(0, 1, n)
score_without = 60 + 6 * motivation + rng.normal(0, 8, n)
effect = 2.0                                   # the truth we planted

chooses = rng.random(n) < 1 / (1 + np.exp(-1.5 * motivation))
coin = rng.random(n) < 0.5
for name, t in (("students choose", chooses), ("coin decides", coin)):
    y = score_without + effect * t
    print(f"{name:16} estimated effect {y[t].mean() - y[~t].mean():5.2f}   motivation gap {motivation[t].mean() - motivation[~t].mean():5.2f}")
```

The data are simulated with a true effect of 2 points. When students choose, the app looks about four times as good as it is.

## Write it down first
Before you look at outcomes, write: the question, the primary outcome, who is in and out, the sample size and why, the exact comparison, and what you will do about missing data. Then you cannot fool yourself later. Exploring is welcome, as long as it is labeled as exploring.

## What goes wrong
- **"Randomized, so the groups are identical."** They are alike *in expectation*. A particular small trial can be unbalanced by luck.
- **Dropping people who quit the treatment.** That undoes the randomization. Compare the groups as assigned.
- **Unblinded measurement.** If the person scoring the test knows who used the app, hope leaks into the marks.

## What this cannot tell you
A clean trial on volunteers at one school answers for people like them. Whether it holds elsewhere is a separate question. Research with people also needs informed consent and, in most institutions, ethics approval *before* you start.

## Explain it back
Someone says "we had 50,000 users, so we didn't need a control group". Reply in three sentences.
