# B-COOP-T13 — co-op live delta drops the feeling week stamp (LIVE law-6 fault) + kopts harness family

PRIORITY #1 CHECK: brief b-coop-t13.md (MAIN 225 GO) | b-rv-21.md (emo.4 bisect = LIVE family) + b-coop-t11.md (harness note) | main ee092cd1 jcoophl.js:30/59 (HL.diff NOADD), jcoopone.js:91 CW.emoHost, coop/worker/src/merge.js:15 | review/* none for T13 | claims: B-COOP-T13 (this seat, session_01N1tNP5VekTjbYpfNmGJy9U, depth 8, START_CTX ~3 %)

Branch **review/b-coop-t13** off LIVE ee092cd1 (no push to main, no PR):
- bc56fd05 fix (jcoophl.js, jcoopone.js) + family scan + kopts harness family (30 tests) + harness scan
- a29390a3 coop-emo-seat: the guest's act renders like a real tap + act-time seat diagnostic (test-only)
- 7c25a451 build_site (index.html + sw.js)

## Root cause (proved)
Probe at «start» (failing run, LIVE): host R#1.emo = {k:tutin, v:22, why:…, w:3}, guest = same k / v / why but **w:0**; room base = {k:ghen, v:16, w:0}.
The host's live world delta (jcoophl `HL.diff`, room level < 3) walks into every record and keeps EVERY number except the NOADD list for
the week merge («a number moved by both seats is added»). `emo.w` (week stamp) is not in NOADD, so a NEW or STACKED feeling reached the guest
as {k, v, why, t, e, c} with the OLD w. Same for the HOST_ONLY world keys (S.cm Thái hậu / Hoàng hậu mood lv stayed old on the guest).
These values are taken from the host only at the merge (guest toCanon puts the room base back: HOST_ONLY in jcoopworld toCanon, EMO_G via
CW.emoHost), so the guest never moves them and a number in them can never be counted twice.

## Fix (jcoophl.js + jcoopone.js, client only)
- HL.diff: a value the merge takes from the host only is sent WHOLE, numbers included: every world person's feeling group EMO_G
  (emo, mk, emoH, mck) at exactly emoHost's positions (R[id], R[id].staff[sid], R[id].kids, S.emp, S.thO, S.court[c], S.men[i]; `HL.emoAt`)
  and every HOST_ONLY world key. Every other number still waits for the merge (unchanged). «__» module stamps still never travel.
- jcoopone exports the ONE feeling list `CW.emoG = EMO_G` (jcoophl reads it, no second copy).
- merge.js / Worker untouched (no deploy needed): its m3 already gets the host's value (guest copy = base).
- Solo untouched: HL runs only when CW.on (co-op), level < 3.

## Family scan (law 11) — `node dev/test/coop-t13-stamp-scan.js` (solo page, REAL HL.diff / canon; guest apply re-implemented as jcoophl apply)
Moves made as the host: a NEW feeling on 3 world persons a week later (new k + new w), STACKED feelings (same k: v and w move), a servant
(staff), the Emperor, the Thái hậu, a court lady, the cause sweep (mkSync), then 2 more weeks. FAIL when any host-only value differs on the guest.
| value family | LIVE ee092cd1 | fix |
|---|---|---|
| R[id].emo new feeling (w stamp) | FAIL ×3 (w 2 vs 5) | same |
| R[id].emo stacked feeling (w stamp) | FAIL ×2 | same |
| staff / Emperor / Thái hậu / court feeling groups | same in this run (record was new → sent whole) | same |
| S.cm (HOST_ONLY: Thái hậu mood lv) | FAIL (lv 1 vs 2) | same |
| result | **FAIL 6** (×2 runs: FAIL 1 / FAIL 6 — the w case needs a base feeling) | **PASS 0** (×3) |
Other numbers left for the merge (amounts): reported as info only.

## coop-emo-seat — twinned, alternating fix / LIVE ee092cd1 (deployed Worker, 2 pairs at a time), 2 sets × 10
| signature | fix (20 runs) | LIVE (20 runs) |
|---|---|---|
| **T13 «start» R.n.emo.4 stale week stamp (host 3 / guest 0)** | **0** | **9** |
| «start» live compare before the host's delta landed (whole emo missing / date 1/3/0/0 vs 1/3/0/1) | 2 | 3 |
| «merged week 1: her act's feeling» n 0 / q 0 (set 1 only, before a29390a3) | 2 | 1 |
| «week 3 merged on both» stall (servant guest) | 2 (set 2) | 0 |
| PASS 25/25 | set 1 8/10 · set 2 7/10 | set 1 4/10 · set 2 5/10 |
NOT green ×10: the reds left on the fix are other families, all also on LIVE (below). Logs (container): /home/user/wt/t13out/tw, tw2, dg.

### Open families found (not T13; evidence for the next tickets)
1. **Act lost on a mid-week re-begin** (fixed test-side, a29390a3): the test's bare `runAct` had no render(), so the seat copy (snapSoon, 1 s after
   a render) never held her act; a re-begin (reconnect → snapLoad + CW.restore, guest trace «begin … snap local sv4 … restored 1.1») dropped it.
   4 diagnostic runs after the change: 4/4 PASS. Game note: a real act inside the 1 s window before a reconnect would still be lost (small).
2. **«start» compare race**: the test compares the LIVE views when no merged-week snapshot exists; the host's in-week change may not be relayed
   yet (HL.check runs on its triggers) → whole emo missing / date one step apart. Same on LIVE. Suggest: the test waits for the host's next
   `hl` send (COOPW.hl.stat.sent) / guest `applied` before comparing (test-side).
3. **Week stall on a servant (cung nữ) guest** (fix 2 / LIVE 0 in set 2; LIVE-equal family per b-rv-21): guest pend:true, sent:1, modal
   «Chương 2 khép lại» (only ✕) under the standing kfoc «Hầu hạ 2/2» panel (plaques «Đấm lưng, hầu chuyện», ✓); lib/coop-clear 4c keeps
   choosing an unpressed plaque (quota full, nothing changes) and never reaches the chapter modal → her week end never goes out. Needs a check
   whether a real player can see / close that modal under the panel (game UI) or only the bot is stuck (harness: tap the modal ✕ / the
   panel ✕ when «pct on n/n»). Dump: tw2/fix3b.log STUCK week 2.

## Ride-along (c) — kopts harness family (test-only)
coop-thin-c.js (and 29 more co-op tests) borrow coop-e2e's clear(), which chooses through `__koptGo` (installed by coop-e2e's page() only) →
«__koptGo is not defined». Each now installs `lib/kopts` on its context right after serve(ctx).
Scan `node dev/test/coop-kopts-harness-scan.js`: LIVE **FAIL** (30 borrowers without the install) → fix **PASS 34/34**.

## Other gates (fix tree)
one-core-guard PASS (inline 2328 = baseline, fails 0) · coop-one-world PASS · coop-t11-family-scan PASS · build_site OK (shell 2911981d250c).

## Laws
6 ✔ (one world: the guest reads the host's feeling stamps live) · 11 ✔ (whole family: every host-only value, scan + table; kopts 30 tests) ·
4 ✔ (no number) · 13 ✔ (reused emoHost positions, EMO_G, HOST_ONLY, lib/kopts) · no UI change (no kit part touched).

## Handover
Worker done; no rollover needed (ctx ~35 %). Worktrees: /home/user/wt/t13 (branch), /home/user/wt/t13live (LIVE ee092cd1, its coop-emo-seat.js
overwritten with the branch copy for twins — scratch only).
