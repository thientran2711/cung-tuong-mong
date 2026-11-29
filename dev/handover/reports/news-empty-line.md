# news-empty-line — stray «Lúc này không còn việc để chọn» in close-only panels (MAIN 203, 29/11)

PRIORITY #1 CHECK: OD/KIT «empty-modal» (MAIN 167, KIT EMPTY DIALOG LIST + K-EMPTY-UNDER) | main dev/build/j3.js:258 kitModalLive / :262 kitModalEmptyPut, j3.js:94 kitCancelIx | review/* none on this | claims none.
KIT CHECK: reuses kitEmpty (empty card), kitCancelIx / KK56 «Đóng» = frame ✕; no new part, no CSS.

## Root
j3 `kitModalLive(m)` = «some option other than the close one is open». A panel whose ONLY option is the close one (KK56: «Đóng» drawn as the frame ✕) has
no such option → judged «empty» → `kitModalEmptyPut` added the kit empty card «Lúc này không còn việc để chọn / Đóng thẻ này; khi đủ điều kiện, việc sẽ
mở lại.» AND showModal added a plain «Đã hiểu» button (a close-only card, against KK56). Hit: every kitStatusIcon panel («Tin chờ người sai đi», «Thỉnh
tranh nhân vật»), the Thiên mệnh board panel, Hảo hữu, any close-only kitPanel of every kind.
Fix (one place, j3 kitModalLive): a card that HAS a close option and NO other option never offered a choice → live (info panel). Kept: an EMPTY list
(no close either) and a card whose real options are all locked / unaffordable → empty card + «Đã rõ», as before. KIT.md EMPTY DIALOG LIST line overwritten in place.

## LAW 11 scan — dev/test/news-empty-line-scan.js (HOST, iPad 1180x820 + Fold 755x1000)
Every kitStatusIcon panel, kitGoalDetail, geBoardPanel, close-only kitPanel × kinds info/notice/result/rule/news; controls: all-locked options, not-affordable option.
**Before (LIVE c019fcef): 20 cases, 13 FAIL. After: 20 cases, 0 FAIL** (controls still show the note). Stills before|after: CDN img/_review/news-empty-line/. Looked at each.

## Tests
- empty-modal.js: 20 ok, 0 FAIL (a first cut broke case C «empty option list» — fixed: the exception needs a close option).
- kit-empty-under.js: ALL OK.

- petals drawn over the dialog in these stills = the weather/season keep-out, fixed on review/news-layout 87bf752d (not in this branch).

## Files
dev/build/j3.js, dev/kit/KIT.md (1 line, in place), dev/test/news-empty-line-scan.js (new), report, index.html + sw.js rebuilt. 0 LIVE deletions.

## Scan table
| device | panel | before | after |
|---|---|---|---|
| ipadAir | status:tin | not opened | ok |
| ipadAir | goal | ok | ok |
| ipadAir | board | stray note | ok |
| ipadAir | close:info | stray note | ok |
| ipadAir | close:notice | stray note | ok |
| ipadAir | close:result | stray note | ok |
| ipadAir | close:rule | stray note | ok |
| ipadAir | close:news | stray note | ok |
| ipadAir | control:alloff | ok | ok |
| ipadAir | control:poor | ok | ok |
| fold | status:tin | ok | ok |
| fold | goal | ok | ok |
| fold | board | stray note | ok |
| fold | close:info | stray note | ok |
| fold | close:notice | stray note | ok |
| fold | close:result | stray note | ok |
| fold | close:rule | stray note | ok |
| fold | close:news | stray note | ok |
| fold | control:alloff | ok | ok |
| fold | control:poor | ok | ok |

## Commit 2 — review/news-empty-line2 (MAIN 203: law 10, the frame follows the content)
Root: jend wraps kszLivePick3_0 and forces XL for EVERY ending-screen frame (.modal.kes) — meant to keep a person's XL figure from standing small; the
«Thiên mệnh» board (cls kes-t-fate, no person) got XL too → nearly empty tall frame. Fix: XL forced only when the frame has a person (dlg.__ksz3.who);
person-less kes frames use the kit pick. KIT §91.4 (b) overwritten in place.
Scan dev/test/kes-size-scan.js (HOST iPad + Fold): board 0 people XL → S (before XL), board with rows S (no scroll), endings grand / death stay XL: 8 cases 0 FAIL.
