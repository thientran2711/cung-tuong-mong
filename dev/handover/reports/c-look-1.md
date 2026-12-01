PRIORITY #1 CHECK ('c-look|look-gate|LOOK-GATE'): OD 0 | ledger 0 | claims 3 (C-LOOK-1 own claim + FOREMAN_C lines) | main 0 | review/* 0 | archive 2

# C-LOOK-1 — real-art LOOK gates (Fold 755x1000 + iPad 1180x820), 01/12 15:25Z
Seat: C-LOOK-1 session_01PEhRbtUKr6XGnZ4WS5uGvK (opus), Foreman C ROOT5. Order: MAIN 219 01/12 14:45Z job (1).
Method: each branch built on this box (bash dev/site/build_site.sh; CDN reachable, assets.json from CDN), the project's own test robots driven with
the CDN stub REMOVED (local copies dev/test/_cl-*.js = same test + Chromium through the box proxy; not committed), real CDN art confirmed in every shot.
Every shot was looked at 3 times: (1) a contact sheet of all hosts, (2) the full-size shots of the crowded hosts, (3) a re-check of each finding against the test numbers.
Shots: https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/<file> (all 43 files listed per gate). Wipe after the verdicts land: python3 dev/site/cdn_sync.py --wipe-review c-look-1.

## Gate 3 — lb1-7 card flip MOVE = review/kit-flip-move-r4 (B keeper B-KIT-ROWS-14)
Shot sha fd418579 (13:49Z). Head is now c2b6dcfa (14:58Z); delta fd418579..c2b6dcfa = the ✓ placement (kitHandConf) + kit-hand.js test + KIT.md line only → no layout change, so this verdict holds for c2b6dcfa.
Robot: SHOTS DSF=1 node dev/test/kit-flip-move.js index.html (real art) → ALL PASS: Fold 38 hosts / iPad 37 hosts, M1 face 0 · M2 name 0 · M3 lost 0 · M4 0 · M5 speech 0.
Looked: talk held (two-box) — Fold: card sits between the two heads, above both speech boxes; iPad: card in the free right column next to the visitor, both boxes clear.
Stage hosts (rcpacc, cmBrawl, cmTd, ttw, nfsum, c1b court …): faces, name tags, speaker portrait and story-box lines all visible; iPad cards go to a free side column; [1] iPad odds row («Có cơ», «Tùy duyên», «Vững») now inside the card.
VERDICT: **LOOK OK** (FOR FOREMAN B). Note, no change asked: on Fold a short turned card keeps the full card height, so the lower half is blank (dongchi, tt1, vulan, thInv …). That is a looks choice for sếp, and the card covers nothing.
Side find (FOR FOREMAN D, maybe only the robot's forced params): fold/ipad PEND td1 story line reads «đang bị người của undefined truy sát».
Shots: https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-fold-talk_held.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-ipad-talk_held.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-fold-rcpacc.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-ipad-rcpacc.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-fold-ttw.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-ipad-ttw.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-fold-cmTd.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-ipad-cmTd.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-fold-cmBrawl.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-ipad-cmBrawl.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-fold-dongchi.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-ipad-dongchi.png · all hosts: https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-sheet-fold-0.jpg https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-sheet-fold-1.jpg https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-sheet-fold-2.jpg https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-sheet-ipad-0.jpg https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-sheet-ipad-1.jpg https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/flip-sheet-ipad-2.jpg

## Gate 2 — story-spine «Việc tháng» chip (Fold) + chip state «kẻ thù ra tay» (FOREMAN D)
review/story-spine-c is NOT pushed yet (STORY-SPINE-F session_01964izDNmi1UNmmriPGUdEs building it) → formal gate = **WAIT story-spine-c**.
Pre-look on the same parts: local scratch merge a3de37b3 = review/story-spine-b c6695fbf + review/kit-hud-slot2-fold 061a24ba (assemble.py = 061a24ba list + jssdat/jssdat-a/-b/jss last; rebuilt). Not pushed.
Robots (real art): story-spine-emtap.js → EMTAP PASS (pick vừa) Fold + iPad; story-spine-chipstate.js → CHIPSTATE PASS 5 states × 2 devices.
Looked:
- Fold layout FIXED: chip sits in the mood row LEFT of «Sắc phong», inside the frame; no full-width row; no page shift in the chip detail. iPad unchanged, LOOK OK.
- Fold STATE NOT SHOWN: in the enemy month the Fold chip reads «Việc tháng còn 3 tuần», word for word the same as an ordinary open month (DOM «Việc thángcòn 3 tuần» in both states). «kẻ thù ra tay» and the odds word («Khó lường») show only in the tap detail. iPad shows «… · kẻ thù ra tay · còn 3 tuần ▮▮ Khó lường».
- Fold «Bị vu oan» hand: the vừa card «Xin tra sổ Kính sự phòng · vừa» runs past its card bottom — the «Bại / Danh –» row is cut at the bottom edge.
- Both devices: the «!» notice button sits over top-bar text (Fold covers the end of «Quẻ Thượng (Tài nghệ)»; iPad covers the «B» of «Buổi sáng»).
VERDICT (pre-look, carries to story-spine-c if built from these parts): **MOVE**
  [S1] FOR FOREMAN D (data, B offered the hook): Fold short form in the ENEMY month must name it — e.g. «Việc tháng · kẻ thù ra tay» (hook `vs` + samples 4th field, B-CHAIN-3 14:15Z), so the player sees the enemy month before the tap (law 3).
  [S2] FOR FOREMAN B (kit card fit, law 10): Fold tier card body overflows the card (vừa card, last row cut) — fit/clamp the hand card text, whole group.
  [S3] FOR FOREMAN B (kit top bar): «!» notice button covers top-bar words on Fold and iPad — keep it clear of the text.
Shots: https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/chip-fold-enemy-top.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/chip-ipad-enemy-top.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/chip-fold-enemy.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/chip-ipad-enemy.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/chip-fold-open.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/chip-ipad-open.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/chip-fold-done.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/chip-ipad-done.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/chip-fold-vuoan-card.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/chip-ipad-vuoan-card.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/chip-fold-detail.png

## Gate 1 — ev-talk-2 after B re-lays the card (MAIN 219 07:55Z (a) [1]–[4])
review/ev-talk-2 is still b1fa99df (not restacked on the re-laid kit) and kit-flip-move-r4 is not yet KIT READY → formal gate = **WAIT** ev-talk-2 restacked on K-FLIP-MOVE r4 KIT READY.
Pre-look: local scratch merge c873178c = kit-flip-move-r4 fd418579 + ev-talk-2 b1fa99df (only assemble.py / CHANGE / built files conflicted; union + rebuild). Not pushed.
Robot (real art): TALK_SHOTS=1 dlgs-play.js, 9 families (j68 ky j70 j71 j72 j7 wc nr rd) Fold + iPad → pass 527 / FAIL 1: Fold nr:tt_co_5#0 «card flips big (portrait)» — the moved card measures 178×176, not portrait.
Looked, against the 07:55Z list:
  [1] iPad odds row inside the card — FIXED (j7 «Tùy duyên», j72 «Có cơ»).
  [2] turned card over the speech boxes — FIXED: every family, both devices, both boxes, the faces and the names stay visible.
  [3] nr Fold title vs the TRẦN NỮ seal — MOSTLY FIXED: «Chương 5 …» is now clear; the seal still sits on the plate's right end, touching the end of line 1 («… tay cha»»).
  [4] Fold hand-card titles past the rule — FIXED (j70 «Lấy kế trả kế…», «Đề phòng…» stay inside).
  [5] NEW, Fold: in j71 / ky / wc the turned card is so narrow that «không» breaks into «khôn / g» (Tốn and Được rows). The card title «A» is the robot's sample card; the narrow fit is kit.
VERDICT (pre-look): **MOVE** FOR FOREMAN B (kit): [3] keep the seal clear of the title plate (nr Fold); [5] the turned card never breaks a word (min width = longest word, or the wording wraps by word), whole group. Then restack ev-talk-2 (FOREMAN D) and I re-look.
Shots: https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/talk-fold-j71-flip.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/talk-ipad-j71-flip.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/talk-fold-ky-flip.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/talk-fold-wc-flip.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/talk-fold-nr-flip.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/talk-ipad-nr-flip.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/talk-fold-j70-flip.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/talk-fold-j68-flip.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/talk-ipad-j68-flip.png · all families: https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/talk-sheet-fold-flip.jpg · https://ctm-img.victoria-tntt.workers.dev/img/_review/c-look-1/talk-sheet-ipad-flip.jpg

## State / next
C-LOOK-1 waits for: (a) story-spine-c from STORY-SPINE-F, (b) K-FLIP-MOVE r4 KIT READY + ev-talk-2 restack. On either push I rebuild, re-shoot with real art, look 3× and re-post here.
Scratch worktrees (this box only): /home/user/wt/cl-kit-flip-move-r4, cl-story-spine-b (a3de37b3), cl-evt-pre (c873178c).
