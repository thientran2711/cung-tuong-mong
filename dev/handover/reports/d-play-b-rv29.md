# RV-D-29 — review of review/d-play-b **b623b255** (worker report d-play-b.md) — VERDICT: **FAIL 2**

PRIORITY #1 CHECK: OD grep «thần nữ|tiểu nữ|dân nữ» 0 hits · «Nô tì» 0 · tú nữ register: none (L2240 / L1560 = name-reveal by rank + nết, untouched) · VANPHONG 2.2 L131–148 (peer rows L133/L134, servant rows L141/L143/L148) | LIVE 269f21d2 → main moved to 66db13f1 (kit only; `git merge-tree` main ⊕ branch CLEAN) | review/*: none on these lines | claims: worker session_01964izExFP1TUdGSyWKgEmP.
18 LAWS checked: 3, 4, 6b, 7, 11, 12, 14, 16, 17. KIT CHECK: no UI part added/changed (kitRows, kitModal notice, KK42 chip reused); kit-std-scan REPORT_ONLY = PASS branch / PASS LIVE (Fold + iPad).

## Gates rerun (built offline, CTM_IMG_BASE="", scratch only)
| gate | branch | LIVE 269f21d2 |
|---|---|---|
| d-play-b-gate Fold / iPad | PASS / PASS | FAIL 9 / FAIL 10 |
| worker MUTATE=1 Fold / iPad | FAIL 2 / FAIL 2 | — |
| **my mutation** (source: j87.js put back to LIVE, rebuilt) | gate FAIL 1 = the B58 cell only, Fold + iPad | — |
| d-play-b-touch (touchscreen.tap) Fold / iPad | PASS / PASS 2 of 3 (run 1: stance card not tapped, no name leak — flaky timing, nit) | FAIL 2 / FAIL 2 |
| dlgs_validate · one-core-guard · text-hygiene | 2681 scenes 0 err · PASS · PASS | same |
| oldsave-r1 (LIVE build → branch) | 16/16 | — |
| deletions vs LIVE | 0 | — |
Shots looked at (scratch, not kept): BÁO «Vào hầu: Một vị Quý phi, một vị Phi.» iPad 1180x820 + Fold 755x1000 (LIVE «Quý phi ???, Phi ???»).

Rows that hold: B16 (veil reader in k61Shown, every dialog), B28 data (SELX_TESTS 0 «thần thiếp»/«Con» to Thái hậu; other selection files only keep the bully's mock «Thần thiếp tạ ơn» and the foreign-princess lesson — correct), B30, B48 (137 «me» lines; sample read, sense kept), B52 list chips, B53 (knowsMaid uses real sources: srvM own master, j61 npcKnows, S.srv.fav night; probe cnv: Hoàng thượng / Thái hậu / Hoàng hậu → «ngươi»), B58 (number moves to its real owner — jffav realN(w,…), law 4), B62.

## FAIL list (for the worker)
1. **B27/B28 family not whole (law 11; contradicts the VANPHONG rows this unit ADDED, law 14).** Only the greeting wrappers (grSelf / grSay) learnt the tú nữ register; the ONE address core jvoice kAddr / kSay (VANPHONG §2: every quoted line) still speaks as a consort before the edict and leaks the girl's hidden future rank (OD 23/11 ~22:53Z: rank unknown until sắc phong).
   Repro (branch, origin thd, `selxDay1()`, rankStage(S)="tunu"): `kAddr(S,"emp").xung` = «thần thiếp» (also "th", "hh"); `kSay(S,"emp","{Xung} tạ ơn {goi}.")` = «Thần thiếp tạ ơn Hoàng thượng.»; `kAddr(S,G0)` = {goi «Thường tại», xung «tần thiếp», ten «Thường tại»} for a fellow tú nữ G0. Consumers: jchat fill → kSay (stage chatter of people standing there), every kSay/kLine quote in the tú nữ days.
   Fix: in jnseq §5 wrap kAddr (one core) with the same nsPre rules as grSelf/grSay — pre-edict speaker → Hoàng thượng/Thái hậu/Hoàng hậu: xung «thần nữ»; tú nữ ↔ tú nữ: muội/ta + tỷ tỷ/muội muội; {ten}/{goi} never a RANKS word for a nsPre person («Tú nữ»). Add a gate cell on kAddr/kSay (+ a jchat line) that FAILs on LIVE.
2. **B52 role word for men is one blanket «công tử» (law 6b / OD 29/11 «unknown = role word»).** jvoice unnamedAddr returns «công tử» for every k61Kind "man": probe (origin td, names unknown): Vương gia → «công tử», Thái y (of S.men) → «công tử» (while the court thái y gets «thái y»), Thị vệ, Sứ thần, Họa sư, Nhạc sư → «công tử». She SEES the role (k61Desc already says «một vị vương gia / thái y / thị vệ / sứ thần ngoại bang»); a prince called «công tử» is wrong register. Fix: read the role from the same source as k61Desc (e.role): vương gia → «vương gia», thái y → «thái y», thị vệ → «thị vệ», sứ thần → «sứ thần», họa sư/nhạc sư → «họa sư»/«nhạc sư»; «công tử» only for a man with no role. Extend the B52 gate cell to every S.men kind.

## Notes (not FAIL)
- «Ta ra mắt muội muội» (elder greets first with «ra mắt»): VANPHONG L134 gives the elder «tỷ» among close equals; the new row gives «ta» (strangers) — consistent with L133, no owner ruling touched. Optional polish for the writer, not an owner question.
- «thần nữ» row: no OD line; it follows VANPHONG's own expert source list (drama usage «Thần nữ … tham kiến Hoàng thượng»), adds a row for an uncovered case and changes no existing row → law 16 not broken, no owner question. MAIN may log it in OD as the coordinator's record.
- d-play-b-touch iPad stance tap flaky (1 of 3 runs missed the card) — harden the wait.
- «Vào hầu: Một vị Quý phi» capital after «:» = kit lead rule (worker open 4), fine.

## Worker open item 1 — ma ma answers «Nô tì …» (answer for FOREMAN D / MAIN): NO owner question (law 17)
- The 6 SELX_TESTS with asker "ma" (24 answers) are **never drawn**: jselxday selxTestPick is only called with selxRoyals() keys T / E / H (+ asker "any"); nothing asks with "ma" → dead content today.
- Their words are the cung-nữ intake voice («Nô tì vào làm cung nữ để có đồng lương…»), already ruled by VANPHONG 2.2 L141/L143/L148 (kẻ hầu / chế độ cung nữ → «nô tỳ»). Only the spelling differs: «nô tì/Nô tì» 60 hits in 7 files (j61, j68f, j68sd, jnotice, jselxd, jselxday, jsrvsp) vs «nô tỳ» 1495 → a text-hygiene spelling family for the wording keeper, not an owner question.

---
# DELTA re-review — review/d-play-b **eb3b841d** (D-PLAY-B-FIX; = merge of LIVE 66db13f1 + fix) — VERDICT: **PASS eb3b841d**

PRIORITY #1 CHECK: OD «thần nữ» 0 hits · rank hidden until sắc phong = OD 23/11 ~22:53Z · Hoàng thượng → consort only «nàng»/«ái phi» = OD 16/11 ~21:05Z (VANPHONG §2) · main 66db13f1 (branch is FF of it) · review/*: none · claims: D-PLAY-B-FIX.
KIT CHECK: no UI part touched (text cores only).

## FAIL 2 of r1 — fixed
1. jnseq §5 now wraps the ONE core kAddr, and jvoice kSay reads window.kAddr, so every kSay / kLine / jchat line goes through the wrap. **My whole-family pair scan** (`kAddr(sp,ls,{m})` for every speaker × listener pair that holds a pre-edict tú nữ: she, 2 tú nữ, emp/th/hh, the queen object, highest + lowest post-edict consort, cung nữ, thái giám, Tổng quản, Vương gia; 3 moods = 198 rows; forbidden: pre-edict xung thần thiếp/tần thiếp/vi thần/bổn cung/nô tỳ, any RANKS word / «nương nương» (other than Hoàng hậu) / «ái phi» in {goi}/{ten} of a tú nữ, «???»): branch **0 bad** · LIVE 66db13f1 has bad rows (e.g. «tỷ|muội muội|Đáp ứng», a hidden rank in {ten}). Samples: she → Hoàng thượng «thần nữ|Hoàng thượng» · tú nữ ↔ tú nữ «muội|tỷ tỷ» / «ta|muội muội» · → Quý phi «thần nữ|nương nương» · Hoàng thượng → tú nữ «trẫm|nàng» · Quý phi → tú nữ «bổn cung|muội muội» · cung nữ → tú nữ «nô tỳ|tiểu chủ».
2. k61RoleW (j22 MROLES) feeds both k61Desc and unnamedAddr: she → unknown Vương gia «vương gia», thái y «thái y», thị vệ «thị vệ», sứ thần «sứ thần», họa sư / nhạc sư by role; «công tử» only when there is no role.

## Gates (rebuilt offline, scratch)
| gate | branch eb3b841d | LIVE 66db13f1 |
|---|---|---|
| d-play-b-gate (12 cells) Fold / iPad | PASS / PASS | FAIL 11 / FAIL 11 |
| worker MUTATE=1 Fold / iPad | FAIL 4 / FAIL 4 | — |
| **my mutation** (source: the kAddr wrap removed + the «công tử» line put back, rebuilt) | FAIL 2 = exactly the two new cells (B27/B28 core, B52 men) | — |
| d-play-b-touch Fold / iPad | PASS / PASS | — |
| dlgs_validate · one-core-guard · text-hygiene | 2681 scenes 0 err · PASS · PASS | — |
| oldsave-r1 (LIVE 66db13f1 save → branch) | 16/16 | — |
| kit-std-scan REPORT_ONLY | PASS | PASS |
| deletions vs main · FF of main | 0 · yes | — |
The worker commit eb3b841d holds no index.html / sw.js; the built files on the branch come only from the main merge.

## VANPHONG 2.2 edit (widened «Tú nữ →» row + new row «Người khác → tú nữ»): no contradiction, no FAIL
- No existing row was changed (law 16), and nothing sits beside an older version (law 14).
- «không gọi Thường tại…, không nương nương» follows OD 23/11 ~22:53Z (rank hidden until the edict).
- «Hoàng thượng: nàng» follows OD 16/11 ~21:05Z (only nàng / ái phi; «ái phi» belongs to a consort with Sủng).
- Consort → tú nữ «muội muội» (cold «ngươi») and servant → «tiểu chủ» repeat the existing rows L132/L133/L141 and the landed jnseq grAddr (D-NOTICE-FIX).
- «thần nữ» has no OD line. It fills a case that had no row, using the drama usage from VANPHONG's own expert source. **FOR MAIN (record only, not an owner question):** log the two tú nữ rows in OD as the coordinator's wording record. Ask sếp only if MAIN thinks «thần nữ» to a phi tần needs her taste.

## Notes (not this unit)
- Tổng quản → her says «nô tỳ» (should be «nô tài» for a eunuch, VANPHONG L141): jvoice who() maps the S.court.tq object to a female servant. Same on LIVE (pre-existing), a who() family for E2/F.
