# B-KIT-TALK — plain main-road frame (JOB B) + kitTalk dialogue log (JOB A)
Seat: B-KIT-TALK session_01N1tNP2MvKuKS8UCc5tJiX5, child of Foreman B (depth 3). START_CTX ~3 % (window 1M).
PRIORITY #1 CHECK: OD L2939 (~12:55Z dialogue log + Bàn bài) + L2941 (~13:00Z remove AP01 frame) | main: jpres.js KPO_ART + #kpres-css (AP01), jkitsel §95 kitDialogue/kitTypeLine/kitScene.light, jkstage §102.2 stage talk (KIT_STAGE.talkIds, talk:1), jkhand §101 kitHand | review/*: ev-speech-r2/r3 (§95.3 dock, HOLD — not used) | claims: B-KIT-TALK (this seat), B-KIT-FLIP owns the card flip.
KIT CHECK: reuses kpanel (plain card), §95 kitTypeLine + kitScene.light/.kscn-dim (BAL.kdlg.dim), §102 kitStage figures/plaque, §101 kitHand cards + kitHandDealGo, §61 name veil (tag text). No new card / figure / frame.

## JOB B — review/kit-plain-frame 6a207879 (base LIVE 77352d20)
- jpres.js: `KPO_ART={}`, `#kpres-css` removed (AP01 9-slice overlay + `--kpo-w/out` + the origin-colour double rule + the seal nudge). `data-kpres-story` / `data-kpres-origin` stay as data hooks (music, dev/test/presentation.js).
- KIT.md: ORIGIN FRAME paragraph overwritten in place (law 14) = «MAIN-ROAD CARD = PLAIN KIT PANEL». Kit page sample §AP01 removed (jkitpage.js).
- Law 11 scan (`border-image` / `::after` overlays on `.dlg` / panels / `data-kpres-*` selectors, all dev/build/j*.js): the ONLY per-origin / per-story decorative border overlay was AP01. Other border-image users are NOT card frames and stay: j90 podium step (rank podium), jk2b islot-frame-<grade> (item slot rarity frame), jmapc mapslip (map label slip).

| check | before (LIVE) | after |
|---|---|---|
| main-road card `::after` border-image | kpo-nc.webp | none |
| `#kpres-css` | present | gone |
| double rule (no-art origin) | box-shadow rule | gone |
| data-kpres-origin | nc | nc (hook kept) |
- Tests: presentation.js Fold+iPad story hook main/side + origin OK (its noPlan/hidden rows for the first 4–6 categories are the SAME on LIVE = boot-timing noise); one-core PASS; media-check 0; kit-std-scan 16 (= LIVE).
- Pictures (both devices together, full screen): before https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/mainroad-before.jpg · after https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/mainroad-after.jpg

## JOB A — review/kit-talk-log e9d08663 (on top of JOB B)
- NEW `dev/build/jktalk.js` (after jkstage) = KIT §95.6 `kitTalk.open(host,{lines,box,at,light,onLine,onEnd})`: each line its own bubble UNDER the previous one (speaker LEFT, her RIGHT rose tint, narration centred), earlier lines stay, typewriter (kitTypeLine), speaker lit / the other dimmed, name on each bubble from the frame's own tag (veil holds: «Quý phi ???»), tap/Enter = finish line, next tap = next line, «▸» while more; the log scrolls (never cuts / shrinks text; scrolled-up lines fade at the top edge).
- §102.2 stage talk overwritten in place (jkstage.js): the one-bubble line + thẻ gỗ answers are gone for talk frames; the hand's room is kept; after the LAST line is typed (no extra tap) the frame's own §101 hand deals under the log (`.ktalk-ask`, `kitHandDealGo`) — same buttons, same chooseM. Lines = `m.talkLines [{who:"sp"|"me"|"nar",text,n?}]` (a family's script) else the story lines `.kpmain .kfacts>.kfact` (`.kfme` = hers). Thẻ gỗ stays only for the place card (§102.3 kspick). Re-render keeps the read lines (`m.__kstT.i`) and the dealt hand (`asked`).
- `kitDialogue.play(Sc,{log:true,lines})` (jkitsel.js) = the same log in any kitScene (jdlgs dialogue scene): fig 0 left, fig 1 her right, null narration; after the last line the next tap = onDone. jdlgs itself NOT rewired (Foreman D's lane).
- KIT.md §95.6 new + §102.2 LINES/ANSWERS overwritten; kit page §95.6 «Mở: Lời nhờ (thoại rồi Bàn bài)» (real rcvHelp frame, 5-line script).
- Tests: `dev/test/kit-stage.js` DIALOGUE part rewritten to the new rule → KIT-STAGE PASS Fold + iPad (log 1 bubble, tap = 2nd under the 1st, after last: every line on screen + Bàn bài hand, no thẻ gỗ, card tap lifts). Look probe (real rcvHelp, Fold + iPad): 5 bubbles alternate L/R, dim swaps each line, hand hidden until the last line then 4 cards, 0 cut lines, 0 page errors. Scene probe (kitScene + log): 4 bubbles, spotlight, tap after last = end, 0 errors. one-core PASS · kit-std-scan 16 (= LIVE) · media-check 0.
- LOOK GATE pictures (Fold left | iPad right): mid-log https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/talk-1-midlog.jpg · cards dealt https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/talk-2-hand.jpg · card lifted https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/talk-3-lift.jpg · jdlgs-type scene log https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/talk-4-scenelog.jpg
- VIDEOS: stage https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/talk-stage-755x1000.webm · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/talk-stage-1180x820.webm · scene https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/talk-scene-755x1000.webm · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/talk-scene-1180x820.webm (wipe with the verdict: `cdn_sync.py --wipe-review kit-talk`).

## NOTES FOR D (wiring) / open
- Card look (face / lift / ✓) is B-KIT-FLIP's part (review/kit-hand-flip); kitTalk only holds the hand (`.ktalk-ask` absent = hidden) and calls `kitHandDealGo(g)`. API message sent to B-KIT-FLIP 30/11 ~14:40Z; no reply yet.
- Story lines that are narration + quote in one fact (c2a «Thái hậu gọi … rồi chậm rãi nói: "…"») show as the speaker's bubble: D should give such families `m.talkLines` (who:"nar" for narration).
- A frame becomes a talk only by `talk:1` / `KIT_STAGE.talkIds` (MAIN rule KK34) — D marks the two-person events.
- Fold: 5 long lines overflow the log by ~46 px → it scrolls (first line fades at the top), nothing cut.
