# E-FS2 #kg82 Cờ probe (29/11, ROOT Foreman E request 03:06Z, 30 min timebox) — NO HOOK REACHABLE

Source facts (newest LIVE build 7215a9bf242f, index.html):
- The Cờ board is the gomoku engine `kgGomoku(b,env)` (7x7, KG82_ENG.gomoku), opened by `kg82Play('co7', onEnd)` (Thử tay) or `pmKyRun` (Cờ in a person act).
- A player tap is ignored while `lock` or `over` is true: `cells.forEach(c=>c.onclick=()=>{if(over||lock)return; ...})`.
- `lock` is set only by `oppTurn()`. With no friend net (`KG82.kyNet` null) `ME=1`, black moves first, status line `#kgkysc` shows `●` / «Đến lượt ngươi.», and `lock` starts false. With a net (`kyNet.side===2`) `ME=2` → `oppTurn()` at start → `lock=true` until the friend's move or `N.mvWait` ms of silence, then the AI plays.
- Status sign only (no text): `#kgkysc` text ● / ○ … / ★★★ / ★★ / ✗; the sentence is in its title / aria-label.
- The life-4 frozen board (stuck-1.png) shows 0/10 with all 49 cells enabled and hit; the `#kgkysc` line is not visible in the shot, so whose turn it was is NOT readable from the dump (`top` lists els only). A shot of `#kgkysc` text / title at that moment would tell.

Probe (co7probe.js): opens the page on a loaded profile and calls kg82Play('co7'). On the TITLE screen (no life started) `kg82Play` does not create `#kg82` (needs S/R + #ov of a running life), even with a dummy #ov injected → no board, 0 taps possible. A real hook needs a started life (harness-side) → not reachable in 30 min. Life-8 watcher stays.
