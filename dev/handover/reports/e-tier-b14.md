# E-TIER-B14 — row 42, reviewer N1 (law 11): composed families j7c / j68c / j71c / j72c / jworldc → law 2 NHẸ · VỪA · NẶNG

depth 3 · START_CTX ≈ 7 % (1M window; get_session read 0, own estimate) · worker of FOREMAN E (C11 session_01DgYSWnTLKESBZ9JC7oK5Xh → C12 session_01DgYSWp9zL4ZuPoTVBm2tqu)

PRIORITY #1 CHECK ('equal-value|4 stances|same total|tier|om'): OD 27/11 ~00:36Z–~02:40Z (via START_CORE law 2 + tier-audit.md) | main LIVE 7d7c6886: j7c/j68c/j71c/j72c/jworldc + 5 validators on the old «4 equal-value stances / same total» rule, no BAL.<fam>.tier | review/e-tier-b13(-rv-m): batch 1 converter dev/tools/rdseeds_tier.py (pattern reused), item N1 = this task; b13c batch 3b touches none of these files | claims: E-TIER-B14 (CLAIMS 28/11 12:15Z).
KIT CHECK: no UI part added or changed (data / rules only; the kit event frame + kit option cards show one way fewer).

Branch review/e-tier-b14 (from LIVE 7d7c6886), one commit per family:
7aafa990 writer files j7seeds / fseeds / wseeds brought to main unchanged (j7seeds = the 81 rows j7sd.js ships; the handover copy had 5 later duplicate ids) ·
488db862 j7c · ee90f04d j68c · d32a13a4 j71c · 76fbe6e7 jworldc · 24a58124 j72c · d566f1ae old-save gate · 7dab9aa1 build · 2f jbac Q2 (tip = pushed head).

## Rule (one, every family — law 11; Foreman rulings Q1/Q2 28/11)
- A 4-stance seed (j7 / j68 comp / j71 comp / wc) = 3 stances NHẸ · VỪA · NẶNG; stance i Σgain == Σloss == BAL.<fam>.tier[i] = 1 / 2 / 3 steps; the seed's s/m/l stays the size of one step (BAL.<fam>.fx[tier]). New key `tier:[1,2,3]` on BAL.j7c / j68c / j71c / wc / j72c (jbal2.js, same shape as BAL.road.c.tier); the validators read it; the old «Σ == tier steps s1 m2 l3 / equal total» lines are replaced in place (law 14), comments in j7c/j68c/j71c/j72c/jworldc.js overwritten in place.
- Converter dev/tools/cseeds_tier.py (batch-1 method): merge the most-alike stance into its sibling (same-result merge; jworldc keeps ≥2 npc tags; a bạc-free road is always kept = the j68 soft-lock rule), order by cost kind (Sức/Tâm cơ/Tai mắt · Bạc/liking · Sủng/Danh/Đức/TH/HH), size each way from the writer's own keys so Tốn rises strictly and Được never falls on the audit scale; om = {removed: kept sibling} on the seed.
- j72 pick steps: 2 ways → 1/2, 3 ways → 1/2/3; no way removed; ways ordered by cost kind.
- Law 1: jworldc NPCs of the scope choose among the SAME 3 stances (same steps on their stats).
- Q2: jbac bacFairList (old 15/11 equal-value bạc re-pricing) now skips composed tiered j68c cards (ev.cs).
- Law 3: every kept way has gain ≥1 and loss ≥1 (validators). Law 7: no wording changed; cards print BAL numbers.

## Audit table (tier-audit/classify.js UNCHANGED, fed by a composed-seed dump: /home/user/wt/etb14-work/cdump.js — one step = BAL.<fam>.fx[tier], liking keys as «rel»)
| family | sets | BEFORE (LIVE 7d7c6886) | AFTER (branch) |
|---|---|---|---|
| j7c (j7sd) | 81 | CAP 81 | OK 81 |
| j68c comps (j68sd) | 460 | CAP 460 | OK 448 · FLAT 12 |
| j71c comps (j71sd) | 80 | CAP 80 | OK 80 |
| jworldc (jwsd) | 91 | CAP 91 | OK 91 |
| j72c pick steps (j72sd) | 253 (+3 with <2 real ways) | OK 65 · FLAT 188 | OK 195 · FLAT 58 |
| total | 965 | CAP 712 · FLAT 188 · OK 65 · MERGE 0 | CAP 0 · MERGE 0 · FLAT 70 · OK 895 |
FLAT 70 = steps rise 1/2/3 but the gain kinds differ (e.g. j72c-court-025: Thiện cảm 1 → Danh 2 → Ân tình 3, one Ân step weighs less than one liking step on the rough point scale) → C11 Q1 asks «check each pick's RESULT rises with its cost» → NOT DONE, successor item 2.
Old audit scope (regdump ARC67/E68/EV/NRASK, LIVE vs branch): 4896 = 4896 sets, **0 changed**, 0 missing / extra (classify = tier-audit v2 numbers both sides).

## Gates (part 1)
| check | result |
|---|---|
| validators (j7seeds, j68seeds a–d, fseeds a/b, wseeds a/b, j72seeds a/b) | 0 errors each; old LIVE data / fixtures FAIL the new validators (rule enforced) |
| j7c-play / j7c-reach | ALL PASS · reach 0 bad (never-list = LIVE's) |
| j68c-play fixture / full j68seeds_a | ALL PASS / 13 FAIL vs LIVE 38 FAIL on the same file — all the pre-existing «visit rel.A 0» kind (person's own rules, random) |
| j71c-play fixture / full fseeds | ALL PASS / ALL PASS (80 comps) |
| wc-play fixture / full wseeds | ALL PASS / ALL PASS (91) |
| j72c-play fixture / full j72seeds | ALL PASS / 12 FAIL vs LIVE 15 FAIL, same harness throw («reading 'opts'»), branch set ⊂ LIVE set |
| tier-b14-oldsave.js (NEW; LIVE pending cards → new build, every old way by name) | ALL PASS: j7 12 · j68 12 · j71 12 cards × 4 old ways; wc 91 rounds (NPC under each old stance id → wcOm); j72 256 seeds same ways by name; 0 page errors |
| mutants (MUT env, must FAIL) | wcOm=id 91 FAIL ✔ · wcOm=first 224 FAIL ✔ · j7c4 12 FAIL ✔ |
| quickcheck.sh (core gates + time-spill + old save from LIVE + perf) | was still running on 7dab9aa1 at handover (no verdict) — successor reruns on the merged tip |
| law 12 shots | NOT DONE: my harness shots showed the origin picker / the first-entry asset notice, not the card (harness, not game) — successor item 4 |

## Tickets
- (C11 Q2) jbac bacFairList = old 15/11 equal-value rule on 90 hand-written E68 cards → needs tier review (row 42 backlog, Foreman E owns).
- Pre-existing writer oddity (LIVE same): some j7 stances hold friend.X gain AND grudge.X loss on the same person (j7-030 «Cho {target} nói rằng vòng nứt…»: thiện cảm +9 / −18) — a writer fix, not a tier fault.
- j68c-play «rel.A 0≠…» flake and j72c-play harness throw exist on LIVE (pre-existing harness / person-rule issues).
- jbal2.js:1953 another family's «of equal value (law 2)» comment (not N1) — for the law-14 sweep.

## Handover — ROLLOVER (context ≈ START_CTX + 25 %), FOR FOREMAN E C12: open the successor
Successor (same branch review/e-tier-b14, new commits only, never rebase/force; work files /home/user/wt/etb14-work in this container only: cdump.js, before/after.tsv, old.html, cshots.js):
1. Merge LIVE 8a1a71de (or newer) into review/e-tier-b14; rebuild (dev/site/build_site.sh) if index.html/sw.js conflict.
2. C11 Q1 follow-up: the 58 j72 pick steps + 12 j68 comps whose gain kind does not rise on the point scale (list: rows FLAT in after.tsv) — make the RESULT rise (pick the NẶNG way's gain from a heavier key / resize) or list them as a ruling.
3. C11 Q4 ruling (a): ONE shared jstory hook — every bạc way in j7c / j68c / j71c / jworldc (and EVERY bạc way of j67, closing reviewer N2) gets its twin «… (không dùng bạc)» priced by altCost (BAL.altK), same result, shown as the non-bạc road of THAT tier (not a 4th tier); NPCs get it too (law 1, jworldc round: an NPC who cannot pay bạc takes the twin); keep alt72 for j72. j67 pledge indices: alts are appended after the row's ways, so S.pl67.i of a kept way is unchanged — prove by name. Gate: scan every bạc way has its twin + mutant (hook off) FAILs.
4. Gates on the final tip: quickcheck.sh vs LIVE, coregates (button crawl alone if it caps), q-softlock A/B vs LIVE (≥2 runs each), kit-std-scan = baseline, time-spill, tier-b14-oldsave.js + its 3 mutants, law-12 shots Fold 755×1000@2 + iPad 1180×820@2 of ≥3 converted cards (j7-030, j68c-day-001, fc-newyear-c01) looked 3× (use the dev/test/j7c-shots.js load-a-save flow: a bare start() leaves the origin picker on top).
5. Then «RV READY BIG review/e-tier-b14 <sha> (part 1)» to Foreman E; part 2 = j70c (routes) + jkyc (kỳ ngộ, kyngo-eq.js) per C11 Q3.

---
# E-TIER-B14b (successor) — session_01DgYSWqDEpSKDNbv6B6BrKL · depth 4 · START_CTX ≈ 3 % (1M; get_session read 0, own estimate) → 30 % at rollover
PRIORITY #1 CHECK ('altOf67|altK|alt72|npcCant|twin|FLAT'): OD 27/11 ~00:46Z law 2 + C11 rulings 12:22Z/12:28Z | main LIVE 8a1a71de: jstory altOf67 = ONE twin per hồi (silver[0]), jworldc npcCant weight, no twin on j7c/j68c/j71c/jworldc | review/e-tier-b14 b959b5e8 (part 1) | claims E-TIER-B14b (Foreman E C12 99eb141).
KIT CHECK: reuses the kit card / plaque option (c6 → kit cards, no new part); no UI part added or changed.

Branch review/e-tier-b14 (new commits only, after b959b5e8):
1ca5aad2 merge LIVE 8a1a71de (built-only conflicts, rebuilt) · e74ee37f Q1 · 200a16f3 Q4 hook · 4a251181 Q4 twins after the 3 ways + tests count real ways · **bf360722 tip** Q4 label «<way>, không dùng bạc».

## Q1 (C11) — the 70 FLAT sets now rise in cost AND result
dev/tools/cseeds_rise.py (one rule, law 11; only the sets the audit calls FLAT): steps kept (way i = BAL.<fam>.tier[i]); fewest gain/loss keys re-picked from the set's own keys (fallbacks in order: Danh/Đức gains · Sức/Bạc costs · Tai mắt/Tâm cơ for NHẸ) so cost AND gain rise strictly on the audit scale; never flips a way's gain into a loss; no two ways with the same result kind (law 2); a bạc-free way is kept.
Result: j72 58 / 58 · j68 12 / 12 fixed, 0 cannot; audit re-run (reports/e-tier-b14/flat.py logic = classify.js mono rule) FLAT 70 → 0. Validators 0 errors. Before/after per way: dev/handover/reports/e-tier-b14/rise72.tsv + rise68.tsv.
REVIEW NOTE: the swap is mechanical — some ways now gain a different stat than their text hints (e.g. j68c-serv-040 «Thưởng bạc cho nàng thật thà» liking → Tâm cơ); a reviewer / writer may want to re-word or pick per row.

## Q4 (a) (C11 12:28Z) — ONE jstory bạc-twin hook
jstory.js: BAL.twin.on · twinN «<way>, không dùng bạc» (no brackets: the kit plaque drops a «(…)» tail — seen on the Fold shot) · twinC/twinSuc = Bạc paid as Sức by the one altCost rule (BAL.bacTuan + BAL.altK, floor BAL.alt67Suc, cap altK.sucMax) · twin6 (c6 way + twin, same result) · twinsLast (twins after the card's NHẸ·VỪA·NẶNG: option i stays stance i for saves/bots/co-op) · twinNpc (law 1).
j7c / j68c / j71c / jworldc build their ways through twin6+twinsLast. j67: one altOf67 twin per bạc way, appended after the hồi's ways (S.pl67.i unchanged); hand ALT67 routes kept as the twins of the first bạc ways; a single-bạc hồi keeps its old name. jworldc round: BAL.wc.npcCant removed in place (law 14) — an NPC who cannot pay a stance's Bạc takes its twin (pays Sức at her rank). j72 keeps alt72.
Gate dev/test/bac-twin-scan.js: ALL PASS — j7c 81 cards / 111 bạc ways twinned · j68c 402 / 303 · j71c 80 / 58 · jworldc 76 castable (15 not castable in the harness roster) / 42 · j67 2933 hồi with bạc, every one has a twin per bạc way (LIVE-like mutant: 791 hồi short = reviewer N2) · NPC round: NPCs with 0 bạc pay Sức, none below 0. MUT=twinoff → FAIL (1304 ways + NPC) ✔.
REVIEW NOTE (law 2 «matching tier»): the twin's Sức is the canon altCost, capped at 20 — at rank 0 a VỪA Bạc 40 way's twin costs Sức 20 (fc-newyear-c02). One rule everywhere; if the reviewer wants the twin's Sức bounded by the tier, that is a BAL.altK ruling, not done here.

## Gates (done on 4a251181 unless said; bf360722 changes only the twin label)
| check | result |
|---|---|
| bac-twin-scan (bf360722) / MUT=twinoff | ALL PASS / FAIL ✔ |
| tier-b14-oldsave vs LIVE 8a1a71de (counts real ways) | ALL PASS (j7 12 · j68 12 · j71 12 · wc 91 · j72 256) |
| j7c-play · j7c-reach · j71c-play · wc-play · j72c-play | ALL PASS (reach never-list 6 = LIVE's) |
| j68c-play | 1–2 FAIL «rel.A 0≠…» in 1 of 3 runs, 2 runs clean = the pre-existing random flake (LIVE same kind) |
| validators j68seeds a–d / j72seeds a,b | 0 errors |
| time-spill-guard | PASS |
| coregates G1 (guard, bind, khac, text, textrule, c6cancel) | PASS |
| G2 rules-one-source | no fault («core done []») · G3 kit-conform floats none (CONFORMS/MISSING counts need the LIVE number to compare) |
| G4 hooks 30 webkit-syntax · 31 webkit-boot · 40 odds-cap · 50 coop-one-world · 60 mk-layer · 70 manifest · 70 npc-purpose · 80 dialog-fixed · 85 dead-card | PASS |
| G4 90 button-crawl, 92–96 (q-softlock, kit-std-scan, noise …) | NOT FINISHED (was running at rollover) |
| quickcheck.sh in one go | caps at 10 min inside the gates → run its parts: coregates (background, each hook ≤10 min), time-spill, then `node dev/tools/quickcheck.js <wt> <old.html> --out <dir>` (old save from LIVE + perf) — NOT RUN yet |
| q-softlock A/B vs LIVE (≥2 runs each) | NOT RUN |
| kit-std-scan Fold + iPad = baseline | NOT RUN |
| law-12 shots Fold 755×1000@2 + iPad 1180×820@2 | DONE, looked 3×: j7-030 (4 plaques: 3 ways + «…, không dùng bạc»), j68c-day-001 (Bạc 80 → twin Sức 20), fc-newyear-c01 (3 ways, no bạc), fc-newyear-c02 (Bạc 40 → Sức 20); harness = j7c-shots.js load-a-save flow + remove #kload/#kroul/#dawn + showModal after pushDil (script was /home/user/wt/etb14-work/tshots.js, this container only; shots not uploaded) |

## Handover — ROLLOVER (context 30 % ≥ START 3 % + 25 %), FOR FOREMAN E C12: open the successor (E-TIER-B14c)
Branch review/e-tier-b14 tip **bf360722** (pushed). Work files of this container are lost to the successor; everything needed is in git.
1. On bf360722 (merge newer LIVE first if main moved): coregates.sh in the background (each hook has its own ≤10 min timeout) — finish 90 button-crawl (alone if it caps), 92–96; then quickcheck.js old save from LIVE + perf; q-softlock A/B vs LIVE ≥2 runs each (LIVE-shared FAIL is not branch-born); kit-std-scan Fold + iPad vs dev/test/kit-std-baseline.json; G3 MISSING count vs LIVE.
2. Re-run bac-twin-scan + MUT=twinoff, tier-b14-oldsave + its 3 mutants on the final tip.
3. Then «RV READY BIG (part 1) review/e-tier-b14 <sha>» to Foreman E + FOR FOREMAN E line in FOREMAN_E_STATUS.md, quoting the two REVIEW NOTES above.
4. Part 2 after that (own RV READY): j70c routes + jkyc kỳ ngộ (kyngo-eq.js), same 3-tier rule (C11 Q3); the twin hook (twin6/twinsLast) applies to their bạc ways too.

---
# E-TIER-B14c (successor) — session_01DgYSWkd96xfXaNY2VJS4fA · depth 4 · START_CTX ≈ 4 % (1M; get_session read 0, own estimate)
PRIORITY #1 CHECK ('cseeds_rise|twinSuc|altK.sucMax|kyngo-eq|j70 cost points'): OD 27/11 ~00:46Z law 2 + C11 rulings 12:22Z/12:28Z | main LIVE 5fc4bc79 (no twin / tier change since 8a1a71de) | review/e-tier-b14 bf360722 (part 1) | claims E-TIER-B14c (Foreman E C12 91fe660).
KIT CHECK: no UI part added or changed (seed data + tools only).

Branch review/e-tier-b14 (new commits only, after bf360722): a77be7d5 merge LIVE 5fc4bc79 (built-only conflicts, rebuilt) · 2487e9fa review note (a) text-true re-solve (**tip, pushed**)

## Review note (a) — Q1 swaps vs card text (laws 4 / 7: text = effect), FIXED
B14b's cseeds_rise picked the new keys mechanically: of its 170 changed ways many no longer said what they did (j68c-day-042 «Nói thật là hơi nồng» Đức/thiện cảm → Tai mắt/Bạc; j68c-serv-040 «Thưởng bạc cho nàng thật thà» thiện cảm → Tâm cơ; j68c-visit-040 «Hỏi con muốn thưởng gì» now cost Danh …).
Fix (one rule for the 70 sets, law 11; dev/tools/cseeds_textrise/ search.py + apply.py): every way keeps the WRITER's own gain / loss kinds (LIVE seeds, matched by way text; its steps may split over them), may pay part of its cost in Sức (effort / time — the one text-neutral cost), and only WHICH way is NHẸ / VỪA / NẶNG may change. Cost and gain still rise strictly on the audit scale, no two ways share a result kind, a bạc-free way is kept.
Result: 68 sets by search, 2 hand-picked (j68c-serv-035: «Bảo nàng đi nghỉ» Sức 2 / thiện cảm 1 + Tâm cơ 1, «Kể lại chuyện của ngươi» thiện cảm 3 / Tâm cơ 1 + Sức 2; j72c-fam-040: «Khuyên nô tỳ nhổ luôn» pays Ân tình 2 + Bạc 1 for the extraction). Reorder alone solved 0 (most sets had two ways that both cost her liking).
Audit after: j68 460 sets FLAT 0 · j72 256 FLAT 0; validators j68seeds a–d / j72seeds a,b 0 errors. Per-way before/after: dev/handover/reports/e-tier-b14/textrise.tsv. cseeds_rise.py docstring now says its key pick is replaced (law 14).
Example (j68c-serv-040, tier s): NHẸ «Nhờ nàng giữ giùm đồ quý» Tâm cơ 1 / thiện cảm 1 · VỪA «Khen trước mặt cả cung» Danh 2 / Sức 2 · NẶNG «Thưởng bạc cho nàng thật thà» thiện cảm 3 / Bạc 3.

## Review note (b) — twin Sức and law 2 «matching tier»: DOES NOT HOLD at low ranks → QUESTION for Foreman E
The twin's Sức = canon altCost (jstory: bạc × 16 / BAL.bacTuan[rank] × BAL.altK.suc, floor BAL.alt67Suc 6, cap BAL.altK.sucMax 20). E.g. VỪA Bạc 40 → Sức 20 at rank 0 (fc-newyear-c02).
Twin Sức by Bạc of the way × rank (BAL numbers):
| Bạc \ rank | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| 20 (one s step) | 20 | 19 | 15 | 10 | 9 | 8 | 6 | 6 |
| 40 | 20 | 20 | 20 | 19 | 17 | 15 | 13 | 11 |
| 60 | 20 | 20 | 20 | 20 | 20 | 20 | 19 | 16 |
| 80+ | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 20 |
So at ranks 0–2 the NHẸ, VỪA and NẶNG bạc ways' twins all cost Sức 20 (≈ 20): the non-bạc roads do not rise by tier (law 2 «cost rises together by tier» / «road of matching tier» broken among the twins), and a NẶNG twin is much cheaper than the Bạc it replaces is worth (the cap). Not changed (no new rule invented).
QUESTION (FOR FOREMAN E): keep the canon cap (twins equal at low rank), or bound the twin's Sức by tier — e.g. a per-tier cap BAL.altK.sucMax = [NHẸ, VỪA, NẶNG] (one altCost, cap read by the way's tier) so the twin of tier i costs between the twins of tier i−1 and i+1? This is a BAL.altK ruling (it also touches j67 altOf67, which shares altCost).

## Gates on 2487e9fa (the tip)
| check | result |
|---|---|
| merge LIVE 5fc4bc79 | a77be7d5, built-only conflicts (index.html / sw.js), rebuilt |
| validators j68seeds a–d · j72seeds a,b | 0 errors |
| tier audit (cseeds_rise.audit_ok = classify mono rule) | j68 460 sets FLAT 0 · j72 256 FLAT 0 |
| tier-b14-oldsave vs LIVE 5fc4bc79 | ALL PASS · mutants wcOm=id 91 FAIL ✔ · wcOm=first 224 FAIL ✔ · j7c4 12 FAIL ✔ |
| bac-twin-scan / MUT=twinoff | ALL PASS / 2 FAIL ✔ |
| j68c-play · j72c-play | ALL PASS (460 / 256 built) |
| G1 one-core guard · text · khắc · bind · text-rule · c6-cancel | PASS (c6-cancel 0 cards) |
| G2 rules-one-source (old save from LIVE) | PASS (old ok, rules bad 0, core bad 0, no overflow, 0 page errors) |
| G3 kit-conform Fold | 1st run float «kveil» under load (the «Đang bày cảnh…» veil); 2 re-runs PASS, floats none, MISSING 338 / 333 ≤ LIVE 341 (same run) |
| G4 90 button-crawl (alone, then again in the sequence) | PASS ×2 · 0 sure faults |
| G4 92 look-dedupe · 93 press-keep · 95 next-dead | PASS |
| G4 94 q-softlock A/B (5 runs each) | branch 3 PASS / 2 FAIL · LIVE 4 PASS / 1 FAIL — every FAIL the same 4 lines: the figure tap lands on div.kring-band, the person view never opens (view «»), so the test's cards show at once = harness flake LIVE shares (ql5), not branch-born → ticket |
| G4 96 kit-std-scan Fold + iPad | total 6 (baseline 28) {X06 4, X08 2} = within baseline per rule |
| G4 96 noise-hygiene | text-hygiene static + runtime PASS · vp-doubled PASS · sampler-pure 9 PASS · noise-day ADVISORY (0 full days: robot lives ended early; advisory by design) |
| time-spill-guard | PASS (static + runtime) |
| quickcheck.js old save from LIVE + perf | PASS 557 s · old save ok · perf median new/live: render 391/366 ms, tab 698/664, buổi 2394/2710, tasks>200 ms 68/68 |
| law-12 shots | not redone (B14b did j7-030 / j68c-day-001 / fc-newyear-c01/c02 on Fold + iPad; this pass changes j68 / j72 data only, no UI) |

## Part 2 (j70c routes + jkyc kỳ ngộ) — recon (not started in code)
see «## Handover / part 2» below.

### Part 2 recon (E-TIER-B14c, for whoever builds it; nothing coded yet)
- j70c: 78 composed routes (dev/handover/content/thin/j70seeds_a/b.md on THIS handover branch only — not on main/review; j70sd.js is built from them) over 17 methods (≈5 each) + the hand-written M70 routes. Her plot dialog (j70.js ~L306, ch70 «Bày mưu: …») lists EVERY route of the method; NPC plotters pick by pickRoute70 weights. Old equal-value rule = dev/test/j70seeds_validate.py L79 «law 2 cost points vis+need+bac+acc must be 2..3» (PTS L18). Law-2 rewrite to decide: Tốn = need + bac + acc, Được = hidden (lo vis) → tier i = BAL.j70c.tier[i] on both; ≤3 tiers per method → her dialog offers one route per tier (fresh-first among that tier's routes, jnorep), NPCs the same ladder (law 1); old saves: a running plot keeps p.r (route id) — still in M70[m].R, so nothing to map unless routes are removed.
- jkyc kỳ ngộ: BAL.kyngo.E (jbalky.js hand + jbalkyc.js composed, 305 encounter × band rows), 2 options kept within eqTol 1.25 by dev/test/kyngo-eq.js and dev/test/kyseeds_validate.py L141 (value = Σg×vw + sv − Σc×vw, × V[band]; NPCs pick by the same optVal). Law-2 rewrite: opt i = tier i — Tốn (Σc×vw) and Được (Σg×vw + sv) both rise by BAL.kyngo.tier (e.g. [1,2]) instead of «equal within eqTol»; kyngo-eq + kyseeds_validate rule replaced in place; seeds kyseeds_a/b.md (on main) re-sized by a converter (cseeds_tier pattern); old save: an open encounter keeps its option index (2 options stay 2) — prove by name; mutant = old eqTol rule passes → must FAIL.
- Twin hook: any Bạc cost in these options gets twin6/twinsLast (jstory) like part 1.

## Handover — E-TIER-B14c → successor (part 2), FOR FOREMAN E C13: open the successor
Context ≈ 24 % (START 4 %): part 2 (2 families × converter + validator rewrite + old-save gate + mutant + NPC ladder) does not fit before the 29 % line, so I stop clean after part 1 RV READY (2487e9fa pushed; nothing half-done).
1. New branch for part 2 off review/e-tier-b14 2487e9fa (or as Foreman E says; part 1 has its own RV READY). Merge newer LIVE first if needed (built-only conflicts → rebuild).
2. jkyc kỳ ngộ first (smaller, data on main: kyseeds_a/b.md, jbalkyc.js built by jkysd_build.py; hand rows jbalky.js): see «Part 2 recon» above — new BAL.kyngo.tier, kyngo-eq.js + kyseeds_validate.py L141 eqTol rule replaced in place by «Tốn and Được rise by tier», a converter in the cseeds_tier pattern, NPC optVal same ladder (law 1), old-save by option name, mutant (old equal rule) must FAIL, twin hook on any Bạc cost.
3. j70c routes: writer files are dev/handover/content/thin/j70seeds_a/b.md on the handover branch — bring them to the branch unchanged first (as 7aafa990 did for j7seeds). Rule: Tốn (need+bac+acc) and Được (hidden = low vis) rise by BAL.j70c.tier; her «Bày mưu» dialog shows ≤3 routes (one per tier, fresh-first), NPC plotters pick on the same ladder; validator L79 «2..3 cost points» replaced in place; the hand-written M70 routes are in scope (same dialog).
4. The open QUESTION (twin Sức cap vs law 2) may change BAL.altK — if Foreman E rules a per-tier cap, it applies to part 2 twins too.
Tests that exist: dev/test/kyc-play.js + kyc-fixture.jsonl, kyngo-unit.js, kyngo-shots.js, j70c-play.js + j70c-fixture.jsonl.

### ITEM 0 for the successor (Foreman E C13 RULING 28/11 14:48Z on note (b), received after my rollover line) — do FIRST, small commit, «RV READY (delta twin cap)» to C13 + reviewer E-TIER-B14-RV session_01DgYSWmZMw21UJhXnWG9JaT
Ruling (C13): «law 2 wins over the old number. Replace BAL.altK.sucMax 20 IN PLACE with a per-tier cap (a ladder NHẸ < VỪA < NẶNG, read from BAL, nothing typed), so that the twins of NHẸ/VỪA/NẶNG bạc cost Sức that rises by tier at every rank. Also do j67 altOf67 on the same helper (one core). Extend bac-twin-scan: twin Sức strictly rising by tier at ranks 0..max, plus a mutant (flat cap) that must FAIL.»
Where (review/e-tier-b14 2487e9fa, dev/build/jstory.js L43–65): altCost(bac,rk,suc0,pen0) reads K.sucMax; twinSuc(bac,rk) → twinC(c,rk) → twin6(n,s) and twinNpc(v,loss,rk) do NOT receive the way's tier today. Callers: j7c twin6(j7cFill…) inside twinsLast(ids.map(…)); j68c / j71c / jworldc twinsLast(Object.entries(sd.stances)…twin6(…)) — the stance's index in the entries = its tier i (BAL.<fam>.tier[i]); jworldc twinNpc(v,loss…) per stance. j67 (opts67 wrapper L66–70): bạc ways `silver` have no tier field → one rule needed (e.g. tier = rank of the way's Bạc among the hồi's bạc ways, cheapest = NHẸ; state it in the report, ask C13 if unsure). Note a cap alone cannot make Sức rise when uncapped values are equal — the scan must check the final Sức per tier (floor BAL.alt67Suc 6 also flattens at high rank: rank 6–7 Bạc 20 → 6), so the ladder likely needs a per-tier floor too (sucMin by tier) — check the table in note (b).

---
# E-TIER-B14d (successor) — session_01DgYSWkTUS9Q9Ngw8Z2bkzM · depth 5 · START_CTX ≈ 4 % (1M; get_session read 0, own estimate) → roll at 29 %
PRIORITY #1 CHECK ('e-tier-b14 jkyc j70c altK.sucMax'): OD 27/11 ~00:46Z law 2 | main LIVE 42b55b80 | review/e-tier-b14 2487e9fa (part 1 under review by E-TIER-B14-RV) | claims E-TIER-B14c (rolled; this is its successor).
KIT CHECK: no UI part added or changed (BAL + rule helpers + scan only).

## STEP A — twin Sức cap by tier (Foreman E C13 ruling 28/11 14:48Z) — commit 58fd714c on review/e-tier-b14
- BAL.altK.sucMax 20 replaced IN PLACE by ONE ladder [10, 15, 20] (NHẸ · VỪA · NẶNG). jstory sucBand(t): the twin of a tier-t way costs Sức in [sucMax[t−1]+1, sucMax[t]] (tier 0 floor = the caller's floor, BAL.alt67Suc 6) — so the bands never overlap and the twins rise strictly by tier at every rank. A road with no tier (one bạc way on its hồi, j72 alt72, jeitem, jnolock) keeps the old span (floor … top 20): their numbers are unchanged.
- altCost / twinSuc / twinC / twin6 / twinNpc / altOf67 take the way's tier; j7c / j68c / j71c / jworldc pass the stance index (= BAL.<fam>.tier index); jworldc NPC round passes it to twinNpc (law 1).
- j67 rule (hồi ways carry no tier): tier67 = the way's place among the hồi's bạc ways by Bạc (cheapest = NHẸ, ties keep the hồi's order, a 4th and later = NẶNG; 4 hồi dtq_*_6.c1 have 4 bạc ways); a hồi with ONE bạc way has nothing to rank → no tier. Hồi with hand-written ALT67 routes keep them (not laddered).
- Twin Sức now (Bạc step × rank 0..7):
| way | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| NHẸ Bạc 20 | 10 | 10 | 10 | 10 | 9 | 8 | 6 | 6 |
| VỪA Bạc 40 | 15 | 15 | 15 | 15 | 15 | 15 | 13 | 11 |
| NẶNG Bạc 60 | 20 | 20 | 20 | 20 | 20 | 20 | 19 | 16 |
- Gates (58fd714c): bac-twin-scan ALL PASS (j7c 111 · j68c 302 · j71c 58 · wc 41 twins, each = own Sức + altCost of its tier; j67 2932 hồi; NPC round paid Sức, none < 0; **tier ladder 876 sets with ≥2 bạc tiers, 0 not rising at ranks 0..7**) · MUT=flatcap (sucMax [20]) FAIL 84 sets ✔ · MUT=twinoff FAIL ✔ · j7c-play / j68c-play (460) / j71c-play / wc-play (91) ALL PASS · one-core guard / text / bind / text-rule PASS · time-spill PASS · hardlock-choice FAIL 10 on the branch AND on 2487e9fa without this change (pre-existing harness: «card shown with its 4 roads (4; Q [])») → ticket, not from this delta.

## STEP B part 2a — kỳ ngộ (jky + jkyc) — commit f8319748 on review/e-tier-b14 (pushed)
- Rule (law 2, one rule for every encounter, law 11): BAL.kyngo.eqTol 1.25 replaced IN PLACE by tier [2,3] + tierTol 1.15. Of a choice the lighter option by Tốn (Σ c×vw) is NHẸ, the other VỪA; VỪA's Tốn AND Được (Σ g×vw + sv) are each 1.5× NHẸ's ± 1.15 (V[band] scales both, so one check covers every band).
- Converter dev/tools/kyseeds_tier/solve.js + apply.js: 83 choices (19 hand rows jbalky.js + 64 composed, kyseeds_a/b.md field o only → jbalkyc.js rebuilt); option ORDER and every gain/cost KIND kept (text = effect, laws 4/7), amounts scaled on one option; an option with no scalable cost pays the rest in Sức (effort). Per-encounter before/after: dev/tools/kyseeds_tier/before_after.tsv.
- NOT laddered: 8 «buy» encounters (vat_cu, vat_ngu + 6 composed) — their cost is a real piece's runtime price (cuPr/nguPr × price, law 6c), not in BAL c → QUESTION for Foreman E: leave as listed, or ladder them by the price at runtime?
- Option order kept (not re-sorted NHẸ first): an open kỳ ngộ card is never rebuilt from a save (PEND.kyngo = null), so no index moves; kept to avoid moving option names.
- Twin (law 2): jky — every option with its own Bạc cost gets «…, không dùng bạc» after the two options (jstory twinN / twinSuc in the Sức band of its tier, kyTier); the F5 «every option unpayable» filter counts the twin; an NPC who cannot pay takes the twin (law 1). KY exports sc/kyTier/kyTwOk/kyTw/runOpt for the scan.
- Gates (f8319748): kyngo-eq PASS (tier [2,3] ± 1.15) · mutant KY_BUILD=LIVE data + tier keys → FAIL 279 ✔ · kyseeds_validate 0 errors (18 old warnings) · kyngo-unit PASS · kyc-play ALL PASS · bac-twin-scan ALL PASS (+ kỳ ngộ: 91 choices, 16 bạc options, 16 twins, NPC with 0 bạc pays Sức) · MUT=twinoff FAIL ✔ · one-core guard/text/bind/text-rule PASS.
- Tickets (law-14 sweep, other families still on «equal value»): BAL.pm.eqTol (jemoact / pm-equal / temper-equal), jmoment sit-vs-bribe (moment.test 13). hardlock-choice FAIL 10 pre-existing (2487e9fa same).

## Handover — E-TIER-B14d → successor (ROLLOVER: context ≈ 27 % ≥ near START 4 % + 25 %), FOR FOREMAN E C13: open the successor
Branch review/e-tier-b14 tip **f8319748** (pushed; 58fd714c = STEP A twin cap delta, already RV READY to C13 + E-TIER-B14-RV). Work files of this container are lost; all needed is in git.
1. j70c routes (not started): exactly as «Part 2 recon» + «Handover — E-TIER-B14c» item 3 above — bring dev/handover/content/thin/j70seeds_a/b.md (handover branch only) to the branch unchanged first; BAL.j70c.tier; Tốn (need+bac+acc) and Được (hidden = low vis) rise by tier; «Bày mưu» dialog ≤3 routes (one per tier, fresh-first), NPC plotters on the same ladder (law 1); validator dev/test/j70seeds_validate.py L79 «2..3 cost points» replaced in place; hand M70 routes in scope; twin hook (twin6 / twinSuc with tier) on bạc routes; old save: a running plot keeps p.r (route id) — prove by name; mutant (old rule) must FAIL. Test: dev/test/j70c-play.js + j70c-fixture.jsonl.
2. Kỳ ngộ remaining: old-save gate (a LIVE save with an open kỳ ngộ card loads in the new build: card dropped, encounter stays used, 0 page errors — tier-b14-oldsave.js style) and law-12 shots (dev/test/kyngo-shots.js) of ≥2 converted cards incl. one with a twin (ma_giao / ma_hoa / de_den), Fold 755×1000@2 + iPad 1180×820@2, looked 3×.
3. Merge LIVE (origin/main, fetch --depth=30) at the end; built-only conflicts → rebuild. Gates on the final tip: coregates (each hook ≤10 min), quickcheck.js old save + perf, q-softlock A/B vs LIVE, kit-std-scan vs baseline, time-spill, bac-twin-scan + MUT=twinoff + MUT=flatcap, tier-b14-oldsave + mutants, kyngo-eq + KY_BUILD mutant.
4. Then «RV READY BIG part 2 <sha>» to Foreman E (quote the «buy» QUESTION above).

---
# E-TIER-B14e (successor, part 2b) — session_01DgYSWp1uREUcdU4JD7Jw5M · depth 6 · START_CTX ≈ 3 % (1M; get_session read 0, own estimate) → roll at 28 %
PRIORITY #1 CHECK ('j70c kyngo buy tier'): OD 27/11 ~00:46Z law 2 canon overwrite | main LIVE 42b55b80 | review/e-tier-b14 f8319748 | claims E-TIER-B14d (rolled) — this is its successor.
KIT CHECK: no UI part added or changed («Bày mưu» = the same kit choice card, fewer options + «…, không dùng bạc» plaques as in part 1).

Branch review/e-tier-b14 (new commits only): 5cd5eea0 j70seeds_a/b brought unchanged (j70sd.js rebuilds byte-identical) · **8b20d500** j70 routes → law 2 (tip, pushed). index.html NOT committed (rebuild after the LIVE merge).

## j70 routes — law 2 NHẸ · VỪA · NẶNG (item 1, DONE)
- Rule (BAL.j70c.tier, jbal2.js; replaces in place the «vis+need+bac+acc = 2..3 cost points» line): tier = how hidden (Được: vis hi NHẸ · mid VỪA · lo NẶNG); Tốn = pts need s0/m1/l2 + bac 0/s1/m2/l3 + acc 1 must fall in the band of the SAME tier (cut [2,3]: <2 NHẸ · 2 VỪA · ≥3 NẶNG).
- Converter dev/tools/j70tier/apply.py — one rule for all 130 live routes: 78 seeds (j70seeds_a/b.md → j70sd.js), the 51 hand routes of j70.js (typed numbers → BAL tier keys, law 4; nearest tier, bạc>0 ≥ s, ties dearer) and jscent «lohuong» (BAL.scent.poison now keys, pushed through j70cKey). 53 routes changed; fewest changes: need first, bạc within its kind (bạc road stays bạc, free stays free = text), vis one step last. Per route: dev/tools/j70tier/before_after.tsv.
- Tiers per method after (NHẸ/VỪA/NẶNG): poison 2/3/3 · poison2 1/5/3 · musk 2/5/2 · catswap 1/3/4 · kpoison 2/5/1 · pond 3/5/0 · pushp 2/3/3 · kframe 1/4/3 · frame 1/2/5 · plant 1/4/2 · bribe 1/2/4 · block 1/5/1 · rumor 2/5/0 · accuse 1/6/0 · ksab 1/4/2 · joint 1/4/1 · huydung 1/5/2 — pond / rumor / accuse have no NẶNG (their hidden routes are free; a free route cannot reach Tốn 3 → moved to VỪA; law 2 says «at most three»).
- «Bày mưu» (PEND.j70start) and every NPC plotter (pickRoute70, law 1) choose from ONE route per tier (j70c ladder70 / window.j70Ladder, fresh-first per tier by P0 jnorep); p0 still weighs the ≤3 by wit. Bạc routes: twin «Bày mưu: …, không dùng bạc» after the ladder (Sức = jstory twinSuc in the band of the route's tier; newPlot70 opt.nb → no Bạc now, none on success, none to the servant); an NPC short of Bạc takes the twin (Sức via j70TwSuc). Old save: no route removed — a running plot keeps p.r (proved by name, below).
- Validator dev/test/j70seeds_validate.py: rule replaced in place, reads BAL.j70c.tier from jbal2.js: seeds 0 errors; the OLD seeds (5cd5eea0) FAIL 24 ✔; fixture j70c-pond-901 vis hi→mid (same converter rule).

## Gates on 8b20d500 (built locally)
| check | result |
|---|---|
| j70-tier.js (NEW) vs LIVE 42b55b80 old save | ALL PASS: 130 routes in band · 17 NPC ladders · 11 acts' «Bày mưu» ≤3 rising Tốn + twins after · NPC 0 Bạc → twin Sức (Bạc untouched) · her twin never pays on success · LIVE save with running plots on the live routes → p.r + route name kept, j70Tick ok · 0 page errors |
| MUT=all (old «every route» card) | FAIL 28 ✔ |
| j70c-play | ALL PASS (78 built); its typed «51 hand routes» was stale since jscent (52 on LIVE too) → now counts non-composed routes |
| ag-paywin | 3 FAIL (2, 3, 5) = LIVE's same 3; test 6 now redraws the card until the route holds its tier slot (old test assumed every route listed) |
| hadoc-loop | ALL PASS (LIVE same) |
| kawhy-verdict / scent.test | FAIL on LIVE too (kawhy 10/25 LIVE; scent T6b npc→npc copy LIVE) — branch run timed out / same FAIL; not re-compared in full → successor |
| kyngo-oldsave.js (NEW, item 2) vs LIVE | ALL PASS: 12 LIVE saves with an OPEN kỳ ngộ card (ma_giao, ma_hoa, de_den, th_kinh, de_but, th_chi, sv_den, sv_tre, kyc-ma-001/002/006 …) → card dropped, encounter stays used (seen + got), renders, 0 errors |
| law-12 shots (item 2) | Fold 755×1000@2 + iPad 1180×820@2, looked: ma_giao (3 plaques: Sức 6+1 khắc · Bạc 30 · twin «…, không dùng bạc» Sức 10), th_kinh (2 plaques). No overflow, options inside. Option art shows «Đang thỉnh tranh…» (file:// harness, no CDN). de_den / kyc-ma-001 could not be forced in kyngo-shots' flow (harness). Script: kyngo-shots.js + env IDS loop (work dir only). |

## FOREMAN C14 «buy» ruling — NOT HOLDING YET (found, not fixed)
The 8 buy encounters (option text = name | options):
| id | opt0 | opt1 | non-bạc road? |
|---|---|---|---|
| vat_cu | item buy (price cuPr) | give: th 30 duc 4 / kh 1 | yes (give) — but no twin on the buy |
| kyc-vat-006 / 007 / 008 | item buy + kh 1 | give / kh 1 | yes (give) — no twin on the buy |
| vat_ngu · kyc-vat-009 · 010 · 011 | item buy | buy (ransom) | **NO** — both options cost the runtime price; no twin |
Cause: jky kyTwOk/kyTw twin only an option's OWN c.bac; the buy price (buyPr, added in optBac/optX/specW after kyTw; paid in SPEC.item; refunded by kyBack) is never twinned. Law 3 holds (every option gains: the item / th / rel / danh).
Fix needed (successor item 1): twin the buy price too — kyTwOk true when optBac(c,i,0)>0; the twin pays buyPr as Sức (twinSuc(pr, rank, kyTier)) and NOT Bạc in optBac/optX/specW/SPEC.item; kyBack must not refund Bạc to a twin taker (c.tw flag); NPC (law 1) same; bac-twin-scan: list the 8 by name with their twin + mutant. 

## Handover — ROLLOVER (context ≈ 26–27 % ≥ START 3 % + ~25 %), FOR FOREMAN E C14: open the successor (E-TIER-B14f)
Branch review/e-tier-b14 tip **8b20d500** (pushed). Work files of this container are lost; all needed is in git.
1. The «buy» twin above (jky.js; bac-twin-scan lists the 8 + twin; MUT=twinoff still FAILs).
2. Merge LIVE (origin/main, fetch --depth=30); built-only conflicts → rebuild (dev/site/build_site.sh); commit the build.
3. Gates on the final tip: j70-tier.js <old.html> + MUT=all · kyngo-oldsave.js <old.html> · j70c-play · ag-paywin (= LIVE 3) · coregates (each hook ≤10 min) · quickcheck.js old save + perf · q-softlock A/B vs LIVE · kit-std-scan vs baseline · time-spill · bac-twin-scan + MUT=twinoff + MUT=flatcap · tier-b14-oldsave + mutants · kyngo-eq + KY_BUILD mutant · kawhy-verdict + scent.test vs LIVE.
4. Then «RV READY BIG part 2 <sha>» to Foreman E (quote the «buy» table above).
5. (E-TIER-B14e, added at rollover) Foreman E C14 message 15:14Z (read after my rollover, NOT started): E-TIER-B14-RV FAILed part 1 2487e9fa — read reviews/e-tier-b14-review.md on review/e-tier-b14-rv-m 4c9d3dc6 in full. FIX 1 prove the twin cap (58fd714c) against reviews/e-tier-b14-twincap.tsv in bac-twin-scan · FIX 2 the 18 textrise ways that drop the writer's loss kind keep it (scale, never replace) + a scan that FAILs a lost text-named loss kind · FIX 3 run + paste button-crawl alone, hooks 93–96, kit-std-scan, quickcheck.js, q-softlock A/B · RULING: a passive «back off / rest» way whose only gain is Sức is never NẶNG — re-place the 61 sets (passive → NHẸ, others re-solved text-true) + scan + mutant. Then ONE «RV READY BIG (part 1 fixes + part 2) <sha>» to Foreman E C14.

---
# E-TIER-B14f (successor, part 2c + part 1 fixes) — session_01DgYSWmTK3Su37GYkf6hpT6 · depth 6 · START_CTX ≈ 4 % (1M; get_session read 0, own estimate) → no rollover (≈ 24 % at the end)
PRIORITY #1 CHECK ('j70c kyngo buy tier'): OD 27/11 ~00:46Z law 2 canon overwrite | main LIVE e1130869 (merged) | review/* e-tier-b14 abf4b608 → cc9eee64+, e-tier-b14-rv-m 4c9d3dc6 (RV FAIL part 1) | claims E-TIER-B14f (Foreman E C14 b83be99).
KIT CHECK: reuses the kit kỳ ngộ choice card + option plaques (the buy twin is one more plaque «…, không dùng bạc», as in part 1); no UI part added or changed; kit-std-scan 6 (baseline 28).

Branch review/e-tier-b14 (new commits only): e39bddb3 buy twin + FIX 1 · b567efb9 FIX 2 + passive ruling (78 sets) · 19575b97 merge LIVE e1130869 (jky optX hand-merged: twin arg + LIVE's PVQUY-POST gain line; built) · **cc9eee64 tip** REST FLOOR (ruling (a)). Handover branch 1aeeb965: tier-audit/classify.js REST FLOOR.

## A. «buy» twin (Foreman E C14 buy ruling) — jky.js
buyOf(c,i) = the piece's runtime price (cuPr of the dead consort's piece in the box / nguPr of the Nội vụ phủ rare, law 4 + 6c); kyTwOk / kyTw / optBac / optX / fireMe / fireNpc count it as Bạc → every buy option that costs Bạc gets its twin: all its Bạc (own + price) paid as Sức in its tier's band (twinSuc, kyTier), the piece still moves (law 6c), c.tw: a twin taker pays no Bạc and gets none back (kyBack); an NPC who cannot pay takes the twin (law 1). Law 3: every option gains (the piece / Thái hậu thiện cảm / rel / danh).
| id | opt0 (special · price · twin · tier) | opt1 |
|---|---|---|
| vat_cu | item · 12 · twin · NHẸ | give · 0 · — (non-bạc road) · VỪA |
| vat_ngu | item · 17 · twin · VỪA | buy · 17 · twin · NHẸ |
| kyc-vat-006 | item · 12 · twin · NHẸ | give · 0 · — · VỪA |
| kyc-vat-007 | item · 12 · twin · VỪA | give · 0 · — · NHẸ |
| kyc-vat-008 | item · 12 · twin · NHẸ | give · 0 · — · VỪA |
| kyc-vat-009 / 010 / 011 | item · 17 · twin · VỪA | buy · 17 · twin · NHẸ |
(prices = the scan's test piece at rank 3; bac-twin-scan prints this table and FAILs if one is missing.) Law 12: vat_ngu shot on Fold 755×1000@2 + iPad 1180×820@2, looked 3×: «Nhận về dùng» Bạc 17 · «Tiến lên Thái hậu» Bạc 17 · «Nhận về dùng, không dùng bạc» Sức 15 · «Tiến lên Thái hậu, không dùng bạc» Sức 10; no overflow, plaques inside (option art «Đang thỉnh tranh…» = harness, no CDN). vat_cu / kyc-vat-009 would not fire in the shot harness (not shot).

## B. FIX 1 — twin cap proved against the reviewer's list
dev/test/data/e-tier-b14-twincap.tsv (RV file, copied) read by bac-twin-scan: 145 set×rank rows (55/45/45 at ranks 0/1/2) all laddered and rising (j68c-day-010 / j68c-kid-011 cannot be cast in the harness → laddered from their seed by the same rule, listed «from seed»). MUT=flatcap → these rows FAIL ✔ (and 88 ladder sets). j68c-day-001 NẶNG Bạc 80 → twin Sức 20 (NẶNG band 16..20), fc-newyear-c02 VỪA Bạc 40 → Sức 15 (VỪA band).

## C. FIX 2 + RULING — dev/tools/cseeds_textrise/passive.py (one rule), gate dev/test/tier-text-scan.py
- Scan (vs the writer's seeds, way matched by text): KIND = a way that lost ALL the writer's loss kinds (was 18 = RV list) · PASSIVE = a Sức-only rest way on NẶNG (was 61 = RV) · RISE = tier audit (audit_ok + REST FLOOR). Before: KIND 18 · PASSIVE 61. After: 0 · 0 · 0 → ALL PASS. Mutants: MUT=passive (rest way back on NẶNG) FAIL ✔ · MUT=dropkind FAIL ✔ · MUT=floor (non-passive NHẸ gaining more than VỪA) FAIL ✔.
- Re-solve: 78 sets (17 KIND + 61 PASSIVE): rest way → NHẸ; every way keeps the writer's own loss kinds (as many as its steps hold, ≥1; Sức only ADDED), own gain keys only; cost rises strictly; fewest changed ways. Per way: dev/tools/cseeds_textrise/passive.tsv. E.g. «Nói thật là hơi nồng» Đức 1 / thiện cảm 1 (NHẸ) · «Quở nhẹ và bắt giặt lại áo» Danh 2 / Sức 1 + thiện cảm 1 · wc-ngoai-003 «Chúc nàng ngủ ngon rồi về» NẶNG → NHẸ Sức 1 / Đức 1.
- Not touched (ruling): the 19 Sức-only ways on VỪA.
- EXEMPT, listed for the reviewer: j72c-court-061#1 «Bổ huyết» stays Sức 2 (no writer Tai mắt): RV (2) put it among the «weaker, Sức acceptable» ways and no text-true placement exists (writer keys only: «An thần» thiện cảm 1 = 4 points is dearer than any 2-step Tai mắt + Sức cost).
- RULING (a) (Foreman E C14 16:0xZ) — REST FLOOR, one named condition in cseeds_rise.rest_floor + tier-audit/classify.js (handover 1aeeb965): 3 ways and the cheapest way's whole gain is Sức → its gain is not compared with VỪA's; cost still strictly rising, NẶNG gains ≥ VỪA and more than every other way; it only turns FLAT into OK. **33 sets use it** (my question said 23 — that count used size m; with each set's real size it is 33): j7-009 010 014 019 020 021 022 025 029 032 035 043 044 049 050 051 052 057 060 062 · j68c-day-033 · j68c-sea-003 007 011 026 032 037 · j68c-court-038 · fc-xb-c02 c09 · j72c-court-049#1 050#1 · j72c-fam-040#1.

## Gates on the tip (merge LIVE e1130869 built; cc9eee64 changes only python tools / scan)
| check | result |
|---|---|
| validators j7 / j68 a–d / fseeds / wseeds / j72 | 0 errors (fseeds 31 old warnings) |
| tier-text-scan + MUT passive / dropkind / floor | ALL PASS / FAIL ✔ ×3 |
| bac-twin-scan · MUT=twinoff · MUT=flatcap | ALL PASS (ky 91 cards, 28 bạc ways incl. buy, all twinned; ladder 879 sets 0 not rising; twincap 145/145) · FAIL 6 ✔ · FAIL 2 ✔ |
| tier-b14-oldsave vs LIVE · wcOm=id / wcOm=first / j7c4 | ALL PASS · 91 / 230 / 12 FAIL ✔ |
| j70-tier vs LIVE · MUT=all | ALL PASS (130 routes, old save 122 plots) · 28 FAIL ✔ |
| kyngo-oldsave · kyngo-eq · KY_BUILD=LIVE data + tier keys | ALL PASS (12 saves) · PASS · FAIL 279 ✔ |
| j7c / j7c-reach / j68c (460) / j71c / wc (91) / j72c (256) / j70c (78) play | ALL PASS · reach 0 errors |
| ag-paywin | 2 FAIL (2, 5) ⊂ LIVE e1130869 3 FAIL (2, 3, 5) — pre-existing |
| time-spill-guard | PASS |
| coregates G1 / G2 | PASS |
| G3 kit-conform Fold | in the sequence: float «kveil» (the load veil, B14c's flake); alone: floats none, MISSING 331 ≤ LIVE 339 (same session) |
| G4 30–85 · 92 look-dedupe · 93 press-keep · 94 q-softlock · 95 next-dead | PASS |
| G4 96 kit-std-scan Fold + iPad | total 6 (baseline 28) {X06 4, X08 2} |
| G4 96 noise-hygiene | static PASS · vp-doubled PASS · sampler-pure 9 PASS · runtime text-hygiene NEW 1 «124>110» [tinbao] «Sang buổi trưa, ngươi vẫn ở Tân Giả khố…» from j42/jplx/jstaff (no diff vs LIVE; a random robot-life line) → ticket, not branch-born · noise-day ADVISORY |
| G4 90 button-crawl | capped at 600 s in the sequence; ALONE (1800 s limit): GATE PASS · 0 sure faults |
| q-softlock A/B (LIVE e1130869 has __kringOff) | branch 3/3 PASS · LIVE 3/3 PASS |
| kit-tier-lead (K-TIER-LEAD, LIVE's jone; branch never touches jone → one version) | ALL OK 7 tier leads · KMUT=1 FAIL 4/10 ✔ |
| quickcheck.js old save from LIVE + perf | PASS 652 s · old save ok · perf new/live render 358/334 ms, tab 495/633, buổi 1819/6014, tasks>200 ms 50/58 |
| kawhy-verdict vs LIVE | FAIL 10/25 = LIVE 10/25, the SAME 10 lines (diffed). The unmodified test dies on the branch at iPad «lo»: its 3rd «Ra tay ngay» click lands while the 6 Bày mưu plaques are still visibility:hidden (kit deal animation; the branch dialog has 3 routes + 2 twins + the act, LIVE lists every route) — harness click without waiting for the deal → ticket; with the click caught the run completes |
| scent.test dev/index.html vs LIVE | FAIL «seed 2: T6b npc→npc copy mai/tram» on both = LIVE's |
Tickets: kawhy-verdict vuTap clicks plaques before the deal animation ends (iPad «lo», branch dialog shape) · text-hygiene NEW «124>110» tinbao line (j42/jplx/jstaff, LIVE text); hardlock-choice FAIL 10 pre-existing (B14d).
