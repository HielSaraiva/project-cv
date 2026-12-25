#!/usr/bin/env bash
set -euo pipefail

# Run over SSH as the non-root deployment user. Provisioning owns /projects/project-cv.
release=${1:?release required}
incoming=${2:?incoming identifier required}
digest=${3:?artifact checksum required}
[[ "$release" =~ ^sha-[a-f0-9]{40}$ ]]
[[ "$incoming" =~ ^[0-9]+-[0-9]+$ ]]
[[ "$digest" =~ ^[a-f0-9]{64}$ ]]
test "$(id -u)" != 0
root=${4:-/projects/project-cv}
[[ "$root" =~ ^/(projects|var/www|srv)/[a-zA-Z0-9/_-]+$ ]]
cd "$root"
exec 9>deploy.lock
flock -x 9
archive="$root/incoming/$incoming/site.tar.gz"
printf '%s  %s\n' "$digest" "$archive" | sha256sum --check --status
mkdir -p releases
destination="$root/releases/$release"
if test -e "$destination"; then
  test "$(cat "$destination/.artifact-sha256")" = "$digest"
else
  temporary=$(mktemp -d "$root/releases/.pending.XXXXXX")
  trap 'test -z "${temporary:-}" || rm -rf -- "$temporary"' EXIT
  tar -xzf "$archive" --no-same-owner --no-same-permissions -C "$temporary"
  test -s "$temporary/pt/index.html"
  test -s "$temporary/en/index.html"
  printf '%s\n' "$digest" > "$temporary/.artifact-sha256"
  find "$temporary" -type d -exec chmod 755 {} +
  find "$temporary" -type f -exec chmod 644 {} +
  mv "$temporary" "$destination"
  temporary=''
fi

previous=$(readlink current || true)
ln -s "releases/$release" ".current-$incoming"
mv -Tf ".current-$incoming" current
if ! curl --fail --silent --show-error --retry 2 --max-time 15 --connect-to 147.15.57.137:443:127.0.0.1:443 https://147.15.57.137/pt/ >/dev/null ||
   ! curl --fail --silent --show-error --retry 2 --max-time 15 --connect-to 147.15.57.137:443:127.0.0.1:443 https://147.15.57.137/en/ >/dev/null ||
   ! curl --fail --silent --show-error --max-time 15 --connect-to hiel.dev:443:127.0.0.1:443 https://hiel.dev/pt/ >/dev/null ||
   ! curl --fail --silent --show-error --max-time 15 --connect-to hiel.dev:443:127.0.0.1:443 https://hiel.dev/en/ >/dev/null; then
  if test -n "$previous"; then
    ln -s "$previous" ".rollback-$incoming"
    mv -Tf ".rollback-$incoming" current
  else
    rm -f current
  fi
  echo 'Health check failed; previous release restored (or first release unpublished).' >&2
  exit 1
fi
printf 'Published %s\n' "$release"
# Retain previous releases and incoming artifacts for an explicit retention policy.
