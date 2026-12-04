/* dev/test/lib/kit-guide.js — the ONE test rule for words on a mini-game board during play (K-MG-GUIDE, B-KIT-PK-4 JOB 4, law 11).
   Canon: owner OD 20/11 ~05:10Z «no text in play» was OVERWRITTEN by OD 21/11 ~00:50Z «guiding words stay» (one kit guiding line kg82Guide) and
   MG-TAP-A (owner OD 30/11 ~02:15Z, j82 KG82_STEP / kgStepLine): «the step line IS the kit's ONE guiding line kg82Guide (KIT §13.7.2), never a second part».
   So a word painted on a board canvas is allowed exactly when the kit guiding line paints it (the call comes from kg82Guide); any other painted word
   still fails. Tests used to hard-code the guide lines of ONE board (Công) and failed every board that got its step line later (kim / vẽ / hoa …).
   API: SRC = in-page source defining window.__kitGuideNow() → true while kg82Guide is on the call stack (read inside a fillText / strokeText hook). */
const SRC=`window.__kitGuideNow=function(){try{return /\\bkg82Guide\\b/.test(new Error().stack||"")}catch(e){return false}};`;
module.exports={SRC};
/* Users (one rule, law 11): mg-craft, mg-noword-a, mg-noword-kit (canvas hooks), mg-visual B, mg-noword-b (in-page hook: the same stack test inline, + a [data-kgkeep="1"]
   button keeps its short word, OD 21/11 ~00:50Z mg-5s-clear). FAMILY SCAN: node dev/test/lib/kit-guide.js → every test that hooks canvas fillText to judge
   «words in play» and does not use this rule (exit 1 when any is left). */
if(require.main===module){const fs=require('fs'),path=require('path'),D=path.join(__dirname,'..');let bad=0;const rows=[];
 for(const f of fs.readdirSync(D).filter(f=>f.endsWith('.js')).sort()){const s=fs.readFileSync(path.join(D,f),'utf8');if(!/fillText/.test(s)||!/no (text|word) in|words? in play|NO TEXT in/i.test(s)||/no text over text/i.test(s))continue;/* overlap tests («no text over text») are not word bans */
  const uses=/lib\/kit-guide|kg82Guide\\b\/\.test\(new Error|\\bkg82Guide\\b/.test(s);rows.push([f,uses?'kit-guide rule':'OWN LIST']);if(!uses)bad++}
 rows.forEach(r=>console.log(r.join(' | ')));console.log(bad?`KIT-GUIDE SCAN FAIL · ${bad}`:`KIT-GUIDE SCAN PASS · ${rows.length} tests`);process.exit(bad?1:0)}
