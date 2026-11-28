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
