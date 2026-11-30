/* chance-word-scan (E2-ODDS-WORD, OD L221/L228 + law 7): two scales, never mixed.
   OWN odds (the act's own success / failure) read word() (7 bands, BAL.odds.cut); SIDE chances stay on chanceW (Rất thấp…Rất cao).
   This scan fails when a site listed in OWN prints its odds through chanceW instead of word(), and counts the chanceW sites left.
   usage: node dev/test/chance-word-scan.js [--table] → exit 1 on any hit */
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'../build');let bad=0,total=0;
const OWN=[['j4.js',/thắng: \$\{word\(55\)\}/,/thắng: \$\{chanceW\(/],['j2.js',/tội khi quân\): \$\{word\(/,/tội khi quân\): \$\{chanceW\(/]];
for(const [f,good,badRe] of OWN){const s=fs.readFileSync(path.join(dir,f),'utf8');
 if(!good.test(s)){console.log('FAIL own-odds site not on word():',f,good);bad++}if(badRe.test(s)){console.log('FAIL own-odds site on chanceW:',f);bad++}}
for(const f of fs.readdirSync(dir).filter(f=>/^j.*\.js$/.test(f)))for(const l of fs.readFileSync(path.join(dir,f),'utf8').split('\n')){if(/^\s*(\/\*|\/\/|\*)/.test(l))continue;total+=(l.match(/chanceW\(/g)||[]).length}
console.log('chanceW (side-chance) call sites left:',total);process.exit(bad?1:0)
