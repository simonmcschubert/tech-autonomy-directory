#!/usr/bin/env bash
#
# Usage:
#   ./scripts/deploy-cloudflare.sh

set -euo pipefail

cd "$(dirname "$0")/.."

if [ -s "$HOME/.nvm/nvm.sh" ]; then
  # shellcheck source=/dev/null
  . "$HOME/.nvm/nvm.sh"
  nvm use
fi

if ! command -v pnpm >/dev/null 2>&1; then
  if command -v corepack >/dev/null 2>&1; then
    corepack enable
  else
    export npm_config_yes=true
    npm exec --package pnpm@10.34.4 -- npm run deploy -- "$@"
    exit
  fi
fi

npm run deploy -- "$@"
