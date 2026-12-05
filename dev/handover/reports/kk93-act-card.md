# KK93 — KIT §98.1 ACT CARD (part 1) — report

PRIORITY #1 CHECK: OD 29/11 ~20:33Z / ~20:36Z / ~20:37Z (+ ~20:40Z hand info place, ~20:44Z Chứng cứ overlap) | main: jfocus subHTML (odds + Tốn only), jkpick.js:203 `small{display:none}` at rest, j63 kaModel/kaRows = the Hành sự card core | review/*: KK91 review/kit-plaque-info 956329df (handover, base), review/whisper-tgt 49684f17 (merged), review/accuse-plaque e85580c9 (folded by API, not merged: sits on LC45 UI4), review/bac-ton 213421a3 (no collision: kaRows Tốn fix inherited), review/kk-wheel7 a6de6b32 (cap 8 Fold / 13 iPad checked) | claims: KK91 rolled → KK93.

KIT CHECK: reuses kitFocus.btn (.kfoc-b), kitPick plaques (.kpk-b), kit ODDS part (kitOdds), kit .ef chips (g/r/t/n), j63 kaModel / kaModelStr / kaRows / markTxt, fitNames board grow (P.hx).

## What changed
- `kitActCore(a)` (= `kitFocus.core`, jfocus.js): reads an act's rows from its SOURCE — `a.src` (card button / html) or `a.line` (raw option line) — through the SAME j63 core the Hành sự card uses. Returns {word, ton[], g[], r[], one, proof}.
- `kitFocus.sub` (subHTML): row 1 odds word · every Tốn · «Chứng cứ n/m» (`a.proof`); row 2 main Được/Thành (green) · main Mất/Bại (red) at rest; lifted plaque shows every item whole. `a.tag` = fact line under the name (ACCUSE-PLAQUE §98.1h folded). «!» only for a story text.
- jkpick CSS: rows shown AT REST; plaque grid [picture | name] over full-width rows; h kv1 84 / kv2 80, pic 34/40; compact tier S 72 (`kpk-comp`: no picture); board grows when a row spills (one height per board); ✓ never over a row; result card yield measures the card's END place (kmUp).
- Hosts pass their row source: jdf (person-card acts src=button; in-person Hậu cung acts src=j6 rvButtons button), jdfv (dfData pass-through; encounter answers line=o.x), jkring (choices, modal person-pick [WHISPER-TGT], her-card groups, faction acts), jkstage answers, jkpcard.
- KIT.md §98.1 rewritten IN PLACE (law 14). Kit sample §98.1 (jfocus).

## Tests
- dev/test/kit-act-card.js (Dư đồ ring, Fold 755x1000 + iPad 1180x820, real consorts): rows visible at rest, inside the plaque, Được/Mất = card's first item, no overlap; cap boards 8 Fold / 13 iPad inside the layer. KMUT=1 (old hidden CSS) must FAIL.
- dev/test/act-card-scan.js: origin/main MISSING 14 → work tree ALL HOSTS CARRY THE ROWS.
- Regression (final build): kit-plaque-post PASS, kit-plaque-confirm PASS (Fold + iPad), kit-ring-why PASS, kit-ring-info PASS, kit-act-card PASS (3 boards × 2 devices + cap 8/13).
- Merge fix: review/whisper-tgt added a 2nd `function ringBg(M)` in jkring.js that REPLACED KK91's `ringBg(o)` (tab scenes) → kit-ring-info FAIL; renamed to `ringBgM`. (Only bites when both land; whisper alone on LIVE is fine.)
- Stills (CDN): https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-act-card/kk93-755x1000-slot0.jpg · kk93-1180x820-slot0.jpg · kk93-755x1000-group8.jpg · kk93-1180x820-group13.jpg (before = owner shot dev/handover/refs/owner-2911/ipad-ring-plaques-noinfo.jpg).

## Part 2 (open)
- OD ~20:40Z Hội Phượng hand: info strip place differs per host + tiny cards → kitHand (jkhand) ONE fixed info place per device + readable card size.
- OD ~20:44Z Hậu cung › Chứng cứ panel: act cards drawn over the kit panel → no-overlap rule + scan across every hand/plaque host.
- ACCUSE-PLAQUE (session inactive): on rebase drop its jfocus/jkpick hunks, keep jaccp + host wiring, set a.proof from accpProof.
