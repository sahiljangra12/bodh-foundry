# Owner's guide

**Change a lesson.** Edit `content/lessons/NAME.md`. Then run `npm run verify`. If you changed a code block, first run `python3 validation/run_examples.py` (or `node validation/run_r.mjs` for R) to record its new output.

**Add a question.** Add a block to `content/questions/bank.txt`. A numerical question must have a `C:` line that computes the answer. `p` means practice, `h` held back for assessment.

**Add a formula or a term.** Add it to `content/library/formulas.txt` or `glossary.txt`, then run `python3 validation/compile_content.py`.

**Update a dataset.** Look at the monthly comparison first. Then run `python3 scripts/prepare_data.py`, `npm run verify` and read the changed figures in `registry/facts.json`.

**Before you push.** `npm run release` runs everything. `scripts/guard.sh` refuses any other repository.

**Correct a published mistake.** Fix it, and add a line under Corrections in `CHANGELOG.md`.

**Setup.** `npm ci` and `pip install -r requirements.txt`, with Node 22 and Python 3.13.
