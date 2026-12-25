#!/usr/bin/env bash
set -euo pipefail
release=${1:?target release required}
[[ "$release" =~ ^sha-[a-f0-9]{40}$ ]]
test "$(id -u)" != 0
root=${2:-/projects/project-cv}
[[ "$root" =~ ^/(projects|var/www|srv)/[a-zA-Z0-9/_-]+$ ]]
cd "$root"
exec 9>deploy.lock
flock -x 9
test -s "releases/$release/pt/index.html"
test -s "releases/$release/en/index.html"
previous=$(readlink current || true)
temporary=".rollback-$$"
ln -s "releases/$release" "$temporary"
mv -Tf "$temporary" current
if ! curl --fail --silent --show-error --max-time 15 --connect-to 147.15.57.137:443:127.0.0.1:443 https://147.15.57.137/pt/ >/dev/null ||
   ! curl --fail --silent --show-error --max-time 15 --connect-to 147.15.57.137:443:127.0.0.1:443 https://147.15.57.137/en/ >/dev/null ||
   ! curl --fail --silent --show-error --max-time 15 --connect-to hiel.dev:443:127.0.0.1:443 https://hiel.dev/pt/ >/dev/null ||
   ! curl --fail --silent --show-error --max-time 15 --connect-to hiel.dev:443:127.0.0.1:443 https://hiel.dev/en/ >/dev/null; then
  if test -n "$previous"; then
    ln -s "$previous" "$temporary"
    mv -Tf "$temporary" current
  else
    rm -f current
  fi
  echo 'Rollback target failed its health check; original state restored.' >&2
  exit 1
fi
printf 'Restored %s\n' "$release"
