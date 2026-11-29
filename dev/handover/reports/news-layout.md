# news-layout — «Tin báo» dialog broken over Dư đồ (owner 29/11 ~18:20Z, iPad, LIVE be5d963e)

PRIORITY #1 CHECK: OD «Tin báo»/news-sieve/§57.1c hits (KIT §57.1b/c, left-slot rule #76) | main dev/build/jnotice.js:181 kitNoticeOpen → j79.js:337 kitPanel → jksize.js:333 kszSubject3 + :735 kitFrameLive3; jfx.js:159 kfTick, jfxkit.js:62 kfkSp | review/* none on this | claims VEIL-FREEZE / SCROLL-FIX (other topics, no overlap).
KIT CHECK: reuses kitPanel (view panel), kszSubject3 left slot «matter» (KIT 84c person-less frame), §57.1c dialog keep-out (kfkDlgBox); no new part, no CSS.

## STEP 1 verdict (sent to MAIN 202 at ~18:35Z)
NOT a be5d963e regression — no rollback. 64444069..be5d963e touches only image retry code (jcdn/jload/j39/j73) and j59 (#tokens on the stage).
Host-mode repro (ipadAir 1180x820 + fold 755x1000, Dư đồ, 3 unread incl. a held «Về phòng · 2 khắc» place-close notice, normal CDN and a
flaky CDN failing every picture 3×) gives the same dialog on both builds.

## Roots found
1. **Guessed figure in the news list.** The «Tin báo» panel (kitPanel `view:1`) has no subject; the kit left-slot rule step (4) «only her ("ta") → her own figure»
   fired on ONE row («Sang buổi trưa, ta vẫn ở Càn Ninh cung…»), so HER full figure stood in the panel, the frame grew a size (S→M, iPad / Fold), and with a
   long list the news text + the «Về phòng» card went below the figure / out of view — the owner's «big full-body figure, no news text» shot.
   Fix (j79 kitPanel, whole family = every VIEW panel: «Tin báo» + every kitStatusIcon panel): `spec.view && !spec.subject → m.subject="matter"`:
   a list of matters never guesses a person; left slot = its own picture (KIT 84c), rows + action card beside it. A spec that names a person keeps it.
2. **Weather / season layer above the dialog.** KIT §57.1c hid every particle over an open dialog EXCEPT stage weather/season (`v.clip`) — mist fog banks
   («sương sớm» = the owner's grey smoke over map AND dialog), rain, snow, season petals. Fix (jfx kfTick + jfxkit kfkSp, both checks): `v.clip` no longer exempt;
   only a burst aimed inside a dialog picture (`s.__pic`) stays. Repro before: petals drawn over the dialog text on iPad + Fold.
KIT.md canon overwritten in place: §57.1c «Exempt:» line and THE LEFT SLOT rule (view panels).

## LAW 11 family scan — dev/test/news-layout-scan.js
7 dialog kinds (Tin báo list, one notice, status view panel, notice with a named person, result, choice hand, news) × 3 tabs (Hành sự, Dư đồ, Hậu cung)
× iPad 1180x820 + Fold 755x1000, HOST mode, weather forced to mist + season layer on. Checks: out of screen, top over the stat row (non-XL), text scroll
inside the dialog (law 10), guessed figure in a view panel, particles drawn over the dialog.
**Before (LIVE be5d963e): 42 cases, 17 FAIL** (12 guess, 9 fx). **After: 42 cases, 0 FAIL.** Full table below.
Stills (before | after, side by side): CDN img/_review/news-layout/ (ipadAir-go-list, fold-go-list, ipadAir-act-one, fold-court-list, ipadAir-act-choice,
fold-act-status). Looked at each.

## Tests
- news-layout-scan.js: before 17 FAIL → after 0 FAIL.
- kit-notice-action.js: 16 cases 0 FAIL. kit-notice-hold.js: PASS.
- kit-dlg-avatar.js: FAIL 2 — SAME on unchanged be5d963e (parts A/E: 0 avatars / 0 sprites made under file:// in this container): pre-existing, not this branch.
- kit-std-scan (REPORT_ONLY, Fold + iPad): FAIL 16 (2 rules: X06 12, X08 4) — SAME «FAIL 16 (2 rules)» on unchanged be5d963e: pre-existing, none from this branch.
- know-notice.js (fold): bad 3 — SAME 3 on unchanged be5d963e (j28 learnTrait / newsAdd / j21 noteAdd): pre-existing, not this branch.

## Not reproduced / for MAIN
- The owner's exact long-scroll stacked frame (figure on top, picture, hiệu chip, text, card) was not reproduced with a fresh life; the guessed figure is the
  only path found that puts her figure into the «Tin báo» panel, and it is gone. XL frames on iPad cover the top bar by kit rule (K-XL-GROW-SAME, full
  screen height) — unchanged (law 16: not changed without her). With the figure gone the news panel stays S/M and clear of the bar.
- Pre-existing, seen in the scan, not fixed here: the status panel «Tin chờ người sai đi» shows «Lúc này không còn việc để chọn / Đóng thẻ này…» under
  «Không có ai đang đi việc.» (dead-dialog note on a close-only view panel) — LIVE does the same.

## Files
dev/build/j79.js (view panel = matter), dev/build/jfx.js + dev/build/jfxkit.js (v.clip not exempt), dev/kit/KIT.md (2 lines, in place),
dev/test/news-layout-scan.js (new), index.html + sw.js (rebuilt). 0 LIVE deletions.

## Scan table (before → after)
| device | tab | dialog | frame | before | after |
|---|---|---|---|---|---|
| ipadAir | act | list | M→S | guess,fx | ok |
| ipadAir | act | one | M→S | guess,fx | ok |
| ipadAir | act | status | S→S | ok | ok |
| ipadAir | act | person | S→S | ok | ok |
| ipadAir | act | result | S→S | ok | ok |
| ipadAir | act | choice | XL→XL | fx | ok |
| ipadAir | act | news | S→S | ok | ok |
| ipadAir | go | list | M→S | guess | ok |
| ipadAir | go | one | M→S | guess | ok |
| ipadAir | go | status | S→S | ok | ok |
| ipadAir | go | person | S→S | ok | ok |
| ipadAir | go | result | S→S | ok | ok |
| ipadAir | go | choice | XL→XL | fx | ok |
| ipadAir | go | news | S→S | ok | ok |
| ipadAir | court | list | M→S | guess,fx | ok |
| ipadAir | court | one | M→S | guess,fx | ok |
| ipadAir | court | status | S→S | ok | ok |
| ipadAir | court | person | S→S | ok | ok |
| ipadAir | court | result | S→S | ok | ok |
| ipadAir | court | choice | XL→XL | ok | ok |
| ipadAir | court | news | S→S | ok | ok |
| fold | act | list | M→S | guess | ok |
| fold | act | one | M→S | guess,fx | ok |
| fold | act | status | S→S | fx | ok |
| fold | act | person | S→S | fx | ok |
| fold | act | result | S→S | ok | ok |
| fold | act | choice | NL→NL | fx | ok |
| fold | act | news | S→S | ok | ok |
| fold | go | list | M→S | guess | ok |
| fold | go | one | M→S | guess | ok |
| fold | go | status | S→S | ok | ok |
| fold | go | person | S→S | ok | ok |
| fold | go | result | S→S | ok | ok |
| fold | go | choice | NL→NL | ok | ok |
| fold | go | news | S→S | ok | ok |
| fold | court | list | M→S | guess | ok |
| fold | court | one | M→S | guess | ok |
| fold | court | status | S→S | ok | ok |
| fold | court | person | S→S | ok | ok |
| fold | court | result | S→S | ok | ok |
| fold | court | choice | NL→NL | ok | ok |
| fold | court | news | S→S | ok | ok |