---
title: Judging a classifier beyond accuracy
school: machine-learning
level: Intermediate
minutes: 35
prereqs: [conditional-probability, overfitting]
lab: threshold
summary: Precision, recall and thresholds. Why 98% accuracy can be useless, and why the best threshold depends on what mistakes cost.
objectives:
  - Fill in a confusion matrix and compute precision, recall and specificity
  - Explain the trade-off made by moving a threshold
  - Interpret the area under the ROC curve
concepts: [confusion matrix, precision, recall, specificity, ROC curve, threshold]
refs: [isl, esl]
---
## The question
A fraud detector is right 98% of the time. So is a program that prints "not fraud" for every transaction, because 2% are fraudulent. What is accuracy failing to say?

## The idea
There are two ways to be wrong and they rarely cost the same. Missing a fraud loses money. Blocking an honest customer loses trust. A single accuracy figure adds them up as if they were equal and lets the common class drown the rare one.

Most classifiers output a *score*. You choose the **threshold** above which to act. Lower it and you catch more true cases along with more false alarms.

## Formally
$$\text{recall} = \frac{TP}{TP+FN} \qquad \text{precision} = \frac{TP}{TP+FP} \qquad \text{specificity} = \frac{TN}{TN+FP}$$

Recall asks: *of the real cases, how many did we find?* Precision asks: *of our alarms, how many were real?* They are $P(\text{alarm}\mid\text{case})$ and $P(\text{case}\mid\text{alarm})$, the same swap as in Bayes' rule, so precision depends on how common the cases are.

The **ROC curve** plots recall against the false-alarm rate as the threshold moves. The area under it (AUC) is the probability that a randomly chosen case scores higher than a randomly chosen non-case, counting ties as half.

## With real data
The Wisconsin breast-tissue dataset (1995) has {{cells.n}} samples with measurements of cell nuclei, {{cells.mal}} of them malignant. We use one feature, mean radius, to keep the picture simple. This is an exercise in measurement, not a diagnostic tool.

```python run
import numpy as np
import pandas as pd

d = pd.read_csv("cell-nuclei.csv")
score, case = d["mean_radius"].to_numpy(), d["malignant"].to_numpy() == 1

print("alarm if radius >   recall  precision  specificity  accuracy")
for t in (12, 14, 15, 17):
    alarm = score > t
    tp, fp = (alarm & case).sum(), (alarm & ~case).sum()
    fn, tn = (~alarm & case).sum(), (~alarm & ~case).sum()
    print(f"{t:17d} {tp/(tp+fn):8.3f} {tp/(tp+fp):10.3f} {tn/(tn+fp):12.3f} {(tp+tn)/len(d):9.3f}")

pairs = score[case][:, None] - score[~case][None, :]
print("AUC =", round(((pairs > 0) + 0.5 * (pairs == 0)).mean(), 3))
```

Accuracy peaks near the middle, but a screening use might prefer the first row, where few cases are missed at the price of many false alarms. The data cannot make that choice for you.

## What goes wrong
- **Reporting accuracy on unbalanced classes** without the "always say no" baseline.
- **Assuming precision transfers.** This sample is 37% malignant. In a population with 1% the same detector would have far lower precision.
- **Choosing the threshold on the test data.**

## What this cannot tell you
AUC ranks. It does not say whether a score of 0.8 means an 80% chance. That is *calibration*, and it needs its own check.

## Explain it back
Describe one situation where you would accept low precision for high recall, and one where you would do the reverse.
