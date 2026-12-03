/* dev/test/lib/s-ambient.js — ONE list of the AMBIENT fields of S for every «nothing changed / nothing spent» check of the mini-game family
   (KIT-MG-BACK, law 11: mg-back, mghelp-back, mg-craft, mg-ready-guide each kept its own hand list and each failed on a different ambient field).
   An ambient field is written by the living world on its own timers or as a cache on READ, while no khắc passes and nothing is paid:
     pcx            palace chatter no-repeat memory (j-chatter timer)
     log logs logSeq  log lines / dialog counter
     stat emp where roster tb knw visit   the Emperor's walk, who is where, visitors (world timers)
     emoSeen        emotion lines already shown
     __mkAt __mkL   jmoodknow sync stamp + last read seal: jfeel clears __mkAt («re-sum the seal on the next read»), the mk step re-stamps it with the SAME mkNow()
     hall           jnhv: the part of a hall she stands in, a memo per kpmStamp() made by hall() on a read (curPeople / placeOf)
     ag             jagent: the NPC agents' own day ticks (B-KIT-D-5, mg-back check 6 iPad flake)
     nsM hrec       jnsieve: news-sieve month count + heard records (world clock)
     adHap          jagharm: per-buổi happenings cache {b,L}, filled lazily by a render
   Real state (Sức, bạc, khắc via `used`, items, people, S.mg …) is NOT here: a change there is still a FAIL.
   API: AMB (array) · SRC = in-page source that defines window.__sjAmb(extraKeys) → JSON of S without the ambient keys (+ extra) ·
        install(page) = addInitScript + evaluate (now and after every navigation) · liftCovers(page) = the start-of-life covers a player waits out / taps away:
        the first-run download screen #kload (jload: a fresh localStorage is a first run; removed, as n22-endcard-fit does) and the day title card #kdaytc
        (j79 kitDayTitleShow, z 12000, closes on a tap or after KIT_DAYT.ms: tapped). A test that taps / reads «on top» right after boot must lift them. */
const AMB=['pcx','log','logs','logSeq','stat','emp','where','roster','tb','knw','visit','emoSeen','__mkAt','__mkL','hall','ag','nsM','hrec','adHap'];
const SRC=`window.__SAMB=${JSON.stringify(AMB)};window.__sjAmb=function(extra){const o=Object.assign({},S);window.__SAMB.concat(extra||[]).forEach(k=>delete o[k]);return JSON.stringify(o)};`;
async function install(p){await p.addInitScript(SRC);await p.evaluate(SRC).catch(()=>{})}
async function liftCovers(p){await p.evaluate(()=>{const kill=()=>{const k=document.getElementById('kload');if(k)k.remove();const d=document.getElementById('kdaytc');if(d&&!d.__lift){d.__lift=1;try{d.click()}catch(e){}}};kill();if(!window.__liftObs){window.__liftObs=new MutationObserver(kill);window.__liftObs.observe(document.body,{childList:true})}}).catch(()=>{})}/* now + whenever the game inserts one again in this page: #kload removed (first-run download done), the day title card #kdaytc TAPPED (its own close, as a player taps it) */
module.exports={AMB,SRC,install,liftCovers};
/* FAMILY SCAN (law 11): node dev/test/lib/s-ambient.js  → every test that compares S with its OWN ambient hand list (pcx:undefined / AMB=[…]) instead of
   this list, and every one of them that boots a fresh life (localStorage.clear + start) and reads «on top» without lifting #kload. Exit 1 when any is left. */
if(require.main===module){const fs=require('fs'),path=require('path'),D=path.join(__dirname,'..');let bad=0;const rows=[];
 for(const f of fs.readdirSync(D).filter(f=>f.endsWith('.js')).sort()){const s=fs.readFileSync(path.join(D,f),'utf8');
  const hand=/Object\.assign\(\{\},S,\{pcx:undefined|const AMB=\[/.test(s),uses=/lib\/s-ambient/.test(s);
  const race=/localStorage\.clear\(\)/.test(s)&&/elementFromPoint/.test(s)&&/kgback|kgr-go/.test(s)&&!/kload|liftCovers/.test(s)&&!/waitForFunction\(\(\)=>\{[^}]*elementFromPoint/.test(s);/* an UNGUARDED on-top read of the game frame (✕ «Quay lại» / «Sẵn sàng»); a test that WAITS until it is on top is fine */
  if(hand||race||uses){rows.push([f,hand?'HAND LIST':uses?'one list':'-',race?'KLOAD RACE':'-']);if(hand||race)bad++}}
 rows.forEach(r=>console.log(r.join(' | ')));console.log(bad?`S-AMBIENT SCAN FAIL · ${bad}`:`S-AMBIENT SCAN PASS · ${rows.length} tests on the one list`);process.exit(bad?1:0)}
