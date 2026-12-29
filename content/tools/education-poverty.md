```python run
import pandas as pd
from scipy import stats

s = pd.read_csv("us-states-2009.csv")
print(s[["hs_grad", "poverty"]].agg(["count", "mean", "std", "min", "max"]).round(3).to_string())
fit = stats.linregress(s["hs_grad"], s["poverty"])
t = stats.t.ppf(0.975, len(s) - 2)
print(f"\nintercept {fit.intercept:.4f}")
print(f"slope     {fit.slope:.4f}   95% CI {fit.slope - t*fit.stderr:.4f} to {fit.slope + t*fit.stderr:.4f}")
print(f"R-squared {fit.rvalue**2:.4f}")
```

```r run
s <- read.csv("us-states-2009.csv")
print(round(sapply(s[c("hs_grad", "poverty")], function(v)
  c(n = length(v), mean = mean(v), sd = sd(v), min = min(v), max = max(v))), 3))
fit <- lm(poverty ~ hs_grad, data = s)
print(round(coef(fit), 4))
print(round(confint(fit)["hs_grad", ], 4))
cat("R-squared", round(summary(fit)$r.squared, 4), "\n")
```

```sql run
WITH m AS (
  SELECT COUNT(*) AS n, AVG(hs_grad) AS mx, AVG(poverty) AS my FROM us_states_2009
), s AS (
  SELECT SUM((hs_grad - mx) * (poverty - my)) AS sxy,
         SUM((hs_grad - mx) * (hs_grad - mx)) AS sxx,
         SUM((poverty - my) * (poverty - my)) AS syy
  FROM us_states_2009, m
)
SELECT n, ROUND(mx, 3) AS mean_hs, ROUND(my, 3) AS mean_poverty,
       ROUND(my - sxy / sxx * mx, 4) AS intercept,
       ROUND(sxy / sxx, 4) AS slope,
       ROUND(sxy * sxy / (sxx * syy), 4) AS r_squared
FROM m, s;
```
