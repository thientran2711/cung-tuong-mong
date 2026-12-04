# D-FACE-PACE-5 — reputation-title / gear share in the faces (laws 1 + 3 + 4 + 11)

PRIORITY #1 CHECK: OD — no new ruling on title pace; main LIVE a98f9b96 at start (now 8da3277f, B cpn); review/d-face-pace-3-r2 cc4ae454 (RV-D-46 PASS, D BUNDLE 18, not on main yet → this unit sits on top of cc4ae454, restack when bundle 18 lands); claims d-face-pace-5 = me. Reused: jstatpace spSee / spPiece / spPieceOf / spPart, j1 fmt / sgStat / sgOf / sgRange, jsgmark sgSee, rgSay (one range sayer), affPreview (AFF_DRY dry run), face-pace-ab2 harness, lib/face-pace-page.js. Read reports d-face-pace-3.md + rv-d-46.md (observation 1 «tiếng xấu»).
KIT CHECK: text + logic only — no chip / row / frame / size / KIT_SIZE / KIT_FIG hunk; ranges use the existing «a đến b» wording via rgSay.
START_CTX ≈ 3 % (estimate); finished inside the budget.

Branch: **review/d-face-pace-5 7bb63f5a** (2 commits on cc4ae454: f0f2a03f + 7bb63f5a). Root index.html not committed (built by build_site.sh at land time).

## Cause
jdh `addGains` (wrapping `apply` for her and `ap` for NPCs) adds gear shares (gSung / gDanh / gBac / gTren / gTrung, 1/d each) and jdh3 `dhRepG` reputation-title shares (gain ±1/d; a «tiếng xấu» danhLoss makes a Danh loss 1/d heavier, e.g. tham ×1.5) AFTER the face was printed. jdh `affAdd` adds her «hau» titles / gHau gear to a consort's liking. No face printer folded any of it: face «Danh -10», real -15; fractional shares round by chance (fr), so the true result can be one of two numbers.

## Fix (one preview path = the same functions the result uses)
- jdh `fr` / `addGains` / jdh3 `dhRepG` take a mode `m` (0 low end, 1 high end, undefined = live roll, unchanged). New `dhTi(p,k,v,m)` / `dhTiR` run the real `addGains` on a copy; `hauX` is the real affAdd share, exported as `dhHauTi`.
- jstatpace: `SP_TM` (rounding end for previews), `spTi` (fold title + gear share), `spAt` / `spRg` (run a face twice, low/high end), `spHas` / `spHauHas` (second pass only when a share exists → text byte-same otherwise), `spSay` / `spSeeSay`. spSee folds spTi for danh / th / hh; spSeeRel folds the hau share per positive liking cause; spPiece / spPieceOf / spPart fold and print `rgSay(a,b)` when the ends differ.
- j1 fmt / sgStat / sgOf / sgRange, jsgmark sgSee, j9 affSg, jaudit aaSee, jffav seeV / fxT, jhtseek htsDnP: same fold + range.
- 97 sites in 28 files `balSg|affTxt(spSee("rel|hh",…))` → `spSeeSay(…)` (range when the hau share rounds by chance).
- jkcg:111, jty:165: `spPieceOf(…,1)` raw flag (these write the stat directly, no addGains → no share shown).
- jss:230 rival gain result line: measured before/after `ap` (was printing HER title share on an NPC line).
- affPreview dry run (AFF_DRY) no longer draws Math.random in the jdh affAdd wrapper: it takes the SP_TM end.

## Scan (law 11) — python3 dev/test/face-pace-5-scan.py
## amount-changing wrappers of the stat funnels
| wrapper | how the face sees it |
|---|---|
| j28.js affAdd | trust trait -> affPreview / aaMulRange (AFF-PREVIEW, earlier units) |
| j28.js oanAdd | slight trait -> aaMulRange / pvOan (earlier units) |
| jagknow.js ap | moves o.mat (Tai mắt) to the tai-mắt list; no stat amount rescaled |
| jbal2.js ap | poisonX, NPC side, same |
| jbal2.js apply | poisonX on Sức during a j70 poisoning (__pz70) -> no face prints that Sức (result line only) |
| jcmood.js apply | court mood th / hh -> already in spSee / hhSee (EV-FACE-RESCAN-2) |
| jdh.js affAdd | hauX (her gHau gear + «hau» titles) -> spSeeRel per cause + affSg / affPreview (AFF_DRY takes the SP_TM end, no random draw) |
| jdh.js ap | addGains (gear + titles) -> spPieceOf / sgOf / sgSee (NPC), range when it rounds by chance |
| jdh.js apply | addGains (gear + titles) -> jstatpace spTi (fmt / spPiece / spPart / sgSee / spSee / jffav / jhtseek), range when it rounds by chance |
| jfeel.js affAdd | feeling vui -> affPreview (dry run of the chain) |
| jmood.js affAdd | her mood bar -> affPreview (dry run of the chain) |
| jtalkset.js affAdd | talk-set cap -> affPreview |
| jtrong.js affAdd | trongMul during a witnessed deed (TR_DEED) -> affPreview when set |
| jtrong.js oanAdd | trongMul during a witnessed deed -> not a stat of a title; out of scope (no title) |

## face printers (all fold the share; count of call sites)
| printer | sites |
|---|---|
| fmt | 169 |
| spPiece | 281 |
| spPieceOf | 33 |
| sgStat | 108 |
| sgOf | 31 |
| sgRange | 5 |
| spPart | 16 |
| spGainOr | 3 |
| affSg | 51 |
| pvQuy | 72 |
| pvOan | 61 |
| spSeeSay | 98 |
| htsDnP | 3 |

raw `balSg|affTxt(spSee("rel|danh|th|hh", …))` sites (print one number, no share range): 0
spPieceOf sites: 32 (raw writes flagged with the 5th arg: jkcg.js, jty.js)

## Probe — node dev/test/face-pace-5.js . [--table]
Holder her + one NPC consort × titles none / tham / hien / niebann / thatduc / tham+thatduc / quocsac / trithu / cankiem × stat level × amount, fresh life and week 17 (played on, cards answered). Each row: face read, real rule run 120 seeded + 2 forced draws, state restored. PASS row = every real result inside the face AND both face ends reached. 1578 rows (1398 with titles).

| build | her no title | npc no title | her titles | npc titles | rel none | rel cankiem | result |
|---|---|---|---|---|---|---|---|
| LIVE (cc4ae454) | 120 / 0 FAIL | 54 / 0 | 960 / **146** | 432 / **71** | 6 / 0 | 6 / **3** | FAIL 220 |
| new run 1 | 120 / 0 | 54 / 0 | 960 / 0 | 432 / 0 | 6 / 0 | 6 / 0 | PASS |
| new run 2 | same | | | | | | PASS |
| new run 3 | same | | | | | | PASS |

Sample rows (new):
| phase | who | titles | stat | lv | n | face | shows | real |
|---|---|---|---|---|---|---|---|---|
| fresh | her | none | danh | 50 | -10 | fmt | Danh -10 | -10 |
| fresh | her | tham | danh | 50 | -10 | fmt / spPiece | Danh -15 | -15 (LIVE showed Danh -10) |
| week 17 | her | tham | danh | 50 | -3 | fmt | Danh -5 đến -4 | -5, -4 (LIVE showed Danh -3) |
| week 17 | her | hien | danh | 50 | -10 | fmt | Danh -15 | -15 |
| week 17 | her | cankiem | danh | 50 | -10 | fmt | Danh -10 | -10 |
| fresh | npc | none | danh | 50 | 9 | spPieceOf | Danh +5 | 5 |
| fresh | rel | cankiem | rel | | 4 | affSg | thiện cảm +3 đến +4 | 3, 4 |
| week 17 | rel | cankiem | rel | | 15 | affSg | thiện cảm +10 đến +11 | 10, 11 |

fmt rows where her stat clamp bites (fall past 0): 42 — pre-existing (fmt prints both the face and the post-apply log line fixed by jlogsync, so it cannot clamp; spPiece, the face printer, does). Listed apart, not counted.

## Mutation proof
| mutation | result |
|---|---|
| mut1 spTi = no-op | FAIL 215 (her 146, npc 69) |
| mut2 no range (low end only) | FAIL 124 (her 85, npc 39) |
| mut3 hau dry run fixed at low end | FAIL 4 (rel) |

Other gates on new: face-pace-4 PASS (119 rows), face-pace-3 PASS.

## A/B (face-pace-ab2, seeds 1-5 × 240 rounds)
- vs LIVE: logged calls equal, RNG draws differ by design — LIVE's affPreview dry run drew Math.random for hau holders (a preview that moved the RNG stream; law 3 bug). So LIVE vs new is not byte-same.
- Control build (LIVE + only those dry-run draws suppressed) vs new: logged calls equal, cards answered equal, RNG A/B equal on all 5 seeds (92750 / 85445 / 153248 / 84542 / 107996). Round hashes differ only in `S.logs` text (checked path by path: only `.S.logs.#`), i.e. the faces/result lines now say the real number. Live game numbers byte-same apart from the removed preview draw.

## Residuals (not in this unit)
- fmt clamp past 0 (above), pre-existing.
- NPC `fmtOf` and jty:115/117 result lines are raw writes (no addGains) → correctly no share.
- spSeeRel applies the hau share to n already × nết (approximation of the order inside affAdd; probe rows pass).
- Her raw-write Danh faces (code paths writing S.danh directly) not audited here; gear not in the probe (same addGains path as titles).
- Additive odds kinds (phuc / muu / kin / don / thi / nghe / suc) go through their own odds functions, no face of an addGains amount.

## Handover
Done; nothing pending except restack on LIVE once D BUNDLE 18 lands (clean: this unit only adds on top of cc4ae454).
