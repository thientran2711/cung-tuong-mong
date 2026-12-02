/* ================= jsn: SHORT ACT NAMES for the option card FRONT (owner OD 01/12 ~22:00Z «tên ngắn»; E2-EVENT-SHORT-NAMES) =================
   ONE field on every option object: `sn` (string, 2–4 words, cổ trang, VANPHONG, no digit / %). The full line `n` stays on the BACK / in the story.
   kitHandShort (jkhand, KEEPER B) reads `o.sn` FIRST and falls back to its derived rule when absent.
   DATA: one table file per source file, dev/build/sn/<src>.js, each = `SNADD({"<full line as written in source>":"<short name>",…});`
   (assemble.py appends every dev/build/sn/*.js right after this module). SNADD merges into SN; same line = same short name (a conflicting second
   entry is kept out and reported in SNDUP). Dynamic lines (`${…}` in the source) carry an inline `sn:"…"` in the option literal instead.
   STAMP: showModal is wrapped (outer, after jnolock): every option of the card about to open gets `sn` from SN when it has none. Idempotent. */
const SN={},SNDUP=[],SNPAT=[];/* SNPAT: keys with a placeholder (${…} / {v} / {maid}) match the runtime text (placeholders filled) as a pattern */
function SNADD(o){for(const k in o){if(Object.prototype.hasOwnProperty.call(SN,k)&&SN[k]!==o[k])SNDUP.push(k);else{SN[k]=o[k];if(/\$\{[^}]*\}|\{[A-Za-z0-9_]+\}/.test(k)){try{const re=k.split(/\$\{[^}]*\}|\{[A-Za-z0-9_]+\}/).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join(".{1,40}?");SNPAT.push([new RegExp("^"+re+"$"),o[k]])}catch(e){}}}}}
function snLook(t){if(typeof t!=="string")return"";const d=SN[t];if(d)return d;for(const p of SNPAT)if(p[0].test(t))return p[1];return""}
function snStamp(m){try{if(!m||!Array.isArray(m.opts))return;for(const c of m.opts)if(c&&c.sn==null&&typeof c.n==="string"){const s=snLook(c.n);if(s)c.sn=s}}catch(e){}}
function snOf(c){try{return c?(c.sn!=null?c.sn:snLook(c.n)):""}catch(e){return""}}
window.SN=SN;window.SNADD=SNADD;window.snStamp=snStamp;window.snOf=snOf;
(function(){if(typeof showModal!=="function")return;const s0=showModal;showModal=function(){try{if(typeof Q!=="undefined"&&Q[0])snStamp(Q[0])}catch(e){}return s0.apply(this,arguments)}})();
