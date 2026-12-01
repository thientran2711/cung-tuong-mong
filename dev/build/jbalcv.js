/* ===== BAL.cva — THE RARE CARD-ACTS numbers (N16, owner OD 30/11 ~21:15Z «build all 19, rarity tuned after she plays»; plan dev/handover/reports/n16-rare-cards.md).
   ONE CORE (law 4): jcardv.js reads only these keys (and the LIVE keys it reuses: BAL.world.away, BAL.eff.j71, BAL.cmaid, BAL.route). Odds are bases on
   the ONE odds path odA (law 7 words), minus rankPen per rank of the doer (law 5: harder as she climbs). src = the real door (law 6): chance per month
   (in 1/100) once the gate is met; birth = chance at the start of a life (her identity, an NPC's family). Rarity = these numbers (sếp tunes after play). ===== */
BAL.cva={
 rankPen:2/* odds base − rankPen × rank of the doer */,
 k:{"nhẹ":1,"vừa":2,"nặng":3}/* khắc per tier */,
 kc:{mat_tau:1,mach_an:1}/* r2 (RV-E2-41 13): a one-card act whose khắc sếp named in her list («Tốn: 1 khắc») — overrides k */,
 npcUse:30/* an NPC consort with a card-act in hand plays it this month (1/100) */,
 npcHate:25/* «Xin chỉ ban hôn»: an NPC marries off HER maid only when her hostility to her is at least this */,
 src:{/* chance per month once the gate is met (1/100) */
  mat_tau:2,th_tay:3,ngu_gia:2,ktg:1,tin_nha:2,mach_an:3,dem_ra:1,trao_thuoc:1,an_dien:2,nghe_len:2,ban_hon:2,dai_yen:3,
  doi_bat:25/* only while a blood test is set */,kim_bac:2,le_chua:2,keu_oan:6/* only while punished */,mat_chi:1,doi_the:1/* r4 (RV-E2-48 4): was 2 — with the door now «Sủng under gate.theSung, rank ≥ gate.rank» it sits with the other rare cards */,cai_trang:1},
 debt:4/* a giver who owes her an ân tình (nợ ân ledger): the door opens this many times likelier; the card repays one favour */,
 birth:{ktg:{tt:40,thd:40},tin_nha:{_:30}}/* identity → chance at birth (1/100); _ = every identity */,
 gate:{sung:45,th:45,hh:45,danh:40,suc:65,tamco:35,bac:60,rank:3,rankHi:5,court:30/* a court officer's «quý ngươi» (S.court[k].af.me) that opens his door for her */,yenSung:35/* «Bày đại yến»: Sủng (was a typed sung−10) */}/* the stat a door needs (her and NPCs alike) */,
 emoV:40/* «Tâm» for an NPC (no mood bar): the «Vui» feeling level a Tâm gain sets (jemo emoSet) */,
 /* per card */
 mt:{o:55,ev:8/* + per evidence point */,heavy:3/* evidence at least this → heavy punishment */,sev:{lo:1,hi:2}/* r3 (RV-E2-43 5, law 4): the punish severity (j8 punish / BAL.punW) — under / from «heavy» */,lose:{sung:-8}},
 th:{o:{"nhẹ":75,"vừa":55,"nặng":45},nhe:{sung:-5,danh:2},vua:{sung:-3}/* the punished one also loses face with the Emperor */,sev:1/* r3 (RV-E2-43 5): «phạt chép kinh» severity (j8 punish: cấm túc BAL.punW.mid) */,lose:{th:-6}},
 ngu:{c:{suc:-10},ghen:5,home:{sung:3}/* «kẻ ở nhà dễ ra tay»: the rival most hostile to the traveller, left alone with the palace, gains this */},
 ktg:{o:55,c:{bac:-60},sung:-8,conf:1/* trai giới, months */,lose:{danh:-6},oan:10},
 nha:{o:{"nhẹ":75,"vừa":100,"nặng":100}/* r2: vừa / nặng are what the card itself grants (Hoàng thượng's leave): sure; only the leaked letter (nhẹ) rolls */,nhe:{tam:6}/* «Tâm» = her mood bar (jmood mbAdd), sếp's word */,nheLose:{danh:-5},ev:2/* a caught letter = chứng cứ for its catcher */,catch:30/* she catches an NPC's letter (1/100) */,vua:{tam:8,suc:6},vuaRank:3,nang:{danh:8,tam:6},nangC:{suc:-8},nangKem:{sung:-4},nangRank:5,dad:5,
  items:["nhansam","yensao","huongtram","luahang"]},
 mach:{o:55,c:{bac:-40},ev:3,lose:{danh:-4},rel:6},
 dem:{o:{"nhẹ":70,"vừa":55,"nặng":30}/* nặng = the escape night itself, one tap (sếp: «không phải chuẩn bị từng bước») */,c:{suc:-6},nhe:{tam:6},vua:{duc:5},vuaLoy:15,items:["luahang","huongtram","lxson1"],sev:{"nhẹ":1,"vừa":1},
  npcSung:20/* an NPC flees (nặng) only when her Sủng is under this and she has no living child */,dadCut:30/* her father's house when she flees without word home (as LIVE rtFled) */,see:25/* she sees a rival slip out (1/100, + Tai mắt): the LIVE «Bóng người đổi áo» card (Báo Cung Chính ti / Giúp nàng / …); r3: really read (cvEscSee) */,help:11/* her help adds this to the rival's escape odds (as LIVE rtNpcMonth: 22 + 11 with her help) */,turn:20/* the gatekeeper's «quý ngươi» under this → he turns and reports her when it fails */},
 tt:{o:{"nhẹ":65,"vừa":50,"nặng":35},c:{"nhẹ":{bac:-20},"vừa":{bac:-40},"nặng":{bac:-80}},suc:{"nhẹ":-6,"vừa":-15,"nặng":-30},illM:{"nhẹ":2,"vừa":1,"nặng":1}/* months the illness lasts longer */,ev:{"nhẹ":1,"vừa":2,"nặng":3},oan:8},
 ad:{o:60,duc:6,lose:{sung:-6},fest:["newyear","vantho"]/* the đại lễ months the door opens (FEST keys: Tết, Vạn thọ) */,pow:10/* «người nhà»: her father's house thế lực back */,loy:20/* a servant freed from Tân Giả khố: thiện cảm */},
 nl:{o:55,ev:2,win:{tamco:3},due:1/* months until the overheard impeachment is heard (LIVE tdImpeach) */,lose:{sung:-10},sev:2/* r3 (RV-E2-43 5): «can dự chính sự» severity (j8 punish: giáng or cấm túc BAL.punW.heavy) */},
 bh:{win:{duc:4,danh:2},af:15/* the house the maid marries into: «quý ngươi» (her «mối ngoài cung», trS house af.me) */},
 yen:{o:70,c:{bac:-120},guests:4/* guests who gain (was a typed slice(0,4)) */},
 kim:{m:6/* months the guard lasts */,band:2/* bậc off a poison act on the holder */,catch:50/* a poisoner is caught (1/100) */,ev:3},
 le:{c:{suc:-8},win:{th:6,duc:4,danh:2}},
 ko:{o:50},
 mc:{o:40,win:{tamco:20}/* r5 (RV-E2-53 2, law 2): a NẶNG gain — paced by the stat (cvRun) to about +6 at Tâm cơ 45; was 3 (+1, under the vừa cards) */},
 the:{o:65,add:25/* flip chance added that one week */,c:{bac:-30}},
 ct:{bonus:20/* added to the escape odds of «lẫn đoàn» */}
};
