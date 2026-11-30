# RV-E2-15 — review/e2-odds-word ac2b082c (reviewer session_01DgYSWm1ci2KiUsSyFD2YCt)
PRIORITY #1 CHECK ('chanceW|khả năng cao'): OD L221/L228 (ledger row 12) | claims 8 | main 15 | review/* e2-odds-word | archive 0. Read: ★18 LAWS, E2-RV-COMMON, author report.
Size SMALL. Fix branch: review/e2-odds-word-rv-e2 @ 4f9962ff (= ac2b082c + 1 line j22 + rebuild).

## Verdict: PASS 4f9962ff (after 1 reviewer fix) — not marked LAND READY: lands after e2-simplify-b-rv-e2 (it contains d457c91e); lander must confirm descendant of current origin/main (my clone is shallow, no merge base).
### Checked
- Diff vs e2-simplify-b merge e0eac56c = exactly j4:18, j2:59, the new scan, rebuild. chanceW alias is gone, j1/CHW/tests/VANPHONG are back to LIVE text (OD L221/L228 side scale intact). No side chance moved to word().
- Sampled 26 of the 104 remaining chanceW sites (j2:219, j20:35, j25, j42:188/397/507/531/650, j55:185, j7:177, j79:883, j8:399, j92:402, jaudit:281, jecon:97, jillcure:47, jmcwarn:27, jpetcare:42, jsrvroad:119, j22:43/69/75, j75:116, j83:187 …): all are a thing that comes along (Kèm / pregnancy / reward / caught / death / weather / pet), none is the act's own success/failure. Both moved sites are own-odds (j4 thắng = roll(55) border win → «Tùy duyên»; j2 tráo hỏng → «Có cơ» seen on the built card).
- Runtime face (built dev/index.html, Fold + iPad): j2 card «… tội khi quân): Có cơ»; j4 hint «(thắng: Tùy duyên); … có kẻ vu cha: khả năng thấp» (side stays on chanceW). 0 page errors. VANPHONG row consistent. text-hygiene PASS, tmk-warn 17/17, chance-word-scan OK (104 side sites left), e2-simplify-b ALL OK (Fold + iPad, old save).
### Found + fixed (law 11 whole family)
1. j22:69 «Báo sảy thai» Kèm «giữ thai giả đến cùng thì bị ban chết» prints the SAME number (fpRoad, 100-keep) as j2:59 «lộ hay tráo hỏng thì bị ban chết» but stayed on chanceW → the same fake-pregnancy death odds read on two scales. Moved to word() in 4f9962ff (one word). The author's scan should list it in OWN (non-blocking follow-up: add j22 to OWN in chance-word-scan.js).
### Not fully proven (be honest)
- Real shots: both viewports show only the picture-wait cover «Đang thỉnh tranh…» (pictures live on the CDN, unreachable from this box) — same limit as the author; faces verified by DOM text, NOT by eye.
- quickcheck: FAIL on this box, but the run was contaminated (I ran e2-simplify-b + shots at the same time; 681 s, perf longTasks 73 vs live 31, not an interleaved A/B). The change is two strings, so no perf cause. Gate G4 look-family failed once (Fold, mood panel ✕ tap), and on a clean re-run alone it passed Fold and failed iPad on a different mood panel: a flaky ✕-tap in the Tâm trạng panel, not wording related — FOR Foreman E2/MAIN: re-run quickcheck on a quiet box (and look-family on origin/main to confirm it is pre-existing).
~100% review / ~95% chơi được (perf + real-eye shots unconfirmed)
