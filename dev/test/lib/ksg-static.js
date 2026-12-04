/* dev/test/lib/ksg-static.js — KIT SIZE GUARD static part: a figure size TYPED outside KIT_SIZE (owner OD L2984-L2985: «Không có cho thợ tự làm một cái size nào cả»).
   Scans the CSS written in dev/build/*.js: every rule whose selector names a person-figure part (FIG_PARTS) and sets height / width (min- / max- too)
   to a typed length (px · vh · vw · svh · dvh · % · em · rem; 100% · 0 · auto · inherit · var(--…) · calc of var only are not sizes of their own).
   Also JS that writes a typed length straight into a figure element's style (….style.height="300px", style.cssText with a typed height on a figure part).
   jksize.js is the one size table: its CSS is GENERATED from KIT_SIZE (template literals ${…}) and is not a private size; a typed length in jksize.js
   outside a ${…} is still reported (the table must hold it). Row key = file|selector|prop|value (stable across line moves). */
const fs=require('fs'),path=require('path');
const FIG_PARTS=['kszfig','kszfs','kstg-fig','kpdfig','kfoc-fig','kbp-fig','kprev-fig','kpod-fig','kdpk-fig','kidfig2','kgfig','kscn-fig','kmerr-fig','ktrv-fig','klearn-fig','toilfig','kesf','kpfig','mefig','fig3','kfig','figimg','k3mpor'];
const RX_PART=new RegExp('[.#]('+FIG_PARTS.map(s=>s.replace(/-/g,'\\-')).join('|')+')(?![\\w-])');
const LEN=/(^|[^\w.$-])(\d*\.?\d+)(px|vh|vw|svh|dvh|lvh|%|em|rem)\b/g;
function typed(v){v=v.replace(/\$\{[^}]*\}/g,'K').replace(/var\(--[\w-]+(,[^)]*)?\)/g,'K');const out=[];let m;LEN.lastIndex=0;while((m=LEN.exec(v))){const n=+m[2],u=m[3];if(n===0)continue;if(u==='%'&&n===100)continue;out.push(m[2]+u)}return out}
function scan(dir,files){const rows=[];const L=(files||fs.readdirSync(dir).filter(f=>/^j.*\.js$/.test(f))).sort();
 for(const f of L){const s=fs.readFileSync(path.join(dir,f),'utf8');
  const re=/([^{}`"';]{1,400})\{([^{}]{1,1200})\}/g;let m;
  while((m=re.exec(s))){const sel=m[1].replace(/\/\*[\s\S]*?\*\//g,'').trim();if(!RX_PART.test(sel))continue;if(/[=()]|=>|\bfunction\b|\bif\b|\breturn\b/.test(sel.replace(/:(not|is|where|has)\([^)]*\)/g,'')))continue;/* code, not a CSS selector */
   const line=s.slice(0,m.index).split('\n').length;
   /* the TARGET (last compound of each selector of the list) must be the figure itself: a figure part, or a picture inside one; a name tag / pseudo / the frame around is not a figure size */
   if(!sel.split(',').some(one=>{const c=one.trim().split(/\s*[>+~]\s*|\s+/).pop()||'';if(/::?(after|before)/.test(c))return false;return RX_PART.test(c)||(/^(img|\.kesimg|\.kesfi|\.figimg)/.test(c)&&RX_PART.test(one))}))continue;
   for(const d of m[2].split(';')){const mm=/^\s*((?:min-|max-)?(?:height|width))\s*:\s*(.+?)\s*(!important)?\s*$/.exec(d);if(!mm)continue;const T=typed(mm[2]);if(!T.length)continue;
    rows.push({file:f,line,sel:sel.slice(-120),prop:mm[1],val:mm[2].slice(0,80),typed:T.join(' '),key:f+'|'+sel.replace(/\s+/g,' ').slice(-120)+'|'+mm[1]+'|'+mm[2].replace(/\s+/g,'')})}}
  /* JS: a typed length written into a figure element's style */
  const re2=/([\w$.\[\]"'()]*(?:fig|Fig)[\w$.\[\]"'()]*)\.style\.(height|maxHeight|minHeight|width|maxWidth|minWidth)\s*=\s*(["'`])(\d*\.?\d+(?:px|vh|vw|%|em|rem))\3/g;
  while((m=re2.exec(s))){const line=s.slice(0,m.index).split('\n').length;if(/^100%$|^0(px)?$/.test(m[4]))continue;rows.push({file:f,line,sel:m[1].slice(-80),prop:m[2],val:m[4],typed:m[4],key:f+'|js:'+m[1].slice(-80)+'|'+m[2]+'|'+m[4]})}}
 return rows}
module.exports={scan,FIG_PARTS};
if(require.main===module){const r=scan(process.argv[2]||'dev/build');r.forEach(x=>console.log(x.file+':'+x.line,x.prop,x.val,'  <',x.sel));console.log('KSG static: typed figure sizes',r.length)}
