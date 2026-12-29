#!/usr/bin/env bash
# Refuses to go on unless every configured remote is sahiljangra12/bodh-foundry and no CNAME file is present.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"; want="sahiljangra12/bodh-foundry"
if [ -n "${GITHUB_REPOSITORY:-}" ] && [ "$GITHUB_REPOSITORY" != "$want" ]; then echo "guard: running in $GITHUB_REPOSITORY, expected $want" >&2; exit 1; fi
urls=$(git remote -v | awk '{print $2}' | sort -u); [ -n "$urls" ] || { echo "guard: no remote" >&2; exit 1; }
while read -r u; do slug=$(printf '%s' "$u" | sed -E 's#^(https://([^@/]*@)?github\.com/|git@github\.com:)##; s#\.git$##; s#/$##'); [ "$slug" = "$want" ] || { echo "guard: remote $slug is not $want" >&2; exit 1; }; done <<< "$urls"
if git ls-files | grep -qiE '(^|/)CNAME$' || [ -e dist/CNAME ] || [ -e public/CNAME ]; then echo "guard: a CNAME file is not allowed" >&2; exit 1; fi
if git grep -rIlE 'gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY' -- . ':!scripts/guard.sh'; then echo "guard: possible secret" >&2; exit 1; fi
echo "guard: ok ($want)"
