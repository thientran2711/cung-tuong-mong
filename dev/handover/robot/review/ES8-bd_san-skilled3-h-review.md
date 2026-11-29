# Review ES8-bd_san-skilled3-h — E-S8 row run by E-S3 (origin bd / road bd_san, iPad 1180x820, bot sens, seed 3086072713)
Harness real-tap f65d019b, fresh life, NO resume. Started unpinned on github.io LIVE build 8af7b3429f38 (CTM_BI s=5fb13d60+); ≥1 «unstick reload» when LIVE moved on → harness served the recorded 8af7b3429f38 locally (127.0.0.1:8813) for the rest of the life. VALID; robot-audit class MIXED-BUILD only because of those harness switches (game build identical, 8af7b3429f38 throughout).
## 1 Summary
Age 40 · year 21 · max rank 0 · 2862 buổi · 40 600 real taps (longest life of the E-S8 rows) · ending «Lãnh cung — Tuổi xuân qua đi» (game-imposed, age-40 end; Bạc 551, Sức 90/89 at the end) · bugs 10, stuck 0, dead buttons 3.
## 2 Findings (facts)
- End card «Xuân tàn lãnh cung · Mở Sổ luân hồi» clean — no «Bổng lộc» popup over it (end.png; the last «Bổng lộc tháng mười» was an ordinary monthly popup 22 buổi earlier).
- Gift/item picker on 5fb13d60+ (build 8af7b3429f38), iPad: harness logged «item pick grid: confirm «kipgo» stays off-screen after 8 real scrolls» ×6 (first at b~540, y4; layer .kscn, not the .dlg «Biếu quà làm lành») and «re-opened 3× by «Chọn lá này» with no gift given» ×2. NO frame was captured for these hits (moments show «-» for the shot), so I cannot tell «kipgo off-screen» from «every item locked». This is the same family K-PICK-GO-REACH targets; on this build the harness still flags it on iPad → needs a frame-level check by F/K (earlier Fold frame on ca4a1689 showed «Chọn» on screen for the dlg picker).
- Hidden-queue softlock «Sang ngày mới» tapped 3× and the buổi does not turn ×17 (queue Q=1: «Có người đến» ×12, «Việc của kẻ hầu» ×2, «Nghe đồn» ×2, «Kẻ hầu xin» ×1) — hidden-queue family, persists on 5fb13d60+.
- No-clock loop ×1: 150 taps without a clock step on .dlg «Có người bán tin».
- Dead close «Để sau» on «Danh hiệu lên bậc» and «Danh hiệu mới» (3 real taps) — same fault as random4-h / speed3-h. Dead .mapsc «Phật đường1 bóng» covered by div.k3p.k3py.
- SAVE STALE ×29 = packed-save false positive; no SAVE REWIND, no crash.
## 3 Suggestions: clear the hidden dialog queue before «Sang ngày mới» disables; make «Để sau» close the «Danh hiệu …» dialogs; capture a frame when the item picker flags «kipgo» so the reach fix can be verified; uncover the Phật đường hotspot.
