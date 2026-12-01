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
