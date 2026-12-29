# Privacy and security

- No accounts, cookies, analytics or advertising. A browser test fails if any page sends data or contacts another host during learning.
- The learner's record stays in localStorage under `bodh:`. Imported files are checked field by field, limited to 5 MB, and never inserted as HTML.
- Code runs only after Run is pressed, inside a web worker, with a 60-second limit and a Stop button. Files cannot be uploaded to the code runner.
- Links entered in the portfolio must start with http or https.
- Workflows have read-only permissions by default. Only the deploy job may write to Pages. Actions are pinned to exact versions.
- `scripts/guard.sh` refuses the wrong repository, a CNAME file and anything that looks like a key.
- There is no administration page, because a page without a server cannot protect one.
- Not done: an outside security audit. GitHub Pages cannot set security headers.
