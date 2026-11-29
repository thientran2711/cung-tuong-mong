# B-PLAYSTOP-ROLES — play-stopper hunt, B role/NPC area (flight, brief dev/handover/briefs/b-flight-seats.md §D)
PRIORITY #1 CHECK ('playstop' roles): OD 0 | ledger 0 | claims 8 | main 0 | review/* 0 (brief header) — reuse robot-rt.js real-tap lives + existing role tests.
Seat: session_01N1tNP5VRbxaSZKxTkAhSFv · depth 6 · START_CTX ~4 % (rollover at ~29 %, ceiling 60 %) · LIVE 3211955a.

## Log
- 28/11 18:55Z start. Lives running on LIVE 3211955a (local serve): cnv (cung nữ) Fold rand s11, cn (sủng hạnh consort) iPad rand s12, slice 400 buổi, stuckMin 6.
- 28/11 19:50Z interim (LIVE 3211955a = build 9a0cd17d/38d82afd6610, served locally):
  - cnv (cung nữ) Fold rand s11: 211 buổi, year 2, 0 game bugs, 0 unsticks — clean so far.
  - cn (consort) iPad rand s12: robot looped 50 min on tú nữ day 1–3 «Đông sở» stage (NO-EXIT ×2 game/harness lines, 410 unsticks, buổi 3).
    VERDICT: NOT a game play-stopper. Own probe /home/user/wt/psr/probe/walk.js (robot's save + profile, iPad 1180×820, real mouse taps): 3/3 walks
    played the same stage through (hand card → ✓ → evening talk; talk plaques «Ta nói …» → lift → ✓ → result «Tiếp ▸» → edict «Đã hiểu» → Quý nhân).
    Note: on the talk (kspick) evening the plaques show only after ~8–10 s (scene painting); the robot's 30 s NO-EXIT plus «unstick» taps on hand
    cards / backdrop keeps re-lifting cards → harness loop. → FOR robot owner (Foreman E harness): robot-rt does not play the kstage Đông sở hand on iPad.
  - Parking lot (wording, not a stopper): a tú nữ is named «Đáp ứng Độc Cô Dung Âm» in the Trò chuyện result card while still a tú nữ (rank title before she holds it).
  - Known LIVE 404s seen (owned by FLIGHT-OFFLINE): /img/kit/ico-download.webp, leading-slash «/https://ctm-img…», plus NEW /img/kit/emo-fx/binh.webp ×100.
  - Now running: cnv iPad sens s13.
- 28/11 20:45Z (LIVE now 51a310e2, served from a sparse worktree):
  - tt (consort) Fold sens s21: 57+ buổi, tú nữ days passed on Fold, 0 bugs. cnv (maid) iPad rand s14: 161 buổi, 0 bugs, 0 unsticks.
  - Old-LIVE cnv iPad sens s13 (76 buổi): one «two-tap plaque … «Chọn» … lift stays» on .kfoc «Cúi đầu lui tránh» (meeting Hoàng thượng) = FALSE POSITIVE:
    the act ran (trace: next screen «Bỏ qua · kết quả thường» = its result play); plaque stays lifted while the result plays. → harness (posted FOR FOREMAN E in MAIN_STATUS 20:02Z).
  - Forced-state tests on LIVE dev/index.html: npc-harm-heat ALL PASS · charge-followups (accuse / mua chuộc / pieces) ALL PASS · maid-mis-away PASS ·
    law1-gifts: only the known law-1 one-way scan gaps (3: gift-disliked regard, RITE guest gift, jveil.js:211 unclassified) — parity, not a stopper (T3 family).
  - person-frame-tap.js FAILS on LIVE 3211955a AND 51a310e2 = TEST DRIFT: its forced nextBuoi now lands on the night card-flip scene «Thẻ bài được dâng lên
    Hoàng thượng» (kcf-cards, «Chạm để bỏ qua» present) which covers the focus ✕ the test probes; not a player stopper. → test owner (sansang-music-fix family) to add the flip skip.
- 28/11 21:45Z (LIVE 51a310e2):
  - tt consort Fold sens s21: 305 buổi, 0 stoppers. Bugs logged are all KNOWN / owned: gift picker «kipgo» off-screen + «Gửi quà mừng» re-open ×3 (KK77 family);
    «Xóa dấu vết» / «Xử nhân chứng» plaque «lift stays» (two-tap «Xóa dấu vết» family, MAIN_STATUS 17:09Z; same result-play false-positive pattern).
  - cnv maid iPad rand s14: 400/400 buổi, 0 bugs, 0 unsticks.
  - cn consort iPad sens s22 with pick= NPC acts (Trò chuyện|Biếu|Tố cáo|Mật báo|Hành lễ|Thỉnh an|Nương theo|Giao hảo|Hầu chuyện|Rỉ tai|Mua chuộc): 72 buổi, 18 forced picks,
    «Trò chuyện với cung nữ» plaque «lift stays» = false positive (trace: next .kfoc «Bỏ qua · kết quả thường», then the room); Đông sở hand «nothing lifted» = the iPad Đông sở harness family.
  - RESULT SO FAR: 0 game play-stoppers in B's role/NPC area on LIVE 3211955a + 51a310e2 (≈1 300 buổi over 6 lives, Fold + iPad, maid + consort + tú nữ days). No fix branch opened (nothing to fix).

## HANDOVER (21:45Z, context 28 % ≥ START_CTX 4 % + 25 %) — for the successor the coordinator opens
- Not yet covered: Fold cover 904 wide; eunuch-side roads only met as NPCs (no eunuch player origin exists: ORIGINS = tt dtq muoi cn nc td ch thd + cnv); Thái hậu/Hoàng hậu standing deep states (row 9 net lands via LR-RULES-3).
- Next lives to run (robot-rt.js on a sparse worktree of LIVE, python3 -m http.server, ≤ 2 browsers): Fold-cover 904×? maid life; iPad td/ch consort to year 3+; pick= «Tố cáo|Mật báo|Mua chuộc» on a cnv life (maid betrayal / accuse road, j42 srvTalk).
- iPad consort lives: robot-rt loops on the tú nữ «Đông sở» kstage (harness, FOR FOREMAN E) — use Fold for consort lives, or bot=sens (s22 passed it).
- Probe kept for re-use: the real-tap stage walker (copy in this report's text above: load robot ckpt → reload → tap hand/✓/plaques/«Tiếp ▸»/kscn).

## r2 (successor session_01N1tNP6LizvyyEapSN4YQds · depth 6 · START_CTX ~4 % (rollover ~29 %, ceiling 60 %) · LIVE c2ac3711, build b 821503c9766f)
PRIORITY #1 CHECK ('playstop' roles): reuse predecessor report above + robot-rt.js (review/robot-realtap f65d019b, local copy; only local patch = dev=cover viewport 904x2316 touch, as kit-std-scan names the 904 cover).
- 28/11 21:58Z start. Lives on LIVE c2ac3711 (local serve 127.0.0.1:8811, pin=0): c31 = cnv maid, Fold COVER 904x2316, bot=rand s31, pick=«Tố cáo|Mật báo|Mua chuộc» (maid betrayal / accuse road); t32 = td consort, iPad, bot=sens s32, slice 900 (aim year 3+).
- Known LIVE 404s again (FLIGHT-OFFLINE owns): /img/kit/ico-download.webp, leading-slash «/https://ctm-img…». Also seen «/%23n» 404 (a "#n" used as a URL) — checking source.
- 28/11 22:20Z: t32 (td, iPad) and t33 (ch, iPad) both ended at buổi 1 «Ban hoa — Bị ban hoa, xuất cung» at Điện tuyển (after «Cúi đầu chờ xét»). NOT a stopper: the Hoàng thượng card warns in words («… hoặc bị ban hoa về nhà», «Cẩn thận khi lựa chọn», shot t33 m-new-1-26 looked at). Parking lot (balance, MAIN's call): 2/2 sens iPad tú nữ lives dismissed, one a «Cháu gái Thái hậu». Re-run t34 (ch, iPad) with pick=«Dâng Cầm|…|Tập thật kỹ».
- 28/11 22:20Z: c31 (cover) «BUG game SAVE STALE stored b<1 live b50 (stored clock unreadable)» = HARNESS FALSE POSITIVE: the slot save is now packed by j6 slotEnc («CTMZ» prefix); robot-rt.js CP check does JSON.parse on the raw string → «unreadable» → lag = whole life. Decoded with j6 slotDec: stored clock 1.4.0.2 = live max clock 1.4.0.2 (save follows). → FOR FOREMAN E (robot-rt owner): decode via window.slotDec (or slotGet) before reading the stored clock.
- 28/11 22:30Z FOLD COVER finding (method): robot-rt / realtap run in DIRECT mode (rot.js: navigator.webdriver ⇒ no host frame), so a robot at «904 wide» plays a layout no player sees. In HOST mode (?khost=1) the Fold cover (KIT size 412x1058@2) shows the SPREAD 1180x820 ROTATED at s 0.50 (+ «Xoay ngang…» tip, tap closes it). dev/test/design-scale.js on LIVE c2ac3711: fold-cover {canvas 1180x820, pages 2, s 0.5024, rot true, flow page→page→page, errs 0, ovf false}; fold, ipad, ipad-pro, phone, phone-land all errs 0; right/left page match 100 %. ⇒ Fold cover play = iPad layout scaled: iPad lives cover it. c31 switched to dev=ipad (same save, resume). → FOR FOREMAN E (harness): every robot life is direct mode; Fold 755x1000 direct ≠ the host's one page 590x852 ×1.17 (layout same kv1 page logic, sizes differ) — known? if not, a host-mode seat is the realistic one.
- Parking lot: iPad tú nữ lives t32 td / t33 ch / t34 ch (pick «Dâng Cầm») / t35 cn all «Ban hoa» at buổi 1 (bot Đàn board 1/10); t36 nc bot=cautious passed (buổi 41+). Warned ending, not a stopper.
- Maid accuse road: on LIVE the maid's Hậu cung › Chủ tử card buttons are «Tìm gặp» / «Ghé cung <palace>» (not «Đến cung nàng thỉnh an»); Càn Ninh (Hoàng hậu) says «Không vào được lúc này: chỉ khi chủ sai» (gate, by design). c31 re-run with pick=«^Ghé cung|Mật báo chuyện|Tố cáo|Mua chuộc».
- 28/11 ~23:40Z RESULTS (LIVE c2ac3711):
  - c31 cnv maid (cover 904 direct → iPad from buổi ~190, same save) bot=rand pick=«^Ghé cung|Mật báo chuyện|Tố cáo|Mua chuộc»: 500/500 buổi, year 4, 2 339 taps, 0 dead, 0 stuck, 0 game bugs (1 = SAVE STALE harness FP above). Maid betrayal road walked by real taps: «Mật báo chuyện của Chu Nguyệt Hoa · Rất vững» (buổi 333, Chung Tú cung visit scene), «Gió lọt» → «Bẩm chủ, khai kẻ mua chuộc» ×2 (buổi 272, 318); life went on each time. «Tố cáo … trước Hoàng hậu» not reachable: Càn Ninh «chỉ khi chủ sai» (gate, by design) — 11 «Ghé cung Càn Ninh» taps closed by «Lui» cleanly.
  - t36 nc consort iPad bot=cautious: year 3 reached at buổi 301, 0 dead, 0 stuck; bugs = kipgo (KK77 family, known) + SAVE STALE (harness FP). Continuing to 900.
  - t37 ch iPad cautious: «Ban hoa» buổi 1 again (Đàn board 2/10). iPad td/ch to year 3 is NOT reachable by robot-rt: the bot cannot play the timed Đàn board on iPad (1–2/10 in 4 tries) and «Cúi đầu chờ xét» (no test, capped by art level) → ban hoa 2/2. → FOR FOREMAN E (harness): Đàn board on iPad pointer. Parking lot (MAIN, balance): «Cúi đầu chờ xét» dismissed 2/2 sens lives incl. a Thái hậu niece.
  - Now: t36 (iPad nc → 900), t38 (iPad thd cautious, 600).
- 29/11 00:20Z (old LIVE c2ac3711 lives closed): t36 nc iPad cautious 605 buổi, YEAR 5, 0 dead, 0 stuck, bugs = kipgo (known) + SAVE STALE (harness FP); f39 nc Fold sens 216 buổi, year 2, 0 dead, 0 stuck, bugs = 2× «picker stalled on .kmov» (harness: «Cáo bệnh» card zero-size during the night-prep slide; the «Chuẩn bị thị tẩm» hand of 4 cards is on screen and tappable, shot m-new-8-33 looked at) + kipgo + SAVE STALE.
- LIVE moved to b6d0d649 (LC39 ui34 + save unit; build b 7a717178dfed). New lives on it: n40 cnv maid Fold rand pick=«^Ghé cung|Mật báo chuyện|Tố cáo|Mua chuộc»; n41 nc consort iPad cautious.
- 29/11 01:50Z on LIVE 6e12f22e (b d7d5fa351a4d), saves of b6d0d649 lives resumed on the new build (old-save load OK, no SAVE REWIND): n42 cnv maid Fold rand 400/400 buổi (191→400), year 3, 2 036 taps, 0 dead, 0 stuck; bugs = SAVE STALE (FP) + kipgo (known) + «area tap would have landed on a button» (harness guard). n43 nc consort iPad cautious 301 buổi, year 2, 0 dead, 0 stuck; bugs = SAVE STALE (FP) + kipgo. Maid picks: «Ghé cung» Trường Xuân ×13 / Khải Tường ×8 / Càn Ninh ×7, all closed cleanly.
- RESULT r2: 0 game play-stoppers in B's role/NPC area on LIVE c2ac3711 + b6d0d649 + 6e12f22e (~2 900 buổi over 9 played lives; iPad, Fold, cover via host design-scale). No fix branch (nothing to fix).

## HANDOVER r2 (29/11 01:50Z, context ~24 % ≈ START_CTX 4 % + 20 %, closing before the ceiling; LIVE now dfb37c08) — for the successor the coordinator opens, if any
- Covered: Fold cover (= host-rotated iPad spread, design-scale.js host PASS 6 devices); maid betrayal / «Gió lọt» follow-ups by real taps; iPad consort to year 5; old-save load across 2 LIVE moves.
- Not covered / blocked: iPad td/ch consort to year 3 — robot-rt cannot pass the tú nữ selection on iPad (timed Đàn board 1–2/10; «Cúi đầu chờ xét» → ban hoa); «Tố cáo … trước Hoàng hậu» (Càn Ninh gated «chỉ khi chủ sai»: needs a state where the master sends her). Next: re-run one maid + one consort life on the newest LIVE (dfb37c08+).
- FOR FOREMAN E (harness, not game): (1) SAVE STALE false positive — decode «CTMZ» saves with j6 slotDec before reading the stored clock; (2) all robot lives run DIRECT mode (no rot.js host frame); (3) iPad Đàn board unplayable for the bot; (4) «picker stalled on .kmov» while a slide passes (Fold night prep).
- Parking lot (MAIN 195, not code): 6/7 iPad tú nữ bot lives «Ban hoa» at buổi 1 (warned in words; incl. a «Cháu gái Thái hậu»); «/%23n» 404 (a "#n" fetched as a URL) beside the known FLIGHT-OFFLINE 404s; a tú nữ named «Đáp ứng …» in a Trò chuyện result (predecessor note).
- Run kit (container-local, gone with the container): robot-rt from review/robot-realtap f65d019b + local dev=cover viewport patch; runner loop `until node dev/test/robot-rt.js <url> <out> life=<id> pin=0 stuckMin=6 resume=1 …; do sleep 5; done`; serve LIVE with python3 -m http.server from a worktree of origin/main.
