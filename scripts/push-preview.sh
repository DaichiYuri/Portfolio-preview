#!/usr/bin/env bash
# Publishes the current commit to the preview repo as a single history-less
# snapshot commit (so old history never lands there), which triggers its Pages deploy.
set -euo pipefail
sha=$(git rev-parse --short HEAD)
snap=$(git commit-tree "HEAD^{tree}" -m "Preview snapshot of ${sha} ($(git branch --show-current))")
git push --force preview "${snap}:refs/heads/main"
