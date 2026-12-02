# e2-n22-rebirth-rv — BIG review of N22 unit (3) D fast rebirth + end-card hook family fix (F-RV12 session_01UV1Szgi3ALBbzUyNMJkHrN, child of FOREMAN F c4)
START_CTX ~8 % (own estimate) · branch reviewed review/e2-n22-rebirth 735e7a53 (base LIVE 3edaeb16, NOT FF of LIVE 918e1419) → merged LIVE 918e1419 on **review/e2-n22-rebirth-rv 5878906f** (assemble.py union, jrebirth.js kept LAST after jcardv2.js; index.html/sw.js --theirs + rebuilt; CHANGE.txt no conflict). LIVE has since moved to 7b45d484 (not merged: verdict is FAIL).
PRIORITY #1 CHECK: OD L19 (j69 origin bonus) · L44 (trọn / dở dang −30) · L46 (collection milestones ~+5/+10/+20/+35, lost if dở dang) · L85 (Khó = more Phúc duyên) · 01/12 ~21:00Z GO trungsinh §3 D (keep −30) | main: j32 over() end card kend:1 · jend kesMark rename · j52 PD_END/PD_GOOD/PD_COST · jkiep KIEP.pen · jdiff DIFF.pd · jrank · jk2b kitRoulette (only used by nlCard) | review/*: review/e2-n22-endcard d7ae07d6 (ENDCARD seat owns j32 render) · review/ui-tour-states-0112 | claims: F-RV12 = me.
KIT CHECK: reuses kitRows (Đã gặp section, same as pastHTML/geBookHTML), the j52 `.pdend` line, kit scroll cue «Kéo xuống» (jksize kitScrollCues). No new kit part.

## VERDICT: **FAIL** (review/e2-n22-rebirth-rv 5878906f) — economy + rebirth logic PASS; the touched END CARD breaks law 10 on both devices (items 1–2)

## What PASSES (evidence)
| Check | Result |
|---|---|
| rebirth-n22.js on the merged build, Fold + iPad | 18/18 PASS, no pageerror |
| quickcheck 5878906f vs LIVE 918e1419 | open 2249 ms · old save from LIVE loads + plays a buổi · perf median new/live render 263/281 ms, tab 359/371, buổi 1682/1988; tasks>200 ms 32/23 (box load, longest 3.2 s vs 2.1 s — re-measure in the fix round). CORE GATES: only G4 96-noise-hygiene TEXT-HYGIENE FAIL 1 = `leak «why» j52.js:55` = the known LIVE fault (not this branch); noise-day advisory resRowsMax 9>8 on 1 day (advisory). |
| Family scan `cls ?===? "end"` over dev/build/*.js on the merged tree (incl. LIVE's new jcard*/jbalc* modules) | 11 sites: 6 fixed (j52:82, j69:43, jdiff:68, jkiep:28, jrank:89, :95) + jrebirth:36 use `kend\|\|cls==="end"`; jkc:530 / jkc2:449 filter BEFORE over() (fine); jevc:36/:99 already guard `!m.kend` (fine). Nothing missed. kesMark is idempotent, kesFx fires once (`__kesFx`) → the extra showModal() calls do not replay the entrance. |
| Hooks fire on branch / blind on LIVE (own probe, same seeded death «Bệnh nặng không qua khỏi», Fold) | see table A |
| No double pay (law 3/4) | table B |
| −30 early quit unchanged | dở dang: LIVE −30, branch −30 (KIEP.pen 30); line «Kiếp dở dang: …» now SHOWN (was silent on LIVE); dở dang never counts to a milestone |
| Fast rebirth | real «Chuyển kiếp» tap on the end card → identity card «Thân phận kiếp này», no #kroul (both devices); LIVE: roulette opens. Title «Bắt đầu kiếp mới» keeps the roulette. kitRoulette is used ONLY by nlCard (jk2b:921) → «roulette seen» flag cannot be set by another feature. |
| Law 4 / 7 | BAL.rb (jbal2) holds every milestone count/pay/name; «Mốc tới … x/y · +N Phúc duyên» prints BAL; no %. |
| Old save | quickcheck old-save step + rebirth-n22 C (tally seeded from Sổ luân hồi, 5/10 marked, no back pay). |
| Co-op | code-level: jrebirth is fully gated by rbCoop() (COOPW.on / S.coopRoom) — no tally, no fast path, no intro collapse in a room. The 5 restored hooks now also run in a co-op life (per seat, local store, same as solo; jrank keeps rkCoop for its button). coop-rebirth-end.js NOT run (needs the local Worker; coop/worker npm install done in my worktree) → **run it in the fix round**. |

### A · hooks, LIVE 918e1419 vs branch (Phúc duyên before 40)
| life | LIVE Δ / lines | branch Δ / lines |
|---|---|---|
| cnv · Khó · trọn | 0 · no line, no Độ khó row, no Bảng vàng | **+38** = kết cục +5, thân phận rất khó +20 (j69), kiếp khó +13 (jdiff ×1.5) · line + Độ khó row + Bảng vàng |
| tt · Vừa · trọn | 0 | **+15** = +5 + 10 |
| nc · Dễ · trọn | 0 | **+5** |
| cnv · Vừa · dở dang | −30, silent | −30 + «Kiếp dở dang» line (S.pdLife keeps 25 internally, not shown, life over) |
So on LIVE the OD L19/L44/L85 end-of-life Phúc duyên has been unpaid since the jend rename; this branch restores the designed economy (PD_COST 100 unchanged).

### B · milestone + ending bonus together (4 trọn → 5th trọn, cnv · Khó, PD 0)
End card lines: «Kiếp này được +38 Phúc duyên (kết cục …: +5; thân phận rất khó: +20; kiếp khó: +13) · Tổng: 38.» then «Mốc luân hồi «Năm kiếp trọn»: +10 Phúc duyên · Tổng: 48.» → 48 = 38 + 10: the milestone is a separate flat pay (not multiplied by Khó, paid via pdSet outside the jdiff window), one line each, paid once (2nd ending: no line). Tally {n:5,t:5,ms:{lives5:1}}.

## FAIL items (numbered, for the worker / ENDCARD seat)
1. **LAW 10 — end card no longer fits (touched frame).** With the restored lines (Phúc duyên line, «Đổi thân phận kiếp sau cần 100», Mốc luân hồi, Độ khó row, Truy phong, Bảng vàng + «Xem Bảng vàng») the end card scrolls: kpmain 664/558 px on Fold 755x1000, 526/295 px on iPad 1180x820 (LIVE: no scroller on either). On iPad the big scene picture stays while the text needs «Kéo xuống» (law 10: a big scene picture only when the content fits without scrolling; j32's own comment «iPad 1180x820: the card must fit with no clip»). Fix (whole group, kit rows, not per-line CSS): fold the Phúc duyên lines into kit rows in «Một kiếp nhìn lại» (one row «Phúc duyên» = +N · Tổng · next cost, milestone as a second short row), Bảng vàng as one row + its button, and let the frame drop/shrink the scene picture when the rows do not fit (law 10 order: frame → layout). Coordinate with ENDCARD seat (review/e2-n22-endcard adds two titles + epilogue to the same card). Prove: no scroller at Fold + iPad for (a) trọn + milestone, (b) dở dang, (c) Khó + hard origin + Bảng vàng.
2. **LAW 10 — «Chuyển kiếp» button size changes.** On the scrolling card the button renders as a tall red block under the «Kéo xuống» pill (Fold + iPad); on LIVE it is the slim kit button. One fixed size per button tier → fixed by item 1 (no scroll) or the kit keeper must make the scroll-cue state keep the tier size (KIT REQUEST if so).
3. After the fix: re-merge LIVE (now 7b45d484), run rebirth-n22 + save-death-rebirth + **coop-rebirth-end.js (local Worker)** + quickcheck, real-tap Fold + iPad shots of the end card states in item 1.
Notes (not blocking): (a) «Kết cục đã gặp» starts at 0 for an old book (only lives/trọn/origins are seeded; Sổ luân hồi entries carry `f`/`nm` and could seed ending names with t only for non-dở-dang — with no back pay of the ends milestones); (b) geLifeNo capped by lifeLog 40 (worker's finding, other owner); (c) j52 line shows «Tổng: 38» and the milestone line «Tổng: 48» on one card — one Tổng after item 1's merge into rows.

## UI-tour pages (touched frames; real art; Fold 755x1000 + iPad 1180x820)
Shots looked at (scratch only, not committed, not uploaded): end card trọn+milestone branch vs LIVE (Fold, iPad, + scrolled), end card dở dang, identity card after «Chuyển kiếp» (no roulette), Sổ luân hồi «Đã gặp». No act buttons added (ACT-ART n/a); no short-button list; no stage board inside the frame; figure/info columns = the existing end-card kit layout. The full ui-tour-states pages are owed in the fix round on the fixed build (FAIL now, so not composed).
