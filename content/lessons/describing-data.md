---
title: Describing data, center, spread and shape
school: statistics
level: Foundation
minutes: 25
prereqs: []
lab: influence
summary: Mean, median, standard deviation and quartiles, what each one ignores, and why a summary without a picture is risky.
objectives:
  - Choose between mean and median and defend the choice
  - Compute a standard deviation by hand for a small list
  - Explain which summaries resist outliers
concepts: [mean, median, standard deviation, quartile, outlier]
refs: [openstax-stats, anscombe]
---
## The question
A company advertises an average salary of \$90,000. Nine employees earn \$40,000 and one earns \$540,000. The average is correct. Is the advert honest?

## The idea
A summary keeps one feature of the data and throws the rest away. Ask what was thrown away.

- **Mean:** the balance point. Every value pulls on it, and far values pull hard.
- **Median:** the middle value once sorted. It cares about order, not distance.
- **Standard deviation:** a typical distance from the mean.
- **Interquartile range:** the width of the middle half.

In the company, the mean is \$90,000 and the median is \$40,000. An applicant cares about the median. The payroll office cares about the mean, because mean times headcount is the total bill.

## Formally
$$\bar x = \frac1n\sum x_i \qquad s = \sqrt{\frac{1}{n-1}\sum (x_i-\bar x)^2}$$

By hand with $2, 4, 9$: the mean is 5, the deviations are $-3,-1,4$, their squares sum to 26, so $s = \sqrt{26/2} \approx 3.61$.

**Why $n-1$?** Deviations are measured from $\bar x$, which was itself chosen to sit in the middle of these points, so they come out slightly too small. Dividing by $n-1$ makes $s^2$ an unbiased estimator of the population variance for independent observations. If your data *are* the whole population, divide by $n$.

## With real data
Body mass of {{penguins.n}} penguins, by species.

```r run
birds <- read.csv("penguins.csv")
birds <- birds[!is.na(birds$body_mass_g), ]
summary_table <- aggregate(body_mass_g ~ species, data = birds, FUN = function(x)
  c(n = length(x), mean = mean(x), median = median(x), sd = sd(x), IQR = IQR(x)))
print(summary_table, digits = 4)
```

Gentoo birds are more than a kilogram heavier on average than the other two species, whose centers almost coincide. Means and medians are close in every group, which suggests no extreme skew. A histogram should confirm it.

## What goes wrong
- **Averages of averages.** The mean of three species means is not the mean of all birds unless the groups have equal size.
- **Deleting outliers because they are inconvenient.** An outlier is a question. Is it a typing error, a different population or a discovery?
- **Summaries without pictures.** In 1973 Francis Anscombe published four small datasets with nearly identical means, variances, correlations and regression lines, and completely different shapes.

## What this cannot tell you
Descriptive statistics describe the cases in hand. Saying anything about cases you did not measure needs a sampling argument.

## Explain it back
Name a situation where the median is the wrong summary, and say why.
