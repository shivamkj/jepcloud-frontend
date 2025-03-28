#!/bin/bash
set -euo pipefail

# Exit if running on CI Environment
node_modules/.bin/is-ci && exit 0

# Setup pre push hook
chmod +x scripts/git-hook.sh
ln -sf ../../scripts/git-hook.sh .git/hooks/pre-push

mkdir -p node_modules/.tmp/
