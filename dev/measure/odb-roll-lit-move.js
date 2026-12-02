/* F-ODB-SWEEP (ONE CORE OD:L1267, law 4): the hidden typed roll(<n>) / roll(<n>*expr) family → BAL.odb.<module>.<site>.
   Extends one-core-odb-move.js (which moved od(N…) / roll(N±…)) to the bare literal: roll(30) → roll(BAL.odb.j8.rlInspect),
   roll(35*mindW(…)) → roll(BAL.odb.j8.rmPunish*mindW(…)). Keys: rl<Site> (bare literal, the one-core-jkc-move.js style) /
   rm<Site> (literal × factor); site = enclosing function / option key / act id; _2, _3 … for the next ones. Every site gets its
   OWN key (no sharing by call text: two roll(30) in one file are two different odds). roll(100*…) stays (a fraction → percent,
   not an odds base). Inside a function body only (runs after BAL exists); load-time sites are listed, not moved.
   Only the Object.assign(BAL,{odb:{…}}) table inside jbal2.js is rewritten (the rest of jbal2.js is kept). Values unchanged.
   usage: node dev/measure/odb-roll-lit-move.js [--dry] [f1.js,f2.js,…]  (default: every dev/build/j*.js but all.js + kit samples)
   prints one line per site: file:line key value kind context  → the report table */
const fs=require('fs');const acorn=(()=>{try{return require('acorn')}catch(e){return require('/opt/node-tools/node_modules/acorn')}})();
const DRY=process.argv.includes('--dry');const arg=process.argv.slice(2).filter(a=>a!=='--dry')[0];
const SKIP=/^(all|jkitpage|jksize|jcui|jkpick)\.js$/;
const files=arg?arg.split(','):fs.readdirSync('dev/build').filter(f=>/^j.*\.js$/.test(f)&&!SKIP.test(f)).sort();
const J='dev/build/jbal2.js';let jsrc=fs.readFileSync(J,'utf8');
const MK='/* ---- review/one-core-jkc-2: BAL.odb (one-core-odb-move.js) ---- */';
const A0='Object.assign(BAL,{odb:{\n',A1='\n}});';const i0=jsrc.indexOf(A0,jsrc.indexOf(MK)),i1=jsrc.indexOf(A1,i0);
if(jsrc.indexOf(MK)<0||i0<0||i1<0)throw new Error('odb table not found');
const cur=Function('const BAL={};'+jsrc.slice(i0,i1+A1.length)+';return BAL.odb')();
function nameOf(stack){for(let i=stack.length-1;i>=0;i--){const n=stack[i];
  if(n.type==='FunctionDeclaration'&&n.id)return n.id.name;
  if(n.type==='Property'&&n.key)return n.key.name||String(n.key.value);
  if(n.type==='VariableDeclarator'&&n.id&&n.id.name)return n.id.name;
  if(n.type==='AssignmentExpression'&&n.left.type==='MemberExpression'&&n.left.property)return n.left.property.name||String(n.left.property.value);
  if(n.type==='CallExpression'&&n.arguments[0]&&n.arguments[0].type==='Literal'&&typeof n.arguments[0].value==='string'&&/^[\w$]{2,24}$/.test(n.arguments[0].value)&&stack.slice(i+1).some(x=>/Function/.test(x.type)))return n.arguments[0].value}
 return 'top'}
let tot=0,leftAll=[];const rows=[];
for(const f of files){const mod=f.replace(/\.js$/,'');const src=fs.readFileSync('dev/build/'+f,'utf8');const ast=acorn.parse(src,{ecmaVersion:'latest'});
 const keys=cur[mod]||{};const used={};for(const k in keys){const m=k.match(/^(.*?)(?:_(\d+))?$/);used[m[1]]=Math.max(used[m[1]]||1,+(m[2]||1))}
 const edits=[];const line=p=>src.slice(0,p).split('\n').length;
 (function walk(n,stack){if(!n||typeof n.type!=='string')return;const inFn=stack.some(x=>/Function/.test(x.type));stack.push(n);
  if(n.type==='CallExpression'&&n.callee.type==='Identifier'&&n.callee.name==='roll'&&n.arguments.length===1){
   const a0=n.arguments[0];let lit=null,kind=null;
   if(a0.type==='Literal'&&typeof a0.value==='number'){lit=a0;kind='rl'}
   else if(a0.type==='BinaryExpression'&&a0.operator==='*'&&a0.left.type==='Literal'&&typeof a0.left.value==='number'&&a0.left.value!==100){lit=a0.left;kind='rm'}
   if(lit){const ctx=src.slice(Math.max(0,n.start-70),Math.min(src.length,n.end+40)).replace(/\s+/g,' ');
    if(!inFn){leftAll.push(f+':'+line(n.start)+' '+ctx)}else{
     let base=nameOf(stack.slice(0,-1)).replace(/[^\w$]/g,'_');base=kind+base.replace(/^./,c=>c.toUpperCase());used[base]=(used[base]||0)+1;const key=used[base]>1?base+'_'+used[base]:base;
     if(keys[key]!==undefined)throw new Error(f+' clash '+key);keys[key]=lit.value;edits.push([lit.start,lit.end,`BAL.odb.${mod}.${key}`]);
     rows.push([f+':'+line(n.start),`BAL.odb.${mod}.${key}`,lit.value,ctx])}}}
  for(const k in n){if(k==='type'||k==='start'||k==='end')continue;const c=n[k];if(Array.isArray(c))c.forEach(x=>walk(x,stack));else if(c&&typeof c.type==='string')walk(c,stack)}
  stack.pop()})(ast,[]);
 if(edits.length)cur[mod]=keys;
 let out=src;for(const [a,b,r] of edits.sort((x,y)=>y[0]-x[0]))out=out.slice(0,a)+r+out.slice(b);
 if(edits.length&&!DRY){acorn.parse(out,{ecmaVersion:'latest'});fs.writeFileSync('dev/build/'+f,out)}tot+=edits.length}
for(const r of rows)console.log(r.join('\t'));
for(const l of leftAll)console.log('LEFT(load time)\t'+l);
const body=Object.keys(cur).sort().map(m=>' '+m+':{'+Object.entries(cur[m]).map(([k,v])=>k+':'+JSON.stringify(v)).join(',')+'}').join(',\n');
if(!DRY){jsrc=fs.readFileSync(J,'utf8');/* jbal2.js itself may have been rewritten above */const j0=jsrc.indexOf(A0,jsrc.indexOf(MK)),j1=jsrc.indexOf(A1,j0);
 jsrc=jsrc.slice(0,j0)+A0+body+jsrc.slice(j1);fs.writeFileSync(J,jsrc)}
console.error('total moved',tot,'left',leftAll.length);
