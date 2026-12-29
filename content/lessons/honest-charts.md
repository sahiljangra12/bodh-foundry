---
title: Honest charts, matching the picture to the numbers
school: data-visualization
level: Beginner
minutes: 30
prereqs: [describing-data]
lab: axis-lab
summary: What eyes judge well, how axes mislead, and a checklist for charts that inform everyone, including people who do not see color as you do.
objectives:
  - Choose an encoding that suits the comparison
  - Explain when an axis must start at zero
  - Make a chart readable without color
concepts: [visual encoding, bar chart, scatter plot, color accessibility, uncertainty]
refs: [cleveland1984, tufte]
---
## The question
Two charts show the same two numbers, 50 and 52. In one the bars look equal. In the other the second bar is three times as tall. Neither contains a false number. Is one of them lying?

## The idea
A chart is a code: numbers become positions, lengths, angles, areas or colors, and the reader's eye decodes them. Some codes are easier than others. In experiments by William Cleveland and Robert McGill (1984), people judged **position along a common scale** most accurately, then length, then angle and slope, then area, and color shading worse still.

So use position for the comparison that matters most, and save color for categories.

## Choose by the question
| Question | Try first |
|---|---|
| How is one variable distributed? | Histogram or dot plot |
| How do groups compare? | Dots or bars on a common scale |
| How do two numbers move together? | Scatter plot |
| How does something change over time? | Line |
| What are the parts of a whole? | Sorted bars. A pie only for two or three parts |

## The rule about zero
A **bar** encodes its value by length. Cut off the bottom and the lengths no longer match the numbers. Starting an axis at 48 makes 52 look twice as large as 50, because $(52-48)/(50-48) = 2$ while the true ratio is 1.04. Bars start at zero.

A **line** or a **dot** encodes by position, so the axis may focus on the range where the data vary. For global temperature a zero-based axis in kelvin would hide everything of interest. Label the range clearly.

```python run
values = {"A": 50, "B": 52}
for start in (0, 40, 48):
    drawn = {k: v - start for k, v in values.items()}
    ratio = drawn["B"] / drawn["A"]
    print(f"axis starts at {start:2d}: B looks {ratio:.2f} times A   (true ratio {52/50:.2f})")
    for k, v in drawn.items():
        print("   ", k, "#" * round(v / drawn["A"] * 20))
```

## A checklist
- The title says what to see. The axis labels say what is measured, with units.
- Label lines directly instead of sending the eye to a legend.
- Do not rely on color alone. Roughly 1 in 12 men of Northern European descent has some red-green color deficiency. Add shapes, labels or patterns.
- Show uncertainty: intervals, or the raw points.
- Name the source and the date.
- Write a sentence that carries the message for someone who cannot see the chart.

## What goes wrong
- **Two vertical axes.** By stretching one of them you can make any two rising lines "match".
- **Three-dimensional bars.** Depth adds distortion and no information.
- **Rainbow color scales.** They create edges where the data have none.

## What this cannot tell you
A clear chart makes a claim easy to see, not true. A beautiful picture of a biased sample is a beautiful mistake.

## Explain it back
Find a chart in the news. What does the eye compare first, and is that the comparison that matters?
