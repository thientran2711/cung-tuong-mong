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
