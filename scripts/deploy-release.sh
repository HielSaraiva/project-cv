#!/usr/bin/env bash
# Root-owned deployment helper, installed by the infrastructure operator.
set -euo pipefail
image=${1:?GHCR image digest required}
version=${2:?version required}
revision=${3:?commit required}
[[ "$image" =~ ^ghcr\.io/hielsaraiva/project-cv@sha256:[a-f0-9]{64}$ ]]
[[ "$version" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]
[[ "$revision" =~ ^[a-f0-9]{40}$ ]]
test "$(id -u)" = 0
root=/projects/project-cv
cd "$root"
exec 9>deploy.lock
flock -x 9
# All executable/configuration paths are operator-owned, never uploaded by CI.
compose="$root/infra/compose.image.yaml"
archive="$root/deploy-history/$(date +%Y%m%dT%H%M%S)-$$"
mkdir -p "$archive"
cp infra/compose.yaml "$archive/compose.yaml"
if test -f .env; then cp .env "$archive/env"; fi
printf 'IMAGE=%s\nVERSION=%s\nREVISION=%s\n' "$image" "$version" "$revision" > "$archive/candidate.env"
chmod 600 "$archive/candidate.env"
docker compose --env-file "$archive/candidate.env" -f "$compose" config --quiet
# Public GHCR package: no registry credential is persisted on the VPS.
docker compose --env-file "$archive/candidate.env" -f "$compose" pull nginx
actual=$(docker image inspect "$image" --format '{{index .Config.Labels "org.opencontainers.image.revision"}}')
test "$actual" = "$revision" || { echo 'Image revision mismatch' >&2; exit 1; }
docker run --rm --entrypoint nginx -v "$root/infra/nginx/image.conf:/etc/nginx/conf.d/default.conf:ro" -v /etc/letsencrypt:/etc/letsencrypt:ro -v "$root/tls:/etc/nginx/project-tls:ro" "$image" -t
promoted=false
restore() {
  local status=$?
  trap - ERR
  if $promoted; then
    cp "$archive/compose.yaml" infra/compose.yaml
    if test -f "$archive/env"; then cp "$archive/env" .env; else rm -f .env; fi
    if test -f .env; then
      docker compose --env-file .env -f infra/compose.yaml up -d nginx
    else
      docker compose -f infra/compose.yaml up -d nginx
    fi
    echo "Release failed; restored configuration from $archive" >&2
  fi
  exit "$status"
}
trap restore ERR
promoted=true
install -m 600 "$archive/candidate.env" .env.next
mv .env.next .env
cp "$compose" infra/compose.yaml
docker compose --env-file .env -f infra/compose.yaml up -d nginx
for attempt in {1..20}; do
  state=$(docker inspect project-cv-nginx-1 --format '{{if .State.Health}}{{.State.Health.Status}}{{end}}')
  test "$state" != healthy || break
  sleep 2
done
test "$state" = healthy
for host in 147.15.57.137 hiel.dev www.hiel.dev; do
  options=()
  if test "$host" != 147.15.57.137 && test -s tls/origin-ca.pem; then options+=(--cacert "$root/tls/origin-ca.pem"); fi
  for locale in pt en; do
    curl --fail --silent --show-error --retry 2 --max-time 15 "${options[@]}" --connect-to "$host:443:127.0.0.1:443" "https://$host/$locale/" >/dev/null
  done
done
trap - ERR
printf 'Published %s %s (%s); previous state retained at %s\n' "$version" "$revision" "$image" "$archive"
