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
