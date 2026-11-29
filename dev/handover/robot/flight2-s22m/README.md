# flight2-s22m PLAYSTOP candidate (s22 #3, 12:05Z 29/11)
FLIGHT BUILD 64444069, HOST cover, harness 2e01affc. .dlg «Lễ Phật đản» (class `dlg kpsc kpanel kdreach`): option buttons at y=1292/1432/1572 (frame 1180x820) = below the screen, hit:false; robot unstick lvl 3 recovered. Shot not in git (owner rule). See MAIN_STATUS «FOR MAIN 200 PLAYSTOP (s22 #3)».

nohit-le-phat-dan-dump-full.json = the full dump incl. `ls` (localStorage with the save `hclh-save-v2-1` at the failing moment, y1 t1 b3, Yến Phù Dung). Reload recipe used: new Playwright context 452x1158 hasTouch isMobile, addInitScript sets every `ls` key into localStorage, goto <flight build>/?khost=1, close rotate tip, tap «Chơi một mình» → «Tiếp tục». Result: «Chuyện trong cung» (not «Lễ Phật đản»), i.e. the save is from before the dialog opened.

## 2nd no-way-out on the flight build: .dlg «Nghỉ ngơi» (13:08Z, y2 t19 b2, Yến Phù Dung rank 1, age 20)
nohit-nghi-ngoi-2-dump-min.json / -full.json (full has `ls` incl. the save). Class `dlg kpsc kipdlg kpanel`; both option buttons (`opt ka kart kopt khideout kodw`, y=879 / 1019, hit:false) exist but carry `khideout` (cards not dealt); only exit was the harness reload (trace 4387–4394 «chơi một mình» → «tiếp tục»). The same «Nghỉ ngơi» dialog was passed with real taps on earlier opens in this life (b9–16 and b~141) → intermittent. 2 no-way-outs / 246 buổi on 64444069 host cover.

## 3rd no-way-out on the flight build: .dlg «Hoàng thượng» (13:31Z, y3 t26 b3, Yến Phù Dung rank 1, age 21)
nohit-hoang-thuong-dump-min.json / -full.json (full has `ls` incl. the save). Class `dlg kpsc kpanel kesdlg kdscroll kdper kdpbanner kdpall kdrea…`; option buttons (`opt ka kart kopt khideout`, y=1059 / 1199) in the DOM with `khideout`, hit:false; exit = harness reload (unstick lvl 3 at step 5713). 3 no-way-outs / 321 buổi on 64444069 host cover = 3 different dialogs (Lễ Phật đản, Nghỉ ngơi, Hoàng thượng).

## 4th no-way-out on the flight build: .dlg «Tin báo» (13:41Z, y3 t28 b1, Yến Phù Dung rank 1, age 21)
nohit-4-dump-min.json / nohit-4-dump-full.json (full has `ls` incl. the save). Class `dlg kpsc kpanel kdtx`; the single option «Để ta xem · Tốn không» at y=1435 (130x104 rect 530x104) is below the 820-high frame, hit:false; the ✓ and info line have 0x0 rect (khideout). Exit = harness reload. 4 no-way-outs / 351 buổi on 64444069 host cover, 4 different dialogs (Lễ Phật đản, Nghỉ ngơi, Hoàng thượng, Tin báo).

## 5th no-way-out = a LOOP: .dlg «Hoàng thượng» (music teacher event, y3 t30 b2, class `dlg kpsc kpanel kesdlg kdscroll kdper kdpbanner kdpall kdrea…`), 13:50–14:00Z
nohit-5-hoang-thuong-loop-dump-min/-full.json (full has the save). Options (`opt ka kart kopt khideout`, y=1059 / 1199) below the 820 frame. The robot did 4 backdrop taps + unstick lvl 2 taps on the option labels + unstick lvl 3 = reload («chơi một mình» → «tiếp tục») and the SAME dialog came back clipped after each reload: several cycles over ≥8 min, buổi stays 372. A reload does NOT recover this one (the daily event is re-fired by the save).
