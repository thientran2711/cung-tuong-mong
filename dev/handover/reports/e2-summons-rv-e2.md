# REVIEW RV-E2-60 — review/e2-summons 059fc986 (E2-SUMMONS, C play-test ★B43 + B40)

Reviewer RV-E2-60 session_01DgYSWmkG1ppzPi2Z5kCrCw (opus) · opened by FOREMAN E2 root-c1 session_01DgYSWnTfenCcHiR8z79tmA · depth 2 · START_CTX ~3 %.
Size: BIG (rules / time / save-adjacent: jptime deadline, jrcv gates, jev3 fold).

PRIORITY #1 CHECK: OD — OD L1916 (18/11 ~21:15Z, receiver side: «an order never interrupts … arrives as a notice … leaving it unanswered past its deadline = từ chối with its cost»), OD L1914 (20:35Z, overwritten), OD L1876 (4 receiver answers), law 2 (30/11 one flat set), L2897 (merged buttons keep variants), OD 26/11 ~06:50Z (A) noise budget / (C) cung quy | main 66db13f1: jptime.js:345–388 implements L1916 verbatim (ptOrdTick «coi như từ chối» + cost), jerr.js:71/77 + jptime.js:122/127 tell her «quá hạn coi như từ chối» | review/*: e2-home-guest-rv5-e2 6fd75dda (RV-E2-57, not yet on main) — merged in a test tree, see §5 | claims: E2-SUMMONS session_01DgYSWkTfLvtcyqFuMozaUa (author, archived), no other reviewer.
KIT CHECK: reuses the Q event card + kit act cards (Tốn/Được/Mất rows), ev3Tier/ev3Fold (jev3), kit frame ✕, kitNotice, stage people rows (rp / srv rows), focus-scene figure. No new CSS / chip / frame. kit-std-scan: see §6.

rv branch: review/e2-summons-rv-e2 = 059fc986 + origin/main 66db13f1 (LIVE 269f21d2 is inside it) → 219d236b. Conflicts: assemble.py (main's list + jsummon.js last), CHANGE.txt (both lines), built files (rebuilt).

## VERDICT: FAIL (5 items)

1. **Law 16 (never undo a working rule without asking her) — OD L1916 is reversed.** Her rule (18/11 ~21:15Z, canon, implemented on LIVE jptime.js:345–388): an order / request reaches the receiver as a NOTICE, she answers it when her act ends, and «leaving it unanswered past its deadline = từ chối with its cost». The branch removes that road: at the deadline a no-✕ card is forced on her and nothing can ever lapse. That may be the better design (it is what B43 asks for), but it changes a ruled rule → it needs sếp's word first (via MAIN), or a rework inside the rule. A rework that keeps L1916 and still fixes B43 (she never saw these as choices): open the answer card ONCE at her next act end after the order arrives (khắc boundary — L1916 «answers when her current act ends»), WITH the frame ✕ = «để sau» (the notice and the 信 row stay); at the deadline keep «Từ chối» with its cost + its ONE line. Either way MAIN decides; the reviewer cannot pass a silent rule change.
2. **Law 3 — the words now lie.** The branch never counts a refusal at the deadline, but the game still tells her it does: jerr.js:71 «(quá hạn: coi như từ chối)», jerr.js:77 «…, quá hạn coi như từ chối» (the ONE tin panel on LIVE), jptime.js:122 «…; quá hạn coi như từ chối.», jptime.js:127. Whatever item 1 decides, every notice / panel line must say what really happens at the deadline (whole family: scan every «quá hạn» / «coi như từ chối» string).
3. **Law 3 / 6 — an order that cannot be rebuilt at its deadline vanishes with no word.** smDue: `else{SM.stat.gone++}` — the notice she was shown («… trả lời trước …») disappears, no line. Robot maid life seed 3 (6 weeks): 5 of 5 «Việc chủ sai» ended this way (SM.stat.gone 5, due 0). Give it one line like ptOrdOpen already has («Lệnh ấy không còn nữa …» / the errand is no longer needed), so the result names what changed.
4. **Law 2 — the merged B40 talk button has no fixed name.** The fold keeps ONE button (good) but its label is the picked variant's own name, rotating: «Hỏi han sức khỏe» / «Khen tài nghệ nàng ta» / «Chia sẻ bí mật» (seen on 3 runs). Law 2's own example: Tâng bốc / Nói thật lòng / Hầu chuyện → ONE button «Hầu chuyện»; the variant shows in the result (L2897). Give the tier one stable name (e.g. «Hầu chuyện», per VANPHONG) and print the variant in the result line.
5. **Law 12 — the test's card shot is not the card.** e2-summons-tap.js `${k}-1-summons-card.png` (Fold + iPad) shows the boot cover «Sửa soạn nhập cung · Vào cung ngay», not the answer card (the DOM check passes under the cover). The report says those shots were looked at. Wait for the cover to go (or tap «Vào cung ngay») before the shot and look again. (2a-preview / 2-after-tap / 3-visitor are fine — see §3.)

## 1. Laws checked
| Law | Result |
|---|---|
| 1 two-way | PASS — NPC receivers keep rcvPick over the same raw 4 slots; rcvResident gate is one gate for her and NPC palace-mates (test 3: npcMate [false,false]); NPC maids are never RCVK.invite/call targets (senders j21:78/80, jagacts3:233/234, jptime:210, jshelf:258 pick consorts or her) |
| 2 one flat set | PASS for receiver cards (scan: 18 cards, every buildable one ≤3, one per tier, «Hẹn để sau» kept as NHẸ variant, «Nhường bề trên» kept as its own VỪA); FAIL item 4 (B40 button name) |
| 2 «mách lẻo» as Nặng of an invitation | PASS — it is a real Nặng act, not a stand-in: «nhận lời rồi đem chuyện cung X đi kể với <tq>» = goes AND spies; Tốn Đức 3, Mất oán + Danh, Được <tq> quý ngươi. Costs rise Nhẹ Từ chối (Tốn không, Mất thiện cảm hai bên) → Vừa Nhận lời (Tốn Sức 4) → Nặng (Tốn Đức 3 + Danh + oán). It is OD L1876's own 4th answer («đi mét với kẻ trên», her words L1916). No better existing Nặng act for an invitation. |
| 3 before/after | PASS on the card face (Fold shot 2a: Tốn / Được / Mất rows on all 3 cards; result «Hoàng hậu Niên Lưu Ly: thiện cảm −3 (−8) · Danh +1», log «Danh 2 → 3 … thiện cảm −5 → −8»); FAIL items 2, 3 |
| 4 BAL only | PASS — no typed number (every cost is the option's own; BAL.sm.on is a switch) |
| 6b real people | PASS — visitor first in her stage people while the card is up (Fold/iPad shot 3: full figure, name tag) |
| 7 odds words | PASS — kit words; «khả năng thấp/vừa» on «Từ chối … quỳ phạt» = the owner's side-chance ladder (Foreman D 17:18Z ruling, pre-existing) |
| 9 kit | PASS — no private part |
| 11 whole group | PASS for the fold (scan 38 sender sites → 18 cards) and the gates (call / invite / callMe); FAIL item 2 (wording family not swept) |
| 12 devices | Fold 755x1000 + iPad 1180x820 shots looked at; FAIL item 5 |
| 16 | FAIL item 1 |

## 2. Forced pop-up count (brief point 3)
Robot maid lives (Fold, nextBuoi loop, every card answered by its first open option; same build, BAL.sm.on on vs off):
| seed | sm on: cards / tuần (forced) | max per buổi | sm off: cards / tuần | off: silent lapses |
|---|---|---|---|---|
| 1 | 5(2) · 2(1) · 3(2) · 0 | 2 | 2 · 1 · 0 · 0 | 3 |
| 2 | 5(2) · 2(2) · 0 · 0 | 2 | — | — |
| 3 | 3(0) · 0 · 0 · 0 (5 «gone», item 3) | 2 | — | — |
≤ 2 forced cards per tuần, ≤ 2 cards in one buổi → inside BAL.noise (dlg 10/day, dlgB 4/buổi). They queue in Q (never on top of an open card, never stacked as two modals); ptTick runs only after spend / nextBuoi, so a card lands after the current act — it does not cut a night flow, it waits behind it in Q.

## 3. Shots (scratch, not committed; looked at)
fold/ipad 2a-preview: «VIỆC Lời mời sang chơi», 3 act cards Từ chối · Nhận lời, sang chơi · Mách lẻo with Tốn rows, preview Tốn/Được/Mất — correct. ipad 2-after-tap: KẾT QUẢ Từ chối, «Hoàng hậu Niên Lưu Ly: thiện cảm −3 (−8) · Danh +1». fold 3-visitor: focus scene, Hoàng hậu Tần Nghê Thường full figure + name tag, ONE plaque «Khen tài nghệ nàng ta» + ✕. fold/ipad 1-summons-card: boot cover only (item 5).

## 4. Save S8B8-XNKG
Refused here too (the vault answers 403 «origin» to a direct call; running it through the live page was refused by this session's permission classifier as unauthorized access). Reproduced with fresh cung nữ lives instead (e2-summons, e2-summons-tap, robot lives above).

## 5. B40 vs RV-E2-57 home-guest (one chokepoint)
Test tree = rv branch + review/e2-home-guest-rv5-e2 6fd75dda (clean code merge; only built files conflicted, rebuilt; assemble keeps jsummon.js after jhguest.js). home-guest.js PASS (natural 200 steps: draws 263, hg cards 55, **double 0**, unannounced 0; «own card gm (Có người đến (Hỏi han sức khỏe)) after 0»), home-guest-rv57-probe doubles 0 / forcedHg 0 / errs 0, e2-summons ALL PASS, e2-summons-tap ALL PASS. No double visit card. Note for the lander: jhguest's comment says it wraps showModal «last = outermost»; with jsummon after it, smVisitorIn runs first, then hgDedupe — tested fine, keep this order.

## 6. Tests on 219d236b
- e2-summons.js Fold + iPad ALL PASS · e2-summons-scan.js SCAN PASS · e2-summons-tap.js ALL PASS (Fold + iPad).
- receiver-choice.test.js: 3 FAIL (one core rcv.kw / stf2BribeW and two unrelated rows the author lists as failing on LIVE too — not re-run on LIVE here); none touches jsummon / the fold / the gates
- quickcheck (full, no wrapper timeout, 2311 s): build same ✓ · open 2433 ms · **old save from LIVE 66db13f1 loads + plays a buổi, 0 errors** · perf median new/live render 225/247, tab 398/335, buổi 1334/1828 ms, tasks>200 26/22 → QUICKCHECK PASS part. CORE GATES FAIL under load: 90-button-crawl (1 dead «Cất đồ, ra Tiền sảnh», Dưỡng Tú viện), 92b-look-family FAIL 2, 94-q-softlock FAIL 2, 95-next-dead FIX-6 FAIL 4. Re-run alone on a local http server: **button-crawl branch PASS 0 faults (main PASS 0)**, **q-softlock branch PASS ×2 (main PASS ×2)** → load flakes, not this branch. look-family 2 / FIX-6 4 = the same counts the author measured on LIVE (mood panel title «Ngươi/Ta», stale S.mg) — code this branch does not touch.
- kit-std-scan (REPORT_ONLY, Fold + iPad): branch PASS, main 66db13f1 PASS, page errors 0 both — the author's X08 court-tab row is not a branch fault (quickcheck under load counted X08 ×1, baseline 28).

## 7. Notes for MAIN (not this branch)
- Cung quy (OD 26/11 (C)): a Hoàng hậu «pha trà chờ, mời người sang cung chơi» a Cung nữ tam đẳng, and visits her for a chat («Có người đến», shot 3) — j21:80 picks any consort who likes her. Rank etiquette lane, expert first (law 8).
