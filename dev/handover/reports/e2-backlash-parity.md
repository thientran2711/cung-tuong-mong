# E2-BACKLASH-PARITY — one backlash for a failed blood-test accuser (law 1 two-way + law 4 one core + law 3 clear result)

Seat E2-BACKLASH-PARITY (opus worker of FOREMAN E2 root-c1 session_01DgYSWnTfenCcHiR8z79tmA). Worker session_01DgYSWooMrKUBEQuJkw8ibv, depth 2. START_CTX ~3 % (own estimate; get_session reads 0).
Branch **review/e2-backlash-parity** from review/e2-blood-parity-rv-e2 89685454 (= LIVE 705128c6 + e2-blood-parity 37f840fb + e2-roll-pct f2ad8513).

PRIORITY #1 CHECK: OD L192, L1401 (nghiệm máu nhận thân, two-way; accuser takes the backlash), L1409 (lệch sổ → blood test; two-way) | main jroute.js rtNgWin / rtNgNpcRes / PEND.rtNgNpc (LIVE 705128c6) | review/* review/e2-blood-parity-rv-e2 89685454 (base; RV-E2-58 §5 ruling b = this unit), review/e2-n16-cards-u2-rv3-e2 e699bf6b (#13 «Đổi bát» wraps rtNgNpcRes + PEND.rtNgNpc oil road) | claims none on backlash.
KIT CHECK: no UI part touched (log lines + one option face text inside the existing rtOpt card; punish BÁO card unchanged).

## 0. TABLE BEFORE CODE (sent to Foreman E2 before coding)

### 0.1 Whole family (law 11): every place where an accuser fails because the blood mixes
| # | road | accused mother | accuser | backlash code today |
|---|---|---|---|---|
| A1 | foe forces the test (monthly, rtNgFoeTry) | **her** | NPC foe | rtNgWin |
| A2 | same | NPC | NPC foe | rtNgNpcAuto → rtNgNpcRes |
| B1 | lệch sổ (jkh khWorld) | **her** | NPC with ≥ accEv | rtNgSet → rtNgWin |
| B2 | same | NPC | NPC | khNgNpc → rtNgNpcRes |
| B3/C | she demands (lệch sổ card jkh «ngl_» / tư thông evidence card «ngn_») | NPC | **her** | PEND.rtNgNpc fin |
| D | witness of her affair reports (rtReport) | **her** (tf child: mixes only through her own tricks) | NPC witness | rtNgSet → rtNgWin |
| E | she asks herself / the Emperor orders (acc "emp") | her | Hoàng thượng | no person to punish (RV("emp") = null) — unchanged |
| F | N16 #13 «Đổi bát» (not on this base; e699bf6b) | NPC (wrapper on rtNgNpcRes) / her (rtNgSet wrapper sets N.oil) / NPC when she oils (PEND.rtNgNpc → cv2NgMom) | either | reaches the same three codes; the wrapper passes `oil=false` once the mother swapped, so the "oiled but cleared" fact is lost on the NPC side → see 0.3 |

### 0.2 Before → after, per road × accuser side (what the failed accuser loses)
| road · accuser → mother | Sủng | Danh | oán | punish | oiled bowl and the blood still mixes | line names who lost what |
|---|---|---|---|---|---|---|
| A1/B1/D · NPC → **her** (rtNgWin) BEFORE | 0 | 0 | accuser → her +30 (`route.oan.ngWin`) | level 2 (giáng possible, else cấm túc) | **death** (deathSentence «gian lận khi trích huyết nghiệm thân»; also «Tố ngược» win) | only her gain; punish line names the accuser |
| A2/B2 · NPC → NPC (rtNgNpcRes) BEFORE | −10 | −8 (`route.demandFail`) | mother → accuser +40 (`ngh.accOan`) | level 1 (`ngh.accPun`, cấm túc) | **level 1 only** (mother's alum beats the oil, or #13 swap) | «X mang tội vu cáo» (no numbers) |
| B3/C · **her** → NPC (PEND.rtNgNpc) BEFORE | −10 | −8 | mother → her +40 | level 1 | n/a on this base (her oil = never mixes); with #13 swap → level 1 only | «ngươi mang tội vu cáo» (no numbers in the log) |
| **AFTER — every road, any accuser (ONE function `rtNgBack(acc, mom, oiled)`, ONE key set `BAL.ngh.back`)** | **−10** | **−8** | **mother → accuser +40** | **level 2** (giáng possible) | **death** (same deathSentence, same reason words) | **«<Accuser> mang tội vu cáo phi tần: Sủng −10 · Danh −8 · <Mother> oán <accuser> +40.»** then the punish / death line (real numbers after pacing) |

Values adopted (no new number; each is today's value of one side, the heavier one per field):
- Sủng −10 / Danh −8 = `route.demandFail` (her demand + NPC↔NPC). The NPC→her side had none: a false accusation that costs nothing is the split itself.
- punish level 2 = rtNgWin's (NPC→her). Heavier + more dramatic (giáng possible); the punish line already says «vì vu cáo phi tần».
- oán 40 = `ngh.accOan`, direction **mother → accuser** (2 of 3 sites + the jbal2 block comment «Backlash … the same for her and every NPC accuser»). For her as the mother this becomes «Ngươi oán X +40» (her own grudge book S.ro); the old accuser → her +30 goes away (one direction, one number). **Foreman: say stop if you want the accuser → mother direction instead.**
- oiled and still cleared = death (rtNgWin's). The NPC side gets it whenever the oil was in the bowl and the blood mixed anyway.
- Keys: `BAL.ngh.back = {sung:-10, danh:-8, oan:40, pun:2}`; removed: `route.demandFail`, `ngh.accOan`, `ngh.accPun`, `route.oan.ngWin` (one core: nothing else reads them; her demand face prints `BAL.ngh.back`).
- Her side change (LIVE result moves): her own false demand now = punish level 2 (giáng possible) instead of cấm túc; her face «Nghiệm ngay thẳng» Mất row says so. NPC → her: the accuser now also loses Sủng/Danh.

### 0.3 #13 «Đổi bát» (N16 unit 2, not on this base)
`rtNgNpcRes(v,k,acc,oil,oiled)` gets a 5th arg `oiled` (= the bowl was oiled even if the oil was voided; default = `oil`). The N16 lander adds `X.oil` as that 5th arg in its rtNgNpcRes wrapper and calls `fin(sh, true)` in its PEND.rtNgNpc swap branch; no other N16 line changes. Written as a FOR N16 LANDER line in §4.

### 0.4 Not in this unit (noted)
- A guilty NPC mother's alum beats an NPC accuser's oil (rtNgNpcRes) but not her oil (PEND.rtNgNpc frame road: oil success = never mixes). Result rule, not backlash → foreman/parking lot.
