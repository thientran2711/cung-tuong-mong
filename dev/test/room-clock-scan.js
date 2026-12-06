/* dev/test/room-clock-scan.js — ONE ROOM CLOCK family scan (seat 6 of review/coop-thin-g-relive-r1, LAW 11).
   Fault: coop-presence-reload R2 «room advances one buổi» (2 of 3 after LIVE 0a9925ca): a closed tú nữ cohort (jselxday selxRoomIn, S.selxRm.clk)
   moved the room clock to turn 1 while the merged week's date (CW.base.W.S) still read turn 0. dateFix knew the cohort clock; the reload restore
   (CW.restore «date ahead»), the dying-date check and the new life's calendar read the merged date alone → the host's seat copy was refused, his
   reload rebuilt day 0 while the guest held day 3, both nights waited for ever.
   Part 1 (static): every reader of «the room's date» in jcoopworld.js goes through roomClock (no other roomDate() call, no CLKK / CAL loop over
   CW.base.W.S outside roomDate itself).
   Part 2 (unit, vm): roomClock on the fault's numbers: merged {turn 0, tuan 0}, cohort clk [1,0] closed → turn 1; open cohort / no cohort /
   cohort behind the merged date → the merged date; the restore check (the seat copy at the cohort clock) is NOT «ahead»; a seat copy truly ahead is.
   usage: node dev/test/room-clock-scan.js   (exit 1 on any FAIL) */
const fs=require('fs'),vm=require('vm'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../build/jcoopworld.js'),'utf8');
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(c||x===undefined?'':' '+JSON.stringify(x)))};
/* ---- part 1: static family rows ---- */
const lines=src.replace(/\/\*[\s\S]*?\*\//g,m=>m.replace(/[^\n]/g,' ')).split('\n');/* comments blanked, line numbers kept */
const rows=[];
lines.forEach((l,i)=>{const code=l.replace(/\/\*.*?\*\//g,'');
 if(/\broomDate\(\)/.test(code)&&!/^function roomClock|^function roomDate/.test(code.trim()))rows.push(['roomDate() call outside roomClock',i+1]);
 if(/CW\.base(&&CW\.base)?\.W(&&CW\.base\.W)?\.S/.test(code)&&/for\(const k of (CLKK|CAL)\)/.test(code)&&!/^function roomDate/.test(code.trim()))rows.push(['CLKK/CAL loop over CW.base.W.S',i+1]);
 if(/selxRm/.test(code)&&/\.clk/.test(code)&&!/^function roomClock|^ const R=\(s&&s\.selxRm\)/.test(code)&&!/^\s*\/\*/.test(l))rows.push(['cohort clock read outside roomClock',i+1])});
ok(rows.length===0,'static: every room-date reader goes through roomClock ('+rows.length+' stray readers)',rows);
const users=['function dateFix','CW.restore=','CW.dying=toCanon()','date life'].map(k=>{const l=lines.find(x=>x.includes(k)&&/roomClock\(/.test(x)||(k==='function dateFix'&&false));return [k,!!l]});
/* dateFix spans two lines: its roomClock call is the line «const B=roomClock(S)||B0;» */
users[0][1]=/const B=roomClock\(S\)\|\|B0;/.test(src);
users[3][1]=/const B=roomClock\(S\)\|\|\(C2\.W&&C2\.W\.S\)/.test(src);
for(const [k,v] of users)ok(v,'static: '+k+' reads roomClock');
/* ---- part 2: unit ---- */
const grab=name=>{const i=src.indexOf('function '+name+'(');if(i<0)throw new Error('no '+name);let d=0,j=src.indexOf('{',i);for(;j<src.length;j++){if(src[j]==='{')d++;else if(src[j]==='}'){d--;if(!d)break}}return src.slice(i,j+1)};
const ctx={CW:{},S:null,BAL:{selx:{tuan:3}},CAL:['year','month','tuan','turn']};vm.createContext(ctx);
try{vm.runInContext(grab('roomDate')+';'+grab('roomClock')+';this.roomClock=roomClock;',ctx)}catch(e){ok(false,'unit: roomClock exists ('+e.message+')');console.log('FAIL room-clock-scan: '+res.filter(x=>!x).length+' of '+res.length);process.exit(1)}
const base=(t,u)=>({W:{S:{year:1,month:3,turn:t,tuan:u}}});
const st=(t,u,R)=>({year:1,month:3,turn:t,tuan:u,selxRm:R});
const ahead=(dS)=>{const rd=ctx.roomClock(dS);return ['year','month','tuan','turn'].some(k=>dS[k]!==rd[k])};/* = CW.restore's «date ahead» test */
ctx.CW.base=base(0,0);
ctx.S=st(1,0,{in:1,clk:[1,0],g:[]});
ok(ctx.roomClock(ctx.S).turn===1&&ctx.roomClock(ctx.S).tuan===0,'unit: closed cohort clk [1,0] over merged turn 0 → room clock turn 1',ctx.roomClock(ctx.S));
ok(!ahead(st(1,0,{in:1,clk:[1,0]})),'unit: the fault — her seat copy at the cohort clock is NOT «date ahead» (restore runs)');
ok(ahead(st(1,1,{in:1,clk:[1,0]})),'unit: a seat copy truly ahead of the cohort clock (her own night moved tuần) IS «date ahead»');
ctx.S=st(0,0,null);
ok(ahead(st(1,0,{in:1,clk:[1,0]}))===false,'unit: the cohort read from the given copy (her save) when S has none yet');
ok(ctx.roomClock(st(0,0,{g:[1],clk:[1,0]})).turn===0,'unit: an OPEN cohort (no .in) never moves the clock');
ok(ctx.roomClock(st(0,0,null)).turn===0,'unit: no cohort → the merged date');
ctx.CW.base=base(2,0);ok(ctx.roomClock(st(2,0,{in:1,clk:[1,0]})).turn===2,'unit: a cohort clock behind the merged date (merge carried it) → the merged date');
ctx.CW.base=null;ok(ctx.roomClock(st(0,0,null))===null,'unit: no merged world yet → null (callers fall back as before)');
const f=res.filter(x=>!x).length;console.log(f?'FAIL room-clock-scan: '+f+' of '+res.length:'PASS room-clock-scan: '+res.length+' checks');process.exit(f?1:0);
