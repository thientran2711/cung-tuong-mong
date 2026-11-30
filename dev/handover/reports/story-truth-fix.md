# STORY-TRUTH-FIX — review/story-truth-fix (on LIVE a2e40e74), for MAIN 213

PRIORITY #1 CHECK: OD 30/11 ~05:45Z + MAIN 213 order 30/11 ~05:40Z | main j8.js:434 (night line), jclose WX_BUOI/wxAt (one weather source), j68c.js j68cV, j68seeds*/j7seeds md, jtruth.js:119, jpoison.js:91 | review/* none | claims none.
KIT CHECK: reuses kit result paragraphs (`<p>` rows → kitBullets / kpSentences, KIT §31.14); no new UI part.
Scope (owner laws 3, 6, 11): (1) the night line followed no season and no weather; (2) result cards glued several facts into one line. Words and gates only: no new number, person or item.

## 1. Night line follows the real sky (law 6), whole group (law 11)

`j8.js` night2, warm night: «…ngọn nến đỏ chập chờn rồi lụi, **chỉ còn tiếng mưa xuân trên mái ngói**.» on every night, every season.
Now `nightSky()` reads `S.wx.b` (the state of this khắc, jwxk). The states are in-season only (j12 WX / WX_KH), so the season is right too. Table `NIGHT_SKY` covers all 22 states of jclose `WX_BUOI`; an unknown state falls back to the night words `wxAt(b,3)`.

| sky tonight (S.wx.b) | before | after (runtime, Fold + iPad) |
|---|---|---|
| hoa đào bay | tiếng mưa xuân trên mái ngói | ngoài song, hoa đào bay lả tả dưới trăng |
| mưa phùn | ″ | chỉ còn tiếng mưa phùn lất phất trên mái ngói |
| sương sớm | ″ | ngoài song, sương đêm giăng mờ lối |
| trời quang | ″ | ngoài song, sao sáng đầy trời |
| nắng gắt | ″ | đêm oi nồng, gió không lay nổi một tấm rèm |
| ve kêu râm ran | ″ | chỉ còn tiếng dế kêu ngoài thềm |
| giông tố | ″ | ngoài trời sấm rền, mưa giông quất vào song cửa |
| đom đóm | ″ | ngoài song, đom đóm lập lòe trên mặt hồ |
| lá phong rơi | ″ | ngoài song, lá phong rơi khẽ trên thềm đá |
| nắng vàng | ″ | trăng thu sáng lạnh trên thềm |
| gió heo may | ″ | chỉ còn gió heo may lùa qua khe cửa |
| trăng rằm | ″ | trăng rằm vằng vặc ngoài song |
| tuyết nhẹ | ″ | ngoài song, tuyết rơi lặng lẽ |
| tuyết dày | ″ | tuyết dày phủ kín mái ngói, cả cung lặng như tờ |
| sương giá | ″ | sương giá đọng trắng trên bậu cửa |
| mai nở trong tuyết | ″ | hương mai lẫn trong tuyết, thoảng qua song cửa |
| trời âm u | ″ | trời đêm u ám, không một vì sao |
| mưa rào | ″ | chỉ còn tiếng mưa rào rào trên mái ngói |
| mưa thu | ″ | chỉ còn tiếng mưa thu rả rích trên mái ngói |
| gió lớn | ″ | chỉ còn gió lớn rít qua mái hiên |
| gió bấc | ″ | chỉ còn gió bấc rít qua khe cửa |
| sương mù | ″ | sương mù giăng kín sân, đèn lồng chỉ còn một chấm đỏ |

### Whole group: every scene line that names a season or weather

The new scan `dev/test/season-truth-scan.py` covers two groups.
- **Composed seeds (j68 / j72 / j7):** the season words in the player text must sit inside the seed's month gate. The game's calendar is j1 `SEASON`: Xuân = months 1–3, Hạ 4–6, Thu 7–9, Đông 10–12.
- **Other player-text literals:** every one that names a season or weather is listed with `--list`.
- **Known exceptions:** `dev/test/season-truth-known.json` holds 7 seeds whose season word is not the current sky (a poem's theme, a painting, a tea's name, a future harvest).

| check | LIVE a2e40e74 | this branch |
|---|---|---|
| seeds whose season words fall outside their month gate | 21 (18 j68 + 3 j7) | 0 |
| j68 opener × scene pairs that open out of season (e.g. «Nắng hè gắt, tiếng ve…» before a snow scene) | 216 of 5413 | 0 of 5197 |
| «Mưa bụi…» opener (j68c-day-o16) on a dry day | possible | only before a scene that needs rain |
| night line naming a fixed season | 1 (j8 night2) | 0 |

Seed gates (data, in the md sources; j68sd.js and j7sd.js rebuilt by their own build scripts, validators 0 errors):

| seed | text says | month gate before → after |
|---|---|---|
| j68c-day-032 | trà mới hái đầu xuân | none → 1,2,3 |
| j68c-serv-045 | Đầu xuân … đầu năm | none → 1 |
| j68c-sea-007 | Sau cơn mưa xuân | 2,3,4 → 2,3 |
| j68c-sea-011 | Đêm hè oi nồng | 5,6,7,8 → 5,6 |
| j68c-sea-014 | Nắng hè gắt | 5,6,7 → 5,6 |
| j68c-sea-019 | Lá thu rụng đầy sân | 8,9,10 → 8,9 |
| j68c-sea-020 | Sau cơn mưa thu | 8,9,10 → 8,9 |
| j68c-sea-021 | Gió bấc về | 10,11,12,1 → 10,11,12 |
| j68c-sea-023 | Gió bấc thổi mạnh | 11,12,1 → 11,12 |
| j68c-sea-025 | Tuyết đêm qua | 11,12,1,2 → 11,12 |
| j68c-sea-026 | giữa mùa đông | 11,12,1,2 → 11,12 |
| j68c-sea-027 | Đường tuyết trơn | 11,12,1,2 → 11,12 |
| j68c-sea-032 | Gió xuân dịu | 2,3,4 → 2,3 |
| j68c-sea-033 | Ngày hè oi bức | 5,6,7,8 → 5,6 |
| j68c-sea-034 | Canh khuya gió thu | 8,9,10 → 8,9 |
| j68c-sea-037 | Tuyết dày | 11,12,1,2 → 11,12 |
| j68c-sea-039 | Tuyết phủ kín | 11,12,1 → 11,12 |
| j68c-kid-035 | Đêm đông lạnh | 11,12,1,2 → 11,12 |
| j7-041 | than sưởi mùa đông | 11,12,1,2 → 11,12 |
| j7-057 | đêm tuyết | 12,1,2 → 12 |
| j7-077 | than sưởi mùa đông | 11,12,1,2 → 11,12 |

Code changes:
- **`j68c.js` j68cV:** an opener with `needs.month` now joins only a scene whose month gate sits inside it, and one with `needs.need` rain or snow only a scene with that need. Before, openers ignored their own gate.
- **`dev/test/j68seeds_validate.py`:** openers may now carry `needs.need: rain|snow`.

Not changed, listed for the owner: the other 1,147 literal lines with a season or weather word (`--list`) are mostly gated events (j68e/j68f/j68g EV6 read `C.sea` / `C.wx`), festival seeds (j71, gated by date), the weather words themselves (jclose, jwxk), past memories («một đêm mưa…» in story roads) and idioms («mưa móc»). Side-line dialogues (jdlgsd) take the gate of their parent seed, so the 21 fixes above carry over to them.

## 2. One fact per line on result cards (law 3, owner OD:L83)

The scan covers every literal on a `Q.push(` line with 2+ stat changes in one sentence, or a change joined by «·». It found 11; 6 are result cards (fixed below). The other 5 are option-card lines («thành: … · kèm: …»), which are the kit's lines and are not touched.

| card | before (one line) | after |
|---|---|---|
| Mang tội (jtruth:119) | Không minh oan được: ngươi mang tội **vu** dùng bùa ngải. Danh -12, Sủng -10, bị phạt. | Không minh oan được: ngươi mang tội dùng bùa ngải. / Danh -12. / Sủng -10. / Bị phạt. |
| Phát hiện có độc (jpoison:91) | Kim bạc đen lại: X của A có độc. Ngươi nắm 2 chứng cứ của nàng · A quý ngươi -10. | Kim bạc đen lại: X của A có độc. / Ngươi nắm 2 chứng cứ của nàng. / A quý ngươi -10. |
| Mang tội ăn trộm (j92:349) | … Danh −N, Sủng −N, bị phạt. | charge / Danh / Sủng / Bị phạt., each on its own line |
| Tự thú (j92:399) | … không phạt nặng. Sủng −N, Danh −N. | sentence / Sủng / Danh, each on its own line |
| Chủ thưởng (j42:332) | Bạc +g · Chủ tin +n | Bạc +g / Chủ tin +n |
| Tố giác fails (j95:459) | Danh −N · A oán ngươi N | Danh −N / A oán ngươi N |

Also fixed: a LIVE wording bug on «Mang tội». The default charge «bị vu dùng bùa ngải» printed «mang tội **vu** dùng bùa ngải», so she was charged with "slandering" instead of with the witchcraft. Card and Sổ ghi now say «tội dùng bùa ngải». The Sổ ghi line of each card stays one line, as before.

## Tests

- `python3 dev/test/season-truth-scan.py`: 0 seeds out of their month gate (LIVE: 21). Exit 0.
- `python3 dev/test/j68seeds_validate.py …`: 0 errors, 0 warnings. `j7sd_build.py` validator: 0 errors.
- `node dev/test/text-hygiene.js --static`: PASS, 0 new faults (same 291 frozen as LIVE).
- `bash dev/site/build_site.sh`: built; index.html + sw.js rebuilt. node --check passes on every changed module.
- Runtime, real build in Chromium, Fold 755x1000 and iPad 1180x820:
  - 22/22 weather states give their own night line, and no «mưa xuân» is left;
  - 0 out-of-season opener pairs;
  - the «Mang tội» card (defence failed, along the real tap path) and the «Phát hiện có độc» card (poisoned dish, kim bạc) render one fact per line;
  - 0 page errors.
- Not done: Fold/iPad screenshots. The loading cover would not clear here because the paintings come from the CDN; for LC53 to run.
- Test-only note: calling a card option's `go()` outside a tap lets jaccw hold `framed()` (it returns −1), which printed «Danh --1» in my first run. A real tap goes through the card's own choice path and gives Danh −12, as the rerun shows. No change made there.
