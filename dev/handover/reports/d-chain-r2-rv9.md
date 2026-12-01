# RV-D-9 — DELTA re-review of review/d-chain-r2 eea9a056 (Foreman D c3 session_01964izCigzrahTncg7N5cvD; reviewer RV-D-9)

PRIORITY #1 CHECK: START_CORE ★ law 2 «NO MULTI-STEP CHAINS» (OD 30/11 ~08:05Z) + OD L2732/L2733 + law 3 + law 11 | main LIVE da09b0f4 (branch base 541d6edc, FF ahead 105 / behind 0 of 541d6edc) | review/d-chain-r2 eea9a056 (this), prior FAIL 5ac8c29f (dev/handover/reports/d-chain-r2-rvd.md, RV-D-5) | reports d-chain-r3.md (D-CHAIN-3 + D-CHAIN-4 §1–§5) | claims D-CHAIN-4 done → RV-D-9.
KIT CHECK: reuses the kit option card (`button.ka` / `.opt`, rows Tốn / Thành / Bại / Kèm + odds word), the kit hint face (kitHideOut / kitHint, jk2b), the kit result card «Bắt đầu bày mưu» (dev/kit/KIT_CHECKLIST.md). No new kit part, no CSS, no custom row in the delta (jdoor `DOOR.tonOf` only feeds the option's own `ton` field the kit already reads). K-HINT-ROAD is FILED in dev/kit/KIT_REQUESTS.md, NOT built — correct per law 9. kit-std-scan REPORT_ONLY Fold + iPad: 16 = LIVE 16.
START_CTX ≈ 3 %.

## VERDICT: **RV FAIL 2** review/d-chain-r2 eea9a056

RV-D-5 #2 fixed. RV-D-5 #1 fixed on the in-person door / doAct paths (my taps + d-chain plottap + plot-scan), but the **Hậu cung CARD door path is broken by this delta** (#1 below) and the visible face still does not name the road that runs (#2, kit-blocked).

Build: `assemble.py + build_site.sh` offline (assets.py 403) = committed index.html byte-identical. Deletions vs 541d6edc: only dev/test/kit-wear-row.js (allowed). LIVE da09b0f4 merge not judged (lc51-b, per brief).

## 1. FAIL list (numbered, for the fixer)

1. **LAW 3 (before = after) + law 11 — the Hậu cung CARD door «Hãm hại» → «Hạ độc» shows the khắc TWICE; the tap takes it once.** My real mouse taps (`mkP("door",{r,k:"P7"})` = the capture-click path of the consort card's door button, rows drawn by DOOR.rowsJ2 → doorCardBtn):
   - Fold 755×1000 (Điền Thần Hi, Tề Bích Dao): drawn Tốn «**2 khắc · 1 khắc** · Đức 2» → tap: khắc **1**, Đức −2, plot started («Bắt đầu bày mưu», Đã tốn 1 khắc, Đức −2).
   - iPad 1180×820 (Lư Thuần Nguyên, Từ Tuyết Nhạn): drawn Tốn «**2 khắc · 1 khắc** · Bạc 20 · Đức 2» → tap: khắc 1, Bạc −20, Đức −2; «… · Bạc 60 · Đức 2» → khắc 1, Bạc 0 (servant refused, «Mưu bị lộ»).
   - Root cause: D-CHAIN-4 (d) made j70FaceLine lead its «tốn:» with `c.kh`; on the card path `doorCardBtn` (jdf.js) ALSO inserts the button's `data-kneed` khắc («2 khắc» = the act-now need row of the card button) in front of that «tốn:» → two khắc pieces, and the card's need row (2) ≠ the khắc the plot spends (`c.kh` = harmK, 1). The in-person door (doorOpen → talk) is right («1 khắc · Đức 2»), which is why d-chain plottap and plot-scan pass: neither draws the CARD door row (plottap uses doorOpen; plot-scan reads actLineRaw, never the drawn row).
   - Fix: ONE khắc on a plot face on every door path — the card button's need row for an OWN70 act whose pick is a plot must carry `c.kh` (or doorCardBtn must not add a khắc when the line's «tốn:» already leads with one). Then add a **card-door case** to d-chain plottap (Hậu cung card «Hãm hại» → Hạ độc, Fold + iPad, Tốn = S deltas) and make plot-scan read the drawn door row on both door kinds (card + in-person). Law 11: check every OWN70 act that sits in a card door (Hạ độc, Tung tin đồn, Rút thẻ bài, Hủy dung, Bỏ xạ hương …).
   - Also on the same row: a «take» route shows «Bạc 60» flat in Tốn while its condition «người ấy chịu nhận mới phải trả» sits in Kèm, which the hint face replaces (see #2) — the player sees a sure Bạc 60 and pays 0 when refused. Keep the condition visible with the price (e.g. the kit's conditional Tốn form, like «Bạc N (khi thành)» KA_PAY_WIN) or file it with K-HINT-ROAD.
2. **LAW 3 «before» (RV-D-5 #1 second half) still open — the drawn row never names the road that runs.** In every real tap I made (8 plot faces, card + in-person, Fold + iPad) and in both d-chain plottap runs, the drawn Hạ độc row reads «Kèm: **Thân thể −**, ra tay ngay chỉ <word> – <người> sinh nghi …»: the road («Bày mưu pha độc vào chung sâm của người ốm …», «… mua thạch tín ở thái y viện …») is replaced by a FALSE cost to her own body (kitHintPhrase keyword row thuốc/bệnh/ốm/Thái y). Nothing on the face says a plot (2 tuần chờ thời cơ) will start instead of the act now. The worker correctly did NOT patch the kit (law 9) and filed **K-HINT-ROAD** (KIT_REQUESTS.md, 01/12) — this item stays open until the kit keeper (Foreman B) builds it; then re-run plottap (its «drawn row» route check turns strict automatically) on card + in-person doors. **Not a fault of the worker's process; the branch cannot PASS law 3 while the face shows «Thân thể −».** Foreman D: push K-HINT-ROAD to B as the blocker.

## 2. What PASSES (delta)
- **RV-D-5 #1 data path (in-person door / doAct / place pop-up):** one frozen pick (J70PC per her/target/act/sig), route + odds + price + plot from the SAME card option; talk wrapper runs j70Auto; jsgame place game skipped on a plot face; no sent-servant / «Được ngay» pieces on a plot face; «Bắt đầu bày mưu» prints the real S deltas.
  - d-chain.js full on eea9a056: **ALL PASS 24/24** (incl. plottap Fold + iPad: Tốn «1 khắc · Đức 2» = Δ khắc 1 / Đức −2, started route «pha độc vào chung sâm của người ốm» = the line's road).
  - d-chain-plot-scan.js (both paths, 4 reps): **SCAN PASS 0** (poison / rumor / block / huydung 16 plot faces each; re-rolled 0 · route ≠ face 0 · S Δ ≠ Tốn 0 · card ≠ Δ 0; page errors 0).
  - My in-person-door taps agree with plottap.
- **Mutation back to 5ac8c29f behaviour** (the branch's tests against the 5ac8c29f build): `DC_ONLY=plottap` → **FAIL 4/6** (Tốn «không», no plot started, «Chủ tin với …» on the face); plot-scan talk path → **SCAN FAIL 38** (poison/rumor: route ≠ face 8/8, re-rolls). The checks bite.
- **RV-D-5 #2 — fixed:** tsOptHelp locked face Được = «bề trên che chở: kẻ muốn hại ngươi phải dè chừng», road names + reasons in the need (jts.js:243); family scan of the 4 locked tsOpt faces in the worker report agrees with the code; d-chain «panel» PASS.
- **one-core** guard / bind / khac / text / text-rule: **PASS** (all 5).
- **dialog-fixed**: 2 FAIL (#80, 755x1000 + 1180x820) = the same 2 known on the base/LIVE (RV-D-5, D-CHAIN-4).
- **Law 9**: no custom row / chip / CSS; jdoor feeds the existing `ton` field; K-HINT-ROAD filed, not patched. **Law 7**: odds in words, no %. **Law 1**: NPC plots pick once in pickRoute70 / newPlot70 (same tsv no-servant rule) — no change needed (agree).

## 3. Other gates
- **kit-std-scan** REPORT_ONLY Fold + iPad: **16 (X06 12 · X08 4) = LIVE 541d6edc 16** (no new rule hit).
- **quickcheck.js** (old = LIVE 541d6edc index.html): **QUICKCHECK PASS · open 3247 ms · old save ok** (load ok, buổi ok, 0 errors) · perf median of 3 new/live: render 320/285, tab 671/610, buổi 2304/2508 ms, tasks>200 ms 53/54.
- role-parity side-by-side: not run (no act added / removed by the delta; the open item stays with the fixer's next round).

## 4. Law 11 note (j70 / door family, code read — for the fixer to cover with #1)
- **Person focus view (BAL.df.on = 1):** a door row tapped while the focus view is on screen goes doorPick → `doorFocus` → for a class-A member (`dfCls`: odds < 100, Hạ độc) it **plays the on-figure game first**, then talk(-1-j) → the j70 talk wrapper runs j70Auto and ignores the game result (DF.step). Same family as fault (b) the worker fixed in jsgame (place game) and sgCan: a plot face has no deed to play now. I could not open the focus view on this offline box with a rival on stage (selection-days curPeople), so this is from the code, not a tap: add `j70Pick(v,k).plot` → no game in doorFocus (or dfCls → "C"), and the focus plaque `ton` (jdf dfActs: talkK + o.c.bac) should read the plot face Tốn too.
- Out of scope (pre-existing, as RV-D-5 §3): the door «Hãm hại» still lists 6+ rows (law 2 ≤ 3 per door).

## HANDOVER
Verdict given. Scratch (not in git): /home/user/wt/rv9-out (cardtap.js = card/in-person real-tap probe `node cardtap.js <url> card|person N`, focus.js, logs dchain1.log / scan-new.log / plottap-old.log / scan-old.log, card-new*.json). Worktrees /home/user/wt/rv9 (eea9a056, :8801), /home/user/wt/rv9old (5ac8c29f, :8802).

RV FAIL 2
