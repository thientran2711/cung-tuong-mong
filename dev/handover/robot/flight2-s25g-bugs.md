# flight2-s25g bugs (PARTIAL: stopped by F c2 restart order at buổi 590, year ~4, rank 1; iPad 1180x820 cautious, seed 2026112621, build b d0cd795bc1db = LIVE fa41179e, harness e0cad544)
PRIORITY #1 CHECK: OD flight plan 28/11 | main fa41179e | review/flight2-s25 (s25e/f records) | claims s25 #2; kpanel PLAYSTOP family already open in MAIN_STATUS.
Stuck 0, dead 0 (1 dead map button), no tab crash. Bugs 6:
1. [game] no-way-out dialog «Lễ Phật đản» (kpanel family, STILL on fa41179e).
2. [game] no-way-out dialog «Thái hậu bệnh nặng» (same family).
3. [game] no-way-out dialog «Hỏa hoạn lớn» (same family).
4. [game] item pick grid: confirm «kipgo» off-screen after 8 real scrolls.
5. [game→harness] two-tap plaque «Xóa dấu vết»: «Chọn» does nothing = harness per MAIN 199 (✓ opens a mini-game intro).
6. [harness] runner error «Target page, context or browser has been closed» (my pkill at the restart).
Dead button: .mapsc «Phật đường · 1 bóng» covered by span.k3l in #kshR (map pin pan; p2 2e01affc fixes).
