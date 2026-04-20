#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

log() { printf '[run] %s\n' "$*"; }
err() { printf '[run][error] %s\n' "$*" >&2; }

cd "$PROJECT_ROOT"

if [[ ! -d node_modules ]]; then
  err "node_modules is missing. Run ./setup.sh first."
  exit 1
fi

if [[ ! -f .env ]]; then
  log ".env file not found. Using Vite defaults."
fi

if ! command -v npm >/dev/null 2>&1; then
  err "npm is not installed."
  exit 1
fi

log "Starting website on http://localhost:5173"
npm run dev -- --host 0.0.0.0
