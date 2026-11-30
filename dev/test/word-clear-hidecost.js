/* WORD-CLEAR (c): door faces on person cards that hide a member cost (Sức / Bạc / Danh / Đức) — report only. usage: node dev/test/word-clear-hidecost.js [index.html] */
const {chromium}=require('./lib/dlgs-off').pw('off');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:755,height:1000}})).newPage();
 await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());await p.goto('"file://"+require("path").resolve(process.argv[2]||require("path").join(__dirname,"..","index.html"))');
 for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 const all={};
 for(let boot=0;boot<4;boot++){
 await p.evaluate(()=>{window.__bot=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;start();quiet=false});
 for(let k=0;k<12;k++){const n=await p.evaluate(()=>{const M=document.getElementById('modal');if(M.hidden||!Q.length)return 0;const B=[...M.querySelectorAll('button')].filter(b=>/Nhận thân phận|Vào cung ngay|Tiếp|Đóng|Thôi|Được/.test(b.textContent));if(B[0]){B[0].click();return 1}return 2});if(!n)break;await sleep(700)}
 const R=await p.evaluate(()=>{Q.length=0;try{covSaw=()=>["x"]}catch(e){}S.bac=2000;const out={};let PL=[];try{PL=(places()||[]).map(x=>x.k)}catch(e){}
  for(const pl of ["home"].concat(PL)){try{goTo(pl)}catch(e){continue}try{render()}catch(e){}const P=curPeople()||[];
   for(let i=0;i<P.length;i++){popIdx=i;let A=[];try{A=talkOpts(P[i])}catch(e){continue}
    for(const d of A){if(!d||!d.door)continue;let face="";try{face=(optLine(d)||"")+" "+(d.x||"")}catch(e){face=d.x||""}face=face.replace(/<[^>]+>/g," ");
     const M=d.m||[];const hid=new Set();for(const m of M){const c=Object.assign({},m.c||{});if(m.w&&m.w.bac<0)c.bac=m.w.bac;
      if(c.suc<0&&!/Sức/.test(face))hid.add("Sức");if(c.bac<0&&!/[Bb]ạc/.test(face))hid.add("Bạc");if((c.danh<0)&&!/Danh/.test(face))hid.add("Danh");if(c.duc<0&&!/Đức/.test(face))hid.add("Đức")}
     const key=d.door+" «"+d.n.replace(/ [^ ]+$/,"…")+"» mode "+ONE.mode(d.door)+" kind "+P[i].kind;if(hid.size){out[key]=out[key]||{hid:[],mem:M.map(m=>m.n).slice(0,4)};for(const h of hid)if(!out[key].hid.includes(h))out[key].hid.push(h)}}}}
  popIdx=null;return out});Object.assign(all,R)}
 for(const k in all)console.log(k,"| hides:",all[k].hid.join(","),"| members:",all[k].mem.join(" · "));await b.close()})();
