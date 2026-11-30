# REPO-SLIM — backup + dry run of the image-history rewrite (worker of MAIN CHÍNH 216, 30/11 ~14:30Z)

PRIORITY #1 CHECK: OD L267 + 30/11 ~05:42Z (HOLD) → ~05:55Z (conditional CONSENT: upload missing, full backup + verified restore, rewrite in ONE freeze window) → ~14:40Z («cứ việc dọn kho GitHub» = GO) | report dev/handover/reports/img-cdn-check.md (43 750 blobs on CF: ctm-img + private ctm-img-archive) | MAIN_STATUS 30/11 06:00Z | claims none.
START_CTX ≈ 3 % (estimate; get_session reads 0). Finished at ≈ 9 %. No handover needed.

**NOTHING was pushed or force-pushed. No ref on GitHub changed. Nothing deleted on Cloudflare.** Status: **READY — waiting for MAIN's freeze window.**

## (1) Every history image on Cloudflare — re-checked
- Fresh bare clone of **all 3 693 refs** (3 670 review/*, main, archive/backup/hotfix/wip/chatgpt/claude…) at 14:31Z, pack 7.58 GiB.
- `git rev-list --objects --all` → **43 748 image blobs** (png/jpg/jpeg/webp/gif/avif, any case), 7 538.5 MB, MD5 of every blob.
  (43 750 in IMG-CDN-CHECK: 2 blobs left history since, via deleted branches.)
- Cloudflare listed now: `ctm-img` 59 152 objects / 39.05 GB (etag = MD5); `ctm-img-archive` 440 objects / 6.39 GB.
- The 71 D tar packs were **downloaded again in full**: 71/71 whole-object etag OK, every one of the 38 918 members re-hashed.
- Match by content (MD5): **ctm-img 4 464 · archive B 368 · archive D packs 38 916 → MISSING 0.** Nothing needed uploading.

## (2) Backup — full bundle, off-repo, restore tested
- `git bundle create --all` on the full clone (3 693 refs, ref list kept: `refs-at-backup.txt` in the archive is the same as the bundle).
- **sha256 `3e2f4d08deb3bf907872062ac01c083ecb860c50bed4cab8ba1cfb3924faa44d`**, 8 122 254 542 bytes.
- Stored in private R2 bucket **`ctm-img-archive`** under **`git-backup/2026-11-30T1437Z/`**: `part-0000 … part-0086` (90 MiB each; each
  PUT's etag = local MD5) + `manifest.json` (sha256, sizes, part MD5s, restore recipe).
- Restore test: all 87 parts downloaded back (`bundle_restore.py`) → sha256 **MATCH** → `git bundle verify` **okay** →
  `git clone --mirror` from the bundle → its 3 693 refs **identical** (sha by sha) to origin at backup time; main = 6d7126ea.
- The bundle is the state at 14:37Z. Seats keep pushing until the window, so `run_in_window.sh` takes a **fresh** bundle (new prefix
  `git-backup/<time>/`) inside the window, again with download + verify + clone + ref diff, before anything is rewritten.

## (3) Dry run (scratch mirror only)
- Tool: git-filter-repo a40bce548d2c (pip, in a scratch venv). Rule: drop every path ending .png/.jpg/.jpeg/.webp/.gif/.avif (any case)
  in every commit of every ref, **except the 7 images main's tree serves from git**: `icons/{apple-touch-icon,favicon-48,icon-192,
  icon-512,icon-maskable-192,icon-maskable-512}.png`, `dev/build/icon.webp` (their old versions stay too: 27 blobs, < 3 MB).
- Rewrite: 44 500 commits in 33 s; repack 13 min (`gc --aggressive` was OOM-killed on this 15 GB box → script uses a bounded
  `repack -a -d -f` with 2 threads / 256 MB window).

| | before | after |
|---|---:|---:|
| pack (all 3 693 refs) | **7.58 GiB** | **708 MiB** (−91 %) |
| objects | 382 856 | 335 551 |
| image blobs in history | 43 748 | 27 (the 7 kept icon paths) |
| GitHub `size` (API) | 7 969 478 KB | (after push + GitHub GC) |
| refs | 3 693 | 3 693 (same names, new commit SHAs) |

- **main after the filter has the SAME tree as main now** (tree `fef59198…` both sides; commit 6d7126ea → 7a9913bf): the game files
  are byte-identical; main's checkout is 154 MB with 0 files under img/.
- Game from the filtered main: `node dev/tools/quickcheck.js <filtered main> <its index.html> --net --runs 1` → **QUICKCHECK PASS**
  (Fold open 3 041 ms 0 errors · old save sổ 3 loads + plays a buổi, 0 errors · iPad perf render 428/343, tab 637/645, buổi 2448/2774,
  tasks>200 70/95). Extra smoke (`cdnsmoke.js`, scratch): **Fold 755x1000: 0 pageerror, 622 CDN images 200, 0 failed, 0 local;
  iPad 1180x820: 0 pageerror, 645 CDN images 200, 0 failed** — every picture comes from Cloudflare.

## Scripts — dev/tools/repo-slim/
- `run_in_window.sh <work dir ≥40 GB free> [--push]` — the whole run: (1) fresh full fetch of every branch+tag; (2) `cfcheck.py`
  (every image blob vs CF, uploads any missing as `E/<path>~<sha12><ext>` to ctm-img-archive and re-checks; must print MISSING 0);
  (3) fresh bundle → archive → download back → verify → clone → ref diff; (4) `slim_filter.sh` on a mirror copy + commit-map
  (old→new SHA) uploaded next to the bundle; (5) sizes. Without `--push` it stops there. With `--push`: (6) force-push every
  branch+tag in batches of 300 refs (4 retries), then `ls-remote` must equal the filtered refs.
- `slim_filter.sh` (the filter), `cfcheck.py`, `gitimgs.py`, `packcheck.py` (full re-download check of D packs), `bundle_up.py`,
  `bundle_restore.py`, `cflib.py` (CF R2 calls via dev/site/cdn_sync.py's paced `req`), `cflib_put_file.py`.
- Window length estimate (this box): fetch ~6 min · CF check ~2 min · bundle+upload+restore+clone ~15 min · filter+repack ~15 min ·
  push ~10 min → **plan ~50–60 min freeze.**

## For MAIN — what the rewrite changes (decide the window with this)
1. **Every commit SHA changes on every branch.** LIVE/ROLLBACK SHAs, review/* heads and SHAs written in docs become old SHAs;
   `git-backup/<time>/commit-map.txt` maps old → new. Any push made after the fresh bundle and before the force-push would be LOST
   from GitHub (it is still in no bundle) → the freeze must hold from step 1 to step 6.
2. **Every seat re-clones** after the push (a pull/rebase would bring the old 7.6 GB history back). Unpushed local work: re-apply as
   a patch (`git format-patch`) on the new branch head.
3. **GitHub Pages** deploys from main; main's tree is unchanged, so the live game is unchanged.
4. **refs/pull/1–4** (4 open `chatgpt/*` PRs from 15/11) are read-only refs on GitHub and keep their old objects; GitHub's own
   storage/`size` shrinks only after its server GC (closing those PRs helps; a full purge needs GitHub Support). Clones of branches get
   the small history at once.
5. If anything goes wrong: restore = `bundle_restore.py` → `git clone --mirror` → force-push the old refs (same batch loop).

## State of this worker
Stopped after step (4) of the brief: sent «REPO-SLIM READY» to MAIN 216; no force-push. Scratch (bare clone, filtered mirror) lives
only in this container and is not needed by the window run (it fetches fresh).
