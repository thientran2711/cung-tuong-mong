# PROGRESS — review/notice-fix-w (worker NOTICE-FIX-W, coordinator MAIN 212, reviewer RV-213)
PRIORITY #1 CHECK ('notice-seq'): audit dev/handover/reports/notice-seq.md @ c2f60684 | main none | review/* none (review/notice-order* = other matters) | claims NOTICE-SEQ audit (done). prio1.sh: 'npcDeathNote|tang lễ|dieMk' OD 1 · 'caseResolve|án trộm' 0 · 'quốc tang|băng hà' D32 succession card exists (reused, unchanged) · 'catchIll|illness sign' jillcure r4 (reused) · 'kcDien|mốc giữ thẻ' 0 · 'rcvNoO|ptExpire' 0.
KIT CHECK: reuses kitNotice (jnotice), log/Sổ ghi, PEND saveable cards (mkP/pushDil), the DOOR illness card (jillcure), the act result card (j63 resultShow via kaOptNote). No new kit part, no CSS.
START_CTX ~4 % (1M window).

## Done (audit rows)
| row | fault | fix (owner function) | files |
|---|---|---|---|
| 2 | NPC death: no line, no cause; gossip ×3–4 | ROOT (probe life, 8 consorts dead in 2 y, dieK unset): jcover covKill set alive=false with no mark → dieMk «murder» + cause as the world saw it. ONE sweep jnotefix dthNoteSweep after every buổi: step 1 death line + kitNotice (age, cause), no 2nd Sổ line if the site wrote one; step 2 next buổi = tang lễ by kind (thường / Hoàng hậu / hoàng tự / tội / ô nhục). Gossip «vì X qua đời» only after step 1, once per dead person | jnotefix.js (new), jcover.js, jbal2.js BAL.dth.note |
| 3 | punishment without crime; case closes w/o verdict | j92 caseVerdict (finding line → punish naming the item); her card before the punishment card (j92 guilty, jlost hearing card order); jlost uses it; ngự khố case end names the thief / scapegoat / «không tra ra kẻ gian»; guard: a theft punish outside a case → console error | j92.js, jlost.js, jworld2.js, jnotefix.js |
| 4 | «56 phần; mốc 50» yet rejected + false «Vì sao» | kcTrialW: «mốc tính cơ giữ thẻ, chưa phải chắc đỗ» + real reason; joi Vì sao = the roll when she had a chance | jkc.js, joi.js |
| 7 | one missed visit = 2 reasons; visit while in Tân Giả khố; glued into act results | ptOrdTick runs «Từ chối» silently (PT.late) → jrcv writes no «cáo bận»; no «ghé chơi» while lãnh cung / Tân Giả khố; deadline line marked kpt → never an act result sentence (KA_WXRX) | jptime.js, jrcv.js, j63.js |
| 9 | Emperor death in one OVER card | j3 monthTick → jnotefix empDieSeq: card 1 «Tin dữ từ Càn Thanh cung» (age, cause) → card 2 «Quốc tang» (mourning + di chiếu heir) → unchanged emperorDies (j99succ choice / her fate). PEND empSeq (save/load safe). Not for abdication/deposition, not co-op | jnotefix.js, j3.js |
| 11 | illness: no sign / Thái y; result row = odds text | catchIll (her): sign sentence, no name; the self-opening card starts «Thái y … bắt mạch xong, tâu: ngươi mắc …» (jillcure illSeen); cure cards' result = real outcome (treatGo → a.ow/a.ol); group: kaPromiseW drops «X: <odds>» chance pieces on every inner-roll card | j13.js, jillcure.js, j2.js, jthaiy.js (export docName) |
| 12 | «người hầu của undefined»; «tát vì bị X đánh» | jnroad uses NM (Thái hậu); slapGive drops a why that already names the striker | jnroad.js, jface.js |

Not mine: rows 1/5/6/10 (Foreman D), 8 (PREG-CARD).

## Tests
- dev/test/notice-fix-w.js (Fold 755x1000 + iPad 1180x820): all checks PASS ×3 runs, 0 page errors.
- dev/test/notice-fix-w-shots.js (HOST mode, built root): Thái y card, death notice, Emperor cards 1–3 on Fold + iPad, 0 page errors (shots in worker scratch, looked at).
- dev/test/charge-scan.py: same as main (proof_generic 3 pre-existing jreignend).
