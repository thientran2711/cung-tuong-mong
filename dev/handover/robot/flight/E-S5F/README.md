# E-S5F — Goal 1: kpanel PLAYSTOP repro on current LIVE (iPad 1180x820, pointer) — 29/11 ~05:40Z

**Build:** served LIVE index.html is byte-identical to main `c73c7c5d` (CTM_BI s=`dfd1383b+` t=03:42Z b=`695be59a02cd`, Pages last-modified 04:50:08Z).
**Verdict: REPRO NO** on current LIVE (two seeds, normal CPU and 6x CPU throttle). The dialog opens in the healthy layout: the options below the fold scroll into reach.

## Method
1. Load the E-FS2-ipad-10 save (localStorage from `E-FS2/E-FS2-ipad-10-nohit-Le-Phat-dan-dump.json`) into LIVE and continue with «Tiếp tục kiếp này». The stuck «Lễ Phật đản» is not re-shown after the reload; the queue resumes at «Có người đến» (kstage hand layout, all 4 cards hit=true).
2. Build the same world card the game builds. `WC_X.wcCast` + `WC_X.wcCard` (= the `flush()` path) for `wc-phat-003` and `wc-thb-001`, `Q.unshift(card)`, then real mouse taps through the opening dialogue scene (`kscn-box`) until the card shows. **A dev hook is used only to queue the card; every tap is real.**
3. Measure `getComputedStyle` of `.dlg` and every scroll/option container, plus option rects and `elementFromPoint` (`hit`). Then 4 mouse wheels over the panel, and measure again.

## Results (files `E-S5F-kpanel-*-geom.json`: `before` / `afterWheel` / `scrollers`)
| case | dlg classes | `.body` (scroller) | options before | after 4 wheels |
|---|---|---|---|---|
| LIVE «Lễ Phật đản» wc-phat-003 | `dlg kpsc kpanel kesdlg kdscroll kdper kdpbanner kdpall` | overflow-y **auto**, sh 1238 / ch 531 | y 497 (hit) · 678, 859, 1040, 1221 (hit=false) | scrollTop 707 → y 152, 333, 514 hit=true (all reachable) |
| LIVE «Thái hậu bệnh nặng» wc-thb-001 | same | auto, sh 1146 / ch 531 | y 585 hit · 766, 947, 1128 not | scrollTop 615 → 151, 332, 513 hit=true |
| LIVE cpu 6x | same | auto | same as row 1 | same, all reachable |
| old build bd3e06b4 (E-FS2 era b=565f537ce8b2, served locally) | same + kstage khdlg | auto | y 515 hit · 696…1058 | reachable |
| LIVE, classes **stripped** to `dlg kpsc kpanel` (the E-FS2 class list) | dlg kpsc kpanel | auto, sh 1481 | **x 325 w 530** at y 739, 920, 1101, 1282, 1463, all hit=false (= the E-FS2 geometry: x 325 w 530) | scroll still works on LIVE |

Panel: `display:flex; flex-direction:column; overflow:hidden; height=min/max=574px` (--kph `min(calc(100dvh - 32px),max(420px,calc(70*8.2px)),720px)`); the modal parent is `position:fixed` 1180x820.

## Reading
- The E-FS2 dumps show class `dlg kpsc kpanel` (Thái hậu: `+kgiftdlg`) with **no `kesdlg / kdscroll / kdper`**. Those classes come from post-render kit hooks (`kitDlgFit` adds `kdscroll`; `kitDpApply` adds `kdper`, the person column). When the hooks run (every path I can drive), the layout is healthy. When the classes are missing, the options fall to the E-FS2 geometry (full-width 530 px cards under a tall figure).
- E-FS2 also says "3 wheels did nothing". On LIVE, `.body` still scrolls even with the classes stripped. So the E-FS2 dead end needs a second factor I could not recreate: the hooks skipped AND `.body` not scrolling (another inline style or state, or the kgiftdlg path).
- **What would catch it next time:** on a nohit, dump `d.className`, `getComputedStyle(#mb)`, `#mb.scrollHeight/clientHeight/scrollTop` before and after a wheel, and whether `kitDlgFit` / `kitDpApply` ran (`d.__kdpN`). The harness dump has no computed styles today; `probe/kp.txt` is a drop-in function for that.

## Files
- `E-S5F-kpanel-phat-LIVE.png` (card as shown) · `E-S5F-kpanel-phat-LIVE-afterwheel.png` (after scrolling: last options reachable)
- `probe/inject.js` (LIVE, profile with the E-FS2 save) · `probe/inject2.js` (any URL + dump ls) · `probe/inject-strip.js` (STRIP=1) · `probe/kp.txt` (geometry and computed-style reader) · `probe/probe.js`, `probe/geo.js` (save resume)
