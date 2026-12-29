---
title: Functions, a rule you can draw
school: mathematics
level: Foundation
minutes: 25
prereqs: []
lab: function-machine
summary: What a function is, why each input gets exactly one output, and how slope and intercept read as sentences.
objectives:
  - Decide whether a rule is a function
  - Read slope and intercept as statements with units
  - Say where a formula stops applying
concepts: [function, slope, intercept, domain]
refs: [openstax-algebra]
---
## The question
A taxi charges \$4.00 to start and \$2.50 a mile. How far can you go with \$20? You can answer by guessing trips one at a time, or you can write the rule once and use it for every trip. That single rule is a function.

## The idea
A function takes an input and returns **exactly one** output. The taxi meter is one: a 6-mile trip never costs two different amounts. Two trips may cost the same, and that is fine. What is not allowed is one input with two outputs.

A useful test on a graph is to slide a vertical ruler across it. If the ruler ever touches the curve twice, some input has two outputs, so the curve is not a function of $x$. A circle fails. A parabola passes.

## Formally
A function $f: A \to B$ assigns to every element $x$ of the **domain** $A$ one element $f(x)$ of $B$. The simplest useful family is the straight line:

$$f(x) = a + b x$$

Here $a$ is the output when $x = 0$ (the intercept) and $b$ is the change in output for each one-unit increase in $x$ (the slope). To see why, subtract two neighboring outputs:

$$f(x+1) - f(x) = \big(a + b(x+1)\big) - (a + bx) = b$$

The $a$ cancels and so does $x$. The change is the same wherever you start, and that is what "straight" means.

For the taxi, $f(x) = 4 + 2.5x$. Setting $f(x) = 20$ gives $x = (20-4)/2.5 = 6.4$ miles.

## With real data
In a sample of {{penguins.n}} penguins measured at Palmer Station, Antarctica, the straight line that best predicts body mass (grams) from flipper length (millimeters) is

$$\widehat{\text{mass}} = {{mass_fit.a}} + {{mass_fit.b}} \times \text{flipper}$$

Read the slope with its units: birds whose flippers are 1 mm longer weigh about {{mass_fit.b}} g more *on average*. Now read the intercept: a penguin with a 0 mm flipper would weigh {{mass_fit.a}} g. That is nonsense, and it shows something important. The formula accepts $x=0$, but the data run only from {{penguins.flip_min}} to {{penguins.flip_max}} mm. The rule is only supported on that domain.

```python run
import pandas as pd
import numpy as np

birds = pd.read_csv("penguins.csv").dropna(subset=["flipper_length_mm", "body_mass_g"])
b, a = np.polyfit(birds["flipper_length_mm"], birds["body_mass_g"], 1)

def predicted_mass(flipper):
    return a + b * flipper

print(f"intercept {a:.1f}, slope {b:.2f}")
print(f"flipper 200 mm -> {predicted_mass(200):.0f} g")
print(f"flipper 201 mm -> {predicted_mass(201):.0f} g")
print("domain:", birds["flipper_length_mm"].min(), "to", birds["flipper_length_mm"].max())
```

## What goes wrong
- **"The slope is the angle."** Slope is a ratio of units, here grams per millimeter. Change the axis scale and the angle on screen changes, but the slope does not.
- **"A steeper line means a stronger relationship."** Record mass in kilograms and the slope becomes 1,000 times smaller. The relationship is unchanged.
- **Using the line outside its domain.** The negative penguin is an extreme case. Milder cases slip past unnoticed.

## What this cannot tell you
A line that predicts mass from flipper length does not say that stretching a flipper would add mass. It describes how the two vary together among these birds.

## Explain it back
Without looking up, explain to a friend why $f(x+1)-f(x)$ being constant forces a graph to be straight, using a phone plan or a taxi as your example.
