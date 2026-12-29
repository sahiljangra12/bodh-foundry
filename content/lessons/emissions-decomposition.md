---
title: Why emissions rise or fall, taking a total apart
school: applied-research
level: Intermediate
minutes: 40
prereqs: [logarithms]
summary: Split a country's CO₂ change into population, income and carbon intensity, with an exact logarithmic decomposition on real data for 1990 to 2022.
objectives:
  - Write emissions as a product of meaningful factors
  - Decompose a change exactly with logarithms
  - Say why a decomposition is accounting and not causation
concepts: [Kaya identity, decomposition, carbon intensity, logarithm]
refs: [kaya1997, ang2005]
---
## The question
Between 1990 and 2022 the United Kingdom's CO₂ emissions fell by {{kaya.GBR.drop}}% while its economy grew by {{kaya.GBR.gdp}}%. India's emissions rose by {{kaya.IND.rise}}%. What changed inside those totals?

## The idea
Emissions can be written as a chain of multiplications: how many people, how much each produces, and how much CO₂ each unit of production releases.

$$C = P \times \frac{G}{P} \times \frac{C}{G}$$

Look closely: $P$ and $G$ cancel, so this is true *by definition*. It cannot be wrong. It also cannot, by itself, explain anything. What it does is show **where** the change sits. This is a short form of the Kaya identity, which usually splits the last factor again into energy use and the carbon in that energy.

## Formally
Take logs, and the product becomes a sum. Between two years:

$$\ln\frac{C_1}{C_0} = \ln\frac{P_1}{P_0} + \ln\frac{(G/P)_1}{(G/P)_0} + \ln\frac{(C/G)_1}{(C/G)_0}$$

The parts add up exactly. Percentages do not: a rise of 50% followed by a fall of 50% leaves you at 75, not 100. Logs do not have that problem.

To express the parts in tonnes, multiply each log change by the logarithmic mean $L = \dfrac{C_1-C_0}{\ln C_1-\ln C_0}$. This is the additive LMDI method, and it leaves no unexplained remainder.

## With real data
CO₂ from fossil fuels and industry, within each country's borders. GDP is adjusted for prices.

```python run
import numpy as np
import pandas as pd

d = pd.read_csv("emissions-panel.csv").set_index(["country", "year"])
print(f"{'million tonnes':16}{'total':>8} = {'people':>8} + {'income':>8} + {'CO2/GDP':>8}")
for country in ["China", "India", "United States", "United Kingdom", "Germany", "Brazil"]:
    a, b = d.loc[(country, 1990)], d.loc[(country, 2022)]
    L = (b.co2 - a.co2) / np.log(b.co2 / a.co2)
    people = L * np.log(b.population / a.population)
    income = L * np.log((b.gdp / b.population) / (a.gdp / a.population))
    carbon = L * np.log((b.co2 / b.gdp) / (a.co2 / a.gdp))
    assert abs(people + income + carbon - (b.co2 - a.co2)) < 1e-6
    print(f"{country:16}{b.co2 - a.co2:8.0f} = {people:8.0f} + {income:8.0f} + {carbon:8.0f}")
```

In every one of these countries rising income pushed emissions up. In every one falling carbon intensity pulled them down, though in Brazil only slightly. The *balance* between the two is what differs.

## What goes wrong
- **"Income growth caused {{kaya.CHN.income}} million tonnes in China."** The identity assigns a share. It does not say what would have happened with slower growth, because carbon intensity would have changed as well.
- **Forgetting trade.** These are emissions *inside the border*. Goods made in China and used in Britain count for China.
- **Choosing the start year.** 1990 and 2005 tell different stories. Show several.

## What this cannot tell you
*Why* carbon intensity fell. It could be cleaner electricity, a shift to services, or factories moving abroad. Each needs its own evidence.

## Explain it back
Why is an equation that is true by definition still useful?
