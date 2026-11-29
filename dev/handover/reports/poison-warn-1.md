# POISON-WARN-1 — chronic poison «life ending with no warning» (Foreman C, F robot s2l 28/11 14:24Z)
Worker session_01PEhRbwVmFTLhjGGs7NEeUh · depth 8 · START_CTX ~4 %.

PRIORITY #1 CHECK: OD/ledger/claims — no hit for docman / poison-warn (only F 14:24Z MAIN_STATUS:893, FOREMAN_F_STATUS:246, TAKEOVER_FOREMAN_C_ROOT4_*); main 51a310e2: ILL.docman j13:4, j13:15 (taint chi/meo → catchIll docman), jillcure.js (r5c catchIll/illMonth alarms, illOpen card), jbal2:58 + jmort:154 (no death in the month it turns nguy kịch), j30:23 ACT.slowpoison, jpoison:63-64 (hacdinh / docngam), jface:114-134 (pz face + PEND.pzcard), jsign (kietDue/kietSave); review/* — poison-gift / poison-road (older, landed as jpoison), illness-cure-rv195 (= LIVE); no poison-warn branch existed. Reused dev/test/illness-cure.test.js harness.

## Verdict: PASS — chronic poison already flows through r5c on LIVE 51a310e2. NO game code.
The s2l death ran on LIVE 7d7c6886 (before r5c). On 51a310e2 every chronic-poison road is warned:

| Road | Gives | Warning she sees | Cure road | Death |
|---|---|---|---|---|
| Tainted box in her chest (TAINT chi «pha chì» / meo «nhồi lông mèo», j8 giveTo / plantItem) → j13 illMonthP 10 %/healthy month | ILL docman «Trúng độc mãn tính · nhẹ» via catchIll | r5c card opens BY ITSELF at nhẹ (catchIll wrap), again at nặng and nguy kịch (illMonth wrap); danger words, no % | Tĩnh dưỡng · nhẹ / Sang Thái y viện xin thuốc · vừa / Truyền thái y (Bạc 40) = Cầu xin ngự y (Sủng 4) · nặng — BAL.illCure | only from nguy kịch, never in the month it turns nguy kịch (j13 else-if, jbal2 st0, jmort st0) → ≥ 1 month after the nguy kịch card; min fall → death 3 months |
| «Hạ độc dần» (j30 ACT.slowpoison, rivals) / «Độc ngấm dần» (jpoison docngam) | Sức −25, p.sick 3 months, jface pz | «Trúng độc» card (PEND.pzcard) | Mời thái y bắt mạch, giải độc · Uống thuốc giải · Tự sắc thuốc giải · Nằm nghỉ | no illness death; only Sức 0 → jsign kietSave: spared once with «Sắp kiệt sức» card first |
| «Hạc đỉnh hồng» (jpoison hacdinh) | acute, instant death | (acute poison, not chronic — the gift card Nhận / Thử kim bạc / Nhờ cung nữ nếm / Trả lại is the warning) | — | out of scope (not chronic) |

## Proof: dev/test/poison-warn.test.js on review/poison-warn-1 928acaaa (test only, on LIVE 51a310e2)
`node dev/test/poison-warn.test.js [outdir]` — POISON-WARN ALL OK ×5 runs, Fold 755×1000 + iPad 1180×820, 0 page errors.
- (1) planted «pha chì» box → real j13 roll → docman · nhẹ after 4–13 healthy months → alarm → card by itself: «Trúng độc mãn tính · nhẹ. Không chữa, mỗi tháng tự khỏi … Đến lúc nguy kịch, mỗi tháng không qua khỏi: khả năng cao … phải chạy chữa.» + 4 roads nhẹ·vừa·nặng; no %; law 3 (every road has a gain); law 4 (prices = BAL.illCure).
- (2) untreated, real illMonth, die() hooked: LIVES=3000 → 73 (Fold) / 347 (iPad) poison deaths, bad 0: every death had the nhẹ card AND the nguy kịch card ≥ 1 month earlier. Words «Trúng độc mãn tính nguy kịch, không qua khỏi».
- (3) «Cầu xin ngự y» on docman · nặng cures 112–117 / 200 on one try.
- (4) «Hạ độc dần» on her → ốm 3 tháng + «Trúng độc» card with «Mời thái y bắt mạch, giải độc»; Sức 0 → «Sắp kiệt sức» (Sức 1), no unwarned death.
Shots (looked at, both devices): card «Bắt mạch, chữa bệnh» with the danger lines + 4 tier rows (iPad row pictures still loading from CDN in the bot boot; boot veil «Đang mở số…» hidden for the shot).

## FOR MAIN (observations, not built — feature freeze)
1. The docman card never names the SOURCE: the tainted box stays in her chest after a cure, so she can catch it again (10 %/month). The only clue is j8 itemMonth «Ngươi thấy trong người khó chịu từ khi nhận quà; nên kiểm tra đồ» (chance oSee/div). The jthaiy pulse roads («Mời thái y bắt mạch» … «thấy mưu hại ngầm (nếu có)») are hidden from the ill card (r5 «every tier is a cure road»). Parking-lot candidate: docman danger line adds «độc từ đồ vật» + pulse road while poisoned — needs a MAIN ruling, not a play-stopper.
2. In the test loop a jmort accident death once came with no sign — because the test calls illMonth only (the accident sign jsign accW is weekly flow). Not a game finding.
