#!/usr/bin/env bash
set -euo pipefail

root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd -P)
cd "$root"
commit=${GITHUB_SHA:-$(git rev-parse HEAD)}
commit_on_disk=$(git rev-parse HEAD)
if [[ ! "$commit" =~ ^[0-9a-f]{40}$ || "$commit" != "$commit_on_disk" ]]; then
  printf '%s\n' 'Delivery requires a complete SHA matching the checked-out commit.' >&2
  exit 1
fi
if ! git diff --quiet "$commit"; then
  printf '%s\n' 'Refusing to label a modified source checkout as the commit build.' >&2
  exit 1
fi
if [[ ${VITE_API_URL:-/api} != /api ]]; then
  printf '%s\n' 'Use VITE_API_URL=/api for the delivery bundle.' >&2
  exit 1
fi
if [[ ! -s dist/index.html ]] || ! grep -q 'src="/assets/' dist/index.html; then
  printf '%s\n' 'Build the frontend to dist/ before packaging.' >&2
  exit 1
fi

epoch=$(git show -s --format=%ct "$commit")
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
mkdir -p "$tmp/obcidian-frontend" delivery
bundle="$tmp/obcidian-frontend"
cp -R -- dist "$bundle/"
cp -- nginx.conf "$bundle/nginx.conf.template"
cp -- docs/frontend-ci-cd.md "$bundle/README.md"
printf 'source_commit=%s\nnode=%s\nnpm=%s\napi_base=/api\n' \
  "$commit" "$(node --version)" "$(npm --version)" > "$bundle/build-info.txt"

archive="obcidian-frontend-$commit.tar.gz"
LC_ALL=C tar --sort=name --format=gnu --owner=0 --group=0 --numeric-owner \
  --mtime="@$epoch" -C "$tmp" -cf - obcidian-frontend \
  | gzip -n > "delivery/$archive"
(cd delivery && sha256sum "$archive" > "$archive.sha256")
printf 'Packaged delivery/%s\n' "$archive"
