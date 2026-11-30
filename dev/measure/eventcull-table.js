/* EVENT-CULL runtime table: node dev/measure/eventcull-table.js <run.json>… [--tsv out.tsv]
   Groups every recorded tap (dev/measure/eventcull-run.js) by card family (pid prefix, else title with names / numbers stripped) and prints:
   cards/day, taps, real-change rate, «shown before» rate (the button names Tốn / Được / Mất / Thành / Bại), «named after» rate (the result card /
   toast / log line names the change: a number, an arrow, the stat or the person), and the families where taps changed NOTHING real. */
const fs=require('fs');const A=process.argv.slice(2);const ti=A.indexOf('--tsv');const TSV=ti>=0?A[ti+1]:null;const FILES=A.filter((x,i)=>ti<0||(i!==ti&&i!==ti+1));
const NAMES=["Sủng","Danh","Bạc","Sức","Tai mắt","Thái hậu","Hoàng hậu","Sắc","Tài","Tâm cơ","Đức","thiện cảm","oán","ghen","chứng","Rương","tình ý","trung thành"];
const SHOWN=/(Tốn|Được|Mất|Thành|Bại|Kèm|TỐN|ĐƯỢC|MẤT|THÀNH|BẠI)\s*\S/;const NOSHOW=/^(?:\s*Ghi chú)?\s*(chọn rồi xem kết quả ở bước sau|không được mất gì)?\s*$/;
const DECL=/^(thôi|từ chối|không (nhận|dự|giúp|đi)|để sau|im lặng|bỏ qua|mặc kệ|lánh|đi một mình|về |ngủ)/i;
const TASTE=/(^màu |màu (hồng|xanh|đỏ|trắng|vàng|ngà|tím|lam|biếc|trầm|tươi|nhạt|thiên thanh)|^chọn (màu|cây trâm|chiếc trâm|bộ áo|tấm vải|tấm lụa|cuộn|kiểu|mẫu|hoa|lụa|vải|trâm)|^phối (màu|hồng|đồ|áo)|ba màu|cho đúng (màu|sắc)|cho hợp màu|đậm xanh|kiểu (áo|tóc))/i;
const fam=r=>{if(r.pid){const m=r.pid.match(/^([a-z0-9]+)(?::(.*))?$/i);return m?(m[2]?m[1]+":"+m[2]:m[1]):r.pid}return "t:"+r.t.replace(/[0-9]+/g,"#").replace(/·.*$/,"").trim().slice(0,40)};
const F={};let days=0,cards=0,lives=0;
for(const f of FILES){const o=JSON.parse(fs.readFileSync(f,'utf8'));for(const L of o.lives){const d=L.d1-L.d0;if(d<=0)continue;lives++;days+=d;cards+=L.cards;
 for(const r of L.taps){const k=fam(r);const g=F[k]=F[k]||{k,t:r.t,taps:0,real:0,shown:0,named:0,useless:0,decl:0,nav:0,taste:0,ex:[],opts:new Set()};g.taps++;
  const op=r.opts[r.i]||["","","",0,0,"",0];const dk=Object.keys(r.diff||{}).filter(x=>x!=="T.used"&&x!=="S.invk"||x==="S.invk"&&!(r.diff["S.inv"]));
  const real=dk.length>0;const btn=(op[2]||op[1]||"").replace(op[0],"");const shown=SHOWN.test(btn)&&!NOSHOW.test(op[1]);
  const after=[...(r.res||[]),r.toast||"",r.kres||"",...(r.logs||[])].join(" ");
  const people=dk.map(x=>x.split(".")[1]).filter(Boolean);const named=/→|[+\-−]\s?\d|\d+\s*(lượng|phần)/.test(after)||NAMES.some(n=>after.includes(n))||people.some(n=>n.length>2&&after.includes(n.replace(/^HH /,"")));
  if(real)g.real++;if(shown)g.shown++;if(real&&named)g.named++;if(op[3])g.nav++;const dc=DECL.test(op[0]);if(dc)g.decl++;if(!real&&!op[3]&&!dc){g.useless++;if(g.ex.length<3)g.ex.push(op[0]+" ⟨"+(btn.slice(0,80))+"⟩")}
  if(r.opts.filter(x=>TASTE.test(x[0])).length>=2)g.taste++;for(const x of r.opts)g.opts.add(x[0].slice(0,40))}}}
const rows=Object.values(F).sort((a,b)=>b.taps-a.taps);
const pc=(a,b)=>b?Math.round(100*a/b)+"%":"–";
console.log(`lives ${lives} · days ${days} · cards shown ${cards} · cards/day ${(cards/Math.max(1,days)).toFixed(2)} · taps ${rows.reduce((a,g)=>a+g.taps,0)}`);
console.log("| family | title | taps | real | shown before | named after (of real) | taps with NO real change (not Thôi/nav) | taste picks | example useless |");
console.log("|---|---|---|---|---|---|---|---|---|");
for(const g of rows)console.log(`| ${g.k.slice(0,36)} | ${g.t.slice(0,40)} | ${g.taps} | ${pc(g.real,g.taps)} | ${pc(g.shown,g.taps)} | ${pc(g.named,g.real)} | ${g.useless} | ${g.taste||""} | ${g.ex.join(" / ").slice(0,160)} |`);
if(TSV)fs.writeFileSync(TSV,["family\ttitle\ttaps\treal\tshown\tnamed\tuseless\ttaste\topts"].concat(rows.map(g=>[g.k,g.t,g.taps,g.real,g.shown,g.named,g.useless,g.taste,[...g.opts].join(" ; ")].join("\t"))).join("\n"));
