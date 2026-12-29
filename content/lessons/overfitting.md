---
title: Overfitting and cross-validation
school: machine-learning
level: Intermediate
minutes: 40
prereqs: [linear-regression]
lab: bias-variance
summary: Why a perfect fit is a warning, how error splits into bias, variance and noise, and how to test a model fairly.
objectives:
  - Explain training error versus test error
  - Derive the bias-variance decomposition
  - Run k-fold cross-validation without leaking information
concepts: [overfitting, cross-validation, bias, variance, test set]
refs: [isl, esl]
---
## The question
Two students prepare for an exam. One memorizes last year's answers, the other learns the ideas. Both score 100% on last year's paper. Which score would you believe?

## The idea
A flexible model can memorize. It bends through every training point, including the accidents. Performance on the training data then measures memory, not learning. The only fair exam uses questions the model has not seen.

Too simple is also bad: a straight line through a curve misses the pattern everywhere. Between memorizing and oversimplifying lies a useful middle, and **cross-validation** helps to find it.

## Formally
Suppose $Y = f(x) + \varepsilon$ with $E[\varepsilon]=0$ and $\operatorname{Var}(\varepsilon)=\sigma^2$, and let $\hat f$ be fitted on an independent random training set. At a point $x$:

$$E\big[(Y-\hat f(x))^2\big] = \underbrace{\big(E\hat f(x) - f(x)\big)^2}_{\text{bias}^2} + \underbrace{\operatorname{Var}\hat f(x)}_{\text{variance}} + \underbrace{\sigma^2}_{\text{noise}}$$

To see it, write $Y-\hat f = \varepsilon + (f-E\hat f) + (E\hat f-\hat f)$ and square. The cross terms have expectation zero because $\varepsilon$ is independent of $\hat f$ and $E[E\hat f-\hat f]=0$.

Flexibility usually lowers bias and raises variance. Nothing lowers $\sigma^2$.

**K-fold cross-validation:** split the data into $k$ parts, hold one out, fit on the rest, score on the held-out part, rotate, average.

```python run
import numpy as np

rng = np.random.default_rng(12)
truth = lambda x: np.sin(2 * np.pi * x)
x = rng.uniform(0, 1, 30); y = truth(x) + rng.normal(0, 0.25, 30)
x_new = rng.uniform(0, 1, 5_000); y_new = truth(x_new) + rng.normal(0, 0.25, 5_000)
folds = np.array_split(rng.permutation(30), 10)

print("degree  train   10-fold CV   new data")
for degree in (1, 3, 5, 7, 9):
    fit = np.polynomial.Polynomial.fit(x, y, degree, domain=[0, 1])
    cv = []
    for f in folds:
        keep = np.setdiff1d(np.arange(30), f)
        g = np.polynomial.Polynomial.fit(x[keep], y[keep], degree, domain=[0, 1])
        cv.append((y[f] - g(x[f])) ** 2)
    print(f"{degree:6d} {np.mean((y - fit(x))**2):6.3f} {np.mean(np.concatenate(cv)):12.3f} {np.mean((y_new - fit(x_new))**2):10.3f}")
```

Training error only falls. Error on new data falls and then rises. Cross-validation, which never saw the new data, warns you about the rise.

## What goes wrong
- **Leakage.** Choosing features or scaling with *all* the data before splitting lets the exam answers leak into the revision notes.
- **Tuning on the test set.** Every peek makes it a little more like training data. Keep one set you touch once.
- **Random folds for time series.** Predicting Tuesday from Wednesday is cheating.

## What this cannot tell you
Cross-validation estimates performance on data *like yours*. It says nothing about next year, another country or another camera.

## Explain it back
Why can training error never increase when you add a term to a least-squares polynomial?
