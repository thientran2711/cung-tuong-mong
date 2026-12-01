#!/bin/bash
# Roll back C-WEIGHT-1: put the ORIGINAL bytes back at every changed key (from img/_backup/c-weight-1/).
# usage (from a checkout that has dev/site/cdn_sync.py + dev/site/manifest_guard.py):  bash c-weight-1-rollback.sh [--dry-run] [key-glob]
#   e.g. bash c-weight-1-rollback.sh --dry-run          # all 3332 files      bash c-weight-1-rollback.sh 'img/pl2/*'   # one family
set -e
HERE=$(cd "$(dirname "$0")" && pwd); TSV="$HERE/c-weight-1-files.tsv"
DRY=""; GLOB="*"; for a in "$@"; do [ "$a" = "--dry-run" ] && DRY=--dry-run || GLOB="$a"; done
T=$(mktemp -d); mkdir -p $T/dev/site; cp "$(git rev-parse --show-toplevel)"/dev/site/{cdn_sync.py,manifest_guard.py} $T/dev/site/
tail -n +2 "$TSV" | cut -f1 | while read k; do case "$k" in $GLOB) mkdir -p "$T/$(dirname $k)"; curl -sf -o "$T/$k" "https://ctm-img.victoria-tntt.workers.dev/img/_backup/c-weight-1/${k#img/}?rb=$RANDOM" || echo "MISSING BACKUP $k";; esac; done
cd $T && CLOUDFLARE_API_TOKEN=proxy-injected python3 dev/site/cdn_sync.py $DRY img
