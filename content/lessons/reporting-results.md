---
title: Reporting results so that nobody is misled
school: scientific-writing
level: Intermediate
minutes: 30
prereqs: [confidence-intervals]
summary: One sentence with four parts, sensible rounding, and verbs that match the design.
objectives:
  - Write a results sentence with direction, size, uncertainty and units
  - Match verbs to the strength of the design
  - Separate results, discussion and limitations
concepts: [effect size, confidence interval, scientific writing, limitations]
refs: [asa2016, craft]
---
## The question
"Flipper length was significantly associated with body mass (p < 0.001)." True, and almost empty. How much heavier? In what units? How sure? Compare it with the sentence at the end of the next section.

## One sentence, four parts
**Direction. Size with units. Uncertainty. Who.**

> Among {{penguins.n}} penguins, each additional millimeter of flipper went with {{mass_fit.b}} g more body mass on average (95% CI {{mass_fit.lo}} to {{mass_fit.hi}} g).

The reader now knows what you found, how big it is, how precisely you know it, and about whom you are speaking. The p-value would add little.

## Rounding
Report as many digits as the uncertainty supports. If the interval runs from {{mass_fit.lo}} to {{mass_fit.hi}}, writing 49.68557 claims a precision you do not have. Two or three significant figures are usually enough. Round at the end, never in the middle of a calculation.

```python run
import numpy as np
import pandas as pd
from scipy import stats

p = pd.read_csv("penguins.csv").dropna(subset=["flipper_length_mm", "body_mass_g"])
r = stats.linregress(p["flipper_length_mm"], p["body_mass_g"])
t = stats.t.ppf(0.975, len(p) - 2)
lo, hi = r.slope - t * r.stderr, r.slope + t * r.stderr
print(f"n = {len(p)}; {r.slope:.1f} g per mm (95% CI {lo:.1f} to {hi:.1f})")
```

## Verbs carry claims
| Design | You may write | You may not write |
|---|---|---|
| Survey or observational data | was associated with, was higher among | increased, reduced, led to |
| Prediction on held-out data | predicted with an average error of | explains, drives |
| Randomized experiment | increased, reduced | proves (in all people, for ever) |

"Linked to", "impact" and "effect of" sound causal to most readers. If your design is not causal, choose something plainer.

## Which section?
- **Methods:** what you did, in enough detail for someone to repeat it.
- **Results:** what came out. No interpretation.
- **Discussion:** what it might mean, including explanations you do not like.
- **Limitations:** what could be wrong, *in which direction*, and how much it matters. "Our sample was small" is a start. "Volunteers were probably fitter than average, so the true rate may be higher" is a limitation.
- **Conclusion:** the answer to the question in the introduction, and nothing larger.

## What goes wrong
- **"A trend towards significance."** Report the estimate and the interval and stop.
- **"No difference was found (p = 0.3)."** Say what differences the interval still allows.
- **Reporting only the analyzes that worked.** Say how many you ran.

## What this cannot tell you
Clear writing exposes a weak analysis. That is a service to the reader, even if not to the author.

## Explain it back
Rewrite: "There was a highly significant impact of income on emissions."
