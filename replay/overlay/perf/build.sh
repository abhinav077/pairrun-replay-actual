#!/usr/bin/env bash
# Builds Actual's browser bundle for the pairrun replay (packages/desktop-client/build).
# Uses the yarn release checked in at .yarn/releases (no corepack needed).
# --skip-translations: English from the source code, no clone of the translations repo.
set -euo pipefail
export ELECTRON_SKIP_BINARY_DOWNLOAD=1 PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 HUSKY=0 CI=1
yarn_js=$(ls .yarn/releases/yarn-*.cjs | tail -n 1)
for attempt in 1 2 3; do
  node "$yarn_js" install --immutable && break
  [ "$attempt" = 3 ] && exit 1
  echo "build: yarn install failed (attempt $attempt), retrying" >&2
  sleep 10
done
node "$yarn_js" build:browser --skip-translations
test -f packages/desktop-client/build/index.html
