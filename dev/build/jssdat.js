/* ================= jssdat: STORY-SPINE TAGS of the road hồi (step 7 of dev/handover/reports/story-spine.md Phụ lục B; read by jss.js ssTag) =================
   FORMAT (fixed — a second hand may tag other families in the same shape, one origin per block, never a parallel edit of the same block):
     SSK["<arc id>"] = { "<beat id>": "<kind>:<way>,<way>[,<way>][!]" , … }
       arc id   = the premise arc (chapter .4, e.g. "tt_co") or a road chapter "<road>_<n>" (n = 5..11, e.g. "tt_co_7");
                  a road block may also be written once under the road id with keys "<n>.<beat>" (e.g. SSK.tt_co["7.c1"]).
       kind     = gia (xin cho gia tộc) · dich (hạ bệ kẻ thù) · do (dò la) · chong (chống đỡ) · an (giữ ân sủng) · ket (kết giao) · thai (giữ con) · hau (phận kẻ hầu)
       ways     = 2–3 of: dem · sung · trang · nghe · qua · do · muu · giao · an · chung · thai · anle · di · hau   (jss.js WAY)
       "!"      = this hồi suits the enemy's move of its chapter (jss picks the first "c" slot otherwise).
   Untagged hồi are read by ssAuto (jss.js). Scan: node dev/measure/ss-tag-scan.js (per family: tagged / auto, kind spread, tiers, cost-only). */
window.SSK=window.SSK||{};
/* ---------- tt · «Quân cờ trong tay cha» (tt_co .4–.11) — family 1, tagged by hand (STORY-SPINE-B, 30/11) ---------- */
SSK.tt_co={s1:"gia:dem,giao,an",s2:"do:do,qua,giao",c1:"dich:do,muu,chung!",c2:"gia:qua,giao,an",c3:"do:do,dem,chung",t1:"gia:dem,an,giao",x1:"gia:dem,sung,an"};
SSK.tt_co_5={s1:"ket:qua,giao,an",s2:"gia:giao,qua,an",c1:"chong:chung,do,an",c2:"do:do,chung,giao!",t1:"do:do,muu,chung",x1:"gia:dem,sung,giao"};
SSK.tt_co_6={s1:"do:do,chung,giao",s2:"gia:giao,an,qua",c1:"do:do,qua,an",c2:"dich:chung,do,muu!",t1:"dich:do,muu,chung",x1:"do:do,chung,muu"};
SSK.tt_co_7={s1:"chong:chung,an,giao",s2:"gia:dem,giao,an",c1:"chong:chung,qua,an",c2:"chong:chung,do,giao!",t1:"gia:giao,an,qua",x1:"chong:dem,sung,chung"};
SSK.tt_co_8={s1:"an:dem,sung,do",s2:"an:dem,trang,nghe",c1:"gia:dem,giao,do",c2:"dich:chung,muu,do!",t1:"an:dem,sung,nghe",x1:"an:sung,dem,chung"};
SSK.tt_co_9={s1:"ket:qua,giao,an",s2:"ket:qua,giao,do",c1:"ket:qua,giao,an",c2:"dich:giao,muu,do!",t1:"gia:giao,an,qua",x1:"ket:giao,an,qua"};
SSK.tt_co_10={s1:"gia:dem,chung,giao",s2:"an:dem,trang,nghe",c1:"ket:qua,giao,an",c2:"dich:do,chung,muu!",t1:"gia:giao,an,qua",x1:"gia:nghe,dem,an"};
SSK.tt_co_11={s1:"gia:giao,qua,an",s2:"gia:qua,do,an",c1:"gia:chung,giao,an",c2:"chong:do,chung,an!",t1:"gia:dem,giao,an",x1:"gia:dem,sung,an"};
