/* EVENT-BUDGET table: reads evbudget-measure.js outputs → popups per game day + contests per day / per 7 days, by source.
   usage: node dev/measure/evbudget-table.js <a.json> [b.json ...]
   POPUP = a card that CAME to her (src ev: made while the world moved to a new buổi / day) — her own act results (src act) are counted apart.
   CONTEST = a card that invites her to / runs / ends a contest (thi thố). Source buckets (by pid / title) name who made the card;
   «D2» = the card was counted by the D2 cap (jevc evcKind not null, not fest), «bypass» = came to her without being counted. */
const fs=require('fs');
/* contest = the game's own rule (jevc evcIsCt): rk j71Day / j71Fest / j34R1 / j34R2 / j34Between, pid j71i / j71x, the watch-only day card (ctk),
   Tranh ghế open / round / between titles; older runs without rk fall back to the same titles + «· Thi » / «Hội thi» festival contest titles */
const CONTEST=r=>{const t=r[2],p=r[3],rk=r[13]||'';if(/kết quả/i.test(t))return false;return /^(j71Day|j71Fest|j34R1|j34R2|j34Between)$/.test(rk)||!!r[14]||/^j71[ix]$/.test(p)||/^Tranh ghế$|^Tranh ghế: |^Vòng [12]: /.test(t)||(r[13]===undefined&&/ · (Thi |Hội thi)/.test(t))};
function src(r){const t=r[2],p=r[3];
 if(CONTEST(r))return /^j71[ix]$/.test(p)||/Lời mời/.test(t)?'contest:invite':/^(Tranh ghế|Vòng)/.test(t)?'contest:tranh-ghe':'contest:day';
 if(r[4])return 'D2:'+r[4];
 if(/kết quả/i.test(t)&&/Hội thi|tranh ghế|Thi /i.test(t))return 'contest:result';
 if(r[9]==='news'||/^Tin /.test(t))return 'news';
 if(r[9]==='notice')return 'notice';
 if(/^e68|^q72|^rg|^j7c/.test(p))return 'opt-uncounted';
 if(/Ngươi bắt gặp/.test(t))return 'agent-seen(exempt)';
 if(p==='selxD'||/^Ngày thứ|Tiền truyện|Thân phận/.test(t))return 'story/selection';
 if(r[6])return 'must';
 if(r[5]>0)return 'choice-other:'+(p||t.slice(0,22));
 return 'info-other:'+(p||t.slice(0,22))}
const files=process.argv.slice(2);
for(const f of files){const o=JSON.parse(fs.readFileSync(f,'utf8'));
 const days=[],bySrc={},cDay=[],c7=[],two=[];let nLife=0,nDays=0,exT={},nPlay=0,nInv=0;const rkD={};
 for(const L of o.lives){const D=L.d1-L.d0;if(D<1)continue;nLife++;nDays+=D;const per={},cp={};
  for(const r of L.cards){if(r[15])continue/* evcCont: second step of the same card (Tranh ghế «giữa các vòng» inside the round card) */;if(r[11]!=='ev'&&!CONTEST(r))continue;const d=r[0]-L.d0;if(d>=D)continue;const s=src(r);per[d]=(per[d]||0)+1;bySrc[s]=(bySrc[s]||0)+1;
   if(/^contest:(day|tranh|invite)/.test(s)){cp[d]=(cp[d]||0)+1;(exT[s]=exT[s]||{})[r[2].replace(/\d+/g,'#').slice(0,40)]=1}}
  {const seen={};for(const r of L.cards){if(r[15]||!CONTEST(r))continue;const s=src(r),d=r[0]-L.d0;if(d>=D)continue;if(s==='contest:invite'){nInv++;continue}
   if(s==='contest:tranh-ghe'){if(/^Vòng 1/.test(r[2]))nPlay++;continue}if(!seen[d]){seen[d]=1;nPlay++}}}
  for(const r in (L.rk||{}))(rkD[r]=rkD[r]||[]).push(L.rk[r]);
  for(let d=0;d<D;d++){days.push(per[d]||0);cDay.push(cp[d]||0);if((cp[d]||0)>=2&&two.length<8)two.push(L.o+' d'+d+' x'+cp[d])}
  for(let d=0;d+7<=D;d+=7){let s=0;for(let k=d;k<d+7;k++)s+=cp[k]||0;c7.push(s)}}
 const st=a=>{const s=a.slice().sort((x,y)=>x-y),n=a.length||1;return `mean ${(a.reduce((x,y)=>x+y,0)/n).toFixed(2)} · p95 ${s[Math.floor(s.length*.95)]||0} · max ${s[s.length-1]||0}`};
 const hist=a=>{const h=[0,0,0,0,0,0];a.forEach(v=>h[Math.min(5,v)]++);return h.join('/')};
 console.log(`\n## ${f.split('/').pop()} (vp ${o.vp}) — ${nLife} lives, ${nDays} game days, pageErr ${o.pageErrorN}`);
 console.log(`popups/day (world cards, not her own act results): ${st(days)} · hist 0/1/2/3/4/5+ = ${hist(days)}`);
 console.log(`contests/day (invite + day card + Tranh ghế round): ${st(cDay)} · days with ≥2 = ${cDay.filter(x=>x>=2).length} ${two.join(', ')}`);
 console.log(`contests per 7 days: ${st(c7)}`);
 console.log(`contests per year (36 days): ${(nPlay*36/nDays).toFixed(2)} contest days (festival day card / feast card / one Tranh ghế run) · invitations ${(nInv*36/nDays).toFixed(2)}`);
 console.log('rank reached (game day, mean over lives that reached it · n): '+Object.keys(rkD).sort((a,b)=>a-b).map(r=>`r${r} ${(rkD[r].reduce((a,b)=>a+b,0)/rkD[r].length).toFixed(1)}·${rkD[r].length}`).join('  '));
 console.log('by source (cards over all days, /day):');
 Object.entries(bySrc).sort((a,b)=>b[1]-a[1]).forEach(([k,v])=>console.log(`  ${k.padEnd(44)} ${String(v).padStart(5)}  ${(v/nDays).toFixed(2)}`));
 for(const k in exT)console.log('  ex '+k+': '+Object.keys(exT[k]).slice(0,6).join(' | '))}
