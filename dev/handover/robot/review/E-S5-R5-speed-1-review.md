# E-S5-R5-speed-1 — player review (pf / pt_su, speed = rushes, Fold 755×1000, seed 2289644890, bot=bold)
PRIORITY #1 CHECK: OD 25/11 rules | harness f65d019b (+ probe copy for the last ~1500 buổi) | CLAIMS E-S5 | gift-picker trap: parked 3× (old UI), resumed on Pages 166bd0a3 (kri-xl, ancestor 786f65ad per C10); evidence stuck/E-S5-kipgo-kri-xl/ | flag «mixed build (kri-xl resume)» — cf61b8e4/1b04f52f65fd → 28d8bd1e/c701d39f1073 → 8a171afc+/08960515ebeb → 166bd0a3/ab73feec1114 → 7be54246/1ac67ee47871 (VALID per Foreman E).
## 1. Summary
Persona speed (bot=bold). Origin pf (Công chúa Phù Tang hòa thân), road pt_su (harem life). FOLD life. Ended by death «Hồng nhan bạc mệnh — Năm 12, Hoàng thượng niên hiệu Khang Định băng hà, thọ 33 tuổi. Tân Thái hậu Thượng Quan Ngọc Nhu xét lại chuyện cũ (cơ may: Có cơ), những việc ngươi lo liệu trước không đủ xoay chuyển, ban lụa trắng, ép ngươi tuẫn táng theo tiên đế»: age 31, year 12, final rank 1 (rank 2 → 3 at the first reward, 3 → 2 → 1 inside year 1, never above 1 again), 1654 buổi, 25133 taps, jsClicks 0, dead buttons 0, stuck 7 (all recovered), audit MIXED-BUILD. Real time ≈ 2.2 days wall across 3 parkings (≈ 6 h of real play after the picker fix).
## 2. Scores
a. First 15 minutes — 6  b. Pacing — 3: days inside one gift chooser before the fix; ~700 buổi in 5 h after it  c. Buttons & UI — 5: confirm «kipgo» off-screen ×13, chooser re-opened with no gift ×6, «Phòng bị» dialog with no close/next, #kload no button 30 s, «Sang ngày mới» no-turn ×5  d. Story — 7: the Emperor's death and the new Dowager Empress «xét lại chuyện cũ» is a good, earned ending  e. Characters — 6: Thượng Quan Ngọc Nhu returns as the one who decides  f. Choices & fairness — 5: «cơ may: Có cơ» shown, but «những việc ngươi lo liệu trước không đủ xoay chuyển» — the player's preparation did not matter  g. Rewards — 5: 39 real gifts given after the fix (inventory visibly emptied)  h. Mini-games — 6: 74 boards played to a result  i. Visuals — 7  j. Co-op — n/a
## 3. Top
Loved: the Dowager Empress ending; gifts that really leave the chest. Hated: a gift chooser that held the life for days; SAVE STALE messages ×16; no way to see that preparation matters. Would I play another life? Yes.
## 4. BUGS
1. [game] gift chooser «Biếu quà làm lành»: confirm «kipgo» off-screen ×13 and re-opened with no gift ×6 (old UI); after kri-xl: kipGo ×39 real gifts in grid mode; ring mode with many items covers the confirm (K-KRI-RING-BIEU, filed by C11).
2. [game] SAVE STALE ×16 (transient).
3. [game] «Sang ngày mới» tapped 3× in one buổi but the buổi does not turn ×5 (queues Nghe đồn / Có người đến / Tin báo).
4. [game] .dlg «Phòng bị» scrolled to the end has no close / next; #kload no button for 30 s.
5. [stuck] no progress 15 min ×7 on «Trường Xuân cung · Vĩnh Xuân hiên» / «Ngọc Thanh các» — the chooser loop (old UI).
6. [harness] area tap blocked ×11 (the visible ring card under the tap point — false positive).
## 5. Suggestions
- Make «Biếu» visible in ring mode; a toast «đã biếu …»; tell the player when preparation (gifts, favour) changes the Dowager Empress outcome.
