/* E-TIER-B14d kỳ ngộ → law 2 NHẸ · VỪA (owner OD 27/11 ~00:46Z; C11 Q3): the two options of a choice encounter stop being «equal value within eqTol»;
   the lighter (Tốn = Σ costs × vw) is NHẸ, the other VỪA, and BOTH its Tốn and its Được (Σ gains × vw + sv) are r = tier[1]/tier[0] times the
   NHẸ's, within tierTol (BAL.kyngo.tier / tierTol). One rule, every encounter (law 11): the option order and every KIND stay the writer's (text = effect,
   laws 4/7); only amounts move: scalable costs (not khắc / «seen») and numeric gains are scaled on ONE option; an option with no scalable cost pays
   the rest in Sức (effort, the text-neutral cost). An option bought with a real piece's price (buy) is priced at runtime → not laddered (listed).
   usage: node solve.js <worktree> <out.json> <out.tsv>   (needs BAL.kyngo.tier / tierTol in jbalky.js) */
const fs=require('fs'),path=require('path');const R=process.argv[2];const BAL={};
new Function('BAL',fs.readFileSync(path.join(R,'dev/build/jbalky.js'),'utf8'))(BAL);new Function('BAL',fs.readFileSync(path.join(R,'dev/build/jbalkyc.js'),'utf8'))(BAL);
const B=BAL.kyngo,r=B.tier[1]/B.tier[0],tol=B.tierTol,FIXC=['kh','seen'];
const G=O=>{let v=0;for(const k in O.g||{})v+=O.g[k]*(k==='sucR'?B.sucRest:1)*(B.vw[k]||0);if(O.s)v+=B.sv[O.s]||0;return v};
const C=O=>{let v=0;for(const k in O.c||{})v+=O.c[k]*(B.vw[k]||0);return v};
const inBand=x=>x>=r/tol-1e-9&&x<=r*tol+1e-9;
const lohi=o=>{const c=o.map(C),g=o.map(G);return c[0]<c[1]||c[0]===c[1]&&g[0]<=g[1]?[0,1]:[1,0]};
function setC(O,t){/* O's costs to total t: scale the scalable keys, else add Sức */const c=Object.assign({},O.c||{});const f=FIXC.reduce((a,k)=>a+(c[k]||0)*(B.vw[k]||0),0);
 const sk=Object.keys(c).filter(k=>!FIXC.includes(k)&&(B.vw[k]||0)>0);const cur=C({c})-f;if(t-f<=0)return null;
 if(sk.length){const m=(t-f)/cur;for(const k of sk)c[k]=Math.max(1,Math.round(c[k]*m))}else{const s=Math.round((t-f)/B.vw.suc);if(s<1)return null;c.suc=s}return Object.assign({},O,{c})}
function setG(O,t){const g=Object.assign({},O.g||{});const f=O.s?(B.sv[O.s]||0):0;const nk=Object.keys(g).filter(k=>k!=='sucR'&&(B.vw[k]||0)>0);if(!nk.length||t-f<=0)return null;
 const cur=G({g})-(g.sucR?g.sucR*B.sucRest*(B.vw.sucR||0):0);const m=(t-f-(g.sucR?g.sucR*B.sucRest*(B.vw.sucR||0):0))/cur;for(const k of nk)g[k]=Math.max(1,Math.round(g[k]*m));return Object.assign({},O,{g})}
function solve(o){const [l,h]=lohi(o);const out=o.map(x=>JSON.parse(JSON.stringify(x)));
 const ok=()=>{const c=out.map(C),g=out.map(G);return c[h]>0&&c[l]>0&&inBand(c[h]/c[l])&&g[l]>0&&inBand(g[h]/g[l])};if(ok())return{o:out,how:'kept'};
 const how=[];
 {const c=out.map(C);if(!(c[l]>0&&inBand(c[h]/c[l]))){const a=setC(out[h],r*c[l]),b=setC(out[l],c[h]/r);
   const pick=[a&&[h,a],b&&[l,b]].filter(Boolean).filter(([i,x])=>{const cc=out.map((y,j)=>C(j===i?x:y));return inBand(cc[h]/cc[l])})[0];if(!pick)return{o:null,how:'cost unsolved'};out[pick[0]]=pick[1];how.push('cost '+(pick[0]===h?'VỪA':'NHẸ'))}}
 {const g=out.map(G);if(!(g[l]>0&&inBand(g[h]/g[l]))){const a=setG(out[h],r*g[l]),b=setG(out[l],g[h]/r);
   const pick=[a&&[h,a],b&&[l,b]].filter(Boolean).filter(([i,x])=>{const gg=out.map((y,j)=>G(j===i?x:y));return inBand(gg[h]/gg[l])})[0];if(!pick)return{o:null,how:'gain unsolved'};out[pick[0]]=pick[1];how.push('gain '+(pick[0]===h?'VỪA':'NHẸ'))}}
 return ok()?{o:out,how:how.join(' + ')}:{o:null,how:'band after rounding'}}
const res={},tsv=['id\tlo\tTốn before\tTốn after\tĐược before\tĐược after\thow'];let n=0,bad=[];
for(const id in B.E){const E=B.E[id];if(!E.o)continue;if(E.o.some(x=>x.buy)){tsv.push([id,'','','','','','buy: runtime price, not laddered'].join('\t'));continue}n++;
 const s=solve(E.o);if(!s.o){bad.push(id+' '+s.how);continue}res[id]=s.o;const [l]=lohi(E.o);
 tsv.push([id,'opt'+(l+1),E.o.map(C).map(x=>x.toFixed(1)).join('/'),s.o.map(C).map(x=>x.toFixed(1)).join('/'),E.o.map(G).map(x=>x.toFixed(1)).join('/'),s.o.map(G).map(x=>x.toFixed(1)).join('/'),s.how].join('\t'))}
fs.writeFileSync(process.argv[3],JSON.stringify(res));fs.writeFileSync(process.argv[4],tsv.join('\n')+'\n');
console.log('choices',n,'solved',Object.keys(res).length,'bad',bad.length,bad.slice(0,20).join(' | '))
