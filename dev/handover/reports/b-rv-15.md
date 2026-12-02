PRIORITY #1 CHECK: reports/b-rv-13.md HANDOVER (3acdeeeb) | FOREMAN_B_STATUS L1726 (B-QC-5 QC PASS d41c5b0b), L1729, L1733 (LB-1 lb1-45 6c72039e) | main e070cba6 → 6c72039e (MAIN 221 pushed lost-tap 13:15Z) | review/kit-lost-tap-reaim d41c5b0b, review/lb1-45 6c72039e, review/test-ksz-late-tap-reaim 787be39f, review/test-newlife-4 dd5c3e3d | claims: B-RV seat (Foreman B c3)
depth 4, START_CTX ~4 % (est.; get_session used_tokens 0); roll at ~44 %, ceiling 60 %.
# B-RV-15 — independent B reviewer (child of Foreman B c3 session_01N1tNP4Rk4uG4Eph1Z1Txmu; seat = session_01N1tNP5oUJ7ubwXR8Uwikic)
Setup: worktrees /home/user/wt/{rv15-lb45 (6c72039e), rv15-live (e070cba6), rv15-ho}; scratch /home/user/wt/rv15-out (never in git). Runs @file://, one browser test at a time.

## REVIEW 1 — K-LOST-TAP-REAIM restack review/lb1-45 6c72039e (= d41c5b0b on LIVE e070cba6, LB-1; B-QC-5 QC PASS on d41c5b0b)
KIT CHECK: reuses KIT §56.20 grace remap (jksize kszStaleSnap3/kszStaleMark3/pointerdown remap) — unchanged from B-RV-13 REVIEW 3; input only, no UI part / CSS. Laws 2/3 (the tier she taps is the tier played) ✔, 11 (one remap for every live frame) ✔, 9 ✔, 4 (no number) ✔.
| check | LIVE e070cba6 | lb1-45 6c72039e |
|---|---|---|
| FF of LIVE e070cba6 · files vs LIVE | — | FF ✔ · 5 files (jksize.js, KIT.md, ksz-lost-tap-reaim.js, index.html, sw.js) |
| source delta (3 source files, ±lines md5) vs d41c5b0b-vs-0f13127a | — | identical (jksize d6337af1, KIT d41d8cd9, test 5ad35308) → QC-5 + REVIEW 3 carry |
| ksz-lost-tap-reaim Fold + iPad | FAIL 4 (A plays Nặng for Vừa, C Nặng after scroll) | PASS 6/6 ✔ |
| ksz-late-tap (787be39f copy) both devices | lost 1 (iPad choice/3opt) | run 1 lost 2 (iPad choice/3opt 550, night/2opt 450) · run 2 lost 1 (choice/3opt) |
| ksz-late-tap iPad only ×2 more | lost 1 · lost 1 (choice/3opt each) | lost 0 · lost 0 |
LOOK (my shot, iPad night/2opt down 450 on 6c72039e): «Đêm nay» hand of 2 cards at the stage bottom, story box still empty (entry), no card selected = the same «tap during the hand's entry» fault as the LIVE choice/3opt row (B-RV-13 REVIEW 3 ticket), not a re-aim fault: the guard only skips the remap when the finger is on a LIVE option; an entry-time tap is lost on LIVE too. Totals: LIVE 3 lost / 3 iPad runs, branch 3 lost / 4 runs → no worse, timing-flaky either way.
### VERDICT: ★ PASS — LAND READY review/lb1-45 6c72039e (already pushed by MAIN 221 13:15Z = LIVE; this confirms it).
Answer to Foreman B (QC-5 «ksz-late-tap UNPROVEN (stale)»): QC-5 ran LIVE's OLD ksz-late-tap (14/14 «none» = stale). The 787be39f version reaches 144 rows and holds (B-RV-13 REVIEW 3 PASS, control proves its check). It does NOT need the newlife-chain tip: review/test-newlife-4 dd5c3e3d carries a byte-identical ksz-late-tap.js (diff empty) → whichever lands first, the other is a no-op for that file. Lost-tap does NOT make it green (LB-1's «fixes the ksz-late-tap lost 1» is wrong): it still exits 1 on the iPad hand-entry rows. TICKET (whole group, law 11) → keeper B-KIT-ROWS-22: a tap 450–550 ms after showModal on a kit card hand during its entry (choice/3opt AND night/2opt — every hand kind) is lost, LIVE and branch; prove with ksz-late-tap 787be39f iPad ×3 lost 0.

## REVIEW 2 — NEWLIFE tut-replay part: review/test-newlife-4b 3e81a310 (B-NEWLIFE-4 session_01N1tNP2W1F9mpbFxqgFAp9L; test-only; supersedes 849e5ab9)
Scope per Foreman B c6: tut-replay part only; word-clear-wit 31/35 (OD L2677 vs older test shape) = MAIN 221's call, not judged here (my one Fold run on the 849e5ab9 restack: 31/35, same as the author).
KIT CHECK: test-only, no UI / kit part. Laws: 3/6 by proxy (a test must reach its checks; the «Việc tháng» card is a real card the player taps — the game is right, the test was blind) · 11 (tutorial.js shares the same wait).
3e81a310 = FF of LIVE 90fafe4f ✔ · delta = dev/test/tut-replay.js + dev/test/tutorial.js only ✔ (dev/build diff empty).
| check (file://, @2, one at a time) | LIVE 90fafe4f (own tests) | 3e81a310 |
|---|---|---|
| tut-replay Fold 755x1000 | 0/2 (run 1 «replay did not start within 6s», run 2 «no replay button»; card «Việc tháng», btn «Nhận việc», busy) | **5/5** (×5 N=1), errs [] ✔ |
| tut-replay iPad 1180x820 | — | **5/5** (×5 N=1), errs [] ✔ |
| tutorial.js Fold ×2 / iPad ×2 | Fold: FAIL 1 «tour did not start» (q «Ngày thứ nhất — Nhập cung», busy) | **crash ×4: `TypeError: R.newLife is not a function` (tutorial.js:16)**, rc 1 |
Cause of the crash: tutorial.js in 4b was copied from the chain, where it calls lib/roulette `newLife` (added by 745b06fd «ONE new-life entry»). That lib change is NOT in 4b and LIVE's dev/test/lib/roulette.js has no newLife (grep 0) → the file cannot run on LIVE. The author's proof covered tut-replay only.
### VERDICT: FAIL (1) → B-NEWLIFE-4 (+ Foreman B c6) — tut-replay.js itself PASSES (5/5 + 5/5, LIVE 0/2).
1. tutorial.js crashes on LIVE (R.newLife missing). Fix ONE of: (a) drop tutorial.js from 4b (land the tut-replay fix alone; tutorial goes with the chain), or (b) carry lib/roulette newLife (745b06fd, + its callers' contract) in the same branch and prove tutorial Fold + iPad ×2 each with 0 FAIL / no crash. On r2 I re-run tut-replay ×5 both + tutorial (b) or a diff check (a).

## REVIEW 2 r2 — review/test-newlife-4b 9cdc0b29 (option a: tutorial.js dropped)
9cdc0b29 = FF of LIVE 90fafe4f ✔ · delta vs LIVE = dev/test/tut-replay.js only (+6/−2) ✔ · tut-replay.js byte-identical to 3e81a310 (git diff empty) → my REVIEW 2 runs carry: Fold 5/5, iPad 5/5, LIVE 0/2. tutorial.js = LIVE again (no crash risk added; its LIVE «tour did not start» stays open for the chain branch with lib/roulette newLife).
### VERDICT: ★ PASS — LAND READY review/test-newlife-4b 9cdc0b29 (test-only). Open for the chain: tutorial.js fixes + lib/roulette newLife; word-clear-wit 31/35 (MAIN 221).
