# Execution checklist

## User journeys

Run in GitHub Actions with Chrome on desktop and on a phone-sized screen. Journeys 1, 5 and 7 and the introduction also run in Safari's engine (iPhone size) and Firefox.

| Test | Result |
|---|---|
| 01 Home to beginner path | TESTED |
| 02 Placement follows the answers (three patterns) | TESTED |
| 03 All 29 Datawise links | TESTED |
| 04 Probability lesson complete | TESTED |
| 05 Changing a parameter changes the output | TESTED |
| 06 Python (and R) print the reference result | TESTED |
| 07 SQL rows and values | TESTED |
| 08 Status of R, Excel, Stata and SPSS stated correctly | TESTED |
| 09 Assessment scoring and feedback | TESTED |
| 10 True or false with a reason | TESTED |
| 11 Coverage of confidence intervals | TESTED |
| 12 Regression coefficients | TESTED |
| 13 Progress survives a reload | TESTED |
| 14 Export and restore | TESTED |
| 15 Saved formula | TESTED |
| 16 No cycles in prerequisites | TESTED (build) |
| 17 Daily tasks against a second solution | TESTED (December 2026 to December 2028) |
| 18 Project downloads | TESTED |
| 19 Formulas on phones | TESTED at 320 and 390 pixels on every page. Video controls: not applicable, there is no video |
| 20 A blocked service fails gently | TESTED |
| 21 Records are not sent anywhere | TESTED |
| 22 Direct addresses | TESTED, live as well |
| 23 Datawise unchanged | TESTED (same commit) |
| 24 Main site untouched | No write was made. Other sessions may change it |

Totals at release: 138 unit and reference tests passed, 70 browser tests passed, 0 failed, 0 skipped. Counts change as tests are added.

## Release gates

Gates 1, 2, 4 to 9, 11 to 13, 15, 16, 18 and 19: passed by automatic checks. Gate 3 (identity) and gate 10 (drawings match concepts): checked by eye and by reference results. Gate 14: no known critical defect. Gate 17: an earlier release can be published again from Actions.
**Not met in the sense of the directive:** review by an outside specialist.
