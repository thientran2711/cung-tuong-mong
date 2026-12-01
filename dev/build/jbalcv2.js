/* ===== BAL.cva — UNIT 2 keys (N16 #13–#19, E2-N16-U2-2; RV-E2-41 lessons applied to the 7 cards). ONE CORE (law 4): jcardv2.js reads only these
   keys, the unit-2 keys already in jbalcv.js (src / kim / le / ko / mc / the / ct) and the LIVE keys it reuses (BAL.route, BAL.mood).
   Kept in its own file so the unit-1 fix (jbalcv.js) and unit 2 never clash; merged into the same BAL.cva objects. ===== */
Object.assign(BAL.cva.gate,{thLe:35/* «Theo Thái hậu đi lễ chùa»: Thái hậu thương ≥ this (was gate.th − 10 typed) */,bacThe:60/* «Đổi thẻ»: bạc on hand for the KSP door (was gate.bac × 2 typed) */});
BAL.cva.db={o:60/* the thái y's man swaps the bowl unseen (base, − rankPen × rank) */,heat:20/* caught: Lời ra tiếng vào + (as LIVE «Sai người đổi bát nước» lx) */};
Object.assign(BAL.cva.le,{tam:6/* Tâm trạng + (mood bar, jmood mbAdd): a day out of the palace with Thái hậu */});
Object.assign(BAL.cva.the,{cap:70/* the night chance ceiling (= j8 nightCh cl(…, 70)) */});
Object.assign(BAL.cva.ct,{npcSung:20/* an NPC of an Đại tướng quân house gets the door only while her Sủng is below this */,npcO:40/* an NPC's escape odds with the card */});
BAL.cva.tell=25/* an NPC's card that touches her (frees her enemy, swaps a card over hers, flees) reaches her log when hostility(NPC, her) ≥ this, or always when it lands on her */;
Object.assign(BAL.cva.ko,{sev:1/* «Kêu oan» failed: punish severity (j8 punish sev) */});Object.assign(BAL.cva.mc,{sev:2/* «Dò mật chỉ» caught */});Object.assign(BAL.cva.the,{sev:0/* «Đổi thẻ» caught: a light punishment */});
Object.assign(BAL.cva.ko,{add:2/* «Kêu oan» lost: months added to the cấm túc / khất bổng she already bears */});
