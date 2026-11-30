# E2-CONC-UP4 — child harm road + living-children target + consort cap (owner OD 30/11 ~13:25Z) — RV READY review/e2-conc-up4 bb2d3555
PRIORITY #1 CHECK ('CONC-UP4|kidharm|child harm|harem.cap'): OD 2 (OD 30/11 ~13:25Z = THE order; rates OD 30/11 ~06:40Z / L2920; 3-POOL L2934) | claims: row E2-CONC-UP4 (Foreman E2 13:36Z) | main: kidharm family j8 ACT kpoison/pond/kframe/ksab/musk/catswap, door P9 «Hại hoàng tự» (jdoor.js:212, her side, tiers), j51 heir plots (muted by the agent loop: jagharm npcAct mute), jagharm haOpts0 (kid acts only at danger band «sát hại»), BAL.harem.cap 20 (j27 roomFor) | review/*: conc-up3-r2 fa83c52d (base), e-n3-thai-rv-e2 bfccc456 (merged, not on LIVE) | reused: the acts, the NPC plan/tell/caught/evidence road (j40), conc-bot.js → pop-bot.js.
Worker session_01DgYSWnKPLFQchYC7rr5bUg (depth 2), coordinator FOREMAN E2 c1. START_CTX ≈ 4 % of 1M (roll at 44 %, ceiling 60 %).
KIT CHECK: no UI part touched (BAL + one logic module; deeds speak through existing news / evidence / witness cards).

## Base
review/e2-conc-up4 = review/conc-up3-r2 fa83c52d + merge LIVE 77352d20 (built-only conflicts) + merge review/e-n3-thai-rv-e2 bfccc456 (not on LIVE; assemble union + jpregroads/jgthai, jbal2 BAL.charge.w union) + this pass.

## BEFORE (measured, pop-bot.js 20 lives × 120 months, seeded SEED0 7000 + l·7919, IMMORTAL=1 = her own endings logged not played, so the palace runs 10 years)
Living children 5 y **28.9**, 10 y **47.0**; births ≈ 7 / yr; sảy ≈ 5.4 / yr; bệnh 0.5; yểu 2.2; **HẠI 0** (no NPC ever harmed a child in 200 life-years: j51 heir plots are muted by the agent loop, jagharm offers kid acts only at «sát hại» danger); consorts alive ≈ 10 (cap 20 never binds) but 30 enter and 31 die per life in 10 years (churn).

## PLAN (before → after), table posted before code
| knob | before | after | why |
|---|---|---|---|
| child harm road (jkharm.js, BAL.kidHarm) | none (0 harm / 10 y) | each consort monthly: chance = rate × Σ threat × stake × nết (cap pMax); threat son 3 > loved / bright công chúa 1.6–2.2 > công chúa 1; × eldest, Thái tử, mother rank, tư chất; × (1 + .25 × (n − 1)) per mother of many | owner (1); real acts via the NPC plan / tell / caught / 3-pool evidence road; law 1 (her children too) |
| BAL.mort.life.dice.kid.risk | 30 | 40 | allowed in the order |
| BAL.mort.birth.newbornP | 10 | 15 | allowed in the order |
| BAL.harem.cap (consorts alive incl. her) | 20 | 12 (tuned) | owner (3) readable harem |
| conception (concF, cyc.fert) | owner L2920 | unchanged | owner |
Target: living 5 y 10–14 (≤ 15), 10 y 14–18.

## WHAT CHANGED (code)
- **dev/build/jkharm.js** (new, last in assemble): the CHILD HARM ROAD. Monthly (wraps heirMonth: j3 month, j42 servant month, jkc — the palace lives on in every mode) each living consort (not cold palace / confined / holding a plan / a scheme still on its way) rolls ONCE: chance = BAL.kidHarm.rate × Σ threat × stake × nết, ≤ pMax. Threat per child (BAL.kidHarm.w): hoàng tử 3 × eldest 1.5 × Thái tử 1.5 × (1 + .6 × mother rank / 7) × bright (tư chất the palace knows: rumour tcR else tc ≥ 70) 1.4 > công chúa 1 × much-loved (fond ≥ 60) 1.6 × bright 1.4; a baby × .3 (no act reaches it, it still adds motive); a known pregnancy = 2 (musk). Per mother × (1 + .5 × (children − 1)) = more children, more motive. Stake: schemer with a son 1.5 / only daughters 1 / none .8; nết table (Xảo quyệt 2 … Ân cần .2); thân with the mother × .3; × (1 + oán/50). Only mothers she knows (j61 npcKnows, law 6).
- The act is a REAL act already in code (pond / kpoison / kframe / ksab on the chosen child, musk on a known pregnancy), run by the NPC's own mind road: big acts = v.plan + tell (mindTell, j43), a plot against HER child becomes a j70 Mưu kế plot she can see and foil (BAL.kidHarm.j70her); between NPC mothers the plain j40 plan (due in a few buổi). Landing = mindRun → runAct → ACT.f: the act's own odds, caught() watch, evidence into the 3 pools (evA), deathSentence / convict when caught, seenNPC news. The chosen child rides along (tKid / kidsOf / sonsOf read __kdhK; a j70 plot that names a child p.kid now strikes THAT child — law 6, also for old j70 kid plots). The j95 motive gate reads the real reason (e.g. «Hoàng tử X chắn đường con trai mình», «sợ X được lập Thái tử», «ghen vì Công chúa X được Hoàng thượng thương»). A sent servant's deferred deed (jptime) keeps the context until ACT.f runs.
- Her side (law 1 + law 2): unchanged — door P9 «Hại hoàng tự» (jdoor.js:212, ksab / musk / kframe / kpoison / catswap / pond, tiered by BAL.charge, ACT-MERGE J2) is the one flat set where she harms others' children; her children are targets like everyone's.
- **BAL (law 4)**: BAL.kidHarm (new, jbal2) · BAL.mort.life.dice.kid.risk 30 → 40 · BAL.mort.birth.newbornP 10 → 15 (both named in the order) · **BAL.harem.cap 20 → 8** (her + 7 consorts alive at most; the start harem of 10 shrinks to it by attrition, tuyển tú only fills the gap) · BAL.eff.j8.kpHit.lo 50 → 75 and pondDrown 45 → 75 (a poisoned bowl / a push into the pond kills as often as it should; same numbers for her act, law 1). Conception untouched (OD L2920).
- **j79 kpDeathP (law 4 + law 11, whole family)**: the «có thể chết» chance words on poison / kpoison / pond buttons read the act's BAL hit (BAL.rl.j8.hit, BAL.eff.j8.kpHit, BAL.eff.j8.pondDrown); they were typed copies — the poison one was already WRONG on LIVE (35..64 vs the real 45..74).
- **dev/measure/pop-bot.js + pop-table.js** (new robot): per-year palace population table, causes by hook (sảy / sảy by harm / bệnh / yểu / HẠI by whom / mother died), consort intake / deaths / lãnh cung. Walk = EVERY buổi passes (the old conc-bot walk jumped whole days: no NPC buổi, no scheme ever landed — kept as WALK=day). IMMORTAL=1 logs her own endings instead of playing them so the palace runs 10 years. Seeded.
- Fix on the way: my first draft named its table getter khB — the same name as jkh.js (Sức khỏe) → renamed kdh*; one-core-guard caught it.

## RESULT — 20 lives × 10 years each, seeded, same box, same walk
### BEFORE (conc-up3-r2 + LIVE 77352d20 + e-n3-thai bfccc456) — 20 lives (means per life; kids = the Emperor's living children incl. the 3–5 at the start)
| year | living children (min–max) | hers | sons | births (hers) | sảy | sảy by harm | bệnh | yểu | HẠI by NPC (on hers · son/dau) | HẠI by her | harm tries | mother died in birth | consorts alive | in | died | lãnh cung | other out |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 10.2 (8–13) | 0.5 | 4.8 | 6.9 (0.6) | 7.3 | 0.0 | 0.0 | 0.6 | 0.0 (0.0 · 0.0/0.0) | 0.0 | 0.0 | 0.4 | 9.6 | 0.5 | 0.9 | 0.0 | 0.0 |
| 2 | 15.3 (11–20) | 1.0 | 7.3 | 6.8 (0.7) | 6.3 | 0.0 | 0.1 | 1.6 | 0.0 (0.0 · 0.0/0.0) | 0.0 | 0.0 | 0.5 | 10.8 | 4.2 | 2.9 | 0.0 | 0.0 |
| 3 | 19.8 (14–26) | 1.6 | 9.6 | 6.7 (0.8) | 6.3 | 0.0 | 0.2 | 1.9 | 0.0 (0.0 · 0.0/0.0) | 0.0 | 0.0 | 0.5 | 9.8 | 2.8 | 3.7 | 0.1 | 0.0 |
| 4 | 23.6 (16–33) | 2.0 | 11.6 | 6.0 (0.7) | 6.0 | 0.0 | 0.2 | 2.0 | 0.0 (0.0 · 0.0/0.0) | 0.0 | 0.0 | 0.3 | 8.9 | 3.6 | 4.5 | 0.1 | 0.0 |
| 5 | 27.1 (19–36) | 2.4 | 13.1 | 6.0 (0.6) | 5.3 | 0.0 | 0.4 | 2.0 | 0.0 (0.0 · 0.0/0.0) | 0.0 | 0.0 | 0.3 | 11.5 | 6.4 | 3.9 | 0.1 | 0.0 |
| 6 | 31.7 (22–38) | 2.9 | 15.3 | 7.5 (0.8) | 5.8 | 0.0 | 0.5 | 2.3 | 0.0 (0.0 · 0.0/0.0) | 0.0 | 0.0 | 0.2 | 8.8 | 1.4 | 4.0 | 0.2 | 0.0 |
| 7 | 34.3 (22–40) | 3.4 | 17.0 | 5.1 (0.6) | 4.6 | 0.0 | 0.5 | 2.0 | 0.0 (0.0 · 0.0/0.0) | 0.0 | 0.0 | 0.3 | 8.3 | 4.1 | 4.6 | 0.0 | 0.0 |
| 8 | 36.8 (23–44) | 3.8 | 18.4 | 5.3 (0.8) | 4.2 | 0.0 | 0.7 | 2.1 | 0.0 (0.0 · 0.0/0.0) | 0.0 | 0.0 | 0.3 | 11.0 | 6.3 | 3.6 | 0.1 | 0.0 |
| 9 | 39.9 (24–50) | 4.0 | 20.1 | 7.2 (0.8) | 5.5 | 0.0 | 0.9 | 3.3 | 0.0 (0.0 · 0.0/0.0) | 0.0 | 0.0 | 0.2 | 9.6 | 3.1 | 4.5 | 0.1 | 0.0 |
| 10 | 42.1 (25–54) | 4.0 | 20.6 | 5.8 (0.5) | 5.1 | 0.0 | 1.1 | 2.4 | 0.0 (0.0 · 0.0/0.0) | 0.0 | 0.0 | 0.1 | 8.7 | 3.5 | 4.3 | 0.0 | 0.0 |

10-year totals per life: births 63.2 · sảy 56.3 (+ by harm 0.0) · bệnh 4.5 · yểu 20.3 · HẠI 0.0 · consorts in 36.0 / died 37.0 / lãnh cung 0.8 / other 0.0


### AFTER (review/e2-conc-up4) — 20 lives (means per life; kids = the Emperor's living children incl. the 3–5 at the start)
| year | living children (min–max) | hers | sons | births (hers) | sảy | sảy by harm | bệnh | yểu | HẠI by NPC (on hers · son/dau) | HẠI by her | harm tries | mother died in birth | consorts alive | in | died | lãnh cung | other out |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 5.9 (3–9) | 0.3 | 2.4 | 4.1 (0.5) | 5.5 | 1.5 | 0.0 | 0.9 | 1.3 (0.0 · 0.9/0.3) | 0.0 | 13.8 | 0.1 | 7.0 | 1.5 | 4.2 | 0.3 | 0.0 |
| 2 | 8.2 (2–13) | 0.8 | 3.6 | 4.3 (0.7) | 3.6 | 1.3 | 0.0 | 1.4 | 0.6 (0.0 · 0.3/0.3) | 0.0 | 6.3 | 0.2 | 6.7 | 3.2 | 3.5 | 0.1 | 0.0 |
| 3 | 10.1 (6–16) | 1.1 | 4.8 | 4.0 (0.6) | 3.9 | 0.6 | 0.1 | 1.4 | 0.6 (0.1 · 0.2/0.3) | 0.0 | 5.1 | 0.3 | 6.3 | 3.4 | 3.6 | 0.1 | 0.0 |
| 4 | 11.3 (6–15) | 1.1 | 5.8 | 3.3 (0.6) | 3.8 | 0.8 | 0.1 | 1.6 | 0.3 (0.3 · 0.1/0.2) | 0.0 | 5.7 | 0.1 | 6.6 | 4.2 | 3.9 | 0.1 | 0.0 |
| 5 | 12.7 (8–19) | 1.3 | 6.9 | 3.5 (0.5) | 4.0 | 0.5 | 0.3 | 1.3 | 0.5 (0.1 · 0.3/0.1) | 0.0 | 6.0 | 0.3 | 6.7 | 4.2 | 4.1 | 0.1 | 0.0 |
| 6 | 14.1 (10–22) | 1.4 | 7.8 | 3.4 (0.5) | 4.2 | 1.1 | 0.3 | 1.3 | 0.5 (0.3 · 0.3/0.1) | 0.0 | 5.8 | 0.3 | 6.5 | 4.0 | 4.0 | 0.3 | 0.0 |
| 7 | 15.1 (10–24) | 1.5 | 8.5 | 3.4 (0.7) | 3.6 | 0.7 | 0.3 | 1.6 | 0.6 (0.2 · 0.3/0.3) | 0.0 | 8.2 | 0.2 | 6.4 | 4.3 | 4.4 | 0.2 | 0.0 |
| 8 | 16.1 (11–22) | 1.3 | 8.9 | 3.3 (0.4) | 4.4 | 0.8 | 0.4 | 1.3 | 0.7 (0.5 · 0.3/0.3) | 0.0 | 6.8 | 0.3 | 6.8 | 4.6 | 4.0 | 0.3 | 0.0 |
| 9 | 17.4 (12–24) | 1.4 | 9.7 | 4.0 (0.6) | 3.8 | 0.3 | 0.6 | 1.7 | 0.4 (0.3 · 0.3/0.1) | 0.0 | 5.7 | 0.3 | 6.5 | 3.9 | 4.0 | 0.1 | 0.0 |
| 10 | 17.8 (13–24) | 1.4 | 9.6 | 2.9 (0.6) | 4.0 | 0.6 | 0.4 | 1.6 | 0.6 (0.3 · 0.2/0.3) | 0.0 | 5.5 | 0.3 | 6.4 | 3.8 | 3.9 | 0.1 | 0.0 |

10-year totals per life: births 36.1 · sảy 40.8 (+ by harm 8.2) · bệnh 2.5 · yểu 14.0 · HẠI 5.8 · consorts in 37.1 / died 39.5 / lãnh cung 1.7 / other 0.0


Targets (OD ~13:25Z (2)): 5 y ≈ 10–14 → **12.7** ✓ (spread 8–19: 3 of 20 lives above 15) · 10 y ≈ 14–18 → **17.8** ✓ (13–24). Consorts alive ≈ 10 → **≈ 6.5** (+ her). Births 6.3 → 3.6 / yr (fewer consorts; conception rate per night unchanged). HẠI 0 → ≈ 0.6 kills / yr + ≈ 0.8 unborn lost to musk / yr; harm tries ≈ 6 / yr (most are caught → evidence, punishment).

## FOR MAIN — short table for sếp (Vietnamese labels; means of 20 lives; «Phi tần» = consorts alive besides her)
| Năm | Con sống (trước → sau) | Con của nàng | Sinh / năm | Sảy thai | Bệnh | Yểu | Bị hại | Phi tần |
|---|---|---|---|---|---|---|---|---|
| 1 | 10 → **6** | 0.5 → 0.3 | 6.9 → 4.1 | 7.2 → 7.0 | 0.0 → 0.0 | 0.6 → 0.9 | 0.0 → 1.2 | 10 → 7 |
| 2 | 15 → **8** | 1.0 → 0.8 | 6.8 → 4.2 | 6.2 → 4.8 | 0.1 → 0.0 | 1.6 → 1.4 | 0.0 → 0.6 | 11 → 7 |
| 3 | 20 → **10** | 1.6 → 1.1 | 6.7 → 4.0 | 6.3 → 4.5 | 0.2 → 0.1 | 1.9 → 1.4 | 0.0 → 0.6 | 10 → 6 |
| 4 | 24 → **11** | 2.0 → 1.1 | 6.0 → 3.3 | 6.0 → 4.5 | 0.2 → 0.1 | 2.0 → 1.6 | 0.0 → 0.3 | 9 → 7 |
| 5 | 27 → **13** | 2.4 → 1.3 | 6.0 → 3.5 | 5.3 → 4.5 | 0.4 → 0.3 | 2.0 → 1.3 | 0.0 → 0.5 | 12 → 7 |
| 6 | 32 → **14** | 2.9 → 1.4 | 7.5 → 3.4 | 5.8 → 5.3 | 0.5 → 0.3 | 2.3 → 1.2 | 0.0 → 0.5 | 9 → 6 |
| 7 | 34 → **15** | 3.4 → 1.5 | 5.1 → 3.4 | 4.6 → 4.3 | 0.5 → 0.2 | 2.0 → 1.6 | 0.0 → 0.6 | 8 → 6 |
| 8 | 37 → **16** | 3.8 → 1.2 | 5.3 → 3.3 | 4.2 → 5.2 | 0.7 → 0.4 | 2.1 → 1.2 | 0.0 → 0.7 | 11 → 7 |
| 9 | 40 → **17** | 4.0 → 1.4 | 7.2 → 4.0 | 5.5 → 4.0 | 0.9 → 0.6 | 3.2 → 1.7 | 0.0 → 0.4 | 10 → 6 |
| 10 | 42 → **18** | 4.0 → 1.4 | 5.8 → 2.9 | 5.1 → 4.7 | 1.1 → 0.4 | 2.4 → 1.6 | 0.0 → 0.6 | 9 → 6 |

## FOR MAIN — things to know (honest)
1. **Her own children in the robot fall too: 4.0 → 1.4 alive at 10 y** (her births ≈ 0.6 / yr both builds — the robot keeps her at Sủng 25, rank ≥ 2 and never defends). NPC harm on her children ≈ 0.3 / yr. She has the defences already in game (Canh chừng cung / con, Thử độc, kidGuard, j70 plot foil) — the robot plays none. If sếp feels it too harsh, the lever is BAL.kidHarm (threat weights / rate); I kept law 1 (same table for her children).
2. **Consort churn stays high**: ≈ 37 enter and ≈ 39 die per 10 years in both builds (deaths ≈ 4 / yr: lifespan dice, childbirth, executions of caught schemers). The cap makes the harem SMALL (≤ 7 + her), not stable; the churn is a separate lane (consort mortality) — not touched here.
3. A single life can still reach 19 at 5 y (3 / 20 lives > 15): it is the spread of the seeded dice, mean on target.

## Tests (this branch)
one-core-guard PASS (after the rename) · quickcheck perf PASS (below) · button-crawl PASS (re-run) · preg-seq PASS (Fold + iPad) · preg-due PASS · preg-roads PASS (Fold + iPad, real taps) · preg-rate only «peak notice not logged» (= LIVE, pre-existing) · 0 page errors in 40 × 10-year robot lives.

## Perf + gates (MAIN 213 rule: interleaved A/B vs LIVE)
- **quickcheck perf, 6 + 6 runs interleaved, review/e2-conc-up4 bb2d3555 vs LIVE 77352d20, same box: QUICKCHECK PASS** — medians new/live: render 293/308 ms, tab 718/638 ms, **buổi 2578/2627 ms**, **tasks>200 ms 60/57** (+5 %, gate 30 %), longTaskMax 3952/3710; open 2455 ms 0 errors; old LIVE save loads + plays a buổi, 0 errors. (A first full quickcheck.sh run was cut by my own 50-min timeout inside perf; perf re-run alone with dev/tools/quickcheck.js, same args.) The child-harm month is one pass over ≤ 7 consorts × their known mothers' children — no per-buổi cost.
- Core gates (quickcheck.sh G1–G5): G1 one-core-guard / bind / c6cancel / khac / text / textrule PASS, G2 rules PASS, G3 kit PASS, webkit syntax + boot, odds-cap, co-op one world, mk-layer, manifest, npc-purpose, dialog-fixed, dead-card, look-dedupe, look-family, press-keep, q-softlock, kit-std-scan, noise-hygiene PASS. Two FAIL, neither from this pass:
  - **95-next-dead «FIX-6 FAIL 4»** (stale S.mg heal, Fold + iPad part B): the SAME on the base without this pass (conc-up3-r2 + LIVE + e-n3-thai, FAIL 4) and LIVE 77352d20 itself gives FAIL 2 on this box → pre-existing / base, not jkharm (no S.mg code touched). Lander / RV-E2 re-check.
  - **90-button-crawl**: inside quickcheck.sh the crawler crashed at its 600 s limit on a loaded box (browser closed) + «ring floor» row; **re-run alone on review/e2-conc-up4: BUTTON CRAWL GATE PASS · 0 sure faults** → box load, not this pass.

## RV-E2-7 side finding (56 % of her nights in the 1-month ở cữ read «Không có»)
Not in my path: it is the night draw (j8 night flow), owned now by E2-NIGHT-FLOW (review/e2-night-flow, OD 30/11 ~13:35Z / ~13:50Z). Listed for that seat; untouched here.
