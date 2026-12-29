---
title: Logarithms, when multiplying matters more than adding
school: mathematics
level: Beginner
minutes: 30
prereqs: [functions]
lab: log-scale
summary: Why income, population and sound are compared by ratios, and how a logarithm turns ratios into distances.
objectives:
  - Use the product rule for logarithms and derive it from exponents
  - Read a logarithmic axis
  - Interpret the slope of a log-log line as an elasticity
concepts: [logarithm, exponent, elasticity, skewness]
refs: [openstax-algebra, isl]
---
## The question
Going from \$1,000 a year to \$2,000 changes a life. Going from \$101,000 to \$102,000 barely registers. The difference is \$1,000 both times. What are we really comparing?

## The idea
For many quantities the natural comparison is "how many times bigger". A logarithm counts multiplications. $\log_{10}$ asks how many times you must multiply by 10, starting from 1, to reach a number. So 10, 100 and 1,000 become 1, 2 and 3. Equal **ratios** turn into equal **steps**.

You already use such scales. Musical octaves, earthquake magnitudes and pH all put equal steps on equal ratios.

## Formally
For a base $b > 0$, $b \neq 1$, and $x > 0$:

$$y = \log_b x \iff b^y = x$$

The product rule follows from exponents. Let $x = b^m$ and $y = b^n$. Then $xy = b^{m+n}$, so

$$\log_b(xy) = m + n = \log_b x + \log_b y$$

Multiplication on the inside becomes addition on the outside. In data analysis we usually use the natural logarithm $\ln$, with base $e \approx 2.718$.

A small change in $\ln x$ is nearly a proportional change in $x$: $\ln(1.05) = 0.0488$, close to 0.05. This is an **approximation**, and it drifts as changes grow. A doubling is $\ln 2 = 0.693$, not 1.

## With real data
Take {{countries.n}} countries with at least one million people in 2022. The mean income per person is \${{countries.gdp_mean}}, but the median is only \${{countries.gdp_median}}. A few very rich countries drag the mean upward. On a log scale the pile-up at the low end spreads out.

The payoff comes when we compare income with CO₂ emissions per person. The correlation is {{countries.r_raw}} on raw values and {{countries.r_log}} on logs, because the relationship is much closer to a straight line in ratios. The fitted line is

$$\ln(\text{CO}_2) = {{countries.log_a}} + {{countries.log_b}}\,\ln(\text{income})$$

Read the slope as an **elasticity**: comparing countries whose incomes differ by 1%, emissions per person differ by about {{countries.log_b}}% on average.

```python run
import numpy as np
import pandas as pd

c = pd.read_csv("countries-2022.csv")
x, y = c["gdp_per_capita"], c["co2_per_capita"]
print("mean income  ", round(x.mean()))
print("median income", round(x.median()))
print("r, raw values:", round(np.corrcoef(x, y)[0, 1], 3))
print("r, log values:", round(np.corrcoef(np.log(x), np.log(y))[0, 1], 3))
slope, intercept = np.polyfit(np.log(x), np.log(y), 1)
print("log-log slope:", round(slope, 3))
```

## What goes wrong
- **Taking the log of zero.** $\ln 0$ is undefined. Adding 1 to everything "to fix it" changes the answer in a way that depends on your units.
- **"$\log(x+y) = \log x + \log y$."** The rule is for products. Try $x=y=1$: the left side is $\ln 2$ and the right side is 0.
- **Reading a log axis as an ordinary one.** Halfway between 1 and 100 on a log axis is 10, not 50.

## What this cannot tell you
The elasticity compares *different countries in the same year*. It does not say what happens to one country's emissions as it grows. Several countries have grown while cutting emissions, as you will see in the emissions lesson.

## Explain it back
Why does a straight line on a log-log plot mean "percent for percent"? Use the words *ratio* and *step*.
