const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const V='../gpt102/All_Groups_All_Seasons_Standard_V102_12-02-2026/',O='out/All_Groups_All_Seasons_Standard_V103_12-03-2026/';
const data=JSON.parse(fs.readFileSync(V+'Master/Builder_Data_V102.json','utf8'));
const c={};vm.createContext(c);vm.runInContext(fs.readFileSync('Prompt_Engine_V103.js','utf8'),c);const e=c.CTCPromptBuilder;
const sha=s=>crypto.createHash('sha256').update(s).digest('hex'),hex=s=>(s.match(/#[0-9a-fA-F]{6}/g)||[]).join('|');
const sec=(s,a,b)=>{const i=s.indexOf(a);const j=s.indexOf(b,i);return i<0||j<0?null:s.slice(i,j);};
const bad=/weight (naturally )?on one leg|weight resting on|S-curve through|hips softly shifted|counter-line|one shoulder a touch lower|head tilted|head inclined|moderately expressive|modest upward tilt|\{prop\}|torso swaying|leaning her/;
const rows=[],stats={max:0,compacted:0,byPose:{},byAngle:{},byGrace:{}};let n=0;
const oldIndex={};for(const l of fs.readFileSync(V+'Prompt_Index.csv','utf8').trim().split('\n').slice(1)){const f=l.split(',');oldIndex[f[0]+'|'+f[2]+'|'+f[3]+'|'+f[4]]=f[5];}
for(const p of data.roster)for(const age of data.ages.ages)for(const season of data.seasons)for(let rank=1;rank<=8;rank++){
 const r=e.compose(data,{character_id:p.character_id,age,season,rank});
 if(!r.ready)throw Error('not ready '+r.id+' '+r.errors);
 const oldText=fs.readFileSync(V+oldIndex[[p.character_id,age,season,rank].join('|')],'utf8');
 const W=s=>sec(s,'COMPLETE ORIGINAL WARDROBE:','HELD ITEM FORM');
 if(r.exact_selected_anchor){ if(r.prompt.replace(/^PROMPT ID:.*$/m,'')!==oldText.replace(/^PROMPT ID:.*$/m,''))throw Error('exact changed '+r.id);}
 else{
  if(W(r.prompt)!==W(oldText))throw Error('wardrobe changed '+r.id);
  if(hex(r.prompt)!==hex(oldText))throw Error('colors changed '+r.id);
  const F=s=>sec(s,'INDIVIDUAL FACE / IDENTITY:','AGE READABILITY:');
  if(F(r.prompt)!==F(oldText)&&!(p.character_id==='SS06'))throw Error('face changed '+r.id);
  if(bad.test(r.prompt))throw Error('sway/bad term '+r.id+' '+r.prompt.match(bad)[0]);
  if(!r.prompt.includes('FINAL CHECK')||!r.prompt.includes('STANDING: ')||!r.prompt.includes('HAIRPINS')||!r.prompt.includes('IMAGE1 = M09_anh_mau.png'))throw Error('missing part '+r.id);
  const H=s=>sec(s,'HAIR / ACTIVE RANK HEADDRESS:','HAIRPINS');if(!H(r.prompt)||!oldText.includes(H(r.prompt).trim()))throw Error('hair changed '+r.id);
  stats.byPose[r.slots.pose]=(stats.byPose[r.slots.pose]||0)+1;stats.byAngle[r.slots.angle]=(stats.byAngle[r.slots.angle]||0)+1;stats.byGrace[r.slots.grace]=(stats.byGrace[r.slots.grace]||0)+1;
 }
 if(r.characters>=32000||r.utf16_units>=32000)throw Error('too long '+r.id);
 const rel=`Prompts/A${age}/${p.personality}/${p.character_id}/${r.id}.txt`;fs.mkdirSync(path.dirname(O+rel),{recursive:true});fs.writeFileSync(O+rel,r.prompt);
 stats.max=Math.max(stats.max,r.characters);if(r.cgm_short_ladder)stats.shortLadder=(stats.shortLadder||0)+1;if(r.cgm_short_angle)stats.shortAngle=(stats.shortAngle||0)+1;if(r.cgm_short_final)stats.shortFinal=(stats.shortFinal||0)+1;if(r.cgm_merged)stats.merged=(stats.merged||0)+1;if(r.cgm_short_slots)stats.shortSlots=(stats.shortSlots||0)+1;if(r.cgm_short_standing)stats.shortStanding=(stats.shortStanding||0)+1;if(r.controller_repetition_compacted)stats.compacted++;n++;
 rows.push([p.character_id,p.personality,age,season,rank,rel,r.characters,r.reference_assets.join(' + '),r.exact_selected_anchor?'(tested baseline, unchanged)':r.slots.angle,r.slots.pose,r.slots.grace,'"'+String(r.slots.item).replace(/"/g,'""')+'"',sha(r.prompt)].join(','));
}
fs.writeFileSync(O+'Prompt_Index.csv','Character,Personality,Age,Season,Rank,Prompt File,Characters,Required Inputs,Angle,Pose,Grace,Held Item,SHA256\n'+rows.join('\n')+'\n');
console.log(n,JSON.stringify(stats));
