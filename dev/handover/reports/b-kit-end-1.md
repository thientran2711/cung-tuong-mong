PRIORITY #1 CHECK ('END-REVEAL|end reveal|endcard|end-bg|kết cục'): OD 20 | ledger 0 | claims 8 | main 15 | review/* 10 — reuse: OD 21/11 ~04:00Z, OD 01/12 ~21:20Z END-DIR-ART, OD 02/12 ~13:35Z; LIVE jend.js §91 (KIT_END, end-bg-*), j93 kmStage/kitFullPicHTML/kitSceneEnd (§81/§81b/§81c), jvfrz KIT_BODYHAS; E2 review/e2-n22-endcard-3 BAL.endc.dir (not LIVE; read only). START_CTX ≈ 4 % · depth 4.
KIT CHECK: reuses kmStage + kmPush kend job, kitFullPicHTML (port/land via INFO.json), kitSceneEnd, KIT_END.bg end-bg-*, KIT_BODYHAS hide rule, kitSfx, KIT §107 top-bar area.

# B-KIT-END-1 — K-END-REVEAL (kitEndReveal), KIT §91.8

Branch: review/kit-end-reveal (on LIVE 6c72039e). Commits a731b036 (part + test) · aabd79c8 (KIT.md §91.8) · 53e9590c (core gate fix).

## What
- `dev/build/jendrev.js` (new, after jend.js): `kitEndReveal({dir,title,line,kind,pic,end,onDone})`.
  kmStage scene `km-full km-endrev kerv-<fest|mourn>`; picture = kitFullPicHTML key `end-dir-<dir>` (C's -port/-land once listed in img/INFO.json),
  else chain BAL.endc.dir[d].next → .bg → KIT_END.rev.fb[d] → img/end-bg-<type>.webp (LIVE placeholders) → tone gradient (CDN index checked, onerror steps down).
  Fade-in 1.2 s + slow zoom 1→1.07 (9 s ambient), kicker / gold title / rule / epilogue line ≤ 2 s, then §81 button «Một kiếp nhìn lại»; tap during entrance = final frame; on the final frame tap anywhere or button = close → onDone.
  kend job (passes END CARD HOLD); body.kbh-endrev hides #modal.end/#modal.kes while it plays (KIT_BODYHAS endrev added in jvfrz.js). Reduced motion / Gọn = final frame, no zoom. Sound cue kitSfx rite (fest) / death (mourn).
  Kit page sample §91.8 + `kervSample(dir)` dev mock (quyen · roi · tu, then the §91 sample card).
- Kit types NO ending words: E2 passes title + line from its tables (BAL.endc / endName). Mock words are sample text only.
- KIT §107 (owner 30/11 «thanh trên cùng luôn hiện»): the painting fills the whole area UNDER the top bar (overlay top = --ktb), edge to edge — not over the bar.

## Gates
- dev/test/kit-end-reveal.js Fold 755x1000 + iPad 1180x820 × quyen/roi/tu: ALL PASS (end card hidden under it, painting loaded + covers the area, title whole/no clip + line inside + above the button, tap skips, button real-tap → onDone + card visible, tap anywhere on final frame, reduced motion, 0 page errors). LIVE 6c72039e: FAIL (non-vacuous).
- Looked at all 6 final frames (Fold + iPad × 3) + card after: title one line, readable, no cut.
- quickcheck 8ffaf56d vs LIVE c9f2eca8 PASS (median of 3 runs: render 293/282, tab 511/468, buổi 5034/5690, tasks>200 44/42; old save ok; core gates PASS; first run on a731b036 failed G1 «inline rule number mat:1» → fixed 53e9590c). kit-std-scan Fold+iPad: 23 rules all 0, PASS.
- KEEPER OK keeper 23 (aabd79c8). RV READY 8ffaf56d → B-RV-16; QC → B-QC-5. Videos on CDN img/_review/kit-end-reveal/ (FOR MAIN 221 in MAIN_STATUS).

## Next
KEEPER OK from keeper 23 (B-KIT-ROWS-23) → videos to CDN img/_review/kit-end-reveal/ → FOR MAIN 221 line → RV READY to B-RV-16 + QC B-QC-2 → after sếp LOOK OK: «FOR FOREMAN E2: K-END-REVEAL KIT READY <sha>».

## HANDOVER (02/12 ~21:50Z) — B-KIT-END-1 rolls (ctx 37.8 %, START_CTX ≈ 4 % → roll at ≈ 44 %; depth 4)
K-END-REVEAL state: RV PASS (B-RV-16 REVIEW 10) → LAND READY review/kit-end-reveal-rv16 729c222f; LB-1 restacks it built-only on LIVE 3046dde8. KEEPER OK keeper 24 (stands under keeper 25). QC-5 OK (unit 40/0, buổi-card noise = life events, NO-OP A/B proves it; «err» = the «Việc chủ sai» card pid, jsummon.js:45, not an error).
Left for this unit: (1) sếp LOOK of the videos (CDN img/_review/kit-end-reveal/end-reveal-fold.mp4 + -ipad.mp4, FOR MAIN 221 line in MAIN_STATUS 02/12 ~14:27Z); (2) on LOOK OK write «FOR FOREMAN E2: K-END-REVEAL KIT READY <landed sha>» at the END of FOREMAN_B_STATUS (any Foreman B seat can write it); (3) on a LOOK change request: edit dev/build/jendrev.js (CSS block + kitEndReveal), rerun node dev/test/kit-end-reveal.js (Fold+iPad), redo videos with --video, keeper OK, RV. (4) after the verdict wipe the review folder: python3 dev/site/cdn_sync.py --wipe-review kit-end-reveal.
NOT STARTED (Foreman B c7 order 21:42Z, K-AUDIT1-XL: XL live-frame figure size via KIT_SIZE.fig in kitFrameLive3 jksize.js:736 / kszLivePick3 :702; XL end frames 35 px past the bottom vs K-END-FIT r5 3130200b; tip 368 vs tutorial 574 one height) → needs a fresh seat; nothing written for it.
Worktrees /home/user/wt/endrev + /home/user/wt/ho-endrev to delete by the successor (container-local).
