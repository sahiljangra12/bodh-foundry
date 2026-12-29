# Roadmap

Order of work. Nothing here is published yet, and no dates are promised.

1. Outside review of the 14 statistics and probability lessons.
2. Literature searching, finding a gap, and research ethics, to complete the researcher path.
3. Regularization, principal components and decision trees as full lessons (their laboratories exist).
4. ANOVA, nonparametric methods and Bayesian statistics.
5. Panel data, instrumental variables and regression discontinuity.
6. A causal graph builder.
7. Short captioned films for ten core lessons.

## Future links with other divisions (documented only, nothing connected)

Each division would publish a static JSON file, and BodhFoundry would read it at build time. If a file is missing, the build carries on without it.

| Division | What it could provide | Minimum fields |
|---|---|---|
| AsankhOrbit | Country datasets | `id, title, license, source, columns, url, sha256` |
| StrataDynamo | Climate datasets | the same |
| VitalParallax | Aggregate health statistics | the same, plus `suppression_rule` |
| ProofGravity | Verification reports for answer keys | `item, claim, method, result, date` |
| TheoremDrive | Reference results for simulations | `lab, params, expected, tolerance` |
| TensorIgnition | Interactive model demonstrations | `id, url, license` |
| NaadForge | Films with captions and transcripts | `lesson, video, captions, transcript, license` |
| Data AI Studio | Links that open a dataset for free analysis | `dataset, url` |

This site offers in return: `registry/questions.json`, `registry/formulas.json`, `registry/graph.json` and `registry/datasets.stats.json`.
