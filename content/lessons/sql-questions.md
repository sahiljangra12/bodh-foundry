---
title: Asking a database a clear question
school: programming
level: Beginner
minutes: 30
prereqs: []
summary: SELECT, WHERE, GROUP BY and HAVING, the order in which SQL really runs, and how NULL quietly changes your counts.
objectives:
  - Translate an English question into a grouped query
  - Predict the order in which the clauses are applied
  - Handle NULL correctly
concepts: [SQL, aggregation, "NULL", relational database]
refs: [sqlite-docs, r4ds]
---
## The question
Which countries have a big population *and* high emissions per person? In a spreadsheet you would sort, scroll and squint. In SQL you describe the answer you want, and the database works out how to get it.

## The idea
A query is a description. Its clauses are written in one order and applied in another:

1. `FROM` choose the table
2. `WHERE` keep some **rows**
3. `GROUP BY` form groups
4. `HAVING` keep some **groups**
5. `SELECT` compute the output columns
6. `ORDER BY` sort
7. `LIMIT` cut

That order explains most beginner errors. `WHERE` runs before groups exist, so `WHERE AVG(x) > 5` makes no sense. Use `HAVING`.

## Start small
```sql run
SELECT country, population, co2_per_capita
FROM countries_2022
WHERE population > 50000000
ORDER BY co2_per_capita DESC
LIMIT 6;
```

## Group and compare
```sql run
SELECT CASE WHEN gdp_per_capita < 5000  THEN '1 under 5k'
            WHEN gdp_per_capita < 20000 THEN '2 5k to 20k'
            ELSE                             '3 over 20k' END AS income_band,
       COUNT(*)                                        AS countries,
       ROUND(AVG(co2_per_capita), 2)                   AS avg_of_countries,
       ROUND(1e6 * SUM(co2) / SUM(population), 2)      AS tonnes_per_person
FROM countries_2022
GROUP BY income_band
ORDER BY income_band;
```

The last two columns answer **different questions**. `avg_of_countries` treats Qatar and India as equals. `tonnes_per_person` treats every *person* as equal. Neither is wrong, but a report must say which it used.

## NULL is not a value
```sql run
SELECT COUNT(*)                      AS all_rows,
       COUNT(sex)                    AS sex_recorded,
       SUM(sex <> 'male')            AS counted_as_not_male,
       SUM(sex IS NULL)              AS unknown
FROM penguins;
```

`COUNT(*)` counts rows and `COUNT(sex)` skips `NULL`. A comparison with `NULL` is neither true nor false but unknown, so the unknown birds vanish from the "not male" count. Test with `IS NULL`, never `= NULL`.

## What goes wrong
- **Selecting a column that is neither grouped nor aggregated.** Some databases refuse. SQLite picks a value from an arbitrary row and says nothing.
- **Integer division.** In SQLite and PostgreSQL, `1/2` is `0`. Write `1.0/2`.
- **Averaging averages,** as above.

## What this cannot tell you
A tidy result does not prove the question was the right one, or that the table contains every country. This one leaves out states with fewer than one million people and those with no GDP estimate.

## Explain it back
Explain the difference between `WHERE` and `HAVING` using a school with classes and pupils.
