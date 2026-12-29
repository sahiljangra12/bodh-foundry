* Education and poverty across US states, 2009. BodhFoundry, "One dataset. Six tools.".
* NOT executed in SPSS by us: compare your output with the values below.
GET DATA
  /TYPE=TXT
  /FILE="us-states-2009.csv"
  /DELCASE=LINE
  /DELIMITERS=","
  /QUALIFIER='"'
  /ARRANGEMENT=DELIMITED
  /FIRSTCASE=2
  /VARIABLES=state A30 hs_grad F8.2 poverty F8.2 single F8.2 urban F8.2 violent F8.2 murder F8.2.
EXECUTE.
DESCRIPTIVES VARIABLES=hs_grad poverty /STATISTICS=MEAN STDDEV MIN MAX.
GRAPH /SCATTERPLOT(BIVAR)=hs_grad WITH poverty.
REGRESSION
  /STATISTICS COEFF CI(95) R ANOVA
  /DEPENDENT poverty
  /METHOD=ENTER hs_grad.
* Expected (from Python and R): constant 73.2646, hs_grad -0.6838, R square 0.5514, N 51.
