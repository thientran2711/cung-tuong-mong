# ROW 9 — personality-driven thresholds + nết behaviour (Foreman B, worker session_01N1tNP2RzPiR6L1EkbawFH2, 28/11)

PRIORITY #1 CHECK ('nết|net open|personality|tinhcach' + 'S.th|Thái hậu thiện cảm|netTh "th"'): OD 60 (24/11 ~06:00Z (2)+(3), ~06:35Z, ~06:40Z; OD:L599 «her reactions must depend on her personality (some Thái hậu are harsh)»; 26/11 ~04:40Z nết open; 25/11 ~08:05Z temper) | ledger 3 | claims 8 (net-build NYsFNUq9 / rv DONE; net-ghen W3–W10 DONE; temper T1–T3 DONE; D PROMO-STACK lr4 RUNNING) | main 22afefb4: jnet.js netTh / netForgive / netCross / bandCut, BAL.net.th + T[t].th, news-sieve nết open | review/*: net-build-rv c6c3ca76 (PASS, LIVE), news-sieve(-rv) (PASS, LIVE), net-thresholds 96c2859e (superseded by LIVE pace-all BAL.oanCool), net-ghen-2-r5 9d3b7b7b + temper-perception-lr2 (PASS, NOT LIVE — ride inside D's review/promo-stack-lr4 7fc09b65, row 7, RUNNING) | none for Thái hậu levels on any branch (git grep `netTh("th"` = 0 on main + promo-stack-lr4).
KIT CHECK: reuses log() (the player's own Sổ ghi line) and the existing requirement rows / chips (text only); no new UI part.

## STEP 0 — what exists
| piece of row 9 | where | state |
|---|---|---|
| per-nết levels BAL.net.th + T[t].th, ONE netTh(p,key) for her / consorts / servants / men | review/net-build-rv c6c3ca76 | **LIVE** |
| typed relation gates → netTh (net-scan-rv), one forgiveness rule netForgive, evidence gates real | net-build-rv | **LIVE** (1 regression since: jtwoway:74 E-GAIN3c 27/11 — fixed here) |
| crossing lines in the holder's nết voice (consorts): «than» up, «ghet» down | jnet netCross | **LIVE** |
| mindTell sign earlier / later by nết (hide quality) | j43 mindTell `-nq(v,"hide")` | **LIVE** |
| nết open from the start (consorts, servants, children) — the player reads nết directly, no «lộ nết» news | review/news-sieve | **LIVE** (owner OD 26/11 ~04:40Z; brief's «only through real signs» is superseded by this ruling — nothing re-hidden, law 16) |
| ghen cooling / shown == applied oán deltas | review/net-ghen-2-r5 9d3b7b7b | PASS, inside D promo-stack-lr4 (row 7) — not touched here |
| temper outbursts / perception (Bộc phát theo tính cách) | review/temper-perception-lr2 | PASS-track, inside D promo-stack-lr4 — not touched here |
| net-thresholds BAL.net.oanCool .10 | review/net-thresholds | superseded by LIVE BAL.oanCool (pace-all, OD 26/11 ~08:25Z) — not re-merged (would double-cool) |
| **Thái hậu's levels by HER nết** | — | **MISSING**: jnet said «Emperor / Thái hậu (no pool nết) → the base», but the Thái hậu DOES hold a pool nết (TH_ARCH[..].trait = Ân cần / Thật thà / Kín đáo / Kiêu ngạo / Mê tín, traitsOf("th")). netTh0 only read object holders → every Thái hậu was base, and 63 S.th / p.th gates typed their own number (20 / 30 / 40 / 50 / 60 / 70 / 80 / 85, −10) or a BAL copy. **Built here.** |
| Emperor levels | ETRAITS (not a pool nết); favour levels per Emperor nết = BAL.promo.favK (promo worker, row 7) | not here (owned elsewhere) |

## What changed (branch review/row9-net from LIVE 22afefb4, re-merged onto LIVE a96564ad → aecbc267 → 8a30664e; head 840732e0b9c55b2ddfe35a8cfe223e1a490bfc91)
1. **jnet.js**: netTh accepts the holder `"th"` (her one archetype nết, same netTh0 as everyone: base + offsets, clamped). New `netAt(p,key,v)` = a mark ABOVE the top level moved by p's nết exactly as her «key» level moves (cap 100) — for the three Thái hậu marks above than2 that keep their own BAL key (hhNeed no-son 80 / hiếu thảo 70, cmood.thHi 70, g2pet.kyTh 85, g2wk.thWant 70).
   Levels now (quen / than / than2 / ky / ghet): Từ ái (Ân cần) 5/20/40/−17/−45 · Nghiêm khắc (Thật thà) 7/30/50/−10/−30 · Đa nghi (Kín đáo) 15/38/58/−10/−30 · Quyền uy (Kiêu ngạo) 15/45/65/−5/−20 · Sùng Phật (Mê tín) 10/30/50/−10/−30.
2. **63 gates (+ 4 that LIVE added while this ran: jpromob cut table → pbThCut()=netTh("th","than2"), jttw tuanTh, jscent aff ≤ netTh(v,"ghet"), jpun thMin) → netTh("th",key)** (mapping = net-build's: 5–15 → quen · 20–40 → than · 45–60 → than2 · −10 → ky · above 60 → netAt(than2)), for BOTH her regard S.th and each consort's p.th (law 1: one rule). Families: Học với Thái hậu (j23 / j83 / j85 / jtabs), xin phong tước cho cha (j4), Hoàng hậu seat / promotion needs (j8 promoReqP, hhNeed, j34 candOK / backers, j6 + jtabs gloss), mercy / restore from lãnh cung (j14, jagacts mercy), her gifts to favoured consorts (j8, jagacts fond, jpet, jrcp), protection / guard (jtsb, jagwhyg2b), Thái hậu errands and asks (j2 «Xin Thái hậu đỡ lời», jagacts, jagwhy1 ap / fav / job, j71, j72 ×4, j83 work gift), rumour / ma ma reports (j68f / g / h), routes (jroute ×2), rare endings / roads (j97 ×3, jrd_ch ×5), succession (j99succ ×3), tuẫn táng (jmort), dh streak (jdh), staff talk (jstaff), cmood / rcp motives (jcmood, jagwhyg2c), entry contest judge (jentry).
3. **19 BAL copies deleted in place** (law 14; no reader left — row9-net test (6)): qBlockTh, hiOppTh, hhTh, ag.th.fondTh / mercyTh, ag.cx.thHelp.min, succN.cTh / thB / thOpp, ag.why.ap.th / fav.th / fav.thLow / job.th / g2b.guard.th / g2rcp.thHi, dh.cond.th, staff.say.tn, mort fate.tuanTh, road.ch_co / ch_benh, road ch_bi_11.th, arc.rare muoi_tuoc / cn_ban / ch_co .bar. Comments next to them now name netTh("th",..).
4. **Printed needs = her level** (law 4, OD:L1267): «cần Thái hậu thương N», «Cần Thái hậu ủng hộ N», «hoặc Thái hậu N», «(có x/N)», «Được Thái hậu quý mến (từ N trở lên)», Ngôi Hoàng hậu gloss, succession row — all print netTh("th",..). Three rare-ending x texts that are built at load time (never shown) → words («Thái hậu thân với ngươi» / «rất quý ngươi»), no load-time number.
5. **Visible behaviour (OD (3), report §3.4 row 1 for the Thái hậu)**: `netThCross()` — her regard crossing HER «than» level → one line in her nết's voice in the player's Sổ ghi («Thái hậu nắm tay ngươi, dặn từ nay có chuyện gì cứ sang Đức Thọ cung mà nói» / Thật thà «nói thẳng trước mặt mọi người: ngươi là đứa biết điều, bà tin ngươi» / Kín đáo «vốn chẳng tin ai, nay lại kể ngươi nghe một chuyện cũ trong cung» / Kiêu ngạo «vốn khó chiều, nay lại khen ngươi trước mặt các phi tần» / Mê tín «nói ngươi có phúc tướng, từ nay cho ngươi hầu bên cạnh»); falling to her «ghet» → the cold line. Once per crossing; first look (old saves) silent. Hooked on apply({th}) and endTurn. No number, no %.
6. **Law 11 regression fixed**: jtwoway:74 twGossipFoes (E-GAIN3c «Rỉ tai», LIVE 27/11) compared hostility with BAL.ag.why.min → `netThK(a,"host","hostLo")` (net-scan-rv 1 → 0; net-build test was FAIL 188/189 on LIVE, now 189/189).

## Law 11 — whole family, scan + before/after
Scan: `python3 dev/measure/th-scan.py dev/build [--list]` (new; every `<holder>.th` / `(x.th||0)` compared with a number or a name, local copies, sign tests excluded; KEEP = archetype gain caps, tn / K locals that are netTh / netAt).
| scan row kind | LIVE 22afefb4 | review/row9-net |
|---|---|---|
| typed number | 30 | **0** |
| BAL / alias copy | 31 | **0** |
| via a local copy | 2 | **0** |
| total Thái hậu regard gates off netTh("th") | **63** | **0** |
| net-scan-rv (relation gates off netTh) | 1 (jtwoway:74) | **0** |

## Tests
| gate | LIVE | branch |
|---|---|---|
| `node dev/test/row9-net.js` (new, 73 checks) | **FAIL** 6/10 (Ân cần Thái hậu = base 30; netAt missing) | **PASS 73/73** |
| MUTATE (built file, one gate put back): jtsb `>=40` | — | **FAIL** (Từ ái no longer protects at 33) |
| MUTATE: netThCross returns early | — | **FAIL** ×3 (no crossing lines) |
| net-build.js | FAIL (net-scan-rv jtwoway:74) | **PASS 203/203** |
| rules-one-source (G2 read BAL.hhTh → now netTh/netAt) | — | PASS |
| stat-pace (gate list = max than2 across TH_ARCH; BAL.stp.floor.th 60 → 65 = Quyền uy's than2, else unreachable at ranks 0–1) | — | PASS |
| promo-build | — | no fails |
| one-core-guard / text / text-rule / bind | — | PASS ×4 (inline 3038 < 3592; 1605 prints, 0 mismatches) |
| npcmind-check (LIVE save → new) | — | ERRS [] |
| two-way-oldsave (LIVE save, 20 weeks) | — | ok, errs [] |
| coregates (G1 / G2 / kit-std-scan 6 vs baseline 28 / button-crawl) | — | PASS; q-softlock FAIL is pre-existing (LIVE FAILs it too) |
| coop-e2e (real co-op Worker) | **FAIL**: stuck «buổi 0:3 advanced for both» («Chờ hảo hữu…», sent −1), test killed at the 30 min limit | same FAIL, same place — pre-existing on LIVE, not from this branch (row 9 touches no co-op / day-step code) |
| quickcheck | — | not re-run on the final merge (only LIVE's dayq-noturn files came in); coregates PASS on the pre-merge head 97066945 |

Shots (looked at 3×): Fold 755x1000 + iPad 1180x820, Sổ ghi with «Thái hậu nắm tay ta, dặn từ nay có chuyện gì cứ sang Đức Thọ cung mà nói — thiện cảm 0 → 20»; CDN img/_review/row9-net/ (fold-755x1000-soghi-thaihau.png, ipad-1180x820-soghi-thaihau.png). Not in git.

## Laws
1 ✓ one netTh for every holder now incl. the Thái hậu; her S.th and a consort's p.th read the same level · 2/3 ✓ no option values changed; each archetype keeps a gain and a cost (Từ ái warms soon but her ghet is far — she rarely turns; Quyền uy is slow to warm but quick to turn cold) · 4 ✓ 0 typed / 0 copies; printed numbers = the rule's own · 6b ✓ the Thái hậu acts by her own nết · 7 ✓ new lines words only · 9 ✓ no new UI (log line, existing rows) · 11 ✓ scan 63 → 0 + the jtwoway regression · 14 ✓ 19 keys deleted in place · 16 ✓ nết-open rule kept · 18 ✓ only what OD (2)/(3) + OD:L599 decided.

## Open / follow-ups (not in this job)
- D's promo-stack-lr4 (row 7) touches j8 / j72 / jagacts / jtwoway too: when it lands after this, its merge re-runs th-scan + net-scan-rv (both must stay 0).
- Emperor levels stay with BAL.promo.favK (Sủng per Emperor nết, row 7).

## Handover
Done in this session; no successor needed. If re-merged: take LIVE's side, re-run `python3 dev/measure/th-scan.py dev/build` (must be 0) + net-build + row9-net.

## REVIEW (B BIG RV row9-net, session_01N1tNP46D5E3FcBCW5Ao87E, 28/11) — **FAIL** (4 items)
PRIORITY #1 CHECK: brief b-row9-net-review.md + this report read in full; OD/ledger/claims per brief line; git grep main 5fc4bc79 + review/row9-net 840732e0 (netTh("th") 0 on LIVE). KIT CHECK: reuses log() (kit Sổ ghi row) only; no new UI part.
Re-gated on **review/row9-net-r2 cfa630d1** = 840732e0 merged onto LIVE 5fc4bc79 (pushed). Conflicts: only dev/site/CHANGE.txt (branch line kept) + built index.html / sw.js (rebuilt). Sources auto-merged.

### Passed
| gate | LIVE 5fc4bc79 | r2 cfa630d1 |
|---|---|---|
| th-scan (merged with newest LIVE) | 65 | **0** (the 4 «LIVE-added» gates are in the list and converted) |
| net-scan-rv | – | **0** |
| row9-net.js | **FAIL** 5/10 | **PASS 73/73 ×3** |
| MUTATE (built file: jtsb tsbProtector back to `>=40`) | – | **FAIL** «regard 33: Từ ái stands up… (false/false)» |
| net-build | – | PASS 203/203 |
| stat-pace (dev/index.html) | – | PASS (47 days, cap 3, over 0) |
| one-core guard / text / text-rule / bind | – | PASS ×4 (inline 2761 < 3592; 1597 prints, 0 mismatches) |
| quickcheck ALONE (`bash dev/tools/quickcheck.sh`) | – | CORE GATES PASS · hooks 17 incl. **q-softlock PASS**, button-crawl, dialog-fixed, kit-std-scan 6 (baseline 28), rules-one-source old save loads; step 2 (quickcheck.js perf/oldsave) not reached in my 1700 s cap |
| wording (law 7) | – | OK: 5 «than» + 3 «ghet» lines cổ trang, no number/% in her words; the Sổ ghi row adds the standard apply suffix «Thái hậu → ta: thiện cảm a → b» like every row |
| law 9 | – | line uses the shared log() row, same as every Sổ ghi row (Fold 755x1000 + iPad 1180x820 looked at 3×; no overflow, no page errors) |
Not run (FAIL already decided): oldsave-r1, coop-e2e (worker: same FAIL on LIVE, owned by COOP r4).

### FAIL items (for the worker; base = review/row9-net-r2 cfa630d1)
1. **Difficulty «Dễ» lost an easing (law 4/14 regression).** dev/build/jdiff.js:18 `de.bal.hhTh:[1,-5]` still targets the deleted BAL.hhTh; diffApply skips non-numbers, so Dễ no longer lowers the Hoàng hậu Thái hậu need. Move the knob onto the new rule (one BAL knob read by hhNeed / promoReqP / the j6 gloss / candOK together) and test Dễ vs Vừa.
2. **Deleted BAL keys still read by tests (brief check 2: dev/build + dev/test).** PASS on LIVE, FAIL/crash on r2: `title-bal.js` + `title-parity.js` (BAL.dh.cond.th.v → «Cannot read properties of undefined (reading 'v')»), `npc-purpose-g1d.test.js` (BAL.ag.why.job.th → «FAIL 3a Thái hậu errand»), `ag-all.test.js` F5 (BAL.ag.th.fondTh). Point them at netTh("th",..); row9-net check (6) must scan dev/test + dev/measure + dev/tools too. (Docs ACT_AUDIT.md / BALANCE_REPORT.md mention hhTh — history, leave.)
3. **netAt makes the Hoàng hậu seat without a son unreachable for 2 archetypes (brief check 4).** Measured on r2 (scratch reach.js: best case 3 un-repeated +10 gifts every week for 2 years through the real trThDeed saturation + the real monthly cooling; plateau = highest regard she can hold):
| archetype | plateau | hhNeed no son (LIVE 80) | + Hiếu thảo (LIVE 70) | g2pet.kyTh (LIVE 85) |
|---|---|---|---|---|
| Từ ái | 97 | 70 | 60 | 75 |
| Nghiêm khắc | 88 | 80 | 70 | 85 |
| Đa nghi | 85 | **88 ✗** | 78 | **93 ✗** |
| Quyền uy | 92 | **95 ✗** | 85 | **100 ✗** |
| Sùng Phật | 95 | 80 | 70 | 85 |
   Above the plateau only one-off events help (paced to dm.min), so the road is effectively closed. Fix: a mark above than2 may move with her nết but never above what that archetype can hold (e.g. cap netAt at the archetype's gift plateau minus a margin, one BAL key), + a row9-net check «every netAt mark ≤ plateau for all 5 archetypes».
4. **Law 11 family not complete: the Hoàng hậu's regard gates are still typed / BAL copies** (she holds a pool nết via queenP(); row 9 = «every NPC's nết must change her thresholds»): j19:102 `S.hh>20 / <-20`, j2:171 `S.hh<BAL.ag.cx.hhShield.min`, j25:129 + j8:585 `p.hh<=-40`, j8:496 `p.hh>BAL.hiOppHh`, j8:586 `p.hh>=50`, jagacts:75/76 `BAL.ag.hh.confHh / rewardHh`, jpet:140 `p.hh>=60`, jreign:143 `S.hh>=15`, jbal qBlockHh −40 (≈11 sites). Same treatment as th: `netTh(queenP(),key)` (base when no Hoàng hậu), an hh-scan like th-scan = 0, before/after table. (Emperor Sủng stays with row 7 favK — not counted.)
Nit (not blocking): netThCross has no hysteresis — regard wobbling around her «than» level (gift up / monthly cooling down) can repeat the warm line; consider a gap before re-arming.

## r3 (B FIXER ROW 9 nết r2, session_01N1tNP6wtqPU4fRJgcjfXRP, 28/11) — the 4 BIG rv FAIL items fixed as whole families
PRIORITY #1 CHECK: brief b-row9-net.md + this report (incl. «## REVIEW») read in full; git grep LIVE 42b55b80 + review/row9-net-r2 cfa630d1: `hhThEase|hhThNeed|netHh|thHold|atGap` = 0 hits before this job (nothing to reuse); BAL.trong.thGiftCap/Span (jtrong) and spTop (jstatpace) reused as the plateau source; queenP() reused as the Hoàng hậu holder. KIT CHECK: no UI part touched (texts only: needs print the rule's own level).
Branch **review/row9-net-r3** head **bbc8b739bcef963cf4574dc7a6cd73d088acb74d** from review/row9-net-r2 cfa630d1 + LIVE 42b55b80 merged (only built index.html / sw.js conflicted → rebuilt). START_CTX ≈ 3 %.

### FAIL 1 — «Dễ» easing (jdiff knob on a deleted key)
- New ONE knob `BAL.hhThEase` (jbal, Vừa 0) and ONE function `hhThNeed(son,hieu)` (jbal) = her need (son: netTh("th","than2"); no son: netAt(…hhThNoSon / Hiếu thảo, rank 6)) − hhThEase. hhNeed (→ promoReqP / candOK) and both «Ngôi Hoàng hậu» prints (j6 story tab, jtabs KIT_GLOSS) read hhThNeed — no second formula left.
- jdiff Dễ: `hhTh:[1,-5]` → `hhThEase:[1,5]` (Dễ −5 on the need, as LIVE's Dễ −5 on hhTh; now on both son / no-son needs).
- row9-net (9): Vừa son 65 / no son 84 → Dễ 60 / 79, back to Vừa 65 / 84 (Quyền uy).

### FAIL 2 — readers of deleted keys (dev/build + dev/test + dev/measure + dev/tools)
| file | read (r2) | now |
|---|---|---|
| test/title-bal.js ×4 | BAL.dh.cond.th.v (crash) | netTh("th","than2") (= jdh dhThMonth) |
| test/title-parity.js ×3 | BAL.dh.cond.th.v (crash) | netTh("th","than2") |
| test/npc-purpose-g1d.test.js | BAL.ag.why.job.th (FAIL 3a) | netTh("th","than") (= jagwhy1 ladyJob) |
| test/ag-all.test.js F5 ×4 | BAL.ag.th.fondTh | netTh("th","than") (= jagacts fond) |
| test/stat-pace.js | BAL.ag.hh.rewardHh (deleted in r3) | the hardest Hoàng hậu «than2» over every nết (80) |
| test/pace-speed.js ×7, test/promo-build.js ×4 | BAL.qBlockHh (deleted in r3) | netThK(hhHolder(),"ghet","deep") |
| build/jdiff.js | hhTh knob | hhThEase (FAIL 1) |
row9-net now scans every .js/.py/.sh under dev/build + dev/test + dev/measure + dev/tools (comments stripped; docs = history) for every deleted key: **0 readers**. title-bal PASS · title-parity PASS · npc-purpose-g1d PASS ×3 (LIVE: check 2 flaky, FAIL 2 of 3 runs on LIVE too — not this branch) · ag-all PASS.

### FAIL 3 — every Thái hậu road reachable (law 5 / playability)
- The plateau has two sources, both already in BAL: her gift gains end at A.cap + BAL.trong.thGiftCap + thGiftSpan (jtrong trThDeed; TH_ARCH cap) and the stat pace stops a rise at spTop("th",rank) (jstatpace). `netAt("th",key,v,rk)` is now capped at `thHold(rk)` = min(gift end, spTop at the rank the mark is asked) − **BAL.net.atGap 8**, never below her own «key» level. Callers pass their rank: hh seat RANKS.length−2 (6), kỳ lân kyRk (4), cmood thHi S.rank, j83 thWant spRk(v).
- Measured (row9-net (8), real trThDeed + apply/stat pace + monthly cooling 1, 3 un-repeated +10 gifts a week, 2 years):
| archetype | plateau r6 / r4 | no son (r2 → r3) | + Hiếu thảo | kyTh (r4) |
|---|---|---|---|---|
| Từ ái | 97 / 85 | 70 → 70 | 60 → 60 | 75 → 75 |
| Nghiêm khắc | 88 / 85 | 80 → 80 | 70 → 70 | 85 → **77** |
| Đa nghi | 85 / 85 | **88 ✗ → 77** | 78 → 77 | **93 ✗ → 77** |
| Quyền uy | 92 / 85 | **95 ✗ → 84** | 85 → 84 | **100 ✗ → 77** |
| Sùng Phật | 95 / 85 | 80 → 80 | 70 → 70 | 85 → **77** |
  Every road need ≤ plateau − 4 at its rank and reached in the best-case run (weeks 3–5). (kyTh 85 at rank 4 was AT the rank-4 plateau 85 already on LIVE for Nghiêm khắc / Sùng Phật — fixed with the family.)

### FAIL 4 — Hoàng hậu regard gates (law 4 / 11)
- jnet: `hhHolder()` (the reigning NPC Hoàng hậu; none / the player → base) and `netHh(key)` = netTh(hhHolder(),key); NPC-side gates use netTh(q,..) of the Hoàng hậu in scope; new share BAL.net.thK.deep 1.33 (4/3 of her «ghet» = −40 at base, the old −40 copies).
- th-scan.py now scans the Hoàng hậu too (second TOTAL line; nested-paren aware, a local set from her level on the line is not a copy):
| site | LIVE 42b55b80 | r3 |
|---|---|---|
| j19:102 status colour | S.hh<-20 / >20 | ≤ netHh("ghet") / ≥ netHh("than") |
| j2:174 Xin Hoàng hậu che chở (+ printed need) | BAL.ag.cx.hhShield.min 20 | netHh("than") |
| jagacts:34 same act, NPC side | X.hhShield.min | netTh(q,"than") |
| jagacts:75 / j8:585 seize jewellery | BAL.ag.hh.confHh −40 / typed −40 | netThK(q,"ghet","deep") |
| jagacts:76 / j8:586 Ban thưởng | BAL.ag.hh.rewardHh 50 / typed 50 | netTh(q,"than2") |
| j8:496 Phi+: Hoàng hậu không phản đối | BAL.hiOppHh −30 | netHh("ghet") |
| j8:501 qBlockAt (Hoàng hậu chặn) | BAL.qBlockHh −40 | netThK(hhHolder(),"ghet","deep") (− monthly ease, unchanged) |
| j25:129 «Hoàng hậu chặn» on the rank row | typed −40 | p.hh ≤ qBlockAt(p) (one rule with promoReqP) |
| jpet:140 + jagwhyg2c:32 pet gift | typed 60 / B.hhMin | netAt(q,"than2",hhMin,rank,"hh") (capped at the pace stop − atGap) |
| jreign:143 Nhờ Hoàng hậu nói giúp | typed 15 | netHh("quen") |
| j97:52 + jrd_tt:1016 tt_mat rare endings | AR/RR(..).bar 40 | netHh("than") (load-time x text in words, like r1's Thái hậu ones) |
| **total (th-scan Hoàng hậu)** | **14 + qBlockAt body = 15** | **0** |
- 7 BAL copies deleted in place (law 14): qBlockHh, hiOppHh, ag.hh.confHh, ag.hh.rewardHh, ag.cx.hhShield.min, arc.rare.tt_mat.bar, road.rare.tt_mat_11.bar. BAL.stp.floor.hh 60 → 80 (= the hardest Hoàng hậu «than2», her Ban thưởng gate; was «jpet 60») so stat-pace keeps every hh gate reachable at every rank (same move as r1's floor.th 65).
- row9-net (10): Ân cần Hoàng hậu «than» 20 < Kiêu ngạo 45; same S.hh 33 → «Xin Hoàng hậu che chở» open under the first, shut under the second; no NPC Hoàng hậu → base (block −40).
- Emperor Sủng stays with row 7 favK (not counted).

### Tests (r3 head, built dev/index.html; one browser process at a time)
| gate | LIVE 42b55b80 | r3 |
|---|---|---|
| row9-net.js (now 109 checks: + (8) plateau ×20, (9) Dễ ×3, (10) Hoàng hậu ×4, hh-scan, deleted-key scan) | **FAIL** (8/12, test throws: no netAt / netHh) | **PASS 109/109 ×3** |
| MUTATE atGap −20 (built) | – | **FAIL** ×6+ (Đa nghi 88 / 93, Quyền uy 95 / 100 > plateau — the rv numbers) |
| MUTATE Dễ knob back to hhTh (built) | – | **FAIL** ×2 |
| MUTATE hhHolder → null (built) | – | **FAIL** ×3 |
| MUTATE jreign S.hh>=15 typed back (source) | – | th-scan Hoàng hậu **1** → row9-net FAIL |
| th-scan (Thái hậu / Hoàng hậu) | 65 / 15 | **0 / 0** |
| net-scan-rv | – | **0** |
| net-build | – | PASS |
| stat-pace (dev/index.html) | – | PASS (hh gate 80 reachable at every rank) |
| pace-speed | – | PASS |
| promo-build | 2 FAIL («special keeps the block», «host rule») | same 2 FAIL, same lines — pre-existing on LIVE, nothing else |
| one-core guard / text / text-rule / bind | – | PASS ×4 |
| title-bal · title-parity · npc-purpose-g1d · ag-all | PASS (g1d flaky 2/3 FAIL) | PASS · PASS · PASS ×3 · PASS |
| oldsave-r1 (LIVE save → r3, 3 devices) | – | 16/16 |
| quickcheck ALONE (`bash dev/tools/quickcheck.sh`, 2307 s) | – | CORE GATES PASS (one-core-guard · rules-one-source · kit-conform · hooks 17) · TIME-SPILL PASS · open 2540 ms · old save loads + plays a buổi · perf medians new/live render 368/409, tab 690/754, buổi 2350/2621, tasks>200 72/73; **FAIL only on «day life longTasks200 76 > day ceiling 72»** — box load: the LIVE build breaks the same ceiling in the same run (81) and in a perf re-run (live 90, new 88; medians 79/79) |
Shots (looked at 3×): Fold 755x1000 + iPad 1180x820, Mệnh truyện → Sắc phong → Hoàng hậu, Thái hậu Quyền uy: «Chưa có hoàng tử ✕ Thái hậu phải hết lòng, thiện cảm 70 (cần 84)» (r2: 95, out of reach); 2-column iPad layout, no overflow, no cut text, no page error. CDN img/_review/row9-net-r3/ (fold-755x1000-sacphong-hh.jpg, ipad-1180x820-sacphong-hh.jpg). Not in git.
Nit (hysteresis of netThCross) not taken: not blocking, kept out of scope (law 18).

### Laws
1 ✓ one netTh / netHh rule for her S.hh and every consort's p.hh; Dễ eases the seat for everyone (world rule) · 2/3 ✓ no option values changed · 4 ✓ th-scan 0 / 0, 0 readers of deleted keys, needs print the rule's own level · 5 ✓ every road need under what each archetype can hold, measured · 7 ✓ new x texts in words, no number / % · 9 ✓ no UI part · 11 ✓ 4 families, scans + before/after · 14 ✓ 7 more copies deleted in place · 16 ✓ nết-open rule kept · 18 ✓ nothing new.

### Handover
Done in this session; no successor needed. Re-merge: take LIVE's side, re-run `python3 dev/measure/th-scan.py dev/build` (both lines 0) + row9-net + net-build + stat-pace.

## REVIEW r3 (B BIG RV row9-net r2, FRESH, session_01N1tNP3rsdxMeMQja5nkXZT, 28/11) — **PASS** → LAND READY review/row9-net-r4 8a65d64af97c82f9287a14492a4a4a372754367d
PRIORITY #1 CHECK ('row9-net|netTh|netAt|hhTh'): brief b-row9-net-review.md + this report (REVIEW + r3) read in full; main e1130869 (LIVE moved past 42b55b80) | review/row9-net 840732e0, -r2 cfa630d1, -r3 bbc8b739 | `hhThEase|hhThNeed|netHh|thHold|atGap` only on r3. KIT CHECK: reuses log() (Sổ ghi row) + the existing kit requirement rows (Sắc phong); no new UI part. START_CTX ≈ 8 %.
**r4 = r3 bbc8b739 + merge LIVE e1130869.** merge-tree on e1130869 showed a SOURCE conflict (dev/build/jnet.js: LIVE's aff-preview added the `!AFF_DRY` guard to the affAdd→netCross wrapper; r3 kept its old copy beside the new netThCross block) → resolved: row 9 netThCross block kept, the wrapper = LIVE's AFF_DRY line; built index.html / sw.js rebuilt. affPreviewRun (jgift) only runs affAdd/hhSet, never apply({th}) → netThCross never fires inside a preview. Ancestry: e1130869 ⊂ r4.

### CHECK results (my own runs on r4 unless said)
1. **FAIL 1 Dễ** fixed: one knob BAL.hhThEase, one function hhThNeed read by hhNeed (→ promoReqP j8:495 / candOK) + j6 + jtabs gloss; jdiff Dễ `hhThEase:[1,5]`; no other formula for the seat need (grep hhNeed/hhThNeed/hhThNoSon). MUTATE (Dễ knob back to hhTh, built) → row9-net FAIL ×2.
2. **FAIL 2 deleted keys**: my own word grep of all 16 deleted names over dev/build+test+measure+tools+site (.js/.py/.sh/.html, comments out): 0 readers (left hits = other keys: BAL.eff.j72.hhTh, act names cx:thHelp/hhShield, j99succ result field thOpp, rank-pace label string). title-bal PASS · title-parity PASS · npc-purpose-g1d PASS 3/3 (LIVE e1130869: FAIL check 2 in 1 of 3 = flaky, pre-existing) · ag-all: perf p95 FAIL on branch AND LIVE (box load); 1 run of 3 also «cx2O card» FAIL (odds read od(cx2O) — not touched by row 9; 2 re-runs clean).
3. **FAIL 3 plateau** (own scratch sim, real trThDeed + apply/stat pace + monthly −1, 2 years, ALL ranks 0–6 × 5 archetypes; marks: than2, cmood thHi at that rank, kyTh at rank ≥ kyRk, Hoàng hậu seat son / no son / + Hiếu thảo at rank 6): **every mark reached** with 3 gifts a week AND with only 1 gift a week (slowest: Quyền uy than2 65 at rank 0 = week 23 at 1 gift/wk — the r1 floor.th 65 edge, still reached). Plateau r0–2 65 / r3 75 / r4 83–85 / r6 85–97; seat no son: Từ ái 70 · Nghiêm khắc 80 · Đa nghi 77 · Quyền uy 84 · Sùng Phật 80 (son = her than2 40–65); law 5 holds: cmood mark rises with rank (57 → 84). netAt never below her own «key» level. MUTATE atGap −20 → FAIL ×6 (the old rv numbers).
4. **FAIL 4 Hoàng hậu**: own regex scan of every `<x>.hh` / `(x.hh||0)` / local copy compared with a number or a BAL name in dev/build/j*.js: 0 left (only j8:493 `p.hh>qb`, qb = qBlockAt = netThK); Thái hậu side same scan: only locals from netTh (tn/K/ct) + A.cap gift caps (KEEP). th-scan 0 / 0 on r4 (LIVE e1130869: 65 / 14).
5. **floor.hh 60 → 80** (= rel / oan 80, thClamp top): only the STOP moves, the slow-down above the rank ceiling (dm.min) stays, so no road becomes quick; every S.hh gate the player meets is ≤ her «than2» (≤ 80) → none trivially open, none closed. Son 65 → 60 / no son 84 → 79 = Dễ only (Quyền uy), same −5 LIVE's Dễ gave.
6. **«pre-existing» claims, A/B myself**: promo-build — branch and LIVE e1130869 show the SAME BAD rows («special keeps the Hoàng hậu block», «host rule», + «pb2 nominate sheet» now on LIVE too), nothing else · npc-purpose-g1d check 2 flaky on LIVE (1/3), branch 3/3 PASS · quickcheck ALONE 1st run: CORE GATES PASS (1568 s) · TIME-SPILL PASS · old save loads + plays a buổi · perf FAIL «longTaskMaxMs 5016 > 5000» (single-run maxima new 4098/2407/…, live 2134/3922/… = noise); re-run of the perf step on the quiet box (`node dev/tools/quickcheck.js <r4> <LIVE index.html>`): **QUICKCHECK PASS** (longTaskMax new 2017 < live 3267; tasks>200 30/27; render 280/250, tab 573/604) → box load, not the branch.
7. net-build 203/203 ×3 on r4 (1 earlier run: «Trình Hoàng hậu open with evFirm proofs» once — jcharge/j78 untouched by row 9; LIVE e1130869 FAILs net-build every run on net-scan-rv 2 = jscent:51 + jtwoway:76, which r4 converts) · stat-pace PASS · pace-speed PASS · q-softlock PASS · oldsave-r1 16/16 · row9-net PASS 109/109 ×3 (LIVE: FAIL 5/12) · kit-std-scan REPORT_ONLY Fold+iPad: r4 16 (2 rules X06 bare ladder word / X08 ellipsis, Triều tab) = LIVE 16, same rows (one earlier r4 run 18 = run variance).
8. **law 7**: «Chưa có hoàng tử ✕ Thái hậu phải hết lòng, thiện cảm 70 (cần 84)» — number = the rule's own (hhThNeed), no %; rare-ending x texts in words; the Sổ ghi crossing line (Kiêu ngạo «vốn khó chiều, nay lại khen ngươi trước mặt các phi tần») only when the regard really crosses (a +6 paced down to +1 → no line, correct). **law 9**: kit rows only, same as every Sắc phong row. **law 12**: own shots Fold 755x1000 + iPad 1180x820 (Mệnh truyện → Sắc phong → Hoàng hậu, Quyền uy Thái hậu) looked at 3×: 1 column Fold / 2 columns iPad, no overflow, no cut text, 0 page errors; scratch only, not in git, not uploaded.
9. **ag-all 5b (bbc8b739)** honest: the gate became her «than2» (35–80 by nết), the test now sets the Empress's regard to max(60, her than2) = the rule's own level, still asserting the Ban thưởng act appears when the gate is met; nothing loosened.
Laws touched: 1 ✓ (one netTh/netHh rule for her and every consort) · 4 ✓ · 5 ✓ (measured, all ranks) · 7 ✓ · 9 ✓ · 11 ✓ (own scans) · 14 ✓ · 16/18 ✓.
Nits (not blocking): (a) the cap compresses the order on the no-son seat — Đa nghi 77 < Nghiêm khắc 80 although Đa nghi warms slower; both sit the same atGap 8 under their own plateau, so relative difficulty is equal. (b) netThCross hysteresis (rv nit) still open.
Worker deploy: no (no co-op Worker file touched).
