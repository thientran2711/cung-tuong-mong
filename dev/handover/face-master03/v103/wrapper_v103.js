// V103 (Claude game-method pass on ChatGPT V102): standing pose, viewing angle, held item, grace, upright stance, hairpin ladder, image header.
// Wardrobe, palette, face, age, style and hair sections from V101 are kept unchanged.
const CGM=@@CGM@@;
const CGM_FAM=['Sharp','Alluring','Cold','Dignified','Gentle','Proud'];
const CGM_STANDING='STANDING: she stands UPRIGHT, straight and balanced like a composed palace lady: spine straight and vertical, shoulders level, hips level and squarely under the shoulders, the whole body vertical, never leaning, swaying, slouching, tilting sideways, pushing a hip out or bending into an S-curve; both feet close together under the skirt hem, weight evenly on both feet (at most one foot a touch forward), never splayed. Her grace comes ONLY from soft rounded arms, gracefully curved fingers, a naturally elegant neck and the flowing drapery, never from a crooked or leaning body.';
const CGM_HANDS='HANDS: her hands interact naturally with the item (gently presenting, turning or touching it), while her head stays up and level facing the viewer, eyes open, never looking down; exactly two arms and two hands, no extra limb or hand.';
const CGM_BEARING_OLD='The middle-rank movement is controlled and moderately expressive, poised without being static.';
const CGM_BEARING_NEW='The middle-rank bearing is composed and upright, the body straight and still, only the arms and hands gently expressive.';
const CGM_EYE_OLD='Long brown eyes sit at a modest upward tilt without a pulled or hostile look.';
const CGM_EYE_NEW='Long brown eyes have LEVEL outer corners (never up-swept, slanted or lifted), with a gentle, open, friendly look.';
function cgmSlots(cid,family,age,season,t){
 const n=parseInt(cid.slice(2),10),fi=CGM_FAM.indexOf(family),s=['Spring','Summer','Autumn','Winter'].indexOf(season),g=[18,26,36,51,65].indexOf(age);
 if(fi<0||s<0||g<0||!(n>=1))throw Error('cgm slot input '+cid+family+age+season);
 const k=((t-1)+(n-1)+3*g+5*fi+4*s)%14;
 const grp=t<=3?'L':t<=5?'M':'C',tb=t<=3?1:t<=5?4:6,gname=t<=3?'SINH ĐỘNG':t<=5?'VỪA':'ĐIỀM TĨNH';
 const pool=CGM.POOL[grp].filter(p=>!(age>26&&(p==='L3'||p==='L4')));
 const pose=pool[((n-1)+(t-tb)+2*g+3*fi+s)%pool.length];
 const gN=((t-1)+3*(n-1)+g+fi+2*s)%8;
 const row=CGM.ITEMS['a'+age+'|t'+t],re=new RegExp(CGM.NOTFEM),ki=((n-1)+(t-1)+3*g+fi+s)%row.length;
 let item=null;for(let j=0;j<row.length;j++){const x=row[(ki+j)%row.length];if(!re.test(x)){item=x;break;}}
 item=item.replace(', held across both hands','');
 return {angle:'A'+(k+1),angle_text:CGM.ANG14[k],pose,pose_group:gname,grace:'G'+(gN+1),grace_text:CGM.GRACE[gN],item};
}
function cgmSection(text,heading,next){const a=text.indexOf(heading+'\n'),b=text.indexOf('\n\n'+next,a);if(a<0||b<0)throw Error('cgm section '+heading);return [a,b];}
function cgmTransform(r,data,input){
 const cid=r.slots.person.character_id,family=r.slots.person.personality,age=r.slots.age,season=r.slots.season,t=r.slots.t;
 let text=r.prompt;
 const sl=cgmSlots(cid,family,age,season,t);
 r.id=r.id.replace('-V102-8H','-V103-8H');
 text=text.replace(/^PROMPT ID:.*$/m,'PROMPT ID: '+r.id);
 // 1. image header
 const anchor=data.selected_sources_v101[cid];
 const head='IMAGES TO ATTACH WITH THIS PROMPT (exactly '+(anchor?'two':'one')+', in this order):\nIMAGE1 = M09_anh_mau.png (the style sample girl: drawing style, skin and light ONLY)'+(anchor?'\nIMAGE2 = '+anchor.reference_asset+' ('+cid+': this woman\'s face ONLY)':'');
 const l2=text.indexOf('\n',text.indexOf('\nCHARACTER:')+1);
 text=text.slice(0,l2)+'\n\n'+head+text.slice(l2);
 // 2. held item form
 let [a,b]=cgmSection(text,'HELD ITEM FORM / HAND GEOMETRY:','ASSIGNED GAME SLOTS:');
 text=text.slice(0,a)+'HELD ITEM FORM / HAND GEOMETRY:\nOne recognizable, finely crafted, feminine Chinese palace accessory: exactly one '+sl.item+', at its true small hand-held size; no extra loose tool.'+text.slice(b);
 // 3. slots
 [a,b]=cgmSection(text,'ASSIGNED GAME SLOTS:','FRAMING:');
 const ageLine='AGE: '+age+'; preserve this same individual at all ranks and seasons, applying the separate age profile.';
 const jew='JEWELLERY: bare earlobes, no earrings or necklace. A jade pendant hangs from her sash at the waist; the jade pendant at her waist stays fully visible, no sleeve, robe flap or cloth over it.';
 const short=sl.item.split(' of ')[0].split(',')[0].split(' with ')[0].trim();
 let poseText=CGM.POSES[sl.pose].replace('{prop}','the '+short);
 if(family==='Cold')poseText=poseText.replace(', a delighted smile','').replace(' with a smile','').replace(', a warm smile','');
 const slots=['ASSIGNED GAME SLOTS:',
  'ANGLE: '+sl.angle_text+'; her head turns together with her shoulders and body, never back-turned, never in profile.',
  ageLine,
  'POSE '+sl.pose+' (rank pose group '+sl.pose_group+'): '+poseText+'. Face fully visible, head turning with the body; no hand or item in front of the waist/belly; no prop except the held item named here; shoes share one perspective and ground plane.',
  'HELD ITEM: exactly one '+sl.item+', held naturally in the hand named by the pose, at its true small hand-held size.',
  'GRACE (pose variety, every rank its own): '+sl.grace_text+'.',
  CGM_STANDING,CGM_HANDS,jew].join('\n');
 text=text.slice(0,a)+slots+text.slice(b);
 // 4. hairpin ladder (her rank and its neighbours)
 [a,b]=cgmSection(text,'HAIR / ACTIVE RANK HEADDRESS:','COMPLETE ORIGINAL WARDROBE:');
 const L=k=>CGM.LADDER[String(k)];
 let hdr='HAIRPINS BY RANK (the game\'s hairpin ladder; she is rank '+t+' '+L(t)[0];
 if(t>1)hdr+='; her hair ornaments must read clearly RICHER than rank '+(t-1)+' '+L(t-1)[0];
 if(t<8)hdr+=(t>1?' and':'; her hair ornaments are already full and palace-fine but')+' clearly less grand than rank '+(t+1)+' '+L(t+1)[0];
 hdr+='):';
 const lines=[hdr];for(const k of [t-1,t,t+1])if(k>=1&&k<=8)lines.push('- rank '+k+' '+L(k)[0]+(k===t?' (HER RANK)':'')+': '+L(k)[1]);
 lines.push(CGM.LADDER_RULES);
 text=text.slice(0,b)+'\n\n'+lines.join('\n')+text.slice(b);
 // 5. upright bearing + level eyes (whole family fix)
 text=text.split(CGM_BEARING_OLD).join(CGM_BEARING_NEW).split(CGM_EYE_OLD).join(CGM_EYE_NEW);
 // 6. final check (owner tests 03/12: collar, shoulder piece, ears, hairpins)
 const shm=text.match(/RANK-SPECIFIC SHOULDER IDENTITY:\n([A-Z][A-Z ]+):/),shName=shm?shm[1]:'imperial';
 const warm=season==='Spring'||season==='Summer',SEA=season.toUpperCase();
const fc=['FINAL CHECK (read last; the points most often missed):',
  '- COLLAR: exactly the family collar and the '+SEA+' opening described in the wardrobe'+(warm?': BROAD, LOW and WIDE, both collarbones fully visible to their outer ends, the robe facings far out toward the shoulder edges; never a narrow V or a collar close to the neck.':'; never closed up higher or narrower than described.'),
  '- SHOULDERS: a SEPARATE, clearly visible rank shoulder piece ('+shName+') sits on top of each shoulder in its assigned colour with its mounted finery; it must read as its own piece, never just the sleeve.',
  '- LAYERS: every robe layer, short front forepiece and the phi bach scarf exactly as described; never simplified.',
  '- EARS: bare earlobes; nothing hangs from the ears; every dangle, chain or tassel hangs from a hairpin in the hair, above and behind the ear.',
  '- HAIRPINS: rank '+t+' '+L(t)[0]+' hairpins, full and rich as in HAIRPINS BY RANK, never one or two bare sticks.'].join('\n');
 text=text+'\n\n'+fc;
 r.cgm_final_check=fc;
 return finish(r,text,sl);
}
function finish(r,text,sl){
 if(text.length>=32000||Array.from(text).length>=32000){
  const [a,b]=cgmSection(text,'PAINTING / SKIN / LIGHT:','HAIR / ACTIVE RANK HEADDRESS:');
  const compactStyle='Soft painted TWO-DIMENSIONAL guofeng illustration in IMAGE1\'s drawing language: soft clean refined contours, fine visible hair strands and smooth gradients; no photograph, real-person skin, CGI or3D. Retain exact seasonal textile grain, opacity, folds and weight, and distinct gold/pearl/gem materials with credible attachments. Clear fair pinkish-white painted skin with softly rosy cheeks, consistent on face/ears/neck/hands, never yellow, tan, sallow, chalky or waxy. Soft even NEUTRAL daylight; no yellow/gold/sepia cast, makeup, photographic pores or plastic highlights. Skin hue stays unchanged by rank/season. Soft cheek/jaw transitions preserve individual face geometry, personality and requested age.';
  text=text.slice(0,a)+'PAINTING / SKIN / LIGHT:\n'+compactStyle+text.slice(b);
  r.controller_repetition_compacted=true;
 }
 const over=()=>text.length>=32000||Array.from(text).length>=32000;
 if(sl&&over()){
  // tier 2: hairpin ladder reduced to her own rank + short rules
  const a=text.indexOf('HAIRPINS BY RANK'),b=text.indexOf('\n\nCOMPLETE ORIGINAL WARDROBE:',a);
  const t=r.slots.t,L=CGM.LADDER[String(t)];
  const short='HAIRPINS BY RANK (she is rank '+t+' '+L[0]+(t>1?', clearly richer than rank '+(t-1):'')+(t<8?', clearly less grand than rank '+(t+1):'')+'): '+L[1]+' Full hairpins (flowers + several trâm with dangles/tassels), never one or two bare sticks; no fixed symmetric formula; every pin points upward or backward, none horizontal or sticking out sideways.'+(t<=6?' No phoenix in the hair or on the robe.':'');
  text=text.slice(0,a)+short+text.slice(b);r.cgm_short_ladder=true;
 }
 if(sl&&over()){
  text=text.replace(CGM_STANDING,'STANDING: she stands UPRIGHT and balanced: spine vertical, shoulders and hips level, never leaning, swaying, tilting or bending into an S-curve, no hip pushed out; feet close together under the hem, weight even on both feet. Grace comes only from soft arms, curved fingers and flowing drapery.');r.cgm_short_standing=true;
 }
 if(sl&&over()){
  text=text.replace('. Face fully visible, head turning with the body; no hand or item in front of the waist/belly; no prop except the held item named here; shoes share one perspective and ground plane.','. Face fully visible; nothing in front of the waist; no other prop; shoes on one ground plane.')
   .replace(CGM_HANDS,'HANDS: hands gently interact with the item; head up and level, eyes open, never looking down; exactly two arms and two hands.');r.cgm_short_slots=true;
 }
 if(sl&&over()){
  // tier 5: merge repeated control wording (wardrobe untouched)
  text=text.replace(/FRESH GENERATION:[^\n]*/,'FRESH GENERATION: create one new image from this complete text; never edit an old render. IMAGE1 never gives her face, anatomy, hairstyle, pose, outfit or palette.');
  const a=text.indexOf('HAIRPINS BY RANK'),b=text.indexOf('\n\nCOMPLETE ORIGINAL WARDROBE:',a);
  const t=r.slots.t,L=CGM.LADDER[String(t)];
  text=text.slice(0,a)+'HAIRPINS (rank '+t+' '+L[0]+'): '+L[1]+' Never one or two bare sticks; pins point upward/backward.'+text.slice(b);
  const c=text.indexOf('HELD ITEM FORM / HAND GEOMETRY:\n'),d=text.indexOf('\n\nASSIGNED GAME SLOTS:',c);
  text=text.slice(0,c)+'HELD ITEM FORM / HAND GEOMETRY:\nOne finely crafted feminine Chinese palace accessory, exactly as named in HELD ITEM below; no extra loose tool.'+text.slice(d);
  text=text.replace(/^AGE: \d+; preserve this same individual at all ranks and seasons, applying the separate age profile\.\n/m,'')
   .replace('; her head turns together with her shoulders and body, never back-turned, never in profile.','; head turns with the body, never in profile.')
   .replace('JEWELLERY: bare earlobes, no earrings or necklace. A jade pendant hangs from her sash at the waist; the jade pendant at her waist stays fully visible, no sleeve, robe flap or cloth over it.','JEWELLERY: no earrings, no necklace; a jade pendant at her sash stays fully visible.');
  r.cgm_merged=true;
 }
 if(sl&&over()){text=text.replace('\nHANDS: hands gently interact with the item; head up and level, eyes open, never looking down; exactly two arms and two hands.','').replace('Grace comes only from soft arms','Hands gently interact with the item, head level. Grace comes only from soft arms');r.cgm_merged2=true;}
 if(sl&&over()&&r.cgm_final_check){text=text.replace(r.cgm_final_check,'FINAL CHECK: collar exactly as described'+(['Spring','Summer'].includes(r.slots.season)?' (broad, low, both collarbones fully visible)':'')+'; a separate visible rank shoulder piece on each shoulder; every layer kept; bare earlobes, dangles only from hairpins; full rank hairpins.');r.cgm_short_final=true;}
 if(sl&&over()){
  const a=text.indexOf('\nANGLE: '),b=text.indexOf('\n',a+1),at=sl.angle_text;
  const sh=/^FULLY FRONTAL/.test(at)?'fully frontal, body and face squarely to the viewer':/THREE-QUARTER/.test(at)?('a clear three-quarter view (about 45 degrees) toward the picture\'s '+(/LEFT/.test(at)?'left':'right')+', face fully visible, never profile'):('a slight turn (about 15 degrees) toward the picture\'s '+(/LEFT/.test(at)?'left':'right')+', face to the viewer');
  text=text.slice(0,a)+'\nANGLE: '+sh+'.'+text.slice(b);
  text=text.replace(/^STANDING: she stands UPRIGHT and balanced:[^\n]*/m,'STANDING: upright and balanced, spine vertical, shoulders and hips level, feet together; never leaning, swaying, tilting or S-curved.');
  text=text.replace(/IMAGES TO ATTACH WITH THIS PROMPT \(exactly (one|two), in this order\):/,'IMAGES (in order):');
  r.cgm_short_angle=true;
 }
 const characters=Array.from(text).length;
 if(characters>=32000||text.length>=32000){r.ready=false;r.errors=(r.errors||[]).concat(['V102 exceeds32000']);}
 r.prompt=text;r.parts=[text];r.counts=[characters];r.characters=characters;r.utf16_units=text.length;
 if(sl){r.slots=Object.assign({},r.slots,{angle:sl.angle,pose:sl.pose,grace:sl.grace,item:sl.item,item_text:sl.item});r.active_slot_block=text.slice(text.indexOf('ASSIGNED GAME SLOTS:'),text.indexOf('\n\nFRAMING:'));}
 r.claude_game_method='V103';
 return r;
}
function compose(data,input){return cgmTransform(composeV102(data,input),data,input);}
