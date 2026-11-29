# B-OLDSAVE-LOAD (flight seat F) — session_01N1tNP3JRFmhCsbuC5PgwLV, child of Foreman B ROOT 3 child 6 (session_01N1tNP3KWVWxkbubdLFW6hs)
PRIORITY #1 CHECK ('oldsave'): OD 0 | ledger 0 | claims 8 | main 9 | review/* 1 | archive 0 — reused dev/test/oldsave-r1.js, the save-boundary-reload.js player helpers (__sbr) + seeded random, lib/device.js host mode; one new driver dev/test/b-oldsave-load.js (old build → B state → newest build HOST mode OFFLINE → title «Chơi một mình» → Sổ 1 «Tiếp tục» → 50 buổi → true reload).
depth 7 (limit 8). START_CTX ~4 % (used_tokens reads 0; own estimate, 1M window) → roll at ~29 %, ceiling 60 %.
LIVE = c2ac3711 (git ls-remote 28/11 ~21:55Z). OLD builds: 5e013076 (25/11 20:28Z), 4cfcda61 (26/11 20:39Z), 772bee4f (27/11 14:33Z), 3211955a (28/11 17:50Z).
Cases: base, lc (lãnh cung), ct (cấm túc), giang, phe, srv (cung nữ life), srvold (cung nữ age 29, xuất cung road), tn (tú nữ selection days), coop (guest room tag + room list), reb (after death → Chuyển kiếp), big (~4.8 M chars).

## REPORT 1 (28/11 22:17Z)
- oldsave-r1.js (old = 5e013076 → LIVE c2ac3711): **16/16**.
- Driver proven on 3211955a→LIVE Fold base (5 buổi): load ok, state kept, reload keeps progress, 0 page errors. One card the driver could not close in 3 answers: «Hội phối đồ: báo đề» (already a known family: MAIN 167 empty-modal / WORKLIST row 38) — checking by real tap whether it is a real stuck card on LIVE.
- Full matrix running now (2 browsers): 5e013076 + 3211955a × all 11 cases × Fold + iPad; 4cfcda61 Fold / 772bee4f iPad × lc,ct,srv,reb,big. 50 buổi each.
- Play-stoppers found so far: 0.

## REPORT 2 (29/11 00:11Z)
- Driver fixed (law: real taps): cards are answered by tapping the first open option ON SCREEN then its ✓ (two-tap pick), chooseM only as fallback; a 150 s watchdog per buổi. Proof of the earlier note: «Hội phối đồ: báo đề» on LIVE c2ac3711, real tap Fold → «Đã hiểu, sẽ chuẩn bị» + ✓ closes it (Q empty, 0 errors). The driver drop came from its data-side pick of «Sai tai mắt…», which is DISABLED on screen (kdis) — driver artifact, NOT a play-stopper.
- Matrix restarted 23:04Z. Done so far (all → LIVE c2ac3711 host mode offline, 50 buổi, true reload): 5e013076 Fold base / lc / ct / giang / phe / srv / srvold; 3211955a Fold base / lc / ct. Every one: «Tiếp tục» offered, same life, B state kept (lãnh cung out, cấm túc counts down 12→8, phẩm, cung nữ srv), 50 buổi, 0 page errors, reload keeps the calendar exactly.
- srvold (cung nữ age 29): after 10 buổi the xuất cung road ends the life with the proper end card «Lồng son mở cửa» (Xuất cung · Về sau · Chuyển kiếp shown) — PNG .tmp/bolA/5e013076-fold-srvold-play.png. Correct ending, not a load fault.
- Play-stoppers found: **0**. Remaining: tn, coop, reb, big × both builds × Fold+iPad; 4cfcda61 Fold + 772bee4f iPad (lc,ct,srv,reb,big). ETA ~04:30Z.

## REPORT 3 (29/11 02:13Z)
- Done (→ LIVE c2ac3711, host mode, offline, 50 buổi + true reload, 0 page errors in all): 5e013076 Fold ×11 cases (base, lc, ct, giang, phe, srv, srvold, tn, coop, reb, big 4.8 M chars plain JSON); 5e013076 iPad base/lc/ct/giang/phe/srv; 3211955a Fold ×11; 3211955a iPad base/lc/ct. Every load: «Tiếp tục» offered, same life, B state kept, reload keeps the calendar.
- coop case: «Chơi một mình» → Sổ 1 drops S.coopRoom. BY DESIGN (dev/build/jslots.js FIX: a sổ picked solo is solo; the room stays in «Phòng hảo hữu» for «Trở lại phòng»; the room's server is the co-op save). Check corrected in the driver (tag dropped + room still listed); the case was my artificial tag, not a fault.
- tn case on 3211955a: the saved selection days RESUME after load (Đông sở → Điện tuyển cards), driver answers the first option → not kept → life ends (same as save-boundary-reload notes). PNG right after the end shows the picture-wait veil «Đang bày tranh…» (≤ 8 s, cosmetic, lib/veil.js); driver now waits 10 s and checks a tappable button after any life end; re-run queued.
- Play-stoppers found: **0**. Remaining ETA ~05:30Z (iPad rest, 4cfcda61 Fold, 772bee4f iPad, coop/tn re-runs).

## REPORT 4 (29/11 05:11Z)
### Matrix on LIVE c2ac3711 — DONE (old save → host mode offline → «Chơi một mình» → Sổ 1 «Tiếp tục» → 50 buổi real taps → true reload)
| old build | device | cases | result |
|---|---|---|---|
| 5e013076 (25/11) | Fold 755×1000 | base lc ct giang phe srv srvold tn coop reb big | 11/11 clean (coop: see note) |
| 5e013076 | iPad 1180×820 | same 11 | 11/11 clean |
| 3211955a (28/11) | Fold | same 11 | 11/11 clean |
| 3211955a | iPad | same 11 | 11/11 clean |
| 4cfcda61 (26/11) | Fold | lc ct srv reb big | 5/5 clean |
| 772bee4f (27/11) | iPad | lc ct srv reb big | 5/5 clean |
Clean = «Tiếp tục» offered, same life + B state kept (lãnh cung / phế out, cấm túc counts down, phẩm, cung nữ srv, tú nữ selection days resume, after-rebirth kiếp 1, 4.8 M-char plain-JSON save), 50 buổi (or a proper ending: cung nữ 29 → xuất cung end card «Lồng son mở cửa» + Chuyển kiếp), 0 page errors, reload keeps the calendar exactly.
- coop: solo «Tiếp tục» drops S.coopRoom = jslots FIX by design; room stays listed (re-run with the corrected check: 3211955a Fold + iPad PASS).
- tn (3211955a): after load the selection days resume (Đông sở → Điện tuyển); a real-tap probe on LIVE (save on day 1 → reload → tap through «Chạm để tiếp» cards) runs on, no stuck. «Đang bày tranh…» = kitScreenVeil, capped BAL.kscrv.cap 10 s, a failed picture counts as done → never locks offline.
- «Hội phối đồ: báo đề»: driver artifact (data-side pick of an on-screen-disabled option); real tap «Đã hiểu…» + ✓ closes it.
### Gates on LIVE c2ac3711
oldsave-r1 (old 5e013076) 16/16 · newlife-oldsave FAIL 0 · two-way-oldsave (5e013076→LIVE) ok, 40 weeks, 0 errs · palace-oldsave ok (no errors) · residence-oldsave FAIL = stale input (it fakes over-cap seats on a save that already has seatV=2; the seatKeep stamp is only for pre-17/11 saves) — not a fault · r10e-oldsave-noloss N/A (needs /home/user/wt/e10c-data fixture, absent).
### LIVE moved to b77bc793 (LR-RULES-4/5/6 + LC41 + LC39 unit T save) → re-run started 04:50Z: c2ac3711 saves (sếp's most likely current build) Fold ×10 cases + iPad ×6, 5e013076 Fold lc/reb/big.
- Driver pushed: review/b-oldsave-load 675dc409 (dev/test/b-oldsave-load.js, TEST ONLY, no game code; no RV needed unless a fix lands on it).
- Play-stoppers found: **0**.

## REPORT 5 (29/11 07:52Z)
- LIVE b77bc793 (= c73c7c5d game build, byte-identical index.html; c73c7c5d added tests only): **c2ac3711 saves** Fold × base lc ct giang srv srvold tn coop reb big = 10/10 clean (FAIL 0); iPad × base lc ct srv reb big = 6/6 clean; **5e013076 saves** Fold × lc reb big = 3/3 clean. 50 buổi each, true reload keeps the calendar, 0 page errors.
- 3211955a + c2ac3711 saves × lc srv big × Fold+iPad on c73c7c5d: running (all ok so far, 60 checks).
- LIVE moved again to f27e47fe (LC41 unit P picker-dom + LC40 K2: jksize/jkstage UI) → c2ac3711 saves × base lc srv reb big × Fold+iPad on f27e running (all ok so far).
- Play-stoppers found: **0**. Nothing for LC39 (no save-write fault seen: every reload returned the exact calendar, the 4.8 M save re-saved and reloaded).

## REPORT 6 — FINAL (29/11 10:21Z)
- LIVE f27e47fe: c2ac3711 saves Fold × base lc srv reb big = 5/5 clean (iPad part stopped when LIVE moved).
- LIVE c73c7c5d (= b77bc793 game): 3211955a + c2ac3711 saves × lc srv big × Fold + iPad = 12/12 clean.
- **LIVE fa41179e (newest, ls-remote 10:35Z)**: c2ac3711 saves Fold × base lc ct srv srvold reb big = 7/7 clean; iPad × lc ct srv reb = 4/4 clean; 5e013076 saves iPad × lc ct srv reb = 4/4 clean. FAIL 0.
- New driver drop «Chọn người theo hầu» (j95s entourage picker, multi-select): real tap on fa41 iPad — tap a name → «Lên đường» unlocks (its «Cần: chưa chọn ai · bấm vào tên người muốn dẫn theo» line says so) → she goes (place vuon, next cards queued); «Đi một mình» and ✕ always open. Driver artifact (it toggled the same name 3×), NOT a play-stopper.
### TOTAL
~100 old-save lives: 5 old builds (5e013076 25/11, 4cfcda61 26/11, 772bee4f 27/11, 3211955a 28/11, c2ac3711 28/11) × 11 B states (lãnh cung, cấm túc, giáng, phế, cung nữ, xuất cung road, tú nữ, co-op guest tag, after rebirth, 4.8 M save, base) → 4 successive LIVE builds (c2ac3711, b77bc793/c73c7c5d, f27e47fe, fa41179e), Fold 755×1000 + iPad 1180×820 host mode, offline, 50 buổi real taps + true reload each. **0 play-stoppers** (no load failure, no blank screen, no JS error, no stuck state, no lost progress, no notice that never shows). Nothing for LC39 (no save-write fault). No fix branch needed → no RV. Driver kept on review/b-oldsave-load 675dc409 (test only) for re-checks: `node dev/test/b-oldsave-load.js --old <sha,..> --new <html> --dev fold,ipadAir --cases all --buoi 50` (old html = `git show <sha>:index.html > .tmp/old-<sha>.html`).
- Seat done; context ~25 % at finish.
