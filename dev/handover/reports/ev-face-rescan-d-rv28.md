# RV-D-28 — review of review/ev-face-rescan-d b87bb1af (EV-FACE-RESCAN-4, FOREMAN D) — VERDICT: FAIL 2
PRIORITY #1 CHECK: OD law 1/2/3/4/9/11/12 + OD 26/11 ~21:55Z (Tốn exact, Được/Mất marks) — no OD / design row on «Bày mưu» route + strike cost (grep «Bày mưu», j70, route + bạc/tốn) | main 269f21d2 LIVE (branch = LIVE + 1 chain, ancestor OK) | review/ev-face-rescan-c (same j70 L322/L330 line), review/ev-face-rescan-e (stacked, NPC twin) | claims: EV-FACE-RESCAN-5 session_01964izCwSTSEMipyJeevuJE.
KIT CHECK: reuses option x / ch70 «kèm» pieces read by kitHand (Tốn / Mất rows); no kit part added. dev/kit/KIT_CHECKLIST.md. kit-std-scan REPORT_ONLY Fold + iPad: KIT-STD-SCAN PASS, 0 page errors.

## What passes
- Diff: 4 files +69/−7 (jecon actCAt, jsgame sgJob, j70 ngay/route/twin/huydung, new test), 0 deletions, index.html/sw.js/assets.json not committed.
- «×2» verdict: correct. «Giao cho người làm» never paid twice; the face read ECON_AT (last priced pair). For the normal route the route bạc + the act's own price at the strike stay as they are and only the face now names the strike price — no design row says otherwise, so changing only the face is the right call (law 16). The twin «…, không dùng bạc» paying Bạc at the strike contradicts its own name and the j70 comment «Every bạc route also has its twin … Sức of its tier, jstory twinSuc» → a real bug; Sức via existing twinSuc / nbRun70 = existing rule, no new number (law 4).
- Open item 1 (strike price on MẤT as «Bạc −−»): acceptable for this unit — the tap itself takes nothing, an exact «Tốn khi ra tay» needs a kit part; K-TON-LATER is filed in dev/kit/KIT_REQUESTS.md (law 9 path followed).
- scheme-bac-face.js: LIVE 269f21d2 **FAIL 457** → branch **PASS** (465 rows, 0 wrong, 96 taps). My mutation (actCAt stops setting ECON_AT=[a,t]) → **FAIL 313**.
- one-core-guard PASS (inline 2607 ≤ 3592, fails 0). kit-std-scan PASS.

## FAIL items
1. **Twin route strike takes Sức of tier 0, face prints the route's tier (law 3).** j70.js L215 `try{ti=tier70(M.R.find(...))}catch(e){}` — `tier70` is local to the j70c IIFE (j70c.js L27; only `window.j70Tier` / `window.j70Ladder` / `window.j70TwSuc` are exported) → ReferenceError swallowed → `ti=0` always. Face uses `x.i` (ladder tier) → VỪA/NẶNG twins lie.
   Repro (in-page, branch build, her bạc 9999, route made via the card's own `o.go()`, then `exec70(p,"night")`): «Bày mưu: mua cung nữ rắc độc nước rửa tay, không dùng bạc» poison → Nhan Dung Âm, face «Sức -20 khi ra tay» (actBac 44, tier 2) → Sức taken **10**; «tráo phấn bằng phấn ăn da, không dùng bạc» huydung, face «Sức -15» (tier 1) → taken **10**; Hàn Lăng Ba poison face 20 → 10; block face 15 → 10. Fix: `window.j70Tier(r).t` (or export tier70); gate: compare twin Sức taken with the face's «Sức -n khi ra tay» (today the gate only checks Bạc taken = payW for twins).
2. **Twin route «misses» silently when she has less bạc than the act price at the strike (law 2 twin / law 3).** exec70 L209 `okAct70(a,t,M.k)` runs BEFORE `S.nb70` is set at L215 → jecon `A.ok` needs `a.bac ≥ econSchemePrice` → `p.end="miss"`, no log, no Sức. The face promises «không dùng bạc … Sức -n khi ra tay» — the very player the twin exists for (no bạc) can never strike.
   Repro (same probe, `S.bac=0` before exec70): branch **20/20 twin strikes end "miss"**, Sức 0, Bạc 0, r "" (LIVE same 20/20 — pre-existing, but this unit rewrites the twin's face to promise the Sức road). Fix: lend the price for okAct70 too when `a===S&&p.nb` (set S.nb70 before okAct70 / nbLend70 around it; clear in finally); gate: twin strikes with `S.bac=0` must end "done"/real result and take Sức = face.

## Not re-run (re-run on the fix)
- Real touch taps Fold 755x1000 + iPad 1180x820 and oldsave-r1: not re-run by me (FAIL stands on in-page repros; strikes are not tappable — they fire weeks later). The fix must re-run them with the worker's recipe (HANDOVER §EV-FACE-RESCAN-5).

## Law 1 (worker's open item 2: NPC twin route)
Before -d her twin and the NPC twin both paid Bạc at the strike (both wrong, but the same). After -d hers pays Sức and the NPC's still pays Bạc / misses → -d alone makes the rule one-way. -e (EV-FACE-RESCAN-5, stacked) may stay a separate unit, but **-d must not land on main without -e** (land them together, one chain). FAIL item 2 is the same okAct70 gap -e must cover for NPCs (its HANDOVER already names okAct70 L208) → fix it once, for any actor (law 1, one function).

## Lander note
j70.js L330 (PEND.j70start «<act> ngay» line) is also edited by review/ev-face-rescan-c (EV-FACE-C-FIX: fmt(c0) / fmt(A.c) Đức). Expect a textual conflict; compose as `actCSee(k, actCAt(k,S,v))` in both spots of the ngay line (face + `now.x`), and keep -d's `sgLine(..., fmt(actCAt(k,S,v))…)`.

Probe scripts (scratch, not in git): /home/user/wt/rv28-out/twin.js, twin2.js, twin3.js (`BAC=0|9999 node twin.js [index.html]`, run from a branch build at /home/user/wt/rv28).

---
# RV-D-28 r2 — the -d+-e CHAIN as one unit: review/ev-face-rescan-e bccd3ecd (= -d b87bb1af + EV-FACE-RESCAN-5) — VERDICT: **PASS bccd3ecd**
PRIORITY #1 CHECK: r1 FAIL 2 (above) | OD laws 1/2/3/4/9/11/12 | LIVE main 66db13f1 | review/ev-face-rescan-c c3bbfd36 (RV-D-30, same lines) | claims: EV-FACE-RESCAN-5 (FOREMAN D c6 session_01964izDuCYks8KMzQYyhp7K).
KIT CHECK: reuses option x / ch70 «kèm» pieces read by kitHand (Tốn / Mất); no kit part added. dev/kit/KIT_CHECKLIST.md. kit-std-scan REPORT_ONLY Fold + iPad: KIT-STD-SCAN PASS, 0 page errors.

## r1 FAIL items — re-checked
| item | r1 (-d b87bb1af) | chain bccd3ecd |
|---|---|---|
| (1) twin strike Sức tier | always tier 0 (tier70 out of scope) — face 20/15 vs taken 10 | nbSet70 reads `window.j70Tier(r).t`; my probe (twin4.js): Sức paid = face at every tier seen (0:10 · 1:15 · 2:20), face≠taken **0** (bạc 0 and 9999) |
| (2) twin «miss» with an empty purse | 20/20 miss at S.bac=0 | mark set BEFORE okAct70 (exec70 → nbSet70 → exec70in, cleared in finally): S.bac=0 → 12 strike, Bạc never moves; the 8 misses are musk/catswap only, the SAME 8 with bạc 9999 (no pregnancy — not bạc) |
| law 1 NPC twin | NPC twin paid / missed on Bạc | one flow by actor (nbOf70: S.nb70 / a.__nb70), Sức via twinSuc(paid, its rank, route tier); NPC errand (jptime npc70) lands through exec70 again (PT.landing) → nbSet70 runs at the landing too (read jptime L524–530) |

## Gates (mine)
- scheme-bac-face.js: **LIVE 66db13f1 FAIL 518** → chain **PASS ×2** (458 rows, 0 wrong, 96 taps, new H + N sections).
- My mutation (nbSet70 tier forced to 0): **FAIL 2** (caught by the «paid Sức = face» count). Nit (not a FAIL): the per-row H/N checks accept `paid ≤ twinSuc`, so an under-charge is only caught by the aggregate rows — tighten to `paid===tw` when the act paid its full price.
- one-core-guard PASS · oldsave-r1 (LIVE 66db13f1 dev build → chain; 755x1000 / 1180x820 / 1366x1024) **RESULT 16 / 16** · kit-std-scan PASS · 0 page errors · 0 deletions · diff vs LIVE base 4 files +117/−14.
- Real touch taps (hasTouch, kit card in #modal via start70; CDN stubbed): «Hạ độc ngay» drawn plaque Fold «Tốn Đức 10 · Bạc 30» = actBac 30; iPad «Bạc 32» = actBac 32. The twin «Bày mưu … không dùng bạc» has no own button on the drawn card (folded, as the worker said) → in-page only; strikes fire weeks later (not tappable).

## Merge
- `git merge-tree` chain onto LIVE 66db13f1: **clean**.
- With -c c3bbfd36: 4 conflict hunks (j70 «ngay» line, j70 route card, j70 huydung button, jsgame sgJob). Resolution (law 4, one face = one price): everywhere `actCSee(k, actCAt(k,S,v))` (ngay `AC`, huydung `actCSee("huydung",actCAt("huydung",S,v))`, jsgame cost + line); route card: keep -c's Đức `dS` read as `actCSee(M.k, actCAt(M.k,S,v)).duc` in `c:Object.assign(…)` AND -d/-e's `k:` strike piece («Bạc/Sức -P khi ra tay») ahead of «ra tay mà hỏng». Re-run scheme-bac-face + -c's gate after the merge.

Open (not this unit): «Thời cơ ra tay» Tốn «không» → K-TON-LATER (kit B).
