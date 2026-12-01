# REPORT D-PLAY-B — review/d-play-b **b623b255** (off LIVE 269f21d2, FF, 0 deletions), worker session_01964izExFP1TUdGSyWKgEmP for FOREMAN D c5

PRIORITY #1 CHECK: OD L673 (stranger = «???» on tags) / L1560 (greeting names the lower one) / L1704 («Người lạ») / L2150 + L2827 (29/11: result / tin báo / BÁO panels never «???», unknown = role word) | ledger L380/L456 («Phi ???» in greet text, old) | main: jnseq.js §5 (D-NOTICE-FIX, landed: pre-edict «Tú nữ» readers), jgreet grSelf/grAddr/grSay, jvoice kAddr, j61 k61Shown / k61Scrub / k61UnkChip (KK42), jnotice kitNoUnk, j87 wkeTokens, jcloud rows, jselxd SELX_TESTS, jdlgsd + content/dlg | review/*: none on these lines | claims: D-PLAY-A (other rows), NOTICE-FIX-W, FIG-NEVER-GREY (figure only, not words) untouched.
18 LAWS read (laws 3, 4, 6b, 7, 9, 11, 12). KIT CHECK: reuses kitRows, kitName / kname chip + KK42 chip pass, kitModal notice, j61 mask core — no UI part changed or added (text / knowledge readers only).
B27 state: D-NOTICE-FIX #5 (landed) removed the RANK («Thường tại tiểu chủ» → «tiểu chủ») but the girl still said «Vi thần … tiểu chủ» (k61Kind "other" for a girl out of rivals) → this unit finishes it.

## Fixes (one family each, law 11)
| row | root | fix | family size |
|---|---|---|---|
| B16 | j61 k61Shown: a dialog with options names its speaker («talk» → stage 2) even when the dialog's own words call her «một vị tú nữ» | a speaker the text veils with her k61Desc (and never names) is SEEN, not named (stage 1) → plate «Tú nữ ???», as the line | every dialog of the game (one reader) |
| B27 | jgreet grSelf: a selection girl (not in rivals) fell to «Vi thần» | jnseq §5: pre-edict speaker → top (Hoàng thượng / Thái hậu / Hoàng hậu) «Thần nữ»; two pre-edict girls = peers «Muội / Ta ra mắt tỷ tỷ / muội muội» (by age) | every greeting (grSay/grSelf/grLine/visitArrive) |
| B28 | SELX_TESTS (Điện tuyển answers) said «Thần thiếp» (to all) and «Con …» (to Thái hậu) — she is no consort yet | 319 answers → «thần nữ» (script dev/test/d-play-b/selx-self-fix.js; «con» of làm con / con ong kept); VANPHONG 2.2 gets the two «Tú nữ» rows | all 88 tests |
| B30 | jleave «cô giáo trong cung ra»; j67 / jgecat arc title «Thầy giáo trong cung» | «nữ sư (từ) trong cung» | scan modern-words-scan.js: LIVE 3 → 0 |
| B48 | side-line scenes (jdlgsd, writer files content/dlg/*.md): her own line lists the choice cards + «ta phải chọn …» | every «me» line drops the sentence that says she must choose / lists the cards; an emptied line = «Để ta / {xung} nghĩ thêm một chút.» (scene's own self word, dlgs_validate 0 errors); q6srvMood A-line fits all three variants (bánh hoa quế) | LIVE 137 scenes → 0 (jdlgsd + 23 .md files, same rewrite) |
| B52 | (a) kAddr: a servant / eunuch listener called by NAME even when she does not know it → mask «Tổng quản thái giám ???, nô tỳ…» in a quote; (b) KK42 chip / k61Scrub kept «<tước> ???» for a stranger that is a LIST ITEM in a sentence («Vào hầu: Quý phi ???, Phi ???») | (a) jvoice unnamedAddr: role word «công công / ma ma / thái y / đại nhân / công tử / tỷ tỷ (servant) / ngươi (master)»; (b) j61 k61ListChip + k61Scrub: a list item inside a sentence → «một vị <tước>»; plates / headings / row labels / «<tên>:» keep «???» (KK42 unchanged) | every quote address + every prose list |
| B53 | jvoice kAddr: a servant listener = always her name | knowsMaid: her name only from her chủ, a consort who knows her (npcKnows), Hoàng thượng once he noticed her (Sủng > 0 / S.srv.fav), Thái hậu with favour; servants keep it; else «ngươi» | every kAddr to the maid |
| B58 | j87 wkeTokens: «Tiết Tri Ý: Sủng +1» (jffav nTxt) — a bare «Sủng» = Hoàng thượng → ta; the stripped cause kept «Tiết Tri Ý,» | a clause led by «<Tên>:» gives its numbers to THAT person (Sủng and every stat); a «<Tên>:» left empty is removed | every «Tên: X +n» line in Tuần lục |
| B62 | jcloud: «Sổ trên máy» / «Sổ trên mây» upper-cased by the kit row label read the same | «Máy này» / «Trên mây» (value «sổ vẫn …») | scan row-label-alike-scan.js (114 kitRows/tsRows calls): LIVE 2 → 0 |

## Gates
- **Forced gate** `dev/test/d-play-b/d-play-b-gate.js` (10 cells + page errors; built root, HOST mode): branch **PASS** Fold 755x1000 + iPad 1180x820 · LIVE 269f21d2 **FAIL 10** Fold / **FAIL 9** iPad (B16 cell on iPad LIVE drew a girl the old rule did not name — Fold LIVE bites) · MUTATE=1 (faults put back at run time) FAIL 3 Fold / 2 iPad (B27, B52 list, B16 Fold). Note: knowsMaid / unnamedAddr are read inside kAddr's own scope, so a run-time override cannot put B53 / B52-speech back — those two are proven by the LIVE run (FAIL) instead; the static cells (B28/B30/B48/B62) are proven by LIVE.
- **Real touch** `d-play-b-touch.js` (touchscreen.tap on the element centre): evening drama bubbles + a stance card tapped, BÁO read and «Đã hiểu» tapped — branch PASS Fold + iPad; LIVE FAIL 2 Fold (plate/bubble name «Diêu Thư Dao», «Vào hầu: Quý phi ???, Phi ???.») / FAIL 1 iPad.
- one-core-guard PASS (= LIVE) · text-hygiene static PASS, faults 283 = LIVE · dlgs_validate 2681 scenes 0 errors · oldsave-r1 (LIVE build save → branch) **16/16** · 0 file deletions vs main.
- kit-std-scan REPORT_ONLY SUBS=0: branch FAIL 1 / LIVE PASS — X08 «Dạo này · Trong cung: Chương 1: Sơ nhập cung môn…» on tab court (Fold). Same row, same text (253 ch) and style on both builds for the same origin (checked origin nc on both: identical); it only overflows in the life the scan draws (scan has no seed; branch drew nc, LIVE td). Not touched by this unit → kit note for B (chapter line in «Dạo này» row can clip).
- CDN 403 here: built offline (build_site minus assets.py); index.html / sw.js NOT committed — lander rebuilds.

## Open / not done (for FOREMAN D)
1. Selection ma ma tests (SELX_TESTS asker «ma», 24 answers) open with «Nô tì …» — a tú nữ calling herself a servant's word to a ma ma; not in VANPHONG, left as is → wording ruling needed (thần nữ? tiểu nữ?).
2. Stage tags «cung nữ ???» beside her for weeks (B52 «home») and «Tổng quản thái giám <tên>» plate: tags keep «<tước> ???» by design (OD L673/L1704, KK42); whether a colleague maid should be NAMED after weeks together is a who-knows rule (j61 S.srv.met) → E2/F.
3. Dialog vs event variant (B48 «topic jump»): only q6srvMood fixed; other scenes whose fixed lines do not fit every «v» variant were not scanned (content, E2).
4. «Vào hầu: Một vị Quý phi, …» — after «:» the existing lead rule capitalises «Một vị»; left as the kit's lead rule says.

## §D-PLAY-B-FIX — review/d-play-b **eb3b841d** (= b623b255 + merge LIVE 66db13f1 e9d33fb6 + fix), worker session_01964izFhwwcRkd52L3XALL8 for FOREMAN D (c5 brief; reported to c6 session_01964izDuCYks8KMzQYyhp7K)
PRIORITY #1 CHECK: RV-D-29 FAIL 2 (reports/d-play-b-rv29.md) | main 66db13f1: jvoice kAddr/kSay/unnamedAddr, jnseq §5 nsPre wraps, j61 k61Desc, j22 MROLES (the role list) | review/*: none on kAddr / k61RoleW | claims: D-PLAY-B-FIX row (this). OD «thần nữ» 0 hits (reviewer: VANPHONG own row, law 16 not touched).
18 LAWS: 6b (who knows whom / role she sees), 7 (VANPHONG 2.2), 11 (one core = every caller), 14 (one version: the rows this unit added are rewritten in place), 16 (no owner rule changed). KIT CHECK: no UI part added/changed (words only; kitModal notice, KK42 chip reused).

### Fixes (whole family, law 11)
| RV-D-29 row | root | fix | family |
|---|---|---|---|
| 1 B27/B28 core | jvoice kAddr gave a pre-edict tú nữ consort words from her hidden rank; kSay called the closure copy, so no wrap could reach it | jnseq §5 wraps window.kAddr with the nsPre rules; jvoice kSay now reads window.kAddr (the exported core) | every caller: kSay, kLine, jchat fill (stage chatter), j67 my67/fill67, jnroad kv, jnroade, jreign |
| 1 register | — | tú nữ → Hoàng thượng / Thái hậu / Hoàng hậu / a consort: «thần nữ» (consort goi = grAddr, the greeting core); tú nữ ↔ tú nữ: «muội» (younger) / «ta» (elder), goi «tỷ tỷ» / «muội muội» by age; tú nữ → servants / men: «ta» (never «bổn cung» from a hidden rank). grSelf also gives «Thần nữ» to a post-edict consort (was «Tần thiếp») | every pair with a nsPre side |
| 1 rank leak | {goi}/{ten} printed RANKS of a girl before the edict | listener nsPre: {ten} «Tú nữ»; rank title in goi → «Tú nữ» («‹phẩm› tiểu chủ» → «tiểu chủ»), «nương nương» → «tiểu chủ», Hoàng thượng «ái phi» → «nàng»; a consort to her = to one below («muội muội» / cold «ngươi»; self «tỷ» warm / «bổn cung» Tần up / «ta») | every speaker → a tú nữ |
| 2 B52 men | unnamedAddr «công tử» for every man | j61 k61RoleW(e) = the role word from j22 MROLES (one source); k61Desc and unnamedAddr both read it → «vương gia / thái y / thị vệ / sứ thần / họa sư / nhạc sư», «công tử» only without a role. k61Desc now also says «một vị nhạc sư / họa sư» (was «một nam nhân áo gấm») | all 6 MROLES roles + no-role |
| note | iPad touch stance card missed 1 of 3 (RV-D-29 nit) | d-play-b-touch waits for the card: visible + box still over two reads 250 ms apart, tap, confirm it left; up to 3 taps in 12 s | — |

Before / after (gate output, thd after selxDay1; td/cnv for men):
| probe | LIVE 66db13f1 | branch eb3b841d |
|---|---|---|
| kAddr(S, emp/th/hh).xung | thần thiếp ×3 | thần nữ ×3 |
| kSay(S,"emp","{Xung} tạ ơn {goi}.") | Thần thiếp tạ ơn Hoàng thượng. | Thần nữ tạ ơn Hoàng thượng. |
| kAddr(S,G0) xung·goi·ten | ta·muội muội·Đáp ứng | muội·tỷ tỷ·Tú nữ (by age) |
| kAddr(G0,G1) | tần thiếp·Thường tại | ta·muội muội (by age) |
| emp / th / servant(full) → her | nàng / Đáp ứng / Đáp ứng tiểu chủ | nàng / Tú nữ / tiểu chủ |
| jchat CHAT_L line G0→G1 | «Tần thiếp đã dọn dẹp xong, chỉ chờ Thường tại về.» | «Ta đã dọn dẹp xong, chỉ chờ muội muội về.» |
| unknown man: Thị vệ / Thái y / Vương gia / Nhạc sư / Sứ thần / Họa sư | his NAME (LIVE) · b623b255: «công tử» ×6 | thị vệ / thái y / vương gia / nhạc sư / sứ thần / họa sư; no role → «công tử» |

### Gates (built offline CTM_IMG_BASE="", scratch only; index.html / sw.js / assets.json NOT committed — lander rebuilds)
| gate | branch eb3b841d | LIVE 66db13f1 |
|---|---|---|
| d-play-b-gate (12 cells + page errors) Fold / iPad | PASS / PASS | FAIL 12 / FAIL 12 (both new cells FAIL) |
| MUTATE=1 (new: kAddr xung put back «thần thiếp»; men «công tử») Fold / iPad | FAIL 5 / FAIL 4 (both new cells FAIL on both) | — |
| d-play-b-touch (touchscreen.tap) Fold ×3 / iPad ×3 | PASS 3/3 / PASS 3/3 | FAIL 2 / FAIL 2 |
| dlgs_validate | 2681 scenes 0 errors | — |
| one-core-guard | PASS (fails 0, inline 2607 ≤ 3592) | PASS |
| text-hygiene static | PASS | PASS |
| oldsave-r1 (LIVE build → branch) | 16/16 | — |
| kit-std-scan REPORT_ONLY SUBS=0 Fold + iPad | PASS | PASS |
| file deletions vs main | 0 | — |
Files: dev/build/jnseq.js, jvoice.js, j61.js, dev/kit/VANPHONG.md (2.2 row «Tú nữ → …» widened to phi tần + new row «Người khác → tú nữ»), dev/test/d-play-b/d-play-b-gate.js, d-play-b-touch.js.

### Open (no action taken)
- Ma ma «Nô tì» answers = ruled «nô tỳ» VANPHONG 2.2 (tests never drawn) — per brief, untouched.
- Thái hậu warm → a tú nữ keeps kAddr's «con» (only the rank was masked); if FOREMAN D wants «Tú nữ» there too it is one word in the jnseq wrap.
