---
title: Linear regression, reading a line honestly
school: statistics
level: Intermediate
minutes: 45
prereqs: [describing-data, functions]
lab: regression
summary: Least squares from scratch, what each coefficient means, and what the line cannot claim. Uses education and poverty in the US states.
objectives:
  - Derive the least-squares slope
  - Interpret slope, intercept and $R^2$ with units
  - State what a regression on observational data does not establish
concepts: [regression, least squares, residual, R-squared, correlation]
refs: [isl, openstax-stats]
---
## The question
US states where more adults finished high school tend to have less poverty. How strong is that pattern, and what may you conclude from it?

## The idea
Plot each state as a point. Many lines could run through the cloud. Measure each line's failure by the vertical gaps between points and line (the **residuals**), square them so that signs do not cancel, and add up. The least-squares line has the smallest total. In the lab, try to beat it by hand.

## Formally
Minimize $S(a,b) = \sum (y_i - a - b x_i)^2$. Setting both partial derivatives to zero gives $a = \bar y - b\bar x$ and

$$b = \frac{\sum (x_i-\bar x)(y_i - \bar y)}{\sum (x_i-\bar x)^2} = r\,\frac{s_y}{s_x}$$

So the line always passes through $(\bar x, \bar y)$, and the slope is the correlation expressed in real units. The share of variance accounted for is $R^2 = 1 - \dfrac{\text{residual sum of squares}}{\text{total sum of squares}}$. With one predictor it equals $r^2$.

## With real data
The unit of observation is a **state**, not a person: 50 states and Washington DC, 2009.

$$\widehat{\text{poverty}} = {{states.a}} {{states.b_signed}} \times \text{hs\_grad}$$

- **Slope:** comparing states that differ by one percentage point in high-school completion, the poverty rate is about {{states.b_abs}} percentage points lower on average (95% CI {{states.b_lo}} to {{states.b_hi}} for the slope).
- **Intercept:** the predicted poverty rate in a state where nobody finished high school. No such state exists (the minimum is {{states.hs_min}}%), so do not interpret it.
- **$R^2 = {{states.r2}}$:** the line accounts for {{states.r2_pct}}% of the variation between states.

```python run
import numpy as np
import pandas as pd

s = pd.read_csv("us-states-2009.csv")
x, y = s["hs_grad"], s["poverty"]
b = ((x - x.mean()) * (y - y.mean())).sum() / ((x - x.mean()) ** 2).sum()
a = y.mean() - b * x.mean()
residual = y - (a + b * x)
r2 = 1 - (residual ** 2).sum() / ((y - y.mean()) ** 2).sum()
print(f"poverty = {a:.2f} + ({b:.3f}) * hs_grad    R2 = {r2:.3f}")
s["residual"] = residual.round(1)
print(s.reindex(residual.abs().sort_values(ascending=False).index)[["state", "hs_grad", "poverty", "residual"]].head(4).to_string(index=False))
```

```r run
s <- read.csv("us-states-2009.csv")
fit <- lm(poverty ~ hs_grad, data = s)
print(round(coef(summary(fit)), 3))
print(round(confint(fit), 2))
```

Look at the largest residuals. They mark the states where education alone explains the least, and they are usually the best place to find your next question.

## What goes wrong
- **"Raising graduation by one point would cut poverty by {{states.b_abs}} points."** That is a causal claim. States also differ in industry, age, wages and history.
- **The ecological fallacy.** A pattern between states need not hold between people.
- **"High $R^2$ means the model is right."** A curve can have a high $R^2$ with a straight line. Plot the residuals.

## What this cannot tell you
Which way the arrow points. Poverty can also make it harder to finish school.

## Explain it back
Explain the slope to a state governor in two sentences, without the words *cause*, *effect* or *impact*.
