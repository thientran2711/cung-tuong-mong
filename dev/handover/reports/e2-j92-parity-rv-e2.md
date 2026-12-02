# RV-E2-66 — review of review/e2-j92-parity 935afa86 (author E2-J92-PARITY session_01DgYSWn3EUTvc4Xg83XhGXz)
Reviewer: RV-E2-66 session_01DgYSWnecTw4rowKQzHbmL5 (never the author), ordered by FOREMAN E2 root-c3, reporting to FOREMAN E2 root-c4 session_01DgYSWoUPbT9fr2QrN1W6Fi. START_CTX ~5 % (est.).
PRIORITY #1 CHECK: OD MAIN 220 20:35Z «j92 two-way price gap» order | main LIVE 4cece446 (j92 wdNtMonth already moved to BAL.eff.j92.ntLoss by E2-ROLL-PCT 714608a6) | review/* review/e2-j92-parity 935afa86 (author), review/d-data-d-rv36 46f2d6ba (D: j92:306 + jbaleff j92 line + AOUT.giahoa) | claims E2-J92-PARITY (author, done).
KIT CHECK: reuses existing lines/cards only (sgOf / sgStat / balSg / fmt, PEND card faces j67, Q result cards, kit ✕); no new UI part, no frame touched → UI-tour pages n/a.

## VERDICT: FAIL (rv merge review/e2-j92-parity-rv-e2 814f8c98 = 935afa86 on LIVE 4cece446, pushed; author rebuilds on it)

## What I ran
- Merge onto LIVE 4cece446: one real conflict j92.js wdNtMonth (LIVE E2-ROLL-PCT moved the same roll to `BAL.eff.j92.ntLoss {clumsy,base}`). Resolved: author's row-14 order kept + LIVE's `ntLoss` read; author's `wdNtLoss:[2.5,.8]` DROPPED from jbaleff (a 2nd key for the same number = law 4). index.html / sw.js rebuilt (build_site.sh). `grep -rn "^<<<<<<< " dev` empty.
- Parity test `node dev/test/e2-j92-parity.js`: LIVE 4cece446 **8 FAIL of 9** (typed row passes on LIVE since E2-ROLL-PCT) → rv merge **9/9 PASS** (plant-price 40 → 58 = act price, clear-odds NPC 85 → 90 + spends 1, confess, clear-fx {ev[1],rel[−15],pun[2]} both).
- Real taps `e2-j92-parity-tap.js` Fold 755x1000 + iPad 1180x820: **20/20 PASS**, pageerror 0. Shots looked at (scratch): fold-C1-her-trial-card, ipadAir-C2-her-minh-oan, B/E cards — read right, no cut text. LIVE's doubled «ngự tứ ngự tứ» in the NPC line is gone.
- Scratch merge with review/d-data-d-rv36: the same 7 conflicts (assemble.py, jbaleff.js j92 line, jdf.js, KIT_REQUESTS, CHANGE, index, sw) as LIVE 4cece446 alone + D → this unit adds **0**. `BAL.eff.j92.danhGuilty` / `sungGuilty`: 0 readers left → drop from D's jbaleff j92 line after D lands (do not touch D's files now).
- Quickcheck: see QUICKCHECK below.

## Law check
- Law 1 two-way: defence roads (row 8–10), verdict pair, clearing fx, monthly plant price → now one path both sides ✔. Ngự tứ loss: NOT two-way (FAIL 3).
- Law 2 / L2897: NPC auto-picks the best of her three defence roads ✔ (confess below BAL.odds.cut[1] = 31 = Mong manh/Hiểm ✔).
- Law 3: after-cards name the change ✔; before-faces miss the new gain/loss (FAIL 1, 2).
- Law 4: new keys in BAL ✔; duplicate wdNtLoss (fixed in rv merge); typed numbers left in the touched family (FAIL 4).
- Law 6: evidence gained = evA real gain (deedCap) ✔; lost-case piece spent from the real case counter ✔.
- Law 7: odds words only ✔. Law 9: no new part ✔. Law 11: scan incomplete (FAIL 4). Law 12: Fold + iPad ✔.

## FAIL — numbered list for the author (build on review/e2-j92-parity-rv-e2 814f8c98)
1. **Law 3 (before-face, her defence card PEND.wdframe):** clearing now gives her evidence on the framer (`wdFrameClear` → `evA(S,cu,BAL.eff.j92.evWdFrameResolve)`), but the «Trình chứng cứ minh oan» and «Xin Cung Chính ti tra xét» faces still read «thành: minh oan» only (shot fold-C1). Name it on «thành» when > 0, computed as evA will give it: `min(evWdFrameResolve, deedCap(cu) − evG(S,cu))` (road 1: after its own spend; lost-case piece spend does not move evG). Only when cu exists.
2. **Law 3 (before-face, her giahoa act AOUT.giahoa):** when the NPC target clears herself, the framer (her) now also takes the grudge `BAL.eff.j92.clear` (new on the NPC side) and the target gains `evWdFrameResolve` evidence on her; the act face «hoặc nàng minh oan được: ngươi Danh …, bị phạt» names neither. AOUT.giahoa is on D's line → do it AFTER D-DATA-D lands (or a separate append that does not touch D's line), and say which in the report.
3. **Law 1 + L2897 (ngự tứ loss, j92 wdNtMonth NPC branch):** her loss opens three roads (Tự thú: sungGo/danhGo, no punishment · Sai người tìm/sửa: bacFx + odds · Giấu đi: later coming-out sungWdNtMonth + wdNtSev); an NPC has NO road and now always takes the hide-and-caught result (made harsher by this unit: −6/sev 1 → −10/sev 2). Give the NPC the same three roads, the best for her (as row 10 did for the theft defence), with the same keys; her coming-out stays npcTell (the real witness). This was «mechanism note (a)» in the author's report — it is the same family the unit touched, so law 11 puts it in this unit.
4. **Law 4 / law 11 (typed numbers left in the touched family; my scan of roll/oddsCl/punish/ap/relAdd/evA args in j92 + jwd92b):** j92 `PEND.wdnt` `oddsCl(50+eyes(S)*5)` (her «Sai người tìm/sửa» odds; NPC road of FAIL 3 must read the same key) · j92 wdAccuse quốc-tang `punish(t,"mặc đồ đỏ vàng giữa quốc tang",2)` (row 13's function) → BAL.eff.j92. (j92:306 −40/−4 = D's, not yours; `roll(50)` slot coin-flips j92:243/248/426 = mechanical, may stay.) Re-run the parity test's «typed» row over these spots too.
5. **Report table rows 6/7 contradict the code:** table says «ONE key danhGuilty / sungGuilty; danhWdFrameResolve_2 removed from jbalarc» — the code does the reverse (key pair = `BAL.rl.j92.danhWdFrameResolve_2` + `BAL.eff.j92.sungWdFrameResolve`; danhGuilty/sungGuilty unread; jbalarc untouched). Fix the table (canon overwrite, one version).
6. Note the rv-merge fix in your report (wdNtLoss dropped → LIVE `ntLoss`), rebuild, re-run parity + tap + quickcheck A/B vs LIVE.

## QUICKCHECK (full quickcheck.sh, cap 5400 s, on 814f8c98 vs LIVE 4cece446)
- Browser step: **QUICKCHECK PASS** · open 2018 ms · **old save ok** · perf median new/live render 228/261, tab 320/321, buổi 1450/1578 ms, tasks>200ms 19/20.
- Core gates: G1–G3 PASS; G4 FAIL in 4 hooks → A/B against LIVE over http with a longer cap (2400 s):
  | hook | rv merge | LIVE 4cece446 | verdict |
  |---|---|---|---|
  | 90-button-crawl | PASS 0 faults (the 600 s watchdog killed it in the gate run, as for the author) | FAIL 1 | not worse |
  | 92b-look-family | FAIL 2 | FAIL 1 | same panel both sides: «Tâm trạng · Ngươi» mood look-up behind a random cover (roulette / tiền truyện page); flaky, no j92 on that path |
  | 95-next-dead | FIX-6 FAIL 4 | FIX-6 FAIL 4 | same (stale S.mg heal) |
  | 96-noise-hygiene | rc 1 (NOISE-DAY 0 days measured; text-hygiene PASS) | rc 1, same | same |
- No gate fault is caused by this unit.
