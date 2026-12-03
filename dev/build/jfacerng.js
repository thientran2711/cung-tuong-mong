/* ================= jfacerng: FACE PICKS NEVER DRAW FROM THE WORLD STREAM (B-SEED3-TQ-DRIFT, laws 6 + 11) =================
   The figure lists (j28/j39 FIGS, jfigx FIGXR, jkcg KCHY) and the old face probes (j17 FAV, Image onload) arrive AFTER boot, by fetch / image
   load. Every face picker below draws Math.random only once its list has come (j88 f88Draw / f88Carry / f88FreeMaid, jstaff giveFace, jfigx
   figThPick, j39 figPick, j17 drawF via FAV, jht qnFid, jkc3 kc3Fid), and a different number of times by data. On the world's stream that made the world depend on
   asset arrival: a seat whose lists came later rolled every later world draw shifted (seed 3: the Tổng quản died on some runs only; in a room,
   the nlRun new-life roll that both seats replay from one seed). j52 already moves drawF / figPick / faceFor to their own stream (NLR.face)
   inside nlRun, but its wrappers sit UNDER the later ones (j88, j96, jselxday, jcoophl…), so f88Draw still ran on the world stream.
   This module loads LAST (assemble.py, after jcoophl / jnolock) and wraps the OUTERMOST face pickers: while one runs, Math.random is
     · inside nlRun: NLR.face (the same face stream j52 gives a rolled life), else
     · a stream keyed by the person (id / sid / name), how many faces are taken, which picker, and the life's own seed (S.ctxSeed, jevb;
       never drawn here: before it exists, a hash of her name / pid / origin, so no face pick ever draws the world's first number
       and the faces stay replayable from the world's seed).
   The world stream's draw count is then the same whether or not a list has loaded. No number of the game changes (law 4: no BAL key). */
const FRNG={d:0,n:0,on:[]};
function frngKey(o){try{if(o==null)return"";if(typeof o!=="object")return String(o);if(o===S)return"me";return String(o.id!=null?"r"+o.id:o.sid!=null?"s"+o.sid:o.pid||o.name||"")}catch(e){return""}}
function frngStream(fn,args){if(typeof NLR!=="undefined"&&NLR&&NLR.face)return NLR.face;
 let u=0;try{u=(S&&S.fidUsed?S.fidUsed.length:0)*131+(S&&S.fseen?S.fseen.length:0)}catch(e){}
 const base=S.ctxSeed||ctxHash("life|"+(S.name||"")+"|"+(S.pid||"")+"|"+(S.origin||""));const k=[].slice.call(args,0,3).map(frngKey).join(",");
 return nlRng(ctxHash(base+"|"+fn+"|"+k+"|"+u))}
/* frngCall: run one face picker on the face stream (outermost only); also called from modules whose picker lives in a closure (jstaff giveFace, jht qnFid) */
function frngCall(fn,self,args,f0){if(FRNG.d||typeof S==="undefined"||!S)return f0.apply(self,args);const mr=Math.random;Math.random=frngStream(fn,args);FRNG.d++;FRNG.n++;
 try{return f0.apply(self,args)}finally{FRNG.d--;Math.random=mr}}
function frngWrap(fn){const f0=window[fn];if(typeof f0!=="function")return null;const w=function(){return frngCall(fn,this,arguments,f0)};FRNG.on.push(fn);return w}
/* the face family (scan: dev/test/face-rng-scan.js) — each name is a global function binding; both the binding and window.<name> are set */
if(typeof figPick==="function"){const w=frngWrap("figPick");if(w){figPick=w;window.figPick=w}}
if(typeof drawF==="function"){const w=frngWrap("drawF");if(w){drawF=w;window.drawF=w}}
if(typeof faceFor==="function"){const w=frngWrap("faceFor");if(w){faceFor=w;window.faceFor=w}}
if(typeof f88Draw==="function"){const w=frngWrap("f88Draw");if(w){f88Draw=w;window.f88Draw=w}}
if(typeof f88Carry==="function"){const w=frngWrap("f88Carry");if(w){f88Carry=w;window.f88Carry=w}}
if(typeof f88FreeMaid==="function"){const w=frngWrap("f88FreeMaid");if(w){f88FreeMaid=w;window.f88FreeMaid=w}}
if(typeof figThPick==="function"){const w=frngWrap("figThPick");if(w){figThPick=w;window.figThPick=w}}
if(typeof kc3Fid==="function"){const w=frngWrap("kc3Fid");if(w){kc3Fid=w;window.kc3Fid=w}}
FRNG.on.push("giveFace","qnFid")/* wrapped in their own closures (jstaff, jht) through frngCall */;window.FRNG=FRNG;window.frngCall=frngCall;
