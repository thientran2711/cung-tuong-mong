# Cung Tuong Menh — Complete Prompt Standard V102 (Claude game-method pass)

Date: 12/03/2026. Base: V101 (12/02/2026), 14,400 complete standalone prompts: 90 individuals x 4 seasons x 8 ranks x 5 ages (18, 26, 36, 51, 65).
Every TXT is complete and below 32,000 characters and UTF-16 units (max 31,997).

## What V102 changes (Claude-owned parts only)
1. IMAGE HEADER at the top of every prompt: which image to attach, in which order.
   IMAGE1 = M09_anh_mau.png (style, skin, light only). The six individuals SS07, KK06, QR02, LL03, DT04 and DD05 also attach their own IMAGE2 (their face only).
2. ASSIGNED GAME SLOTS rebuilt with the game formula (n = number in the id, t = rank, g = age index, s = season index, f = family index):
   - angle  = ANG14[((t-1)+(n-1)+3g+5f+4s) mod 14];
   - pose   = rank pose group (t1-3 SINH ĐỘNG, t4-5 VỪA, t6-8 ĐIỀM TĨNH), index ((n-1)+(t-first rank of group)+2g+3f+s) mod pool size, so one person never repeats a pose inside a rank group;
   - grace  = 8 upright options, index ((t-1)+3(n-1)+g+f+2s) mod 8;
   - held item = the game list for age x rank, index ((n-1)+(t-1)+3g+f+s) mod list size, skipping non-feminine items (vase, staff, seal, sceptre, hand mirror and so on).
   Distribution: 14 angles ~1,028 each; 21 poses; 8 grace ~1,800 each.
3. UPRIGHT STANCE (owner: "dáng uyển chuyển không có nghĩa là đứng vẹo vẹo"): every figure stands upright and balanced: spine vertical, shoulders and hips level, feet together, weight even.
   Removed everywhere: "weight on one leg / free knee soft", S-curve, hips shifted, head tilted/inclined, counter-line, one shoulder lower, torso swaying/leaning, "weight resting on her LEFT/RIGHT foot" angles, and the V098 line "middle-rank movement ... moderately expressive".
   Grace comes only from the arms, hands, fingers, neck and drapery.
4. Poses removed from the pools: L7 (torso swaying), L10 (leaning forward), L8, L9, M2 (looking back), M5, M8, C1, C3, C6 (necklace).
   L3/L4 are used only at ages 18 and 26. The Cold family never gets a smile in the pose text.
5. HAIRPINS BY RANK: the game ladder, with her rank and the ranks next to it, plus the hairpin rules. It is added after the V101 HAIR / ACTIVE RANK HEADDRESS section, which is unchanged.
6. Level eyes for the Sharp family: SS06 "eyes at a modest upward tilt" becomes LEVEL outer corners. Owner: up-turned eyes on Sắc sảo/Kiêu kỳ look ugly.
7. The six tested baselines (age 18 / Spring / rank 5 of SS07, KK06, QR02, LL03, DT04, DD05) are kept exactly as tested; only the ID changes to V102.

## Unchanged
Complete wardrobe text (every V097 layer module), all literal colours, the face/identity sections (except the SS06 eye sentence), age rules, hair section, 8-head anatomy, painting/skin/light.
This is checked in Records/export.js for all 14,400 prompts.
Length safety: for the 455 longest prompts (mostly Summer rank 6, Alluring and Gentle), repeated control wording is shortened in this order: style compact (as V101), then a short hairpin ladder, then a short stance sentence, then a short slot tail and merged header lines. The wardrobe is never cut.

## Files
- Prompt_Builder_V102.html: choose individual, season, rank and age, then copy or download the complete prompt. It runs the same V102 engine as the TXT files (390 sampled selections match byte for byte).
- Prompts/: 14,400 complete TXT files.
- Prompt_Index.csv: path, length, images, angle, pose, grace, held item, SHA-256.
- Master/Prompt_Engine_V102.js = the V101 engine plus the V102 wrapper (Records/wrapper_v102.js, data in Records/cgm_data.json).
- Reference/, Protected_Project_Records/: unchanged from V101.
- History/: V101 engine, index, manifest, README and handoffs, and the V098 history.

No images were generated for V102. Render tests are still needed (upright stance, ages 51/65, identity across ranks).
