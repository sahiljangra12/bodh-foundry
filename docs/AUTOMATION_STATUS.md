# Automation status

| Workflow | When | What it does | Changes the site? |
|---|---|---|---|
| `publish.yml` | Each push to `main` | Recomputes figures and keys, runs all code examples, builds, tests in four browser setups, deploys, then checks the live site | Yes, only if every check passes |
| `daily.yml` | 07:11 UTC (2:11 am in New York, 3:11 in summer) | Answer keys, formulas, daily tasks, laboratories, live site, Datawise links. On Sundays also code examples and references | No |
| `data.yml` | The 5th of each month | Downloads the sources again and reports the differences | No |
| Dependabot | Monthly | Proposes updates as pull requests | No |

The Daily Discovery needs no server job. The set for a date is computed in the browser by fixed rules, and the tests already cover every date to the end of 2028.

The directive suggested nineteen workflows. They were combined into three, which run the same checks with fewer minutes and fewer places to break. New research is not collected automatically, because nobody would review it.

## Recovery

1. Open Actions, choose the last good run of "Verify and publish", and choose "Re-run all jobs". That publishes the older version again.
2. Or run `git revert <commit>` and push.
3. Every dataset can be rebuilt with `scripts/prepare_data.py`. Its fingerprint is in `registry/datasets.stats.json`.
