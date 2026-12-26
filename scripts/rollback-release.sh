#!/usr/bin/env bash
# Rollback is another validated deployment of a known image/revision.
set -euo pipefail
exec sudo -n /usr/local/lib/project-cv/deploy-image.sh "${1:?image digest required}" "${2:?version required}" "${3:?revision required}"
