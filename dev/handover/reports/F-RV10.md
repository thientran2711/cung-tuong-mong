# F-RV10 — review of review/f-pfig f6686b07 (reviewer sonnet, child of F ROOT 10 c3)
PRIORITY #1 CHECK: read START_CORE (18 laws), START_REVIEWER, brief F-PFIG, c-playtest rows B8/B22/N, f-pfig.md, FIG-NEVER-GREY.md, OD L165/L441/L586; git grep origin/main for figNpcEnt/rkHold/feelArt: only this branch.

VERDICT: PASS (restack needed and done)

1. FF: f6686b07 = 1 commit on LIVE 705128c6; main is now 265b8b62 (154 ahead) -> diverged. Restacked: review/f-pfig-rv 9df01e5e = FF of origin/main 265b8b62 (sources cherry-picked clean, built files rebuilt with build_site.sh; diff of built files same size as worker's).
2. B8 (real code paths, both devices): f-pfig.js PASS Fold 755x1000 + iPad 1180x820 on branch, on built root page, and on the restack. fig-never-grey.js PASS (both devices, 30 buoi, 0 known grey). Faces are per entity (maid/servant/court entity -> its own fid); no swap path added (figNpcEnt returns the entity only if the name matches).
3. Family: f-pfig-scan.js 3 lives x 24 buoi. Branch: PASS, knownGrey 0 in every family. LIVE 705128c6 (MUTATE): FAIL, knownGrey in npc:mm (240+480), npc:s# (336), c:tq (24+48), peddler (24+48). Residual on branch = by design: unmet royal kids (72/144, OD L441/L586) and title-only c:tgk/c:ttp (no person). f-pfig.js on LIVE: 16 FAIL (N1,N2,N3,B8).
4. Network: favicon link in built head (N3 ok). emoBadge: all 19 mood keys (FEEL_FB + base + gian/so/ghen/hon) resolve to a file that exists on the CDN (HEAD 200 for all 8 distinct stills, 0 bad responses). /hello: callers rkFlush, rkLoad, rkOpen, online event; pid/pn also come back from /life and board loads (me field), so a held hello does not break rank/ghost; typed name forces hello. A 429 still shows once per 6 h per profile (unavoidable). No page errors.
5. B22: confirmed ART NEED, no code change (same-phẩm dresses share one fig file).
6. Laws: 9/VANPHONG no player text or UI part added; 11 scan table present; 12 both devices run. Not covered: co-op room tests (worker also did not run).
7. quickcheck on 9df01e5e vs live 265b8b62: PASS 474 s, open 2151 ms, old save ok, perf new/live render 271/274, buoi 2073/2604, core gates PASS.

OPEN FOR OWNER (not blocking): the Dưỡng Tú roommate and Hoàng hậu on a Tuần lục page stay grey until first meeting (OD L586 rule). If she wants a face after N weeks of living together, that is a new ruling. Also: scan uses injected roster ids + real descriptors, not a DOM touch of each screen.
