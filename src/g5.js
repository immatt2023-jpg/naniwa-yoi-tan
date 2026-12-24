
/* ================= 修行系統:轉職 / 流派 / 附魔 / 祖靈 / 副本 ================= */
const DGB={k:'dg',id:9001,role:'dungeon'};
const DG={on:false,id:'',tier:1,wave:0,t:0,idle:0},DGC={id:'yako',tier:1};
const emax=e=>ET[e.t].hp*(e.sc==='dg'?(DG_HM[DGC.tier]||1)*(e.hm||10):1)*(e.wm||1)*(e.t===18&&e.sc==='dg'?.25:1)*(e.tru?1.6:1);
Object.defineProperty(me,'ench',{configurable:true,get(){const w=me.eq?me.eq.w|0:0;me.wen=me.wen||{};return me.wen[w]||(me.wen[w]={e:'',lv:0})},set(v){const w=me.eq?me.eq.w|0:0;me.wen=me.wen||{};if(v)me.wen[w]=v}});
function trainInit(){me.adv=me.adv||'';me.awk=me.awk||0;me.school=me.school||'';me.ench=me.ench||{e:'',lv:0};me.spr=me.spr||{sel:'',lv:{}};me.dgc=me.dgc||{yako:0,oni:0,nue:0};me.rage=me.rage||0}
function addMods(m,src,k=1){for(const q in src)m[q]=(m[q]||0)+src[q]*k}
function trainMods(m){trainInit();
 const a=(ADV[me.cls]||[]).find(x=>x.id===me.adv);if(a)addMods(m,a.m,me.awk?2:1);
 const s=(SCHOOL[me.cls]||[]).find(x=>x.id===me.school);if(s)addMods(m,s.m);
 for(const p of SPIRIT){const l=me.spr.lv[p.id]|0;if(l&&SPI_OK(p.id,me))addMods(m,p.m,l)}}
const advOf=()=>(ADV[me.cls]||[]).find(x=>x.id===me.adv);
const titleOf=()=>{const a=advOf();return a?(me.awk?'覺醒・':'')+a.n:''};
function doAdv(id){trainInit();if(me.lv<ADV_LV)return toast('需要 Lv.'+ADV_LV);if(me.adv)return;if(me.gold<ADV_COST)return toast('金幣不足('+ADV_COST+'G)');me.gold-=ADV_COST;me.adv=id;recalc();const a=advOf();toast('轉職成功!成為「'+a.n+'」',true);gs.flash=.4;shake(8);vPillar(me.x,me.y,PALX.gold,1.2);vRing(me.x,me.y,90,PALX.gold,.7);dirty()}
function doAwk(){if(!me.adv||me.awk)return;if(me.lv<AWK_LV)return toast('需要 Lv.'+AWK_LV);if(me.gold<AWK_COST)return toast('金幣不足('+AWK_COST+'G)');me.gold-=AWK_COST;me.awk=1;recalc();toast('覺醒!「'+advOf().n+'」的力量加倍',true);gs.flash=.5;shake(10);vPillar(me.x,me.y,PALX.shadow,1.4);dirty()}
function doSchool(id){trainInit();if(me.lv<SCH_LV)return toast('需要 Lv.'+SCH_LV);if(me.school===id)return;const c=me.school?SCH_COST:0;if(me.gold<c)return toast('金幣不足('+c+'G)');me.gold-=c;me.school=id;recalc();toast('修習「'+SCHOOL[me.cls].find(x=>x.id===id).n+'」',true);dirty()}
function doEnch(id){trainInit();const e=me.ench;if(e.e&&e.e!==id){if(me.gold<200)return toast('改附魔需 200G');me.gold-=200;e.e=id;e.lv=Math.max(1,e.lv-1);toast('武器改附魔「'+ENCH.find(x=>x.id===id).n+'」');dirty();return}
 if(!e.e){e.e=id;e.lv=0}if(e.lv>=5)return toast('已達最高等級');const c=ENCH_COST[e.lv+1];if(me.gold<c)return toast('金幣不足('+c+'G)');me.gold-=c;e.lv++;toast('附魔「'+ENCH.find(x=>x.id===id).n+'」提升至 Lv.'+e.lv,true);vRing(me.x,me.y,50,PALT(e.lv>=4?4:3),.4);dirty()}
function nearShrine(){const n=npcs.find(n=>n.id==='kannushi');return me.sc==='w'&&n&&dist(n.x,n.y,me.x,me.y)<260}
function doSpi(id){trainInit();if(!SPI_OK(id,me))return;if(!nearShrine())return toast('請到城西北的「祖靈神社」,向神主祈願才能解鎖/升級祖靈',true);const l=me.spr.lv[id]|0;if(l>=SPI_MAX)return toast('已達最高等級');if(me.gold<SPI_COST(l+1))return toast('金幣不足');me.gold-=SPI_COST(l+1);me.spr.lv[id]=l+1;if(!me.spr.sel)me.spr.sel=id;recalc();toast('祖靈提升至 Lv.'+(l+1));dirty()}
function selSpi(id){if(SPI_OK(id,me)){me.spr.sel=id;dirty()}}
/* ---- 附魔效果(於 hitE 呼叫) ---- */
function enchHit(e,d,o){if(o.wf)o=wfxHit(e,o,d);const en=me.ench;if(!en||!en.lv)return o;const L=en.lv,r=Math.random();o=Object.assign({},o);
 if(en.e==='fire'){o.hc=['#fff0a0','#ff8a2a','#b02a10'];if(r<.2+.1*L&&!o.burn)o.burn={d:Math.max(2,atkNow()*.07*L),t:3}}
 else if(en.e==='ice'){o.hc=['#ffffff','#9ae0ff'];if(r<.25+.1*L&&!o.slow)o.slow=1.2+.2*L}
 else if(en.e==='thunder'){o.hc=['#ffffff','#ffec7a'];if(r<.04+.03*L&&!o.stun)o.stun=.5;if(r<.12+.04*L){let b=null,bd=170;for(const q of vis())if(q!==e&&!q.dead){const dd=dist(q.x,q.y,e.x,e.y);if(dd<bd){bd=dd;b=q}}if(b&&!enchHit.busy){enchHit.busy=1;vZap(e.x,e.y-8,b.x,b.y-8);hitE(b,.4+.1*L,{hc:o.hc});enchHit.busy=0}}}
 else if(en.e==='blood'){o.hc=['#ffd0d0','#e04a5a'];if(!me.dead)me.hp=Math.min(me.mhp,me.hp+d*.006*L)}
 return o}
const enchMul=()=>me.ench&&me.ench.lv?1+.06*me.ench.lv:1;
/* ---- 祖靈 ---- */
function addRage(n){trainInit();if(me.rage<100){me.rage=Math.min(100,me.rage+n);if(me.rage>=100)toast('祖靈之怒已滿!按 F 喚出祖靈',true)}}
function summonSpirit(){trainInit();if(me.dead||gs.mode!=='play')return;if(me.spr.sel&&SPI_OK(me.spr.sel,me)&&me.rage>=100&&!me.ghost){snd('magic');snd('boom');lateDo(.3,()=>snd('holy'))}const id=me.spr.sel;if(!id||!SPI_OK(id,me))return toast('尚未選擇祖靈(修行→祖靈)');if(me.rage<100)return toast('祖靈之怒未滿('+Math.floor(me.rage)+'%)');
 const sp=SPIRIT.find(s=>s.id===id),L=me.spr.lv[id]|0||1,pal={sanada:PALX.fire,hattori:PALX.shadow,abe:PALX.ice,yoshitsune:PALX.jade||PALX.sam,takeda:PALX.gold}[id]||PALX.gold;
 const SPV={sanada:'_F',hattori:'_P',abe:'',yoshitsune:'_G',takeda:'_Y'}[id]||'_Y',V=n=>FXS[n+SPV]?n+SPV:n,aa=me.face>0?0:Math.PI;
 skLayers([[V('sk21'),'c',3.6,0,1],[V('sk19'),'u',3.4,.05,.9],[V('sk39'),'g',4.2,.1,.9],[V('sk14'),'c',4.4,.15,.8],[V('sk5'),'c',3,.22,.7],[V('sk0'),'c',3.8,.3,.7]],me.x,me.y,aa);
 if(id==='sanada')skLayers([['sk25','d',4.6,.1,.7,1.6],['sk26','d',4.6,.22,.7,2.8],['sk9','d',5.2,.05,.5,2],['sk19_F','u',3,.35,.7,3.6]],me.x,me.y,aa);
 else if(id==='hattori')skLayers([['sk28','c',4,.1,.7],['sk35','c',4,.2,.6],['sk29','c',4.4,.3,.7],['sk30','c',3.6,.4,.6],['sk42','c',4.4,.5,.8]],me.x,me.y,aa);
 else if(id==='abe')skLayers([['sk17','u',3.6,.1,.8],['sk24','c',4,.2,.6],['sk13','u',2.4,.25,1],['sk20','g',4,.3,.7]],me.x,me.y,aa);
 else if(id==='yoshitsune')skLayers([['sk23','c',4,.1,.7],['sk47_G','c',4.2,.2,.7],['sk43_G','c',4,.3,.7],['sk11_G','c',4.6,.4,.7]],me.x,me.y,aa);
 else if(id==='takeda')skLayers([['sk38_Y','g',4,.1,1],['sk18_Y','c',4,.2,.8],['sk11_Y','c',5,.3,.8],['sk0_Y','c',4.4,.4,.8]],me.x,me.y,aa);
 gs.hs=Math.max(gs.hs,.12);
 me.rage=0;me.ghost={id,t:7,m:7,c:sp.c};gs.flash=.25;shake(6);slowmo(.35,.9);cine(1.1);vRays(me.x,me.y,200,pal,.9,22);vShock(me.x,me.y,180,pal,.6);toast('祖靈降臨!「'+sp.n+'」',true);vPillar(me.x,me.y,pal,1);vRing(me.x,me.y,110,pal,.6);
 const E=vis().filter(e=>!e.dead),mu=1+.15*L;
 if(id==='sanada'){const a=me.face>0?0:Math.PI;for(let i=1;i<=9;i++){const x=me.x+Math.cos(a)*i*40,y=me.y+Math.sin(a)*i*40;lateDo(i*.04,()=>{vRing(x,y,34,pal,.3);burst(x,y,['#ff8a2a','#fff0a0'],6,90);if(i%2)spFx('sk19_F',x,y-60,0,150,.5)})}
  for(const e of E){const dx=e.x-me.x,dy=e.y-me.y,fw=dx*Math.cos(a)+dy*Math.sin(a),sd=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a));if(fw>-30&&fw<400&&sd<e.r+46)hitE(e,5.5*mu,{kb:260,stun:.6,hc:pal})}}
 else if(id==='hattori'){for(const e of E)if(dist(e.x,e.y,me.x,me.y)<240){for(let k=0;k<3;k++)lateDo(k*.14,()=>{if(!e.dead){hitE(e,1.5*mu,{stun:.7,hc:pal});vSlash(e.x,e.y-8,Math.random()*6.28,36,pal,2.3,.18);spFx(k%2?'sk35':'sk28',e.x,e.y-10,Math.random()*6.28,180,.35)}})}}
 else if(id==='abe'){const t=E.filter(e=>dist(e.x,e.y,me.x,me.y)<340).sort((a,b)=>dist(a.x,a.y,me.x,me.y)-dist(b.x,b.y,me.x,me.y)).slice(0,8);t.forEach((e,i)=>lateDo(i*.1,()=>{if(!e.dead){vBolt(e.x,e.y);spFx('sk17',e.x,e.y-60,0,200,.5);spFx('sk21',e.x,e.y-10,0,160,.45);hitE(e,3.8*mu,{stun:.5,hc:pal})}}))}
 else if(id==='yoshitsune'){for(let i=0;i<6;i++)lateDo(i*.08,()=>vSlash(me.x,me.y-6,i*1.05,90+i*8,pal,2.6,.22));for(let k=0;k<3;k++)lateDo(k*.2,()=>{for(const e of vis())if(!e.dead&&dist(e.x,e.y,me.x,me.y)<150)hitE(e,1.6*mu,{kb:70,hc:pal})});me.buff.spd=Math.max(me.buff.spd||0,8)}
 else if(id==='takeda'){me.buff.atk=Math.max(me.buff.atk||0,10);me.hp=Math.min(me.mhp,me.hp+me.mhp*(.25+.03*L));float(me.x,me.y-40,'風林火山!','#ffd34d',true);for(const e of E)if(dist(e.x,e.y,me.x,me.y)<200)hitE(e,2.5*mu,{kb:120,hc:pal})}
 dirty()}
function updSpirit(dt){if(me.ghost){me.ghost.t-=dt;if(me.ghost.t<=0)me.ghost=null}}
/* ---- 副本 ---- */
function dgOpen(id,tier){const d=DUNGEON.find(x=>x.id===id);if(!d)return;trainInit();if(me.sc!=='w')return toast('請先回到外面');if(me.lv<d.lv[tier-1])return toast('需要 Lv.'+d.lv[tier-1]);if(tier>1&&(me.dgc[id]|0)<tier-1)return toast('需先通關上一個難度');
 if(me.dead)return;me.ret={x:me.x,y:me.y};me.riding=0;const s=scn('dg');me.sc='dg';cur=s;me.x=s.spawn.x;me.y=s.spawn.y;gs.fade=.35;closeUI();toast(d.n+'「'+DG_TN[tier]+'」',true);DGC.id=id;DGC.tier=tier;send('dg',{id,tier})}
function dgLeave(){const r=me.ret||{x:162*T,y:134*T};me.sc='w';cur=WORLD;const f=freeNear(r.x,r.y,9,WORLD);me.x=f[0];me.y=f[1];gs.fade=.35}
NH.dg=(d)=>{DGC.id=d.id;DGC.tier=d.tier;if(isHost&&!DG.on){DG.on=true;DG.id=d.id;DG.tier=d.tier;DG.wave=0;DG.t=2.2;DG.idle=0;for(const e of enemies.slice())if(e.sc==='dg')removeEnemy(e)}};
function dgSpawn(t,boss){const s=scn('dg'),D=DUNGEON.find(x=>x.id===DG.id);let x,y,n=0;do{x=(boss?s.W/2:rnd(2,s.W-2))*T;y=(boss?4.2:rnd(4,s.H-2))*T;n++}while(n<40&&(hitsSolid(x,y,14,s)||targetsIn('dg').some(p=>dist(p.x,p.y,x,y)<(boss?60:130))));
 const big=boss&&(D.lv[DG.tier-1]|0)>=30,hm=big?15:10,e=mkEnemy(nextId++,t,x,y,ET[t].hp*DG_HM[DG.tier]*hm*(t===18?.25:1));e.hm=hm;e.sc='dg';e.hx=x;e.hy=y;e.dm=DG_DM[DG.tier]*(big?15:1);if(boss){e.mc=2.2}return e}
function dgStep(dt){if(!DG.on)return;const ts=targetsIn('dg');
 if(!ts.length){DG.idle+=dt;if(DG.idle>4){for(const e of enemies.slice())if(e.sc==='dg')removeEnemy(e);DG.on=false}return}DG.idle=0;
 if(DG.t>0){DG.t-=dt;return}const D=DUNGEON.find(x=>x.id===DG.id),alive=enemies.filter(e=>e.sc==='dg');
 if(DG.wave>=5){if(!alive.some(e=>ET[e.t].boss)){for(const e of alive)removeEnemy(e);DG.on=false}return}
 if(alive.length)return;DG.wave++;
 if(DG.wave<5){const n=7+DG.wave*2+DG.tier*3;for(let i=0;i<n;i++)dgSpawn(D.mon[i%D.mon.length]);send('say',{n:'第 '+DG.wave+' 波',t:'魑魅魍魎湧來!'});DG.t=.5}
 else{dgSpawn(D.boss,1);for(let i=0;i<5+DG.tier*2;i++)dgSpawn(D.mon[i%D.mon.length]);send('say',{n:ET[D.boss].n,t:'闖入者……葬身此地吧!'});DG.t=.5}}
function dgReward(t){trainInit();const id=DGC.id,tier=DGC.tier;const D=DUNGEON.find(x=>x.id===id);const first=(me.dgc[id]|0)<tier;if(first)me.dgc[id]=tier;
 const g=Math.round(ET[t].g*(1+tier*.8)*GK);addGold(g);toast('副本通關!'+D.n+'「'+DG_TN[tier]+'」'+(first?'(首次通關獎勵)':''),true);
 if(first){addItem('gem_rev',1);me.sp++;toast('獲得:紫玉 ×1、技能點 +1')}else{addItem(['gem_hp','gem_atk','gem_inv'][tier-1],1)}
 {const pool=Object.keys(WDG).map(Number).filter(w=>WDG[w]===id&&!has('w_samurai_'+w)),ch=id==='chiya'?.015:.15;if(pool.length&&Math.random()<ch){const w=pool[0];addItem('w_samurai_'+w,1);toast('副本掉落名刀:「'+WN.samurai[w]+'」!(已放入背包)',true);burst(me.x,me.y-14,['#fff','#ffd34d'],24,160)}}
 if(SPI_OK('takeda',me)&&!me.spr.lv.takeda){me.spr.lv.takeda=1;toast('祖靈「武田信玄」回應了你的呼喚!',true)}
 for(const p of SPIRIT)if(SPI_OK(p.id,me)&&!(me.spr.lv[p.id]|0)){me.spr.lv[p.id]=1;if(!me.spr.sel)me.spr.sel=p.id}
 lateDo(4,()=>{if(me.sc==='dg')dgLeave()})}
/* ---- 修行選單 ---- */
function renderTrain(box){trainInit();const C=UI.chip=UI.chip||'adv',wrap=el('div','trw'),bar=el('div','chips');
 for(const[k,n]of[['adv','轉職'],['school','流派'],['ench','附魔'],['spi','祖靈'],['dg','副本']]){const b=el('button','chip'+(C===k?' on':''),n);b.onclick=()=>{UI.chip=k;renderUI()};bar.appendChild(b)}
 wrap.appendChild(bar);const body=el('div','trb');wrap.appendChild(body);
 const mods=m=>Object.keys(m).map(k=>(MODN[k]||k)+' +'+(PCT.has(k)?Math.round(m[k]*100)+'%':m[k])).join('  ');
 const card=(h,sub,desc,btn,on,col)=>{const c=el('div','tcard'+(on?' on':''));if(col)c.style.borderColor=col;c.appendChild(el('b','',h));if(sub)c.appendChild(el('div','sm',sub));c.appendChild(el('p','',desc));if(btn)c.appendChild(btn);body.appendChild(c);return c};
 const mkb=(t,f,dis)=>{const b=el('button','btn sm',t);b.disabled=!!dis;b.onclick=()=>{f();renderUI()};return b};
 if(C==='adv'){body.appendChild(el('p','sm','Lv.'+ADV_LV+' 可轉職(二選一,一次 '+ADV_COST+'G);Lv.'+AWK_LV+' 可覺醒('+AWK_COST+'G),轉職加成翻倍。目前:'+(titleOf()||'無')));
  for(const a of ADV[me.cls])card(a.n,mods(a.m),a.d,me.adv?null:mkb('轉職('+ADV_COST+'G)',()=>doAdv(a.id),me.lv<ADV_LV||me.gold<ADV_COST),me.adv===a.id,a.c);
  if(me.adv)card('覺醒','Lv.'+AWK_LV+'・'+AWK_COST+'G','轉職加成翻倍。'+(me.awk?'(已覺醒)':''),me.awk?null:mkb('覺醒',doAwk,me.lv<AWK_LV||me.gold<AWK_COST),!!me.awk,'#ffd34d')}
 else if(C==='school'){body.appendChild(el('p','sm','Lv.'+SCH_LV+' 解鎖。首次免費,更換流派每次 '+SCH_COST+'G。'));
  for(const s of SCHOOL[me.cls])card(s.n,mods(s.m),s.d,me.school===s.id?null:mkb(me.school?'更換('+SCH_COST+'G)':'修習',()=>doSchool(s.id),me.lv<SCH_LV||(me.school&&me.gold<SCH_COST)),me.school===s.id)}
 else if(C==='ench'){const e=me.ench;body.appendChild(el('p','sm','每把武器各自附魔,每級提升傷害 6% 並強化屬性效果(最高 5 級)。目前武器「'+(WN.samurai[me.eq.w|0]||'')+'」:'+(e.e?ENCH.find(x=>x.id===e.e).n+' Lv.'+e.lv:'無')));
  for(const q of ENCH){const cur_=e.e===q.id,lv=cur_?e.lv:0,nx=cur_||!e.e?(lv<5?'升級 '+ENCH_COST[lv+1]+'G':'已滿級'):'改附魔 200G';card(q.n+'屬性'+(cur_?' Lv.'+lv:''),'',q.d,mkb(nx,()=>doEnch(q.id),cur_&&lv>=5),cur_,q.c)}}
 else if(C==='spi'){body.appendChild(el('p','sm',nearShrine()?'⛩ 你正在祖靈神社,可以解鎖與升級祖靈。':'⛩ 解鎖/升級祖靈需前往城西北的「祖靈神社」找神主。(選擇已解鎖的祖靈可在任何地方)'));body.appendChild(el('p','sm','解鎖祖靈後可升級(每級被動加成)。攻擊與擊殺累積「祖靈之怒」,滿後按 F(手機:「靈」鈕)喚出已選祖靈的奧義。怒氣:'+Math.floor(me.rage)+'%'));
  for(const p of SPIRIT){const ok=SPI_OK(p.id,me),l=me.spr.lv[p.id]|0,b=el('div');
   if(ok){b.appendChild(mkb(l?(l>=SPI_MAX?'已滿級':'升級 '+SPI_COST(l+1)+'G'):'契約 '+SPI_COST(1)+'G',()=>doSpi(p.id),l>=SPI_MAX));if(l){b.appendChild(document.createTextNode(' '));b.appendChild(mkb(me.spr.sel===p.id?'出戰中':'出戰',()=>selSpi(p.id),me.spr.sel===p.id))}}
   card(p.n+(l?' Lv.'+l:''),ok?mods(p.m)+'(每級)':'解鎖條件:'+p.need,p.d,ok?b:null,me.spr.sel===p.id,p.c)}}
 else{body.appendChild(el('p','sm','進入專屬副本:三波怪物後迎戰首領。難度越高,首領越強,獎勵越多。首次通關獲得紫玉與技能點。'));
  const DROPS=d=>{const L=[];const ws=Object.keys(WDG).filter(t=>WDG[t]===d.id);if(ws.length)L.push('名刀「'+ws.map(t=>WN.samurai[t]).join('、')+'」:每次通關 '+(d.id==='chiya'?'1.5%':'15%')+'(未持有時)');
   if(d.id==='chiya')L.push('血龍皇之鱗:每隻妖物 3%(集 25 片換血龍皇)');if(d.id==='tengu')L.push('天狗之羽:每隻妖物 2.5%');if(d.id==='kappa')L.push('河童の秘皿:每隻妖物 2.5%');
   L.push('妖王之魂:首領 5%');L.push('天堂門票:每隻敵人 2%');L.push('通關獎勵:首次 紫玉×1+技能點+1;之後 寶玉×1(100%)');return L};
  const dcard=(d,row)=>{const c=el('div','tcard');if(d.legend)c.style.cssText='border-color:#c8282a;background:linear-gradient(90deg,#3a0a10cc,#1a0a10cc)';
   c.appendChild(el('b','',(d.legend?'【傳說】':'')+d.n));c.appendChild(el('div','sm','首領:'+ET[d.boss].n));c.appendChild(el('p','sm',d.d));
   const dl=el('div','sm');dl.style.cssText='margin:6px 0;padding:6px 8px;background:#0006;border-left:3px solid #d4a72c;line-height:1.6';dl.innerHTML='<b style="color:#d4a72c">掉落機率</b><br>'+DROPS(d).map(x=>'・'+x).join('<br>');c.appendChild(dl);c.appendChild(row);body.appendChild(c)};
  const tbl=el('div','tcard');tbl.style.cssText='border-color:#d4a72c;grid-column:1/-1;flex-basis:100%;width:100%;box-sizing:border-box';tbl.innerHTML='<b>掉落機率一覽(主地圖)</b><div class="sm" style="line-height:1.7;margin-top:4px">・天堂門票:擊敗任何敵人 2%<br>・活動卡池(每抽):天墜・無雙 1%、聖焰麒麟 1%、妖王之魂 5%、金幣 1500G 37%、金幣 4000G 30%、經驗 +2000 15%、金幣 20000G 11%<br>・妖王之魂:擊敗任何 Boss 5%<br>・主線頭目:首次擊敗必定獲得劇情道具<br>・彼岸花:地圖上採摘 100%<br>・寶箱:金幣 100%(依寶箱等級)<br>・所有敵人:金幣與經驗 100%(依世界等級加成)</div>';body.appendChild(tbl);
  const h1=el('h4','','一般副本');h1.style.cssText='margin:12px 0 4px;color:#d4a72c;grid-column:1/-1;flex-basis:100%;width:100%;box-sizing:border-box';body.appendChild(h1);
  for(const d of DUNGEON.filter(d=>!d.legend)){const row=el('div');for(let t=1;t<=3;t++){const lock=me.lv<d.lv[t-1]||(t>1&&(me.dgc[d.id]|0)<t-1),b=mkb(DG_TN[t]+' Lv.'+d.lv[t-1]+((me.dgc[d.id]|0)>=t?' ✓':''),()=>dgOpen(d.id,t),lock);row.appendChild(b);row.appendChild(document.createTextNode(' '))}dcard(d,row)}
  const h2=el('h4','','傳說副本');h2.style.cssText='margin:14px 0 4px;color:#ff6a5a;grid-column:1/-1;flex-basis:100%;width:100%;box-sizing:border-box';body.appendChild(h2);
  for(const d of DUNGEON.filter(d=>d.legend)){const row=el('div'),lock=me.lv<d.lv[0],b=mkb('挑戰 Lv.'+d.lv[0]+((me.dgc[d.id]|0)>=1?' ✓':''),()=>dgOpen(d.id,1),lock);row.appendChild(b);dcard(d,row)}
}
 box.appendChild(wrap)}

/* ================= 特效・動作大幅強化 ================= */
const clsPal=()=>me.cls==='mage'?PALX.thunder:me.cls==='ninja'?PALX.shadow:PALX.sam;
const enchPal=()=>{const e=me.ench&&me.ench.lv?me.ench.e:'';return e==='fire'?PALX.fire:e==='ice'?PALX.ice:e==='thunder'?PALX.thunder:e==='blood'?['#ffd0d0','#e04a5a','#8a1a2a']:null};
const vRays=(x,y,r,pal,t=.5,n=12)=>{r*=1.25;t*=1.15;n=Math.round(n*1.4);vfx.push({k:'rays',x,y,r,pal,t,m:t,n,a0:Math.random()*6.28})};
const vShock=(x,y,r,pal,t=.4)=>{r*=1.25;t*=1.15;vfx.push({k:'shock',x,y,r,pal,t,m:t});vfx.push({k:'shock',x,y,r:r*.6,pal,t:t*.7,m:t*.7})};
/* 閃避翻滾(Shift / 「閃」鈕) */
function dodge(){if(gs.mode!=='play'||me.dead||me.riding||me.sc==='ui'||(me.dCd||0)>0||me.lock>0)return;
 const vx=me.dx||me.face||1,vy=me.dx===undefined&&!me.dy?0:(me.dy||0);me.dCd=.9;me.ifr=Math.max(me.ifr,.35);me.ifrMax=.35;me.lun={t:.2,vx:vx*560,vy:vy*560};if(vx)me.face=vx>0?1:-1;
 me.ga=.4;vRing(me.x,me.y,46,clsPal(),.3);for(let i=0;i<10;i++)parts.push({x:me.x,y:me.y,vx:rnd(-60,60)-vx*80,vy:rnd(-50,10)-vy*80,t:.5,m:.5,c:pick(['#d8c8a0','#b8a880','#fff']),g:0,s:Math.random()<.4?3:2});shake(1.5)}
/* 擊殺爆裂 */
function deathFx(d,t){const pal=enchPal()||(t.boss?PALX.gold:PALX.shadow),big=!!t.boss,x=d.x,y=d.y-(t.r||10)*.5;
 vShock(x,y,big?150:44,pal,big?.7:.35);vRays(x,y,big?170:55,pal,big?.8:.4,big?18:10);burst(x,y,pal,big?60:16,big?280:150,-20);vfx.push({k:'spark',x,y,a:Math.random()*6,t:.3,m:.3,big:1});
 if(big){slowmo(.22,1.3);cine(1.3);gs.hs=Math.max(gs.hs,.18);shake(14);for(let i=0;i<5;i++)lateDo(i*.12,()=>{xcut(x+rnd(-30,30),y+rnd(-30,10),PALX.gold);vShock(x+rnd(-40,40),y+rnd(-30,30),80,PALX.fire,.4);burst(x+rnd(-30,30),y+rnd(-20,20),['#ffd34d','#fff'],18,200,-30)})}
 else if(Math.random()<.4)gs.hs=Math.max(gs.hs,.035)}
/* 元素附魔光環(每幀) */
function updFx(dt){if(me.dCd>0)me.dCd-=dt;const p=enchPal();
 if(p&&!me.dead&&me.ench.lv){me.eT=(me.eT||0)-dt;if(me.eT<=0){me.eT=.12-.012*me.ench.lv;const e=me.ench.e,a=Math.random()*6.28;
  parts.push({x:me.x+Math.cos(a)*10,y:me.y-6,vx:Math.cos(a)*10,vy:e==='fire'?rnd(-60,-30):e==='ice'?rnd(-14,-4):e==='blood'?rnd(10,30):rnd(-40,-10),t:.5,m:.5,c:pick(p),g:0,s:Math.random()<.35?2:1});
  if(e==='thunder'&&Math.random()<.1*me.ench.lv)vZap(me.x+rnd(-14,14),me.y-26,me.x+rnd(-18,18),me.y+2)}}
 if(me.moving&&!me.riding&&me.sc!=='x'){me.fT=(me.fT||0)-dt;if(me.fT<=0){me.fT=.2;parts.push({x:me.x-me.face*3,y:me.y,vx:rnd(-8,8),vy:rnd(-10,-2),t:.35,m:.35,c:me.sc==='w'?'#b8a880':'#d8c8a8',g:0,s:1})}}
 if(me.cmbN>0){me.cmbT-=dt;if(me.cmbT<=0)me.cmbN=0}}
/* 連擊計數 */
function bumpCombo(){me.cmbN=(me.cmbN|0)+1;me.cmbT=2.2;me.cmbPop=.25;if(me.cmbN%25===0){toast(me.cmbN+' 連擊!');vRays(me.x,me.y,70,clsPal(),.4,10);gs.flash=Math.max(gs.flash,.08)}}

/* ================= 代碼兌換 ================= */
const REDEEM={NANIWA1M:{g:1000000,t:'獲得 1,000,000 金幣!'},'MUSOU-TENTUI-550':{it:'w_samurai_14',t:'獲得「天墜・無雙」!(已放入背包)'},'CHIGOKU-AKAYO-550':{it:'w_samurai_15',t:'獲得「血獄・赤夜」!(已放入背包)'},'KIRIN-SEIEN-777':{it:'mt_qilin',t:'獲得傳說坐騎「聖焰麒麟」!(背包→坐騎)'},'HYOGOKU-SOUKA-550':{it:'w_samurai_16',t:'獲得傳說雙刀「冰獄・霜華雙刃」!(已放入背包)'},'AKAYO-RYUKO-999':{it:'mt_rdragon',t:'獲得傳說召喚獸「赤夜・血龍皇」!(背包→坐騎)'}};
function openCode(){if(gs.mode!=='play')return;gs.mode='ui';$('codeBox').style.display='flex';$('codeIn').value='';$('codeMsg').textContent='';setTimeout(()=>$('codeIn').focus(),30)}
function closeCode(){if($('codeBox').style.display==='none')return;$('codeBox').style.display='none';if(gs.mode==='ui'&&$('ui').style.display!=='flex'&&$('dlg').style.display!=='block')gs.mode='play'}
function redeem(){const v=$('codeIn').value.trim().toUpperCase().replace(/\s/g,''),c=REDEEM[v],m=$('codeMsg');me.codes=me.codes||{};
 if(!v){m.textContent='請輸入代碼';return}if(!c){m.textContent='代碼無效';return}if(me.codes[v]){m.textContent='此代碼已經使用過了';return}
 if(c.it&&(has(c.it)||(c.it==='w_samurai_'+(me.eq.w|0))||(c.it==='mt_'+me.eq.m))){m.textContent='你已經擁有了';return}me.codes[v]=1;AU.play(c.it?'fanfare':'coin');if(c.g)addGold(c.g,true);if(c.it)addItem(c.it);m.textContent=c.t;toast(c.t,true);vRays(me.x,me.y,120,PALX.gold,.8,18);burst(me.x,me.y-12,['#ffd34d','#fff6c0'],30,160,-40);dirty();saveNow();setTimeout(closeCode,1400)}

/* ================= 武器專屬特效 ================= */
const WPAL={pink:['#fff0f8','#ff9ad0','#b84a8a'],bflame:['#e0f4ff','#4aa0ff','#1a2a9a'],blood:['#ffd0d0','#e04a5a','#8a1a2a'],crim:['#fff0e0','#ff4a4a','#7a0a1a'],vthun:['#ffffff','#d89aff','#6a2ab0'],cryst:['#f0e0ff','#a06aff','#5a2aa0'],phx:['#fff6c0','#ff7a4a','#c02a2a'],plain:['#ffffff','#e0e8f0','#8a98a8']};
WPAL.gold=['#fff8d0','#ffd34d','#a8761a'];WPAL.ice=['#f0faff','#7ad0ff','#2a5aa0'];
const WFXT=[{pal:WPAL.plain},{pal:WPAL.pink},{pal:WPAL.bflame},{pal:WPAL.blood},{pal:WPAL.crim},{pal:WPAL.vthun},{pal:WPAL.cryst},{pal:WPAL.phx},{pal:WPAL.pink},{pal:WPAL.crim},{pal:WPAL.gold},{pal:WPAL.ice},{pal:WPAL.vthun},{pal:WPAL.ice},{pal:WPAL.gold},{pal:['#ffd0d0','#ff2a3a','#7a0a14']},{pal:['#f0faff','#7ad0ff','#2a5ab0']}];
const wfx=()=>WFXT[Math.min(WFXT.length-1,me.eq.w|0)];
const FXI={};for(const k in FXS){const i=new Image();i.src=FXS[k].u;FXI[k]=i}
function spFx(n,x,y,a,w,t,fy,fl){t=(t||.3)*1.25;vfx.push({k:'sp',n,x,y,a,w:w*1.42,t,m:t,fy:!!fy,fl:!!fl})}
const RINGF={1:'cres2_P',2:'cres2',3:'ring2_K',4:'cres2_K',6:'ring2',7:'ring2_Y',8:'cres2_P',9:'ring2_K',10:'ring2_Y',11:'cres2',12:'cres2_P',13:'n_sky1',14:'ts13',15:'bx2',16:'n_sky3'};
const WSP=[null,['bf','n_cresC','bf'],['islash','n_cresB','n_crossF'],['claw_K','n_smokeD','claw_K'],['rect_R','n_lightE','n_crossF'],['ringA','n_cresA','ringC'],['n_iceS','n_iceS','n_boltQ'],['n_fireR','cres_R','n_streakG'],['n_purH','n_purX','spike_P'],['n_purT','n_darkU','spike_K'],['n_whiteZ','n_whiteAF','n_boltQ'],['n_iceY','n_blueAE','n_crossF'],['n_purH','n_purX','n_darkU'],['n_sky4','n_sky3','n_sky2'],['ts0','ts1','ts6'],['bx6','bx7','bx1'],['n_iceY','n_blueAE','n_iceS']];
function wfxSp(cm,px,py,a,r,fin,tw){wfxSp0(cm,px,py,a,r,fin,tw);const t=Math.min(16,(tw===undefined?me.eq.w:tw)|0),pal=(WFXT[t]||WFXT[0]).pal||['#fff','#ffe9a8'];lateDo(.05,()=>wfxSp0(cm,px,py,a+(cm?-.18:.18),r*1.22,false,tw));
 for(let i=0;i<(fin?22:12);i++){const an=a+rnd(-1.1,1.1),rr=r*rnd(.45,1.05);parts.push({x:px+Math.cos(an)*rr,y:py-6+Math.sin(an)*rr*.8,vx:Math.cos(an)*rnd(40,170),vy:Math.sin(an)*rnd(40,170)-20,t:rnd(.25,.55),m:.55,c:pick(pal),g:60,s:Math.random()<.35?3:2})}
 vfx.push({k:'shock',x:px+Math.cos(a)*r*.5,y:py-6+Math.sin(a)*r*.5,r:fin?r*.9:r*.55,pal,t:.22,m:.22});if(fin){shake(4);vRing(px+Math.cos(a)*r*.4,py+Math.sin(a)*r*.4,r*.9,pal,.35)}}
function wfxSp0(cm,px,py,a,r,fin,tw){const t=Math.min(16,(tw===undefined?me.eq.w:tw)|0),s=WSP[t];if(!s)return;if(fin&&RINGF[t])spFx(RINGF[t],px,py-2,0,r*1.45,.55,false,Math.cos(a)<0);const n=s[cm];if(n.startsWith('ring')){spFx(n,px,py-4,0,r*(fin?1.5:1.2),fin?.5:.38,false,Math.cos(a)<0);return}const ca=Math.cos(a),sa=Math.sin(a),big=/^spike/.test(n)?1.05:/^(beam|bf)/.test(n)?1.25:/^claw/.test(n)?.5:.95,d=n.startsWith('claw')?.62:.55;
 spFx(n,px+ca*r*d,py+sa*r*d,a,r*big*(fin?1.25:1),fin?.4:.3,cm===1);if(t>=6&&fin)spFx('burst',px+ca*r*.3,py,a,r*.9,.4);if(t===1&&fin)spFx('bf',px,py,a+3.14,r*1.25,.4)}
function wfxAtk(cm,px,py,a,r,fin,tw){{const tt=Math.min(16,(tw===undefined?me.eq.w:tw)|0);snd(fin?'heavy':'slash',px,py,{pitch:fin?1:(cm?1.12:1)});const el={2:'ice',11:'ice',13:'ice',3:'blood',9:'fire',7:'fire',5:'thunder',6:'thunder',14:'shine',15:'blood',16:'ice',12:'magic',8:'chime',10:'shine'}[tt];if(el&&(fin||tt>=14))lateDo(.04,()=>snd(el,px,py,{vol:fin?1:.55}))}wfxSp(cm,px,py,a,r,fin,tw);const t=Math.min(16,(tw===undefined?me.eq.w:tw)|0),p=(WFXT[t]||WFXT[7]).pal,ca=Math.cos(a),sa=Math.sin(a);
 if(t===16){const IC=['#ffffff','#9ae0ff','#4aa0ff'];for(let i=0;i<24;i++)lateDo(i*.01,()=>parts.push({x:px+ca*(14+i*7)+rnd(-8,8),y:py+sa*(14+i*7)+rnd(-8,8),vx:rnd(-40,40),vy:rnd(-50,10),t:.9,m:.9,c:pick(IC),g:-10,s:i%5?2:3}));lateDo(.07,()=>spFx(cm===1?'n_cresB':'n_cresA',px+ca*r*.5,py-4+sa*r*.5,a+(cm===1?.5:-.5),r*1.1,.26,cm!==1));if(fin){vRing(px,py,r*1.3,['#f0faff','#7ad0ff','#2a5ab0'],.5);spFx('ts6_B',px+ca*r*.6,py-6+sa*r*.6,a,r*1.3,.4);shake(5)}return}
 if(t===15){for(let i=0;i<26;i++)lateDo(i*.01,()=>parts.push({x:px+ca*(14+i*7)+rnd(-8,8),y:py+sa*(14+i*7)+rnd(-8,8),vx:rnd(-50,50),vy:rnd(-40,30),t:.9,m:.9,c:pick(['#ff2a3a','#a0101c','#ff8090']),g:260,s:2}));if(fin){vRing(px,py,r*1.3,['#ffd0d0','#ff2a3a','#7a0a14'],.5);shake(5)}return}
 if(t===14){for(let i=0;i<22;i++)lateDo(i*.01,()=>parts.push({x:px+ca*(14+i*7)+rnd(-8,8),y:py+sa*(14+i*7)+rnd(-8,8),vx:rnd(-40,40),vy:rnd(-60,-10),t:.9,m:.9,c:pick(['#fff0b0','#ffd060','#ffffff']),g:-20,s:2}));if(fin){vRing(px,py,r*1.2,WPAL.gold,.5);shake(4)}return}
 if(t===0){burst(px+ca*r*.6,py+sa*r*.6,['#fff','#c8d0d8'],4,70);return}
 if(t===1){for(let i=0;i<10;i++)lateDo(i*.015,()=>parts.push({x:px+ca*(20+i*8),y:py+sa*(20+i*8),vx:rnd(-40,40),vy:rnd(-50,-10),t:.8,m:.8,c:pick(p),g:20,s:2}));return}
 if(t===2){for(let i=0;i<12;i++)lateDo(i*.012,()=>parts.push({x:px+ca*(16+i*7)+rnd(-6,6),y:py+sa*(16+i*7)+rnd(-6,6),vx:rnd(-12,12),vy:rnd(-70,-30),t:.9,m:.9,c:pick(p),g:-30,s:2}));return}
 if(t===3){for(let i=0;i<14;i++)parts.push({x:px+ca*(24+i*6)+rnd(-8,8),y:py+sa*(24+i*6)+rnd(-8,8),vx:rnd(-30,30),vy:rnd(-30,10),t:.7,m:.7,c:pick(p),g:160,s:2});return}
 if(t===4){xcut(px+ca*(r*.6),py+sa*(r*.6),p);shake(2);return}
 if(t===5){for(let i=0;i<12;i++){const aa=Math.random()*6.28;parts.push({x:px+Math.cos(aa)*r*.8,y:py+Math.sin(aa)*r*.5,vx:Math.cos(aa)*40,vy:Math.sin(aa)*30-20,t:.5,m:.5,c:pick(p),g:0,s:2})}return}
 if(t===6){vRays(px+ca*50,py+sa*50,r*.9,p,.3,10);for(let i=0;i<8;i++)parts.push({x:px+ca*(20+i*12),y:py+sa*(20+i*12),vx:Math.cos(a+rnd(-1,1))*90,vy:Math.sin(a+rnd(-1,1))*90,t:.5,m:.5,c:pick(p),g:0,s:2});return}
 if(t===7){for(let i=0;i<14;i++){const aa=Math.random()*6.28;parts.push({x:px+Math.cos(aa)*r*.7,y:py+Math.sin(aa)*r*.5,vx:0,vy:-rnd(40,90),t:.8,m:.8,c:pick(p),g:-20,s:2})}}}
function wForceCrit(o){if((me.eq.w|0)===14&&o&&o.fin){me.tcF=1;return true}if((me.eq.w|0)===0&&(me.tc|0)>=5){me.tc=0;me.tcF=1;return true}return false}
function wTraitMul(e,crit){if(wBroken())return 1;const t=me.eq.w|0,B=ET[e.t].boss;let m=1;
 if(t===0&&crit&&me.tcF){m*=1.5;me.tcF=0}
 if(t===14)m*=1.25;if(t===15){m*=1.25;if(me.hp<me.mhp*.5)m*=1.3}if(t===16){m*=1.25;if(e.slow>0)m*=1.15}if(t===2&&e.slow>0)m*=1.2;if(t===4&&B)m*=1.25;if(t===9&&me.hp<me.mhp*.5)m*=1.4;return m}
function wfxHit(e,o,d){if(wBroken())return Object.assign({},o);const t=Math.min(16,me.eq.w|0),r=Math.random();o=Object.assign({},o);o.hc=o.hc||WFXT[t].pal;const A=atkNow(),pal=WFXT[t].pal,ex=e.x,ey=e.y-e.r*.8;
 me.tc=(me.tc|0)+1;d=d|0;const a0=Math.atan2(e.y-me.y,e.x-me.x),SU=(['','_P','_B','_R','','_P','','','_P','_R','','_B','_P','_B','','','_B'][t]||''),tf=(n,x,y,a,w,tt)=>spFx('ts'+n+(n===0||n===1||n===2||n===8||n===10?'':SU),x,y,a,w,tt);
 const heal=f=>{if(!me.dead)me.hp=Math.min(me.mhp,me.hp+Math.max(1,d*f))};
 const extra=(m,dl)=>lateDo(dl,()=>{if(e.dead||enchHit.busy)return;enchHit.busy=1;hitE(e,m,{hc:pal,noRage:1});enchHit.busy=0});
 const area=(rad,m,x)=>{if(enchHit.busy)return;enchHit.busy=1;hitArea(e.x,e.y,rad,m,{hc:pal,noRage:1,...x});enchHit.busy=0};
 const big=(x,y,rad,sh,fl,hs)=>{vRing(x,y,rad,pal,.5);lateDo(.08,()=>vRing(x,y,rad*.65,pal,.4));lateDo(.16,()=>vRing(x,y,rad*.35,pal,.3));vShock(x,y,rad*.8,pal,.4);vRays(x,y-8,rad*1.1,pal,.45,14);burst(x,y-8,pal,36,260);shake(sh||6);if(fl)gs.flash=Math.max(gs.flash,fl);if(hs)gs.hs=Math.max(gs.hs,hs)};
 if(t===0){if(me.tc%5===4){float(me.x,me.y-40,'蓄力完成','#fff');burst(me.x,me.y-14,['#fff','#c8d0d8'],14,140)}}
 else if(t===1&&r<.25){tf(4,ex,ey,a0-.4,170,.3);tf(4,ex,ey,a0+.4,170,.3);extra(.5,.1);extra(.5,.2);for(let i=0;i<3;i++)lateDo(i*.05,()=>vfx.push({k:'iline',x:ex-34,y:ey-18+i*8,x2:ex+34,y2:ey+10+i*8,t:.16,m:.16}));vShock(ex,ey,40,pal,.25);burst(ex,ey,['#ffc0e0','#ffffff','#ffd34d'],18,200);snd('slash');snd('chime');float(ex,ey-26,'名門連斬!','#ffc0e0',true)}
 else if(t===2){o.slow=2;if(me.tc%3===0)tf(5,ex,ey,0,120,.3);burst(ex,ey,['#8af0ff','#ffffff','#4aa0ff'],10,150);if(!(e.slow>0)){vRing(e.x,e.y,50,pal,.35);vShock(ex,ey,36,pal,.25);float(ex,ey-22,'寒氣','#8af0ff',true)}}
 else if(t===3){tf(12,ex,ey,a0,140,.26);if(!(e.burn&&e.burn.c)){snd('blood');float(ex,ey-24,'流血!','#ff4a58',true);vShock(ex,ey,44,['#ff2a3a','#8a0a18'],.3);vRing(e.x,e.y,56,['#ff2a3a','#8a0a18','#ff9a9a'],.4)}o.burn={d:Math.max(3,A*.12),t:5,c:'#e0182a'};heal(.03);for(let i=0;i<10;i++)parts.push({x:ex,y:ey,vx:rnd(-120,120),vy:rnd(-140,-20),t:.7,m:.7,c:pick(['#e0182a','#a0101c','#ff4a58']),g:420,s:2})}
 else if(t===4&&r<.25&&!o.stun){tf(6,ex,ey,0,200,.4);o.stun=.5;snd('boom');float(ex,ey-24,'斬鬼震!','#ffe890',true);vRays(ex,ey,70,['#ffe890','#fff'],.35,10);vShock(ex,ey,60,['#ffe890','#fff'],.3);burst(ex,ey,['#ffe890','#fff'],20,220);shake(4)}
 else if(t===5&&r<.2){tf(14,e.x,e.y,0,200,.45);tf(9,e.x,e.y+10,0,200,.45);vPillar(e.x,e.y,WPAL.vthun,.6);lateDo(.05,()=>vPillar(e.x-24,e.y,WPAL.vthun,.4));lateDo(.1,()=>vPillar(e.x+24,e.y,WPAL.vthun,.4));big(e.x,e.y,90,8,.35,.07);snd('thunder');float(ex,ey-28,'落雷!!','#cfb8ff',true);area(80,1.3,{stun:.4})}
 else if(t===6&&!enchHit.busy){const bs=[];for(const q of vis())if(q!==e&&!q.dead){const dd=dist(q.x,q.y,e.x,e.y);if(dd<200)bs.push([dd,q])}bs.sort((a,b)=>a[0]-b[0]);enchHit.busy=1;let px=e.x,py=e.y-8;vShock(ex,ey,36,pal,.25);for(const[,q]of bs.slice(0,2)){vZap(px,py,q.x,q.y-8);tf(12,(px+q.x)/2,(py+q.y)/2-8,Math.atan2(q.y-py,q.x-px),Math.max(90,dist(px,py,q.x,q.y)*1.1),.3);vShock(q.x,q.y-8,34,pal,.25);burst(q.x,q.y-8,pal,10,160);hitE(q,.6,{hc:WPAL.vthun,noRage:1});px=q.x;py=q.y-8}enchHit.busy=0;if(bs.length)snd('thunder',null,null,{vol:.7});float(ex,ey-24,'連鎖雷電','#fff060',true)}
 else if(t===7){tf(7,ex,ey,a0,130,.26);o.burn={d:Math.max(3,A*.15),t:4,c:'#ff7a2a'};burst(ex,ey,['#ff7a2a','#ffd030','#ff3a1a'],8,130,-60);if(o.fin){tf(13,e.x,e.y,0,300,.5);tf(9,e.x,e.y+12,0,220,.5);big(e.x,e.y,120,10,.35,.08);for(let i=0;i<5;i++)lateDo(i*.05,()=>vPillar(e.x+rnd(-50,50),e.y+rnd(-20,20),pal,.5));snd('fire');snd('boom');float(ex,ey-30,'朱雀爆炎!!','#ffb060',true);area(100,1.2,{burn:o.burn})}}
 else if(t===8&&me.tc%6===0){tf(3,e.x,e.y-8,0,220,.5);tf(13,e.x,e.y,0,260,.5);big(e.x,e.y,130,6,.2,.06);for(let i=0;i<40;i++)lateDo(i*.012,()=>parts.push({x:e.x+rnd(-90,90),y:e.y-rnd(40,100),vx:rnd(-40,40),vy:rnd(60,140),t:1,m:1,c:pick(['#ffd0e4','#ffffff','#ff9ac8']),g:20,s:3}));me.hp=Math.min(me.mhp,me.hp+me.mhp*.03);snd('wind');snd('chime');float(ex,ey-30,'花吹雪!!','#ffb0d8',true);area(110,1.6)}
 else if(t===9&&me.hp<me.mhp*.5){if(me.tc%2===0)tf(9,me.x,me.y+8,0,170,.35);heal(.06);burst(ex,ey,['#ff2a3a','#ff8a4a','#200810'],14,200);if(me.tc%3===0){vShock(me.x,me.y-10,60,['#ff2a3a','#ff8a4a'],.3);float(me.x,me.y-42,'羅刹之怒','#ff4a3a',true)}}
 else if(t===10&&me.tc%8===0){tf(11,me.x,me.y-30,0,260,.6);tf(13,me.x,me.y,0,300,.6);me.buff.atk=Math.max(me.buff.atk||0,5);big(me.x,me.y,110,6,.4,.06);vPillar(me.x,me.y,WPAL.gold,1);snd('holy');float(me.x,me.y-46,'日輪覺醒!!','#ffd34d',true);for(let i=0;i<3;i++)lateDo(i*.15,()=>vRing(me.x,me.y,60+i*40,WPAL.gold,.5))}
 else if(t===11){o.slow=Math.max(o.slow||0,1);burst(ex,ey,['#cfeaff','#ffffff','#6ac0f0'],6,120);if(me.tc%5===0){tf(5,e.x,e.y-6,0,240,.5);tf(13,e.x,e.y,0,260,.5);o.stun=1.5;o.slow=2;big(e.x,e.y,110,6,.2,.07);snd('ice');float(ex,ey-28,'凍結!!','#cfeaff',true);area(90,.4,{slow:2});for(let i=0;i<14;i++)parts.push({x:e.x+rnd(-30,30),y:e.y-rnd(0,40),vx:rnd(-80,80),vy:rnd(-160,-40),t:.9,m:.9,c:pick(['#cfeaff','#ffffff','#6ac0f0']),g:320,s:3})}}
 else if(t===12){heal(.03);tf(3,ex,ey,0,110,.25);burst(ex,ey,['#b89aff','#ffffff','#5a2ab0'],6,130);if(r<.25){snd('magic');float(ex,ey-28,'分魂追擊!','#b89aff',true);extra(.6,.1);extra(.6,.22);vShock(me.x,me.y-10,60,pal,.3);for(let i=0;i<4;i++)lateDo(i*.07,()=>{(me.ghosts=me.ghosts||[]).push({x:me.x+(i%2?1:-1)*(14+i*8),y:me.y,f:me.face,t:.35});burst(e.x+rnd(-20,20),e.y-rnd(0,24),pal,6,160)});vSlash(e.x,e.y-10,rnd(0,6),70,pal,2.4,.25)}}
 else if(t===13){o.slow=Math.max(o.slow||0,1.2);e.fr=(e.fr|0)+1;burst(ex,ey,['#9ad0ff','#ffffff','#4a8aff'],8,140);if(e.fr>=3){e.fr=0;tf(6,e.x,e.y-10,0,280,.5);tf(13,e.x,e.y,0,320,.55);tf(9,e.x,e.y+12,0,220,.5);big(e.x,e.y,130,9,.35,.09);snd('ice');snd('boom');float(ex,ey-30,'蒼穹冰爆!!','#9ad0ff',true);for(let i=0;i<6;i++)vSlash(e.x,e.y-8,i*1.047,90,pal,2.4,.3);area(90,2.5,{stun:.6})}else{float(ex,ey-24,'霜痕×'+e.fr,'#9ad0ff');vShock(ex,ey,30+e.fr*10,pal,.25)}}
 else if(t===14){heal(.04);const a0=Math.atan2(e.y-me.y,e.x-me.x),G=['#fff0b0','#ffd060','#ffffff'];
  snd('shine',ex,ey,{vol:.45});extra(.7,.06);vShock(ex,ey,44,pal,.25);burst(ex,ey,G,14,220);spFx('ts4',ex,ey,a0,150,.28);for(let i=0;i<2;i++)vfx.push({k:'iline',x:ex-40,y:ey-16+i*10,x2:ex+40,y2:ey+8+i*10,t:.14,m:.14});
  if(o.fin&&time-(me.fsT||0)>.35){me.fsT=time;big(e.x,e.y,170,12,.5,.1);spFx('ts6',e.x,e.y-10,0,300,.55);spFx('ts13',e.x,e.y,0,340,.6);spFx('ts9',e.x,e.y+14,0,230,.55);for(let i=0;i<6;i++)vSlash(e.x,e.y-8,i*1.047+.3,150,pal,2.6,.4);snd('holy');float(ex,ey-34,'斬盡・終焉!!!','#ffe890',true);area(260,4,{stun:.5})}
  if(r<.2){snd('shine');snd('wind');float(ex,ey-28,'幻影分身!','#fff0b0',true);for(let i=0;i<3;i++){extra(.8,.08+i*.1);lateDo(i*.07,()=>{spFx(i%2?'ts3':'ts7',e.x+rnd(-24,24),e.y-12,rnd(0,6),130,.3);(me.ghosts=me.ghosts||[]).push({x:me.x+(i-1)*26,y:me.y+(i%2?6:-6),f:me.face,t:.4});vSlash(e.x+rnd(-20,20),e.y-10,rnd(0,6),80,pal,2.4,.25);burst(e.x+rnd(-20,20),e.y-rnd(0,24),G,6,170)})}}
  if(me.tc%7===0&&!enchHit.busy){snd('holy');float(ex,ey-40,'空間斬裂!!','#ffffff',true);const ca=Math.cos(a0),sa=Math.sin(a0);spFx('ts12',me.x+ca*230,me.y-8+sa*230,a0,520,.5);spFx('ts11',e.x,e.y-8,0,260,.45);spFx('ts14',e.x,e.y,0,190,.5);enchHit.busy=1;for(const q of vis()){const dx=q.x-me.x,dy=q.y-me.y,fw=dx*ca+dy*sa,pp=Math.abs(-dx*sa+dy*ca);if(fw>-30&&fw<460&&pp<50+q.r)hitE(q,3,{stun:.8,hc:pal,noRage:1})}enchHit.busy=0;
   for(let i=0;i<16;i++)lateDo(i*.012,()=>{const k=30+i*28;vShock(me.x+ca*k,me.y-8+sa*k,36,pal,.3);burst(me.x+ca*k,me.y-8+sa*k,G,5,180)});vRays(me.x+ca*200,me.y-8+sa*200,220,pal,.5,16);shake(11);gs.flash=Math.max(gs.flash,.45);gs.hs=Math.max(gs.hs,.08)}
  if(me.tc%15===0){me.dom={t:6,x:me.x,y:me.y,tick:0};me.buff.atk=Math.max(me.buff.atk||0,6);snd('holy');snd('magic');float(me.x,me.y-50,'無雙領域・展開!!','#ffe890',true);spFx('ts13',me.x,me.y,0,440,.7);spFx('ts5',me.x,me.y-4,0,380,.7);big(me.x,me.y,200,10,.5,.1)}}
 else if(t===15){const BL=['#ff2a3a','#c0101e','#ff8090'],a0=Math.atan2(e.y-me.y,e.x-me.x),pl=['#ffd0d0','#ff2a3a','#7a0a14'];heal(.05);
  snd('blood',ex,ey,{vol:.6});extra(.6,.07);spFx('bx4',ex,ey,a0+rnd(-.4,.4),150,.3);o.burn={d:Math.max(4,A*.15),t:4,c:'#e0182a'};for(let i=0;i<8;i++)parts.push({x:ex,y:ey,vx:rnd(-130,130),vy:rnd(-150,-20),t:.8,m:.8,c:pick(BL),g:420,s:2});
  if(o.fin&&time-(me.fsT||0)>.35){me.fsT=time;spFx('bx1',me.x+Math.cos(a0)*80,me.y-10+Math.sin(a0)*80,a0,360,.55,Math.cos(a0)<0);vShock(e.x,e.y,120,pl,.4);shake(9);gs.hs=Math.max(gs.hs,.08);snd('bloodBig');float(ex,ey-32,'赤月斬!!','#ff4a5a',true);area(200,3.5)}
  if(me.tc%6===0){me.rring={t:3,tick:0};snd('wind');snd('blood');float(me.x,me.y-44,'血輪','#ff4a5a',true)}
  if(r<.2){spFx('bx5',e.x,e.y-10,0,240,.45);vShock(e.x,e.y,90,pl,.3);burst(e.x,e.y-8,BL,30,240);shake(6);snd('bloodBig');snd('boom');float(ex,ey-28,'血爆!','#ff4a5a',true);area(110,1.8)}
  if(me.tc%10===0){spFx('bx8',e.x,e.y-40,0,260,.6);vRing(e.x,e.y,130,pl,.5);snd('bloodBig');float(ex,ey-36,'血潮!!','#ff4a5a',true);me.hp=Math.min(me.mhp,me.hp+me.mhp*.08);area(130,2.2,{kb:180})}
  if(me.tc%25===0){me.rtor={t:5,tick:0};me.buff.atk=Math.max(me.buff.atk||0,5);gs.flash=Math.max(gs.flash,.3);shake(12);snd('roar');snd('bloodBig');float(me.x,me.y-54,'赤夜終焉!!!','#ff2a3a',true)}}
 else if(t===16){const IC=['#ffffff','#9ae0ff','#4aa0ff'],pl=['#f0faff','#7ad0ff','#2a5ab0'],ca=Math.cos(a0),sa=Math.sin(a0);
  o.slow=Math.max(o.slow||0,1.5);snd('ice',ex,ey,{vol:.4});extra(.6,.07);spFx('ts4_B',ex,ey,a0+rnd(-.5,.5),140,.26);vShock(ex,ey,36,pl,.22);for(let i=0;i<7;i++)parts.push({x:ex,y:ey,vx:rnd(-120,120),vy:rnd(-140,-10),t:.7,m:.7,c:pick(IC),g:260,s:2});
  if(o.fin&&time-(me.fsT||0)>.35){me.fsT=time;snd('ice');snd('heavy');float(ex,ey-32,'霜月雙斬!!','#9ae0ff',true);shake(8);gs.hs=Math.max(gs.hs,.07);
   {const ox=me.x,oy=me.y-8;for(const sg of[1,-1]){const d=a0+sg*.27,dc=Math.cos(d),ds=Math.sin(d),sx=ox+sa*sg*42,sy=oy-ca*sg*42;for(let i=0;i<6;i++)lateDo(i*.035,()=>{const k=24+i*56,x=sx+dc*k,y=sy+ds*k;spFx('n_cresC',x,y,d,78+i*7,.2,sg<0);if(i%2)burst(x,y,IC,5,150)})}}
   lateDo(.09,()=>{spFx('ts6_B',me.x+ca*150,me.y-8+sa*150,a0,210,.42);spFx('n_crossF',me.x+ca*150,me.y-8+sa*150,a0,150,.36);vShock(me.x+ca*150,me.y-8+sa*150,110,pl,.4)});
   enchHit.busy=1;const T=[];for(const q of vis()){if(q.dead)continue;const dx=q.x-me.x,dy=q.y-me.y,fw=dx*ca+dy*sa,pp=Math.abs(-dx*sa+dy*ca);if(fw>-30&&fw<380&&pp<78+q.r){T.push(q);hitE(q,2.2,{hc:pl,noRage:1,slow:2})}}enchHit.busy=0;
   lateDo(.14,()=>{if(enchHit.busy)return;enchHit.busy=1;for(const q of T)if(!q.dead)hitE(q,2.2,{hc:pl,noRage:1,slow:2});enchHit.busy=0})}
  if(me.tc%8===0&&!me.iring){me.iring={t:4,tick:0};snd('wind');snd('ice');float(me.x,me.y-46,'冰龍迴旋!','#9ae0ff',true);spFx('n_sky3',me.x,me.y-6,0,190,.45);vRing(me.x,me.y,130,pl,.5)}
  if(me.tc%24===0&&!enchHit.busy){const zx=me.x,zy=me.y;snd('ice');snd('boom');snd('holy');float(zx,zy-58,'絕對零度!!!','#e0f6ff',true);me.buff.atk=Math.max(me.buff.atk||0,6);gs.flash=Math.max(gs.flash,.55);shake(14);gs.hs=Math.max(gs.hs,.12);slowmo(.3,.7);
   spFx('ts13_B',zx,zy,0,430,.8);spFx('ts5_B',zx,zy-6,0,340,.8);spFx('n_domeAA',zx,zy-30,0,330,.5);big(zx,zy,300,14,.55,.12);
   for(let i=0;i<10;i++)lateDo(.04+i*.035,()=>{const an=i*.628+rnd(-.2,.2),rr=70+((i*53)%190),x=zx+Math.cos(an)*rr,y=zy+Math.sin(an)*rr*.62;spFx('ts9_B',x,y-14,0,110+rnd(0,50),.6,false,i%2===0);vShock(x,y,50,pl,.3);burst(x,y-10,IC,10,200)});
   for(let i=0;i<70;i++){const an=Math.random()*6.28,sp=rnd(120,460);parts.push({x:zx,y:zy-10,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp*.62-40,t:rnd(.7,1.3),m:1.3,c:pick(IC),g:60,s:Math.random()<.3?3:2})}
   enchHit.busy=1;hitArea(zx,zy,300,6,{hc:pl,noRage:1,stun:2.5,slow:4});enchHit.busy=0}}
 return o}
function wfxShoot(x,y,a){const t=Math.min(7,me.eq.w|0);if(t<1)return;const p=WFXT[t].pal;burst(x,y,p,3+t,80+t*8);if(t>=3)vShock(x,y,20+t*3,p,.2)}

/* ================= 技能裝備(最多4個)與增益 ================= */
const SKBUF={
 iai:{crit:6},whirl:{def:6},fudo:{def:8,regen:8},wave:{atk:6},amat:{atk:10,spd:10},ryu:{atk:12,rate:12},rai:{spd:8,rate:8},batto:{crit:10,atk:10},
 kage:{spd:5},kunai:{rate:5},clone:{atk:6},smoke:{def:6,spd:6},chidori:{crit:6},fuma:{atk:8},kage2:{spd:8,crit:8},ansatsu:{crit:10},
 thunder:{rate:5},fireball:{atk:5},shiki:{regen:6},ice:{def:6},meteor:{atk:8},raijin:{spd:8,rate:8},hinotori:{regen:10,atk:10},kekkai:{def:8,regen:8}};
const BUFN={atk:['攻擊 +40%','#ff8a6a'],spd:['速度 +35%','#6ae0a8'],def:['防禦 +60%','#9ad0ff'],rate:['攻速 +30%','#ffe066'],crit:['暴擊 +22%','#fff6c0'],regen:['回復 3%/秒','#7aff9a']};
const buffText=id=>{const b=SKBUF[id];return b?Object.keys(b).map(k=>BUFN[k][0]+'('+b[k]+'秒)').join('、'):''};
const SKFX={iai:['spear',1.25,.55,1],whirl:['ringD',1,0,0],fudo:['ringC_B',1,0,0],wave:['ringA',1.1,.4,1],amat:['star',1.2,0,0],ryu:['spear_K',1.4,.6,1],rai:['spear_B',1.3,.6,1],batto:['ringA_K',1.3,.3,1],
 kage:['spear_B',1,.5,1],kunai:['spear',.8,.5,1],clone:['ringC_B',.8,0,0],smoke:['ringD_B',1,0,0],chidori:['spear_B',1.3,.6,1],fuma:['ringA',1.2,.3,1],kage2:['ringD_B',1.1,0,0],ansatsu:['spear_K',1.3,.6,1],
 thunder:['star',1,.3,1],fireball:['star_K',1,.5,1],shiki:['ringC',.9,0,0],ice:['spear_B',1.1,.5,1],meteor:['star_K',1.5,0,0],raijin:['ringD_B',1.2,0,0],hinotori:['ringA_K',1.4,0,0],kekkai:['ringC_B',1.2,0,0]};
Object.assign(SKFX,{whirl:['n_ringK',1,0,0],fudo:['n_domeAA',1.1,0,0],wave:['n_cresA',1.3,.45,1],iai:['n_streakG',1.5,.6,1],batto:['n_whiteZ',1.3,.4,1],rai:['n_boltQ',1.4,.6,1],ryu:['n_iceS',1.4,.6,1],amat:['n_flareW',1.3,0,0],thunder:['n_boltQ',1.2,.5,1],meteor:['n_impactAB',1.5,0,0],kekkai:['n_ringO',1.2,0,0],raijin:['n_tornJ',1.1,0,0],hinotori:['n_fireR',1.5,.5,1],ice:['n_iceY',1.2,.5,1],fireball:['n_fireR',1.1,.5,1]});
/* ---- 大型技能/祖靈特效層 ---- [sprite,mode(d方向/c中心/g地面/u上衝),size,delay,dur,dist] */
const SKL={
 iai:[['sk9','d',4.4,0,.45,1.4],['sk7','d',3.6,.04,.4,1.6],['sk5','d',1.9,.12,.5,2.6],['sk20','g',2.2,.14,.5,2.6],['sk6','d',4,.08,.35,1.2]],
 whirl:[['sk14','c',3.2,0,.6],['sk11','c',2.7,.08,.55],['sk13','u',1.7,.05,.75],['sk47','c',2.6,.16,.55],['sk37','g',2.6,.1,.6]],
 wave:[['sk2','d',2.8,0,.45,.9],['sk1','d',2.8,.1,.45,1.8],['sk34','d',3,.2,.5,2.7],['sk43','d',2.6,.25,.5,3.3]],
 fudo:[['sk38','g',2.8,0,.85],['sk37','g',3,.05,.7],['sk21','c',2.2,.1,.7],['sk20','g',2.6,.15,.6],['sk14_Y','c',3,.2,.6]],
 ryu:[['sk27','d',3.2,0,.45,1],['sk41','d',3,.06,.45,1.8],['sk45','d',3.6,.12,.45,2.4],['sk17','u',2.2,.2,.55,3]],
 rai:[['sk24','d',3.2,0,.45,1.2],['sk40','d',2.8,.06,.4,1.6],['sk17','u',2.4,.12,.6,2],['sk19','u',2.2,.14,.6,2],['sk22','g',2.6,.18,.5,2]],
 batto:[['sk6','d',4.8,0,.35,1.3],['sk7','d',4.2,.03,.4,1.5],['sk5','d',3,.1,.55,1.6],['sk16','c',2.8,.12,.55],['sk18','u',2.2,.16,.5,1.6]],
 amat:[['sk21_Y','c',3.4,0,.9],['sk19_Y','u',3.2,.05,.9],['sk39_Y','g',3.8,.08,.8],['sk18_Y','c',3.2,.12,.7],['sk14_Y','c',4.2,.2,.7],['sk33','c',3,.28,.6]],
 raijin:[['sk24','c',3,0,.5],['sk17','u',3,.05,.6],['sk22','g',3,.1,.5],['sk23','c',2.8,.15,.6]],
 hinotori:[['sk25','d',3.4,0,.55,1.2],['sk26','d',3.4,.1,.55,2.2],['sk14_F','c',3.2,.15,.6],['sk19_F','u',2.6,.2,.6,2.4]],
 kekkai:[['sk31','c',3.2,0,.8],['sk33','c',3,.08,.8],['sk30','c',2.8,.16,.7],['sk36','g',2.6,.2,.7],['sk21_P','c',2.6,.25,.6]],
 fuma:[['sk12','d',2.6,0,.5,1.4],['sk47','d',2.6,.1,.5,2.4],['sk46','d',3,.05,.4,1.6]],
 kage2:[['sk29','c',3,0,.6],['sk42','c',3,.08,.6],['sk30','c',2.6,.12,.5]],
 ansatsu:[['sk28','d',3.2,0,.45,1.2],['sk35','d',3,.08,.45,1.6],['sk32','d',3,.14,.4,1.8]],
 kage:[['sk42','c',3,0,.6],['sk29','c',2.8,.08,.55]],
 kunai:[['sk8','d',3,0,.4,1.2],['sk46','d',3.2,.05,.4,1.6],['sk6','d',3.6,.1,.35,1.4]],
 clone:[['sk15','c',2.8,0,.6],['sk44','c',2.8,.08,.6]],
 smoke:[['sk42','c',3.4,0,.7],['sk29','c',3,.1,.6]],
 chidori:[['sk24','d',3.2,0,.45,1.2],['sk45','d',3.4,.06,.45,1.8],['sk40','d',2.8,.12,.4,2.2]],
 thunder:[['sk17','u',2.6,0,.6],['sk24','c',3,.05,.5],['sk21','c',2.6,.1,.6]],
 fireball:[['sk25','d',3,0,.5,1.4],['sk26','d',3,.1,.5,2.2]],
 shiki:[['sk15','c',2.8,0,.6],['sk44','c',2.6,.08,.6],['sk32','c',2.6,.14,.5]],
 ice:[['sk27','d',3,0,.5,1.4],['sk20','g',2.6,.1,.6,2.2],['sk13','u',1.6,.15,.7,2.2]],
 meteor:[['sk19_F','u',3.2,0,.7,2.4],['sk39_F','g',3.6,.08,.7,2.4],['sk18','u',3,.12,.6,2.4],['sk38','g',3,.18,.7,2.4]]};
const SKBIG={amat:1,meteor:1,kekkai:1,hinotori:1,raijin:1,batto:1,iai:1,rai:1,ryu:1};
function skLayers(list,ox,oy,a){const lf=Math.cos(a)<0;for(const L of list){const[n,md,sz,dl,du,ds]=L;lateDo(dl||0,()=>{const f=FXS[n];if(!f)return;const w=100*sz*.82,h=f.h/f.w*w,dx=Math.cos(a)*100*(ds||0),dy=Math.sin(a)*100*(ds||0);
  if(md==='d')spFx(n,ox+Math.cos(a)*100*(ds||.6),oy-8+Math.sin(a)*100*(ds||.6),a,w,du||.5,lf);
  else if(md==='g')spFx(n,ox+dx,oy+dy-h*.4,0,w,du||.5);
  else if(md==='u')spFx(n,ox+dx,oy+dy-h*.46,0,w,du||.5);
  else spFx(n,ox+dx,oy+dy-10,0,w,du||.5)})}}
function skFxSpawn(id){const a=me.skA!==undefined?me.skA:skAng();if(SKL[id]){skLayers(SKL[id],me.x,me.y,a);if(SKBIG[id]){shake(7);gs.flash=Math.max(gs.flash,.18);gs.hs=Math.max(gs.hs,.05)}else shake(4)}const f=SKFX[id];if(!f)return;const r=100;
 if(f[3])spFx(f[0],me.x+Math.cos(a)*r*f[2],me.y-8+Math.sin(a)*r*f[2],a,r*f[1]*1.1,.5);else spFx(f[0],me.x,me.y-6,0,r*f[1]*1.15,.55)}
function skBuff(id,rk){skFxSpawn(id);const b=SKBUF[id];if(!b)return;let tx=[],c='#fff';for(const k in b){const d=b[k]+(rk-1);me.buff[k]=Math.max(me.buff[k]>0?me.buff[k]:0,d);tx.push(BUFN[k][0].split(' ')[0]);c=BUFN[k][1]}float(me.x,me.y-46,tx.join('/')+'↑',c,true)}
function fixLoadout(){const a=TREE[me.cls].filter(n=>n.kind==='a'&&me.learned[n.id]).map(n=>n.id);
 let l=Array.isArray(me.loadout)?me.loadout.filter((id,i,s)=>a.includes(id)&&s.indexOf(id)===i):a.slice();me.loadout=l.slice(0,4)}
function toggleEquip(id){fixLoadout();const i=me.loadout.indexOf(id);
 if(i>=0){me.loadout.splice(i,1);UI.msg='已卸下「'+SK[id].n+'」'}
 else if(me.loadout.length>=4){UI.msg='最多只能攜帶 4 個技能,請先卸下一個'}
 else{me.loadout.push(id);UI.msg='已裝備「'+SK[id].n+'」'}
 dirty();renderHot();if(window.__ui)window.__ui.refresh()}
function updBuffBar(){let b=document.getElementById('bufbar');if(!b){b=document.createElement('div');b.id='bufbar';b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:84px;display:flex;gap:5px;z-index:20;pointer-events:none;font:12px sans-serif';document.body.appendChild(b)}
 const on=gs.mode!=='title'&&gs.mode!=='ui',a=[];if(on)for(const k in BUFN){if(me.buff[k]>0&&BUFN[k])a.push(k+Math.ceil(me.buff[k]))}const key=a.join();if(b._k===key)return;b._k=key;b.innerHTML='';
 for(const s of a){const k=s.replace(/\d+$/,''),d=document.createElement('span');d.textContent=BUFN[k][0].split(' ')[0]+' '+s.slice(k.length);d.style.cssText='background:rgba(10,8,24,.78);border:1px solid '+BUFN[k][1]+';color:'+BUFN[k][1]+';padding:1px 6px;border-radius:9px';b.appendChild(d)}}

/* ================= 頭部裝備繪製與動態特效 ================= */
const GEARI={};for(const k in GEARS){const i=new Image();i.src=GEARS[k].u;GEARI[k]=i}
function gearIcon(k){const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d'),g=GEARS[k],i=GEARI[k];x.imageSmoothingEnabled=false;
 const draw=()=>{x.clearRect(0,0,24,24);const f=Math.min(22/g.w,22/g.h),w=Math.round(g.w*f),h=Math.round(g.h*f);x.drawImage(i,(24-w)>>1,(24-h)>>1,w,h)};if(i.complete&&i.naturalWidth)draw();else i.addEventListener('load',()=>{draw();for(const kk in IUC)if(kk[0]==='h')delete IUC[kk]});return c}
const TOPC=new WeakMap();
function topOf(fr){let t=TOPC.get(fr);if(t)return t;t={y:6,cx:fr.width/2};try{const d=fr.getContext('2d').getImageData(0,0,fr.width,fr.height).data;for(let y=0;y<fr.height;y++){let a=-1,z=-1;for(let x=0;x<fr.width;x++)if(d[(y*fr.width+x)*4+3]>60){if(a<0)a=x;z=x}if(a>=0&&z-a>=7){t={y,cx:(a+z)/2+.5};break}}}catch(e){}TOPC.set(fr,t);return t}
function glowAt(x,y,r,c,a){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.max(0,Math.min(1,a));ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore()}
function star4(x,y,s,c,a){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.max(0,Math.min(1,a));ctx.fillStyle=c;ctx.fillRect(x-s,y,s*2+1,1);ctx.fillRect(x,y-s,1,s*2+1);ctx.restore()}
function drawGear(k,fr,p,rx,ry,fl){const g=GEARS[k],im=GEARI[k];if(!g||!im||!im.complete||!im.naturalWidth)return;const tp=topOf(fr),hx=rx+(fl?-1:1)*(tp.cx-p.ax),hy=ry-p.ay+tp.y,sx=Math.round(SX(hx)),sy=Math.round(SY(hy));
 const off=0,yy=sy+4-Math.round(g.h/2),t=time;
 let sway=0;if(k==='hat')sway=Math.sin(t*1.7)*.07;
 const cx=sx,cy=yy+g.h/2;
 // 背景光暈(在裝備後面)
 if(k==='pur')glowAt(cx,cy,16,'#a06aff',.35+.25*Math.sin(t*5));
 else if(k==='blu')glowAt(cx,cy,15,'#6ad8ff',.25+.2*Math.sin(t*3));
 else if(k==='oni')glowAt(cx,cy,15,'#ff3a2a',.22+.18*Math.sin(t*7+Math.sin(t*13)));
 else if(k==='crn')glowAt(cx,cy-1,17,'#9ad0ff',.3+.2*Math.sin(t*2.4));
 else if(k==='fox')glowAt(cx,cy,12,'#ffd86a',.15+.1*Math.sin(t*4));
 ctx.save();ctx.translate(sx,k==='hat'?yy+g.h:yy);if(sway)ctx.rotate(sway);if(fl&&g.m==='mask')ctx.scale(-1,1);ctx.drawImage(im,Math.round(-g.w/2),k==='hat'?-g.h:0);ctx.restore();
 // 前景動態
 if(k==='pur'){if(Math.random()<.1)parts.push({x:hx+rnd(-7,7),y:hy+2,vx:rnd(-8,8),vy:rnd(-40,-18),t:.5,m:.5,c:Math.random()<.5?'#c9a0ff':'#fff',g:0,s:1});
  const f=(t*1.3)%1;if(f<.35){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.55*(1-f/.35);ctx.fillStyle='#e8d8ff';ctx.fillRect(cx-g.w/2+f/.35*g.w,yy+1,2,g.h-4);ctx.restore()}}
 else if(k==='fox'){for(let i=0;i<3;i++){const a=t*1.6+i*2.1,x=cx+Math.cos(a)*(g.w*.75),y=cy+Math.sin(a)*(g.h*.55);star4(Math.round(x),Math.round(y),1+(Math.sin(t*6+i*2)>0?1:0),'#ffe58a',.5+.5*Math.sin(t*5+i))}}
 else if(k==='hat'){if(Math.random()<.04)parts.push({x:hx+rnd(-9,9),y:hy+4,vx:rnd(-6,6),vy:rnd(8,18),t:1.1,m:1.1,c:Math.random()<.5?'#d8b070':'#8aa860',g:10,s:1})}
 else if(k==='blu'){star4(cx,Math.round(cy-1),1+Math.round(Math.sin(t*3)>.4),'#bff0ff',.5+.4*Math.sin(t*3));const f=(t*.9)%1.4;if(f<1){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.45*Math.sin(f*3.14);ctx.fillStyle='#fff';ctx.fillRect(cx-g.w/2+f*g.w,yy+2,1,g.h-4);ctx.restore()}
  if(Math.random()<.05)parts.push({x:hx+rnd(-8,8),y:hy+rnd(0,8),vx:0,vy:rnd(-12,-4),t:.7,m:.7,c:'#cfeaff',g:0,s:1})}
 else if(k==='oni'){const fl2=.5+.5*Math.sin(t*9+Math.sin(t*3)*3);for(const dx of[-3,3]){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.5+.5*fl2;ctx.fillStyle='#ff4a2a';ctx.fillRect(cx+dx-1,Math.round(cy+1),2,1);ctx.restore()}
  if(Math.random()<.14)parts.push({x:hx+rnd(-6,6),y:hy+4,vx:rnd(-8,8),vy:rnd(-46,-22),t:.6,m:.6,c:Math.random()<.5?'#ff7a2a':'#ffd070',g:-20,s:1})}
 else if(k==='crn'){if(Math.random()<.1)parts.push({x:hx+rnd(-10,10),y:hy-2,vx:rnd(-6,6),vy:rnd(8,20),t:.9,m:.9,c:Math.random()<.5?'#e8f6ff':'#9ad0ff',g:0,s:1});
  star4(cx+Math.round(Math.sin(t*2)*g.w*.4),Math.round(yy+3),1,'#fff',.5+.5*Math.sin(t*4.5))}}

let _HP=null;function HEROP(){if(_HP)return _HP;if(typeof HEROD==='undefined')return null;if(!HEROP.im){HEROP.im={};HEROP.n=0;HEROP.t=0;for(const k in HEROD.f)HEROD.f[k].forEach((u,i)=>{HEROP.t++;const im=new Image();im.onload=()=>{HEROP.n++};im.src=u;HEROP.im[k+i]=im})}
 if(HEROP.n<HEROP.t)return null;const p={w:HEROD.w,h:HEROD.h,ax:HEROD.ax,ay:HEROD.ay,idle:[],walk:[],atk:[],ride:[],hand:{idle:[],walk:[],atk:[],ride:[]}};
 for(const k of['idle','walk','atk','ride'])HEROD.f[k].forEach((u,i)=>{const c=document.createElement('canvas');c.width=HEROD.w;c.height=HEROD.h;c.getContext('2d').drawImage(HEROP.im[k+i],0,0);p[k].push(c);const h=HEROD.hand[k][i],f=HEROD.fc[k][i];p.hand[k].push({x:h[0],y:h[1]});TOPC.set(c,{y:f[1]-4,cx:f[0]})});
 _HP=p;return p}
