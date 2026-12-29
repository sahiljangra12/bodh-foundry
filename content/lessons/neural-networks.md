---
title: Neural networks, simple parts that bend
school: artificial-intelligence
level: Advanced
minutes: 45
prereqs: [gradient-descent, matrices, overfitting]
lab: neural-network
summary: A neuron is a weighted sum and a bend. See why one layer cannot learn XOR, solve it by hand, then train a small network from scratch.
objectives:
  - Compute the output of a small network by hand
  - Prove that a single linear threshold cannot represent XOR
  - Derive one backpropagation step with the chain rule
concepts: [neural network, activation function, backpropagation, XOR]
refs: [goodfellow, mml]
---
## The question
A hallway light has a switch at each end. It is on when exactly one switch is up. A child masters this in a minute. A single artificial neuron cannot learn it at all. Why, and what fixes it?

## The idea
A neuron multiplies each input by a weight, adds them up, adds a bias and passes the result through a function that bends. Without the bend, stacking layers is pointless: a linear function of a linear function is still linear. With it, each neuron can fold space once, and layers of folds can carve complicated shapes.

## Formally
$$h = \phi(W_1 x + b_1), \qquad \hat y = w_2^\top h + b_2, \qquad \phi(z) = \max(0,z) \text{ (ReLU)}$$

**One neuron cannot do XOR.** Suppose it outputs 1 when $w_1x_1 + w_2x_2 + b > 0$. The four cases demand $b \le 0$, $w_1 + b > 0$, $w_2 + b > 0$ and $w_1+w_2+b \le 0$. Add the middle two: $w_1+w_2+2b>0$, so $w_1+w_2+b > -b \ge 0$. That contradicts the last. Impossible.

**Two hidden neurons can.** Let $h_1 = \max(0, x_1+x_2)$, $h_2 = \max(0, x_1+x_2-1)$ and $\hat y = h_1 - 2h_2$. The inputs $(0,0),(0,1),(1,0),(1,1)$ give $0,1,1,0$. Check it.

**Learning** is gradient descent plus the chain rule. For squared error $L = (\hat y-y)^2$:

$$\frac{\partial L}{\partial w_2} = 2(\hat y-y)\,h, \qquad \frac{\partial L}{\partial W_1} = \big[2(\hat y-y)\,w_2 \odot \phi'(z)\big]\,x^\top$$

The error is passed backwards, and each layer takes its share. That is all "backpropagation" means.

```python run
import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], float)
y = np.array([0, 1, 1, 0], float)

rng = np.random.default_rng(1)
W1, b1 = rng.normal(0, 1, (2, 8)), np.zeros(8)
w2, b2 = rng.normal(0, 1, 8), 0.0
for step in range(3001):
    z = X @ W1 + b1
    h = np.tanh(z)
    out = h @ w2 + b2
    err = out - y
    if step % 1000 == 0:
        print(f"step {step:4d}  mean squared error {np.mean(err**2):.6f}")
    g = 2 * err / 4                       # dL/d out
    back = np.outer(g, w2) * (1 - h**2)   # chain rule through tanh
    w2 -= 0.1 * h.T @ g;  b2 -= 0.1 * g.sum()
    W1 -= 0.1 * X.T @ back;  b1 -= 0.1 * back.sum(0)
print("predictions", out.round(3))
```

## What goes wrong
- **"It works like a brain."** The name is historical. These are functions tuned by calculus.
- **Starting all weights equal.** Identical neurons receive identical gradients and stay identical forever.
- **Trusting a confident output.** A network can be sure and wrong, especially on inputs unlike its training data.

## What this cannot tell you
Four training points and a perfect fit prove nothing about generalizing. XOR shows what a network can *represent*. Whether it will learn a useful rule from real data is the question from the overfitting lesson.

## Explain it back
Explain why removing the activation function turns a 100-layer network into a single layer.
