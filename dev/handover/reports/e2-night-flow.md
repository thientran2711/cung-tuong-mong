# E2-NIGHT-FLOW — report (worker session_01DgYSWpQp48uFCNcT36HcMZ, Foreman E2 c1)

PRIORITY #1 CHECK: OD 30/11 ~13:35Z + ~13:50Z (rulings A/B/C), 29/11 ~20:22Z (rival picker) | main j8.js nightCh `if(p.preg…)return 0`, j8.js night `if(p.preg)return`, j8.js PEND.ksp/night1/night2, j75.js PEND.prep + rivalNight, jnf.js PEND.nfsum, jctn.js PEND.ctnsum, jagmaid.js PEND.amNight, jvisit.js visCh/meOk | review/* e-n2-night-x-twoway-rv-e2 7cbdb392 (NOT on main → stacked), e-n3-thai-rv-e2 bfccc456 (NOT on main → stacked), f-core (not landed, read-only, not touched) | claims: E2-NIGHT-FLOW row already written by Foreman E2 (13:36Z).
KIT CHECK: reuses the kit dialog option card (pcard/option rows of PEND cards, «<việc> · nhẹ|vừa|nặng» title form of jtalkset), the kgt person picker of WHISPER-TGT (night2 pick "tw"), word()/chanceW() odds words, the night end card (jne kitNightEnd). No new kit part.
START_CTX: ~6 % of the window. depth: worker (Foreman E2 opens successors).

## Base / stack order
origin/main 77352d20 (LIVE) ← merge review/e-n2-night-x-twoway-rv-e2 7cbdb392 (conflicts j2/jbal2: favorW + TALK-MERGE court Sức both kept; j15 = LIVE's court line) ← merge review/e-n3-thai-rv-e2 bfccc456 (assemble list = LIVE + jpregroads, jgthai; jact2/jone keep the KSP night book door + both «Xin bắt mạch» labels; jbal2 hidepreg/tycare weights + NHV block) ← this work.

## BEFORE → AFTER (her night from the tablet to the result)

| Path | BEFORE screens (taps) | AFTER screens (taps) |
|---|---|---|
| Tablet turned (ksp) | 1 «Kính sự phòng báo tin» card: Tắm gội chờ giá / Tiến cử X hầu thay / Cáo bệnh → 2 «Chuẩn bị thị tẩm» 4 prep cards (Để mộc / Điểm trang / Tập trước / Tắm cánh hoa) → 3 «Đêm thị tẩm» ONE card «Hầu chuyện» → 4 pillow talk 4–5 cards (Xin ân cho gia đình / Xin tha cho cung nữ / Thì thầm nói xấu… / Xin cho con / Im lặng, tựa vai) → result = **4 taps** (+1 picker) | 1 «Đêm thị tẩm»: notice line (Kính sự phòng: tối nay Hoàng thượng lật thẻ bài của ngươi) + chamber text + ONE set: Tựa vai lắng nghe · nhẹ / Xin ân · vừa / Thì thầm bên gối · nặng → result = **1 tap** (Nặng: +1 rival picker = 2) |
| Hidden-pregnant, tablet turned | never summoned (nightCh 0 on any p.preg) | same 1 screen; Vừa slot = «Báo tin có thai» (Được Sủng + Thái hậu, nights stop); the night rolls the hidden risk (động thai by BAL odds; Kính sự phòng may notice → khi quân road, pgKqFound real evidence) |
| Won night (Tranh sủng / Chặn ngự giá → nfsum) | nfsum card (Tắm gội / Cáo bệnh) → prep → Hầu chuyện → pillow = 4 taps | 1 screen (notice «ngự giá đổi ý, sang cung ngươi» + chamber + set) = 1 tap |
| Top of the contest (ctnsum) | ctnsum card (Tắm gội / Cáo bệnh) → prep → Hầu chuyện → pillow = 4 | 1 screen = 1 tap |
| His visit (empnight «Thắp đèn hầu rượu») | visit card → vnight «Hầu chuyện» → pillow = 3 | visit card (a real choice: host or send him away) → 1 screen (visit chamber text + set) = 2 |
| Plot/ledger/co-op nights (j8 deal win, jnf herWin, jcoopworld/jcoopthine summons) | all through ksp/nightScene → prep → night1 → night2 | all through the same ksp / nightScene → 1 screen |
| Maid road (she is a cung nữ, amNight) | Tắm gội chờ giá / Cáo bệnh | notice + straight into the night (the maid night amMeNight) + the same set |
| NPC consorts (rivalNight) | prep ladder spends bạc; may «Tiến cử hầu thay»; pillow = only the slander (AG) | no prep spend, no Tiến cử (her road removed, law 1); the same three acts against her / for their own house (Nhẹ / Vừa / Nặng by their need) |

Night grade (law 4): the prep choice is gone → q = BAL.pillow.q (the Kính sự phòng bath every summoned woman gets, = old VỪA rung) + the jewellery she wears (prepJb), + the best talk topic (old one-tap «Hầu chuyện», named in the result) + his mood + luck — the same formula for every NPC.

Status: table posted before code (brief). Code in progress.

## RV READY — review/e2-night-flow 67dfccee (30/11 ~16:40Z)

Commits on top of the stack: c111a942 (night flow), voice-sieve merge, 47497653 (CA-E1 + CA-E2 + OD ~14:20Z), 67dfccee (NPC keep via BAL, text trim, test moves).
Stack order (none landed when built): LIVE 77352d20 ← e-n2-night-x-twoway-rv-e2 7cbdb392 ← e-n3-thai-rv-e2 bfccc456 ← voice-sieve 7321eab2 (its night lines KEPT, ported into the new screen: kspGoi notices, chamber lines, «Lời bên gối, nhắm vào ai?», giữ thai line). LIVE has since moved (5b9b98301): the lander restacks (built-only expected).

### What changed (all paths, law 11)
| Path | BEFORE screens / taps | AFTER |
|---|---|---|
| Her tablet turned (played tối) | flip scene → 10 s «Giữ chân / Thôi» card → flip scene again (seal) → ksp card 3 roads → prep 4 cards → «Hầu chuyện» 1 card → pillow 4–5 cards (+picker) → result scene → «Thánh thượng ban thưởng» modal = **14 taps / 11 screens** (CHAIN-AUDIT count) | flip scene ONCE «Vào tẩm cung» (she keeps her own tablet automatically) → ONE night screen: messenger line + grade line + set **Tựa vai lắng nghe · nhẹ / Xin ân · vừa / Thì thầm bên gối · nặng** → ONE result card (the bestowal folded in) = **3 taps** (+1 picker for Nặng) |
| Hidden-pregnant, tablet turned | never summoned | summoned; risk line on the screen (động thai / Kính sự phòng–thái y may learn → khi quân); Vừa = **Báo tin có thai** (Sủng +6, Thái hậu +5, nights stop) |
| Won night (Tranh sủng / Chặn ngự giá → nfsum) | nfsum card → prep → Hầu chuyện → pillow → result | night screen (notice «ngự giá đang sang…») → result |
| Top of contest (ctnsum) | ctnsum card → prep → Hầu chuyện → pillow | night screen → result |
| His visit (Giá đáo) | 5 dialogue lines → 3 cards → «Hầu chuyện» → pillow 4 cards → result = 11 taps | **2 dialogue lines** → set Khuyên ngài giữ long thể · nhẹ / Thắp đèn hầu rượu · vừa / Phô tài · nặng → night screen (visit's own chamber line) → result = **4–5 taps** |
| Attacker of someone else's night | Tranh sủng / Chặn ngự giá / Thôi | same 10 s card, tier order **Thôi · Chặn ngự giá · Tranh sủng** |
| Plot win / co-op / ledger nights (nightScene, jcoopworld, jcoopthine, jnf herWin) | → prep → Hầu chuyện → pillow | → night screen → result |
| Maid road (she is a cung nữ, amNight) | Tắm gội chờ giá / Cáo bệnh | night screen (Càn Thanh notice) → her maid night (amMeNight) + the same set |
| NPC consorts | prep spends bạc; may «Tiến cử hầu thay»; pillow = slander only (fallback typed −4/−6); holder keeps 85 % | no prep spend, no Tiến cử, same three acts by need (Nặng = same pillowDo + odds as hers; Vừa = n2Ask for their house; else Nhẹ); holder keeps (BAL.steal.keep.npcP = 1); hidden pregnancy same risk (nightHid) |
| NPC maids summoned | weighed go / Cáo bệnh | always go (law 1) |

Rules / numbers (law 4): BAL.pillow {q (= old VỪA prep rung), nhe, vua (sK, poor, trWk, fondLow, loy, need weights), hid {mis 8, see 15}}; BAL.tw.g.pillow + relF/danhF/susp; BAL.steal.keep.npcP .85 → 1. Removed dead: kspDecl / kspGoX (EV-DECLINE summons road, overwritten by OD 13:50Z (A)), PEND.prep body (old saves → night screen), BAL.cut.nightPrep, BAL.ag.par3.sum.
Gates: nightCh / visCh / meOk / visit pick / empnight gate on **announced** pregnancy (pregShown = preg && !hidden). night() keeps «no second conception while pregnant» (that is the conception roll, not the summons gate).
Card pictures: the three acts alias their old paintings (tựa vai / thì thầm nói xấu / xin ân điển) in jagmaid; summons scenes use the night2 chamber picture.

### KIT
KIT CHECK: reuses the kit option card hand, «<việc> · nhẹ|vừa|nặng» title form, kgt person ring (picker), word()/chanceW(), jne night-end card, kitNightEnd items. **KIT REQUEST K-CARD-SUBLINK** filed (KIT_REQUESTS.md + FOREMAN_B_STATUS, keeper B-KIT-ROWS-5): small «đổi người» link on the Nặng card (CA-E1). Until it exists Nặng keeps the picker step (2 taps).

### Tests (built root served locally; base = the same stack without this unit, f10aa447)
| test | base | new |
|---|---|---|
| night-flow (NEW, 13 cases: one screen, law 3 faces, Xin ân by need + real result, Nặng picker + bị lộ, hidden preg summon/announce/gate, động thai, khi quân, nfsum/ctnsum/nightScene, NPC parity, old saves prep/night1/ksp) | — | 13/13 PASS |
| night-final | F4 F7 F9 | F7 F9 (7 / 9 = the card-flip scene never plays in this headless run — same on base); 1/2/4/5/9 expectations moved to the new rules |
| night-twoway | PASS | PASS (order expectation moved) |
| night-multi | PASS | 7/7 PASS (case 6: no holder card) |
| ledger | PASS | PASS |
| log-sync-night | 4/4 | 4/4 |
| preg-seq / preg-card | PASS | PASS |
| preg-roads | FAIL | FAIL (same) |
| night1-talk-real | exit 2 | exit 2 (same, needs its own page) |
Not run here: coop-night (needs the live Worker), act-audit / kit-std-scan / find-ability, perf — for the reviewer.

### LOOK GATE pictures (Fold 755x1000 + iPad 1180x820)
Regenerate: `node dev/test/night-flow-shot.js <url>/dev/index.html <outdir>` (1 night screen · 2 rival picker · 3 result · 4 hidden-pregnant · 5 its Nhẹ result). This session's copies: /tmp/claude-0/-home-user-cung-tuong-mong/00251054-ab82-595d-a8f7-f497093fe953 is NOT reachable by MAIN; CDN upload failed (no Cloudflare key in this container) → the reviewer / lander runs the script and uploads to img/_review/e2-night-flow/. Looked at all 10: one card hand of 3 on the chamber backdrop, odds squares on Vừa/Nặng, hidden-risk line shows, result scene «Đêm mặn nồng», iPad picker = kit ring.

### Open / for reviewer
- Owner-visible change beyond the rulings: the night grade no longer has a paid prep (Tắm cánh hoa q3): base q = the old VỪA rung (+ jewellery). NPC Sủng income shifts the same way (parity).
- WHISPER-TGT picker name still faded pink on Fold (kit, not this unit).
- «Hầu chuyện · nhẹ» (TALK-MERGE) has no painting either — not this unit.

Handover: none needed (finished; ctx ≈ 35 %).
