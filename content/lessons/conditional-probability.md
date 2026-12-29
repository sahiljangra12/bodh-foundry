---
title: Conditional probability, how information changes the odds
school: probability
level: Foundation
minutes: 25
prereqs: []
lab: probability-playground
summary: Conditioning means looking only at the cases that still fit. Counting real penguins shows why the order of the condition matters.
objectives:
  - Compute conditional probabilities from a table of counts
  - Tell $P(A\mid B)$ from $P(B\mid A)$
  - Test independence with numbers
concepts: [probability, conditional probability, independence]
refs: [wasserman]
---
## The question
Most of the penguins on Dream island are Chinstraps. Does that mean most Chinstraps live on Dream? It sounds like the same sentence, but it is not.

## The idea
A probability is a share of cases. A **conditional** probability is a share of *fewer* cases: throw away everything that does not fit what you have learned, and count again among the rest.

Here is the count table from the Palmer penguins sample.

| Island | Adelie | Chinstrap | Gentoo | Total |
|---|---|---|---|---|
| Biscoe | {{isl.Biscoe.Adelie}} | {{isl.Biscoe.Chinstrap}} | {{isl.Biscoe.Gentoo}} | {{isl.Biscoe.t}} |
| Dream | {{isl.Dream.Adelie}} | {{isl.Dream.Chinstrap}} | {{isl.Dream.Gentoo}} | {{isl.Dream.t}} |
| Torgersen | {{isl.Torgersen.Adelie}} | {{isl.Torgersen.Chinstrap}} | {{isl.Torgersen.Gentoo}} | {{isl.Torgersen.t}} |

Look along the Dream *row*: {{isl.Dream.Chinstrap}} of {{isl.Dream.t}} birds are Chinstraps, a share of {{isl.p_chin_dream}}. Now look down the Chinstrap *column*: all {{isl.Dream.Chinstrap}} are on Dream, a share of 1. Same cell, different totals.

## Formally
For $P(B) > 0$:

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$$

Read the bar as "among". Rearranging gives the multiplication rule $P(A \cap B) = P(B)\,P(A \mid B)$.

Events are **independent** when learning one changes nothing: $P(A \mid B) = P(A)$, or equivalently $P(A\cap B) = P(A)P(B)$. Here the overall share of Chinstraps is {{isl.p_chin}}, while the share on Dream is {{isl.p_chin_dream}}. Those differ greatly, so in this sample species and island are not independent.

```sql run
SELECT island,
       COUNT(*)                                   AS birds,
       SUM(species = 'Chinstrap')                 AS chinstrap,
       ROUND(1.0 * SUM(species = 'Chinstrap') / COUNT(*), 3) AS share_chinstrap
FROM penguins
GROUP BY island
ORDER BY island;
```

## What goes wrong
- **Swapping the condition.** "Most people with the disease test positive" is not "most people who test positive have the disease". The next lesson is entirely about this.
- **Confusing independent with mutually exclusive.** If two events with positive probability cannot happen together, learning that one happened tells you the other did not. That is strong dependence.
- **"After five heads, tails is due."** For a fair coin with independent tosses, $P(\text{tails} \mid \text{five heads}) = 0.5$.

## What this cannot tell you
These are shares of birds the researchers *measured*. They are not the shares of all penguins on those islands unless the sampling was designed to represent them.

## Explain it back
Give your own pair of sentences where $P(A\mid B)$ is large and $P(B\mid A)$ is tiny.
