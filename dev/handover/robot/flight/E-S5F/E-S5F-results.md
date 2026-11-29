# E-S5F results (iPad 1180x820 pointer, real taps, harness e0cad544+dlgdom, LIVE dfd1383b+ / 695be59a02cd)
| life | bot | seed | build | ending | age | buổi | taps | verdict |
|---|---|---|---|---|---|---|---|---|
| E-S5F-ipad-1 | speed | 91608685 | dfd1383b+ / 695be59a02cd | RUNNING | | | | |
| E-S5F-ipad-2 | sens | 1062653331 | dfd1383b+ / 695be59a02cd | RUNNING | | | | |
| E-S5F-ipad-3 | rand | 483841710 | dfd1383b+ / 695be59a02cd | Ban hoa (day 1, right after the debut «Hoàng thượng» dialog Cúi đầu chờ xét / Dâng Kỳ, no board played; HALL ODDS BODY «NONE») | 20 | 1 | 45 | INVALID (ruling a) — BANHOA-KEEP4 family |
| E-S5F-ipad-4 | rand | 732724770 | dfd1383b+ / 695be59a02cd | Ban hoa (day 1, after debut board «dan» played 4/10 raw 5.50) | 18 | 1 | 72 | VALID (board played) — BANHOA-KEEP4 family |
| E-S5F-ipad-5 | cautious | 365947398 | dfd1383b+ / 695be59a02cd | RUNNING | | | | |

Log-only: 404 /img/kit/emo-anim/binh.webp and /img/kit/emo-fx/binh.webp (LIVE console).

Persona tweak (Foreman E 06:51Z) from ipad-6 on: pick=^Dâng <tài>$ → debut «Hoàng thượng» card always takes «Dâng <tài>» (trial board), never «Cúi đầu chờ xét». ipad-1..5 ran without it.

## PLAYSTOP hits (dialog with no reachable button; the harness cleared each one only by reloading the save)
| life | when | dialog | family | filed |
|---|---|---|---|---|
| ipad-1 | y2 t14 | «Lễ Phật đản» (kgiftdlg) | kpanel .k3right 0px | MAIN 198 07:20Z |
| ipad-1 | y3 t23 | «Tết Nguyên đán · Chuyện bên lề hội» | kpanel .k3right 0px | MAIN 198 07:20Z |
| ipad-5 | y2 t22 | «Lũ lớn, mất mùa» | kpanel .k3right 0px | MAIN 198 08:03Z |
| ipad-5 | y4 t38 | «Đại xá thiên hạ» | kpanel .k3right 0px | MAIN 198 09:00Z |
| ipad-1 | y5 t52 | «Cung nữ bị ức hiếp» (ksz3 khdlg) | card-hand: cards stay khideout under .k3body (DLG-CLIP) | MAIN 198 09:20Z |
| ipad-2 | y4 t46 | «Ôn dịch» | kpanel .k3right 0px | MAIN 198 09:45Z |
| ipad-2 | y5 t48 | «Đại phóng cung nhân» | kpanel .k3right 0px (sh 1104) | results only |
From 09:40Z (E c2): further .k3right hits on 695be59a02cd are logged here only (fix 9ecf9ab0 landing via LC42); MAIN is now 200.

Log-only (watch): ipad-1 after the harness's in-page save reload that cleared «Cung nữ bị ức hiếp» (09:16Z) sat ~63 min on the boot screen «Sửa soạn nhập cung · Tranh người trong kiếp này: đủ cả» (bar full, no button); the harness logged nothing and stuckMin=15 never fired. Killed + resume=1 (fresh browser, same save hash 72e843d7) at 10:21Z → booted at once, play continued b622. Either the in-page reload boot stalls (game) or the harness loop blocked; a fresh page load is fine. Shot kept locally (keep-ipad1-bootstall-1019.png).
