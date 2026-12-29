---
title: Clustering, finding groups nobody labeled
school: machine-learning
level: Intermediate
minutes: 35
prereqs: [describing-data]
lab: kmeans
summary: How k-means works, why it always finds clusters even when none exist, and how to test whether yours are real.
objectives:
  - Carry out one round of k-means by hand
  - Explain the role of scaling and of the starting points
  - Give evidence for or against a chosen number of clusters
concepts: [clustering, k-means, centroid, standardization]
refs: [isl, esl]
---
## The question
A shop has the buying history of ten thousand customers and no labels. Are there natural types of customer, or will an algorithm draw borders through a smooth cloud?

## The idea
K-means repeats two steps. **Assign:** each point joins its nearest center. **Update:** each center moves to the average of its points. Stop when nothing changes. It is like opening $k$ cafés, letting everyone walk to the nearest one, moving each café to the middle of its customers, and doing it again.

## Formally
K-means looks for groups $C_1,\dots,C_k$ and centers $\mu_j$ that minimize

$$W = \sum_{j=1}^{k}\sum_{x\in C_j} \lVert x-\mu_j\rVert^2$$

Assigning to the nearest center cannot increase $W$. Moving a center to the mean cannot either, because the mean minimizes squared distance (you proved this in the derivatives lesson). There are finitely many ways to split the points, so the process stops, but possibly at a poor local solution. Run it from many starting points.

By hand: points 1, 2, 9, 10 with centers 1 and 2. Assign: {1} and {2, 9, 10}. Update: 1 and 7. Assign: {1, 2} and {9, 10}. Update: 1.5 and 9.5. Done.

## With real data
178 Italian wines, 13 chemical measurements, three grape cultivars. We hide the cultivar, cluster, and then look.

```python run
import numpy as np
import pandas as pd

w = pd.read_csv("wine-chemistry.csv")
truth = w.pop("cultivar").to_numpy()

def kmeans(X, k, rng, starts=20):
    best = (np.inf, None)
    for _ in range(starts):
        c = X[rng.choice(len(X), k, replace=False)]
        for _ in range(100):
            label = ((X[:, None] - c) ** 2).sum(2).argmin(1)
            new = np.array([X[label == j].mean(0) if (label == j).any() else c[j] for j in range(k)])
            if np.allclose(new, c): break
            c = new
        W = ((X - c[label]) ** 2).sum()
        if W < best[0]: best = (W, label)
    return best

raw = w.to_numpy(); scaled = (raw - raw.mean(0)) / raw.std(0)
for name, X in (("raw units", raw), ("standardized", scaled)):
    W, label = kmeans(X, 3, np.random.default_rng(0))
    table = pd.crosstab(truth, label).to_numpy()
    print(f"{name:13} wines in their cluster's majority cultivar: {table.max(axis=0).sum()} of 178")
```

In raw units one variable (proline, measured in hundreds) dominates every distance. After standardizing, the clusters nearly match the cultivars.

## What goes wrong
- **"The algorithm found 4 clusters, so there are 4."** It found 4 because you asked for 4. It would find 4 in uniform noise.
- **Skipping standardization** when units differ.
- **Naming clusters too confidently.** A label such as "loyal savers" is your story, not the algorithm's.

## What this cannot tell you
Whether the groups are real. Look for evidence outside the algorithm: do they reappear in a second sample, and do they differ on something you did not use for clustering?

## Explain it back
Why does $W$ always fall when you increase $k$, and why does that make "lowest $W$" a bad way to choose $k$?
