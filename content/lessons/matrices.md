---
title: Matrices, how to move all of space at once
school: mathematics
level: Intermediate
minutes: 35
prereqs: [functions]
lab: matrix-transform
summary: A matrix is a function that moves points. Its columns say where the axes land and its determinant says how area changes.
objectives:
  - Read the columns of a 2 by 2 matrix as the images of the axes
  - Interpret the determinant, including zero and negative values
  - Connect eigenvectors with directions of greatest variance
concepts: [matrix, determinant, eigenvector, covariance]
refs: [mml, strang]
---
## The question
A phone rotates a photo with twelve million pixels almost instantly. It does not have twelve million rules. It has four numbers. How can four numbers move every point in a picture?

## The idea
Draw two arrows: one step right, one step up. Every point is some amount of the first plus some amount of the second. If the transformation is *linear*, it respects that recipe, so once you know where the two arrows land you know where everything lands. Four numbers are enough: two coordinates for each arrow.

## Formally
$$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}, \qquad A\begin{pmatrix} x \\ y \end{pmatrix} = x\begin{pmatrix} a \\ c \end{pmatrix} + y\begin{pmatrix} b \\ d \end{pmatrix}$$

The **first column** is where $(1,0)$ lands. The **second column** is where $(0,1)$ lands.

The unit square becomes a parallelogram whose signed area is the **determinant**:

$$\det A = ad - bc$$

- $|\det A| = 3$: every area triples.
- $\det A < 0$: the plane is flipped, like a mirror.
- $\det A = 0$: the plane is squashed onto a line or a point. Information is lost, so $A$ has no inverse.

Most vectors change direction under $A$. An **eigenvector** $v \neq 0$ keeps its line: $Av = \lambda v$. The eigenvalue $\lambda$ is the stretch along that line.

## With real data
Take the bill measurements of Gentoo penguins (length and depth). Their covariance matrix is a 2 by 2 matrix built from the data. Its first eigenvector points along the direction in which the cloud of birds is most spread out, and the matching eigenvalue is the variance along it. This is the whole idea behind principal component analysis.

```python run
import numpy as np
import pandas as pd

g = pd.read_csv("penguins.csv").query("species == 'Gentoo'")
X = g[["bill_length_mm", "bill_depth_mm"]].dropna().to_numpy()
C = np.cov(X, rowvar=False)          # divides by n - 1
values, vectors = np.linalg.eigh(C)  # smallest eigenvalue first
print("covariance matrix\n", C.round(3))
print("eigenvalues", values.round(3))
print("share of variance on the main axis", (values[-1] / values.sum()).round(3))
v = vectors[:, -1]
print("C v == lambda v ?", np.allclose(C @ v, values[-1] * v))
```

The longest axis carries {{pca.gentoo_share}} of the total variance. Two measurements could be summarized by one with a modest loss.

## What goes wrong
- **Reading rows as the landing points.** With column vectors, it is the columns.
- **Assuming $AB = BA$.** Rotating then stretching is not the same as stretching then rotating. Try it in the lab.
- **Running PCA on mixed units without thinking.** If length is in millimeters and mass in grams, mass dominates because its numbers are bigger. Standardize first when units are not comparable.

## What this cannot tell you
A direction of large variance is not automatically a *meaningful* direction. PCA does not know what you care about.

## Explain it back
What does a determinant of zero do to a photograph, and why can no other matrix undo it?
