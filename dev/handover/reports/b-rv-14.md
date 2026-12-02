depth 3, START_CTX 4%
# B-RV-14 report (independent B reviewer; child of B-RV-12; session_01N1tNP2jLRPfc8AxozqiPPH)
PRIORITY #1 CHECK: reports/b-rv-12.md HANDOVER (c2083197) | LIVE bd4e5a98 (git ls-remote) | FOREMAN_B_STATUS L1663 | claims B-RV-14 (this seat)
QUEUE: guard-live beb7eb72 (QC B-QC-2 pending) · KPPB r4 91fea8b3 (QC B-QC-4 pending) · PK-5 pdlg-pic 258b12e8 + mg-guide 3813c897 (QC B-QC-5) · K-EF-UNIT-LIVE r5 (B-KIT-D-6) · tut-replay only if newlife-pass FAILs.

## REVIEW 1 — K-GUARD-LIVE review/kit-guard-live beb7eb72 (author B-KIT-D-5 → B-KIT-D-6; QC B-QC-2 PASS on qc-kit-guard-live-m 6f2d3d82; keeper condition: RV LOOKs at every behaviour-table screen)
PRIORITY #1 CHECK: reports/b-kit-d-4.md JOB F table (L77–99) | FOREMAN_B_STATUS B-QC-2 line | OD L1405 (Sức max only = regen, not death) + L1419 (death is a real feature, no shield) | review/qc-kit-guard-live-m 6f2d3d82 (same source as mine: dev/build + dev/test diff empty) | claims B-RV-14.
KIT CHECK: reuses kitNameTag / j59 tag (unknown-name rule), kitNotice + kitNoticeOpen (Tin báo option card), kpanel person card buttons (Tìm gặp / Ghé cung), kitKnownList; no new part, no CSS. kit-std-scan (REPORT_ONLY, SUBS=0, Fold + iPad): LIVE X01–X23 all 0 PASS · branch all 0 PASS.
Merge on LIVE bd4e5a98 = review/kit-guard-live-rv14 d7de8c48 (built-only conflict → rebuilt; not pushed: FAIL).
| check | LIVE bd4e5a98 | branch on LIVE (d7de8c48) |
|---|---|---|
| kit-guard-live.js Fold / iPad | FAIL (page throws amRetitle undefined) | PASS 10/10 · PASS 10/10 |
| nested-fn-scan (typeof-guarded undefined helpers) | 22 | 1 (kaEfTag = ka-eftag, lands first) |
| LOOK 0 stage with an unmet consort (ring tag) Fold + iPad | iPad: «Tần · Nam Cung Cẩm Sắt» = name of a person she never met shown | «Đáp ứng · Người lạ», «Người lạ · Người lạ», figure veiled ✔ (kit unknown-name rule now holds) |
| LOOK 1 Hậu cung · Phi tần, unmet | silhouettes «Người lạ» | same ✔ |
| LOOK 2 «Đã biết về X» order (seeded 3 notes, the 3rd about her) | Thích hoa mai · Hay dạo · Ghét ngươi | Ghét ngươi ra mặt FIRST · Thích · Hay dạo ✔ (both devices) |
| LOOK 4 kin card (another consort's maid on a stage, no act) | raw «Đến cung n…» | «Ghé cung» ✔ |
| LOOK 5 errand notice after a save reload (ser → reload → deser), Tin báo | only ✕ (dead notice) | «Để ta xem» → «Tin chờ người sai đi» ✔ Fold + iPad |
| LOOK 3 person-card walk (Hậu cung · Phi tần card → «Ghé cung», real tap) | tab stays Hậu cung | **tab STILL Hậu cung** (Fold: arrival card «Ta bắt gặp» over a lit «Hậu cung» tab; iPad same) ✘ |
| whoOf emo names (unmet) | p.name | p.name (whoOf "" → keeps p.name; kaNamed gate) = no new leak ✔ |
| cyKnows / ageOf (laws 1, 4, 6) | never ran | j22 PREG-ROADS check both ways (her book read → can check them; ACT.musk); illness death past BAL.mort.dieAge [45,15,25] reads BAL ✔; OD L1419 (death real) — OD L1405 is about Sức regen only ✔ |
Root cause of LOOK 3 (probe walkprobe.js, listener instrumented): j21.js:66 / :76 / :92 (data-see / data-scout / data-visit) are document CAPTURE listeners registered BEFORE jamove.js:240; they move her first, so the jamove listener reads p0 = the NEW place and v0 = the NEW visit → `S.place!==p0||S.visit!==v0` is false → goTab("act") never runs (instrumented: listener fires with place=kn already). kit-guard-live check 9 calls goTab() directly, so the row false-PASSes.
### VERDICT: FAIL (1) → B-KIT-D-6 (+ FOREMAN B). Everything else in the behaviour table LOOKED and holds; r2 needs only this delta.
1. «goTab | jamove person-card walk | → Hành sự» (MAIN 169 LOOK note (a), claimed «now real») does not happen: after «Ghé cung» / «Tìm gặp» from a person card she walks but the person tab stays lit (Fold + iPad, LIVE = same, so not a regression, but the unit claims it). Fix the jamove walk listener so it records p0 / v0 BEFORE any walking handler runs (e.g. window capture or pointerdown snapshot) — whole family: every selector in its list (.pc data-see / data-visit / data-go / data-kgmgo / data-acask / data-scout, .kppbtns) — and make kit-guard-live prove it by a REAL card tap that moves her and ends on tab «act», Fold + iPad (must FAIL on LIVE and on beb7eb72).
