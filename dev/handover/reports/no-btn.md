# NO-BTN — person view with no button (owner 29/11 ~20:00Z, iPad, «không có nút gì vậy»; MAIN 205/206)

PRIORITY #1 CHECK: OD «Cung nữ ???» L2420 (news, unrelated) + OD 29/11 19:23Z room backdrop (ROOM-BG worker, the room picture only — not touched here) | main: jkring.js:229 personPick already answers «Lúc này không có việc gì để làm với người này.» for the ring; jdfv dfOpen had no such guard | review/*: none on this | claims: none. (dev/tools/prio1.sh is not on main f7dca011 — checked by hand.)
KIT CHECK: reuses kitResultCard (KIT §93 result card, the SAME call + words as kitRing personPick), kitFocus §92 untouched; no new part, no CSS. dev/kit/KIT_CHECKLIST.md read.

## What she saw (shot dev/handover/refs/owner-2911/ipad-hanhsu-nobuttons.jpg)
Hành sự, at another consort's palace: big grey figure «Cung nữ ???» in the middle, a bare gold signpost on the right, only ✕. = the Dư đồ FOCUS VIEW (jdfv dfOpen → kitFocus.open) of a person whose card holds ZERO acts.

## Root
jdfv `dfOpen(i)` opened kitFocus with `groups:dfData(i)` without asking if there was any act. dfData reads the person's stage card (j15 popCard); for
another consort's thân tín maid («mm:N», v.maid), the Quản sự Tân Giả khố / Ngự thiện phòng, the Sư cô Phật đường (and other consorts' children,
other houses' servants) j95.js:672 gives NO act by design («no orders to them») — the old pop-up said «Không có việc gì để làm với người này.», the focus
view drew the figure + an empty kitPick signpost. Reproduced on f7dca011, iPad 1180x820 (r2, Thu Đồng = «Cung nữ ???»): same picture as hers.
Pre-existing since the focus view; not caused by f7dca011 (news-empty-line touches #modal only).

## Fix (glue only, dev/build/jdfv.js)
- `dfOpen`: zero acts → no focus view; the SAME kit result card the ring gives (`DF_NONE` «Lúc này không có việc gì để làm với người này.»), the place stage stays live.
- `dfSetGroups`: when the acts run out after an act / a list change → the focus closes to the place stage (the act's own result card stays), never a bare signpost.
- Encounter path (NPC card in the focus, F.choices) untouched: it only runs with m.opts.length ≥ 1.
- KIT.md §92.8 added (one line). index.html + sw.js rebuilt.

## LAW 11 scan — dev/test/no-btn-scan.js (HOST mode, seeded, every place × buổi sáng/chiều × every person, tapped via dfOpen)
| device | build | rows | zero-act people | EMPTY person views |
|---|---|---|---|---|
| iPad 1180x820 | LIVE f7dca011 | 139 | 35 | **17** (11 thân tín maids of other palaces, Quản sự ×4, Sư cô ×2) |
| iPad 1180x820 | review/no-btn | 140 | 35 | **0** |
| Fold 755x1000 | LIVE f7dca011 | 140 | 35 | **6** (Quản sự ×4, Sư cô ×2) |
| Fold 755x1000 | review/no-btn | 139 | 35 | **0** |
Every before-FAIL row is a zero-act person (0 rows with acts flagged). Page errors 0. 4 rows «not reached» = dtd/dc gates (same both builds).
Zero-act people folded into «+N» (no figure) keep the old stage card with its own line (unchanged).
kit-std-scan (REPORT_ONLY, Fold + iPad): 16 findings, rules X06 (odds word outside chip) ×12 + X08 (ellipsis) ×4, ALL in tab:court (Hậu cung court list) — not touched by this branch (not re-run on LIVE).

## Separate findings (not fixed here)
1. DESIGN (for MAIN, law 18 parking lot — not built): the 35 zero-act people (other consorts' thân tín maids «mm:N», their children, other houses' servants on the stage as «npc», Quản sự / Sư cô of a place) have NO act she can do on the stage (j95.js:672). The «others' servant» acts (Hỏi chuyện / Hỏi lén / Mua chuộc, jsvt, j15 staff card) exist only for real staff records (sid); v.maid has no sid. If the owner wants buttons on these people, that is a new act set → MAIN decides.
2. ART (Foreman C): the white/grey figure is the j61 knowledge fog silhouette (face not met yet → grey silhouette, name «???»: jflip/j61 by design), not a missing painting. Whether a stranger maid should show a painted figure (face hidden by fog some other way) is an art/design call for Foreman C / MAIN.

## Files
dev/build/jdfv.js, dev/kit/KIT.md (§92.8), dev/test/no-btn-scan.js (new), this report, index.html + sw.js rebuilt.
