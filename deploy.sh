#!/usr/bin/env bash
set -euo pipefail

SITE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ -f "$SITE_DIR/deploy.env" ]]; then
  set -a
  # shellcheck disable=SC1091
  . "$SITE_DIR/deploy.env"
  set +a
fi

: "${DEPLOY_HOST:?Set DEPLOY_HOST in deploy.env (see deploy.env.example)}"
: "${DEPLOY_PATH:?Set DEPLOY_PATH in deploy.env (see deploy.env.example)}"
DEPLOY_KEY="${DEPLOY_KEY:-}"

SSH_ARGS=(-o ConnectTimeout=10)
if [[ -n "$DEPLOY_KEY" ]]; then
  if [[ ! -f "$DEPLOY_KEY" ]]; then
    echo "SSH key not found: $DEPLOY_KEY" >&2
    exit 1
  fi
  SSH_ARGS+=(-i "$DEPLOY_KEY")
fi

RSYNC_SSH="ssh"
for arg in "${SSH_ARGS[@]}"; do
  printf -v RSYNC_SSH '%s %q' "$RSYNC_SSH" "$arg"
done

echo "Preparing remote directory"
ssh "${SSH_ARGS[@]}" "$DEPLOY_HOST" \
  "sudo -n install -d -o root -g root -m 0755 '$DEPLOY_PATH'"

echo "Uploading site files"
rsync -az --delete --chown=root:root --chmod=D755,F644 \
  --exclude 'deploy.sh' \
  --exclude 'deploy.env' \
  --exclude 'deploy.env.example' \
  --exclude 'README.md' \
  --exclude 'LICENSE' \
  --exclude '.git*' \
  --exclude '.DS_Store' \
  --exclude '*.map' \
  -e "$RSYNC_SSH" \
  --rsync-path="sudo -n rsync" \
  "$SITE_DIR/" "$DEPLOY_HOST:$DEPLOY_PATH/"

echo "Checking https://gram.ekze.org/"
curl -fsS --max-time 15 https://gram.ekze.org/ -o /dev/null
echo "Deploy complete."
