* Education and poverty across US states, 2009. BodhFoundry, "One dataset. Six tools."
* Written for Stata 14 or later. NOT executed in Stata by us: compare your output with the values below.
import delimited "us-states-2009.csv", clear varnames(1)
label variable hs_grad "Adults with high-school completion, %"
label variable poverty "Below the poverty line, %"
summarize hs_grad poverty
twoway (scatter poverty hs_grad) (lfit poverty hs_grad)
regress poverty hs_grad
* Expected (from Python and R): _cons 73.2646, hs_grad -0.6838, R-squared 0.5514, 51 observations
assert abs(_b[hs_grad] - (-0.6838)) < 0.0001
