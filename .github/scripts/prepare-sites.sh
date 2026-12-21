#!/usr/bin/env bash
set -euo pipefail

sites="$RUNNER_TEMP/sites"
mkdir "$sites"
cp -R apps/web/out "$sites/web"
cp -R apps/solidweb/dist "$sites/solid"

# SvelteKit's _worker.js imports server modules outside the Pages directory.
svelte=apps/svelteweb/.svelte-kit/cloudflare
cp -R "$svelte" "$sites/svelte"
rm "$sites/svelte/_worker.js"
node_modules/.bin/wrangler pages functions build \
  --build-output-directory "$svelte" --outdir "$sites/svelte"

test -s "$sites/web/index.html"
test -s "$sites/solid/index.html"
test -s "$sites/svelte/_worker.js"
test -s "$sites/svelte/_routes.json"
