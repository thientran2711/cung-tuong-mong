/* STORY-SPINE-B step 7 scan: every hồi of the 288 road chapters (premise .4 = ARC67[road], .5–.11 = ARC67["<road>_<n>"]) and the 3 story
   months: kind (SSK tag or ssAuto), ways, tier mapping (Nhẹ/Vừa/Nặng pools of the hồi's own ways), cost-only ways (law 3), enemy-move mark.
   usage: node dev/measure/ss-tag-scan.js [origin|road …] [--dump]   (built dev/index.html; out: per family table + totals; --dump = one line per hồi) */
const {chromium}=require('playwright');const path=require('path');
const args=process.argv.slice(2);const dump=args.includes('--dump');const only=args.filter(a=>!a.startsWith('--'));
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());
 p.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,160)));
 await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(800);
 await p.evaluate(()=>{try{document.querySelector('#slots button[data-new="1"]').click()}catch(e){}});await p.waitForTimeout(800);
 const R=await p.evaluate(()=>{const out=[];const ORIG=["tt","dtq","muoi","cn","nc","td","ch","thd","cnv"];
  const fams=[];for(const o of ORIG)for(const id of Object.keys(ARC67).filter(id=>ARC67[id].o===o))fams.push({o,road:id});
  const ids=f=>[f.road].concat(Object.keys(ROAD14[f.road]||{}).sort((a,b)=>a-b).map(n=>ROAD14[f.road][n]));
  for(const f of fams)for(const id of ids(f)){const a=ARC67[id];if(!a||!a.B)continue;const A={a:id,act:{},f:{},sc:0,used:[],hist:[]};
   for(const bid in a.B){const bb=a.B[bid];let O=[];try{O=(typeof bb.o==="function"?[]:bb.o||[])}catch(e){}
    const tg=ssTag(A,bid);let T={};try{T=ssTiers(A,bb,O)}catch(e){}
    const co=O.filter(o=>o&&o.c&&Object.values(o.c).some(v=>v<0)&&!(o.w&&Object.values(o.w).some(v=>v))&&!(o.sc>0)&&!o.e&&!o.wx&&!o.go&&!o.f).length;
    out.push({o:f.o,road:f.road,id,bid,h:typeof bb.h==="string"?bb.h:"",n:O.length,names:O.map(x=>x&&x.n),k:tg.k,w:tg.w,tag:tg.tag,em:tg.em?1:0,T:Object.fromEntries(Object.entries(T).map(([k,v])=>[k,v.length])),co,fn:typeof bb.o==="function"?1:0})}}
  return out});
 const sel=R.filter(r=>!only.length||only.includes(r.o)||only.includes(r.road));
 const by={};for(const r of sel){const k=r.road;const x=by[k]=by[k]||{o:r.o,ch:new Set(),hoi:0,tag:0,kinds:{},em:0,co:0,merge:0,fn:0};x.ch.add(r.id);x.hoi++;x.tag+=r.tag;x.kinds[r.k]=(x.kinds[r.k]||0)+1;x.em+=r.em;x.co+=r.co;x.fn+=r.fn;x.merge+=Object.values(r.T).filter(n=>n>1).length}
 console.log('road\torigin\tchapters\thồi\ttagged\tenemy!\tcost-only\tpooled tiers\tfn-opts\tkinds');
 let tot={ch:0,hoi:0,tag:0,co:0};for(const k in by){const x=by[k];tot.ch+=x.ch.size;tot.hoi+=x.hoi;tot.tag+=x.tag;tot.co+=x.co;console.log([k,x.o,x.ch.size,x.hoi,x.tag,x.em,x.co,x.merge,x.fn,JSON.stringify(x.kinds)].join('\t'))}
 console.log(`TOTAL roads ${Object.keys(by).length} · chapters ${tot.ch} · hồi ${tot.hoi} · tagged ${tot.tag} · cost-only ways ${tot.co}`);
 if(dump)for(const r of sel)console.log([r.id,r.bid,r.k+(r.tag?'':'?'),r.w.join(','),r.em?'!':'',r.h,'|',r.names.join(' / ')].join('\t'));
 await b.close()})().catch(e=>{console.error(e);process.exit(1)});
