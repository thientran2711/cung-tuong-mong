# e2-end-reveal-rv-e2 — review of review/e2-end-reveal 9687d62a (reviewer RV-E2-84 session_01DgYSWnXkiAm5k4At9bXrkX, opus, for FOREMAN E2 ROOT c4 session_01DgYSWkrVnn5ySqaAXyTKyL)
START_CTX ~3 % · depth 4 · NOT the author (author E2-END-REVEAL session_01DgYSWnFEY4BkkPeNKoqxSt).
PRIORITY #1 CHECK: OD 02/12 ~13:35Z (ENDING REVEAL) + OD 03/12 ~03:05Z «LOOK OK K-END-REVEAL» + OD 03/12 ~03:15Z ONE SIZE TABLE + OD 01/12 21:20Z END-DIR-ART | main LIVE 052e8a4f: BAL.endc (jbalge.js), jendcard endDirOf / S.endDir, j32 over() | review/* e2-end-reveal 9687d62a (base kit-end-reveal-rv16b 104cfe09) | claims RV-E2-84 = this seat.
KIT CHECK: reuses kitEndReveal (K-END-REVEAL, KIT §91.8) unchanged, §91 end card, j93 kitInk. kit-std-scan (quickcheck hook 96) run: PASS.

## VERDICT: **FAIL** (1 numbered item, law 3). Everything else PASS.
Reviewer branch: review/e2-end-reveal-rv-e2 **c005ef6a** = 9687d62a + one small law-4 fix (below). Descendant of LIVE 052e8a4f ✓.

### FAIL items
1. **Law 3 — the epilogue line is a generic direction sentence on 99 of 349 endings, 70 of them Đại kết cục exits; it does not name (and sometimes contradicts) the real ending.** `node dev/test/e2-end-reveal.js --skip-b --rows` → 257 distinct lines / 349; lines shared by ≥3 different endings: 99 rows (grand 70 · closure 24 · home 3 · rare 1 · death 1). Top repeats: «Ngươi rời bức tường son, bắt đầu một cuộc đời không ai ghi vào sổ cung.» ×32 · «Ngoài cung, ngày dài hơn và đêm yên hơn…» ×18 · «Từ ngày ấy, ấn tín ở trong tay ngươi…» ×10 · «Cung điện của ngươi đèn sáng đến khuya…» ×10. Example: dtq_bien_1 «Đại kết cục · Nữ tướng Nhạn Môn» → «…một cuộc đời không ai ghi vào sổ cung», while its own text (jgedata_w1 dtq_bien e[0].t) ends «…lính Nhạn Môn hát về một nữ tướng biết tên từng người trong họ.» — the opposite. This also breaks the author's own stated rule («never the nobody-remembers line on a triumphant ending»). Cause: jendrevw endRevArgs takes the FIRST sentence of the endc direction passage (S.ecEp, generic per direction) before the ending's own text t.
   FIX (author): when the ending carries its OWN text (grand exit / rare / closure heads with narrative t), take ONE sentence of that own text (suggest its LAST sentence = the payoff; strip tags and the «(…)» kc tag first); keep the legacy sentence that names an earned title; fall back to the direction opening only when nothing ending-specific exists (plain death cause etc.). No new words (existing text only). Add a test assertion: no epilogue line shared by ≥3 endings with different titles (allow-list only for plain deaths), and print a before/after table (shared-line rows 99 → ?). Also: the coverage harness feeds t="x" for non-literal call sites (j30 «Tư thông bị phát giác», jpq «Ban chết», jkc «Bỏ trốn») and the line check accepts «x» — make those rows use real text (real caller) or reject lines under a few letters, so the check means something.

### Reviewer fix (small, on review/e2-end-reveal-rv-e2 c005ef6a)
- jendrevw.js: grand-kicker detection `/^Đại kết cục/` (a typed word) → `H.indexOf(K.ge)===0` reading BAL.endc.rev.kick.ge (law 4). Same behaviour (coverage re-run after: all pass); index.html / sw.js rebuilt.

## Laws checked
| law | result |
|---|---|
| 1 co-op | PASS — every seat's own life ends through its own over() (jcoopworld:906 «Mất trong cung» → die() → over() with S.dead reset false → one reveal); stand-in lives (jcoopthin withSeat: CW.ctx + quiet) never reveal (wrapper skips CW.ctx, kit skips quiet). Note (not FAIL): under the dev-only thin flag (?thin= / localStorage ctm-thin ≥4, opt-in, never in normal play) a guest whose life ends inside the host's withSeat receives the end card as a relayed stand-in card → no reveal on her phone. Fix when thin goes default. |
| 3 clear result | title PASS (kick · real ending name, 349/349); line **FAIL item 1** |
| 4 one core | PASS after reviewer fix (kick words from BAL.endc.rev.kick; dir from S.endDir/BAL.endc.dir; fallback `live?"giu":"tu"` mirrors j32's own default, only if endDirOf throws) |
| 6 real painting | PASS — every direction's first picture loads (LIVE end-bg-*.webp, 1536 px); all 6 still wait for C END-DIR-ART (kit picks .next when on the CDN index) |
| 7 wording | PASS — no %, no digits in any of 349 titles/lines |
| 9 kit | PASS — kitEndReveal called unchanged; jendrevw.js has no CSS / no size / no DOM; E2 delta = jendrevw.js + jbalge rev table + assemble.py order + test (jendrev.js / jvfrz KIT_BODYHAS / KIT.md are B's base 104cfe09) |
| 11 whole group | PASS — re-ran coverage: 349/349 reveal EXACTLY once (BEFORE 0 per author); own grep: no `S.dead=true` outside j32 over() (only jcoopworld:1198 save-snapshot which resets it); die()/kcEndDo/kc2End/succEnd all end in over(); no stale over reference (jmort:211 / jreignend:146 capture over at CALL time → outermost); the end card is built only in j32 over(). NPC lives have no end screen. |
| 12 devices | PASS — Fold 755x1000 + iPad 1180x820, 6 directions incl. death (tu), real tap on «Một kiếp nhìn lại» → card; looked at every shot: painting fills under the top bar, no gap, gold title whole (Fold ht 2 lines), line above the button, button clear |
| old saves | PASS — LIVE save on an open end card reloads with NO reveal replay; LIVE in-play save → ends → ONE reveal |
| wrapper order | PASS — jendrevw assembled last (after jrebirth); jrebirth's showModal runs inside, reveal sits on top; Luân hồi new life ends → was=false → one reveal; second over() on a dead life → nothing |
| dupfn | PASS — 218 = LIVE 218, no new clash (endRevArgs is new, not on LIVE) |
| SIZE | no size typed in the delta → **PENDING B kit keeper «SIZE OK <sha>»** |

## Runs (on 9687d62a, built index.html = committed except the CTM_BI line)
- e2-end-reveal A+B+C with --live LIVE 052e8a4f: 72 PASS, exit 0, page errors 0.
- quickcheck --runs 3 on c005ef6a vs LIVE 052e8a4f: perf PASS (median new/live render 381/371 ms, tab 544/544, buổi 2372/2793, tasks>200 51/68), open 2867 ms, old save ok, kit-std-scan PASS. Core gates FAIL only G4 90-button-crawl: 1 dead button «Cất đồ, ra Tiền sảnh» on the Dưỡng Tú viện selection screen (fold) — same row the author saw; no life ends there, over()/jendrevw never runs → not from this unit (not A/B'd on LIVE).
- Shots (not in git, not uploaded — E has no Cloudflare key): /home/user/wt/rv84-shots/{755x1000,1180x820}-{giu,quyen,roi,theo,ht,tu}-{1-reveal,2-card}.png (24).

## Author's 2 calls (my view, not PASS/FAIL)
1. Death = ink then reveal (2 scenes, 2 taps): the owner asked for ONE big painting after the ending; on a death the ink scene + the mourning reveal say the same thing twice. Recommend a KIT REQUEST to B: skip kitInk when kitEndReveal follows (reveal only).
2. Plain-death line «Bệnh nặng.» is thin; the card already holds a richer real cause row (deathChain «Nguyên do: Sức cạn dần mà không chữa.»). Using that row's text needs no new words — could be folded into item 1's fix.
