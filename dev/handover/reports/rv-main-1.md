# RV-MAIN-1 — review of review/d-result-measure dba8f897 (D-RESULT-MEASURE r4), for MAIN CHÍNH 225

PRIORITY #1 CHECK: OD law 3 + 4 + 11 | main c28acc3f (LIVE) | review/d-result-measure dba8f897 | prior seats rv-d-48 (r1-r3), rv-d-49 (pre-check), author reports/d-result-measure.md «Round 4 — RESULT».
KIT CHECK: n/a. Text and logic only. The diff has 0 px / KIT_SIZE / font-size hunks.

## VERDICT: FAIL (law 3 + law 11: same-family raw post-tap lines are still there; the scan cannot see them)

## What passed
| check | result |
|---|---|
| base | c28acc3f is an ancestor of dba8f897 (merge-base --is-ancestor). Deleted files vs c28acc3f: 0 |
| own build | build_site.sh rc 0 on both roots. index.html differs from the committed one only in the build line (window.CTM_BI). sw.js is byte-same. PRE holds 28 CDN img/*.json manifests + the IMG base |
| size / UI | 0 size hunks in the dev/build diff (searched for px, KIT_SIZE, font-size, fontSize) |
| scan | result-measure-scan.py FAIL 0 (but see F2) |
| family grep, ternary-sign form `${x>0?"+":""}${x}` | 19 hits on the branch. All are faces, generic printers (fmt, popNum) or measured deltas (jagacts3:342/345 aff before/after, j70:462 snapshot, jcoopworld:902). OK |

Not run, because the FAIL below needs a new sha first: the probe, the A/B (started, then stopped: a fix sha makes it stale), face-pace-3/4/5, tell-face, relshow-rt, PERF quickcheck, Fold/iPad. The fix-round reviewer runs them all.

## FAIL list
F1. **Raw post-tap lines in the unit's own keys (SPMK: Danh / Sủng / Sức / Thái hậu, + child Tài from the rv-d-48 F4 family).** In each one the line writes with ap / apply / clp, then prints the RAW amount. None is in the site table, the scan ALLOW list or the Residuals. Runtime evidence is from my direct calls on the dba8f897 built root (rv/direct.js):
  - Danh (her):
    - jnroadhp.js:54 nhFin: `apply({danh:d})` then «Danh +${d}». **Runtime:** at Danh 50 it prints +2 and lands 0; at 95 it prints +2 and lands 1; at 100 it prints +2 and lands 0. apply paces the rise, so this is wrong even in the middle of the range.
    - jcmaid.js:99: `apply({danh:-cmB().cnTurn})` then «Danh −${cnTurn}». **Runtime:** at Danh 0 it prints −8 and lands 0; at Danh 2 it prints −8 and lands −2.
  - Danh (her or NPC): jky.js:194 runOpt: `ap(F,{danh:-KB().seenDanh})` then «Danh -${seenDanh}». Same clamp at 0.
  - Thái hậu:
    - jvisit.js:94: `apply({th:-T.loss})` then «Thái hậu quý ngươi -${T.loss}». **Runtime:** apply({th:-3}) at th −100 and at −98 lands 0.
    - jemoact.js:467: `ap(f,{suc,th:N.thUp})` then «Thái hậu thiện cảm +${N.thUp}» (and the NPC branch). Her th is capped and paced.
    - jemoact.js:617/618 «gian» / «vui» extensions: `apply({th:∓n})` then «Thái hậu thiện cảm ∓${n}» (eaHitMe past + eaL list).
  - Sức:
    - jlooks.js:159 «Hắt trà» (lv≥3): `ap(t,{suc:-hotSuc})` then «Sức −${hotSuc}». **Runtime:** NPC Sức 0 prints −5 and lands 0; Sức 2 prints −5 and lands −2. The sibling jlooks:122 (say nắng) WAS fixed in this unit, so this is a spot fix (law 11).
    - j8.js:527 and j8.js:602 (miscarriage, «Sức -${BAL.pgRisk.misSuc}»), jkh.js:82 («Sức -${G.misSuc}»).
    - jmort.js:184, :190, :198 (stillbirth / «Giữ mẹ hay giữ con», «Sức -${B.stillSuc|hardSuc}»).
    - jky.js:240 cure «Sức +${Math.round(KB().sucRest)}».
    - jky.js:197: `st.suc` is left out of the measure on purpose (`if(k!=="suc")`), so «Sức +${st.suc}» is raw. «Sức -${C.suc}» for an NPC finder is raw too.
    - jemoact.js:467 eaN(f,"Sức",-N.suc).
  - The eaN helper (jemoact.js:175) prints RAW for an NPC (`${lab} ${sgn(n)}`), and for her on any label except Sủng. Callers that pass the intended amount after a write:
    - jemoact.js:469 and :614: NPC Sủng n (ap(f,{sung:n})).
    - jemoact.js:493, :500 and :608: child Tài after a clp write (the «Tài con» family).
    - jemoact.js:475/476 «quý ngươi» tinh after a max/min clamp.
    Fix them as one family: pass a measured value (spGot / a before/after read), as lines 457 / 464 / 589 already do.
  - Sủng group clause jemoact.js:612 «Sủng của mỗi người −${n}» (S.out branch): same form as the jpq group clause, so an ALLOW with a reason is fine.
F2. **Scan blind spot (law 11 tool).** result-measure-scan.py misses the plain form «write k with expression E, then print label(k) ±${E}» when E is a call or a nested property (KB().seenDanh, cmB().cnTurn, lkB().act.tea.hotSuc, BAL.pgRisk.misSuc in a ternary result) or a local name (d, n). It also misses printer helpers that print raw (eaN). Add a SAME-EXPRESSION rule: a write of key k (ap / apply / apx / ap67 / clp on p.k) with expression E, then within the next 3 lines the label of k followed by ±${E} or ${balSg|sgn|balAb(E)} ⇒ FAIL unless measured. My 30-line checker (rv/same.py, logic below) finds 48 hits on dba8f897 (109 on c28acc3f). The 21 hits that are not Bạc are the sites in F1. The 27 Bạc hits are costs or gains with no clamp: confirm each one, or ALLOW it with that reason.
  - Logic: for each `(apply|ap|apx|ap67)(p?,{k:E,…})`, search the same line + 2 lines after the call for `LABEL[k] .{0,25}? [+-−] ${E}` or `${balSg|sgn|balAb(-?E)}`.
F3. Then a mutation run must show the new rule catches F1 (revert one of jnroadhp:54 / jcmaid:99 / jlooks:159 ⇒ the scan FAILs), plus the full gate set on the new sha.

## Notes
- Bạc gains / costs (j42:312/355, j71:122, j8:352/657, j83:121/265, j92:399/403/406, jact:106, jinv:610, jil:240, jveil:113/119, jworld:234, jration:175, jpromsv:66/67, jtq14:195, jecon:121, jemoact:455/456, j29:84, j77:218, jpromob:141, jcmaid:131): Bạc is in SPMK now. Each one is either a gated cost or an uncapped gain, so printed == landed is likely. Either measure them or list them as ALLOW «no clamp».
- Tools: run on site-built roots. Run at most 2 A/B processes at a time: 3 in parallel plus a probe hit the container's OOM killer.
