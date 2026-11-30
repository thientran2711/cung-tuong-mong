# RV-E2-1 review: review/e-n19-art @ c04f0105 (N19 selx art + N20 offline panel words)
PRIORITY #1 CHECK ('selx|SELX_ART|e-n19'): OD 1 | ledger 0 | claims 8 | main 15 | review/* 7 | archive 0 — reuse: author report dev/handover/reports/e-n19-art.md; no other reviewer.
KIT CHECK: reuses kitScene/kitDialogue stage, kitRows/kbtn/kitPanel, CTM_WAIT; no new part, no private chip/row/frame (diff = SELX_ART path table + string swaps in jload.js).
Size: SMALL (files: jload.js strings, jselxsc.js table, offline-all.js, text-hygiene-known.json, built index.html/sw.js; no BAL, rules, numbers, save touched).

## Result: PASS 0c665080 (descendant of current origin/main 93b74df9), branch review/e-n19-art-rv-e2
- Merge on latest main: only built files conflicted (index.html, sw.js); took main's, rebuilt with dev/site/build_site.sh.
- Tests on the merged tree: offline-all ALL PASS (Fold+iPad) · selx-wire ALL PASS · selx-days ALL PASS · selx-map ALL PASS · text-hygiene --static PASS (new 0).
- selx-map on clean origin/main: not reproducible identically; my run timed out at boot (waitForFunction 240 s, selx-map.js:9) on main, passed on branch. Flaky boot/race, not caused by this branch (author saw `.click` of null). Not a blocker.
- Laws touched: 7 (cổ trang: Tải→Thỉnh, offline→«đường xa đứt», Wi-Fi/mạng di động→«đường xa», Đóng→Lui; no %), 9 (kit only), 11 (whole offline panel group changed in one pass: row, panel, notes, buttons, test), 12 (looked at the shots). Laws 1-6, 8, 10, 13-18: not touched.
- ART looked at: all 11 CDN files (selx-gate/rooms/tiensanh/so-dong/so-tay/so-bac/yard/hall/call/huongnang/banhoa, 2048x1536; tiensanh 2688x1386): one painted style, no figures, no text, consistent with the palace art; each scene has its own background (OD L2290/L2332). Wired shots Fold 755x1000 + iPad 1180x820 (selx-mock rooms/hall/result): backgrounds differ per scene, figures + kit dialogue stage sit on them, 0 page errors.
## Notes (non-blocking)
1. CDN files are 555-939 KB each, above the ~250 KB centre-art budget (PREAMBLE perf rule); they are lazy CDN stage backgrounds, but Foreman C could re-export at display size.
2. In one iPad result frame (ipad-result-call1) the figure was still a blur over a plain warm gradient (mid-load timing of my shot); the painted bg appears in the next frames. Not a defect of the wiring.
3. «Safari» stays in jload.js text (product name, frozen leak, author re-froze the line).
Shots/scratch only, nothing in git.
