/* ===== BAL.cva — THE RARE CARD-ACTS numbers (N16, owner OD 30/11 ~21:15Z «build all 19, rarity tuned after she plays»; plan dev/handover/reports/n16-rare-cards.md).
   ONE CORE (law 4): jcardv.js reads only these keys (and the LIVE keys it reuses: BAL.world.away, BAL.eff.j71, BAL.cmaid, BAL.route). Odds are bases on
   the ONE odds path odA (law 7 words), minus rankPen per rank of the doer (law 5: harder as she climbs). src = the real door (law 6): chance per month
   (in 1/100) once the gate is met; birth = chance at the start of a life (her identity, an NPC's family). Rarity = these numbers (sếp tunes after play). ===== */
BAL.cva={
 rankPen:2/* odds base − rankPen × rank of the doer */,
 k:{"nhẹ":1,"vừa":2,"nặng":3}/* khắc per tier */,
 npcUse:30/* an NPC consort with a card-act in hand plays it this month (1/100) */,
 npcHate:25/* «Xin chỉ ban hôn»: an NPC marries off HER maid only when her hostility to her is at least this */,
 src:{/* chance per month once the gate is met (1/100) */
  mat_tau:2,th_tay:3,ngu_gia:2,ktg:1,tin_nha:2,mach_an:3,dem_ra:1,trao_thuoc:1,an_dien:2,nghe_len:2,ban_hon:2,dai_yen:3,
  doi_bat:25/* only while a blood test is set */,kim_bac:2,le_chua:2,keu_oan:6/* only while punished */,mat_chi:1,doi_the:2,cai_trang:1},
 debt:4/* a giver who owes her an ân tình (nợ ân ledger): the door opens this many times likelier; the card repays one favour */,
 birth:{ktg:{tt:40,thd:40},tin_nha:{_:30}}/* identity → chance at birth (1/100); _ = every identity */,
 gate:{sung:45,th:45,hh:45,danh:40,suc:65,tamco:35,bac:60,rank:3,rankHi:5}/* the stat a door needs (her and NPCs alike) */,
 /* per card */
 mt:{o:55,ev:8/* + per evidence point */,heavy:3/* evidence at least this → heavy punishment */,lose:{sung:-8}},
 th:{o:{"nhẹ":75,"vừa":55,"nặng":45},nhe:{sung:-5,danh:2},lose:{th:-6}},
 ngu:{c:{suc:-10},ghen:5},
 ktg:{o:55,c:{bac:-60},sung:-8,conf:1/* trai giới, months */,lose:{danh:-6},oan:10},
 nha:{o:{"nhẹ":75,"vừa":95,"nặng":90},nhe:{suc:6},nheLose:{danh:-5},vua:{suc:10},vuaRank:3,nang:{danh:8},nangC:{suc:-8},nangKem:{sung:-4},nangRank:5,dad:5,
  items:["nhansam","yensao","huongtram","luahang"]},
 mach:{o:55,c:{bac:-40},ev:3,lose:{danh:-4},rel:6},
 dem:{o:{"nhẹ":70,"vừa":55,"nặng":100},c:{suc:-6},nhe:{tamco:2},vua:{duc:5},vuaLoy:15,items:["luahang","huongtram","lxson1"],sev:{"nhẹ":1,"vừa":1,"nặng":2}},
 tt:{o:{"nhẹ":65,"vừa":50,"nặng":35},c:{"nhẹ":{bac:-20},"vừa":{bac:-40},"nặng":{bac:-80}},suc:{"nhẹ":-6,"vừa":-15,"nặng":-30},ev:{"nhẹ":1,"vừa":2,"nặng":3},oan:8},
 ad:{o:60,duc:6,lose:{sung:-6}},
 nl:{o:55,ev:2,win:{tamco:3,danh:2},lose:{sung:-10}},
 bh:{win:{duc:4,danh:2}},
 yen:{o:70,c:{bac:-120}},
 kim:{m:6/* months the guard lasts */,band:2/* bậc off a poison act on the holder */,catch:50/* a poisoner is caught (1/100) */,ev:3},
 le:{c:{suc:-8},win:{th:6,duc:4,danh:2}},
 ko:{o:50},
 mc:{o:40,win:{tamco:3}},
 the:{o:65,add:25/* flip chance added that one week */,c:{bac:-30}},
 ct:{bonus:20/* added to the escape odds of «lẫn đoàn» */}
};
