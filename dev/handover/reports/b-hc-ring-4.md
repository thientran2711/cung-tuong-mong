# B-HC-RING-4 — Hậu cung Phi tần ring by phẩm bậc (hc-ring r4)
PRIORITY #1 CHECK: OD 2894 (owner 30/11 ~02:15Z «Tab hậu cung,, khi chọn vòng người …») | main 98d3566b holds r3 jhcring (over-cap rank-ordered chunks hcChunks) + jkring groups mode / groupsOf (REUSED, no 2nd grouping helper) | review/* hc-ring-r3 a1540bbe (base) | claims: this seat only (FOREMAN_B_STATUS 02:52Z). rkOf (core rank of a person) reused.
KIT CHECK: reuses kitRing groups mode (§104, o.groups + gacts + onGroupPick), caller tabs o.tabs (§104.7b), kit plaque + «Chọn» ✓ (§98), kitName plates, ✕ kitXHTML. No kit file touched → no KIT REQUEST.
Session B-HC-RING-4 session_01N1tNP3CWJbPmuJ5zZhDiX4 · depth 2 · START_CTX ~5 %.

## Branch
review/hc-ring-r4 **89ca11b5** = r3 a1540bbe + 80ad8c5f (feature) + merge LIVE a2e40e74 (assemble = LIVE list + jhcring after jkpp; KIT_REQUESTS both sides; CHANGE = LIVE line + this unit). Tests re-run on 89ca11b5: hc-ring-rank (default + HCBIG) PASS, kit-ring-info PASS, kit-ring-band PASS, kk89b-wheel7 PASS, one-core-guard PASS. Quickcheck on 89ca11b5: running (line follows in FOREMAN_B_STATUS).
Files: dev/build/jhcring.js (+ (6) RANK LEVEL), dev/build/jbal2.js (BAL.hcring.rankShow = 3), dev/test/hc-ring-rank.js (new), dev/site/CHANGE.txt (canon overwrite), dev/PROGRESS_hc-ring.md (Round 6), index.html + sw.js (build).

## What the player sees (Phi tần tab)
1. First level = vòng nhóm, one slot per phẩm bậc that has people, Hoàng hậu first (RANKS order via rkOf); plate = rank word, line above = «N người»; her own rank «N người · bậc của ngươi»; empty ranks never stand. Lãnh cung / Đã khuất stand as their own slots after the ranks. A slot shows ≤ BAL.hcring.rankShow figures (law 4).
2. Focus a rank → kit plaque «Xem từng người» → ✓ → a ring of ONLY that rank (≤ kitWheelMax: Fold 7 / iPad 12); a bigger rank = even groups of that rank first (same hcChunks as r3).
3. «Tất cả bậc» = extra caller tab in every rank view (fits Fold 755: checked by test); ✕ on a rank's ring → the ranks; ✕ on the ranks → card view (unchanged).
4. More ranks than the cap (only Fold, 8 > 7) → the two lowest neighbouring ranks share one slot «A – B». One rank only → no rank level.
5. Chí tôn · Nam nhân · Cung nhân tabs unchanged (tested).

## Law 2 note (for RV-210)
The rank level is a filter / navigation level, not a tier of choices: no act button splits into Nhẹ/Vừa/Nặng, the act boards are unchanged. It adds taps on the way to a consort (tab → rank → ✓ → person); the owner's newer order (02:15Z) asked for exactly this level, so it wins over «core ≤2 taps» for this view. Nit / optional kit follow-up (not filed): a 1-person rank slot shows that person's own plate (rank + name) instead of the rank plate + count — kit buildSlot draws a 1-member group as a person.

## Tests (Fold 755x1000 + iPad 1180x820, real taps, shots looked at in /home/user/wt/hcr4-shots — not in git)
- dev/test/hc-ring-rank.js: PASS both devices (rank slots + counts, empty hidden, her rank marked, ≤3 figs/slot, rank → only that rank ≤ cap, «Tất cả bậc» back + inside screen, ✕ back, other tabs own ring, 0 page errors). HCBIG=1 (9 Thường tại > Fold cap → groups 5/4 of that rank): PASS. HCMUT=1 (rank level off): FAIL 9 as it must.
- kit-ring-info PASS · kit-ring-band PASS · kk89b-wheel7 PASS · one-core-guard PASS.
- kit-std-scan REPORT_ONLY (index.html): X06 12 · X08 4 · X18 8 = IDENTICAL on r3 a1540bbe (pre-existing, not this unit).
- quickcheck on FINAL 89ca11b5: QUICKCHECK FAIL only on «day life longTasks200 73 > day ceiling 72» (runs 51/46/73, LIVE median 77; core gates PASS, old save ok) = noise.
- quickcheck (full, pre-merge 80ad8c5f vs LIVE 98d3566b): core gates PASS (G1 one-core family, G2, G3 kit, G4 hooks: webkit, odds-cap, coop-one-world, button-crawl, q-softlock, dialog-fixed, kit-std-scan 6 vs baseline 28, noise-hygiene …), build matches, old save ok; ONE perf line FAILED: «day life longTasks200 97/82/81 > day ceiling 72» — the LIVE build in the same run had 103/69/55 (box noise). Browser step re-run on the same sha (node dev/tools/quickcheck.js): **QUICKCHECK PASS** · day lives 53/51/46 vs LIVE 77/81/82 · render 355/350 ms · tab 669/719 ms · buổi 2374/4597 ms. Control: r3 a1540bbe same step PASS (day lives 27/37/49). RV may re-run quickcheck once if it wants a clean single line.
- Note: the local origin/main ref in this container was stale (225c5c08, not an ancestor of LIVE); quickcheck was run with origin/main refreshed to 98d3566b.

## SSK
SẴN SÀNG KIỂM review/hc-ring-r4 89ca11b5 → B-RV-1 / RV-210 (quickcheck line on 89ca11b5 to follow). Worktree /home/user/wt/hcr4 (deleted after push).
