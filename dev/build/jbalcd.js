/* ===== BAL.cd — THE CARD DECK numbers (N15 phase 1; owner OD 27/11 ~02:10Z → ~02:47Z). ONE CORE (law 4): jcard.js reads only these keys. ===== */
BAL.cd={
 carry:10,draw:3,season:3/* months */,perAct:1,
 band:{pham:1,luong:2,thuong:3}/* bậc per grade; one bậc = one odds band (BAL.odds.cut step) */,
 pts:{pham:1,luong:2,thuong:3,tuyet:4}/* grade points: every starter deck has the same total (owner ~02:20Z equal value) */,
 starterPts:6,
 earn:{bestow:20/* chance a ban thưởng also brings a card */},
 earnW:{pham:60,luong:28,thuong:10,tuyet:2}/* grade weights of an earned card: the higher, the rarer (~02:15Z) */,
 real:{th:40/* «Thái hậu đang thương»: the holder's own Thái hậu favour (her S.th, an NPC's v.th) at least this */},
 road:["frame","accuse","rumor","expose"]/* an NPC road chapter against a holder is a scheme: a THỦ / ÂN TÌNH card that guards one of these acts guards the chapter */,
 /* HỘ MỆNH (Tuyệt): never a sure win (brief law 7 + oddsCl cap BAL.odds.hi). save = the odds the card saves the holder in the crisis.
    Her: ONE extra option inside the real crisis (OD ~02:00Z / ~02:10Z (4)); an NPC holder uses it the same way (law 1).
    poisonK = the poison roads it answers (Hạ độc, Hạ độc dần, Tặng quà ăn có độc; j83 món độc runs ACT.poison) */
 hm:{save:{poison:80,death:75},poisonK:["poison","slowpoison","pgift"]},
 /* NPC consorts carry the starter deck of their OWN identity (OD ~02:20Z (4)): the family they come from (v.clan, j10 CLANS; a hòa thân
    princess has her land there, jgenpc) → the CD_START key; anything else = the common deck */
 npcDeck:{"Tể tướng":"tt","Đại tướng quân":"dtq","Hộ bộ":"muoi","Hàn lâm":"thd","Lễ bộ":"_"},npcLand:"nc"
};
