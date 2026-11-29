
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
