# B-RV-22 — independent review of review/b-coop-t13 7c25a451 (Foreman B reviewer seat)

PRIORITY #1 CHECK: brief b-rv-22.md (aa16c80a) | B-RV-21 HANDOVER (end of b-rv-21.md: method, twinning, co-op LIVE families) reused whole | worker report b-coop-t13.md | main/LIVE ee092cd1 jcoophl.js HL.diff, jcoopone.js EMO_G / CW.emoHost, jcoopworld.js HOST_ONLY toCanon:139/146, coop/worker/src/merge.js m3:43 | review/* none other for T13 | claims: B-RV-22 (this seat, session_01N1tNP51fFZjPgvRBoS5621, depth 8, START_CTX ~5 %).
KIT CHECK: no UI part touched (client co-op sync + tests only) — kit-std-scan not applicable.

## Verdict
**★ PASS REVIEW b-coop-t13 7c25a451** (FF of LIVE ee092cd1; Foreman B may carry it into the ONE B bundle with T12 per MAIN GO 09:55Z).

## Git
- 7c25a451 → a29390a3 → bc56fd05 → ee092cd1 (FF of LIVE). 37 files: jcoophl.js, jcoopone.js, 33 tests (30 kopts one-liners + coop-emo-seat + 2 new scans), index.html, sw.js.
- **No coop/ (Worker / merge.js) change** (diff stat empty for coop/).
- Rebuild in the branch tree (`dev/site/build_site.sh`): index.html differs ONLY in the CTM_BI stamp line; sw.js byte-identical (shell 2911981d250c).
- Info (not T13): branch sw.js PRE now lists the CDN img/*.json manifests, LIVE ee092cd1's sw.js does not. build_site.sh builds them from `${IMG_BASE}img/_index.json` (curl); LIVE's build (LD-3 built-only restack) evidently ran with that curl failing — the failure is silent (no set -e). The branch restores the intended builder output. Suggest a ticket: build_site.sh must stop when the CDN index fetch fails.

## Code check (root cause + no double count)
- Root cause holds: old HL.diff walked into every record and skipped any number not in NOADD/HSET (`skip++`), so emo.w (week stamp) and HOST_ONLY numbers (S.cm lv) never travelled live; the guest kept the old stamp all week → «start» .R.n.emo.4 host 3 / guest 0, S.cm stale lv.
- Fix: `ho` flag = EMO_G key at an emoAt person position (R[id], R[id].staff/kids[x], S.emp, S.thO, S.court[c], S.men[i]) or a HOST_ONLY S key → numbers inside are sent. Positions checked against CW.emoHost (jcoopone:92-95): identical set. `__` stamps (__mkAt / __mkL in EMO_G) still never sent (key test before the number test).
- No double count on the guest: at level < 3 the guest's stateOn() is false (worldOn() false on seat b, thinW() false), so toCanon copies HOST_ONLY from the room base (jcoopworld:139) and CW.emoHost puts EMO_G back from the base (:146) → merge m3(base, host, base) = host. HL itself runs only when !lvl3 — the same condition, so no window where a live-sent number is also added. Solo untouched (live() needs CW.on).
- Real guest apply (jcoophl apply) reads "s" ops by path with toLive/mapMe — the scan's re-implemented apply matches it on S / R / id steps; the real path is covered by coop-emo-seat.
- Minor (nit, no FAIL): `CW.emoG||[...]` fallback is a second short copy of the list; jcoopone always sets CW.emoG when COOPW exists, so it is dead in practice.

## Family scan (law 11) — coop-t13-stamp-scan
| tree | run 1 | run 2 |
|---|---|---|
| LIVE ee092cd1 (scan copied untracked) | FAIL 6 | FAIL 6 |
| fix 7c25a451 | PASS 0 | PASS 0 |
coop-kopts-harness-scan: LIVE FAIL (34 borrowers, 30 without install) → fix PASS 34/34.

## coop-emo-seat — 10 twins, fix ‖ LIVE side by side (same branch test copied into LIVE; deployed Worker)
| signature | fix | LIVE |
|---|---|---|
| **T13 «start» R.n.emo.4 stale week stamp (3 \| 0)** | **0/10** | **4/10** (runs 2, 4, 8 ×3 persons, 10) |
| «start» compare race (number / whole emo not relayed yet: R.3.suc 76\|80; R.3.emo k chuyentam\|binh) — LIVE family 2 | 0 | 2 |
| week stall on a servant seat (host: modal «Việc chủ sai» open, 60 s of clear() never answers; cascades to 5 fails) — LIVE family 3 (B-RV-21: stalls on LIVE too) | 1 (run 3) | 0 |
| PASS 25/25 | **9/10** | 4/10 |
The one red on the fix is the servant-seat stall: UI / harness, no world-sync read involved (host is stuck before its week end; pend:true sent:0); named LIVE family, ticket below.

## Other gates (fix tree)
coop-e2e ×2: 143 ok / 0 FAIL both (LIVE twins ×2: 143 / 0) · one-core-guard PASS · coop-one-world PASS · coop-t11-family-scan PASS.

## Tests do not self-heal a game fault
- a29390a3: `render()` after runAct + 1.5 s wait = what a real tap does (the act handler ends in render → snapSoon 1 s). Not masking T13 (the T13 read is the «start» compare, before it). Residual (a), real but small: an act inside the 1 s before a reconnect is lost — ticket below.
- kopts install: lib/kopts is the test-side choice reader only (__kopt* helpers); no game code touched.

## Laws
4 ✔ no number typed · 6 ✔ one world (guest reads the host's stamps live) · 11 ✔ whole family (every EMO_G position + every HOST_ONLY key; kopts 30 tests) · 13 ✔ reuses EMO_G / emoHost / HOST_ONLY / lib/kopts · 1/2/3/7/9/10/12 not touched (no UI, no wording).

## Tickets (text for Foreman B; numbers are proposals, Foreman assigns)
- **proposed T14 (residual b) — co-op week stall on a servant seat.** Two sightings: (1) b-coop-t13 tw2/fix3b: guest servant, modal «Chương 2 khép lại» (only ✕) under the standing kfoc «Hầu hạ 2/2» panel; lib/coop-clear 4c keeps choosing a spent plaque (quota full, nothing changes) and never reaches the chapter modal → her week end never goes out. (2) B-RV-22 tw/fix-3: host servant, modal «Việc chủ sai» (Từ chối / Giúp hết lòng / Để sau!) stays open 60 s through clear() → host pend:true sent:0, both «Chờ hảo hữu…». Ask: (i) game UI — can a real player SEE and close a modal that opens under a standing kfoc panel (z-order / focus; law 12 Fold + iPad shots)? If not → game fault, kit owner (kpanel/modal stacking). (ii) harness — coop-clear must not re-pick a plaque that changes nothing (quota n/n) and must answer the top modal first (✕ / «Để sau»). Fix both sides that fail; scan = run coop-emo-seat + coop-e2e with a forced servant life ×10.
- **proposed T15 (residual a, small)** — her act in the ~1 s before a reconnect is not in the seat copy (snapSoon after render), a re-begin drops it. Write the seat copy at once after an act that queued coopEmo, or on pagehide.
- **proposed T16 (test, family 2)** — coop-emo-seat «start» compares live views before the host's in-week delta is relayed; wait for COOPW.hl.stat.sent / guest applied before comparing.
- **Build (info)** — build_site.sh: CDN _index.json fetch failure is silent and drops the CDN manifests from sw.js PRE (seen on LIVE ee092cd1).

Logs (container-local): /home/user/wt/out/{scan-*,tw/*,e2e/*}.log. No screenshots taken (no UI change).
Handover: none needed (ctx well under the roll line).

---
# REVIEW 2 — review/b-build-cdn 411722f9 (off LIVE ee092cd1; MAIN 14:55Z order, tool-only unit for the T12+T13 bundle)
PRIORITY #1 CHECK: Foreman B order 15:47Z | worker report b-build-cdn.md (ab7b486d) | LIVE ee092cd1 dev/site/build_site.sh:22-24 | review/* none other | claims B-RV-22.
## Verdict: **★ PASS REVIEW b-build-cdn 411722f9** (FF of LIVE ee092cd1)
- Files: dev/site/build_site.sh (+7/−1), dev/test/build-cdn-fail.sh (new). No player code, no built file committed.
- build-cdn-fail.sh on 411722f9: refused / http404 / garbled / nomanifest / good = **5/5 PASS**. Same test with ee092cd1's build_site.sh: refused / 404 / garbled already rc 1 (set -e + python on empty input), **nomanifest rc 0 = FAIL** (the silent drop) → red on old, green on new.
- Happy path, real CDN, same tree: old script vs new script → sw.js identical, assets.json identical, index.html differs only in the CTM_BI line («411722f9+» vs «411722f9»: dirty-tree stamp). New sw.js lists the CDN manifests.
- Code: curl to a mktemp file with explicit `|| exit 1`, parse with its own `||` exit, empty IMGJ = exit 1, manifest.webmanifest / assets.json present check; trap EXIT only removes the temp file (no other trap in the script). Messages clear.
- Family scan complete: remaining `|| true` on SHELLF `ls` (audio/*.json optional — now guarded for the two required files), buildinfo `|| echo skipped` (after V, no shell hash effect) — both deliberate. Offline branch (CTM_IMG_BASE="") is an explicit opt-in mode, not a silent fallback; it is kept.
## Another path to the silent drop (worker's question) — evidence
- Every LIVE sw.js WITHOUT the CDN manifests is a D-lane commit whose message says **«rebuilt offline»**: f211ae95, dd05b9e7, ee092cd1; every B build in between (2b34ec06, 4185cda4, 3e9f5370, dc6041b6, 9cb5c947) has them. Yet those three sw.js carry IMG='https://ctm-img…/' (a CTM_IMG_BASE="" build would give IMG='').
- So the drop came from the D offline recipe: either a CDN base pointing at a stub/local index with no img/*.json (= case nomanifest, now hard FAIL) or a sw.js / index pieced together from an offline (CTM_IMG_BASE="") build and a CDN build (no script can catch a hand-carried file).
- Suggested follow-up (not a FAIL): a gate on the BUILT file — when sw.js IMG is non-empty its PRE must hold IMG+img/*.json (cheap grep, run in the carry / train check) — and tell Foreman D that an offline build's index.html / sw.js / assets.json are never committed (d-data-cd already says «restored before commit»).

---
# REVIEW 3 — review/kit-topbar-fit-r5 ef0b0b7e (T12; one commit on LIVE ee092cd1: jnotice.js + build)
PRIORITY #1 CHECK: Foreman B order 15:55Z | worker report b-kit-pk.md SEAT 10 (2b557293) | B-RV-21 REVIEW 3 (r4 52a373f7) | LIVE ee092cd1 jnotice.js boxPaint / boxWatch / boxLate | claims B-RV-22.
KIT CHECK: reuses the KIT §42.2 «!» box (kitNotice / boxPaint) only; `REPORT_ONLY=1 node dev/test/kit-std-scan.js dev/index.html` → KIT-STD-SCAN PASS. No new chip / row / frame / CSS.
## Verdict: **★ PASS REVIEW kit-topbar-fit-r5 ef0b0b7e** (FF of LIVE ee092cd1)
## Code
- r4 kept: no ResizeObserver; keep-tolerance + r3 signature inside boxPaint1 untouched; fonts loadingdone + resize paths unchanged.
- Structural sync kept: paintR paints at once when «box needed» ≠ «box attached to header.hud» (make / remove / re-attach); else boxWant=1 + the r4 frame-late rAF. A rAF asked inside a task runs before that frame is drawn → no stale spot on screen, except a redraw from inside a frame callback (jlag2 __rdefer) = 1 frame late, same as r4's late path (stated in code; not new).
- Observer counts only real changes: first oldValue per element+attribute vs getAttribute now (attributeOldValue on; filter class / hidden / style); childList as before; the box's own nodes skipped. `load` capture on the bar for late pictures. boxPaint clears boxWant + takeRecords() right after the read (records before = covered by the read, after = its own writes).
- When the bar is hidden (hudEl null but header.hud present) a render with no box still paints each time (same as r4: perf only, no fault).
## Runs
- topbar-box-gap full 3 devices (Fold 755x1000 / iPad 1180x820 / cover 412x1058; 88 cases × font held + landed): r5 **6/7 PASS**; LIVE ee092cd1 twins 3/4. The one r5 red: 412x1058 font held, 1 case «hoa đào bay» 0 px to #kstrow. LIVE red (twin run 6): 412x1058 font held 14 + landed 2 under (0 px to svg). → same family on LIVE (cover-412 late re-lay, flaky), not new; Fold + iPad always 0 under (min Fold 12, iPad 12.7–13.5 px).
- boxPaint spot-check (my own harness: patched copy of both built index.html timing the paint body; iPad 1180x820, CPU ×4, boot life + sticky notice + 8 renders + 3 endTurn; 6 alternating): r5 calls 43 / 41 / 52 / 43 / 55 / 47, ms 79 / 49 / 66 / 52 / 76 / 103 · LIVE calls 71 / 79 / 77 / 84 / 77 / 93, ms 116 / 214 / 118 / 100 / 104 / 153 → medians r5 45 calls / 71 ms vs LIVE 78 / 117 (−42 % calls, −39 % ms): the claimed −25 % / −32 % holds in direction (scenario differs). Box present at the end on both, 0 page errors.
- one-core-guard PASS.
## Laws
9/10 ✔ (kit box only, size-neutral) · 11 ✔ (every paint path of the box: render, observer, rAF, fonts, resize) · 12 ✔ Fold + iPad first, both 0 under · 4 ✔ no number.
## Ticket text (proposed): cover 412x1058 topbar box stale after a late bar re-lay (LIVE family): topbar-box-gap font held, 1–16 cases at 0 px (to svg / #kstrow) in ~1 of 4–7 runs on LIVE and r5; find the write that re-lays the k3 bar on cover with no observed DOM change (characterData not observed? a CSS-only change?).

## HANDOVER (04/12 ~17:00Z) — B-RV-22 seat done (3 reviews, all PASS). START_CTX ~5 %, now well under the roll line; no successor needed unless Foreman B opens one.
Worktrees (container-local, scratch): /home/user/wt/{fix,live,cdn,r5,ho}; logs /home/user/wt/out/. Method reused from B-RV-21 (twins vs LIVE; branch-only tests copied untracked into the LIVE tree, removed after).
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line. (As a WORKER/REVIEWER: you do not open your own child; write the handover in your report and tell Foreman B.) This seat: depth 8.
SLEEP = STANDBY PASTE BLOCK (owner 18/11 ~07:45Z): when the owner says she is going to sleep, your SAME reply gives her, unasked, this paste block: "You are FOREMAN B ROOT STANDBY (depth 0) of Cung Tường Mộng. Read dev/handover/TAKEOVER_FOREMAN_STANDBY.md on branch claude/cung-tuong-mong-handover-hj0h8w with <X> = B and follow ONLY the STANDBY FIRST part until your line sends TAKE OVER NOW." Register the standby id in FOREMAN_B_STATUS. Every takeover prompt copies this line.
