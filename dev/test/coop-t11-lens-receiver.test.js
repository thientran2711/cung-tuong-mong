/* T11 (law 6b + law 11): on the co-op GUEST every NPC is a lens proxy (jcoopthinc.js). A stand-in built as Object.create(<lens>) and then
   written (jcardv cvCards face: Object.assign(Object.create(x),{name:"nàng",__cvR:x}); jcoopworld giftFrom: Object.assign(Object.create(f),{id,…}))
   must keep its writes on the CHILD. Before the fix the lens set trap ignored the receiver: the real rival row was renamed «nàng» and got
   __cvR = itself → rowsOf J() threw «circular … __cvR» («lens rows»).
   Loads the real dev/build/jcoopthinc.js in a node vm with a guest-seat stub (no browser).
   usage: node dev/test/coop-t11-lens-receiver.test.js [path/to/jcoopthinc.js]     exit 0 = all pass */
const fs=require('fs'),path=require('path'),vm=require('vm');
const SRC=process.argv[2]||path.join(__dirname,'../build/jcoopthinc.js');
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
const errs=[];
function boot(){
 const J=x=>x==null?x:JSON.parse(JSON.stringify(x));
 const W_KEYS=["year","emp","court"];
 const sb={console:{log(){},warn(){},error:(...a)=>errs.push(a.map(x=>x&&x.message?x.message:String(x)).join(' '))},
  queueMicrotask,setTimeout,clearTimeout,Symbol,Proxy,Reflect,JSON,Object,Array,Map,Set,WeakMap,Date,Math};
 sb.window=sb;
 sb.COOP={seat:"b",on(){},send(){},code:"T11"};
 sb.COOPW={on:true,seat:"b",thin:{on:()=>true},X:{J,CM_P:["seen"],MEN_P:["tinh"],W_KEYS}};
 sb.runAct=function(){};
 sb.thinW=()=>true;
 sb.S={id:0,name:"Ta",year:3,emp:{known:[]},court:{n:1}};
 sb.rivals=[];
 vm.createContext(sb);
 vm.runInContext(fs.readFileSync(SRC,'utf8'),sb,{filename:'jcoopthinc.js'});
 return sb}
(async()=>{
 const sb=boot();const CW=sb.COOPW,C=CW.thin.C;
 ok(!!(C&&CW.lensR),'jcoopthinc loaded on a guest stub (TH.C + lensR)');
 const raw=[{id:7,name:"Lan",rank:3,staff:[{name:"Mai",friend:1}]},{id:8,name:"Cúc",rank:2}];
 const R=CW.lensR(raw);sb.rivals=R;
 const x=R[0];ok(C.isLens(x),'every rival on the guest is a lens');
 /* 1. jcardv.js:318 face stand-in, built inside a world frame (render), exactly as LIVE code */
 let xF;
 C.frame("world",()=>{xF=Object.assign(Object.create(x),{name:"nàng",__cvR:x});
  /* the face code reads the stand-in (name = «nàng») and the real row through it (rank) */
  ok(xF.name==="nàng"&&xF.rank===3&&xF.__cvR===x,'stand-in: own name «nàng», reads rank through, __cvR = the real lens',{name:xF.name,rank:xF.rank});
  ok(x.name==="Lan"&&!('__cvR' in x),'inside the frame the rival (lens view) keeps her name, no __cvR',{name:x.name,cvR:'__cvR' in x})});
 await new Promise(r=>setTimeout(r,5));
 ok(!errs.some(e=>/lens rows|circular/i.test(e)),'world frame close: no «lens rows» circular error',errs.filter(e=>/lens/.test(e)));
 /* same face built in her ACT frame (a tap): no NPC op may carry «nàng» / __cvR to the host */
 C.ops=[];C.frame("act",()=>{Object.assign(Object.create(x),{name:"nàng",__cvR:x})});
 await new Promise(r=>setTimeout(r,5));
 let opsJ;try{opsJ=JSON.stringify(C.ops)}catch(e){opsJ="THROW "+e.message}
 ok(!/nàng|__cvR|THROW/.test(opsJ)&&!errs.some(e=>/lens ops/.test(e)),'act frame: no op renames the rival / carries __cvR',opsJ.slice(0,200));
 /* the sync layer (host's world in, CW.inFC): a face built then must not reach the raw row either */
 CW.inFC=true;Object.assign(Object.create(x),{name:"nàng",__cvR:x});CW.inFC=false;
 ok(raw[0].name==="Lan",'real rival row keeps her real name (law 6b)',{name:raw[0].name});
 ok(!Object.prototype.hasOwnProperty.call(raw[0],'__cvR'),'real rival row has no __cvR (no self loop)');
 ok(x.name==="Lan"&&!('__cvR' in x),'the lens view of the rival is unchanged',{name:x.name});
 ok(JSON.stringify(Object.keys(xF).sort())==='["__cvR","name"]','the stand-in holds its own keys',Object.keys(xF));
 let js=null;try{JSON.stringify(raw);js=true}catch(e){js=e.message}
 ok(js===true,'the NPC list serialises (no circular)',js);
 /* 2. jcoopworld.js:878 giftFrom shape on a lens entry (friendAny fallback: a servant friend inside a consort's staff, read through the lens) */
 let fx;C.frame("act",()=>{const f=R[0].staff[0];ok(C.isLens(f),'staff entry read through the lens is a lens');
  fx=Object.assign(Object.create(f),{id:"b",rank:0,queen:false,out:false})});
 await new Promise(r=>setTimeout(r,5));
 ok(fx.id==="b"&&fx.rank===0&&fx.name==="Mai",'gift view: own id/rank, name read through',{id:fx.id,rank:fx.rank,name:fx.name});
 ok(!('id' in raw[0].staff[0])&&!('rank' in raw[0].staff[0])&&!('queen' in raw[0].staff[0]),'the real staff entry is untouched',raw[0].staff[0]);
 ok(C.ops.length===0||!JSON.stringify(C.ops).includes('"queen"'),'no NPC op carries the gift view fields',C.ops);
 /* 3. siblings: defineProperty / delete / setter through a child never reach the backing row */
 C.frame("world",()=>{const k=Object.create(R[1]);Object.defineProperty(k,"rank",{value:9,writable:true,enumerable:true,configurable:true});
  k.name="x";delete k.name;k.name="y";
  ok(k.rank===9&&k.name==="y"&&R[1].rank===2&&R[1].name==="Cúc",'child defineProperty / delete / set stay on the child',{k:[k.rank,k.name],lens:[R[1].rank,R[1].name]})});
 await new Promise(r=>setTimeout(r,5));
 ok(raw[1].rank===2&&raw[1].name==="Cúc",'raw row 8 unchanged after the child writes',raw[1]);
 /* 4. the lens itself still works: a direct write on the guest goes into the frame (dropped by a world frame), never the raw row */
 C.frame("world",()=>{x.name="Z";ok(x.name==="Z",'direct lens write is read back inside its frame')});
 await new Promise(r=>setTimeout(r,5));
 ok(raw[0].name==="Lan"&&x.name==="Lan",'direct lens write in a world frame is dropped (lens unchanged)',{raw:raw[0].name});
 /* 5. sibling: the world-key accessors on her S (lensW) — a child of S keeps its own key */
 CW.lensW();const s=sb.S;const kid=Object.create(s);kid.year=99;
 ok(kid.year===99&&s.year===3,'Object.create(S) child keeps its own world key; S unchanged',{kid:kid.year,S:s.year});
 await new Promise(r=>setTimeout(r,5));
 ok(!errs.some(e=>/circular|__cvR|lens rows|lens ops/i.test(e)),'no «lens rows» / «lens ops» / circular error',errs);
 const n=res.filter(Boolean).length;console.log(`T11 lens receiver: ${n}/${res.length} PASS`);process.exit(n===res.length?0:1)})();
