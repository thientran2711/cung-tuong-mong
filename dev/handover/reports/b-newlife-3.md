# B-NEWLIFE-3 (TEST-ONLY worker of Foreman B)
PRIORITY #1 CHECK: newlife|passNewLifePopups — OD 2 | review/test-newlife-3 0e6453cb, b-newlife-2.md, b-newlife-1.md reused | START_CTX ~5% (est.), depth n/a (worker). Branch review/test-newlife-4 = 9f0aa6dd on LIVE c9f2eca8 (rebased), `git diff --stat origin/main -- dev/build` empty. File:// serving, Fold 755x1000 / iPad 1180x820 (DPR 1 unless noted).

## JOB 1 — scan (dev/test/newlife-scan.js, new)
Classes of the 103 files holding «Nhận thân phận»: COOP 50 · STATIC 16 (text only / comment) · OWN-LOOP 15 · OWN-START 12 · ONE 7 (already newLife) · LIB 4.
Of the 15 OWN-LOOP: 3 are comment-only false matches (kc-lore/route-td, kc-roads/route, outside/route); real loops: fig-retry (coop lobby own harness), ht-seeks, kit-hint-all, kit-hint-kem, look-dedupe, ob-oan, ob-oan-enc, ob-ngoaicung/chest-tap, tmk-warn-witcard, word-clear-face-scan, -hidecost, -sgres.
## JOB 2 — batch 2 (4 files with the own 12-round popup loop, now `assertIdle(await newLife(p,{via:'player'}))`)
| file | before (Fold / iPad) | after (Fold / iPad) |
|---|---|---|
| tmk-warn-witcard | 20/20 PASS / PASS | 20/20 PASS / PASS |
| word-clear-face-scan (fixed 755x1000, both columns = same run) | rc0 / rc0 | rc0 / rc0 |
| word-clear-sgres | rc0 / rc0 | rc0 / rc0 |
| word-clear-hidecost | rc1 (page.goto «invalid URL», quoted string: test bug on LIVE too) → fixed goto → rc0 | rc0 / rc0 |
First migration without touch (no hasTouch/isMobile) stuck on «Thân phận kiếp này» (taps did not land): all 4 contexts now touch like a player. Report-only tests: output not diffed line by line.
## JOB B-RV-13 REVIEW 5 — word-clear-wit stuck (found, 2 causes, both TEST/lib)
Reproduced 3/10 (Fold run3, iPad run3+run5) and deterministically with window.__forceOrigin='cnv'.
1. «Tiền truyện · Cung nữ tuyển vào cung · 4/4»: its only button is «Theo ma ma» (id mclose, class «main kbtn»). lib/roulette fallback tested `class||id` → id never read → no hit → stuck. FIXED: class AND id.
2. Choice hand «Ngươi bắt gặp» (Nghe lén / Thôi, lui về cung / Mặc kệ) with a scene bubble «Theo ma ma» OVER the hand: the pass picked the first visible hand card (covered, tap times out 3 s, swallowed) 40x, never the bubble button. FIXED: scene branch taps only a button that is reachable (elementFromPoint = itself), pri order first.
3. LIVE c9f2eca8 pushes «Điều mới trong cung» ~1.5 s AFTER the queue emptied → pass reported idle too early. FIXED: idle must hold over a 2.2 s settle, else pass again (max 3 rounds).
Result after fix 1+2 (before fix 3) on LIVE c9f2eca8: word-clear-wit ×5 Fold + ×5 iPad = 0 stuck (10/10 reach the checks).
## OPEN / NOT GREEN (not weakened, not mine)
A. word-clear-wit: 31/35 FAIL in ALL 10 runs, same 4 checks (face Tốn nhẹ/nặng exact, face Ghi chú Nhẹ/Nặng). main's OWN test (no migration) is 31/35 FAIL on the same LIVE → pre-existing. Test (RV-215 item 1, MAIN 211) expects Tốn «Nhẹ Đe dọa bịt miệng: 2 khắc, Sức 10» / «Nặng Thủ tiêu nhân chứng: 2 khắc» and Ghi chú «… được …; mất … Đức …; hỏng thì …»; LIVE prints Tốn «…: 2 khắc, Sức 10, Đức 2» / «…: 2 khắc, Đức 8» and Ghi chú with NO «mất» (the Đức loss moved from the Mất row into Tốn). Game vs ruling = Foreman/code seat decision (REAL GAME FAULT or stale test) — **FOREMAN B decide**.
B. tut-replay: 0/5 Fold and iPad on LIVE c9f2eca8, also with main's OWN test: «replay did not start within 6s», modal «Việc tháng» (button «Nhận việc») open, tour not on. LIVE changed since 265b8b62 (was 3/3 ok). Cause not isolated (card pushed after my 2.2 s settle, or by the replay itself) — candidate REAL GAME FAULT (tour replay blocked by a pending month card). Not claimed.
C. Gate asked by Foreman: word-clear-wit Fold ×5 0 stuck ✔ (iPad ×5 ✔); tut-replay ×5 ✘ (B); tutorial Fold+iPad NOT run. So RV READY NOT sent.
## NOT DONE
ob-oan, ob-oan-enc, ht-seeks, look-dedupe, kit-hint-all, kit-hint-kem, chest-tap (own loops with different harness); 50 coop tests (wrangler not started); temper-perception gateNo/label de-flake.
## HANDOVER (B-NEWLIFE-3, roll at ctx line)
Next worker: (1) Foreman ruling on A and B; (2) rerun the gate (tutorial Fold+iPad, tut-replay ×5, wit ×5) once B is decided, then RV READY review/test-newlife-4 to B-RV-15 (session_01N1tNP5oUJ7ubwXR8Uwikic); (3) migrate the list under NOT DONE; (4) 50 coop tests via wrangler (cd coop/worker && npm install && npx wrangler dev --local --port 8787 --ip 127.0.0.1); (5) temper-perception de-flake. Probe scripts used: scratch only (not in git).
