# E2-J92-PARITY-2 — fixer for RV-E2-66 FAIL on review/e2-j92-parity (j92 + jwd92b, her vs NPC)
Seat: E2-J92-PARITY-2 session_01DgYSWo1EhyW5HPnuKsjoWS (opus), depth 5, START_CTX ~3 % (get_session reads 0; est.), roll at ~43 %, ceiling 60 %.
Coordinator: FOREMAN E2 root-c4 session_01DgYSWoUPbT9fr2QrN1W6Fi → root-c5 session_01DgYSWpLqCewLfbYwtQmKZs (from 01:47Z). Branch: review/e2-j92-parity-2 = rv-e2 814f8c98 + LIVE 918e1419, restacked on LIVE ba9c62c8 (Foreman E2 root-c5 order). Head 73138d31.

PRIORITY #1 CHECK: OD L2897 (NPC lost ngự tứ roads) + law 1 two-way | main j92 on LIVE 918e1419 (BAL.eff.j92.ntLoss) | review/* review/e2-j92-parity 935afa86 (author, archived) + review/e2-j92-parity-rv-e2 814f8c98 (RV-E2-66 FAIL merge) + review/d-data-d-rv36 46f2d6ba (D: AOUT.giahoa + jbaleff j92 line) — NOT on LIVE 918e1419 (merge-base --is-ancestor: no) | claims E2-J92-PARITY DONE/ARCHIVED, RV-E2-66 DONE FAIL/ARCHIVED; this seat = E2-J92-PARITY-2.
KIT CHECK: reuses existing parts only (PEND card faces j67 → the kit plaque Tốn / Thành / Mất rows, sgOf / sgStat / balSg / fmt lines, newsAdd → Sổ ghi); no new UI part, no frame touched.

## FAIL list (RV-E2-66) → what was done
| # | Fail | Done |
|---|---|---|
| 1 | law 3: her «Trình chứng cứ» / «Xin tra xét» faces don't name the evidence she gains | `wdClearGain(t,cu,sp)` (j92) = what wdFrameClear's `evA(t,cu,evWdFrameResolve)` will REALLY give: it walks jcharge's per-charge rules (chRoom / chWitGo / chFor order, capped at real deeds) on a COPY of her store, after the road's own spend (road 1: `evSpendEv` when she holds a piece on the framer; a lost-case piece does not move evG). Face «Thành: minh oan, nắm thêm N chứng cứ về kẻ giá họa» when N > 0 and the framer exists. «kẻ giá họa», not the name: before the tap she does not know who planted it (the after card names the person). NOTE: `deedCap − evG` alone (the reviewer's formula) is wrong on LIVE — jcharge replaces both evA and deedCap with per-charge caps + real witnesses; the parity test proves face = real gain on 9 states. |
| 2 | law 3: AOUT.giahoa doesn't name the grudge + target's evidence | **WAITS D**: review/d-data-d-rv36 is not on LIVE 918e1419; AOUT.giahoa is on D's line → not edited. After D lands: add «, thù ${balSg(BAL.eff.j92.clear)}, nàng nắm ${balAb(BAL.eff.j92.evWdFrameResolve)} chứng cứ về ngươi» to the «hoặc nàng minh oan được» half, and drop the unread `BAL.eff.j92.danhGuilty` / `sungGuilty` from D's jbaleff j92 line. |
| 3 | law 1 / L2897: NPC lost ngự tứ has no roads | ONE set of roads for every holder: `wdNtNpc` gives the NPC her three roads with her keys — «Tự thú» (piece gone, Sủng `sungGo`, Danh `danhGo`, no punishment, line to the Sổ) · «Sai người tìm / sửa» (Bạc `bacFx`, found at `wdNtFindOdds`, else gone + hidden, due `wdFindDue`) · «Giấu đi» (gone + hidden, due `wdHideDue`). Best for HER, on the odds her card prints (`wdNtRoadOdds`): of the roads she can pay (search only while her silver stays ≥ `BAL.ag.why.wd.poor` after paying, the pawn/redeem line), the higher «never punished» odds; if even that is below `BAL.odds.cut[wdConfessBand]` (Hiểm or worse, row 10's key) she confesses. Coming out = `wdNtOut` (one check for both): hers `roll(wdHideCatch)` at due; an NPC's = a real witness inside her house tells (npcTell, npc-purpose) at due. The −10/sev 2 now hits only a hidden piece that really comes out (was: every lost piece with a teller, immediately). With today's BAL (hide odds 55 ≥ 31) an NPC confesses only when hide odds drop to Hiểm — same rule as row 10, flagged for E2 if E2 wants confess more often (needs a ruling on how heavy a punishment weighs vs Sủng). |
| 4 | law 4 / 11: typed numbers in the touched family | scan below; 11 spots → `BAL.eff.j92` (values unchanged), incl. the two named (`PEND.wdnt` odds → `wdNtFind`/`wdNtFindMat`; quốc-tang hặc → `wdAccuseSev`). Parity «typed» row now checks all of them + «NPC ngự tứ straight to npcTell». |
| 5 | author report rows 6/7 say the opposite of the code | rows 6/7 (and row 4, the dropped `wdNtLoss`) overwritten in place in reports/e2-j92-parity.md (canon overwrite, one version): key pair = `BAL.rl.j92.danhWdFrameResolve_2` + `BAL.eff.j92.sungWdFrameResolve`; danhGuilty / sungGuilty unread (D's line → drop after D). |
| 6 | note the rv fix; rebuild; re-run | rv-merge fix noted: the author's `wdNtLoss:[2.5,.8]` was a 2nd key for LIVE's `BAL.eff.j92.ntLoss {clumsy,base}` (E2-ROLL-PCT) → dropped in 814f8c98; j92 reads `ntLoss`. Rebuilt; tests below. |

## Law 11 scan (dev script: every typed number inside roll / oddsCl / punish / ap / apply / relAdd / evA / chanceW / cl, every `due:`, `R(n)`, `>= / <` literal in j92.js + jwd92b.js) — before → after
| spot | before | after |
|---|---|---|
| j92 PEND.wdnt «Sai người tìm / sửa» odds | `oddsCl(50+eyes(S)*5)` | `wdNtFindOdds(p)` = `BAL.eff.j92.wdNtFind + eyes·wdNtFindMat` (her card + NPC road) |
| j92 PEND.wdnt failed search, comes out | `due:wk()+3+R(4)` | `BAL.eff.j92.wdFindDue [3,4]` (her + NPC) |
| j92 wdNtMonth NPC | no road: remove → npcTell → −10 / sev 2 at once | her three roads (FAIL 3) |
| j92 wdAccuse quốc tang lands | `punish(t,…,2)` | `BAL.eff.j92.wdAccuseSev` |
| j92 wdFrame her warning stage | `due:wk()+1+R(2)` | `BAL.eff.j92.wdFrameDue [1,2]` |
| j92 wdBelief observer guesses | `witOf(obs)<35` | `BAL.eff.j92.wdGuessWit` |
| j92 wdFrameItem own piece price | `pr>=30` | `BAL.eff.j92.wdFrameItemPr` |
| j92 giá họa in NPC mind menu | `malice>=50` | `BAL.eff.j92.wdMindMalice` (≠ WD.frameMalice 60 of the monthly plant — kept, two different gates) |
| j92 wdSellPct loyalty | `(ag?ag.loyal:50)-40)/3` | `BAL.eff.j92.sellLoy {dflt,base,div}` |
| jwd92b «hặc sai phẩm» pull | `g>=70`, `.4+h/100+g/150` | `BAL.eff.j92.vpW {ghen,base,host,ghenDiv}` |
| stays (mechanical) | `roll(50)` slot coin flips j92:235/243/248/446, shop restock `1+R(2)` / `R(7)`, NPC start pieces `1+R(2)` / `P-1+R(4)`, `Math.min(8,…)` grade cap | — |
| not mine | j92:306 wdFrame −40 / Đức −4 = D-DATA-D | — |
| WD knob table (j92 `const WD={…}`, dev/WARDROBE.md §Núm) | local knob table, read by name (no typed number at the call) | left; moving the whole table into BAL = its own unit if E2 wants |
One-sided roads scan (every `p===S / t===S` branch in j92 + jwd92b): the only one left with no NPC road was the ngự tứ loss (FAIL 3, fixed). The her-only warning stage (S.wdFrame) is answered on the NPC side by wdSearch (author's note, unchanged).

## RESULT — review/e2-j92-parity-2 (see the RV READY line for the head sha)
Commits: 86dfe419 merge LIVE 918e1419 (built files only; rebuilt) · b70869eb code + keys + parity rows + build · 88ab44e6 tap test rows · 73138d31 restack on LIVE ba9c62c8 (only index.html / sw.js conflicted, rebuilt; LIVE's 20 changed build files touch none of j92 / jwd92b / jbaleff / jtruth / jcharge). Parity 11/11, taps 26/26, one-core-bind PASS re-run on 73138d31.
- Parity `node dev/test/e2-j92-parity.js`: **branch ALL 11 PASS** (new rows nt-roads, face-gain) · **LIVE 918e1419 9 FAIL of 9** (rows after clear-fx stop on «wdNtRoadOdds is not defined»).
- Real taps `SHOTS=<scratch> node dev/test/e2-j92-parity-tap.js`: **Fold 755x1000 + iPad 1180x820 PASS 26/26**, pageerror 0. Shots looked at (scratch, not committed): C1b her card brought forward — «Tốn 1 chứng cứ về Quý phi … · Thành minh oan, nắm thêm một chứng cứ về kẻ giá họa · Mất Danh ---, Sủng --, mang tội ăn trộm, bị phạt» (the kit prints the count as a word), no cut text on either device; A/A2/E Sổ ghi lines: «… để Trâm ngọc như ý ngự tứ bị làm vỡ, tự thú với Hoàng thượng: Sủng -6, Danh -3, không bị phạt.» and the hidden-and-told line «… mà giấu đi; … tâu lên, mang tội bất kính: Sủng -10, bị phạt.».
- `node dev/test/one-core-bind.js`: 1645 prints / 0 mismatches.
- Old save: quickcheck browser step «old save ok» (LIVE save loads, plays a buổi, 0 errors).
## QUICKCHECK
- Full `bash dev/tools/quickcheck.sh` on 88ab44e6 vs LIVE 918e1419: browser step **QUICKCHECK PASS** (open 2180 ms · old save ok · render 195/195, tab 286/289, buổi 1181/1094 ms, tasks>200ms 18/17); CORE GATES G1–G3 PASS, G4 5 hooks FAIL → A/B against `bash dev/tools/coregates.sh` on LIVE 918e1419 (same machine):

  | hook | branch (gate run) | branch alone | LIVE 918e1419 | verdict |
  |---|---|---|---|---|
  | 90-button-crawl | 600 s watchdog kill (rc 143) | **PASS 0 faults** (2400 s cap) | PASS | known watchdog flake under load; not worse |
  | 92b-look-family | FAIL 1 | — | FAIL 1 | same (known) |
  | 94-q-softlock | FAIL 2 (Thử tin cards after a tab change) | **PASS ×2** | PASS | load flake; no j92 on that path |
  | 95-next-dead | FIX-6 FAIL 4 | — | FIX-6 FAIL 4 | same (known) |
  | 96-noise-hygiene | TEXT-HYGIENE FAIL 1 (j52.js:55 data-why «§», not mine) + NOISE-DAY 0 days | — | same TEXT-HYGIENE FAIL 1 + NOISE-DAY over budget | same (known) |

- Browser step re-run on the restack 73138d31 vs LIVE ba9c62c8: **QUICKCHECK PASS** · open 2037 ms · old save ok · render 202/231, tab 302/311, buổi 1154/1255 ms, tasks>200ms 16/19.
- FLAG for the reviewer: «playableMs» (new life → first turn) new/live median 67/19 s on the first run, 29/19 s on the restack run (runs new 33/24/29 vs live 19/25/13 — they overlap; it includes the random «ban hoa → new life» rerolls). This unit adds nothing on that path but `wdNtOut` (O(1) per consort per month); please re-measure on your machine.

## HANDOVER (if a successor is needed): none — work done; FAIL 2 waits D (exact line above for whoever lands D).
