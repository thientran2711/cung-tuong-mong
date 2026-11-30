/* KHOST REACH (F-KHOST, PLAYSTOP host cover 29/11, flight build 64444069): the kit panel's options are always reachable in HOST mode — the phone /
   Fold COVER canvas (?khost=1, narrow portrait 412x1058 / 452x1158 → the 1180x820 design frame scaled + rotated 90° inside #krotf).
   = dev/test/kpanel-reach.js run in host mode (its hostWrap: frame evaluate, design-space taps mapped through #krotf's transform, wheel unrotated),
   incl. the two host-cover dead ends: (3d) s22m «Lễ Phật đản» — .kdreach fired but the dialog was not bounded (options at y 1292+ of 820);
   (3e) s22m «Nghỉ ngơi» / F-OFFLINE-QA2 maid lives — a stripped talk-stage hand below the frame that the guard skipped forever.
   usage: node dev/test/khost-reach.js <site root url> [WxH,...]   default 452x1158,412x1058   (exit 1 on any FAIL)
   MUTATE (LIVE 64444069): (3d) + (3e) FAIL 0/4. */
const {spawnSync}=require('child_process');const [,,URL,SIZES]=process.argv;if(!URL){console.error('usage: node dev/test/khost-reach.js <url> [WxH,...]');process.exit(2)}
const u=URL.replace(/[?&]khost=\d/,'');const host=u+(u.includes('?')?'&':'?')+'khost=1';
const r=spawnSync(process.execPath,[require('path').join(__dirname,'kpanel-reach.js'),host,SIZES||'452x1158,412x1058'],{stdio:'inherit',env:Object.assign({},process.env,{KPR_HOST:'1'})});process.exit(r.status==null?1:r.status);
