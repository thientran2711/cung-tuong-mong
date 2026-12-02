/* E2-N15-PHUC-4 (RV-E2-8 item 9): inpage6 + stop at Hoàng hậu (window.__hhStop) + a life cap (window.__capY years, fate "CAP")
   + «ever sent to lãnh cung» (S.coldTurn seen) on every record. Same file for both arms (LIVE / branch). */
(function(){window.__hhStop=1;const CAP=(window.__capY||8)*12;window.__coldEver=0;window.__coldWk=null;
 const nb=nextBuoi;nextBuoi=function(){try{if(S&&S.coldTurn!=null&&!window.__coldEver){window.__coldEver=1;window.__coldWk=S.turn*3+S.tuan}}catch(e){}return nb.apply(this,arguments)};
 const st=start;start=function(){const r=window.__res[window.__res.length-1];if(r&&r.cold==null){r.cold=window.__coldEver;r.coldWk=window.__coldWk;try{r.cd=(typeof S!=="undefined"&&S&&S.cd)?{n:(S.cd.deck||S.cd.cards||[]).length}:null}catch(e){}}window.__coldEver=0;window.__coldWk=null;return st.apply(this,arguments)};
 const s0=window.__bot.step;window.__bot.step=function(mode,n){try{if(S&&!S.dead&&!Q.length&&S.turn>=CAP){window.__res.push({origin:S.origin.k,rank:S.rank,maxRank:window.__maxRank,turns:S.turn,years:+(S.turn/12).toFixed(2),title:"CAP",fate:"CAP",wk:S.turn*3+S.tuan,kids:S.kids.length});window.__maxRank=0;window.__lifeIter=0;window.__hhTurn=null;window.__hhWk=null;window.__acts={};start()}}catch(e){}return s0.apply(this,arguments)};
})();
