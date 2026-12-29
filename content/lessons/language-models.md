---
title: Language models, prediction without a promise of truth
school: artificial-intelligence
level: Intermediate
minutes: 35
prereqs: [conditional-probability]
lab: next-word
summary: Build a tiny next-word predictor by counting. Learn what perplexity measures and why fluent text and true text are different things.
objectives:
  - Estimate next-word probabilities from counts
  - Compute perplexity for a short sequence
  - Design a check for a claim made by an AI system
concepts: [language model, token, perplexity, evaluation, hallucination]
refs: [shannon1951, vaswani2017]
---
## The question
A chatbot gives you a reference: author, year, journal, page numbers. It looks perfect. The paper does not exist. How can something so good at language be so relaxed about facts?

## The idea
A language model is trained to answer one question very well: *given the text so far, what is likely to come next?* You can build a miniature one by counting. In a text, look at every place where "the" appears and count what follows. Those shares are conditional probabilities, the same ones you computed for penguins.

Modern models condition on thousands of tokens and learn with neural networks instead of a table, and many are trained further to follow instructions. The core output is still a distribution over next tokens. A made-up reference is *likely-looking text*. Nothing in the training objective checks that it exists.

## Formally
A model assigns a probability to a sequence by the chain rule, which is exact:

$$P(w_1,\dots,w_n) = \prod_{i=1}^n P(w_i \mid w_1,\dots,w_{i-1})$$

A **bigram** model approximates each factor by $P(w_i\mid w_{i-1}) = \text{count}(w_{i-1}w_i)/\text{count}(w_{i-1})$.

**Perplexity** measures surprise per token on held-out text:

$$\text{PP} = \exp\Big(-\frac1n\sum_{i=1}^n \ln P(w_i\mid \text{context})\Big)$$

A perplexity of 8 means the model was, on average, as unsure as if it were choosing among 8 equally likely options. Lower is better *for the same text and the same tokens*.

```python run
from collections import Counter, defaultdict
import math

text = ("the river rose in the night and the town moved to the hill . "
        "the hill was dry and the river was wide . "
        "in the morning the river fell and the town came back to the river .").split()

follow = defaultdict(Counter)
for a, b in zip(text, text[1:]):
    follow[a][b] += 1

total = sum(follow["the"].values())
for word, n in follow["the"].most_common():
    print(f"P({word:8}| the) = {n}/{total} = {n/total:.3f}")

def perplexity(words):
    logs = [math.log(follow[a][b] / sum(follow[a].values())) for a, b in zip(words, words[1:])]
    return math.exp(-sum(logs) / len(logs))

print("perplexity of 'the town moved to the river':", round(perplexity("the town moved to the river".split()), 3))
print("'the town rose' was never seen:", follow["town"]["rose"], "-> probability 0, perplexity infinite")
```

The last line shows a real problem with counting: unseen does not mean impossible. Smoothing, and later neural networks, were ways of sharing what is learned between similar contexts.

## With real research
When you use an AI system in your work, treat it like a fluent stranger. Decide *before you ask* how you will check the answer.

| Claim | A check that does not rely on the same model |
|---|---|
| A citation | Open the DOI and read the abstract |
| A number | Recompute it from the data |
| A summary | Compare against the source, looking for what was left out |
| Code | Run it on a case with a known answer |

## What goes wrong
- **"It said it was sure."** Stated confidence is also generated text.
- **Asking the model to verify itself** and counting agreement as evidence. The errors are not independent.
- **Benchmark scores as general ability.** A score describes one test, and test questions may have been in the training data.

## What this cannot tell you
Low perplexity shows that text is predictable, not that it is true, fair or useful.

## Explain it back
Why can a system be improved at predicting text for years and still invent references?
