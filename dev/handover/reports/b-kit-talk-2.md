# B-KIT-TALK-2 — kit-talk-log keeper fix + K-TALK-API / HOLD / CARD / TAG (EV-TALK)
Seat: B-KIT-TALK-2 session_01N1tNP4UoN2KRNwe2wcYihi, child of Foreman B ROOT 4 child 3 (depth 4). START_CTX ~5 % (window 1M; get_session reads 0, own estimate) → roll at ~45 %, ceiling 60 %.
PRIORITY #1 CHECK: OD L2939 (two speech boxes canon ~14:45Z) + L2849 (tags over a picture) | main: no kitTalk on LIVE 5b9b98301 | review/*: kit-talk-log b6afca23 (predecessor), ev-talk 0d843caa (caller dlgsTalk, Foreman D), kit-hand-flip cbe0131e (kitHand FLIP API, on r5), kit-tier-rows-r5 a45b90ab | claims: B-KIT-TALK-2 CLAIM (Foreman B child 3 16:05Z).
KIT CHECK: reuses §95.6 kitTalk.open (two boxes), §95 kitTypeLine / kitScene.light / focus, §93.3 kitDlgBox + kit ✕, KIT 48.6 kitRankName → kitNameRank (+ kszRankName §61 veil), §101 kitHand FLIP (Bàn bài), §102 stage. No new card / frame / look.

## JOB 1 — review/kit-talk-log 069daeb0 (was b6afca23)
- (a) keeper FIX 15:55Z (5): `.ktalk-who` = THE ONE rank + name entry: jktalk ktalkWhoParts/ktalkWhoH → `kitRankName(null,{parts})` → kitNameRank (stacked in the boxes, one-line form in «Những lời đã nói»); parts from `kszRankName(person)` so the §61 veil «Quý phi / ???» holds; `who` = person | {rank,name,col,me} | plain name | fn. jkstage kstgTalkLines: speaker = kitWhoPerson(Q[0].who), hers = S. Private label colours/sizes removed (only a placement rule `.ktalk-who>.knr` left-aligned).
- (b) review/kit-tier-rows-r5 a45b90ab merged (a9791789; CHANGE union; site rebuilt).
- (c) found on the LOOK (iPad): the two-line label + the half cap hid «Xem thêm» → `T.fit()`: the room is shared by need (speaker box its whole line, the dimmed one ≥ KIT_TALK.minH), box = flex column, only the text scrolls (label + «Xem thêm» never scroll away).
- Law 11 scan (speaker labels of dialogue boxes, dev/build/j*.js): ktalk box label + log label → kit entry (2 sites, both in jktalk); §95 one-box kitDialogue title = the kit box header (kitDlgBox kph) of callers still on the one box (jdlgs LIVE path) — they move to kitTalk with EV-TALK; no other private speaker label (`className=*who|spk|speaker*` grep: only ktalk-who).

| check | before b6afca23 | after 069daeb0 |
|---|---|---|
| box label | plain text div (private colour/size) | KIT 48.6 .knr (rank over name) |
| log label | plain text | kit one-line `b.kname` |
| unknown name | tag text (veil) | kszRankName (veil) «???» |
| iPad «Xem thêm» with a 2-line label | hidden in the box scroll | visible (fit by need) |
- Tests: kit-stage.js PASS Fold+iPad ×2 (new: label = .knr in boxes + log) · one-core PASS · kit-std-scan 16 (X06 12, X08 4 = LIVE) · quickcheck --runs 5 running (result below).
- LOOK (Fold | iPad): https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/2box-r5-talk-line1.jpg · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/2box-r5-talk-hand.jpg · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/2box-r5-talk-full.jpg
- Open note: «Những lời đã nói» box is taller than its lines (pre-existing kitDlgBox in a .dlg; not this fix).

## JOB 2 — review/kit-talk-api 43f23562 (= kit-talk-log 069daeb0 + kit-hand-flip cbe0131e)
- KIT §95.7 (jktalk.js): `kitTalk.play(Sc,{people:[{src,name,person?,side:"L",box:"top"},{…"R","bottom"}],lines:[{side:0|1|null,who,text,focus}],watch,log,box?,onLine,onDone})` → `{skip,stop,index,talk}` (the §95.6 two boxes on the caller's kitScene; room `kitTalk.room(L)`: iPad between the painted figures, Fold under the faces; onDone = tap/Enter after the last line, nothing torn down) · `kitTalk.hold(Sc,{card})` → `{release}` (scene stays under the card: its stage ground / figures / story box step aside, boxes re-lay above the dealt hand; released when the card + its result card leave, at once on another card, or KIT_TALK.holdMax) · K-TALK-TAG: names only as the 48.6 entry on the speaker's box (people[i].person → rank + name + veil; else people[i].name), no tag on a scene figure · K-TALK-CARD: jkhand kitKind evTalk:1 → "hand" (never thẻ gỗ / long-name list; whole name on the flip plaque), jkstage kstgTalkWants false for evTalk.
- FOR EV-TALK (one function, dlgsTalk): pass `person:<the real person object>` in people[0]/people[1] when you have it (dlgsActor knows a.o) → the label prints rank + name with the veil; else the plain name prints (still the kit entry). `bg` is not read (the scene you opened holds it). Call `kitTalk.hold(Sc,{card:DLGS.card})` in onDone as wired.
- Tests: dev/test/kit-talk-api.js PASS Fold+iPad (14 checks) · kit-stage.js PASS · one-core PASS · kit-std-scan X06 12 / X08 4 = LIVE + X18 4 = random name «Thôi Yên La» on tab story (surname «Thôi» = close-word rule; seed noise).
- LOOK (Fold | iPad): https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/api-scene-line1.jpg · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/api-scene-line2.jpg · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/api-held-hand.jpg (wipe with the verdict: `cdn_sync.py --wipe-review kit-talk`).

## STATUS
- KEEPER OK requested from B-KIT-ROWS-5 for 069daeb0 (JOB 1) and 43f23562 (JOB 2); KIT READY lines follow the OKs.

## UPDATE (30/11 ~17:20Z)
- B-RV-5 FAIL 1 (figure tag + box label = name twice on the §102 stage talk) → fixed review/kit-talk-log a29b716ff, carried into review/kit-talk-api 87566f311; KEEPER OK 17:15Z; **B-RV-5 PASS (code) 17:19Z**.
- LAND blocked only by restack: after review/kit-tier-rows-r6 216dce77 + review/kit-hand-flip land on LIVE → restack kit-talk-log, then kit-talk-api, on LIVE; quickcheck --runs 5 on the restacked sha; send both shas + result to B-RV-5 (it re-checks the merge → LAND READY). Keep img/_review/kit-talk/ until then.
- Quickcheck 87566f311 --runs 5 running (early signal; the first 069daeb0 run FAILed only the per-run perf ceiling under parallel test load).

## HANDOVER (if this seat rolls before the restack)
Open: the restack above. Worktrees /home/user/wt/ktalk2 (kit-talk-log), /home/user/wt/ktapi (kit-talk-api), /home/user/wt/ktho (handover); helper /home/user/wt/ktalk2-out/hopush.sh. Conflicts expected only in built files (index.html / sw.js: take either, rebuild) + CHANGE.txt (union) + jkstage/jkhand vs r6 (keep both sides: r6 rules + this branch's evTalk lines in kitKind / kitHandNameFit / kstgTalkWants and the stage-talk .kt3 rule). Re-run kit-stage.js + kit-talk-api.js + one-core after.

## UPDATE (30/11 ~18:10Z) — B-RV-5 §2b kit-face-r3 C4
- review/kit-talk-log b43a0c35 + review/kit-talk-api 49f8efd9: a figure tag hides only while ITS box names the person (data-ktalk-l/-r; name once, never none); a new card on the same stage frame never reuses the old card's kitTalk (stale lines/names bug); speaker label resolves maids/eunuchs; kit-face-r3 C4 reads the box label. C4: talk-log 0/0; talk-api iPad 0, Fold 0 in 2 of 3 runs (1 run = figure tag timing). Keeper OK requested; restack after r6 + flip still open.
- (~18:20Z) KIT READY kit-talk-log 5259e966 + kit-talk-api da191519 (keeper OK 18:07Z; kit-face-r3 waits for the speaker tag/label: Fold C4 0 in 9 of 10 runs, iPad 0). Open: restack after r6 + flip, quickcheck, B-RV-5 LAND READY.
- (~18:53Z) RESTACK: review/kit-talk-log-r2 2bec1e08 + review/kit-talk-api-r2 6afed960 on kit-hand-flip 8ddcade4; gates PASS; quickcheck 6afed960 running → B-RV-5 LAND READY next. If this seat rolls: only the quickcheck result + B-RV-5 hand-off remain.
- (~19:24Z) flip d9052ccc → talk-log-r2 d73bda2b / talk-api-r2 264310e6; quickcheck 264310e6 running; 2 hook FAILs (button-crawl selx dead button, look-family mood ✕) to A/B by B-RV-5.

## HANDOVER 2 (30/11 ~20:13Z, ctx ~41 %, START ~5 % → roll)
- State: review/kit-talk-log-r2 d73bda2b + review/kit-talk-api-r2 264310e6 (on flip d9052ccc, LAND READY flip) = B-RV-5 PASS (code + its own gates). Keeper now B-KIT-ROWS-6 session_01N1tNP6bH6mU2uXnu6ftMLe (builds K-TALK-AT / K-TALK-RING itself on review/kit-talk-at off 264310e6).
- Open: quickcheck 264310e6 FAILED in this box on (a) look-family iPad mood ✕ (flaky? B-RV-5 PASS) and (b) one perf day life 84 > 72 (medians better than LIVE). B-RV-5 to A/B look-family on flip vs 264310e6. If flake → B-RV-5 LAND READY line → LB-1 session_01N1tNP6VmxsKFvgvw4UcDCK (order r6 rvb3b → flip d9052ccc → talk-log-r2 → talk-api-r2); after landing wipe img/_review/kit-talk/ (cdn_sync.py --wipe-review kit-talk). If real → a successor fixes on talk-api-r2 (worktrees /home/user/wt/ktalk2 = talk-log-r2, /home/user/wt/ktapi = talk-api-r2).
