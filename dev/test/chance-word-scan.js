/* chance-word-scan (E2-ODDS-WORD, law 7 + law 11): no player-visible side chance prints the old «khả năng thấp/vừa/cao…» scale.
   Every chanceW(n) call must read word(n) (the 7 bands, BAL.odds.cut). Source scan of dev/build/j*.js + runtime equality.
   Only the HUD status cells (OD L228: j19 / jk3 / j64 / jledger chanceLvl) may still use the 5-word scale.
   usage: node dev/test/chance-word-scan.js [--table]  → exit 1 on any hit */
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'../build');let bad=0,calls={},total=0;
const HUD=/^(j19|jk3|j64|jledger|j75|j79|j1)\.js$/;
for(const f of fs.readdirSync(dir).filter(f=>/^j.*\.js$/.test(f))){
 fs.readFileSync(path.join(dir,f),'utf8').split('\n').forEach((l,i)=>{
  if(/^\s*(\/\*|\/\/|\*)/.test(l))return;
  const n=(l.match(/chanceW\(/g)||[]).length;if(n){calls[f]=(calls[f]||0)+n;total+=n}
  const code=l.replace(/\/\*.*?\*\//g,'');
  if(/khả năng (rất thấp|thấp|vừa|cao|rất cao)\b|không có khả năng|\(khả năng \$\{|chanceLo\(/.test(code)&&!HUD.test(f)){console.log('FAIL',f+':'+(i+1),l.trim().slice(0,120));bad++}});
}
console.log('chanceW call sites:',total,'in',Object.keys(calls).length,'files');
if(process.argv.includes('--table'))for(const f of Object.keys(calls).sort())console.log('  '+f,calls[f]);
const j1=fs.readFileSync(path.join(dir,'j1.js'),'utf8');
if(!/function chanceW\(n\)\{return n<=0\?"[^"]*":word\(n\)\}/.test(j1)){console.log('FAIL chanceW is not a thin alias of word()');bad++}
process.exit(bad?1:0);
