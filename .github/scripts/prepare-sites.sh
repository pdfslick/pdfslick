#!/usr/bin/env bash
set -euo pipefail

sites="$RUNNER_TEMP/sites"
mkdir "$sites"
cp -R apps/web/out "$sites/web"
cp -R apps/solidweb/dist "$sites/solid"
cp -R apps/svelteweb/build "$sites/svelte"

test -s "$sites/web/index.html"
test -s "$sites/solid/index.html"
test -s "$sites/svelte/index.html"
test -s "$sites/svelte/404.html"
test -s "$sites/svelte/_headers"
for page in apps/svelteweb/src/routes/*/+page.svelte; do
  route=$(basename "$(dirname "$page")")
  test -s "$sites/svelte/$route.html"
done
