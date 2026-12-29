---
title: Sampling and the central limit theorem
school: probability
level: Intermediate
minutes: 40
prereqs: [distributions, describing-data]
lab: central-limit
summary: Why averages of samples form a bell even when the data do not, and exactly what the theorem does and does not promise.
objectives:
  - Distinguish the distribution of data from the distribution of a sample mean
  - Use the standard error
  - State the conditions of the central limit theorem
concepts: [sampling distribution, standard error, central limit theorem, law of large numbers]
refs: [wasserman, openstax-stats]
---
## The question
You taste one spoon of soup to judge the pot. Why is a spoon enough, and why does the size of the pot hardly matter?

## The idea
Two different things vary, and mixing them up causes most confusion in statistics.

1. **The data** vary from one observation to the next.
2. **The average of a sample** varies from one *sample* to the next.

Averages vary less, because high and low values in the same sample partly cancel. The larger the sample, the more they cancel. As for the pot: if it is well stirred, the spoon's accuracy depends on the spoon.

## Formally
If $X_1,\dots,X_n$ are independent with mean $\mu$ and variance $\sigma^2$, then

$$E[\bar X] = \mu, \qquad \operatorname{Var}(\bar X) = \frac{1}{n^2}\sum\operatorname{Var}(X_i) = \frac{\sigma^2}{n}, \qquad \operatorname{SE}(\bar X) = \frac{\sigma}{\sqrt n}$$

To halve the error you need **four times** the data.

The **law of large numbers** says $\bar X$ settles towards $\mu$. The **central limit theorem** says more. For independent, identically distributed variables with finite variance,

$$\frac{\bar X - \mu}{\sigma/\sqrt n} \;\xrightarrow{d}\; N(0,1)$$

The data can be lopsided and the average still becomes bell-shaped as $n$ grows. How large $n$ must be depends on how lopsided. "Thirty is enough" is a folk rule, not part of the theorem.

## With real data
CO₂ emissions per person across {{countries.n}} countries are strongly skewed (mean {{countries.co2_mean}} t, median {{countries.co2_median}} t). Draw samples from this list and average them.

```python run
import numpy as np
import pandas as pd
from scipy.stats import skew

co2 = pd.read_csv("countries-2022.csv")["co2_per_capita"].to_numpy()
rng = np.random.default_rng(7)
print(f"the data itself: sd {co2.std():.2f}, skew {skew(co2):.2f}")
for n in (2, 10, 50):
    means = rng.choice(co2, size=(20_000, n)).mean(axis=1)
    print(f"n={n:3d}  sd of means {means.std():.3f}  theory {co2.std() / np.sqrt(n):.3f}  skew {skew(means):.2f}")
```

The spread follows $\sigma/\sqrt n$ at every sample size. The skew fades more slowly: it is still visible at $n=10$.

## What goes wrong
- **"With enough data, the data become normal."** No. The *average* does. The data keep their shape.
- **Using the standard deviation when you mean the standard error**, or the other way round.
- **Applying the theorem to dependent data.** Fifty readings from one sensor in one minute carry far less information than fifty independent ones.

## What this cannot tell you
A large sample cures random error only. If the soup was not stirred, a bigger spoon from the top gives a more precise wrong answer.

## Explain it back
A friend says "my data is skewed, so I can't use a confidence interval for the mean". What would you ask them first?
