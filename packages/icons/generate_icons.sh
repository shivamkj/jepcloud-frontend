#!/bin/bash
set -euo pipefail

svgr_process () {
    local outDir="$1"
    local srcDir="$2"

    rm -rf "$outDir"
    mkdir -p "$outDir"
    npx @svgr/cli \
        --out-dir "$outDir" \
        --filename-case kebab \
        --template svg/svgr-template.cjs \
        --no-dimensions \
        --no-prettier \
        --typescript \
        --no-index \
        --ext "tsx" \
        -- "$srcDir"
}

for dir in "$@"
do
    svgr_process "src/$dir" "svg/$dir"
done
