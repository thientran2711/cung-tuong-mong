# e2-n22-endcard — N22 unit (1) A: two titles + time-skip epilogue + end picture BY DIRECTION (worker E2-N22-ENDCARD, for FOREMAN E2 session_01DgYSWmRAJq5PysHVQ2MewD)
START_CTX ~4 % · model opus · branch review/e2-n22-endcard (from origin/main 3edaeb16)
PRIORITY #1 CHECK: OD L2469–2482 + L2969–2971 (N22, end pictures by direction) | main: j32.js:34-46 over()/END_ART regex (10 ev-* pictures), jend.js KIT_END (kitEndScreen §91, endName names, kesLife types, end-bg-<type>), jleave.js lpvEpiFor «Về sau» (time-skip epilogue for LEAVE endings only: age at death, cause, kids, partner nết; BAL.leave), jge.js PEND.geR + geExit (BAL.ge.exitSum/exitFork), jgecat.js GE_CAT e[3] Ngã rẽ 1 (176 = giữ phận 58 · nắm quyền 61 · rời cung 41 · theo người 16), j97.js R97L 47 rare (1 exit: nc_vuong), jtitle.js kitTitlePlate + K-GE-3 plate-label rows | review/*: grand-endings-engine, ending-screens (landed), trungsinh-story abc229b2 (study only) | claims: E-N22-TRUNGSINH research DONE; Foreman C END-DIR-ART (no table in FOREMAN_C_STATUS yet); none on the end card.
KIT CHECK: reuses kitRows (kcls rows), h4.kpst sections, kitTitlePlate + K-GE-3 plate-label row, kitEndScreen (jend §91) background slot, the existing «Về sau» block of j32 (.kend-after). No new kit part → no KIT REQUEST.

## Plan (before code) — ending family → titles → epilogue → direction picture
Direction keys (ONE BAL table `BAL.endc.dir`, law 4): `giu` giữ phận · `quyen` nắm quyền · `roi` rời cung · `theo` theo người · `ht` theo Hoàng thượng (new, N22 C) · `tu` death / fail (its own picture).
Each key = {art: card picture, bg: full-screen kitEndScreen picture, next: the file name Foreman C END-DIR-ART will deliver}. Until C lands, art/bg = the current approved image (looked at):
| dir | art now (card) | bg now (screen) | C file (key ready) |
|---|---|---|---|
| giu | ev-le-xuan (palace court through the gate) | end-bg-grand | img/end-dir-giu.webp |
| quyen | ev-tan-phong (edict + phượng ấn) | end-bg-throne | img/end-dir-quyen.webp |
| roi | ev-nhap-cung (open gate, palanquin) | end-bg-leave | img/end-dir-roi.webp |
| theo | ev-hoa-than (bridal procession) | end-bg-rare | img/end-dir-theo.webp |
| ht | ev-vi-hanh (Emperor + her walking out) | end-bg-fate | img/end-dir-ht.webp |
| tu | ev-tang-le (mourning altar) | end-bg-death | img/end-dir-tu.webp |

| ending family | count | title 1 (cause) | title 2 (legacy) | epilogue source | direction |
|---|---|---|---|---|---|
| Đại kết cục that closes the life, Ngã rẽ 1 rời cung / theo người | 57 | GE catalogue title (endName, exists) | BAL.endc.legacy rule on her stats | jleave lpvEpiFor «Về sau» (exists, reused) | GE_CAT e[3] → roi / theo |
| Đại kết cục that closes the life, in palace (NDE/THH/KING/ANNEX/TM, fork 0/1) | 15 | GE title | legacy rule | NEW endc «Về sau» (time-skip by direction) | e[3] → giu / quyen |
| Đại kết cục that stays (life goes on) | 104 | at the life end: the closure / death name | the GE title she earned (wins over the stat rule) | at the life end: «Về sau» (alive) or NEW «Hậu thế» (died later) naming the GE | geR card screen = e[3] picture; life end = the closing ending's own direction |
| Rare ending (j97 R97L) | 47 (46 stay + nc_vuong exit) | closure / death name; nc_vuong = «Nữ vương Cao Ly» | the rare «Danh hiệu kiếp này» (ti) | nc_vuong: jleave vuong (exists); others like GE stay | BAL.endc.rare[id] (each of 47 assigned) |
| Alive closures — leave kinds (Xuất cung, Xuất cung về quê, Xuất gia, Dâng biểu xuất gia, Trốn khỏi cung, Bị đuổi, Phế làm thứ dân, Thái phi theo con ra phủ, Một đời an nhiên…) | ~14 heads | KIT_END.names (exists) | legacy rule | jleave «Về sau» (exists); gaps filled by endc | roi (exile kinds Bị đuổi / Phế → tu) |
| Alive closures — marriage / with a man (Được ban hôn, Xuất giá, Thành thân, Vào vương phủ, Được Vương gia che chở, Cao chạy xa bay) | 6 heads | names | legacy | jleave (exists) | theo |
| Alive closures — in palace (Thái phi, Hoàng thái hậu, Mẫu hậu Hoàng thái hậu, Tân đế đăng cơ, Ma ma, Lãnh cung for life / Tuổi xuân qua đi, j99succ 6 ends: Nhiếp chính Thái hậu, Thái hoàng thái hậu, Nữ đế thoái vị, Bị ép trả rèm, Thái hậu bị giam lỏng, Nữ đế bị phế) | ~12 heads | names | legacy | NEW endc «Về sau» | Thái hậu/Tân đế/Nhiếp chính/TH thái hậu → quyen; Thái phi/Ma ma → giu; lãnh cung / giam lỏng / bị phế → tu |
| Theo Hoàng thượng (N22 C, built by E2-N22-CLOSURES) | new | its name | legacy | NEW endc «Về sau» ht pool (ready) | ht (GE_CAT e[3]=4 or fate «du ngoạn / theo Hoàng thượng») |
| Home-life endings (jkc / jkc2 Tiểu thư, before entering) + Ban hoa | 11 heads | names | legacy (home words) | jleave lpvKc (exists) / endc | theo (married) · roi (stays home / sent home) |
| Death (die «Hồng nhan bạc mệnh», Ban chết, Tư thông, birth…) | all | death name (endName death table, exists) | legacy rule | none (deathChain stays) — «Hậu thế» only when a GE / rare was earned | tu |

Titles: shown as ONE kit section «Danh hiệu» = two kit rows whose label is the kit title plate (K-GE-3): title 1 + its one-line cause, title 2 + why (which stat). Tiers from BAL.endc.tier.
Epilogue: 3–4 sentences (open · state/heir · time-skip «N năm sau…, mất năm A tuổi» · how she is remembered by her legacy title), several lines per slot, drawn once per life and saved (S.ecEp, like S.lvEp); numbers (years, max age) in BAL.endc.
END_ART regex pick in j32 → removed; `endArt()` keeps its name/signature (callers: j32, jnotefix comment) and returns the direction picture.
Coordination: catalogue rows stay with E2-N22-CLOSURES; I only READ GE_CAT e[3] (and accept 4 = ht).

## BUILT — review/e2-n22-endcard d7ae07d6 (built site included)
Files: dev/build/jbalge.js (BAL.endc), dev/build/jendcard.js (new, after jend.js in assemble.py), dev/build/j32.js (END_ART regex removed → endArt by direction; «Danh hiệu» row; «Về sau»/«Hậu thế» block), tests dev/test/n22-endcard-{scan,shots,oldsave}.js.
Changes vs plan: (1) titles = ONE kit row «Danh hiệu» (first row of «Một kiếp nhìn lại», both kit title plates in one value) instead of a separate section — the separate section made the iPad 1180x820 card scroll («Kéo xuống»); now every card fits like on main. (2) Rare endings are 103, not 47 (47 road + 8 bd_/pt_ + 48 «_11» late rare endings, all in R97L): law 11 → all 103 assigned (BAL.endc.rare; «<road>_11» → its road's dir unless listed). (3) The rare result card (kes-t-rare) and the Hồi kết nhánh result (geR) also take the direction screen picture; their own painted art stays where it exists (GE_ART / ST_RD97ART), else the direction picture.
Death rule: a death is not a direction (MAIN rec) → tu picture always; a death after a grand / rare ending gets «Hậu thế» (3 sentences) naming that title; a plain death keeps deathChain (no epilogue).

### Coverage scan (node dev/test/n22-endcard-scan.js) — BEFORE (origin/main build) → AFTER
| family | endings | 2 titles | epilogue | 3–4 sentences | direction picture |
|---|---|---|---|---|---|
| grand (176: 72 close the life, 104 stay → life ends by death) | 176 | 0 → 176 | 57 → 176 | 57 → 176 | 0 → 176 |
| rare (j97 R97L) | 103 | 0 → 103 | 1 → 103 | 1 → 103 | 0 → 103 |
| alive closures (over() heads incl. theo HT «du ngoạn») | 29 | 0 → 29 | 15 → 29 | 15 → 29 | 0 → 29 |
| plain deaths (epilogue not needed) | 5 | 0 → 5 | – | – | 0 → 5 |
AFTER directions: grand quyen 14 · roi 41 · theo 16 · giu 1 · tu 104 (stay endings, she died later); closures giu 4 · quyen 5 · roi 8 · theo 6 · ht 1 · tu 5. (3–4 sentences: jleave passages can run to 5 — reused as is.)

### Tests
- n22-endcard-shots.js — REAL TAPS Fold 755x1000 + iPad 1180x820, 6 end cards each (GE exit nắm quyền · Xuất cung · death after a GE «Hậu thế» · theo Hoàng thượng · Thái phi · Hồi kết nhánh stay result): 102/102 PASS (2 plates, epilogue, card + full-screen picture = direction, no overflow, button acts, no page error). Shots in /home/user/wt/e2n22-shots/sh (not in git) — LOOKED at all 12: cards fit with no scroll on both devices, plates readable, picture per direction right (throne / gate / mourning altar / vi hành / palace court).
- n22-endcard-oldsave.js — save of the LIVE build: dead life reloads on its end card + closes; in-play save then ends → new card (2 titles, «Về sau», giữ phận picture); no page error: PASS. (Pre-existing, same on main: a reloaded dead-life card has no onClose, so «Chuyển kiếp» closes it without a new life — not touched.)
- ending-screens.js: 49 FAIL vs 79 FAIL on the main build, same pre-existing classes (top bar not hidden, geS null by origin); nothing new from this branch. ending-scan.js: 41 callers, untyped 0.
- fit check (death / Xuất cung / Thái phi / Hoàng thái hậu, Fold + iPad): every card fits, as on main.
- KIT CHECK scan (REPORT_ONLY=1 node dev/test/kit-std-scan.js dev/index.html, Fold + iPad): KIT-STD-SCAN PASS, every rule 0, page errors 0.
- quickcheck (bash dev/tools/quickcheck.sh on d7ae07d6, 2350 s on a loaded box): own build OK · open 2412 ms · OLD SAVE OK · perf new/live render 235/266, tab 385/359, buổi 1500/1829 → «QUICKCHECK PASS» for the play part; CORE GATES FAIL only on game-wide load flakes known from earlier runs, none on the end card: 90-button-crawl killed at its 600 s cap (rc 143), FIX-6 (stale S.mg, same rows as the earlier load flake), NOISE-DAY 0 days measured, look-family «Tâm trạng · Ngươi» ✕, text hygiene = 404 of img/kit/emo-anim/binh.webp. Reviewer: re-run the gates on a quiet box.
- UI-tour pages (MAIN 220 22:05Z rule): 6 pages, Fold left + iPad right, real art (CDN), in /home/user/wt/e2n22-shots/uitour/*.webp + e2-n22-endcard-uitour.pdf. CDN upload to img/_review/e2-n22-endcard/ BLOCKED (no Cloudflare credentials in this session); the reviewer rebuilds them with node dev/test/n22-endcard-shots.js <out>.
- Foreman C END-DIR-ART: when the 6 files land, set BAL.endc.dir[k].art / .bg to `next` (one line each), no code change.
RV READY review/e2-n22-endcard d7ae07d6.
