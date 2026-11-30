# PREG-ROADS — HANDOVER (worker PREG-CARD → successor; coordinator MAIN 213 session_018GAZkBHJ2r1AynxPsFpVSm; reviewer RV-213 session_018GAZkD2XanhxKiKTtMeVtn)

NOTHING BUILT YET. PREG-CARD received the job at 30/11 05:40Z with context 35 % (START_CTX ~4 %; roll at START_CTX + 40 % = 44 %, ceiling 60 %). Three real roads will not fit in the room left, so it handed over at once (owner rule OD 30/11 ~03:35Z). MAIN 213 opens the successor.

ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + 30/11 ~03:35Z «Ok nâng ngưỡng»): at session start note START_CTX (get_session context_usage.used_tokens / max_tokens); roll at START_CTX % + 40 % of the window, NEVER above 60 % (hard ceiling). Workers: write the handover in the report file and tell the coordinator; the COORDINATOR opens the successor. (Copy the exact current lines from dev/handover/TAKEOVER_MAIN_212.md L3–6 on the handover branch.)

## The job (MAIN 213 order, 30/11 05:40Z — owner APPROVED 30/11 06:00Z verbatim «Câu 8 làm hết 3 ý đó luôn đi»; read the OD last row 06:00Z on the handover branch for her exact words)
Build the 3 preg-card sides that today have NO code behind them, as REAL roads (laws 1, 2, 3, 4, 6, 9):
1. «Ngự y chăm thai»: a real named Thái y (an existing person, law 6b) cares for the pregnancy. Tốn: bạc / khắc. Được: a safer pregnancy (lower miscarriage / harm odds, from BAL). Mất: he can be bribed by a rival (law 6a).
2. «Tội khi quân» for hiding: Giấu thai can be found out → a real charge with evidence; the defence can fail; punishment by the BAL tiers.
3. «Giữ bí mật cha»: the father's identity is a secret item / evidence. It can be learned, traded and used against her (law 6a/c).
NPCs can do the same (law 1). One flat set of at most 3 buttons per matter, Nhẹ / Vừa / Nặng (law 2). Tốn / Được / Mất before the tap + the real result after (law 3). Every number in BAL (law 4). Kit parts only (law 9).
CLAIMS: E-N3-THAI session_018GAZkAVFadDx2bUaZ4E4nQ builds the «Giữ thai» guard (hại thai) — coordinate with it, no overlap (item 1 touches the same odds).

## BASE
LIVE origin/main a2e40e74 does NOT yet hold PREG-CARD. It lands via LR-RULES-8 (lr17) as review/preg-card-rv213 f2dac69c (RV-213 PASS). Base on LIVE once it lands; else merge origin/review/preg-card-rv213 into this branch first. This branch review/preg-roads = LIVE a2e40e74 + this file only.

## What already exists (found while doing PREG-CARD — reuse it, PRIORITY #1)
- j75 (after PREG-CARD): `pregCard` / `pregAskCard` «Báo hay giấu thai» (roads Giấu / Báo tin; `pregHideX`, `pregAnnRoad`), `pregCanHide`, `pregHideLeft`, `pregHideM` (BAL.preT.hideM 3), the order owner `pregConceive` / `pregHush` / `pregFind` / `pregNews` / `pregLostPre`. A new road is added to this card's opts (law 2: ≤ 3 buttons in the set).
- Thái y system = jthaiy.js: `S.thy`, the named physician (`docName()`, `pDoc()`, `S.doctor` = a «Thái y tâm phúc»), the routine monthly visit, the paid / self visit, BRIBES (`bribedBy(S)`, `T().lie`, `leak(by,F)` which already makes a hidden pregnancy public when a rival bribed him), `T().seenPreg`, `T().early`. The court physician is a real person (S.court ... af). → item 1 = a «chăm thai» contract with that person, plus his corruption odds = the existing bribe machinery.
- Miscarriage odds: j8 pregMonthP `risk` (6/2 typed, BAL.mort.birth.misX, BAL.pgRisk.lowSuc*, anthai /2), jkh `khPgRisk` (BAL.pgRisk), jkh preterm / birthRisk; `careOdds` j13 (doctor 15, careY, anthai 5 — typed), j32 birth risk `p.doctor` −5. An item «Thuốc an thai» (anthai) halves the risk. Item 1's Được should feed these same numbers (move the typed ones to BAL).
- Harm plots on a known pregnancy: j8 ACT.musk «Bỏ xạ hương» / catswap «Mua chuộc bà đỡ» (ok: !t.hidden); jcycle cyKnows (a foe who read the Kính sự phòng book); j70 plots `plotsOnHer()` m:"musk"; jthaiy finds hidden harm. E-N3-THAI is on the guard.
- Charges / trial: jcharge / j92 (case object), `punTier(S,tier,why)`, `punStep`, `chC("tt").tier`, `BAL.charge`, `deathSentence`, `punish(why,1)`; evidence `evA(a,t,n)` / deeds `deedAdd` / `deedOnce` (jtruth pm deed «có thai không khớp đêm thị tẩm»); «khi quân» today only for the FAKE pregnancy (j8 fpCatch, j22 «Báo sảy thai» fail). → item 2 = a new charge kind on the same case pipeline, evidence from the existing discovery sources (j78 secret «giấu thai», jthaiy leak, jcycle cyRead, j8 month-4 reveal while still hidden = proof she hid it).
- Father secret: `S.trueFather` (tryst, j22 / jroute), `S.pregMismatch` (book mismatch), j78 secrets (`j78facts` kind "secret" k:"preg"; add k:"father"), j22 kspCheck + `npcWhy("trystKnow")`, jmen «tell» (threat reveals secrets), jtruth deeds. Items «tín vật, thư từ» exist as evidence words (notice-seq row 6). → item 3 = a j78 secret fact + an evidence item (law 6c: a real object, traceable) that can be sold / used for blackmail (existing blackmail: BAL bmWork).
- Kit for the card: event card + option hand (kaRows via «được: / mất: / kèm:» segments; `showOut` so Được / Mất show); act cards (cardH) use Thành / Bại / Kèm — a «được:/mất:» label prints literally there. The iPad 1180x820 lift plate has a fixed height (.khbc overflow hidden): keep road text short (KIT REQUEST already sent).
- Tests to copy: dev/test/preg-card.js (real taps, consort reload loop, queue clears), dev/test/preg-seq.js. Random world events / intro notices sit in Q — clear Q before each tap; the life origin is fixed per page load (reload for a consort); jagent mutes twDo outside its tick (call TW.<k>.run in tests).

## Next steps
1. PRIORITY #1 CHECK line (sh dev/tools/prio1.sh "chăm thai|khi quân|bí mật cha") + KIT CHECK line; read the OD 06:00Z row verbatim; message E-N3-THAI to split item 1.
2. Design each road as ≤ 3 flat buttons with Tốn / Được / Mất, numbers in BAL; NPC side via the same builder (law 1).
3. Tests Fold 755x1000 + iPad 1180x820 real taps; kit scan count vs base; RV READY line in MAIN_STATUS → RV-213 + MAIN 213.
