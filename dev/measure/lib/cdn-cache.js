/* BUOI-PERF step 2: pictures from the CDN through a local disk cache, so a measuring run sees what a player's device sees (pictures in the SW cache, decoded
   in time) instead of every picture failing (the old abort-all route makes jscrv run its heavy late guard and inflates style recalcs).
   route(ctx,dir): every request to the CDN host (jcdn IMG_BASE) is served from <dir>; a miss is fetched once with curl (honours the session proxy) and kept.
   Every other non-local request is aborted, as before. Both builds read the same cached bytes. */
const fs=require('fs'),path=require('path'),{execFile}=require('child_process'),crypto=require('crypto');
const HOST=/^https:\/\/ctm-img\.victoria-tntt\.workers\.dev\//;
const TYPES={webp:'image/webp',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',json:'application/json',mp3:'audio/mpeg',ogg:'audio/ogg',m4a:'audio/mp4',mp4:'video/mp4',webm:'video/webm',svg:'image/svg+xml',woff2:'font/woff2'};
const inflight=new Map();
function get(url,dir){const k=crypto.createHash('sha1').update(url).digest('hex');const f=path.join(dir,k);const ext=(url.split('?')[0].split('.').pop()||'').toLowerCase();
 if(fs.existsSync(f))return Promise.resolve({f,ext,st:+(fs.existsSync(f+'.st')?fs.readFileSync(f+'.st','utf8'):200)});
 if(inflight.has(k))return inflight.get(k);
 const p=new Promise(res=>execFile('curl',['-s','-L','--max-time','60','-o',f+'.tmp','-w','%{http_code}',url],(e,out)=>{const st=+String(out||'0').trim()||0;
  if(st&&fs.existsSync(f+'.tmp')){fs.renameSync(f+'.tmp',f);fs.writeFileSync(f+'.st',String(st))}res({f,ext,st})}));inflight.set(k,p);return p}
async function route(ctx,dir){fs.mkdirSync(dir,{recursive:true});
 await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),async r=>{const url=r.request().url();
  if(!HOST.test(url))return r.abort();try{const g=await get(url,dir);if(!g.st||!fs.existsSync(g.f))return r.abort();
   return r.fulfill({status:g.st,body:fs.readFileSync(g.f),headers:{'content-type':TYPES[g.ext]||'application/octet-stream','access-control-allow-origin':'*','cache-control':'max-age=31536000'}})}catch(e){return r.abort()}})}
module.exports={route};
