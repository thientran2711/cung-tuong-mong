#!/bin/bash
# REPO-SLIM — the real run, ONLY inside the freeze window MAIN announces (owner OD 30/11 ~05:55Z: «rewrite in ONE freeze window»,
# ~14:40Z: «cứ việc dọn kho GitHub»). Every seat has stopped pushing; landers drained.
# usage: bash run_in_window.sh <work dir with >= 40 GB free> [--push]
#   without --push: steps 1–5 only (fresh backup + checks + filtered mirror), prints the push plan. With --push: also step 6.
# Needs: git-filter-repo on PATH (pip venv), python3, api.cloudflare.com via the session proxy. Scripts dir = this folder.
set -euo pipefail
W=$1; PUSH=${2:-}; D=$(cd "$(dirname "$0")" && pwd); TS=$(date -u +%Y-%m-%dT%H%MZ)
URL=https://github.com/thientran2711/cung-tuong-mong
mkdir -p "$W"; cd "$W"
echo "== 1. fresh full fetch of every branch + tag"
[ -d full.git ] || git clone --bare -q "$URL" full.git
git -C full.git fetch -q --prune origin '+refs/heads/*:refs/heads/*' '+refs/tags/*:refs/tags/*'
git -C full.git for-each-ref --format='%(objectname) %(refname)' > refs-before.txt; wc -l < refs-before.txt
echo "== 2. image blobs vs Cloudflare (must be MISSING 0)"
python3 -I "$D/cfcheck.py" "$D" full.git "$W/cf"
echo "== 3. fresh bundle -> ctm-img-archive git-backup/$TS -> download back + verify + clone test"
git -C full.git bundle create "$W/ctm-all.bundle" --all
SHA=$(sha256sum "$W/ctm-all.bundle" | cut -d' ' -f1)
python3 -I "$D/bundle_up.py" "$D" "$W/ctm-all.bundle" "git-backup/$TS" "$SHA"
rm -f "$W/ctm-all.bundle"
python3 -I "$D/bundle_restore.py" "$D" "git-backup/$TS" "$W/restored.bundle"
git -C full.git bundle verify -q "$W/restored.bundle"
rm -rf restored.git; git clone -q --mirror "$W/restored.bundle" restored.git
diff <(git -C restored.git for-each-ref --format='%(objectname) %(refname)') refs-before.txt && echo "restore refs == origin refs"
rm -rf restored.git "$W/restored.bundle"
echo "== 4. filtered mirror"
rm -rf slim.git; git clone -q --mirror full.git slim.git
sh "$D/slim_filter.sh" "$W/slim.git"
python3 -I "$D/cflib_put_file.py" "$D" "git-backup/$TS/commit-map.txt" slim.git/filter-repo/commit-map
echo "== 5. sizes"; du -sh full.git slim.git
git -C slim.git for-each-ref --format='%(objectname) %(refname)' > refs-after.txt; wc -l < refs-after.txt
[ "$PUSH" = "--push" ] || { echo "DRY: not pushed. Re-run with --push inside the freeze window."; exit 0; }
echo "== 6. force-push every branch + tag (batches of 300 refs; GitHub caps refs per push)"
git -C slim.git remote add gh "$URL" 2>/dev/null || true
git -C slim.git for-each-ref --format='+%(refname):%(refname)' refs/heads refs/tags | split -l 300 - "$W/refbatch."
for f in "$W"/refbatch.*; do
  for i in 1 2 3 4; do git -C slim.git push -q gh $(cat "$f") && break || sleep $((2**i)); done
done
git ls-remote "$URL" 'refs/heads/*' 'refs/tags/*' | awk '{print $1" "$2}' | sort -k2 > remote-after.txt
sort -k2 refs-after.txt | diff - remote-after.txt && echo "PUSHED: remote refs == slim refs"
