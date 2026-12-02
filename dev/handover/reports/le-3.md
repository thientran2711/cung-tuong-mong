# LE-3 — account E lander (Foreman E2 root-c3 child), session_01DgYSWkuDzQsp4vybBqTean
PRIORITY #1 CHECK: OD n/a (lander continuation) | main LIVE 98fc3b0d | review/* le2-bundle-3 4cece44642 (★ READY with MAIN 220), le2-bundle-4 7e05d1473, e2-logsync-family-rv-e2 5fb2d302 (RV-E2-63 PASS) | claims: LE-2 session_01DgYSWnG7t1P185aeywrGg7 rolled → LE-3.
depth 4 (limit 8). START_CTX ~4 % (estimate; used_tokens reads 0; 1M window) → roll at ~44 %, ceiling 60 %.
Fresh container: /home/user/wt rebuilt (ho, b3, b4); LE-2 scratch tools/logs gone.

## BUNDLE 4 — log
- (01/12 ~22:20Z) merged e2-logsync-family-rv-e2 5fb2d302 + RV-E2-63 rtNgBack lwOf(acc,…) line → 6c2aefc8 (only CHANGE/index/sw conflicted). Push + local test server refused by the auto-mode permission classifier until sếp allowed the push (02/12).
- (02/12) pushed 6c2aefc8. Bundle 3 4cece446 is LIVE; LIVE now 7b45d484 → restack 9256bf1f (built-only conflicts; CHANGE = 3 own lines [home-guest, summons-2, logsync] on top of LIVE). Static: FF ✓, 0 deleted, syntax ok.
- logsync-owner.test: on 9256bf1f FAIL 20/30, all «(c) her chain: sac replay ≠ header». Bisect: logsync alone 29/29 PASS; 6c2aefc8 (old base) 30/30 PASS; bundle 4 on 918e1419 30/30 PASS → break comes with LIVE F-PNUM (7b45d484): jlogsync lsSnap now reads rkVal (Sắc = effSac) while the test header read S.sac. Test-only fix 944937bc (header = rkVal, the bar's value): b4 PASS 30/30; LIVE still FAIL (the real fault this unit fixes). FOR FOREMAN E2: note to the logsync owner.
- Local http.server still refused → tests run on file:// URLs (backlash-parity / card-npc-play / ptime / receiver-choice take file paths; quickcheck serves itself).
- Legs A/B (file:// builds, same test files): card-npc-play #13 PASS («mother gets 1 · plays true»). ptime.test crash «reading 'run'» = LIVE same → not the bundle's. receiver-choice b4 3 FAIL ⊂ LIVE 7 FAIL (same lines: open-list gap, unclassified tyrob/tyrobl/…, BAL.rcv.kw copy) → LIVE-side.
- backlash-parity: b4 2/5 PASS, unit alone d0fe9ee8 5/5 PASS (no jcardv2 there). Cause: N16 jcardv2 rtNgNpcRes wrapper → cv2NgNpc(acc) may play the accuser's oiled-bowl card at random → clean rtNgNpcAuto row 0/0 (a real road, not a backlash fault). Test fix 63144748 pins NPC hands (cv2NgGet=null) like rtNgScene/rtAfter: 3/3 PASS.
- qc --runs 5 on 9256bf1f: browser + old save + perf PASS (render 233/211, tab 352/333, buổi 1518/1258, tasks 20/17); CORE G4 fails 90 crawl (watchdog 1942 s), 92b look-family 2, 95 next-dead FIX-6 4, 96 text-hygiene 1 — all on LE-2's LIVE list; single hooks can't run on file:// (TimeoutError) → A/B = full quickcheck on LIVE.
- LIVE moved to ba9c62c8 (kit-q-raw) → restack b6449c36 (built-only; FF; 0 deleted). Running: qc ×5 exact sha → qc on LIVE (G4 A/B) → role-parity b4 then LIVE (sequential).
