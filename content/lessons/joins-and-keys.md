---
title: Keys and joins, putting tables together safely
school: data-engineering
level: Intermediate
minutes: 35
prereqs: [sql-questions]
summary: Why data lives in several tables, how a join can silently multiply or lose rows, and three checks that catch it.
objectives:
  - Identify a table's key and test that it is unique
  - Predict the number of rows after a join
  - Find unmatched records on both sides
concepts: [primary key, join, cardinality, data validation]
refs: [ddia, sqlite-docs]
---
## The question
You join country emissions to country electricity and the world suddenly has 131 billion people. No error message. What happened?

## The idea
Data is split into tables so that each fact is stored once. A **key** is a column, or a set of columns, whose value identifies one row. A **join** lines rows up by matching keys.

The number of rows that come out depends on how often each key appears on each side. One match gives one row. Two matches on the right give two rows, **and everything on the left is repeated**. Sums are then too large.

## Formally
If key value $k$ appears $l_k$ times on the left and $r_k$ times on the right, an inner join returns

$$\sum_k l_k\, r_k \text{ rows}$$

If the key is unique on the right ($r_k \le 1$), no left row is ever duplicated. A left join also keeps left rows with $r_k=0$ and fills the right side with `NULL`.

## Check one: is the key unique?
```sql run
SELECT 'countries' AS tbl, COUNT(*) AS n_rows, COUNT(DISTINCT iso_code) AS n_keys FROM countries_2022
UNION ALL
SELECT 'electricity', COUNT(*), COUNT(DISTINCT iso_code) FROM electricity_2023
UNION ALL
SELECT 'panel', COUNT(*), COUNT(DISTINCT iso_code) FROM emissions_panel;
```

The first two are safe. The panel has many rows per country, because its key is `iso_code` **and** `year`.

## Check two: what fails to match?
```sql run
SELECT c.iso_code, c.country, ROUND(c.population / 1e6, 1) AS millions
FROM countries_2022 AS c
LEFT JOIN electricity_2023 AS e ON e.iso_code = c.iso_code
WHERE e.iso_code IS NULL
ORDER BY c.population DESC;
```

## Check three: did the totals survive?
```sql run
SELECT 'before'            AS step, COUNT(*) AS n_rows, ROUND(SUM(population) / 1e9, 2) AS billions FROM countries_2022
UNION ALL
SELECT 'good join', COUNT(*), ROUND(SUM(c.population) / 1e9, 2)
FROM countries_2022 c LEFT JOIN electricity_2023 e ON e.iso_code = c.iso_code
UNION ALL
SELECT 'careless join', COUNT(*), ROUND(SUM(c.population) / 1e9, 2)
FROM countries_2022 c LEFT JOIN emissions_panel p ON p.iso_code = c.iso_code;
```

The careless join counted eight countries 33 times each, once per year in the panel. Nothing warned you. The total did.

## What goes wrong
- **Joining on names.** "Czechia" and "Czech Republic" will not meet. Use codes.
- **Filtering the right table in `WHERE` after a left join.** `WHERE e.year = 2023` removes the unmatched rows and turns it into an inner join. Put the condition in `ON`.
- **Different years.** Our two tables describe 2022 and 2023. That may be acceptable, but it must be stated.

## What this cannot tell you
A clean join shows that the codes match, not that both sources *define* a country, a population or a tonne in the same way.

## Explain it back
What is the largest number of rows a join of 10 rows with 10 rows can return, and when does that happen?
