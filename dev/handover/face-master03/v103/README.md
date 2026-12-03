# Cung Tuong Menh — Complete Prompt Standard V103

Date: 12/03/2026. Base: ChatGPT V102 (uniform rendering controller, 12/02/2026), unchanged except the Claude-owned parts below.
14,400 complete standalone prompts: 90 individuals x 4 seasons x 8 ranks x 5 ages. All are below 32,000 characters and UTF-16 units (max 31,999).

## Claude-owned changes (same method as Claude V102, now applied on ChatGPT V102)
1. IMAGE HEADER at the top of every prompt: which image to attach, in order. IMAGE1 = M09_anh_mau.png. The six named women also attach their own IMAGE2.
2. ASSIGNED GAME SLOTS by the game formula (n = number in id, t = rank, g = age index, s = season index, f = family index):
   - angle = ANG14[((t-1)+(n-1)+3g+5f+4s) mod 14];
   - pose = rank group (t1-3 SINH ĐỘNG, t4-5 VỪA, t6-8 ĐIỀM TĨNH), index ((n-1)+(t-first)+2g+3f+s) mod pool;
   - grace = 8 upright options, index ((t-1)+3(n-1)+g+f+2s) mod 8;
   - held item = game list age x rank, index ((n-1)+(t-1)+3g+f+s), non-feminine items skipped.
3. UPRIGHT STANCE for every figure. The V101/V098 "weight on one leg", S-curve, hip shift, head tilt and counter-line wording is removed, together with the weight-foot angles. Pools exclude L7, L8, L9, L10, M2, M5, M8, C1, C3 and C6. L3/L4 are used only at ages 18/26. The Cold family never smiles in the pose text.
4. HAIRPINS BY RANK: her rank and the ranks next to it, plus the hairpin rules, added after the HAIR section.
5. SS06 eyes: "modest upward tilt" becomes LEVEL outer corners (owner: no up-turned eyes for Sắc sảo/Kiêu kỳ).
6. NEW: FINAL CHECK at the very end, from the owner's render tests on 12/03:
   - collar (Spring/Summer: broad, low, both collarbones visible);
   - the SEPARATE rank shoulder piece, named per rank (TU PHUONG, VAN BA and so on);
   - every layer kept;
   - bare earlobes, with dangles only from hairpins;
   - full rank hairpins.

## Unchanged (checked on all 14,400 against ChatGPT V102)
Complete wardrobe text, all literal colours, face/identity (except the SS06 eye sentence), hair section, age rules, anatomy and the uniform controller.
Length: for the longest Summer rank-6 prompts, only Claude's own additions and repeated control wording are shortened. The wardrobe is never cut.

## Recommended render (owner tests 12/03)
ChatGPT GPT-6.1 Sol, or the OpenAI API with model gpt-6.1-sol plus the image_generation tool, size 2048x3072, quality high, IMAGE1 then IMAGE2.
gpt-image-2.6 sunburst followed the text but lost the style and slim figure. Calling the image model directly (flare) dropped costume details.

## Files
- Prompt_Builder_V103.html runs the same engine as the TXT files (390/390 sampled selections match byte for byte).
- Prompts/, Prompt_Index.csv (with angle/pose/grace/item and SHA-256).
- Master/Prompt_Engine_V103.js = ChatGPT V102 engine + Records/wrapper_v103.js (data Records/cgm_data.json).
- History/V102_ChatGPT/ holds ChatGPT's V102 README, handoffs, engine and index.
