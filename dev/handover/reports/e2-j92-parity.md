# E2-J92-PARITY — her vs NPC on the same wardrobe events (j92 + jwd92b)
Seat: E2-J92-PARITY session_01DgYSWn3EUTvc4Xg83XhGXz (opus), depth 3, START_CTX ~4 % (get_session reads 0; est.), roll at ~44 %, ceiling 60 %.
Coordinator: FOREMAN E2 root-c2 session_01DgYSWmRAJq5PysHVQ2MewD. Branch: review/e2-j92-parity on LIVE 3edaeb16.

PRIORITY #1 CHECK: OD 6 hits j92/wdFrame (no ruling on NPC −6 vs her −10) | main dev/build/j92.js:398 (her BAL.eff.j92.sungWdNtMonth −10), j92.js:401 (NPC typed −6), j92.js:306 wdFrame typed −40, jwd92b.js:15 monthly NPC plant → wdFrame direct | review/* review/d-data-d bd7300aa + review/d-data-d-rv36 46f2d6ba (j92:306 base → BAL.actBac.giahoa, ducWdFrame on the jbaleff j92 line; nothing on 398/401/jwd92b/trial) | claims D-DATA-D-FIX (Foreman D) on j92:306 only; MAIN 220 20:35Z «if j92 is E2's, take it».
KIT CHECK: reuses existing lines only (sgOf / sgStat / balSg / fmt in the existing news, log and result-card lines); no new UI part.

## Overlap rule kept
- j92:306 (wdFrame base Bạc, Đức) is D-DATA-D's: NOT edited. The jbaleff `j92:{…}` line is edited by D too: NOT edited; new keys go in a separate `Object.assign(BAL.eff.j92,{…})` at the END of jbaleff.js.

## TABLE — before → after (law 1 two-way, law 4 one core, law 11 whole group)
Scan: every `p===S / t===S / a===S` branch and every typed number in j92.js + jwd92b.js on an event both sides can meet.

| # | Event | Her side (before) | NPC side (before) | After (both sides) |
|---|---|---|---|---|
| 1 | Ngự tứ lost/broken, kept quiet, then comes out (wdNtMonth) — Sủng | `BAL.eff.j92.sungWdNtMonth` −10 | typed `sung:-6` (j92:401) | both `BAL.eff.j92.sungWdNtMonth` |
| 2 | same — punishment level | typed `punish(S,…,2)` + card text `punishMonths(2)` | typed `punish(p,…,1)` | both `BAL.eff.j92.wdNtSev` (=2); her card text reads it |
| 3 | same — change shown | card «Tội bất kính» names Sủng + bị phạt | news line names no number; no log line | NPC news + log line name `sgOf(p,sungWdNtMonth)` + «bị phạt» (like her card) |
| 4 | same — monthly loss odds | typed `roll(clumsy?2.5:.8)` (same both) | same | `BAL.eff.j92.wdNtLoss` [clumsy, calm] (law 4 only) |
| 5 | Giá họa price — monthly NPC plant (jwd92b) | her act: `ACT.giahoa.f` = jecon price above base + wdFrame base = **econSchemePrice** (rank gap + guards) | monthly plant calls `wdFrame` direct = **base 40 only** | monthly plant calls `ACT.giahoa.f(v,t)` = the same priced path (jecon pays the part above base, wdFrame the base, refund on a j95c veto). j92:306 untouched |
| 6 | Theft verdict (framed, found guilty) — Danh | `BAL.eff.j92.danhGuilty` −10 | `BAL.rl.j92.danhWdFrameResolve_2` −10 (+ act face AOUT.giahoa) | ONE key `BAL.eff.j92.danhGuilty` (verdict line, her card, act face); `danhWdFrameResolve_2` removed from jbalarc |
| 7 | same — Sủng | `BAL.eff.j92.sungGuilty` −5 | `BAL.eff.j92.sungWdFrameResolve` −5 (+ act face) | ONE key `BAL.eff.j92.sungGuilty`; `sungWdFrameResolve` left unread on D's jbaleff line (remove after D-DATA-D lands; noted) |
| 8 | Defence odds — show evidence | `clearBase + 25 + eyes·clearMat` (typed 25), spends 1 evidence | no such road: `clearBase + eyes·clearMat + ev·10` with ALL evidence, none spent (typed 10) | `BAL.eff.j92.clearSpend` (25); NPC takes this road when she holds evidence and it is her best, spends 1 like her |
| 9 | Defence odds — ask for inquiry | `clearBase + eyes·clearMat + (traced?15:0) + (lost?ev·10:0)` (typed 15, 10) | (see 8) | `BAL.eff.j92.clearTrace` (15), `BAL.eff.j92.clearEv` (10); NPC's second road = the same formula (traced = 0: an NPC target gets no warning stage) |
| 10 | Defence — confess (Nhận lỗi) | road: item back, `danhGuilty_2` −5, no punishment | none: always tried to clear | NPC confesses when her best clear odds fall below `BAL.eff.j92.wdConfessBelow` (= BAL.odds.cut[1] 31, «Hiểm» or worse) — same item return + Danh |
| 11 | Cleared — what the framer loses | culprit Danh `danhWdFrameResolve` + `punish 2` + grudge `relAdd(cu,S,clear −15)`; she gains NO evidence | culprit Danh + `punish 2` + target gains `evWdFrameResolve` +1 evidence; NO grudge | both: Danh + punish `BAL.eff.j92.wdFrameSev` (=2, was typed) + grudge `clear` + target evidence `evWdFrameResolve`; her Minh oan card names the evidence |
| 12 | Tai mắt warning before a plant lands (her as target) | typed `eyes·6 + (watcher?15:0)` | (NPC target: wdSearch roll, BAL.ag.why) | `BAL.eff.j92.warnMat` (6), `BAL.eff.j92.warnWatch` (15) (law 4; mechanism unchanged) |
| 13 | Hặc sai phẩm ignored (wdAccuse) — accuser's Danh shown | line names `Danh −2` | Danh −2 applied, line names nothing | line names it for both (`wdNmC(a)` Danh …) |

Same on both sides already (no change): remarks (wdRemark), sell / pawn / redeem (wdSell/wdPawn/wdRedeem, one function), Hặc sai phẩm odds + outcomes (one wdAccuse), giá họa plant odds (oPlant), wrongful cry «không thấy gì» (one line), jwd92b cooldowns (one table), ngự tứ give/plant/sell bans.

Mechanism notes (not numbers; left as is, for Foreman E2): (a) when an NPC's lost ngự tứ comes out = npcTell (a real witness inside her house, npc-purpose); hers = roll wdHideCatch at due — the NPC has no confess / search road at the loss itself. (b) the monthly plant is an ACT.f call (no sent-servant confession roll of runAct), as NPC plans that call ACT.f directly (j95c note).

## Plan
Code on review/e2-j92-parity; parity test dev/test/e2-j92-parity.js (LIVE FAIL → branch PASS); quickcheck (perf + old save); real taps Fold 755x1000 + iPad 1180x820; scratch merge vs review/d-data-d-rv36.
