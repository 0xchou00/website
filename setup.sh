#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

log() { printf '[setup] %s\n' "$*"; }
err() { printf '[setup][error] %s\n' "$*" >&2; }

if [[ "${EUID}" -ne 0 ]]; then
  SUDO="sudo"
else
  SUDO=""
fi

command -v apt-get >/dev/null 2>&1 || {
  err "apt-get is required. This script supports Debian-based distributions only."
  exit 1
}

log "Updating apt package index"
$SUDO apt-get update -y

log "Installing system dependencies"
$SUDO apt-get install -y --no-install-recommends \
  ca-certificates \
  curl \
  git \
  nodejs \
  npm

command -v node >/dev/null 2>&1 || {
  err "node command not found after installation."
  exit 1
}

command -v npm >/dev/null 2>&1 || {
  err "npm command not found after installation."
  exit 1
}

log "Installing Node dependencies"
cd "$PROJECT_ROOT"
npm install

if [[ ! -f "$PROJECT_ROOT/.env" ]]; then
  log "Creating default .env file"
  cat >"$PROJECT_ROOT/.env" <<'EOF'
VITE_API_URL=http://localhost:8000
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
EOF
else
  log "Keeping existing .env file"
fi

log "Linux setup completed successfully"
