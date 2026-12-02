# RV-E2-77 — review/e2-event-short-names-3 fa3eda5d — FAIL
Reviewer: RV-E2-77 session_01DgYSWoh8optCgNnxcmaRF2 (sonnet). Committed by FOREMAN E2 root-c6 (reviewer session had no push access: opened without repo source; add_repo denied; not worked around). Reviewer's local commit 18f018a5 was not pushed.

## Verdict: FAIL
1. Author's scans reproduce: short-names-scan MISSING 0 BAD 0 (6406); family scan 0 flips (920 lines). But that scan counts a short name as keeping WHO if it merely starts with an ask verb.
2. Own strict scan (all 1271 shard lines starting Nhờ/Xin/Cầu/Mời/Sai/Thỉnh; the short name must keep the asked person or an alias): 519 hide the person, 468 of them start with an ask verb. Excluding the default addressee (Hoàng thượng/ngài/«cho…»), 250 lines still hide WHO is asked.
3. Real subject/intermediary flips still present (marked [FLIP] below), e.g. «Nhờ Ngự sử xin cho lão khai kín» → «Xin khai kín»; «Xin cha mời Ngự sử…» → «Mời Ngự sử trước»; «Xin Thái hậu đến xem bàn thờ» → «Mời bà xem thờ».
4. Own 150-pair random sample (LCG seed 20261202): 7 bad = 4.7 % (#14, 17, 75, 91, 112, 118, 131) — narrow pass alone; FAIL is from 2–3.
5. NOT run (moot after FAIL): fronts Fold 755x1000 + iPad 1180x820 with B card r7 1d2eb585, quickcheck on SN build, VANPHONG pass. Re-review must run them.
6. No reviewer fix (250 lines too big); no rv-e2 branch.

## FIX for the author
Keep the asked person inside the short name (≤4 words), e.g. «Xin Thái hậu cử người», «Xin Đô hộ cấp kỵ», «Nhờ Thái hậu viết thư». Tighten the family scan: the short name must contain the person or an alias, except when the person is Hoàng thượng/ngài/bệ hạ.
Re-runnable strict scan: node over dev/build/sn/*.js; regex ^(Nhờ|Xin|Cầu xin|Cầu|Mời|Sai|Thỉnh)\s; take the first 1–2 words after the verb (skip cho/để) plus aliases; test against the short name; exclude Hoàng thượng/ngài/bệ hạ/cho/được leads. «Nhờ X xin …» → «Xin …» drops the intermediary = FLIP.

## Partial list (tail; the first ~28 and ~25 mid-list lines are only in the reviewer's lost local file — regenerate with the scan above)
(Foreman note: only the FLIP lines and sample hide-WHO lines are copied here; the fixer regenerates the full 250 with the strict scan.)
FLIP lines:
- Nhờ Ngự sử xin Đại Lý tự khanh lui khỏi án => Xin quan lui án
- Nhờ nhà mời một Ngự sử trung lập về xem => Mời Ngự sử xem
- Nhờ Hoàng hậu cho hỏi đúng phép => Xin hỏi đúng phép
- Nhờ Hoàng hậu tâu xin kiểm kho => Xin kiểm kho
- Nhờ Ngự sử xin cho lão khai kín => Xin khai kín
- Nhờ cha mời Ngự sử đến tận làng => Mời Ngự sử về
- Nhờ thầy kiện xin sao sổ => Xin sao sổ
- Nhờ thầy kiện xin xử riêng tội nợ thuế => Xin xử riêng nợ
- Xin cha mời Hộ bộ mở kho xem => Mời Hộ bộ xem
- Xin cha mời Ngự sử đến kho trước ngày định => Mời Ngự sử trước
- Xin Thái hậu đến xem bàn thờ => Mời bà xem thờ
- Nhờ Ngự sử xin Binh bộ sao y có đóng dấu => Xin bản sao y
- Nhờ Ngự sử xin mời sư chùa Giang Nam làm chứng tờ cung khai => Mời sư làm chứng
- Nhờ người thế giao đứng đơn xin trả ruộng hương hỏa => Xin ruộng hương hỏa
- Nhờ người đủ cao xin giữ sổ => Xin quan giữ sổ
- Nhờ một Ngự sử ngoài hội thẩm => Mời Ngự sử thẩm
- (from verdict message) Nhờ người xin cho em làm hỏa đầu quân => Xin em vào quân; Xin cho thái giám báo tin ngày thi => Xin báo ngày thi
Hide-WHO samples:
- Xin Thái hậu cử người canh {mh} => Xin cử người gác
- Xin Đô hộ cho một trăm kỵ theo sứ => Xin trăm kỵ binh
- Xin Hộ bộ trả thêm lương cho số bạc đã nhận => Xin trả thêm lương
- Xin cô mẫu cho thêm thời gian => Xin thêm thời gian
- Xin Nội vụ phủ đổi hắn đi => Xin đổi hắn đi
- Nhờ Thái hậu viết một dòng => Nhờ viết một dòng
- Xin thái y khám cung nữ trước mặt Thái hậu => Xin khám cung nữ
- Nhờ tiểu thái giám truyền tin cho Hoàng thượng => Nhờ truyền tin vua
- Xin Hoàng hậu cho thêm thời gian => Xin thêm thời gian
- Mời Đạt Lỗ vào cung uống rượu => Mời uống rượu
