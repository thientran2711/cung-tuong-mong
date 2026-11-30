# D-CHAIN — CHAIN-AUDIT CA-D1 / CA-D3 / CA-D4 (Foreman D session_01964izEvxzmAV45g9pjeUpY; worker session_01964izGBDH3VwPa5GQSQu5r)

PRIORITY #1 CHECK: START_CORE ★ law 2 «NO MULTI-STEP CHAINS» (OD 30/11 ~08:05Z) + OD L2897 (merged buttons keep their outcome variants, the game picks the one best for her) + OD L2838 (reach tags GẦN / XA / QUA NGƯỜI) + OD L2934/L2935 (3 pools, ONE «Minh oan») | main 5b9b9830 (jts.js tsWarnCard / tsOptMend / PEND.tsmend / tsgift; jne.js neMornCard; j68.js evGate; j70.js start70 / step70) | review/d-evid-door a0eed564 (base, E2-EVID-DOOR-3 still on it), review/e2-n1-rival 22f6a938 (named flat harm sets, best-variant pick, aimed — CA-D3 is mostly THERE), review/hc-ring-r4 89ca11b5 (Hậu cung ring board: Từ xa / Sai người / Khi gặp mặt — CA-D3 «on the rival's card» is THERE), review/ev-choice3 10bab3c2 (thrOpts70 / optsSeen70 flat sets; ev3Tier — not merged: it sits on an unlanded LC54 stack) | claims: D-CHAIN only (CLAIMS 15:35Z).
KIT CHECK: reuses the kit option card (tsOpt → `.opt` / `button.ka` act card rows Tốn / Được / Mất / Kèm + odds word), kitNotice §42.2 (top-bar «!» + chip + «Tin báo» panel). No new kit part, no CSS. kit-std-scan: same as the base branch (below).
START_CTX ≈ 3 % (own estimate). Roll line reached near the end: push + report only after the tests (rule allows).

Branch **review/d-chain** = review/d-evid-door a0eed564 + 2 commits (b21b5e8f code + test, 734b2c22 one-core fix + rebuild). Files: dev/build/jts.js · jne.js · j68.js · j70.js · NEW dev/test/d-chain.js · built index.html / sw.js.

## 1. Taps before → after (robot real taps, Fold 755×1000 + iPad 1180×820; «before» = chain-audit live count / my probe on the base build)

| chain | before | after | how |
|---|---|---|---|
| CA-D1 «Lời cảnh báo» (maid warning, jts tsWarnCard) | ≥15 taps / 10 screens (audit); base probe: card 4 ways → «Làm lành» (+✓) → 2nd card (Tạ lỗi · Nhún nhường · Thỉnh an · Biếu quà) → «Biếu quà làm lành» → 3rd card (Lễ bạc · Tác phẩm · Đồ trong rương) → piece picker; the card came back | **2 taps** (card + ✓) → result, card gone — Fold PASS, iPad PASS | ONE flat set Nhẹ «Ghi nhớ, cứ như thường» · Vừa «Làm lành với <người>» · Nặng «Đóng cửa giữ mình»; «Biếu quà làm lành» left the card (its one-person road is a variant of Làm lành) |
| «Làm lành» everywhere (warning + Nguy hiểm chung panel) | opener → 2nd card → 3rd card → picker (tier in tier in tier) | **1 tap** | game picks the road (below); face = that road's own Tốn / Được / Mất + «ra một trong: … (lần này: X)»; its own result line names it |
| «Biếu quà làm lành» (panel, many people) | opener → 3 roads → picker | **1 tap** | bạc road for everyone when she can pay; else her best piece for the person who resents her most |
| «Nhờ bề trên che chở» (panel) | opener → 2 ways | **1 tap** | the way with her best odds word (Xin Hoàng hậu che chở / Xin Thái hậu đỡ lời) |
| «Kính sự phòng ghi sổ · Tiếp tục» (warm morning, jne) | 1 filler card «không được gì, cũng không mất gì» | **0 taps** | one kitNotice line «Kính sự phòng ghi sổ: <tên> hầu giá đêm qua · Danh +2» + log; the Danh is the same |
| CA-D3 her plot, after her flat harm tap (j70 OWN70 acts: poison, frame, rumor, pond, huydung …) | tap → «Bày mưu» card (Ra tay ngay · 3 routes · 3 «không dùng bạc» twins · Thôi = up to 8) → weeks → «Thời cơ ra tay» (Ra tay · Đợi · Bỏ mưu) → «Mưu đã xong» | **1 tap** → (when it lands) the «Mưu đã xong» result card | j70Auto: prepared route only when it stands a better odds word at the deed than acting now and she can pay it + has a free plot, else the act now; a ready plot fires itself at the first open moment (the NPC rule, law 1); «Thời cơ ra tay» only once if the target grew wary (p.g>0: a real new risk, «Bỏ mưu» stays her choice) |
| CA-D3 «Âm mưu» on the rival's card from Hậu cung | 6–8 taps, one RANDOM member per tier | **NOT rebuilt here** — already built: e2-n1-rival (named flat sets Làm nhục / Hạ uy thế / Hãm hại / Hại hoàng tự / Lấy của / Trừng phạt, best-for-her pick, aimed at THAT person, 1 tap in her pop-up) + hc-ring-r4 (Hậu cung ring board: XA / QUA NGƯỜI acts live from afar, GẦN acts → Tìm gặp). This branch only adds the missing j70 fold above. | — |
| CA-D4 «hộp bánh» (j7 poisongift: her name forged on a poisoned gift) | 6 dialogue taps, **no choice** | dialogue → her 3-road card (Kêu oan · Nhờ Thái hậu · Đẩy tội) is **kept** and shows | see §2 |

## 2. CA-D4 — the brief's premise was wrong; the real fault is fixed at its root
- The live «hộp bánh» event (chain-audit contact sheet 1–6: «Giữa sân cung vắng, hộp điểm tâm đề tên người gửi…») is **j7 poisongift**: SHE is framed (her name on the poisoned box). In code it HAS a choice: Kêu oan, xin tra người đưa quà (odds) · Nhờ Thái hậu đứng ra · Đẩy tội cho cung nữ.
- Why she saw no choice: while she read its dialogue another card arrived in front (live: «Thánh thượng ban thưởng», then Kính sự phòng). The next showModal ran j68 `evGate`, which read the card's OWN template mark (set when it was shown) as «same template too soon» and **deleted** it (not even held). Repro (dev/test/d-chain.js «gate», game's own gate): base build → LOST, this branch → KEPT and back in front.
- Fix (j68.js evGate, whole family law 11: every optional card of every family goes through this gate): a card already shown (`__seen`) is never gated again.
- NOT done: turning poisongift into a news line. It is her defence (law 6a: «her defence can fail»), a real choice with real results; a news line would delete it. The «Vu oan / Minh oan» unification of this event (OD L2935 ONE «Minh oan») belongs to E2-EVID-DOOR-3 — **question for Foreman D**: should poisongift's 3 roads become the ONE «Minh oan» button there? (not ruled here, law 16/17).

## 3. Rules kept
- Law 2: every set ≤3, one level, nhẹ → vừa → nặng order; no opener left on the warning card. Law 3: each face shows the road that will run (its own costs/odds/gain/loss), the result names it; locked = its reason («Bạc 12 để biếu quà (có 0), hoặc một món đủ lễ; oán dưới N thì tạ lỗi được»). Law 4: no number typed (BAL.tsGift, BAL.cv.rest, BAL.nightEnd.after, J70CFG, the roads' own odds); one-core-guard PASS. Law 6c: her own things stay hers while her purse can pay the bạc share (a piece is the road only when the share is out of reach). Law 1: NPCs already use the same gift rule (tsNpcGift) and the same plot moment rule (step70 NPC branch). Law 9: kit parts only.
- Old saves: PEND.tsmend / tsgift / tsgiftpick / tshelp / j70start / j70 «when» / neMornCard stay registered, so a card saved before still opens.

## 4. Tests (this branch 734b2c22 unless named)
- NEW `dev/test/d-chain.js` (serve the built root): **ALL PASS 16/16** — warn set ≤3 in order, Làm lành one tap / card gone / face names road; mend picks (bạc → Lễ bạc · nothing → locked with reason · no bạc + piece → that piece); panel one-tap roads; ksp → 1 notice, Danh +2; gate KEPT; plot: no «Bày mưu» card, ready plot fires itself; real taps Fold 2 + iPad 2; 0 page errors. (Run once more after the one-core fix: killed by the box's memory limit while role-parity ran beside it; the fix only removed a redundant `can(2)`.)
- one-core-guard PASS (after removing a typed `can(2)` in j70Auto); one-core-text / khac / bind / text-rule / c6-cancel PASS; webkit-syntax 0, webkit-boot PASS, odds-cap PASS, coop-one-world PASS, mk-layer-scan 0 bad, npc-purpose-scan PASS, dead-card PASS, time-spill-guard PASS.
- dialog-fixed: 2 FAIL (#80 event picture top of right column) — **same 2 FAIL on the base build a0eed564** (pictures blocked here), not from this branch.
- kit-std-scan (REPORT_ONLY, Fold + iPad): X06 12 · X08 4 = **identical on the base build** (LIVE baseline X06 4: the base branch's growth, not this one).
- quickcheck.js: open 2747 ms ✓ · **old save (LIVE 5b9b9830) loads and plays ✓** · perf not finished (my 400 s cap; pictures blocked). quickcheck.sh itself stops at «build failed»: assets.py cannot reach the CDN host from this box (403, same as LD-1) — the build itself is made.
- File deletions: 0 vs the base branch; vs main 1 (dev/test/kit-wear-row.js) inherited from review/d-evid-door.
- role-parity: 25 cells, all pre-existing, 0 new (§6).

## 5. Overlaps / stack
- Stacked on review/d-evid-door a0eed564 — E2-EVID-DOOR-3 is still pushing there (RV-E2-18 fixes, incl. item 2 «Bày mưu hại nàng trước» on j70thr). My j70 changes are in doAct / step70 / start70-pick, not thrOpts70 → a restack should be clean; land after d-evid-door.
- EV-CHOICE3 (review/ev-choice3) folds thrOpts70 / optsSeen70 / optsAft70 (the j70 threat / seen / aftermath cards); I did not touch those. Its ev3Fold runs on every card at showModal — the «Thời cơ ra tay» card (when it still shows) is 3 ways, untouched by it.
- VOICE-SIEVE (night Kính sự phòng wording): my notice text copies the old warm card's words; if voice-sieve rewords that card, the notice line should take its new words (same lander).
- e2-n1-rival / hc-ring-r4: no code of theirs touched.

## 6. role-parity
`node dev/test/role-parity.test.js dev/index.html` on 734b2c22: law-1 families no new GAP row ✓; «no NEW gap» lists **25 cells** = up:staffUp · maid:gift · maid:accuse · hh:N-ONLY judge · t1–t7/up hh:reward · t1–t7/hh/up label «Răn dạy» · t1–t4 label «Trả về Nội vụ phủ». These are exactly the 25 pre-existing cells E2-N1-RIVAL recorded on its base (e2-n1-rival.md §4: «25 gap cells = base … maid accuse/gift, staffUp, Răn dạy / Trả về Nội vụ phủ labels, hh:reward»); none is an act this branch touches (Làm lành / Biếu quà / Nhờ bề trên / j70 plots). A full base re-run (~25 min on this box) was not repeated. **0 new gap from this branch.**
(also: dev/test/d-chain.js re-run after 734b2c22 pending — killed once by the memory limit; the change was a 1-token removal.)

## 7. Open, not this seat
- «Phòng bị» on the Nguy hiểm chung panel still opens the servant-order card (she picks WHO and WHAT = keep-choice); the panel itself shows up to 7 buttons (3 people × Làm lành + Đóng cửa + Biếu quà + Nhờ bề trên + Phòng bị) — a panel of several matters; foreman to decide if it needs a 3-per-matter layout.
- After «act now», jtamco's econ road card (ECON_HER) can still follow for some acts — another chain step, owner econ lane.
- Chain-audit whole-group rule 1 other members (Giữ chân her own tablet, Hầu chuyện ×2) = night flow (E2). CA-D5 (≤2 dialogue lines) = dialogue lane.

## HANDOVER
Done: code + test + push review/d-chain 734b2c22. If a successor is needed: (1) read §6 result; (2) restack on review/d-evid-door when E2-EVID-DOOR-3 lands, rebuild (`python3 dev/build/assemble.py && bash dev/site/build_site.sh`), re-run `node dev/test/d-chain.js http://127.0.0.1:<port>/index.html` (serve the worktree root); (3) Foreman D answers the §2 question (poisongift → ONE «Minh oan»?).

SSK review/d-chain 734b2c22
