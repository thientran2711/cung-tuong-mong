# B-COOP-T11 — co-op lens set trap honours the receiver (LIVE fault, law 6b + law 11)

PRIORITY #1 CHECK: OD law 6b/11 | main 9f16ddc4 jcoopthinc.js:63/66/67 + jcardv.js:318 + jcoopworld.js:878 | review/* none for T11 (union A d9ab4a09 only found it, b-union-1.md «B-UNION-4») | claims: Foreman B (this seat, session_01N1tNP3fo8g3jdWx3HtVedJ, depth 6, START_CTX ~3 %)

Branch: **review/coop-t11-lens-receiver** on base origin/main 9f16ddc4
- fab9ed7f fix + tests · a56e4f88 build_site.sh (index.html + sw.js). No push to main, no PR.

## Fault (from B-UNION-4)
On the co-op GUEST every rival is a lens proxy (jcoopthinc.js lp). jcardv.js:318 builds the card-act face stand-in
`Object.assign(Object.create(x),{name:"nàng",__cvR:x})`. The stand-in has no own key, so each [[Set]] climbs to the lens `set(t,k,v)` trap,
which ignored the receiver and wrote into the rival's frame copy (or the raw row when the sync layer is on): the real rival read «nàng» and
held `__cvR` = herself → `rowsOf`/`opsOf` → `snapRoot` J() threw «Converting circular structure … '__cvR' closes the circle» («lens rows» /
«lens ops» in the guest console); in an act frame the ops to the host could not be built.

## Fix (option a, generic, jcoopthinc.js only)
- lens `set(t,k,v,rc)`: `if(rc!==p) return Reflect.set(cur(t),k,v,rc)` — ordinary [[Set]] on the row's current value with the CHILD as
  receiver: a data key becomes the child's own key; a setter runs with this = child. Writes on the lens itself (rc === p) unchanged.
- `deleteProperty` / `defineProperty` traps: no receiver exists in the spec; a child's delete / defineProperty works on the child's own keys and
  never reaches the traps (proved in the unit test, case 3). Comment added; code unchanged.
- sibling: the world-key accessor setter on her S (lensW `st`) ignored `this`; a prototype child of S now keeps its own key.
- Solo untouched: the lens is installed only on a guest seat (gOn); solo has 0 lens rivals and 0 lens accessors (runtime probe below).
- one-core untouched (no number, no BAL key).

## Family scan (law 11) — `node dev/test/coop-t11-family-scan.js` (static; FAILS on any new prototype-child site or a receiver-blind set trap)
| site | pattern | before (LIVE 9f16ddc4) | after |
|---|---|---|---|
| jcardv.js:318 | `Object.assign(Object.create(x),{name:"nàng",__cvR:x})` (cvCards face) | guest: writes reach the rival row (frame copy / raw) → renamed «nàng», __cvR self-loop, «lens rows/ops» circular | lands on the stand-in |
| jcoopworld.js:878 | `Object.assign(Object.create(f),{id,rank,queen,out})` (giftFrom) | friendEntry is returned raw (`v.coop`) → safe; the friendAny FALLBACK (a servant friend inside a consort's staff, read through the lens) is a lens → id/rank/queen/out written into that staff row | lands on the gift view |
| jcoopthinc.js:54 | `Object.create(Object.getPrototypeOf(b))` (cow copy) | copy of a RAW object, never a lens child | unchanged |
| jcoopthinc.js:57 lens | `new Proxy set(t,k,v)` | receiver ignored — FAIL | `set(t,k,v,rc)` receiver honoured |
| jcoopthinc.js lensW `st` | S world-key setter | `this` ignored (a child of S would write her world key) | child keeps its own key |
| j60.js:12, j82.js:104, jamove.js:47, jhd.js:124 | `new Proxy` with no set trap | default [[Set]] forwards the receiver — safe | unchanged |
| any `setPrototypeOf` / `__proto__:` | — | none in dev/build | — |
Scan result: LIVE FAIL 1 site (the lens trap) · fix PASS.

## Proof
1. Unit repro `node dev/test/coop-t11-lens-receiver.test.js [jcoopthinc.js]` (real jcoopthinc.js in a node vm, guest-seat stub):
   LIVE 9f16ddc4 **8/21, 13 FAIL** (rival lens reads «nàng» + __cvR inside the frame; «lens rows» + «lens ops» circular; raw.name «nàng»,
   raw.__cvR===raw after the sync-layer face; gift view keys missing; child set leaks into row 8; Object.create(S) child writes S.year) ·
   fix **21/21 PASS**.
2. Solo face unchanged: card-acts-face.js (Fold) LIVE 0 FAIL / fix 0 FAIL, 0 page errors (lives are random: rows differ run to run, also
   LIVE vs LIVE). Runtime probe 3 lives × 200 cvCards each: LIVE {faces 864, lens rivals 0, stored stand-ins 0, S lens accessors 0} · fix
   {faces 576, 0, 0, 0}; 0 page errors → the changed code is never reached in solo.
3. Co-op e2e host+guest `node dev/test/coop-t11-face-e2e.js http://127.0.0.1:8787` (setup = coop-thin-c, level 3; the guest builds card-act
   faces aimed at a rival: th_tay, ktg, mach_an, nghe_len; 6 faces/run, render + bare cvCards): fix **×5 = 10/10 PASS each** (no «__cvR» /
   circular / lens rows / lens ops in the guest console, no rival «nàng», host names unchanged, guest = host names) · LIVE ×1 **9/10, FAIL**
   «console: lens ops TypeError: Converting circular structure … '__cvR' closes the circle» (non-vacuous).
   Harness note: coop-thin-c.js uses coop-e2e's clear(), which needs `__koptGo` (lib/kopts install, coop-e2e.js:61); coop-thin-c lacks it and
   throws «__koptGo is not defined» on LIVE. The T11 e2e installs kopts (test-only).
4. G1 one-core guard `node dev/test/one-core-guard.js`: PASS (inline 2328 = baseline, balKeys 1076, fails 0).
5. Perf quickcheck ×3 (dev/tools/quickcheck.js, new vs LIVE 9f16ddc4 interleaved): **3/3 QUICKCHECK PASS** (open, old save, perf; medians of 3 runs, new/live):
   | run | render ms | tab ms | buổi ms | tasks>200 ms |
   |---|---|---|---|---|
   | 1 | 219/241 | 508/444 | 1428/2162 | 38/50 |
   | 2 | 243/320 | 438/448 | 1417/2487 | 44/46 |
   | 3 | 293/229 | 417/447 | 2027/1290 | 47/36 |
   Noise both ways, no direction; the changed code does not run in solo (lens off), so no regression is expected or seen.

## Open / notes
- The get trap still reads with `Reflect.get(o,k)` (a getter on a row runs with this = row, not the child). Read-only, no write path; left as is.
- `coop/worker` node_modules installed locally for wrangler (untracked, not committed).
