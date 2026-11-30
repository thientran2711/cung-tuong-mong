# RV-D-1 — review of review/voice-sieve 7321eab2 (SMALL tier, words only)
PRIORITY #1 CHECK: brief rv-d-1; main 5b9b9830; voice-sieve report read; claims none.
Branch review/voice-sieve-rvd = origin/main 5b9b9830 + voice-sieve 7321eab2 merged. Conflicts: j8.js night2 (main added nightSky() season-truth; resolved = voice-sieve wording KEEPING `${nightSky()}` in the warm line), index.html + sw.js rebuilt by build_site.sh.
## Checks
- Cổ trang / no %: all changed lines read; no %, no odds numbers. PASS.
- Law 4 (no number typed): only words (canh một/ba); `+${jb}`, `${n}` slots untouched. PASS.
- Law 3: Tốn/Được/Mất/odds lines and every Sổ ghi line unchanged (diff scan). jpoison keeps the two test buttons (kim bạc / cung nữ nếm); only the hint line became flavour. PASS.
- Law 6: no new person/item named (the only new prop is «gầm giường» for the framed doll, flavour; address by rank via kAddr: tiểu chủ rank0, nương nương rank4 verified). PASS.
- text-hygiene --static: 0 new (291 frozen). PASS.
- Old-save: ser→deser round trip then all night cards build, Fold 755x1000 + iPad 1180x820: 0 pageerror. PASS.
- Robot real taps (slice 70, seed 7): iPad ended at Ban hoa (real ending), 0 pageerror; Fold passed buổi 50, 0 pageerror, killed by me before the slice end (no night reached in my run; nights covered by the direct card check above and by the worker's own robot run). Harness-only notes: first-load stall, one two-tap hand.
- 0 file deletions vs main. PASS.
## Notes (non-blocking)
- E2-NIGHT-FLOW rebases on this: keep j8 night2 text + nightSky() as merged here.
- Images blocked in this container (CDN 403): 0 effect on words.
RV PASS (see sha in FOREMAN_D_STATUS line).
