# B-RV-19 — Foreman B reviewer (session_01N1tNP6bitsy129A7e6oCiJ)
PRIORITY #1 CHECK: queue from B-RV-18 + B-RV-15 handovers (reports/b-rv-18.md END, b-rv-15.md END) | claims B-RV-19 | Foreman B ROOT 6 session_01N1tNP6XEGtSRKfyVTNMFX6.
Start 12/03/2026 ~15:20Z; depth 1; START_CTX ~4 % of 1M window → roll at ~44 %, ceiling 60 %.

## CARRY CHECK 1 (~16:05Z) — lb1-train-3 e8464957 (81+85+83 on LIVE 8424b65f)
PRIORITY #1 CHECK: Foreman B order (queue 3) + STATUS «LB-1 TRAIN lb1-train-3» | review/lb1-train-2 fc718335 (QC-5 PASS on 6d5babcd) | claims B-RV-19.
- FF of 8424b65f ✔ · removed files 0 ✔ · same 48 changed files as train-2 over 6d5babcd ✔.
- Per-file sorted +/- line delta (excl. index.html / sw.js): train-3 vs 8424b65f == train-2 vs 6d5babcd for ALL files (0 differ) ✔ (LIVE moved only jbal.js among them; its own lines kept).
- Per-unit: union of the 3 reviewed unit deltas over their base 052e8a4f (81 = af2eab3e, 85 = ada49018, 83 = 60dace3e) == train delta per file ✔; files touched by 2+ units: assemble.py, jksize.js, jpdlg.js, KIT.md (3) → all lines of every unit present, nothing extra ✔; dev/test/lib/pend-open.js added identically by 81 and 83 (md5 00b5ca7085) → one copy ✔.
- The ONLY source union = commit 9636edf5 jksize.js KIT_SIZE: + tagCrown:8 (83) beside infoMin:210 (81); both keys in the train delta once each; built index.html carries both ✔.
### VERDICT: ★ CARRY PASS e8464957 (content = reviewed units). Land still waits: SIZE OK from B-KEEPER-28 (81 / 83 are UI units → «RV PASS pending SIZE OK») + Foreman B's perf ruling (QC-2b SET 3).

## REVIEW 1 — coop-e2e-feelgroup b690c2a8 (TEST ONLY; one commit on 409dcdea = coop seed-3 stack on LIVE 3046dde8 line; B-COOP-N14-3, RV-15 REVIEW 7 emoH ticket)
PRIORITY #1 CHECK: RV-15 REVIEW 7 (reports/b-rv-15.md) + STATUS L2223/L2224 | origin/main jcoopone.js L56-68 (EMO_G, rule (2) host-only in the week merge) | claims B-RV-19.
KIT CHECK: n/a (dev/test/coop-e2e.js only, 0 player bytes).
Change: the «same world» gate's in-week excuse moved(k) now also excuses a FEELING-GROUP path (/\.(emo|emoH|mck|mk)(\.|$)/) and an empty container leaf ('{}' / '[]'), ONLY when (a) the value was EQUAL on both seats at the merged week AND (b) the HOST alone moved it after the merge. A new info line names them.
SELF-HEAL JUDGEMENT (law: a test must never self-heal a game fault): NOT a self-heal.
- The excuse matches the game's own contract, read in the code: origin/main jcoopone.js rule (2) «HOST-ONLY in the week merge: the guest's toCanon carries the group of every world person from the room base (COOPW.emoHost)» — EMO_G = emo, mk, emoH, mck (+ __mkAt / __mkL). The host's in-week feeling writes are NOT relayed live by design; they reach the guest at the next merge.
- Still strict: a feeling path that differs AT the merge (both seats' merge snapshots) still gates; a guest-only move of a non-number still gates through the old rule; a path the host moved that is NOT in the feeling group still gates unless a number / empty container. A merge that fails to carry the host's feeling makes the next merge snapshot differ → gates.
- Pre-existing broader filter FEEL (/\.(mk\.\d+|emo)(\.|$)/, «other family», L246) is NOT part of this unit; noted only.
Run (my box, built b690c2a8, live Worker): coop-e2e 143 ok / 0 FAIL, exit 0; same world after week 1 / 2 / 3 + rejoin ok; the new excuse did not fire in this run (the split is 3/10; the author's A/B ×10 interleaved on 409dcdea: split 3/10 → 0/10).
Laws: 6 (real world: the gate still proves one world at every merge) ✔ · 11 (one rule for the whole feeling group, not one key) ✔ · 4 n/a · UI laws n/a.
### VERDICT: ★ RV PASS b690c2a8 (test-only; no SIZE OK needed — 0 UI bytes). Lands with its coop stack line (409dcdea); LB-1 restacks on LIVE 8424b65f → I carry-check.

## CARRY CHECK 2 (~16:20Z) — lb1-train-3b e9ccd96a589 (= train-3 e8464957 + b690c2a8)
FF of e8464957 ✔ · diff vs e8464957 = dev/test/coop-e2e.js only (+8 / −4) ✔ · its +/- lines == b690c2a8's reviewed delta (REVIEW 1) byte for byte ✔ · built index.html / sw.js / dev/build unchanged ✔.
### VERDICT: ★ CARRY PASS e9ccd96a589 = CARRY CHECK 1 (train-3) + REVIEW 1 (feelgroup). Land waits QC-5 short gates + SIZE OK (KEEPER 28).

## REVIEW 2 — K-AUDIT1-XL review/kit-audit1-xl a9dd5641 (B-KIT-AUDIT-1; restack 3 on lb1-81 af2eab3e, LIVE 052e8a4f line; source = e6a3130b)
PRIORITY #1 CHECK: MAIN-AUDIT-1 row 10 + Foreman B c7 ruling 03/12 01:06Z (STATUS L2076) | reports/b-kit-audit-1.md | KIT §56.25, §107 | claims B-RV-19.
KIT CHECK: reuses kitFrameApplyLive3 / kszLivePick3_0 / kszTextStep3, KIT_SIZE.list (#82 KIT LIST RULE), .kb.kpkb kit rows, KIT §56.25 room, §107 --ktb, jend --kes-top / --kes-bot; no new part. KIT §56.25 END-scene line overwritten in place + «iPad TEXT STEP» line added (law 14) ✔. kit-std-scan (REPORT_ONLY, Fold + iPad): 23 rules, all 0, identical to base af2eab3e; page errors 0 / 0.
Code: (1) the end-scene room = area under the top bar (jend copies --ktb as --kes-ktb while the bar shows) minus crown / foot bands; EVERY end-scene frame size gets the same px max-height (no %) ✔ law 4 (KIT_SIZE room + measured vars). (2) iPad text step kszTextStep2v3 (XL only, kv2): kit row lists two pairs per line, then frame width from the measured room; each step kept only if the text scrolls less; every pick resets ✔. n22 test: + frame-bottom-inside-screen gate ✔.
| n22-endcard-fit (48 cards / device) | branch a9dd5641 (its test) | base af2eab3e (its own test) | base + BRANCH test (red proof) |
|---|---|---|---|
| Fold 755x1000 | 48/48 PASS | 48/48 PASS | 37/48 FAIL (frame bottom past 1000) |
| iPad 1180x820 | 48/48 PASS | 48/48 PASS | 42/48 FAIL («frame bottom 854/820») |
LOOK (my shots, scratch, deleted): iPad «Hiền tướng hậu cung» — base: frame runs past the bottom, «Chuyển kiếp» cut at 820; branch: whole frame inside, rows in two pairs, button clear ✔. Fold same card — base: frame past 1000, button cut; branch: stacked frame with picture, inside the screen ✔. iPad «Liễu yếu gặp sương» (death, my own probe through the reveal) — inside the screen, button clear ✔.
Laws: 10 (never taller than the screen; layout fixes it, not the text) ✔ · 11 (every end-scene size + every kit row list) ✔ · 12 (Fold + iPad looked) ✔ · 4 ✔ · 9 / 14 ✔.
TICKETS (not this unit; same on base): (a) n22 test: dead cases are measured / shot while the ink reveal (KLIFE) still covers the screen — its «Tiếp theo» is outside #modal, the locator '#modal button' never presses it → the test should go through the reveal the player way. (b) Fold «Hồn lạc lãnh cung» max: in my probe run the info column still scrolls («Kéo xuống» cue on), base too (full run: PASS) → long-text residual of the Fold text step, intermittent by life text length. (c) a mourning silk ribbon effect crosses the card text for ~3 s on dead cards (base too) — design, FYI.
### VERDICT: ★ RV PASS pending SIZE OK a9dd5641 (UI unit: needs B-KEEPER-28 «SIZE OK»). Built on the LIVE 052e8a4f line → LB-1 restacks on the current LIVE / train; I carry-check (jksize.js overlaps train-3's KIT_SIZE union — check by 3-way).
