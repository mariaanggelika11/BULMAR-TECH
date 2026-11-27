#!/bin/zsh
set -eu

export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"

cd -- "${0:A:h}"

if ! command -v npm >/dev/null 2>&1; then
  print -u2 'Node.js 24 dan npm diperlukan untuk menjalankan website.'
  exit 1
fi

if [[ ! -d node_modules/next ]]; then
  if ! command -v corepack >/dev/null 2>&1; then
    print -u2 'Corepack diperlukan untuk memasang dependency dari lockfile project.'
    exit 1
  fi
  corepack pnpm install --frozen-lockfile
fi

if [[ ! -f .next/standalone/server.js ]]; then
  npm run build
fi

print 'Bulmar Tech: http://localhost:3000/en'
print 'Tekan Ctrl+C di Terminal untuk menghentikan website.'
exec npm run start -- "$@"
