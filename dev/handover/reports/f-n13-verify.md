# N13-VERIFY (F-QC2, 12/01/2026) — «BÁO · Lời nhận xét» overlap (OD:L2849)
PRIORITY #1 CHECK: OD:L2849 + owner shot dev/handover/refs/owner-2911/ipad-loinhanxet-overlap.jpg (looked); main dev/build/j92.js:274 (Q.push{t:"Lời nhận xét",who:r.face}); showModal j3.js:136 → kit k3 body; review/ev-speech-rv210 untouched; no claim.
RESULT: **FIXED** on LIVE 705128c6 (built full worktree, game started with __forceOrigin, notice forced by the same Q.push shape as j92:274 then showModal()). Not reproduced via the whole month flow (the forced object is identical to the one j92 pushes).
Method: Playwright, Fold 755x1000@2 and iPad 1180x820@2; each shot viewed; DOM scan of #mb: (a) text-leaf rects that intersect each other, (b) text-leaf rects that intersect the scene strip (figure.ksart). Rank+name sit in the kit column .knr (small.knr-r rank above b.knr-n name) ABOVE the portrait, in the left column .k3mpor; the strip is in the right column .k3ev. No text is drawn over the strip; no title chip over the strip.
| kind (who over strip) | Fold | iPad | overlaps text/text | text over strip |
| Lời nhận xét · rival Thường tại (Thượng Quan Bích Lạc, 3-line name) | FIXED | FIXED | 0 | 0 |
| Lời nhận xét · rival Đáp ứng | FIXED | FIXED | 0 | 0 |
| Lời nhận xét · Hoàng hậu / Quý phi | FIXED | FIXED | 0 | 0 |
| Thái hậu chê dung nhan | FIXED | FIXED | 0 | 0 |
| Hoàng hậu chê dung nhan | FIXED | FIXED | 0 | 0 |
| Tin trong cung (rival speaker) | FIXED | FIXED | 0 | 0 |
| Có người đến (rival) | strip present, same kit body, 0 / 0 | same | 0 | 0 |
No page errors on either device.
OBSERVATIONS (not overlap; for F to rule on, law 10/11): (1) iPad «Tin trong cung» with «Phùng Văn Tình»: the name column is 104 px wide and the name ends ~8 px from the strip's left edge (touching, not overlapping; a longer name wraps, as «Thượng Quan Bích Lạc» wraps to 3 lines). (2) below the text the dialog keeps a large blank area on both devices (portrait lower-left, text top-right); owner's «blank space above the portrait» is gone, but the lower half is empty.
Shots (scratch, not in git, session-local): /tmp/claude-0/qc/n13/{fold,ipad}-{remark-rival,remark-rival-praise,th-chê,hh-chê,khach,tin}.png; script /tmp/claude-0/qc/n13b.js.
