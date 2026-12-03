# D-SPY-EMPTY — HANDOVER (not started; seat past its roll line)
Seat D-N6-ROWS session_01964izEv5v8j9uLbTJUAiLj · Foreman D c5 session_01964izEhtBciGHUWyQGiF6W · order 03/12 06:21Z.
Context ~47 % (start ~4 % + 40 % roll line passed after D-N6-ROWS, D-N6-NITS, D-ODDS-JSS, D-WCW, D-WCW-36) → per ROLLOVER the seat does NOT start a new unit; the coordinator opens the successor.

## Order (verbatim, from Foreman D c5)
«TASK (law 3 + 6a + 11, whole family): on LIVE 052e8a4f, a «Dò la» / maid-spy WIN that finds NOTHING (no evidence really added) must not print «chứng cứ +1» or any evidence gain — the after-text names only what truly changed (law 3), proof must truly exist (law 6a). Scan EVERY spy/dò la/nghe lén/maid-spy/scout path (player + NPC, two-way law 1) for text claiming evidence that was not added; fix the family; remove the dead j78:136 wrapper (or fold its «bị phát hiện» rel/oan add-on into spyActF if it is the only place that effect lives — check it is truly dead first, keep any live effect). Numbers only from BAL (law 4). Text only, no UI/kit/size change (if you touch any frame → stop, need B «SIZE OK»). Deliver: branch review/d-spy-empty on LIVE, scan script + before/after table, test with mutation proof, report dev/handover/reports/d-spy-empty.md, then «RV READY» line in FOREMAN_D_STATUS.md + send_message me.»
PRIORITY #1 CHECK (foreman's): OD none new (parked by RV-D-40, reports/d-bind-fix-rv40.md §37) | main j78.js:136 (dead ACT.spy.f wrapper, overwritten by jwhy.js:45 A0.f=spyActF) + «chứng cứ +1» texts j78/jwhy/jhouse (reports/one-core-dup3.md rows 101/116) | review/* svtouch-spylearn* (B, other topic) | claims none.

## Notes for the successor (from this seat's earlier work, not verified for this unit)
- Offline build + test recipe that works on D boxes: `CTM_IMG_BASE="" bash dev/site/build_site.sh` (root index.html; never commit it — `git checkout -- index.html sw.js assets.json` before commit), serve with `python3 -m http.server` from the worktree or load file://; Playwright route-abort non-localhost.
- A LIVE comparison build: second sparse worktree of origin/main, same build command; one-core-guard (`node dev/test/one-core-guard.js`) and oldsave-r1 (`.tmp/old.html` = LIVE dev/index.html) are cheap gates.
- Nothing pushed for this unit; no branch created.

## REPORT — D-SPY-EMPTY (session_01964izFMPvkb6uLVwqppmS1, 03/12)
PRIORITY #1 CHECK: OD none new (parked by RV-D-40, reports/d-bind-fix-rv40.md §37) | main 052e8a4f j78.js:136 dead ACT.spy.f wrapper (jwhy.js:45 A0.f=spyActF loads later: assemble order j78=129 < jwhy=230) + «chứng cứ +N» texts j78/jwhy/jhouse (one-core-dup3 rows 101/116) | review/* svtouch-spylearn* (B, other topic, not touched) | claims: this seat only (CLAIM moved by Foreman D c5).
KIT CHECK: text only — no frame, kit part, CSS or size touched (words added inside existing rows/chips only). START_CTX ≈ 4 %; finished well under the roll line.
Branch **review/d-spy-empty @ 93424ee5** on LIVE 052e8a4f (1 commit; index.html / sw.js / assets.json NOT committed).

### What was really wrong (runtime, LIVE build, forced rolls)
- Every spy WIN against a clean target already printed no gain at runtime (spyFind / j78maidSpy / overhear / spyk / NPC roads are gated on `n`). The false claims were:
  1. **After-texts printing a constant instead of what evA added** (deed cap): j14 «Chưởng sự tra xét cung nữ» printed «(chứng cứ +2)» while the cap let 1 in (probe on LIVE: shown +2, added 1); j10 a servant's friend's tale printed «chứng cứ +1» even when evA added 0; j22 the tai mắt pregnancy note printed «(chứng cứ +N)» unconditionally.
  2. **Before-texts promising the gain on every win** (law 3 before + 6a): the spy roads only add a piece when the target really did a wrong, but 13 previews said «chứng cứ +1» flat.
  3. **The lost «Dò la»** printed only «bị phát hiện» — no real number (law 3). Its rel/oán line lived ONLY in the dead j78:136 wrapper (checked: no other wrapper of ACT.spy.f; jwhy replaces the act after j78 loads, so the wrapper never ran). Folded into jwhy spyActF, now measured (affGot/oanGot around relAdd), e.g. «(Người của một vị Phi bắt gặp kẻ rình rập: nàng quý ngươi -8, oán ngươi +5.)» = oan 0→5 in the save; j78:136 deleted (comment left). NPC actor lines unchanged (the wrapper was player-only too).

### Before / after (dev/test/spy-empty-scan.py, family scan; LIVE FAIL 15 → 0)
| file:line | road | before | after |
|---|---|---|---|
| j14.js:105 | Chưởng sự tra xét cung nữ (finds a tai mắt) | AFTER prints «chứng cứ +searchEv» (constant) | prints the real `nE` from evA, nothing when 0 |
| j10.js:100 | a servant's friend tells (nghe bạn kể) | AFTER «chứng cứ +1» always (scan blind spot: an earlier `d>0` on the line; found by reading) | only when `nf>0`, prints `nf` |
| j22.js:106 | Tai mắt: pregnancy vs Kính sự phòng | AFTER note «(chứng cứ +N)» always | only when `nP>0`, real number |
| jwhy.js:48 spyActF | Dò la LOST | «bị phát hiện.» no numbers | + real thiện cảm / oán (player); j78:136 dead wrapper removed |
| j17.js:87 / jaudit.js:111 | AOUT.spy «thành» | chứng cứ +1 | chứng cứ +1 nếu tìm ra |
| jecon.js:214 | AOUT.spyk Tự đi dò la | nắm thêm một chứng cứ | … nếu tìm ra |
| j70.js:523 | Dò la card (cảnh báo) | Được: chứng cứ về X +1 | … nếu tìm ra |
| jhouse.js:38 | Sai đi dò la (household servant) | chứng cứ +1 · oán typed `pvOan(t,5)` / «oán ta +5» | … nếu tìm ra · oán = BAL.eff.j78.j78maidFail (law 4) |
| j2.js:234, 237 | cx2 Hỏi chuyện cũ / Sai đi dò la | chứng cứ +1 về một phi tần từng làm điều sai | …, nếu tìm ra |
| jagknow.js:264 | Nghe ngóng cho chủ (servant mode) | chủ nắm 1 chứng cứ | … nếu nàng từng làm điều sai (srvTellNow is cap-gated) |
| j42.js:268 | Lén báo tin (bought servant) | X nắm 1 chứng cứ của chủ | … nếu chủ từng làm điều sai |
| j42.js:387 | master's order «dò la» gain | chủ nắm 1 chứng cứ của X | … nếu tìm ra |
| jopic.js:585 | help row «Sai đi dò la» | chứng cứ +1 | … nếu tìm ra |
| jsgame.js:248 | mini-game Nghe lén line | chứng cứ +1 | … nếu nàng từng làm điều sai |
Already correct (GATED / COND, untouched): j78:121/123/124, jwhy:66/74/80, j9:178, j42:363, jptime:412, jagstaff:118/128, jagknow:237/267/268, jecon:203, jcoopworld:1369, jtruth spyFind. OTHER families caught by the wide net (bribe, plant, framer caught, jtsb, jstip, j4 case, jmen tryst seen, jagent harm-only) are listed in the scan as OTHER, not touched.

### Runtime test with mutation proof (dev/test/spy-empty.js, Fold 755x1000, seeded)
Forces every road to WIN against a CLEAN target (no deed): ACT.spy, ACT.spyk, doAct card, spyMaidRun trusted maid + household servant (real-time landing), j78maidSpy, overhear, spyListen, scout, NPC→NPC ACT.spy / spyk / SOC.spy, NPC→player ACT.spy / SOC.spy; plus the LOST Dò la, the chưởng sự search at the deed cap, and a GUILTY control (must name the gain).
- LIVE 052e8a4f build: **FAIL 2** — LOST Dò la names no real change; search line «chứng cứ +2, added 1».
- This branch: **PASS ×3 runs**, 0 page errors; guilty control «tìm ra chuyện nàng hạ độc …, thêm một chứng cứ» (added 1).
- Gates: `node dev/test/one-core-guard.js` PASS (inlineNow 2331 = baseline, fails 0); `node --check` on the 15 changed files OK; img-allowlist hook OK.
Build/test: `CTM_IMG_BASE="" bash dev/site/build_site.sh` → `python3 -m http.server` → `node dev/test/spy-empty.js http://127.0.0.1:PORT/index.html` · `python3 dev/test/spy-empty-scan.py [build_dir]`.

### Notes for review / follow-up (not done here — outside this unit)
- jdress.js:62 regex `chứng cứ ([+\-]\d+) ·` no longer matches the spyPick row (it reads «chứng cứ +1 nếu tìm ra ·» since an older change), so «thấy y phục nàng» is never added to the picker rows; fixing it adds words to picker rows → left for a UI/size-cleared unit.
- A Hoàng hậu target often shows «oán ngươi không đổi» on the lost Dò la: that is the real pacing result (measured), while the jaudit preview `pvRel` shows a rise — preview-vs-pace for Hoàng hậu may deserve a look by the oán-pace owner.
RV READY review/d-spy-empty 93424ee5
