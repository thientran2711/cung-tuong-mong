/* sn-write.js — build one shard dev/build/sn/<src>.js from a TSV (<full line>\t<short name> per line; UTF-8). usage: node dev/test/sn-write.js <src-file e.g. jrd_ch.js> <tsv>
   Merges with the existing shard (new lines win), sorted, one entry per line, so parts never hand-edit JSON. The full line must be the source text (the scan --list output). */
const fs=require('fs'),path=require('path');const [,,src,tsv]=process.argv;if(!src||!tsv){console.log('usage: node dev/test/sn-write.js <src.js> <tsv>');process.exit(2)}
const D=path.join(__dirname,'..','build','sn');fs.mkdirSync(D,{recursive:true});const out=path.join(D,src);let o={};
try{const m=/SNADD\((\{[\s\S]*\})\)\s*;?\s*$/.exec(fs.readFileSync(out,'utf8'));if(m)o=JSON.parse(m[1])}catch(e){}
let n=0;for(const l of fs.readFileSync(tsv,'utf8').split('\n')){const i=l.indexOf('\t');if(i<1)continue;const k=l.slice(0,i),v=l.slice(i+1).trim();if(!v)continue;o[k]=v;n++}
const ks=Object.keys(o).sort();fs.writeFileSync(out,'/* sn shard '+src+' (E2-EVENT-SHORT-NAMES) */\nSNADD({\n'+ks.map(k=>JSON.stringify(k)+':'+JSON.stringify(o[k])).join(',\n')+'\n});\n');console.log(out,'entries',ks.length,'(+'+n+')');
