---
title: Bayes' rule, what a positive test really means
school: probability
level: Beginner
minutes: 30
prereqs: [conditional-probability]
lab: bayes-explorer
summary: A test that is 90% accurate can still be wrong most of the time it says yes. Counting people instead of percentages makes the reason obvious.
objectives:
  - Compute a posterior probability with natural frequencies and with the formula
  - Explain the effect of the base rate
  - Update odds with a likelihood ratio
concepts: [Bayes' rule, base rate, sensitivity, specificity, likelihood ratio]
refs: [wasserman, gigerenzer]
---
## The question
Suppose a spam filter flags 90% of spam and wrongly flags 5% of genuine mail. Only 2% of the mail in one inbox is spam. A message has just been flagged. How likely is it to be spam? Write down your guess before you read on.

## The idea
Picture 1,000 messages.

- 20 are spam. The filter flags 18 of them.
- 980 are genuine. It wrongly flags 49 of them.

So 67 messages are flagged, and only 18 are spam: $18/67 \approx 27\%$. The filter is good at its job, yet most of its alarms are false, because genuine mail is so common that even a small error rate produces many false alarms.

## Formally
Let $H$ be a hypothesis and $E$ the evidence. Both $P(H\cap E) = P(E\mid H)P(H)$ and $P(H \cap E) = P(H\mid E)P(E)$ hold, so

$$P(H \mid E) = \frac{P(E \mid H)\,P(H)}{P(E \mid H)\,P(H) + P(E \mid \neg H)\,P(\neg H)}$$

With our numbers: $\dfrac{0.90 \times 0.02}{0.90\times 0.02 + 0.05 \times 0.98} = \dfrac{0.018}{0.067} \approx 0.269$.

The **odds form** is quicker for updating in your head:

$$\text{posterior odds} = \text{prior odds} \times \frac{P(E\mid H)}{P(E\mid \neg H)}$$

The prior odds are $2:98$ and the likelihood ratio is $0.90/0.05 = 18$. That gives $36:98$, and $36/(36+98) \approx 0.269$ again. Two routes, one answer.

```python run
def posterior(prior, sensitivity, false_alarm):
    hit = sensitivity * prior
    false = false_alarm * (1 - prior)
    return hit / (hit + false)

for prior in (0.001, 0.02, 0.2, 0.5):
    print(f"base rate {prior:5.1%}  ->  P(spam | flagged) = {posterior(prior, 0.90, 0.05):.1%}")
```

Nothing about the filter changed between these rows. Only the base rate did.

## What goes wrong
- **Base-rate neglect.** Answering 90%, because that is the number in the question.
- **Prosecutor's fallacy.** "The chance of this match if he is innocent is one in a million" is not "the chance he is innocent is one in a million".
- **Multiplying evidence that is not independent.** Two filters built from the same word list do not give two independent likelihood ratios.

## What this cannot tell you
The rule is exact, but its output is only as good as the inputs. If the base rate or error rates come from a different population, the posterior is precise and wrong. This lesson uses mail on purpose. Decisions about a real medical test belong with a clinician who knows the test and the person.

## Explain it back
Explain to someone, using 1,000 imaginary cases and no formula, why a rare thing makes even a good detector unreliable.
