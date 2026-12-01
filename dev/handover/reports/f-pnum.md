# F-PNUM — result card numbers = what really changed (C-PLAY-1 B7 B13 B21 B25 B35 B37 B41 B44)

Seat F-PNUM session_01UV1SzhyCWF55XcU3h6A3j7 (opus), coordinator FOREMAN F ROOT 10 child 3. START_CTX ≈ 3 % (get_session reads 0; own estimate).
Branch `review/f-pnum` @ ec3215e7 (two commits: 17883765 fix + ec3215e7 week chips leave Thái hậu / Hoàng hậu to their person pages) = FF of LIVE 705128c6 (one commit, sources + rebuilt index.html / sw.js / assets.json + CHANGE line).

PRIORITY #1 CHECK (sh dev/tools/prio1.sh, last line per bug):
- B7/B35 `Được Đức|Được Sức|ton-cost|sign-only|\+\+`: OD 4 | ledger 0 | claims 8 | main 15 | review/* 0 | archive 29 → OD L2677/L2678 (owner 26/11 ~21:55Z) = marks ONLY on choice surfaces.
- B13 `Dúi bạc|paid side|Tốn.*kết quả`: OD 10 | ledger 0 | claims 2 | main 15 | review/* 0 | archive 0
- B21 `Được mặc|outfit Sắc|wear.*Sắc`: OD 3 | ledger 0 | claims 0 | main 10 | review/* 0 | archive 2 (K-WEAR-ROW KK70 kriWearRows found, reused)
- B25 `Vụng về|Điểm trang.*Sắc|makeup result`: OD 30 | ledger 0 | claims 0 | main 15 | review/* 0 | archive 18 (KK87 jfcond sacShow found, reused)
- B37 `Hành sự|công lao`: OD 87 | ledger 0 | claims 8 | main 15 | review/* 0 | archive 92 (kitLineRange §28.6r reused)
- B41 `Khéo cáo lui|kit-ton-rel`: OD 0 | ledger 0 | claims 8 | main 1 | review/* 3 (kit-ton-rel*, LIVE) 
- B44 `Tuần lục|Ta tuần qua|sang tuần mới`: OD 61 | ledger 6 | claims 3 | main 15 | review/* 0 | archive 90
Reports checked: notice-seq, FIG-NEVER-GREY, day-khac-audit, cloud-del, batch-d8, kit-ton-row, rv-delta-oan-verdict — no existing fix of these rows.
KIT CHECK: reuses kaResultRows / kitResultCard rows (j63), kitChip text form (j79), kitRows (mirror card), kitLineRange (j19), KIT_FCOND HUD Sắc (jfcond). No new kit part, no new CSS.

## Root (one shared path) and the fix
The result card (j63 resultShow / kaResultRows, the ring pane, the mirror card, the time card, Sổ ghi) diffs SNAPSHOTS. Four ways that diff lied:
1. **Snapshot after the price** (B13): jselxday `done()` paid `S.bac −= 40` then `rsnap()`. Fix: `selxO` takes the snapshot at the TAP (before any price), `selxRes` reads it (same click only; an async card keeps its own). Card now: «Mất: Bạc −40».
2. **Two different Sắc** (B21, B25): the HUD showed `S.sac − face conditions` (KK87), the rolls use `effSac` (= base + worn pieces − conditions), every card diffed raw `S.sac`. So «mặc: Sắc +2» moved nothing on the bar, and a «Vụng về» face's −5 moved the bar but no card said it. Fix: ONE reader `rkVal(k)` (j19): Sắc = `KIT_FCOND.sacNow` = effSac (rounded); rsnap, j19/j25/j63 diffs, jaudit, jcoopthinf, jerr, jevb, jptime, j2 snapReal/logReal, jlogsync (Sổ ghi), j65 realD, jfx fly-numbers, jkring-item kriSnap all read it. HUD / sacShow / the Sắc «why» rows read the same value (new why row «Đồ đang mặc: Sắc +N»; «gốc N» still only when lower). Ring wear card: the piece's own «Sắc» part is no longer written beside the real «Sắc ±N» row. Mirror card (jtoil toilFinish): a «Sắc» row with the real bar move (kaNT form).
3. **Cards replaced / unfrozen** (B41, B44 part 2): jaudit's time-passed card («Trong cung vừa qua») kept ONE pending note — a second buổi step before it showed REPLACED it (first step's «Chủ tin −3» never told), and it diffed against the state at FLUSH time (her next act leaked in). Fix: frozen `after` per step, a second step ADDS (before' = old.b + (b − old.a)); the arrival hold (aaDefer) keeps the earliest card of a tap (union diff) instead of the last.
4. **Union of ways names a stat twice** (B37): kitLineRange unioned whole pieces («Chủ tin +2, công lao +1» · «… công lao +3») → «công lao +, công lao ++». Fix: a stat with the same sign in several ways = one piece «công lao +1 đến 3» (the one formatter makes its marks); pieces with nothing repeated stay byte-identical.
5. **Week book** (B44 part 1): «Ta tuần qua: Sức +5» was the true net (62 → 57 → 67), but read as wrong and the servant's Chủ tin / Sắc / Tài were not listed. Fix: wkSnap keeps every RKEYS bar stat (rkVal); «Ngươi tuần qua» chips = «Sức 62 → 67» (kitChip text form, green/red by kGood), Chủ tin included; old snapshots keep the old chips.

NOT changed (owner rule, law 17): B7 «Được Đức +» and B35 «Thành: Sức ++» are CHOICE surfaces — OD L2677/L2678 (26/11 ~21:55Z, verbatim «các con số này chỉ hiện trong khung kết quả, còn trong nút lựa chọn chỉ hiện Danh+ danh++ danh+++»): marks there are the rule; Tốn keeps exact numbers. Their RESULT cards name the numbers (scan below).
B41 «Khéo cáo lui» itself: `fx:{}`, `go:()=>{}` — the choice costs nothing; the Chủ tin 50→47 came from time passing whose card was lost (fix 3). Its Tốn row «không» is true.

## Scan (law 11) — dev/test/pnum-scan.js (seeded Math.random: LIVE and branch play the SAME lives)
Every option tapped on a fresh copy: tú nữ selection (every selx option + 2 levels of sub-dialogs, e.g. Dò hỏi ma ma → who → «Dúi bạc»), cung nữ deck, phi tần deck; bar value of every RKEYS stat before/after vs every card + result notice of the tap. Faults: missing / wrong / phantom; info: Sổ ghi «a → b» lines (logWrong, same on both builds) and taps where no card was caught. Static: rsnap() after a price in the same function.
| run (seeds 1,2,3, same lives on both builds) | LIVE 705128c6 | branch ec3215e7-src |
|---|---|---|
| tú nữ selection, Fold, 238–241 taps | 3 missing (Dúi bạc: Bạc −40 untold, every seed) | 0 |
| cung nữ deck, Fold, 33–34 taps | 0 (an earlier unseeded run: 1 wrong Sắc on «Theo hầu chủ») | 0 |
| phi tần deck, Fold, 63–70 taps | 0 | 0 |
| static rsnap()-after-price | 0 | 0 |
| **total** | **3** | **0** |
| info (not counted): Sổ ghi logWrong / no card caught | 25 + 3 | 29 + 4 |
| iPad 1180x820, seeds 4,5 (branch only) | — | 157+22+44 taps · 1 phantom «Danh −1» inside the «Thỉnh an Thái hậu» arrival chain (walk + Kỳ ngộ + Tiết Thanh minh, cards held by jaudit aaDefer); not reproduced on Fold seeds — open, see below |
Before the arrival-hold fix the same seeds gave 11 phi faults on BOTH builds (scan artefact: held cards replayed past the collector; fixed in the scan with a kaLastResult setter). Unit probes: kitLineRange(«Chủ tin +2, công lao +1» · «Chủ tin +3, công lao +3») → «thành: Chủ tin +2 đến 3, công lao +1 đến 3» (marks «Chủ tin +++, công lao +++»); wear «Trâm ngọc bích»: bar Sắc 52 → 51 and ring card «Mất: Sắc −1» (was: bar unmoved, card «cài: Sắc +N»).

## Tests
- dev/test/pnum-scan.js (above): branch 0 / LIVE 3.
- dev/test/selx-days2.js: ALL PASS. dev/test/selx-know-len.js: ALL OK 7.
- quickcheck (CTM_LIVE_REF=705128c6) on 17883765: open / old save / perf PASS (render 249/291 ms, buổi 1811/2187 ms); CORE GATES: only G4 92b-look-family FAIL inside the run (iPad «Tâm trạng · Ngươi» ✕ cover 6002 ms — the box was loaded by my parallel scans). Re-run alone: look-family-scan.js on the branch build = LOOK-FAMILY PASS (and LIVE PASS). ec3215e7 adds only the j87 chip filter; quickcheck not re-run on it.

## Shots (Fold 755x1000 + iPad 1180x820, looked at 3×) — CDN img/_review/f-pnum/
Folder img/_review/f-pnum/ (wipe after verdict): fold-B13-duibac.jpg / ipad-B13-duibac.jpg (THÀNH Dò hỏi ma ma · Được 2 lines · Mất «Bạc −40», bar Bạc 340); fold-B44-tuanluc.jpg (Tuần lục «Ta tuần qua: Sức 62 → 67 · Bạc 11 → 14 · Chủ tin 50 → 47», before the j87 th/hh filter — the purple «Hoàng hậu → ta» line in it is gone in ec3215e7) / ipad-B44-tuanluc.jpg («Sức 62 → 67 · Bạc 9 → 12 · Chủ tin 43 → 41»); ipad-B37-hauviec.jpg (real tap on «Hầu việc»: Thành «Chủ tin +, công lao ++» nhẹ, «công lao ++» vừa — each stat once). Not shot: Fold B37 (the cung nữ intro scene did not clear in that seeded life), B21/B25 card (no stable route to a clumsy-face condition in a script; covered by the probes and the scan). Grey figures = CDN art from file:// (F-PFIG).

## Open / for the foreman
- Worn pieces with «Danh +N» (26 items: boodieu, tramphuong, ngọc bội…): wearBonus(p).danh is SHOWN (Tư trang, Rương, ring card) but nothing applies it (no effDanh; only Sắc reaches effSac). Shown ≠ real (law 3): needs a decision (apply where, or drop the words) — design/balance, not touched here.
- Sổ ghi «logWrong» lines (≈25 per 3 seeds on BOTH builds, e.g. «Nghỉ ngơi dưỡng sức … Sức +5» at a full Sức bar): a separate Sổ ghi family (jlogsync / j65 trueText), not a card — listed by the scan as info.
- Grey figures in local shots = CDN art not loaded from file:// (F-PFIG family), not this branch.
- iPad seed-4/5 phantom «Danh −1» in the «Thỉnh an Thái hậu» chain: a card says Danh −1 while the bar's net Danh is 0 (a +1 elsewhere in the chain untold, or a card from a held arrival replay). Needs a look by whoever owns arrival chains (jaudit aaDefer / jvisit).
- Rollover: not needed (context well under START_CTX + 40 %).

## Update 01/12 ~19:00Z — restack + B41 vs B43 (F c3 order 17:25Z)
- Restacked: review/f-pnum **be319a6f** = merge of origin/main 4af48caa (contains 269f21d2) — FF of main; conflicts only in built files + CHANGE.txt (both lines kept), rebuilt. pnum-scan on be319a6f (Fold, seeds 1,2,3): **0 faults** (selx 238 · cnv 34 · phi 77 taps).
- B41 vs ★B43 (E2-SUMMONS review/e2-summons 059fc986): ONE event, TWO sides, no double fix. The Chủ tin 50→47 after «Khéo cáo lui» is the B43 drop (an unseen order counted as refused at its deadline). E2-SUMMONS removes the CAUSE (every order pops an answer card first). F-PNUM fixes the TELLING: any time-step change (that drop included, while it still exists) now reaches the «Trong cung vừa qua» card (was lost when a second buổi step replaced the waiting note). «Khéo cáo lui» itself changes nothing (fx {}, go noop): its Tốn «không» is true. Overlapping file: jptime.js only (my one reader line vs E2's sender change) — no textual overlap expected; trial merge not run.

## Update 01/12 ~19:40Z — wear «Danh +N» (F c3 order 18:42Z): review/f-pnum **d61fd845** (one commit on be319a6f)
- Choice: STOP SHOWING (not apply). Why: no OD rules a wear Danh (grep OD «Danh» × trang sức/trâm/vòng/wear: none); dev/ITEMS.md lists «Sắc +5, Danh +2» but it is an inventory of the CODE at review/balance 85abf40, and that code never applied it (wearBonus().danh has no reader but displays; effSac takes only Sắc). Applying it would be a NEW rule touching promotion bars and every Danh odds formula (law 16 + balance owner) — that stays an owner question; this commit makes the screen say what the game does (law 3).
- Fix at the ONE reader of IT: j8 `itm()` → `itmNoDanh`: a piece's wear `w` loses `danh`, and the item line built with it («Đeo eo: Danh +3», «Đeo tay: Sắc +2, Danh +1») loses the Danh part; the 4 j8 item lines no longer print itFx.w.danh. Wear stays Sắc only (unchanged play).
- Scan dev/test/wear-danh-scan.js (every IT piece with a wear effect; data / shown lines / worn wearBonus): **before 26 pieces shown «Danh», 0 applied → after 0 shown** (boodieu, tramphuong, vongngoc(+r1–r4), vongvang, ngocboi(+r0–r7), hoataivang, giaygam, 5 gr_ chuỗi/vòng, gr_ngoc_boi_nhat_thien, gr_bo_dieu_hai_duong_xuan_thuy).
- Regression pnum-scan on d61fd845 (Fold seeds 1-3): 0 faults (selx 237 · cnv 35 · phi 75 taps).
- Note: Ngọc bội pieces now read «Đeo eo» (+ «còn giữ: Sủng không dưới 15 · mất là đại họa» on the ngự ban one) — their worn effect was only that unapplied Danh. If the owner wants jewellery to give Danh for real, BAL.itFx already holds the numbers: one effDanh reader would be needed (owner decision).

## Update 01/12 ~21:00Z — F-RV11 FAIL d61fd845 fix list → review/f-pnum **70404463**
1. jfcond `FC.sacNow` / `sacShow`: HER = effSac (unchanged); ANOTHER PERSON = what she can see = round(base + worn) − `FC.loss(p)` (shown conditions only). A hidden poison (pzGive dx 0 nt 0, KIT_FCOND.list(v) = []) no longer moves the NPC's card Sắc.
2. dev/test/kk87-fcond-scan.js: oracle = the one Sắc rule (her HUD = round(effSac(S)); NPC card = base + worn − shown conditions) + a hidden-poison NPC row (shown Sắc must not move). Branch 70404463: **fails 0** (13 rows incl. «dochid npc 62 (seen 62)»). LIVE main 4af48caa: fails 6 (every «her» row: HUD 30 vs plays 36 … the worn +6 missing from the bar = B21 itself).
3. KIT.md KK87 Part B overwritten in place (law 14): her number = effSac (base + worn − conditions − scar), another person's = base + worn − shown conditions; tap panel adds «Đồ đang mặc +N».
4. pnum-scan, same seeds both builds:
| run | LIVE main 4af48caa | branch 70404463 |
|---|---|---|
| Fold 755x1000 seeds 1,2,3 | 5 (3× Dúi bạc Bạc −40 untold; seed 3 «Phát bạc cứu giúp» Bạc −35 / Đức +3 untold) | **0** (239 + 34 + 82 taps) |
| iPad 1180x820 seeds 4,5 | 2 (Dúi bạc ×2) + 1 no-card info | **0** (158 + 24 + 49 taps) |
«Thỉnh an Thái hậu» phantom (Danh −1, iPad, earlier run on d61fd845's base): not reproduced on 70404463 nor on LIVE with the same seeds → it was the harness on a different base build (the live tip moved under it), not a jaudit hold fault; closed.
- quickcheck on 70404463 (CTM_LIVE_REF origin/main): open / old save / perf PASS (render 353/328 ms, buổi 2483/2215 ms, box loaded). CORE GATES: only G4 96-noise-hygiene FAIL = text-hygiene static NEW fault `j52.js:55 data-why «thiếu Phúc duyên (cần §, có §)»` — SAME on main 4af48caa (j52 not touched by this branch) → pre-existing, for its owner; look-family PASS this run.

## HANDOVER 01/12 22:10Z — F-PNUM rolls over (context 67 % > 60 % ceiling; START_CTX ≈ 3 %)
State: review/f-pnum 09ceae12 → F-RV11 PASS, ★ READY on review/f-pnum-rv 74718a9c (foreman). NOT started: F c3 follow-up 22:06Z «review/f-pnum-2 from origin/main (LIVE 98fc3b0d; rebase on f-pnum-rv once it lands): pnum-scan Fold still 1 fault on branch AND LIVE — «Cầu tự · nhẹ» Danh +1 untold (Thanh minh chain, arrived with e3831aa9); tell the Danh +1 or stop applying it if no OD rule (say which); pnum-scan Fold + iPad seeds 1–3 → 0; report RV READY review/f-pnum-2 <sha>».
For the successor:
- Tools: dev/test/pnum-scan.js (on review/f-pnum*): `node dev/test/pnum-scan.js <dev/index.html> 755x1000 1,2,3` and `… 1180x820 1,2,3`; seeded lives (LIVE vs branch play the same); PNUM_DEBUG=1 lists taps. Faults counted: missing / wrong / phantom vs every j63 card (kaLastResult setter) + result notices; logWrong / no-card = info.
- Where to look: the «Cầu tự» tier (nhẹ) runs a Thanh minh festival chain (jaudit aaDefer arrival hold keeps the EARLIEST card since f-pnum; check whether the Danh +1 lands AFTER the held card is replayed — e.g. a festival/notice path with no rsnap span, or a kitNotice whose kind is not «result»). Reproduce: seed that shows it in the scan, then trace with a resultShow/kaLastResult hook + S.danh setter breakpoint.
- One reader for card numbers: j19 `rkVal` / rsnap; time cards via jaudit aaNote (frozen + additive). Laws: 3 (told exactly), 4 (BAL), 11 (scan before/after), 13 (prio1 line first).
- Worktrees to reuse/remove: /home/user/wt/pnum (review/f-pnum), /home/user/wt/pnum-ho (handover), /home/user/wt/pnum-live2 (main 4af48caa, can be deleted).
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
