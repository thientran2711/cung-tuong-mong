# E-FS2 PLAYSTOP «dialog with no reachable button» — geometry + CSS notes (29/11 ~04:55Z, build 565f537ce8b2)

Source: dumps E-FS2-ipad-10-nohit-*-dump.json (top = hit-test of the dialog's tappables), shots E-FS2-ipad-10-nohit-*.png, and CSS of the served index.html (newest LIVE 63bf7a613e4d fetched at 04:50Z carries the same rules).

Dialog «Thái hậu bệnh nặng» (class `dlg kpsc kgiftdlg kpanel`, no id; also «Lễ Phật đản» = `dlg kpsc kpanel`):
- Panel rect from the shot: x 308–872, y 120–697 → height ≈ 577 px on the 820 px iPad screen (fits; centred).
- Options sit far outside it: «Tự tay hầu thuốc suốt đêm» r=[325,1151,530,173] (y 1151–1324), «Mua thuốc quý dâng thái y» r=[325,1332,530,173] (y 1332–1505): 454 px below the panel bottom (697) and 331 px below the screen bottom (820). hit=false for both (elementFromPoint ≠ the button); «Lễ Phật đản»: options at y=1096 and y=1277 (same picture). No `kit-x` ✕ among the els, no `.kpscene` close.
- Visible: only the tall character portrait (figure) fills the panel body.
CSS (index.html):
- `.kpanel{...overflow:auto}` is overridden by `.kpanel{box-sizing:border-box;width:var(--kpw)!important;...;height:var(--kph)!important;min-height:var(--kph)!important;max-height:var(--kph)!important;display:flex!important;flex-direction:column;overflow:hidden!important}` → the panel is a FIXED-height flex column with overflow hidden.
- `.kpscene .dlg.kpsc{max-width:min(440px,44vw);max-height:calc(100dvh - 16px)}`.
- So whatever is taller than --kph is clipped unless a child (the body that holds portrait+options) is its own scroller. The dump shows the options laid out at y>1100 inside a ~577 px panel → the body/options container is NOT scrolling (3 wheels over the panel + its scroller did nothing: harness «nothing scrolls»). The computed overflow of the inner container was not captured (dump has no computed style); a DOM probe on the next occurrence is needed: document.querySelector('.dlg.kpsc').querySelectorAll('*') with scrollHeight>clientHeight and getComputedStyle(overflowY).
Repro on LIVE 63bf7a613e4d: not yet tested (life 10 died on the mismatch; life 11 runs the newest LIVE on harness e0cad544).
