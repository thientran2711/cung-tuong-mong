# F-PFIG — report (worker sonnet, child of FOREMAN F ROOT 10 child 3 session_01UV1Szi3CNJMgF4UNx5HhVz)
START_CTX: not readable (context_usage 0), own estimate ~8 % of the window at start. Branch review/f-pfig, base LIVE 705128c6 (FF), sha f6686b07 (sources + tests + built index.html / sw.js / assets.json rebuilt with build_site.sh).

PRIORITY #1 CHECK (last prio1 line per bug, ≥3 keyword sets each):
- B22 ('wear|Mặc|mặc|robe|outfit|Điểm trang'): OD 166 | ledger 18 | claims 8 | main 15 | review/* 10 | archive 1298; ('xanh ngọc|dress.*figure|figure.*dress|kitDressFigSrc|E95|wear.*figure'): OD 22 | review/* 0; ('B22|đang mặc.*(hình|figure)|pink robe'): OD 3 | review/* 0. Existing fix reused: E95 (jtoil kitDressFigSrc / toilTierAt) already makes the figure follow the dress's phẩm — see B22 below.
- B8 ('silhouette|bóng xám|grey|unknown-fig|j59unk|\?\?\?'): OD 95 | ledger 9 | claims 8 | main 15 | review/* 5; ('FIG-NEVER-GREY|grey|silhouette|unknown-fig'): OD 86 | review/* 5; ('j95ledObj|figNpcEnt|mm:|ledObj|descriptor'): OD 0 | claims 2 | review/* 0 → no one had the root. FIG-NEVER-GREY (e53a4031) read in full: it fixes a LOADED-art failure; this is another path (no art asked for at all).
- N ('429|503|404|sfx-gloom|/hello'): OD 5 | ledger 3 | review/* 2; ('emo-hanghai|feelArt|rkHello|/hello|favicon|429'): OD 0 | ledger 1 | review/* 0.

## ★B8 — grey figures: ROOT FOUND AND FIXED (code)
Root: the stage ledger (j95ledObj, j95.js:644-652) hands the stage DESCRIPTORS WITHOUT `ref` for (a) another house's maid `mm:<consort>` («Cung nữ thân tín của …»; her own mistress's maid too), (b) a staff servant `{kind:"npc",sid}`, (c) a court officer `c:tq` (Tổng quản), plus the peddler (kind "peddler", not in figWho). figWho(p) answered the bare descriptor, figRoles(descriptor)=[] , figFor = "" → j59 stood the grey silhouette (and a «cung nữ ???» plate) for ever — even for a person she KNOWS (kitIsKnown true, k61St 3). FIG-NEVER-GREY could not help: no art was ever asked for. (A rival's personal maid entity is {name,loyal,kk,tin}, no role, so even the entity itself had no figure.)
Fix (one lookup, every caller): j39.js figNpcEnt(p) (mm: → RV(id).maid · c:xx → S.court[xx] · sid → j95sv) used first in figWho; figIsRivalMaid in figRoles (a rival's maid is a maid for the 52-face pool); figWho handles kind "peddler". No data shape changed (fid is written on the maid the usual way, held faces stay unique: 0 duplicates over 60 buổi × srv + consort lives; all 10 rival maids got a fid).
Scan dev/test/f-pfig-scan.js, 3 lives (srv, con, srv) × 24 buổi, KNOWN-BUT-GREY column (before = LIVE 705128c6, after = f6686b07):
| family | before | after |
|---|---|---|
| npc mm: (another house's maid) | 480 srv + 240 con | 0 |
| npc s# (staff servant) | 314 con | 0 |
| npc c:tq (Tổng quản) | 72 | 0 |
| peddler | 72 | 0 |
| rival / hh / emp / th / elder / ksp / ty / man / srv:* | 0 | 0 |
| kid (unmet royal child) | 312 | 264 (different random lives; unchanged rule) — BY DESIGN (OD L441 «Unmet children: grey child silhouette», L586 face after meeting) |
| npc c:tgk «Quản sự Tân Giả khố», c:ttp «Thầy dạy» | 144 | 144 — a TITLE with no person (no entity to hold a face): residual, see below |
Strangers (name «Người lạ / cung nữ ???») are grey on purpose (KIT §59.1, OD L165/L586: face + name only after she meets them) — not changed.
Residual / questions for FOREMAN F / owner (not done, not mine to decide):
1. Title-only placeholders (Quản sự Tân Giả khố, Thầy dạy Thượng thư phòng, Quản sự Ngự thiện phòng, Sư cô Phật đường: jplx.js) are not persons. If the owner wants a face on them, they need an entity (S.court-like) — design call.
2. «Hoàng hậu Tiết Tri Ý page in Tuần lục» and the Life-1 «roommate in Dưỡng Tú viện» are the UNMET-stranger rule (public by name, face only after the first meeting / thỉnh an: j61 k61Pub comment; selection strangers «một vị tú nữ»). In a maid life she may never meet the Hoàng hậu → grey for months. If the owner wants a face from the first Tuần lục mention (or after N buổi on the same stage), that is a ruling to add to the face-reveal rule (OD L586) — I did not change the rule.
3. Co-op: the guest seat now draws a face for a rival maid locally like for any other servant (figGC already skips the guest's face list); not tested in a live co-op room.

## ★B22 — dress worn, figure still the old robe: NOT a code bug (art / design), no code change
Facts (proved with a probe over all 26 wardrobe dresses, kitDressFigSrc per dress): the figure file is chosen by identity + the dress's PHẨM tier (+age) only — toilPor/toilFigAt: rank = P-1 (P ≥ 1) else her rank → one fig-consort-<id>-t<tier>-a<age>.webp. Two dresses of the same phẩm give the SAME file: y_hoanho «Áo lụa thêu hoa nhỏ» (hồng, P1) and y_saxanh «Váy sa xanh ngọc» (xanh, P1) → both fig-…-t1; likewise y_maimai/y_vanthuy (P2), y_lan/y_tramnep (P3) … The wardrobe colours (WD_LIST col: hong/xanh/lam/tim/do/vang/trang/nau) exist only on the item picture (img/wd-y-*.webp, shown in the «Đang mặc» slot). The FIGURES*.json art has ONE robe palette per identity per tier (field `palette`), no colour variants. So after «Váy sa xanh ngọc» (P1) over a P1 robe the figure and the makeup result are the same painted robe — E95 (OD 26/11 ~01:25Z) is working as designed when the PHẨM changes (P1→P2 changes the file).
Options (need a ruling, not mine): (A) Foreman C draws colour variants per identity per tier (≈ 84 identities × 8 tiers × colours — very large); (B) rule: figure = phẩm, colour only on the item picture, and the dress picker names it so (VANPHONG wording needed); (C) a tint layer is NOT allowed (art rule: Magnific only, no recolour hack; OD L1976 cancelled the recolour step). I recommend (B) now and (A) only if the owner insists.
Note for FOREMAN C: art slot «dress colour variants of the tier figures» — K-DRESS-COLOUR (not drawn, not requested by code).

## N — network errors: every URL found
| what | URL / cause | fix |
|---|---|---|
| 404 (×1 per page, shows on "many screens") | `https://thientran2711.github.io/cung-tuong-mong/favicon.ico` — the page head had NO `<link rel="icon">`, so every browser asked /favicon.ico | dev/site/build_site.sh head now has `<link rel="icon" type="image/png" href="icons/icon-192.png">` (icons/*.png are in the Pages allow-list) |
| 404 (second one) | `https://ctm-img.victoria-tntt.workers.dev/img/kit/emo-hanghai.webp` — emoBadge (jemo.js) asked the RAW mood key when faceKeyFor had no answer; only 10 of the 21 mood stills exist in the base set (missing: chan khochiu tinhtu hothen choang hon hanghai chuyentam hungkhoi tutin tinhnghich), so the first <img> request 404ed and onerror then fell back | emoBadge now walks feelArt(sk,set) like jevb.js already did (the nearest painted still on the CDN index) — no first 404. Found by a live-site Playwright run (net3.js: 60 buổi, srv + consort) — it saw exactly these two |
| 429 | `https://ctm-rank.victoria-tntt.workers.dev/hello` — Worker LIMITS.helloIpDay = 400 per address per day (rank/worker/src/board.js:16,73); every open and every «online» event of a fresh profile calls rkHello; a refused answer was never remembered, so every load added another 429 (playtest used one address for many fresh profiles) | jrank.js rkHello: a 429 is held 6 h, a 5xx 10 min (hbt/hws in the id record), a typed name (rkSaveName) is forced and ignores the hold. Worker limit itself unchanged (rank/ is not mine) |
| 503 | `audio/sfx-gloom.mp3` (same-origin, GitHub Pages) — the file exists (assets.json: 16135 bytes, core; HTTP 200 from Pages) → a transient host 503 during the first-load download | no code change: jload.getOne already retries 4× with 600·n ms back-off for any non-ok answer; static check: every sfx / vo / bgm name the code can build (113 literals + SFXN moments + 33 CDN bgm) exists in assets.json / on the CDN (0 missing) |
Static scans (0 other hits): every `img/…` literal in dev/build/j*.js vs the CDN _index.json: only templates (item-X, x.webp, ranges) and `img/kit/veil-por-f|m|k.webp`, which are already gated by KIT_CDNHAVE (kitVeilPor) → never requested; all 33 CDN JSON manifests in sw.js PRE answer 200.

## Tests (LUẬT 12: Fold 755x1000 + iPad 1180x820; shots looked at: shot-after-fold / shot-after-ipad of the maid life stage, no grey figure)
- dev/test/f-pfig.js (N1 N2 N3 B8; N3 only on the built root page): PASS both devices on dev/index.html and on the built root index.html; MUTATE on LIVE 705128c6: 5 FAIL (N2 ×2, N1, B8 ×2).
- dev/test/f-pfig-scan.js: table above (PASS after; FAIL before in mm / s / peddler).
- Regression: dev/test/fig-never-grey.js (BUOI=30, both devices) PASS; face uniqueness over 60 buổi × 2 lives: 0 duplicate fid.
Not run: co-op room tests (coop-room-faces), the full test suite, a real iPhone. Shots live only in the worker scratchpad (never in git, OD:L203).

~100 % xong / ~100 % chơi được for B8 + N (B22 = ruling needed).

## ART NEED → Foreman C (B22, routed by F c3 to MAIN 220)
Dress figure is picked by phẩm only. Same-phẩm dresses of different colour share ONE figure file: y_hoanho «Áo lụa thêu hoa nhỏ» (hồng, P1) and y_saxanh «Váy sa xanh ngọc» (xanh, P1) both give fig-consort-<id>-t1-a<age>.webp (e.g. fig-consort-c31-t1-a18.webp in the probe); same for P2 y_maimai/y_vanthuy, P3 y_lan/y_tramnep. Need: per-colour variants of the tier figures, OR an owner ruling «figure = phẩm, colour only on the item picture». No code change made (F draws nothing).
