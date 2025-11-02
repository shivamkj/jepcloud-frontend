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
MODE=$(echo "$1" | tr '[:upper:]' '[:lower:]')
NODE_ENV=production npx vite build --mode "$MODE" -- packages/app/src/index.tsx

node --experimental-transform-types scripts/post-build.ts

echo -e '\n\n\nBundle Size (By Files):'
echo "`find dist/ -type f ! -name \"*.map\" -print0 | du -ch --files0-from=-`"

# Save vendors packages bundle size
find dist/assets/v/ -type f ! -name "*.map" -print0 | du -ch --files0-from=- | column -t > scripts/vendors-pkg-bundle-size.txt
