---
title: Finding a trend in a noisy climate record
school: applied-research
level: Intermediate
minutes: 40
prereqs: [linear-regression]
lab: time-series
summary: Estimate the warming rate from NASA's record, see why short windows mislead, and correct the uncertainty for years that resemble their neighbors.
objectives:
  - Estimate a linear trend and express it per decade
  - Show how start and end years change a trend
  - Explain why autocorrelation widens the interval
concepts: [time series, trend, anomaly, autocorrelation]
refs: [gistemp, isl]
---
## The question
Someone says "it has not warmed since 2016" and shows you a chart of seven years. Someone else shows a hundred and forty. Both use real data. What do you do with that?

## The idea
Yearly temperature is a slow change with fast wiggles on top. El Niño years are warm, and years after big eruptions are cool. In a short window the wiggles win. In a long one the slow change does. The trend you see depends on the window you choose, so the window must be justified *before* you look at the answer.

The numbers are **anomalies**: differences from the 1951 to 1980 average. Anomalies are used because a mountain station and a coastal one have different temperatures but tend to warm and cool together.

## Formally
Fit $y_t = a + b\,t + e_t$. The slope $b$ is in °C per year. Multiply by 10 for a decade.

The usual standard error assumes that errors are independent. Here a warm year tends to follow a warm year. If neighboring errors have correlation $\rho$ (an AR(1) process), then for long series the true standard error is larger by about

$$\sqrt{\frac{1+\rho}{1-\rho}}$$

With $\rho=0.5$ that is $\sqrt 3 \approx 1.7$. Your data contain fewer independent facts than rows.

## With real data
```python run
import numpy as np
import pandas as pd
from scipy import stats

d = pd.read_csv("global-temperature.csv")

def trend(first, last):
    w = d[d["year"].between(first, last)]
    fit = stats.linregress(w["year"], w["anomaly_c"])
    e = w["anomaly_c"] - (fit.intercept + fit.slope * w["year"])
    rho = max(0.0, np.corrcoef(e[:-1], e[1:])[0, 1])
    se = fit.stderr * np.sqrt((1 + rho) / (1 - rho))
    return 10 * fit.slope, 10 * fit.stderr, 10 * se

print("window        per decade   naive SE   adjusted SE")
for first, last in ((1980, 2025), (1998, 2012), (2016, 2022), (1880, 2025)):
    b, naive, adj = trend(first, last)
    print(f"{first}-{last}    {b:+7.3f} C   {naive:8.3f}   {adj:9.3f}")
```

From 1980 to 2025 the record rises by about {{temp.decade}} °C per decade. The seven years from 2016 give a trend whose uncertainty is as large as the trend itself. That window cannot tell warming from no warming, so quoting it as evidence for *either* is a mistake.

## What goes wrong
- **Starting at a peak.** Begin in a very warm year and the trend looks flat.
- **"No significant trend" read as "no trend".** Short windows have little power. You met this in the power lesson.
- **A straight line for the whole record.** Warming was not constant from 1880 to 2025. The residuals show a curve, so one slope for the full period is a poor description.

## What this cannot tell you
A trend describes the record. It does not identify a cause. Attribution rests on other evidence: physics, the pattern of warming through the atmosphere, and model experiments.

## Explain it back
Tell a friend, with no formula, why seven years is too short and forty is not.
