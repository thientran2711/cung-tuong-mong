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
| add-on (MAIN 213) | TEXT-HYGIENE G4: built [tinbao] line 124 > 110 («Sang buổi trưa, ngươi vẫn ở Tân Giả khố. Nước giặt … đứng canh.») | jnotice kitNotice (the ONE notice entry) fits every chip line to BAL.noise.text.lineMax.tinbao by whole sentences (else cut at a word + «…»); the full text stays in the panel. Whole group: every caller of kitNotice / kitLineToast / kitLine | jnotice.js |

## More results
- Merged LIVE origin/main a2e40e74 (built-only conflicts + j13 ILL-ROOT: main's treat kept, outcome reporting re-applied on it).
- dev/tools/illness-sign-scan.js: 117 cases, 0 gaps, 0 page errors. dev/test/text-hygiene.js --static: PASS, 0 new. dev/test/charge-scan.py: same as main.
- dev/test/notice-fix-w.js: PASS (incl. hyg: reported line + 60 longest place-name fixtures, 0 over 110).
- Real-tap robot (pin review/flight2-harness-pin robot-rt.js + audit notice-log.js recorder, pin=0, served worktree):
  · Fold sens seed 31, 260 buổi (to 2/12): LIFE DONE, stuck 0, bugs 0; no «cáo bận» doubles, 0 «undefined».
  · iPad cautious seed 47: hard-stopped by the harness BUILD MISMATCH (I rebuilt mid-life — my mistake), before that: Hoàng hậu death line + notice, then the world's Quốc tang; theft finding before the punishment naming the item; 19 expiries, 0 doubles.
  · iPad sens seed 61 origin ch, stopped at 2/6 when MAIN 213 cut the seat: theft ×2 finding → punishment (item + owner named); consort death «Quý nhân … qua đời, hưởng dương 20 tuổi. Nguyên do: được tìm thấy chết … chưa rõ kẻ ra tay» → next buổi «Tang lễ …»; 25 expiries, 0 doubles; 0 «undefined».
- Note for the reviewer / coordinator: the probe life showed witness killings (jcover covKill, NPC covNpcTurn) killed 8 consorts in 2 years on one seed — not a notice fault (now told), but a balance question for its owner.

## HANDOVER (seat cut by MAIN 213 ~05:45Z; START_CTX ~4 %, stopped ~30 %)
State: all audit rows 2/3/4/7/9/11/12 + the TEXT-HYGIENE add-on are DONE and pushed; tests green. Nothing half-done in code.
Left for the successor (only if RV asks): (1) one clean real-tap pair to 2 years with RT_NOTICE (Fold + iPad) on a build that is NOT rebuilt during the run (serve a copy: `cp -r` the worktree root or rt-serve-build.sh); recorder tools: handover branch dev/handover/reports/notice-seq-tools/ (notice-log.js + seq.py; hook = 1 line after SAVE_OBS in robot-rt.js); (2) the done line in MAIN_STATUS + send_message to MAIN 213 and RV-219.
Overlap: Foreman D review/d-notice-fix touches only assemble.py's module list + built files with this branch (rebuild-only conflict).
