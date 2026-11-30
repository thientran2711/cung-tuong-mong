# E2-N23 — toilette room (mock stage only): STEP 1 check (Foreman E2 c4, 30/11)
E2-N23 = session_01DgYSWnBqegvTXXmSv5htuM, depth 5 (limit 8), START_CTX ~4 % (context_usage read 0; own estimate ~40k/1M) → roll at ~44 %, ceiling 60 %.
PRIORITY #1 CHECK: OD L2199 (idea, mockups first, she picks) · L2277 + L2278 + L2280 (room rulings on mock v3.1/v3.3) · L2554 (makeup too slow → skill roll + học nhanh) · L2964 (son phấn spend shown, ITEM-USE = FOREMAN F) | ledger rows 88/99/130 LIVE (toilette) | main 265b8b62: jtoil.js / jtoilr.js / jagtoil.js (mini-game + mg-trim «Điểm trang nhanh» + lxSit spend); NO room hub (0 hits «Thay xiêm y» in dev/build) | review/*: toilette 8742f8ab, toilette-r6 27491781 (15/11), mock-stage 92e8f54f (v3.5, 24/11), e-n18-stage(-rv-e2) | claims: E-N18-STAGE (archived, did the mock re-run), F-ITEM (spend display, not mine).

## 1. What N23 is (owner line)
TASKS_OPEN N23 «Toilette room (mock stage only)» comes from od-audit-merged.md L5: «L2277-2280 toilette room (mock-stage only)». Source = OD L2199 (23/11 17:03Z) «She asks MAIN to RECOMMEND and show MOCKUPS (Fold + iPad) to choose from» — an owner IDEA, «not yet a build order» — then her rulings on the mock: L2277 (figure right on iPad, props left; Thay xiêm y = figure right / picker left; Điểm trang = only the face in the mirror), L2278 (no gold outline, labels only, invisible tap zone, no ring on tap), L2280 (Fold: figure in the MIDDLE). So N23 = the MOCK, for her to pick; building the room into the game is NOT ordered (law 18 feature freeze).

## 2. Table
| Item | Where | On LIVE 265b8b62? | Verdict | Note |
|---|---|---|---|---|
| review/toilette 8742f8ab (15/11, «phiên 6») | toilette mini-game (jtoil) | content YES, superseded (shallow: not provable as ancestor) | ledger 88/99 LIVE | LIVE jtoil.js has 156 fns vs 60 on the branch; only browScore/powderScore/sonScore gone = folded into toilRaw (w.brow/powder/son). Nothing to take. |
| review/toilette-r6 27491781 (15/11) | r6 review merge of main j83-variety | same as above | stale | owner-ask-audit-2711 row 7 says «toilette-r6 not on main» — true as a commit, but its jtoil is an old version of LIVE's. Nothing to take. |
| L2554 makeup must be fast | jtoil.js mg-trim (OD 26/11 ~05:10Z) | YES | DONE | «Điểm trang nhanh» one tap = skill roll (Sắc, Họa, Dung, ma ma), odds words (toilRollSub); «Tự tay điểm trang» kept; «Để mặt mộc». |
| L2964 son phấn spend shown | lxSit (jration) is called, not shown | spend YES, display NO | NOT MINE | ITEM-USE = FOREMAN F (review/f-item-use). N23 adds no spend. |
| Toilette room mock v3.5 (L2277/2278/2280) | review/mock-stage 92e8f54f dev/mock-stage/m3.js + m3v.js (throwaway, «never land») | NO (mock by design) | CODE DONE | E-N18-STAGE re-ran it on main a2e40e74 30/11 and checked every ruling ✔ Fold + iPad (reports/e-n18-stage.md §3); RV-E2-2: «mock-only, nothing to land». |
| v3.5 stills + videos shown to sếp | img/_review/mock-stage.html (CDN page still at v3.4) | — | **MISSING** | MOCK-STAGE.md L296: v3.5 «HOLDING for sếp / MAIN GO», stills/mp4 shot locally, NEVER uploaded (MAIN 117 said wait for GO; cdn_sync had no Cloudflare token). OD has no owner answer on v3.5 (no line after L2280 about the room). WORKLIST_OPEN row 6 still «open». |
| Room hub in the real game | — | NO | NOT ORDERED | waits for her pick of the mock (L2199). |

## 3. What a «mock stage only» still lacks
Only DELIVERY: v3.5 has never reached her. To close N23: (a) re-run m3.js/m3v.js on LIVE 265b8b62 (Fold 755x1000 + iPad 1180x820), look at every still; (b) upload stills + mp4 + page bump «3.4→3.5» to img/_review/mock-stage/ (needs the CDN token; this env asked once, unanswered); (c) MAIN sends her the link — she picks (MAIN action, workers never message her). No game code, no kit part, no spend, no new time sink. Event-frame part of WL row 6 (m13 relayout) is KK work, out of N23.

## 4. Proposal (waiting for Foreman E2)
STEP 2 = (a) + (b) only, no branch code (mock is throwaway, «never land»; nothing for review/e2-n23-toilette unless E2 wants the re-run scripts patched for LIVE). If the CDN token is still missing → hand the local shots path + the one-line «FOR MAIN: send sếp mock v3.5» and stop. Otherwise «N23 DONE (code) on review/mock-stage 92e8f54f; delivery pending MAIN».

## 5. STEP 2 result (30/11 ~22:05Z)
Re-run of review/mock-stage 92e8f54f `node m3.js both` with MKROOT = sparse worktree of LIVE 265b8b62 (built index.html): exit 0, 11 Fold + 11 iPad stills (f1–f8, t1–t3), 0 crashes. Looked at f2/f4/f5 on both devices:
| Ruling | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| L2280 Fold figure in the MIDDLE / L2277(1) iPad figure RIGHT, props left | ✔ between table and mirror | ✔ right of the mirror |
| L2277(2) person scale = standard stage figure vs furniture | ✔ | ✔ |
| L2277(3) «Thay xiêm y»: figure RIGHT, picker LEFT (real kit item grid) | ✔ | ✔ |
| L2277(4) «Điểm trang»: only her face in the mirror, no body | ✔ | ✔ |
| L2278 no gold outline, labels only, no tap ring | ✔ | ✔ |
| L2554 no new time sink | ✔ mock adds nothing; LIVE already has «Điểm trang nhanh» | same |
Upload to img/_review/mock-stage: BLOCKED — api.cloudflare.com answers 9106 «Missing Authorization» (no CDN token in this environment; same block as MOCK-STAGE L296). Stills stay in this container: /home/user/wt/mock32-shots/m3s/*.png (full) + /home/user/wt/e2n23-shots/*.jpg (small). Not committed (shots rule).
No game code, no branch review/e2-n23-toilette (mock is «throwaway, never land»; nothing to review), no kit part, no spend (L2964 = F-ITEM).

**N23 DONE on review/mock-stage 92e8f54f (re-checked on LIVE 265b8b62, all rulings ✔).** Left = delivery only, FOR MAIN: a session with the CDN token runs `MKROOT=<LIVE build> node m3.js both && node m3v.js both` on review/mock-stage, uploads stills + mp4 + page «3.4→3.5» to img/_review/mock-stage/ (recipe MOCK-STAGE.md L296), then sends sếp the link so she picks (OD L2199). Building the room into the game waits for her pick.
