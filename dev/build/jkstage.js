/* ===== KIT §102 kitStage «SÂN KHẤU KHÔNG KHUNG» — the ONE layout of every event-choice screen that holds a hand of cards (KIT §101 kitHand)
   Owner 24/11 ~15:15Z mẫu 1 «Bàn bài» (a) «no event frame first — the event opens straight into the animation» (c) «speaker left / her right»
   + 25/11 ~21:50Z (verbatim, via MAIN 146): «… không có còn cái kiểu là khung giao diện như thế này, mà là chỉ là hình nhân vật xuất hiện cùng với
   những cái thông tin … làm lại cái khung giao diện chung, như là một cái kit chuẩn chung … để bất kỳ một cái khung nào xuất hiện thì mình cũng đều
   lấy từ cái kit đó ra để làm như nhau» (KK32, review/kit-stage).
   ONE rule, whole family (laws 9/11): a #modal dialog whose option list became a hand (`.dlg.khdlg` > `.opts.khand`, jkhand) turns into a STAGE:
   - no panel box: the dialog takes the scene layer between the top bar and the tab bar (kscnGeo, §93.1), transparent, no frame / border / shadow;
   - the event's own picture (the band of the frame, `.k3ev` / `.kdlgart`) is the BACKGROUND of the whole layer (clear, bright; a soft shade only
     under the hand); no picture → the warm kit stage colour;
   - the SPEAKER (the frame's figure `.kszfig`) stands full body on the LEFT, HER figure (kitFigOf(S)) full body on the RIGHT (layout A, §93.4);
   - the title = a small plaque on top; the story (faces row + lines, `.kpmain`) = a LIGHT speech box (soft paper, thin edge, no heavy panel) between
     the two figures (iPad); on one page (Fold) a slim band that never covers a face or the upper half of a body: «foot» = just above the hand,
     «top» = under the plaque with the figures below it (KIT_STAGE.fold); it scrolls inside itself when long (owner OD 24/11 ~15:15Z (d), 25/11 ~21:50Z);
   - the hand lies at the foot of the layer across the whole width (kitHand lays the cards for that width); the details plate sits above the
     lifted card, under the faces.
   - Motion (transform / opacity only, kitHandStill = none): the picture settles, the speaker walks in from the left, she from the right, the
     speech box drops in, then kitHand deals.
   Data / taps are unchanged: the same #modal, the same buttons, the same choose path (chooseM). Numbers: geometry knobs only (KIT_STAGE). */
const KIT_STAGE={pickCol:.42/* §102.3 iPad: place lines column share */,pickBand:.34/* §102.3 Fold: place lines band height share */,pickGap:14,pad:8,sealGap:8/* (a)[3] px between the plaque and the seal */,fig:[.98,.98]/* figure height share of the room [fold,ipad] */,feetIn:.30/* share of the hand height the feet may stand behind the cards */,
 faceK:.19/* the face band = top share of the painted figure */,midMin:420/* px between the figures for the speech box beside them (else it goes under the faces) */,
 boxMaxW:[720,760],plateW:560,sayW:460/* iPad speech bubble */,fold:"foot"/* one-page (Fold) speech place: "foot" = a slim subtitle band over the figures' lower half, just above the hand | "top" = a slim band under the title plaque, the figures stand below it (owner 25/11 ~21:50Z «chỉ là hình nhân vật xuất hiện cùng với những cái thông tin»; MAIN 146 picks; html[data-kstfold] overrides for the review pair) */,talkIds:["adStroll","rcvHelp","thbirthday","cmTt","cmTd","vnight"]/* §102.2 the events that are a CONVERSATION (a person speaks to her; MAIN 148 25/11 ~23:45Z): their Q item pid = talk:1 */,bodyK:.45/* the speech never covers the top half of a painted figure (one page) */,topCap:.30/* "top": the band takes at most this share of the layer */,inMs:[620,520,300],veil:"linear-gradient(to bottom,rgba(20,12,8,0) 55%,rgba(20,12,8,.34) 100%)"};
(function(){try{const st=document.createElement("style");st.id="kit-stage";st.textContent=`
html body #modal.kstg{background:transparent!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage{position:fixed!important;left:var(--kstL)!important;top:var(--kstT)!important;width:var(--kstW)!important;height:var(--kstH)!important;max-width:none!important;max-height:none!important;min-height:0!important;
 margin:0!important;padding:0!important;border:0!important;border-radius:var(--k-rad,12px)!important;box-shadow:none!important;background:#5a3c28!important;overflow:hidden!important;transform:none!important;display:block!important;outline:0!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage::before,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage::after{display:none!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage>.kstg-bg{position:absolute;inset:0;z-index:0;background-size:cover;background-position:center;pointer-events:none}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage>.kstg-veil{position:absolute;inset:0;z-index:0;background:${KIT_STAGE.veil};pointer-events:none}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage>.kph{position:absolute!important;z-index:6;top:${KIT_STAGE.pad}px!important;left:50%!important;transform:translateX(-50%)!important;width:max-content!important;max-width:calc(100% - 96px)!important;
 margin:0!important;padding:5px 16px!important;min-height:0!important;border:1px solid var(--gold,#b8901f)!important;border-radius:999px!important;background:#fbf1e6eb!important;box-shadow:0 3px 12px #0004!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage>.kph:has(>.kit-x){padding-right:54px!important}/* KK35: the plaque ✕ never sits over the title */
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage>.kph .kptitle{white-space:normal!important;font-size:1.02rem!important;line-height:1.25!important;text-align:center}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage>.kseal{position:absolute!important;z-index:6}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage>#mb{position:absolute!important;inset:0!important;z-index:1;margin:0!important;padding:0!important;max-height:none!important;height:auto!important;overflow:visible!important;background:none!important;border:0!important;display:block!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage>#mr,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage>h2{display:none!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .k3body{position:static!important;display:block!important;height:auto!important;padding:0!important;margin:0!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .k3right{position:static!important;display:block!important;width:auto!important;height:auto!important;overflow:visible!important;padding:0!important;margin:0!important;max-height:none!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .k3ev,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kdlgart,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kevav,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kscue,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .k3body>.k3mpic,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage.kstalk .k3body>.k3main.k3mpor/* r11 keeper 23: a two-person talk — the speaker stands full body with her name on box L; her portrait card covered that figure on Fold */,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpsubj.kes/* r11 keeper 23: a two-person talk too — its speaker stands full body on the left with her name on box L; the asker tile covered that figure on Fold *//* r11 K-SCENE-NOFIG (owner 02/12 ~13:10Z «có cái hình nền này rồi mình sẽ không có hiện cái hình nhân vật nữa»): the Việc nhờ asker standing column (.kpsubj.kes, kitDpFit) never stands over the scene of an event stage; his face + name go to the info box (K-SPK-FACE) */,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpsubj.kpiart/* + a person-less frame's main picture (.k3mpic, «Tin báo») */ /* KK35: a head-art band (kitPanel headArt, «Mục tiêu chương») IS the stage background — never a framed tile too (K-KDTX-BAND family) */{display:none!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kstg-fig{position:absolute!important;z-index:2;left:var(--fx)!important;top:var(--fy)!important;width:var(--fw)!important;height:var(--fh)!important;margin:0!important;padding:0!important;
 display:block!important;overflow:visible!important;pointer-events:none;background:none!important;border:0!important;max-width:none!important;max-height:none!important;flex:none!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kszfig{display:none!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kstg-fig.kstg-nofig{visibility:hidden!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kstg-fig>img{position:absolute!important;left:0!important;top:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;min-height:0!important;object-fit:contain!important;object-position:50% 100%!important;filter:drop-shadow(0 4px 10px #0005)}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kstg-fig>.kt3{position:absolute!important;left:50%!important;top:var(--tagy,0px)!important;transform:translate(-50%,-100%)!important;width:max-content!important;max-width:14em!important;z-index:3;margin:0!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kt3 .knr{background:#fffaf0e8;border:1px solid var(--gold,#b8901f);border-radius:8px;padding:1px 8px;box-shadow:0 2px 6px #0003}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain{position:absolute!important;z-index:4;left:var(--bx)!important;top:var(--by)!important;width:var(--bw)!important;max-height:var(--bh)!important;height:auto!important;min-height:0!important;margin:0!important;
 overflow-y:auto!important;overscroll-behavior:contain;padding:8px 14px!important;background:#fbf1e6d6!important;border:1px solid #b8901f99!important;border-radius:12px!important;box-shadow:0 2px 10px rgba(0,0,0,.18)!important;display:block!important;flex:none!important;-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain>.faces{display:flex!important;flex-wrap:wrap!important;gap:6px 14px!important;justify-content:flex-start!important;align-items:center!important;margin:0 0 6px!important;height:auto!important;min-height:0!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain>.faces>figure{display:flex!important;max-width:none!important;flex:0 0 auto!important;height:auto!important;flex-direction:row!important;align-items:center!important;gap:6px!important;width:auto!important;min-width:0!important;margin:0!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain>.faces .pframe,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain>.faces .pfwrap{--kffw:34px;width:34px!important;height:auto!important;flex:0 0 34px!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain>.faces figcaption,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain>.faces figcaption>*{width:auto!important;max-width:16em!important;flex:0 1 auto!important;height:auto!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain>.faces img{max-width:34px!important;max-height:46px!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain>.faces .pfnm,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain>.faces .pcname,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain>.faces .kfnm{font-size:.82rem!important;text-align:left!important;margin:0!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .opts.khand{position:absolute!important;z-index:5;left:0!important;right:0!important;bottom:4px!important;top:auto!important;width:auto!important;margin:0!important;max-height:none!important;overflow:visible!important;background:none!important;border:0!important;box-shadow:none!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage>.khplate{z-index:7}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain.kstg-foot>.faces{flex-wrap:nowrap!important;gap:4px 10px!important;margin:0 0 4px!important;overflow:hidden}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain.kstg-foot>.faces .pframe,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain.kstg-foot>.faces .pfwrap{--kffw:26px;width:26px!important;flex:0 0 26px!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain.kstg-foot>.faces img{max-width:26px!important;max-height:36px!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain.kstg-foot>.faces .pfnm,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain.kstg-foot>.faces .pcname,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain.kstg-foot>.faces .kfnm{font-size:.72rem!important;line-height:1.1!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain.kstg-foot .kfacts>.kfact{font-size:.9rem;line-height:1.35;padding-block:1px!important}/* one page «foot»: a slim band — the faces row is one small line, the lines a touch tighter, so a usual story reads without scrolling */
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain{transition:opacity .16s ease-out}
html body #modal#modal#modal#modal#modal.kstg .dlg.dlg.kstage:has(>.khplate:not([hidden])) .kpmain.kpmain:not(.kstg-foot){max-height:var(--bhL,var(--bh))!important}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage .kpmain>.faces>figure.kstg-dup{display:none!important}/* the speaker standing on the stage carries his own name tag: his face is not repeated in the story's faces row (KK34, duplicate «Hoàng thượng») */
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage:has(>.khplate:not([hidden])) .kpmain.kstg-foot{opacity:0;visibility:hidden;pointer-events:none}
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage.khsayoff:has(>.khplate:not([hidden])) .kpmain:not(.kstg-foot):not(.ksay){opacity:0;visibility:hidden;pointer-events:none}/* r8 (OD 30/11 ~13:05Z): the centred card stands over the story box → the box gives way while the card is up (the plate turning back brings it back) *//* one page «foot»: the lifted card's plate takes the band's place (✕ brings the story back) */
html body #modal#modal#modal#modal#modal.kstg .dlg.kstage.khup .kpmain{display:flow-root!important}html body #modal#modal#modal#modal#modal.kstg .dlg.kstage.khup .kpmain>.faces.kstg-spk{float:left!important;display:block!important;margin:0 10px 0 0!important}html body #modal#modal#modal#modal#modal.kstg .dlg.kstage.khup .kpmain>.faces.kstg-spk,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage.khup .kpmain>.faces.kstg-spk figure,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage.khup .kpmain>.faces.kstg-spk figcaption{width:max-content!important;max-width:none!important}html body #modal#modal#modal#modal#modal.kstg .dlg.kstage.khup .kpmain>.faces.kstg-spk,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage.khup .kpmain>.faces.kstg-spk figure,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage.khup .kpmain>.faces.kstg-spk figcaption,html body #modal#modal#modal#modal#modal.kstg .dlg.kstage.khup .kpmain>.faces.kstg-spk .knr{margin-top:0!important;margin-bottom:0!important;padding-top:0!important;padding-bottom:0!important;min-height:0!important;height:auto!important;line-height:1.35!important;display:block!important}html body #modal#modal#modal#modal#modal.kstg .dlg.kstage.khup .kpmain>.faces.kstg-spk .knr{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;width:max-content!important;max-width:none!important;align-items:baseline!important;column-gap:6px!important}/* the tag on ONE line (rank · name), the story text flows beside it */html body #modal#modal#modal#modal#modal.kstg .dlg.kstage.khup .kpmain>.faces.kstg-spk .knr>*{display:inline!important;white-space:nowrap!important;margin:0 6px 0 0!important;line-height:1.3!important}/* K-SPK-FACE r6 = K-FLIP-MOVE (KIT §101.10b, MAIN 219 LOOK GATE «card flip → MOVE», OD L2429 the visitor keeps face + name; CANON OVERWRITE of r5 «the portrait steps aside»): while an enlarged card is up (.khup) the speaker PORTRAIT + its rank · name tag STAY, floated at the story's left (the story runs beside it); the turned card is placed clear of both (jkhand kitHandKeep) */`;document.head.appendChild(st)}catch(e){}})();
function kstgWants(dl,g){try{if(!(dl&&dl.matches&&dl.matches("#modal .dlg")&&!dl.closest(".pc,.kpdlg")))return false;/* RING-BUILD-5: a card that holds a kit picker (kitPicker, today only the new-game card's «Dung mạo») stays a card — on the stage the speech box lay over the picker and no face could be tapped */if(dl.querySelector(":scope>#mb .kpick"))return false;if(g)return g.closest(".dlg")===dl&&kitHandWants(g);return !!dl.querySelector(":scope>#mb .opts.khand")}catch(e){return false}}
function kstgGeo(){try{if(typeof kscnGeo==="function")return kscnGeo()}catch(e){}return{t:0,H:innerHeight,L:0,R:0,w:innerWidth}}
/* ONE bg-key rule for every event (KIT §102.1; Foreman C ROOT 3 KIT REQUEST via MAIN 146 25/11 22:35Z): the stage background =
   (1) the Q item's own `bg` key (img/<bg>.webp), (2) a MAJOR EVENT with no own picture key → its painted scene (KIT_EVBG, by the title words),
   (3) the event's own picture (the frame band), (4) the warm kit stage colour. A key whose picture is not on the CDN yet falls through (never a broken picture).
   kitEvBg(m) is exported so every scene host (kitScene.open bg, §93.1) reads the same rule. */
const KIT_EVBG=[[/(tấn phong|sắc phong)/i,"selx-tanphong"],[/(lập hậu|sách phong)/i,"selx-laphau"],[/(hòa thân)/i,"selx-hoathan"],[/(thắng trận|khải hoàn)/i,"selx-thangtran"]];
/* review/art-event (ART-EVENT, owner 25/11: the thbirthday banquet too busy behind the dialogue on iPad): an event whose own band picture is too busy for a stage gets a calm painted stage by its PEND id (Q item pid) */
const KIT_EVBG_PID={thbirthday:"ev-bg-thanhtho-calm",adStroll:"ev-bg-vuon-calm",cmTt:"ev-bg-tamthat-calm",rcvHelp:"ev-bg-tamthat-calm",cmLand:"ev-bg-hanhlang-calm",cmTd:"ev-bg-tangia-calm"};/* ART-EVENT2: quiet talks get a calm place picture (no people, open centre) instead of the busy ev-yen-tiec band: garden path · her side chamber · corridor · Tân Giả khố yard */
function kitEvBg(m){try{const ok=src=>{try{return typeof KIT_CDNHAVE!=="undefined"&&!!KIT_CDNHAVE&&KIT_CDNHAVE.has(String(src).replace(/^.*?(?=img\/)/,""))}catch(e){return false}};/* the CDN index (jevban KIT_CDNHAVE): a key not published yet = not used */if(m&&m.bg){const s=/\//.test(m.bg)?m.bg:"img/"+m.bg+".webp";if(ok(s))return s}
 if(m&&m.pid&&KIT_EVBG_PID[m.pid]){const s="img/"+KIT_EVBG_PID[m.pid]+".webp";if(ok(s))return s}
 const t=String(m&&(m.t||m.title)||"").replace(/<[^>]+>/g," ");for(const [re,k] of KIT_EVBG)if(re.test(t)){const s="img/"+k+".webp";if(ok(s))return s}}catch(e){}return""}
/* KK36 (MAIN 151 look of 893613ee, «Tin báo» Fold flat dark brown; law 11 = every stage caller): no event picture → the painting of the place she is in
   right now (the same #scimg picture the home stage shows: SCIMG[placeOf(S.place).sc], season × buổi via scnSync); the flat kit colour is never shown */
function kstgPlacePic(){try{if(typeof scnSync==="function")scnSync();const P=typeof placeOf==="function"&&S?placeOf(S.place):null;const f=P&&typeof SCIMG==="object"&&(SCIMG[P.sc]||SCIMG.rv);if(f)return "img/"+f+".webp"}catch(e){}
 try{const s=getComputedStyle(document.getElementById("scimg")).backgroundImage||"";const u=/url\(["']?([^"')]+)/.exec(s);if(u)return u[1]}catch(e){}return""}
function kstgPic(dl){try{const m=typeof Q!=="undefined"&&Q[0];const k=kitEvBg(m);if(k)return k;const im=dl.querySelector(".k3ev img,.kdlgart img,.kpiart img,.k3mpic img");return im&&(im.currentSrc||im.src)||kstgPlacePic()}catch(e){return kstgPlacePic()}}
try{window.kitEvBg=kitEvBg;window.KIT_EVBG=KIT_EVBG;window.KIT_EVBG_PID=KIT_EVBG_PID}catch(e){}
/* the two full figures of the stage (made once per dialog): the SPEAKER = the frame's speaker (Q item .who; else the frame's figure picture), with
   the frame's own name tag; HER = kitFigOf(S) (right tier / age band / dress), unless she is the speaker */
function kstgFig(mb,cls,src,tagHTML){const grey=!!src&&typeof KIT_GREYSRC!=="undefined"&&KIT_GREYSRC.test(src);if(grey)src="";/* KK36: the grey stand-in (§59.1 silhouette) never stands on the stage */
 let f=mb.querySelector(":scope>."+cls);if(f){const im=f.querySelector("img");if(im&&src&&im.getAttribute("src")!==src){f.classList.remove("kstg-nofig");im.src=src;/* WHITE-VEIL-2 (KIT §97.4): the new picture waits in place on its kit ground and fades in (never a hidden / empty slot); failed = kstg-nofig */kstgLate(mb.closest(".dlg"),im)}if(grey){f.remove();return null}return f}if(!src)return null;
 f=document.createElement("div");f.className="kstg-fig "+cls;f.setAttribute("aria-hidden","true");const im=document.createElement("img");im.alt="";im.decoding="async";im.crossOrigin="anonymous";im.src=src;f.appendChild(im);
 if(tagHTML){const tg=document.createElement("div");tg.className="kt3";tg.innerHTML=tagHTML;f.appendChild(tg)}mb.appendChild(f);kstgLate(mb.closest(".dlg"),im);return f}
/* WHITE-VEIL-2 (KIT §97.4, owner 29/11 «màn hình trắng»): a stage figure NEVER waits hidden for its picture. It stands AT ONCE on its kit ground (jph §59.1 silhouette glow,
   kitFigLate), the picture fades in when decoded (never half-painted: its content stays off until decoded); when it loads the stage re-lays with its painted box (KST_OB);
   a picture jcdn gave up on = kstg-nofig (as before) */
function kstgLate(dl,im){try{if(!im||(im.complete&&im.naturalWidth)||im.__kstL===im.getAttribute("src"))return;im.__kstL=im.getAttribute("src");
 if(typeof kitFigLate==="function")kitFigLate(im,()=>{try{if(dl&&dl.isConnected){kstgPlace(dl);kstgReplate(dl)}}catch(e){}},()=>{try{im.parentNode.classList.add("kstg-nofig")}catch(e){}})}catch(e){}}
function kstgFigs(dl,mb){try{const m=typeof Q!=="undefined"&&Q&&Q[0]||null;let who=m&&m.who&&typeof m.who==="object"?m.who:null;
 /* KK36 (vlnvp: the speaker slot showed HER): a FACE object (pEunCourt / pMaid style {src,nm}) is resolved to the real person it names (kitWhoPerson, jksize) — his own figure + tag */
 let own="";if(who&&who.src&&!who.kind){const r=typeof kitWhoPerson==="function"?kitWhoPerson(who):who;if(r&&r!==who&&!(r.src&&!r.kind)){who=r;try{const d=document.createElement("div");d.innerHTML=kszFigHtml(r);const k=d.querySelector(".kt3");own=k?k.innerHTML:""}catch(e){}}else who=null}
 const old=mb.querySelector(".kszfig");
 let src="";try{if(who&&who!==S&&typeof kitFigOf==="function")src=kitFigOf(who)}catch(e){}if(!src){const im=old&&old.querySelector("img");src=im&&(im.getAttribute("src")||"")||""}
 const tg=old&&old.querySelector(".kt3");kstgFig(mb,"kstg-sp",who===S?"":src,own||(tg?tg.innerHTML:""));
 let me="",me2skip=0;try{me=typeof kitFigOf==="function"?kitFigOf(S):(typeof figFor==="function"?figFor(S):"")}catch(e){}{const pk0=kstgPickWants();let sp0=mb.querySelector(":scope>.kstg-sp");const sq=s=>String(s||"").replace(/^.*img\//,"");if(sp0&&me&&sq((sp0.querySelector("img")||{}).getAttribute&&sp0.querySelector("img").getAttribute("src"))===sq(me)){sp0.remove();sp0=null}/* KK36 dedupe first: a «speaker» that is HER is no speaker */if(pk0||(!kstgTalkWants(dl)&&sp0))me2skip=1}if(!me2skip)kstgFig(mb,"kstg-me",me,"");
 /* KK36 (STG scan: 12 story frames tt1–3, td1, nc1, ge1, prep, phoenix, thInv, vl* had HER on both sides): a frame with no other speaker keeps only HER figure */
 const sp=mb.querySelector(":scope>.kstg-sp"),spi=sp&&sp.querySelector("img"),strip=s=>String(s||"").replace(/^.*img\//,"");if(sp&&spi&&me&&strip(spi.getAttribute("src"))===strip(me))sp.remove();
 /* §102.7 ONE FIGURE (owner OD 26/11 ~18:55Z «Mình chỉ cần một người đứng ở đó lúc đó là được rồi. 2 người xuất hiện chỉ khi nào mà đó là cuộc hội thoại giữa 2 người»):
    only a DIALOGUE (§102.2, kstgTalkWants) has two figures; any other stage keeps ONE — the speaker when there is one (her figure never walks in), else her.
    A thẻ gỗ place card (§102.3, kind "pick") has no figure at all: the place painting + its signpost. */
 const two=kstgTalkWants(dl),pk=kstgPickWants(),sp2=mb.querySelector(":scope>.kstg-sp"),me2=mb.querySelector(":scope>.kstg-me");
 /* §102.7 NO FIGURE ON AN EVENT STAGE (owner OD 26/11 ~22:07Z, verbatim: "những cái khung sự kiện thế này là mình bỏ cái hình nhân vật luôn, mình chỉ để cái nền của sự kiện cho nó đẹp thôi, rồi sau đó hiện mấy cái lá bài và cái khung thông tin ở trên"; CANON OVERWRITE of «one figure»):
    a Bàn bài / thẻ gỗ event stage = the event background + the cards + the info box; figures stand only in a DIALOGUE (§102.2, two people talking). */
 if(!two){if(sp2)sp2.remove();if(me2)me2.remove()}
 /* K-SPK-FACE (KIT §102.7b; B-MAID-ACCUSE KIT REQUEST, OD L2429 24/11 ~22:08Z «whoever comes to find her is ALWAYS shown with face + name», standard size; with
    OD 26/11 ~22:07Z «no figure on an event stage»): the person who speaks on an event stage (Q item .who: a consort, a household maid / eunuch …) stands in the
    INFO BOX as the kit face + rank/name tag of the faces row (the .faces part every story uses, j3) — before: no face and no name at all (figures are removed above).
    Not in a dialogue (two figures carry their own tags), not when the story already names that face, not for HER. */
 try{const pm=mb.querySelector(".kpmain"),w0=m&&m.who&&typeof m.who==="object"?m.who:(()=>{/* r11 K-SCENE-NOFIG: no .who but an asker column (kitStagePeople, hidden on the stage) = that person speaks */try{const k=dl.querySelector(".kpsubj.kes");if(!k||k.getClientRects().length||typeof kitStagePeople!=="function")return null;return kitStagePeople(m).find(x=>x&&x!==S&&x.name)||null}catch(e){return null}})();let pr=w0&&typeof kitWhoPerson==="function"?kitWhoPerson(w0):w0;if(pr&&pr.src&&!pr.kind&&!pr.name)pr=null;
  const old=pm&&pm.querySelector(":scope>.faces.kstg-spk");if(two||!pm||!w0||pr===S||!pr){if(old)old.remove()}else if(!old){const [r,nm]=typeof kszRankName==="function"?kszRankName(pr):["",pr.name||""];const fo=w0.src?w0:(typeof pFor==="function"?pFor(pr):w0);
   const T=x=>String(x||"").replace(/<[^>]+>/g,"").replace(/\s+/g,"");const have=[...pm.querySelectorAll(":scope>.faces>figure figcaption")].concat([...(mb.closest(".dlg")||mb).querySelectorAll(".kpsubj>figcaption")].filter(c=>c.getClientRects().length)/* r11: a hidden asker column (K-SCENE-NOFIG) shows no name *//* r8: the dialogue asker standing with his name (.kpsubj figure + figcaption.kpsn) is already shown with face + name — no second face in the story */).some(c=>nm&&T(c.innerHTML).includes(T(nm)));
   if(!have&&nm){const d=document.createElement("div");d.className="faces kstg-spk";d.innerHTML=`<figure>${pframe(Object.assign({},fo,{rw:""}))}<figcaption>${typeof kitNameRank==="function"?kitNameRank(r,nm,fo.col):`<b>${nm}</b>`}</figcaption></figure>`;pm.prepend(d)}}}catch(e){console.error("kstg spk face",e)}
 }catch(e){console.error("kstgFigs",e)}}
/* §102.3 kind "pick" (KIT §101.9 kitKind): the frame's choices are THẺ GỖ TREO on the stage, never a hand */
function kstgPickWants(){try{return typeof kitKind==="function"&&typeof Q!=="undefined"&&kitKind(Q[0])==="pick"}catch(e){return false}}
/* the painted part of a figure picture (opaque box, §93.2 kscnOpaque) — cached per picture */
const KST_OB=new Map();function kstgOb(im){try{const k=im&&(im.currentSrc||im.src);if(!k)return null;if(KST_OB.has(k))return KST_OB.get(k);if(!im.complete||!im.naturalWidth)return null;const o=typeof kscnOpaque==="function"?kscnOpaque(im):{l:0,r:1,t:0,b:1};KST_OB.set(k,o);return o}catch(e){return null}}
/* turn the dialog into the stage (classes + background + her figure); idempotent */
function kstgOn(dl,g){try{if(!kstgWants(dl,g))return false;const M=document.getElementById("modal"),mb=dl.querySelector(":scope>#mb");if(!mb)return false;
 const G=kstgGeo();dl.style.setProperty("--kstL",G.L+"px");dl.style.setProperty("--kstT",G.t+"px");dl.style.setProperty("--kstW",G.w+"px");dl.style.setProperty("--kstH",G.H+"px");
 if(M)M.classList.add("kstg");document.body.classList.add("kscn-on");if(M&&M.__kstFresh){M.__kstFresh=0;dl.__kstNew=1}/* every open (a reopened dialog keeps its own classes, the layer's are reset on close) */
 if(!dl.classList.contains("kstage")||!dl.querySelector(":scope>.kstg-bg")){dl.classList.add("kstage");
  const bg=document.createElement("div");bg.className="kstg-bg";const v=document.createElement("div");v.className="kstg-veil";dl.prepend(v);dl.prepend(bg);dl.__kstNew=1}
 const bg=dl.querySelector(":scope>.kstg-bg"),pic=kstgPic(dl);if(bg&&pic&&bg.dataset.src!==pic){bg.dataset.src=pic;const pl=kstgPlacePic();/* KK36: the place painting lies UNDER the event picture — while the event picture is still on its way the stage shows the place she is in, never the flat colour */bg.style.backgroundImage=`url("${pic}")`+(pl&&pl!==pic?`, url("${pl}")`:"")}
 kstgFigs(dl,mb);return true}catch(e){console.error("kstgOn",e);return false}}
/* place the figures, the speech box and the hand inside the layer (px, layer-local) */
/* r4 (B-KIT-ROWS-14, kit-hand-clip Fold probe): a late re-lay of the stage (pictures / fonts ready, a late figure) moves the story box — a card already turned is placed again in the new room (else it keeps a room measured on the old layout and clips its text, law 10) */
function kstgReplate(dl){try{if(!dl||!dl.isConnected)return;const z=dl.querySelector(":scope>.khplate:not([hidden])"),L=(z&&z.__khFor&&z.__khFor.isConnected&&z.__khFor)||dl.querySelector(".opts.khand>button.klift");if(L)kstgPlate(L)}catch(e){}}
function kstgPlace(dl){try{if(!dl||!dl.classList.contains("kstage"))return;const K=KIT_STAGE,ip=(()=>{try{return kitView().pages===2?1:0}catch(e){return document.documentElement.classList.contains("kv2")?1:0}})();
 const W=dl.clientWidth,H=dl.clientHeight;if(!W||!H)return;const mb=dl.querySelector(":scope>#mb"),g=mb&&mb.querySelector(".opts.khand");if(!g)return;
 const hd=dl.querySelector(":scope>.kph"),sl=dl.querySelector(":scope>.kseal");
 if(sl){sl.style.setProperty("right",K.pad+"px","important");sl.style.setProperty("left","auto","important");sl.style.setProperty("top",K.pad+"px","important")}
 /* MAIN 219 LOOK 07:55Z (a)[3] (law 10): the centred plaque never runs under the seal — its widest = the stage width minus the seal's band on BOTH sides (it stays centred) */
 if(hd){const sw=sl&&sl.getClientRects().length?sl.offsetWidth:0;hd.style.setProperty("max-width",Math.max(160,W-2*(K.pad+sw+K.sealGap))+"px","important")}
 const T0=(hd&&hd.getClientRects().length?hd.offsetTop+hd.offsetHeight:K.pad)+6;
 const tk=kstgTalkOn(dl,g),hH=tk&&(ip||dl.classList.contains("kspick"))?0:(/* §95.6: a talk keeps the hand's room (its cards deal under the log) */g.offsetHeight||parseFloat(getComputedStyle(g).getPropertyValue("--khH"))||0),handTop=H-4-hH;
 const figBot=Math.min(H-4,handTop+Math.round(hH*K.feetIn));let fh=Math.max(120,Math.round((figBot-T0)*K.fig[ip])),fy=figBot-fh;
 const sp=mb.querySelector(":scope>.kstg-sp"),me=mb.querySelector(":scope>.kstg-me");let faceBot=T0,midL=K.pad,midR=W-K.pad;
 const two=tk&&!dl.classList.contains("kspick")&&typeof kitTalk!=="undefined"&&kitTalk.half;/* r11 TWO-BOX OLD LAYOUT: in a talk she (the right person) stands HALF BODY at the bottom-right (kitTalk.half; the stage clips the legs) */
 const put=(el,side)=>{if(!el)return;const im=el.querySelector("img");const nw=im&&im.naturalWidth||420,nh=im&&im.naturalHeight||1000,ob=kstgOb(im)||{l:.08,r:.92,t:.02,b:1};
  const hb=side>0&&two&&!ip?kitTalk.half(fh,H):null,fh0=fh,fy0=fy;if(hb){fh=hb.fh;fy=hb.top}
  const fw=Math.round(fh*nw/nh);/* the painted part sits fully inside the layer; speaker hugs the left edge, she the right */
  let fx=side<0?Math.round(K.pad-ob.l*fw):Math.round(W-K.pad-ob.r*fw);el.style.setProperty("--fx",fx+"px");el.style.setProperty("--fy",fy+"px");el.style.setProperty("--fw",fw+"px");el.style.setProperty("--fh",fh+"px");
  const top=fy+ob.t*fh;el.style.setProperty("--tagy",Math.max(T0+16-fy,Math.round(ob.t*fh-2))+"px");faceBot=Math.max(faceBot,Math.round(top+K.faceK*fh*(ob.b-ob.t)));
  if(side<0)midL=Math.max(midL,Math.round(fx+ob.r*fw)+6);else midR=Math.min(midR,Math.round(fx+ob.l*fw)-6);el.__kstTop=Math.round(top);/* OD 2977: the dealt hand never lies over her half body — it fades out above the cards */if(hb&&typeof kitTalk.handFade==="function")kitTalk.handFade(el,handTop-fy);if(hb){fh=fh0;fy=fy0}};
 const pm=mb.querySelector(".kpmain");const fm=document.documentElement.dataset.kstfold||K.fold;
 try{const nm=e=>((e&&e.textContent)||"").replace(/\s+/g," ").trim();const tags=[sp,me].map(f=>nm(f&&f.querySelector(".kt3"))).filter(Boolean);if(pm)pm.querySelectorAll(":scope>.faces>figure").forEach(f=>{const t=nm(f.querySelector("figcaption"))||nm(f);f.classList.toggle("kstg-dup",!!t&&tags.some(x=>x===t||x.replace(/\s/g,"")===t.replace(/\s/g,"")))})}catch(e){}
 const box=(bx,by,bw,bh)=>{pm.style.setProperty("--bx",bx+"px");pm.style.setProperty("--by",by+"px");pm.style.setProperty("--bw",bw+"px");pm.style.setProperty("--bh",bh+"px");dl.__kstBox={bx,by,bw,bh}};
 /* one page, «top»: the slim band goes first under the plaque; the figures stand from under it to the hand (their faces never under the band) */
 if(pm&&!ip&&fm==="top"){const bw=Math.min(K.boxMaxW[ip],W-2*K.pad-8),bx=Math.round((W-bw)/2),cap=Math.round(H*K.topCap);box(bx,T0,bw,cap);const bb=T0+Math.min(cap,pm.offsetHeight)+6;
  fh=Math.max(120,figBot-bb);fy=figBot-fh;put(sp,-1);put(me,1);pm.classList.add("kstg-top");pm.classList.remove("kstg-foot")}
 else{put(sp,-1);put(me,1);
 if(pm){let bx,bw,by;const roomMid=midR-midL;pm.classList.remove("kstg-top","kstg-foot");
  if(roomMid>=K.midMin){bw=Math.min(K.boxMaxW[ip],roomMid);bx=Math.round(midL+(roomMid-bw)/2);by=T0+(ip?10:6);box(bx,by,bw,Math.max(90,handTop-by-10))}/* between the two figures, beside their faces */
  else{/* one page, «foot»: a slim subtitle band just above the hand, over the figures' LOWER half only (faces + upper bodies stay clear); long text scrolls inside */
   bw=Math.min(K.boxMaxW[ip],W-2*K.pad-8);bx=Math.round((W-bw)/2);const lim=Math.round(Math.max(faceBot+6,fy+fh*K.bodyK)),bot=handTop-6,bh=Math.max(90,bot-lim);box(bx,lim,bw,bh);
   const h=Math.min(bh,pm.offsetHeight);box(bx,bot-h,bw,bh);pm.classList.add("kstg-foot")}}}
 dl.__kstFace=faceBot;dl.__kstHandTop=handTop;if(tk)kstgTalkPlace(dl,{W,H,ip,T0,faceBot,midL,midR,sp,me});
 if(dl.__kstNew){dl.__kstNew=0;kstgIn(dl)}}catch(e){console.error("kstgPlace",e)}}
/* entrance: picture settles, speaker in from the left, she from the right, the speech box drops in (cards: kitHand deal) */
function kstgIn(dl){try{const still=typeof kitHandStill==="function"&&kitHandStill();const mb=dl.querySelector(":scope>#mb");if(!mb)return;
 /* the frame's layout passes may rebuild the body in the first frames: the figures are looked up when the entrance starts, never captured early */
 const figsNow=()=>[...mb.querySelectorAll(":scope>.kstg-fig")];
 /* WHITE-VEIL-2 (KIT §97.4, overwrites KK36 «hidden until decoded, no cap»): nobody is hidden. A figure whose picture is not decoded walks in on its kit ground and its
    picture fades in when decoded (kstgLate); never half-painted, never grey, never an empty stage while the line is slow */
 figsNow().forEach(f=>{const i=f.querySelector("img");if(i)kstgLate(dl,i)});
 const ready=new Promise(r=>typeof kitRaf2==="function"?kitRaf2(r):requestAnimationFrame(()=>requestAnimationFrame(r)));
 const pm=mb.querySelector(".kpmain");if(pm&&!still){const an=pm.animate([{transform:"translateY(-14px)",opacity:0},{transform:"none",opacity:1}],{duration:KIT_STAGE.inMs[2],delay:380,easing:"ease-out",fill:"backwards"});/* r4: a card turned while the story box still enters (faces / words not yet in place) is placed again once it stands */if(an&&an.finished)an.finished.then(()=>kstgReplate(dl)).catch(()=>{})}
 ready.then(()=>{try{kstgPlace(dl);kstgReplate(dl)}catch(e){}if(still)return;const [a,b]=KIT_STAGE.inMs,E="cubic-bezier(.2,.8,.3,1)";
  const bg=dl.querySelector(":scope>.kstg-bg");if(bg)bg.animate([{transform:"scale(1.05)"},{transform:"none"}],{duration:900,easing:"ease-out"});
  const sp=mb.querySelector(":scope>.kstg-sp"),me=mb.querySelector(":scope>.kstg-me");
  if(sp)sp.animate([{transform:"translateX(-36%)"},{transform:"none"}],{duration:a,easing:E,fill:"backwards"});
  if(me)me.animate([{transform:"translateX(30%)"},{transform:"none"}],{duration:b,delay:160,easing:E,fill:"backwards"})})}catch(e){}}
/* the ENLARGED card on the stage (KIT §101.10 no flip, one part with the hand): in the centre under the faces band; the story box ends above it */
function kstgPlate(b){try{const g=b.parentElement,dl=g&&g.closest(".dlg.kstage");if(!dl)return;const z=dl.querySelector(":scope>.khplate");if(!z||z.hidden)return;
 const D=dl.getBoundingClientRect();const top0=typeof kitHandTop0==="function"?kitHandTop0(dl):D.top+(dl.__kstFace||0)+4;/* r8 keeper 19: the same top edge as kitHandPlate (faces kept by kitHandKeep) */if(typeof kitHandBigPlace==="function")kitHandBigPlace(b,z,dl,top0,D.left+8,D.right-8);

 /* the story box beside the faces (iPad) never runs under the enlarged card: it ends above its top and shows its LAST lines (MAIN 147 look; KK34) */
 const pm=dl.querySelector(".kpmain:not(.kstg-foot):not(.ksay)");/* r4 (B-KIT-ROWS-14): a card that stands BESIDE the box (a free side column, §101.10b) takes nothing from it — the box is trimmed only when the card is under it in width (or the law-10 last resort put it there) */const sideOK=pm&&dl.__kstBox&&z.__khRect&&!z.__khFallSay&&(z.__khRect.l+z.__khRect.w<=dl.__kstBox.bx+1||z.__khRect.l>=dl.__kstBox.bx+dl.__kstBox.bw-1);if(sideOK)pm.style.removeProperty("--bhL");
 /* r8 (B-RV-11 REVIEW 5, OD 30/11 ~13:05Z): the card stands at the CENTRE (kitHandKeep keeps no story line / story face); when it leaves a FACELESS story box under 60 px, that whole box gives way while the card is up (dl.khsayoff, CSS; the plate turning back brings it back) — never a half-covered face */
 dl.classList.remove("khsayoff");if(pm&&dl.__kstBox&&z.__khRect&&!sideOK&&!pm.classList.contains("kstg-foot")){const X=dl.__kstBox,Z=z.__khRect;let fb=0;pm.querySelectorAll(":scope>.faces figure").forEach(f=>{const r=f.getBoundingClientRect();if(r.height>0)fb=Math.max(fb,Math.ceil(r.bottom-D.top+6))});const hx=Z.l<X.bx+X.bw&&Z.l+Z.w>X.bx,hy=Z.t<X.by+pm.offsetHeight;if(hx&&hy&&!fb&&Z.t-8<X.by+60)dl.classList.add("khsayoff")/* a box that still shows a face is only ended above the card (the card was placed clear of the face) */}
 if(dl.classList.contains("khsayoff"))pm.style.removeProperty("--bhL");else
 if(pm&&dl.__kstBox&&z.__khRect&&!sideOK){const pt=z.__khRect.t-8;let bh=Math.max(60,Math.round(pt-dl.__kstBox.by));/* §101.10b K-FLIP-MOVE: the box never shrinks over a face / name it holds (the card was placed clear of them) */{const P0=pm.getBoundingClientRect().top-pm.scrollTop;pm.querySelectorAll(":scope>.faces figure").forEach(f=>{const r=f.getBoundingClientRect();if(r.height>0)bh=Math.max(bh,Math.ceil(r.bottom-P0+6))})}if(dl.__kstBox.by+pm.offsetHeight>pt){pm.style.setProperty("--bhL",bh+"px");/* §101.10b: a story box that holds a person's face keeps it in view (top); else it shows its LAST lines */const fc=pm.querySelector(":scope>.faces figure");requestAnimationFrame(()=>{pm.scrollTop=fc?0:pm.scrollHeight})}else pm.style.removeProperty("--bhL")}
 /* §101.10b r4: the story lines move once the stage has laid its box (the trim above, a reflow, the card's motion KIT_HAND.big.ms) — a card that then stands over a line is placed again: at once and once more after the motion */
 if(z.__khSayChk!==2){const chk=()=>{try{if(z.hidden||z.__khFallSay||!b.isConnected||(z.__khFor&&z.__khFor!==b)||typeof kitHandKeep!=="function")return;const Z=z.getBoundingClientRect(),P=KIT_HAND.big.keepPad;if(kitHandKeep(dl).some(r=>r.k==="say"&&Math.min(r.r-P,Z.right)-Math.max(r.l+P,Z.left)>1&&Math.min(r.b-P,Z.bottom)-Math.max(r.t+P,Z.top)>1)){z.__khSayChk=2;try{kstgPlate(b)}finally{z.__khSayChk=0}if(typeof kitHandConf==="function")kitHandConf(b)/* the ✓ follows the card */}}catch(e){}};chk();clearTimeout(z.__khSayT);z.__khSayT=setTimeout(()=>requestAnimationFrame(chk),KIT_HAND.big.ms+80)}}catch(e){console.error("kstgPlate",e)}}
(function(){if(typeof kitHandLay!=="function")return;const L0=kitHandLay;
 kitHandLay=function(g,quiet){let dl=null;try{dl=g&&g.closest&&g.closest(".dlg");if(dl&&kitHandWants(g))kstgOn(dl,g)}catch(e){}
  const r=L0.call(this,g,dl&&dl.classList.contains("kstage")?true:quiet);/* the stage owns the frame: the frame-fit passes (kszEvLaw10 / kszTextFirst3) do not run on it */
  try{if(dl&&dl.classList.contains("kstage")){if(!kstgWants(dl)){kstgOff(dl)}else{kstgPlace(dl);const L=g.querySelector(":scope>button.klift");if(L)kstgPlate(L)}}}catch(e){}return r};window.kitHandLay=kitHandLay;
 if(typeof kitHandPlate==="function"){const P0=kitHandPlate;kitHandPlate=function(b){const r=P0.apply(this,arguments);kstgPlate(b);return r};window.kitHandPlate=kitHandPlate}})();
/* COOP-QCARD (RV-173, law 11): body.kscn-on has TWO owners — this stage (a #modal dialog drawn as a stage) and the kit scene layer (kitScene, jkitsel
   §93: the selection days, the ring screens). The stage dropped it whenever #modal was hidden or repainted, even while a kit scene was still playing:
   the mood seal (.kemo-big) popped over the scene and every check that reads «a scene is up» (body.kscn-on) saw none. The stage now lets it go only
   when no kit scene is open. */
function kstgScnOff(){try{if(typeof kitScene==="object"&&kitScene&&kitScene.cur)return;document.body.classList.remove("kscn-on")}catch(e){}}
function kstgOff(dl){try{dl.classList.remove("kstage","kstalk","kspick","ktalk-ask");if(dl.__kstK){try{dl.__kstK.destroy()}catch(e){}dl.__kstK=null}if(dl.__kstT){try{dl.__kstT.P&&dl.__kstT.P.destroy()}catch(e){}dl.__kstT=null}/* KK35: a talk's thẻ gỗ never outlive the stage */["--kstL","--kstT","--kstW","--kstH"].forEach(p=>dl.style.removeProperty(p));dl.querySelectorAll(":scope>.kstg-bg,:scope>.kstg-veil,:scope>#mb>.kstg-fig").forEach(e=>e.remove());
 const M=document.getElementById("modal");if(M)M.classList.remove("kstg");kstgScnOff()}catch(e){}}
/* a closed / replaced dialog leaves no stage classes behind (the next frame decides again) */
(function(){if(typeof showModal!=="function")return;const s0=showModal;showModal=function(){try{const M=document.getElementById("modal");if(M){if(M.hidden)M.__kstFresh=1;M.classList.remove("kstg");kstgScnOff()}}catch(e){}return s0.apply(this,arguments)};window.showModal=showModal;
 let t=0;addEventListener("resize",()=>{clearTimeout(t);t=setTimeout(()=>{document.querySelectorAll("#modal .dlg.kstage").forEach(dl=>{kstgOn(dl);const g=dl.querySelector(".opts.khand");if(g){g.__khSig="";kitHandLay(g,true)}})},140)})})();
(function(){const M=document.getElementById("modal");if(!M||typeof MutationObserver!=="function")return;new MutationObserver(()=>{if(M.hidden){M.classList.remove("kstg");kstgScnOff()}}).observe(M,{attributes:true,attributeFilter:["hidden"]})})();
/* ===== §102.2 DIALOGUE ON THE STAGE (owner 25/11 ~22:00Z «làm luôn cái khung sự kiện đối thoại. Là đối thoại xong rồi có các cái option chọn bằng cái thẻ gỗ»;
   24/11 ~15:15Z: odds choices = cards (đỏ đen), a talk between people = the conversation look: speaker left, her answers right).
   ONE rule: a stage frame whose choices carry NO odds (no kit odds meter on any card; Q item talk:1 / talk:0 overrides) is a DIALOGUE:
   - no panel: the story lines are spoken ONE at a time in a small speech bubble — a line of hers (.kfme) on HER side (tail to the right),
     every other line on the speaker's side (tail to the left); tap the stage = next line (after the last, a tap starts again: she can re-read);
   - Fold (one page): the bubble is a slim subtitle at the foot (over the legs, never a face or an upper body); iPad: between the two figures;
   - after the last line her answers drop as THẺ GỖ TREO (kitPick §98) beside HER, low (waist → feet), at most 3 per page (tabs «Đáp · 1/2/3»);
     tap = lift + line, green ✓ = choose (the frame's own card is chosen: same chooseM path), ✕ = put back.
   The hand cards stay in the DOM (hidden) as the data + choose path; nothing else changes. */
function kstgTalkWants(dl,g){try{const m=typeof Q!=="undefined"&&Q[0];if(m&&(m.talk===0||m.evTalk===1))return false;/* §95.7: its dialogue was already played in the scene (kitTalk.play) — never a second talk on the card */if(m&&(m.talk===1||KIT_STAGE.talkIds.includes(m.pid)))return true;
 return false/* only the events MAIN marked (KIT_STAGE.talkIds / Q item talk:1): a card frame with no odds word (certain outcomes, KIT_ODDS_SURE off) stays a hand (KK34) */}catch(e){return false}}
function kstgTalkOn(dl,g){try{if(!dl.classList.contains("kstage"))return false;const pk=kstgPickWants(),on=pk||kstgTalkWants(dl,g);dl.classList.toggle("kstalk",on);dl.classList.toggle("kspick",pk&&on);if(!on||pk){if(dl.__kstK){try{dl.__kstK.destroy()}catch(e){}dl.__kstK=null}}if(!on){if(dl.__kstT){try{dl.__kstT.P&&dl.__kstT.P.destroy()}catch(e){}dl.__kstT=null}return false}
 /* the talk state lives on the Q item (a re-render of the frame makes a new .dlg: the line she reached and the open plaques stay) */
 const m=typeof Q!=="undefined"&&Q[0]||null;if(m){if(!m.__kstT)m.__kstT={i:0,asked:false,P:null};if(dl.__kstT!==m.__kstT){const o=dl.__kstT;dl.__kstT=m.__kstT;if(o&&o.P&&o!==m.__kstT)try{o.P.destroy()}catch(e){}if(dl.__kstT.P&&dl.__kstT.P.host!==dl){try{dl.__kstT.P.destroy()}catch(e){}dl.__kstT.P=null;dl.__kstT.sig=""}}}else if(!dl.__kstT)dl.__kstT={i:0,asked:false,P:null};
 if(!dl.__kstL){dl.__kstL=1;dl.addEventListener("click",e=>{try{const t=e.target;if(!dl.__kstT||!dl.classList.contains("kstalk"))return;if(t.closest(".kpk,.khconf,.kph,.kseal,button,.ktalk-full,.khplate"))return;if(dl.classList.contains("kspick"))return;kstgTalkNext(dl)}catch(x){}})}
 if(pk&&dl.__kstT)dl.__kstT.asked=true;/* §102.3: the plaques hang at once (no lines to step through) */
 return true}catch(e){return false}}
function kstgLines(dl){return[...dl.querySelectorAll(".kpmain .kfacts>.kfact")].filter(x=>(x.textContent||"").trim())}
/* §95.6 kitTalk (owner OD 30/11 ~12:55Z + point (2) overwrite ~14:45Z; canon overwrite of the one-box talk bubble + thẻ gỗ answers): the lines of a two-person talk =
   TWO speech boxes (top = the left person, bottom = the right person; a new line types in its speaker's own box, the speaker + box lit, «Xem thêm» = the whole log); when the last
   line is typed the frame's own hand of cards (KIT §101 «Bàn bài», the same buttons → chooseM) deals under the log. The talk state lives on the Q item
   (m.__kstT: i = line reached, asked = the hand is out), so a re-rendered frame shows the read lines at once. Lines: m.talkLines [{who:"sp"|"me"|"nar",text}]
   (a family that knows its script) else the story lines of the frame (.kpmain .kfacts>.kfact, .kfme = hers). */
function kstgTalkNext(dl){const K=dl.__kstK;if(K)K.tap()}
function kstgTalkLines(dl){const nm=e=>((e&&(e.innerText||(e.getClientRects().length?"":e.textContent)))||"")/* a tag hidden by the talk (K-TALK-TAG) still names its person */.replace(/\s+/g," ").trim();/* innerText: a tag of two lines (rank / name) reads «Quý phi Dư Kính Nghi», never «Quý phiDư…» */const m0=typeof Q!=="undefined"&&Q[0];
 /* names read when the bubble is drawn (the speaker's tag can fill a moment later): the left figure's tag, else the card's speaker; hers = her tag or her name */
 const spN=()=>{const mb=dl.querySelector(":scope>#mb");const t=(mb&&mb.querySelector(":scope>.kstg-sp .kt3"))||[...dl.querySelectorAll(".kt3")].find(e=>!e.closest(".kstg-me,.ktalk,.opts,.khplate"));return nm(t)||(m0&&m0.who&&(m0.who.nm||m0.who.n||m0.who.name))||""};
 const meN=()=>{const mb=dl.querySelector(":scope>#mb");return nm(mb&&mb.querySelector(":scope>.kstg-me .kt3"))||(typeof S!=="undefined"&&S&&S.name)||""};
 /* keeper FIX (B-KIT-ROWS-5 15:55Z (5)): the box label is the KIT rank + name entry (48.6), built from the PERSON (kszRankName: the §61 veil holds) — the speaker = the card's
    person (kitWhoPerson of Q[0].who), hers = S; only a face that names nobody falls back to the frame tag's words (still drawn by the kit entry, jktalk ktalkWhoH) */
 const spP=()=>{let w=m0&&m0.who&&typeof m0.who==="object"?m0.who:null;try{if(w&&typeof kitWhoPerson==="function")w=kitWhoPerson(w)}catch(e){}if(w&&w!==S&&(w.name||w.nm))return w;return spN()};
 const meP=()=>(typeof S!=="undefined"&&S)?S:meN();
 if(m0&&Array.isArray(m0.talkLines)&&m0.talkLines.length)return m0.talkLines.map(l=>({side:l.who==="me"?"r":l.who==="nar"?"n":"l",who:l.who==="me"?meP:l.who==="nar"?"":(l.n||spP),text:String(l.text||"")}));
 return kstgLines(dl).map(x=>{const t=x.querySelector(".kft");const me=x.classList.contains("kfme");return{side:me?"r":"l",who:me?meP:spP,text:nm(t||x)}})}
function kstgLight(dl,s){const mb=dl.querySelector(":scope>#mb");if(!mb)return;const sp=mb.querySelector(":scope>.kstg-sp"),me=mb.querySelector(":scope>.kstg-me");
 if(sp)sp.classList.toggle("kscn-dim",s==="r");if(me)me.classList.toggle("kscn-dim",s==="l")}
function kstgTalkDeal(dl){try{if(!dl.isConnected)return;const T=dl.__kstT;if(T)T.asked=true;dl.classList.add("ktalk-ask");const g=dl.querySelector(".opts.khand");if(g&&!(typeof kitHandStill==="function"&&kitHandStill()))kitHandDealGo(g)}catch(e){console.error("kstgTalkDeal",e)}}
function kstgTalkPlace(dl,c){try{if(dl.classList.contains("kspick"))return kstgPickPlace(dl,c||dl.__kstC);/* KK83: a call without c (board back) re-uses the stage box */const T=dl.__kstT;if(!T||typeof kitTalk==="undefined")return;c=c||dl.__kstC;if(!c)return;dl.__kstC=c;
 const K=KIT_STAGE,{W,H,T0,midL,midR,me}=c,hTop=dl.__kstHandTop||H-4;
 /* r11 TWO-BOX OLD LAYOUT (owner OD 02/12 ~13:10Z): the ONE kit geometry kitTalk.two — box L top-right of the full-body speaker (under the plaque, above her head),
    box R directly under it, left of her half-body figure; never over a figure (before: iPad = a column between the figures with box R at the room bottom, Fold = full width over the bodies) */
 const box=kitTalk.two({W,y0:T0+6,y1:hTop-8,l:midL-6,r:midR+6,rt:me&&me.__kstTop!=null?me.__kstTop:null});let L=dl.__kstK;if(L&&(L.dead||L.host!==dl||!L.el.isConnected||L.__kstT!==T)){/* a NEW card on the same frame (its own talk state): the old card's talk never carries over (its lines / names) */if(!L.dead)try{L.destroy()}catch(e){}L=dl.__kstK=null}
 if(T.asked)dl.classList.add("ktalk-ask");
 if(!L){const lines=kstgTalkLines(dl);dl.__kstK=kitTalk.open(dl,{lines,box,at:T.asked?lines.length:T.i,light:s=>{if(dl.isConnected)kstgLight(dl,s)},onLine:i=>{if(dl.isConnected)T.i=i},onEnd:()=>kstgTalkDeal(dl)});dl.__kstK.__kstT=T}else L.place(box)}catch(e){console.error("kstgTalkPlace",e)}}
function kstgTalkAsk(dl,B,A0){try{if(typeof kitPick==="undefined")return;const T=dl.__kstT,g=dl.querySelector(".opts.khand");if(!g)return;const bs=kitHandCards(g);
 const me=dl.querySelector("#mb>.kstg-me"),im=me&&me.querySelector("img");const D=dl.getBoundingClientRect();let A;
 if(A0)A=A0;else if(me){const r=me.getBoundingClientRect(),ob=kstgOb(im)||{l:.1,r:.9,t:.02,b:1};A={x:r.left-D.left+ob.l*r.width,y:r.top-D.top+ob.t*r.height,w:(ob.r-ob.l)*r.width,h:(ob.b-ob.t)*r.height}}else A={x:B.W*.62,y:B.H*.15,w:B.W*.3,h:B.H*.7};
 if(!B.ip&&!A0){A.h=Math.max(120,Math.min(A.h,B.by-8-A.y))}/* Fold: the plaques hang above the foot subtitle */
 const acts=bs.map((b,i)=>{const kan=b.querySelector(".kan");const kc=kan?kan.cloneNode(true):null;if(kc)kc.querySelectorAll(".kodds,.khnx,small,.kb,.kwhy,.md,img,.kitmk").forEach(e=>e.remove());const n=((kc&&kc.textContent)||"").replace(/\s+/g," ").trim()||kitOptPlain(b.textContent);const im2=b.querySelector(".kaart img");const ton=b.querySelector(".kr-ton .krv");const why=b.querySelector(".kwhy");
  const ow=b.querySelector(".kodds .kow,.kodds b,.kodds");const wd=((b.querySelector(".kodds")||{}).textContent||"").match(new RegExp(KIT_ODDS.slice().sort((x,y)=>y.length-x.length).join("|")));/* the odds word only on a real roll (a certain answer has no .kodds, KIT_ODDS_SURE off) */return {id:String(i),n,word:wd?wd[0]:"",pic:im2&&(im2.getAttribute("src")||""),ton:ton&&!/^(không|—|-)?$/i.test(ton.textContent.trim())?ton.textContent.trim():"",off:!!b.disabled,why:why&&why.textContent.trim()||"",...(()=>{/* §98.20b PLAQUE FACE (law 3): Được / Mất from the answer card's own kit rows (kitFaceOf) */const F=typeof kitFaceOf==="function"?kitFaceOf(b):null;return F?{duoc:F.duoc,mat:F.mat,kem:F.kem,road:F.road,ways:F.ways,tonX:F.tonX}:{}/* K-PLAQUE-KEM · K-PLAQUE-NOTE · K-TON-LATER: every field of the ONE reader (the road / Kèm pieces were dropped here) */})()}});
 const pk=!!A0,per=Math.max(acts.length,1)/* owner 26/11 ~21:25Z + MAIN 164 ruling: NO paging of thẻ gỗ either — every answer (≤ 7, KIT_HAND.max, cut at the source) hangs at once */,groups=[];for(let i=0;i<acts.length;i+=per)groups.push({k:"p"+(i/per),n:acts.length>per?`${pk?"Việc":"Đáp"} · ${i/per+1}`:"",acts:acts.slice(i,i+per)});
 const sig=acts.map(a=>a.n+(a.off?"!"+a.why:"")).join("|")+"|"+Math.round(A.x)+","+Math.round(A.y)+","+Math.round(A.h);if(T.P&&T.P.open&&T.sig===sig)return;const grp=T.P&&T.P.group;try{T.P&&T.P.destroy()}catch(e){}T.sig=sig;
 const sp=dl.querySelector("#mb>.kstg-sp");const av=[];if(sp){const r=sp.getBoundingClientRect();av.push({x:r.left-D.left,y:r.top-D.top,w:r.width,h:r.height})}
 T.P=kitPick.open({host:dl,anchor:A,side:pk?"r":"l",groups,group:grp||groups[0].k,dismiss:false,avoid:av,noLap:false,
  back:()=>{/* §98.1g: still this card on screen, its answers asked, its board gone → hang it again */try{const M=document.getElementById("modal");if(!dl.isConnected||!dl.classList.contains("kstalk")||(M&&M.hidden))return false;const m=typeof Q!=="undefined"&&Q[0];if(!m||m.__kstT!==T||!T.asked||(T.P&&T.P.open))return false;T.P=null;T.sig="";kstgTalkPlace(dl,dl.__kstC);return !!(T.P&&T.P.open)}catch(e){return false}},onPick:(id)=>{const b=bs[+id];if(!b||!b.isConnected||b.disabled){/* F-TWOTAP-ROOT (law 11): the answer closed / the frame re-dealt after the plaques hung — never a silent «Chọn»: hang them again from the live answers (a closed one shows locked with its own reason, KIT §98.1d) */T.sig="";try{kstgTalkAsk(dl,B,A0)}catch(e){}return}const P=T.P;T.P=null;try{P.destroy()}catch(e){}b.click()}/* a closed answer's reason: kitPick itself (§98.1d) */})}catch(e){console.error("kstgTalkAsk",e)}}
/* §102.3 THẺ GỖ AT THE PLACE (kind "pick": the place card KIT 32.8 — Đi tới / Xin bái kiến / Xin yết kiến / Lẻn vào / greeting / last walk; OD 26/11 ~19:00Z, KK44 row «place card»):
   the place painting fills the stage (kstgPic = the card's place picture), no figure (§102.7), the place lines (Chủ vị · Đường đi · Còn · Bóng người · Giờ + the card's own lines)
   in the light story box — iPad: a left column; Fold: a band under the title plaque — and the card's choices hang as THẺ GỖ TREO (kitPick §98.1) on a signpost beside the box
   (iPad: right of the column; Fold: under the band), at most KIT_PLAQUE.max per page («Việc · 1/2»); ✓ = the card's own button is chosen (same chooseM path). */
function kstgPickPlace(dl,c){try{const T=dl.__kstT,pm=dl.querySelector(".kpmain");if(!T||!pm||!c)return;dl.__kstC=c;const K=KIT_STAGE,{W,H,ip,T0}=c;pm.classList.remove("ksay","kstg-foot","kstg-top","ksay-me","ksay-sp","ksay-more","ksay-side");
 const set=(bx,by,bw,bh)=>{pm.style.setProperty("--bx",bx+"px");pm.style.setProperty("--by",by+"px");pm.style.setProperty("--bw",bw+"px");pm.style.setProperty("--bh",bh+"px");dl.__kstBox={bx,by,bw,bh}};
 let A;if(ip){const bw=Math.min(K.boxMaxW[ip],Math.round(W*K.pickCol)),bx=K.pad+4,by=T0+10;set(bx,by,bw,H-by-K.pad);A={x:bx+bw+K.pickGap,y:by,w:8,h:H-by-K.pad*2}}
 else{const bw=Math.min(K.boxMaxW[ip],W-2*K.pad-8),bx=Math.round((W-bw)/2),by=T0+4;set(bx,by,bw,Math.round(H*K.pickBand));const bb=by+Math.min(Math.round(H*K.pickBand),pm.offsetHeight)+K.pickGap;A={x:K.pad+4,y:bb,w:8,h:Math.max(140,H-bb-K.pad*2)}}
 if(T.asked)kstgTalkAsk(dl,{ip,W,H,by:H},A)}catch(e){console.error("kstgPickPlace",e)}}
(function(){try{const st=document.createElement("style");st.id="kit-stage-talk";const P="html body #modal#modal#modal#modal#modal.kstg .dlg.kstage.kstalk";st.textContent=`
${P}:not(.ktalk-ask) .opts.khand,${P}.kspick .opts.khand{visibility:hidden!important;pointer-events:none!important}
${P}:not(.ktalk-ask)>.khplate,${P}:not(.ktalk-ask)>.khconf,${P}.kspick>.khplate,${P}.kspick>.khconf{display:none!important}
${P}:not(.kspick) .kpmain{display:none!important}
${P}:not(.kspick)[data-ktalk-l] .kstg-sp>.kt3,${P}:not(.kspick)[data-ktalk-r] .kstg-me>.kt3{display:none!important}/* K-TALK-TAG (OD L2849, B-RV-5 FAIL 1): in a two-box talk the name reads ONCE, as the kit entry on its speaker's box — a figure's tag steps aside once ITS box shows the name (jktalk data-ktalk-l / -r): never both, never none (kit-face-r3 C4); a pick-only stage keeps its tags */
${P} #mb>.kstg-fig{transition:filter .26s ease}
${P} #mb>.kstg-fig.kscn-dim{filter:brightness(${(window.BAL&&BAL.kdlg&&BAL.kdlg.dim)||.5}) saturate(.75)!important}
@keyframes kstg-blink{from{opacity:.35}to{opacity:1}}
${P} .kpk{z-index:9}`;document.head.appendChild(st)}catch(e){}})();
try{window.KIT_STAGE=KIT_STAGE;window.kstgOn=kstgOn;window.kstgPlace=kstgPlace;window.kstgWants=kstgWants;window.kstgPickWants=kstgPickWants}catch(e){}
/* KIT §102.6 ROOM PICTURE NEVER EMPTY (KK38, MAIN 153 / RV-OB-NGOAICUNG 26/11 06:17Z: iPad Khuê phòng from buổi chiều showed a FLAT GREY box while the next room
   picture loaded). Whole family = the one room backdrop #scimg (renderStage is its only writer; the Pixi copy in j11 keeps its old sprite until the new one is drawn)
   + the event / scene pictures (§102 a: the place painting lies under them). Here: when #scimg gets a picture that is not decoded yet, the PREVIOUS painting stays
   under it as a second CSS layer until the new one is decoded; then only the new one is left. Readers of #scimg take the FIRST url = the new picture. */
(function(){try{const im=document.getElementById("scimg");if(!im||typeof MutationObserver!=="function")return;let last="",pend=null;const url=v=>{const m=/url\(["']?([^"')]+)["']?\)/.exec(v||"");return m?m[1]:""},two=v=>/\)\s*,\s*url\(/.test(v||"");
 const lay=()=>{if(pend)im.style.backgroundImage=`url("${pend.u}"), url("${pend.prev}")`};
 new MutationObserver(()=>{const v=im.style.backgroundImage||"",u=url(v);if(!u){last="";pend=null;return}
  if(u===last){if(pend&&pend.u===u&&!two(v))lay();/* a re-render wrote the single picture again while it is still loading */return}
  const prev=last;last=u;pend=null;if(!prev||two(v))return;
  const I=new Image();I.src=u;if(I.complete&&I.naturalWidth)return;
  pend={u,prev};lay();
  const done=()=>{if(!pend||pend.u!==u)return;pend=null;if(url(im.style.backgroundImage)===u)im.style.backgroundImage=`url("${u}")`};
  (I.decode?I.decode():Promise.reject()).then(done,()=>{if(I.complete)done();else{I.onload=done;I.onerror=done}})}).observe(im,{attributes:true,attributeFilter:["style"]})}catch(e){console.error("kstgScimgKeep",e)}})();

/* KIT §95.4 K-SRV-OWNFIG (KK63, RV-177 FAIL-1 nhv-areas): figFor maps a servant-shaped Emperor / Thái y to the real person (kitFigWho, j28) before any
   implementation sees it — a late wrapper because j39 / j88 replace figFor's whole body after j28. */
(function(){if(typeof figFor!=="function"||typeof kitFigWho!=="function")return;const f0=figFor;figFor=function(p,kind){try{const q=kitFigWho(p);if(q!==p){p=q&&typeof S!=="undefined"&&S&&q===S.emp?{kind:"emp"}:q}}catch(e){}return f0.call(this,p,kind)};window.figFor=figFor})();
