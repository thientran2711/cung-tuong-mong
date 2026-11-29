/* rt-wear.js — F-HARNESS-P2 (29/11): the robot's wardrobe picker follows the GAME's own season gate.
   Fault (s24c «Áo trái mùa», 15-min no-clock): the generic picker chose a «Mặc» button at random → it kept wearing Hạ-only pieces in Thu while she owned
   5 Thu-valid outfits; the game then queued the «Áo trái mùa» notice every tuần. Season data is read from the game (dcYSeasons / dcSeason / dcOffSeason,
   dev/build/jdc.js) in the page — nothing is typed here. Real taps only: this file only READS a button and FILTERS the robot's candidate list. */
'use strict';
/* in the page: describe a wear button. data-wd="wear" data-ix (Tư trang bag «Mặc») or data-kidpick="wear" data-kid (kit picker tile of the Y phục slot).
   → null (not a wear button) | { k, y: false } (other slot: trâm …) | { k, y: true, ok: valid for the current season, off: what she wears now is off-season } */
const WEAR_INFO = function (e) {
  try {
    const d = e.dataset || {}; let k = null;
    if (d.wd === 'wear') { const it = S.inv && S.inv[+d.ix]; k = it && it.k } else if (d.kidpick === 'wear') k = d.kid;
    if (!k) return null;
    const w = typeof WD_ITEMS !== 'undefined' && WD_ITEMS[k];
    if (!w || w.sl !== 'y') return { k, y: false };
    const ok = typeof dcYSeasons === 'function' && typeof dcSeason === 'function' ? dcYSeasons(k).includes(dcSeason()) : true;
    let off = false; try { off = !!dcOffSeason(S) } catch (x) {}
    return { k, y: true, ok, off };
  } catch (x) { return null }
};
const INIT_SRC = 'window.__rtWear=' + WEAR_INFO.toString() + ';';
/* robot side: candidates are scan rows with .wr = WEAR_INFO. Y-phục wear buttons valid for this season are preferred; when she is wearing an off-season
   piece and a valid one exists, ONLY the valid wear buttons are offered (she changes now, like a person who read «Áo trái mùa»). Off-season wear buttons are
   dropped whenever a valid one is there. Other rows are untouched. Returns the same array when nothing applies. */
function preferSeason(list) {
  const wears = list.filter(x => x && x.wr && x.wr.y);
  if (!wears.length) return list;
  const okW = wears.filter(x => x.wr.ok);
  if (!okW.length) return list;
  if (wears.some(x => x.wr.off)) return okW;
  const bad = new Set(wears.filter(x => !x.wr.ok));
  return bad.size ? list.filter(x => !bad.has(x)) : list;
}
module.exports = { WEAR_INFO, INIT_SRC, preferSeason };
