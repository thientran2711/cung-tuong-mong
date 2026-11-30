# OD-AUDIT-4 — dev/OWNER_DECISIONS.md L2201 → L2899 (end as of 30/11 ~02:40Z)
Auditor: OD-AUDIT-4 (cloud session), for MAIN CHÍNH 210 → 211. AUDIT ONLY. LIVE = origin/main 98d3566b (30/11 00:43Z). Last OD line audited: **L2899**.
PRIORITY #1 CHECK ('ledger sweep'): OD 1 | ledger 1 | claims 0 | main 0 | review/* 0 → format reused from OWNER_LEDGER.md. Rows written by MAIN alone (no owner words) skipped: L2583 2592 2596 2598 2603 2604 2655 2660 2667 2704 2811 2812 2813.
Method: 6 sub-auditors, one per slice; each status checked by git grep origin/main dev/build + review/* names (ls-remote, 3545 branches) + MAIN_STATUS / FOREMAN_*_STATUS / CLAIMS.

## COUNTS (446 owner rows)
LIVE 275 (of which 51 «LIVE (verify)») · BRANCH 30 (PASSED-not-landed 14) · IN WORK 17 · **NOT DONE 17** · SUPERSEDED 55 · RULE 37 · ANSWERED 15
Per slice: 2201–2310 L58 B3 N4 S11 R6 A3 · 2311–2430 L56 B1(P1) N3 S18 R5 A3 · 2431–2560 L50 B5(P1) S6 R12 A1 · 2561–2720 L60 N1 S10 R2 A5 · 2721–2810 L40 N9 S10 R3 A2 · 2811–2899 L11 B21(P12) IW17 R9 A1

## NOT DONE (nobody has it)
- OD:L2745/2747/2749/2751/2753/2755/2756/2763 — **Phúc duyên card deck** (bộ bài tự kiếm, Công/Thủ/Hộ mệnh + cấp, deck khởi đầu mỗi thân phận, Kho bài icon mang 10 rút 3/3 tháng, lá quay lại deck, ân tình/miễn tử dùng 1 lần; owner «Ok làm vậy đi» + «Ok làm» 2 phases). Only Foreman E plan reports/phucduyen-plan.md (CLAIMS:601). Build gate (ACT-MOVE + DOOR-ONETAP live) is MET (jamove.js, jone.js on main) — nobody building. Biggest forgotten item.
- OD:L2760 — list of 10–15 rare card-acts for sếp to pick: never made.
- OD:L2708 (b) — EMP-DAY: Emperor day schedule (BAL.empSched) + moves bound to his place; plan reports/emperor-favour-plan.md «PLAN READY, waits sếp», build never opened. (a) 6 Emperor moves LIVE jamove.js:9.
- OD:L2290 + OD:L2332 (part) — selection-scene pictures (selx-huongnang, selx-banhoa, selx-so-*, selx-rooms, selx-tiensanh, selx-gate/yard/hall/call) painted by Foreman C + on CDN 25/11, but **never wired**: jselxsc.js:14–15 SELX_ART still placeholders (same on review/selection-scene-r19).
- OD:L2362 — progress report 8 AM + 8 PM her time daily: no recurring scheduled task exists.
- OD:L2396 — AI narrator / API key «làm ngày mai» (25/11): no code; E parking audit says blocked on her key + cost cap, nobody asked her (secure form never sent).
- OD:L2260 (b, verify) — cung nữ sắc phong scene on the stage when sủng hạnh raises her (ADD.23): no code, no claim.
- OD:L2273 (verify) — repaint Đa Bảo Các background as palace room: jdisp.js:17/23 still bg-default + cabinet-land.webp; only the 23/11 order to C.
- OD:L2276 (verify) — upload 32 consorts redrawn per m09: ordered to C 23/11 23:00Z, no done/LAND line.

## PASSED-not-landed (reviewer PASS, not on main 98d3566b)
- OD:L2408 + L2498 — Ngự hoa viên 2nd-level areas + head-count: review/nhv-areas-rv200 010ef82f, RV-200 PASS 29/11 00:50Z, DROPPED from LC40 02:50Z (NHV transition test fail 1082/1144), never re-queued.
- OD:L2821 — no player workarounds, host-cover: review/f-khost2-rb6 37253286 (F-KHOST-RV PASS).
- OD:L2824 — 7-box week strip thị tẩm: review/night-tray-rv207b e9ccf7eb (lr10/lr13, verify).
- OD:L2825 — room backdrop missing: review/room-bg-rv209 (RV-209 PASS, LC48).
- OD:L2829 — Tốn bạc ghi rõ: review/bac-ton-rv207 a5aedf6a (lr13, verify).
- OD:L2835 + L2839 — wheel ~7 / iPad 12: review/kk-wheel7 (RV-210 PASS, UI6b/LC48).
- OD:L2841 — kỳ days red + drop: review/kit-night-strip f45d2ae6 → night-tray (verify).
- OD:L2843 — pick target of «Thì thầm nói xấu»: review/whisper-tgt 49684f17 (RV-198 PASS, UI5k3/LC48).
- OD:L2847 — real «Thôi, không chuộc»: review/ev-decline-rv209 37f59264 (RV-209 PASS, lr12/lr13).
- OD:L2867 — insomnia not cured: review/ill-root-rv2 938e13ed (RV-212 PASS, lr13; BẠI face waits kit).
- OD:L2869 — «Mang thai N/T tuần»: review/preg-due-rv3 3b6fbb38 (RV-212 PASS, LC48 b2).
- OD:L2872 — redeem only valuable items: review/item-cull d9c8758b (RV-214 PASS 02:20Z).

## AT RISK (IN WORK / BRANCH but stalled — nobody moving)
- OD:L2845 + L2849 EV-SPEECH: review/ev-speech-rv210 5a06ea29 FAILED RV-210, parked as job (6) since 29/11 22:50Z, seat archived.
- OD:L2833 painted backdrop per Hậu cung group: ordered to C 29/11 20:08Z/20:33Z, no start line, no hc-bg-* anywhere.
- OD:L2863 «Đòi lại chứng cứ»: review/d-back 0b77b9ed FAILED, HOLD for B-KIT-ROWS, seat archived.
- OD:L2897 owner overwrite 02:40Z «gộp nút nhưng giữ chi tiết kết quả, máy tự chọn có lợi»: FOREMAN_D/E_STATUS still end with MAIN 210's 02:35Z «never keep 2–3 variant results» — no correction line found. **Tell D + E.**
- OD:L2469/2473/2476/2482 trungsinh research (20 lives, endings, death rates) only on review/trungsinh-story abc229b2, no PASS; combined morning robot report never proven delivered.
- OD:L2277/2278/2280 toilette-room rulings only on review/mock-stage 92e8f54f; toilette hub (Điểm trang + Thay xiêm y) never built in game.

## TABLE
| OD:Lnnn | date | short ask | STATUS | proof |
|---|---|---|---|---|
| OD:L2201 | 23/11 17:08Z | gộp M1+M2: một khung sự kiện | LIVE | jkitsel.js:2-3, :93 (KIT §93 layout A) |
| OD:L2202 | 23/11 17:11Z | mở repo công khai tới khi game xong | RULE | process (repo/Pages setting, re-lock reminder) |
| OD:L2203 | 23/11 18:42Z | một việc = một tài khoản làm trọn | RULE | reaffirms OD:L1229 |
| OD:L2204 | 23/11 19:20Z | làm xong cho robot tự chơi trước | LIVE | dev/measure/robot10.js (ROBOT-10 harness on main; report robot10-harness.md) |
| OD:L2206 | 23/11 20:20Z | chọn khung A; người trái, khung phải, có tranh | LIVE | jkitsel.js:93 (speaker LEFT full body, box RIGHT), :100 |
| OD:L2208 | 23/11 20:22Z | người đưa tin toàn thân, không cắt eo | LIVE | jkitsel.js:93 (FULL BODY; choice box over lower figure) |
| OD:L2209 | 23/11 20:25Z | tranh sự kiện làm nền (rõ rồi mờ) | LIVE | jkitsel.js:3-6 (93.1 bg shown clear then blurred) |
| OD:L2210 | 23/11 20:27Z | không bao giờ cắt hình nhân vật | RULE | kit law; jselxsc.js:3 "full-body figures never clipped" |
| OD:L2211 | 23/11 20:30Z | thanh tỉ lệ + chữ một hàng; luật xuống hàng | LIVE (verify) | j63.js:170 (.kodds beside title); law in KIT.md |
| OD:L2212 | 23/11 20:45Z | chỉ sửa thanh tỉ lệ, đừng sửa toàn bộ | RULE | scope limit for W2 kit-odds-row |
| OD:L2213 | 23/11 20:45Z | robot đo tỉ lệ chết, lên hậu, kết cục | LIVE | dev/measure/robot10-agg.js:8-12 (DEATH/ENDINGS/RANK tables) |
| OD:L2215 | 23/11 20:50Z | hiện «Kiếp thứ …» cạnh tên | LIVE | j79.js:927-928; jge.js:112 |
| OD:L2216 | 23/11 20:52Z | đo thời gian chơi thật mỗi kiếp/kết cục | LIVE | dev/measure/robot10-agg.js:9,14 (PACE MODEL, real minutes) |
| OD:L2217 | 23/11 20:55Z | bảng mỗi kiếp + bảng trung bình | LIVE | dev/measure/robot10-agg.js:6 (ONE ROW PER KIẾP csv + avg) |
| OD:L2218 | 23/11 21:00Z | tỉ lệ từng lý do chết, tự mở rộng | LIVE | dev/measure/robot10-agg.js:8, :50 |
| OD:L2219 | 23/11 21:05Z | rút gọn «Năm ăn năm thua» | SUPERSEDED by OD:L2228 | final ladder j0.js:5 |
| OD:L2220 | 23/11 21:08Z | «Ngang ngửa» sai nghĩa | SUPERSEDED by OD:L2228 | alias j0.js:6 |
| OD:L2221 | 23/11 21:15Z | 7 bậc đều nhau | LIVE | jbal.js:337 odds.cut [18,31,44,57,70,83] |
| OD:L2222 | 23/11 21:18Z | bậc 3 = «Bấp bênh» | SUPERSEDED by OD:L2225/L2228 | j0.js:6 alias |
| OD:L2223 | 23/11 21:25Z | dùng từ cổ ngữ hay hơn | SUPERSEDED by OD:L2228 | j0.js:5 |
| OD:L2224 | 23/11 21:28Z | bậc 1 → «Mong manh» | LIVE | j0.js:5 |
| OD:L2225 | 23/11 21:31Z | «Bấp bênh» → «Khó lường» | LIVE | j0.js:5 |
| OD:L2226 | 23/11 21:33Z | «Mười phần» → «Chín phần chắc» | SUPERSEDED by OD:L2228 | j0.js:5 «Rất vững» |
| OD:L2227 | 23/11 21:36Z | bỏ chữ số trên thang | LIVE | j0.js:5 (no number words) |
| OD:L2228 | 23/11 21:40Z | không từ hứa thành; Tùy duyên / Rất vững | LIVE | j0.js:5 KIT_ODDS; jbal.js:337 |
| OD:L2229 | 23/11 21:50Z | cảnh tuyển tú điện ảnh | LIVE | jselxsc.js:88 (hall reveal), jselxday.js |
| OD:L2231 | 23/11 21:55Z | mỗi vị hỏi = minigame, làm ngay | SUPERSEDED by OD:L2243 | 3 test types jbal2.js:824 |
| OD:L2232 | 23/11 21:58Z | làm cảnh nhập cung ngay | LIVE | jselx.js, jselxday.js, jselxsc.js on main |
| OD:L2233 | 23/11 22:05Z | sân chờ: chọn nói chuyện làm quen | LIVE | jselxday.js (sân chờ); countdown overwritten by OD:L2250 |
| OD:L2235 | 23/11 22:12Z | dựng cốt truyện có người dẫn | LIVE | jselxday.js:94 (Giáo tập ma ma), jselxsc.js:5-11 |
| OD:L2237 | 23/11 22:15Z | kết quả ±1 bậc | SUPERSEDED by OD:L2254 | (via L2253) |
| OD:L2238 | 23/11 22:20Z | drama ở sân chờ | LIVE | jselxd.js SELX_SEEDS.yard (68 seeds) |
| OD:L2240 | 23/11 22:25Z | xưng tên tùy tính cách | LIVE | jselxday.js:34; j61.js:217 greet code |
| OD:L2241 | 23/11 22:28Z | bao nhiêu tú nữ ở sân chờ | LIVE | jbal2.js:814 yard {n:12,perRound:4,kept:4} |
| OD:L2242 | 23/11 22:32Z | cùng lượt biết mặt + phẩm vị | LIVE (verify) | jselxsc.js:8-9 roll-call names; jselx.js:60 |
| OD:L2243 | 23/11 22:36Z | 3 lượt: minigame / đối đáp / hành xử | LIVE | jbal2.js:806, :824 (mini/dd/hx) |
| OD:L2245 | 23/11 22:40Z | kho drama đa dạng, không 5-10 | LIVE | jselxd.js: yd 68, dd 44, hx 44, dm 64, kp 64 |
| OD:L2246 | 23/11 22:44Z | bênh ai thì biết mặt người đó | LIVE (verify) | jselxd.js bystander roles; jselxday.js:34 |
| OD:L2247 | 23/11 22:50Z | nút hỏi tên ở phòng chờ | LIVE | j61.js:201,217 «Hỏi danh tính»; jgreet.js |
| OD:L2248 | 23/11 22:53Z | chỉ giữ/ban hoa; phẩm biết khi sắc phong | LIVE | jselxday.js:297 «Tin sắc phong» edict |
| OD:L2249 | 23/11 23:00Z | kho sự kiện xuyên game thì sao? | ANSWERED | EVCAT.md report; build in OD:L2266 |
| OD:L2250 | 23/11 23:05Z | sân chờ = 4 khắc, không đếm giây | SUPERSEDED by OD:L2321 | 3 days × 16 khắc jselxday.js:1-5 |
| OD:L2251 | 23/11 23:08Z | báo phẩm vị người khác khi sắc phong; báo khi biết | LIVE | jselxday.js:297; j21.js:16 KNOW-NOTICE; j1.js:260 kitKnow |
| OD:L2252 | 23/11 23:12Z | +1 cả thân phận cao nhất | SUPERSEDED by OD:L2254 | cap Tần |
| OD:L2253 | 23/11 23:16Z | lấy trần = bậc thân phận (cách cũ) | SUPERSEDED by OD:L2254 | |
| OD:L2254 | 23/11 23:25Z | ±1, trần Tần; kiếp đừng kéo dài | LIVE | jbal2.js:810, :824 cap:3 (=Tần); jselx.js:7 |
| OD:L2255 | 23/11 23:28Z | công chúa hòa thân có thể lên Phi | LIVE | jselx.js:8,25; jbal2.js:810 hoaThan cap Phi |
| OD:L2256 | 23/11 23:40Z | phần thi theo tính cách/sở thích vị đó | LIVE (verify) | jselxday.js:187-209 (royal taste, chữ trọng); hobby→mini pick not proven |
| OD:L2258 | 23/11 23:43Z | chỉ nhập cung không hiện giá được/mất | LIVE | jselxday.js:54-56 (bare options + result card) |
| OD:L2259 | 23/11 23:47Z | đối đáp/hành xử đừng hên xui | LIVE | jselxday.js:209,213 (ask ma ma); jbal2.js:817 |
| OD:L2260 | 23/11 22:35Z | mỗi thân phận nhập cung khác (cung nữ sủng hạnh) | NOT DONE (verify) | (a) tú nữ days + hòa thân audience LIVE jselx.js:107, jselxday.js:28; (b) cnv sắc phong stage scene (ADD.23) — no code (jselx*/jrd_cnv/j42 grep), no claim |
| OD:L2262 | 23/11 22:40Z | chỉnh tỉ lệ thân phận theo robot | LIVE (verify) | dev/measure/robot10-reco.js (RECOMMENDATIONS table); actual BAL retune not proven |
| OD:L2264 | 23/11 22:45Z | đếm danh hiệu; có tốt/xấu chưa? | ANSWERED | MAIN count row L2265; build L2267 |
| OD:L2266 | 23/11 22:50Z | làm luôn phần mỏng lượt 10 | LIVE | ORDER THIN P0–P7: jnorep.js:1, jmgpool.js:1, j7c.js:1, j72sd/j68sd/jkysd/j70sd/j71sd_build.py |
| OD:L2267 | 23/11 22:55Z | làm luôn danh hiệu | LIVE | jdh3.js:1-6, :44 «Hồng nhan họa thủy» |
| OD:L2268 | 23/11 23:00Z | robot đo lag, nhất là 2 người | LIVE | dev/measure/robot10-lag.js; dev/test/lib/coop-lag-hooks.js |
| OD:L2269 | 23/11 23:05Z | minigame đa dạng hình thức/giao diện | LIVE (verify) | jmgskin.js:1-2 (seasonal skins); j82.js:126 |
| OD:L2271 | 23/11 23:10Z | mọi nhân vật có animation | RULE | standing goal; idle sway j59.js:381; action clips not proven |
| OD:L2273 | 23/11 23:25Z | vẽ lại nền Đa Bảo Các thành căn phòng | NOT DONE (verify) | jdisp.js:17 KDR_BG=bg-default, :23 cabinet-land.webp; only order FOREMAN_C 23/11 22:48Z, no done line/branch |
| OD:L2275 | 23/11 23:35Z | tải hết hình 1 lượt để chơi offline | LIVE | jload.js:383, :512 «Tải hết để chơi offline», persist() |
| OD:L2276 | 23/11 23:45Z | tải 32 phi tần vẽ lại theo m09 lên game | NOT DONE (verify) | order relayed FOREMAN_C 23/11 23:00Z; no completion/LAND line found |
| OD:L2277 | 23/11 23:50Z | phòng trang điểm: nhân vật bên phải, đúng tỉ lệ | BRANCH review/mock-stage 92e8f54f | mock only (m3.js); game room hub not on main |
| OD:L2278 | 23/11 23:55Z | bỏ viền vàng gương/bàn | BRANCH review/mock-stage 92e8f54f | mock m3.js:6 (outline none); not in game |
| OD:L2279 | 24/11 00:25Z | tuổi 18, 28, 39, 51, 64 | LIVE | jbal.js:361 ageMin 18, ageBand [28,39,51,64] |
| OD:L2280 | 24/11 00:40Z | Fold: nhân vật đứng giữa phòng | BRANCH review/mock-stage 92e8f54f | mock v3.4/3.5 only |
| OD:L2281 | 24/11 04:00Z | lời tôi nói bị bỏ hết (selscene) | LIVE (verify) | redone SELSCENE-2..8 on main jselx*.js |
| OD:L2282 | 24/11 03:50Z | video có tốc độ 2× | RULE | process |
| OD:L2283 | 24/11 04:10Z | nhận xét selscene s1–s9 | LIVE (verify) | jselxsc.js (stage view BAL.selx.sc.view, narrator) |
| OD:L2285 | 24/11 04:20Z | kết quả phải nói lý do | LIVE | jselxday.js:196 selxImpWhy (WHY) |
| OD:L2286 | 24/11 04:25Z | nhận xét s10–s18 | LIVE (verify) | jselxsc.js:5-11; no-skip days OD:L2321; s11 room replaced by c3-rankroom (on main per FOREMAN_C 26/11 10:20Z); kept bg see L2290 |
| OD:L2288 | 24/11 04:35Z | khung sự kiện A1/A2 sai | LIVE | jkitsel.js:93 (LAYOUT A restated ~04:35Z) |
| OD:L2290 | 24/11 04:40Z | giữ thẻ bài / ban hoa có nền riêng | NOT DONE | jselxsc.js:15 SELX_ART huong/banhoa = placeholder ev-tuyen-tu.webp (same on review/selection-scene-r19); pictures selx-huongnang/banhoa painted + on CDN (FOREMAN_C 25/11 23:07Z) but never wired; family rule LIVE jkstage.js:71 KIT_EVBG |
| OD:L2291 | 24/11 04:45Z | khung lời tổng quản; spotlight 1-1 | LIVE | jkitsel.js:113,118,129 (spotlight, focus shot) |
| OD:L2293 | 24/11 04:50Z | giới thiệu chạy chữ đồng bộ từng cô | LIVE | jkitsel.js:113 per-line cue hook; jselxsc.js:8-9 |
| OD:L2294 | 24/11 04:55Z | nhiều người thì vuốt qua? | ANSWERED | swipe stage rule; jselxsc.js selxView |
| OD:L2295 | 24/11 05:00Z | sân chờ Fold 3-4 cô mỗi view | LIVE (verify) | jselxsc.js selxView BAL.selx.sc.view fold/ipad |
| OD:L2296 | 24/11 05:10Z | ba vị xuất hiện như giới thiệu nhân vật | LIVE | jselxsc.js:7, :88 royals' reveal |
| OD:L2298 | 24/11 05:20Z | 3 kiểu thăng lịch sử + làm hết parking lot | LIVE (verify) | jpromob.js:1-13, jexam.js:340, jrail.js:115; parking: e-park-audit 28/11 «built 11 · partly 5 · not built 0 · blocked 10 (art)» |
| OD:L2299 | 24/11 05:35Z | U2/U3/U4: 1 ngày rồi sắc phong; ở chung | LIVE (verify) | U2 jkitsel.js:93/100; lodging jselx.js:67; U3 1 day → 3 days OD:L2321 |
| OD:L2301 | 24/11 05:40Z | ban hoa không đi đường khác | LIVE | jselx.js:69 (ban hoa ends life) |
| OD:L2302 | 24/11 05:45Z | chọn 8 cặp KP23; vẽ lại tay sai | SUPERSEDED by OD:L2311/L2325 | KP23 option B (FOREMAN_C 24/11 07:36Z) |
| OD:L2304 | 24/11 05:50Z | tú nữ khác chọn theo tính cách/thi? | LIVE | jselx.js:11 one formula for all (selxContest) |
| OD:L2305 | 24/11 05:55Z | thăng đặc biệt phải có điều kiện | LIVE (verify) | jpromob.js:1-13 (special exams Sủng/Danh), jrail.js:115 next-round chip; redesigned OD:L2339 |
| OD:L2307 | 24/11 06:00Z | ngày ở chung phải có drama; nết quyết ngưỡng | LIVE | jselxd.js SELX_SEEDS.dorm (64); jnet.js:62 NẾT THRESHOLDS |
| OD:L2309 | 24/11 06:05Z | lựa chọn ra khỏi cung = kết cục | LIVE | j32.js:53, jbal2.js:2465 (jleave.js) |
| OD:L2311 | 24/11 06:10Z | Vẽ lại toàn bộ 107 hình KP23 kiểu cũ (không thấy mặt) | SUPERSEDED by OD:L2330 | 2325/2330/2332 narrowed to option B far-shots; C status «KP23 107-redraw stays HOLD» |
| OD:L2312 | 24/11 06:15Z | 12 tú nữ cùng thi, giữ 4 cô điểm cao nhất, luật hai chiều | LIVE | jselx.js:11 (selxContest), jbal2.js:807 |
| OD:L2313 | 24/11 06:20Z | Chuyện sân chờ chỉ đổi quan hệ, không đổi điểm | LIVE | jbal2.js:809 «relations only (OD ~06:20Z)» |
| OD:L2314 | 24/11 06:25Z | Tú nữ ở nơi riêng, không phải cung; hỏi chuyên gia | SUPERSEDED by OD:L2334 | result LIVE jbal2.js:812 (Dưỡng Tú viện, not a cung) |
| OD:L2315 | 24/11 06:30Z | 3 kiểu thăng mới dùng đủ điều kiện như hiện tại | SUPERSEDED by OD:L2329 | redesign built: jbal2.js:513 BAL.promoR |
| OD:L2316 | 24/11 06:35Z | Ai cũng có sở thích/sở ghét; ngưỡng Sủng theo nết từng vua | LIVE | jmind.js:128 (law-1 likes/dislikes); jbal2.js:544 sp.sung per nết |
| OD:L2317 | 24/11 06:40Z | Số chỉ là ví dụ; đào sâu nết ảnh hưởng mọi thứ | LIVE (verify) | jbal2.js:544 per-nết thresholds; depth of «every way nết shapes» not proven |
| OD:L2318 | 24/11 06:45Z | Bị ra khỏi cung có quay lại được không? (hỏi) | SUPERSEDED by OD:L2324 | she ruled: self-chosen exit = ending, forced → lãnh cung |
| OD:L2319 | 24/11 06:55Z | Mở lại Trữ Tú cung làm nơi ở tú nữ | SUPERSEDED by OD:L2328 | name → Dưỡng Tú viện, jbal2.js:825 lodge |
| OD:L2320 | 24/11 07:00Z | Đông/Tây viện mỗi bên 2 cô, 1 giường 1 người | SUPERSEDED by OD:L2334 | 3 sở × 4 girls, jbal2.js:825 |
| OD:L2321 | 24/11 07:05Z | Mở đầu = 3 ngày: nhập cung, ở chung, rồi điện tuyển | LIVE | jselxday.js:2-4, jbal2.js:826 |
| OD:L2322 | 24/11 07:15Z | 3 kiểu thăng mới có cần thi khảo hạch? | SUPERSEDED by OD:L2329 | every special route = condition to take exam; jexam.js:75 |
| OD:L2323 | 24/11 07:20Z | Tặng đúng sở thích +, trung tính nhẹ, sở ghét − (mọi người) | LIVE | jmind.js:128, jdis.js:66, jagacts.js:48 (review/law1-gifts) |
| OD:L2324 | 24/11 07:25Z | Xuất gia không confirm; bị ép ra → gom vào lãnh cung | LIVE (verify) | j25.js:48 xgConfirm removed, j14.js:34; forced-out→lãnh cung merge not proven |
| OD:L2325 | 24/11 07:35Z | Tạm ngưng vẽ; 107 hình rõ mặt thì vẽ lại | SUPERSEDED by OD:L2330 | narrowed by 2330 (option B) + 2332 (event pics continue) |
| OD:L2326 | 24/11 07:40Z | Chuyên gia tìm tên thật trước khi đặt tên | SUPERSEDED by OD:L2328 | name decided «Dưỡng Tú viện» |
| OD:L2327 | 24/11 07:45Z | Thẻ tiêu đề mỗi ngày + «Ngày 1 · Chương 1» tên hay | LIVE | j79.js:572 kitDayTitle; jend.js:212, jdh3.js:318 |
| OD:L2328 | 24/11 07:55Z | Tên DTV; thăng theo Sủng riêng từng vua; con trai thẳng, con gái thi; mức phạt | LIVE | jbal2.js:513 promoR, j8.js:121 crime tier, jmind.js:128 |
| OD:L2330 | 24/11 08:00Z | Hình cũ chụp xa → vẽ lại cận, kiểu không thấy mặt | LIVE (verify) | review/c3-farshot 49d7de45 PASS, MAIN 157 «already on main (merge-base)»; art on CDN, no code line |
| OD:L2331 | 24/11 08:05Z | Nhóm ấn biểu cảm (HH+HQP chung, phi tần chung, cung nữ già/trẻ) | LIVE | jemoseal.js:15, jemo.js:174 |
| OD:L2332 | 24/11 08:10Z | Hình sự kiện vẽ tiếp (ban hoa, thẻ bài, sự kiện lớn, phòng DTV) | NOT DONE (part) | major-event bgs LIVE jkstage.js:71, DTV place jmapz.js:26; selection-scene pictures (selx-so-*, rooms, tiensanh, huongnang, banhoa, gate, yard, hall, call) painted on CDN 25/11 but NOT wired: jselxsc.js:14 SELX_ART still placeholders (same on review/selection-scene-r19) |
| OD:L2333 | 24/11 08:15Z | Nơi ở Thái hậu? vị trí cung theo lịch sử, quyền chọn cung | ANSWERED | ruled in OD:L2343; LIVE jpal.js:18, jbancung.js:74 |
| OD:L2334 | 24/11 08:20Z | DTV 3 sở + tiền sảnh; ngày 1 ma ma dạy, tốn khắc | LIVE | jbal2.js:825 (so dong/tay/bac + sanh), jselxday.js:4 |
| OD:L2339 | 24/11 08:30Z | Bỏ xét hằng tháng; thăng đúng kỳ lễ/đại lễ | LIVE | j8.js:503 (kỳ row replaces monthly), jbal2.js:543 promoR.ky |
| OD:L2341 | 24/11 08:35Z | Rà luật hai chiều toàn game | LIVE (verify) | j92.js:378, jbancung.js:86 «law1-audit»; whole-game coverage not proven |
| OD:L2342 | 24/11 08:40Z | Ấn theo kiểu Thái hậu, cùng kích thước; bé trai/gái riêng | LIVE (verify) | jemoseal.js:15 (bt-/bg- sets); equal-size not proven |
| OD:L2343 | 24/11 08:45Z | Giữ tên, vị trí bản đồ theo lịch sử; xa vua ít được tới | LIVE | jpal.js:18, jbancung.js:74, jpdist.js:2 |
| OD:L2344 | 24/11 08:50Z | Cảnh ma ma chia sở: xếp hàng, ma ma sáng, đọc tên | LIVE | jselxsc.js:6, :71 |
| OD:L2345 | 24/11 08:55Z | Ngày 2 trang điểm/thay đồ ảnh hưởng thiện cảm, không điểm | LIVE | jbal2.js:834, jselxday.js:170 |
| OD:L2346 | 24/11 09:00Z | Hoạt cảnh ban hoa; ban hương nang = ở lại | LIVE | jselx.js:51, jbal2.js:850 |
| OD:L2347 | 24/11 09:05Z | Ngày 3 ở lại trong cung cho có drama | LIVE | jselxday.js:286 (day 3 Chờ chiếu) |
| OD:L2348 | 24/11 09:10Z | Thái hậu/Hoàng hậu cũng phong được (ngang con gái) | LIVE | jbal2.js:529-530 th/hh routes, jpromob.js |
| OD:L2349 | 24/11 09:15Z | Thi riêng nhờ sủng ≤1/2 năm, 2 lần/đời; mỗi lần sinh 1 lần | LIVE | jbal2.js:544 sp.sung every:24 life:2 |
| OD:L2350 | 24/11 09:20Z | Kỳ sắc phong theo lễ; cảnh chia cung theo thiện cảm | LIVE | j8.js:503, jselxsc.js:182 |
| OD:L2351 | 24/11 09:25Z | Dò hỏi ma ma về sở thích hoàng gia | LIVE | jbal2.js:834 (SELSCENE-5 ~09:25Z) |
| OD:L2352 | 24/11 09:30Z | Mỗi cô một hoạt cảnh: gọi tên phóng to, hương nang/ban hoa | LIVE | jselxsc.js:10 |
| OD:L2353 | 24/11 09:35Z | Làm 2 đường Thái hậu ân điển + Hoàng hậu đề cử | LIVE | jbal2.js:529-530, jpromob.js, jexam.js:75 |
| OD:L2354 | 24/11 09:40Z | Mua tin ma ma: bạc / lấy lòng / hỏi | LIVE | jbal2.js:834 (~09:40Z) |
| OD:L2355 | 24/11 09:45Z | Nhạc riêng cho mọi sự kiện/kết cục/lễ | LIVE (verify) | j11.js:51-55 KMUS groups; CDN tracks presence not proven |
| OD:L2357 | 24/11 09:50Z | Ân điển/đề cử 1 lần/đời; trượt = mất lượt | LIVE | jbal2.js:545 th:{life:1}, :531 hh once per life |
| OD:L2358 | 24/11 09:55Z | Nhạc cho hội thi và yến tiệc | LIVE (verify) | j11.js:55 KMUS_NEW contest, banquet |
| OD:L2359 | 24/11 10:00Z | Nhạc thị tẩm riêng | LIVE (verify) | j11.js:55 thitam, KMUS_CAT hoang-de-dem |
| OD:L2360 | 24/11 10:05Z | Chính truyện/việc nhờ có cảnh đối thoại | LIVE | jdlgs.js:1 (side lines), jdlgs.js:120 (main roads) |
| OD:L2362 | 24/11 10:10Z | Báo cáo tiến độ 8 AM + 8 PM mỗi ngày | NOT DONE | no recurring 08:00/20:00 America/New_York scheduled task exists (list_triggers 30/11: only MAIN hourly wakes); only ad-hoc morning reports |
| OD:L2363 | 24/11 10:15Z | Giờ của tôi = Atlanta (America/New_York) | RULE | process |
| OD:L2364 | 24/11 10:20Z | Không hiện khung trước hình sau; màn trắng + chữ loading | LIVE | jscrv.js:1 §97 kitScreenVeil, jbal.js:504 |
| OD:L2365 | 24/11 07:00Z real | Đại lễ: đủ Sủng+Danh thăng thẳng; phân biệt lễ năm/đại lễ | LIVE | jpromob.js:134, jbal2.js:543 |
| OD:L2367 | 24/11 07:20Z real | Gửi link để nhập API Cloudflare | ANSWERED | token saved on environment (MAIN 119) |
| OD:L2368 | 24/11 07:27Z real | Hình đến muộn → bóng xám thay chỗ | LIVE | j59.js:380 §59.1 stand-in |
| OD:L2369 | 24/11 07:32Z real | Ý tưởng vòng người cho màn đông người | SUPERSEDED by OD:L2406 | ring r2 rejected; areas OD:L2408 |
| OD:L2371 | 24/11 07:35Z real | Vòng người: làm sao thấy drama? | SUPERSEDED by OD:L2406 | — |
| OD:L2373 | 24/11 07:42Z real | Vòng người cho Dư đồ (Ngự hoa viên) | SUPERSEDED by OD:L2408 | areas map |
| OD:L2375 | 24/11 07:48Z real | Vòng người cho đồ vật/sự kiện; nghiên cứu animation | SUPERSEDED by OD:L2404 | motion report sent, picks 1/2/4 |
| OD:L2377 | 24/11 07:52Z real | Vòng tự xoay tới người muốn nói chuyện | SUPERSEDED by OD:L2406 | person ring rejected |
| OD:L2379 | 24/11 07:58Z real | Chủ tử và cung nữ không chung vòng; hỏi lén/trước mặt | LIVE | jkring.js:77, jsvt.js:106 |
| OD:L2381 | 24/11 08:05Z real | Vòng người mất cảm giác nhóm, kết nối | SUPERSEDED by OD:L2406 | — |
| OD:L2383 | 24/11 08:08Z real | Không nhắc nhở trước hành động của tôi | LIVE | jkiep.js:44, j82.js:463, j25.js:48 (scope OD:L2395) |
| OD:L2385 | 24/11 08:12Z real | Chủ tử khác nói chuyện với cung nữ mình → nghi ngờ, lòng tin | LIVE | jsvt.js:2, jbal2.js:2643 |
| OD:L2387 | 24/11 08:14Z real | Tài khoản rảnh chạy thêm robot; không ai ngồi không | RULE | process (Foreman F runners) |
| OD:L2389 | 24/11 08:20Z real | Vòng nhóm: xoay tới nhóm hiện thông tin | SUPERSEDED by OD:L2406 | — |
| OD:L2391 | 24/11 08:25Z real | Cách 3 (cảnh rộng) lo nhóm lơ lửng | SUPERSEDED by OD:L2408 | — |
| OD:L2393 | 24/11 08:30Z real | C vẽ xong thì giao việc khác | RULE | process (E70 moved to C) |
| OD:L2394 | 24/11 08:40Z real | Môi răng giữ nguyên; không hỏi về ảnh nhân vật; API AI | RULE | AI part → OD:L2396 |
| OD:L2396 | 24/11 08:50Z real | API cho AI (người kể AI) làm ngày mai | NOT DONE | no AI key/narrator code on main; E park audit 28/11: «#2 AI narrator needs sếp's API key + cost cap» (blocked, nobody asked her) |
| OD:L2397 | 24/11 08:55Z real | Bỏ chấm viền bầu dục của vòng | LIVE | jkring.js:12 |
| OD:L2398 | 24/11 09:00Z real | Thích cảm giác đông đủ người | RULE | design goal |
| OD:L2399 | 24/11 09:05Z real | Nền giữ sáng, chỉ làm mờ nhân vật | LIVE | jbal2.js:19, jkpick.js:164 kitDim |
| OD:L2400 | 24/11 09:10Z real | Tất cả hiện trong một màn; thiết kế + khuyến nghị | SUPERSEDED by OD:L2408 | — |
| OD:L2401 | 24/11 09:15Z real | Nút phải là khung nút kit, không hình tròn | LIVE (verify) | jkpick.js:1 (kitPick wood skin) |
| OD:L2402 | 24/11 14:50Z real | Gửi báo cáo animation thành file; mock phải đủ luật | ANSWERED | Bao_cao_hoat_canh.pdf sent; mock-complete = RULE |
| OD:L2404 | 24/11 15:15Z real | Chọn mẫu 1 Bàn bài, 2 Vòng bảo vật, 4 bay về túi | LIVE (verify) | jkhand.js:1, jkstage.js:2 (1); jkring-item.js:379 (2); (4) only jfx.js:349 «numbers fly to cells» — one-by-one slow fly not proven |
| OD:L2406 | 24/11 15:30Z real | Vòng người tệ; iPad 1 cảnh rộng; ≤3–4 nhóm/màn | LIVE (verify) | jkpick.js:1, j59.js:380; per-view split → OD:L2408 |
| OD:L2408 | 24/11 15:40Z real | Ngự hoa viên mở tầng 2 Dư đồ: các khu + số người | BRANCH review/nhv-areas-rv200 010ef82f PASSED-not-landed | RV-200 PASS 29/11 00:50Z; dropped from LC40 29/11 02:50Z (NHV transition test FAIL); no jnhv on main |
| OD:L2410 | 24/11 17:57Z real | Tải offline + nhạc phải chạy ngay khi mở | LIVE (verify) | j22.js:4, j94.js:18 «offline-fast», jload.js:434 |
| OD:L2411 | 24/11 18:05Z real | Lô lỗi trước chuyến bay (tài nghệ ô, âm chạm, ngày mới…) | LIVE (verify) | j79.js:1430 tiles; jsfx.js:8 tap; jdayq.js:1, jbal2.js:678; seal wrong-person / red strip / bigger reward not individually proven |
| OD:L2413 | 24/11 18:15Z real | Mục lục là khung to đủ các chương | LIVE | jkslide.js:19, jtabs.js:102 |
| OD:L2414 | 24/11 18:18Z real | Lật Tuần lục bị nháy nền đen | LIVE | j87.js:487 |
| OD:L2415 | 24/11 18:19Z real | Chip thông tin không bị cuộn mất | LIVE (verify) | FLIGHT-MUCLUC DONE (MAIN 125); no file:line found for the chip row |
| OD:L2416 | 24/11 21:50Z real | Việc nhờ: tab riêng cho «Hỏi han», khung người không cuộn | LIVE | j72.js:202, jtabs.js:177, jk4.js:1376 |
| OD:L2418 | 24/11 21:57Z real | Popup kết quả: mỗi thay đổi một dòng ngắn | LIVE | j63.js:305, :429, j72.js:203 |
| OD:L2420 | 24/11 21:58Z real | Tin báo: «Nghe nói:» + gạch đầu dòng, chip chỉ số | LIVE | j61.js:347, jnotice.js:174 |
| OD:L2422 | 24/11 22:00Z real | Dấu «Ta ở đây» luôn nằm trên cùng | LIVE | jmapc.js:41 |
| OD:L2424 | 24/11 22:02Z real | Khách không chen ngang mini-game; gương có mặt ngay; khách có mặt | LIVE | j82.js:118, :599, j24.js:36, jbal2.js:378 |
| OD:L2426 | 24/11 22:14Z real | Không nói «chưa quen biết», chỉ «một vị cung nữ» | LIVE | jnotice.js:67, jwhyn.js:64, jselxday.js:34 |
| OD:L2428 | 24/11 22:08Z real | Người tới tìm luôn có mặt + tên; lời báo theo phẩm vị | LIVE | jgreet.js:64, :67, :125, j87.js:423 |
| OD:L2430 | 25/11 01:42Z real | Sửa makeup mọi nhân vật đúng mắt/môi bằng công cụ canh | LIVE | jhd.js:14, :83 HD_ANCHOR (dev/art/mkfit) |
| OD:L2432 | 25/11 03:10Z | Makeup: không tăng sắc độ ở hình nhỏ | LIVE | jtoil.js:108 lod.boost:1 «NO size boost (25/11 ~05:33Z)», jlooks.js:66 big.boost:1 (final chain L2441→L2463) |
| OD:L2434 | 25/11 04:06Z | Nút «Sẵn sàng» mini-game không bấm được | LIVE (verify) | jfocus.js:144-149 kfoc-intro go button; review/sansang-music-fix landed (j11.js:38); MAIN_STATUS 29/11 07:58Z RV-202 real touch: ✓ opens intro OK |
| OD:L2435 | 25/11 04:10Z | Nhạc nền tự tắt giữa chừng | LIVE | j11.js:38 + j11.js:85 music watchdog (sansang-music-fix) |
| OD:L2436 | 25/11 04:12Z | Việc giao người khác làm: không mini-game | LIVE | jdf.js:13, jsgame.js:258, j9.js:109, jdfv.js:70 DELEGATE-NOMG |
| OD:L2438 | 25/11 04:14Z | Mini-game mở từ màn người đứng giữa không chơi được | LIVE (verify) | jfocus.js:149 intro button handler, jfocus.js:158 layer lets taps through; RV-202 29/11 PASS |
| OD:L2439 | 25/11 04:15Z | Tiếng bấm «tèo»; «Đã hiểu»/✕ Lời dặn không đóng | LIVE (verify) | (2) jfocus.js:158 «a frame must always be closable» ✕ dismisses kitTip; (1) tap sound = audio file swap, no code proof (MAIN 144 note OD:L2490 «tap sound LIVE»), j11.js:109 sfx-tap |
| OD:L2441 | 25/11 04:27Z | Boost giữ cho đẹp, bỏ cho vụng/diêm | SUPERSEDED by OD:L2458/L2463 | good looks boost later removed |
| OD:L2443 | 25/11 04:29Z | Vụng/diêm không boost, nhỏ hạ ~nửa | LIVE | jtoil.js:108 soft:{looks:["vung","diem"],min:{vung:.588,diem:.595}} (refined by L2451/L2453) |
| OD:L2445 | 25/11 05:10Z | Robot bấm từng nút, bấm như người thật | RULE | standing robot rule; button-crawl fixes LIVE j3.js:58, jfx.js:309 |
| OD:L2447 | 25/11 05:15Z | Một kiếp = tới chết, không cap 45 phút | RULE | robot process rule |
| OD:L2449 | 25/11 05:20Z | Robot không được chọn đường thoát | RULE | robot process rule |
| OD:L2451 | 25/11 05:30Z | Vụng/diêm hình to giảm, diêm nhỏ tăng | LIVE | jtoil.js:108 big.vung lighter, «owner 25/11 ~05:42Z» |
| OD:L2453 | 25/11 05:42Z | Diêm dúa hình to giữ nguyên | LIVE | jtoil.js:108 «diem big faces unchanged (big.diem 1)» |
| OD:L2454 | 25/11 05:45Z | Kiểm lại kiếp robot sai luật, chạy lại | RULE (verify) | process order; reports/ROBOT_PLAYER_REVIEW.md (handover) marks INVALID lives; rerun completeness not proven |
| OD:L2456 | 25/11 05:50Z | Robot tự review trải nghiệm như game reviewer | RULE | standing order; merged report dev/handover/reports/ROBOT_PLAYER_REVIEW.md (29/11, 395 life reviews) |
| OD:L2458 | 25/11 05:33Z | Đẹp/các look khác: hình nhỏ = hình lớn | LIVE | jtoil.js:108 lod.boost:1, jlooks.js:66 boost:1 «owner 25/11 ~05:33Z» |
| OD:L2460 | 25/11 05:45Z | Tâm trạng+tính cách → bộc phát bắt buộc chọn | LIVE | jemoact.js:21/48/92 TEMPER-OUTBURST forced ~4 options, jtperc.js:2, jfeel.js:103 |
| OD:L2462 | 25/11 05:55Z | Gửi mẫu makeup 0.3/0.4/0.5 | SUPERSEDED by OD:L2463 | sheets sent, she picked ×1.0 |
| OD:L2463 | 25/11 06:50Z | Chốt: giữ 1.0, không boost | LIVE | jtoil.js:108 lod.boost:1 |
| OD:L2464 | 25/11 06:55Z | Không phải việc gì cũng có ma ma xuất hiện | LIVE | jpdlg.js:14 person only when she really announces |
| OD:L2466 | 25/11 07:00Z | Hình focus = đúng size hình trên sân khấu | LIVE | jfocus.js:61 «focus figure is the STAGE figure copied 1:1» |
| OD:L2468 | 25/11 07:05Z | (FB post) kết «du ngoạn thiên hạ» làm ý tưởng | SUPERSEDED by OD:L2481/L2484 | owner feature freeze, PARKING_LOT #14 (parked, not built) |
| OD:L2469 | 25/11 07:10Z | Robot chơi trùng sinh học cốt truyện/ending | BRANCH review/trungsinh-story abc229b2 | dev/research/TRUNGSINH_STORY.md + life-01..20 on branch; not on handover/main; CLAIMS.md:248 DONE |
| OD:L2471 | 25/11 07:15Z | Kiếp có thể kết bằng khép chuyện, không cần chết | LIVE (verify) | j32.js:36 non-death endings (an hưởng / nhường ngôi / còn sống…), jreignend.js:2 abdication, j99succ.js:141; the FB-style abdicate+travel ending parked #14 |
| OD:L2473 | 25/11 07:20Z | Thợ trùng sinh chơi ≥20 kiếp | BRANCH review/trungsinh-story abc229b2 | life-01..life-20.md; CLAIMS.md:242-248 DONE |
| OD:L2474 | 25/11 07:30Z | Nhân vật kỳ ngộ đặc biệt (mặt chủ, 16/26/36) | SUPERSEDED by OD:L2484 | owner parked (PARKING_LOT #15); no code on main |
| OD:L2476 | 25/11 07:35Z | Game kia chết nhanh — đo tỉ lệ chết | BRANCH review/trungsinh-story abc229b2 | TRUNGSINH_STORY.md §summary: 13/20 deaths, childbirth table |
| OD:L2478 | 25/11 07:40Z | Đặt tên cổ ngữ («Một kiếp phù sinh») | LIVE | jend.js:27 ENDING NAMES (CO-NGU-TITLES) |
| OD:L2480 | 25/11 07:45Z | Tuổi nhân vật kỳ ngộ 16/26/max 36 | SUPERSEDED by OD:L2484 | part of parked L2474 |
| OD:L2481 | 25/11 07:55Z | Ngừng tính năng mới tới khi đi vacation về | RULE | freeze ruling |
| OD:L2482 | 25/11 08:00Z | Robot chơi qua đêm, sáng báo cáo gộp | BRANCH (verify) | trungsinh report on review/trungsinh-story abc229b2; our-robot merge only 29/11 (ROBOT_PLAYER_REVIEW.md says «never written» before); delivery to owner unproven |
| OD:L2483 | 25/11 08:05Z | Bộc phát theo tính cách phải làm | LIVE | jtperc.js:3/23 reason gate, j95.js:82 |
| OD:L2484 | 25/11 08:10Z | Đã làm thì làm tiếp, mới thì để dành | RULE | clarifies freeze |
| OD:L2485 | 25/11 15:12Z | Màn chọn lựa kiểu animation/thẻ bài | LIVE | jkhand.js:1 kitHand «Bàn bài» |
| OD:L2487 | 25/11 16:00Z | Sửa gấp lỗi hệ thống trước chuyến bay | RULE | flight-day priority |
| OD:L2488 | 25/11 15:50Z | 6 tiếng nữa lên máy bay | RULE | deadline |
| OD:L2489 | 25/11 15:55Z | Tài khoản MAIN tự sửa lỗi, không qua quản đốc | RULE | flight-day ruling |
| OD:L2490 | 25/11 18:45Z | Âm thanh lên chưa? hình cũ còn giữ? | ANSWERED | MAIN 144/145 answer in OD note |
| OD:L2491 | 25/11 18:52Z | Nhạc riêng từng sự kiện chưa làm | LIVE | j11.js:53-56 KMUS_NEW event/festival tracks from CDN |
| OD:L2492 | 25/11 21:50Z | Bỏ khung, chỉ hình nhân vật + thông tin + thẻ bài | LIVE | jkstage.js:3/13/21 frameless stage, jkhand.js:25 |
| OD:L2494 | 25/11 21:55Z | Lá bài: nút ✓ xanh / ✕ để xác nhận | LIVE | jkhand.js:78 green ✓ inside enlarged card (✕ detail verify) |
| OD:L2496 | 25/11 22:00Z | Khung sự kiện đối thoại + thẻ gỗ; báo vòng người/NHV | LIVE (verify) | jkstage.js:184 §102.2 dialogue on stage; ring LIVE jbal2.js:21 RING-BUILD, jkring.js:169; NHV part → see L2498 |
| OD:L2498 | 25/11 22:05Z | Giao thợ khác làm đầy đủ Ngự hoa viên + video | BRANCH review/nhv-areas-rv200 010ef82f PASSED-not-landed | RV-200 PASS (MAIN_STATUS 29/11 00:50Z) then dropped from bundle N 02:50Z (NHV transition test FAIL 1082/1144); jnhv.js absent on main |
| OD:L2500 | 25/11 22:35Z | Không xé việc nhỏ cho có việc | RULE | process |
| OD:L2502 | 25/11 22:40Z | Danh sách ĐƯỢC rối; dấu cảm xúc trên màn chọn | LIVE | j63.js:102 GAIN LIST, jkc.js:96, jemoseal.js:44 |
| OD:L2504 | 25/11 22:45Z | Ngoài cung không dùng chữ cung nhân/chí tôn | LIVE | jroad8.js:38 PLACE WORDS, jgrey.js:43 «tạm» never covers |
| OD:L2506 | 25/11 22:48Z | Ngoài cung không có cung nữ báo tin | LIVE | jroad8.js:65 PLACE GATE |
| OD:L2508 | 25/11 22:52Z | Dư đồ full màn; phủ có bóng người; người cũ vào cung | LIVE (verify) | jkc.js:658, jmapc.js:18, jkcg.js:46, jkc.js:682 carry-over (each link not checked) |
| OD:L2510 | 25/11 22:56Z | Giao tình lẫn thẻ người Bà mối | SUPERSEDED by OD:L2512 | people tab rule |
| OD:L2512 | 25/11 23:00Z | Mọi thông tin người → tab người riêng | LIVE | jkc3.js:58, jplink.js:1, jpma.js:431 |
| OD:L2514 | 25/11 23:05Z | 8 cuộn chỉ cùng màu đỏ | LIVE | jcraft.js:36, jcraft_theu.js:53 mg-color |
| OD:L2516 | 25/11 23:08Z | Sự kiện phi tần cầu kiến khi còn ở nhà | LIVE | jroad8.js:65 place gate |
| OD:L2518 | 25/11 23:10Z | Ở nhà không nhận tin cung tự động | LIVE | jroad8.js:91, jnotice.js:211, jnsieve.js:109 |
| OD:L2520 | 25/11 23:15Z | Cổng cung vẽ bằng code → vẽ Magnific | LIVE (verify) | j93.js:139 «NOTHING IS DRAWN IN CODE», jmapz.js:26; CDN art presence not checked |
| OD:L2522 | 25/11 23:20Z | Trang điểm mất bộ màu chọn theo cụm | LIVE | jration.js:41/132 whole sets, jallot.js:74 |
| OD:L2524 | 25/11 23:24Z | Gương trống nhảy kết quả; ảnh mờ | LIVE | jtoil.js:507 never plays for her, jtoil.js:1241 no zoom past pixels, jtoil.js:444 |
| OD:L2526 | 25/11 23:27Z | Cột phải iPad quá to | LIVE | jk3.js:207 KIT 56.30 side column scales |
| OD:L2528 | 25/11 23:30Z | iPad không có tiếng | LIVE | j11.js:10 review/audio-ipad |
| OD:L2530 | 25/11 23:33Z | Cấm túc vẫn ở Đức Thọ; HH đến trùng; không báo trước | LIVE | jplrule.js:1, jstagehere.js:27, jaccw.js:2, j30.js:15 |
| OD:L2532 | 25/11 23:36Z | Tin báo chữ lặp tùm lum | LIVE | jnotice.js:70, jaudit.js:376, j78.js:54, jopic.js:313 |
| OD:L2534 | 25/11 23:40Z | Dư đồ cấm túc toàn xám, không biết nhà | LIVE | jplrule.js:56, jkmapban.js:1 |
| OD:L2536 | 25/11 23:45Z | Dư đồ quá nhiều chữ, gom khu | LIVE | jmapz.js:2/14/37 zones |
| OD:L2538 | 25/11 23:48Z | Tài nghệ: dòng bậc đè nhau, bấm không ra | LIVE | j79.js:1379 tainghe-info |
| OD:L2540 | 25/11 23:52Z | Tiến bộ 2/100 quá chậm — cân bằng lại | LIVE (verify) | jbal2.js:723 review/balance-pace (whole measured pass not checked) |
| OD:L2542 | 25/11 23:54Z | «Tin chờ người sai đi» lặp tên | LIVE | jptime.js:72 |
| OD:L2544 | 26/11 01:25Z | Hạng nhất → thị tẩm; giáng 2 bậc vô cớ; quá nhiều sự kiện; y phục; Hướng dẫn 0đ; Ngôn lag; gộp tính năng | LIVE | jctn.js:1, jbal2.js:2740 (1); jpun.js:1, jbal2.js:2579 (2); jevc.js:1, jbalsp.js:1 (3); jtoil.js:394 (4); j82.js:477/666 (5); jdfg.js:19 (7); act-merge jactj4.js:1 (8) |
| OD:L2546 | 26/11 03:40Z | Một tính năng = một nút; dialog mở sau ✕ | LIVE | jactj4.js:1 ACT-MERGE J4 doors, j83.js:277, jdayq.js:108 DIALOG-ORDER |
| OD:L2548 | 26/11 03:45Z | Gộp nút nhưng giữ hệ quả; bằng chứng → tố theo loại | LIVE (verify) | jact2.js:75 ACT-MERGE J3, jagharm.js:41; evidence/charge via charge-trinh-punish (jpun.js:1) |
| OD:L2550 | 26/11 03:50Z | Hành sự ≤20–25 nút; hãm hại nhẹ/vừa/nặng | LIVE (verify) | jact2.js:75 J3 merge (H1–H16), jdfv.js:70 tiers |
| OD:L2552 | 26/11 03:55Z | ≤16 việc; hiện thay đổi + tổng «+8 (42)» | LIVE | j63.js:268 PERSON NUMBER + NEW TOTAL |
| OD:L2554 | 26/11 04:15Z | Trang điểm theo tài năng; học nhanh; bằng chứng riêng từng tội | LIVE (verify) | jtoil.js:86 Dung joins mirror hand (mg-trim), j79.js:696 Học nhanh, j5.js:14; D4 evidence-per-charge in charge-trinh-punish (jpun.js:1) |
| OD:L2556 | 26/11 04:20Z | Điểm lên quá nhanh (1 năm full 100) | LIVE | jstatpace.js:1, jbalky.js:12 |
| OD:L2558 | 26/11 04:25Z | Nút về phòng thật; biết cung mình; thú cưng | LIVE | jplrule.js:65 THE WAY HOME, jk3.js:392/398, jk4.js:130, j79.js:698 «Chăm nhanh» |
| OD:L2560 | 26/11 04:30Z | Cho phép đưa lên live bản qua kiểm | RULE | standing permission |
| OD:L2562 | 26/11 04:32 | «Q5 A» balance-pace A + promo-root forgetSafe | LIVE | j14.js:14 forgetSafe; j42.js:459 |
| OD:L2563 | 26/11 04:40 | Tin trong cung chỉ báo tin liên quan tôi; nết mở | LIVE | jbal2.js:2448 NEWS SIEVE; jnsieve.js:93 monthly summary; j28.js:128 NẾT OPEN; j8.js:9 rank respect |
| OD:L2565 | 26/11 05:05 | Tin báo vẫn báo «ai mưu hại ai»; Sổ ghi đầy đủ | LIVE | jnsieve.js:102 harem record in Sổ ghi + big harm |
| OD:L2567 | 26/11 05:10 | Giữ trò cơ may; bỏ tát/né; nút «Tự tay điểm trang» | LIVE | jdfv.js:70 (slap family cut); jtoil.js:186/417; j79.js:696 |
| OD:L2569 | 26/11 05:15 | D4 A: chứng cứ theo từng tội | LIVE | jcharge.js:1; jbal2.js:2583/2591 |
| OD:L2571 | 26/11 05:20 | Hỏi: phẩm thấp tìm chứng cứ người cao dễ hơn? | SUPERSEDED by OD:L2575 | rank-gap rec replaced by Tâm cơ rule |
| OD:L2573 | 26/11 05:25 | Dò theo tâm cơ chứ không theo bậc | SUPERSEDED by OD:L2575 | (Tâm cơ kept, master's not servant's) |
| OD:L2575 | 26/11 05:35 | Chỉ sai người dò; tâm cơ chủ quyết định | LIVE | jcharge.js:102 find odds; jbal2.js:2587/2615 tcStep:20 tcCap:2 |
| OD:L2577 | 26/11 05:20 | «Sửa gấp những lỗi tôi nói hôm nay» | RULE | priority order (jobs audited in own rows) |
| OD:L2578 | 26/11 05:45 | Chăm thú/tưới cây giữ; thêm Chăm nhanh, Giao người chăm | LIVE | j79.js:698; jpetcare.js:91/180; jshelf.js:385/406 |
| OD:L2580 | 26/11 05:50 | Điểm trang: bấm áo không mặc vào được | LIVE | jtoil.js:380/391 (E95 Cài/Mặc/Đeo/Tháo on tap); test dev/test/mghelp-back.js on main |
| OD:L2581 | 26/11 05:55 | 3 lỗi nhẹ OK; MAIN khuyến nghị thì tự làm | LIVE | j2.js:187, j92.js:295, jagacts2.js:84 (NHẸ); standing rule = RULE |
| OD:L2584 | 26/11 06:50 | Phải tự khuyến nghị mở rộng, không chỉ sửa đúng chữ | RULE | applied recs LIVE: j63.js:409 ONE SIEVE; jbal2.js:2630 noise budget |
| OD:L2586 | 26/11 07:05 | Dư đồ gộp khu, tầng 2 hiện chi tiết | LIVE | jmapz.js:43; jkmapban.js:12 |
| OD:L2588 | 26/11 07:25 | Gộp nút hành sự + mọi nút hành động; báo cáo | LIVE | jact2.js:75 ACT-MERGE J3; jdf.js:92 J2; jactj4.js:2 |
| OD:L2590 | 26/11 07:32 | Chỉ gộp trùng thật; cái cần riêng để riêng | LIVE | jdoor5.js:2; jactj4.js:2 |
| OD:L2593 | 26/11 08:00 | Tài nghệ đòi 100 điểm mỗi lần học 2, sửa chưa? | ANSWERED | MAIN 154: LIVE balance-pace (BAL.art.gain); j23.js:25 |
| OD:L2594 | 26/11 08:05 | Chỉ một: bậc hoặc tiến bộ (trong bậc) | LIVE (verify) | jbalcore.js:24/29 «phần inside the bậc»; jtds.js:149 |
| OD:L2597 | 26/11 08:08 | «A»: gộp thẻ khuê các trong J5 | LIVE | jact2.js:83 (khuê các decks act-merge J5); jdoor.js:121 |
| OD:L2599 | 26/11 08:25 | Cách giảm oán / điểm ghét tăng chót vót | LIVE | j79.js:303 «Cách giảm» row; j28.js:53 pace-all B; jmend.js:1; j1.js:227 |
| OD:L2601 | 26/11 08:30 | Nói xấu khi thị tẩm: không biết thành công không | LIVE | j63.js:365 kitAim; jne.js:93 OB-VERDICT |
| OD:L2605 | 26/11 14:00 | Khắc cuối nơi sắp đóng cửa phải hiện chip | LIVE | jstagehere.js:11 PLACE-CLOSE; jbal.js:62; jnotice.js:151 |
| OD:L2607 | 26/11 17:55 | Giữ hết dòng Tốn/Được kể cả «không» | LIVE | j15.js:26 KK56 kitTonRow; jopic.js:315 |
| OD:L2609 | 26/11 18:05 | Dư đồ không biết nơi mua đồ; link nhiệm vụ | LIVE | jglink.js:2; jopic.js:590 goal link; j61.js:99 |
| OD:L2611 | 26/11 18:15 | Người tới tìm: bấm chọn phải thấy kết quả ngay | LIVE | jverdict.js:139 RESULT FIRST |
| OD:L2613 | 26/11 18:25 | Xuất giá/đi tu/tự vẫn: không chữ cơ hội giả | LIVE | jk2b.js:357/360 ODDS WORD RULE + «Cẩn thận khi lựa chọn»; jopic.js:542 |
| OD:L2615 | 26/11 18:35 | Icon nơi trên Dư đồ to bằng dấu Ta, trên tên | LIVE | jact.js:118 KIT §78 ONE SIZE |
| OD:L2617 | 26/11 18:45 | Màn mờ theo buổi (sáng/trưa/chiều/tối) | LIVE | jkitsel.js:19 KIT §24b BUỔI VEIL |
| OD:L2619 | 26/11 18:20 | Danh hiệu cân lại (5/10/15/20 chỉ là ví dụ) | LIVE | jbal2.js:896 TITLE-BAL; jdh.js:39; jkcg.js:145 |
| OD:L2621 | 26/11 18:50 | 8 điểm: duyệt video, hoa điền, ô đeo, xa xỉ, lột đồ, chữ +/++ | LIVE | (1) look gate = RULE; (2) jhd.js:179/201; (3) j8.js:308, jinv.js:220; (4) jlux.js:17/192; (5) jearn.js:17, jil.js:278 (rarity part superseded by L2629); (6) jeitem.js:29 wait 2 khắc + Danh; (7) j19.js:19, jbal.js:16; (8) jbal2.js:896 |
| OD:L2629 | 26/11 18:40 | Lột đồ phải có người làm; đồ nằm rương người đó | LIVE (verify) | jbal.js:26 DRESS-FIX enemy choice + act «Thuê người giật y phục» jbal.js:28; jil.js:278 real holder; oán fade jbal.js:413, j28.js:68 |
| OD:L2631 | 26/11 18:55 | Vòng người xoay như vòng bảo vật, người sau tối | LIVE | jkring.js:1/2; jbal2.js:21 |
| OD:L2633 | 26/11 19:00 | Kit animation mới thay mọi khung cũ cùng loại | LIVE (verify) | jkhand.js:10; jfocus.js:91; jkpcard.js:1 (whole-game replacement extent not proven) |
| OD:L2635 | 26/11 19:05 | 2 chứng cứ là lãnh cung? tội nặng nhẹ phân định | LIVE | jbal2.js:2582 BAL.pun PUNISH-TIER; tiers later overwritten by L2641/L2649 |
| OD:L2637 | 26/11 19:10 | Game chậm quá, robot 8–9h chưa có kết | LIVE (verify) | jbal2.js:42 PACE-SPEED; jbalsp.js:22; jpromo.js:25 |
| OD:L2639 | 26/11 19:15 | Phụ tuyến quá nhiều, giới hạn theo phẩm, ngắn | LIVE | jsideq.js:1 SIDEQ-TRIM; jbal2.js:2674 |
| OD:L2641 | 26/11 19:50 | Mức tội như nhau mọi phẩm; tội quyết định | LIVE | j14.js:4; j22.js:27; jcharge.js:167 |
| OD:L2643 | 26/11 20:15 | «Chọn cách B cho hậu cung» (person panel) | SUPERSEDED by OD:L2710 | jkpp.js:1 (canon overwrite of option B) |
| OD:L2645 | 26/11 20:27 | Người trong vòng phải đúng size khung ban đầu | LIVE | jkring.js:95 |
| OD:L2647 | 26/11 20:30 | Vòng người che nút; iPad mất đầu | LIVE | jkring.js:189 RING-BUILD-4 geometry |
| OD:L2649 | 26/11 20:35 | Vừa = hạ bậc; nặng = hạ bậc + lãnh cung | LIVE | j14.js:4; j8.js:122/125; jpun.js |
| OD:L2651 | 26/11 20:40 | Số chứng cứ tăng theo bậc; phản tọa OK | LIVE | jbal2.js:2709 BAL.charge.rkPlus; jcharge.js:167/227 PHẢN TỌA |
| OD:L2653 | 26/11 20:45 | Chọn thẻ: lật thẻ hiện thông tin | SUPERSEDED by OD:L2700 | «Ok bỏ lật» → jkhand.js:72 NO FLIP |
| OD:L2656 | 26/11 20:55 | Tuổi đời tính thế nào cho hợp lý | SUPERSEDED by OD:L2664 | emperor curve → reign-end (jbal2.js:202); age-40 end removed by L2666/L2670 |
| OD:L2658 | 26/11 21:00 | Chứng cứ bao nhiêu là đủ; tái phạm OK | LIVE | jbal2.js:2709; jcharge.js:159 tái phạm |
| OD:L2661 | 26/11 21:10 | Nhân chứng và chứng cứ tách riêng | LIVE | jcharge.js:45; jbal2.js:2710 |
| OD:L2663 | 26/11 21:20 | Làm theo khuyến nghị hoàng thượng (hết triều) | LIVE | jreignend.js:1; jbal2.js:202/218 |
| OD:L2665 | 26/11 21:30 | Đời tôi chỉ kết thúc khi hoàng thượng quyết | LIVE | j3.js:228 |
| OD:L2668 | 26/11 21:40 | Nhân chứng chỉ cần cho nặng và tử tội | LIVE | jbal2.js:2716 wit need {nhe:0,vua:0,nang:1,tu:2} |
| OD:L2670 | 26/11 21:40 | Giữ bệnh, độc, ám sát | LIVE | jreignend.js:5; j3.js:228 |
| OD:L2671 | 26/11 21:45 | Sao >10 lá rồi chia trang? tối đa 7, bỏ chia trang | SUPERSEDED by OD:L2683 | (no-paging part kept, LIVE jkhand.js:9) |
| OD:L2673 | 26/11 21:41 | Cột thẻ gỗ một chỗ cố định | LIVE | jkpick.js:42 PLAQUE POST; jkpick.js:148; jdayq.js:298 |
| OD:L2675 | 26/11 21:45 | Người xa nhỏ, gần to (3 size) | LIVE | jbal2.js:26 kring 3 sizes; jkring.js:112 |
| OD:L2677 | 26/11 21:55 | Nút chọn chỉ Danh+/++/+++; số chỉ ở khung kết quả | LIVE | jbal.js:19 MARKS; jk2b.js:269 |
| OD:L2679 | 26/11 22:07 | Khung kết quả trống; bỏ hình nhân vật ở sự kiện | LIVE | jk2b.js:665 §7.4c; jkstage.js:107 §102.7 |
| OD:L2681 | 26/11 22:40 | Lên bậc phải đợi đại lễ? → giữ sắc phong theo lễ | ANSWERED | final ~22:45Z: no change |
| OD:L2683 | 26/11 22:43 | Không bắt buộc max 7; dẹp lá «Thôi» | LIVE | jkhand.js:9 KIT_HAND max:10; j3.js:89 THOI-CARDS |
| OD:L2685 | 26/11 22:58 | Hàng trên hiện «Sắc phong 5/32 tuần» | LIVE | jhudsp.js:21; jk4.js:30 kitHudSlot |
| OD:L2687 | 26/11 23:00 | Reset chỉ số mỗi tháng theo mặt bằng % | SUPERSEDED by OD:L2689 | monthly rescale dropped → jbalsp.js:29 growth curve |
| OD:L2690 | 26/11 23:35 | Kết hợp: mỗi lần lên phẩm điều chỉnh 6 chỉ số | SUPERSEDED by OD:L2696 | promo-adjust dropped; soft ceiling jbalsp.js:36 |
| OD:L2692 | 26/11 23:45 | Chỉ số lên như nhau hay mỗi kiểu, có trần? | ANSWERED | MAIN answered from BAL jbalsp.js |
| OD:L2693 | 26/11 23:47 | Chỉ số nào có trần, nào giảm mỗi tháng | LIVE | jbalsp.js:40 fade; jstatpace.js:61; j3.js:199 |
| OD:L2695 | 26/11 23:52 | Chưa ưng 6 chỉ số; 3 ok 1 ok → soft ceiling (OK) | LIVE | jbalsp.js:36; jstatpace.js:18/73 |
| OD:L2698 | 26/11 23:55 | Nghiên cứu Game of Dice; bỏ lật | LIVE | jkhand.js:3/72 «THẺ PHÓNG TO» NO FLIP |
| OD:L2701 | 26/11 23:58 | Có cần tôi duyệt gì không, nhiều quá | ANSWERED | MAIN: nothing waits; message rule = RULE |
| OD:L2702 | 27/11 00:05 | Hàng chọn người Hậu cung để hình tròn | LIVE | jkpp.js:154 KIT §6.4c ROUND PICKER AVATAR |
| OD:L2703 | 27/11 00:10 | Bằng chứng/nhân chứng có thật hay chỉ con số? | ANSWERED | + REAL-PROOF LIVE j78.js:74; jcharge.js:46; jbal2.js:2716 |
| OD:L2705 | 27/11 00:13 | Sợ tách nhiều tầng chi tiết quá rối | LIVE | jcharge.js:86 REAL-PROOF-2 count only |
| OD:L2706 | 27/11 00:15 | Việc xấu: chỉ một dòng có bị lộ không | LIVE | jcover.js:8 «Ẩn lộ» line; jbal2.js:2717 |
| OD:L2707 | 27/11 00:24 | Thêm «Xóa dấu vết» theo tâm cơ; thủ tiêu nhân chứng | LIVE | jcover.js:10; jbal2.js:2720 |
| OD:L2708 | 27/11 00:26 | Ít hành động tranh sủng với hoàng thượng ban ngày | NOT DONE (part) | (a) 6 Emperor moves LIVE jamove.js:9, j2.js:214; (b) EMP-DAY plan reports/emperor-favour-plan.md @f868ff7b (day schedule BAL.empSched, place-bound moves, NPC parity) «waits sếp» → build «EMP-DAY-B» never opened: BAL.empSched 0 hits on main, no review branch, no claim after 27/11 03:15Z |
| OD:L2709 | 27/11 00:28 | Nhân chứng mua chuộc/bịt miệng, không chịu mới thủ tiêu | SUPERSEDED by OD:L2719 | 3-tier order; LIVE jcover.js:121 |
| OD:L2710 | 27/11 00:32 | Tab Hậu cung nhiều nút; chỉ xem thông tin | LIVE | jkpp.js:1 §6.4b info-only; jamove.js:2; jaccr.js:8 |
| OD:L2712 | 27/11 00:36 | Mua chuộc/thủ tiêu chia mức nhẹ vừa nặng | SUPERSEDED by OD:L2719 | levels reordered; LIVE jcover.js:121 |
| OD:L2714 | 27/11 00:38 | Không nhận bạc sao vẫn mất bạc? | LIVE | jbal2.js:2722 «paid ONLY on acceptance»; jcover.js:14 |
| OD:L2715 | 27/11 00:42 | Khung hậu cung chỉ 1–2 option chung (Tìm gặp) | LIVE | jaccr.js:2 (2 buttons Tìm gặp · Ghé cung); jamove.js:2 |
| OD:L2717 | 27/11 00:46 | Coi lại toàn game: lựa chọn chia nhẹ vừa nặng | LIVE (verify) | j70.js:307; j68c.js:8; j75.js:109 E-TIER-B13; jbac.js:40 E-TIER-B14 (29 code hits; full tier-audit.md coverage not proven) |
| OD:L2719 | 27/11 00:50 | Đe dọa = nhẹ, mua chuộc = vừa, thủ tiêu = nặng | LIVE | jcover.js:121 COVN {nhe:"Đe dọa bịt miệng",vua:"Mua chuộc nhân chứng",nang:"Thủ tiêu nhân chứng"} |
| OD:L2721 | 27/11 00:54Z | gộp hành động tranh sủng na ná (cầm kỳ thi họa) thành 1 nút | LIVE | jamove.js:4,9 (6 moves Hiến nghệ/Dâng lễ vật/Hầu chuyện/Chặn ngự giá/Xin ân điển/Đút lót) |
| OD:L2723 | 27/11 00:57Z | thủ tiêu: chỉnh Đức/Danh hợp lý (Danh chỉ khi lộ) | LIVE | jcover.js:4,16 (Đức every deed by tier, Danh on exposure); jbal2.js:2717 |
| OD:L2725 | 27/11 01:00Z | nút chung, kết quả nêu lý do cụ thể thật | LIVE (verify) | jamove.js:4 (~01:00Z specific true result); j8.js:406 |
| OD:L2727 | 27/11 01:03Z | hỏi: nút gộp tỉ lệ chung, bốc lý do chi tiết? | ANSWERED | MAIN rec L2728 (odds word before tap, best fit); built j71.js:394, j8.js:406 |
| OD:L2729 | 27/11 01:05Z | OK làm như khuyến nghị (merged-button model) | LIVE | j8.js:406, j71.js:394, jamove.js:4 |
| OD:L2730 | 27/11 01:07Z | hỏi đã gộp nút đúng kiểu chưa → đổi mọi door sang one-tap | LIVE | jone.js:4 (door conversion «convert EVERY door … Ok sửa hết đi») |
| OD:L2731 | 27/11 01:09Z | Ok sửa hết đi (door one-tap toàn game) | LIVE | jone.js:4 |
| OD:L2732 | 27/11 01:12Z | hãm hại: kết quả ngẫu nhiên trong bậc, nặng chỉ khi chọn nặng | LIVE (verify) | jone.js:4-5 (quẹt mực / tạt trà / rạch mặt tier-bounded) |
| OD:L2734 | 27/11 01:14Z | NPC + co-op cũng giống vậy | LIVE (verify) | jone.js:4 (same one-tap model; NPC parity not separately proven) |
| OD:L2735 | 27/11 01:12Z | nút cần chọn mục tiêu (dò la ai) vẫn giữ danh sách | LIVE | jone.js:34 KEEP-CHOICE |
| OD:L2737 | 27/11 01:35Z | hỏi «bộ khung chọn thẻ» là gì; Chọn dưới thẻ | SUPERSEDED by OD:L2766 | Chọn bar → chip (L2765) → ✓ tick (L2766) |
| OD:L2738 | 27/11 01:40Z | bảng thẻ gỗ lệch phong cách → đổi màu/kiểu | LIVE | jkpick.js:2 («thẻ lụa» silk plaque face) |
| OD:L2740 | 27/11 01:50Z | ý tưởng bộ bài hành động mỗi tháng (xin khuyến nghị) | SUPERSEDED by OD:L2755 | → Cơ duyên (L2742) → Phúc duyên deck (L2744-L2763) |
| OD:L2742 | 27/11 01:55Z | Ok: Cơ duyên 3–5 lá/ngày | SUPERSEDED by OD:L2743 | canon overwrite L2744 |
| OD:L2743 | 27/11 02:00Z | lá cơ duyên hiếm, theo tháng, lá cứu mạng | SUPERSEDED by OD:L2745 | L2746 own-deck overwrite |
| OD:L2745 | 27/11 02:10Z | bộ bài tự kiếm (ban thưởng/mua), xáo mỗi tháng | NOT DONE | plan only: handover reports/phucduyen-plan.md (E-PHUCDUYEN-PLAN, CLAIMS:601 DONE plan); no deck on main (no Kho bài/Hộ mệnh/Miễn tử kim bài), no review branch |
| OD:L2747 | 27/11 02:15Z | lá Công/Thủ/hộ mệnh, cấp bậc mạnh yếu | NOT DONE | same: plan only, nothing on main/review |
| OD:L2749 | 27/11 02:20Z | bộ bài khởi đầu riêng mỗi thân phận | NOT DONE | same (GE_CAT has no deck) |
| OD:L2751 | 27/11 02:25Z | Kho bài icon trái sân khấu, mang 10, rút 3 mỗi 3 tháng, trade | NOT DONE | same; no Kho bài on main |
| OD:L2753 | 27/11 02:30Z | lá đã dùng không mất, quay lại bộ bài | NOT DONE | refined by L2756; part of unbuilt deck |
| OD:L2755 | 27/11 02:32Z | Ok làm vậy đi (toàn bộ hệ Phúc duyên) | NOT DONE | Foreman E plan only (FOREMAN_E_STATUS:164-169); build gate (ACT-MOVE+DOOR-ONETAP live) already met, nobody building |
| OD:L2756 | 27/11 02:35Z | lá ân tình / miễn tử dùng 1 lần thì mất | NOT DONE | part of unbuilt deck |
| OD:L2758 | 27/11 02:40Z | phân biệt nút hành động vs đặc quyền (lá bài) | RULE | canon: a card never replaces an action (no card-acts on main; action buttons stay) |
| OD:L2760 | 27/11 02:45Z | khuyến nghị lá bài hành động hiếm; MAIN phải tự khuyến nghị | NOT DONE | lesson = RULE; rare card-acts list (10–15) never built/picked; no review branch |
| OD:L2763 | 27/11 02:47Z | Ok làm (card-acts + Phúc duyên 2 phase) | NOT DONE | phase 1 plan only |
| OD:L2764 | 27/11 02:50Z | PACE-SPEED: chậm Tâm cơ; Danh/Đức lên cao | LIVE (verify) | jbalsp.js:32 tamco k:.4; (2) robot re-check of Danh/Đức high bands not proven |
| OD:L2765 | 27/11 03:17Z | nút Chọn dưới thẻ kỳ, choáng chỗ | SUPERSEDED by OD:L2766 | jkpick.js:97 (chip v2), then tick |
| OD:L2766 | 27/11 04:00Z | dấu tick xanh góc trên phải | LIVE | jkhand.js:139,266; jkpick.js:116 (✓ kpk-gob) |
| OD:L2767 | 27/11 04:08Z | cung nữ chết có báo lý do? bị thủ tiêu báo gì | LIVE | jcover.js:100,107 |
| OD:L2768 | 27/11 04:10Z | Ok (death notice) | LIVE | jcover.js:107 |
| OD:L2769 | 27/11 04:16Z | tai mắt: chủ chỉ oán khi biết | LIVE | jagknow.js:346; jbal2.js:1761; jbalky.js:46 |
| OD:L2770 | 27/11 04:20Z | Ok đưa lên live (tick plaque) | LIVE | jkhand.js:139 |
| OD:L2771 | 27/11 04:33Z | thẻ mới quên kit chuẩn (được xanh, mất đỏ) | LIVE | jfocus.js:29 (KK54) |
| OD:L2772 | 27/11 04:36Z | thẻ phóng to nằm trên, không che hàng | LIVE | jkhand.js:110,239 |
| OD:L2773 | 27/11 04:39Z | áp dụng mọi luật kit chung (checklist) | LIVE | dev/kit/KIT_CHECKLIST.md on main; jfocus.js:29 |
| OD:L2774 | 27/11 05:10Z | lãnh cung không trắng đen; người chết vẫn giữ thông tin | LIVE | jdead.js:1,6,66 (Hưởng dương/thọ); j27.js:97 «Đã khuất: N» |
| OD:L2776 | 27/11 05:10Z | rương: đồ nhảy ra từng món, bỏ khung list | LIVE | j93.js:282,603 |
| OD:L2778 | 27/11 05:10Z | vải phát nhiều, đồ không dùng → xem lại cấp phát | LIVE | jseason.js:12; jstip.js:24-26,113 (season cloth, keep cap, Trà mốc) |
| OD:L2780 | 27/11 05:27Z | thẻ: Thành:/Bại: hoặc Được:/Mất: xuống hàng | LIVE | jopic.js:338 |
| OD:L2782 | 27/11 05:29Z | Ok (Thành/Bại rows) | LIVE | jopic.js:338 |
| OD:L2783 | 27/11 05:42Z | rương ok; lỗi màn skeleton lúc vào game | LIVE | dev/site/kboot.js:20; assemble.py:42-44 |
| OD:L2784 | 27/11 05:43Z | khung chi tiết đồ nhiều blank space | LIVE | jitd.js:141 |
| OD:L2785 | 27/11 05:46Z | avatar lãnh cung màu người đó, nhạt hơn (không sepia) | SUPERSEDED by OD:L2805 | final values L2805, live jgrey.js:21-25 |
| OD:L2786 | 27/11 05:51Z | lãnh cung đậm màu xíu nữa | SUPERSEDED by OD:L2805 | jgrey.js:25 |
| OD:L2787 | 27/11 05:53Z | khung lãnh cung không đổi màu gốc | LIVE | jgrey.js:22,30-35 (filter on image only) |
| OD:L2788 | 27/11 05:59Z | người chết khung trắng đen ok | LIVE | jgrey.js:22; jcover.js:116 (.kst-dead whole portrait) |
| OD:L2789 | 27/11 06:10Z | dời nhãn tỷ lệ lên góc hình của lá bài | LIVE | jopic.js:349-354 (scoped to event lá bài per L2801) |
| OD:L2790 | 27/11 06:12Z | nút Hành sự đổi kiểu lá bài? xem animation | SUPERSEDED by OD:L2800 | tiles on tabs dropped |
| OD:L2791 | 27/11 06:15Z | lãnh cung đeo khung lãnh cung, ảnh nhạt | LIVE (verify) | j60.js:48,88 (S.out → frame-cold); jgrey.js:34 |
| OD:L2792 | 27/11 06:30Z | lá bài Hành sự đừng nghiêng, nút chữ nhật thẳng | SUPERSEDED by OD:L2800 | old grid kept; no kitHandRows on main |
| OD:L2794 | 27/11 06:33Z | Tài nghệ: mỗi môn 1 ô vuông, bấm mới mở khung | LIVE | jtabs.js:55; j79.js:1430; jactj4.js:39 |
| OD:L2796 | 27/11 06:36Z | làm theo khuyến nghị đồ phát trong cung | LIVE | jseason.js:12; jstip.js:26 |
| OD:L2797 | 27/11 06:38Z | gộp nhánh lên live theo bundle | RULE | rewritten in handover dev/rules/START_FOREMAN.md (OD:L1370 overwrite) |
| OD:L2798 | 27/11 06:40Z | ảnh lãnh cung phải có màu hơn | LIVE | jgrey.js:25 saturate(.85) contrast(.97) brightness(1.03) |
| OD:L2799 | 27/11 06:42Z | tab Hành sự đưa về như cũ (1 lần bấm) | LIVE (verify) | no kitHandRows on main (dropped); card hand only in event (jkhand.js) |
| OD:L2801 | 27/11 06:45Z | nhãn tỷ lệ trên nút tab, chỉ lá bài mới trên hình | LIVE | jopic.js:349-350 (opt-in, event hand only); jkhand.js:181 |
| OD:L2803 | 27/11 06:48Z | tổng hợp lời cũ về Tài nghệ ô vuông | LIVE | jtabs.js:55 (quotes KIT §21e verbatim) |
| OD:L2804 | 27/11 06:57Z | rà lại mọi việc đã hỏi, ai làm trùng | ANSWERED | handover dev/handover/reports/owner-ask-audit-2711.md |
| OD:L2805 | 27/11 07:00Z | Lãnh cung ok | LIVE | jgrey.js:25 |
| OD:L2806 | 27/11 07:05Z | đổi màu cũng phải duyệt? (skip review) | SUPERSEDED by OD:L2809 | skip withdrawn |
| OD:L2807 | 27/11 07:10Z | ô Tài nghệ: bỏ «chưa thạo», Bậc 0/5 + Tiến độ | LIVE | j79.js:1437 |
| OD:L2808 | 27/11 07:12Z | không để tỷ lệ trên hình (hình nhỏ) | LIVE | jopic.js:349-350; dev/test/badge-hand.js:1 |
| OD:L2809 | 27/11 07:15Z | vẫn đưa duyệt hết cho chắc | RULE | process law: every change via reviewer |
| OD:L2810 | 27/11 07:20Z | các nút trong một khung phải bằng nhau | LIVE | j79.js:912; dev/test/kit-std-scan.js:72 |
| OD:L2815 | 28/11 ~05:40Z | NO QUEUEING: mở thêm người ghép/người duyệt khi cần | RULE | Standing. Cut back by L2871 (01:13Z LEAN SEATS), then restored for landers/reviewers by L2888 (TAKEOVER paragraph rewritten, MAIN_STATUS 30/11 ~01:55Z) |
| OD:L2818 | 28/11 ~19:02Z | Bỏ thi mặc đồ theo màu (Hội phối đồ) | LIVE | dev/build/jts.js:462-466 (TS_DRESS_GONE). Pushed in b6d0d649 (dress-contest-off 77419120) |
| OD:L2819 | 28/11 ~19:25Z | Điện tuyển giữ 4, chỉnh số lại | LIVE | dev/build/jbal2.js:819 «BANHOA-KEEP4 … Giữ 4, chỉnh số lại đi». banhoa-keep4-rv198 in G3 31eb85de |
| OD:L2820 | 28/11 ~19:40Z | Khung A cho chọn người | LIVE | dev/build/jopic.js:491, :504 «K-FRAME-BLEED A (owner «Khung A»)» |
| OD:L2821 | 29/11 ~16:45Z | Không bắt người chơi tự xử lý lỗi; game tự hồi | BRANCH review/f-khost2-rb6 37253286 — PASSED-not-landed | Rule standing; FIG-NEVER-GREY LIVE dev/build/j39.js:73. F-KHOST2 host-cover fix (removes «mở bung máy» workaround): F-KHOST-RV PASS 30/11 02:05Z incl. perf, LAND READY to LC50 (02:30Z), not on main |
| OD:L2822 | 29/11 17:50–18:24Z | 14 lệnh: tab thói quen, tên dưới chân, danh sách cũ, tỉ lệ thai, 2 chạm, thẻ có hình, nút xám nháy, mụn/thuốc, cuộn giật, nút tố giác, chip cấm túc, Tin báo, quà = vật thật | LIVE (verify) | habit tab jkpp.js:11 (tabs info/«Thói quen»/rel) · plate KIT.md:5092 K-RING-PLATE · old lists back jkring.js:343/353 (KK85) · CONC-UP j8.js:65 · two-tap jkhand.js:193 · card art jkhand.js:277 · VEIL-FREEZE j79.js:1216 · face chip and cure jfcond.js:1, j70.js:558 · SCROLL-FIX j39.js:3,68 · ACCUSE-FIND jaccr.js:1 · cấm túc chip jstand.js:1 · NEWS-LAYOUT j79.js:338 · GIFT-REAL jgiftreal.js:1. (verify) only for the exact on-screen detail of each item |
| OD:L2823 | 29/11 ~18:20Z | Tư trang về lưới cũ; vòng quay chỉ cho bộ ít món | LIVE | dev/build/jkring-item.js:300 (KK89 review/kk-tutrang-grid). The whole-game wheel audit part continues in L2835 |
| OD:L2824 | 29/11 ~19:25Z | Khung kết quả thị tẩm: dải 7 ô ✓/✗ theo tuần | BRANCH review/night-tray-rv207b e9ccf7eb — PASSED-not-landed (verify) | j75.js:239 on the branch, nothing on main. Inside lr10, which goes into the LR-RULES-8 bundle lr13 41376d34 «READY» (not pushed). RV-209 cleared night-tray B3 (29/11 23:10Z) |
| OD:L2825 | 29/11 ~19:23Z | Mất nền phòng ở Hành sự | BRANCH review/room-bg-rv209 — PASSED-not-landed | RV-209 «ROOM-BG caaabf31e PASS → LAND» (30/11 01:15Z); in the LC48 bundle (lc48-rb-vp3); no ROOM-BG code on main |
| OD:L2826 | 29/11 ~19:30Z | Đổi tab không được hiện màn loading trắng | LIVE | jbal.js:506 BAL.kscrv.place (WHITE-VEIL-3, LIVE 396e7b30); veil-freeze j79.js:1216 |
| OD:L2827 | 29/11 ~19:34Z | Danh sách kết quả phải gọn | LIVE (verify) | jnsieve.js:286 RESULT-GON, jnotice.js:247. r8 90087933 (RV-211 PASS) and r9 f9ce2a01 (row-fit guard) are not on main yet |
| OD:L2828 | 29/11 ~19:35Z | Khung Kết quả phải ghi được/mất, có dấu mộc thành bại | LIVE | j63.js:274 RESULT-OUTCOME, j63.js:522 (seal, no verdict words) |
| OD:L2829 | 29/11 ~19:48Z | Tốn bạc phải ghi rõ bao nhiêu | BRANCH review/bac-ton-rv207 a5aedf6a — PASSED-not-landed (verify) | j63.js:15, j10.js:205 on the branch. Rebuilt on lr10-night and goes into LR-RULES-8 lr13; no BAC-TON on main. The PASS is inferred from the rv207 branch; no explicit PASS line seen |
| OD:L2830 | 29/11 ~20:05Z | Lên Tần mà cung nhân chỉ 2 người | LIVE | jpromo.js:66 SRV-COUNT (lr9 4507e4af). srv-count2 rides lr10 |
| OD:L2831 | 29/11 ~20:05Z | Tab Hậu cung kiểu Dư đồ: sân khấu to + vòng người | BRANCH review/hc-ring-r3 a1540bbe | SSK sent to RV-210 (30/11 02:19Z) with no verdict yet. Seat B-KIT-JOBS-2 session_01N1tNP5yRasETmnUGq1gWAE (Foreman B). Nothing on main |
| OD:L2833 | 29/11 ~20:08Z | Vẽ nền riêng cho mỗi nhóm Hậu cung | IN WORK Foreman C (STALLED) | ORDER to Foreman C on 29/11 ~20:08Z and ~20:33Z (img/hc-bg-court/rv/men/staff.webp). No START or DONE line in FOREMAN_C_STATUS, and no hc-bg file on main or in hc-ring-r3 |
| OD:L2835 | 29/11 ~20:12Z | Vòng chọn đồ/người: theo ý bạn (~7 món) | BRANCH review/kk-wheel7 a6de6b32 — PASSED-not-landed | RV-210 PASS (kk-wheel7 981a0ae6), in UI6 7e3fac53 and UI6b 7f3549b3, handed to LC48; not on main |
| OD:L2836 | 29/11 ~20:12Z | Đưa hình ví dụ khung lớn che số trên iPad | ANSWERED (verify) | XL-SHOT stills dev/handover/refs/owner-2911/xl-topbar-{fold,ipad}-{no-dialog,xl-covered}.jpg on the handover branch. No later owner ruling on the XL frame |
| OD:L2837 | 29/11 ~20:15Z | Lọc hành động: gần mặt hay từ xa | BRANCH review/hc-ring-r3 a1540bbe | BAL.reach table on the branch (jagharm.js:34-35). Reach table approved by MAIN 206. No PASS yet; nothing on main |
| OD:L2839 | 29/11 ~20:13Z | Vòng: iPad tới 12, điện thoại dọc ít (7) | BRANCH review/kk-wheel7 — PASSED-not-landed | jbal2.js:31 on kk-wheel7 (device cap). RV-210 PASS, waiting in UI6b with LC48 |
| OD:L2841 | 29/11 ~20:15Z | Ngày kỳ kinh: đỏ / giọt máu trong ô tuần | BRANCH review/kit-night-strip f45d2ae6 → night-tray-rv207b — PASSED-not-landed (verify) | NIGHT-TRAY restacked on KK92 f45d2ae6 «red kỳ + drop» (MAIN 206 20:31Z), inside lr10/lr13; not on main |
| OD:L2843 | 29/11 ~20:22Z | Thì thầm nói xấu: cho chọn người | BRANCH review/whisper-tgt 49684f17 — PASSED-not-landed | RV-198 PASS (29/11 ~21:20Z, 8e312a76; open PASS 49684f17). Routed to LC45 UI5, now UI5k3 with LC48. main j8.js:435 has no picker |
| OD:L2845 | 29/11 ~20:23Z | Lựa chọn sự kiện nằm trong khung thoại, không nhảy khung | BRANCH review/ev-speech-rv210 5a06ea29 (RV-210 FAIL; NO SEAT) | MAIN 208 PARKED JOB (6) «ev-speech r2» (29/11 22:50Z): seat archived. RV-210 is listed as reviewer (30/11 01:55Z), but no worker took it. STALLED |
| OD:L2847 | 29/11 ~20:24Z | Sự kiện phải có lựa chọn «không» thật (Thôi, không chuộc) | BRANCH review/ev-decline-rv209 37f59264 — PASSED-not-landed | RV-209 «EV-DECLINE PASS → LAND» (29/11 ~22:50Z). In LR-RULES-8 lr12/lr13 (READY, not pushed). EV-DECLINE-2 61b39ca6: RV-209 PASS 01:25Z but HELD |
| OD:L2849 | 29/11 ~20:25Z | Tên/chức đè lên tranh trong «Lời nhận xét» | BRANCH review/ev-speech-rv210 5a06ea29 (RV-210 FAIL; NO SEAT) | Given to EV-SPEECH (MAIN 206 20:30Z, «person-speaks notice»), same parked job (6) as L2845. main j92.js:274 is unchanged. STALLED |
| OD:L2851 | 29/11 ~20:28Z | Về phòng không bao giờ bị chặn khi hết khắc | LIVE | jplrule.js:76 «Về phòng · tới đầu buổi chiều», j76.js:30/38 VEPHONG-SPILL (pushed e1b743b3). vephong r3 c16904a1 (RV-209 PASS) is in the LC48 bundle |
| OD:L2853 | 29/11 ~20:31Z | Tố cáo phải báo tội nào, bao nhiêu chứng cứ | BRANCH review/kit-act-card3 4f34d50d | jaccp.js:1 ACCUSE-PLAQUE, jfocus.js:32 proof {n,m} on the branch. KIT READY to RV-210 (02:19Z), no verdict. D-ACCUSE-TIER-2 (Foreman D) also in work |
| OD:L2855 | 29/11 ~20:33Z | Thẻ hành động hiện ngay khả năng/Tốn/Được/Mất | BRANCH review/kit-act-card3 4f34d50d | RV-210 pending. RV-D-ACCUSE-TIER found that act-card3 shows no «Mất» row; kit unit B-KIT-ROWS session_01N1tNP4AXXh6NjDMcZRDQvq (review/kit-rows-b 6ce984a6) in work |
| OD:L2857 | 29/11 ~20:39Z | Đừng mở phiên liên tục, tốn credit | RULE | Reuse idle seats first. Refined by L2871 and L2888 (no cap on landers/reviewers; workers only as needed) |
| OD:L2859 | 29/11 ~20:40Z | Thông tin thẻ một chỗ cố định, thẻ đủ to | BRANCH review/kit-act-card3 4f34d50d | KK93/KK93b act-card2 3a4af55f, rebased as act-card3; RV-210 pending |
| OD:L2861 | 29/11 ~20:44Z | Thẻ không được đè lên khung Chứng cứ | BRANCH review/kit-act-card3 4f34d50d | KK93b «Chứng cứ no-overlap» in act-card2, then act-card3; RV-210 pending |
| OD:L2863 | 29/11 ~20:46Z | Cách lấy lại chứng cứ phi tần khác nắm | BRANCH review/d-back 0b77b9ed (RV-209 FAIL, HOLD) | RV-209 01:40Z: logic PASS, but the door card hides costs and losses and waits for kit K-DOOR-ACTCARD-ROWS (B-KIT-ROWS). D-BACK seat ARCHIVED (MAIN 210 01:40Z); «a fresh seat later» wires the face. Nothing on main |
| OD:L2866 | 29/11 ~22:58Z | Sửa màn hình trắng mỗi lần bấm | LIVE | jbal.js:506 (place veil short and painted, WHITE-VEIL-3), jkhand.js:172 (WHITE-VEIL-2). PREFETCH2 826df86c is RV READY and not landed (extra) |
| OD:L2867 | 29/11 ~23:05Z | Chữa mất ngủ ở Thái y mà không hết | BRANCH review/ill-root-rv2 938e13ed — PASSED-not-landed | RV-212 PASS (30/11 01:40Z), inside LR-RULES-8 lr13 41376d34. Its BẠI face still waits for kit K-HINT-BAI-GAIN. main j13.js unchanged |
| OD:L2868 | 29/11 ~23:50Z | Tố cáo: phạt không rõ, chứng cứ nào ra sao | IN WORK Foreman D: D-ACCUSE-TIER-2 session_01964izFF9sebwfHgkJss9jR | review/d-accuse-tier (latest SSK ebe5c9e5). RV r4 FAIL 02:15Z, successor seat opened |
| OD:L2869 | 29/11 ~23:56Z | Ghi «Mang thai N/T tuần» ngắn gọn | BRANCH review/preg-due-rv3 3b6fbb38 — PASSED-not-landed | RV-212 PASS (30/11 01:40Z) «LAND with LC48», bundle 2. main j19.js:100 still shows th.${S.preg} |
| OD:L2870 | 30/11 ~00:46Z | Báo cáo tiến độ; gộp nút tới đâu, vẫn còn nhiều nút | IN WORK BTN-COUNT-2 + button merge seats | Report part ANSWERED: dev/handover/reports/btn-count-3011.md on the handover branch. Merge: TALK-MERGE session_018GAZk9o1A1sNg1UsA2mYij, Foreman D area (a), Foreman E areas (b)+(c) |
| OD:L2871 | 30/11 ~01:13Z | «Ok» 3 đề xuất: ít ghế, gộp đợt đẩy, gộp nút | RULE | (1) LEAN SEATS for landers/reviewers SUPERSEDED by OD:L2888. (2) timed bundles and (3) button merge stay in force |
| OD:L2872 | 30/11 ~01:16Z | Chuộc đồ chỉ cho đồ có giá trị; bỏ đồ vô dụng | BRANCH review/item-cull d9c8758b — PASSED-not-landed | RV-214 PASS → LAND (30/11 ~02:20Z): BAL.il.backMin 20, 3 Nến kinds cut. main has no backMin |
| OD:L2874 | 30/11 ~01:20Z | Giấu thai được gì mất gì, không biết chọn | IN WORK PREG-CARD session_018GAZkBBM6NmrYQ44X4ZiMU | Opened by MAIN 210 at 01:35Z, reviewer RV-213. No branch on origin yet |
| OD:L2876 | 30/11 ~01:24Z | Ít nút mà chắc: nút nào ra kết quả rõ | IN WORK button merge (TALK-MERGE + Foremen D/E) | Law 3 rewritten in dev/rules/START_CORE.md:7 (handover) «CLEAR RESULT, «ít nút mà chắc»». The merge work is still going |
| OD:L2878 | 30/11 ~01:28Z | Sự kiện hằng ngày / thi thố 2-3 cái 1 ngày | IN WORK EVENT-BUDGET session_018GAZkCHwkRoXCGbGC77qDZ | review/event-budget 3a74b618 (not RV READY yet), reviewer RV-213 |
| OD:L2880 | 30/11 ~01:31Z | (nhắc lại) bớt nút giống nhau, giữ một | RULE | Restates L2876; law 3 and law 2 in START_CORE.md:6-7 |
| OD:L2881 | 30/11 ~01:34Z | Không đặt số nút; giữ nhiều tính năng, đừng mơ hồ | RULE | MAIN 210 01:35Z «no number target, keep features», START_CORE.md:7 |
| OD:L2882 | 30/11 ~01:37Z | Gộp Tâng bốc/Nói thật lòng thành Hầu chuyện | IN WORK TALK-MERGE session_018GAZk9o1A1sNg1UsA2mYij | review/talk-merge 53e2e5c2. Reviewer RV-214 |
| OD:L2883 | 30/11 ~01:41Z | Một việc = một bộ ≤3 nút, không lồng bậc | RULE | dev/rules/START_CORE.md:6 «TIERED CHOICES — ONE FLAT SET» (law 2 rewritten 01:40Z) |
| OD:L2885 | 30/11 ~01:44Z | Trình tự báo có thai lộn xộn | IN WORK PREG-CARD session_018GAZkBBM6NmrYQ44X4ZiMU | MAIN 210 01:40Z «Preg notice-order bug 01:44Z → PREG-CARD (first)» |
| OD:L2887 | 30/11 ~01:46Z | Còn sự kiện nào thông báo lộn xộn nữa không | IN WORK NOTICE-SEQ session_018GAZkBDhyFZ4M3enqgRWBS | Audit seat (brief briefs/notice-seq.md), reviewer RV-213. Fix seats then go to Foreman D |
| OD:L2888 | 30/11 ~01:50Z | Đừng giảm người duyệt/người gộp khi việc ứ | RULE | TAKEOVER paragraph rewritten in place (MAIN 210 01:55Z); LC50 and RV-214/215 opened |
| OD:L2889 | 30/11 ~01:58Z | Giao việc cho các quản đốc khác phụ | RULE | Applied: ORDERs written at the end of FOREMAN_B/C/D/E/F (MAIN 210 ~02:00Z) |
| OD:L2890 | 30/11 ~02:05Z | Bỏ bớt các cuộc thi | IN WORK EVENT-BUDGET session_018GAZkCHwkRoXCGbGC77qDZ | MAIN 210 02:15Z: contests only at 4 festivals, invitation merged, daily cap. main j3.js:232 and j31.js still run every festival contest |
| OD:L2891 | 30/11 ~02:10Z | Lễ khác: tranh sủng, thắng được thị tẩm | IN WORK FEST-FAVOR session_018GAZkAURymaqBNsshBxfeE | review/fest-favor ac86b339, reviewer RV-214 |
| OD:L2892 | 30/11 ~02:15Z | Sửa game cắm hoa, không biết chơi | IN WORK HOA-FIX session_018GAZkBBPZrNiNpopN4vzqN | MAIN 210 02:32Z, reviewer RV-214. No branch yet |
| OD:L2893 | 30/11 ~02:15Z | Cái gì nhiều quá thì giảm bớt | IN WORK Foreman E (EXCESS AUDIT) | ORDER at the end of FOREMAN_E_STATUS (30/11 ~02:20Z). No ACK from E yet |
| OD:L2894 | 30/11 ~02:15Z | Vòng người Hậu cung chia nhóm theo phẩm bậc | IN WORK Foreman B (hc-ring r3/r4, B-KIT-JOBS-2) | ORDER in FOREMAN_B (02:20Z). hc-ring-r3 a1540bbe has no rank sectors yet |
| OD:L2895 | 30/11 ~02:25Z | Cung nữ thăng phẩm/tiến cử; đuổi người hầu; từ dễ hiểu | IN WORK SERV-ROAD session_018GAZkAcvD4S8CCYctaFbss + WORD-CLEAR session_018GAZkA616pqMoCLkQ7QCeF | RV-215 is waiting (no branch yet). main jcover.js:132 still says «Xử nhân chứng»; j10.js:129 has only Thưởng/Phạt |
| OD:L2897 | 30/11 ~02:35–02:40Z | Gộp nút nhưng giữ chi tiết kết quả, máy tự chọn có lợi | RULE (CONFLICT) | Canon overwrite of MAIN 210's 02:35Z reading. BUT FOREMAN_D_STATUS and FOREMAN_E_STATUS still end with MAIN 210's 02:35Z ORDER «never keep 2–3 variant results of the merged buttons». That is the overwritten reading, and no correction line follows it |
| OD:L2898 | 30/11 ~02:50Z | Bỏ/sửa sự kiện vô dụng (chọn trâm/vải cho đúng màu) | IN WORK EVENT-CULL session_018GAZkCEXN7tUFJDCSwYT2K | MAIN 210 ~03:00Z, reviewer RV-215 (audit table first) |
| OD:L2899 | 30/11 ~02:58Z | Coi lại việc nào đã nói mà chưa làm | IN WORK OD-AUDIT 1–4 | session_018GAZkBqsr1ijNqoF3bHoD3 · …DGsHDvZQPG9i4VV7W · …ANS5CMwL8Kr2Ckjzz · …CMfjxYrsGEmkQYJ5i (this audit) |
