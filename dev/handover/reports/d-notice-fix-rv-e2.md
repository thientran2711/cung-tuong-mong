# RV-E2-12 — review/d-notice-fix e81af577 (re-review of RV-219 FAIL) — **FAIL**
Reviewer RV-E2-12 session_01DgYSWkbUA4f4BLUJJdSesa (opus, BIG), Foreman E2 session_01DgYSWnN256CtZ3tqnKQQ9j. Author seat D-NOTICE-FIX-3 session_01964izEo6E9T9wd2URuLL1y (Foreman D c8). START_CTX ~5 %.
PRIORITY #1 CHECK ('notice|kmDiff|edict|Tú nữ|selx2.done|Tiểu thư'): OD L2886/L2887 (job), OD L104 (Tiểu thư ngoài cung approved) | main j93 kmDiff/kmSnap, jkc.js:78 + :197 KC LORE «at home she is a Tiểu thư in every dialog and card» (rkName / rkOfFace / pMe wrappers; jkc2.js:98 rkName → meRankN for kd homes), jselxday.js:293 the ONLY writer of S.selx2.done | review/d-notice-fix e81af577 (this), RV-219 FAIL line MAIN_STATUS L1773 | claims D-NOTICE-FIX(-2/-3).
KIT CHECK: reuses kitEdict / kitGloom / kitBloom (j93), tsRows (jts panel); no UI part added (text readers only). kit-std-scan Fold+iPad (REPORT_ONLY): X06 12 · X08 4 = IDENTICAL to LIVE fc86f259; X18 4 (Fold tab:story «<name> 1» button.pct) varies with the random life (RV-219 saw X18 8 on LIVE 14ff770d) → not this branch.
18 LAWS read; E2-RV-COMMON, START_WORKER, START_REVIEWER, REVIEWER.txt read in full.

## Merge
review/d-notice-fix-rv-e2 = e81af577 + merge of LIVE **fc86f259** (LIVE moved from e4d1082a: mg bundle). Conflicts built-only (index.html, sw.js → rebuilt with dev/site/build_site.sh) + CHANGE.txt (notice line + LIVE line). 0 deletions vs main; diff = assemble.py (+jnseq.js last), j93, jnseq (new), jpromob, jts, notice-fix.js, notice-fix-scan.py, CHANGE, built files.

## Gates run here (fix = merged build, LIVE = fc86f259)
| gate | result |
|---|---|
| notice-fix.js Fold 755x1000 | ALL PASS, 0 page errors |
| notice-fix.js iPad 1180x820 | ALL PASS, 0 page errors |
| notice-fix.js MUTATE=1 (Fold) | 3 FAIL (as the author) |
| notice-fix.js on LIVE fc86f259 | 6 FAIL (as the author) |
| kit-std-scan Fold+iPad | identical to LIVE except life-dependent X18 (above) |
| sangbuoi-held (file://, Fold) | A–I PASS; J–L + iPad not reached inside my 580 s cap (author: ALL PASS run alone) |
| quickcheck.js (open · old save LIVE→fix · perf A/B interleaved vs LIVE fc86f259, runs 5) | open 3469 ms 0 errors · **old save LIVE→fix: loaded, buổi advanced, 0 page errors** · perf A/B NOT finished (900 s cap hit during the runs, 7 ban-hoa rerolls) → owed on the fixed sha |
| robot real-tap on the fix | NOT possible in this seat: a local http server is refused here, the robot cannot boot the fix build from file:// (stalls at the title); LIVE robot (pinned server) ran — used below for the real-tap path of the hòa thân entry |

## RV-219 items
1. #5 NPC side «Phi» before her news — FIXED (jnseq holds every line written inside pregMonthP/birthP until after the birth line). notice-fix «#5 NPC birth promotion» PASS on fix, FAIL on LIVE. ✔
2. Robot order table — author table covers ENTRY only (Fold LIVE 18 → 0 pre-edict rank rows; iPad seed 7 = hòa thân «0 rank scenes»). First promotion / NPC birth still NOT reached in any robot life. And the iPad hòa thân row «0 rank scenes» is the symptom of FAIL #1 below (the fix plays NO rank scene for that life at all), not a pass. ✘
3. sangbuoi-held / kit motion — author ran them (ALL PASS second run); my Fold A–I PASS. ✔ (no finding)
Nit (dead W array) fixed. ✔

## FAIL (numbered, for the author)
1. **BLOCKER — «before the edict» never ends on the direct entry roads (law 11 whole family, law 6b, law 3 «result clear»).** `kmPre()` (j93) = `S.kc&&!S.kc.inPal || S.selx2&&!S.selx2.done`, but `S.selx2.done` is written ONLY by jselxday.js:293 (the 3-day road). Two roads create S.selx2 and never set it:
   - **Công chúa hòa thân** (selxHoaThan → selxDaysFit false → jselx.js:131 selxSelDo direct path: «Lễ ra mắt» writes S.rank, no Z.done);
   - **Cung nữ tuyển vào cung** (cnv with S.srv: jkc2.js:553 sets `S.selx2={v}`, kc2SelDo takes the old path, nothing ever sets done).
   Real-page probe (dev path = the card's own option go(), same as the LIVE robot's real taps «Lễ ra mắt → Nhập cung · Thường tại»): after «Lễ ra mắt» on the fix: rank 1–2 written, `kmPre()` **true**, `rkName(S)` / `kitTitleOf(S)` / `meRankN()` = **«Tú nữ»**; a rank-up then plays **no** kitEdict (LIVE: «Tần» / «Phi», 1 kitEdict). cnv: `S.selx2` keys ["v"], kmPre true, rkName «Tú nữ». Nothing later clears it, so for the WHOLE life: her name is «Tú nữ» in every wrapped reader (rkName, meRankN, kitTitleOf, k61Short/Desc/MaskT, rkOfFace, kaTitled), every rank / lãnh cung scene is swallowed (kmDiff `a.rank==null`; jnseq step returns on `a.pre`, incl. the risen-maid edict and the pregFind bloom), and **pbNotice never speaks** (no kỳ sắc phong notice for her, ever). Old saves of such lives (S.selx2 without done) flip the same way on update.
   Fix: end «pre-edict» at the edict on EVERY road — one marker written where each road writes her first rank (selxSelDo after `S.rank=rank`, the cnv/old kc2SelDo path, ban hoa), or derive kmPre from a single «entered» fact instead of `!selx2.done`; plus a load fix for saves that already hold S.selx2 without done. Add notice-fix cells: hòa thân life, cnv life (incl. risen → edict), old save of each → real rank name + scenes + kỳ notice.
2. **REGRESSION — at home she is «Tú nữ» instead of «Tiểu thư» / «Thôn nữ» / «Công chúa chờ hòa thân» (OD L104 Tiểu thư ngoài cung, jkc KC LORE «at home she is a Tiểu thư in every dialog and card»).** jnseq is assembled last and wraps rkName / meRankN / kitTitleOf / rkOfFace over jkc's own words; `nsPre(S)=kmPre()` is true at home → probe on a home life: fix rkName/kitTitleOf/meRankN/rkOfFace = «Tú nữ», screen element `.j59t` (#j59metag) shows «Tú nữ»; LIVE = «Tiểu thư» (td/dtq/muoi) / «Thôn nữ» (cnv home). notice-fix.js cell «#1/#5 tú nữ at home» ASSERTS the wrong word («Tú nữ») — fix the cell too. Fix: nsPre(S) leaves her own name to jkc while isKc() (scene suppression via kmPre stays).
3. **Robot proof still owed (RV-219 #2):** after 1 + 2, one robot life per entry road (3-day tú nữ · hòa thân · cnv) Fold + iPad with RT_NOTICE, to her first promotion (seed / origin with an early kỳ sắc phong, or a seeded save) and one NPC birth; table «rank named before edict / scene count per rank change / kỳ notice count». The unit cells alone missed FAIL 1.

## Laws touched
law 1 two-way: NPC side covered (#5 NPC birth cell) ✔ · law 3 clear result: FAIL 1 (rank changes with no scene / no kỳ notice) · law 4 BAL: no numbers added ✔ · law 6b real people: FAIL 1 + 2 (wrong title for her) · law 7 wording: no %, Vietnamese lines cổ trang ✔ (pbRuleTxt reads well) · law 9 kit: no private part ✔ · law 11 whole group: FAIL 1 (entry roads family) · law 12 Fold + iPad cells ✔ · law 13 PRIORITY #1 line in author report ✔.
Code notes (no fail): step() wrappers match callers (punish string-first = her; demote/punGiang/seatUp p===S; cold/pregFind her only); the birth log hold uses a microtask after birthP's caller logs the returned text — fine for monthTick, keep in mind for any future async caller.
Review branch: review/d-notice-fix-rv-e2 **a9493a64** (merge only, no reviewer code change; FAIL → not for landing).
Shots: scratch only (kc-fix.png etc.), none in git.
