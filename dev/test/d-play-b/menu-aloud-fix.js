/* D-PLAY-B B48 (law 11): HER OWN dialogue line READS THE MENU ALOUD — «Thức hầu đến sáng, nhờ bếp lo việc riêng hay dỗ khéo vài câu rồi lui, nô tỳ phải chọn…»:
   the side-line scene (jdlgsd, writer files dev/handover/content/dlg/*.md) ends on a «me» line that lists the choices and says she must choose; the
   choice cards say it right below, so it is the game talking through her mouth. Rule: a «me» line keeps no sentence that says she must choose
   (CH below); the line keeps its other sentences; a line left empty becomes a short silent beat, so the scene keeps its length (BAL.dlgs min).
   usage: node menu-aloud-fix.js [--write] [--list]   (scan-only exit 1 when a hit is left; jdlgsd.js and the .md rows get the SAME rewrite) */
const fs=require('fs'),path=require('path');const R=path.join(__dirname,'../../..');const DS=path.join(R,'dev/build/jdlgsd.js');const MD=path.join(R,'dev/handover/content/dlg');
const CH=/(phải|nên|cần|đành)\s+(nghĩ xem\s+(nên\s+)?)?chọn|chọn trong|chọn một (đường|lối|bên|cách)|chọn lấy|chọn đi|chọn ra sao|chọn thế nào/i;
/* + the sentence that lists the cards themselves: «A, B hay C, mỗi đường / mỗi cách / mỗi lối … / việc nào cũng …» */
const MENU=/\shay\s[^.!?…]*,\s*(mỗi (đường|cách|lối)|việc nào)/i;
const BEAT='Để {xung} nghĩ thêm một chút.';
const fix=(t,beat)=>{const S=t.match(/[^.!?…]+[.!?…]+[»”"]?|[^.!?…]+$/g)||[t];const keep=S.filter(x=>!CH.test(x)&&!MENU.test(x)).join('').trim();return keep||beat};
const hit=o=>o.dlg.lines.some(l=>l.who==='me'&&(CH.test(l.text)||MENU.test(l.text)));
/* the silent beat speaks with the scene's own self word: {xung} when her other lines use it, else the typed «ta» (dlgs_validate r1 F1) */
const tr=o=>{const xu=o.dlg.lines.some(l=>l.who==='me'&&/\{[Xx]ung\}/.test(l.text));const beat=xu?BEAT:BEAT.replace('{xung}','ta');for(const l of o.dlg.lines)if(l.who==='me'&&(CH.test(l.text)||MENU.test(l.text)))l.text=fix(l.text,beat);return o};
const W=process.argv.includes('--write'),LS=process.argv.includes('--list');let n=0,ids=new Set();const rep=[];
/* jdlgsd.js: one compact JSON row per line */
const ds=fs.readFileSync(DS,'utf8').split('\n').map(l=>{if(!l.startsWith('{"id"'))return l;const tail=l.endsWith(',')?',':'';let o;try{o=JSON.parse(tail?l.slice(0,-1):l)}catch(e){return l}
 if(!hit(o))return l;n++;ids.add(o.id);const before=o.dlg.lines.filter(x=>x.who==='me'&&(CH.test(x.text)||MENU.test(x.text))).map(x=>x.text);tr(o);rep.push([o.id,before.join(' / '),o.dlg.lines.filter(x=>x.who==='me').slice(-1)[0].text]);return JSON.stringify(o)+tail});
/* writer files: keep each row's own JSON style (spaced or compact) */
let nm=0;const mds={};for(const f of fs.readdirSync(MD).filter(f=>f.endsWith('.md'))){const p=path.join(MD,f);const L=fs.readFileSync(p,'utf8').split('\n');let ch=false;
 const out=L.map(l=>{if(!l.trimStart().startsWith('{'))return l;let o;try{o=JSON.parse(l)}catch(e){return l}if(!hit(o))return l;nm++;ch=true;tr(o);return /": /.test(l)?JSON.stringify(o).replace(/","/g,'", "').replace(/":"/g,'": "').replace(/":\{/g,'": {').replace(/":\[/g,'": [').replace(/\},\{/g,'}, {').replace(/"\],"/g,'"], "'):JSON.stringify(o)});
 if(ch)mds[p]=out.join('\n')}
console.log(JSON.stringify({scenes:n,mdRows:nm}));if(LS)rep.forEach(r=>console.log(r.join(' | ')));
if(W){fs.writeFileSync(DS,ds.join('\n'));for(const p in mds)fs.writeFileSync(p,mds[p])}
process.exit(!W&&n?1:0);
