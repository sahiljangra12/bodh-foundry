---
title: Gradient descent, walking downhill in fog
school: mathematics
level: Intermediate
minutes: 35
prereqs: [derivatives]
lab: gradient-descent
summary: The algorithm behind most machine learning, why the step size makes or breaks it, and an exact condition for when it fails.
objectives:
  - State and carry out the update rule by hand
  - Derive the range of step sizes that converge on a quadratic
  - Recognize divergence and slow convergence from a loss curve
concepts: [gradient, learning rate, convergence, optimization]
refs: [mml, boyd]
---
## The question
You are on a hillside in thick fog and want the valley floor. You cannot see it. You can feel which way the ground slopes under your feet. What do you do, and how big should your steps be?

## The idea
Step in the direction that goes down most steeply, then feel the ground again and repeat. Tiny steps are safe but slow. Huge steps can throw you across the valley and up the other side, higher than where you started.

## Formally
With step size (learning rate) $\eta > 0$:

$$x_{t+1} = x_t - \eta f'(x_t)$$

In several dimensions the derivative becomes the gradient $\nabla f$, the vector of partial derivatives. It points in the direction of steepest *increase*, which is why we subtract it.

**When does it work?** On $f(x) = \tfrac{k}{2}x^2$ with $k>0$ we have $f'(x) = kx$, so

$$x_{t+1} = x_t - \eta k x_t = (1 - \eta k)\,x_t$$

Each step multiplies $x$ by the same factor. The sequence shrinks to zero exactly when $|1-\eta k| < 1$, that is

$$0 < \eta < \frac{2}{k}$$

Steeper valleys (larger $k$) demand smaller steps. This is exact for a quadratic. For other functions it is a guide near a minimum.

By hand: $k=2$, $\eta=0.1$, $x_0=5$ gives $x_1 = 5 - 0.1\cdot 10 = 4$, then $3.2$, then $2.56$. With $\eta = 1.1$ the factor is $-1.2$, so $5, -6, 7.2, \dots$ grows without limit.

## With real data
Fit poverty rate from high-school completion across the 50 US states and Washington DC (2009). We standardize the predictor so that the valley is round, then walk downhill on the mean squared error.

```python run
import numpy as np
import pandas as pd

s = pd.read_csv("us-states-2009.csv")
x = ((s["hs_grad"] - s["hs_grad"].mean()) / s["hs_grad"].std(ddof=0)).to_numpy()
y = s["poverty"].to_numpy()

a = b = 0.0
for step in range(1, 201):
    error = a + b * x - y
    a -= 0.1 * 2 * error.mean()
    b -= 0.1 * 2 * (error * x).mean()
    if step in (1, 5, 20, 200):
        print(f"step {step:3d}  a={a:7.3f}  b={b:7.3f}  mse={np.mean(error**2):8.3f}")

exact_b, exact_a = np.polyfit(x, y, 1)
print(f"exact     a={exact_a:7.3f}  b={exact_b:7.3f}")
```

After 200 steps the walk agrees with the exact least-squares solution to three decimals.

## What goes wrong
- **Adding the gradient.** That climbs.
- **"A smaller learning rate is always better."** It is safer but may need thousands more steps.
- **Forgetting to scale inputs.** One steep and one shallow direction force a step size that suits neither.

## What this cannot tell you
On surfaces with several valleys, gradient descent finds *a* low point that depends on where it started, not necessarily the lowest one. A falling loss also says nothing about how well a model works on new data.

## Explain it back
Someone's loss went 4, 9, 31, 140. Tell them what happened and give them one thing to change.
