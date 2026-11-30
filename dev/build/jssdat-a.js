/* ================= jssdat-a: STORY-SPINE TAGS, second hand SS-TAG-A (Foreman D) — origins 1–5 of ss-tag-scan order: tt (minus tt_co), dtq, muoi, cn, nc =================
   Same FORMAT as jssdat.js (read by jss.js ssTag): SSK["<arc id>"] = { "<beat>": "<kind>:<way>,<way>[,<way>][!]" }; this file ONLY ADDS keys (Object.assign), never tt_co.
   Tagged by reading each hồi's real text (title, body, options). Chapters 5–10 that four roads share word for word carry the same tags.
   "!" = the hồi where a real NPC moves against her (at most one per chapter; a chapter with no such move has none). Scan: node dev/measure/ss-tag-scan.js <origin>. */
window.SSK=window.SSK||{};
/* ---------- tt · Tể tướng (tt_co is STORY-SPINE-B's, untouched) ---------- */
Object.assign(window.SSK,{
 /* tt · «Phủ Tể tướng mắc oan» (tt_oan) */
 "tt_oan":{s1:"gia:dem,do,sung",s2:"do:giao,qua,do",c1:"do:qua,chung,giao",c2:"do:chung,giao,do",c3:"chong:trang,giao,sung!",t1:"dich:chung,muu,giao",x1:"gia:chung,dem,sung"},
 "tt_oan_5":{s1:"do:do,giao,qua",s2:"do:giao,qua,do",c1:"do:giao,qua,do",c2:"do:do,giao,qua",t1:"do:do,chung,giao",x1:"dich:chung,giao,an"},
 "tt_oan_6":{s1:"ket:qua,an,giao",s2:"do:do,giao,qua",c1:"chong:qua,giao,muu!",c2:"gia:dem,chung,sung",t1:"do:do,an,giao",x1:"chong:do,an,giao"},
 "tt_oan_7":{s1:"chong:giao,do,an!",s2:"do:do,qua,anle",s3:"do:do,qua,giao",c1:"dich:chung,do,muu",c2:"ket:anle,giao,an",t1:"gia:giao,chung,an",x1:"dich:chung,dem,sung"},
 "tt_oan_8":{s1:"gia:dem,do,sung",s2:"chong:anle,giao,an",c1:"gia:qua,giao,an",c2:"chong:muu,do,giao!",t1:"do:do,giao,an",x1:"gia:chung,dem,sung"},
 "tt_oan_9":{s1:"ket:giao,an,chung",s2:"gia:giao,qua,dem",c1:"dich:dem,do,muu",c2:"chong:qua,an,do!",t1:"chong:do,chung,giao",x1:"gia:dem,sung,chung"},
 "tt_oan_10":{s1:"an:dem,sung,nghe",s2:"an:sung,nghe,dem",c1:"chong:an,giao,chung!",c2:"gia:giao,anle,an",t1:"dich:chung,dem,do",x1:"gia:dem,sung,an"},
 "tt_oan_11":{s1:"gia:giao,an,dem",s2:"gia:qua,dem,sung",c1:"dich:chung,dem,muu",c2:"gia:giao,an,qua",t1:"gia:dem,sung,chung",x1:"gia:giao,an,dem"},
 /* tt · «Phủ Tể tướng chia đôi» (tt_tranh) */
 "tt_tranh":{s1:"do:do,giao,qua!",s2:"gia:qua,giao,an",c1:"gia:giao,an,dem",c2:"gia:giao,an,sung",c3:"gia:qua,dem,sung",t1:"ket:qua,an,giao",x1:"gia:giao,an,qua"},
 "tt_tranh_5":{s1:"do:do,giao,an",s2:"do:giao,di,do",c1:"ket:qua,do,an",c2:"ket:giao,chung,an!",c3:"ket:giao,chung,an",t1:"gia:giao,an,dem",x1:"ket:giao,an,qua"},
 "tt_tranh_6":{s1:"ket:qua,giao,an",s2:"ket:qua,an,giao",c1:"ket:qua,nghe,giao",c2:"chong:qua,do,giao!",t1:"gia:giao,qua,an",x1:"gia:giao,anle,an"},
 "tt_tranh_7":{s1:"chong:do,chung,giao",s2:"chong:anle,giao,an",c1:"chong:do,chung,muu!",c2:"gia:giao,an,chung",t1:"do:do,chung,an",x1:"chong:chung,anle,giao",x2:"chong:chung,dem,sung"},
 "tt_tranh_8":{s1:"gia:qua,giao,an",s2:"gia:di,qua,giao",c1:"gia:giao,qua,an",c2:"chong:giao,an,do!",t1:"gia:giao,an,dem",x1:"gia:di,giao,an"},
 "tt_tranh_9":{s1:"an:dem,sung,giao",s2:"an:dem,di,trang",c1:"gia:an,giao,sung",c2:"chong:dem,sung,chung!",t1:"gia:giao,chung,an",x1:"gia:dem,sung,an"},
 "tt_tranh_10":{s1:"gia:giao,anle,an",s2:"an:trang,anle,giao",c1:"ket:giao,trang,an",c2:"chong:trang,giao,an!",t1:"gia:giao,an,qua",x1:"gia:nghe,trang,giao"},
 "tt_tranh_11":{s1:"ket:giao,an,chung",s2:"ket:giao,an,qua",c1:"gia:sung,dem,giao!",c2:"gia:giao,an,qua",t1:"ket:giao,an,qua",x1:"gia:dem,sung,giao"},
 /* tt · «Mật ước với Hoàng hậu» (tt_mat) */
 "tt_mat":{s1:"do:do,chung,giao",s2:"ket:qua,giao,anle",c1:"gia:giao,do,an",c2:"ket:nghe,anle,do",c3:"chong:giao,an,muu!",t1:"do:chung,giao,an",x1:"ket:chung,an,dem"},
 "tt_mat_5":{s1:"do:giao,do,anle",s2:"ket:qua,do,chung",s3:"do:giao,do,chung",c1:"do:do,muu,giao",c2:"chong:muu,do,qua!",t1:"gia:giao,an,chung",x1:"ket:giao,an,chung",x2:"ket:giao,an,chung"},
 "tt_mat_6":{s1:"an:dem,sung,giao!",s2:"an:sung,nghe,giao",c1:"an:giao,an,sung",c2:"an:trang,giao,sung",c3:"an:sung,dem,nghe",t1:"gia:giao,an,dem",x1:"an:giao,sung,an",x2:"an:dem,sung,giao"},
 "tt_mat_7":{s1:"ket:anle,giao,an",s2:"an:qua,giao,anle",s3:"ket:giao,anle,qua",c1:"an:giao,qua,anle",c2:"chong:do,muu,an!",c3:"an:dem,qua,giao",t1:"ket:anle,giao,an",t2:"an:sung,giao,anle",x1:"an:anle,trang,nghe",x2:"an:anle,trang,giao"},
 "tt_mat_8":{s1:"ket:giao,qua,do",s2:"chong:giao,anle,muu!",s3:"gia:qua,do,giao",c1:"gia:giao,an,chung",c2:"ket:chung,giao,an",c3:"gia:dem,sung,giao",t1:"ket:giao,trang,an",t2:"ket:giao,qua,an",x1:"ket:giao,qua,an",x2:"gia:qua,giao,an"},
 "tt_mat_9":{s1:"ket:giao,an,sung",s2:"do:giao,anle,do",s3:"ket:giao,an,anle",c1:"gia:giao,an,chung",c2:"do:giao,chung,do",c3:"do:giao,chung,do",t1:"ket:chung,giao,an",t2:"ket:chung,giao,an",x1:"ket:giao,an,chung",x2:"gia:giao,an,chung"},
 "tt_mat_10":{s1:"ket:giao,an,chung",s2:"ket:giao,an,muu",s3:"gia:giao,chung,qua",c1:"gia:giao,an,chung",c2:"dich:muu,chung,giao!",c3:"gia:giao,an,chung",t1:"an:dem,sung,chung",t2:"an:dem,sung,chung",x1:"ket:chung,dem,giao",x2:"gia:chung,dem,giao"},
 "tt_mat_11":{s1:"ket:giao,anle,an",s2:"ket:anle,giao,an",s3:"ket:qua,giao,an",c1:"gia:chung,giao,an",c2:"an:giao,trang,an",t1:"an:giao,an,sung",x1:"ket:giao,an,anle",x2:"ket:giao,qua,an"},
 /* tt · «Ruộng công bị nuốt» (tt_ruong; chapters 5–10 shared with tt_gia/tt_tho/tt_thu, same text → same tags) */
 "tt_ruong":{s1:"gia:giao,qua,do",s2:"do:chung,giao,qua",c1:"gia:giao,qua,do",c2:"gia:giao,an,qua",c3:"chong:qua,giao,an!",t1:"gia:dem,chung,sung",x1:"gia:dem,sung,chung"},
 "tt_ruong_5":{s1:"gia:dem,sung,giao",s2:"gia:qua,giao,an",c1:"chong:chung,do,dem!",c2:"gia:dem,giao,chung",t1:"gia:dem,do,chung",x1:"ket:giao,qua,do"},
 "tt_ruong_6":{s1:"ket:qua,giao,an",s2:"chong:dem,muu,giao!",c1:"gia:qua,chung,an",c2:"thai:anle,giao,an",t1:"dich:chung,giao,muu",x1:"do:do,chung,dem"},
 "tt_ruong_7":{s1:"an:dem,sung,nghe",s2:"an:trang,giao,dem",c1:"chong:chung,do,giao!",c2:"ket:anle,giao,chung",t1:"gia:dem,giao,sung",x1:"gia:dem,sung,nghe"},
 "tt_ruong_8":{s1:"do:do,giao,chung",s2:"an:nghe,dem,sung",c1:"chong:chung,anle,giao!",c2:"do:do,dem,chung",t1:"ket:giao,anle,an",x1:"gia:dem,sung,muu"},
 "tt_ruong_9":{s1:"do:do,qua,giao",s2:"chong:qua,giao,an",c1:"an:dem,sung,giao",c2:"chong:qua,do,dem",t1:"chong:giao,an,chung",x1:"chong:muu,chung,do!"},
 "tt_ruong_10":{s1:"ket:giao,anle,an",s2:"gia:nghe,anle,giao",c1:"gia:giao,anle,an",c2:"dich:chung,muu,giao",t1:"gia:dem,sung,giao",x1:"chong:do,muu,an!"},
 "tt_ruong_11":{s1:"ket:giao,di,an",s2:"do:do,giao,muu",c1:"chong:do,chung,giao!",c2:"gia:giao,dem,anle",t1:"do:do,muu,an",x1:"gia:muu,chung,giao"},
 /* tt · «Gả em gái cho võ tướng» (tt_gia) */
 "tt_gia":{s1:"gia:giao,qua,an",s2:"gia:giao,do,an",c1:"gia:giao,qua,an",c2:"gia:giao,chung,qua",c3:"gia:giao,di,qua",t1:"gia:dem,sung,giao",x1:"gia:dem,giao,qua"},
 "tt_gia_5":{s1:"gia:dem,sung,giao",s2:"gia:qua,giao,an",c1:"chong:chung,do,dem!",c2:"gia:dem,giao,chung",t1:"gia:dem,do,chung",x1:"ket:giao,qua,do"},
 "tt_gia_6":{s1:"ket:qua,giao,an",s2:"chong:dem,muu,giao!",c1:"gia:qua,chung,an",c2:"thai:anle,giao,an",t1:"dich:chung,giao,muu",x1:"do:do,chung,dem"},
 "tt_gia_7":{s1:"an:dem,sung,nghe",s2:"an:trang,giao,dem",c1:"chong:chung,do,giao!",c2:"ket:anle,giao,chung",t1:"gia:dem,giao,sung",x1:"gia:dem,sung,nghe"},
 "tt_gia_8":{s1:"do:do,giao,chung",s2:"an:nghe,dem,sung",c1:"chong:chung,anle,giao!",c2:"do:do,dem,chung",t1:"ket:giao,anle,an",x1:"gia:dem,sung,muu"},
 "tt_gia_9":{s1:"do:do,qua,giao",s2:"chong:qua,giao,an",c1:"an:dem,sung,giao",c2:"chong:qua,do,dem",t1:"chong:giao,an,chung",x1:"chong:muu,chung,do!"},
 "tt_gia_10":{s1:"ket:giao,anle,an",s2:"gia:nghe,anle,giao",c1:"gia:giao,anle,an",c2:"dich:chung,muu,giao",t1:"gia:dem,sung,giao",x1:"chong:do,muu,an!"},
 "tt_gia_11":{s1:"ket:giao,di,an",s2:"do:do,giao,muu",c1:"chong:do,chung,giao!",c2:"gia:giao,dem,anle",t1:"do:do,muu,an",x1:"gia:giao,an,qua"},
 /* tt · «Lễ thượng thọ của cha» (tt_tho) */
 "tt_tho":{s1:"do:chung,do,qua",s2:"do:do,qua,giao",c1:"chong:qua,giao,chung!",c2:"gia:qua,giao,an",c3:"gia:qua,giao,do",t1:"gia:dem,sung,giao",x1:"gia:giao,qua,di"},
 "tt_tho_5":{s1:"gia:dem,sung,giao",s2:"gia:qua,giao,an",c1:"chong:chung,do,dem!",c2:"gia:dem,giao,chung",t1:"gia:dem,do,chung",x1:"ket:giao,qua,do"},
 "tt_tho_6":{s1:"ket:qua,giao,an",s2:"chong:dem,muu,giao!",c1:"gia:qua,chung,an",c2:"thai:anle,giao,an",t1:"dich:chung,giao,muu",x1:"do:do,chung,dem"},
 "tt_tho_7":{s1:"an:dem,sung,nghe",s2:"an:trang,giao,dem",c1:"chong:chung,do,giao!",c2:"ket:anle,giao,chung",t1:"gia:dem,giao,sung",x1:"gia:dem,sung,nghe"},
 "tt_tho_8":{s1:"do:do,giao,chung",s2:"an:nghe,dem,sung",c1:"chong:chung,anle,giao!",c2:"do:do,dem,chung",t1:"ket:giao,anle,an",x1:"gia:dem,sung,muu"},
 "tt_tho_9":{s1:"do:do,qua,giao",s2:"chong:qua,giao,an",c1:"an:dem,sung,giao",c2:"chong:qua,do,dem",t1:"chong:giao,an,chung",x1:"chong:muu,chung,do!"},
 "tt_tho_10":{s1:"ket:giao,anle,an",s2:"gia:nghe,anle,giao",c1:"gia:giao,anle,an",c2:"dich:chung,muu,giao",t1:"gia:dem,sung,giao",x1:"chong:do,muu,an!"},
 "tt_tho_11":{s1:"ket:giao,di,an",s2:"do:do,giao,muu",c1:"chong:do,chung,giao!",c2:"gia:giao,dem,anle",t1:"do:do,muu,an",x1:"gia:qua,chung,giao"},
 /* tt · «Em trai thứ xuất» (tt_thu) */
 "tt_thu":{s1:"ket:nghe,qua,giao",s2:"gia:anle,giao,an",c1:"gia:giao,an,qua",c2:"gia:qua,giao,sung",c3:"gia:dem,nghe,giao",t1:"gia:dem,sung,nghe",x1:"gia:giao,sung,anle"},
 "tt_thu_5":{s1:"gia:dem,sung,giao",s2:"gia:qua,giao,an",c1:"chong:chung,do,dem!",c2:"gia:dem,giao,chung",t1:"gia:dem,do,chung",x1:"ket:giao,qua,do"},
 "tt_thu_6":{s1:"ket:qua,giao,an",s2:"chong:dem,muu,giao!",c1:"gia:qua,chung,an",c2:"thai:anle,giao,an",t1:"dich:chung,giao,muu",x1:"do:do,chung,dem"},
 "tt_thu_7":{s1:"an:dem,sung,nghe",s2:"an:trang,giao,dem",c1:"chong:chung,do,giao!",c2:"ket:anle,giao,chung",t1:"gia:dem,giao,sung",x1:"gia:dem,sung,nghe"},
 "tt_thu_8":{s1:"do:do,giao,chung",s2:"an:nghe,dem,sung",c1:"chong:chung,anle,giao!",c2:"do:do,dem,chung",t1:"ket:giao,anle,an",x1:"gia:dem,sung,muu"},
 "tt_thu_9":{s1:"do:do,qua,giao",s2:"chong:qua,giao,an",c1:"an:dem,sung,giao",c2:"chong:qua,do,dem",t1:"chong:giao,an,chung",x1:"chong:muu,chung,do!"},
 "tt_thu_10":{s1:"ket:giao,anle,an",s2:"gia:nghe,anle,giao",c1:"gia:giao,anle,an",c2:"dich:chung,muu,giao",t1:"gia:dem,sung,giao",x1:"chong:do,muu,an!"},
 "tt_thu_11":{s1:"ket:giao,di,an",s2:"do:do,giao,muu",c1:"chong:do,chung,giao!",c2:"gia:giao,dem,anle",t1:"do:do,muu,an",x1:"gia:giao,dem,qua"}
});
