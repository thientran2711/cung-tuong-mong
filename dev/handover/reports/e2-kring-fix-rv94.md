# RV-E2-94 — review of K-RING fix (review/e2-kring-fix 536cda85, E2-KIT-3; tests b62012ee E2-COOP-4)

depth 7 · START_CTX ~4 % · context at verdict ~36 % (roll ~44 %).
PRIORITY #1 CHECK: OD K-RING play-stopper (MAIN 226 09:55Z: FIRST, lands ALONE) | main e0932001 (no fix there) | review/* review/e2-kring-fix-tests b62012ee, review/e2-kring-fix 536cda85 | claims RV-E2-94. Brief from FOREMAN E2 c8 carries its PRIORITY #1 line ✔.
KIT CHECK: reuses kitScene §93.1 (the one layer) + kitRing §104 / kitRingItem + jdayq gate — no new UI part, no CSS; kit-std-scan N/A (no visual hunk).
Base: 536cda85 is a descendant of LIVE e0932001 ✔. Diff = 4 one-line source edits (jkitsel kitScene.open → C.onEvict(); jkring + jkring-item set Sc.onEvict = close(true); jdayq dqPull skips her ring-own card) + KIT.md §93.1 + 3 tests + lib + built index.html / sw.js.

## VERDICT: **FAIL** — 1 blocking item (F1, law 11: one more path still detaches the ring), everything else PASS-grade. One-line kit fix; I re-review fast.

## What the fix does right (all reproduced)
| check | LIVE e0932001 twin | branch 536cda85 |
|---|---|---|
| kring-fix K1–K5 (Fold) | FAIL 5 | ALL PASS (5) ×3 |
| kring-escape real taps (A dialogue / E residence, Fold + iPad) | FAIL 3 (A stuck on «Sang buổi» ×20, E first ✓ dropped) | ALL PASS (4) ×2 |
| **MUST-DO (1) my own real-tap proof** (page.mouse on the on-top element; dialogue over a place-ring card, then «Sang buổi»; logs buổi/place/Q/ring per tap), Fold + iPad ×2 | 3 / 4 STUCK: ring DETACHED + kring-on, 20 «Sang buổi» taps → buổi unchanged, Q 1 (1 leg got out via «Tiếp») | **4 / 4**: after the dialogue the ring is closed (no detached ring), the card plays in her person view → «Tiếp ▸» → «Nhờ Cung nữ thân tín» → ✓ answers; then **«Sang buổi» moves time** (buổi 0→1 / 1→2) on both devices |
| dayq-ring (game, real taps) | — | (author 22; ring gate code unchanged except dqPull) |
| (2) old-save f-save-shape-oldsave LIVE→branch | — | **15 / 15**, 0 page errors |
| kit-pick (file url) Fold + iPad | ALL PASS | ALL PASS |
| (5) dupfn | 214 duplicated names | 214, identical set (md5) — no new clash |
| one-core (law 4) | — | no number touched |
| committed root index.html | — | contains the fresh dev build ✔; sw.js V changes with it ✔ |

## F1 (BLOCKING, law 11 — the family is not closed): a stale scene handle's `Sc.close()` still detaches the ring
`kitScene.open()` now calls the current scene's `onEvict`, but the OTHER way a ring layer is evicted is untouched: every scene's handle `S0.close = cb => kitScene.close(false, cb)` (jkitsel.js:79) closes **whatever scene is current**, not its own. If a ring opened over that scene meanwhile, the owner's later `Sc.close()` removes the RING's layer through `kitScene.close` — no onEvict → `kitRing.cur` kept, layer gone, `body.kring-on` on = the K-RING-DLG-DETACH state.
- Runtime proof (kit-ring-boot life, Fold, file build; scratch probe): `X = kitScene.open({})` → `kitRing.wants()` is **true** with X up → `kitRing.open()` (the place tick's own call) → `X.close()` → **branch: `{cur:true, connected:false, kringOn:true}`** = detached, same as LIVE.
- Callers that close by handle without checking they are still current: jselxsc.js:27 (`Sc.close(r)` at the end of every selection scene), jsrvsp.js:65 (sắc phong scene end), jkitsel.js:206 / :214 (ritual `back()`); jdlgs.js:46 is guarded (`kitScene.cur===Sc`). The ring itself opens over a scene because `wants()` (jkring.js:342) does not look at `kitScene.cur`, and the goTo tick (jkring.js:347) only waits for `#modal.hidden` (jselxsc / jsrvsp hide #modal with `visibility`, not `hidden`).
- Reachability in play: not forced end-to-end (these scenes usually run with a card in Q, which blocks `wants()`), but the mechanism is the same play-stopper and the brief's census ask is «no other path left that evicts a ring layer without onEvict».
- The census missed it: `kring-scene-scan.js` greps `kitScene.close(` only (lists jkitsel.js:79 as «not ring-aware» and leaves it), never the `Sc.close(` handle calls.
**Ask (kit keeper, one line each):** (a) jkitsel.js:79 `close: cb => kitScene.cur === S0 ? kitScene.close(false, cb) : (S0.L.isConnected && S0.L.remove(), cb && cb())` — a handle only closes ITS layer (or: kitScene.close calls `C.onEvict()` whenever the caller is not the owner); (b) optional, same family: `wants()` false while a non-ring `kitScene.cur` is up (a ring never evicts a running scene); (c) kring-fix **K6**: scene X open → ring opens over it → `X.close()` → ring not detached (FAILs on LIVE and on 536cda85 today); (d) kring-scene-scan adds `\bSc\.close\(` / handle `.close(` callers.

## Notes (not blocking)
- N1 (test gap, not game): coop-t16-br4 (T16, copied here with `T16B_STRICT=1`) case A FAILs on the branch: after the dialogue the ring is closed and the card waits in her jdfv person view whose control is «Tiếp ▸» (.kfoc-next) — br-4's real-tap selector list has no «Tiếp». My proof probe taps it and answers 4/4. When T16 + this land together, br-4's real-tap list needs `.kfoc-next` (author E2-COOP-4). br-4 case B on the branch: bot 3 rounds + real taps answer, Fold + iPad ✔.
- N2: K-RING-ENC residence G2 still seen once in br-4 info (r34) — the author's F3 (dqPull) covers the pull path; kring-escape E passes ×2 on the branch.
- (4) d-focus-gm-b: not runnable here — that unit is not on LIVE nor on this branch (its tests live on review/d-focus-gm-b only).
- emo-seat on the branch: see «CO-OP» below.

## CO-OP
coop-emo-seat (LIVE's 25-check test, local LIVE Worker), interleaved: LIVE 25/25, branch 25/25, LIVE 25/25, branch 24/25 (red = the week-0 start compare emo race, the known LIVE family RV-E2-87 T16 is fixing). One earlier branch run: STUCK week 2 — both seats on a SHOWN #modal chapter card («Chương 1 khép lại» / «Khảo hạch Nội vụ phủ», Q + ss1), scn null, no ring → the bot's lib does not answer that card; no path this fix changes (onEvict fires only on a scene opening over a ring; dqPull returns early only for her ring-own card) → not attributed (info, 1 / 3 branch runs). coop-t16-br4 on the branch: see N1.

## Handover (if I roll before the re-review)
Setup: /home/user/wt/rv94 (branch 536cda85 built), /home/user/wt/rv94-live (LIVE e0932001 built + kring tests copied), coop/worker wrangler installed in rv94. Proof probe: scratch rv94-proof.tmp.js (br-4 leg1 + escape with buổi logging) — re-create from coop-t16-br4.js case A + «Tiếp» selector. F1 probe: scratch rv94-stale.js (kit-ring-boot, open scene → ring → stale close).

## ROUND 2 — review/e2-kring-fix 1296bd19 (E2-KIT-3; W8 KSCN-OWNER port) — RV-E2-94 (context ~41 %)
LIVE moved to f1da90ab (co-op bundle-b: T16 + T18b). 1296bd19 is NOT a descendant: merge-tree conflicts in built index.html + sw.js only (sources clean). Reviewed on my local merge 1296bd19 → f1da90ab (dev/index.html assembled from merged sources).
| check | LIVE f1da90ab twin | merged 1296bd19 |
|---|---|---|
| (1) hunks vs W8 ac8b892a (jkitsel / jkring / jkring-item, vs e0932001) | — | KSCN-OWNER hunks byte-identical; W8 has 2 more jkring-item lines (affTxt wording, not KSCN-OWNER) → W8/N14h merge these 3 files clean |
| F1 static | — | a scene handle's close() closes ITS layer only (`kitScene.cur===S0`, else remove own L); kitScene.open tells the replaced owner `o.onGone` (next tick); ring / gift ring close on it via `R.L.remove()` without touching the new scene ✔ |
| (2) kring-fix K1–K6, run ALONE (sequential) | FAIL 6 (K6 = the F1 twin) | **ALL PASS (6) ×3** — no K3/K4 flake alone (author's 2/9 was under parallel load) |
| kring-escape (real taps, A + E, Fold + iPad) | — | ALL PASS (4) |
| coop-t16-br4 (now on LIVE) | — | ALL PASS (4) |
| (4) old-save f-save-shape LIVE → merged | — | RESULT 15 / 15 |
| (5) dupfn | 214 | 214, identical set |
| (3) real-tap proof (dialogue over a place-ring card → answer → «Sang buổi») | — | Fold: answered + buổi moves ✔; iPad: R2-a |
R2-a (iPad leg, not a game fault): its dialogue had not played; at residence r5 the probe tapped her OWN acts first, then looped on the result say box «KẾT QUẢ» (probe prefers .kring-say over the result's «Tiếp ▸» kres-next — probe order artifact; LIVE took kres-next fine in my T16 round), then ✕ → the card's dialogue STARTED («Nắng sớm… Chạm để tiếp ▸», shot looked at) when the budget ran out = progressing.
Residence legs, longer budget (case B real taps, F + I ×2): LIVE 4/4 answered (mostly via the ✕ escape); merged 3/4, two by the FIRST ✓ (F3 dqPull at work); the 4th = her own «Lấy của» reward card «Hộp gấm» with «Nhận» on top (shot looked at; probe has no «Nhận» selector) = a way on.
W8 note (info): W8 also gives onGone to jdlgs / jselxsc / jsrvsp (the scene whose layer is taken) — not ported (scope = the 3 ring files); they arrive with W8; pre-existing on LIVE, not made worse.

### ROUND 2 VERDICT: **PASS 1296bd19** — F1 CLOSED
LAND NOTE: not a descendant of LIVE f1da90ab → LE-6 **built-only restack** (index.html + sw.js; sources merge clean), then the lander's gates.
