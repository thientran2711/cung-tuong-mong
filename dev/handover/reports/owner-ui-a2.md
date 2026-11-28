# OWNER-UI-A2 (finisher, 28/11 ~18:45Z) — WORKLIST rows 45 + 46

PRIORITY #1 CHECK: OD 27/11 ~05:10Z (rows 45/46) → ~05:42Z "Rương mở đồ ok" (chest APPROVED) → ~07:00Z "Lãnh cung ok" (.kst-lc .85/.97/1.03 APPROVED); no newer owner line on lãnh cung / the dead / the chest after OD line 2810 (grep chết|khuất|rương|lãnh|phần thưởng|nội vụ = 0). MAIN_STATUS 27/11 13:20–13:50Z: owner-ui-a 7539432d delta PASS (RV-163I) → landed inside punish-stack-live-2 / later UI bundles. Branches review/owner-ui-a 9be81eed, -rv167 c49748bd, -rv174 310513a1: none open; last verdict = PASS.

## Finding: BOTH ROWS ARE ALREADY ON LIVE 06f1c98a — nothing to fix, nothing to review
Content check (every + line ≥25 chars of the 30 owner-ui-a commits vs origin/main): 491/509 present; the 18 «missing» are superseded values only (.kst-lc .6 → final .85, older jdead/kst-scan drafts replaced by the RV-172/174 versions). LIVE has jgrey .kst-lc{saturate(.85) contrast(.97) brightness(1.03)}, .kst-dead grayscale, jdead .kdrec (Hưởng dương/thọ, Nguyên do), «Đã khuất» groups (j15/jhc/jht), j93 kitReward one-by-one + .kmlist-t no frame, BAL.reveal {total 8000, page 12}.

## Proof on LIVE 06f1c98a (dev/index.html rebuilt by assemble.py)
- dead-family.js: PASS 4 kinds (consort/man/kid/servant) × Fold 755x1000 + iPad 1180x820 (strip b/w, card b/w, record rows, word «khuất», 0 page errors).
- lc-stills.js: looked at thumbs-fold (Lãnh cung group = own colours paler, own frame; Đã khuất group = b/w) and lc-ipad-dead (b/w portrait+frame, «Đã khuất» plate, HƯỞNG DƯƠNG 19 tuổi, NGUYÊN DO, «Nàng ta đã khuất.»). OK.
- chest (Nội vụ path stipRevItem, 9 items) Fold + cover 904x1000 + iPad 1180x820: items fly out ONE BY ONE after the tap (visible count 1→2→3…7 over ~7 s), list box = border 0 / transparent (no frame), item tiles with real icons + grade + name, 0 page errors, 0 failed requests. Looked at chest-fold-end.png: OK.

## For MAIN 190
Close WORKLIST rows 45 + 46 as DONE-ON-LIVE. No RV needed (no new sha). Seat stops.

## JOB 2 — THOI-CARDS (MAIN 190 switch, 28/11 ~18:40Z): «bỏ hết thẻ Thôi»
PRIORITY #1 CHECK: OD 26/11 ~22:43Z owner verbatim "những option nào cần nhiều hơn 7 lá thì cứ giữ, còn lá bài thôi thì dẹp, để đó chi vô ích" → RULING: remove every «Thôi» card/option that only closes; leaving = the ✕; family scan «Thôi» / «Thôi, để sau» / «Bỏ qua» close-only. No review/* branch for it. LIVE already: plain «Thôi»/Lui/Đóng with empty fx = kit ✕ (j3 kitCancelIx, KIT §32.10); jsmg «Thôi, không chơi» quick card already gone (quick:false).
Family scan (source, every option label «Thôi…» / «Để sau» / «Bỏ qua»): close-only cards still drawn on LIVE = jmoment «Thôi, để dịp khác» (go = mark declined), jselxday «Thôi, không hỏi nữa» (go = back), jsign ×2 + jttw bare «Để sau» {fx:{}}, kit sample §6.2b «Thôi, không làm gì». KEPT (they state a cost/loss = a real choice): jpet/jexam/jdh2 «Để sau» with a Mất/kèm line, jemoact «Bỏ qua» (Đức +), jrd_* «Thôi, …» story roads (wx/lx), «Thôi mời thầy», «Thôi, lui về cung» (walk home), kg82/kitQuick «Bỏ qua» game skips (scores a result).
Fix review/thoi-cards 797ff6ca, restacked on LIVE b9ec6aa2 = 011ade9e → LIVE 81f9733c = eb16c6d1 (only index.html/sw.js conflicted, rebuilt; thoi-cards.js PASS after merge; new LIVE code adds no new close-only card): j3 KIT_CLOSE_SOFT + kitCloseSoft → kitCancelIx falls back to a soft close word with empty fx and no consequence line; ✕/tap-outside/Esc run its go via chooseM (unchanged path). jopic sample row dropped. KIT §32.10 note.
Test dev/test/thoi-cards.js (real showModal, Fold 755x1000 / cover 904x1000 / iPad 1180x820; 5 close cases + 4 keep cases): LIVE 12 FAIL → branch PASS, 0 page errors. Stills looked (jmoment-like dialog): LIVE shows the «Thôi, để dịp khác» card, branch shows 2 cards + header ✕ (Fold + iPad). Note: the «Undefined» line in the stills is the test's synthetic dialog (t not a field the room reads), not the game.
