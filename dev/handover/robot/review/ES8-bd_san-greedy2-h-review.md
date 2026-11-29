# ES8-bd_san-greedy2-h — player review (bd / bd_san, greedy = takes everything, Fold 755×1000, seed 2482496702, bot=bold)
PRIORITY #1 CHECK: Foreman E C13 order (parked E-S8 Fold row, rerun fresh as «ES8-bd_san-greedy2-h») | harness f65d019b (probe copy with chooser dump) | CLEAN profile (no old dir; created 14:49:50Z) | LIVE CTM_BI s=5fc4bc79+ (page build 62cf09ce1877), single build for the whole life.
## 1. Summary
Persona greedy (bot=bold). Origin bd (Công chúa Ba Tư hòa thân), road bd_san (harem life). FOLD life. Ended by death in childbirth «Hồng nhan bạc mệnh — Bà đỡ quỳ ngoài điện: ngươi khó sinh, chỉ giữ được một. Hoàng thượng lặng đi hồi lâu rồi phán: “Giữ con.” Ngươi gắng sinh hạ hài nhi rồi nhắm mắt»: age 22, year 3, final rank 2 (rank 2→3 at the first reward, 3→2→1 inside year 1, back 1→2 in year 3 — the only E-S5/E-S8 -h life that ended above rank 0), 312 buổi, 6547 taps, jsClicks 0, dead buttons 0, stuck 0, no reload, no tab crash, no save rewind. Real time ≈ 55 min wall.
## 2. Scores
a. First 15 minutes — 7  b. Pacing — 7: a short life with no filler; the chooser worked  c. Buttons & UI — 6: confirm «Biếu» reachable in grid mode; covered by DIV.kscn-veil at b255 (41 items, ring mode)  d. Story — 8: a believable arc to a childbirth death with the Emperor's line «Giữ con.»  e. Characters — 6  f. Choices & fairness — 6  g. Rewards — 6: 11 gifts given, the inventory visibly emptied 6→5→4→3→2→1  h. Mini-games — 6: 33 boards played to a result  i. Visuals — 7  j. Co-op — n/a
## 3. Top
Loved: a life with a beginning, a rise back to rank 2 and a death that feels earned; gifting that actually empties the chest. Hated: the 41-item ring (b255) where «Biếu» is covered and invisible; SAVE STALE messages. Would I play another life? Yes — the first -h life I'd start again.
## 4. BUGS
1. [game] gift chooser on LIVE 5fc4bc79+ / Fold: kipGo ×11 real gifts, items 6→5→5→4→4→3→2→2→1→2→1; confirm topmost in grid mode (confirm width 304 or 685 px). At b255 with 41 items (RING mode) the confirm's centre is covered by DIV.kscn-veil, tap point (378,538) = div.kri-t.kri-front — same K-KRI-RING-BIEU family. «kipgo off-screen after 8 real scrolls» ×1.
2. [game] SAVE STALE ×3 (transient, the life ran to the end).
3. [harness] area tap blocked ×4 (visible ring card under the tap point — false positive on the carousel).
## 5. Suggestions
- Make «Biếu» reachable in ring mode with many items (K-KRI-RING-BIEU); otherwise keep this life's pacing as the model.
