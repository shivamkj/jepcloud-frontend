#!/bin/bash
set -euo pipefail

# Get the current branch name
current_branch=$(git symbolic-ref --short HEAD)

# List of branches where pre-commit checks should run
# Add or remove branch names as needed
branches_to_check=("main" "dev")

# Check if current branch is in the list
should_run=false
for branch in "${branches_to_check[@]}"; do
    if [ "$current_branch" == "$branch" ]; then
        should_run=true
        break
    fi
done

if [ "$should_run" = false ]; then
    echo "Skipping pre-push hook on branch: $current_branch"
    exit 0
fi

echo "Running pre-push hook on branch: $current_branch"

git status --porcelain \
    | grep -q "M" \
    && echo "Please commit everything before pushing or use git stash" \
	&& exit 1

pnpm run lint
