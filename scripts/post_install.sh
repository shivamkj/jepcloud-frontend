#!/bin/bash
set -euo pipefail

# Exit if running on CI Environment
node_modules/.bin/is-ci && exit 0

# Setup pre push hook
ln -sf node_modules/.bin/git-hook.sh .git/hooks/pre-push

mkdir -p node_modules/.tmp/
