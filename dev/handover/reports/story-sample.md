# STORY-SAMPLE — 6 core scenes, LIVE text vs rewrite (docs only, no code change)

PRIORITY #1 CHECK: OD 30/11 ~05:45Z (owner: in-game writing is weak; AI narrator on hold) | main dev/kit/VANPHONG.md + scene text in dev/build/j8.js, j75.js, jtruth.js, jpoison.js (origin/main a2e40e74, 30/11 03:48Z) | review/* none (prio1.sh 0 hits, per MAIN 213) | claims none.
START_CTX: ~6 % of the window (own estimate). Handover: none needed (task done in one go).
Worker: STORY-SAMPLE, for MAIN 213. Game build untouched.

Owner words (verbatim, 30/11 ~05:45Z): «API người kể chuyện. Hiện tại cứ đợi đi. Cái vấn đề là bạn viết chuyện ở trong game còn dở lắm. Tôi đâu có dám tự tin mà đưa cho bạn cái khóa API để mà kể chuyện đâu. Nó cũng kể dở ra thôi. Tôi tốn tiền cho mấy cái dở làm gì.»

## How to read this

- «LIVE» = the text exactly as it sits in origin/main today (file:line). `${…}` = the code fills it in (a name, a number); kept as is.
- «REWRITE» = the same scene, words only. Same people, same numbers, same buttons, same results, same `${…}` slots (laws 3 / 4 / 6).
- Lines in *italics* (`class="past"`) are the small grey line under the scene, as today.
- Button names and the Tốn / Thành / Hỏng / Kèm lines are NOT changed (they belong to the kit / law 2 merges). Only the scene prose, the spoken lines and the result cards change.
- `{hon}` = the existing honorific helper `hon()` in jvoice.js («tiểu chủ» / «nương nương» / «Hoàng hậu nương nương» by rank, VANPHONG §2). Nothing new is invented.
- Phone frame: every paragraph ≤ 2 short sentences (≈ 2–3 lines on Fold 755 px); result lines ≤ 70 letters (BAL.noise.text.lineMax.resrow), logs ≤ 110 (tinbao). No %, no «·» chains.

## LAW 8 — what a cổ trang palace-drama writer would do (expert pass first)

Taken from how *Chân Hoàn truyện* / *Diên Hy công lược* scenes are built, and applied to every rewrite below:

1. **Open on a sense, not a summary.** A sound (guốc gỗ, cửa bật), a smell (trà, hương trầm), an object (khay bạc, hình nhân). Not «X happened».
2. **Let people speak.** One short spoken line from the eunuch / Emperor / thái y does more than three lines of narration. The rank lives in the words (trẫm, nô tài, `{hon}`, «chủ tử nhà nô tỳ»).
3. **Show power with the body.** Who kneels, who does not look up, who turns their back. Never write «ngài có vẻ xa cách» when you can show it.
4. **Subtext.** Say less than is meant: «Lại đây.» is warmer and more dangerous than a paragraph.
5. **End on a hook.** The grey line before the buttons makes the choice feel heavy (what is at stake), instead of repeating the rules («Chọn cách minh oan»). The hook never lies about odds and never adds a fact the game does not have.
6. **Short lines for a phone.** Two sentences a paragraph, three paragraphs at most. The eye reads it in one breath, then the buttons.

What is weak on LIVE today (the common faults, all six scenes): it reads like a rule card (who did what + the rule), nobody speaks, no sense detail, the last line explains the mechanic instead of raising the stakes, and the result cards are one long glued sentence.

---

## Scene 1 — Đêm: Kính sự phòng báo tin, kiệu vào Dưỡng Hòa điện

**Where:** `dev/build/j8.js:395` (PEND.ksp, the summons card) and `dev/build/j8.js:404` (PEND.night1, arrival). Shows when her tablet is turned.

| LIVE (exact) | REWRITE |
|---|---|
| **Card «Kính sự phòng báo tin»** (j8.js:395) | |
| `Đêm ${n}, Hoàng thượng lật thẻ bài của ngươi.` (no night name: `Tối nay Hoàng thượng lật thẻ bài của ngươi.`) | Tiếng guốc gỗ dừng trước cửa cung. Thái giám Kính sự phòng quỳ ngoài thềm, cao giọng. |
| — | “Đêm ${n}, Hoàng thượng lật thẻ bài của {hon}.” (no night name: “Tối nay Hoàng thượng lật thẻ bài của {hon}.”) |
| — | *Đêm nay, cả hậu cung sẽ biết tên ngươi.* |
| Buttons: Tắm gội chờ giá · Tiến cử ${S.maid.name} hầu thay · Cáo bệnh (x lines unchanged) | same three buttons, same lines |
| **Card «Đêm thị tẩm», arrival** (j8.js:404) | |
| `Canh một, thái giám Kính sự phòng cởi xiêm ngoài, cuộn ngươi trong tấm chăn gấm thêu phượng, khiêng vào Dưỡng Hòa điện theo lệ cũ.` | Canh một. Tấm chăn gấm thêu phượng cuộn ngươi kín đến cổ. Thái giám khiêng vào Dưỡng Hòa điện, bước chân không một tiếng động. |
| `Màn vàng rủ thấp. Hoàng thượng đặt quyển sách xuống${E.mood>=2?", vẻ mệt mỏi":""}, nhìn ngươi.` | Màn vàng rủ thấp, nến long phượng cháy đều. Hoàng thượng gác quyển sách, nhìn ngươi${E.mood>=2?", day nhẹ thái dương":""}. |
| — | “Lại đây.”${E.mood>=2?" “Hôm nay trẫm mệt.”":""} |
| Button: Hầu chuyện (the one-tap merge, j8.js:414; unchanged) | same |

**Same facts:** her tablet turned, night name `${n}`, Dưỡng Hòa điện, the bath/carry custom, Emperor's tired mood only when `E.mood>=2`, same 3 + 1 buttons and results.
**Why better:** the eunuch kneels and speaks, the hook says what the night means in the harem (everyone will know her name), and the Emperor's two words carry his mood (so «Hầu chuyện» reads like a real moment, not a form).

---

## Scene 2 — Đêm: lời bên gối (night2)

**Where:** `dev/build/j8.js:434` (the three night moods, by `s` vs BAL.nightEnd), `j8.js:404` (the over-rank jewellery line `ex`), `j8.js:440` (closing line).

| LIVE (exact) | REWRITE |
|---|---|
| warm (`s>=BAL.nightEnd.warm`): `Ngài khẽ cười, kéo ngươi lại gần. Tấm rèm thêu uyên ương buông xuống; ngọn nến đỏ chập chờn rồi lụi, chỉ còn tiếng mưa xuân trên mái ngói.` | Ngài khẽ cười, kéo ngươi vào lòng. Rèm thêu uyên ương buông xuống. Ngọn nến đỏ chập chờn rồi lụi, chỉ còn gió đêm lùa qua song cửa. |
| normal (`s>=BAL.nightEnd.normal`): `Hương trầm vấn vít. Ngài nắm tay ngươi rất lâu, rồi màn the khép lại.` | Hương trầm vấn vít. Ngài nắm tay ngươi rất lâu, không nói một lời. Rồi màn the khép lại. |
| cold: `Ngài có vẻ xa cách. Đêm trôi qua lặng lẽ sau tấm màn vàng.` | Ngài nằm quay lưng, hơi thở đều mà xa. Giữa hai người chỉ một tấc gối, mà như cách cả sông Ngân. |
| jewellery seized (`ex`, j8.js:404): `Hoàng thượng nhíu mày nhìn ${n}: “Phẩm vị gì mà dám dùng thứ này?” Đồ bị thu lại. Danh ${balSg(…)}.` | Ánh mắt ngài dừng trên ${n}. “Phẩm vị của ngươi, dùng được thứ này sao?” Thái giám lặng lẽ thu đi. Danh ${balSg(…)}. |
| closing (*past*): `Gối đầu, nửa đêm. Ngươi muốn nói gì?` | *Canh ba, ngài vẫn chưa ngủ. Một lời bên gối có khi nặng hơn trăm tờ tấu.* |
| Buttons: Xin ân cho gia đình · Xin tha cho cung nữ bị phạt · Thì thầm nói xấu ${v.name} · Xin cho ${son.name} · Im lặng, tựa vai ngài | same, same lines |

**Same facts:** three night grades by the same `s` thresholds, the seizure + Danh number, same 3–5 buttons and odds.
**Why better:** the cold night is shown (his back, one pillow apart) instead of told; the LIVE «mưa xuân» was said in every season and every weather (law 6 real world), now neutral; the hook tells her a pillow word is a real move.

---

## Scene 3 — Có thai: thái y bắt mạch (finding out)

**Where:** `dev/build/j75.js:85` (card text), `j75.js:86` (log), `j75.js:91–92` (the two choices + their logs). Card title «Thái y bắt mạch» (j75.js:90).

| LIVE (exact) | REWRITE |
|---|---|
| `Mấy hôm nay ${S.maid?`cung nữ ${S.maid.name}`:"cung nữ"} thấy ngươi biếng ăn, hay buồn nôn, liền mời thái y.` | Mấy hôm nay chén cháo yến để nguội nguyên. Sáng nay vừa ngửi mùi trà, ngươi đã nôn khan. |
| — | ${S.maid?`${S.maid.name}`:"Cung nữ"} hoảng hốt, lén đi mời thái y. |
| — | Ba ngón tay già đặt trên cổ tay ngươi rất lâu. Rồi thái y lui một bước, quỳ xuống. |
| **`Thái y bắt mạch: ngươi đã có thai, đang tháng thứ ${m}.`** (green) | **“Chúc mừng {hon}. Là hỷ mạch, đã sang tháng thứ ${m}.”** (green) |
| *`Ngươi có thể giấu thai đến hết tháng thứ 3, hoặc báo tin để được sủng ái.`* (only when `canHide`) | *Lúc này, ngoài thái y và ${S.maid?S.maid.name:"cung nữ"}, chưa ai biết. Giấu được đến hết tháng thứ 3; báo tin thì được sủng ái, mà kẻ ác cũng biết.* (only when `canHide`) |
| (no line when it cannot be hidden) | *Bụng đã lộ, không còn giấu được nữa.* (only when `!canHide && S.preg>3`) |
| log: `Thái y bắt mạch: ngươi đã có thai, đang tháng thứ ${m}.` | unchanged (the Sổ ghi line stays plain and searchable) |
| Buttons: Giữ kín, dặn thái y không nói · Báo tin cho Hoàng thượng (or «Đã hiểu») | same |
| log after «Giữ kín»: `Ngươi giữ kín tin có thai.` | Ngươi dặn thái y giữ miệng. Tin vui khóa lại sau cửa điện. |
| log after «Báo tin»: `Ngươi báo tin có thai.` | Ngươi sai người báo tin vui sang Dưỡng Hòa điện. |

**Same facts:** month `${m}`, hide until end of month 3, Sủng +6 / Thái hậu +5 / ghen on «Báo tin», «kẻ ác có thể nhắm vào thai» (already on the button line), same 2 choices.
**Why better:** she finds out through her body and the doctor's kneel (the classic «hỷ mạch» beat), and the grey line names who knows right now, which is the real stake of hide-or-tell.
Note for the coder: the new `!canHide && S.preg>3` line only re-says what j8.js:482 already makes true (bụng lộ at month 4); if `canHide` is false for another reason, show no line, as today.

---

## Scene 4 — Có thai: «Giữ hay không giữ?» (the morning after)

**Where:** `dev/build/j8.js:442` (PEND.giu). Shows the morning after a night when she is of low rank and the Thái hậu forbids it.

| LIVE (exact) | REWRITE |
|---|---|
| `Sáng sớm, tổng quản Kính sự phòng quỳ ngoài điện hỏi theo lệ: “Giữ hay không giữ?”` | Trời chưa sáng hẳn. Ngoài điện, tổng quản Kính sự phòng quỳ, giọng đều như đọc sổ: “Theo lệ, nô tài xin hỏi: giữ, hay không giữ?” |
| `Lời Thái hậu truyền xuống: phẩm vị thấp, không được giữ long thai.` | Y không ngẩng lên. “Thái hậu có lời: phẩm vị chưa tới, không được giữ long thai.” |
| — | *Đêm qua còn ấm hơi ngài. Sáng nay, một chữ «không» là xong.* |
| Buttons: Cúi đầu tuân lệnh · Đút bạc xin giữ · Cầu xin Hoàng thượng (x lines unchanged) | same |

**Same facts:** tổng quản Kính sự phòng, the custom question, Thái hậu's order for low rank, Thái hậu +5 / Bạc −40 / the two odds roads.
**Why better:** the eunuch reading it «like a ledger» and not looking up shows how small she is; the hook puts last night and this morning side by side, so the three buttons feel like her child's fate, not a form.

---

## Scene 5 — Âm mưu: bị vu dùng bùa ngải (framed, defence)

**Where:** `dev/build/jtruth.js:131` (scene), `jtruth.js:117` (Nhận tội result), `jtruth.js:119` (Mang tội result). Who shows: the accuser `pv(a)`; `why` default «bị vu dùng bùa ngải».

| LIVE (exact) | REWRITE |
|---|---|
| `Cung Chính ti khám tẩm cung ngươi, tìm thấy hình nhân bùa ngải. Có kẻ tố ngươi ${why.replace(/^bị vu /,"")}.` | Cửa tẩm cung bị đẩy bật. Người Cung Chính ti lật tung rương tủ, rồi lôi từ gầm giường ra một hình nhân vải, kim cắm kín ngực. |
| — | “Có người tố {hon} ${why.replace(/^bị vu /,"")}. Tang vật ở đây, xin {hon} nói cho rõ.” |
| *`Ngươi không làm việc ấy. Chọn cách minh oan.`* | *Ngươi chưa từng thấy vật này. Nhưng trong cung, lời ngươi chỉ nặng bằng chứng cứ ngươi đưa ra.* |
| Buttons: Xin tra sổ Kính sự phòng · Gọi ${maid} làm chứng · Mời Thái y nghiệm hình nhân · Trình chứng cứ về ${a.name} · Nhận tội, xin khoan hồng | same, same odds and lines |
| result «Nhận tội»: `Ngươi nhận tội, xin khoan hồng: Danh ${balSg(…)}. Kẻ vu oan vẫn chưa lộ mặt.` | Ngươi quỳ xuống nhận tội, xin khoan hồng. Danh ${balSg(…)}. |
| — | Kẻ đặt hình nhân vẫn ung dung ngoài kia. |
| result «Mang tội» (red): `Không minh oan được: ngươi mang tội ${why.replace(/^bị /,"")}. Danh -${d}, ${sgStat(…)}, bị phạt.` | Lời ngươi không ai tin. Tội ${why.replace(/^bị /,"")} đã ghi vào sổ. |
| — | Danh -${d}, ${sgStat(…)}, bị phạt. |

**Same facts:** Cung Chính ti search, the doll as the proof (it really exists, law 6a/c; «kim» matches the Thái y road «kim chỉ không phải của cung ngươi»), same accuser, same five roads, same Danh/Sủng/phạt, accuser stays hidden on Nhận tội.
**Why better:** the search happens in front of her and someone speaks the charge; the hook says the law-6 truth (proof decides, not innocence); results are one fact per line (owner OD:L83).

---

## Scene 6 — Âm mưu: món quà có độc (food gift, defence)

**Where:** `dev/build/jpoison.js:102` (scene), `jpoison.js:91` (Phát hiện có độc), `jpoison.js:97` (Nhận ngay, she tastes it), `jpoison.js:98–99` (kim bạc / maid). The SAME card for a clean and a poisoned dish (no tell), so the rewrite is the same for both too.

| LIVE (exact) | REWRITE |
|---|---|
| `${f.name} sai người mang <b>${p.dn}</b> sang tặng ngươi.` | Cung nữ của ${f.name} bưng hộp sơn son vào, mở nắp. <b>${p.dn}</b> bày ngay ngắn, hương thơm lan khắp gian. |
| — | “Chủ tử nhà nô tỳ nhớ {hon}, đặc biệt sai mang sang.” |
| *`Đồ ăn của người khác: có thể thử trước bằng kim bạc hay nhờ cung nữ nếm.`* | *Lòng người không viết trên mặt món ăn. Thử bằng kim bạc, hay nhờ cung nữ nếm trước.* |
| Buttons: Nhận ngay · Thử bằng kim bạc · Nhờ ${m.name} nếm trước · Trả lại quà | same, same lines |
| log (Nhận ngay, she notices): `Ngươi thấy ${p.dn} có vị lạ, bỏ đi.` | Vừa chạm môi, ngươi thấy ${p.dn} có vị lạ, lặng lẽ gạt sang bên. |
| `how` kim bạc: `Kim bạc đen lại` | Đầu kim bạc vừa chạm đã đen lại |
| `how` maid: `${m.name} nếm thấy lạ` | ${m.name} vừa nếm đã nhíu mày |
| card «Phát hiện có độc»: `${how}: ${p.dn} của ${f.name} có độc. Ngươi nắm ${balAb(…)} chứng cứ của nàng · ${f.name} quý ngươi ${affTxt(dF)}.` | ${how}. ${p.dn} của ${f.name} có độc. |
| — | Chứng cứ về ${f.name}: ${balAb(…)}. |
| — | ${f.name} quý ngươi ${affTxt(dF)}. |
| card «Cung nữ trúng độc»: `${m.name} nếm ${p.dn} rồi ngã bệnh. Thiện cảm -${balAb(…)}.` | ${m.name} nếm ${p.dn}, ôm bụng ngã bệnh. |
| — | Thiện cảm ${m.name} -${balAb(…)}. |

**Same facts:** giver `${f.name}`, dish `${p.dn}`, same four roads, same evidence number, same relation change, same maid loss, still no tell between clean and poisoned.
**Why better:** a real servant brings a real box and speaks the polite line every viewer of palace dramas has learned to fear; results split into one fact per line instead of a «·»-glued sentence.

---

## What this sample shows (for MAIN 213 / the owner)

- The fix is words only: about 2–4 short paragraphs a scene, the same `${…}` slots, the same buttons. No new number, person, item or rule.
- Pattern to apply to every scene family (law 11, the whole group): sense opening → one spoken line in the right voice (`hon()` / trẫm / nô tài) → hook line in *past*; result cards one fact per line.
- Two small truth fixes surfaced on LIVE: «mưa xuân» in every night whatever the season (Scene 2), and the «Phát hiện có độc» / «Mang tội» cards glued into one long line (Scenes 5, 6).
- If approved: a worker applies it as a text-only patch, then runs `node dev/test/text-hygiene.js --static` (no new fault) and checks the cards on Fold 755x1000 + iPad 1180x820.

---

## HANDOVER — the 2 LIVE faults (MAIN 213 order 30/11 05:45Z; it reached STORY-SAMPLE only at 05:55Z, after the fix was already pushed)

1. **«mưa xuân» on every night.** `dev/build/j8.js:434` (night2, warm night) ends «…chỉ còn tiếng mưa xuân trên mái ngói» in every season and every weather (law 6). Related: 21 composed seeds (18 j68 + 3 j7) have month gates that spill outside the game's SEASON (j1: Xuân 1–3, Hạ 4–6, Thu 7–9, Đông 10–12). Also j68c.js `j68cV` ignores opener needs, so «Nắng hè gắt…» can open a snow scene (216 of 5413 opener×scene pairs).
2. **Glued facts on result cards (law 3, OD:L83).** «Phát hiện có độc» (`jpoison.js:91`) and «Mang tội» (`jtruth.js:119`) each put several facts in one line. The same fault is on j92:349 and j92:399, j42:332 and j95:459. The «Mang tội» card also says «mang tội **vu** dùng bùa ngải» (should be «tội dùng bùa ngải»).

**State:** a complete fix already exists, not reviewed and not merged: branch `review/story-truth-fix` @ 08f641ff (on LIVE a2e40e74). Its report is `dev/handover/reports/story-truth-fix.md` on that branch.
- **Done:** text-hygiene PASS, the new season-truth-scan goes from 21 to 0, build OK, runtime checked on Fold + iPad.
- **Still open:** Fold/iPad screenshots.
- **Choices:** review and land it, or drop the branch. STORY-SAMPLE did not delete it.
