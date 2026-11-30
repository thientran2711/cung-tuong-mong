/* ================= jdc0: the loan-return hook (THE ONE LOAN RULE lives in jdc.js; the dress-code gate it used to queue is REMOVED, owner 30/11 ~02:55Z) =================
   Assembled right BEFORE j31 on purpose: this wrapper sits INSIDE j31's / j71's endTurn wrappers, so loans past their tuần come home as the new tuần begins. */
(function(){const e0=endTurn;endTurn=function(){const r=e0.apply(this,arguments);try{if(typeof dcTurn==="function")dcTurn()}catch(e){console.error("dcTurn",e)}return r}})();
