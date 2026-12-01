# OWNER LEDGER — every owner request / ruling (14/11 – 15/11 + 17/11 sweep; §9 = sweep 01/12 of OD L1403–2971)
Written by the session-8 ledger sweep (queue item C10), 15/11. Coordinator keeps it current: when a row changes state, edit the row.

## How to read
- Source refs: `OD:Lnnn` = line in dev/OWNER_DECISIONS.md (docs branch claude/cung-tuong-mong-handover-hj0h8w, as of commit 10cec521); `H8` = dev/handover/HANDOVER_TO_SESSION8.md; `H7` = HANDOVER_TO_SESSION7.md; `PM` = HANDOVER_1115_PM.md; `AM` = HANDOVER_1115.md; `HO` = dev/HANDOVER.md; `KR` = dev/kit/KIT_REQUESTS.md; `Q` = dev/handover/SESSION8_QUEUE.md (A/B/C/D ids).
- Status:
  - **LIVE** = on origin/main (main = f53bdade0 at sweep time), checked with `git grep` on origin/main (`dev/build/j*.js`, assemble.py list) and the LIVE notes in the handovers. "(verify)" = code present but the exact owner detail was not re-tested by this sweep.
  - **BRANCH** = done or in progress on a review/* branch, not on main. Branch state from `gh api compare main...<branch>` (ahead/behind) + its PROGRESS / last commit.
  - **NOT DONE** = nobody has it on a branch. "(Q Dn)" = already in the session-8 dispatch list; "(new Dnn)" = added to SESSION8_QUEUE §D by this sweep.
  - **RULE** = standing rule, in force (nothing to build; workers/reviewers must apply it).
  - **CLOSED** = dropped, reversed, superseded or answered by the owner.
- Important finding of this sweep: 14 owner-approved features from 14/11–15/11 were built on branches that were NEVER merged and are in no session-8 list (schedules/roster j95, palace detail map + residence paintings, difficulty modes, succession choice, routes, scheme minigames, tutorial, leaderboard + Bảng vàng podium, drag page-curl, lost items/theft, appearance overlays + allergy, bad-weather risks, places plan, collection milestones). They are now D29–D49. Most branches are ~600–1100 commits behind main and need a re-port (worker on top of the branch, merge current main, re-test), not a plain review.

- Counts (rows of §2–§4, primary status): 338 rows · LIVE 199 · BRANCH 57 · NOT DONE 67 (incl. 2 partial) · CLOSED 9 · RULE 4 · open question 1 · housekeeping 1. Plus 22 standing rules in §1. UNASSIGNED list (§7): 49 items = D1–D28 (already queued) + D29–D49 (new).

## 1. Standing rules (RULE — apply in every task)
| Rule | Src |
|---|---|
| LUẬT ƯU TIÊN SỐ 1: check OWNER_DECISIONS/HANDOVER/PROGRESS + git grep main and all review/* before any new work | OD:L5, AM:L1 |
| LUẬT SỬA CẢ NHÓM: one fault ⇒ fix the whole family, scan script + before/after table | OD:L52, L474 |
| LUẬT KIT TRƯỚC: every display from the shared kit; missing part → KIT_REQUESTS; reviewers FAIL private UI; one component per element (kit_dupes.js) | OD:L115, L336, L491, L513, HO:L63–72 |
| Alignment to margins/grid ±1px ("owner is OCD") | OD:L337 |
| Don't ask her for go-aheads; PASS → push main; CDN push and drawing missing art need no asking | OD:L51, L220, L223, L270, L518 |
| Never start redraws she didn't ask for; don't raise issues she didn't complain about; existing art stays | OD:L84, L143 |
| Art: Magnific gpt-2-6 only, STYLE_ANCHOR; serene beautiful faces; men no pink/purple; no moles; any art change = pilot first (except build-without-waiting items) | OD:L29, L93, L305, HO:L53 |
| High-res previews, one face per file; screenshots only on the approved current layout; Fold + iPad shots together | OD:L67, L98, L146 |
| Supported screens 755x1000, 1000x755, 1180x820, 1366x1024, 844x390 (+390x844 rotate prompt); one layout per orientation, scaled | OD:L339, L345, L346 |
| No review queue: whichever passes first goes live; one reviewer per branch, many in parallel | OD:L347, L389 |
| Pace stays 16 khắc/week (~188 weeks to HH) | OD:L353 |
| Relation colours: others→me purple #7a4fa0, me→others blue #2f6f9f (kitRel) | OD:L354 |
| Everything two-way, NPCs same rules, real causes (no bare luck), true info only | HO:L46, AM:L38 |
| Every feature must work in 2-player co-op, no "later" | OD:L594 |
| Animations/frames: once ideas are given, build without waiting | OD:L595 |
| Painted, never code-drawn (day-close/night/card-flip scenes, effects) | OD:L659, L662, L722 |
| Sounds go straight in, never sent to her for approval | OD:L699 |
| Performance budget (on-demand art, WebP sizes, one particle layer, Hiệu ứng Đầy đủ/Gọn, co-op carries state only, perf test) | OD:L713–719 |
| bạc road ⇒ another road of EQUAL value | OD:L582 |
| Anything that can be drawn → draw it; credits plentiful | OD:L751 |
| Rank and name always together, rank in its rank colour | OD:L821, L795 |
| Language: repo files English, player text Vietnamese (VANPHONG) | OD:L523 |
| ChatGPT only on "đoạn audit tuần này" / "đoạn điều phối tuần này" (no gate, no schedule) | OD:L524 (replaces L520–522) |
| Hourly watch, not 30 min | OD:L519 |
| Kit rules from 14/11 (one kit, review gate, test devices) | HO:L63–95 |

## 2. 14/11 asks
| # | Ask (short) | Src | Status | Where / note |
|---|---|---|---|---|
| 1 | Face pool 84; NPC consorts draw maid faces only with consort-tier art | OD:L8 | LIVE | |
| 2 | Huadian rules, motifs, sizes (consorts only, 8 tiers, t7/t8 smaller, flowers not fruit) | OD:L9, L90, L92, L97, L101–103, L152, L212, L216, L231, L240, L245 | LIVE (CDN) | final size → row 15/11-#Huadian-8.5% |
| 3 | No facial moles | OD:L10 | LIVE | whole-game re-audit = Q D23 |
| 4 | Calm poses, varied hands | OD:L11 | LIVE / RULE | |
| 5 | Veils by role | OD:L12 | LIVE | |
| 6 | Hủy dung claw marks | OD:L13 | LIVE | |
| 7 | Contests = real minigames | OD:L14 | LIVE | |
| 8 | Podium results screen | OD:L15 | LIVE (j90) | 15/11 refinement → D36 |
| 9 | Event choices show costs only; acts full numbers | OD:L16 (final L469, L477) | LIVE | opt-render, KIT §28.6 |
| 10 | Wardrobe 2 slots, grades, hidden fit, Tự chọn đồ, Chải chuốt, sell/pawn, frame-ups | OD:L17 | LIVE | merged into Tư trang (balance-unified) |
| 11 | Rewards from real item pool, chest reveal | OD:L18 | LIVE | |
| 12 | Origin odds; cnv winnable | OD:L19, L43 | LIVE (balance-pass); per-origin spread unmeasured (17/11 sweep) | spread measure = Q C7 balance-pass |
| 13 | Balance targets (early death ~40–45%, HH ~32%, birth death 8–12%) | OD:L20 | LIVE; measured on target (balance-after-truth) (17/11 sweep) | bots HH 0% on main (promo-exam gate) |
| 14 | Portrait cards 3:4, same inner size, ornaments visible, no round avatars | OD:L21, L23, L40, L42 | LIVE | |
| 15 | Stage scale / floor line | OD:L22, L58 | LIVE | |
| 16 | Identity screen + origin roulette | OD:L25, L66, L79 | LIVE | |
| 17 | Game-feel animations for key moments | OD:L26 | LIVE; promo, card-flip, night-end, jpres all merged (17/11 sweep) | rest: A9 promo-rules, A11 cardflip, B1 night-end, Q D11 |
| 18 | Weather visible + chip (already built) | OD:L27 | LIVE | |
| 19 | Scenes 4 seasons × buổi; fill missing variants | OD:L28, L30, L149 | LIVE; 4 seasons x 4 buoi on all places (17/11 sweep) | place-colour/place-art graded all; review/place-seasons (1 ahead) only an inventory |
| 20 | 4 buổi × 4 khắc | OD:L31 | LIVE | |
| 21 | Who-is-where habits + intentions + surprises; NPCs learn her habits | OD:L32 | LIVE (j95 schedules/roster) (17/11 sweep) | review/schedules2 (27 ahead, 1163 behind; independent PASS 14/11, never merged) |
| 22 | Catching secrets / trysts at hidden spots | OD:L33 | LIVE (j95 + jroute) (17/11 sweep) | same branch (j95) |
| 23 | ONE location ledger S.roster + roster.js dev tool + Chép sổ | OD:L34 | LIVE (S.roster, j95c rosterWhere) (17/11 sweep) | rosterWhere not on main (jmen/j96 guard it) |
| 24 | Motive gate for every NPC decision (0 contradictions) | OD:L35 | LIVE (motiveOK gate, j95c) (17/11 sweep) | |
| 25 | Bot audit of the ledger before release (ROSTER_AUDIT.md) | OD:L36 | LIVE (roster_audit + ROSTER_AUDIT.md) (17/11 sweep) | |
| 26 | Painted backgrounds for every minigame | OD:L37 | LIVE (24 painted minigame backgrounds) (17/11 sweep) | |
| 27 | Thanh mai trúc mã love arc | OD:L38 | LIVE (j96) | |
| 28 | Rare endings + Sổ luân hồi count | OD:L39 | LIVE (j97) | |
| 29 | Housing rules; own palace at Tần | OD:L41, L252 | LIVE | court-rules |
| 30 | Anti reroll-by-death (trọn kiếp / dở dang) | OD:L44 | LIVE (jkiep) | |
| 31 | Wardrobe items redo from game outfits (260) | OD:L45 | LIVE | |
| 32 | Collection milestones: Sổ luân hồi titles + Phúc duyên +5/+10/+20/+35 at 20/50/100/200 items | OD:L45, L46 | LIVE (jcol, +5/+10/+20/+35) (17/11 sweep) | jearn has only a stand-in counter "until j92cat lands"; j92cat never landed |
| 33 | Every item painted, kitItem grade frame | OD:L47 | LIVE | |
| 34 | Fold unplayable batch (top bar, stage height, sticky card, chip rows) | OD:L49, L53–63, L67–74 | LIVE | fold-layout + book UI |
| 35 | Every backdrop in portrait AND landscape | OD:L50 | LIVE | landscape-art |
| 36 | Room-scene home view on phone; iPad split | OD:L65, L112, L123 | LIVE | |
| 37 | Phone-specific room paintings | OD:L64, L75, L77 | CLOSED | cancelled by owner |
| 38 | Act pictures: show the act; keep originals; night Chặn ngự giá; time of day | OD:L76, L78, L84 | LIVE | |
| 39 | Selected state = gold glow, no check badge | OD:L80, L81 | LIVE | |
| 40 | New places (Dãy nhà cung nhân, Ngự thiện phòng, Nội vụ phủ, Hoán y cục, Phật đường, học đường); edits of approved scenes | OD:L82, L86 | LIVE (jplx: 5 places, places-d42 test) (17/11 sweep) | Ngự thiện phòng/Phật đường/Nội vụ phủ + maid room + Tân Giả khố live; Dãy nhà cung nhân redo on review/places (2 ahead, unmerged); học đường / Hoán y cục reachability unverified |
| 41 | Princes' residences (nhũ mẫu, A ca sở, Đông cung, orphans) | OD:L87 | LIVE (jplx: A ca so, Dong cung, study hall) (17/11 sweep) | "A ca sở" not in main code |
| 42 | Result texts as bullet lists | OD:L83 | LIVE | |
| 43 | Difficulty Dễ / Vừa / Khó per life, in Sổ luân hồi | OD:L85 | LIVE (jdiff, identity-card choice) (17/11 sweep) | review/difficulty v8 (21 ahead, 997 behind) never merged; jdiff not on main |
| 44 | Succession choice: Hoàng thái hậu / nhiếp chính / Nữ đế, each with conditions + epilogue; card shows full odds | OD:L85, L88, L106 | LIVE (j99succ, 3 roads) (17/11 sweep) | review/succession2 SẴN SÀNG KIỂM 14/11 (12 ahead), never merged; main has only the old HTH ending |
| 45 | Her own age in the top bar | OD:L89 | LIVE | |
| 46 | Items never free; audit free grants | OD:L91 | LIVE (jearn) | |
| 47 | CO-OP 2 players, shared world, invites, Sẵn sàng, rebirth choices, Cloudflare | OD:L94–96, L99, L105, L138, L153, L154, L157, L165 | LIVE | co-op gaps → Q D21; rebirth as tiểu thư → B2 |
| 48 | Tiểu thư / life outside the palace route (single + co-op); tuyenTu ages 18+ | OD:L95, L104 | LIVE (jkc home road; outside-r2-r2 merged) (17/11 sweep) | |
| 49 | Allergy (dị ứng) rash overlay, two-way, heals | OD:L107, L117, L124 | LIVE (jrash, jface face fx) (17/11 sweep) | review/items-earned (jrash, 3 ahead) + review/appearance unmerged |
| 50 | Item rivalry: extort, bribed servants steal, plant to frame (pure game rules, approved) | OD:L108, L117 | LIVE (jlost + jsteal) (17/11 sweep) | review/lost-items (jlost) SẴN SÀNG KIỂM 14/11 (12 ahead), never merged |
| 51 | Dialog option layout per screen; big events with painted header | OD:L109, L113 | LIVE | |
| 52 | Fold person card = iPad layout | OD:L59, L60, L62, L110 | LIVE | |
| 53 | Act/event frames per category, no tassel | OD:L70, L111 | LIVE | |
| 54 | kitEventStage full-body figures in events/week book | OD:L114 | LIVE | |
| 55 | Book UI (two-page spread, page curl like paper) | OD:L116, L119, L120, L132 | LIVE | |
| 56 | Event art muted / st-* style; Tiên đế băng hà | OD:L117, L124, L125, L131 | LIVE; art on CDN with succession (17/11 sweep) | ships with D32 |
| 57 | 'Vào cung ngay' vs 'Ở nhà chờ tuyển tú' real dilemma | OD:L118 | LIVE (jkc two-road choice) (17/11 sweep) | |
| 58 | Appearance: illness, poisoning, slap/punishment overlays | OD:L121, L126, L130 | LIVE (jface kitFaceFx, facefx-all) (17/11 sweep) | review/appearance (9 ahead, 1045 behind) never merged; no kitFaceFx on main |
| 59 | Postponed appearance art: pregnancy figures (6 & 9 months), nun figure, dưỡng nhan glow, grey strands, smallpox | OD:L121, L122 | NOT DONE: art for 5 appearance conditions not drawn (17/11 sweep) | postponed "save credits"; reason lifted by OD:L751 |
| 60 | Code facial expressions | OD:L126, L139 | CLOSED | removed by owner |
| 61 | Emotion system + human-face palace-lady icons | OD:L127, L129, L145, L148, L151, L156 | LIVE (jemo) | 15/11 refinements below |
| 62 | Research trungsinhgame | OD:L127 | LIVE (done) | TRUNGSINH_COMPARE.md |
| 63 | Độ khó row overlap on identity card | OD:L128 | LIVE (jdiff row; idcard-bar-overlap test) (17/11 sweep) | |
| 64 | Servant start shown in maid outfit (figure follows role) | OD:L128 | LIVE | player-dress |
| 65 | Dư đồ leather map; Tư trang inventory grid; roulette approved; face-down cards flow | OD:L133, L135 | LIVE | inventory-origin |
| 66 | Residence paintings per person (8 palaces + side halls, 16 variants each, shared rooms) | OD:L134, L136, L137, L140, L142, L147, L155, L163 | LIVE (jres, 25 rooms) (17/11 sweep) | 400 paintings done on review/residence-art, merged into review/palace-map (13 ahead, 1128 behind), never merged; jres.js not on main |
| 67 | Seasons redraw of old place backdrops | OD:L139, L144 | CLOSED | rejected; L147 correction = residence rooms (row 66) |
| 68 | Loading screen + device cache | OD:L141 | LIVE | size → Q D15 |
| 69 | Book UI first, then go live at once | OD:L148, L150 | LIVE | |
| 70 | Palace detail map (Dư đồ → courtyard by chủ vị rank, Phượng Lệnh 'nhat' art → rooms with real counts) | OD:L158–160, L166 | LIVE (jpm kitPalaceMap, KIT 33) (17/11 sweep) | review/palace-map (kitPalaceMap/jpm) never merged |
| 71 | Tư trang fixes: card border, grade backgrounds reuse frames, equipment slots, garment art, inline info, wear slots, luxury numbers, no allowance shown | OD:L161, L162, L169–175, L181, L187 | LIVE | luxury depth → Q D17 |
| 72 | KIT_FIG one figure scale; men ×1.07; iPad 3 / phone 2 people | OD:L164, L167, L176, L177, L185, L189, L197 | LIVE | |
| 73 | Men on walks, zones, choices; plan-driven intrusions; 4 guard looks | OD:L168, L183, L188 | LIVE (jmen) | |
| 74 | Stage name labels rank over name, rank colour | OD:L171 | LIVE | |
| 75 | 'Nhờ thái giám mua đồ' rename | OD:L172 | LIVE | |
| 76 | Category tab row centred | OD:L173 | LIVE | |
| 77 | Dư đồ locked places: no grey boxes, lock mark, tap card | OD:L178 | LIVE (j41 lock mark, dudo-lock test) (17/11 sweep) | |
| 78 | Page curl shows next page underneath, content on back, sheet swing | OD:L179, L186, L198 | LIVE | |
| 79 | No Chinese characters; 'Ngự' seal | OD:L180 | LIVE | |
| 80 | Choice cards (Nam nhân nơi cấm địa) full Tốn/Được/Mất | OD:L182 | LIVE | |
| 81 | Alternative routes: tư tình, escape, leave legally, follow another man | OD:L184 | LIVE (jroute: 4 private roads) (17/11 sweep) | review/routes (33 ahead, 735 behind) paused 15/11 04:02Z (disk); escape too easy, bot fix |
| 82 | Tư tình child → trích huyết nghiệm thân blood test (+ animation/minigame) | OD:L190, L192 | LIVE (jroute blood test, card only) (17/11 sweep) | in review/routes |
| 83 | Dialogs: only the option list scrolls | OD:L191 | LIVE | |
| 84 | Scheme acts get abstract minigames (Nghe ngóng, Truyền lời, Mặc cả, Thời cơ), skip option, NPCs plain odds | OD:L192, L195, L199 | LIVE (jsgame: 4 scheme minigames) (17/11 sweep) | review/scheme-games SẴN SÀNG KIỂM 15/11 02:45Z, never reviewed (4 ahead, 852 behind) |
| 85 | Event dialogs: people standing on the scene picture | OD:L194 | LIVE | |
| 86 | Player figure drawn at every place | OD:L196 | LIVE | |

## 3. 15/11 asks (in log order)
| # | Ask (short) | Src | Status | Where / note |
|---|---|---|---|---|
| 1 | SW checks for new build on open/return | OD:L201 | LIVE | loading + update-flow |
| 2 | Purple book cover band removed everywhere | OD:L202, L218 | LIVE | |
| 3 | All images on Cloudflare, not git | OD:L203 | LIVE | |
| 4 | Dư đồ unroll slower; reachable if walk ≤ remaining khắc | OD:L204, L205 | LIVE | |
| 5 | Khuê các dresses (84 faces) + poor-girl dresses (thd/td) | OD:L206, L209–211, L214 | LIVE (jkc wiring; art on CDN) (17/11 sweep) | wiring via outside-r2 (Q B2) |
| 6 | Maid fix batches | OD:L207 | CLOSED | already on main |
| 7 | Page turn ~2× slower; opaque sheet | OD:L208, L219 | LIVE | |
| 8 | Huadian motif changes (m05 cherry blossom, objects → flowers) | OD:L212, L216 | LIVE (CDN) | |
| 9 | Trùng Sinh Top 15 (14 kept; #11 dropped) | OD:L213, L215 | LIVE | ts-a (2,3,4,5,6,12,14) + ts-b (1,7,8,9,13); #10 also relies on routes (D33); #15 = j83 |
| 10 | Bullying also demands items | OD:L217 | LIVE (ts-b) | |
| 11 | Passed builds go live without asking | OD:L220 | RULE | |
| 12 | Side-chance ladder Rất thấp…Rất cao; Tai mắt + Ân sủng on stage; Tư chất panel removed | OD:L221, L228 | LIVE (sub-odds) | |
| 13 | No reload mid-play; 'Có bản mới' chip; co-op update at sync point | OD:L222, L224 | LIVE (update-flow) | |
| 14 | Coordinator may push images to CDN itself | OD:L223 | RULE | |
| 15 | Fix play-with-friend UI urgently | OD:L225, L272 | LIVE (coop-ui) | |
| 16 | Thỉnh an pictures (vạn phúc, wide sleeves, TH vs HH different) | OD:L226, L237, L280, L417, L423, L427 | LIVE (CDN) | |
| 17 | New-player tutorial (guide mama, ≤12 steps, tips, on/off, replay) | OD:L227 | LIVE (jtut: guide, goal card, replay) (17/11 sweep) | review/tutorial WIP 2/3 (3 ahead, 773 behind), paused 15/11 07:00Z |
| 18 | Giao tình 3 columns; errand runner wording; Thỉnh tranh chip | OD:L229, L230 | LIVE (hau-cung-ui) | |
| 19 | Frame ornament attached; switch fades; straight columns; Sổ tuần full-page figure; next pages | OD:L232–235, L251, L277 | LIVE | |
| 20 | Person dialogs left full-body figure (KIT §32.7) | OD:L236 | LIVE (dialog-person) | |
| 21 | Act lists: doable first, then time-blocked, then others | OD:L238, L317 | LIVE | |
| 22 | Ban vague effect words; good things never in red Kèm | OD:L239 | LIVE | |
| 23 | Men tab / tab restructure: Hậu cung [Chí tôn · Phi tần · Nam nhân · Cung nhân]; Giao tình [Ân oán · Phe phái] | OD:L241, L246, L249, L256 | LIVE | |
| 24 | Consort card shrinking bug | OD:L242 | LIVE | hotfix |
| 25 | 'Có người đến' real dilemma; audit 2–3-option events | OD:L243, L447 | LIVE (ts-b) | |
| 26 | Thỉnh an Hoàng hậu really +4 (hotfix) | OD:L244, L248, L263 | LIVE | |
| 27 | Subject-verb relation labels | OD:L247 | CLOSED | superseded by "thiện cảm" (OD:L352, L394) |
| 28 | Every button gives the result it says (act-audit) | OD:L250, L266 | LIVE | |
| 29 | Odds from real factors + 'Vì sao' | OD:L255 | LIVE | clarity of the explanation line → Q C11 pick-hint |
| 30 | Rules one source; shown numbers = rule constants; 'Đức 33 → 28' only | OD:L253, L257, L258, L261, L265 | LIVE | |
| 31 | Out of khắc on arrival: stay at place, new buổi there; tap current place | OD:L259, L260, L262 | LIVE (court-rules) | |
| 32 | Stage: she appears once; '+N'; one count; slot template; NPC proper names; no small extra portraits | OD:L264, L269, L273 | LIVE (stage-slots) | |
| 33 | Repo history slimming (needs owner consent) | OD:L267 | OPEN: needs owner consent; images already on CDN (17/11 sweep) | see §6 |
| 34 | Kính sự phòng evening too garish | OD:L268, L283 | LIVE (graded) | |
| 35 | Main session may draw missing art | OD:L270 | RULE | |
| 36 | Pets 18–24, grades, uses, divine beast saves a life, downsides | OD:L271 | LIVE (pets-fix) | |
| 37 | Strangers as silhouettes; image-quality audit | OD:L274 | LIVE (img-quality) | |
| 38 | Archaic renaming (Tuần lục, Sang buổi, Cùng hảo hữu, ngươi→ta …) | OD:L275, L284, L307, L311, L312, L332 | LIVE | |
| 39 | Page turn bends with the finger (press-drag, spring back, flick), ‹ › also curl, cover stiffer | OD:L276 | LIVE (kitCurl drag, page-curl2) (17/11 sweep) | review/drag-curl (2 ahead, 661 behind) never merged |
| 40 | Tuần lục act pictures distinct per meaning; 'Đến <place>'; context | OD:L279, L341, L468 | LIVE (act-pics2 on CDN; 803/804) (17/11 sweep) | act-pics2 r7 live; rest Q C4 |
| 41 | Online leaderboard (life + player ranking, guest code, Công danh) | OD:L281 | ON BRANCH rank-port-r2; blocked on kit parts kitRankList (17/11 sweep) | review/rank (Worker ctm-rank + DO, 5 ahead, 741 behind) never merged |
| 42 | Announce every event that changes her stats immediately; Sổ tuần only a summary | OD:L282 | LIVE (act-audit, kitStatFx, log-sync) (17/11 sweep) | act-audit |
| 43 | She chooses the target of every act (kit picker); NPC targets by motive | OD:L286 | LIVE | picker visible in owner s8 shots |
| 44 | Place card layout (picture top, info, buttons); 'Đi (đến nơi vào buổi sau)' | OD:L287, L288, L290 | LIVE (place-card) | |
| 45 | Targeted 'Sai đi dò la' + cheaper 'Nghe ngóng chung' | OD:L289 | LIVE (jwhy) | |
| 46 | Hoàng tự tab rebuilt with kit sub-tabs; princes' marriages; công tử art | OD:L291, L293, L294 | LIVE (hoang-tu) | |
| 47 | Walk-spill hotfix | OD:L292 | LIVE | |
| 48 | Game feel: press/glow, Pixi particles, vibration, shake | OD:L295 | LIVE (game-feel) | painted replacements → A2 fxkit |
| 49 | Shop: eunuch person dialog, item cell grid, price + Mua, − n +, Mua/Bán tabs, sell handmade | OD:L296, L308, L313, L322, L338, L344 | LIVE (shop-fix) | |
| 50 | face-thaihau-3 redraw gentle | OD:L297 | LIVE (CDN) | |
| 51 | Colour-grade garish buổi backgrounds; per-buổi light layer → none | OD:L300, L328, L330, L342 | LIVE (scene-light) | |
| 52 | Dư đồ midday buổi (from PL) ; Dư đồ not graded | OD:L301, L329 | LIVE | map-*-trua on main |
| 53 | She can promote her own maids/eunuchs (Chưởng sự cô cô, Nữ quan, Thủ lĩnh, Tổng quản), limited by rank; NPCs same | OD:L302 | LIVE (jpromsv: de bat own servants) (17/11 sweep) | no promotion act found in main code |
| 54 | Pet grades use the equipment grade ladder/frames | OD:L303 | LIVE | |
| 55 | Item cut-outs re-cut (not redraw) | OD:L304 | LIVE (CDN 200 items) | |
| 56 | Everyone beautiful/serene; Thái hậu 2/3/5 redrawn | OD:L305 | LIVE | |
| 57 | 'Chí tôn' tab | OD:L306 | LIVE | |
| 58 | Person card: name+rank at top, portrait up, acts in small kit tabs | OD:L316, L318 | LIVE | s8 widening → Q C12 |
| 59 | Monthly stipend card; stipend balance vs prices | OD:L321 | LIVE (econ-stipend) | |
| 60 | Economy by rank (HH surplus ~3–4× Đáp ứng, low-rank income roads, tiered prices) | OD:L325 | LIVE (jecon, jstip, jbac reprice) (17/11 sweep) | econ part live; ratio not re-measured |
| 61 | Remove every Thôi/Lui/Đóng → one ✕; tap outside closes | OD:L331, L340 | LIVE (kit-close) | |
| 62 | Handmade redraws (dance dress, Điệu múa, chess problem); no Chinese in calligraphy | OD:L333 | LIVE (CDN) | |
| 63 | Supported screens + rotate prompt | OD:L339 | LIVE (rotate prompt in small-bugs-3) (17/11 sweep) | rotate prompt fix in small-bugs-3 (Q A3) |
| 64 | Cheeks black on dark backgrounds (alpha) | OD:L343 | LIVE | |
| 65 | Landscape = iPad frame scaled | OD:L345, L346 | LIVE (rot.js) | |
| 66 | Bad weather: cold/slipping as Mất of OUTDOOR acts (no extra walk khắc), umbrella/cape/sedan reduce, NPCs same | OD:L348, L351 | LIVE (jweather outdoor-act risks) (17/11 sweep) | review/weather (jweather, 3 ahead, 671 behind; reviewer: "needs fixes") never merged |
| 67 | Tap stage character → exact kit person dialog | OD:L349 | LIVE (person dialog; dialog-person test) (17/11 sweep) | |
| 68 | Portrait frame shows full jade pendant + tassel | OD:L350 | LIVE (tassel-fix) | |
| 69 | One word "Thiện cảm"; names without numbers | OD:L352, L394 | LIVE (j84 rewrite; rel-words-scan 0) (17/11 sweep) | leftover "thân ±N" sweep in small-bugs-3 (Q A3) |
| 70 | Relation lines one kit component; two stats thiện cảm + oán | OD:L360, L362 | LIVE (jkrel; fix-float r9 merged) (17/11 sweep) | §52 relation table in fix-float r8 (Q A4) |
| 71 | People strip names only; third-person words; Ân oán tabs; figure ≥95% | OD:L355–358 | LIVE | |
| 72 | kitNameRank: name + rank above every figure | OD:L361 | LIVE | |
| 73 | Đáp ứng frame (ivory, frame A) | OD:L363, L365, L375, L380, L386, L410 | LIVE | |
| 74 | ~613 more act pictures; Emperor costume original style (no Qing hat, no cheongsam collar) | OD:L364 | LIVE art on CDN; Emperor Qing-hat pics fixed (17/11 sweep) | Emperor costume audit → new D45 |
| 75 | Her court emblem above her head (8 tiers, bob, item in chest, Dùng to switch; HH/HQP swap) | OD:L366, L390, L411 | LIVE (jmark emblem; promo chest) (17/11 sweep) | emblem in the promotion chest → promo-rules (Q A9) |
| 76 | Emotion icons: game painting style, no text, tap shows name + reason, clear Vui/Giận, Sợ fix | OD:L367, L368, L381, L393 | LIVE | |
| 77 | "Đang mặc" one word for every worn item | OD:L369 | LIVE (j84 maps Dang cai to Dang mac) (17/11 sweep) | one "Đang cài" string still in main → new D47 check |
| 78 | Gifts at game start from the brocade box; rank outfit set via chest on entry and every promotion | OD:L370 | LIVE (jpromo set; jeitem start chest) (17/11 sweep) | promotion set → Q A9 |
| 79 | Equipment slot panel = standard dialog size, no Lui | OD:L371 | LIVE (jinv equip slots; test item-info) (17/11 sweep) | |
| 80 | kitGain/kitLose animation every time items/silver arrive or leave | OD:L372, L376 | LIVE (game-feel) | |
| 81 | Top bar option A | OD:L373 | LIVE | |
| 82 | Demotion/cold palace: above-rank items confiscated in a scene (eunuch + tray) | OD:L374 | NOT DONE: no eunuch-tray scene for demotion confiscation (17/11 sweep) | demotion FX §66 there; confiscation scene not confirmed on main |
| 83 | Sound for every game moment | OD:L377 | LIVE (sfx) | win/fail on every result → Q D1 |
| 84 | Bảng vàng / contest podium: big characters, podium = name plate, medals, frame by highest rank, one title | OD:L378 | PARTLY LIVE: j90 podium live; ranking list on rank-port-r2 (17/11 sweep) | review/rank-ui WIP (8 ahead, 658 behind) |
| 85 | Breach-of-etiquette rule | OD:L379 | LIVE (trung-y) | |
| 86 | Trung y by tier when the outfit slot is empty; robbed of clothes event | OD:L382, L385, L391, L392 | LIVE (trung-y) | re-issue rules → Q D6 |
| 87 | Act pictures anatomy re-audit | OD:L383 | LIVE art on CDN; hand audit done (17/11 sweep) | |
| 88 | Morning Điểm trang (outfit + makeup minigames, reactions) | OD:L384 | LIVE (toilette) | |
| 89 | Pets: painting style, legendary higher grades, 4 stages, care screen, others' pets, no tortoise, markings, Linh thú painted aura, cat redraw | OD:L387, L388, L395, L397–403, L407, L413 | LIVE (88 images) | thiếu niên chubby redraw → Q D2 |
| 90 | One odds function odA for every act | OD:L394 | LIVE (odA used in 26 modules) (17/11 sweep) | |
| 91 | Top-bar portrait cell as large as the name block | OD:L396 | LIVE (header-danh) | |
| 92 | Tư trang 2 tabs Việc / Túi đồ | OD:L404 | LIVE | |
| 93 | 'Tin trong cung' card kept + renamed; remove → reversed | OD:L405, L414 | LIVE | |
| 94 | Skin clean + rosy faces | OD:L406, L415, L475 | LIVE | hands/neck match → Q C5 |
| 95 | Unmet faces in news cards / wrong person avatars | OD:L408, L409, L498 | LIVE (kit-fig2, face-reveal) | |
| 96 | Portrait in frame: no zoom, move up, body centred | OD:L412, L416 | LIVE (rank0-ivory) | |
| 97 | Outside tap closes the card only, never falls through | OD:L418 | LIVE (kit-close) | |
| 98 | Minigame acts: tap opens game, deduct after | OD:L419, L421 | LIVE (act-audit) | |
| 99 | Makeup shows on her face everywhere that day | OD:L420 | LIVE (toilette) | |
| 100 | Every item glows in grade colour, tap to receive, flies to Tư trang; slow reveals; real grades | OD:L422, L497 | LIVE (game-feel) | |
| 101 | Gift dialog: item picture, info, recipient tabs; item in use shows item | OD:L424, L433 | LIVE (gift-ui) | s8 picture grid → Q C13 |
| 102 | Handmade: 10 per kind × 4 grades, dish-specific minigames | OD:L425, L429, L457 | LIVE (j83) | |
| 103 | Every image used by 2+ events gets its own picture | OD:L428, L451, L458 | LIVE; leftovers show 'tam' placeholder marker (17/11 sweep) | leftovers → new D46 |
| 104 | 'Bỏ độc vào' in gifts; Thử độc | OD:L430 | LIVE (poison-gift) | Emperor/Thái hậu poisoning → Q D8 |
| 105 | App logo; Trân nữ seal top right | OD:L431, L432 | LIVE (brand) | |
| 106 | kitActCompact | OD:L434 | LIVE | |
| 107 | Dưỡng sức vs nghỉ một lát | OD:L435 | LIVE (rest-balance) | |
| 108 | Rainy room warmer | OD:L436 | LIVE | |
| 109 | Tài nghệ / Mệnh truyện / Việc nhờ tabs in kit UI with sub-tabs; filter row outside scroll | OD:L438, L446 | LIVE (tabs-kit) | |
| 110 | Portrait scale per group (children etc.) | OD:L439, L553, L554 | LIVE (por-scale) | |
| 111 | Newborn tư chất hidden; Văn/Võ/Đức grow; hiền tài from 6; Hoàng tự trong cung info | OD:L440, L441 | LIVE (hoangtu-tuchat) | |
| 112 | Edge-cut figures / Thái hậu robe | OD:L442, L463 | LIVE (scene-light) | |
| 113 | Person event dialog standard size, name above | OD:L443 | LIVE | |
| 114 | Đoan ngọ invitation own picture, labels not over heads | OD:L444 | LIVE (festival banners; fest-art test) (17/11 sweep) | festival banners live; check in D46 |
| 115 | kitEventDp shared template | OD:L448 | LIVE (kit-fig2 r8) | |
| 116 | Emperor daytime acts (audience, soup, gift, chess, zither, garden walk); Thái hậu similar | OD:L449, L459 | LIVE (gift-ui) | |
| 117 | Chân tình real cause; Ân tình explanation/number | OD:L450, L467 | LIVE (poison-gift) | |
| 118 | Tự học pictures per subject | OD:L452, L465 | LIVE | |
| 119 | Event sound by meaning; crying fixed | OD:L454, L467 | LIVE (sfx) | |
| 120 | Choice renderer drops Được/Mất (bug) | OD:L455 | LIVE (opt-render) | |
| 121 | THÀNH/BẠI stamp follows real outcome; Kèm merged; Bạc −5 source | OD:L456 | LIVE | |
| 122 | Decimals rounded at write + old saves; 'thù' → 'oán'; log the real outcome | OD:L461, L493 | LIVE (fix-float on main: jint.js whole numbers) (17/11 sweep) | jint.js not on main |
| 123 | Tuần lục: text overflow, card instruction text copied, chips never wrap | OD:L462 | LIVE (fix-float on main, jkrel.js) (17/11 sweep) | |
| 124 | Story witness quest: gains/losses, silver-free path, postpone; story labels + deadlines | OD:L464, L499 | LIVE (event-balance) | |
| 125 | Night notes: male mood cells, act button pictures, sub-tabs, mood+face after events, proper flower game, real gift for 'trả quà', new day after tranh sủng + bath, crying sound, visible Ân tình, expensive materials worth it | OD:L467 | LIVE (jnight.js on main) (17/11 sweep) | new day after tranh sủng = jnight in fix-float (Q A4) |
| 126 | Event choices: price + Cần + one honest hint + risk label; outcomes by context; skilled play beats random | OD:L466, L469, L477, L478 | LIVE except bot proof hint>random unmet (balance lever) (17/11 sweep) | bot proof (hint bot ≫ random) → Q C7 |
| 127 | Act-button pictures drawn, no group pictures | OD:L470 | LIVE | |
| 128 | Mood cells show current causes | OD:L471 | LIVE | |
| 129 | Makeup đẹp/diêm dúa levels approved | OD:L472, L475 | LIVE | |
| 130 | Outfit/makeup reactions as event frames (max 1–2) | OD:L473 | LIVE (jtoilr.js incl. extra reaction buttons) (17/11 sweep) | extra reaction buttons → Q D27 |
| 131 | Huadian size (c05, per tier, 0.07 too small, 8.5% chosen) | OD:L476, L490, L512, L529, L592 | PARTIAL: 72 por fixed on CDN; r3 FAIL list + Luan hoi still open (17/11 sweep) | batch at 8.5% |
| 132 | Tuần lục person page fixed template; flash on page turn; small avatar square border; name colours | OD:L479, L481, L503 | LIVE (fix-float on main) (17/11 sweep) | KR rows 2, 4 |
| 133 | VIỆC · <cung> palace visit box | OD:L482 | LIVE (kit-fig2 r8) | |
| 134 | Evening Bái kiến; Phế phi Lý figure; weather × buổi; blue tap box; 'Qua ngày'; update chip | OD:L484–488 | LIVE (close-bugs, jly) | |
| 135 | Pictures: action pictures with few people; story pictures may have people | OD:L492 | LIVE (act pictures complete on CDN; rule kept) (17/11 sweep) | |
| 136 | Evidence lines with real source; ranks; decimals; '..' marks | OD:L494, L495 | LIVE (fix-float + evidence-truth on main) (17/11 sweep) | |
| 137 | Tuần lục every page has a full-body figure (no page packing) | OD:L496, L511 | LIVE (fix-float on main) (17/11 sweep) | |
| 138 | Festival × contest pairs match | OD:L500 | LIVE (close-bugs) | |
| 139 | Ân sủng panel per reference shot; duplicate Sức condition | OD:L501, L510, L516 | LIVE (stage-slots, close-bugs) | |
| 140 | Tuần lục cover title: vertical old calligraphy d4 + Trân nữ seal | OD:L502, L517, L530 | LIVE (book-title) | |
| 141 | Promotion requires an exam; NPCs too | OD:L504 | LIVE (promo-exam) | |
| 142 | Son = direct promotion; daughter = exam; servant/mama roads = exams | OD:L525, L590 | LIVE (promo-rules + promo-skip on main) (17/11 sweep) | |
| 143 | Midday room brown; fireflies at midday; Emperor painting reward without chest | OD:L505 | LIVE | |
| 144 | One kit label/value table everywhere | OD:L506 | LIVE (kit-table + row-align on main) (17/11 sweep) | s8 row alignment → Q C14 |
| 145 | Stipend items real + chest; stipend skimming event | OD:L507, L508 | LIVE (econ-stipend + econ-items on main) (17/11 sweep) | item skimming → Q D6 |
| 146 | Header groups: left Sắc·Tài·Tâm cơ·Đức·Danh·Sủng, right Bạc·Sức | OD:L509, L515 | LIVE (header-danh) | |
| 147 | Neck black mark on figures | OD:L510 | LIVE (scene-light) | |
| 148 | ChatGPT audit setup | OD:L520–524 | LIVE (AGENTS.md) / RULE | |
| 149 | Figure background (silk hanging scroll A, rods, same size inside, crop wide robes, per-status motif) | OD:L526, L646, L649 | CLOSED: owner dropped painted scroll behind figures (OD:L1314) (17/11 sweep) | |
| 150 | Item events: item icon in dialog, fly to Tư trang / burn animation | OD:L527 | LIVE (item-events §64) | |
| 151 | People animations proposals (13-item list approved) | OD:L527, L610 | PARTIAL: promotion/demotion live; other 11 animations unwired (17/11 sweep) | |
| 152 | Event entrance animations (edict scroll); main-story frames by ORIGIN (9 styles); side-story frame ideas | OD:L528 | NOT DONE: origin frames + entrance animation (kit part + art needed) (17/11 sweep) | make sure D11 includes the 9 origin frame styles |
| 153 | Brown/sepia wash audit of every place | OD:L531 | LIVE (place-colour) | |
| 154 | Rank-title look (rank colour, glow on paintings only, vivid) | OD:L532, L702, L703 | LIVE (rank-title) | |
| 155 | Month calendar (3×10, fixed festivals, desk icon) | OD:L535–539 | LIVE (month-calendar) | |
| 156 | Act pictures: no faces; dark = gloomy mood for scheming, light = normal | OD:L542–545, L638 | LIVE (act pictures redrawn, on CDN) (17/11 sweep) | |
| 157 | 4 placeholder pictures + missing list | OD:L548–551 | LIVE (placeholders drawn; stand-ins marked "tam") (17/11 sweep) | drawing the missing ones → new D46 |
| 158 | Makeup: picked colours show exactly on her picture (lips, eyes, blush) | OD:L555 | LIVE (mk-colour on main; fits for 12960 pictures) (17/11 sweep) | |
| 159 | Thái y: monthly pulse, 'Mời thái y bắt mạch', early pregnancy, bribed physician | OD:L558, L625–629 | LIVE (thaiy on main) (17/11 sweep) | |
| 160 | Night-end pictures by mood, sound, new-day picture by season/festival | OD:L561–564 | LIVE (night-end on main, jne.js) (17/11 sweep) | |
| 161 | Art completeness: 4 age bands × every rank for every character | OD:L567 | LIVE (jartc.js; groups A, eunuch ranks, grown kids drawn) (17/11 sweep) | |
| 162 | Recipes learnt/bought; repeat fatigue; tastes; allergies; cheap teacher; 4 sub-styles; level-up grants a recipe | OD:L568–572, L575, L576, L675, L695 | LIVE (recipes on main, jrcp.js) (17/11 sweep) | |
| 163 | Story chapter labels 'Chương N · Hồi M' | OD:L581 | LIVE (chap-label) | |
| 164 | bạc road ⇒ equal-value other road (balance rule) | OD:L582 | LIVE (balance-pass on main; rule stays) (17/11 sweep) | outside-r2 added 13 twins |
| 165 | Pre-palace route (re-port onto main) | OD:L585 | LIVE (outside-r2-r2 on main, jkc.js) (17/11 sweep) | |
| 166 | Face reveal whenever the person appears in an event dialog | OD:L586 | LIVE (face-reveal) | |
| 167 | doat-giai pictures with the Emperor: keep | OD:L591 | CLOSED (keep) | |
| 168 | Pet decisions: life-save at Linh thú; label "No" | OD:L593, L613, L707, L708 | LIVE (pets on main) (17/11 sweep) | |
| 169 | Co-op pet help/harm/steal now | OD:L594 | LIVE (coop-pets on main); co-op rebuild = coop-thin (17/11 sweep) | |
| 170 | Thái hậu thỉnh an not flat +8; lowering events; personality-dependent | OD:L598 | LIVE (jtrong.js on main) (17/11 sweep) | |
| 171 | Personality groups + trọng (13 virtues) for everyone incl. player | OD:L599 | LIVE (jtrong.js on main) (17/11 sweep) | |
| 172 | Sims-like mood bar affecting odds/choices/how others see her | OD:L600 | LIVE (jmood.js on main) (17/11 sweep) | |
| 173 | Stipend skimming also items | OD:L601 | LIVE (econ-items on main) (17/11 sweep) | |
| 174 | Poisoning the Emperor / Thái hậu possible with risk | OD:L602 | NOT DONE: no player road to poison Emperor / Thai hau (rules only) (17/11 sweep) | |
| 175 | Emperor visits her palace and stays the night | OD:L603 | LIVE (jvisit.js on main) (17/11 sweep) | |
| 176 | Stolen clothes target worn/wardrobe outfit; re-issue; show odds | OD:L604 | LIVE (econ-items on main) (17/11 sweep) | |
| 177 | Girlhood belongings chest filling 6 slots | OD:L605 | LIVE (econ-items girlChest on main) (17/11 sweep) | |
| 178 | Promotion rewards (full set) + new servant reveal screen | OD:L606 | LIVE (promo-rules + small-art-wire on main) (17/11 sweep) | missing art: per-rank pendants/bangles/sachets, maid robes per maid rank |
| 179 | Header keeps only her info; others in room tabs | OD:L607 | LIVE (header shows only her info) (17/11 sweep) | |
| 180 | Sound by event group + voices | OD:L608 | PARTIAL: sound/music by group live; group voices not done (17/11 sweep) | |
| 181 | Event frames by group / main / side story | OD:L609 | PARTIAL: group hooks live; frame art per group/origin missing (17/11 sweep) | |
| 182 | 13 approved animations (slide in/out, promotion, demotion, dragged away, slap, death, pregnancy, birth, favoured, poisoned, alliance/betrayal) | OD:L610 | PARTIAL: 2 of 13 animations live (17/11 sweep) | |
| 183 | Update notes popup + Settings "Thông tin cập nhật" | OD:L611 | LIVE (update notes on main) (17/11 sweep) | |
| 184 | History + game-design expert workers → ideas, then build | OD:L612 | PARTIAL: memories live; remaining ideas parked (freeze OD:L1402) (17/11 sweep) | docs only on review/idea-history aa1714ed, review/idea-design 17b2ba71 (not on main) |
| 185 | Her own name black + gold glow on paintings, plain in UI | OD:L616, L704 | LIVE (rank-title) | |
| 186 | Calendar ideas (a)–(j); Trân nữ seal on every event frame | OD:L620, L621, L711 | LIVE (cal-plus on main, jmcal.js) (17/11 sweep) | |
| 187 | Hands/neck match face tone; player look1 rosy (ref Ngọc Lan) | OD:L622 | CLOSED: rosy skin removed by owner OD:L1305; tone match done (17/11 sweep) | |
| 188 | Monthly cycle; Kính sự phòng book; forge/read; calendar; co-op | OD:L632–635 | LIVE (cycle on main, jcycle.js) (17/11 sweep) | |
| 189 | Phế phi Lý stays when a rival is sent to Lãnh cung | OD:L641 | ON BRANCH npc-death-r1 PASS 5f58a715, held for j95 place record (17/11 sweep) | |
| 190 | All NPCs can die; replacements with NEW faces; some posts empty | OD:L642 | ON BRANCH npc-death-r1 PASS 5f58a715, held for j95 place record (17/11 sweep) | |
| 191 | Phế phi Lý side story | OD:L643 | LIVE (Ly side story in jreign.js) (17/11 sweep) | |
| 192 | Real side stories from NPC life goals | OD:L644 | ON BRANCH npc-roads-fx RUNNING (Foreman D); needs story14 first (17/11 sweep) | |
| 193 | No box around rank+name caption in person dialogs | OD:L645 | LIVE (rank-title §48.1c) | |
| 194 | End-of-day card-flip scene (tray, cycle greys out, carried to Emperor, pick, her extra animation); her knowledge only | OD:L651–656, L672 | LIVE (cardflip + flip-entry); co-op pick = coop-thin (17/11 sweep) | co-op pick still local (needs D21 B2) |
| 195 | Painted effects (sprites, black-bg screen-blend videos, alpha sheets) | OD:L662, L663 | LIVE (fxkit on main, jfxkit.js) (17/11 sweep) | |
| 196 | Night follow-ups: Kính sự phòng records, lạnh nhạt mockery, music from another palace, rằm/festival variants | OD:L666–669 | LIVE (night-end follow-ups in jne.js) (17/11 sweep) | |
| 197 | Co-op buổi timer (5 min default, 3/5/8, Tạm dừng both, generic waiting line, lag-safe deadline, pauses only for minigames) | OD:L678–680, L741–744, L757, L765 | LIVE (coop-timer on main); further co-op = coop-thin (17/11 sweep) | |
| 198 | Poem items as calligraphy; incense distinct colours; dress items without rack; chubby thiếu niên pets | OD:L682, L684, L685, L688 | LIVE (item-art r5 on CDN) (17/11 sweep) | |
| 199 | Big centre item display hi-res, transparent, no tile | OD:L686 | LIVE (item-big on main, kitItemBigSrc) (17/11 sweep) | |
| 200 | Makeup presets 8+8 (4 cool/4 warm), lighter đẹp lips, orange/coral; lips anchored per face | OD:L687, L747 | LIVE (mk-colour presets on main) (17/11 sweep) | |
| 201 | Scene pictures for landscape AND portrait (≥1536 px, focal point) | OD:L691 | RULE (applied; keep for new scenes) (17/11 sweep) | |
| 202 | Every art/work kind exactly 4 sub-styles; Công Dung Ngôn Hạnh 4 sub-styles too | OD:L695, L696 | LIVE (tuduc-sub + recipes on main) (17/11 sweep) | |
| 203 | 'Học thành tài' painted level-up scene | OD:L712 | NOT DONE: painted hoc thanh tai scene (needs art + fxkit wiring) (17/11 sweep) | |
| 204 | Perf budget: 129 MB first load first; Hiệu ứng Đầy đủ/Gọn + auto-Gọn; perf test in CI | OD:L713–719 | LIVE (first load 43 MB; perf test on main) (17/11 sweep) | |
| 205 | Painted animations for all moments (15-item list) | OD:L722–738 | PARTIAL: effect library live; many events not wired yet (17/11 sweep) | |
| 206 | CDNH works: 10 items per kind × 4 tiers with art, giftable | OD:L748, L760 | LIVE (tuduc-sub + tuduc-pic on main) (17/11 sweep) | |
| 207 | Draw 128 old-save player looks + add look1–4 as new faces; draw 56 promoted old-love men | OD:L749, L751 | NOT DONE: 108 player-look figures + 56 men still undrawn (CDN) (17/11 sweep) | |
| 208 | Foreign princess origin visible + ≥1 more with own story | OD:L750 | LIVE origin+story (jorigins.js); costume art WIP (17/11 sweep) | |
| 209 | 'Biếu quà làm lành' also accepts a work/item | OD:L752 | NOT DONE: Bieu qua lam lanh with item/work (jlux.luxGift ready) (17/11 sweep) | |
| 210 | Dress contest theme tags + visible luxury; luxury RANGE per occasion; deep xa xỉ system | OD:L753, L761, L762 | LIVE (luxury on main, jlux.js) (17/11 sweep) | |
| 211 | Weather redone with painted effects | OD:L754 | LIVE (weather-fx-one + fx3 on main) (17/11 sweep) | |
| 212 | Spread events across buổi, cap per buổi, histogram | OD:L766 | LIVE (spread-events on main) (17/11 sweep) | |
| 213 | Makeup final-look reveal scene | OD:L769–775 | LIVE (makeup reveal on main) (17/11 sweep) | |
| 214 | 8 vụng looks | OD:L778 | LIVE (vung looks on main) (17/11 sweep) | latest commit "vụng look = deliberate clumsy makeup" |
| 215 | Move to new account; re-open every worker | OD:L781 | LIVE (done by s8) | |
| 216 | Which account reset usage | OD:L782 | CLOSED (answered: no tool sees usage, H8 §8) | |
| 217 | Her figure's face hazy on stage | OD:L785 | LIVE (animation blur fixed); HD upscale rides on fig-cutout-clean (17/11 sweep) | |
| 218 | Rank colour in picker rows and every name+rank place | OD:L795, L821 | LIVE (rank-colour on main) (17/11 sweep) | |
| 219 | Odds explanation line one clear sentence | OD:L799 | LIVE (pick-hint on main) (17/11 sweep) | |
| 220 | Cloudflare token saved, CDN unblocked | OD:L800 | LIVE | |
| 221 | Hậu cung portrait: close top gap, widen frame | OD:L802–805 | LIVE (hc-portrait on main) (17/11 sweep) | |
| 222 | Gift picker as Tư trang picture grid + painted gift animation | OD:L807–810 | LIVE (gift-pick on main, gift animation) (17/11 sweep) | animation needs A2 |
| 223 | Label/value rows in one block share one label column | OD:L812–815 | LIVE (row-align on main) (17/11 sweep) | |
| 224 | Mood dialog picture per mood + icon corner; title with rank | OD:L817–821 | LIVE (mood-dialog on main) (17/11 sweep) | |
| 225 | Tap any item cell → kit item-detail; wear via button | OD:L823–826 | LIVE (item-info on main, jitd.js) (17/11 sweep) | |
| 226 | Correction: mood dialog picture = the CAUSE event's picture (e.g. tấn phong), per-mood pictures only as fallback; icon in a corner | OD:L827 | LIVE (mood-dialog cause picture on main) (17/11 sweep) | |
| 227 | Event dialog figure column capped per KIT §32.2 on every dialog; crop the figure (skirt OK, face always whole) instead of growing | OD:L829–833 | LIVE cap; feet-crop fix on review/fig-feet-crop-2 c269e2fc9 waiting review (17/11 sweep) | |
| 228 | Redraw Thỉnh an Hoàng hậu act picture (bad hands) + audit every act/event picture for malformed hands | OD:L835–838 | LIVE (thinh an art + hands audit on CDN) (17/11 sweep) | |

## 4. Older / handover-only items still open
| Ask | Src | Status | Where |
|---|---|---|---|
| Result sound win/fail on every result, iPhone unlock | H7:L87, PM:L339 | NOT DONE (Q D1) | |
| 844x390 stage name tags overlap regression | H7:L117, H8 §2 | BRANCH review/j59-fix-r1 (Q A1) | |
| Co-op broken list B1–B5 (item/kid steal + servant acts, host night + shared heir, Emperor death in co-op, festivals/NPC schemes include guest, exam seat caps) | H7:L80 | NOT DONE (Q D21) | |
| Real-phone UA test mode (rot.js host mode) | H7:L105 | NOT DONE (Q D22) | |
| Whole-game mole audit with demole_por.py | PM:L335 | NOT DONE (Q D23) | |
| consort-c12-ty5-a51 pale patch over eyes | PM:L337 | NOT DONE (Q D24) | |
| jk2b §7 veil/scar box follows jkpor zoom | PM:L337 | NOT DONE (Q D25) | |
| Toilette extra reaction buttons (Ghi hận / Mách Hoàng hậu / Tặng lại / Hỏi bí quyết) | H7:L41 | NOT DONE (Q D27) | |
| Fig export ≥1100 px (Fold stage upscales figures 1.43–1.53×) | PM:L223, H7:L102 | NOT DONE (new D44) | |
| Outside-route art gap: house/city paintings, Huynh trưởng civilian figure, house map | PM:L330, H8 §3 | NOT DONE (new D48) | B2 worker fixes only the 5 FAIL items |
| Small leftovers: jaudit 'Vì sao' trung y wording at Thỉnh an; 'Phi ???' in greet text and arc tab Mục tiêu; VP 'theo lòng nàng' ambiguity; two kit sample pages (?kit vs #kit) → one; "Đang cài" leftover; servant-road header Đức '!' | PM:L224, L226, L245, L270, L302, L308; OD:L369 | NOT DONE (new D47) | |
| Earrings / embroidered shoes item art; guard 4 indigo outfit; c02-t1-a18 grey skin | AM:L34 | NOT DONE (new D45) | owner never answered; drawable → draw (OD:L751) |
| Should consorts move by schedule/nature instead of random placeWhere | AM:L32 | NOT DONE (new D29) | that is j95 schedules |
| Tai mắt cell in the top bar | AM:L33 | CLOSED | Tai mắt now in Ân sủng panel (OD:L228); header only her info (OD:L607) |
| Water-bowl picture for the blood test; MƯU seal on route minigame | AM:L48 | NOT DONE (new D33) | drawable → draw |
| Her own allergy not modelled (recipes) | PM:L326 | NOT DONE (new D39) | |
| Time-to-HH question (median weeks, real minutes) | HO:L59 | CLOSED | owner set the pace (OD:L353) |
| Maid romance/marriage j42 | HO:L39 | LIVE (j42 'được ban gả') | |
| KIT_REQUESTS: risk/hint/kèm/seal kit parts | KR:L6 | LIVE (opt-render §53) | |
| KIT_REQUESTS: kitRelTable §52; small avatar without square frame | KR:L7, L9 | BRANCH fix-float r8 (Q A4) | |
| KIT_REQUESTS: one-column label/value table | KR:L8 | LIVE (kit-table §51) | |
| KIT_REQUESTS: K3_STATE chip hook | KR:L10 | LIVE (event-balance) | |
| KIT_REQUESTS: k3 top state row wrap rule | KR:L11 | BRANCH small-bugs-3 (Q A3, §31.2a) | close the KR row on PASS |
| dev/IDEAS_OPEN.md "Open" list is stale: items 1–9 are all decided/built | main dev/IDEAS_OPEN.md | housekeeping | coordinator moves them to Closed before the next "đoạn điều phối tuần này" |

## 5. Branch summary (BRANCH items, state at sweep)
- Session-8 queue A/B/C branches: see SESSION8_QUEUE.md (states there are authoritative).
- Unmerged branches with owner-approved work and NO queue entry before this sweep (all need re-port onto current main):
  review/schedules2 + wip/kit-j95 (D29) · review/palace-map incl. residence-art (D30) · review/difficulty (D31) · review/succession2 (D32) · review/routes (D33) · review/scheme-games (D34) · review/tutorial (D35) · review/rank + review/rank-ui (D36) · review/drag-curl (D37) · review/lost-items (D38) · review/appearance + review/items-earned (D39) · review/weather (D40) · review/places (D42) · review/pregnancy-art plan (D43).
- Unmerged and correctly dropped: review/seasons (rejected), review/scene-phone (cancelled), review/balance-old, review/main-next2, review/kiem2-notes, review/r5-notes (notes), review/khuecac + review/outside (superseded by outside-r2), review/gift-chest + gift-chest-wip (superseded by game-feel kitGain/kitReward — check its rank-set chest against promo-rules A9), review/person-acts(+wip) (superseded by kit-fig2 r8 — verify), review/hud-chance (superseded by hud-chance2), review/kit-audit, review/stories, review/schedules, review/schedules-audit (older j95 rounds), review/landscape-art (only a review note commit), review/m05-huadian, review/mole-audit, review/mole-fix, review/img-quality-art (art already on CDN), review/place-seasons (inventory; Dư đồ trưa on main).

## 6. Open owner questions (ask one at a time)
- From SESSION8_QUEUE §E: j72 bước vs Hồi · stage paper halo · Thái hậu title bronze vs plum · HT vs HH gold alike · Đáp ứng muted on paintings.
- Repo history slimming (new repo / filter) needs her consent (OD:L267).
- Ân tình cell in the header (needs an icon) (PM:L271, H7:L46) — likely closed by OD:L607 (header = only her info); confirm.
- Khuê các worker added younger-sister / boudoir-friend dresses — keep? (AM:L98).

## 7. UNASSIGNED / NOT DONE (one line each: short spec · source)
Already in SESSION8_QUEUE §D (D1–D28):
- D1 result-sfx: one distinct win/fail sound on every result surface, sound on by default, iPhone Safari unlock · H7:L87 — 17/11 sweep: LIVE; sound-on default = open owner question
- D2 item-art: poems as calligraphy scroll/sheet/fan (all subjects × 4), incense distinct colours, equipment dresses flowing no rack, chubby thiếu niên for 8 pets, 1024 masters · OD:L682–688 — 17/11 sweep: LIVE (item-art r5 on CDN)
- D3 item-big: centre-screen item display hi-res, transparent, no frame/tile; frame only in Tư trang · OD:L686 — 17/11 sweep: LIVE (item-big on main)
- D4 NPC death + replacement with new faces (some posts empty), Phế phi Lý stays in Lãnh cung until death, Lý side story · OD:L641–643 — 17/11 sweep: ON BRANCH npc-death-r1 PASS 5f58a715, held for j95 place record
- D5 real side stories: NPC life goals → side quests with rewards · OD:L644 — 17/11 sweep: ON BRANCH npc-roads-fx RUNNING (replaces D5)
- D6 econ-items: stipend item skimming (fewer/lower grade; charcoal/ice by rank), stolen clothes re-issue + odds, girlhood chest 6 slots · OD:L601, L604, L605 — 17/11 sweep: LIVE (econ-items on main)
- D7 personality groups + trọng (13 virtues) for everyone incl. player; Thái hậu archetypes; thỉnh an not flat +8; lowering events · OD:L598, L599 — 17/11 sweep: LIVE (jtrong.js on main)
- D8 emperor: poison Emperor/Thái hậu roads (taster/two-pot/touch checks); Emperor visits her palace · OD:L602, L603 — 17/11 sweep: PARTIAL: Emperor visit live; poison-the-Emperor road not built
- D9 header only her info; others' info in room tabs · OD:L607 — 17/11 sweep: LIVE (header-own on main)
- D10 update notes popup + Settings "Thông tin cập nhật" · OD:L611 — 17/11 sweep: LIVE (update notes on main)
- D11 presentation: sound by event group + voices; event frames by group/main/side (incl. 9 origin frame styles for main story, entrance animations e.g. edict scroll); remaining approved animations; §68 into every event · OD:L528, L608–610, L722–738 — 17/11 sweep: PARTIAL: jpres.js live; origin frames/voices/animation wiring open
- D12 Sims-like mood bar · OD:L600 — 17/11 sweep: LIVE (jmood.js on main)
- D13 spread events across buổi, cap per buổi, before/after histogram · OD:L766 — 17/11 sweep: LIVE (spread-events on main)
- D14 painted 'học thành tài' level-up scene · OD:L712 — 17/11 sweep: NOT DONE: painted hoc thanh tai scene
- D15 download-size (129 MB first load) + perf test in CI · OD:L714–719, PM:L223 — 17/11 sweep: LIVE (43 MB first load; perf test on main)
- D16 Tứ đức (CDNH) 4 sub-styles + CDNH works 10 × 4 tiers with art · OD:L696, L748, L760 — 17/11 sweep: LIVE (tuduc-sub on main)
- D17 luxury/xa xỉ system + dress-contest themes + luxury range per occasion · OD:L753, L761, L762 — 17/11 sweep: LIVE (luxury on main)
- D18 foreign princess origin visible + one more with story · OD:L750 — 17/11 sweep: LIVE origin+story; own-costume art WIP
- D19 'Biếu quà làm lành' accepts works/items of equal value · OD:L752 — 17/11 sweep: NOT DONE: Bieu qua lam lanh with item/work
- D20 weather redo with §68 painted effects · OD:L754 — 17/11 sweep: LIVE (weather-fx on main)
- D21 co-op B1–B5 · H7:L80 — 17/11 sweep: LIVE (coop-b1b5-fix); further co-op = coop-thin
- D22 real-phone UA test mode · H7:L105 — 17/11 sweep: LIVE (ua-test on main)
- D23 whole-game mole audit · PM:L335 — 17/11 sweep: PAUSED: review/mole-audit-r2; redo on top of repaint
- D24 consort-c12-ty5-a51 eye patch redraw · PM:L337 — 17/11 sweep: LIVE (redrawn on CDN)
- D25 veil/scar box follows jkpor zoom · PM:L337 — 17/11 sweep: ON BRANCH veil-zoom-r3 PASS d236f309
- D26 idea builds from DESIGN_IDEAS_1115 (30) + HISTORY_IDEAS_1115 (33): memories + hook ledger first · OD:L612, H7:L101 — 17/11 sweep: PARTIAL: memories live; remaining ideas parked (freeze)
- D27 extra toilette reaction buttons · H7:L41 — 17/11 sweep: LIVE (toil-react on main)
- D28 makeup final-look reveal scene (inside C6) · OD:L769–775 — 17/11 sweep: LIVE (makeup reveal on main)
Added by this sweep (D29–D49, appended to SESSION8_QUEUE §D):
- D29 schedules + ONE location ledger (j95): habits/intentions/surprises, trysts at hidden spots, S.roster + roster.js + Chép sổ, motive gate, ROSTER bot audit 30+ lives; re-port review/schedules2 (independent PASS 14/11) + wip/kit-j95 onto main · OD:L32–36, AM:L32 — 17/11 sweep: LIVE (j95 on main)
- D30 palace detail map + residence paintings: Dư đồ → PL 'nhat' courtyard by chủ vị rank → rooms with real people; 25 rooms × 16 variants per person; re-port review/palace-map (incl. residence-art 400 paintings) · OD:L134–140, L155, L158–166 — 17/11 sweep: PARTIAL: palace map live; residence bedroom+hall paintings per rank not drawn
- D31 difficulty modes Dễ/Vừa/Khó per life (Sổ luân hồi), identity-card row; re-port review/difficulty v8, re-measure with C7 · OD:L85, L128 — 17/11 sweep: LIVE (difficulty on main, jdiff.js)
- D32 succession choice card (Hoàng thái hậu / nhiếp chính / Nữ đế, conditions, full odds, epilogues) + Tiên đế băng hà art; re-port review/succession2 · OD:L88, L106, L124–131 — 17/11 sweep: LIVE (succession on main)
- D33 Lối riêng routes (tư tình, trốn cung, rời cung hợp lệ, ẩn dật) + trích huyết nghiệm thân + water-bowl picture; re-port review/routes, fix bot, escape 10–25%, vows harder · OD:L184, L190, L192, AM:L48 — 17/11 sweep: LIVE (routes on main)
- D34 scheme minigames Nghe ngóng/Truyền lời/Mặc cả/Thời cơ (abstract, skip, NPC plain odds); re-port review/scheme-games, wire j78/j9/bribe · OD:L192, L195, L199 — 17/11 sweep: LIVE (scheme-games on main)
- D35 new-player tutorial (guide mama, ≤12 steps, tips, on/off, replay; co-op separate); finish review/tutorial (2/3) on the current tab layout · OD:L227 — 17/11 sweep: LIVE (tutorial + tut-quests on main)
- D36 online leaderboard (review/rank: life + player ranking, guest code, Công danh, Worker+DO) + Bảng vàng/contest podium per 08:55Z + end-of-life card (review/rank-ui WIP) · OD:L281, L378 — 17/11 sweep: ON BRANCH rank-port-r2 blocked on kit parts; not on main
- D37 finger-drag page curl (bend with finger, spring back, flick, buttons curl, stiffer cover); re-port review/drag-curl · OD:L276 — 17/11 sweep: LIVE (finger-drag curl in kitBook)
- D38 lost items + item rivalry: extortion, bribed servants steal, plant to frame, Đồ thất lạc, tra xét; re-port review/lost-items (jlost) · OD:L108, L117 — 17/11 sweep: LIVE (lost-items on main)
- D39 appearance overlays: illness light/heavy, poisoning, slap/punishment, allergy rash (two-way, heals, veil), her own allergy in recipes; re-port review/appearance + review/items-earned (jrash) · OD:L107, L121, L124, L126, L130, PM:L326 — 17/11 sweep: PARTIAL: overlays live; her own recipe allergy not modelled
- D40 bad-weather outdoor-act risks (cold, slipping, pregnancy risk; umbrella/cape/sedan; on the act card; NPCs same); re-port review/weather with reviewer fixes (wxRiskWord via chanceW, '−') · OD:L348, L351, PM:L160 — 17/11 sweep: LIVE (weather-port on main)
- D41 her own servant promotions (Chưởng sự cô cô, Nữ quan, Thủ lĩnh, Tổng quản), capped by her rank, NPCs same · OD:L302 — 17/11 sweep: LIVE (promote-servants on main)
- D42 places plan leftovers: Dãy nhà cung nhân via edit of an approved scene (review/places), Hoán y cục / học đường reachable, A ca sở + Đông cung residences for princes · OD:L82, L86, L87 — 17/11 sweep: LIVE (places-port on main)
- D43 postponed appearance art: pregnancy figures 6 & 9 months, nun figure (xuất gia) 4 ages, dưỡng nhan glow, early grey strands, smallpox overlay (plan on review/pregnancy-art) — confirm with owner first since she postponed it · OD:L121, L122, L751 — 17/11 sweep: NOT DONE: postponed appearance art; owner must re-confirm
- D44 fig export ≥1100 px so Fold stage stops upscaling figures · PM:L223, H7:L102 — 17/11 sweep: NOT DONE: figures <=900 px; rides on fig-cutout-clean
- D45 small art: earrings + embroidered shoes item art, guard 4 indigo outfit, c02-t1-a18 grey skin, Emperor costume audit (no Qing feathered hat / cheongsam collar) · AM:L34, OD:L364 — 17/11 sweep: LIVE (small-art on main/CDN)
- D46 draw own pictures for every act/event still on placeholder (MISSING_PICS.md: acts 18/95, event e68 flowerBloom) + check Đoan ngọ banner/labels · OD:L444, L550, H7:L113 — 17/11 sweep: LIVE (placeholders drawn)
- D47 small-bugs-4: jaudit 'Vì sao' trung y wording at Thỉnh an; 'Phi ???' in greet text + arc tab Mục tiêu; VP 'theo lòng nàng'; one kit sample page (?kit vs #kit); "Đang cài" leftover; servant-road header Đức '!' check · PM:L224, L226, L245, L270, L302, L308, OD:L369 — 17/11 sweep: LIVE (small-bugs-4 on main)
- D48 outside-route art: house/city paintings, Huynh trưởng civilian figure, house map · PM:L330, H8 §3 — 17/11 sweep: LIVE (outside-art on main/CDN)
- D49 collection milestones: per-life item count → Sổ luân hồi titles at 20/50/100/200 + Phúc duyên +5/+10/+20/+35 once per life, lost if kiếp dở dang (replace jearn stand-in counter) · OD:L45, L46 — 17/11 sweep: LIVE (collect-ms on main, jcol.js)


## 8. 17/11 sweep (owner-bug-sweep, origin/main 7abaf07ac) — rows not editable in place above
Full verdict tables: dev/handover/reports/owner-bug-sweep.md. Ledger rows S2/S3 and §7 D-items were rewritten in place (status text ends "(17/11 sweep)").
- S4-resultsfx: LIVE (result-sfx); sound-on default is an OPEN owner question
- S4-844x390: LIVE (j59-fix on main)
- S4-coopB1B5: LIVE (coop-b1b5-fix); further co-op = coop-thin
- S4-uatest: LIVE (ua-test on main)
- S4-mole: PAUSED: mole audit on review/mole-audit-r2; redo on top of repaint
- S4-c12a51: LIVE (c12-ty5-a51 redrawn on CDN)
- S4-veilzoom: ON BRANCH veil-zoom-r3 PASS d236f309, needs kit sign-off + batch
- S4-toilbtn: LIVE (toil-react on main)
- S4-figexport: NOT DONE: figures still <=900 px; rides on fig-cutout-clean repaint
- S4-outsideart: LIVE (outside-art on main/CDN)
- S4-leftovers: LIVE (small-bugs-4 on main)
- S4-smallart: LIVE (small-art + small-art-wire on main)
- S4-schedules: LIVE (j95 schedules on main)
- S4-waterbowl: LIVE (water-bowl picture + routes on main)
- S4-allergy: NOT DONE: her own food/gift allergy to recipe allergens
- S4-kitreltable: LIVE (kitRelTable on main)
- S4-k3wrap: LIVE (small-bugs-3 on main; close KR row)
- S4-ideasopen: NOT DONE: move IDEAS_OPEN items 1-9 to Closed (coordinator)

## 9. Sweep 01/12 (N25, MAIN 220) — owner rulings OD lines 1403–2971 (one line per ruling, newest wins; line numbers = file lines of dev/OWNER_DECISIONS.md)
Source: OWNER_DECISIONS.md read in full, plus reports/od-audit-merged.md (NOT DONE / OWNER TO ANSWER lists there stay authoritative for build status). Format: topic: ruling · OD file line(s) · state (RULE standing / ORDER one-off / OPEN question / CLOSED) · replaces = older OD line(s) the ruling overwrites (law 14). 9 same-topic rows from different dates were collapsed to the newest; rows from §1–§8 on the same topic are superseded by the line here. Status LIVE/BRANCH is NOT re-verified by this docs sweep.
- two-way-law: Whatever the player has/does, NPCs have/do with the same costs and formula, and every NPC-only act must exist for the player ("hạ độc nó được thì tao cũng hạ độc nó được"). Restated with makeup as example; NPC agent loop AG1-AG6. · OD:L1403,L1530 · RULE · replaces L1403
- suc-khoe-ceiling: Sức khỏe = ONLY the falling Sức MAX ceiling (from 100, drops with age); Sức regen speed unchanged, no double cut. NPCs same. · OD:L1405 · RULE
- health-pregnancy-bundle: Build now: Sức khỏe + pregnancy bundle plus induced-birth drug (thuốc thúc sinh, baby born on recorded date), out of the parking lot. · OD:L1406,L1404 · ORDER · replaces L1404
- o-cu-conception: Ở cữ = 1 month blocking conception after a birth; REMOVE the permanent x0.7 conception cut. Close-birth cost carried by the Sức ceiling only. · OD:L1407 · RULE
- stage-figure-scale: Stage people at kit figure scale (full body ~85-90% of height, ratio ~.79), never shrink to fit; 3 people+pets must overlap/stagger. Hotfix after live 1aa0edb2 made figures far too small. · OD:L1408,L1460 · RULE · replaces L1408
- late-birth-blood-test: An innocent early/late ("lệch sổ") birth can be taken by rivals all the way to the blood test; innocent = backlash on accuser. Two-way. · OD:L1409 · RULE
- ios-install-first: Bug: iPad game downloads twice (Safari then Home Screen); worker ios-install-first. · OD:L1411 · ORDER
- chonso-tabs: Chọn sổ has two kit tabs: solo (3 sổ) / co-op (3 phòng hảo hữu). · OD:L1412 · RULE
- courtyard-source: Courtyard pictures from Phượng Lệnh, grade nhất, all 4 seasons x 4 buổi + festivals + mourning; states PL lacks are PAINTED by Foreman C, never fall back to ordinary picture. C paints only missing states. · OD:L1415,L1474 · RULE · replaces L1413,L1269
- map-frame-painted: Replace CSS leather map frame with a PAINTED Magnific frame (new style, samples first), one kit part for all map views. · OD:L1416 · ORDER
- map-aca-so-label: Bug: Dư đồ "A ca sở" locked label placed oddly in the middle of other palaces; fix placement/area. · OD:L1417 · ORDER
- figure-frame-gap: Every full figure in a frame: top gap = bottom gap (Emperor touching frame top on VIỆC Thanh minh). · OD:L1417 · RULE
- option-no-empty-space: Whenever an option/button row would leave empty space, switch to small square avatar/button form at once (kit, whole group). · OD:L1417 · RULE
- map-grey-labels: Dư đồ places farther than khắc left = GREY label, still tappable (walk-spill); real locks keep lock + reason. · OD:L1418 · RULE
- death-no-shield: Death is a game feature: keep childbirth death rate (~8%) for all; never add protective shields/softening to death rules unless she asks. · OD:L1419 · RULE
- chonso-so-may: Sổ mây (Giữ sổ trên mây / Nối sổ) shown in the Chọn sổ panel, also kept in Thiết lập. · OD:L1420 · RULE
- stage-room-only: Hành sự stage = her own room only; people never overlap, each has a fixed spot; outdoor places only on Dư đồ last level. · OD:L1421 · RULE
- courtyard-multihall-only: Courtyard level only for places with several halls; single-hall places (Thái Y Viện) go straight in. · OD:L1422 · RULE
- chonso-play-picker: "Chơi một mình" must open Chọn sổ (solo tab); "Cùng hảo hữu" opens co-op tab. · OD:L1424 · ORDER
- images-cloudflare: All images on Cloudflare, not git; git still holds ~1.3 GB images -> worker img-cleanup (git rm forward, allow-list check, no history rewrite unless she asks). · OD:L1426 · ORDER
- rejected-images-deleted: Rejected/unused images stored NOWHERE; only approved art kept on Cloudflare; ask before deleting anything referenced live. · OD:L1427 · RULE
- fest-fx: Fireworks only on Tết + Giao thừa evenings, never ordinary evenings; fx must match current buổi/event; indoor/outdoor irrelevant; quiet lanterns on lantern festivals. · OD:L1428 · RULE · replaces L1423,L1425
- flip-tray-style: Card-flip tray + room backdrop (cf-gplate-*) still not game painting style (3rd complaint); Foreman C repaints per STYLE_ANCHOR, samples first, same file names. · OD:L1429 · ORDER
- kit-size: Kit frame sizes S/M/L/XL by content approved; person + event picture in every frame; size S KEEPS avatar/portrait pendant frame, M/L/XL full figure; event pics use standard kit sizes, focal crop keeps subject visible. · OD:L1431,L1430,L1440 · RULE
- kit-narrator: Narrator of a frame without own person = the NAMED palace official whose office covers the topic (Giáo tập ma ma, Chưởng sự cô cô, Quản sự ma ma, Tổng quản thái giám, Kính sự phòng); topic->office map in BAL. · OD:L1432 · RULE · replaces L1431
- place-side-columns: Dư đồ map, courtyard level and every full-screen place show the SAME left+right info columns as her own room (one kit layout). · OD:L1433 · RULE
- weather-sprites: Snow and fireflies redone to look real (soft round flakes, glowing points), painted by C; look approved but needs perf pass (no frame >33 ms, within 2 ms of off). · OD:L1434,L1443 · ORDER
- palace-voice: Palace voice approved: lines fit listener rank; Emperor says "nàng" at low Sủng, "ái phi" at high; short result toast + Sổ ghi full info, literary lines in events/TIN/Tuần lục (Tuần lục literary only, no number rows). One address function, varied pools. · OD:L1435,L1458 · RULE
- ai-narrator-pools: AI narrator: now = large pre-written varied line pools; LIVE runtime AI narrator stays PARKED. · OD:L1436 · RULE
- coop-contest: Co-op contests broken (two invitations, double prizes); fix plan: host rolls ONE plan. · OD:L1438 · ORDER
- stage-slots-fixed: Fold shows 2 people per view at FIXED slots (puzzle pieces, snap, never shift); pets at fixed spot per owner slot; wide skirts may overlap, bodies stay at slot centres. Live Fold still showed 3 overlapping. · OD:L1439,L1442 · RULE
- coop-one-world: Audit co-op for any system where each side computes own number; principle: one shared fact = one host-computed value. · OD:L1441 · ORDER
- names-unique: Every person has a UNIQUE ancient-Chinese court-style name; no Vietnamese-looking surnames; one name pool/generator; migrate old saves. · OD:L1445 · RULE
- origin-cards-bigger: Origin/identity cards grow to span background width, bigger picture+text, every picker and device. · OD:L1446 · RULE
- coop-priority: Co-op bugs TOP priority; every change ships solo+co-op with both reading same number; two shared stores only: KIT and ONE CORE; land one-core branch and add guards to quickcheck. · OD:L1447 · RULE
- face-picker-auto: No tabs: face set chosen automatically by identity (cung nữ 52 faces; consort 84, today only 32). · OD:L1448 · RULE
- figure-cutout-bug: Figure cut-out still bad (warped face, dark neck streak, holes); URGENT, hi-res clean cut-out, never above native size. · OD:L1449,L1450 · ORDER
- huadian-size: Hoa điền too big; one size rule relative to the face, whole group. · OD:L1451 · ORDER
- figure-anatomy: Anatomy audit of every figure image (hands left/right, fingers, arm continuity) and fix all. · OD:L1452 · ORDER
- figure-no-back-pose: NO full-body figure turned back looking over the shoulder; replace all, reviewers FAIL it. · OD:L1453 · RULE
- figure-cutout-method: Magnific credits approved for clean cut-outs: upscale, bg removal, rim clean, scale down, QA scan; superseded by transparent-bg generation where possible. · OD:L1454,L1457 · RULE · replaces L1454
- newgame-flip-bug: Bug: on a NEW game, card-flip screen opens right after picking identity; flip only at start of tối. · OD:L1455 · ORDER
- fold-slots-shift: Fold 2-slot table: shift BOTH slots right a bit so left figure is fully inside stage, centred in free width; pets beside owner. · OD:L1456 · ORDER
- figure-transparent-bg: Generate every figure/sprite directly on TRANSPARENT background (test Magnific gpt-2-6 first); fallback to flat bg + removal. · OD:L1457 · ORDER
- figure-repaint-all: Repaint ALL figure images if needed: one consistent set, transparent, sharp, feet/shoes never cropped; check code crop. · OD:L1459,L1492 · ORDER
- stage-no-rollback: Owner chose NO rollback of 1aa0edb2; wait for stage-figsize hotfix worker. · OD:L1461 · CLOSED
- card-picture-every: Little text -> small card/picture; every card/row/today/goal list item has a picture (Thỉnh an Hoàng hậu, festivals); missing art = fallback + art request to C. · OD:L1462,L1464 · RULE
- header-tabbar-bug: iPad: 8-tab bar leaves empty strip below; header dots/chips missing, Bạc/Sức cut off. · OD:L1463 · ORDER
- makeup-glow-rim: Light/glow never covers a face or figure, only rim light outward; makeup reveal = full figure on room background then zoom to close-up, no round frame. · OD:L1466 · RULE
- room-painting-desat: Lower that makeup-room painting saturation slightly, check sister paintings, same CDN name. · OD:L1467 · ORDER
- minigame-layout: Wide screens: left column = HER full figure live in current outfit, prop small; FOLD portrait: no left figure, only mini-game full width. · OD:L1468,L1465 · RULE · replaces L1465
- grey-options: Never hide a known option for time/cost; show GREYED with reason chip and when it reopens. · OD:L1471 · RULE
- standin-marker: Every stand-in picture shows one small kit "tạm" marker, auto-disappears when correct art exists. · OD:L1472 · RULE
- time-spill: Per-buổi "không kịp" gates become per-DAY check with spill; guard test in quickcheck. · OD:L1473 · RULE
- courtyard-hall-pins: Hall pins only on buildings that exist in that PL picture (per-picture hotspot map); unpainted halls via bottom list; pick PL nhất courtyard matching halls; answer her which PL palace. · OD:L1474,L1470 · ORDER · replaces L1470
- place-names: Every hall/pavilion/garden spot gets a poetic Hán-Việt court name; generic role only as subtitle; one place-name table. · OD:L1475 · RULE
- golive-hourly-batch: Go-live = hourly batch: main merges all reviewer-PASS branches, one quickcheck + co-op tests, FF-push; bisect failures; urgent fixes batch of one. · OD:L1476 · RULE · replaces L1370(a)
- chapter-priority: Story ch1-4 first and polished for every origin; later chapters written during play; all features complete; UI unified; missing art later. · OD:L1477 · ORDER
- no-speed-reward: Remove 'earlier attempt' tie-break; NPC agents never act before player sees the info; audit every first-come rule. · OD:L1478 · RULE
- makeup-scoring: No palette warning of diêm dúa; remove dotted guides, freehand, strict hidden ideal, vụng clearly more than 8%; diêm dúa earned by choices, vụng by play; funny but visible; per-portrait brow anchor. · OD:L1480,L1469 · RULE · replaces L1469
- night-defense: Flipped consort gets 'Giữ chân Hoàng thượng' with own roll; success drops attackers one odds rung. Rebalance Tranh sủng vs Chặn ngự giá into real trade-offs (BAL, bots). · OD:L1482 · RULE
- makeup-anchors: Brow/cheek/lip anchors per face verified on every face; guide misplaced; refit waits for C's full figure repaint, then one pass; check runs on new images. · OD:L1482,L1517,L1518,L1520 · ORDER
- talent-growth: Talent starts too high (~75) and hits 100 too fast; retune so 100 is lifetime mastery, NPCs same. · OD:L1483 · ORDER
- emperor-favoured-art: Each month Emperor has one favoured and one disfavoured art; in flip-scene choices favoured art raises odds, disfavoured lowers (NPCs same). · OD:L1484 · RULE
- stat-balance-by-origin: Balance ALL starting stats/growth to fit each origin; history expert check; one BAL table; proposal first. · OD:L1485 · ORDER
- grade-chip-on-item: Grade chip on item picture edge everywhere (kitItem), instead of grade line. · OD:L1486 · ORDER
- coop-thin-guest: Co-op architecture = host-authoritative thin guest (option 2) only, part by part A-H; solo untouched. · OD:L1487,L1489 · RULE
- arch-disclosure: Any structural/architecture choice must be shown to owner up front with long-term gains/risks BEFORE building. · OD:L1488 · RULE
- residence-rooms: Pictures per PLACE: every residence of every rank has CHÍNH ĐIỆN and PHÒNG NGỦ; count = rank seat cap; Hành sự stage = bedroom of HER residence; visiting = that residence's reception room. · OD:L1491,L1490 · RULE · replaces L1490
- coop-no-patching: No more option-1 co-op patching; coop-stable, coop-contest-fix r3, night-final co-op parts PARKED; solo fixes at the root with whole-family scan. · OD:L1493 · RULE
- coop-schedule: Thin-guest in waves: A alone, then B+D, C, E, F1-F6, G, H; each own worker+reviewer. · OD:L1494 · ORDER
- main-also-works: Main keeps fixing unfixed owner bugs itself; owner away ~3 days; spread jobs where possible. · OD:L1496 · ORDER
- eunuch-robes-calm: Redraw eunuchs in rank-appropriate calmer colours. · OD:L1497 · ORDER
- chonso-dialog-broken: Fix Chọn sổ dialog at kit level: empty left column, Sổ mây buttons with words breaking letter-by-letter, "???", cut picture; no word ever breaks inside a button. · OD:L1498 · ORDER
- gate-zero: GATE ZERO at top of every START_*.md: before any worker/brief/answer check if already done/in rules; briefs start with "PRIORITY #1 CHECK:" line; reviewers FAIL without. · OD:L1499 · RULE
- duplicate-rule-hunt: Foreman B ONE CORE job: hunt every second table/number per concept, keep one BAL source, extend guard. · OD:L1500 · ORDER
- rank-dress-distinct: Consort of any rank clearly not a maid; each tier visibly richer; maids one plain uniform look. · OD:L1501 · RULE
- prio1-tool: dev/tools/prio1.sh summary line pasted in chat every time main opens a worker or says đã có/chưa có. · OD:L1502 · RULE
- weather-size: Falling petals too big and fly over top bar/chips: natural small size, stay inside stage picture. · OD:L1503 · ORDER
- book-figure-left: Book/page figure column hugs LEFT edge, narrow; right text frame wider (text size unchanged). · OD:L1504 · ORDER
- tuanluc-sync: Fix Tuần lục: Lối riêng line repeats 9x, unexplained, other people's deeds filed on her page. · OD:L1505,L1506 · ORDER
- relation-table-on-paper: Relation table on book page has no purple band/white card; sits on paper. · OD:L1507 · RULE
- no-filler-line: Remove filler "mấy việc vặt trong tuần chưa ghi riêng"; every change gets real cause line. · OD:L1507 · RULE
- newgame-state-leak: Brand-new game inherits scars/veil from other game played in same app; reset per slot. · OD:L1508,L1506 · ORDER · replaces L1506
- fig-rank-match: Figure dress tier must equal rank exactly (Hoàng hậu = phoenix crown); missing tier art = art request. · OD:L1509 · RULE
- log-everything: Sổ ghi/Tuần lục keeps EVERYTHING incl. every KẾT QUẢ card in full. · OD:L1510 · RULE
- result-row-cause: Every Được/Mất/Kèm row names cause; others' news in separate "Tin trong cung" block. · OD:L1511 · RULE
- fig-manifest: Live FIGURES manifest lost entries; rebuilt (1296/2112) uploaded after she approved cdn_sync permission. · OD:L1512,L1531,L1522 · CLOSED
- minigame-no-clutter: Remove PHẦN/HỒI/CÒN chips and "Hôm nay" block from mini-game frames; fit without scrolling. · OD:L1513 · RULE
- makeup-hoi-phoi-do: Build now: makeup in Hội phối đồ with hidden tone per theme she can scout; NPCs same rule; per-person makeup taste. · OD:L1514 · ORDER
- makeup-no-tone-label: Makeup presets show only group name, never "(sắc lạnh)/(sắc ấm)". · OD:L1515 · RULE
- fullscreen-backdrop: Full-screen scene backdrop fills edge to edge, button on backdrop (no black band), close-up never cut. · OD:L1517 · RULE
- makeup-picked-colour: Picked colours must show on her portrait/figure (8 colours, 4 cool+4 warm); level changes application, never hue. · OD:L1519,L1552 · RULE
- opt-card-size: In one dialog all option cards have SAME picture size/shape. · OD:L1523 · ORDER
- map-full: Portrait Dư đồ must fill edge to edge; toolbar row and side columns are overlays ON the map. · OD:L1524 · ORDER
- app-full-width: App fills full screen width on every device (kit padding only); fix shared scale rule, one fix for all devices. · OD:L1525,L1526 · RULE
- makeup-overlay-pinned: Makeup layer belongs to HER figure element, never drawn on others. · OD:L1527 · RULE
- npc-toil-ag: Order to Foreman C: AG-TOIL = NPC dress-up/makeup via same formula, look drawn on their own figure; symmetry audit #2 of every act added since two-way-acts. · OD:L1530 · ORDER
- stranger-silhouette: KEEP grey silhouette + "Người lạ" for strangers met on stage; she learns them by talking. · OD:L1533 · RULE
- npc-look-react: She must be able to react to an NPC's look (khen/chê/im lặng) with same effects as NPC reactions to hers. · OD:L1535 · RULE
- residence-coresidents: Each chủ vị at most 2 co-residents (1 Đông + 1 Tây, own rooms); player below chủ vị is also assigned to a chủ vị; Ngọc Thanh các only if all full. · OD:L1536,L1532 · RULE · replaces L1532,L41
- seat-table: Seats: Hoàng hậu 1, Hoàng quý phi 1, Quý phi 1, Phi 2, Tần 3 (max 7 chủ vị); BAL.seat only; nobody demoted. · OD:L1538 · RULE · replaces BAL.seat
- fig-headtop: Figures aligned/scaled by HEAD TOP to feet, not hair/pins/crown (headwear sticks above). · OD:L1539 · RULE
- silhouette-slot-exact: Grey silhouette stands EXACTLY where (same centre, feet line, head-top line, spacing) the real figure of that slot stands. · OD:L1540,L1544 · RULE
- harem-cap: Harem cap 20; new game STARTS ~12, grows by tuyển tú and maids raised to rank. · OD:L1545,L1541 · RULE · replaces L1541
- staff-cap: Servants per rank down via existing BAL.promo.cap; lowest rank = 1 servant; fix second table capOf(). · OD:L1549,L1497 · RULE
- figure-sets: 4 player identities get full consort set and merge into 36 consort pool; retire separate mama art (ma ma = maid identity at age). · OD:L1549 · ORDER
- makeup-levels: 6 results: mặt mộc (no layer), vụng, vừa (=current đẹp layer), đẹp (new, between), tuyệt (redrawn luminous), diêm dúa (overdone); one 6-panel sheet. · OD:L1550,L1546,L1548,L1537 · RULE · replaces L1548,L1546,L1537
- makeup-vung-look: Vụng must stay pretty: small soft faults (smeared lip/cheek), never thick brows, never clownish; samples from real renderer. · OD:L1551,L1534,L1521,L1519 · RULE · replaces L1521,L1534
- makeup-names: Final names: Mặt mộc / Vụng về / Đoan trang / Kiều diễm / Khuynh thành / Diêm dúa. · OD:L1554,L1553,L1516 · RULE · replaces L1516,L1553
- coop-morning-report: At her ~8 AM: send final makeup sample sheets and short co-op thin-guest status A-H (who holds what). · OD:L1555 · ORDER
- person-opt-card: In person dialogs every action card is one size with TALL RECTANGLE (3:4) picture filling the card; no square form. · OD:L1557 · RULE · replaces L1523
- who-is-where-source: Who is at a place comes from ONE source (j95 place record) for both people list and every arrival/stay text; caption written after reconcile (bug: Emperor named but not present). · OD:L1559 · ORDER
- scene-caption-legibility: Every text drawn over a painted backdrop (stage caption, Dư đồ, courtyard, event stage) needs bigger kit text plus a kit backing plate; one kit part. · OD:L1559 · RULE
- greet-name-exchange: Lower rank always names herself on greeting; higher rank's name known at once if rank/title unique or public, else by trait (kiêu ngạo/lạnh lùng no name). Applies NPC<->NPC and NPC->her; result line says why no name. · OD:L1560 · RULE
- npc-approach-at-place: Each buổi every NPC at a place spends its OWN khắc picking whom to approach (by trait/bonds; strangers at random like she does), then uses the same person-dialog options; costs THEIR khắc; not everyone every buổi. Fold into AG-MEET reusing j24. · OD:L1561 · RULE
- trait-hiem-doc-rename: Trait "Hiểm độc" renamed "Xảo quyệt" everywhere player-visible; behaviour unchanged; old saves mapped; list other pre-judging trait names for her, rename none without her. · OD:L1562 · RULE
- trait-pool: ONE shared trait pool for everyone (no per-group traits), split FEMALE/MALE pools with same formulas; Emperor and Thái hậu keep own sets. Each person draws exactly 3 traits, one per group: Tính tình / Lòng dạ / Chí hướng. · OD:L1563 · RULE
- show-why-number: Every result box and Sổ ghi line showing a changed number also shows WHY in one short line (named factors when known, generic when unknown); shown number = applied number; one kit part. · OD:L1564 · RULE
- voice-by-tinh-tinh: Every spoken line and narration about a person takes the tone of that person's TÍNH TÌNH trait; pools by situation x tính tình (>=10 lines each), no repeats, cổ trang per VANPHONG. After the 3-trait table lands. · OD:L1566 · RULE
- trait-list-24: The 24-trait list stands (4 symmetric pairs per group, e.g. Thật thà<->Xảo quyệt, Thanh liêm<->Ham lợi, Rộng lượng<->Thù dai); pairs replace the earlier 17-trait lists of the 3 groups. · OD:L1567 · RULE · replaces L1563
- trait-balance-law: Every trait has a usable good side AND a cost for player and NPCs (e.g. Ham lợi buyable but sells to highest bidder); each row in the ONE trait table lists gain+cost; reviewer FAILs a trait only good or only bad. · OD:L1567 · RULE
- toil-tease-dialog: VIỆC rival-tease bugs: ONE reaction line only; no mechanic numbers in story text (effect goes to 'why' row); reply options must fit being mocked; person event dialog must use kit T3 layout (figure left, banner top-right), never a full-width band. · OD:L1568 · ORDER
- status-column-width: Dư đồ right status column narrower, fits content; every card same width and aligned; same-kind cards same height; info boxes taller by content; one kit width on all screens. · OD:L1569 · RULE
- map-me-marker: Her "you are here" marker brighter with glow and livelier squash-bounce bob; size about +5% (2-8%); one kit value; reduced-motion respected. · OD:L1570 · ORDER
- map-bang-marker-look: Dư đồ yellow "!" badge: bright fresh yellow, glow, occasional shake/bounce, reduced-motion static, a little bigger (~+25%), visible at fit-all. · OD:L1570,L1591,L1606 · ORDER
- minigame-no-snap: Embroidery trace snapped stroke to the path; stitch must follow her finger, score by real distance (tolerance from BAL); audit EVERY minigame for auto-correct/uncheatable input; re-measure Tuyệt phẩm 20-30%, feel 'vừa'. · OD:L1571 · ORDER
- learn-scene-black: Never a black scene: every scene/transition shows a real picture or kit fallback, preload, never request a missing file; scenes play one at a time (made item, level-up, buổi transition, next VIỆC). · OD:L1572 · ORDER
- kyt-nguyet-567: Menstrual length must be rolled 5/6/7 per (person, month), not fixed per person for life; all readers use the same per-month length; old saves keep working. · OD:L1573 · ORDER
- learn-scene-art-per-subject: One "Học thành tài" painting PER SUBJECT (every tài nghệ and Công/Dung/Ngôn/Hạnh), file img/scene-thanhtai-<k>.webp; falls back to skill card art until it lands. · OD:L1574 · ORDER · replaces L1574
- tainghe-info-strip: No separate info band under tabs: "Cách học" becomes ⓘ at right end of tab bar; Đức/luật Đức go into the Tứ đức section header; whole family of tabbed screens. · OD:L1575 · ORDER
- statbar-badge-removal: No "!" badge on top-bar stat cells (Đức, Danh, etc.); info stays in tap popup; map place "!" is separate and stays. · OD:L1576 · ORDER
- makeup-items-ration: PARKED build spec: makeup items by rank ration, owned slots, run out, borrow/beg/rush-buy/steal, can be poisoned, Emperor bestows rare cosmetics; ART NOW: item list with quality-tier names, then painted. · OD:L1577 · ORDER
- balance-no-easier-with-rank: Climbing ranks must NOT make life easier; high ranks feel as tight as low (bigger allowance comes with bigger costs); bot pressure per rank roughly flat. · OD:L1577 · RULE
- map-fit-all-zoom: Dư đồ default view fits the whole palace map; +/- still zoom; all sizes. · OD:L1579 · ORDER
- map-place-count-me: Her current place shows count including her: "Ta + N bóng · K khắc"; alone "Chỉ có ta · K khắc"; other places unchanged. She picked option 1. · OD:L1580,L1582 · ORDER
- map-edges-weather: Dư đồ: wide soft fade on left/right edges, thin fade top/bottom; room weather effect plays on Dư đồ; pan bounds let map edge sit flush against overlay frames. · OD:L1581 · ORDER
- map-portrait-layout: Portrait Dư đồ: 4 people cards in one row above the map, Ân sủng + Nguy hiểm chung row below, map zoomed to free height, leftover space shows day's sky by weather; landscape keeps side column. Approved. · OD:L1586,L1603 · RULE
- map-bang-source: Every Dư đồ "!" comes from a real NPC agent's own deed; NO minimum and NO cap per buổi (all real happenings show, filtered only by Tai mắt); a finished happening's "!" disappears; rare world events only if real for everyone. · OD:L1587,L1616 · RULE · replaces L1583
- npc-agent-full-parity: NO one-action slices: every NPC group gets the WHOLE option set the player of that group has, same buttons/formulas/costs/consequences, chosen by own traits/needs/odds; fill all missing acts without approval; includes minigames. · OD:L1588,L1595,L1617,L1626 · RULE
- makeup-lips-mask: Makeup lips: no visible outline, edge softly feathered; every makeup layer clipped to per-face mask (outline minus eyes, never on eyes/background); small ask = small change. · OD:L1589,L1590 · RULE
- npc-day-plan: Coordinator design choice (she asked, not ordered): each NPC draws a day plan at start of day, weighted by stats/needs/traits/goals; places follow the plan; she said free to improve. · OD:L1592 · OPEN
- world-events: World events use CENTER kit pop-up at start and end (+her options, Tuần lục line), build all 8+3 and research more; Dư đồ NEVER carries a world-event "!". · OD:L1593,L1599,L1600 · RULE
- questlines: Main/side questlines for everyone (existing rules OD:L644/L1072/L1243/L1252); her options to help or sabotage NPC goals; her pick = option 1 audit and design now, build after current work. · OD:L1601,L1608 · OPEN
- balance-core-approved: balance-core §7 approved as written, Sủng growth unchanged; unblocks balance-core r2b, night-final-r2, night-ledger-r1 in that order. · OD:L1602 · ORDER
- account-c-art-plus: Account C does ALL drawing AND, with free seats, takes other non-art jobs like any foreman (hourly load check includes C). · OD:L1607 · RULE
- pcard-facts: Person card: known-fact rows show the FACT first, short; date/who found it behind tap on dotted-underlined fact; keep rows; top block scrolls inside own frame; act-card picture boxes one kit size with real picture. · OD:L1609,L1614,L1629 · ORDER
- rejected-images-storage: Rejected/unused/sample/review images NEVER committed to git or on main CDN paths; only under CDN img/_review/<topic>/ and deleted after verdict; only APPROVED art stays. · OD:L1611 · RULE
- cast-size-staff-caps: Cast of 47 and relationship tracker question OPEN; staff caps (Phi 2+1, Quý phi/Hoàng quý phi 3, Hoàng hậu 4, eunuchs from Tần up) with "Bớt nữa đi" total lower; her OK pending. · OD:L1612,L1632,L1636 · OPEN
- grand-endings: Per story branch: 4 grand endings (with thiện/ác variants, collectable titles) + 2 kỳ ngộ, no separate normal endings; NO destined ending per life (all reachable, choices narrow the set); title carries to next life; branch chart in Sổ luân hồi only; NPCs same. Design first. · OD:L1613,L1618,L1624 · RULE · replaces L1613(rule 1)
- makeup-vung-looks: Vụng về = two variants 50/50 (A clumsy: old lips, blurred round white blobs on cheeks; B clown = old Diêm dúa-v7 look); she picked pick-sheet cell 5 (opaque .7, mixed 50%/75% blobs); other levels v8 approved. · OD:L1615,L1620,L1673 · ORDER · replaces L1645,L1660,L1667
- tin-bao-ui: Tin báo: top-bar '!' blinks, tap opens card in informer's voice, names source ("Tai mắt báo"); arrival follows real Dư đồ walk (near next khắc, far later); "Tai mắt N" tappable list of WHO, each row says if informer is her Tai mắt. · OD:L1616,L1649,L1652,L1668 · RULE
- own-maids-live: Her own maids/servants act on their own for her (scout, report, watch) by loyalty/traits/needs; disloyal may sell her out; results via Tin báo; manual "Sai đi dò la" stays. NPC masters' maids same. · OD:L1619 · RULE
- npc-clock-per-khac: NPCs keep a buổi plan but re-decide per khắc only when affected (news, her arrival, happening, summons); every step costs khắc; ONE shared clock, no NPC ahead of her; a talk she accepts costs ONE khắc total for both, declined costs only NPC's. · OD:L1625,L1638,L1641,L1642 · RULE · replaces L1621
- no-lies-to-her: News brought to her by HER servants/Tai mắt is always TRUE (may slack or sell out, failed scouting reported); schemers' lies (bribed physician, rumours, frame-up) stay. · OD:L1627,L1648 · RULE
- bubble-talk: Speech bubbles over NPC heads (speech only, no thoughts, big line banks, gold bubble for servant report) are PARKED under feature freeze; Tin báo badge part goes on. · OD:L1628 · OPEN
- loading-words-cotrang: Every loading/wait/progress line literary cổ trang per VANPHONG (e.g. "đang mở cửa cung"). · OD:L1630 · ORDER
- place-header-count: Place header shows "[group icon] N" in the same kit chip plaque as corner chips, no long text; counts visible+left+right = N. · OD:L1633 · ORDER · replaces L1610
- makeup-levels-xa-xi: Drop Diêm dúa as a level (Khuynh thành = max, name only no number); xa xỉ judged only at events as ONE total (outfit+jewelry+makeup+pet), makeup values on same scale as outfit; shown in Tư trang, room panel, Dư đồ as gold-calligraphy "Xa xỉ". · OD:L1634,L1639,L1643 · RULE
- npc-minigame-hand: NPC minigames: hidden per-NPC hand ceiling rolled per minigame, then same mgTier ease; strong hands rare, weak worse than her; owner-only Thử tay calibration (3-5 rising rounds) sets bands for all players; every NEW minigame ships its link; all 30 first. · OD:L1640,L1650,L1654,L1659 · RULE
- rank-name-kit: Two kit forms only: STACKED (title/rank/name) on avatars, portraits, figure feet; ONE LINE only in result lines and Tuần lục; never rank twice. · OD:L1646 · RULE
- more-chip: '+N people' chip: bottom-left and bottom-right corners of visible stage, text "+N", icon = group of 3 grey silhouettes (man/woman/child) with clear gaps; group-icon version approved. · OD:L1647 · RULE · replaces L1584,L1597,L1610,L1631
- looks-weather-filters: Weather per khắc follows season naturally (not made rare), covers EVERY kind each with own effects; smudge nhẹ/vừa/nặng, stains, ink, pox on top of makeup as painted filters; split fashion vs gameplay effects; tea/water/ink become minigames; pox scars cured by bought Thái y ointment. · OD:L1651,L1654,L1665,L1668 · ORDER
- day-khac-total: Every "can this still be done" check (her acts, NPC plans, events, minigames, Dư đồ greying) uses TOTAL khắc left in the DAY, not buổi; whole-game audit. · OD:L1655 · RULE
- tai-mat-earned: Becoming Tai mắt is the person's choice by odds (traits, loyalty, wants); loyal servants of others mostly refuse; failure has consequences both sides; info SELLERS only greedy/disloyal, price by value, news must be truly valuable and true; failed bribe costs no bạc. · OD:L1656,L1657,L1659 · RULE
- odds-cap-95: No rolled outcome is 100% or 0%: cap 95/floor 5 (BAL key); "Chắc chắn" word dropped (top "Nắm chắc"); formerly-sure acts that fail fail SOFTLY (cost spent, no punishment). · OD:L1657,L1664 · RULE
- thanh-bai-rows: Act/option cards show two blocks THÀNH (được/mất) and BẠI (được/mất); "HỎNG" renamed "BẠI" everywhere incl. seal; kit only. · OD:L1659 · RULE
- virtues-in-betrayal: Betray/sell chance = trait + 13-virtue (chữ trọng) + lòng + mood (BAL numbers); a loyal person may still sell out when master offends their virtue; audit use of 13 virtues across game. · OD:L1661 · RULE
- hoa-dien-item: Forehead drawn clean; hoa điền is an owned item (buy/gift/find/+1 per promotion) auto-placed at preset forehead point; makeup gets a placing step (drag+tilt, closer = higher score); adds xa xỉ; needs Thử tay entry. · OD:L1663,L1666 · ORDER
- emotion-faces-dropped: Painted/code-warped emotion faces DROPPED for good (A, A2, painted route); the mood seal icon is enough. · OD:L1665 · CLOSED · replaces L1653,L1651(emotion part)
- mood-seal-everywhere: Mood seal also next to head of every interactable full-body figure (room, Dư đồ, scenes); visible to anyone who sees the person, tap shows cause only if known else "Nguyên do chưa rõ"; add Khóc (and hờn) seal; every seal animates (tears, smoke, glow) via painted sprites; pilot khóc+giận with Magnific. · OD:L1665,L1668,L1669,L1670 · ORDER
- makeup-lod-size: Makeup strength size-aware: big views keep approved look; small stage render boosts macro cues but Khuynh thành toned down at stage size; mirror close-up approved and must be centred. · OD:L1666,L1672,L1673 · ORDER
- display-shelf: New "Nơi trưng bày" left-rail icon: painted shelf, up to 5 items per group, cut-out pictures, locked while displayed; separate dwelling xa xỉ score; NPCs have shelves and visit her room; scouting evidence can accuse extravagance; we design diverse imperial-gift décor list. · OD:L1670,L1673 · ORDER
- plant-pet-care: Servants care daily for plants and pets at 0 khắc to her; "Tự tay chăm" is a 1-khắc care minigame; ONE "Chăm sóc" act for both; neglected plants wilt. · OD:L1673,L1676 · RULE
- weather-never-closes-place: Weather NEVER closes a place; places barred only by rank or existing rule; weather affects looks/risks/who is there. · OD:L1674 · RULE
- mood-sims-model: Mood = Sims-style causes with khắc timers (duration per cause kind in BAL); seal shows strongest summed feeling (one source); tap list grouped by kind, driving kind first and bold, soonest-to-fade first; two-tier memory wakes short causes; applies to NPCs. · OD:L1675,L1679,L1680 · RULE · replaces L1670(E),L1671
- avatar-id-card: Every avatar is an ID-card photo: base portrait + LASTING marks only (scars, pox); no makeup or temporary marks; today's look only on nền tranh. · OD:L1677 · RULE · replaces L1672(avatar part)
- over-rank-display: Any owned item may be displayed, over rank or not (no block). Only consequence: others may accuse her of vuot pham/xa xi; each NPC has own luxury taste; the inquiry decides punishment. Same for NPC shelves. · OD:L1682 · RULE
- display-room-ui: Display room (Da Bao Cac): full-screen like Du do; iPad 2 cols x 6 shelves, phone 1 col x 12 scroll; tap shelf opens tu trang drawer with only that group's items. · OD:L1689,L1681 · RULE
- feeling-score-names: Keep Ghen as the long-term SCORE name; the short feeling is renamed "Chanh long". · OD:L1690,L1685 · RULE
- feeling-set-review: Coordinator reviews the WHOLE feeling set against The Sims and brings ONE complete set for one yes/no; never ask item by item. · OD:L1691 · RULE
- mood-bar-model: Mood bar = signed sum of active causes; seal = dominant feeling; acts need heavy level + bar threshold. 18 feelings x 3 levels approved; acts are one per feeling (17 acts, each own symbolic face). · OD:L1695,L1693,L1705,L1689 · RULE · replaces L1689
- intent-never-shown: Intent is NEVER shown on the face seal or tap card; seal = active act, else strongest feeling. Intent stays hidden, found only by scouting/evidence. · OD:L1701,L1700 · RULE · replaces L1695
- face-seal-portrait: Large person-card portrait ALWAYS shows current look (makeup + all marks) and face seal for every known person; news reports only EVENTS (bi tat etc.), not makeup/face. Small avatars follow avatar-frame-layers. · OD:L1702 · RULE · replaces L1699,L1698,L1697
- unknown-person-silhouette: Never-met people reuse the existing "Nguoi la" grey silhouette + label; no makeup, marks or seal until met. · OD:L1704,L1703 · RULE
- vung-lip-smudge: Vung lip smear = ONE small corner smudge (V2-B, a little smaller); Vung B (diem dua) has NO lip smudge; Vung A approved. · OD:L1707,L1696,L1692,L1683 · RULE · replaces L1683,L1692
- display-room-painted-bg: Display room = ONE Magnific-PAINTED cabinet background already containing the shelves (not CSS bars); items stand as cut-outs on it; Foreman C paints. · OD:L1712 · ORDER
- pet-plant-art: Magnific painted care-minigame backgrounds per pet group + plant care; every picture painted by Magnific, no code-drawn art. · OD:L1713,L1711 · ORDER
- display-slots-per-group: Each display group holds up to 5 items (12x5=60); room xa xi counts best item full, others with falling share. · OD:L1714 · RULE
- display-set-bonus: Display SETS (pairs/triples/fives) in a group give bonus only when the full set is shown (pair +1, triple +2, five +3, some minus); loose pieces give xa xi only; table approved (26 sets, cap 6); glow for complete sets, grey silhouette for empty slots. · OD:L1716,L1718,L1719,L1715 · RULE · replaces L1715
- display-room-name: Player-visible name of the display room is "Da Bao Cac" everywhere. · OD:L1717 · RULE
- makeup-sample-format: All samples: full figure in her room wearing outfit (real stage view), SEPARATE readable images ~1200 px wide one per option, never square face crops or one tall sheet; every outfit/look panel FULL BODY; option shots FULL SCREEN with whole figures. · OD:L1718,L1728,L1800,L1813 · RULE
- face-fit-freeze: No face-fit/makeup-point work on current pictures until Foreman C reports repaint DONE, then ONE pass. · OD:L1720,L1746 · RULE
- dressing-minigame-idea: Idea: dressing minigame, neat outfit gives whole-body sparkle; pending her pick. · OD:L1737 · OPEN
- look-decals-method: Outfit/body effects (tea, wet, mud, creases) = few Magnific OPAQUE decals on transparent bg placed by code as a cloth-masked filter; never repaint whole figures; main paints them (owner exception). · OD:L1741,L1743,L1752 · RULE · replaces L1738
- hoa-dien-size: Hoa dien size by rank: Quy phi/Hoang quy phi/Hoang hau 13.5%, Tan-Phi 12.5%, three lowest 11.5% of face width; equal visible area, forehead-height cap. · OD:L1758,L1753,L1744 · RULE · replaces L1753
- orange-makeup-fix: Warm-tone makeup family reading orange: shift the 8 orange TOIL_COL entries 34% toward 222,60,54 ("cam anh do"); pink/gold/brown unchanged. · OD:L1759,L1756,L1755,L1723 · ORDER · replaces L1723
- makeup-ladder-eyes-lips: Dai ladder: Doan trang/Kieu diem/Khuynh thanh lashes + blush ladder approved; Kieu diem=60%, Khuynh thanh=80% (eyes+lips+cheeks scale together), Doan trang blush 60% (.1373). · OD:L1761,L1729,L1721,L1696 · RULE · replaces L1721,L1729
- crease-decals: Crease decals (xoc xech) all 3 levels APPROVED (no knot crumple at lv3). · OD:L1765,L1760 · CLOSED
- cloth-overlay-rules: Every cloth overlay: never touch skin (neck/face/hands), no seam at hands, marks follow vertical grain/fall (no horizontal marks). · OD:L1766,L1771,L1751 · RULE
- hoa-dien-position: Hoa dien always at forehead anchor (position 2, BAL.hd.up .38), never drag position; low score = fixed slight tilt, good = straight. · OD:L1768,L1708 · RULE · replaces L1731
- khuynh-thanh-glow: Khuynh thanh only: animated filter, occasional sparkle bursts over whole face (incl. chin, never lips) plus eye catchlights, smaller grains; v8 FINAL approved; shows everywhere she is drawn. · OD:L1775,L1767,L1747,L1750,L1736,L1730,L1726,L1725 · RULE · replaces L1724,L1725,L1730,L1736,L1747
- hoa-dien-drop-rule: Drop flat single-colour designs, keep gradient ones; every dropped design is REPAINTED with gradient; blue butterfly excluded from samples. · OD:L1782,L1769,L1733 · RULE
- staff-surfacing-idea: Staff size thinking: she leans toward more people if no lag and a way to surface standout servants; not a ruling. · OD:L1784 · OPEN
- hoa-dien-tone: Tone = lower SATURATION only, final 85% (BAL.hd.tone.sat .85). · OD:L1785,L1773,L1772,L1764 · RULE · replaces L1757,L1764,L1772
- life-preload: Player must never see empty/brown picture boxes: preload what a life needs behind loading screen, placeholder with "Dang thinh tranh...", whole first screen ready; URGENT. · OD:L1787,L1777,L1776 · ORDER
- greet-stranger-bug: Greeting a male stranger shows neither face nor name; every person kind must follow the consort flow (talk continues after greeting). · OD:L1792,L1788 · ORDER
- smudge-final: Makeup smudge is a CODE effect (not Magnific); blush + lip smear 20% at all levels, grey runs +20% darker, size-aware LOD boost, smoother run, no vertical stripe, nang adds one short tear run. · OD:L1793,L1786,L1779,L1774,L1739 · RULE · replaces L1749,L1754,L1763,L1770
- staff-cap-table: Staff table (cung nu+thai giam): DU/TT 1+0, QN 2+0, Tan 2+1, Phi 2+1, QP 3+1, HQP 3+2, HH 4+2, Thai hau 4+2, Nu de 4+3; applies to her and all NPC consorts. · OD:L1794,L1793,L1789,L1781,L1778 · RULE · replaces L1778,L1789
- forbidden-zone-bug: Existing law that men cannot be in inner court (and consorts in outer court) did not apply; fix the whole group by place and buoi. · OD:L1795,L1791 · ORDER
- thu-tay-calibration: The "30 minigame" hand test (Thu tay, ?hieuchuan=1) is built but not live; grep owner's own word before saying no record. · OD:L1802 · OPEN
- option-cards-compact: All option cards use ONE compact kit form (same frame, picture slot, no squeezed title); thanh/bai labels replace duoc/mat for rolled options. · OD:L1803,L1799,L1706 · RULE
- result-card-reason: Every line of every result card shows a short reason beside the change. · OD:L1804 · RULE
- wet-levels: Wet outfit levels nhe/vua/nang APPROVED final (wet cloth darker/more saturated, not white). · OD:L1805,L1800,L1780 · CLOSED · replaces L1762
- mud-levels: Mud lv1/lv2/lv3 APPROVED (7270a76): lv1=old lv2, lv2=old lv3, lv3 stronger; marks higher with tide band. · OD:L1807,L1805,L1798 · CLOSED · replaces L1783
- makeup-strength-places: STAGE and AVATAR FRAME use mirror strength (LOD step 0); other places already on lower steps stay as is. · OD:L1808 · RULE
- face-marks-final-art: The 24 approved face-mark finals (ink, pox, soot, dust, sweat...) ship as is; do not remake face samples. · OD:L1810 · ORDER
- place-banner-stage: Place stage: people-count icon top of left column, place name top of right column bigger, no plaque over stage; entry line removed from banner. · OD:L1814,L1812,L1796 · RULE · replaces L1812
- memory-cleanup: Foreman D archives old finished coordination entries into dev/archive/; keep OWNER_DECISIONS.md whole. · OD:L1817 · ORDER
- avatar-frame-layers: Avatar frames show EVERY face layer (makeup incl. Khuynh thanh sparkle, smudge, scratch, ink, soot, pox, dust, sweat, scar) at mirror strength with eye/lip keep-out; stage = mirror strength too. · OD:L1821,L1808,L1797 · RULE · replaces L1702
- region-seat-numbers: Seat numbers she already changed (HH1/HQP1/QP1/Phi2/Tan3, cap 20) must go live; check OD rulings not only live code. · OD:L1825 · ORDER
- book-figure-size: Book (Tuan luc): her figure size approved, never shrink; others up to her size; one standard kit layout and fixed figure column (wide robes cropped at column edge, children child-size); r4 layout rejected. · OD:L1827,L1823,L1809,L1801 · RULE
- art-matrix-plan: Art plan to Foreman C: men 72 faces (Hoang thuong 4, thai giam 32, quan 10, vuong gia 4, thai y 4, thi ve 8, 6, 4), women 84 faces x all tiers/age bands, Nam Chieu and Bac Dich 3 faces each; audit lanh cung outfits; no separate ma ma art. · OD:L1829,L1828 · ORDER
- place-entry-chip: Place-entry lines use the existing top-frame alert chip, shown about 5 s then auto-hide. · OD:L1830,L1822,L1818 · RULE
- npc-no-random: Every NPC action must serve a life goal; no chance-only appearances (audit incl. stray man event). · OD:L1833 · RULE
- face-mark-tones: Face marks at 85% strength: ink (fx-muc), soot (fx-muoi), scratch (KIT_SCAR); soot lv3 = Magnific redraw of fx-muoi-2 with more marks (R5/R8 approved, remove eye mark). · OD:L1834,L1831,L1816,L1811 · RULE · replaces L1824,L1826
- ladder-samples: For any size/strength question send a LADDER of steps (all levels together in one message), not single tries. · OD:L1835,L1839 · RULE
- foreman-e-opened: Open Foreman E: grand endings build + parking-lot items (lifts freeze for E only). · OD:L1837 · ORDER
- face-mark-keepout: Every face mark placed by measured face boxes: NEVER over eyes or lips, clipped to face skin; scripted overlap check = 0 on every portrait row. · OD:L1838,L1820 · RULE
- scratch-mark: Scratch: diagonal direction below the eye, flipped to face direction; ALL three levels = ladder step 3 length (never vertical, never over eye/nose/lips). · OD:L1839,L1835,L1834,L1824 · RULE · replaces L1816,L1819
- place-4-people: Try 4 people on iPad Ngu hoa vien board in fixed slots; samples first, she decides. · OD:L1841,L1840 · OPEN
- act-picture-bug: Every act/event shows its own matching picture; many currently wrong; fix whole group. · OD:L1843 · ORDER
- face-zoom-stretch: kitFaceZoom stretches picture horizontally; fix true aspect everywhere. · OD:L1844 · ORDER
- seal-vanish-bug: Tapping a figure's emotion seal then closing the box makes the seal vanish; fix whole group. · OD:L1849 · ORDER
- quick-option-minigames: EVERY minigame (incl. makeup) gets a quick/skip option, one kit button + one BAL key, fixed odds 40%; earlier hand-test-odds idea dropped. · OD:L1850,L1848,L1846,L1845 · ORDER · replaces L1845,L1846
- person-dialog-layout: Small UI fixes must keep existing layout; person dialog keeps group tabs and compact cards; "Ta da biet" notice goes in bottom result box. · OD:L1852 · RULE
- face-reveal-animation: First-sight grey-to-real face/figure change animates in place on avatar and stage figure. · OD:L1853 · ORDER
- place-stage-size: Stage size A1 = 472 px (A3/A4 rejected); "ta o day" marker stays above head, gold as vivid as the title pill; name plate has room for 3-line tag (title/pham/name); marker stays inside frame. · OD:L1854,L1855,L1836,L1832,L1830 · RULE · replaces L1830,L1836
- mood-bar-top-bar: Mood bar goes into the fixed top bar, layout 1 (full row); tap opens mood box. · OD:L1854,L1847 · ORDER
- stage-seal-position: Round face/emotion seal sits at ONE fixed offset from each figure's standing anchor, same for everyone. · OD:L1855 · RULE
- map-tap-go: Tapping a place on Du do = go at once; no confirm dialog, no arrival toast, no undo, walk khac deducted silently; unreachable shows reason. · OD:L1856,L1854,L1851 · RULE · replaces L1851
- night-pause: Picture-approval items set aside overnight; workers do non-picture work; main moves to a new account ~8 AM. · OD:L1856 · ORDER
- buoi-banner-change: Buoi banner animation approved: festival/sub line bigger and darker; whole group (picture band+title+sub) flush to stage top edge on Fold and iPad, centred; band top/bottom edges feathered (no hard line). · OD:L1857 · ORDER
- buoi-banner-overlap: Title block overlapping the band (73a7d3f as shot) is OK: "đè lên như vậy được đó, khỏi sửa đi". · OD:L1858 · RULE
- buoi-banner-opacity: Buoi banner opacity = 85% (BTR_OP 0.85). · OD:L1859 · RULE
- c03-a18-golive: c03 a18 t1-t8 (B8 set) approved; put live via Foreman C pipeline, but go-live HELD until the full-body frames are ready (it is the frame reference). · OD:L1860,L1861 · ORDER
- fullbody-body-scale: One body scale for everyone, measured SKULL TOP to feet (never crown/hat/bun); headroom sized for tallest crown (Hoang hau phuong quan); never shrink the whole set for rare extremes, keep the big size she approved. · OD:L1863,L1864 · RULE
- tuanluc-placement: Tuan luc: size/place from crowned Hoang hau; move figure (feet line) down so her crown clears the top border, same placement for all; lower the one body size only if moving down is not enough. · OD:L1866 · RULE
- tea-stain: Tea stain on the FRONT OF THE CHEST: r6h4 approved, BAL stain.on.tra 0->1 after SMALL review; never paint over hands/props/sleeves at the chest. · OD:L1867,L1872 · ORDER
- opt-card-short: All option cards one identical size; card = rectangle picture + Ton + Duoc rows only; empty cost/gain shows grey "Ton: khong"/"Duoc: khong"; per-option Ghi chu moves behind a "!" button. · OD:L1867 · RULE
- dialog-top-info: Dialog top info: drop the number lines (Pham, Thuong/Kha/Tinh xao/Tuyet pham chips) into a "!" in the corner; keep the key sentences (only quy vat lieu make Tuyet pham; good materials make better gifts). · OD:L1867 · RULE
- shots-two-sizes: Every picture sent to her = TWO sizes in the same message: phone (Fold) AND iPad. · OD:L1867 · RULE
- place-stage-a1: Place-stage A1 already approved; a build matching an approved look goes straight to small review, never ask her for a second OK. · OD:L1868 · RULE
- lineage-rollover: Main and foremen ALWAYS roll over by opening their own child (create_session) at EVERY depth up to limit 8, never stop early; only when create_session is refused write handover + FOR MAIN line so she opens a ROOT. · OD:L1871 · RULE · replaces OD:L1869,L1870 (depth>=6/7 cutoffs)
- sleep-paste-blocks: When she says she is going to sleep, main AND every foreman automatically give the standby paste blocks (TAKEOVER_MAIN_ROOT.md / TAKEOVER_FOREMAN_STANDBY.md), no explanation needed. · OD:L1873 · RULE
- fullbody-frame: EVERY frame showing a full-body person (centre pop-ups, news, event dialogs, notices, Menh truyen, So luan hoi...): KEEP current layout, only place the person at ONE correct scale, NOTHING cut/cropped; info/text boxes may sit ON TOP of the transparent figure. · OD:L1874 · RULE · replaces OD:L1861,L1862,L1865 (frame-redo/tightest-box/old crop rule)
- load-check: Load check (OWNER_LEDGER sec 7 NOT DONE list) is part of EVERY wake; give BDE foremen work, she should not have to remind. · OD:L1876 · RULE
- helper-answers: Helper she asks answers one of 4 ways (help fully / half-hearted / refuse / sabotage-tell), drawn from traits x tam co x liking; rates are BAL. · OD:L1877 · RULE
- choice-value-rule: All options of one choice have EQUIVALENT value; no option may be cost-only with no gain (e.g. night Tu choi khoeo); gain-only options fine. Whole-game audit. · OD:L1878 · RULE
- figure-fade-scroll: Scroll fade / "Keo xuong" belongs ONLY to the scrolling text/option column; never fade, line or cut the figure. · OD:L1879 · RULE
- figure-head-centre: Kit rule: the person's HEAD sits at the horizontal centre of the figure frame/column in every frame with a person. · OD:L1879 · RULE
- luanhoi-phone-revert: Phone Luan hoi / Than phan kiep nay: REVERT to old approved layout (figure left, one long vertical info box right). · OD:L1880 · ORDER
- excl-button: "!" button placed inline at end of line/card header, never on its own row; ONE colour for all; all "!" of a dialog aligned in one vertical column. · OD:L1880 · RULE
- shop-panel: Shop: one-row gains (no slot word), no top scene strip, no "Ta co N bac", right column starts with Mua|Ban tabs, Ban shows just "25 bac"; r2 approved; ADD small kind sub-tabs (deo tay, cai toc, y phuc, nguyen lieu) under Mua/Ban; 3-column grid via "De ta xem". · OD:L1880,L1891,L1893,L1894,L1904,L1905 · ORDER
- phone-tall-frame: Phone: ONLY the TALL centre frames (L/XL) grow into a screen-ratio rectangle; short/small frames stay as they are. · OD:L1881 · RULE · replaces OD:L1878
- button-layouts: Kit offers TWO option layouts on phone AND iPad: one long button per row and a two-column grid; each dialog picks by text length. Order: frame first, then layout, then button sizes. · OD:L1881 · RULE · replaces OD:L1878
- scene-picture-size: Scene picture may stay BIG only when everything under it (few lines or 1-2 short buttons) fits with no scrolling; otherwise shrink down to the kit's smallest size; pick from KIT_SIZE per frame. · OD:L1882 · RULE · replaces OD:L1880 (one fixed size)
- button-size-tiers: S/M/L button sizes exist; take the LARGEST button each tier needs across all layouts as the ONE size of the tier; no variants inside a tier. · OD:L1883 · RULE
- real-world-law: Law 6 = REAL-WORLD LAW (real evidence + living NPCs + real objects that never vanish). All 18 laws sit at the VERY TOP of START_CORE.md; reviewer FAILs on any. · OD:L1884,L1885 · RULE
- account-move-prep: Prepare account move now: clean handover + one paste block, workers push and write HANDOVER, near-done ones finish, no new workers, main archives stopped ones. · OD:L1886 · ORDER
- rank-items: From Quy phi up (HQP, Hoang hau) each consort figure holds ONE item matching her rank (rank symbol); history/drama expert check first. · OD:L1887 · RULE
- lip-teeth: Lip-teeth test: lipstick tints teeth; no whole-game scan now, she will draw closed-lip smiles (cuoi mim); code fix parked. · OD:L1888 · CLOSED
- map-labels-missing: BUG: every place on Du do must show its kit name tag (only 7 shown). · OD:L1889 · ORDER
- entry-blank: BUG: entering a life shows a blank screen again (regression of life-preload); fix root cause incl. update/SW path. · OD:L1890 · ORDER
- luanhoi-ipad-fig: iPad Luan hoi figure too big: same size as in the So luan hoi book. · OD:L1891 · ORDER
- fig-size-classes: Redo KIT_SIZE.fig classes (S/M/L/XL and variants) measured on the crowned Hoang hau, so crown fits with headroom and the name tag never covers it; lower ranks fit automatically. · OD:L1892,L1891 · ORDER
- map-grey-locked: On Du do every unreachable place (no khac, rank too low, forbidden) shows its WHOLE name tag GREY with lock + reason; grey is a LOOK only, stays tappable with Len vao option. · OD:L1895,L1897 · RULE
- npc-location-ledger: j95 location ledger + dev tool roster.js already answers where any NPC is, doing what, why; owner gives save code, main runs it. Check maids/eunuchs move on own schedule and entourage writes into ledger. · OD:L1902,L1906 · RULE
- map-zones: Du do consort palaces keep their own name tags, NO Dong/Tay luc cung zones (one tap less); zone grouping cancelled; Dong cung stays its own tag. · OD:L1904,L1905 · RULE · replaces OD:L1898,L1900,L1901,L1902
- palaces-drop: DROP the 3 spare consort palaces (13->10); Tru Tu "tu nu hoc" moves to an existing place; goal = fewer unneeded places on the map. · OD:L1904,L1905 · ORDER
- entourage: When going out she picks HOW MANY and WHO follows; picker pops up ONCE, first time in the day she leaves on Du do; only present free maids; only companions witness and gossip later; NPC mistresses pick the same way. · OD:L1904,L1905 · RULE
- stage-bg-place: Stage background (every tab, phone+iPad) = the place where she IS on Du do, not her bedroom; back to room only at new day or when she walks back. Closing alert: pulsing icon on stage + brief chip first time. · OD:L1904,L1905 · RULE
- rightcol-6-maids: Right column crowding with 6 maids: main recommends and makes a SAMPLE with 6 maids (Fold+iPad). · OD:L1904,L1905 · OPEN
- act-place-bound: Every Hanh su act that means going somewhere or involves another person is bound to a PLACE: she really moves there on Du do and STAYS; stage shows it. Exception: she invites them to come. · OD:L1907 · RULE
- no-double-cost: An act that moves her keeps ONE cost only (act cost already includes the trip); never charge Du do walk khac on top. · OD:L1908 · RULE
- errand-parallel-time: EVERY button where she sends/asks another person uses PARALLEL time: small BAL order cost for her, the person busy N khac on same day clock, result at due khac (walks back in background + chip, non-blocking), optional one-tap "Doi tin", busy person cannot be re-sent. · OD:L1912 · RULE · replaces OD:L1909,L1910,L1911
- than-phan-frame: Than phan kiep nay (Fold+iPad): stat boxes ONE size evenly laid out, iPad info frame full height, phone frame wider; skeleton = So tuan luc layout; LOOK shots before sending. · OD:L1913,L1918 · RULE
- stage-rightcol: Stage right column: place name plain 2-line text on the scene (no plaque); servants grouped as "Cung nhan" button, royals as "Chi ton" button, drop-down accordion; on phone two SMALL buttons in left rail under icons (list in empty left strip), on iPad same small buttons at top of right column; "+N" chip never covered. · OD:L1915,L1921,L1923 · RULE
- receiver-choice: NO forced action for anyone: every order to a receiver (her as maid, or any NPC) offers the same 4 answers (help fully/half-hearted/refuse/tell) with BAL gain and cost; orders never interrupt, answered at khac boundary; unanswered past deadline = refuse with cost. Same numbers both sides. · OD:L1916 · RULE · replaces OD:L1914
- opt-frame-fixes: Option frames: figure fills left column, standard = crowned Hoang hau; rank+name tag at TOP of left column; card title vertically centred in card top band; samples use REAL event text; no frame shown before the standard figure frame lands. · OD:L1917,L1920 · RULE
- role-parity: Role parity audit both ways per role (cung nu, each consort rank, promotion steps): whatever an NPC can do in a role she can do, and vice versa; one table. · OD:L1919 · ORDER
- empty-palace: Empty palace shows ONLY its name tag (grey look), no second line, no "cung trong" text. · OD:L1922 · RULE · replaces OD:L1896
- no-archive-daihy: CTM sessions never archive any Dai Hy session; unarchive any archived. · OD:L1924 · RULE
- women-pool-90: No more "32 phi tan / 52 cung nu / 84": ONE pool of 90 nhan vat nu (84 painted faces incl. player, each with full rank ladder + 6 princesses painted separately); picture = face + age + current rank; sweep docs/data (history left). · OD:L1925,L1926,L1927 · RULE
- small-questions: Small design questions that already have a recommendation are NOT asked; build the recommendation (game must be lively). GE D2 = Bac Dich princesses get own 4 roads; D3-D8 take recommended. · OD:L1928 · RULE
- notice-system: ONE notice system: all notices go to the "!" box in the TOP BAR; short chip/strip at the TOP for ~5-10s, tap opens a small info panel with picture + full text; no bottom toasts. Compact the Giao tinh/An oan picker. Briefs must order KIT FIRST. · OD:L1930,L1931 · RULE
- residence-rule: Quy phi DOES share her palace as live today (HH+HQP alone; QP/Phi/Tan are chu vi with residents); live residence rules unchanged; "QP alone" is void. · OD:L1933 · RULE · replaces OD:L1899,L1903
- head-marker-line: Person head marker and "ta o day" sit on ONE marker line computed from the crowned Hoang hau standard, never on face; mood chip close to person; TWO lines: women level, men level (higher). · OD:L1934,L1935,L1942 · RULE · replaces OD:L1935 (single row)
- mama-ladder: Her question why ma ma is not in the 5-rung ladder and how one becomes ma ma; main answer: show Ma ma as 6th rung reached by age + exam; history expert first. · OD:L1936 · CLOSED
- fullbody-frame-land: Standard figure frame (fullbody-frame-s4) approved to land ("day len"). · OD:L1937 · ORDER
- a65-all-roles: a65 age step exists for EVERY woman at EVERY rank/role in the pool; picture = face + age step + rank; missing a65 pictures go on Foreman C art list. · OD:L1938 · RULE
- thai-hau-pool: Thai hau drawn from the 90-pool like everyone, her face's own Thai hau robe by age band (a36/a51/a65); shared h1/h2/h3 retired; missing = nearest picture, never blank. · OD:L1939 · RULE
- maid-ladder: Servant ladder = cung nu tho su, tam dang, nhi dang, nhat dang (= Dai cung nu), Chuong su co co, Nu quan (6 rungs); Ma ma stays separate stay-on step. · OD:L1940 · RULE · replaces OD:L1936
- odds-meter-back: Option cards show ONLY the segmented kit odds meter (red->green, Lieu..Nam chac); retire kitRisk chip "an toan/co rui ro/lieu". · OD:L1941 · ORDER
- head-marker-bubble: Head marker = speech-bubble icon (no yellow disc): white bubble with black dots, WHOLE bubble turns bright yellow when someone brings a notice; painted by main; "!" stays elsewhere. · OD:L1944,L1946,L1947 · RULE · replaces OD:L1944,L1946 (disc/who paints)
- rare-chance-roll: MEASURE with bots how often players meet hidden conditions of every rare chance; set the extra 9-13% roll FROM measured eligibility (no double gate nobody reaches); report table. · OD:L1948 · ORDER
- kyngo-daily: BUILD new "Ky ngo thuong ngay": rare random fortune events in ordinary days, low odds, big reward; overrides feature freeze for this item; history/drama expert first; keep 18 laws. · OD:L1949 · ORDER
- head-marker-anchor: Anchor every head marker from each figure's REAL head top with a visible gap, never on hair/headdress; whole group, Fold+iPad. · OD:L1950 · RULE
- show-animation-as-video: When she asks to SEE an animation, send a REAL mp4 video (large, long enough, LOOKED first), never stills. · OD:L1950,L1954,L1959 · RULE
- spread-work: Every foreman fills EVERY free seat now with whole jobs and reports free seats + queue; Foreman E fills free seats with PARKING LOT items. · OD:L1951 · ORDER
- event-picture: Every event dialog of size M/L/XL must show its own scene picture (map to a painted one or order from C); size S frames not forced (may show event picture alone on left, no figure); figure scaled by kit rule (~85-90% column height). · OD:L1952,L1953 · RULE
- self-merge-trial: TRIAL 19/11-21/11: for stale READY branches, SMALL (UI/text/art) -> main self-merges newest LIVE if clean + reruns tests; BIG stays with reviewer; one-step rollback; log each land; review after 1-2 days. · OD:L1955,L1956,L1958 · RULE
- seal-lean-scope: Lean-in ONLY from mood seals beside figures ON THE STAGE; avatar frames always still; seal must PLAY Foreman C painted animation loop (emo-anim), not just shake; seal-lean-2 FAIL, do not land. · OD:L1959 · RULE
- foreign-princess-countries: Foreign princesses = 3 countries ONLY: Ba Tu, Cao Ly, Phu Tang (others dropped); 2 existing storylines adapted, 1 new storyline written; rename in place; history expert first; Foreman E. · OD:L1960 · RULE
- princess-road-mapping: Owner asks whether the two existing princess roads fit two of the new three or need a rewrite; main proposed Nam Chieu->Cao Ly, Bac Dich->Ba Tu, Phu Tang new; awaiting her answer. · OD:L1961 · OPEN
- princess-origin-countries: Princess identity/main road moves to Cao Ly / Ba Tư / Phù Tang; Nam Chiếu and Bắc Địch stay as neighbour countries in random and court events. · OD:L1962,L1963 · RULE
- seal-lean-timing: Seal lean-in: pop out fast (<1 s), hold with painted loop, shrink back slowly (~1.5-2 s); stays on screen. · OD:L1964 · RULE · replaces OD 05:05Z (2)/(4)
- seal-every-feeling-animated: Every feeling seal gets its own painted animation loop (green ordinary face vui+binh first); until painted, show a clearly visible own motion. · OD:L1965 · RULE
- seal-lean-size: Max lean size = ONE relative frame from one typical figure's head (fraction of stage figure height, one KIT_EMOSEAL value), no per-figure measuring. · OD:L1966 · RULE · replaces L1964 (4)
- seal-breakout-design: Emo-anim: person breaks out of the round frame with head and hands over the gold rim, acting the feeling; ~105 seals. · OD:L1967 · RULE
- seal-anim-3part: Pilot style approved; every seal anim = 3 parts: burst-out, feeling loop (>=2 loops), return sliding back inside to exact first frame, no jump cut. · OD:L1968 · RULE
- seal-hold-3s: Big hold lasts 3 s (fast pop-out, 3 s hold with loop, slow shrink), shortened from 4-5 s. · OD:L1969 · RULE · replaces OD 05:05Z (3) "≥5 s or ≥2 loops"
- seal-dialog-anim: In every event dialog the mood seal beside the person plays its lean-in each time the dialog opens; ev-pic-fig frame size approved. · OD:L1969 · RULE
- seal-anim-fps: Mass emo-anim needs >=12 fps, frames at display size; giận pilot wired and tested in game first, owner gets real Fold+iPad video. · OD:L1970,L1971 · RULE
- seal-anim-mass-order: giận in-game pilot approved; Foreman C paints all 105 mood seals (3 sets x 35) as 3-part break-out animations on main's recipe. · OD:L1972,L1973 · ORDER · replaces OD 07:05Z hold
- seal-sets-per-group: Women set -> young maids only; young-men set -> princes/công tử; mature-men kept; children under 14 get new child sets; new rank-clear sets for Thái hậu, Hoàng hậu, phi tần and every other group. · OD:L1974 · ORDER
- seal-rank-paint: Cancel history-expert step; paint seals directly with the game's one rank palette (RCOL/MRCOL/ERCOL), hairpins denser with rank, Hoàng quý phi small phoenix crown, Hoàng hậu large; no frame recolouring. · OD:L1975,L1976 · ORDER
- host-absent-guest-rule: Guest who arrives at an absent host waits, never leaves that khắc; decides stay/leave from next khắc; leaver gives small relation loss + notice; two-way for NPC hosts. · OD:L1977 · ORDER
- pull-down-rejected-art: Disliked live pictures are taken down by Foreman C; every owner-ordered pull-down also lowers dev/site/manifest-floor.json in the same change. · OD:L1978 · RULE
- person-minigame-acts: Build Cùng chơi (closeness gain) and Thách đấu (win/lose with stakes) from person dialog and Hậu cung tab, in person, two-way incl. co-op friend; Foreman E builds now. · OD:L1979,L1980 · ORDER
- mg-rules-screen-tutorial: Every mini-game opens on a rules screen with no clock; clock starts only at «Sẵn sàng»; «Hướng dẫn» quick unscored tutorial round. · OD:L1982 · RULE
- mg-live-competition: Adopted all 4: live head-to-head split board, real Cờ board for Thách đấu, onlookers+consequences, per-art palace ranking ladder. · OD:L1983 · ORDER
- mg-fair-hands: NPC hands: about 1/3 equal, 1/3 better, 1/3 worse to her, then shifted by NPC art level and upbringing; later approved bell-curve per kind with BAL knobs. · OD:L1984,L1985,L2044 · RULE · replaces OD 17/11 ~16:20Z (f)
- mg-hand-upbringing: Skill shift comes from upbringing (noble/khuê các strong, poor weak until they study), not from rank itself. · OD:L1987 · RULE · replaces idea (3) of OD 20/11 ~01:10Z
- origin-arts-table: Every identity (~40) gets its own ~4 start arts with bậc, fitting its story branch; later 3-4 sở trường + 1-2 sở đoản; noble higher bậc, poor lower. · OD:L1989,L1990,L2020 · RULE
- seal-feeling-toned-down: Act seals (HĐ) are right; FEELING seals must be toned down: show feeling (face, light posture), no deeds/gestures. Foreman C trims whole group. · OD:L1989 · ORDER · replaces main 01:58Z recommendation
- mgcal-first-try-only: Thử tay calibration counts only the FIRST try of each kind; later tries are not counted. · OD:L1995 · RULE
- mg-back-button: Every mini-game screen gets a ✕/«Quay lại» button (Thử tay back to kind list, give up during play). · OD:L1996 · ORDER
- mgcal-kingston-reference: Kingston (7 y) data is only a child reference for judging kinds, not player 2. · OD:L1997 · RULE · replaces OD 20/11 ~04:10Z player-2 reading
- painted-minigame-objects: Mini-game objects and person figures drawn in code (lanterns, Xử án figures, Thái hậu hỏi portraits) must be painted art; Foreman C, whole group. · OD:L1997,L2021,L2023 · ORDER
- mg-words-in-play: In play keep short words that guide play (wind direction, near/far cue); drop only reading-heavy text; rules screen keeps rule text; no mini-game relies on long text. · OD:L1998,L2014,L2023 · RULE · replaces OD 20/11 ~05:10Z all-text-out
- mg-visual-cue: Brighter cue and bigger press pop for every engine (Múa); cook list as pictures; scan all 31 kinds for text in play. · OD:L1998 · ORDER
- dauho-too-hard: Đầu hồ unplayably hard; base real-play board = calibration round 5 (still harder with rank), hit circle = drawn vase mouth, keep longer aim guide. · OD:L2001,L2061 · ORDER
- td-dung-unclear: td_dung (môn Dung) still not understandable; make picture-led how-to, teaching first round; no screen-covering yellow touch boxes; whole group of unclear kinds. · OD:L2009,L2011,L2066 · ORDER
- mg-weak-kinds-winnable: Her weak reflex kinds still tuned a little easier so she does not lose every time; ordering strong vs weak kept. · OD:L2012 · RULE
- chai-groom-bugs: Chải chuốt: green zone missing (zw NaN) fix; green band must shrink across hồi like other games; her 2nd try 8.7 counts. · OD:L2016,L2067 · ORDER
- hoadien-board: Hoa điền: remove tilt step; target stays hidden but placed on each face's natural spot, stricter scoring at higher tiers; later she says it is fine, no change. · OD:L2025,L2027,L2065 · CLOSED · replaces L2025 point (1)
- hoa-dang-look: Hoa đăng: goal unclear (avoid lotus); remove avoid symbol over lotus; light streak bright with soft glow, no white edge lines. · OD:L2029,L2070 · ORDER
- craft-minigame-variety: Vẽ/Thêu/Khéo tay/Cắm hoa/Chép kinh all trace; each art gets its own mechanic; keep tracing only for Chép kinh; Thêu memory-cell game stays. · OD:L2031,L2071 · ORDER
- diem-trang-minigame: Điểm trang not added to Thử tay now; waits until character faces are done, she tests later. · OD:L2036,L2037 · CLOSED · replaces L2036
- caption-merged-title: A person's caption shows ONE merged title (role + rank once, e.g. «Cung nữ thân tín tam đẳng») plus name alone; kit helper. · OD:L2040 · RULE
- grading-consistency: Board shows raw points but result is graded (9/10 everywhere); one grading function, board = final mark live, time part visible and fair. · OD:L2042 · ORDER
- mgcal-identity-modifier: Identity modifier shrinks with her bậc (sở đoản lower start/slower learning, -2 to 0; sở trường opposite); small «n/10» mark chip beside the clock. · OD:L2044 · RULE
- difficulty-method: Do NOT retune boards to move her scores; only fix broken games; identity sets play level from her own b: sở trường ≈9, normal ≈7.5, sở đoản ≈6. · OD:L2046 · RULE · replaces OD 07:15Z (b), 07:20Z target, 08:30Z ±2, L2007 L2032 L2034 L2043-2045
- mgcal-score-rolling-hand: No player must do Thử tay; every real mini-game play feeds hand b per kind (rolling, prior 7.5); identity offset follows b; each player normalized by own hand in co-op. · OD:L2047,L2048 · RULE
- cag-line-ends: C-AG foreman line ends; main takes its items and opens workers itself; new rules/numbers jobs to Foreman D/B. · OD:L2049,L2050 · RULE
- morning-report: If owner silent >=2 h, her first message after is wake-up: answer at once with MORNING REPORT (GAP_LIST summary, what landed, foremen status, waiting on her). · OD:L2051 · RULE
- cung-nu-than-can: No thân cận slot at start; button «Chọn làm cung nữ thân cận» when trusted; thân cận wears master's own uniform, embroidery richer with rank; NPC masters too. · OD:L2052 · ORDER
- giu-chan-hoang-thuong: Giữ chân hoàng thượng (defence) goes in now with the night chain. · OD:L2054 · ORDER
- kit-bg-tone: kit-bgtone palette B «Đào phấn» chosen (bg #f5e2dc, panel #fff4ef, panel2 #f5dcd4, line #dcb7a0). · OD:L2055 · ORDER
- all-features-deadline: Every non-UI feature finished and LIVE by 21/11 ~20:00Z. · OD:L2056 · ORDER
- outfit-no-auto-season: New day shows only date/month/year/season; game never auto-changes her outfit (wrong-season drama); outfit popup gets her figure on the left with live preview. · OD:L2057 · RULE
- main-session-title: Every MAIN session title = "MAIN CHÍNH <n>" set at session start; takeover prompts set next title. · OD:L2058 · RULE
- coop-e2e-run: Main may run node dev/test/coop-e2e.js against live co-op server to gate landings. · OD:L2059 · RULE
- mgcal-redo-buttons: Thử tay buttons for games fixed after her record show red «cần thử lại»; her post-fix re-test codes counted. · OD:L2060,L2064,L2065,L2069 · ORDER
- loading-bar: Loading bar stuck blinking in place; rebuild so it runs forward (kit-progress-run). · OD:L2062 · ORDER
- ui-tour-pdf: PDF of every tab and mid-screen popup, Fold+iPad; must show every possible frame state in a SEPARATE file, never overwrite; co-op tour with partner info. · OD:L2063,L2072,L2084,L2085 · ORDER
- huong-cue-restore: Điều hương lost its closeness cue; restore non-word near/far cue, whole group of engines that lost feedback. · OD:L2064 · ORDER
- chiton-name-niennhieu: Chí tôn card name line = «Hoàng thượng» centred; niên hiệu moves down to info row under portrait; whole group. · OD:L2073 · ORDER
- info-block-no-dup: Info block one label column + one value column («Sở trường / Thi», «Trọng / tài nghệ, sắc», «Dạo này / Trong cung: …»); trait box removed into ⓘ; remove HUD-stat duplicate chips. · OD:L2074,L2075,L2098 · RULE
- pc-act-card-square: Left-avatar tabs: act card = fixed SQUARE picture + title + only Tốn/Được rows, full-width info box below, never stretched by text; sized per device (iPad taller/bigger). · OD:L2076,L2093 · RULE · replaces KIT §6.3 person-card act rows
- person-tab-left-column: Left person fills column height; rank+name tag centred over it; same layout on Fold and iPad (no side-by-side mẹ block). · OD:L2077,L2078,L2088 · RULE
- person-info-bang: Bullet info box on person cards removed; a kit «!» at top-right of avatar opens it. · OD:L2079 · RULE
- rel-picker-r3: Ân oán picker = ONE compact row «[Ta ▾] ⇄ [Hoàng thượng ▾]» with person picker popup; relation card compact, height fits content. · OD:L2080,L2081 · ORDER · replaces rel-picker-r2 (OD L898, 18/11)
- chu-vi-line: Residence: if X is chủ vị of her palace write «Chủ vị Cảnh Phúc cung, nơi ta ở»; «Cùng <cung> với ta» only for peers. · OD:L2082 · RULE
- place-label-order: Place label: big palace on top, smaller hall where she lives below. · OD:L2083 · RULE
- fixback-file: After fixes land send ONE separate file per her marked pictures with after shots; but no files until she says done, then short summary from OWNER_MARKS_2111.md. · OD:L2085,L2089,L2090,L2091 · RULE
- whole-group-fix: Every fix covers the whole group (all sub-tabs), never only the circled spot (law 11 restated). · OD:L2085 · RULE
- empty-state-card: Every empty tab/sub-tab uses kit empty card (picture + «Ta chưa có …» + hints), act buttons below; one shared empty layout everywhere. · OD:L2086,L2095,L2105,L2106 · RULE
- no-scroll-when-fits: A tab panel whose content fits must not scroll at all; scan every panel. · OD:L2087 · RULE
- person-tab-fixed-top: Person tab top block (sub-tabs + strip) is ONE fixed frame, fixed size, never scrolls/grows; intro lines go into «!»; all tabs Hậu cung to Hoàng tự. · OD:L2090,L2091,L2092 · RULE
- bag-inline-detail: Túi đồ: tapping item shows inline strip under grid (small square + info, summary chips beside), no popup; same for other item grids. · OD:L2094 · ORDER
- act-card-picture: Every act card must have an act picture; missing ones ordered from Foreman C. · OD:L2096 · RULE
- tainghe-card-size: Tài nghệ act cards one size per device (same height, fixed non-tiny picture), repeated bug; whole group of act-card grids. · OD:L2097 · ORDER
- chapter-card-layout: Mệnh truyện Chương này / Sắc phong: big picture + title + info, keep two-column condition rows; applies to all Mệnh truyện sub-tabs. · OD:L2099,L2100,L2101 · ORDER
- chapter-carousel: Chapters as slide carousel (big wide picture, title on it, swipe/arrows, info below); no chapter list; small «Mục lục» button bottom-right opens all chapters; everywhere chapters appear. · OD:L2102,L2103,L2104 · ORDER
- so-ghi-hold: Mệnh truyện › Sổ ghi: do not touch until she speaks. · OD:L2107 · OPEN
- maid-8-tabs: Maid road uses the same 8 bottom tabs as consort with same layouts; content-to-tab mapping decided by her later; build 8-tab layout now. · OD:L2108,L2109 · ORDER
- maid-info-dup: Maid status: remove repeated rank/master strip; Chủ tin shown as a box in the right column like the consort's maid box; all layouts copy each other exactly. · OD:L2110 · RULE
- maid-road-copy-consort: Maid road copies the consort layouts 1:1 (Chí tôn / Cung nhân / Ân sủng-tai mắt boxes), no extra words; repeated identity strip under tabs removed. · OD:L2111 · RULE
- maid-master-box: Master strip removed from every maid tab; master (e.g. Thường tại) gets a box in the stage right column showing «Chủ tin N»; tap opens master info popup like Hoàng thượng. · OD:L2112,L2113 · RULE
- shared-8tab-shell: Every status (phi tần, cung nữ, tiểu thư, servant, co-op guest) runs on ONE shared 8-tab shell + shared layouts so one change applies to all; maid Đồng liêu moves into Hậu cung tab with consort's sub-tabs. · OD:L2114,L2115 · RULE
- status-parity-labels: Whatever the consort road shows, every other status shows too (incl. stage right info boxes: Nguy hiểm etc.); only labels change: Cung nhân→Đồng liêu, Phi tần→Chủ tử, layouts identical. · OD:L2116,L2117 · RULE
- menu-panel-size: On phone every Menu panel (Chọn sổ, Sổ luân hồi, Bảng vàng, Thiết lập) uses the same wide bottom frame as the title-screen panel on both devices; no one-word-per-line wrap, no scroll when it fits; fix «lời dặnGame» run-together label. · OD:L2118,L2119 · ORDER
- person-leftcol-no-gap: Person dialog/tab left column: no empty band; info rows sit right under the figure, text not tiny; whole group. · OD:L2120 · ORDER
- mood-frame-seal: Every mood frame shows the cause-event picture plus the emotion seal on the picture's top-right corner; seal animation starts immediately when the dialog opens (sad, fear, etc.). · OD:L2121,L2157 · RULE · replaces OD:L2121
- sotrong-doubled-label: Doubled labels «sở trọng» plus «sở trường» are wrong; applies to maid/servant person dialogs too. · OD:L2122 · ORDER
- trait-dotted-underline: CANON OVERWRITE: one word per trait («Đa nghi» not «dễ nghi»), short words in a row with dotted underline = tappable; tap shows only that word's meaning in a small popup; no bullet box; kit pattern for every hidden word detail; avatar «!» only for non-word info. · OD:L2123,L2124 · RULE · replaces marks #5/#9 trait lines behind «!»
- calendar-month-view: Lịch tháng becomes a normal phone-calendar month view: header ‹ Tháng ba · năm thứ nhất ›, square day cells, event marks, today highlighted, tap day shows events; no wall of month chips. · OD:L2125 · ORDER
- chapter-picture-big: Chapter dialog picture must be BIG, filling the left column, no empty band under it. · OD:L2126 · ORDER
- tran-nu-seal-consistent: The «Trân nữ» seal: one rule, same corner and size on EVERY dialog frame, Fold + iPad. · OD:L2127 · RULE
- mg-intro-figure-bg: iPad mini-game figure column (intro and playing) gets a NEW tall portrait background per subject; do NOT reuse the game board picture; every mini-game intro. · OD:L2128,L2129 · ORDER · replaces OD:L2128
- dialog-stacking: When a new dialog opens, others close or stay behind it; never two dialogs overlapping; fix in kit modal. · OD:L2130 · ORDER
- figure-same-size-pos: In every dialog of the same frame size the left figure has the same size and position (crowned Hoàng hậu scale standard, OD 18/11 21:20Z). · OD:L2131 · RULE
- ending-screens-fullscreen: CANON: every end-of-game/life screen (death, Kết cục, Đại kết cục, Thiên mệnh, Kỳ ngộ, Hồi kết nhánh) = full-screen ceremonial frame with its own background per type; white mourning flower+drapes for death, festive flowers+garlands for success; phone + iPad. · OD:L2132,L2135,L2136,L2137 · RULE · replaces OD:L2132,L2135 (small-dialog look)
- dialog-fixed-scroll: EVERY dialog: scene picture + info frame FIXED, only the option/button list scrolls; every new layout must pass dialog-fixed test. · OD:L2133,L2134,L2180,L2206,L2207 · RULE
- option-card-layout: Option card: odds on the title row, iPad two columns when text fits (phone one column), phone picture fills card height; regression test required. · OD:L2133,L2134 · RULE
- skill-mastery-fullscreen: «Học thành tài»: full picture per subject; phone portrait full screen, iPad landscape full screen (not a portrait card). · OD:L2138 · ORDER
- ban-cung-odds: Ban cung: not every palace can be asked; history expert first for residence rules (rank, distance), then «Xin cung» options get real odds, cost and rank gating. · OD:L2139 · ORDER
- title-badge-on-picture: «Danh hiệu mới» shows the title overlaid on the event picture now; LATER (parking, she will say when) each danh hiệu gets Magnific-drawn title art. · OD:L2140 · ORDER
- contest-intro-layout: Contest/mini-game intro: event picture on top (not rules demo), rules text and «Phần của ta» rows behind «!», opponents list compact; every contest intro. · OD:L2141 · ORDER
- optcard-picture: Every dialog option card shows its picture (KIT 9c); scan for picture-less cards. · OD:L2142 · RULE
- quest-info-tags: FINAL quest info: only two tags on the event picture (type e.g. Giao thiệp/Việc triều, and deadline Hạn N tuần); steps/place/needs = plain label|value rows below; no chip cloud. · OD:L2143,L2154,L2155,L2163 · RULE · replaces OD:L2143,L2154,L2155
- left-slot-main-subject: General rule: left slot shows the MAIN SUBJECT of the event (person figure, or object art, else event picture); player's self-events show HER figure; never the default ma ma narrator (e.g. Hoàng thượng for ban thưởng). · OD:L2144,L2145,L2156,L2159,L2167,L2168 · RULE
- person-option-kit-avatar: An option that is a person shows kit avatar + rank + name, not an event picture or non-kit thumbnail. · OD:L2145,L2146 · RULE
- ghi-chu-behind-bang: Every «Ghi chú» row goes behind a kit «!» placed beside the line it explains; never a visible Ghi chú row; scan + regression test. · OD:L2147 · RULE
- story-literary-rewrite: Rank+name in story text coloured as ONE unit; narration clear (pronoun «Ái phi/Nàng nghĩ sao?», closing line frames her choice); a literature expert reviews/rewrites all story narration per VANPHONG.md. · OD:L2148,L2149 · ORDER
- group-no-avatar: A line naming MANY people gets no speaker avatar; no empty band between text and options. · OD:L2150 · RULE
- item-smallest-inline: An item mentioned in a dialog uses the smallest kit item size inline with its line; every frame with action buttons saves space. · OD:L2151 · RULE
- avatar-one-per-dialog: One avatar rule everywhere: never the same person twice in a dialog (left figure plus line avatar); no avatar for unnamed carriers; consistent, written into KIT.md plus test. · OD:L2152,L2158,L2162,L2169,L2170 · RULE
- avatar-second-person-on-picture: When a second person (not the left figure) is mentioned, her avatar goes ON the event picture top-left corner (small on phone), never a line avatar. · OD:L2153 · RULE
- kit-frame-sizes: Every dialog must use the standard kit frame sizes (S/M/L/XL); no dialog with its own width; add regression test. · OD:L2160 · RULE
- option-rows-separate: Option card rows stay separate: Tốn = only spend, Được = gains, Mất = own row for losses/risks; order Tốn→Được→Mất. · OD:L2161 · RULE
- phone-hide-event-picture: Proposal to drop event picture in big figure dialogs on phone was CANCELLED by owner; keeps as is until she sees the new layout. · OD:L2164,L2165 · CLOSED
- small-notice-avatar-both-devices: Small picture-only notices show the involved person's avatar on BOTH devices (iPad and phone); scan elements dropped on phone. · OD:L2166,L2169 · RULE
- small-frame-avatar-left: APPROVED small-frame pattern: left = framed avatar of the main subject when no room for a full figure; event picture sits at TOP of right column, no empty band above. · OD:L2171 · RULE
- player-ta-label: When the left subject is the player keep «Quý nhân / name» and add «(ta)» under the name; no second avatar of her beside text. · OD:L2172 · RULE
- two-column-lists: iPad: list frames with short rows (Sổ nguyệt sự, people lists, logs) go TWO columns; phone stays one column. · OD:L2173 · RULE
- bongloc-options: Monthly Bổng lộc notice must always offer the same action options (Chu toàn/Bớt lễ nghĩa, claim back cut portion with real odds/cost); explain if cấm túc blocks. · OD:L2174 · ORDER
- sang-buoi-fullscreen: Sang buổi transition picture fills the whole screen on phone and iPad, title and «Tiếp theo» overlaid on it, no black background. · OD:L2175 · ORDER
- warning-dialog-order: Warning/report dialog order: who brings news, then ONE plain line of what she learned (no boxed card, no duplicate line), then evidence line, then options; scan for facts printed twice. · OD:L2176 · RULE
- hao-huu-entry: «Hảo hữu» entry = avatar icon in the fixed TOP BAR: grey offline, colour online, green check = ready/done, «…» = busy, tap opens partner info panel; co-op only. · OD:L2178,L2179 · ORDER · replaces OD:L2178
- person-info-fixed-block: Option A: person info block fixed height, one line per row, «Dạo này» headline + kit «!» for full text (also under Chuyện cũ), action buttons always visible, only they scroll; whole group. · OD:L2180,L2182 · RULE
- reviewer-check-old-rules: Every reviewer must grep OD for older owner rules on the same element and FAIL fixes that break one; compare after-shot to her verbatim words; hoangthuong imperial gold regression to fix. · OD:L2181 · RULE
- du-do-focus-view: APPROVED: Dư đồ FOCUS VIEW (tap person, she zooms forward, map dims, act-group tabs above, buttons in left+right columns, ✕ walks back) AND every action on a person from the Dư đồ is a MINI-GAME on the figure. · OD:L2183,L2184 · ORDER · replaces OD:L2183
- du-do-npc-encounter: NPC-initiated encounters use the same focus view: small visual-novel dialogue box at bottom (no centre popup), choices in left/right columns, mini-game (e.g. Né) plays on the same scene with NPC's action animating. · OD:L2185 · ORDER
- standby-session-block: «Mở phiên dự phòng» = give at once one STANDBY paste block per line (TAKEOVER_FOREMAN_STANDBY.md / TAKEOVER_MAIN_ROOT.md), same as the SLEEP rule. · OD:L2187 · RULE
- portrait-frame-layout: Portrait frame: label block centred on frame axis; info rows laid OVER pendant+tassel with one moderate gap, no empty band; all frames re-cut with Magnific background removal (not code keying); animated frames parked. · OD:L2188,L2191 · RULE · replaces OD:L2191
- frame-text-no-halo: Rows over pendant/tassel are plain normal kit text, no halo/glow/outline. · OD:L2189 · RULE · replaces OD:L2191 halo part
- frame-whole-picture: Avatar frame stays ONE whole picture (border+pendant+tassel), not split into layers; future animation moves the whole frame. · OD:L2190 · RULE · replaces OD:L2191 separable-layer part
- art-resume-no-characters: Foreman C resumes painting everything except characters (rooms, scenes, frames, endings, icons, items); parallel art workers allowed. · OD:L2192 · RULE · replaces 22/11 ~22:45Z C stop painting
- finished-art-swap-now: Finished pictures passing C's checks are swapped in at once via review then land; never held for her OK; 21 act seals already approved. · OD:L2193 · RULE
- act-pictures-compare: Foreman C builds ONE HTML compare page: 194 act pictures, left in-game old, right new, tick box under each; her ticks are swapped in; KP23 keep decision void. · OD:L2194 · ORDER
- art-go-list: GO paint rows 1-15 (M48,M50,M51,M52,M45,M84,KP11,KP08,KP10,GE07,GE06,GE11,AP01,OR17,KP23); WAIT on IT02 wardrobe 260 sets (do not paint). · OD:L2195 · ORDER
- art-no-progress-report: Do not report art progress to the owner; scan, paint, wire and land. · OD:L2196 · RULE
- art-bd-may-paint: Foremen B and D (have Magnific) may paint non-character art when seats free; E cannot; gpt-2-6 only, no duplicate picture sets. · OD:L2197 · RULE · replaces OD:L1231,L1345 (all drawing = C, partial)
- repo-visibility: Repo stays PUBLIC until game is complete, then re-lock private; keep Pages serving player files only; MAIN must remind her at completion. · OD:L2198,L2202 · RULE · replaces OD:L2198 (private-now)
- no-bot-copy: She wants no robots/AI able to copy or play her game link; chose private repo on paid GitHub plus Pages player-files-only plus noai/robots meta. · OD:L2198 · RULE
- toilette-room-mockups: Idea (mockups first, she picks): morning toilette room with mirror (wardrobe) and dressing table (makeup), zoom/blur, always-present «đã xong» button, final look shown; mockups Fold + iPad plus videos. · OD:L2199,L2200 · OPEN
- event-layout-A: Merged event layout A picked: figure LEFT (full body, never clipped), box right, event illustration must be present (picture as stage background option A1), boxes may overlap figures in front. · OD:L2201,L2206,L2207,L2208,L2209,L2210 · RULE
- one-job-one-account: One job = one account start to finish; never split a job or its follow-up across accounts. · OD:L2203 · RULE
- robot-playtest-10: Before she plays: ROBOT-10 harness, 10 bot personalities, 40 thân phận (10 origins x 4 branches), 5 kiếp per bot per round, co-op pairs 10 kiếp, check all errors incl. UI, 2 clean rounds, seats split across accounts. · OD:L2204,L2205 · ORDER
- no-figure-clipped: No figure is ever hard-cropped (sleeves/hem) by a frame/box edge; boxes may only lie over a figure in front. · OD:L2208,L2210 · RULE
- line-break-law: Line-break law (short pairs never split; text breaks at meaning boundaries) written in KIT.md for NEW screens only; current layouts approved, do not edit old layouts; odds meter bar+word on one row. · OD:L2211,L2212 · RULE
- robot-metrics-report: Robots also measure death causes, rank reach and ending rates, real play time per kiếp/ending, per-kiếp table plus averages; MAIN widens the metric set itself. · OD:L2213,L2214,L2216,L2217,L2218 · ORDER
- text-wrap-scan-report-only: Run-on-text scan = REPORT ONLY: PDF with screenshot of each flagged spot for her approval; nothing changed until approved. · OD:L2214 · ORDER
- life-number-header: Top-left name/age line also shows life number in words (Kiếp thứ nhất/hai/ba...); co-op shows each player's own count. · OD:L2215 · ORDER
- odds-ladder-words: FINAL odds ladder (7 equal bands, cuts 18/31/44/57/70/83): Mong manh · Hiểm · Khó lường · Tùy duyên · Có cơ · Vững · Rất vững; no numbers, no word implying success; older words parse aliases only. · OD:L2219,L2220,L2221,L2222,L2223,L2224,L2225,L2226,L2227,L2228 · RULE · replaces OD:L2219,L2220,L2221,L2222,L2223,L2224,L2225,L2226,L2227
- selection-scene-build: Cinematic selection (nhập cung) scene = BUILD NOW, top priority, exempt from freeze; goal first-impression WOW. · OD:L2229,L2231,L2232 · ORDER
- selection-royal-minigames: Each royal's «question» is a mini-game (existing rule), dialogue frames it; results feed the one entScore to ceiling/-1/-2; no word-quiz. · OD:L2231 · RULE
- selection-waiting-yard: Idea: waiting yard before royals arrive, ~20s countdown to befriend a few girls (known by name/face), 3 ceremony rounds with giữ thẻ bài/ban hoa; ranks unknown except her round and befriended; MAIN recommendation sent. · OD:L2233,L2234 · OPEN
- selection-scene-story: Selection scene is a story: narrator, crowd chatting, she is summoned with a few others, Hoàng thượng already seated with Thái hậu and Hoàng hậu; Thái hậu asks first, then Hoàng thượng, then Hoàng hậu, 3 mini-game rounds with thiện cảm gain/loss. · OD:L2235 · ORDER · replaces OD:L2229 (giá đáo entrance part)
- selscene-story-format: Selection scene is a story with narrator ma ma: yard, round summoned, hall with royals already seated (no announcements), dialogue frames Thai hau > Hoang thuong > Hoang hau, each sets one test (3 rounds); each round also moves thien cam with that royal. · OD:L2236 · RULE
- yard-drama: One generated drama per life in waiting yard, never the same twice; actors chosen from real tu nu by net + relations; she may act (defend/join/mediate/stay out); results carry into game. · OD:L2239 · RULE
- yard-roster-12: MAIN rec: 12 tu nu incl. her (3 rounds x 4); start roster ~12 consorts, cap 20 unchanged. · OD:L2241 · ORDER
- roundmates-known: Girls in her round: she knows face and their result/rank; round-mates' names also known via eunuch roll-call. · OD:L2242 · RULE
- selection-test-types: Three test types, one per royal: mini-game, doi dap, hanh xu (surprise incident then options); not all 3 mini-games; each pool large. · OD:L2244 · RULE · replaces OD:L2236
- drama-variety-no-repeat: Drama pool must be large (>=60 yard seeds, >=40 hanh xu, >=40 doi dap), composable; no-repeat memory across lives; "5-10 drama rat it". · OD:L2245 · RULE
- drama-knowledge: Stepping into drama = she knows faces of all involved (and they know hers); ignoring = faces seen, no names, they do not register her. · OD:L2246 · RULE
- name-reveal-greeting: Follow existing greeting rule everywhere incl. yard: names given depend on net + rank (proud high-born may not); optional "Hoi danh tinh" step; no new logic. · OD:L2247 · RULE · replaces OD:L2240
- edict-rank-reveal: Ceremony only decides KEPT or BAN HOA; ranks come days later by edict (sac phong); other girls' ranks learned when news spreads. · OD:L2248 · RULE · replaces OD:L2242
- event-catalog-order: ORDER: event catalog count + ROBOT-10 metric 12 event variety, then report and propose content to add. · OD:L2249 · ORDER
- yard-4-khac: Waiting yard = one buoi of 4 khac, 4 actions of her choice, no seconds countdown. · OD:L2250 · RULE · replaces OD:L2241
- learn-notice-rule: After edict show a clear SAC PHONG NEWS screen (face + name + new rank per girl). Standing: whenever she learns something, game tells her clearly then, never silently in a tab. · OD:L2251 · RULE
- selection-rank-result: FINAL: selection result = origin rank +1 (good) / same / -1 (poor); no new life enters above TAN (BAL.entry.cap=Tan). "Toi khong muon bi stuck hoai o mot kiep." · OD:L2254 · RULE · replaces OD:L1250,L2237,L2252,L2253
- hoa-than-cap: Hoa than princess origins (Cao Ly, Bac Dich, Phu Tang) follow +/-1 with cap PHI; +1 needs good result AND high Sac. Other origins keep Tan cap. · OD:L2255 · RULE
- selection-test-adapt: Test pick adapts to each royal's hobbies and "chu trong"; all 3 answers must look virtuous, best depends on that royal; no hints on options in selection. · OD:L2257 · RULE
- selection-no-hint-result: No-hint exception is ONLY the nhap cung selection; elsewhere option cards keep odds + gain/loss. After each choice a RESULT card shows gain/loss. · OD:L2258 · RULE
- selection-skill-weights: Doi dap/hanh xu are skill not luck: royals' tastes learnable in yard/origin; weights mini-game 1/2, doi dap 1/4, hanh xu 1/4 plus base Duc/Tai/Sac; worst is -1. · OD:L2259 · RULE
- entry-roads-per-origin: MAIN rec: one stage per entry road: tu nu = yard+hall+edict; cung nu = sac phong scene, no exam; hoa than = trieu kien scene with same 3 tests, no tuyen tu; cn joins selection. Unanswered by owner. · OD:L2261 · OPEN
- robot-recommendations: Every ROBOT-10 report ends with RECOMMENDATIONS table (BAL key, proposed value): origin weights, death rate, Hoang hau speed, event/ky ngo frequency. Change values after her OK. · OD:L2263 · RULE
- evcat-thin-build: BUILD NOW (freeze-exempt): EVCAT thin spots P1 mini-game content, P2 intrigue, P3-P8 on one shared no-repeat memory. · OD:L2266 · ORDER
- titles-build: BUILD NOW: titles per main chapter and side line, plus in-life reputation titles (good and bad, e.g. Hong nhan hoa thuy), with gain AND loss. · OD:L2267 · ORDER
- robot-lag-measure: ROBOT-10 measures lag every run (solo and co-op pairs, per device and game-year) with LAG section in reports. · OD:L2268 · RULE
- minigame-skins: Every mini-game kind gets several visual skins (>=4 per kind), same rules different look, no-repeat; colors from kit palette. · OD:L2270 · ORDER
- figure-animation-goal: Goal: every character has living loop (breathing, cloth) plus action clip every 10-20s; measure first via ANIM-STRESS budget; no talking animation. · OD:L2271 · RULE
- cabinet-bg-repaint: Repaint Da Bao Cac: palace room background with horizontal shelves on it, not a full cabinet frame; keys unchanged. · OD:L2274 · ORDER
- offline-download: BUILD NOW before Wed 25/11: Thiet lap "Tai het de choi offline" downloads all images/sounds with progress, pause/resume. · OD:L2275 · ORDER
- consort-figures-m09: Upload the 32 redrawn consort figures (m09, clean cut) back into the game; she opens Foreman F for art. · OD:L2276 · ORDER
- toilette-no-gold-outline: Remove visible gold outline on mirror/table; keep name labels; area is invisible tap zone; no gold frame on tap. · OD:L2278 · RULE
- age-bands: Age bands become 18/28/39/51/64 (BAL.ageBand [28,39,51,64]), canon overwrite. · OD:L2279 · ORDER · replaces OD:L567
- toilette-layout: Toilette room: her figure stands in RIGHT part (on FOLD in the MIDDLE between table and mirror); fix figure scale; Thay xiem y picker on LEFT; Diem trang shows only face in mirror. · OD:L2280 · RULE · replaces OD:L2277
- mock-freshness-rule: Never send her a mock older than her latest rows on that topic; check OD dates vs mock date. · OD:L2281 · RULE
- video-2x: Every video to her = 2x copy or page with video controls. · OD:L2282 · RULE
- selscene-fix-list: Selscene review: correct narrator avatar, stage-height rule (Fold 2/iPad 4), small option buttons, result card at bottom, girls centred after others leave, hall layout no floating, speaker focus + blur, quarrel = two full bodies no shake. · OD:L2284 · ORDER
- result-reason-shown: Every result after an answer must say WHY (royal's reaction tied to what she values); never bare "mat thien cam"; applies to every result card changing relation. · OD:L2285 · RULE
- stage-height-rule: Figures at standard stage height (Fold 2 per view, iPad 4); never free size; toilette figure also uses the one standard size. · OD:L2287 · RULE
- kept-moment-star: Kept (thẻ bai) moment is a great event: HER figure is the star centre with the card; not a crowd backdrop. · OD:L2287 · RULE
- no-day-skip: No "Ba ngay sau" skip: days before the edict are real playable days (1 day = 1 tuan = 16 khac). · OD:L2287 · RULE
- no-odds-chip-sure-acts: Options that cannot fail (e.g. "Ta biet roi") show no odds word or "Nam chac" chip, whole game. · OD:L2287 · RULE
- art-style-audit: Art style inconsistent across game (japanese table, toilette, lodgings); Foreman C style audit vs STYLE_ANCHOR. · OD:L2287 · ORDER
- event-frame-layout: Event frame: speaker/messenger LEFT full body big, story box RIGHT, choice box below over left figure, then her figure RIGHT half-body small; never two figures stacked on left. · OD:L2289 · RULE
- major-event-own-bg: Every major event gets its own painted background with her figure on it (kept, ban hoa, etc.). · OD:L2290 · RULE
- dialogue-spotlight-typewriter: 1-1 dialogue without choices: speaker lit, other dimmed; every spoken line types out word by word; tap to finish. Tong quan focus shot: big, background blurred, box anywhere. · OD:L2292 · RULE
- roll-call-sync: Tong quan roll-call types line by line; as typewriter reaches a girl's line she lights up and name appears under her feet; never all at once. · OD:L2293 · RULE
- swipe-stage: Yard follows kit swipe-stage rule: stage-size figures, as many as fit, swipe with +N chips. · OD:L2294 · RULE
- yard-girls-per-view: Waiting-yard exception: Fold shows 4 girls per view if not crowded, else 3; elsewhere stage standard stays 2. · OD:L2295 · RULE
- hall-reveal-sequence: Hall: tu nu walk in, royals not shown; inner thought line, then Hoang thuong revealed first as big half-body close-up shrinking to seat; then Thai hau, Hoang hau. Every first character intro gets a polished intro shot. · OD:L2297 · RULE
- ui-expert-process: MAIN must bring her recommendations from a UI/motion idea worker; she must not design these herself. · OD:L2297 · RULE
- parking-lot-build: Everything in parking lot is to be BUILT now (Foreman E audits PARKING_LOT vs LIVE). Never ask her to pick pictures without sending pictures. · OD:L2298 · ORDER
- lodging-greet-unknown: Roommates not auto-known: grey "Nguoi la" silhouettes until greeted; known girls can live in other rooms, she meets who is present. · OD:L2300 · RULE
- ban-hoa-ends-life: Ban hoa = life ends, short epilogue line only, then new life; no outside-palace road. · OD:L2301 · RULE · replaces OD:L2299
- promo-countdown-chip: Show time left to next promotion round in one fixed chip at top edge of stage, short wording. · OD:L2306 · RULE
- lodging-day-drama: Lodging day before edict must have its own drama with reactions moving thien cam; pool generated. · OD:L2308 · RULE
- selection-contest: Selection = real contest: all 12 scored by same formula as her (law 1), visible scoreboard, TOP 4 kept, rest ban hoa; if she is not top 4 = ban hoa, life ends. · OD:L2312 · RULE · replaces OD:L2241,L2304
- yard-score-independence: Yard and lodging-day events do NOT change the selection score, only relations between tu nu; score = only the 3 tests by Hoang thuong, Thai hau, Hoang hau. · OD:L2313 · RULE
- promo-conditions: New promotion kinds use the same full condition set as ordinary promotion (Sung/Danh, gap, HH/TH, seat, exam), only occasion/route differs. · OD:L2315 · RULE · replaces OD:L2306
- favour-promo-per-emperor: Favour promotion depends on THIS emperor's net (e.g. da tinh low threshold, lanh lung high); occasion promotions use common thresholds. Numbers are examples only. · OD:L2316 · RULE
- personality-thresholds: Each net sets its own thresholds for closeness and grudge-to-action (per-net keys BAL.net.T[t]); numbers in her examples are examples only; go deeper on how net drives actions/emotions. · OD:L2317 · RULE · replaces OD:L2308
- opening-3-days: Opening = 3 playable days (3 tuan, 16 khac each): Day 1 enter + room assignment (12 girls, 4 per room, 3 vien), Day 2 yard + contest, Day 3 kept wait for edict; each day has drama; day title cards. · OD:L2321 · RULE · replaces OD:L2299,L2300
- likes-dislikes-gift: Everyone incl. her has likes/dislikes: liked gift = thien cam up, neutral = small/none, disliked = down; two-way, NPC->her and NPC->NPC gifts too. · OD:L2323 · RULE
- leave-palace-own-choice: Own choice to leave palace = ending, no confirm dialog; no outside life; epilogues varied by partner's net, age, cause, children. · OD:L2324 · RULE · replaces OD:L2309,L2310,L2318
- kp23-art-decision: Option B: new 107 redraws DROPPED, keep old pictures; later redraw only old FAR shots (faceless style, close shot); save credits for character creation. · OD:L2325 · RULE · replaces OD:L2303,L2311
- day-title-card: Every new game day shows title card with cổ trang date and "Chuong N - name" of current main road chapter; opening days get poetic names. · OD:L2327 · RULE
- promo-exam-routes: Special routes (favour, dai le, posthumous) are conditions to TAKE the exam, not exemptions; only son's birth = direct promotion; daughter's birth gets exam; weight table needed. · OD:L2328 · RULE · replaces OD:L2322
- two-way-scan: Law-1 two-way (likes/dislikes etc.) still not done; whole-game scan by a worker. · OD:L2328 · ORDER
- forced-removal-severity: Forced removal is NOT always lanh cung: graded by severity (lanh cung / thu dan / temple = life ends / prison+execution); audit every event for fit. · OD:L2328 · RULE · replaces OD:L2324
- far-shot-redraw-go: GO: review old event pictures; far shots with tiny people redrawn in old faceless style as CLOSE shot. · OD:L2330 · ORDER
- seal-groups: Seals: Hoang hau + Hoang quy phi one set; Quy phi and below one set; old cung nu + old ma ma one set; young cung nu + young ma ma one set; others own sets. GO draw. · OD:L2331 · ORDER
- art-credit-hold: Event pictures CONTINUE (ban hoa/giu the backgrounds, major-event bgs, Duong Tu vien rooms); only illustration pictures stay on hold. · OD:L2332 · RULE · replaces OD:L2325
- palace-name-audit: ORDER (Foreman D): audit every palace name and map position vs Ming/Qing, nearness advantages visible; ask before renaming. · OD:L2333 · ORDER
- lodging-name-layout: FINAL: "Duong Tu vien" (not a cung) with 3 so (Dong, Tay, Bac), each 1 room x 4 girls x 2 beds, plus shared Tien sanh where ma ma teaches. · OD:L2334 · RULE · replaces OD:L2319,L2314,L2320,L2326
- opening-day-plan: MAIN rec (build unless she objects): Day 1 Nhap cung (roll-call, room assignment, tien sanh lesson costing khac, dorm drama); Day 2 Dien tuyen; Day 3 Cho chieu (stay in palace, drama, edict, sac phong news). · OD:L2338 · OPEN
- promo-schedule: FINAL: no monthly check; promotion only at the right dai le (rare, uneven gaps), needs conditions AND passing exam; larger dai le may promote directly like son's birth; seat contest if full. · OD:L2339 · RULE · replaces OD:L2322
- promo-weight-scale: Weight scale: like a SON = direct, no exam (first son, dai le); like a DAUGHTER = one special exam outside the ky (daughter birth, later sons, Emperor favour, patron routes); posthumous = exam at death, conditions relaxed. · OD:L2340,L2348 · RULE
- law1-whole-game-audit: Law-1 (two-way) audit is NOT only likes/dislikes: re-run role-parity scan on LIVE, extend to gifts, thresholds, promotion routes, contest, endings, knowledge/greeting, ban cung, mini-games, co-op; table of one-way gaps; close by whole jobs (Foreman B). · OD:L2341 · ORDER
- seals-animated: ALL seal groups animated exactly like the approved Thai hau set; no stills, no sample trials. ONE common prompt + frame, same zoom size; boys/girls separate, only consorts merged (HH+Hoang quy phi one set; <= Quy phi one set). · OD:L2342 · RULE · replaces MAIN116 08:06Z samples-first question
- map-distance-favour: Keep palace names; map positions follow history roughly; consorts far from Emperor are visited less (BAL, measured on map); a visit to a far palace signals high favour (bigger Sung/Danh + news line); NPCs same. · OD:L2343 · RULE
- room-assignment-scene: Day-1 room assignment scene: girls in rows, giao duong ma ma lit (others dimmed, typewriter), calls names (intro shot then centre), groups of 4 to Tay/Dong/Bac so; roommates in her room show grey 'Nguoi la' until greeted. · OD:L2344 · ORDER
- day2-toilette-impression: Day 2 morning = toilette (dress + makeup, costs khac); appearance affects thien cam and a small first-impression part (~10-15%) of each royal's mark by THEIR own taste; shown with reason; every tu nu judged same. Recommended; owner leaned yes. · OD:L2345 · RULE
- result-animation: Per-girl result animation: eunuch calls name, she zooms+lights from row; kept = 'ban huong nang' (sachet) steps aside, sent home = 'ban hoa' backs off-screen; her turn gets own big background; synced with typewriter cue. · OD:L2346,L2352 · ORDER · replaces L2346 (folded in)
- day3-stay: Day 3 'Cho chieu' = STAY in Duong Tu vien for drama (approved). · OD:L2347 · ORDER
- promo-patron-routes: Add THAI HAU AN DIEN and HOANG HAU DE CU as daughter-weight special-exam routes (thien cam >= threshold by patron's net); ONCE per life per patron, renewed for a new TH/HH; NPCs same; faction-road direct endings stay. · OD:L2348,L2353,L2357 · ORDER
- promo-special-exam-caps: Favour special exam max once per 2 game years and 2 per life; each birth = one special exam; favour lets her sit even if other conditions unmet (seat + HH/TH block still apply). A FAILED special exam uses up that chance, no retry; wait for the ky. · OD:L2349,L2357 · RULE
- promo-ky-sac-phong: Ordinary promotion only at KY SAC PHONG on irregular festivals (BAL table): full conditions + exam, fail waits next ky; no monthly check. Approved + build now; a dai-le month replaces that month's ky. · OD:L2350,L2366 · RULE · replaces L2340 (proposal part A)
- phan-cung-scene: After every edict/promotion that changes lodging, a PHAN CUNG scene: palace + side hall decided by thien cam of Emperor, Hoang hau, Thai hau (scores from selection days count); same rule for the other kept girls. · OD:L2350 · ORDER
- day3-drama-pool: Day-3 drama: 1-2 per life, never repeated, chosen from seeded pool (backing rumour, stolen sachet, ma ma favourite, edict leak, ill girl); pool must be RICH/large; every choice gain+cost. · OD:L2353,L2357 · RULE
- ma-ma-inquiry: DO HOI MA MA (Day1/2, costs khac): three options, equal value: pay bac = sure answer; win her favour first; just ask free (answer depends on her net/thien cam: full/one point/refuse). Poor girls keep a road; NPC tu nu same. · OD:L2354 · RULE · replaces L2351
- music-groups: Audit every event/scene for music; add per-group tracks (daily variants, night, tension, joy, sad, mourning, each festival, conferral, DAI LE, selection opening, romance, THI TAM own track, lanh cung, contest, banquet; ordinary < GRAND ending < KY NGO ending); popups crossfade; tabs rotate variants. · OD:L2355,L2358,L2359 · ORDER
- story-dialogue-scenes: Every main-road chapter, side-line step and quest involving people opens with a short visual-novel DIALOGUE SCENE (speaker left lit, her right, typewriter, ~3-8 polished co trang lines), not just narration/notice. · OD:L2360 · RULE
- report-twice-daily: Send her a progress report (done / open / %) twice a day at 08:00 and 20:00 her local time; current main owns the scheduled tasks through rollovers. · OD:L2362 · RULE
- owner-timezone: Owner time zone = America/New_York (Atlanta, Georgia); report crons use CRON_TZ=America/New_York; never infer location from language. · OD:L2363 · RULE
- screen-change-veil: On EVERY screen/place/scene change keep one plain kit veil with a short co trang line ('Dang vao phong...') until ALL images are decoded, then show at once; never half-painted views. Scan every screen change. · OD:L2364 · RULE
- promo-dai-le: DAI LE every ~3-5 game years (lap hau, dang co, round birthdays, lap Thai tu; min gap 24 months): DIRECT promotion, NO exam, only those already meeting Sung+Danh of next rank and not blocked by HH/TH; one step; seat contest if short; NPCs same; none in quoc tang. · OD:L2366 · RULE · replaces L2340 (part B)
- grey-standin: Late-arriving figure shows KIT 59.1 grey silhouette in its exact place/size until decoded, so she knows a person is there. · OD:L2368 · RULE · replaces her '1' answer of ~07:25Z
- ring-design-order: Vong nguoi (people ring) is NOT decided: design/mock first (RING-DESIGN, Fold+iPad+2x+mp4, options+recommendation) and also for crowded Du do places, items/gifts/events; no build until she picks. NPC-initiated: ring auto-turns, figure zooms toward her then dialogue scene. · OD:L2371,L2372,L2373,L2375,L2377 · ORDER
- motion-design-order: MOTION-DESIGN worker: study game feel/how events appear (entrances, card flip, ring, transitions), audit LIVE, 3-5 proposals with mocks; not a full redesign. · OD:L2375,L2376 · ORDER
- ring-masters-followers-etiquette: Ring holds masters; followers stand smaller behind. Going to a follower without greeting her master = BAT KINH (unless covert 'hoi len' option with risk); servant-to-servant and master-to-servant need greeting the master first; same for NPCs. · OD:L2379,L2380 · RULE
- ring-group-and-scene-mock: Mock both 'vong nhom' (one ring, each slot a group of 1-4 showing what they do; tap opens scene) and wide frontal SCENE (feet on floor band, pan camera); person ring only for choice screens. · OD:L2381,L2389,L2391,L2392 · ORDER
- action-relationship-effect: Every action toward another person's people has a relationship effect: servant may refuse (nothing) or talk (owner grows suspicious, trust drops, may leak); same both ways and NPC-NPC; no pre-warning, effects show after. · OD:L2385,L2386 · RULE
- foreman-no-idle: No foreman idle while work is piled up; give whole jobs, not tiny pieces. F runs ROBOT-10 life runners on free seats taking queue from E/B to cut robot test to ~1 day. · OD:L2387,L2388 · RULE
- foreman-c-nonart: When C finishes seals/marks art, give it non-art work (E70 road dialogue scenes moved to C). · OD:L2393 · ORDER
- no-reask-prompt: No 're-ask / choose again' prompt after she taps a GAME option (Quay lai, Bo cuoc, Ra tay ngay...). KEEP system confirms, in-world warnings, option-card Duoc/Mat/Goi y rows. Consequences show after. · OD:L2394 · RULE · replaces L2383
- character-image-no-ask: Do NOT ask her anything about character images (lip-teeth etc., parked) until she orders character-image creation. · OD:L2394 · RULE
- ai-api-tomorrow: AI API key + live AI narrator: handled 25/11; offer secure form in first morning exchange, then job to a foreman. · OD:L2396 · ORDER
- ring-no-dotted-oval: No dotted oval track under any ring; the oval is felt only from figure positions/scale. · OD:L2397 · RULE
- bg-brightness: Backgrounds stay at NORMAL brightness (day looks like day); no whole-scene dark overlay; focus shown on figures only (chosen lit, others softer/dimmed). Check kit 93/95 for darkening, report only. · OD:L2399,L2406 · RULE
- mock-complete-kit-first: Every mock shown to her must be COMPLETE (obey all her open rulings for that screen) and use existing kit parts only (labels, pills, avatars via kmini; strangers grey silhouette, no round avatars); missing part = KIT REQUEST. · OD:L2401,L2402,L2403 · RULE
- motion-picks: GO: mau 1 'Ban bai' (event choices as card hand: picture+short name, tap lifts, tap again chooses, 5-10 cards, no event frame first), mau 2 'Vong bao vat' (gifts via ring, no frame over face), mau 4 results fly one-by-one to HUD (no flip card). Mau 3, 5 dropped. · OD:L2404,L2405 · RULE
- crowd-view-pages: RING r2 REJECTED (18 on one Fold screen = unreadable). No hard per-place cap, but each VIEW holds max ~3-4 groups (pages/areas); NPCs need clear purpose; scale to 50-70 NPCs; iPad always ONE wide landscape scene; chosen person steps out toward her. · OD:L2406,L2407 · RULE · replaces L2400 (one-screen-all preference), L2398
- interaction-picker: Person-interaction choices must NOT be cards (cards = event choices only); no frame over the person; buttons animate near feet. Mock all 3: the hanging wooden plaque (the she leans to), quat nut, nan quat giay; winner used for every person-to-person screen. · OD:L2406,L2407,L2408,L2409 · ORDER
- place-areas: Tapping Ngu Hoa Vien (and any crowded place) opens a 2nd Du do level: its areas with head-counts; she enters one area. Written plan of which NPCs go where first, then C paints area map + scene per area. · OD:L2408,L2409 · RULE
- animation-smooth-required: Animation must be SMOOTH on Fold+iPad (measured frame times); dropping the animation is NOT an option, optimise until smooth. · OD:L2408,L2409 · RULE · replaces L2405 (f) fallback 'not built if not smooth'
- offline-fast: Offline download panel: music + panel must respond at once on open and 'Bat dau tai' start within ~1 s (was 10-15 s); before her flight 25/11. · OD:L2410 · ORDER
- tai-nghe-tiles: Tai nghe tabs first show ONE EQUAL TILE PER MON (2 cols Fold) with full info; ways to learn (tu hoc, thay, sach pho) only in a small popup after tapping a tile. · OD:L2411,L2412 · ORDER
- tap-sound-lag: Every tap sound (first tap and fast taps, mini-games) must play at once. · OD:L2411,L2412 · ORDER
- day-title-red-strip: Remove red strip at bottom of day title card (all full-screen cards / safe area); make reward 'Tac pham tu tay' reveal bigger. · OD:L2411,L2412 · ORDER
- new-day-order: Day must NOT turn until pending things of old day (rewards 'Nhan') finish; then day card, Tuan luc (stays closed until she opens it), only after closing it 'Tin trong cung'; events spread across buoi with per-buoi cap, never on top of the book. · OD:L2411,L2412 · ORDER
- tuan-luc-seal-figure: Tuan luc: mood seal shows wrong person (answer why on right); no dark flash when turning pages; figure size vs Hoang hau standard = CONFIRM only, no change without her word. · OD:L2412,L2414 · ORDER
- muc-luc-full: Muc luc = LARGE kit frame listing EVERY chapter by number + name (done / dang lam / chua toi); never 'Con khoang N chuong nua'; all roads. · OD:L2413 · ORDER
- fixed-info-rows: Tab info/chip rows stay FIXED under sub-tabs when scrolling, only the list scrolls (existing rule not obeyed). · OD:L2415 · RULE
- viec-nho-tab: Move 'Hoi han o tam cung ta: ai can giup?' out of 'Dang lam' into its own sub-tab; Dang lam shows only jobs in progress, person panel first; same for any 'open new' act above main content. · OD:L2416,L2417 · ORDER
- person-panel-scroll: Person panel: portrait frame NEVER moves (face always visible); left only text under portrait scrolls; right So truong/Tinh net/Da biet/Dao nay fixed, only act buttons scroll separately; every person panel. · OD:L2416,L2417 · RULE
- result-popup-short: Result popup: each change ONE short line '<Name>: thien cam +8' (no 'co thien cam hon', no old->new); cause once as title; long detail only in So ghi; 'Vi sao' only where cause is not the action, plain words naming the real cause. · OD:L2418,L2419 · RULE · replaces L2417 (3)
- tin-bao-rows: Tin bao/rumor digest: header 'Nghe noi:' once, ONE bullet row per item with kit stat chips (Danh +2 / Duc +3 / thien cam +30) in ONE colour scheme; no joined paragraph, no '???'. · OD:L2421 · RULE · replaces L2412 item 8
- du-do-marker-top: Her 'Ta dang o day' marker is ALWAYS top layer on every map (Du do, area maps), may cover plaque words. · OD:L2422,L2423 · RULE
- visitor-timing: No visitor/event scene may start or render behind while she is inside an activity (mini-game intro/play, reward, scene); waits until finished. · OD:L2424,L2425 · ORDER
- mirror-face-instant: Diem trang mirror must show her face the instant the mini-game opens (decode before show). · OD:L2424,L2425 · ORDER
- minigame-intro-required: Every mini-game first shows its kit intro (name, what to tap, what winning gives, like Diem trang LUAT CHOI); skip button states what happens; remove debug-looking red/green markers. · OD:L2425 · ORDER
- unnamed-person-wording: Unknown person in prose = just 'mot vi cung nu' / 'mot vi phi tan' / 'mot vi thai giam' (or rank title); never 'chua quen biet'; name tags of true strangers unchanged (OD:L673). · OD:L2426,L2427 · RULE · replaces kitNoUnk 'mot ... chua quen biet' wording
- visitor-figure-arrival: Whoever comes to find her is ALWAYS shown with face + name at standard figure size; arrival lines are co trang stage lines by rank (high rank announced 'Quy phi nuong nuong gia dao!', lower announces herself); lower rank greets first; never flat 'X khe cui chao ta'; no system explanation lines. · OD:L2428,L2429 · RULE · replaces L2425 (3),(4),(5) wording
- makeup-fit: Fix ALL makeup layers (eyes, brows, lips, blush) on every face picture in the game to sit exactly on the painted face; use dev/art/mkfit tool; worker MAKEUP-FIT. · OD:L2430,L2431 · ORDER
- minigame-start-dead: LIVE BUG: mini-game intro 'San sang' (and any button inside frames with a person figure, e.g. Loi dan 'Da hieu' and X) does not respond; every button must work and frames must be closable. · OD:L2434,L2438,L2440 · ORDER
- music-stops-bug: LIVE BUG: background music stops by itself mid-play and does not resume; check every stop/resume path. · OD:L2435 · ORDER
- delegated-no-minigame: Mini-game ONLY when she does the act herself; acts she ORDERS others to do (errands, nghe ngong, truyen loi) have no mini-game: result from doer's ability + BAL odds shown in words. Audit all acts self vs delegated. · OD:L2436,L2437 · RULE · replaces OD:L192,L195
- button-sound: Button tap sound sounds like a failure ('teo'); replace with neutral pleasant tap, failure sounds only on real failures. · OD:L2440 · ORDER
- robot-real-taps: Tonight robot presses EVERY button and checks it responds AND leads to the right result (Fold + iPad); robots tap like a real person (pointer taps with hit-check, never JS click; covered point = dead button FAIL). · OD:L2445,L2446 · RULE
- robot-life-no-cap: One life = until death or real ending, NO time cap (CAP45/CAP90 void); true hang logged then continue; run lives in parallel across all free seats. · OD:L2447,L2448 · RULE
- robot-no-exit: Robots never choose a voluntary exit road (xuat gia, xin xuat cung, bo cuoc...) while another option exists; bot-exit lives VOID and replayed; if exit is the only option left it is a real ending, not a bug. · OD:L2449,L2450 · RULE
- robot-rerun-audit: Audit every robot life against the 25/11 rules; rerun invalid ones (cap/timeout/stuck/bot-exit); machine-click lives that reached a true end are VALID; rates rebuilt from valid lives only. · OD:L2454,L2455 · ORDER
- robot-player-review: Every robot life also produces a player review (moment log + end review 1-10 on 10 areas, top 3 loved/hated, bugs, suggestions); merged into ROBOT_PLAYER_REVIEW.md; bugs fast lane, features to PARKING_LOT. · OD:L2456,L2457 · RULE
- makeup-boost: FINAL: all looks except Vung ve and Diem dua have NO small-size boost (same strength small as big, BAL boost -> 1); Vung ve and Diem dua not boosted, kept as approved sheet 74068c07 (vung big a bit lighter, diem small stronger than d8e0381b, diem big unchanged). · OD:L2459,L2453,L2458 · RULE · replaces L2433,L2442,L2444,L2452,OD 17/11 ~17:45Z
- mood-outburst: Mood bar + personality should force outbursts: at a mood threshold only forced options show (e.g. 4) to vent (gain mood relief, lose thien cam); NPCs fight for reasons (oan, ghet, mood); hot temper must not block Hoang hau road. Design deep-dive requested. · OD:L2460 · ORDER
- temper-outburst-forced-options: At her forced outburst (past BAL.ea.out.v 45) show only ~4 forced outburst acts her personality+feeling allow; she must pick one, no hold-back; each has venting gain + real cost, equal value. Design proposal first, then build. · OD:L2461 · ORDER · replaces OD 16/11 13:25Z+13:50Z "only Tiếp tục"
- makeup-small-face-boost: FINAL: good-looks small-face level x1.0, no size boost (BAL.toil.lod.boost=1). Send her ONE simple comparison picture, not many sheets. · OD:L2463 · RULE · replaces OD:L2462
- announcer-person-only-when-real: A person figure / "X dặn" appears in tip/notice/Lời dặn/guide frames ONLY if that person really announces it (Tống ma ma for Dưỡng Tú rules, Thái y for diagnosis). Mưu kế, tips, intros, system notices show only the event/subject picture. Audit all kitPersonDlg/kitCoach/tip/tour sites. · OD:L2464,L2465 · RULE
- focus-fig-standard-size: Person focus view shows the person at EXACTLY the stage's standard figure size (same px height, feet line, corner), copied 1:1, never smaller; all focus hosts on Fold+iPad. · OD:L2466,L2467 · RULE · replaces kit-focus-fig d500b6db (398->542) unless equal
- ending-sungphi-abdication: Idea (parked, PARKING_LOT #14): sủng-phi protected road + rare ending Thái thượng hoàng abdicates to her son, she leaves palace with him. Own design, history-checked. · OD:L2468 · OPEN
- trungsinh-research: Robots must play >=20 WHOLE lives on trungsinhgame.com (story, endings, features, events, death/life length); one combined report in morning, no mid-night reports; observation only, no change to our death rates without her ruling. · OD:L2469,L2473,L2476,L2477,L2482 · ORDER · replaces OD:L127 feature-only comparison
- life-closure-endings: A life may end with a STORY CLOSURE (happy/bittersweet, short epilogue + "Một kiếp khép lại"), not only death. Learn from other games, never copy. · OD:L2471,L2472 · RULE
- nhan-vat-ky-ngo: Idea (PARKING_LOT #15, parked): one special female NPC with owner's real face, different role each life (not Hoàng hậu/Thái hậu), starts age 16/26/max 36 then ages, hidden among map shadows, kỳ ngộ extras, end-of-life "nhân vật kỳ ngộ" summary. · OD:L2474,L2475,L2480 · OPEN
- co-ngu-titles: Whole-game literary (cổ trang) rewrite of every player-visible name/title/label, priority endings/end card/Luân hồi, then road/quest titles, then frame headers; one source per string. · OD:L2478,L2479 · ORDER
- vacation-freeze: New feature ideas wait until she is back from vacation; everything already started continues; keep bugs, landing, robots, wording of existing text, trungsinh research (study only). · OD:L2481,L2484 · RULE
- temper-driven-play-build: Exception to freeze: build TEMPER-DRIVEN PLAY now; her Khiêu khích/gây sự locked behind same reason gate as NPCs (oán/ghét/mood), locked card shows "chưa có cớ". · OD:L2483 · ORDER
- event-choice-cards-kit: Event choices = frameless stage (character+info on scene, no panel box) + kitHand cards (picture+short name, 5-10, no scroll, speaker left/her right) for EVERY event-choice and dialogue screen; person-to-person picker = thẻ gỗ treo (kitPick, <=3/page); never hand inside old frame. Replace whole family at once. · OD:L2485,L2486,L2492,L2493,L2496,L2497 · ORDER
- flight-priority-main-fixes: Before her flight: play-stopping system bugs first, MAIN account fixes them itself (no foreman hop); every fix LIVE before ~21:00Z. · OD:L2487,L2488,L2489 · CLOSED
- music-per-event-wiring: Per-event music (37 tracks on CDN) must be wired and landed (kit-music-r1); every PASS sha stays in lander queue until LIVE. · OD:L2490,L2491 · ORDER
- card-confirm-tick-x: Tap card lifts it + details; lifted card corner has green tick (confirm) and X (put back); tapping card body again does nothing; tapping another swaps. · OD:L2495 · RULE · replaces OD:L2486,L2493 "tap again = choose"
- nhv-areas-build: Foreman C dropped for Ngự hoa viên; MAIN children build garden map + 5 area scenes + areas/groups/person flow; videos Fold+iPad of everything she asked. · OD:L2498,L2499 · ORDER
- no-busywork-slots: Fill free worker slots ONLY with real whole jobs (one worker = one whole job + family); never split jobs into small pieces to look busy; a free slot with no real job stays free. · OD:L2500,L2501 · RULE
- gain-list-format: Every TỐN/ĐƯỢC/MẤT gain list: one item per line (or 2-3 columns), each a clear plain sentence, never a "·"-joined wall; rewrite unclear items. · OD:L2502,L2503 · RULE
- emotion-seals-no-menus: Emotion seals never pop on menu/selection/identity screens, only in-play moments. · OD:L2502,L2503 · RULE
- outside-palace-wording: While outside the palace (home, khuê phòng, phủ, journey) labels use station-fitting words (tì nữ/nha hoàn/gia nhân; family elders, no "Chí tôn", no palace ranks); palace words only after entering; "tạm" chip never covers a place name. · OD:L2504,L2505 · RULE
- outside-palace-event-gating: Events/news/visitors must fit where she IS: palace-only events (cung nữ visits, consort visits, gossip sellers, "tiểu chủ") never fire at home; home phase gets home-fitting events; one place/phase gate for all event pools. · OD:L2506,L2507,L2516,L2517 · RULE
- duddo-fullscreen-home-links: Dư đồ is FULL SCREEN on iPad (never half panel); home maps show silhouettes + head-counts; verify and build every outside-people carry-over link into the palace story (dev/OUTSIDE_PLAN.md §9). · OD:L2508,L2509 · ORDER
- people-tab-only: ALL person info (portraits, cards, nết, ghét, thiện cảm) lives ONLY in a dedicated People tab; action tabs hold only actions and may link to a person. · OD:L2512,L2513 · RULE · replaces OD:L2511 (22:56Z person-card-in-Giao-tình plan)
- minigame-colour-assets: Minigame choices relying on colour/art must show real colours (embroidery spools all same red = bug); fix whole family + empty "?" hint bar. · OD:L2514,L2515 · ORDER
- outside-palace-news-gating: While outside palace NO palace news reaches her by itself (no Tin báo, no "xưng danh"); only via buying news or sending someone dò la; remove "Không gặp ai" filler lines; test zero palace news at home. · OD:L2518,L2519 · RULE
- no-code-drawn-art: No picture drawn in code, ever; missing art slot must never ship as code stand-in; paint entry-gate slots with Magnific, list/paint every unpainted slot, build check that every reachable art slot exists on CDN. · OD:L2520,L2521 · RULE
- makeup-preset-sets: Makeup preset sets (cool/warm, each set = eye+cheek+lip+brow as ONE block) must be pickable; regression after allot/inventory change. · OD:L2522,L2523 · ORDER
- mirror-skip-blurry: Mirror minigame must wait for her steps (no auto-advance to Khuynh thành result); result portrait must be sharp, no upscaling small images. · OD:L2524,L2525 · ORDER
- ipad-size-parity: On iPad info panels keep the same PROPORTION of stage as on Fold (right column too big); audit every panel/chip/title plaque, one kit size rule, no overlap with place titles. · OD:L2526,L2527 · RULE
- ipad-no-sound: iPad has no sound (music+SFX): check audio unlock, offline cache of sound files, mute/volume, standalone mode; fix every sound path on iPad+Fold online+offline. · OD:L2528,L2529 · ORDER
- place-time-rules: Forced moves (giải ra, cấm túc, lãnh cung) must move her to her own room at once; no arrival event for a person already with her; overstay must be warned BEFORE it happens; no punishment without visible prior warning. · OD:L2530,L2531 · RULE
- tinbao-wording: Each news/report line = ONE clear cổ trang sentence: full title+name once, no code-like glue ("=", "· thành", stacked brackets), merge same person's news; speaker already shown so text never repeats name; no "TỐN không/ĐƯỢC không" on free actions. · OD:L2532,L2533,L2542,L2543 · RULE
- home-mark-map: Her own room/palace always has a clear home icon on Dư đồ and top bar; under cấm túc she is already in room and map says so ONCE; "Về phòng" button never cut off; when all places lock show one reason + home mark. · OD:L2534,L2535,L2558,L2559 · RULE
- duddo-text-grouping: Dư đồ text too heavy: group similar places into zones per 18/11 rulings, label = name + one short count, no repeated status line. · OD:L2536,L2537 · RULE
- tainghe-info-overlap: Tài nghệ level rows must not overlap (name vs reward on separate lines); tapping a skill name opens its info every time; popups only from visible labelled targets; shared buttons/info in shared kit places. · OD:L2538,L2539 · ORDER
- skill-balance: Rebalance skill progress: 100 points per bậc with +2 per session is hopeless at 16 khắc/day; whole balance pass (skills, levels, minigame score, rank pace); target visible level in a few days and realistic path to Hoàng hậu in one life; measured table + 2 options. · OD:L2540,L2541 · ORDER
- feature-merge-report: Merge duplicate features: ONE feature = ONE button, ways chosen inside; keep ALL outcomes; tiers nhẹ/vừa/nặng with one representative act each; applies to EVERY action button in the game; report with inventory + GỘP/ĐỂ RIÊNG per act; merge ONLY true duplicates, distinct features stay separate. · OD:L2544,L2546,L2547,L2548,L2549,L2550,L2551,L2588,L2589,L2590,L2591 · RULE
- makeup-ration-accepted: Makeup colour ration logic accepted (limited colours early, more when bestowed); son-phấn question closed. · OD:L2545 · CLOSED
- modal-out-of-order: Every action dialog must open ON TOP at once, never queued behind an open sheet (Sai đi dò la shown only after closing X); robot real-tap sweep of every tab/act for out-of-order screens. · OD:L2546,L2547 · ORDER
- evidence-per-charge: Each accusation needs its OWN kind and own required pieces (no total count); accusation follows evidence kind (xa xỉ, mưu hại, tư thông...) with own reason text; heavier crimes harder to find, all findable; harm/accusation against her shows WHO, WHY, WHICH evidence; two-way. Option A, 8 charges. · OD:L2548,L2549,L2554,L2555,L2569,L2570 · RULE
- action-count-budget: Calculate how many khắc-costing actions per day fit 16 khắc across Hành sự + Dư đồ + Tư trang etc.; she leans <=16 Hành sự acts (20-25 was only an example); give numbers. · OD:L2552,L2553 · ORDER · replaces OD:L2550 "20-25 buttons"
- result-shows-new-total: Every act/result touching a person shows change AND new total, e.g. "Hoàng hậu thiện cảm +8 (42)"; recommend lighter way to show Hậu cung relationship numbers. · OD:L2552,L2553 · ORDER
- makeup-skill-roll-học-nhanh: Điểm trang = one tap by skill, but keep "Tự tay điểm trang" button for full minigame; every kept learning/exam minigame gets "Học nhanh" (one tap, flat Tùy duyên odds, a work via Học nhanh yields no product). · OD:L2554,L2555,L2567,L2568 · RULE
- stat-pace: Danh/Đức/Sủng/thiện cảm/oán hit 100 in year 1 while Đáp ứng = too fast. Option A: max +8 Danh/Đức/Sủng and +12 thiện cảm/oán per rise, slower near cap, rank-linked cap, <=3 big events/day one per kind, kỳ ngộ every 2-3 days. · OD:L2556,L2557,L2562,L2603 · RULE
- homeway-light-punish: Overstaying a place is LIGHT, never 2 months cấm túc; tiered punishment by weight for every cấm túc source; no fault without a way home; "làm phiền lúc thánh thượng nổi giận", "ăn mặc vượt phẩm", "vượt phẩm" = NHẸ. · OD:L2558,L2559,L2581,L2582 · RULE
- top-bar-ve-phong: Top-bar "Về phòng" ALWAYS walks her to HER OWN room, label "Về phòng · N khắc" (near 1, far 2); her palace emblem on top bar and Dư đồ. · OD:L2558,L2559 · RULE
- standing-live-push: Every build passing review + lander gate chain + QC goes LIVE at once, no asking; MAIN does FF push from lander's staged sha. · OD:L2560,L2561 · RULE · replaces OD:L220/L1370 "sếp writes cho phép đưa lên live"
- news-sieve: Tin báo shows ONLY news touching HER (acts on her, evidence holders, who was favoured, promotions/demotions) plus big harem harm; small NPC drama stays in Sổ ghi (full record: cause, doer, victim) with monthly summary; nết open from start; lower rank never mocks higher. · OD:L2563,L2564,L2565,L2566,L2583 · RULE · replaces OD:L2564 point (2)
- minigame-trim: KEEP every minigame deciding a success chance (scheme boards, Dư đồ act games, nghiệm thân); CUT tát/né (one tap by skill). · OD:L2567,L2568 · RULE
- find-odds-model: Evidence-find odds: crime base + HER Tâm cơ vs target's Tâm cơ (main, +/-2 steps) + target-room guard + Tai mắt count bonus (cap +2) + each miss +1; sent servant skill only a small factor; every search is sent (sai người); explain in plain words in game. · OD:L2571,L2572,L2573,L2574,L2575,L2576 · RULE · replaces OD:L2572,L2574 (rank-gap, servant-tâm-cơ)
- owner-bugs-top-priority: After landing, all owner-bug jobs from today are top priority. · OD:L2577 · ORDER
- pet-plant-quick-care: Pet care and plant watering minigames stay as is; add "Chăm nhanh" (one tap, lower result, Tùy duyên) and "Giao người chăm" (servant does it, passive by servant skill, less/no khắc). · OD:L2578,L2579 · RULE
- standing-recs-applied: Whenever MAIN gives a recommendation it APPLIES it at once and tells her in one line; ask only where no clear recommendation; also add own wider recommendations for the same root/pain for every owner report. · OD:L2581,L2582,L2584,L2585 · RULE
- noise-budget-sieve: MAIN recs applied: player-noise budget table + QC gate per interrupting channel; one sieve for every info surface; CUNG QUY rank etiquette for all NPC behaviour; permanent text-hygiene test. · OD:L2585 · ORDER
- duddo-two-levels: Dư đồ = TWO LEVELS: level 1 zones (one tag, total bóng), tap zone shows level 2 with EVERY place and detail; grouping never removes a place; all map views. · OD:L2586,L2587 · RULE
- pace-table-all-bars: ONE pace table for EVERY progress bar measured on LIVE (acts per step; flag one act <1/15 or >1/3 of a step; fix via BAL); every gain row shows "+6 (12/100)". · OD:L2593 · ORDER
- progress-bar-in-tier: "Tiến bộ" shows progress INSIDE current bậc only (e.g. 8/20 to next bậc), not 0-100 total; full/"đã tinh thông" at Tông sư; gain rows "+6 · 8/20"; whole family of bậc bars. · OD:L2595 · RULE
- duddo-lucung-zones: Đông/Tây lục cung zones STAY in map-zones; her palace grouped with marker; Đông cung own tag. · OD:L2598 · RULE · replaces 18/11 ~19:45Z part (3) lục cung zones cancelled
- giam-oan-discoverable: Make oán/danger reduction discoverable: Nguy hiểm chung panel lists top haters with direct buttons (Tạ lỗi/Nhún nhường/Biếu quà/Xin che chở/Phòng bị) + "Cách giảm" line on every stat box; oán/ghen cool down over time. · OD:L2599,L2600 · ORDER
- verdict-in-result-card: Every act aimed at another person (nói xấu, harm, dò la, gifts...) shows verdict stamp Thành/Hỏng/Bỏ dở + sentence + TARGET row with real change + her rows. · OD:L2601,L2602 · RULE
- perf-gate-interleaved: Perf gates run branch and LIVE interleaved in one container x3; PASS if branch median longTaskMaxMs <=LIVE x1.25 and no new error/stall. · OD:L2604 · RULE
- closing-place-chip: On last allowed khắc of a place a pulsing chip under top bar "Nơi này sắp đóng cửa, mời tiểu chủ rời đi" (tap = Về phòng); 2-khắc grace in next buổi, red chip; punishment from khắc 3 is NHẸ; no thị vệ dialog; never walk out already cấm túc. · OD:L2605,L2606 · RULE
- result-rows-keep-all: KEEP ALL result/gain/cost rows everywhere ("Tốn: không", "Được: không", BẠI line, empty Thành rows); never hide; kit-empty-rows hide rule must not land. · OD:L2607,L2608 · RULE · replaces OD:L2585 item (E) hide empty rows
- goal-links-guide: Every goal/task line naming person/place/item/act = underlined link opening "Cách làm" panel with "Đi tới"; Dư đồ shops carry "Mua bán" mark + legend; named eunuch peddler must exist at findable place. · OD:L2609,L2610 · ORDER
- instant-choice-result: EVERY choice tap shows its result RIGHT AWAY in place (visitor scenes, in-visit talk buttons, events), no deferred result; next screen only after she sees it. · OD:L2611,L2612 · RULE
- odds-word-honesty: Odds word (Mong manh...Rất vững) only on options that really roll a chance, always the TRUE word; life/ending-changing options (xuất giá, đi tu, tự vẫn...) show NO odds word, instead one warning line "Cẩn thận khi lựa chọn". · OD:L2613,L2614 · RULE · replaces MAIN 160 "Mong manh" relabel
- place-icon-size: Every Dư đồ place icon as BIG as the "Ta" marker, above the place name, on all map views and both devices; one size per level, spread labels not shrink. · OD:L2615,L2616 · RULE
- buoi-veil-tint: Every dimmed backdrop/veil takes tint from current buổi: sáng pale warm mist, trưa bright haze, chiều amber sunset, tối keep today's dark; one kit veil token per buổi. · OD:L2617,L2618 · RULE
- titles-rebalance: Rebalance all danh hiệu: bars from real act frequency, quality not just count, <=3 tiers per family, rare top tier (mostly beauty + small stat bonus), fit her rank/road, reachable not too hard; 6 recs APPROVED. · OD:L2619,L2620,L2628 · RULE
- look-gate-ring-cards: Bàn bài, thẻ gỗ, vòng người/nhóm, vòng bảo vật NOT approved: nothing lands before she sees Fold+iPad VIDEOS and says ok; "bay về túi" LIVE ok. · OD:L2621,L2631,L2632 · RULE
- dress-hoa-dien: Trang điểm skip only the makeup process; she still picks clothes and HOA ĐIỀN; fix hoa điền stuck to look; add hoa điền worn slot. · OD:L2622 · ORDER
- worn-slots-merge: Merge look-alike worn slots on the dress screen (two wrist slots, necklace...) or compact grid; right side has too few items. · OD:L2623 · ORDER
- xa-xi-rescale: Rescale xa xỉ: full outfit of 7-8 rank-fitting items sits inside her rank band; only items above rank push over. · OD:L2624 · ORDER
- strip-clothes-npc-choice: Strip-clothes = an NPC CHOICE (not random event, no rarity knob); outfit goes into the doer's chest as real EVIDENCE; she may do it to others too (two-way). · OD:L2625,L2629,L2630 · RULE · replaces OD:L2625 (rare-event rule)
- strip-replacement-cost: After stripping, maid road costs wait 2 khắc plus Danh/thể diện loss vs paying 10 bạc. · OD:L2626 · RULE
- vague-wording-stats: Vague words ("Hoàng thượng để mắt thêm", "thêm thể diện") must name the stat (Sủng +, Danh +, Đức +) sized by +/++/+++ or numbers; whole game. · OD:L2627 · RULE
- oan-pace-no-event-cap: NO cap on events or NPC choices (all follow NPCs); control NUMBERS: oán gain one bounded step per cause, per-person daily cap, fades per DAY, NPC acting on her spends oán, newcomers start near 0, acting needs oán above threshold; measure robot lives. · OD:L2629,L2630 · RULE · replaces OD:L2557 (b) event cap idea
- ring-person-spec: Vòng người = real rotating ring like Vòng bảo vật: front person bright, rest dim; tap = zoom full-body, slide LEFT, buttons drop down RIGHT; only ONE person on stage (her figure does not walk in); vòng nhóm same; show event-choice cards in video. · OD:L2631,L2632 · ORDER
- new-kit-replace-all: The new animation kit replaces ALL old frames of the same family, landing the whole set live at once, not map-only. · OD:L2633 · RULE
- motion-kit-family: New motion family (ring of people/groups/treasures, Ban bai kitHand, plaque pick) is ONE animation kit replacing every old frame of the same kind game-wide; goes live as ONE WHOLE SET, gate = family scan old left = 0 + her video ok. · OD:L2634 · RULE
- punish-tiers: Penalty tier decided by the crime, same for every rank. 4 tiers: nhe (minor punishments, no rank change), vua (giang 1 bac), nang (giang bac + day lanh cung), tu toi (ban chet, may be commuted to phe vi + lanh cung). Two-way (her too). · OD:L2635,L2636,L2642,L2650,L2659 · RULE · replaces OD:L2636,L2638,L2642 (earlier tier drafts)
- pace-slow: Game too slow: stats rise moderately and land just at next rank's bar; time per rank shortened at seat-free low ranks; target robot life reaches an ending in <= ~4h; higher ranks need harder conditions. · OD:L2637,L2638 · RULE
- sidequest-limit: Limit phu tuyen: askers must fit her rank band (no Tai tuong asking a Quy nhan, no cung nu asking Hoang hau); at most ~2 open at once; short 1-3 steps; not whole-game; only people who know her. · OD:L2639,L2640 · RULE
- punish-extras: Phan toa (failed accusation returns same tier on accuser) approved; repeat offence (3rd nhe in a year = vua); tu thu lowers a tier; lanh cung exits (minh oan, dai xa, patron plea); pregnant consort deferred to after birth. · OD:L2642,L2650,L2652 · RULE
- person-panel-b: Person-info panel option B (slim portrait strip + 3 tabs Thong tin / Giao tinh / Viec) chosen; portrait may be smaller there. · OD:L2643,L2644 · RULE · replaces OD:L2711 later overwrites tab Viec
- ring-front-size: Ring front person = exactly today's LIVE stage figure size per device; never covers a button/plaque/tab/tap target; full body shown (head and feet in stage). Ring rotation motion approved. · OD:L2646,L2648 · RULE
- punish-evidence-count: Evidence needed = tier x 3 rank groups of the accused (<=Quy nhan / Tan-Phi-Quy phi / Hoang quy phi-Hoang hau): nhe 1/2/3, vua 2/3/4, nang 3/4/5, tu toi 4/5/6. Do not split detail further (her: don't over-split). · OD:L2652,L2658,L2659 · RULE · replaces OD:L2650,L2652 (strong-proof kinds, +1/+2 add-on)
- result-card-compact: Kit result card height = content (no empty band); shows her rows + at most 3 named people most affected, rest folded into one summary line per stat, full list in So ghi; fit Fold + iPad without scrolling. · OD:L2654,L2680 · RULE
- punish-witness: Nhan chung and chung cu are two separate counts, kept apart. Witnesses required ONLY for nang and tu toi (nhe/vua need evidence only); MAIN sets witness count in BAL (first: nang 1, tu toi 2). · OD:L2662,L2667,L2668,L2669 · RULE · replaces OD:L2659 (merge of witness into evidence)
- emperor-end: Emperor natural death = rare on a wide curve, no fixed age; new reign-end events NHUONG NGOI, PHE, LAT DO driven by game state; reign length not fixed. · OD:L2664 · RULE · replaces OD:L2657
- her-life-end: Her life ends ONLY when Hoang thuong decides, the Emperor's reign ends (death, nhuong ngoi, phe, lat do), or she decides. Age-40 'Tuoi xuan qua di' end removed; illness/poison/assassination STILL end her life. · OD:L2666,L2670 · RULE · replaces OD:L2657
- event-card-count: 7 cards per event is NOT a hard cap; events needing more keep them; still NO paging (kit lays out more columns). REMOVE every 'Thoi' / 'Bo qua' card that only closes (X close does it). · OD:L2672,L2683,L2684 · RULE · replaces OD:L2672
- plaque-post: ONE plaque post at one fixed place (same x, same top) for every choice board and device; 2-column boards grow leftward; result card must not cover board; short fixed 'Sang buoi' label. · OD:L2674 · RULE
- ring-3-sizes: Ring figures use exactly 3 sizes: LARGE = chosen (front), MEDIUM nearer, SMALL far; dim follows the same 3 tiers; one kit name plate per figure. · OD:L2676 · RULE
- choice-marks: On every CHOICE surface Duoc/Mat rows show only marks (Danh +, ++, +++ ; minus for loss), incl. Bac and Suc; TON row always shows exact amount; exact numbers only in result card and So ghi; odds stay words. · OD:L2677,L2678 · RULE · replaces OD:L2678 (earlier wording row 7 'or exact numbers')
- event-scene-no-figure: Event scenes (Ban bai stage): NO character figure, only event background + cards + info box on top. · OD:L2680 · RULE
- sacphong-slot: Top HUD row fixed slot 'Sac phong 5/32 tuan' = weeks PASSED / total gap; 'Dai le N/M tuan' when next is a dai le; 'Sac phong: tam hoan' in mourning; tap opens promotion info. Sac phong stays on year's festivals (no 3-month rhythm). · OD:L2682,L2685,L2686 · RULE
- stat-growth-curve: All six stats share slowdown growth with band [2,5,8]; never fall by themselves; soft ceiling (Danh/Duc/Sung = next rank bar + 8, Sac/Tai/Tam co = 100), no hard stop; NPCs same. Monthly rescale and promotion adjust REMOVED. 'Ok lam chi so nhu khuyen nghi'. · OD:L2689,L2692,L2696,L2697 · RULE · replaces OD:L2688,L2691
- stat-fade: Sung fades monthly if Emperor did not see her (-2 first month, up to -5); Sac fades from age 28 (-1/yr); Danh/Duc/Tai/Tam co never fade by themselves; NPCs same. · OD:L2694,L2695 · RULE
- card-no-flip: NO flip anywhere: every card shows info on FRONT (name, picture, Ton exact, Duoc/Mat marks, odds word); tap = card enlarges with ONE confirm button under it, per Game of Dice. · OD:L2699,L2700 · RULE · replaces OD:L2654,L2680
- owner-comms: MAIN messages her ONLY for LIVE pushes, finished owner-bug fixes, items she asked to see, real decisions; each <= 3 short lines; routine routing never reported. · OD:L2701 · RULE
- person-picker-round: Only the person-picker row at top of Hau cung tabs becomes round kit avatars; the selected person's big portrait frame below stays as is. · OD:L2702 · RULE
- witness-real-npc: Every witness must be a real NPC who was there, stored by id and shown by name; no real witness = none; drop invented-evidence fallback. · OD:L2703 · RULE
- evidence-keep-simple: Evidence/witness stays simple for player: charge card = one line 'Chung cu a/b - Nhan chung c/d' + odds word; details only in So ghi. Any build adding a layer the player must read/tap: stop and ask. · OD:L2705 · RULE
- exposure-line: After any bad deed result card shows ONE short line: 'Khong ai hay biet.' / 'De lai dau vet.' / '<Ten> da trong thay.'; no new screen or sub-mechanic; NPCs same. · OD:L2706 · RULE
- witness-handling-tiers: Dealing with a named witness has 3 levels: nhe 'De doa bit mieng' (costs Suc only, small -Duc), vua 'Mua chuoc' (costs bac; refused = no bac lost), nang 'Thu tieu' (life; heavy -Duc, -Danh). Odds from Tam co. Once it worked it stays worked (no recant/reappear). NPCs same. · OD:L2707,L2709,L2713,L2714,L2720 · RULE · replaces OD:L2667 (no buy-off), L2709,L2713 (order of levels)
- emperor-acts-gap: Few daytime Emperor/tranh-sun options: law 8 expert first, inventory Emperor acts, ONE plan surfacing more daytime Emperor moves on Hanh su/Du do; show plan first. · OD:L2708 · ORDER
- hau-cung-info-only: Hau cung tab = INFO ONLY (original big avatar frame, B-style info tabs, no Viec/act tab). Person-interaction buttons move to meeting the person on Du do / Hanh su (tuy duyen). Hau cung card keeps only 2 general buttons 'Tim gap' and 'Ghe cung'. · OD:L2710,L2711,L2715,L2716,L2729 · RULE · replaces OD:L2644
- tier-choice-sets: A choice set about ONE matter = max 3 tiers nhe/vua/nang; cost and result rise together; same-result options merged; each matter weighed on own scale (not nang = life). Step 1 whole-game audit. Rewrites law 2 in START_CORE. · OD:L2717,L2718,L2719,L2720 · RULE · replaces law 2 equal-value choices
- tranh-sung-merge: Emperor acts merge into few clearly different one-button moves: Hien nghe, Dang le vat, Hau chuyen, Chan ngu gia, Xin an dien, Dut lot lat the; tiers inside. Approved. · OD:L2721,L2722,L2729 · RULE
- duc-vs-danh-fall: DUC falls on any wicked deed she does (known or not), sized by tier; DANH falls only when the deed is exposed. Same for every scheme and NPCs; values in BAL. · OD:L2724 · RULE · replaces OD:L2709 (thu tieu always -Duc -Danh)
- one-tap-merge: Merged button: ONE tap = act; odds word before tap; game auto-picks her best fit; tiers only where matter has them; RESULT specific and true (real topic/art/item and real reason). Convert EVERY door; same for NPCs and co-op. · OD:L2725,L2726,L2727,L2728,L2729,L2730,L2731 · RULE
- tier-bounded-outcome: Inside a picked tier the outcome is auto-picked among that tier's real outcomes (never heavier than tier); no extra confirm after nang; variety in real outcomes on real people; NPCs/co-op same. · OD:L2732,L2733,L2734 · RULE
- keep-second-step: A button keeps its second step when player must choose WHAT/WHOM (target person, item, place, different matter); only method variants of same act on same target merge. · OD:L2735,L2736 · RULE
- plaque-restyle-thelua: Plaque boards restyled from dark wood to light ivory silk card look ('the lua'), CSS only, once in kit, motion/layout kept. · OD:L2738,L2739 · RULE
- phuc-duyen-deck: Phuc duyen = her own earned card deck; Kho bai unlimited, carry 10, each season (3 months) draw 3; 3 families Cong/Thu/Thoi co; 4 grades Pham/Luong/Thuong/Tuyet; max 1 card per act; NPCs/co-op same; approved in 2 phases. · OD:L2742,L2744,L2746,L2748,L2752,L2755,L2762,L2763 · RULE · replaces OD:L2742 (3-5 cards/day), L2744 (monthly deal)
- card-identity-decks: Starter deck per identity (4-6 cards) and one exclusive signature card per road (40); equal total strength across identities (+-10%); NPCs carry own identity deck. · OD:L2749,L2750,L2755 · RULE
- card-consumption: Two card natures: 'Mot lan' (an tinh, mien tu, one-off tokens) consumed by use; 'Thuong truc' (identity, signature, network) always return to deck. Tag on card face. · OD:L2754,L2756,L2757 · RULE · replaces OD:L2754,L2753 (nothing ever lost)
- card-never-replaces-action: A card never replaces an action; actions stay buttons anyone can use; a card is only a modifier/privilege (odds bands, better tier, protect, save). Robot ablation dropped. · OD:L2759 · RULE · replaces OD:L2746
- card-acts-rare: Rare 'card-acts' (10-15) only for acts needing a rare chance, off core path; everyday acts never become cards; list to her to pick. Phase 1 first, phase 2 later. · OD:L2760,L2762,L2763 · RULE
- rec-first-lesson: On every owner idea MAIN gives its OWN view first (agree/disagree/change with reasons and risks), not just a tidied version of her words. · OD:L2760,L2761 · RULE
- stat-pace-verify: Approved slowing Tam co; Danh/Duc now top out ~54-60: do not finalize until full 3-life robot confirms high bands reachable; adjust BAL if not. · OD:L2764 · ORDER
- card-confirm-tick: Confirm green tick sits CENTRED ON THE BOTTOM EDGE of the card/lifted plaque (Game of Dice style), no word 'Chon', no X; one kit part for every kitPick plaque board and Ban bai big card. · OD:L2766 · RULE · replaces OD:L2737,L2765,L2772 (top-right tick, Chon chip)
- death-notice: When someone tied to her dies she gets ONE notice: who, where, cause as she can know it; never names killer without real evidence; murder leaves real evidence via existing road; NPCs same. · OD:L2767,L2768 · RULE
- tai-mat-knowledge: Tai mat bug: a master's oan toward the spymaster changes ONLY when master really learns of it; her own servants spying: she sees only signs until found by Tra xet; same for NPCs; numbers to BAL. · OD:L2769 · ORDER
- kit-std-checklist: New kit parts must reuse kit rows (gain green, cost/loss red), odds, chips, frames; kit-std-scan gate + KIT_CHECKLIST.md + audit of kit parts since 24/11. · OD:L2771,L2773 · ORDER
- enlarged-card-position: Enlarged Ban bai card opens ABOVE the hand row, never over it; all hand cards stay visible in their slots; tapping another switches. · OD:L2772 · RULE
- lanh-cung-portrait: Lanh cung portrait = her own colours much paler (saturate .85 brightness 1.03 contrast .97, no sepia) with the lanh cung kit frame in original colours, never her old rank frame. DEAD = b/w including frame of rank at death. · OD:L2774,L2785,L2786,L2787,L2788,L2791,L2798 · RULE · replaces OD:L2775
- dead-in-lists: The dead stay in Hau cung lists (after living), b/w portrait, tap shows full life record + 'Huong duong N tuoi' (<60) or 'Huong tho N tuoi' (60+) + 'Nguyen do'; count 'Da khuat: N'. · OD:L2775 · RULE
- reward-chest: Reward/allotment chest: items fly out one by one then settle in neat rows; NO long list frame under it. · OD:L2776,L2777,L2783 · RULE
- allotment-season: Allotments by season: cloth months 1/4/7/10, tea 1/month, unused entitlement paid as silver, tea ages to Tra moc, no penalty for wrong-season dress. Approved. · OD:L2778,L2779,L2781,L2796 · RULE
- odds-rows-thanh-bai: Odds-dependent cards show 'Thanh:' green and 'Bai:' red on own lines; sure cards 'Duoc:' / 'Mat:'; never 'hong thi' inside a row. · OD:L2780,L2782 · RULE
- boot-skeleton-bug: Raw unstyled game skeleton shows before title screen; nothing of shell visible until kit loading cover ready on every boot path. · OD:L2783 · ORDER
- dialog-no-blank: Kit info/detail dialogs must hug content (no empty band > 1 row); scan every dialog on Fold + iPad. · OD:L2784 · RULE
- tai-nghe-cells: Tai nghe tabs show ONE square kit cell per subject (Tu duc 5 = 3+2, others 2x2); tap opens ONE frame with study ways and kit rows; no long cards with Hoc/Cac loi rows. · OD:L2794,L2795 · RULE
- live-bundles: Passed branches go live in group bundles by area (UI/kit/tests, one foreman set, rules/numbers); save fixes and play-stoppers alone; failing bundle bisected. · OD:L2797 · RULE · replaces OD:L1370
- hanh-su-tab-old-grid: Card hand/animation ONLY for EVENT pop-up frames; big tabs (Hanh su, Khue cac, Viec, Tai nghe, Hau cung acts) keep OLD LIVE act-card grid: full info at once, ONE tap chooses. kitHandRows on tabs dropped. · OD:L2799,L2800 · RULE · replaces OD:L2792,L2793
- tai-nghe-overview: Tai nghe: one square per mon; she is tired of repeating it. Her 24/11 words are the brief; fast lane, stills first. · OD:L2803 · ORDER
- owner-ask-audit: Audit every owner ask 22-27/11: status, duplicates, dropped shas (anti double work and credit waste). · OD:L2804 · ORDER
- lanh-cung-look: Lanh cung look approved ("Lanh cung ok"): .kst-lc saturate .85 brightness 1.03 contrast .97 on portrait image only plus cold frame. · OD:L2805 · RULE
- tai-nghe-cell: Each mon cell = picture + name + "Bac n/5" dots and below a "Tien do" bar with points; rank word (Chua thao...) removed everywhere (no repeat). · OD:L2807 · RULE
- odds-badge-placement: Odds stay as on live (own row/line) on every card outside the event la-bai hand; picture badge only on event la-bai cards; scan test fails build otherwise. · OD:L2808 · RULE
- review-before-lander: All changes, even owner-approved colour/CSS-only, still go through a reviewer before lander ("cho chac an"). · OD:L2809 · RULE · replaces L2806
- equal-size-cards: Every set of choice buttons/act cards in one frame/panel is same width AND height (tallest sets it, top-aligned); kit-std-scan enforces +-2px. · OD:L2810 · RULE · replaces L2806 (per-row X09 tolerance)
- seats-lander-reviewer-uncapped: No cap on landers/reviewers: open another lander/reviewer at once when a passed branch or RV READY waits ("mac mo gi de xep hang"); timed bundles every 2-3h stay. · OD:L2816,L2817,L2888 · RULE · replaces L2871 (1) lean seats cap for landers/reviewers
- dress-contest-remove: Remove the whole colour dress-code / Hoi phoi do contest family (jdc.js, colour modifiers, buy cards, notices); items stay as items. · OD:L2818,L2900 · ORDER
- dien-tuyen-keep-4: Dien tuyen keeps 4 of 12 ("Giu 4, chinh so lai"); retune BAL near LIVE keep-rates; answer cards stay bare (no odds word on selection answers). · OD:L2819 · ORDER
- k-frame-bleed: Option A (card grows) replaces B' on every person picker; gift picker small-thumb exemption stays. · OD:L2820 · ORDER
- no-player-workarounds: A fault is never answered by telling the player what to tap; game must recover by itself; root fix plus whole family. · OD:L2821 · RULE
- card-two-tap: On every hand: tap 1 = card enlarges with info, tap 2 = choose (replaces the check/cross confirm of KIT s101). · OD:L2822 · RULE · replaces KIT s101
- conc-up: Raise pregnancy rate a little ("Game gi ma de con kho qua"), Sims-like. · OD:L2822 · ORDER
- kk-orders-2911: Same-day orders: habit tab next to info; foot name-plate bug; old lists back; cards need art; face acne chip + effective stats + cure cards; scroll jump; accuse buttons; cam tuc chip; Tin bao layout; gift text = real item. · OD:L2822 · ORDER
- wheel-vs-grid: Big sets (Tu trang, dozens) = old grid/list; wheel only for small filtered sets; audit which wheel (person/group/item) fits where. · OD:L2823,L2835 · RULE
- night-week-strip: Thi tam result frame gets a week strip of day boxes (tick turned, X not turned, today highlighted); ky days RED with blood-drop mark everywhere ky shows. · OD:L2824,L2841,L2842 · RULE · replaces L2824 (muted ky box)
- room-bg: Missing painted room backdrop on Hanh su stage: backdrops must land and be retried by the game itself, whole family. · OD:L2825 · ORDER
- white-veil: No white veil ever: tab change shows at once, pictures swap in; only real place/life change gets short painted veil (cap ~1-1.5s); predecode neighbours. · OD:L2826,L2866 · RULE
- result-panel-gon: Result panel shows only her action's Duoc/Mat/Kem plus max 3 news lines touching her; rest in So ghi "Xem du trong So ghi (+n)"; never "???". · OD:L2827 · RULE
- result-outcome: No verdict word: the existing Thanh/Bai seal (dau moc) shows on every rolled result; box = one outcome sentence + DUOC, MAT, KEM; no weather lines. · OD:L2828 · RULE
- ton-exact-amount: Any payment, even only on success, sits in TON with the exact BAL number; never "Ton khong" when she pays. · OD:L2829 · RULE
- srv-count: Bug: after reaching Tan she has only 2 servants; fix rank to staff head-count vs BAL. · OD:L2830 · ORDER
- hau-cung-ring: Hau cung tab = Du do-style big stage + person ring per group tab (Chi ton, Phi tan, Cung nhan); left panel = person info/scores, right = action buttons. · OD:L2831,L2832 · RULE · replaces L2832-part (27/11 ~00:32Z Hau cung layout)
- hau-cung-backdrops: Each Hau cung group tab gets its own painted backdrop fitting that group; art by Foreman C. · OD:L2833,L2834 · ORDER
- action-reach-tag: Every person action has one reach tag: GAN (face to face, e.g. day xuong ho), XA (from anywhere, e.g. to giac, thu), QUA NGUOI (via servant); one BAL table, same for NPCs. · OD:L2837,L2838 · RULE · replaces L2832 (right-column live only when person present), 27/11 ~00:32Z meet-only
- ring-cap-by-device: Ring cap depends on device: iPad landscape up to 12, Fold/phone portrait up to 7 (BAL.kring.maxWheel); over cap = grid/list; crowded place = nhom ring. · OD:L2839,L2840 · RULE · replaces L2835 (fixed 7 number)
- whisper-picker: Whisper/pillow-talk cards let her pick the target from rivals she knows; same picker for every card naming a person; card art and faded name fixed. · OD:L2843,L2844 · RULE
- event-dialogue-layout: Two-person dialogue events: two full figures (speaker left, her right, speaker lit), exactly TWO speech boxes (top=left person, bottom=right), line replaces in own box, "Xem them" log; choices as Ban bai cards, not option rows. · OD:L2845,L2846,L2939,L2940 · RULE · replaces L2846 (choices inside speech box as rows)
- event-decline-option: Every event card that asks a decision shows the NO road as a real option (e.g. "Thoi, khong chuoc"), never only X; X only on info panels. · OD:L2847,L2848 · RULE
- notice-name-overlap: Name tags/title chips must never overlay a scene picture strip in a notice panel; one kit layout for "person speaks" notices. · OD:L2849,L2850 · ORDER
- go-home-never-blocked: "Ve phong" never blocked: if walk exceeds remaining khac it spills into next buoi; all travel/act buttons offer spill-over or say when. · OD:L2851,L2852 · RULE
- accuse-preview: Every accuse/to choice shows before the tap: crime, proofs held vs needed, odds word, Ton and Mat if failed; penalty tier words shown; reasons that lighten named in result. · OD:L2853,L2854,L2868 · RULE
- plaque-info: Act plaque shows odds word, Ton, main Duoc and Mat on the plaque without extra tap; yellow ! only for long story. · OD:L2855,L2856 · RULE
- seat-cost-discipline: Angry about credit: before opening a new session give job to an idle/finishing seat; open new only if none can and play-stopper/owner-ordered; one kit keeper at a time. · OD:L2857,L2858 · RULE · replaces refines L2817
- act-card-info-place: Card info has ONE fixed place per device (not top/bottom), readable card size, act cards never cover info panels (KIT s104.5); owned by KK93. · OD:L2859,L2860,L2861,L2862 · RULE
- evidence-door: Evidence door "Chung cu": Giao dich (L2: Mua incl. buy back / Ban / Doi), Uy hiep, To giac; max depth 2; no fake evidence; replaces reclaim-evidence 3 tiers. · OD:L2863,L2865,L2922,L2924,L2927 · RULE · replaces L2865 (Doi lai chung cu 3-tier), L2922
- illness-root: Paid treatment that misses never gives nothing; illness card names the ROOT (e.g. lo au) and the roads that remove it; whole family of cause-rooted illnesses. · OD:L2867 · RULE
- pregnancy-chip: Pregnancy shown only as "Mang thai N/T tuan" (hidden: "Giau thai N/T tuan"), T from BAL, same everywhere; no long sentences. · OD:L2869 · RULE
- seat-timed-bundles: Landers push LIVE in one bundle every 2-3h (play-stoppers alone); button merge is MAIN job; assign big jobs to foremen by area. · OD:L2871,L2889,L2954 · RULE
- item-cull: Lost-item notices ("Do cu tro ve") only for valuable/bonded items or items taken on purpose by a real person; cull items with no use (e.g. mo de); saves convert to bac once. · OD:L2872,L2873 · RULE
- pregnancy-announce-card: One card "Bao hay giau thai" with real Ton/Duoc/Mat per road; hidden chip opens it; approved sides: ngu y cham thai, toi khi quan, giu bi mat cha; other pregnancy decision cards likewise. · OD:L2874,L2875,L2913 · RULE
- law2-flat-tiers: One matter = one flat set of max 3 buttons (Nhe/Vua/Nang, really different acts), no tiers inside tiers, no 2-3 buttons per tier; features kept, look-alikes merged; no number target. · OD:L2876,L2877,L2880,L2881,L2882,L2883,L2884,L2923,L2936 · RULE · replaces L2877 number-target wording, L2882 (Hau chuyen template)
- event-pacing: One shared daily event budget in BAL for every popup kind, never two contests a day, min contest gap; no-effect popups go to So ghi. · OD:L2878,L2879 · RULE
- core-feature-focus: Game heart = cung dau, tranh sung (nights), co thai, am muu ham hai: easy to find (<=2 taps), richer events; side features step back. · OD:L2884 · RULE
- pregnancy-sequence: One consistent order: silent conception, sign, Thai y confirms (never "binh thuong" unless a named lie), then celebration plus announce card plus chip; NPC same. · OD:L2886 · RULE
- notice-seq-audit: Audit multi-step life threads (pregnancy, illness, death, rank, trial, contests...) for contradicting/duplicate/out-of-order notices; fix per thread. · OD:L2887 · ORDER
- festival-contests: Contests only at 4 big festivals (Tet, Hoi Phuong one tuan, That tich, Trung thu); one merged card per contest; other festivals become festival favour night via existing night code. · OD:L2890,L2891 · RULE
- hoa-minigame: Cam hoa mini-game unclear: per-step guide line, tap path, rule line before start, rank 1 playable; scan other mini-games. · OD:L2892 · ORDER · replaces MG_CRAFTS s3 no-word rule (20/11)
- excess-audit: Audit the whole game for things coming in too many; table keep/merge/cut before any cut. · OD:L2893 · ORDER
- hau-cung-rank-groups: Hau cung ring first level = one sector per pham bac with people; tap shows only that rank (<=7), back sector returns, own rank marked, empty hidden. · OD:L2894 · RULE
- servant-roads: Own servant card: Nang do (thuong / thang pham / tien cu) and Xu tri (ran day / dieu di / tra ve Noi vu phu); witness door renamed "Doi pho nhan chung" with plain tier names; rename vague verbs. · OD:L2895,L2896 · RULE
- merged-outcome-variants: When buttons merge, outcome details are kept as a pool of variants; game auto-picks the one most useful to her (NPCs: for them); result names the variant. · OD:L2897,L2923 · RULE · replaces L2732 equal-weight pick (27/11)
- event-cull: Cut events with no real effect (chon tram/vai/mau cho dung); each event must change something real and say so before/after; audit first. · OD:L2898 · RULE
- od-sweep: Sweep whole OD: every ask LIVE/BRANCH/IN WORK/NOT DONE; show her NOT DONE list. · OD:L2899 · ORDER
- session-roll-threshold: Sessions roll at START_CTX% + 40% of window, hard ceiling 60%. · OD:L2901 · RULE · replaces L1217 (+25%)
- go-live-permission: Standing: every passed READY branch gets pushed to main after the gate. · OD:L2902 · RULE
- sleep-standby: When she says "toi di ngu" MAIN must reply with depth table plus standby paste blocks for MAIN and foremen. · OD:L2904,L2966 · RULE
- open-task-list: Real counted list of open work (TASKS_OPEN); core first (night, pregnancy, plots). · OD:L2905 · ORDER
- review-capacity-all-accounts: Every foreman opens its own reviewers and quickcheck runners; max 12 seats per foreman. · OD:L2906 · RULE
- servant-cap-per-rank: Servant count per rank already ruled (OD L1794); question closed. · OD:L2908 · CLOSED
- repo-slim: Image history slimming: images verified on Cloudflare, backup bundle first, but filter-repo/force-push POSTPONED until open job list is ~0. · OD:L2909,L2912,L2955,L2956,L2957 · RULE · replaces L2909 hold, L2912/L2956 immediate go
- narrator-api: AI narrator API key HOLD until she raises it; weak in-game writing is the real problem. · OD:L2910 · CLOSED
- report-times: Reports at 08:00 and 20:00 America/New_York. · OD:L2911 · RULE · replaces L2362
- per-origin-start-stats: Start stats per origin must fit the origin (L1485); restore, never ask again. · OD:L2911,L2955,L2956 · RULE
- coop-normalization: Co-op normalization keeps ~25% (band 20-30%) of gap to median. · OD:L2913 · RULE
- night-flow: Night flow stays as LIVE; no "Dem nay" pre-pick; only dead "Chan ngu gia" button removed. · OD:L2914 · RULE
- topbar-always-visible: Top bar always visible; no frame/dialog/overlay of any size may cover it. · OD:L2915 · RULE
- main-account-seat-cap: MAIN account runs max 12-15 seats incl. MAIN; Foreman E work only on account E; idle seats archived. · OD:L2916 · RULE
- night-twoway: When another consort is flipped she gets the same 10s Chan ngu gia / Tranh sung choice; NPC gets Giu chan. · OD:L2917 · ORDER
- conception-rate: Conception HIGH (~30% ordinary night, ~60% fertile); population controlled after conception by miscarriage, hard birth, child death, harm; living children ~10-14 after 5 yrs; cap consort count. · OD:L2918,L2920,L2945,L2946 · RULE · replaces L2918 target
- evidence-buy-sell: She lacks buy/trade/sell evidence options that NPCs have (both directions, incl. getting back own evidence). · OD:L2919 · ORDER
- gate-zero-search: Before opening any seat for an owner ask, run prio1.sh with 3+ keyword sets plus CLAIMS/TASKS_OPEN/review branches; show PRIORITY #1 CHECK. · OD:L2921 · RULE
- no-fake-evidence: Nothing fake ever reaches her: no fake evidence or fake item as any act result. · OD:L2926 · RULE
- evidence-pools: Evidence = 3 pools only: Nhe 3 chung cu/0 nhan chung, Vua 4/1, Nang 5/2, Tu toi 6/3 (death); rank plus; tier word on every row plus summary per person. · OD:L2928,L2929,L2931,L2932,L2934 · RULE · replaces per-charge BAL.charge.C system
- vu-oan: Framing = ONE button "Vu oan" -> Nhe/Vua/Nang adding real planted pieces to target pool; defence ONE button "Minh oan"; no multi-step plant/letter/bribe chain. · OD:L2933,L2935,L2936 · RULE · replaces REAL-PROOF multi-step framing
- budget-mode: Hold new seats on MAIN account until her reset; ended after reset, seat cap stays. · OD:L2937,L2938 · CLOSED
- ap01-frame-remove: Remove AP01 per-origin ornamental frame on main-road cards; plain kit panel; no decorative frame lands without her look. · OD:L2941,L2942 · RULE
- card-flip-detail: Tap hand card = it grows to screen centre while flipping, same portrait proportions; back = info only (no picture), front = picture+short name+odds square bar (no odds word); choose by check on bottom edge. · OD:L2943,L2944 · RULE · replaces 24/11 ~15:15Z mau 1 (no-flip, details show)
- pregnant-still-summoned: Un-announced (hidden) pregnancy: tablet stays in the draw and nights continue with real risk; nights stop once announced. · OD:L2947,L2948 · RULE
- night-summons-removed: Remove summons choice card and dress-up step; notice then straight to chamber, one pillow-talk set Nhe (lang nghe) / Vua (xin an) / Nang (thi tham). · OD:L2949,L2950 · RULE
- voice-short-notices: Narration 1-2 cổ ngữ sentences; repeating notices (thi tam summons) = one notice board, no dialogue; dialogue scenes only for real story moments. · OD:L2951,L2952 · RULE
- throughput-10-per-account: 10 jobs per account, each foreman lands own bundles, quickcheck x2 for light bundles, one reviewer per bundle; target >=1 push/hour. · OD:L2953,L2954 · RULE
- story-spine: Main story must lead: daily acts ARE story steps; ~1 main mission per month; chapters 1-3 tutorial rewritten as real story; goals need daily-life earnings; slow-burn drama; only a few key "firsts". · OD:L2958,L2959,L2960,L2965 · RULE · replaces L2960 (ladder of firsts, per owner ~18:20Z)
- ht-seeks-her: Emperor himself should come/send for her to play co/dan/ve together when he misses her. · OD:L2961 · ORDER
- home-guest: Visitors to her palace announced with a Nhe/Vua/Nang receive set, declined = really leaves, "Dang co khach" chip, guests can witness secret acts. · OD:L2962 · RULE
- allot-items-in-acts: Allotment items (tra, than, son phan...) consumed by existing buttons, shown in Ton before and named after; no new buttons; makeup spend shown. · OD:L2963,L2964,L2965 · RULE
- plans-go-no-reading: Build story-spine, 19 rare cards, ITEM-USE as planned; plans to her = few chat lines, no long PDFs. · OD:L2965 · RULE
- character-art-hold: ANY drawing touching characters or costumes is HOLD; MAIN-recommends does not cover it; one symbolic scene image allowed for abdication. · OD:L2967,L2970 · RULE
- ring-supersedes-n21: Fixed 2/3/4-person slots superseded by the person ring; N21 closed; audit remaining fixed-slot people pickers. · OD:L2968 · RULE · replaces OD L1841 N21
- trungsinh-endings: Build alive-closure end card + epilogue, gentle closures, fast rebirth + "Da gap N lan" page, omen line; abdication road built; -30 early-quit kept; childbirth death rate unchanged. · OD:L2969,L2970 · ORDER
- no-bare-options: Never send her bare option letters; say what it is, recommend, apply clear recs; small asks MAIN decides. · OD:L2969,L2970 · RULE
- ending-pictures: One symbolic picture per ending direction (giu phan, nam quyen, roi cung, theo nguoi, theo Hoang thuong, death); no character figures. · OD:L2971 · RULE
