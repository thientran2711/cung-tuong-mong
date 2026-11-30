/* ================= jbalff: BAL.ffav — FESTIVAL FAVOUR NIGHT numbers (owner 30/11 ~02:10Z, MAIN 210 seat FEST-FAVOR; law 4: every number here) =================
   contest = the festivals that keep a contest (EVENT-BUDGET's list; read from BAL.evc.ctFest when that key exists, else this fallback);
   every other FEST key = a favour night (jffav.js). Scores share the j71 SC7 scale (Vừa = the festival's talent, same formula as contests). */
BAL.ffav={on:1,
 contest:["newyear","phoenix","thattich","trungthu"],
 go:40,                                /* % a present rival attends the feast (law 1: she has her own day) */
 base:{sung:.25,sac:.2},              /* everyone's footing at the feast: Sủng + Sắc */
 luck:30,                              /* + 0..luck each, per feast */
 nhe:{tamco:.25,add:8},                /* Nhẹ: a courtesy — Tâm cơ part + a flat part */
 vua:{k:.75},vuaMg:0,/* 1 = Vừa plays the talent mini-game (startContest, noCup). 0 (MAIN 210 03:39Z): its result board always ranks her «Nhất / N» = looks like a contest → off until the kit keeper has a no-placing result */                         /* Vừa: k × the talent score (her: the mini-game score when it plays) */
 nang:{add:38,tamco:.2,lo:45,loTc:.35,loMin:12},  /* Nặng: big part, but «lộ» = max(loMin, lo − Tâm cơ×loTc) % → part 0 + the named loss */
 cost:{nhe:{kh:1},vua:{kh:2,suc:4},nang:{kh:2,suc:6}},
 win:{nhe:{sung:2},vua:{sung:3},nang:{sung:4},none:{sung:2}},  /* the winner by her tier (rises with the tier, law 2), on top of the night (jctn ctnWin) */
 ghen:6,                               /* each attending rival when SHE wins (ghenUp) */
 hh:4,                                 /* rằm festivals: Hoàng hậu → winner (custom: rằm is her night) */
 lose:{nhe:[{danh:1},{th:1},{hh:1}],/* Nhẹ «được khen lễ độ»: the variant she needs most (owner 02:40Z: variants inside a tier) */vuaLast:{danh:-1},nangDanh:-3,nangTh:-4},
 thFest:["thanhminh","vulan","thanhtho"],   /* Nặng fail there = bị Thái hậu quở (th), elsewhere = bị chê vượt phận (danh) */
 nextNight:["vulan"],                  /* MAIN 210 Q1: Vu Lan winner is kept to hear sutras tonight, thị tẩm the NEXT night */
 npcW:{nhe:3,vua:2,vuaArt:.04,nang:1,nangTc:1/30,nangLowSung:1,lowSungAt:30/* Sủng under this = a rival more likely to dare Nặng */,nangGhen:1/50},
 sims:400};
