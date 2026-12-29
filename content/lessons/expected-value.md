---
title: Expected value and variance, the long run and the ride
school: probability
level: Beginner
minutes: 30
prereqs: [conditional-probability]
lab: probability-playground
summary: What an average outcome promises, what it hides, and why two bets with the same average can be very different.
objectives:
  - Compute the expected value and variance of a discrete random variable
  - Use linearity of expectation, including when variables are dependent
  - Explain why variance needs a covariance term
concepts: [random variable, expected value, variance, covariance]
refs: [wasserman]
---
## The question
A phone costs \$800. Insurance costs \$90 a year and replaces a lost phone. The shop says 6 in 100 customers lose a phone each year. Is the insurance "worth it"? There are two honest answers.

## The idea
Imagine 100 people without insurance. Six lose \$800 each, \$4,800 in all, or **\$48 per person**. That is the expected loss. The premium is \$90, so on average the buyer pays \$42 for something other than replacement money.

What do they get for the \$42? Certainty. Nobody loses \$48. People lose either \$0 or \$800. The average is a fair summary of the group and describes no individual in it.

## Formally
For a discrete random variable $X$ with values $x_i$ and probabilities $p_i$:

$$E[X] = \sum_i x_i p_i \qquad \operatorname{Var}(X) = E\big[(X-E[X])^2\big] = E[X^2] - (E[X])^2$$

For the phone: $E[X] = 800(0.06) = 48$, $E[X^2] = 800^2(0.06) = 38{,}400$, so $\operatorname{Var}(X) = 38{,}400 - 2{,}304 = 36{,}096$ and the standard deviation is about \$190.

Two rules do most of the work:

$$E[X+Y] = E[X] + E[Y] \quad\text{(always)}$$
$$\operatorname{Var}(X+Y) = \operatorname{Var}(X)+\operatorname{Var}(Y)+2\operatorname{Cov}(X,Y)$$

Expectations add even when $X$ and $Y$ depend on each other. Variances add only when the covariance is zero, which independence guarantees.

## With real data
An insurer pools many phones. If losses are independent, the average loss per phone has standard deviation $190/\sqrt{n}$. Simulate it.

```python run
import numpy as np

rng = np.random.default_rng(2027)
for n in (1, 100, 10_000):
    averages = 800 * rng.binomial(n, 0.06, size=20_000) / n
    print(f"{n:6d} phones  mean {averages.mean():6.2f}   sd {averages.std():7.2f}   theory {np.sqrt(36096 / n):7.2f}")
```

One owner faces a wild ride. The insurer faces an almost certain \$48. That difference is what makes the business possible.

## What goes wrong
- **"Expected" means "likely".** The expected number of heads in one toss is 0.5, which never happens.
- **$E[X^2] = E[X]^2$.** The gap between them *is* the variance.
- **Adding standard deviations.** For independent variables, add variances and then take the root.

## What this cannot tell you
Expected value does not say what *you* should do. Someone who can absorb an \$800 loss and someone who cannot may both choose sensibly and choose differently. The 6 in 100 is an invented teaching figure, not a market statistic.

## Explain it back
Why can an insurer promise what a single customer cannot, even though both face the same probabilities?
