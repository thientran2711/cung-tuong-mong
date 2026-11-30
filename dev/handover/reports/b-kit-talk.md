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

## JOB A — review/kit-talk-log b6afca23 (JOB B + keeper base review/kit-tier-rows-r3 e6b7942b merged in)
CANON OVERWRITE applied (OD 30/11 ~12:55Z row point (2) rewritten ~14:45Z, Foreman B 14:42Z): the vertical log (e9d08663) is GONE → TWO speech boxes.
- `dev/build/jktalk.js` KIT §95.6 `kitTalk.open(host,{lines,box,at,light,onEnd})`: EXACTLY two boxes — TOP = left person, BOTTOM = right person (her / the second person); a new line types (kitTypeLine) in its speaker's own box replacing that box's line; speaker figure + box lit, the other dimmed (figure `.kscn-dim`, box `.ktoff` .68 readable); name from the frame's tag (veil holds); «Xem thêm» (kit link, bottom-right of the lower box, from line 2) opens «Những lời đã nói» = every line so far in a kit dialog box (§93.3 kitDlgBox) with the kit ✕ (`data-kitx="talklog"`, so kitCloseSync never strips it); tap/Enter = finish / next; long line scrolls inside its box (never cut).
- `jkstage.js` §102.2 talk overwritten: no one-box line, no thẻ gỗ for talk frames; hand room kept; after the last line the §101 hand deals (`.ktalk-ask` + `kitHandDealGo`); lines = `m.talkLines` or `.kfact`. `kitDialogue.play(Sc,{log:true})` = same two-box layout in any kitScene (jdlgs not rewired: D's lane).
- KIT.md §95.6 + §102.2 overwritten; kit page §95.6 sample (real rcvHelp, 5 lines). `dev/test/kit-stage.js` DIALOGUE part = new rule → KIT-STAGE PASS Fold + iPad (two boxes, one lit, tap = next line in its speaker's box, left TOP / right BOTTOM, Bàn bài hand, «Xem thêm» = every line, ✕ closes, card lifts). one-core PASS · media-check 0.
- LOOK GATE (Fold left | iPad right): mid-talk https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/2box-1-mid.jpg · cards dealt https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/2box-2-hand.jpg · «Xem thêm» https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/2box-3-xemthem.jpg · kitScene (jdlgs-type) https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/2box-4-scene.jpg · videos https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/2box-stage-755x1000.webm · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-talk/2box-stage-1180x820.webm (wipe with the verdict: `cdn_sync.py --wipe-review kit-talk`).

## NOTES FOR D (wiring) / open
- Card look (face / lift / ✓) is B-KIT-FLIP's part (review/kit-hand-flip); kitTalk only holds the hand (`.ktalk-ask` absent = hidden) and calls `kitHandDealGo(g)`. API message sent to B-KIT-FLIP 30/11 ~14:40Z; no reply yet.
- Story lines that are narration + quote in one fact (c2a «Thái hậu gọi … rồi chậm rãi nói: "…"») show as the speaker's bubble: D should give such families `m.talkLines` (who:"nar" for narration).
- A frame becomes a talk only by `talk:1` / `KIT_STAGE.talkIds` (MAIN rule KK34) — D marks the two-person events.
- Card face / flip / ✓ = B-KIT-FLIP (its API reply 13:51Z: public kitHand API unchanged; kitTalk depends on none of .khplate/.khbp styles).
- HANDOVER (if this seat rolls): open items = KEEPER OK from B-KIT-ROWS-5 on 6a207879 + b6afca23, B-QC quickcheck A/B, then «KIT READY» lines at END of FOREMAN_B_STATUS + MAIN_STATUS + FOREMAN_D_STATUS.

## HANDOVER (30/11 ~15:50Z, ctx ~42 % ≥ START 3 % + 40 %) — successor = opened by Foreman B
- JOB B: KEEPER OK 15:44Z → KIT READY 6a207879 posted (FOREMAN_B / MAIN / FOREMAN_D STATUS) → B-RV-2 session_01N1tNP4wrZUKKG4KZsEBkbp reviews.
- JOB A review/kit-talk-log b6afca23: KEEPER OK with 1 FIX (FOREMAN_B_STATUS 15:55Z (4)(5)): (a) the speaker label `.ktalk-who` (jktalk.js `show()` + `T.full()`) must be the KIT rank+name entry (`kitNameRank(r,nm,col)` / `kszRankName(person)`, KIT 48.6, OD L2429), not plain text — in jkstage `kstgTalkLines` resolve the speaker person (`kitWhoPerson(Q[0].who)`) and her (`S`) and pass `who` as HTML (or {html}); keep the §61 veil; (b) replace the merged review/kit-tier-rows-r3 with review/kit-tier-rows-r5 (181b1092+; jkstage `.khup` rule changed): merge r5, rebuild (`bash dev/site/build_site.sh`), keep LIVE CHANGE.txt; (c) re-run `node dev/test/kit-stage.js dev/index.html <out>` (PASS needed) + one-core; new Fold|iPad shots → img/_review/kit-talk/ (cdn_sync.py) → LOOK GATE line at END of MAIN_STATUS; then KIT READY after keeper OK.
- Quickcheck: I started `bash dev/tools/quickcheck.sh b6afca23 --runs 5` at ~15:10Z in my container (B-QC queue 3 h+); result lands in my session only — the successor reruns it on the fixed sha.
- Look probes (scratch, not in git): talk.js (real rcvHelp + talkLines, video) / talkscene.js (kitScene log mode) — easy to rewrite from kit-stage.js.
- B-KIT-FLIP 9d19b885: public API unchanged; kitTalk only holds the hand (.ktalk-ask) and calls kitHandDealGo — nothing to change.
