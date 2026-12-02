depth 1, START_CTX ~5% (1M window; roll at ~45 %, ceiling 60 %)
# B-RV-11 — THE B reviewer (child of FOREMAN B ROOT 5 session_01N1tNP6sPj2Jv9G79ieQpWh)
PRIORITY #1 CHECK: HANDOVER at END of reports/b-rv-10.md (2901f86e) + FOREMAN_B_STATUS END; OD 01/12 ~22:00Z card rule; LIVE = origin/main 7b45d484 (ls-remote); queue branches per brief; claims B-RV-11 = session_01N1tNP5p9Evyvqrm1WWy26Q.

## REVIEW 1 — K-SPK-FACE-2 review/kit-spk-face 3f40775a (B-KIT-D-3 = B-KIT-D-2 job 10; keeper 14 OK; B-QC-3 qc PASS on 0e38ac31)
KIT CHECK: reuses the §102.7b speaker faces row (`.faces.kstg-spk` = kit pframe + kitNameRank) via ONE helper kstgSpkFace (jkstage) + one CSS line in the kit stage talk block; no new part. kit-std-scan REPORT_ONLY: X08 1 (fold tab:court «Trong cung: Chương 1» ellipsis) = SAME on LIVE 7b45d484 built locally (lesson g) → not this unit; all other rules 0.
Merge on LIVE 7b45d484 = local review/kit-spk-face-rv11 (clean, rebuilt).
| check | LIVE 7b45d484 (built) | unit merge (built) |
|---|---|---|
| kit-face-r3 SILSPK=1 (unit's test script on both) | C4 3 + 3 (cmTt, cmTd «Cầm Nhi», rcvHelp «Viên Cẩm Tâm») | ALL PASS C4 0 / 0 (62 + 61 frames) |
| kit-face-r3 (normal) | — | ALL PASS C1–C4 0 both devices |
| kit-stage | — | KIT-STAGE PASS, page errors 0 |
| **my late-failure probe** (every stage frame: mark the standing speaker figure `.kstg-nofig` + run kstgSpkFace exactly as the kitFigLate fail callback does; Fold + iPad) | — | cmTt / cmTd / rcvHelp: face + name ✔ · **thbirthday (tag «Thái hậu», fig-consort-c31-th-a51) and adStroll (tag «Hoàng thượng», fig-emperor-a18-1): NO face, NO name** (both devices) |
LOOK (author's kit-spk-face-look.pdf, 6 pp Fold + iPad): «Cung nữ thân tín tam đẳng Cầm Nhi» / «Hoàng hậu Viên Cẩm Tâm» face + rank/name float at the bubble's left, text runs beside, no overflow / cut text ✔ (the empty face picture on Fold p.1 and the flat background on Fold p.2 = pictures not loaded in the tour env, not judged). UI-tour kit-spk-face-ui-tour.pdf (11 pp) = hand states, unchanged by this unit.
### VERDICT: FAIL (1) → B-KIT-D-3 (+ FOREMAN B ROOT 5)
1. Law 11 (fix the whole group) / OD L2429 «ALWAYS face + name»: kstgSpkFace resolves the speaker ONLY from the Q item `.who`. In a dialogue whose `.who` is a nameless face object ({src} only: PEND thbirthday, adStroll — kstgFigs sets who=null) the standing speaker comes from the frame's own figure (`.kszfig` img + `.kt3` tag: «Thái hậu», «Hoàng thượng»); when that picture fails (kitFigLate fail → `.kstg-nofig`) the talk again has no speaker face and no name — the exact fault this unit fixes, on the other branch of the same speaker rule. Fix: the helper takes the speaker the same way kstgFigs does (who → kitWhoPerson → else the frame figure's person / its `.kszfig` portrait + tag), one helper for both. Add a scan mode to kit-face-r3 (e.g. FAILSPK=1: every standing speaker figure turned `.kstg-nofig` through the real fail path) → C4 0 on every dialogue frame, Fold + iPad, with LIVE before-count. On r2 I re-run: that scan + SILSPK=1 + kit-face-r3 + kit-stage only. Landing note (union with flip-move r7 in jkstage kitFigLate line + KIT.md) stands.
