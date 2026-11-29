# F-GIFTPICK-RV — review of review/f-giftpick c69b2b82 (BIG)

Reviewer F-GIFTPICK-RV (opus) · foreman F ROOT 8 (child 5 session_01UV1SziPHbVUgh7guLM9FQn → child 6 session_01UV1SzkGCkvEATWNdhrfrrJ) · brief briefs/F-GIFTPICK-RV.md 63d47f4 · 29/11.
PRIORITY #1 CHECK: brief evidence reused (OD none for this gate | main jts.js:370 + j8.js:624 / j25.js:28-30, bug present on LIVE b6d0d649 (reproduced below) | review/f-twotap-root-rv 9f17105b = sister, LAND READY at MAIN | claims: worker session_01UV1Szgp4K8F2Xhpm26gTrp done).
KIT CHECK: reuses tsOpt plaque + Cần row (KIT §98.1d closed card: tsDis + ✗ reason), pbtn kwhy, talkOpts lock t, act button disabled + reason. No kit part, CSS or frame changed (diff = game logic in 9 dev/build js files + 2 tests).

## VERDICT
**PASS review/f-giftpick-rv2 b9ca3d13 → LAND READY** (FF from review/f-twotap-root-rv 9f17105b, land order: TWOTAP first, then this).
Alternative if MAIN lands this first: **review/f-giftpick-rv 12eb8b02** (FF from LIVE b6d0d649); then TWOTAP 9f17105b needs a rebuild merge (built-only conflict).

## Merge-tree (check 6)
| pair | conflicts | note |
|---|---|---|
| c69b2b82 vs origin/main b6d0d649 | index.html, sw.js only (built) | merged + rebuilt = 12eb8b02 (review/f-giftpick-rv) |
| c69b2b82 vs review/f-twotap-root dea421d5 | index.html, sw.js only | source auto-merges (j15 popCard vs rvGroups, j2 talk vs talkOpts: different functions) |
| 12eb8b02 vs review/f-twotap-root-rv 9f17105b | index.html, sw.js only | merged + rebuilt = b9ca3d13 (review/f-giftpick-rv2); built file holds both (kipUsable ×17, talkNo ×3) |
Semantics: TWOTAP talk() refusal → talkNo() redraw; GIFTPICK sets the talk act's lock from kipUsable → compatible (a locked act never reaches talk's open path; j25 talk wrapper returns on a.lock).

## Checks per brief
1. ONE gate: kipUsable(pid,pp) builds PEND[pid] itself (all wrappers: jptime no-runner + rest, jgpick giftEval locks, j25 pay) and counts kipCanPick = kipLocked + the option's disabled rules (tsDis / off / unmet need / lk) — the same rule the grid uses (kipTile kipLocked || src.disabled). Not a third gate. Actions re-check (go/open/click/doAct call kipUsable again; talkOpts lock is re-read at tap). PEND builders called by kipUsable checked for side effects: no rnd/roll/log/S writes outside go closures (bestSent, giftEval, giftRel, tsGiftWorth, giftBagFor pure).
2. Family (own scan): item-grid pickers (options with ik) are exactly PEND.giftpick{v}, plantpick, giftto, tsgiftpick. Every opener in dev/build: j2 talkOpts Tặng quà / Cài đồ · j8 doAct · j15 rvGroups · j6 rvButtons · jamove amEmpMore + Dâng lễ vật · jgift courtMeet + click · jts tsLeNpcCard, tsOptGifts, PEND.tsgift → all on kipUsable. jts.js:205 (Biếu quà làm lành, one person) keeps tsGiftPieces(…).some(w.ok): equivalent (tsgiftpick options are exactly the w.ok pieces, fx {}), not a divergence. giftpick{ix} / wkgive / taintpick / pgpick / evpick are target pickers (no ik), outside.
3. Words: only existing strings (rương trống, hết khắc buổi này, ptNoSentWhy, không thể dâng đồ đã tẩm, chưa đủ lễ với <nàng>, giftEval reasons) inside the existing Cần row; no %, no new word (law 7); kit unchanged (law 9).
4. BAL: no jbal/jbal2 change in the branch diff (law 4).
5. Tests (mine):
   - giftpick-gate-scan iPad 1180x820: LIVE b6d0d649 **FAIL 4 DEAD** (Gửi quà mừng · servant busy; Dâng lễ vật / Dâng quà lên Hoàng thượng / Thái hậu · only tainted) → c69b2b82 **PASS 50**; b9ca3d13 Fold 755x1000 **PASS 50**.
   - giftpick-rt real taps: 12eb8b02 **PASS 4/4** and b9ca3d13 **PASS 4/4** (Fold + iPad, one/zero); LIVE FAIL 3/4. Shots looked: Fold zero tap = grey plaque, «✗ một món trong rương: không còn ai rảnh để sai (người hầu đang đi việc)», no picker; iPad zero = grey card in the hand; Fold one = «Quà mừng» ring opens. 0 page errors.
   - quickcheck.sh on 12eb8b02 (alone, box unloaded): **QUICKCHECK PASS** · own build · **CORE GATES PASS** (one-core-guard, rules-one-source, kit-conform, hooks 17 incl. FIX-6 / 95-next-dead, 1662 s) · open 2418 ms 0 errors · **old save ok** (loads, plays a buổi) · perf median new/live: render 310/313, tab 632/552, buổi 1898/1960, tasks>200ms 36/45.
   - Worker's «FIX-6 FAIL 2»: NOT real — coregates re-run PASS with no other load (it was load flake).
6. See merge-tree table.

## Notes (not blocking)
- Perf on a 313-piece chest, 10 rivals: rvGroups for all rivals ~350 → ~660 ms, talkOpts rival+chest for all ~95 → ~350 ms (kipUsable rebuilds the picker per person; memo is one slot). One render ~+20 ms. Fine for flight; a per-key memo later would remove it.
- kipUsable memo (500 ms, key without the target's mood / taint flags) can be stale for one render pass — rare, self-heals next render.
- Fallback reason when the picker returns null (person gone) reads «rương trống» — unreachable in normal play.
- Tab perf +80 ms median vs live within quickcheck tolerance.
Branches pushed: review/f-giftpick-rv 12eb8b02, review/f-giftpick-rv2 b9ca3d13. Shots only in scratch (not CDN, not git), deleted.
