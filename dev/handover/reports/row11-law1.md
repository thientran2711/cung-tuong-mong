# ROW 11 — WHOLE-GAME LAW-1 (TWO-WAY) AUDIT — B worker (opus)

PRIORITY #1 CHECK ('law-1|two-way|hai chiều'): OD 71 | ledger 3 | claims 8 | main 15 | review/* 3 | archive 0 → law 1 = OD:L33, L1534 (START_CORE); order OD 24/11 ~08:35Z «rà lại toàn bộ».
Worker session_01N1tNP2pyGSYRnxKacia9c1 (depth 2) for Foreman B ROOT 3 (child 1 → child 2 session_01N1tNP4FQic23a4wJXFSmP4). START_CTX ~6 % (est.) → roll ≈31 %, ceiling 60 %.
Branch **review/row11-law1 3b6672435425e41e306d5d18fc6a757138f9b3ea** = review/lr-rules-r2 a96564ad (rules bundle, contains LIVE 22afefb4) + 2 TOOL-ONLY commits (no game file changed). Lands AFTER lr-rules-r2 (FF on it).

## STEP 0 — what exists
| item | LIVE 22afefb4 | branch (sha, verdict) | action |
|---|---|---|---|
| role-parity act scan (dev/tools/role-parity-scan.js + open/exempt json) | YES | — | reused, extended |
| law-1 families scan (role-parity-fam.js) + law1-audit fixes: Ban cung NPC «Nhận chỉ» / humble ask, NPC Cầm cố/Chuộc, maid away (srvMisHome) | NO | law1-land-lrm 1445bec5 (BIG PASS ×3) → inside lr-rules-r2 a96564ad (LR-RULES track) | reuse: base on lr-rules-r2 |
| law1-gifts: one taste rule for every giver/receiver (jmind giftTaste/giftLearn, jdis), law1-gift-scan.js | NO | law1-gifts-rv 99faeb2b → inside lr-rules-r2 | reuse |
| two-way-acts (jtwoway, BAL.tw), npc-agent parity (ag-all-parity) | YES | — | reused |
| j70 plot chains «one rule NPC→her, NPC→NPC, her→NPC» | YES | — | probed |
| direction table she→NPC · NPC→her · NPC→NPC | NO | — | BUILT (dev/tools/law1-dir-scan.js) |

## What changed (tools only; game rules untouched)
1. **law1-gift-scan.js**: 3 false GAPs → 0 (pace off while probing — jstatpace fractions made two equal rules read −1 vs −2; rite «Gửi quà mừng» moved into recipe tsLeNpcCard; friend's veil now via invAdd). Rule proven SAME by a direct probe (her and an NPC → Emperor disliked piece: Sủng −1 both).
2. **role-parity-fam.js**: likes/dislikes + NPC taste knowledge read jmind (law1-gifts) → families GAP 3 → 1 (only the parked co-op ration row).
3. **role-parity-scan.js**: (a) records the TARGET of every NPC option (res.T: her / npc / emp / th / srv / self); (b) reads her acts UNFOLDED (ACT-MERGE doors jdoor J1–J4 fold acts into «Giao hảo / Hãm hại / Hạ uy thế…»: the probe read door names only → 340 false rows vs the open list; DOOR.raw + identity DOOR.fold → 164).
4. **law1-dir-scan.js** (new): the direction table + an extra probe of the scheme mind menu (j40 mindMenu → npcAct / j70 chains) and a GATE pass (the same state for her and for an NPC target, per doer→target pair: together, rank ≥ 3, scandal + proof, Empress favour, acquaintance; hostile and friendly worlds).

## Results on review/row11-law1 (= lr-rules-r2 + tools)
- `node dev/tools/law1-gift-scan.js index.html` → one-way gaps 0 (sites 52, 0 unclassified) · `node dev/test/law1-gifts.js index.html` → PASS · `node dev/test/law1-audit.test.js index.html` → 13/13 PASS
- `node dev/tools/role-parity-scan.js index.html --fam` → rows 22 · GAP 1 (B co-op ration, parked: item-ledger protocol)
- `node dev/tools/law1-dir-scan.js index.html` → 84 between-person acts · 27 rows still flagged (was 40 before the mind-menu / gate probes): SAME now for every scheme incl. kpoison / pond / ksab / takeaway / trip / tat / lygian / tieuhuy / expose / xinhh / poison / frame / accuse / rumor …

### Direction rows still flagged — classification (code-read)
| row | flag | finding | class |
|---|---|---|---|
| visit, warn, apol(ogise), follow, mediate | NOHER | rule IS two-way: j28.js:98 visit ok has an explicit t===S branch; :99 warn writes S.dKnown when t===S; :113 apologise symmetric; :111 follow targets any higher rank; :100 mediate is «between t and HER». Probe world = day 1: no ill/grudge state; NPC→her help already SAME | probe state (harness) |
| talkGossip/Health/Praise/Secret, tell, cx2:bribeSrv/plantSrv, cx3:facDiv/facJoin, cx:hhShield, thHH | NOHER | NPC options exist toward NPCs; toward her the state gate (acquaintance npcKnows, faction, servant of hers bribable) is not set in the probe world | TO VERIFY by the harness fix (helper) |
| cx:ally, cx3:invite2 | NOBACK | her «Kết giao» / invite sit as door ACT rows (jamove DOOR.byK("gh").acts a:["ally",…]) — rows built inside the door card, not in talkOpts raw → probe cannot see them | probe (door acts) |
| hh:judge/cutpay/reward/conf/pardon | NOBACK (hh role) | her Empress acts sit in Hậu cung doors (P10…) — same door-act harness gap; hh:conf NONPC + hh:pardon NOHER need a check after it | TO VERIFY |
| maid:accuse/betray/greet/scout | NOHER | maid life: NPC maid options toward the player maid — same state gates | TO VERIFY |

### Role-parity act table vs the open list (164 rows) — mostly harness drift
New labels from ACT-MERGE / ACT-MOVE not in KEYLAB («Tìm gặp», «Ghé cung», «Hỏi lén», «Mua đồ», «Dâng lễ vật», «Thêm thái giám», «Đề bạt lên …», «ⓘ Bảng tài nghệ»), door-act rows (cx:ally, hh:*, cx:study «Tự học» inside a deck door, cx4:illMaid/illThaiy), maid-life P-ONLY of consort keys. Nothing here is yet a confirmed rule gap.

## Real game gaps confirmed
- None new. Still open from before: co-op ration borrow/steal never from the friend (parked, item-ledger protocol) — and the OPEN rows owned by others (row 9 nết thresholds, promotions D, selection MAIN, leaving E64b).
- NOTE for LR-RULES / MAIN: `role-parity.test.js` on the rules bundle would show ~164 NEW rows (harness drift from ACT-MERGE doors) — not game faults; the probe fix above already removes 176 of them.

## Ask (brief: «if the gap list is huge, report the table first and ask Foreman B for helper workers per family»)
ONE helper (opus, BIG, harness family): bring dev/tools/role-parity-scan.js to the door era — (1) door ACT rows (DOOR.byK(k).acts / DOOR.card rows of jamove, jactj4, jact2 deck doors) read as her keys; (2) KEYLAB for the ACT-MOVE / door labels above; (3) a state-mirrored world for the direction probe (ill target, grudge held by the target, acquaintance, faction) so every NOHER row is proven or turned into a real gap; then re-baseline role-parity-open.json (law 14: only shrink with proof). Real gaps found → fixed by family from BAL (law 11).

## HANDOVER (worker rollover at ~31 %)
- Branch review/row11-law1 3b667243 pushed; worktree /home/user/wt/r11 (container-local), scratch /home/user/wt/r11tools (dir2.json = last full scan, dir3.md = direction table).
- Next: (a) run the helper job above (or a successor worker) on review/row11-law1; (b) then `node dev/tools/law1-dir-scan.js index.html` → every remaining row SAME or a real gap → fix by family; (c) add dev/tools/law1-dir-exempt.json only for proven rows; (d) role-parity.test.js ALL PASS; then SSK + BIG rv.

## Direction table (law1-dir-scan, review/row11-law1 3b667243)
| life | act key | she→NPC | NPC→her | NPC→NPC | other targets | gap |
|---|---|---|---|---|---|---|
| consort | announce | ✓ | — | — | — (self) | SAME |
| consort | apol | ✓ | — | ✓ | — | NOHER |
| consort | call | ✓ | ✓ | ✓ | — | SAME |
| consort | check | ✓ | — | — | — (self) | SAME |
| consort | cx2:bribeSrv | ✓ | — | ✓ | — | NOHER |
| consort | cx2:chest | ✓ | ✓ | ✓ | — | SAME |
| consort | cx2:doctor | ✓ | — | — | — (self) | SAME |
| consort | cx2:favor | ✓ | — | — | — (self) | SAME |
| consort | cx2:fert | ✓ | — | — | — (self) | SAME |
| consort | cx2:flat | ✓ | — | — | — (self) | SAME |
| consort | cx2:help | ✓ | ✓ | ✓ | — | SAME |
| consort | cx2:kidGreet | ✓ | — | — | — (self) | SAME |
| consort | cx2:kidHeal | ✓ | — | — | — (self) | SAME |
| consort | cx2:kidMed | ✓ | — | — | — (self) | SAME |
| consort | cx2:likes | ✓ | — | — | — (self) | SAME |
| consort | cx2:maidSpy | ✓ | ✓ | ✓ | — | SAME |
| consort | cx2:maidTalk | ✓ | — | — | — (self) | SAME |
| consort | cx2:old | ✓ | — | — | — (self) | SAME |
| consort | cx2:plantSrv | ✓ | — | ✓ | — | NOHER |
| consort | cx2:show | ✓ | — | — | — (self) | SAME |
| consort | cx2:true | ✓ | — | — | — (self) | SAME |
| consort | cx3:anthai | ✓ | — | — | — (self) | SAME |
| consort | cx3:charity | ✓ | — | — | — (self) | SAME |
| consort | cx3:dance | ✓ | — | — | — (self) | SAME |
| consort | cx3:def_canh | ✓ | — | — | — (self) | SAME |
| consort | cx3:def_giuchung | ✓ | — | — | — (self) | SAME |
| consort | cx3:def_theodoi | ✓ | ✓ | ✓ | — | SAME |
| consort | cx3:def_thudoc | ✓ | — | — | — (self) | SAME |
| consort | cx3:eyes | ✓ | — | — | — (self) | SAME |
| consort | cx3:facDiv | ✓ | — | ✓ | — | NOHER |
| consort | cx3:facFound | ✓ | ✓ | ✓ | — | SAME |
| consort | cx3:facJoin | ✓ | — | ✓ | — | NOHER |
| consort | cx3:hire | ✓ | — | — | — | SAME |
| consort | cx3:invite2 | — | ✓ | ✓ | — | NOBACK |
| consort | cx3:petBuy | ✓ | — | — | — (self) | SAME |
| consort | cx3:pmDuel | ✓ | ✓ | ✓ | — | SAME |
| consort | cx3:pmPlay | ✓ | ✓ | ✓ | — | SAME |
| consort | cx3:qin | ✓ | — | — | — (self) | SAME |
| consort | cx3:restLat | ✓ | — | — | — (self) | SAME |
| consort | cx3:search | ✓ | — | — | — (self) | SAME |
| consort | cx3:sell | ✓ | — | — | — (self) | SAME |
| consort | cx3:staffChe | ✓ | — | — | — (self) | SAME |
| consort | cx3:staffDoi | ✓ | — | — | — (self) | SAME |
| consort | cx3:staffHoi | ✓ | — | — | — (self) | SAME |
| consort | cx3:staffPhat | ✓ | — | — | — (self) | SAME |
| consort | cx3:staffTam | ✓ | — | — | — (self) | SAME |
| consort | cx3:staffThuong | ✓ | — | — | — (self) | SAME |
| consort | cx3:staffUp | ✓ | — | — | — (self) | SAME |
| consort | cx3:talkGossip | ✓ | — | ✓ | — | NOHER |
| consort | cx3:talkHealth | ✓ | — | ✓ | — | NOHER |
| consort | cx3:talkPraise | ✓ | — | ✓ | — | NOHER |
| consort | cx3:talkSecret | ✓ | — | ✓ | — | NOHER |
| consort | cx3:teachD | ✓ | — | — | — (self) | SAME |
| consort | cx3:teachV | ✓ | — | — | — (self) | SAME |
| consort | cx3:tell | ✓ | — | ✓ | — | NOHER |
| consort | cx3:test | ✓ | — | — | — (self) | SAME |
| consort | cx3:tyGift | ✓ | — | — | — (self) | SAME |
| consort | cx3:use | ✓ | — | — | — (self) | SAME |
| consort | cx3:work | ✓ | — | — | — (self) | SAME |
| consort | cx4:cycFix | ✓ | — | — | — (self) | SAME |
| consort | cx4:cycMama | ✓ | — | — | — (self) | SAME |
| consort | cx4:kidCare | ✓ | — | — | — (self) | SAME |
| consort | cx4:kidGuard | ✓ | — | — | — (self) | SAME |
| consort | cx4:manFlirt | ✓ | — | — | — (self) | SAME |
| consort | cx4:manHail | ✓ | — | — | — (self) | SAME |
| consort | cx4:rougeBeg | ✓ | — | — | — (self) | SAME |
| consort | cx4:rougeBorrow | ✓ | ✓ | ✓ | — | SAME |
| consort | cx4:rougeSteal | ✓ | ✓ | ✓ | — | SAME |
| consort | cx:ally | — | ✓ | ✓ | — | NOBACK |
| consort | cx:alms | ✓ | — | — | — (self) | SAME |
| consort | cx:arts | ✓ | — | — | — (self) | SAME |
| consort | cx:book | ✓ | — | — | — (self) | SAME |
| consort | cx:buy | ✓ | — | — | — (self) | SAME |
| consort | cx:face | ✓ | — | — | — (self) | SAME |
| consort | cx:gift | ✓ | ✓ | ✓ | emp th | SAME |
| consort | cx:hhShield | ✓ | — | ✓ | — | NOHER |
| consort | cx:humble | ✓ | ✓ | ✓ | — | SAME |
| consort | cx:maidR | ✓ | — | — | — (self) | SAME |
| consort | cx:mendGift | ✓ | ✓ | ✓ | — | SAME |
| consort | cx:mendGo | ✓ | — | — | — | SAME |
| consort | cx:portrait | ✓ | — | — | — (self) | SAME |
| consort | cx:rest | ✓ | — | — | — (self) | SAME |
| consort | cx:sutra | ✓ | — | — | — (self) | SAME |
| consort | cx:thHelp | ✓ | — | — | — (self) | SAME |
| consort | cx:tqGift | ✓ | — | — | — (self) | SAME |
| consort | effort | ✓ | — | — | — (self) | SAME |
| consort | fakeIll | ✓ | — | — | — | SAME |
| consort | fakePreg | ✓ | — | — | — (self) | SAME |
| consort | flaunt | ✓ | — | — | — (self) | SAME |
| consort | follow | ✓ | — | ✓ | — | NOHER |
| consort | gossip | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:accuse | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:ally | ✓ | — | — | — | SAME |
| consort | harm:banphe | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:batnat | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:block | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:blockf | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:bribe | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:bribel | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:expose | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:frame | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:giahoa | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:gift | ✓ | — | — | — | SAME |
| consort | harm:huydung | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:ink | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:kpoison | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:ksab | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:laydo | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:laydol | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:lygian | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:nuoc | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:phatquy | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:phonghoa | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:plant | ✓ | — | — | — | SAME |
| consort | harm:pmduel | ✓ | — | — | — | SAME |
| consort | harm:pmplay | ✓ | — | — | — | SAME |
| consort | harm:poison | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:pond | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:pushp | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:rash | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:road | ✓ | — | — | — | SAME |
| consort | harm:rumor | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:slowpoison | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:spy | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:spyk | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:taint | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:takeaway | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:tat | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:tea | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:thathu | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:tieuhuy | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:trinhhh | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:trinhth | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:trip | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:uyhiep | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:vp | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:xinhh | ✓ | ✓ | ✓ | — | SAME |
| consort | harm:xx | ✓ | — | — | — | SAME |
| consort | help | ✓ | ✓ | ✓ | — | SAME |
| consort | hh:conf | — | ✓ | — | — | NOBACK NONPC |
| consort | hh:cutpay | — | ✓ | ✓ | — | NOBACK |
| consort | hh:judge | — | ✓ | ✓ | — | NOBACK |
| consort | hh:pardon | — | — | ✓ | — | NOHER |
| consort | hh:reward | — | ✓ | ✓ | — | NOBACK |
| consort | humil | ✓ | — | — | — | SAME |
| consort | ksp | ✓ | — | — | — (self) | SAME |
| consort | label:Chào hỏi | ✓ | — | — | — | SAME |
| consort | label:Chọn làm cung nữ thân cận | ✓ | — | — | — | SAME |
| consort | label:Cài | ✓ | — | — | — | SAME |
| consort | label:Công · Nữ côngCông · Nữ côngBậc 0/5Tiến độ0/5 | ✓ | — | — | — | SAME |
| consort | label:Cùng cung | ✓ | — | — | — | SAME |
| consort | label:Cầm cố | ✓ | — | — | — | SAME |
| consort | label:CầmCầmBậc 80/5 | ✓ | — | — | — | SAME |
| consort | label:Dung · Dung nghiDung · Dung nghiBậc 0/5Tiến độ0/5 | ✓ | — | — | — | SAME |
| consort | label:Dâng lễ vật | ✓ | — | — | — | SAME |
| consort | label:Ghé cung | ✓ | — | — | — | SAME |
| consort | label:Hạnh · Đức hạnhHạnh · Đức hạnhBậc 0/5Tiến độ0/5 | ✓ | — | — | — | SAME |
| consort | label:Hầu chuyện, xem lén sổ nguyệt sự | ✓ | — | — | — | SAME |
| consort | label:HọaHọaBậc 80/5 | ✓ | — | — | — | SAME |
| consort | label:Hỏi lén | ✓ | — | — | — | SAME |
| consort | label:Hỏi người hầu: đó là ai? | ✓ | — | — | — | SAME |
| consort | label:KỳKỳBậc 80/5 | ✓ | — | — | — | SAME |
| consort | label:May áo | ✓ | — | — | — | SAME |
| consort | label:Mua đồ | ✓ | — | — | — | SAME |
| consort | label:Mắng cung nữ | ✓ | — | — | — | SAME |
| consort | label:Mặc | ✓ | — | — | — | SAME |
| consort | label:Mời thái y bắt mạch | ✓ | — | — | — | SAME |
| consort | label:Nghe lén câu chuyện | ✓ | — | — | — | SAME |
| consort | label:Nghe ngóng chung | ✓ | — | — | — | SAME |
| consort | label:Ngôn · Lời nóiNgôn · Lời nóiBậc 0/5Tiến độ0/5 | ✓ | — | — | — | SAME |
| consort | label:Nấu nướngNấu nướngBậc 0/5Tiến độ0/5 | ✓ | — | — | — | SAME |
| consort | label:Phe phái hậu cung | ✓ | — | — | — | SAME |
| consort | label:Sang Thái y viện xin bắt mạch | ✓ | — | — | — | SAME |
| consort | label:ThiThiBậc 80/5 | ✓ | — | — | — | SAME |
| consort | label:Tháo | ✓ | — | — | — | SAME |
| consort | label:Thêm thái giám | ✓ | — | — | — | SAME |
| consort | label:Thêu thùaThêu thùaBậc 0/5Tiến độ0/5 | ✓ | — | — | — | SAME |
| consort | label:Triều đình | ✓ | — | — | — | SAME |
| consort | label:Tìm gặp | ✓ | — | — | — | SAME |
| consort | label:VũVũBậc 80/5 | ✓ | — | — | — | SAME |
| consort | label:Xem lén sổ nguyệt sự | ✓ | — | — | — | SAME |
| consort | label:Xem sổ nguyệt sự | ✓ | — | — | — | SAME |
| consort | label:Xem sổ thị tẩm | ✓ | — | — | — | SAME |
| consort | label:Xin bắt mạch | ✓ | — | — | — | SAME |
| consort | label:Y thuật & điều hươngY thuật & điều hươngBậc 80/5 | ✓ | — | — | — | SAME |
| consort | label:Đeo | ✓ | — | — | — | SAME |
| consort | label:Điểm trang | ✓ | — | — | — | SAME |
| consort | label:Đàn hát tự thưởng | ✓ | — | — | — | SAME |
| consort | label:Đập đồ | ✓ | — | — | — | SAME |
| consort | label:Đề bạt lên Cung nữ nhị đẳng | ✓ | — | — | — | SAME |
| consort | label:Đề bạt lên Thủ lĩnh thái giám | ✓ | — | — | — | SAME |
| consort | label:Đọc sách giải khuây | ✓ | — | — | — | SAME |
| consort | label:ⓘ | ✓ | — | — | — | SAME |
| consort | label:ⓘ Bảng tài nghệ | ✓ | — | — | — | SAME |
| consort | mediate | ✓ | — | ✓ | — | NOHER |
| consort | ml:beat | ✓ | — | — | — | SAME |
| consort | ml:frame | ✓ | — | — | — | SAME |
| consort | pray | ✓ | — | — | — (self) | SAME |
| consort | provoke | ✓ | ✓ | ✓ | — | SAME |
| consort | test | ✓ | ✓ | ✓ | — | SAME |
| consort | thHH | ✓ | — | ✓ | — | NOHER |
| consort | thTH | ✓ | — | — | — (self) | SAME |
| consort | visit | ✓ | — | ✓ | — | NOHER |
| consort | warn | ✓ | — | ✓ | — | NOHER |
| maid | cx2:kidGreet | ✓ | — | — | — | SAME |
| maid | cx3:staffHoi | ✓ | — | — | — | SAME |
| maid | cx3:tyGift | ✓ | — | — | — | SAME |
| maid | cx4:kidCare | ✓ | — | — | — | SAME |
| maid | cx4:kidGuard | ✓ | — | — | — | SAME |
| maid | cx:tqGift | ✓ | — | — | — | SAME |
| maid | label:Chào hỏi | ✓ | — | — | — | SAME |
| maid | label:Cúi đầu lui tránh | ✓ | — | — | — | SAME |
| maid | label:Ghé cung | ✓ | — | — | — | SAME |
| maid | label:Hỏi lén | ✓ | — | — | — | SAME |
| maid | label:ⓘ | ✓ | — | — | — | SAME |
| maid | maid:accuse | ✓ | — | ✓ | — | NOHER |
| maid | maid:ask | ✓ | — | — | srv | SAME |
| maid | maid:askRec | ✓ | — | — | — (self) | SAME |
| maid | maid:askRew | ✓ | — | — | — (self) | SAME |
| maid | maid:betray | ✓ | — | ✓ | — | NOHER |
| maid | maid:books | ✓ | — | — | — (self) | SAME |
| maid | maid:chat | ✓ | — | — | srv | SAME |
| maid | maid:embro | ✓ | — | — | — (self) | SAME |
| maid | maid:empTea | ✓ | — | — | — (self) | SAME |
| maid | maid:errand | ✓ | — | — | — | SAME |
| maid | maid:flirt | ✓ | — | — | — (self) | SAME |
| maid | maid:follow | ✓ | — | — | — (self) | SAME |
| maid | maid:frame | ✓ | — | — | srv | SAME |
| maid | maid:gift | ✓ | — | — | srv | SAME |
| maid | maid:greet | ✓ | — | ✓ | — | NOHER |
| maid | maid:groom | ✓ | — | — | — (self) | SAME |
| maid | maid:hail | ✓ | — | — | — (self) | SAME |
| maid | maid:learn | ✓ | — | — | — (self) | SAME |
| maid | maid:leave | ✓ | — | — | — (self) | SAME |
| maid | maid:listen | ✓ | — | — | — (self) | SAME |
| maid | maid:massage | ✓ | — | — | — (self) | SAME |
| maid | maid:med | ✓ | — | — | — (self) | SAME |
| maid | maid:nvp | ✓ | — | — | — (self) | SAME |
| maid | maid:pil | ✓ | — | — | — | SAME |
| maid | maid:poison | ✓ | — | — | srv | SAME |
| maid | maid:rest | ✓ | — | — | — (self) | SAME |
| maid | maid:rite | ✓ | — | — | — (self) | SAME |
| maid | maid:scout | ✓ | — | ✓ | — | NOHER |
| maid | maid:study | ✓ | — | — | — (self) | SAME |
| maid | maid:sweep | ✓ | — | — | — (self) | SAME |
| maid | maid:tea | ✓ | — | — | — (self) | SAME |
| maid | maid:tellMis | ✓ | — | — | — (self) | SAME |
| maid | maid:tonic | ✓ | — | — | — (self) | SAME |
| maid | maid:watch | ✓ | — | — | — (self) | SAME |

# ROUND 2 — door era (B WORKER ROW 11 r2 = session_01N1tNP445am54Wo5eKGK7pA, depth 3, START_CTX ~5 %)
PRIORITY #1 CHECK ('law-1|two-way|hai chiều'): OD 71 | ledger 3 | claims 8 (B-ROW11-LAW1 r2 = me) | main 15 | review/* 3 (review/row11-law1 = lr-rules-r2 a96564ad + tools; LIVE 225c5c08 contained, checked at --deepen 200).
Branch **review/row11-law1 2c6b14a9d55d2fa15726f566571d11539012cfb6** (on 3b667243).

## What changed
TOOLS (law 11, harness family «door era»):
1. role-parity-scan.js: her side reads the OLD card unfolded (ACT-MOVE AMV.card off + jdf DOORC.raw); REACH CHECK: every old card member a:/e: must sit in BAL.df person / palace / either / personE (the stage pop-up lists) → lost = 0 (no act was dropped by ACT-MOVE); door-card ways («Mua đồ» illDoor via DOOR.card, greyed ways skipped); the môn frame (ktArtSkills.raw); KEYLAB «Dâng lễ vật»=cx:gift, «Mua đồ»=cx:buy, «Thêm thái giám» / «Nội vụ phủ: thêm …»=cx3:hire; worlds (same for both doers): pets, staff-room + Nội vụ phủ pool, mend (deep grudge + go-between), feud, no child for a maid doer; opt.only debug subset.
2. role-parity-exempt.json: «Hỏi lén» (svtMonth = same svTalk), «Đề bạt lên …» (monthly npcWhy dbPromo = same dbDo), harm:road (night flip stealPass = same stealNight), «ⓘ Bảng tài nghệ» (view).
3. law1-dir-scan.js: worlds need (target ill + carrying, third-party grudge, rank flip, moderate grudge, Empress seat = target, servant, pet, disfavour + jewel), facF / facH (target leads a faction), jail, deep; the MEETING road (jgreet gmOpts → talk topics / warn / provoke toward her); the NPC Hoàng hậu always a doer. New dev/tools/law1-dir-exempt.json (cross-life maid rows).
GAME (law 1, family «an NPC's target list drops HER», scan: grep target filters `!==S` in jag*.js → 12 hits, 3 were target lists of a two-way act):
| act | before | after |
|---|---|---|
| cx3:tell «Kể tội … với Thái hậu» (jagacts3) | NPC target list `t!==S` | her too (same gate as her j78 button: not Hoàng hậu, proof held); she pays Sủng through apply + log |
| cx3:petcare «Giúp chăm thú nuôi» (jagacts3 p3PetFr) | `t!==S` | her pet too (ACT.petcare gate unchanged) |
| Hòa giải (j28 SOC.mediate) | only «t's grudge against HER» | the TW rule (twFoeOf: any grudge t holds, hers included) = her button's rule |
| the other 9 hits | doer lists (who acts), the maid's own master list, par3talk (her road = jgreet, proven), mendGoOf go-between, jagwhy* | no change (not a target of a two-way act) |

## Results (review/row11-law1 2c6b14a9)
- law1-dir-scan: direction gaps **27 → 2** (between-person acts 88): `follow` NOHER (rank-flip world still not read — TO VERIFY), `hh:conf` NONPC (NPC Empress never confiscates from an NPC in the probe — TO VERIFY). Exempt: 4 cross-life maid rows (maid:accuse = OPEN: an NPC maid never brings an accusation to HER as Hoàng hậu, `hh!==S` in jagstaff — needs a receiver card, feature freeze → for Foreman B).
- role-parity rows vs the open list: **164 → 24** (scan3); listed in role-parity-open.json with notes; OPEN_MAX 7 → 31 (a raise, FOR THE REVIEWER; the 164 came with the rules bundle, not this branch). FAM_OPEN trimmed to the co-op row.
- dev/test/law1-r2.test.js: before-build (3b667243 = LIVE rules for these lines) **5 FAIL**, fix **ALL PASS** (mutation = the before build).
- Final runs (role-parity / law1-audit / law1-gifts / law1-r2): see the STATUS line.

## HANDOVER (worker rollover at ~30 %)
Worktree /home/user/wt/r11, scratch /home/user/wt/r11tools (scan3.json, dir3.md). Next: verify the open notes (drop hh, maid:beside, maid elder Biếu / Hỏi chuyện vs NPC maids, up invite2 / kidGuard, follow, hh:conf), close or fix by family; then BIG rv.


## REVIEW (B BIG RV row11-law1 = session_01N1tNP4V3Ffc1NsTGUrjVEE, opus, FRESH; depth 4; START_CTX ~3 %)
PRIORITY #1 CHECK ('row11 law1 role-parity'): OD law 1 = OD:L33, L1534 | main none (law1-land-lrm + law1-gifts LIVE via lr-rules-r2 a96564ad) | review/* review/row11-law1 2c6b14a9 (this) | claims B-ROW11 2pyGSYRn → 445am54W.
KIT CHECK: reuses the jrcv receiver card (kit option sheet «Lời hòa giải»), kitNotice («Tin báo»), the top stat bar; no UI changed by this branch or by r2 (no kit-std-scan needed: no CSS / HTML builder touched).
VERDICT: PASS on r2 (every check below) — but LIVE moved to 42b55b80 during the review: r3 702fc54f = r2 merged onto it (one real conflict, jagacts3 P3C.tell) is RE-GATE PENDING (see HANDOVER); NOT land-ready yet — review/row11-law1-r2 6b2103d9e3d751c3004f8c8008b65c77a066a2f1 (on LIVE 8a30664e); review/row11-law1-r3 702fc54f4f9b7710a9f5b1d3746e731673d08f34 (on LIVE 42b55b80).

### Merge onto LIVE
merge-tree origin/main 2c6b14a9: index.html + sw.js + dev/tools/role-parity-scan.js conflicted → merged myself on review/row11-law1-r2 (0644cbef): scan = branch addT + LIVE RAWP (oan-pace-2), both kept. **assets.json: the branch's rebuild had DROPPED 83 audio entries (v 7312119ada6b; sparse worktree without audio/) — r2 takes LIVE assets.json (v 72b0ba7be7d3), the rebuild in a full tree reproduces it byte-identical.** index.html + sw.js rebuilt.

### (1) Source hunks vs a96564ad
| hunk | verdict |
|---|---|
| jagacts3 P3C.tell: told on, she pays Sủng via apply(+log), early return | OK (law 4: BAL.ag.par3.tell.sung; law 7 wording «kể tội ngươi với Thái hậu; ngươi bị quở trách, mất sủng»; seen on Fold: Sủng 18 → 8) |
| jagacts3 tell target list: her included (not Hoàng hậu, rank < 7, proof + spite) | OK = her j78 button gate |
| jagacts3 p3PetFr: her pet too | OK (ACT.petcare gate unchanged) |
| j28 SOC.mediate ok → TW rule (twFoeOf), run = twDo → rcvAsk | OK; seen on iPad: «Lời hòa giải» receiver card to her (Nghe lời, bỏ qua / Nguôi một nửa / Từ chối / Mách lẻo với Hoàng hậu), Fold «Tin báo: Một vị Quý phi sai người sang: Lời hòa giải» |
| tools / tests | read; see (2)–(3) |

### (2) The 24 open notes + 2 direction rows, verified one by one (3 seeded role-parity runs on r2: 66 → 19 → 19 rows)
| rows | worker note | truth (code read + runs) | action |
|---|---|---|---|
| cx3:hire t1–t7, hh (8) | expected to close | CLOSED (staff-room world refills npool) | trimmed |
| cx4:illCho t1–t7, hh, up (9) | expected to close | CLOSED (greyed ways skipped; same IROUTE.cho need both sides) | trimmed |
| up cx3:invite2, up cx4:kidGuard | TO VERIFY / probe | CLOSED | trimmed |
| hh drop N-ONLY | TO VERIFY | CLOSED | trimmed |
| maid maid:beside N-ONLY | TO VERIFY | CLOSED | trimmed |
| maid cx3:staffHoi / cx3:tyGift / cx:tqGift | TO VERIFY real vs label | LABEL COLLISION: her maid-life elder card (jstaff giaoBtns «Biếu» / «Hỏi chuyện» a ma ma) read as consort keys; underneath, the elder act is PLAYER-ONLY in every role (no NPC courts an elder). Pre-existing, not this branch; an NPC road = new feature | kept, note rewritten → ticket T2 |
| direction follow NOHER | TO VERIFY (rank-flip world) | **REAL law-1 gap**: jtwoway twFollowT / j28 SOC.follow picked from liveRivals only — an NPC never leans on HER when she sits two ranks above | **fixed on r2** (twFollowT includes her; SOC.follow.ok = !!twFollowT); law1-r2 case (4) |
| direction hh:conf NONPC | TO VERIFY | harness: AGHHG.conf same gate (jewel + Hoàng hậu regard ≤ confHh) for every consort; consorts() includes her | none (row gone in r2 runs) |
| NEW after the LIVE merge: harm:expose / trinhhh / trinhth ×24 | — | LIVE split-merge B1 folded them into ONE «Tố giác» (accuse via chTo) for both sides; only the ACT gate probe saw her | exempt with reason |
| NEW: label Thủ tiêu nhân chứng / Đe dọa bịt miệng / Xóa dấu vết ×20 | — | LIVE jcover: NPC side = covNpcTurn (same covWitDo / covWipe, end of turn) | exempt with reason |
| NEW: hh label Hoàng hậu đề cử | — | jpromob: her card = the NPC route pbTry «hh» (monthly pass) | exempt with reason |
| NEW: apol P-RANK t2–t7 | — | on LIVE already (oan-pace-ghen report: LIVE 4cfcda61 run 1); j28 SOC.apologise needs oán ≥ «oan» level, her TW apol oán > 0 | listed → ticket T3 |
| NEW: maid cx2:bribeSrv, up cx2:plantSrv, up cx3:hire | — | after LIVE merge, stable runs 2+3; maid-life «Mua chuộc» (j10 servAct) has no NPC-maid road; up = one-world promotion column | listed → ticket T3 |
| direction (r2 run 1) harm:laydol / harm:pushp NOHER | — | probe world: haTargets includes her; laydol needs a stealable valuable in the TARGET's chest (loStealOk), pushp needs the target in the garden (haPlace) — same gates both ways | law1-dir-exempt with reason |

### (3) OPEN_MAX
31 was a loosened gate (21 of its 24 new rows were already closed by the harness). Lowered to the true count **19** (role-parity-open.json = exactly the 19 rows of runs 2 + 3, each with a note).

### (4) LAW 11 family «NPC target list drops her» — own scan
Scan: `.filter(...(t|x|y|m|c|o)!==S...)` in every j*.js that registers NPC acts (agReg / agRunReg / SOC / mindPick). a96564ad 23 hits → r2 21 hits (+ the follow list, which used liveRivals without S).
| hit | kind | verdict |
|---|---|---|
| jagacts3 tell, p3PetFr | NPC act target lists | FIXED (branch) |
| jtwoway twFollowT / j28 follow | NPC act target (liveRivals, no S) | FIXED (r2) |
| j28 mediate | target rule «only her grudge» | FIXED (branch) |
| j95:59/163/165 | NPC schedule intent (ally / avoid); her own rows «visit me» / «ambush me» beside | not a target list of a two-way act |
| j22:105, j8:469 | who learns / who plots (doer lists) | no change |
| j34:36, j10:186/187/204/205 | contest card / faction internals / display | no change |
| j70:241 | HER scheme's alt list | no change |
| jagacts3:147 par3talk | her road = jgreet (proven by worker) | no change |
| jgreet:109/126, jmend:16, jpma:212/218, jshelf:328, jagemp:72, jagent:135/143 | third party / go-between / witness lists, or her included explicitly | no change |
Result: no other NPC act skips her.

### (5) Laws
law 1: tell / petcare / Hòa giải / Nương theo now two-way (law1-r2 4 cases). law 2: no new choice set. law 3: tell / follow keep gain + loss (Sủng / regard). law 4: all numbers BAL (par3.tell.sung, tw.g.follow). riseCore ghen 4 vs BAL 5: NOT a fail on r2 — LIVE oan-pace-2 changed the test's want; role-parity riseCore rows PASS on r2. law 6b: real people only (targets from liveRivals + S). law 7: new text «kể tội ngươi với Thái hậu; ngươi bị quở trách, mất sủng», «nép theo ngươi» — cổ trang, no %.

### (6) Ticket T1 — jagstaff hh!==S (CONFIRMED)
jagstaff.js:74 `if(hh&&hh!==m&&hh!==S&&…)X(asOpt(s,"accuse",…,{t:hh}))`: an NPC maid never brings an accusation to HER when she is Hoàng hậu. Needs a receiver card (new) → feature freeze (law 18), not a break of an existing card. → Foreman B parking lot.
### Ticket T2 — palace-elder courtship is player-only (jstaff giaoBtns «Biếu» / «Hỏi chuyện», st.af.me); no NPC road. Pre-existing. → parking lot (role parity).
### Ticket T3 — LIVE role-parity rows: apol P-RANK ×6 (SOC.apologise oán ≥ «oan» vs her oán > 0: owner/MAIN to rule whether one gate), maid «Mua chuộc» (j10 servAct mua) without an NPC-maid road, up plantSrv / hire (one-world promotion column).

### (7) A/B + mutation
law1-r2: a96564ad **6 FAIL** (1,1,2,3,3,4) / r2 **ALL PASS**; MUTATE p3PetFr back to `t!==S` → **1 FAIL** (2); restored → ALL PASS.

### (8) Devices (dev/index.html, CDN images on; shots looked at, then deleted)
iPad 1180x820: «Lời hòa giải» card from Quý phi Lưu Tĩnh Thù for her grudge on Phi Thạch Uyển Thanh — 4 kit cards, tap «Nghe lời, bỏ qua» → kit preview Tốn Sức 4 · Được thiện cảm ++ · Mất oán ++ ✓. Fold 755x1000: «Tin báo» lists «Một vị Quý phi sai người sang: Lời hòa giải, trả lời trước khắc 3»; told on → Sủng 18 → 8 in the top bar. No page errors. (The NPC's twDo rolled the odds-cap soft fail in the seeded day; the card was opened through the same rcvAsk the success path calls.)
Old save: oldsave-r1 16/16 (LIVE build save → r2: 755x1000, 1180x820, 1366x1024).

### TESTS (r2 6b2103d9 unless named)
- node dev/test/law1-r2.test.js index.html → ALL PASS (a96564ad: 6 FAIL)
- node dev/test/law1-audit.test.js dev/index.html → law1-audit: 13/13 PASS
- node dev/test/law1-gifts.js dev/index.html → LAW1-GIFTS PASS
- node dev/tools/law1-dir-scan.js index.html → LAW-1 DIRECTION: rows 84 between-person acts · gaps 0
- node dev/test/role-parity.test.js dev/index.html → ALL ok (open baseline 19 ≤ 19, no NEW gap, riseCore ok ×2, no page errors), exit 0, 25 min
- node dev/test/oldsave-r1.js → RESULT 16 / 16
- bash dev/tools/quickcheck.sh → QUICKCHECK PASS (open 2244 ms, old save ok, perf new/live render 268/302 · tab 580/668 · buổi 1680/1954) but CORE GATE G4 94-q-softlock FAIL (4, fold person-view rows) under the full run; the gate test ALONE (node dev/test/q-softlock.js): LIVE 8a30664e PASS and r2 PASS → load flake, not this branch (no Q / view code touched)
- r3 702fc54f: node dev/test/law1-r2.test.js index.html → ALL PASS (only test run on r3 so far)

### r3 (LIVE moved 8a30664e → 42b55b80 during the review: LC36 kit stack + LR-RULES-2 unit A)
merge-tree: index.html / sw.js + **dev/build/jagacts3.js** (LIVE changed P3C.tell `t.rel-=X.rel` → `affAdd(t,S,-X.rel)`; resolved = LIVE line + branch's her-target lines). assets.json = LIVE; index.html + sw.js rebuilt (build_site.sh rc 0).

## HANDOVER (RV rollover: context 30 % ≥ START_CTX ~3 % + 25 %; depth 4)
Successor reviewer (opened by Foreman B): worktree /home/user/wt/rv on review/row11-law1-r3 702fc54f (or re-create sparse). Re-gate r3 on LIVE 42b55b80 ONE browser process at a time:
law1-audit (dev/index.html), law1-gifts, `node dev/tools/law1-dir-scan.js index.html` (want gaps 0), role-parity.test.js dev/index.html (25 min; want ok ≤ 19 and no NEW gap — LIVE unit A D-MAID-ROAD / row 37 may move rows: judge each like §2, never raise OPEN_MAX without a reason per row), oldsave-r1 (needs .tmp/old.html = `git show origin/main:index.html`), quickcheck ALONE (if q-softlock fails again, run dev/test/q-softlock.js alone on LIVE and on r3). All PASS → «LAND READY review/row11-law1-r3 <sha>» line + send_message Foreman B. Tickets T1–T3 above go to Foreman B's parking lot.

## REVIEW r3 (B BIG RV row11-law1 r2 = session_01N1tNP4w3gRbPBxAYmwvgcw, opus; successor of 4V3Ffc1N; START_CTX ~5 %; depth 5)
PRIORITY #1 CHECK ('row11-law1'): OD law 1 (OD:L33, L1534) + row 11 WORKLIST_OPEN | main LIVE moved 8 times during the gate: 42b55b80 → 06f1c98a → 51a310e2 → fc921460 → c2ac3711/7bf48fc5 → b6d0d649 → 6e12f22e → dfb37c08 → 31eb85de | review/row11-law1 2c6b14a9, -r2 6b2103d9 (PASS on 8a30664e), -r3 702fc54f, -r4 e81347d2, -r5 881662df, -r6 1387e364, -r7 e09671a3, -r8 032c35b5, -r9 b288f6f6, -r10 d19155fa, -r11 2b0285f5 (FINAL, Foreman B c7: last re-merge) | claims B-ROW11 rv 4V3Ffc1N → this successor.
KIT CHECK: no UI change on this branch (reuses jrcv receiver card, kitNotice, top stat bar); nothing to gate.

Re-merges (LIVE moved 5 times; each time merge-tree showed ONLY index.html + sw.js conflicting; taken from LIVE, rebuilt by assemble.py + build_site.sh; assets.json = LIVE every time):
- r3 702fc54f on 42b55b80: jagacts3 P3C.tell keeps BOTH sides (LIVE `if(p===S){affAdd(t,S,-X.rel);t.ev--}else{…evA…}` + branch `if(t===S){apply({sung:-X.sung})…}`); p3PetFr keeps her pet.
- r4 e81347d2 on 06f1c98a: dev/tools/role-parity-scan.js conflicted (tool, not game): LIVE allot-pace mindPickBy target pass taken, branch addT kept in both passes.
- r5 881662df on 51a310e2 · r6 1387e364 on fc921460 · r7 e09671a3 on 7bf48fc5 · r8 032c35b5 on b6d0d649 (first push 2d3e69c2 was not a real merge — a dirty index.html blocked it; reset + redone, force-pushed own branch) · r9 b288f6f6 on 6e12f22e · r10 d19155fa on dfb37c08 · r11 2b0285f5 on 31eb85de (FINAL; brings LR-RULES-4 G3 incl. d-family-gift / d-giftin-like = law-1 area, so the whole chain + MUTATE was rerun).

Reviewer commits (tools/lists only, no game change):
- 536e7d8f law1-dir-exempt.json + `cx4:rougeBorrow` NOHER (probe world: p4Lender = consorts() incl. her; in the start world no NPC lacks a ration part; forced, the lender IS her and agOptsG offers it with t = her). Same gap on LIVE 42b55b80 alone.
- 8b077b7b role-parity-exempt.json + `harm:tyrobl` (LIVE DRESS-FIX: ACT.tyrob picks Bạc / trusted-maid road for any doer; tyrobl internal).
- e81347d2 role-parity-open.json +11 rows (OPEN_MAX 19 → 30, reason per row), every one proven on the LIVE 06f1c98a game alone with these tools: «Ban cho kẻ hầu» P-ONLY ×9 (t1–t7, hh, up; jseason ssBan has no NPC road → T4); maid:accuse + maid:beside N-ONLY (j42:178/193 vs jagstaff:68/74 → T5).

Results, FINAL r11 2b0285f561eb4fa0fe0eced05f0cc43781db97c9 on LIVE 31eb85de:
| check | result |
|---|---|
| law1-r2 | ALL PASS |
| MUTATE (p3PetFr drops her pet) | law1-r2 1 FAIL → restored ALL PASS, tree clean |
| law1-audit | 13/13 PASS |
| law1-gift-scan | one-way gaps 0 |
| law1-dir-scan | rows 85 · gaps 0 |
| role-parity | ALL PASS (exit 0; open 30; no NEW gap) |
| oldsave-r1 (old = LIVE index.html) | 16/16 |
| law1-gifts | 3/3 PASS on r11 (flaky on earlier rounds, see T6 — same row fails on LIVE alone) |
| quickcheck (alone) | QUICKCHECK PASS · core gates PASS (render 278/274, tab 620/573, buổi 2171/1900 ms, tasks>200ms 37/39) |
| assets.json | = LIVE |

law1-gifts flake (T6, LIVE, not this branch): row «DIRECTION her→consort vs consort→her · disliked piece: regard toward the giver». The probe draws a new life each run; in some lives the consort→her disliked-gift regard delta reads 0 while her→consort reads −1…−17. Measured: branch 6/22 runs, LIVE (51a310e2 + 7bf48fc5) 3/16 runs; the same row with A>S:d = 0 was captured on LIVE 7bf48fc5 alone. Probe-world artifact of the scan, filed for the scan owner; not a gate on this branch.
Earlier quickcheck notes: r6 FAIL perf only (longTaskMaxMs 3264 vs limit 3211, live 2007; core gates PASS). r9 quickcheck hung > 90 min (killed). r10 FAIL CORE G4 96-noise-hygiene on 1 NEW runtime «long» line: resrow 71>70 «Hoàng hậu Lương Diệu Âm đang giận, vì bị Trưởng Tôn Uyển Đình làm nhục.» — built by LIVE jemo.js emo cause text (oanAdd hook) from random long names; this branch never touches jemo, and the same sentence is already known debt under [tinbao]. G4 PASSED on r11 (T7: emo-cause resrow line can exceed 70 with long names — LIVE text-hygiene debt).

Tickets for Foreman B parking lot: T1 jagstaff hh!==S accuse · T2 elder courtship player-only · T3 apol P-RANK, maid «Mua chuộc», up plantSrv/hire · T4 «Ban cho kẻ hầu» no NPC road (LIVE allot-season) · T5 maid accuse/beside N-ONLY (verify same gates) · T6 law1-gifts probe flake (disliked-piece regard, consort→her reads 0 in some lives) · T7 jemo emo-cause resrow «đang giận, vì bị X làm nhục» can pass 70 chars with long names (G4 noise-hygiene, random).
VERDICT: PASS — review/row11-law1-r11 2b0285f561eb4fa0fe0eced05f0cc43781db97c9 LAND READY on LIVE 31eb85de. Lander re-merges newest LIVE (built-only conflicts expected; if a game-file conflict appears, send it back to B). Worker deploy: yes.
