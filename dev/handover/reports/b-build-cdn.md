# B-BUILD-CDN report — review/b-build-cdn 411722f9 (off LIVE ee092cd1)
PRIORITY #1 CHECK: MAIN_STATUS 14:55Z order | main: no guard in build_site.sh (only assets.py exit on its own fetch) | review/*: cdn-kc-guard / cdn-pending-b are manifest-floor tooling, not build_site | claims: none before this.

## Change (tool/test only, no player code)
- dev/site/build_site.sh: CDN index now fetched to a temp file with an explicit `|| exit 1` (no reliance on `set -e`, which is off when a caller runs the script in an if / || / && context), then parsed; hard FAIL (exit 1, message "build_site.sh: FAIL: ...") when: curl fails; index is not valid JSON; index lists zero `img/*.json` manifests; manifest.webmanifest / assets.json missing.
- dev/test/build-cdn-fail.sh: fake local CDN, 5 cases (refused, 404, garbled, no-manifest, good). New script 5/5 PASS; OLD script FAILS case `nomanifest` (rc 0, sw.js built without manifests = the silent drop).

## Happy path (real CDN)
Rebuild with the new script vs a rebuild with ee092cd1's script: sw.js and assets.json byte-identical; index.html differs only in the CTM_BI stamp line. (sw.js already lists the CDN manifests on this run, i.e. the live ee092cd1 sw.js is the one that lacks them — a rebuild fixes it.)

## Family scan (silent-curl / empty-fallback in the build)
| Where | Before | After |
|---|---|---|
| build_site.sh L23 curl|python IMGJ | failure/empty index → manifests dropped from PRE when set -e off; zero-manifest index → silent rc 0 | hard FAIL (4 conditions above) |
| build_site.sh L22/24 `ls ... || true` (SHELLF) | missing manifest.webmanifest/assets.json silently omitted from V + PRE | CDN branch: hard FAIL if either missing; audio/*.json optional by design (none in repo today) — kept |
| assets.py CDN fetch (5 tries) | already sys.exit on failure | unchanged (already hard) |
| build_site.sh L32 buildinfo `|| echo skipped` | build line stays empty, only a stderr note | kept on purpose (comment: written after V, never changes shell hash); NOT a manifest/sw.js drop |
| build_site.sh L8/L6 checks | already hard (set -e) | unchanged |
| assemble.py / others | no curl | n/a |

## Residual / info
- Why LIVE's sw.js lacked the manifests is not proven (case garbled/refused exit non-zero even on the old script via assets.py); likely a caller context with set -e off or a zero-manifest index at that moment. The new checks cover both.
- Rebuild of LIVE to restore manifests in sw.js is a separate (built-only) step for Foreman B.

~100% xong / 0% chơi được (tool-only).
