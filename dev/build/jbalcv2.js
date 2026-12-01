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
/* r4 (E2-N16-U2-FIX, RV-E2-48): #18 the KSP door is for one out of favour (why else bribe the card tray), #17 what the mật chỉ knowledge pays */
Object.assign(BAL.cva.gate,{theSung:30/* «Đổi thẻ»: Sủng below this (her and NPCs alike) */,kimHate:30/* «Kim bạc»: someone bears the holder at least this hostility (j9 hostility); rates 10×36: 25 → NPC 7 gets, 30 → 8, 40/50 → 0 (door dead) */});
Object.assign(BAL.cva.mc,{rel:30/* the named son's mother: thiện cảm toward the holder (j9 affAdd); r5 (RV-E2-53 2, law 2 nặng): was 12 (+9 in play, under the vừa cards) */,tam:20/* the son named is the holder's own: Tâm (her mood bar); r5: was 8 */,tamR:8/* r5: the son named is another's: Tâm too (she knows where the throne goes and can steer by it) */});
