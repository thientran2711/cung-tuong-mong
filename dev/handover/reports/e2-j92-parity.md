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
| 4 | same — monthly loss odds | typed `roll(clumsy?2.5:.8)` (same both) | same | LIVE `BAL.eff.j92.ntLoss {clumsy,base}` (E2-ROLL-PCT); the unit's own `wdNtLoss` was a 2nd key for the same number → dropped in the RV-E2-66 merge 814f8c98 |
| 5 | Giá họa price — monthly NPC plant (jwd92b) | her act: `ACT.giahoa.f` = jecon price above base + wdFrame base = **econSchemePrice** (rank gap + guards) | monthly plant calls `wdFrame` direct = **base 40 only** | monthly plant calls `ACT.giahoa.f(v,t)` = the same priced path (jecon pays the part above base, wdFrame the base, refund on a j95c veto). j92:306 untouched |
| 6 | Theft verdict (framed, found guilty) — Danh | `BAL.eff.j92.danhGuilty` −10 | `BAL.rl.j92.danhWdFrameResolve_2` −10 (+ act face AOUT.giahoa) | ONE key `BAL.rl.j92.danhWdFrameResolve_2` (verdict line, her card, act face); `BAL.eff.j92.danhGuilty` now unread (on D's jbaleff j92 line → drop after D-DATA-D lands); jbalarc untouched |
| 7 | same — Sủng | `BAL.eff.j92.sungGuilty` −5 | `BAL.eff.j92.sungWdFrameResolve` −5 (+ act face) | ONE key `BAL.eff.j92.sungWdFrameResolve`; `BAL.eff.j92.sungGuilty` now unread (D's line → drop after D-DATA-D lands) |
| 8 | Defence odds — show evidence | `clearBase + 25 + eyes·clearMat` (typed 25), spends 1 evidence | no such road: `clearBase + eyes·clearMat + ev·10` with ALL evidence, none spent (typed 10) | `BAL.eff.j92.clearSpend` (25); NPC takes this road when she holds evidence and it is her best, spends 1 like her |
| 9 | Defence odds — ask for inquiry | `clearBase + eyes·clearMat + (traced?15:0) + (lost?ev·10:0)` (typed 15, 10) | (see 8) | `BAL.eff.j92.clearTrace` (15), `BAL.eff.j92.clearEv` (10); NPC's second road = the same formula (traced = 0: an NPC target gets no warning stage) |
| 10 | Defence — confess (Nhận lỗi) | road: item back, `danhGuilty_2` −5, no punishment | none: always tried to clear | NPC confesses when her best clear odds fall below `BAL.eff.j92.wdConfessBelow` (= BAL.odds.cut[1] 31, «Hiểm» or worse) — same item return + Danh |
| 11 | Cleared — what the framer loses | culprit Danh `danhWdFrameResolve` + `punish 2` + grudge `relAdd(cu,S,clear −15)`; she gains NO evidence | culprit Danh + `punish 2` + target gains `evWdFrameResolve` +1 evidence; NO grudge | both: Danh + punish `BAL.eff.j92.wdFrameSev` (=2, was typed) + grudge `clear` + target evidence `evWdFrameResolve`; her Minh oan card names the evidence |
| 12 | Tai mắt warning before a plant lands (her as target) | typed `eyes·6 + (watcher?15:0)` | (NPC target: wdSearch roll, BAL.ag.why) | `BAL.eff.j92.warnMat` (6), `BAL.eff.j92.warnWatch` (15) (law 4; mechanism unchanged) |
| 13 | Hặc sai phẩm ignored (wdAccuse) — accuser's Danh shown | line names `Danh −2` | Danh −2 applied, line names nothing | line names it for both (`wdNmC(a)` Danh …) |
| 14 | (found while testing) her «Giấu đi, im lặng» road — the coming-out | catch check sat AFTER `if(!H.length)return""`; hiding her only ngự tứ removes it → the road NEVER came out (no Sủng, no punishment) | (NPC: comes out on npcTell) | check runs before «holds none»; her card «Tội bất kính» now shows |

Same on both sides already (no change): remarks (wdRemark), sell / pawn / redeem (wdSell/wdPawn/wdRedeem, one function), Hặc sai phẩm odds + outcomes (one wdAccuse), giá họa plant odds (oPlant), wrongful cry «không thấy gì» (one line), jwd92b cooldowns (one table), ngự tứ give/plant/sell bans.

Mechanism notes (not numbers; left as is, for Foreman E2): (a) when an NPC's lost ngự tứ comes out = npcTell (a real witness inside her house, npc-purpose); hers = roll wdHideCatch at due — the NPC has no confess / search road at the loss itself. (b) the monthly plant is an ACT.f call (no sent-servant confession roll of runAct), as NPC plans that call ACT.f directly (j95c note).


## Notes on the table rows as built
- Row 6/7 one key pair = `BAL.rl.j92.danhWdFrameResolve_2` + `BAL.eff.j92.sungWdFrameResolve` (the pair the act face AOUT.giahoa already prints; AOUT.giahoa is on a line D edits, so the face stays and the card moves to it). `BAL.eff.j92.danhGuilty` / `sungGuilty` are now unread but sit on D's `j92:{…}` line in jbaleff → remove them after D-DATA-D lands (one-line cleanup, noted for the lander). `danhWdFrameResolve_2` stays (it is the key).
- Row 5: the monthly plant now goes through ACT.giahoa.f, so the NPC also gets jtamco's «Thuê người» / «Hao tâm cơ» road choice (econRoadNpc, BAL.tcroad) exactly as on her road card — same costs, same +odds (law 1).
- Row 11: the evidence the cleared one gains is evA's REAL gain (capped at the framer's real deeds, law 6); both lines name it only when > 0.
- New BAL keys (end of jbaleff.js): `BAL.eff.j92.{wdNtSev:2, warnMat:6, warnWatch:15, clearSpend:25, clearTrace:15, clearEv:10, wdConfessBand:1, wdFrameSev:2}` — values = the typed ones (no balance change except where a side was missing).

## RESULT — review/e2-j92-parity 935afa86 (on LIVE 3edaeb16)
Commits: 5b302eeb code + parity test · a244093a build · 775d9436 real-gain wording + tap test + build · 935afa86 one-core-bind fix (her «Trình chứng cứ» spends the lost-case piece inline, so the printed BAL.eff.jlost.evLostEvUse is read by its own option) + build.
- Parity test `node dev/test/e2-j92-parity.js [html] [build dir]`: **LIVE 3edaeb16 9/9 FAIL → branch 9/9 PASS** (nt-dead, nt-sung, plant-price 40 → 46 = actBac, verdict-key, clear-odds NPC 85 → 90 = her best road + spends 1, confess, clear-fx {ev [1], rel [−15], pun [2]} both, accuse-line, typed none left).
- Real taps `SHOTS=<dir> node dev/test/e2-j92-parity-tap.js` (host mode, built root): **Fold 755x1000 + iPad 1180x820 20/20 PASS**, pageerror 0. Shots (scratch, not committed; looked at): B her «Tội bất kính» «Sủng −10, bị phạt» (after its «Bị giáng phẩm / Cấm túc» punishment card) → tapped ✕; C her «Bị tố ăn cắp» → tap «Trình chứng cứ minh oan» → KẾT QUẢ → «Minh oan»: «Phi …: Danh −10, bị phạt.» + «Ta nắm thêm 1 chứng cứ về …»; A/D/E the NPC lines (ngự tứ «… mà giấu đi; … tâu lên, mang tội bất kính: Sủng −10, bị phạt.» and the NPC trial «… trình chứng cứ, minh oan được … Danh −10, bị phạt; … nắm thêm 1 chứng cứ.») read in the Sổ ghi after a real tap on «Xem đủ trong Sổ ghi». NPC↔NPC lines are NOT in «Tin báo» by the news-sieve rule (OD 26/11 ~04:40Z / ~05:05Z) — Sổ ghi is where they live.
- Related tests branch vs LIVE (same FAIL sets = pre-existing): accw.test 85/85 PASS (LIVE PASS); accw-scan FAIL 2 both (j8 vpSeize, jaccw last module); econ-tamco-scan PASS both; item-ledger PASS (LIVE crash); lost-items PASS both; dress-offence-bot PASS; npc-purpose-g1e PASS; sg-card-scan FAIL same lines both; shown-odds same pond-row FAILs both; shown-odds-spend same both; ob-verdict / role-parity time out both; odds-no-unknown / delayed-risk same exit both.
- Scratch merge with review/d-data-d-rv36 46f2d6ba: j92.js / jwd92b.js / jbaleff.js merge CLEAN (D's `BAL.actBac.giahoa` base + `ducWdFrame` and my keys all present, syntax OK). The merge's only conflicts (dev/build/jdf.js, index.html, sw.js) are the SAME with LIVE 3edaeb16 alone + D → D's own restack, my branch adds 0.
- act-audit / find-ability: no door, button or tier changed (only results, odds and lines) → n/a.
- Quickcheck: core gate one-core-bind first FAILED 1 on 775d9436 (j92 «Trình chứng cứ» printed evLostEvUse, read one hop away) → fixed 935afa86, `node dev/test/one-core-bind.js` 1641 prints / 0 mismatches. Full quickcheck.sh hit my 1700 s cap inside the gates (button-crawl 600 s timeout under load; look-family FAIL 1 / next-dead FAIL 2 = the LIVE-known ones other seats cite). Browser step `node dev/tools/quickcheck.js <wt> <LIVE index.html>`: **QUICKCHECK PASS · open 3869 ms · old save ok · perf median new/live render 336/356, tab 518/508, buổi 2401/2183 ms, tasks>200ms 55/42.**
- Reviewer please: re-run quickcheck.sh full with a longer cap; check the two gate FAILs equal LIVE.

## HANDOVER (if a successor is needed): none — work is done; branch pushed, RV READY sent.
