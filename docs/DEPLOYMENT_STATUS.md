# Deployment status

| | |
|---|---|
| Repository | https://github.com/sahiljangra12/bodh-foundry (created 29 December 2026) |
| Address | https://sahillab.com/bodh-foundry/ (LIVE VERIFIED) |
| Also works | https://sahiljangra12.github.io/bodh-foundry/, which forwards to the address above |
| Branch | `main` |
| Published by | the workflow "Verify and publish", after all its checks |

The address uses sahillab.com because GitHub serves every project page of an account under the domain of that account's main site. No domain, DNS record or CNAME was changed here, and this repository has no CNAME file.

The first complete release is commit `95c82e6`. The newest one is at the top of the Actions page.

## Isolation evidence

- This repository has one remote, and `scripts/guard.sh` refuses any other. It runs before each publication.
- `stats-you-can-see` (Datawise) was at commit `1032c2f` before the work and at the same commit after the release.
- No other repository was written to, and no Netlify project, DNS record or environment variable was opened.
- On the account, two things were changed: this repository was created, and its Pages source was set to GitHub Actions.
