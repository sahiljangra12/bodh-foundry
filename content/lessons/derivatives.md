---
title: Derivatives, the slope at a single moment
school: mathematics
level: Beginner
minutes: 30
prereqs: [functions]
lab: secant-tangent
summary: How the slope between two points becomes the slope at one point, and why the best summary of data has derivative zero.
objectives:
  - Build the derivative as a limit of secant slopes
  - Differentiate a quadratic from the definition
  - Use a zero derivative to find a minimum and check that it is one
concepts: [derivative, limit, optimization, mean]
refs: [openstax-calculus]
---
## The question
Your car's trip computer says you averaged 40 miles per hour. A speed camera says you were doing 61. Both are right. How can there be a speed at an *instant*, when speed needs both a distance and a time?

## The idea
Measure over an hour and you get an average. Measure over a minute, then a second, then a hundredth of a second. The averages settle towards one number. That number is the speed at that moment.

On a graph, each average is the slope of a line cutting the curve at two points (a secant). As the points slide together, the cutting line turns into the line that just touches (the tangent).

## Formally
$$f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$$

provided the limit exists. Try $f(x) = x^2$:

$$\frac{(x+h)^2 - x^2}{h} = \frac{2xh + h^2}{h} = 2x + h \;\longrightarrow\; 2x$$

We divide by $h$ while it is not zero and only then let it shrink. At $x = 3$ the secant slope with $h=0.5$ is 6.5, with $h=0.01$ it is 6.01, and the limit is 6.

**Finding the bottom of a valley.** At a smooth minimum the ground is level, so $f'(x) = 0$. The reverse is not guaranteed, because maxima and flat points such as $x^3$ at 0 also have zero derivative. The second derivative helps: if $f'(x)=0$ and $f''(x) > 0$, the point is a local minimum.

## With real data
Which single number $m$ best represents a list $x_1,\dots,x_n$? One answer is the number with the smallest total squared error, $S(m) = \sum (x_i - m)^2$. Differentiate:

$$S'(m) = -2\sum (x_i - m) = 0 \;\Rightarrow\; m = \frac{1}{n}\sum x_i$$

That is the ordinary mean. And $S''(m) = 2n > 0$, so it really is a minimum. The mean is not an arbitrary convention. It is the answer to a specific question about squared error.

Below, a computer finds the same point without knowing the formula, using the annual flow of the Nile from 1871 to 1970.

```python run
import numpy as np
import pandas as pd

flow = pd.read_csv("nile-flow.csv")["volume"].to_numpy(float)

def S(m):
    return np.sum((flow - m) ** 2)

def slope(m, h=1e-3):
    return (S(m + h) - S(m - h)) / (2 * h)

for m in (800, 900, flow.mean(), 1000):
    print(f"m = {m:7.2f}   S'(m) = {slope(m):12.2f}")
print("mean of the data:", flow.mean())
```

The slope is negative to the left of {{nile.mean}}, zero at it, and positive to the right.

## What goes wrong
- **"The derivative is the value of the function."** At the top of a hill you are high up, but the slope is zero.
- **"Zero derivative means minimum."** Check the second derivative or the values on both sides.
- **Assuming a derivative exists.** $|x|$ has a corner at 0, so there is no single slope there.

## What this cannot tell you
Minimizing squared error is a choice. If you minimize the total *absolute* error instead, the answer is a median. Mathematics finds the best number for your question, and you still have to choose the question.

## Explain it back
Explain why we may divide by $h$ even though $h$ "goes to zero".
