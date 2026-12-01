# RV-D-26 — review of review/ev-face-rescan-c dcd35b48 (EV-FACE-RESCAN-3, off LIVE 269f21d2) — FOREMAN D c5

PRIORITY #1 CHECK: OD L2677–2690 (Tốn exact; Được / Mất / Kèm marks only, exact numbers only in the result card) + law 3 / 4 / 6 / 7 / 9 / 11 / 12 | main 269f21d2 (LIVE) | review/ev-face-rescan-b f7a401f2 (RV-D-25 FAIL 2; tmRiskX same «có thể … kèm ngay» shape) | reused: dev/test/help-housemate-video.js (real-tap path + #kload/#klife removal), dev/test/visitor-scene.js («Vào cung ngay»), rcv-sab-face.js (the unit's gate) | claims: FOREMAN_D_STATUS RV-D-26 row.
KIT CHECK: reuses kitParse labels «kèm ngay:» / «tốn:», plaque (jdoor) + kitPick big card ✓ «Chọn», kit result card (KẾT QUẢ / MẤT). No kit code in the diff (jk*/j19/j63 untouched). kit-std-scan REPORT_ONLY Fold + iPad: branch «rule | findings» empty = LIVE empty, KIT-STD-SCAN PASS both, 0 page errors.

## VERDICT: **FAIL 3**

## Real taps (law 12) — how the preload card was skipped
Built offline (`CTM_IMG_BASE="" bash dev/site/build_site.sh`, LIVE + branch; index.html / sw.js / assets.json NOT committed). CDN stubbed: `context.route(/^https?:/, abort)` + serviceWorkers:'block', page loaded from file://. The «Sửa soạn nhập cung» preload card (#kload / #klife, jload.js) is removed right after `start()` the way help-housemate-video.js does (`document.querySelectorAll('#kload,#klife').forEach(e=>e.remove())`), then every leftover overlay is cleared with REAL taps on «Đã hiểu / Nhận / Tiếp / Vào cung…». Person view opened with the token handler's own step (popIdx = person, j21 open) because the token bobs under the animation; every choice after that = `page.touchscreen.tap` at the element centre (plaque → ✓ «Chọn» of the enlarged card). The only forcing: rcvPick → the «đem chuyện đi kể» answer so the tap must give the piece. Script: scratch rt26.js (not in git), Fold 755x1000@2 + iPad 1180x820@2, 0 page errors, no horizontal overflow, shots looked at.

| surface (real tap) | LIVE 269f21d2 | branch dcd35b48 |
|---|---|---|
| «Nhờ giúp đỡ · vừa» plaque → ✓, Danh | face: no piece · tap Danh −2 (MISSING) | piece present as «Danh −−» (marks, OD L2677 ok) BUT Fold: inside green ĐƯỢC, MẤT «không»; iPad: ĐƯỢC «không», whole line in MẤT · tap Danh −2 · result card «MẤT Danh −2» (after-tap ok) |
| «Giao cho người làm» (Tung tin đồn) card | Tốn «không tốn bạc» | Tốn «Đức 2» ✓ |
| next step «Bày mưu» → «Tung tin đồn ngay, không đợi thời cơ» → ✓ | Tốn «không tốn bạc» · Đức 60→58 | Tốn «không tốn bạc» · Đức 60→58 (UNCHANGED, the paying tap) |

## Findings
1. **Law 3 (+ KIT K-KEM-EITHER) — the sab piece is not on its own Kèm row on the real plaque.** jdoor plaque «Nhờ giúp đỡ» (j9 topicOpts x): the «kèm ngay:» piece is glued into one sentence with «Sẵn lòng, nàng ta có thể giúp hết lòng…» and the plaque bins the whole sentence by tone — Fold shot: piece in green **ĐƯỢC**, **MẤT «không»**; iPad shot: **ĐƯỢC «không»**, piece + the receiver word in **MẤT**. Face says no loss / or the whole ask is a loss; tap = Mất Danh −2. The forced gate only greps «Danh -n» anywhere in the string, so it passes. Fix: the piece must reach the kit's own «kèm ngay» → Kèm row on every surface that shows it (plaque aria + enlarged card, kitHand card, j6 button) — check the separator the plaque reader splits on (it rejoined « · » as «, »); extend the gate to assert the ROW (Kèm), not just the text. Whole family: every rcvSabAdd site (Ghé chơi, Hòa giải, Kết giao, Lập/Mời/Xin vào phe, Gửi thư, Nhờ ơn người quen, Xin đồ cấm, Mượn son phấn).
2. **Law 3 / 11 — the paying face of «Tung tin đồn» still hides the Đức.** The real chain is «Giao cho người làm» ✓ (Đức still 60) → j70 «Bày mưu» card «Tung tin đồn ngay, không đợi thời cơ» Tốn «không tốn bạc» → ✓ → Đức −2. j70.js:322 / :330 print `fmt(c0)` without actCSee — a printer missing from the actCSee list (same for the plan card «Bày mưu: …», whose Tốn shows Bạc only). Both devices, LIVE = branch.
3. **Law 3 (Tốn exact) / 11 — two more sure Đức costs wrong or missing on ACT faces** (unforced taps, 30 each, branch build):
   - «Giật y phục» (tyrob): branch face Tốn «Bạc -30 · Đức -2», real Đức **−6** on 23/23 taps (deed hook −2 + the road's own BAL.ty.act.duc −4; tyrob is not in cover.ownDuc, so the hook ALSO takes Đức — a double take; AOUT win line says «Đức -4»). The new Tốn is not exact.
   - «Sai người lấy trộm đồ» (laydo) / «Sai cung nữ thân tín lấy đồ» (laydol): real Đức **−4** on every tap (forced win AND lose, both −4), face Tốn «Bạc -30» / none — the road's own Đức (they are in cover.ownDuc, so covDucSee returns 0 and nothing prints it).
   - (INFO) «Giá họa trộm đồ» (giahoa) −4 only on a win → belongs to THÀNH as a mark, not Tốn; check it is there.
   Fix idea: actCSee = c + the hook Đức + the road's own sure Đức (one BAL getter per ownDuc road), and decide tyrob (ownDuc list or no road Đức) so it is taken once; gate (B) must cover every DEEDW act on every printer, not only SG.

## What passes
- Gate rcv-sab-face.js: LIVE **RESULT FAIL 29** → branch **RESULT PASS**. My mutation (rcvSabX → "" for a named receiver + covDucSee(bribe)=0, in the built page): **RESULT FAIL 11** → restored.
- Sure Đức on the 6 SG acts (rumor / bribe / block / lygian −2, slowpoison −8, frame own −5): taken on win AND lose, both roads («Tự ra tay» and «Giao cho người làm») → Tốn is the right row; no double print (covOwnDuc skips acts with c.duc; poison «Đức -10» once).
- Wording: «có thể … kèm ngay» — the answer is picked AT ONCE (rcvAsk: NPC receiver answers now), so «ngay» is true; the chance is a receiver choice, shown canonically by the receiver word (BAL.road.hp.word, «Lắm lời» when slot 3 is large) — acceptable as on LIVE help faces. INFO: Ghé chơi / Hòa giải / Xin vào phe / Nhờ ơn người quen print no receiver word, so «có thể» stands with no odds word there; foreman to decide (same shape as -b tmRiskX).
- Numbers from BAL (rcv.help.danh, cover.duc[tier]); one-core-guard PASS (fails 0; inline 2607 ≤ 3592). oldsave-r1 (LIVE build → branch, 3 sizes) RESULT 16 / 16. 0 file deletions; 16 files +86/−17. No custom chip/row (law 9).
- After-tap (rcvSabO line «ngươi mang tiếng: Danh …» / help result card «MẤT Danh −2») = the real change.

## Lander note
`git merge-tree` dcd35b48 × review/ev-face-rescan-b f7a401f2: clean (shared files j10, j8, j9, jtwoway; no conflict). -b is off 705128c6. lc51-b b559d43b will meet jrcv rcvSabO (worker note).

Shots: scratch only (not in git, no CDN review folder used).

## HANDOVER (RV-D-26 rollover — ctx past START+40 %; DELTA re-review goes to a fresh reviewer)
- Real-tap recipe (rebuild it, scratch only): build LIVE + delta offline (`CTM_IMG_BASE="" bash dev/site/build_site.sh`); Playwright context hasTouch, serviceWorkers:'block', `context.route(/^https?:/, abort)`, page from file://<wt>/index.html; then the dev/test/help-housemate-video.js setup (start(), remove `#kload,#klife`, `.kroul,#kroulw`, stage one housemate at home); tap leftover overlays («Đã hiểu|Nhận|Tiếp|Vào cung…»); open the person with `popIdx=<index>;render()` (the token bobs); `touchscreen.tap` on `[aria-label^="Nhờ giúp đỡ"]` → read the enlarged card rows (Tốn / Được / Mất / Kèm) → tap `[aria-label="Chọn"]` (the ✓) → Danh before/after + KẾT QUẢ card. Force only rcvPick → id «sab».
- Scheme chain: `sgAsk({j:"act",v:<id>,k:"rumor"})` → tap «Giao cho người làm» → ✓ → j70 «Bày mưu» → tap «… ngay, không đợi thời cơ» → ✓ → Đức before/after; check Tốn on BOTH cards.
- Delta must show: (1) the sab piece on its own Kèm row (Fold + iPad shots, every rcvSabAdd surface, gate asserts the row); (2) j70 «Bày mưu» cards print actCSee Đức; (3) tyrob face = real Đức once (−6 or fixed double take), laydo / laydol sure −4 in Tốn; gate (B) over every DEEDW act on every printer. Re-run rcv-sab-face (LIVE FAIL / delta PASS) + a mutation, one-core-guard, oldsave-r1 (LIVE build in .tmp/old.html), kit-std-scan REPORT_ONLY ≤ LIVE, 0 deletions, merge-tree vs ev-face-rescan-b.
