# Educational validation

| Pass | How it was done | Status |
|---|---|---|
| A. Subject | Definitions, assumptions and interpretations read again by the author, with an AI system | HUMAN REVIEW REQUIRED |
| B. Mathematics | See MATHEMATICAL_VALIDATION.md | NUMERICALLY VERIFIED where a number is involved |
| C. Computation | See CODE_EXECUTION_STATUS.md | CODE EXECUTED |
| D. Teaching | The structure of each lesson is enforced by the build. No learners were tested | HUMAN REVIEW REQUIRED |
| E. Critical reading | Prose compared with real output. Errors found and corrected are listed below | IMPLEMENTED |
| F. Release | Any failed check stops the deployment | TESTED |

This is not peer review.

## Found and corrected before release

- "About one day in ten" for the bakery. The Poisson probability is 0.156, so it is one day in six.
- "Almost five times as good" for self-selected students. The simulation gives 8.3 against 2, which is about four times.
- "All but Brazil" had falling carbon intensity. Brazil's fell too, slightly.
- A difference-in-differences example was too noisy to show its point, so its sample was enlarged.
- A reference slope written by hand (0.926) was wrong. NumPy gives 0.918.
- The opening animation stopped before its first frame when motion was allowed. A test now plays it.
- R did not start in a real browser, although the same examples ran in the build. The wrong build of webR was loaded. Browser tests now run R and Python for real.

## Evidence behind the teaching choices

Self-testing and spaced revision have good support (Roediger & Karpicke 2006; Cepeda et al. 2006; Dunlosky et al. 2013). The revision intervals, the time estimates and the placement rule are conventions. They have not been validated on learners.
