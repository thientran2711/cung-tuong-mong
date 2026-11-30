# B-MAID-ACCUSE — report (worker, review/maid-accuse-r1)

PRIORITY #1 CHECK ('harm:accuse'): OD 0 | ledger 0 | claims 0 | main 1 (dev/test/role-parity.test.js FAIL «maid:P-ONLY:harm:accuse») | review/* 0 — parking tickets T1 + T5 in dev/handover/reports/row11-law1.md:447. Reused: ACT.accuse (j8 + jcharge chTo / chOK), jrcv RCVJ.trinhhh judge card, jagstaff asOpts / asRun / AGRUN, the existing maid road SRVA.accuse. No second accuse road.
KIT CHECK: reuses the standard PEND dialog (pushDil / rcvCard → kitNotice), its option cards (dilLine x rows), pServ portrait. No new kit part.

## Why LIVE failed
jaccr (29/11, «Đủ chứng cứ tố giác» Hành sự card) put a «Tố giác» deck card in front of the PLAYER maid when she holds a full charge on a consort
(her road was already there in her evidence panel, the scan never read it). An NPC maid had no «Tố giác» at all: her day plan (jagstaff asOpts) only
had «Tố cáo chủ trước Hoàng hậu» (SRVA.accuse, her master's secrets). Real law-1 gap, not a harness artifact.

## Fix (one core, law 4)
- dev/build/jmaidacc.js (new, last in assemble): an NPC maid's day plan gets «maid:chAcc» = ACT.accuse on a consort / her (consort life) she holds a
  FULL charge on — gate ACT.accuse.ok(s,v) (chOK on her own proof s.evm + rank rule), odds ACT.accuse.o, run ACT.accuse.f, listener by jcharge chTo
  (Trình Hoàng hậu / tâu Hoàng thượng), plan w/l = BAL.eff.j8.accuseDanh / accuseFailDanh. Lands through AGRUN «maid:chAcc» (a «harm:» pend would
  land as a consort deed in jagharm). The line reaches her log when it touches her (accused = her, her own maid, asSee, or she knows the accused),
  naming the maid «<tên>, cung nữ của <chủ>,».
- T1: with HER as Hoàng hậu, an NPC maid with s.sec ≥ SRVA.accuse.sec now offers «Tố cáo chủ» to her (was hh!==S). Receiver choice, as jrcv:
  her card «Cung nữ tố chủ» — «Xét tội theo lời khai» (master falls, maid comes to serve her, maid's SRVA.accuse gain) / «Gạt đi, không tin»
  (maid's SRVA.accuse loss, betray flag: master finds it monthly by nv betrayFind). Same gate and numbers as the NPC Hoàng hậu road.
- dev/build/jrcv.js: rcvJudge keys a staff asker «s<sid>»; PEND.rcvJudge resolves it (servById), portrait pServ — so «Trình Hoàng hậu» by an NPC maid
  reaches HER as Hoàng hậu as her judge card (was a dead card: key(staff) = undefined).
- dev/build/jaccw.js awOn: no 2-buổi prepare for a maid doer (a.sid != null) — the player maid has none either (isSrv) — one rule.
- dev/tools/role-parity-scan.js: NALIAS {"maid:chAcc":"harm:accuse"} (the staff plan key IS ACT accuse; one row).
- dev/test/maid-accuse-shots.js (Fold + iPad shots of the two cards, built root).

## Law 11 — every role × harm/accuse row (before LIVE a2e40e74 → after this branch)
| role | row | before | after |
|---|---|---|---|
| maid | harm:accuse «Tố giác» (full charge) | P-ONLY (FAIL) | both (NPC maid: maid:chAcc → ACT accuse) |
| maid | maid:accuse «Tố cáo chủ trước Hoàng hậu» | open N-ONLY (T5) | both (her «Tố cáo … trước Hoàng hậu» on the srv-hh card; the run printed «now closed») — trimmed with maid:beside, OPEN_MAX 30 → 28 |
| hh (her as Hoàng hậu) ← NPC maid tells her master's secrets (T1) | one-way (NPC queen only, jagstaff hh!==S) | her card «Cung nữ tố chủ» (probe C) |
| hh ← NPC maid «Trình Hoàng hậu» on a full charge | dead card (staff key undefined) | her judge card «Trình chứng cứ» (probe B) |
| t1–t7 / hh / up | harm:accuse | both (J78FOLD exempt row) | unchanged |
| consort life ← NPC maid «Tố giác» on HER | none | ACT accuse via chTo; Hoàng hậu xét → «Cấm túc» card (probe A) |

## Probes (dev/index.html of this branch)
- A (she = consort): NPC maid with a full charge on her → option maid:chAcc t=me odds 83 → «Thu Thiền trình chứng cứ lên Hoàng hậu: ngươi bị xét tội.» + her «Cấm túc» card.
- B (she = Hoàng hậu): NPC maid full charge on a Tần → rcvJudge card key {"k":"trinhhh","a":"s11"} → yes → target cấm túc 1 tháng.
- C (she = Hoàng hậu): NPC maid sec 2 → maid:accuse t=me → card «Cung nữ tố chủ» → yes → master giáng Quý nhân, maid in her staff.

## Tests
Branch HEAD 17b1fddd5 = LIVE e4d1082a + this work.
| check | result |
|---|---|
| role-parity (full, on LIVE 93b74df9 + branch) | 1 FAIL — but NOT this branch: every NEW row also comes on LIVE alone (below); maid:P-ONLY:harm:accuse GONE; «now closed» maid:accuse + maid:beside → trimmed |
| role-parity subset t1+maid, LIVE 93b74df9 alone | NEW: t1 N-ONLY cx3:staffChe/Doi/Phat/Tam/Thuong, maid P-ONLY cx:gift, **maid P-ONLY harm:accuse**, t1 P-ONLY hh:reward, label Răn dạy / Trả về Nội vụ phủ / Xin ghi công / Điều đi việc ngoài |
| same subset, branch (after LIVE e4d1082a merge) | the same list minus maid P-ONLY harm:accuse |
| one-core-guard | PASS |
| quickcheck (on 9ed79d8a8, LIVE 93b74df9) | QUICKCHECK PASS · core gates PASS · old save ok · render 226/266, tab 705/691, buổi 1860/3049 ms, tasks>200ms 48/45 |
| probes A/B/C | as above, re-run after the e4d1082a merge: same results, no page error |

LIVE debt for Foreman B (not this branch; T10): the staff-room door rows (cx3:staff* N-ONLY, Răn dạy / Trả về Nội vụ phủ / Xin ghi công / Điều đi việc ngoài P-ONLY), hh:reward P-ONLY ×8, maid cx:gift P-ONLY — they came with LIVE a2e40e74 → 93b74df9 and keep role-parity red on LIVE itself.

## Shots
CDN img/_review/maid-accuse/ (fold-/ipad-cung-nu-to-chu.jpg, fold-/ipad-trinh-chung-cu.jpg); script dev/test/maid-accuse-shots.js + dev/test/cb-shot.js.
Fold 755x1000 + iPad 1180x820 of «Cung nữ tố chủ» and «Trình chứng cứ» (maid asker), looked at: kit event dialog, two kit option cards, no overflow.
Note (pre-existing, whole RCVJ family, not this branch): the option cards show only «Tốn không» on their face (the x line Được / Mất is not on the
face), exactly as LIVE RCVJ.trinhhh / xinhh; not verified where the kit shows x — flagged for the kit keeper (T9), not changed here.

## Open / tickets
- T8: an NPC maid has no evidence-gathering of her OWN (the player maid has overhear / tai mắt seenNPC); her «Tố giác» opens on real proof only
  (law 6a), so in play it fires when an existing road gives her s.evm. Mirror of overhear for staff = parking lot.

## Door note (Foreman B 07:14Z)
This branch does not touch the «Chứng cứ» door UI (j78 evidence panel / jaccr / d-accuse-tier). It touches the accusation core only: jrcv rcvJudge / PEND.rcvJudge (staff asker key) and jaccw awOn (maid doer: no prepare).

HANDOVER: none needed — work complete, RV READY sent.

## r2 — after B-RV-2 FAIL 1..3 (REVIEW 2 in reports/b-rv-2.md)
Done on review/maid-accuse-r1 38c0576f0: (3) «kể hai chuyện» (kitNumVi). KIT REQUEST filed in dev/kit/KIT_REQUESTS.md (branch) for (1) the option-card FACE of the
receiver-card family (x-only options show «Tốn: không», need Được / Mất / Kèm + odds word) and (2) the staff speaker portrait (face + name, standard size, OD L2429);
sent to kit keeper B-KIT-ROWS-2. Worker STOPPED on those parts (law 9).

### HANDOVER (worker rollover: context 32 % at 08:30Z, ceiling START+40 %) — for the successor the coordinator opens
1. Wait for KIT READY from B-KIT-ROWS-2 (face rows + staff portrait), then use it in jmaidacc PEND.maidAccMe and jrcv PEND.rcvJudge (who for a staff asker: today pServ(a)).
2. FAIL 1b — x lines must name the REAL result: maidAccMe «Xét tội theo lời khai» → what fall(m) does to that master (e.g. «Quý phi X bị giáng một phẩm»): read the
   result from the same rule fall() uses (j-file of fall / demote, law 4) — do not type it; RCVJ.trinhhh «Xét tội theo chứng cứ» → punish(t,…,1) = «bị cấm túc N tháng»
   (chPunTxt / punTierTxt used by jaccw awPunTxt). Fix the whole RCVJ family (law 11).
3. FAIL — dev/test/maid-accuse-shots.js returns «no card» in a fresh container (intro scene): working route used in r1 = dev/test/cb-shot.js with fn files that remove
   full-screen fixed layers + #title, then pushDil(mkP(...)); copy those fn bodies (in r1 report «Shots») into the script so it is self-contained.
4. Keep CDN img/_review/maid-accuse (r2 shots overwrite). Re-run: one-core-guard, quickcheck, role-parity (red only by LIVE rows T10 — re-prove on LIVE alone with
   scan opt.only ["t1","maid"]), merge newest LIVE, RV READY → B-RV-2 session_01N1tNP4wrZUKKG4KZsEBkbp + Foreman B session_01N1tNP3bEnrb2stJeTdoKjX.

## r2 DONE — B-MAID-ACCUSE-2 (session_01N1tNP4KN5ykVz4o3J1aKyj, depth 3, START_CTX ~4 %), review/maid-accuse-r1 6d5a599b8
PRIORITY #1 CHECK ('maidAccMe|RCVJ|punTierTxt|K-SPK-FACE|K-FACE-RCV'): OD L2429 (visitor face + name) + law 3 (OD 30/11 ~01:24Z) | main 28b98051: jpun punTierTxt, jcharge chPunTxt, jaccw awPunTxt, j10 capTrim/capTell, jk2b kitHintNamed | review/*: kit-tier-rows-r3 e6b7942b (stacked on, K-FACE-RCV / K-SPK-FACE / K-STAFF-SPK), maid-accuse-r1 38c0576f | claims FOREMAN_B_STATUS 12:49Z (this seat); n7b-parity rows not touched.
KIT CHECK: reuses the PEND dialog (pushDil / rcvCard), kitOptFinal / kitHand option faces (K-FACE-RCV reads the x lines), K-SPK-FACE speaker face + name (who:pServ(s)), kitNumVi; no new kit part, no CSS.
Stack: merged review/kit-tier-rows-r3 e6b7942b (91bcf727; assemble union + jmaidacc.js last; KIT_REQUESTS both kept) + LIVE origin/main 28b98051 (39687956; assemble = LIVE union incl. jnhv.js + jmaidacc.js last; CHANGE.txt both + this unit's line). Rebuilt each time.

### B-RV-2 FAIL 1..3 → done
1. Law 3 face (whole RCVJ / rcvCard family, law 11): x-only options now show Được / Mất / Kèm on the face via the keeper's r3 kit (K-FACE-RCV); a tight hand (.khton, KIT §101) shows Tốn on the face and every row on the enlarged card (first tap) — kit rule, as every hand.
   x lines name the REAL result, read from the same rules (new helper jpun `punResTxt(p,x)` next to punTierTxt: cam = punish 1 → «cấm túc N tháng» (punishMonths(1)); giang = j30 demote; vua = fall → «bị giáng xuống <rank by punDown>», or cấm túc when rank 0 / punTwice, pregnancy wait):
   | card / option | before (r1) | after |
   |---|---|---|
   | Cung nữ tố chủ · Xét tội theo lời khai | «X bị xét tội, chứng cứ rành rành; Y về hầu ngươi làm chứng» | Được «X bị giáng xuống Phi, Y về hầu ta» · Kèm «X Sủng −» (BAL.pun.fallSung) [+ «chỗ cung nữ đã đủ, Nội vụ phủ điều một cung nữ khác của ta đi» when her seats are full] |
   | Cung nữ tố chủ · Gạt đi | «X giữ nguyên phẩm vị» | Được «X không bị xét tội» · Mất «Y Sức −, chủ nàng mỗi tháng có thể biết nàng phản: khả năng …» |
   | RCVJ.trinhhh · Xét tội theo chứng cứ | «tiếng công minh, Danh +» | Được «Danh +, X bị cấm túc một/hai tháng» · Mất «oán ++» |
   | RCVJ.trinhhh · Bác chứng cứ | «X quý ngươi +» | Được «X không bị xét tội, thiện cảm +» · Mất «ta quý người ấy −» |
   | RCVJ.xinhh · Nhận lễ, tâu xin giáng | «lễ N lượng» | «lễ N lượng, X bị giáng xuống <rank>» (nothing added at rank 0) |
   | RCVJ.rougeBeg | already named the box | unchanged |
2. Visiting maid face + name: who:pServ(s) on both cards → K-SPK-FACE shows «Cung nữ tam đẳng <tên>» + face in the story box (Fold + iPad; on iPad the row steps aside while a card is enlarged, kit .khup).
3. «kể hai chuyện» (r1 d6bc665d, kept). dev/test/maid-accuse-shots.js is self-contained (cb-shot boot, direct open, dlgs off, every full-screen layer removed, a tight hand tapped + enlarged card shot): Fold 755x1000 + iPad 1180x820 PASS.
Found by real taps (law 6/3): the maid who «về hầu ngươi» was sent away at once by Nội vụ phủ (capTrim ran later without `stay`) → jmaidacc pushes then `capTrim(S, s)` (she stays, another is moved and named by capTell) + the card says so before the tap.
Odds word: the keeper's note «chanceW → word(p)» NOT applied — the «chủ biết nàng phản» chance is a Kèm side chance, which VANPHONG.md L67 (and j1 word/chance rule) puts on the Rất thấp…Rất cao scale; the player maid's own «Mật báo» card (j42 L192) uses the same chanceW. The judge cards have no roll for her (no odds word).

### Tests (branch 6d5a599b8 unless said)
| check | result |
|---|---|
| maid-accuse-shots.js Fold + iPad | PASS (card, speaker face, Được row, no overflow, 0 page errors) |
| real taps Fold + iPad (scratch probe = shots + a tap on the first option) | trinhhh → «X bị cấm túc N tháng vì …» = card; maidAccMe → «X … bị giáng xuống Phi», maid stays, «<other> được điều sang hầu nơi khác» told; 0 page errors |
| one-core-guard | PASS (fails 0) |
| role-parity (full, branch) | 1 FAIL = LIVE debt only: up:P-ONLY:cx3:staffUp, maid:P-ONLY:cx:gift, hh:N-ONLY:hh:judge, t1–t7/up P-ONLY hh:reward, label Răn dạy / Trả về Nội vụ phủ … (T10 list). hh:judge proven on LIVE 28b98051 alone AND kit-tier-rows-r3 alone (scan only t8: same N-ONLY row). No maid / harm:accuse row. |
| quickcheck | asked B-QC session_01N1tNP2BorsrmkBWjMMUP5H «QC review/maid-accuse-r1 6d5a599b8» — queued ~15:00Z, result ~15:50Z → B-RV-3. My own run (quickcheck.sh, this box): timed out at 1500 s; its button crawl showed 1 fault «fold · selx · Tiền sảnh · Tập thật kỹ… · 1st tap: the tapped card did not take the lift» — the intro kitPick lift (KK56 kitPickOrder area of kit-tier-rows-r3 / LIVE), no file of this unit; B-QC A/B decides |
Shots: CDN img/_review/maid-accuse/r2-*.jpg (Fold + iPad, card + enlarged card); r1 files also there; wipe at the verdict.

### Notes for the kit keeper B-KIT-ROWS-5 (not changed here, law 9)
- K-FACE-RCV keeps «X oán ngươi +N» / «X quý ngươi +N» as her relation rule → the face reads «oán ++» / «thiện cảm +» without the name (RCVJ.trinhhh yes / no). Whose oán / thiện cảm is clear only from the card's story line.
- A clause «… quý <name> −N» about two other people reads «−mười» (number word with a sign) — I dropped that clause from trinhhh; same family elsewhere may show it.
- kitHint keeps at most 2 clauses per row (a 3rd clause in Được vanished) → hosts must split into Được + Kèm.
- Fold hand, first card: a tall empty gap between the title and its rows (r2-755x1000-maidAccMe.jpg).
HANDOVER: none needed if QC + role-parity green.
