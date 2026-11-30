#!/bin/sh
# REPO-SLIM (owner OD 30/11 ~05:55Z + ~14:40Z): drop every image blob (png/jpg/jpeg/webp/gif/avif, any case) from ALL history,
# EXCEPT the 7 images main's tree serves from git (icons/*, dev/build/icon.webp). Pictures live on Cloudflare (ctm-img + ctm-img-archive).
# Usage: slim_filter.sh <bare mirror repo dir>   (needs git-filter-repo on PATH; runs ONLY on a throw-away mirror; never pushes)
set -eu
REPO="$1"
cd "$REPO"
git filter-repo --force --filename-callback '
import re
KEEP = {b"icons/apple-touch-icon.png", b"icons/favicon-48.png", b"icons/icon-192.png", b"icons/icon-512.png",
        b"icons/icon-maskable-192.png", b"icons/icon-maskable-512.png", b"dev/build/icon.webp"}
if filename in KEEP or not re.search(rb"\.(png|jpe?g|webp|gif|avif)$", filename, re.I):
    return filename
return None
'
git reflog expire --expire=now --all
# (gc --aggressive was OOM-killed in the dry run: bounded repack instead)
git -c pack.threads=2 -c pack.windowMemory=256m repack -a -d -f -q
git prune --expire=now
git count-objects -vH
