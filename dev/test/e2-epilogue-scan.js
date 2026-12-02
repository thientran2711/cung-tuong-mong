/* E2-EPILOGUE-FIX family scan (owner-bug «Được ban hôn» epilogue contradicts the end; LAW 11).
   For EVERY end head the game can call (the leave-palace.test.js site table + every kind × partner-state × class) draw the «Về sau»
   passage 250× and flag every line that contradicts the end's OWN facts:
     married kinds (hon/thiep/tron/kc-hon/kc-thiep) ↔ «không lấy ai» / «bà mối» / «lấy một người thợ» / «ở vậy» (single-road lines)
     tu / day (nun / teacher) ↔ any marriage line · vuong / hoa (queen / hòa thân) ↔ single-road lines
     single kinds (que/dan/duoi/other/tron1/phu) ↔ his lines ({m} placeholder «người ấy», «nạp thêm», «ngươi về làm vợ»)
     inside-the-palace / death heads ↔ any «Về sau» at all
     any kind ↔ «con cháu quây quần» with no child, unfilled {…}
   usage: node dev/test/e2-epilogue-scan.js [index.html]  → exit 1 on any contradiction */
const {chromium}=require('./lib/dlgs-off').pw('off');const path=require('path');
const HTML=path.resolve(process.argv[2]||path.join(__dirname,'../../index.html'));
const RULE={
 married:/không lấy ai|bà mối|lấy một người thợ|ở vậy|không lấy chồng|cô giáo trong cung/,
 nun:/bà mối|lấy chồng|lấy một người|nạp thêm|kiệu hoa|làm vợ|làm thiếp/,
 day:/bà mối|lấy một người|nạp thêm|kiệu hoa|làm vợ|làm thiếp/,
 queen:/không lấy ai|bà mối|lấy một người thợ|ở vậy|không lấy chồng|cô giáo trong cung/,
 single:/người ấy|nạp thêm|làm vợ|làm thiếp|kiệu hoa|chính thất|vương phi|hậu viện/,
 /* RV-E2-81: per-kind married lines */
 tron:/Phủ ấy|nhà chồng|họ hàng|phu nhân|làm dâu|làm chủ|chính thất|trắc thất/,
 thiep:/phu nhân|làm chủ|họ hàng gọi|nhà chồng/,
 any:/\{[a-z]+\}|undefined|NaN|\[object/};
const KMAP={hon:"married",thiep:"married",tron:"married",hoa:"queen",vuong:"queen",tu:"nun",day:"day",phu:"single",que:"single",dan:"single",duoi:"single",other:"single",tron1:"single"};
const T=[
 ["Xuất gia","Xuất gia"],["Được Vương gia che chở","Vương gia che chở"],["Ma ma","Làm ma ma đến già"],["Xuất cung","Xuất cung tuổi 30"],
 ["Xuất giá","Được ban gả cho Tham tướng cấm quân họ Lục"],["Bị đuổi khỏi cung","Bị đuổi khỏi cung vì tư tình"],
 ["Được ban hôn","Được Thái hậu ban hôn cho {t}"],["Được ban hôn","Được Thái hậu ban hôn cho Thân vương Dụ"],["Được ban hôn","Được Hoàng thượng ban hôn cho Tham tướng cấm quân họ Lục"],
 ["Được ban hôn","Được ban hôn cho {m}"],["Được ban hôn","Được ban hôn"],["Được ban hôn","Được Chủ nhân ban hôn cho một người lạ"],["Xuất giá","Xuất giá"],
 ["Vào vương phủ","Làm thiếp của {m}"],["Vào vương phủ","Vào vương phủ"],["Thành thân","Xuất cung thành thân với {t}"],["Thành thân","Thành thân"],
 ["Cao chạy xa bay","Giả chết, rời cung cùng {t}"],["Cao chạy xa bay","Trốn khỏi cung cùng {t}"],["Trốn khỏi cung","Trốn khỏi cung"],
 ["Nữ vương Cao Ly","Về cố quốc lên ngôi nữ vương"],["Dâng biểu xuất gia","Xuất gia"],["Xuất cung về quê","Xuất cung về quê"],["Phế làm thứ dân","Phế làm thứ dân, xuất cung"],
 ["Thái phi","Thái phi theo con ra phủ"],
 /* inside the palace / death: must carry NO «Về sau» */
 ["Lãnh cung","Phát điên trong lãnh cung",1],["Lãnh cung","Tuổi xuân qua đi",1],["Thái phi","Thành Thái phi",1],["Hoàng thái hậu","Lên ngôi Thái hậu",1],
 ["Hồng nhan bạc mệnh","Khó sinh",1],["Ban chết","Ban chết vì mưu hại Hoàng hậu",1],["Tuẫn táng","Tuẫn táng theo tiên đế",1],["Một đời an nhiên","Một đời an nhiên trong cung",1],["Tân đế đăng cơ","Tân đế đón vào hậu cung mới",1]];
const KC=[["Chính thất hầu phủ","hon"],["Gả xa","hon"],["Làm thiếp nhà quyền quý","thiep"],["Vợ quan thanh liêm","hon"],["Nữ phu tử","day"],["Xuất gia","tu"],["Vợ Trạng nguyên","hon"],["Hòa thân thay công chúa","hoa"]];
const N=+process.env.N||250;
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1180,height:820},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto('file://'+HTML,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(1500);
 await p.evaluate(async()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;quiet=true;start();quiet=false;
  await new Promise(r=>{let n=0;const t=()=>{if((typeof S!=='undefined'&&S&&S.origin)||++n>150)r();else setTimeout(t,100)};t()});if(S.kc)S.kc.inPal=1;if(typeof menInit==='function')menInit()});
 const out=await p.evaluate(({T,KC,RULE,KMAP,N})=>{const snap=JSON.stringify(ser());const R={rows:[],bad:[],n:0};
  const re={};for(const k in RULE)re[k]=new RegExp(RULE[k]);
  const chk=(site,k,e,kids)=>{const rule=KMAP[k];const t=e.txt;R.n++;
   if(rule&&re[rule].test(t))R.bad.push({site,k,why:rule,line:t.match(re[rule])[0],ctx:t.slice(0,400)});
   if((k==='tron'||k==='thiep')&&re[k].test(t))R.bad.push({site,k,why:k+' line',line:t.match(re[k])[0],ctx:t.slice(0,400)});
   if(re.any.test(t))R.bad.push({site,k,why:"any",line:t.match(re.any)[0],ctx:t.slice(0,300)});
   if(/con cháu quây quần/.test(t)&&!kids)R.bad.push({site,k,why:"no child but «con cháu»",ctx:t.slice(0,300)});
   if(e.m&&!new RegExp(e.m.split(" ").slice(-2).join(" ")).test(t)&&rule==="married"&&k!=="tron"&&0)R.bad.push({site,k,why:"partner unnamed",ctx:t.slice(0,200)})};
  const reset=()=>{deser(JSON.parse(snap));Q.length=0;S.dead=false;S.lvEp=null;if(S.kc)S.kc.inPal=1};
  /* A. every end head (site table), real over() path, partner states: real man in S.men / named groom / nobody */
  for(const [h,f,stay] of T){
   for(let i=0;i<N;i++){reset();const m=(S.men||[]).find(x=>x.rw==="vương gia"),th=(S.men||[]).find(x=>x.rw==="thị vệ");
    const fate=f.replace("{m}",m.name).replace("{t}",th.name),t=`${S.name} ${fate}.`;
    if(i%3===1&&S.men.length)S.men.forEach(x=>{if(x&&x.net)x.net=[]});/* his nết unknown → cls «none» */
    let e=null;if(stay){over(h,t,fate,true);e=S.lvEp}else{e=lpvEpiFor(h,t,fate,true)}
    if(stay){if(e){R.bad.push({site:h+" · "+f,k:e.k,why:"inside-palace/death head got a «Về sau»",ctx:e.txt.slice(0,200)});break}continue}
    if(!e)continue;chk(h+" · "+f,e.k,e,e.kids)}}
  /* B. every kind × partner state (none / real man of every class / nobody-found) at the picker */
  const NETS={chung:["Ân cần","Trọng nghĩa","An phận"],datinh:["Nhiều chuyện","Xảo quyệt","Ham vui"],quyen:["Kín đáo","Ham lợi","Tham vọng"],bao:["Nóng nảy","Thù dai","Thực tế"],lanh:["Lạnh lùng","Thanh liêm","Ham học"],none:[]};
  for(const k of Object.keys(KMAP))for(const c in NETS)for(let i=0;i<Math.ceil(N/5);i++){reset();S.age=[17,26,38,50][i%4];
   if(k==="hoa"||k==="day")continue;/* Trả thẻ bài only: scanned in C */
   const m=["tron","hon","thiep"].includes(k)?{name:"Vương gia Thử "+c,sex:"m",kind:"man",net:NETS[c]}:null;
   lpvNext(k,m);const e=lpvEpiFor("Thử","Thử.","Thử",true);if(!e){R.bad.push({site:"kind "+k,k,why:"no ep"});break}chk(`kind ${k} / ${c}`,k,e,e.kids)}
  /* C. Trả thẻ bài road */
  for(const [h,k] of KC)for(let i=0;i<N;i++){reset();if(S.kc){S.kc.inPal=0;S.kc.lv=1;S.kc.trv=1}else S.kc={inPal:0,lv:1,trv:1};
   const m=h==="Vợ Trạng nguyên"?null:{n:"Thử Lang",name:"Thử Lang",sex:"m"};
   lpvNext(k,m);const e=lpvEpiFor(h,`${S.name} ${h}.`,h,true);if(!e)continue;chk("kc "+h,e.k,e,e.kids)}
  deser(JSON.parse(snap));Q.length=0;return R},{T,KC,RULE:Object.fromEntries(Object.entries(RULE).map(([k,v])=>[k,v.source])),KMAP,N});
 const uniq={};for(const x of out.bad){const key=x.site+"|"+x.why+"|"+x.line;uniq[key]=uniq[key]||{...x,count:0};uniq[key].count++}
 console.log(`drawn ${out.n} passages; contradictions ${out.bad.length} (${Object.keys(uniq).length} distinct)`);
 for(const x of Object.values(uniq))console.log('FLAG',x.site,'|',x.k,'|',x.why,'|',x.line||'','| x'+x.count,'\n     ',x.ctx);
 if(errs.length)console.log('page errors',errs);await b.close();process.exit(out.bad.length||errs.length?1:0)})();
