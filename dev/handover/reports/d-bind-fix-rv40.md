# RV-D-40 — review of review/d-bind-fix 037b70ae (reviewer session_01964izBzymL66muJM69Hq4f, 02/12 ~05:20Z)
PRIORITY #1 CHECK: brief briefs/RV-D-40.md ← briefs/D-BIND-FIX.md (LD-2 G1 one-core-bind FAIL j70.js:523 on review/ld2-bundle-14 66c23312) | worker report reports/d-bind-fix.md | git grep spyTam / jwhy.f / spSee over the branch, bundle 66c23312, LIVE 48a27e70, main fd1d6205 | no other lane on this key.
KIT CHECK: no UI part touched (only numbers inside existing kit text rows: AOUT / option x / wt faces); no new chip / row / frame; kit-std-scan not needed (no visual change).

## VERDICT: **FAIL (1 item)** — everything else PASS; fix is one line, re-review = delta only.

### FAIL 1 — j72.js:606 «Mời {B} sang chơi, dạy nàng phòng thân» result text shows the PLAYER's pace for a gain that goes to an NPC (law 3, law 4)
- Rule: `ap(X.B.o,{tamco:BAL.eff.j72.tamcoFn})` — the Tâm cơ goes to the friend B (an NPC); `ap` on an NPC paces with B's own tamco, rank and carry (`spG(k,p,p[k],v,spRk(p))`, j8.js:24).
- Text (after the tap): `${X.B.n} Tâm cơ ${balSg(spSee("tamco",BAL.eff.j72.tamcoFn))}` — spSee peeks the pace of **S** (jstatpace.js:44–45, `who` is honoured only for rel/oan).
- JS run (offline build, 200 random B / S states): shown ≠ what B really got in **114 / 200** (e.g. S tc 85 / B tc 5: shown 0, B got +2; S tc 40 / B tc 84: shown +1, B got 0). Before this branch it printed the raw +3 (also wrong); the branch changed this line and it still does not name what changed, so brief item (c) fails here.
- Fix: print the real change of B, e.g. `const b0=X.B.o.tamco||0;ap(X.B.o,{tamco:BAL.eff.j72.tamcoFn});return \`${X.B.n} Tâm cơ ${balSg(Math.round((X.B.o.tamco||0)-b0))}.\`` (or a peek `spG("tamco",X.B.o,X.B.o.tamco,K,spRk(X.B.o),"tamco",1)` BEFORE ap). Re-run one-core-bind / one-core-text after (the key must stay bound or the delta print must pass the gates).
- Law 11: the other 12 sites all apply the Tâm cơ to the actor S (apply(...) or ap(a,…) with a = the player for these faces): j4:114, j76:125, jkc3:187, jkcco:88, jkcg:114 (apply → S); j17:87/90/91, j70:523, jaudit:111/114, jecon:214 (ACT rules ap(a,…), a = actor). j72:606 is the only NPC-recipient site.

## (a) jwhy «Dò la» rule rebind — PASS
- Values identical: BAL.eff.j8.spyTam = 2 (= the old typed `tamco:2`), BAL.eff.j8.f = −8 (= the removed BAL.eff.jwhy.f −8) → game result unchanged for player AND NPC actors.
- JS run Fold 755x1000 + iPad 1180x820, real `runAct(S,v,"spy")` (aRoll forced): win tap Tâm cơ = face at tc 0/20/40/60/90 (1,1,0,1,0 — pace carry included); lose: thiện cảm −8 both ways, face «bị lộ, nàng thù -8». pageerror 0.
- Nothing else reads BAL.eff.jwhy.f (git grep: only the new comment). BAL is code, not save data → old saves unaffected (oldsave-r1 16/16).

## (b) jaudit pvRel(t,-8) → pvRel(t,BAL.eff.j8.f) — PASS (same −8, now the key the live rule reads).

## (c) 13 «Tâm cơ» faces → spSee — PASS for 12, FAIL for j72:606 (above)
- JS run both devices: for every S-recipient key (j4.tamcoGo, j76.tamcoGo, jecon spykTam, j8.spyTam …) at tc 5/45/80, spSee before = apply delta after, all equal.
- INFO (not blocking): with the true pace a face can now read «Tâm cơ 0» (e.g. tc 40 / 90 on Dò la; jkcg «được: Tâm cơ 0 · mất: Danh -N» then reads as cost-only). This is the honest number (before it lied +2/+N); foreman may want a law-3 look at zero-gain faces (hide the 0 piece or name the cap).

## (d) dev/test/one-core-bind.js change — PASS (not weaker; strictly stronger)
- Old test treated `spSee(k,BAL…)` inside a print as a READ (invisible print + a self-read that could bind other prints of that key in the same option). New: it is a print (1640 → 1704 prints checked); the spSee call is not an option boundary and its "tamco" literal is not a link name (both needed so the new prints are judged on their real option, not on a fake «tamco» link).
- Old true positives: bundle 66c23312 → new test still FAILs j70.js:523 (1 mismatch), same as the old test.
- Mutations on the branch (new / old test, OC_BUILD = branch): M1 j76 face spSee prints j4.tamcoGo → 1 / 0; M2 plain balSg wrong key in j4 → 1 / 1; M4 jaudit frame face spSee prints ksabTam → 1 / 0; M5 drop «spyActF» from the j70 previews → 1 / 0. Worker's 3 mutations re-confirmed in kind (M5 = theirs #1).
- Shared lanes: new test on LIVE 48a27e70 {"prints":1704,"mismatches":0} PASS; on main fd1d6205 1704/0 PASS (test file unchanged on main since LIVE).
- Pre-existing limits (both old and new, NOT this branch; park): (i) SWAP check cannot see a swap in AOUT.spy because the rule's roll is `aRoll(` and isRoll matches only `\broll\(` (plain-print swap M3b: 0 / 0); (ii) a dry run placed in a template conditional (`${spSee(k,KEY)?"":""}`) still counts as a read and can bind a plain print of KEY in that option (0 / 0).
- Nit: the new comment mentions «affSg(p, q, BAL…)» but PASS only lists spSee.

## Gates on 037b70ae
one-core-bind {"prints":1704,"mismatches":0} PASS · one-core-guard PASS (fails 0, inline 2600 ≤ 3592) · one-core-text PASS · one-core-khac PASS · one-core-text-rule PASS · c6-cancel-scan 0 cards · deed-duc-face Fold PASS + iPad PASS (page errors 0) · story-spine-fix PASS (4 checks) · oldsave-r1 (LIVE 48a27e70 build → branch, 3 sizes) RESULT 16 / 16. Offline build (CTM_IMG_BASE="") in scratch only, not committed.

## Worker's open findings — all PRE-EXISTING (park, not blocking)
1. j78.js:136 dead spy-miss wrapper: j78 (order 127) wraps ACT.spy.f, jwhy (order 228) replaces it — same `A0.f=` replace on LIVE 48a27e70 and bundle 66c23312. Pre-existing.
2. «chứng cứ +1» on a win that finds nothing: the same j17 AOUT.spy chứng cứ print is on LIVE and the bundle. Pre-existing.
3. Danh / Đức / Sủng typed string faces without pace: untouched by this branch. Pre-existing.

Shots: none kept (JS runs only, scratch). No pushes except this report.

## r2 DELTA — review/d-bind-fix f7e22667 (02/12 ~05:20Z): **PASS — verdict sha f7e22667**
- Diff 037b70ae..f7e22667 = j72.js only (1 line): `const b0=+X.B.o.tamco||0; ap(X.B.o,{tamco:K}); … balSg(Math.round((+X.B.o.tamco||0)-b0))` → B's own real change.
- 200-state JS run with the REAL fn text from j72.js:606 (random S / B tamco + carries), Fold 755x1000 + iPad 1180x820: shown = B's real rise **200 / 200** both devices (was 86 / 200); no fractional rise; pageerror 0.
- one-core-bind {"prints":1703,"mismatches":0} (one print fewer: the delta is not a BAL print) · one-core-guard PASS · one-core-text PASS · one-core-khac PASS.
- Recipient claim for the other 12 sites: files untouched since r1, where I checked each (S via apply / ap(a,…) a = actor) — holds.
- FAIL 1 closed. Other r1 results stand (gates, test-change, parked findings).
