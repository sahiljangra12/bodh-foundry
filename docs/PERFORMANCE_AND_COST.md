# Performance and cost

## Measured on 29 December 2026

Lighthouse 13, local copy of the production build, one run each. Laboratory measurements, not visits by real people.

| Page | Device | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|---|
| Home | phone | 100 | 100 | 100 | 100 | 1.4 s | 0.001 |
| Home | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 |
| Lesson (regression) | phone | 100 | 100 | 100 | 100 | 1.5 s | 0 |
| Lesson (regression) | desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 |
| Formula library | phone | 93 | 100 | 100 | 100 | 2.6 s | 0.017 |
| Formula library | desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 |

The formula library misses its targets on a phone (95 and 2.5 s), because it shows all 56 formulas on one page. INP was not measured, since it needs real visitors. A perfect automatic accessibility score is not a certificate.

## Cost

| | |
|---|---|
| Recurring cost now | $0 |
| Site size | about 9 MB, 395 files (GitHub Pages allows 1 GB) |
| First page view | about 0.2 to 0.5 MB |
| Bandwidth | at 0.5 MB a page, 10,000 page views use about 5 GB. GitHub's soft limit is 100 GB a month |
| Python and R engines | delivered by jsDelivr, not counted against GitHub |
| Actions | free for public repositories. A release takes about 5 minutes and the daily check 1 to 2 |
| Possible later costs | video hosting, an outside reviewer, or an AI model behind Bodh Guide. None is planned without approval |
