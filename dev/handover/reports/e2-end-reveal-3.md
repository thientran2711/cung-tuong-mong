# e2-end-reveal-3 — fix of LE-4 bundle-8 finding «giu real tap on the button hit:false» (worker E2-END-REVEAL-3 session_01DgYSWoHFcEBqA4fQuDRK8D, opus, for FOREMAN E2 c5 session_01DgYSWnQKyyBLNBW1bUXfXs → ROOT child 6 session_01DgYSWpcCRMZpSF7MTotKhR)
START_CTX ~3 % · depth 6 · branch **review/e2-end-reveal-3 c64ab6ff** = fix commits 6986a0b9 · bd3494fb · 6f911bd9 (made on review/le4-bundle-8 2f6c7ab7) merged onto B **review/lb1-105-a98 2f8b9145** (unit 85 restacked on LIVE a98f9b96, FOREMAN E2 order 18:41Z/19:40Z); conflicts index.html / sw.js only → rebuilt from source; FF of LIVE a98f9b96 ✓; delta vs 2f8b9145 = E2 files only (jendrevw, jbalge, KIT_REQUESTS, e2-end-reveal.js, e2-endrev-gate.js + built). Normal pushes, no force.
PRIORITY #1 CHECK: OD «kwait / Sửa soạn nhập cung / end reveal» — wait words = dev/site/kwait.js (CTM_WAIT, the ONE wait table); the cover itself = jload KIT §35.3 life gate (#klife, KLIFE); end reveal = jendrevw (E2) + K-END-REVEAL jendrev (B unit 85); scene queue j93 kmFree/kitEndClear; day card j79 §94b #kdaytc | main: same files, no step-aside rule anywhere (git grep KLIFE.go: only jload's own button) | review/*: e2-end-reveal-2-rv-e2 3c800190, le4-bundle-8 2f6c7ab7 | claims: none (this seat).
KIT CHECK: reuses jload life gate (its own exit KLIFE.go), j79 §94b day card (its own close), K-END-REVEAL, §91 end card — unchanged; no CSS, no DOM, no size, no words.

## (1) Root cause
jload KIT §35.3 life gate `#klife.modal.kpscene.kload.klife` («Cung Tường Mộng · Sửa soạn nhập cung», kwait words) is at **z 2147483500** — above the Luân hồi wheel by design, so above EVERY scene `.kmov` (z 9100: death ink, K-END-REVEAL painting) and `#modal` (end card). It covers the screen while the pictures of a NEW life load (≤25 s, «Vào cung ngay» after 6 s). Nothing tells it the life it waits for has ENDED: a death / ending right after start (or a save loaded on its end card) plays its ink, reveal and end card UNDER the cover; the reveal button tap lands on the cover's «Vào cung ngay» (test leg B: giu = first case, right after boot). Second member found by the scan: the life-start day card `#kdaytc` «Ngày 1 — …» (z 12000, takes taps, ~2 s) can sit over the reveal when the life ends inside its 2 s.

## (2) Fix (E2 wiring only — law 9: no kit look/layer changed)
| file | change |
|---|---|
| dev/build/jendrevw.js | `aside()`: when S is dead (not a co-op stand-in, not the life a start() was called from) and the gate is on → `KLIFE.go = true` = the gate's OWN «Vào cung ngay» exit (cover fades .45 s, pointer-events none at once via .kload.out; pictures keep coming, lAfter; `LIFE.again` never re-runs after go). Called (a) in the over() hook the moment the life ends, which also closes `#kdaytc` by its own close; (b) after every render / showModal (outer wrappers, setTimeout 0 after jload's) so a gate started over a DEAD life (save on its end card) steps aside before it paints. `start()` wrapper records the life it is called from (Luân hồi off a dead end card keeps the NEW life's cover — test R1). |
| dev/test/e2-endrev-gate.js | NEW law-11 family test (http only; every picture of the life HELD in the network so the cover is really up; end paintings / kit / ink let through) + a scan of every element drawn over the end scene. |
| dev/test/e2-end-reveal.js | `--url` / `--live` accept an http url (served build: the cover really runs). |
| dev/kit/KIT_REQUESTS.md | K-LIFE-GATE-END (advisory, not blocking): kit keeper may take the rule into jload (no cover on a dead life / `kitLifeAside()`) + j93 kitEndClear closes #kdaytc; then E2 drops its wiring. |
| index.html / sw.js | rebuilt |

## (3) Before → after (law 11, whole family; `node dev/test/e2-endrev-gate.js <http url>`, Fold 755x1000 + iPad 1180x820)
| case | LIVE c1d9d1bd and LIVE a98f9b96 (same both) | BEFORE bundle 8 2f6c7ab7 | AFTER c64ab6ff (×3 runs; also ×3 on 6f911bd9) |
|---|---|---|---|
| E1–E5 live endings (giu · quyen · roi · theo · ht) | end card COVERED by #klife (10/10) | reveal COVERED, tap eaten by «Vào cung ngay», cover still there 4 s later (10/10); roi Fold: #kdaytc over it too | reveal on top, real tap → «Một kiếp nhìn lại», cover gone and stays gone (30/30) |
| E6 death die() → ink → reveal | end card COVERED (2/2) | ink COVERED, ink button eaten → reveal never reached (2/2) | ink on top, tap → reveal on top → card (6/6) |
| E7 lãnh cung for life | end card COVERED (2/2) | ink/reveal COVERED (2/2) | on top, tap ok (6/6) |
| E8 save on its end card loaded under the cover | card COVERED, cover stays (2/2) | card COVERED, cover stays (2/2) | card on top at once, cover never back (6/6) |
| R1 guard: new life from a dead end card | — | — | new life's cover shows (2/2, right) |
| N1 ordinary dialog (not an ending) | covered = loading, by design §35.3 | same | same (unchanged, listed only) |
| drawn over the reveal, AFTER | — | #klife (taps), #kdaytc (taps) | only `.kfxk-g` / `.kfxk-s` z 9439/9445 (fx layer, pointer-events none, sometimes) — no tap-taker |
**(5) A/B LIVE: YES — LIVE a98f9b96 (and c1d9d1bd) already shows the life-start wait card over the end card after an early death (14/14 + dead-save load 2/2).** So this is a LIVE fault the reveal made visible; the fix covers LIVE's end card case too.

## (6) Runs — on c64ab6ff vs LIVE a98f9b96 (served: python http.server from the worktree; LIVE / BEFORE by dev/test/rt-serve-build.sh)
- e2-endrev-gate ×3: **all pass** (20 cases each incl. R1). LIVE a98f9b96: end card COVERED 14/14 + E8 2/2 (6 FAIL). BEFORE 2f6c7ab7: 58 FAIL.
- e2-end-reveal over http ×3 (A run 1: 351 endings; B ×3: giu · quyen · roi · theo · ht · tu · long × Fold + iPad, real taps, giu right after boot): **all pass ×3** (LE-4: 6/6 FAIL). C old saves (file://, LIVE a98f9b96 html): **pass**.
- kit-end-reveal (Fold + iPad): **all pass**.
- dupfn (built index.html): 173 names / 452 defs = LIVE a98f9b96 = bundle 8; no new name.
- quickcheck --runs 3 (live = origin/main a98f9b96): open 2589 ms · old save ok · perf medians new/live render 371/364 ms, tab 527/588, buổi 2678/2889, tasks>200 70/72. Reds, each A/B'd vs LIVE a98f9b96:
  | red | this branch | LIVE a98f9b96 | verdict |
  |---|---|---|---|
  | G4 90-button-crawl rc=143 | hook's own 600 s cap hit, 0 faults; standalone `button-crawl.js --fast`: PASS 0 faults (732 s) | PASS 0 faults (603 s) | box speed, not a fault |
  | G4 92b look-family FAIL | 2/2 runs FAIL, only «Tâm trạng · Ngươi» ✕ | 2/2 runs FAIL, same panel | LIVE-side (RV-E2-85 / LE-4 saw it too) |
  | perf longTaskMax 5849 > 5000 | median 5849 | median 5211 (also > 5000) | box noise; LIVE over the ceiling too |
  | perf one day life tasks>200 80 > 72 | runs 49/80/70 | runs 80/69/… (LIVE has an 80 too) | box noise; median 70 vs 72 |
  The delta only runs on over() (a life end) + one flag check after render / showModal → cannot touch a buổi.
- old-save load: quickcheck «old save ok» + e2-end-reveal C pass.
- Shots (looked at; a98 set /home/user/wt/er3-shots/a98/… incl. Fold tu reveal «Mệnh tận · Liễu yếu gặp sương», cause line, button clear, no wait card; not in git, not uploaded — E has no Cloudflare key): /home/user/wt/er3-shots/after/{755x1000,1180x820}-E{1..7}-{0-ink,1-reveal,2-card}.png + -E8-card.png; BEFORE /home/user/wt/er3-shots/p8732/…; e2-end-reveal shots /home/user/wt/er3-shots/er/. Looked: Fold + iPad giu reveal right after boot = painting under the top bar, «Kết cục · Tà dương cung cũ», line, «Một kiếp nhìn lại» button clear, no wait card; E8 reopened card «Lồng son mở cửa» on top with «Chuyển kiếp»; BEFORE giu Fold = full wait card «Sửa soạn nhập cung … Vào cung ngay» over everything. (Empty portrait frames in the top bar in the after shots = the test holding that life's pictures.)
- SIZE: no size typed → PENDING B kit keeper «SIZE OK <sha>» as for the unit.
- DISK HAZARD: dev/tools/rt-serve-build.sh does not exist on this base; dev/test/rt-serve-build.sh uses --depth=60/--depth=1 (no --deepen) → nothing changed.
- UI tour: E has no Cloudflare key → branch sha posted; MAIN/C-LOOK-1 shoots for the owner.

## Laws touched
1 n/a · 3 PASS (the end's result is seen + tappable) · 4 n/a (no number) · 7 PASS (no words) · 9 PASS (kit parts unchanged; their own exits used; KIT REQUEST filed for the kit-side rule) · 11 PASS (family scan + before/after) · 12 PASS (Fold + iPad looked).
# e2-end-reveal-3 — fix of LE-4 bundle-8 finding «giu real tap on the button hit:false» (worker E2-END-REVEAL-3 session_01DgYSWoHFcEBqA4fQuDRK8D, opus, for FOREMAN E2 c5 session_01DgYSWnQKyyBLNBW1bUXfXs → ROOT child 6 session_01DgYSWpcCRMZpSF7MTotKhR)
START_CTX ~3 % · depth 6 · branch **review/e2-end-reveal-3 c64ab6ff** = fix commits 6986a0b9 · bd3494fb · 6f911bd9 (made on review/le4-bundle-8 2f6c7ab7) merged onto B **review/lb1-105-a98 2f8b9145** (unit 85 restacked on LIVE a98f9b96, FOREMAN E2 order 18:41Z/19:40Z); conflicts index.html / sw.js only → rebuilt from source; FF of LIVE a98f9b96 ✓; delta vs 2f8b9145 = E2 files only (jendrevw, jbalge, KIT_REQUESTS, e2-end-reveal.js, e2-endrev-gate.js + built). Normal pushes, no force.
PRIORITY #1 CHECK: OD «kwait / Sửa soạn nhập cung / end reveal» — wait words = dev/site/kwait.js (CTM_WAIT, the ONE wait table); the cover itself = jload KIT §35.3 life gate (#klife, KLIFE); end reveal = jendrevw (E2) + K-END-REVEAL jendrev (B unit 85); scene queue j93 kmFree/kitEndClear; day card j79 §94b #kdaytc | main: same files, no step-aside rule anywhere (git grep KLIFE.go: only jload's own button) | review/*: e2-end-reveal-2-rv-e2 3c800190, le4-bundle-8 2f6c7ab7 | claims: none (this seat).
KIT CHECK: reuses jload life gate (its own exit KLIFE.go), j79 §94b day card (its own close), K-END-REVEAL, §91 end card — unchanged; no CSS, no DOM, no size, no words.

## (1) Root cause
jload KIT §35.3 life gate `#klife.modal.kpscene.kload.klife` («Cung Tường Mộng · Sửa soạn nhập cung», kwait words) is at **z 2147483500** — above the Luân hồi wheel by design, so above EVERY scene `.kmov` (z 9100: death ink, K-END-REVEAL painting) and `#modal` (end card). It covers the screen while the pictures of a NEW life load (≤25 s, «Vào cung ngay» after 6 s). Nothing tells it the life it waits for has ENDED: a death / ending right after start (or a save loaded on its end card) plays its ink, reveal and end card UNDER the cover; the reveal button tap lands on the cover's «Vào cung ngay» (test leg B: giu = first case, right after boot). Second member found by the scan: the life-start day card `#kdaytc` «Ngày 1 — …» (z 12000, takes taps, ~2 s) can sit over the reveal when the life ends inside its 2 s.

## (2) Fix (E2 wiring only — law 9: no kit look/layer changed)
| file | change |
|---|---|
| dev/build/jendrevw.js | `aside()`: when S is dead (not a co-op stand-in, not the life a start() was called from) and the gate is on → `KLIFE.go = true` = the gate's OWN «Vào cung ngay» exit (cover fades .45 s, pointer-events none at once via .kload.out; pictures keep coming, lAfter; `LIFE.again` never re-runs after go). Called (a) in the over() hook the moment the life ends, which also closes `#kdaytc` by its own close; (b) after every render / showModal (outer wrappers, setTimeout 0 after jload's) so a gate started over a DEAD life (save on its end card) steps aside before it paints. `start()` wrapper records the life it is called from (Luân hồi off a dead end card keeps the NEW life's cover — test R1). |
| dev/test/e2-endrev-gate.js | NEW law-11 family test (http only; every picture of the life HELD in the network so the cover is really up; end paintings / kit / ink let through) + a scan of every element drawn over the end scene. |
| dev/test/e2-end-reveal.js | `--url` / `--live` accept an http url (served build: the cover really runs). |
| dev/kit/KIT_REQUESTS.md | K-LIFE-GATE-END (advisory, not blocking): kit keeper may take the rule into jload (no cover on a dead life / `kitLifeAside()`) + j93 kitEndClear closes #kdaytc; then E2 drops its wiring. |
| index.html / sw.js | rebuilt |

## (3) Before → after (law 11, whole family; `node dev/test/e2-endrev-gate.js <http url>`, Fold 755x1000 + iPad 1180x820)
| case | LIVE c1d9d1bd and LIVE a98f9b96 (same both) | BEFORE bundle 8 2f6c7ab7 | AFTER c64ab6ff (×3 runs; also ×3 on 6f911bd9) |
|---|---|---|---|
| E1–E5 live endings (giu · quyen · roi · theo · ht) | end card COVERED by #klife (10/10) | reveal COVERED, tap eaten by «Vào cung ngay», cover still there 4 s later (10/10); roi Fold: #kdaytc over it too | reveal on top, real tap → «Một kiếp nhìn lại», cover gone and stays gone (30/30) |
| E6 death die() → ink → reveal | end card COVERED (2/2) | ink COVERED, ink button eaten → reveal never reached (2/2) | ink on top, tap → reveal on top → card (6/6) |
| E7 lãnh cung for life | end card COVERED (2/2) | ink/reveal COVERED (2/2) | on top, tap ok (6/6) |
| E8 save on its end card loaded under the cover | card COVERED, cover stays (2/2) | card COVERED, cover stays (2/2) | card on top at once, cover never back (6/6) |
| R1 guard: new life from a dead end card | — | — | new life's cover shows (2/2, right) |
| N1 ordinary dialog (not an ending) | covered = loading, by design §35.3 | same | same (unchanged, listed only) |
| drawn over the reveal, AFTER | — | #klife (taps), #kdaytc (taps) | only `.kfxk-g` / `.kfxk-s` z 9439/9445 (fx layer, pointer-events none, sometimes) — no tap-taker |
**(5) A/B LIVE: YES — LIVE a98f9b96 (and c1d9d1bd) already shows the life-start wait card over the end card after an early death (14/14 + dead-save load 2/2).** So this is a LIVE fault the reveal made visible; the fix covers LIVE's end card case too.

## (6) Runs — on c64ab6ff vs LIVE a98f9b96 (served: python http.server from the worktree; LIVE / BEFORE by dev/test/rt-serve-build.sh)
- e2-endrev-gate ×3: **all pass** (20 cases each incl. R1). LIVE a98f9b96: end card COVERED 14/14 + E8 2/2 (6 FAIL). BEFORE 2f6c7ab7: 58 FAIL.
- e2-end-reveal over http ×3 (A run 1: 351 endings; B ×3: giu · quyen · roi · theo · ht · tu · long × Fold + iPad, real taps, giu right after boot): **all pass ×3** (LE-4: 6/6 FAIL). C old saves (file://, LIVE a98f9b96 html): **pass**.
- kit-end-reveal (Fold + iPad): **all pass**.
- dupfn (built index.html): 173 names / 452 defs = LIVE a98f9b96 = bundle 8; no new name.
- quickcheck --runs 3 (live = origin/main a98f9b96): open 2589 ms · old save ok · perf medians new/live render 371/364 ms, tab 527/588, buổi 2678/2889, tasks>200 70/72. Reds, each A/B'd vs LIVE a98f9b96:
  | red | this branch | LIVE a98f9b96 | verdict |
  |---|---|---|---|
  | G4 90-button-crawl rc=143 | hook's own 600 s cap hit, 0 faults; standalone `button-crawl.js --fast`: PASS 0 faults (732 s) | PASS 0 faults (603 s) | box speed, not a fault |
  | G4 92b look-family FAIL | 2/2 runs FAIL, only «Tâm trạng · Ngươi» ✕ | 2/2 runs FAIL, same panel | LIVE-side (RV-E2-85 / LE-4 saw it too) |
  | perf longTaskMax 5849 > 5000 | median 5849 | median 5211 (also > 5000) | box noise; LIVE over the ceiling too |
  | perf one day life tasks>200 80 > 72 | runs 49/80/70 | runs 80/69/… (LIVE has an 80 too) | box noise; median 70 vs 72 |
  The delta only runs on over() (a life end) + one flag check after render / showModal → cannot touch a buổi.
- old-save load: quickcheck «old save ok» + e2-end-reveal C pass.
- Shots (looked at; a98 set /home/user/wt/er3-shots/a98/… incl. Fold tu reveal «Mệnh tận · Liễu yếu gặp sương», cause line, button clear, no wait card; not in git, not uploaded — E has no Cloudflare key): /home/user/wt/er3-shots/after/{755x1000,1180x820}-E{1..7}-{0-ink,1-reveal,2-card}.png + -E8-card.png; BEFORE /home/user/wt/er3-shots/p8732/…; e2-end-reveal shots /home/user/wt/er3-shots/er/. Looked: Fold + iPad giu reveal right after boot = painting under the top bar, «Kết cục · Tà dương cung cũ», line, «Một kiếp nhìn lại» button clear, no wait card; E8 reopened card «Lồng son mở cửa» on top with «Chuyển kiếp»; BEFORE giu Fold = full wait card «Sửa soạn nhập cung … Vào cung ngay» over everything. (Empty portrait frames in the top bar in the after shots = the test holding that life's pictures.)
- SIZE: no size typed → PENDING B kit keeper «SIZE OK <sha>» as for the unit.
- DISK HAZARD: dev/tools/rt-serve-build.sh does not exist on this base; dev/test/rt-serve-build.sh uses --depth=60/--depth=1 (no --deepen) → nothing changed.
- UI tour: E has no Cloudflare key → branch sha posted; MAIN/C-LOOK-1 shoots for the owner.

## Laws touched
1 n/a · 3 PASS (the end's result is seen + tappable) · 4 n/a (no number) · 7 PASS (no words) · 9 PASS (kit parts unchanged; their own exits used; KIT REQUEST filed for the kit-side rule) · 11 PASS (family scan + before/after) · 12 PASS (Fold + iPad looked).

## KIT REQUEST filed (dev/kit/KIT_REQUESTS.md on this branch, verbatim)
## 03/12 K-LIFE-GATE-END — the life-start loading cover (#klife) never stays over the end of the life (E2-END-REVEAL-3, LE-4 bundle 8 finding; laws 9 / 11)
- **Seen (http, Fold 755x1000 + iPad 1180x820, bundle 8 2f6c7ab7 and LIVE c1d9d1bd):** a life that ends while jload's life gate (KIT §35.3 `#klife.modal.kload.klife`, z 2147483500) still loads its pictures — an ending / death right after a life starts, or a save on its end card loaded — has its death ink, K-END-REVEAL painting (`.kmov` z 9100) and end card (`#modal`) drawn UNDER the cover; the tap lands on «Vào cung ngay». The life-start day card `#kdaytc` (j79 §94b, z 12000, taps on) can also sit over the reveal for its ~2 s. LIVE: the end card is covered the same way (12/12 cases + dead-save load). Scan: `node dev/test/e2-endrev-gate.js <http url>`.
- **Done meanwhile (E2 wiring, no kit code, review/e2-end-reveal-3):** jendrevw's over() hook + outer render / showModal / start wrappers set `KLIFE.go` (the gate's own «Vào cung ngay» exit) when the life is dead (not for a start() made from a dead life) and close `#kdaytc` by its own close.
- **Ask (kit keeper only, law 9):** take the rule into the kit parts themselves so it is not E2 wiring: (1) jload lifeGate / lArm: no cover over a dead life (`S.dead`), and a running gate leaves when the life ends — e.g. an exported `kitLifeAside()`; (2) j93 `kitEndClear()` (the «end clears the screen» list: .kmov, #kmrew, .kmfly, .kmalarm, #dawn) also closes `#kdaytc`. When built, E2 drops its wiring in jendrevw.
- Host: review/e2-end-reveal-3. Status: **OPEN (not blocking — fixed by wiring meanwhile)**.

**RV READY review/e2-end-reveal-3 c64ab6ff** (on B lb1-105-a98 2f8b9145, LIVE a98f9b96) — E2-END-REVEAL-3 → FOREMAN E2 child 6. Lands with / after B unit 85; SIZE: no size typed → PENDING B «SIZE OK».
