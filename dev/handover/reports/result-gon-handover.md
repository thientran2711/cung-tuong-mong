# result-gon — HANDOVER (NEWS-LAYOUT worker session_018GAZk9pjq5sG4X1nDTQwKd → successor), 29/11 ~19:50Z

ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 25 % of the window, and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 25 % of the window, ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).

Why handed over: this worker reached START_CTX ~5 % + ~30 % (past the +25 % mark). NOTHING of result-gon is built yet; this branch holds only this file.

## The order (MAIN 204, 29/11 19:35Z — verbatim core)
OWNER (29/11 19:34Z, iPad, LIVE c019fcef), shot of the Hành sự RESULT panel after an action: ~20 lines of palace chatter (Thái hậu khen…, X tấn phong…,
cười gương mặt điểm trang vụng về…, cung nữ xưng danh…, quát mắng cung nữ… thiện cảm cung nữ ??? −4, tặng hoa/trà…) above MẤT / KÈM, then «Xem đủ
trong Sổ ghi». Verbatim: «Tôi đã nói cái danh sách này phải làm gọn lại rồi mà». Her standing rule OD 26/11 ~04:40Z (L2563: «Bạn phải biết sàng lọc ra
những thông tin nào đưa lên… đừng có mà để một cái bản tin quá trời thông tin…»).
MAIN RULE (applied): a result panel shows ONLY (1) her action's own Được / Mất / Kèm, (2) at most 3 lines of news that touch HER play (evidence on/against
her, her people, rank changes of her rivals/allies, danger), ranked by weight; everything else goes to Sổ ghi only, behind one «Xem đủ trong Sổ ghi (+n)»
line. No «???» ever (unknown person = role word). Whole family: EVERY result / tin báo / night result / day-end panel that dumps the day log (scan script
+ before/after counts). Kit parts only. Fold 755x1000 + iPad 1180x820 stills you LOOK at. Branch review/result-gon on LIVE; RV READY to RV-202
session_018GAZkDGftAYQ1XwXhR3wnW + MAIN 204 session_018GAZkCukYKFPf6k6S8xZjt.
COORDINATE: worker RESULT-OUTCOME session_018GAZkC2jCuC5gahvxqfeV1 owns the outcome rows of the same box (verdict + sentence + Được/Mất/Kèm; no
weather in action results; owner 19:35Z «Hối lộ Kính sự phòng» showed only «Trời bỗng đổ mưa rào.» + Mất Bạc −30). result-gon owns the NEWS lines only.

## PRIORITY #1 pointers (found, not yet read in depth)
- Result toast/card builder: dev/build/j63.js — kaResultRows(before,title,ok) :386 (G / B / K rows, K.more = folded people, K.tgt / K.by / K.lo),
  the #rtoast.karesult builder ~:490-505 (rows Người ấy / Ai làm / Được / Mất / Ẩn lộ / Ghi chú + kitKemRow(K) + «Xem đủ trong Sổ ghi»).
  kitKemRow j63:426 (8-line cap, K.more tail «N vị khác»).
- THE existing sieve: dev/build/jnsieve.js (ONE-SIEVE, MAIN 158 order 26/11; OD 26/11 ~04:40Z) — nsHerLine :33, nsGossipSkip :100, nsCard :243,
  BAL.news.card. The news lines in her shot passed through (or bypass) this sieve: find the path that puts day-log lines (log seq since `before.seq`)
  into the result card's G/B list and send them through nsCard / a 3-line cap by weight; the rest → Sổ ghi + «(+n)».
- Night card (jne kitNightEnd) uses the same kaResultRows → same fix reaches it; day-end / week panel (#dawn, j18) and «Tin báo» (jnotice kitNoticeOpen,
  rows per notice) are the rest of the family.
- «???» names: jnotice already runs kitNoUnkDom / kitNoUnk on the Tin báo panel (jnotice ~:187, :226) — reuse for the result card.
- Tests near it: dev/test/one-sieve-night.js, dev/test/kit-kem-row.js, dev/test/news-sieve.test.js.

## State of this worker's other branches (for the coordinator)
- review/news-layout 87bf752d — RV-202 PASS (landing).
- review/news-empty-line 478847af — RV-202 PASS (lands in LC43 UI3).
- review/news-empty-line2 9786fb8c — RV-202 PASS.
- review/result-panel-fit 6eacd8ab — RV READY, at RV-202.
