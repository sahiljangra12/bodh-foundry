<img src="public/branding/logo-dark.svg" width="420" alt="BodhFoundry">

**Understand anything. Discover something.** Mathematics, statistics, programming and research, taught with real data and live experiments. A division of Sahil Lab.

**Website:** https://sahiljangra12.github.io/bodh-foundry/

| | |
|---|---|
| Lessons | 36 in 14 schools, each with a question, a formal idea, real data, common mistakes and limits |
| Laboratories | 30, calculated live in the browser, with seeds and shareable settings |
| Practice | 72 practice, 36 assessment and 10 placement questions, plus five new tasks each day |
| Library | 56 formulas with calculators, 138 terms, 23 books, 12 documented datasets |
| Research | 10 projects, 3 capstones, a question workshop and 10 templates |
| Code | Python, R and SQL in the browser. Excel, Stata and SPSS as files, with their test status |

## How it is checked

Every number quoted from data is calculated when the site is built. Every code example is run, and its output must match what the page shows. Numerical answer keys and formula examples are recomputed. If a check fails, nothing is published. No outside expert has reviewed the content yet: see [known limitations](docs/KNOWN_LIMITATIONS.md).

## Run it

```
npm ci && pip install -r requirements.txt
npm run verify    # figures, keys, formulas, prerequisites, code examples
npm run build && npm test
npm run serve     # http://localhost:4390/bodh-foundry/
```

| Folder | What is in it |
|---|---|
| `content/` | Lessons, questions, formulas, glossary, projects, paths, datasets |
| `src/` | The site: pages, laboratories, learning engine, code runners |
| `validation/` | Everything that recomputes and compares |
| `registry/` | Generated results used by the build |
| `docs/` | Status, decisions, limits, [owner's guide](docs/MAINTENANCE.md) |

Code: MIT. Texts: CC BY 4.0. Data: [see each dataset](DATA-LICENSES.md).
