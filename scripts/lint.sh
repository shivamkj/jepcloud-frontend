#!/bin/bash
set -euo pipefail

export NODE_OPTIONS="--disable-warning=ExperimentalWarning"
node --experimental-strip-types scripts/copyright-notice.ts

function format {
  echo "Checking file formatting"
  pFmt=$(node_modules/.bin/prettier . --write --list-different --cache --cache-strategy metadata | wc -l)
  if [[ $pFmt -gt 0 ]]; then
    echo "Some files weren't formatted and have been formatted, please check and commit again"
    exit 1
  fi
}

format

echo "Checking typescript issues"
tsc --incremental

# Convert eslint plugin written in typescript to javascript
node scripts/compile-typescript.js scripts/eslint-plugins/import-checker.ts
node scripts/compile-typescript.js scripts/eslint-plugins/const-to-function.ts

echo "Checking eslint issues"
if [[ "$*" == *"--fix"* ]]; then
  eslint . --fix --cache --cache-location ./node_modules/.tmp/.eslintcache
  format
else
  eslint . --cache --cache-location ./node_modules/.tmp/.eslintcache
fi
