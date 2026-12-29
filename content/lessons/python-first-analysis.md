---
title: Your first analysis in Python
school: programming
level: Foundation
minutes: 30
prereqs: []
summary: Load a file, look before you compute, group, and answer one question. Everything runs in your browser.
objectives:
  - Load a CSV file and inspect its shape, types and missing values
  - Filter, group and summarize with pandas
  - Write a sentence that answers the question you started with
concepts: [DataFrame, data types, grouping, missing data]
refs: [mckinney]
---
## The question
Do male and female penguins differ in body mass, and is the difference the same in every species? Say your guess out loud. Then make the computer answer.

## The idea
Every small analysis has the same five moves: **load, look, clean, compute, say**. Beginners rush to *compute*. Experienced analysts spend most of their time on *look* and *clean*, because a correct calculation on misunderstood data is still wrong.

A table in pandas is a `DataFrame`. Rows are observations (here, one bird) and columns are variables. You refer to a column by name: `birds["species"]`.

## Load and look
```python run
import pandas as pd

birds = pd.read_csv("penguins.csv")
print(birds.shape)          # rows, columns
print(birds.head(3).to_string())
print(birds.isna().sum().to_string())
```

344 birds, 8 columns, and a few blanks. Notice that `sex` has more blanks than the measurements do.

## Clean, compute, say
```python run
import pandas as pd

birds = pd.read_csv("penguins.csv")
known = birds.dropna(subset=["sex", "body_mass_g"])
print("birds left out:", len(birds) - len(known))

table = known.groupby(["species", "sex"])["body_mass_g"].mean().unstack().round(0)
table["difference"] = table["male"] - table["female"]
print(table.to_string())
```

`groupby` splits the rows into groups, `mean` summarizes each one, and `unstack` lays the result out as a table.

Now *say* it. "In this sample, males are heavier than females in all three species. The gap is roughly 670 to 810 g in Adelie and Gentoo birds and about 410 g in Chinstraps. Eleven birds without a recorded sex were left out." The last sentence is part of the answer.

## Try it
Change `body_mass_g` to `flipper_length_mm` in the second program and run it again. Is the pattern the same?

## What goes wrong
- **`KeyError`.** The column name is misspelled. Print `birds.columns`.
- **Comparing with `=`.** One equals sign assigns and two compare: `birds["species"] == "Gentoo"`.
- **Averages that silently skip blanks.** pandas ignores missing values by default. That is convenient, and it is a decision you should know you made.

## What this cannot tell you
A difference between averages in one sample does not come with its uncertainty. That is what confidence intervals are for.

## Explain it back
Describe `groupby` to someone who has only ever used a spreadsheet.
