# VOICE-SIEVE — short palace notices (words only)

PRIORITY #1 CHECK: OD 30/11 ~14:20Z (short + good, repeat notice = one notice board, sieve the whole game) + ~13:50Z (night: straight into the chamber) + ~12:55Z (dialogue log only for real story) + ~05:45Z (in-game writing weak) | main origin/main 016a8c7c (LC54) — text in dev/build/j8.js, j75.js, jnf.js, jctn.js, jvisit.js, jtruth.js, jpoison.js, j10.js; reused dev/handover/reports/story-sample.md (cut to its best 1–2 lines) | review/* none on this lane | claims: E2 = night FLOW, D = dialogue scenes, CHAIN-AUDIT = screen chains → this worker = WORDS ONLY.
START_CTX: ~6 % (own estimate; get_session reads 0). Ended ~25 %. No handover needed.
Branch: review/voice-sieve (off origin/main 016a8c7c). Text only: no logic, no BAL number, no button name, no result changed.

## What changed (before → after)

`{goi}` = how the eunuch addresses her, from the ONE address core (jvoice `kAddr({srv:"m"},S).goi`: «tiểu chủ» / «nương nương» by rank). One tiny helper `kspGoi()` (j8.js) reads it; falls back to «tiểu chủ». All `${…}` slots kept.

| Where | Before (LIVE) | After |
|---|---|---|
| j8.js PEND.ksp — Kính sự phòng báo tin | Đêm ${n}, Hoàng thượng lật thẻ bài của ngươi. | “Đêm ${n}, Hoàng thượng lật thẻ bài của {goi}. Canh một, xin {goi} tắm gội chờ giá.” |
| j8.js PEND.night1 — vào tẩm cung | Canh một, thái giám Kính sự phòng cởi xiêm ngoài, cuộn ngươi trong tấm chăn gấm thêu phượng, khiêng vào Dưỡng Hòa điện theo lệ cũ. Màn vàng rủ thấp. Hoàng thượng đặt quyển sách xuống, vẻ mệt mỏi, nhìn ngươi. | Canh một, chăn gấm thêu phượng đưa ngươi vào Dưỡng Hòa điện. Màn vàng rủ thấp. Hoàng thượng gác quyển sách, day nhẹ thái dương: “Lại đây.” |
| j8.js PEND.night2 — đêm ấm | Ngài khẽ cười, kéo ngươi lại gần. Tấm rèm thêu uyên ương buông xuống; ngọn nến đỏ chập chờn rồi lụi, chỉ còn tiếng mưa xuân trên mái ngói. | Ngài khẽ cười, kéo ngươi vào lòng. Rèm uyên ương buông, nến đỏ lụi dần. (no more «mưa xuân» in every season — law 6) |
| j8.js night2 — đêm thường | Hương trầm vấn vít. Ngài nắm tay ngươi rất lâu, rồi màn the khép lại. | Hương trầm vấn vít. Ngài nắm tay ngươi rất lâu, chẳng nói một lời. |
| j8.js night2 — đêm lạnh | Ngài có vẻ xa cách. Đêm trôi qua lặng lẽ sau tấm màn vàng. | Ngài nằm quay lưng. Một tấc gối mà như cách cả sông Ngân. |
| j8.js night2 — lời bên gối | Gối đầu, nửa đêm. Ngươi muốn nói gì? | Canh ba, ngài chưa ngủ. Một lời bên gối, nặng hơn trăm tờ tấu. |
| j8.js night2 — chọn người | Gối đầu, nửa đêm. Ngươi muốn nói xấu ai? / … xin cho con nào? | Lời bên gối, nhắm vào ai? / Xin ân cho con nào? |
| j8.js PEND.giu | Sáng sớm, tổng quản Kính sự phòng quỳ ngoài điện hỏi theo lệ: “Giữ hay không giữ?” Lời Thái hậu truyền xuống: phẩm vị thấp, không được giữ long thai. | Tổng quản Kính sự phòng quỳ ngoài điện: “Thái hậu có lời, phẩm vị chưa tới thì không được giữ long thai. Theo lệ, nô tài xin hỏi: giữ, hay không giữ?” |
| j8.js bestow — Thánh thượng ban thưởng | Thái giám tuyên khẩu dụ ${why}: ban cho ngươi **${item}**. | “Hoàng thượng có khẩu dụ: ${why}, ban {goi} **${item}**. Khâm thử.” |
| j75.js PEND.prep — chuẩn bị (E2 removes this step) | Kính sự phòng đã báo tin. Còn hai canh giờ trước khi kiệu đến. Chỉ kịp chuẩn bị một việc. | Canh một kiệu đến. Chỉ kịp lo một việc. |
| j75.js pregFind — có thai | Mấy hôm nay cung nữ ${maid} thấy ngươi biếng ăn, hay buồn nôn, liền mời thái y. **Thái y bắt mạch: ngươi đã có thai.** | ${maid} thấy ngươi biếng ăn, nôn khan, lén mời thái y. **Thái y bắt mạch rồi quỳ xuống: “Chúc mừng {goi}, là hỉ mạch.”** (Sổ ghi line unchanged — tests and the night wrapper match it) |
| j75.js pregCard — báo hay giấu | Còn ${n} tuần (…) thì bụng lộ, cả cung đều biết. Báo tin sớm thì được thưởng; giấu thì … | Còn ${n} tuần (…) thì bụng lộ. Báo tin thì được thưởng; giấu thì … |
| jnf.js PEND.nfsum — ngự giá đổi ý | Thái giám Kính sự phòng chạy tới báo: Hoàng thượng đổi ý, ngự giá đang sang cung ngươi. Tắm gội trang điểm cho kịp! | “Hoàng thượng đổi ý, ngự giá đang sang! Xin {goi} mau tắm gội nghênh giá.” |
| jctn.js ctnsum + herCard — đứng đầu hội thi | Thái giám Kính sự phòng tới báo: Hoàng thượng nhớ ngươi đứng đầu ${t} hôm nay, đêm nay truyền ngươi thị tẩm. (+ «Hết buổi tối, ngươi tắm gội chờ giá; đêm nay không ai tranh được.») | “Hoàng thượng nhớ {goi} đứng đầu ${t} hôm nay. Đêm nay, truyền thị tẩm.” / “Hoàng thượng khen tài nghệ {goi} ở ${t}, đêm nay truyền thị tẩm.” + «Đêm nay không ai tranh được.» |
| jvisit.js PEND.vnight — ngự giá lâm cung | Cung nhân lui cả ra ngoài. Hoàng thượng cởi áo choàng, tự tay khép cửa, ngồi xuống bên án của ngươi. Ngọn đèn ngươi vừa thắp soi chén rượu ấm; ngài có vẻ mệt mỏi. Đêm nay ngài nghỉ lại nơi này. | Cung nhân lui cả. Hoàng thượng tự tay khép cửa, ngồi xuống bên án của ngươi, vẻ mệt mỏi. Đêm nay ngài nghỉ lại nơi này. |
| jtruth.js PEND.vuoan — bị vu bùa ngải | Cung Chính ti khám tẩm cung ngươi, tìm thấy hình nhân bùa ngải. Có kẻ tố ngươi ${why}. *Ngươi không làm việc ấy. Chọn cách minh oan.* | Cung Chính ti lục tẩm cung, lôi từ gầm giường ra một hình nhân bùa ngải: “Có người tố {goi} ${why}.” *Ngươi chưa từng thấy vật này. Nhưng trong cung, chỉ chứng cứ mới nói được.* |
| jpoison.js giftin — món quà (độc hay không, cùng một thẻ) | *Đồ ăn của người khác: có thể thử trước bằng kim bạc hay nhờ cung nữ nếm.* | *Lòng người không viết trên mặt món ăn.* (the two test roads stay as buttons with their own lines) |
| j10.js — Nội vụ phủ điều người | … ${s} quỳ lạy từ biệt: “Nô tỳ đi rồi, xin chủ tử giữ gìn. Có việc gì, chủ tử cứ sai người gọi, nô tỳ vẫn nhớ ơn.” | … ${s} quỳ lạy: “Nô tỳ đi rồi, xin chủ tử giữ gìn.” |

Kept on purpose: the empnight card (j7.js:55, already two lines: «Đêm khuya, không đèn lồng… “Trẫm không ngủ được.”»), every Sổ ghi line (other code and tests match them), every Tốn / Được / Mất / odds line.

## Whole-game inventory (step 1)

`python3 dev/tools/voice-sieve-scan.py <out.tsv>` lists every PEND card, Q.push card, pushFront title and kitNotice line in dev/build with file:line, title, first text, a LẶP / CHUYỆN guess and its sentence count → `dev/handover/reports/voice-sieve-inventory.tsv` (349 entries: LẶP 73 · LẶP? 193 · CHUYỆN 83; 48 with ≥ 3 sentences). Guess rule: story files (j4, jrd_*, jstory, jchap, jnroad*, jsideq, jreign*, jroad*, jend*, jkc*, jge, jdh) = CHUYỆN; titles about thị tẩm / Kính sự phòng / thưởng / quà / phạt / thai … = LẶP; the rest LẶP? (needs a human look).

**The big one — event dialogue scenes (jdlgsd.js, built from dev/handover/content/dlg/*.md, «do not hand-edit»): 2,681 scenes, every one 5 lines ≈ 100 words.**

| Family | Scenes | What it is | Rec (OD 14:20Z) |
|---|---|---|---|
| j68 | 550 | day events (yến, mưa, tin đồn, triều…) — recur | LẶP → notice board: narration line + ONE messenger line, no back-and-forth |
| j7 | 114 | random palace events (empnight, guardrumour, bribe…) | LẶP → notice board |
| j72 | 370 | small quests / requests | mostly LẶP → notice board; first-time quest open may keep 2 lines |
| j70 / j71 | 209 | plots against her (frame, plant, block:ksp…) | first time = CHUYỆN (≤ 3 lines); repeats → notice board |
| ky / wc | 193 | kỳ (contests) / walk-ins | LẶP → notice board |
| rd | 609 | chính tuyến chapters | CHUYỆN: keep the vertical log, trim to ≤ 3 lines |
| nr | 636 | phụ tuyến chapters | CHUYỆN: keep the log, trim to ≤ 3 lines |

These are NOT touched here: which scene plays as a log vs a notice board is engine (jdlgs.js, Foreman D's EV-SPEECH lane); the line text lives in the .md sources. Rec for MAIN: (a) D adds ONE switch in jdlgs: LẶP families (j68, j7, j72, ky, wc, repeats of j70/j71) show only line 1 (narration) + the first spoken line on the kit notice board; (b) then a VOICE-SIEVE-2 worker (or 2–3 in parallel, by family) rewrites those two lines per scene in the .md sources and rebuilds with jdlgsd_build.py, and trims rd / nr to ≤ 3 lines. ~2,700 scenes is several worker-days; MAIN to split.

## Tests

- `node --check` on every changed file: pass. `bash dev/site/build_site.sh`: built (index.html + sw.js rebuilt in this commit).
- `node dev/test/text-hygiene.js --static`: PASS — 0 new faults (291 frozen, unchanged).
- season-truth-scan: no such script on origin/main or in dev/test / dev/tools (git grep «season.truth» = 0 hits) — not run; MAIN please point to it if it lives on a review branch.
- Robot (dev/test/robot-rt.js, real taps, RT_PICK «Tắm gội|Hầu chuyện|Giữ|Báo tin», slice 90 buổi): see the result line below.

ROBOT (real taps, build 016a8c7c + this branch):
- Fold 755×1000, seed 7: 59 buổi, 4 nights played through the new words (Kính sự phòng báo tin → Đêm thị tẩm «Hầu chuyện» → Giữ hay không giữ, twice), 0 dead buttons, 0 stuck, **0 pageerror**; 2 harness-only notes (an area tap blocked under a button; the runner closed by my 25-min timeout).
- iPad 1180×820, seed 11: the life ended at selection (Ban hoa, a real ending), 67 taps, 0 bugs; seed 7: 21+ buổi, 0 bugs, no night reached yet.
- Direct card check (dev hooks, read-only, Fold + iPad): ksp / night1 / night2 warm+cold / giu / nfsum / ctnsum / vnight / prep / bestow / pregFind all build, **0 pageerror**; address is right by rank — rank 0 «tiểu chủ», rank 3+ «nương nương»; a servant life is called by her name.

## For sếp

One-page PDF, 10 best new lines: `dev/handover/reports/voice-sieve-best10.pdf` (source .html beside it).
