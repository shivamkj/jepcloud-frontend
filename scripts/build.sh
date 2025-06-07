#!/bin/bash
set -euo pipefail

tw-patch install && tw-patch extract

buildLibrary() {
    pnpm build -- "$1"
    mv dist/* build/
}

cd packages/external-lib
rm -rf build
mkdir -p build

buildLibrary src/qr-code.ts
buildLibrary src/env.ts

cd ../..

# Get mode - dev, prod from args and convert to lower case
MODE=$(echo "$2" | tr '[:upper:]' '[:lower:]')
NODE_ENV=production npx vite build --mode "$MODE" -- "$1"

node --experimental-transform-types scripts/post-build.ts
