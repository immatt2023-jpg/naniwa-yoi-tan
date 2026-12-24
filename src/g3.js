
/* ================= 狀態 ================= */
const me={x:162*T,y:134*T,sc:'w',hp:150,mhp:150,lv:1,xp:0,sp:0,cls:'samurai',name:'無名',face:1,wk:0,ifr:0,dead:0,cdA:0,atkT:0,atkN:0,aim:0,moving:0,gold:0,learned:{},bag:{},eq:{w:0,m:'',p:''},riding:0,q:0,sq:{},bd:[false,false,false],flags:{doubt:0,loyal:0},chOpen:{},end:'',cd:{},cdM:{},buff:{atk:0,spd:0,xp:0},guard:0,spin:null,ifrMax:0};
const st={atk:20,mhp:150,def:8,spd:150,crit:.06,rate:.8,cdr:0,life:0,gold:0,xp:0,regen:0,mods:{}};
const gs={mode:'title',ui:null,shake:0,flash:0,fade:0,hs:0,dirty:false,saveT:0};
const tels=[],eps=[];const enemies=[],eById=new Map(),floats=[],vfx=[],projs=[],parts=[],allies=[],zonesFx=[],later=[],remotes=new Map();
let nextId=1,isHost=true,nr=null,netCode='',joinT=0,time=0,lastSnap=0,presT=0,hitBuf=[],hitT=0;
const cam={x:0,y:0};
const pet={x:0,y:0,fr:0};
const scn=id=>id==='w'?WORLD:(INT[id]||(id==='dg'?buildInterior(DGB):id==='ten'?(buildInterior(B.find(b=>b.k==='keep')),INT.ten):id==='ug'?buildUG(B.find(b=>b.k==='stairs')):null));
const vis=()=>enemies.filter(e=>e.sc===me.sc);
const TB={t:3,idle:0,cool:0},UB={t:2,idle:0,cool:0};
const dirty=()=>{gs.dirty=true};
const need=lv=>40+lv*28;
const LVMAX=60;const LVCAP=()=>Math.min(LVMAX,20+5*Math.max(me.wl|0,(me.flags&&me.flags.wlTop)|0));
function recalc(){const C=CLS[me.cls],m={};
 for(const n of TREE[me.cls]){const r=me.learned[n.id]|0;if(r&&n.mod)for(const k in n.mod)m[k]=(m[k]||0)+n.mod[k]*r}
 const pt=PET[me.eq.p];if(pt)for(const k in pt.m)m[k]=(m[k]||0)+pt.m[k];
 const mt=MOUNT[me.eq.m];if(mt&&mt.m)for(const k in mt.m)m[k]=(m[k]||0)+mt.m[k];
 const gr=GEAR[me.eq.h];if(gr)for(const k in gr.m)m[k]=(m[k]||0)+gr.m[k];
 for(const id of RELIC_IDS)if(me.bag[id])for(const k in RELIC[id].m)m[k]=(m[k]||0)+RELIC[id].m[k];
 trainMods(m);st.mods=m;st.atk=(C.atk+(me.lv-1)*C.atkP+WATK[me.eq.w|0]*(wBroken()?.5:1))*(1+(m.dmg||0));
 st.mhp=Math.round(C.hp+(me.lv-1)*C.hpP+(m.hp||0));st.def=C.def+(me.lv-1)*C.defP+(m.def||0);st.spd=C.spd*(1+(m.spd||0));
 st.crit=.06+(m.crit||0);st.rate=C.rate/(1+(m.rate||0));st.cdr=Math.min(.5,m.cdr||0);st.life=m.life||0;st.gold=m.gold||0;st.xp=m.xp||0;st.regen=m.regen||0;
 me.mhp=st.mhp;me.hp=Math.min(me.hp,me.mhp)}
function hellCurse(){if(!(me.curseT>0)){me._ch=me.hp;float(me.x,me.y-64,'血咒:無法回復・每秒 -2%','#c8182a',true)}me.curseT=6;burst(me.x,me.y-14,['#c8182a','#5a0a14'],10,90)}
function curseStep(dt){if(!(me.curseT>0))return;if(me.dead){me.curseT=0;return}me.curseT-=dt;if(me.hp>me._ch)me.hp=me._ch;me.hp=Math.max(1,me.hp-me.mhp*.02*dt);me._ch=me.hp;if(Math.random()<dt*6)parts.push({x:me.x+rnd(-8,8),y:me.y-rnd(4,30),vx:rnd(-6,6),vy:rnd(10,24),t:.6,m:.6,c:'#c8182a',g:20,s:1});if(me.curseT<=0)float(me.x,me.y-50,'血咒解除','#e8dcc0')}
const atkNow=()=>st.atk*(me.buff.atk>0?1.4:1);
const spdNow=()=>(me.chg>0?.55:1)*st.spd*(1+(me.riding&&MOUNT[me.eq.m]?MOUNT[me.eq.m].s:0))*(me.buff.spd>0?1.35:1);
const dmgRed=()=>{const d=st.def*(me.buff.def>0?1.6:1);return d/(d+90)};
const hotbar=()=>{const a=TREE[me.cls].filter(n=>n.kind==='a'&&me.learned[n.id]).map(n=>n.id);if(!Array.isArray(me.loadout))return a.slice(0,4);return me.loadout.filter(id=>a.includes(id)).slice(0,4)};

/* ================= 通知 / 特效工具 ================= */
function toast(t,big){const d=document.createElement('div');d.className='toast'+(big?' big':'');d.textContent=t;$('toasts').appendChild(d);while($('toasts').children.length>5)$('toasts').firstChild.remove();setTimeout(()=>d.remove(),3900)}
function float(x,y,txt,c,big){floats.push({x,y,txt:String(txt),c:c||'#fff',t:.9,big:!!big})}
function burst(x,y,c,n=8,sp=90,g=0){n=Math.min(130,Math.round(n*2.2));sp*=1.2;for(let i=0;i<n;i++){const a=Math.random()*6.2832,s=rnd(.3,1)*sp;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:rnd(.3,.7),m:.7,c:Array.isArray(c)?pick(c):c,g,s:Math.random()<.45?2:1})}}
const PALX={sam:['#ffffff','#9fd0ff','#3a6ad8'],gold:['#fff6c0','#ffd34d','#c8801a'],fire:['#fff0a0','#ff8a2a','#b02a10'],ice:['#ffffff','#9ae0ff','#3a7ad8'],shadow:['#f0e0ff','#a06aff','#4a2a8a'],thunder:['#ffffff','#ffec7a','#b8801a'],jade:['#f0fff8','#6ae0a8','#2a8a68']};
const vSlash=(x,y,a,r,pal,span=2.3,t=.2)=>{t*=1.2;r*=1.2;vfx.push({k:'slash',x,y,a,r,t,m:t,pal,span});vfx.push({k:'slash',x,y,a:a+.12,r:r*.78,t:t*.8,m:t*.8,pal,span:span*.8})};
const vRing=(x,y,r,pal,t=.4)=>{t*=1.2;r*=1.25;vfx.push({k:'ring',x,y,r,t,m:t,pal});vfx.push({k:'ring',x,y,r:r*.62,t:t*.75,m:t*.75,pal})};
const vBolt=(x,y)=>{const pts=[[x,y-300]];let yy=y-300,xx=x;while(yy<y){yy+=22+Math.random()*14;xx=x+(Math.random()-.5)*34;pts.push([xx,Math.min(yy,y)])}pts[pts.length-1][0]=x;vfx.push({k:'bolt',pts,t:.3,m:.3,x,y})};
const vZap=(x1,y1,x2,y2)=>{const pts=[[x1,y1]],n=Math.max(2,Math.round(dist(x1,y1,x2,y2)/16));for(let i=1;i<n;i++){const t=i/n;pts.push([x1+(x2-x1)*t+(Math.random()-.5)*14,y1+(y2-y1)*t+(Math.random()-.5)*14])}pts.push([x2,y2]);vfx.push({k:'bolt',pts,t:.25,m:.25,x:x2,y:y2,flat:1})};
const vPillar=(x,y,pal,t=.7)=>{t*=1.15;vfx.push({k:'pillar',x,y,pal,t,m:t});vfx.push({k:'ring',x,y,r:46,t:.4,m:.4,pal})};
const vTrail=(x,y,face)=>vfx.push({k:'trail',x,y,face,t:.28,m:.28,cls:me.cls,fr:currentFrame()});
function shake(v){gs.shake=Math.max(gs.shake,v)}
function lateDo(t,f){later.push({t,f})}
function currentFrame(){const sp=personSpec(me),p=SPR.person(sp);return me.moving?p.walk[Math.floor(me.wk)%4]:p.idle[Math.floor(time*2)%2]}
function personSpec(o){const C=CLS[o.cls||o.c]||CLS.samurai,c=o.cls||o.c;return{cls:c,hat:c==='samurai'?'topknot':c==='ninja'?'hood':'eboshi',hair:'#15131a',robe:C.robe,sash:c==='samurai'?'#c8b27a':c==='ninja'?'#b3282d':'#6f3fa5'}}

/* ================= 背包 / 商店邏輯 ================= */
const has=(id,n=1)=>(me.bag[id]|0)>=n;
function addItem(id,n=1){me.bag[id]=Math.min(id==='gem_rev'?4:99,(me.bag[id]|0)+n);dirty()}
function takeItem(id,n=1){if(!has(id,n))return false;me.bag[id]-=n;if(me.bag[id]<=0)delete me.bag[id];dirty();return true}
function snd(n,x,y,o){if(x==null){AU.play(n,o);return}const cx=CX+LW/2,cy=CY+LH/2,dx=x-cx,dd=Math.hypot(dx,(y||cy)-cy);if(dd>950)return;AU.play(n,Object.assign({pan:dx/(LW*.7),vol:Math.max(.25,1-dd/950)},o||{}))}
function addGold(n,quiet){if(n>=10&&!quiet)snd('coin');n=Math.round(n);if(!n)return;me.gold+=n;if(!quiet)float(me.x,me.y-46,'+'+n+'G','#ffd34d');dirty()}
function itemName(id){return ITEM[id]?ITEM[id].n:id}
function applyEff(e){if(!e)return;if(e.flag){if(me.flags[e.flag[0]]!=null){toast('你已經做出選擇了');return}me.flags[e.flag[0]]=e.flag[1]}if(e.gold)addGold(e.gold*GK);if(e.xp)gain(e.xp,true);if(e.item){addItem(e.item,e.n||1);toast('獲得:'+itemName(e.item)+(e.n>1?' ×'+e.n:''))}
 if(e.doubt)me.flags.doubt+=e.doubt;if(e.loyal)me.flags.loyal+=e.loyal;if(e.heal){me.hp=me.mhp;toast('精神恢復了')}if(e.rdx){if(has('mt_rdragon')){toast('你已經擁有赤夜・血龍皇了');return}if(!has('rdscale',25)){toast('需要「血龍皇之鱗」×25(目前 '+(me.bag.rdscale|0)+' 片;血獄・赤夜之淵每隻妖物 3% 掉落)',true);return}takeItem('rdscale',25);addItem('mt_rdragon');toast('獲得傳說召喚獸「赤夜・血龍皇」!(背包→坐騎)',true);spFx('rd0',me.x,me.y-60,0,380,1.2);shake(10);dirty();return}if(e.train){const c=Math.round(120*me.lv);if(me.gold<c){toast('修行費用不足(需 '+c+' 金幣)',true);return}me.gold-=c;const x=Math.round(60*me.lv+me.lv*me.lv*6);gain(x,true);vPillar(me.x,me.y,PALX.gold,.6);vRing(me.x,me.y,80,PALX.gold,.5);toast('修行完成!花費 '+c+' 金幣,獲得 '+x+' 經驗',true);dirty();return}if(e.spi){lateDo(.05,()=>{UI.chip='spi';UI.tab='train';gs.mode='ui';renderUI()});return}dirty()}
function useItem(id){const it=ITEM[id];if(!it||!has(id))return;
 if(it.w){if(it.w[0]!==me.cls){toast('這把武器是'+CLS[it.w[0]].n+'專用');return}me.eq.w=me.eq.w===it.w[1]?0:it.w[1];recalc();toast(me.eq.w?'裝備:'+it.n:'已卸下武器');dirty();return}
 if(it.mt){me.eq.m=me.eq.m===it.mt?'':it.mt;if(!me.eq.m)me.riding=0;recalc();toast(me.eq.m?'已選擇坐騎:'+it.n+'(按 R 上下坐騎)':'已收起坐騎');dirty();return}
 if(it.h){me.eq.h=me.eq.h===it.h?'':it.h;recalc();toast(me.eq.h?'裝備:'+it.n:'已卸下頭部裝備');dirty();return}
 if(it.pt){me.eq.p=me.eq.p===it.pt?'':it.pt;recalc();toast(me.eq.p?'寵物跟隨:'+it.n:'寵物已休息');dirty();return}
 if(it.q){toast(it.d);return}
 if(id==='gem_rev'){toast('紫玉會在你戰敗時自動發動');return}
 if(gs.mode!=='play'&&!gs.ui)return;
 if(id==='gem_hp'){takeItem(id);const h=Math.round(me.mhp*.6);me.hp=Math.min(me.mhp,me.hp+h);float(me.x,me.y-46,'+'+h,'#6aff8a');burst(me.x,me.y-12,['#ff6a6a','#ffd0d0'],14,70,-30)}
 else if(id==='gem_atk'){takeItem(id);me.buff.atk=60;toast('攻擊力 +40%(60 秒)');vPillar(me.x,me.y,PALX.ice)}
 else if(id==='gem_spd'){takeItem(id);me.buff.spd=60;toast('移動速度 +35%(60 秒)');vPillar(me.x,me.y,PALX.jade)}
 else if(id==='gem_inv'){takeItem(id);me.ifr=8;me.ifrMax=8;toast('8 秒無敵!');vPillar(me.x,me.y,PALX.gold)}
 else if(id==='gem_xp'){takeItem(id);me.buff.xp=120;toast('經驗加倍(120 秒)');vPillar(me.x,me.y,PALX.shadow)}
 else if(id==='gem_nuke'){takeItem(id);vRing(me.x,me.y,260,PALX.thunder,.6);shake(10);gs.flash=.5;for(const e of vis())if(dist(e.x,e.y,me.x,me.y)<260+e.r){hitE(e,8,{kb:40});vBolt(e.x,e.y)}}
 dirty()}
function buy(id){const it=ITEM[id];if(!it)return;UI.msg='';if(id==='gem_rev'&&(me.bag.gem_rev|0)>=4){UI.msg='紫玉最多攜帶 4 個';toast('紫玉最多只能攜帶 4 個,用掉才能再買',true);renderUI();return}
 if(me.gold<it.p){UI.msg='金幣不足';toast('金幣不足');return}
 if(it.w){if(has(id)){UI.msg='已經擁有了';toast('已經擁有了');return}}
 if(it.mt||it.pt||it.h){if(has(id)){UI.msg='已經擁有了';toast('已經擁有了');return}}
 if(!it.w&&!it.mt&&!it.pt&&!it.h&&(me.bag[id]|0)>=99){toast('已達上限');return}
 addItem(id,1);me.gold-=it.p;toast('購買:'+it.n);UI.msg='✔ 已購買:'+it.n+(it.w&&it.w[0]===me.cls&&it.w[1]>(me.eq.w|0)?'(已自動裝備)':'');
 if(it.w&&it.w[0]===me.cls&&it.w[1]>(me.eq.w|0)){me.eq.w=it.w[1];recalc();toast('已自動裝備')}
 if(it.h&&!me.eq.h){me.eq.h=it.h;recalc();UI.msg='✔ 已購買並裝備:'+it.n}
 if(it.mt&&!me.eq.m){me.eq.m=it.mt;recalc()}if(it.pt&&!me.eq.p){me.eq.p=it.pt;recalc()}
 dirty();if(window.__ui)window.__ui.refresh()}

/* ================= 升級 / 技能樹 ================= */
function giftHorse(){if(me.lv>=5&&me.flags&&!me.flags.gotHorse&&gs.mode==='play'){me.flags.gotHorse=1;if(!has('mt_horse')){addItem('mt_horse');if(!me.eq.m){me.eq.m='horse';recalc()}toast(document.body.classList.contains('touch')?'獲贈坐騎「駿馬」!點左側「騎」上馬,騎乘時「閃」會變成衝刺':'獲贈坐騎「駿馬」!按 R 上馬,按住 Shift 閃避(騎乘時衝刺) · F 祖靈 · U 修行',true);dirty()}}}
function gain(n,raw){let v=raw?n:n*(1+st.xp)*(me.buff.xp>0?2:1);me.xp+=Math.round(v);let up=0;
 const cap=LVCAP();while(me.xp>=need(me.lv)&&me.lv<cap){me.xp-=need(me.lv);me.lv++;me.sp++;up++}
 if(me.lv>=cap){me.xp=Math.min(me.xp,need(me.lv)-1);if(cap<LVMAX&&v>0&&time-(gs.capT||-99)>45){gs.capT=time;toast('已達等級上限 Lv.'+cap+':提升世界等級可再突破 5 級(選單 → 世界)')}}
 if(up){snd('level');recalc();me.hp=me.mhp;vRays(me.x,me.y,160,PALX.gold,.9,20);vShock(me.x,me.y,140,PALX.gold,.6);for(let i=1;i<4;i++)lateDo(i*.18,()=>vRing(me.x,me.y,60+i*50,PALX.gold,.5));gs.flash=Math.max(gs.flash,.25);shake(5);toast('Lv.'+me.lv+' 升級!血量・攻擊・防禦提升,獲得技能點 +'+up,true);vPillar(me.x,me.y,PALX.gold,1);vRing(me.x,me.y,120,PALX.gold,.7);burst(me.x,me.y-12,['#ffd34d','#fff6c0'],26,140,-40);dirty()}}
function nodeOf(id){return TREE[me.cls].find(n=>n.id===id)}
function canLearn(n){const r=me.learned[n.id]|0;if(r>=n.max)return'滿級';if(n.req&&!(me.learned[n.req]|0))return'需先學會前置技能';if(me.sp<n.cost)return'技能點不足';return''}
function learn(id){const n=nodeOf(id);if(!n)return;const why=canLearn(n);if(why){UI.msg=why==='技能點不足'?'技能點不足:「'+(n.n||n.id)+'」需要 '+n.cost+' 點(目前 '+me.sp+' 點)':why==='需先學會前置技能'?'需先學會前置技能才能學「'+(n.n||n.id)+'」':why;toast(why);if(window.__ui)window.__ui.refresh();return}UI.msg='✔ 已學習「'+(n.n||n.id)+'」';me.sp-=n.cost;me.learned[id]=(me.learned[id]|0)+1;recalc();
 if(n.kind==='a'&&me.learned[id]===1){if(Array.isArray(me.loadout)&&me.loadout.length<4&&!me.loadout.includes(id))me.loadout.push(id);const hi=hotbar().indexOf(id);toast('習得技能:'+SK[id].n+(hi>=0?'(快捷鍵 '+(hi+1)+')':'(已有4個技能,請到技能頁換裝)'),true)}dirty();if(window.__ui)window.__ui.refresh()}
function respec(){if(me.gold<300){toast('洗點需要 300 金幣');return}let back=0;for(const n of TREE[me.cls]){const r=me.learned[n.id]|0;if(!r)continue;const first=n.req===null;const k=first?r-1:r;back+=k*n.cost;me.learned[n.id]=first?1:0}
 me.gold-=300;me.sp+=back;recalc();toast('已洗點,返還技能點 '+back);dirty();if(window.__ui)window.__ui.refresh()}

/* ================= 戰鬥 ================= */
const near=(x,y,r)=>{let b=null,bd=r;for(const e of vis()){const d=dist(e.x,e.y,x,y)-e.r;if(d<bd){bd=d;b=e}}return b};
function send(tp,d){if(nr){nr.emit(tp,d).catch(()=>{})}else if(NH[tp])NH[tp](d,{isMe:true,peer:'me'})}
function hitE(e,mult,o={}){
 let d=atkNow()*mult*rnd(.92,1.08)*enchMul();const crit=(o.wf&&wForceCrit(o))||Math.random()<st.crit+(me.buff.crit>0?.22:0);if(crit)d*=1.8;if(o.wf)d*=wTraitMul(e,crit);if(!o.noRage||crit)snd(crit?'crit':'hit',e.x,e.y);d=Math.max(1,Math.round(d));
 if(!o.noRage)bumpCombo();if(!o.noRage)addRage(e.hp<=0?0:(ET[e.t].boss?1.5:2.5));o=enchHit(e,d,o);float(e.x+rnd(-8,8),e.y-e.r*1.7-6,(crit?'!':'')+d,crit?'#ffd34d':'#fff',crit);e.hurt=.12;
 if(st.life&&!me.dead)me.hp=Math.min(me.mhp,me.hp+d*st.life);if(crit){gs.hs=Math.max(gs.hs,.07);shake(2.5);vShock(e.x,e.y-e.r*.8,34,['#fff6c0','#ffd34d','#c8801a'],.25);burst(e.x,e.y-e.r,'#ffd34d',5,110)}
 let kx=0,ky=0;if(o.kb){const a=Math.atan2(e.y-(o.fy!=null?o.fy:me.y),e.x-(o.fx!=null?o.fx:me.x));kx=Math.cos(a)*o.kb;ky=Math.sin(a)*o.kb}
 burst(e.x,e.y-e.r*.8,o.hc||['#fff','#c8d8ff'],3,70);vfx.push({k:'spark',x:e.x,y:e.y-e.r*.8,a:Math.random()*6,t:crit?.24:.16,m:crit?.24:.16,big:crit?1:0});if(ET[e.t].dm&&!e.pv&&(!me.trT||time-me.trT>.25)){me.trT=time;gain(Math.ceil(1+me.lv*.25),true)}if(!o.noRage||crit){spFx(crit?'sk18':'sk7',e.x,e.y-e.r*.8,crit?0:Math.random()*.6-.3,crit?150:85,crit?.3:.2);const hc2=o.hc||['#fff','#ffe9a8'];burst(e.x,e.y-e.r*.8,hc2,crit?10:4,crit?220:150);if(crit){vfx.push({k:'shock',x:e.x,y:e.y-e.r*.8,r:54,pal:hc2,t:.25,m:.25});spFx('sk5',e.x,e.y-e.r*.8,Math.random()*6.28,120,.25);gs.hs=Math.max(gs.hs,.035)}}
 if(isHost||e.loc)applyHit(e,d,{stun:o.stun,slow:o.slow,burn:o.burn,kx,ky});
 else{e.hp=Math.max(1,e.hp-d);hitBuf.push([e.id,d,o.stun||0,o.slow||0,o.burn?+o.burn.d.toFixed(1):0,o.burn?o.burn.t:0,Math.round(kx),Math.round(ky)])}}
function applyHit(e,d,o){if(e.dead)return;if(e.pv){e.hurt=.12;lobbyHit(e,d);return}if(e.t===18&&e.sc==='dg')d*=1.6;e.hp-=d;e.hurt=.12;const B_=ET[e.t].boss;
 if(o){if(o.stun)e.stun=Math.max(e.stun||0,B_?Math.min(o.stun,.4):o.stun);if(o.slow)e.slow=Math.max(e.slow||0,o.slow);if(o.burn&&o.burn.d)e.burn={d:o.burn.d,t:o.burn.t,c:o.burn.c};
  if(o.kx||o.ky){const k=B_?.08:1;e.kx=(e.kx||0)+o.kx*k*6;e.ky=(e.ky||0)+o.ky*k*6}}
 if(ET[e.t].dm){if(e.hp<1)e.hp=ET[e.t].hp;return}
 if(ET[e.t].yld&&e.hp>0&&e.hp<emax(e)*.15)e.hp=0;
 if(e.hp<=0){e.dead=1;removeEnemy(e);send('kill',{i:e.id,t:e.t,x:e.x|0,y:e.y|0,dg:e.sc==='dg'?1:0});const sb=B_&&e.sc==='w'&&SBOSS.find(b=>b.t===e.t);if(sb)sb.bt=150;if(e.t===16&&e.sc==='ten')TB.cool=1200;if(e.t===14&&e.sc==='ug')UB.cool=40}}
function removeEnemy(e){const i=enemies.indexOf(e);if(i>=0)enemies.splice(i,1);eById.delete(e.id)}
const STORY_OK=()=>WLV()>=WLMAX(),WLV=()=>isHost?(me.wl|0):(gs.hostWL|0),WLM=b=>{const w=WLV();return w>0?(b?1+w:6*w):1},WLMAX=()=>me.bd.filter(Boolean).length,WLD=()=>1+WLV()*.4;
function mkEnemy(id,t,x,y,hp){const wm=ET[t].dm?1:WLM(!!ET[t].boss);if(isHost)hp*=wm;const e={wm,id,t,x,y,tx:x,ty:y,hp,s:0,st:0,cd:rnd(1,3),dash:0,dx:0,dy:0,sl:rnd(2,4),wx:x,wy:y,wt:0,an:Math.random()*6,hurt:0,fx:1,r:ET[t].r,kx:0,ky:0,stk:0,alt:0,altD:0,hitCd:0,px:x,py:y,sc:'w',stc:0,mv:0,mt:0,mc:2,ph:1};enemies.push(e);eById.set(id,e);return e}
function hitArea(x,y,r,mult,o){for(const e of vis())if(dist(e.x,e.y,x,y)<r+e.r)hitE(e,mult,{...o,fx:x,fy:y})}
const MOUSE={sx:0,sy:0,t:-99,on:0};
function mouseW(){return[CX+MOUSE.sx/SC,CY+MOUSE.sy/SC]}
function skAng(){if(MOUSE.on){const[wx,wy]=mouseW();return Math.atan2(wy-(me.y-10),wx-me.x)}return aimAngle()}
function skPt(maxd){const a=skAng();if(MOUSE.on){const[wx,wy]=mouseW(),d=Math.min(maxd,Math.hypot(wx-me.x,wy-me.y));return[me.x+Math.cos(a)*d,me.y+Math.sin(a)*d]}return null}
function aimAngle(){const ax=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joyV.x,ay=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0)+joyV.y;
 if(Math.hypot(ax,ay)>.25)return Math.atan2(ay,ax);const t=near(me.x,me.y,320);return t?Math.atan2(t.y-me.y,t.x-me.x):(me.face>0?0:Math.PI)}
function wpal(){return wfx().pal}
function swing(){const sd=Math.max(.24,Math.min(.4,(st.rate/(me.buff.rate>0?1.3:1))*.85));me.atkT=sd;me.atkM=sd;me.atkN=(me.atkN|0)+1;scareNpcs(150);wearW(DUR.swing)}
/* ================= 點按攻擊 / 蓄力攻擊 ================= */
const CHG={down:0,t:0};const vib=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(_){}};
function atkPress(){if(gs.mode!=='play'||me.dead)return;CHG.down=1;CHG.t=0;me.atkQ=.4}
function chgPress(){if(gs.mode!=='play'||me.dead)return;CHG.down=1;CHG.t=.25;me.chg=.001;vib(8)}
function atkRelease(){if(!CHG.down)return;CHG.down=0;const c=me.chg||0;me.chg=0;if(c>=.4&&gs.mode==='play'&&!me.dead)chargeAtk(c>=1?2:1)}
function chargeStep(dt){me.atkQ=Math.max(0,(me.atkQ||0)-dt);if(!CHG.down)return;if(me.dead||gs.mode!=='play'||me.sc!=='w'&&me.sc!=='dg'&&me.sc!=='ug'&&me.sc!=='ten'&&me.sc!=='lobby'){CHG.down=0;me.chg=0;return}
 CHG.t+=dt;if(CHG.t<=.25)return;const p=me.chg||0;me.chg=CHG.t-.25;const lv=me.chg>=1?2:me.chg>=.4?1:0;
 if(p<.4&&me.chg>=.4){snd('shine');vRing(me.x,me.y-10,34,PALX.gold,.3);vib(12)}
 if(p<1&&me.chg>=1){snd('holy');vRing(me.x,me.y-10,54,PALX.fire,.4);float(me.x,me.y-58,'蓄力 MAX','#ffd34d',true);shake(3);vib(28)}
 if(Math.random()<dt*(18+lv*16)){const a=Math.random()*6.283,r=30+Math.random()*26;parts.push({x:me.x+Math.cos(a)*r,y:me.y-12+Math.sin(a)*r*.7,vx:-Math.cos(a)*r*2.6,vy:-Math.sin(a)*r*1.8,t:.36,m:.36,c:lv===2?(Math.random()<.5?'#ff5a3a':'#ffd34d'):lv===1?'#ffd34d':'#ffffff',g:0,s:lv===2?2:1})}}
/* ================= 武器耐久 ================= */
const DUR={max:100,swing:.025,charge:.1,death:4};
function durFree(id){const it=ITEM[id];return !it||!it.w||!it.p||it.p>=100000}
function durOf(id){if(durFree(id))return null;const D=me.flags&&me.flags.dur;const v=D&&D[id];return typeof v==='number'?Math.max(0,Math.min(DUR.max,v)):DUR.max}
function durSet(id,v){if(durFree(id))return;me.flags=me.flags||{};const D=me.flags.dur=me.flags.dur||{};v=Math.max(0,Math.min(DUR.max,v));if(v>=DUR.max)delete D[id];else D[id]=Math.round(v*1000)/1000}
const wEqId=()=>'w_'+me.cls+'_'+(me.eq.w|0);
function wBroken(){const d=durOf(wEqId());return d!==null&&d<=0}
function wearW(n){const id=wEqId(),d=durOf(id);if(d===null||d<=0)return;const v=Math.max(0,d-n);durSet(id,v);
 if(v<=0){recalc();toast('「'+ITEM[id].n+'」已經損壞:攻擊加成減半、特性失效,請找鍛冶屋修理',true);snd('heavy');dirty()}
 else if(d>20&&v<=20){toast('「'+ITEM[id].n+'」耐久只剩 20%,記得找鍛冶屋修理');dirty()}
 else if(d>50&&v<=50)dirty()}
function repairCost(id){const d=durOf(id);if(d===null||d>=DUR.max)return 0;return Math.max(10,Math.ceil((DUR.max-d)/DUR.max*Math.max(300,ITEM[id].p*.08)))}
function repairList(){const L=[];for(const id in me.bag){if(ITEM[id]&&ITEM[id].w&&repairCost(id)>0)L.push(id)}const e=wEqId();if(ITEM[e]&&!L.includes(e)&&repairCost(e)>0)L.push(e);return L}
/* ================= 玩家武器交易 ================= */
const TR={out:null,pay:null,inq:[],seq:1};
function trPeers(){const L=[];if(me.sc==='lobby'){if(typeof LB!=='undefined')for(const o of LB.rem.values())L.push({id:o.peer,n:o.n||'旅人',ch:'pub'})}else if(nr){for(const[k,r]of remotes)L.push({id:k,n:r.n||'旅人',ch:'nr'})}return L}
function trEmit(ch,o){try{const r=ch==='pub'?PUB.r:nr;if(!r)return false;const q=r.emit('fx',o);if(q&&q.catch)q.catch(()=>{});return true}catch(_){return false}}
function trMyId(ch){try{if(ch==='pub')return LB.me;const p=nr&&nr.peers().find(p=>p.isMe&&p.sameTab);return p?p.peer:null}catch(_){return null}}
function trCanSell(id){const it=ITEM[id];if(!it||!it.w||!has(id))return'沒有這把武器';if(isEquipped(id)&&(me.bag[id]|0)<2)return'請先卸下再交易';return''}
function trClose(){const m=$('trade');if(m)m.remove()}
function trModal(title){trClose();const w=el('div');w.id='trade';const c=el('div','card');c.appendChild(el('h3','',title));w.appendChild(c);document.body.appendChild(w);w.addEventListener('pointerdown',e=>e.stopPropagation());return c}
function trItemRow(id,du){const r=el('div','trit');r.appendChild(imgEl(itemIcon(id),'px big'));const h=el('div');h.appendChild(el('b','rar'+rarOf(id),ITEM[id].n));h.appendChild(el('div','sm','+'+WATK[ITEM[id].w[1]]+' 攻擊 ・ '+(durFree(id)?'無耐久限制':'耐久 '+Math.ceil(du==null?durOf(id):du)+'/'+DUR.max)));r.appendChild(h);return r}
function openTrade(id){const why=trCanSell(id),c=trModal('武器交易');c.appendChild(trItemRow(id));
 const P=trPeers();if(why||!P.length||TR.out){c.appendChild(el('p','sm warn',why||(TR.out?'上一筆交易還在等對方回覆。':'現在沒有可以交易的玩家。請到「畫中世界」或多人世界,和其他玩家在同一個世界裡才能交易。')));const x=el('button','btn alt','關閉');x.onclick=trClose;c.appendChild(x);return}
 c.appendChild(el('div','lbl','交易對象'));const sel=el('div','trpl');let pick=P[0];P.slice(0,12).forEach((p,i)=>{const b=el('button','chip'+(i===0?' on':''),p.n);b.onclick=()=>{pick=p;for(const k of sel.children)k.classList.remove('on');b.classList.add('on')};sel.appendChild(b)});c.appendChild(sel);
 c.appendChild(el('div','lbl','價格(金幣,0 = 贈送)'));const inp=el('input');inp.type='number';inp.id='trPrice';inp.min='0';inp.max='9999999';inp.step='100';inp.value=String(Math.round((ITEM[id].p||50000)*.5));inp.inputMode='numeric';c.appendChild(inp);
 c.appendChild(el('p','sm','對方同意後,武器會從你的背包移到對方背包,金幣同時入帳。附魔等級不會跟著武器轉移。'));
 const row=el('div','row'),ok=el('button','btn','送出交易'),x=el('button','btn alt','取消');
 ok.onclick=()=>{const price=Math.max(0,Math.min(9999999,Math.floor(+inp.value||0)));if(trCanSell(id)){toast(trCanSell(id));return}const oid=Date.now().toString(36)+(TR.seq++);if(!trEmit(pick.ch,{tr:1,to:pick.id,oid,it:id,du:durOf(id),price,n:String(me.name||'').slice(0,10)})){toast('連線中斷,無法交易');return}TR.out={oid,it:id,to:pick.id,price,ch:pick.ch,t:time,n:pick.n};trClose();toast('已向 '+pick.n+' 提出交易,等待回覆……')};
 x.onclick=trClose;row.appendChild(ok);row.appendChild(x);c.appendChild(row)}
function trShowIn(){if($('trade')||!TR.inq.length)return;const o=TR.inq[0],c=trModal('交易邀請');c.appendChild(trItemRow(o.it,o.du));
 const p=el('p','');p.appendChild(el('b','',o.n));p.appendChild(document.createTextNode(o.price>0?' 想以 '+o.price+' G 把這把武器賣給你。':' 想把這把武器送給你。'));c.appendChild(p);
 c.appendChild(el('p','sm','你的金幣:'+Math.floor(me.gold)+' G'+(me.gold<o.price?'(不足)':'')+(ITEM[o.it].w[0]!==me.cls?' ・ 注意:這是其他職業的武器,你無法裝備。':'')));
 const row=el('div','row'),ok=el('button','btn',o.price>0?'買下('+o.price+' G)':'收下'),x=el('button','btn alt','拒絕');ok.disabled=me.gold<o.price;
 const done=()=>{TR.inq.shift();trClose();trShowIn()};
 ok.onclick=()=>{if(me.gold<o.price||TR.pay)return;me.gold-=o.price;TR.pay={oid:o.oid,it:o.it,du:o.du,price:o.price,from:o.from,ch:o.ch,t:time,n:o.n};trEmit(o.ch,{tr:2,to:o.from,oid:o.oid,ok:1});dirty();done()};
 x.onclick=()=>{trEmit(o.ch,{tr:2,to:o.from,oid:o.oid,ok:0});done()};row.appendChild(ok);row.appendChild(x);c.appendChild(row)}
function tradeRx(d,m,ch){if(!m||(m.isMe&&m.sameTab)||typeof d.oid!=='string'||d.oid.length>24)return;const my=trMyId(ch);if(!my||d.to!==my)return;const from=m.peer;
 if(d.tr===1){const it=ITEM[d.it];if(typeof d.it!=='string'||!/^w_[a-z]+_\d+$/.test(d.it)||!it||!it.w)return;const price=Math.floor(+d.price);if(!(price>=0&&price<=9999999))return;if(TR.inq.length>=3||gs.mode==='title'){trEmit(ch,{tr:2,to:from,oid:d.oid,ok:0});return}
  const nm=(typeof chatFilter==='function'?chatFilter(String(d.n||'旅人').replace(/\s+/g,' ').slice(0,10)).t:'旅人')||'旅人';TR.inq.push({oid:d.oid,it:d.it,du:typeof d.du==='number'?Math.max(0,Math.min(DUR.max,d.du)):null,price,from,ch,n:nm,t:time});snd('chime');trShowIn();return}
 if(d.tr===2){const o=TR.out;if(!o||o.oid!==d.oid||o.to!==from)return;TR.out=null;if(!d.ok){toast(o.n+' 拒絕了交易');return}
  if(trCanSell(o.it)){trEmit(ch,{tr:3,to:from,oid:o.oid,ok:0});toast('交易失敗:'+trCanSell(o.it));return}
  const du=durOf(o.it);takeItem(o.it,1);if(!has(o.it)&&me.flags&&me.flags.dur)delete me.flags.dur[o.it];me.gold+=o.price;trEmit(ch,{tr:3,to:from,oid:o.oid,ok:1,du});AU.play('fanfare');toast('交易完成:「'+ITEM[o.it].n+'」已交給 '+o.n+(o.price?',獲得 '+o.price+' G':''),true);dirty();if(typeof saveNow==='function')saveNow();if(gs.mode==='ui')renderUI();return}
 if(d.tr===3){const p=TR.pay;if(!p||p.oid!==d.oid||p.from!==from)return;TR.pay=null;if(!d.ok){me.gold+=p.price;toast('交易取消,金幣已退回');dirty();return}
  const had=has(p.it);addItem(p.it,1);if(!had&&p.du!=null)durSet(p.it,p.du);AU.play('fanfare');toast('交易完成:獲得「'+ITEM[p.it].n+'」!(已放入背包)',true);dirty();if(typeof saveNow==='function')saveNow();if(gs.mode==='ui')renderUI()}}
function tradeStep(){if(TR.out&&time-TR.out.t>40){toast(TR.out.n+' 沒有回應,交易已取消');TR.out=null}
 if(TR.pay&&time-TR.pay.t>15){me.gold+=TR.pay.price;TR.pay=null;toast('交易逾時,金幣已退回');dirty()}
 if(TR.inq.length&&time-TR.inq[0].t>35){TR.inq.shift();trClose();trShowIn()}}
/* ---- 各武器專屬蓄力技 ---- */
const CHGW={samurai:[
 {n:['蓄力斬','蓄力・極斬'],d:'前方扇形重斬',f:C=>{const rg=C.big?190:140;C.cone(rg,C.big?1.75:1.25,C.big?5.2:2.8);C.sp('ts13',rg*.45,C.big?330:230,.42);C.sp('ts11',30,C.big?200:140,.3);xcut(C.px+C.ca*rg*.5,C.py+C.sa*rg*.4,C.big?PALX.fire:PALX.gold);vRing(C.px+C.ca*40,C.py+C.sa*30,C.big?120:80,C.big?PALX.fire:PALX.gold,.4);burst(C.px+C.ca*50,C.py+C.sa*40,['#fff','#ffd34d'],C.big?40:22,C.big?300:220,-20)}},
 {n:['連牙','連牙・五月雨'],d:'連續快斬 3 / 5 次',lu:.5,f:C=>{const n=C.big?5:3;for(let i=0;i<n;i++)lateDo(i*.09,()=>{C.cone(150,1.3,C.big?1.25:1.1,{kb:26,stun:.15,fin:i===n-1?1:0,wf:i===0||i===n-1?1:0},1);const s=i%2?1:-1;spFx(i%2?'n_cresC':'bf',me.x+C.ca*60,me.y-10+C.sa*50,C.a+s*.5,120+i*10,.22,s<0);burst(me.x+C.ca*70,me.y-10+C.sa*56,C.pal,8,170);snd('slash',null,null,{pitch:1+i*.06});shake(3)})}},
 {n:['寒月突','寒月・貫'],d:'直線貫穿突刺,緩速 3 秒',lu:1.6,f:C=>{const L=C.big?330:240;C.line(L,30,C.big?5:2.9,{slow:3,kb:60});snd('ice');for(let i=0;i<5;i++)lateDo(i*.025,()=>spFx(i%2?'n_iceS':'islash',C.px+C.ca*(40+i*L/5),C.py+C.sa*(40+i*L/5),C.a,130,.3));C.dust(L,26)}},
 {n:['血染斬','血染・紅蓮'],d:'扇形斬,流血並依命中數回血',f:C=>{const n=C.cone(C.big?190:150,C.big?1.7:1.3,C.big?4.8:2.6,{burn:{d:Math.max(4,atkNow()*.18),t:5,c:'#e0182a'}});if(n&&!me.dead)me.hp=Math.min(me.mhp,me.hp+me.mhp*Math.min(C.big?.2:.12,.04*n));snd('blood');C.sp('claw_K',70,C.big?230:170,.4);C.sp('bx4',90,C.big?220:160,.36);for(let i=0;i<26;i++)parts.push({x:C.px+C.ca*rnd(30,150),y:C.py+C.sa*rnd(30,150),vx:rnd(-130,130),vy:rnd(-150,-20),t:.8,m:.8,c:pick(['#ff2a3a','#c0101e','#ff8090']),g:420,s:2})}},
 {n:['鬼斬','鬼斬・兜割'],d:'單點重劈,對 Boss +35%,長暈眩',lu:.7,f:C=>{const x=me.x+C.ca*70,y=me.y+C.sa*60,r=C.big?95:70,m=C.big?7.5:4;for(const e of vis())if(!e.dead&&dist(x,y,e.x,e.y)<r+e.r)C.H(e,m*(ET[e.t].boss?1.35:1),{stun:C.big?1.4:.8,kb:60});spFx('rect_R',x,y-14,C.a,C.big?240:170,.45);spFx('n_lightE',x,y-10,C.a,C.big?230:160,.4);xcut(x,y-10,C.pal);vShock(x,y,r*1.2,C.pal,.4);burst(x,y-8,C.pal,C.big?40:22,260,-20);shake(C.big?16:9);snd('boom')}},
 {n:['落雷','萬雷'],d:'落雷劈向附近 4 / 7 名敵人',lu:0,f:C=>{const T=vis().filter(e=>!e.dead&&dist(e.x,e.y,me.x,me.y)<290).sort((p,q)=>dist(p.x,p.y,me.x,me.y)-dist(q.x,q.y,me.x,me.y)).slice(0,C.big?7:4),Z=(x,y)=>{vZap(x+rnd(-30,30),y-230,x,y);spFx('n_boltQ',x,y-60,1.57,170,.3);vShock(x,y,50,C.pal,.3);burst(x,y-8,C.pal,12,200);snd('thunder',x,y,{vol:.7})};
   if(!T.length){Z(me.x+C.ca*110,me.y+C.sa*90);return}T.forEach((e,i)=>lateDo(i*.07,()=>{if(e.dead)return;Z(e.x,e.y);C.H(e,C.big?3.2:2.4,{stun:.8,kb:0,fin:i===0?1:0,wf:i===0?1:0});shake(4)}))}},
 {n:['雷走','雷走・千鳥'],d:'化為雷光衝刺,貫穿路徑上的敵人',lu:3,f:C=>{const L=C.big?310:230,hit=C.line(L,40,C.big?5:3,{stun:.5,kb:30});me.ifr=Math.max(me.ifr,.4);snd('thunder');for(let i=0;i<6;i++)lateDo(i*.02,()=>{const k=20+i*L/6;spFx(i%2?'n_boltQ':'ts12_P',C.px+C.ca*k,C.py+C.sa*k,C.a,150,.3);vZap(C.px+C.ca*k,C.py+C.sa*k-30,C.px+C.ca*(k+40),C.py+C.sa*(k+40))});for(let i=1;i<hit.length;i++)vZap(hit[i-1].x,hit[i-1].y-10,hit[i].x,hit[i].y-10)}},
 {n:['炎舞','朱雀・炎舞'],d:'360° 火焰迴旋斬,燃燒',lu:0,f:C=>{const r=C.big?170:125;C.circ(me.x,me.y,r,C.big?4.6:2.6,{burn:{d:Math.max(3,atkNow()*.12),t:4}});snd('fire');me.spinFx=.4;for(let i=0;i<6;i++)lateDo(i*.03,()=>spFx('n_fireR',me.x+Math.cos(i*1.047)*r*.55,me.y-10+Math.sin(i*1.047)*r*.4,i*1.047+1.57,r*.9,.36));spFx('ring2_Y',me.x,me.y-6,0,r*1.5,.45);for(let i=0;i<30;i++){const an=Math.random()*6.28;parts.push({x:me.x+Math.cos(an)*r*.8,y:me.y-8+Math.sin(an)*r*.55,vx:-Math.sin(an)*120,vy:-rnd(40,120),t:.8,m:.8,c:pick(C.pal),g:-30,s:2})}}},
 {n:['花嵐','花嵐・千本櫻'],d:'花瓣風暴持續絞殺並回復生命',lu:0,f:C=>{const n=C.big?5:3,r=C.big?160:120;if(!me.dead)me.hp=Math.min(me.mhp,me.hp+me.mhp*(C.big?.08:.04));for(let i=0;i<n;i++)lateDo(i*.18,()=>{C.circ(me.x,me.y,r,C.big?1.15:1,{kb:20,stun:.1,fin:i===n-1?1:0,wf:i===0?1:0},1);spFx(i%2?'cres2_P':'n_purH',me.x,me.y-8,i*1.3,r*1.35,.34,false,i%2===0);snd('chime',null,null,{vol:.5});for(let k=0;k<16;k++){const an=Math.random()*6.28,rr=rnd(20,r);parts.push({x:me.x+Math.cos(an)*rr,y:me.y-10+Math.sin(an)*rr*.6,vx:-Math.sin(an)*150,vy:Math.cos(an)*90-20,t:.8,m:.8,c:pick(['#fff0f8','#ff9ad0','#ffc8e4']),g:30,s:2})}})}},
 {n:['爆炎','羅刹・焦熱地獄'],d:'躍前引爆;生命低於 50% 時 +35%',f:C=>{const x=me.x+C.ca*95,y=me.y+C.sa*78,r=C.big?150:110,m=(C.big?5.4:3)*(me.hp<me.mhp*.5?1.35:1),B={burn:{d:Math.max(3,atkNow()*.14),t:4}};C.circ(x,y,r,m,B);snd('fire');snd('boom');spFx('n_purT',x,y-16,0,r*1.6,.45);spFx('burst_R',x,y-10,0,r*1.3,.4);vShock(x,y,r,C.pal,.45);burst(x,y-8,['#fff0a0','#ff6a2a','#b02a10'],C.big?50:28,300,-30);shake(C.big?15:9);if(C.big)lateDo(.3,()=>{C.circ(x,y,r*1.25,1.6,{kb:120,stun:.3,fin:0,wf:0},1);spFx('n_darkU',x,y-10,0,r*2,.45);vRing(x,y,r*1.25,C.pal,.5);snd('boom')})}},
 {n:['光芒','天照・光柱'],d:'直線光束,並獲得攻擊增益',lu:.3,f:C=>{const L=C.big?420:300;C.line(L,C.big?60:44,C.big?4.6:2.7,{stun:.5,kb:40});me.buff.atk=Math.max(me.buff.atk||0,C.big?6:3);snd('holy');snd('shine');for(let i=0;i<6;i++)lateDo(i*.02,()=>spFx(i%2?'n_whiteAF':'n_whiteZ',C.px+C.ca*(40+i*L/6),C.py+C.sa*(40+i*L/6),C.a,C.big?190:140,.36));vRays(me.x,me.y-10,C.big?150:100,PALX.gold,.5,14);gs.flash=Math.max(gs.flash,C.big?.35:.2);C.dust(L,C.big?50:36)}},
 {n:['氷華','氷華・白夜'],d:'扇形寒氣,凍結敵人',lu:.5,f:C=>{const rg=C.big?200:160,T=C.coneT(rg,C.big?2:1.5);for(const e of T){C.H(e,C.big?3.8:2.2,{stun:C.big?2.4:1.4,slow:4,kb:20});spFx('ts9_B',e.x,e.y-12,0,90+e.r*2,.6)}snd('ice');C.sp('n_iceY',rg*.45,rg*1.5,.4);C.sp('n_blueAE',rg*.3,rg*1.1,.34);for(let i=0;i<34;i++){const an=C.a+rnd(-1,1),rr=rnd(30,rg);parts.push({x:C.px+Math.cos(an)*rr,y:C.py+Math.sin(an)*rr*.8,vx:Math.cos(an)*60,vy:rnd(-60,-10),t:.9,m:.9,c:pick(C.pal),g:-10,s:2})}}},
 {n:['幽冥','幽冥・百鬼'],d:'分身連續襲擊附近敵人並吸血',lu:0,f:C=>{const n=C.big?6:3,P=()=>vis().filter(e=>!e.dead&&dist(e.x,e.y,me.x,me.y)<250);if(!P().length){C.cone(150,1.4,C.big?4.2:2.4);C.sp('n_purX',70,200,.4);return}snd('magic');for(let i=0;i<n;i++)lateDo(i*.08,()=>{const L=P();if(!L.length)return;const e=L[(Math.random()*L.length)|0],an=Math.random()*6.28;(me.ghosts=me.ghosts||[]).push({x:e.x+Math.cos(an)*30,y:e.y+Math.sin(an)*18,f:Math.cos(an)>0?-1:1,t:.4,m:.4});C.H(e,C.big?1.3:1.2,{kb:20,stun:.2,fin:i===n-1?1:0,wf:i===0||i===n-1?1:0});if(!me.dead)me.hp=Math.min(me.mhp,me.hp+me.mhp*.02);spFx(i%2?'n_purX':'n_darkU',e.x,e.y-12,an,130,.3);burst(e.x,e.y-10,C.pal,8,170);snd('slash',e.x,e.y,{pitch:1.2})})}},
 {n:['霜牙','霜牙・十文字'],d:'X 字冰刃,交會處命中兩次',lu:.6,f:C=>{const L=C.big?340:260;for(const sg of[1,-1]){const d=C.a+sg*.38;lateDo(sg>0?0:.08,()=>{C.line(L,34,C.big?3:2,{stun:.8,slow:2,kb:40,fin:sg>0?1:0,wf:sg>0?1:0},d);for(let i=0;i<4;i++)spFx('n_sky4',C.px+Math.cos(d)*(50+i*L/4),C.py+Math.sin(d)*(50+i*L/4),d,150,.32,sg<0);snd('ice',null,null,{vol:.6})})}lateDo(.1,()=>{spFx('ts6_B',C.px+C.ca*70,C.py+C.sa*60,C.a,220,.42);vShock(C.px+C.ca*70,C.py+C.sa*60,80,C.pal,.35)})}},
 {n:['天墜','天墜・斬界'],d:'貫穿全場的斬界線',lu:.4,f:C=>{const L=C.big?520:380;C.line(L,C.big?64:48,C.big?6:3.4,{stun:.8,kb:60});snd('holy');spFx('ts12',C.px+C.ca*L*.5,C.py+C.sa*L*.5,C.a,L*1.1,.5);spFx('ts11',C.px+C.ca*60,C.py+C.sa*50,C.a,220,.4);for(let i=0;i<14;i++)lateDo(i*.012,()=>{const k=30+i*L/14;vShock(C.px+C.ca*k,C.py+C.sa*k,34,C.pal,.3);burst(C.px+C.ca*k,C.py+C.sa*k,['#fff0b0','#ffd060','#fff'],5,180)});gs.flash=Math.max(gs.flash,.4);if(C.big)lateDo(.22,()=>{const x=me.x+C.ca*(L-140),y=me.y+C.sa*(L-140);C.circ(x,y,120,2,{stun:.5,fin:0,wf:0},1);spFx('ts14',x,y-8,0,240,.5);spFx('ts13',x,y,0,300,.5);shake(10);snd('boom')})}},
 {n:['赤月','赤月・血海'],d:'巨大赤月弧光前推,流血並回血',lu:.6,f:C=>{const L=C.big?400:300;C.line(L,C.big?110:80,C.big?5.6:3.2,{burn:{d:Math.max(4,atkNow()*.15),t:4,c:'#e0182a'},kb:150});if(!me.dead)me.hp=Math.min(me.mhp,me.hp+me.mhp*(C.big?.1:.06));snd('bloodBig');for(let i=0;i<5;i++)lateDo(i*.045,()=>{const k=50+i*L/5;spFx('bx1',C.px+C.ca*k,C.py+C.sa*k,C.a,(C.big?300:220)+i*14,.34,C.ca<0);burst(C.px+C.ca*k,C.py+C.sa*k,['#ff2a3a','#a0101c','#ff8090'],10,220)});if(C.big)lateDo(.2,()=>spFx('bx7',me.x+C.ca*L*.6,me.y-10+C.sa*L*.5,C.a,320,.5))}},
 {n:['雙月','雙月・零度'],d:'突進並斬出交錯雙月;滿蓄再引爆冰晶',lu:2.2,f:C=>{const L=C.big?330:260;me.ifr=Math.max(me.ifr,.4);for(const sg of[1,-1]){const d=C.a+sg*.27;lateDo(sg>0?0:.07,()=>{C.line(L,40,C.big?3:2.4,{slow:3,kb:50,fin:sg>0?1:0,wf:sg>0?1:0},d);const sx=C.px+C.sa*sg*42,sy=C.py-C.ca*sg*42;for(let i=0;i<6;i++)lateDo(i*.03,()=>spFx('n_cresC',sx+Math.cos(d)*(24+i*L/6),sy+Math.sin(d)*(24+i*L/6),d,80+i*7,.2,sg<0))})}snd('ice');lateDo(.1,()=>spFx('ts6_B',C.px+C.ca*140,C.py+C.sa*120,C.a,210,.42));if(C.big)lateDo(.32,()=>{C.circ(me.x,me.y,170,2.5,{stun:1.5,slow:4,fin:0,wf:0},1);spFx('ts13_B',me.x,me.y,0,330,.6);spFx('ts5_B',me.x,me.y-6,0,260,.6);for(let i=0;i<6;i++){const an=i*1.047;spFx('ts9_B',me.x+Math.cos(an)*100,me.y-14+Math.sin(an)*62,0,110,.55,false,i%2===0)}shake(12);gs.flash=Math.max(gs.flash,.4);snd('ice');snd('boom')})}}],
ninja:[
 {n:['苦無扇','苦無・亂雨'],d:'後躍並擲出扇形苦無 5 / 9 支',lu:-.7,f:C=>{C.fan(C.big?9:5,.16,'n',C.big?1.5:1.3,440,1)}},
 {n:['影襲','影襲・背刺'],d:'瞬移到敵人背後重擊',lu:0,f:C=>{const e=near(me.x,me.y,320);if(!e){C.line(220,36,C.big?4.2:2.6);C.sp('spear_B',90,200,.3);return}const bx=e.x+C.ca*(e.r+22),by=e.y+C.sa*(e.r+14);burst(me.x,me.y-10,C.pal,18,160);(me.ghosts=me.ghosts||[]).push({x:me.x,y:me.y,f:me.face,t:.4,m:.4});if(!hitsSolid(bx,by,9,cur)){me.x=bx;me.y=by;me.face=-me.face}me.ifr=Math.max(me.ifr,.5);C.H(e,C.big?7:4,{stun:1,kb:40});spFx('n_darkU',e.x,e.y-12,C.a+3.14,170,.36);xcut(e.x,e.y-10,C.pal);snd('crit')}},
 {n:['風魔','大風魔手裏劍'],d:'擲出貫穿一切的巨大手裏劍',lu:-.3,f:C=>{C.fan(C.big?3:1,.26,'shuri',C.big?4:3,360,99,1.1)}},
 {n:['月影','月影・分身亂舞'],d:'分身連續襲擊附近敵人',lu:0,f:C=>{CHGW.samurai[12].f(Object.assign({},C,{H:(e,m,o)=>C.H(e,m*1.1,o)}))}},
 {n:['夜叉','夜叉・瞬獄'],d:'瞬身穿刺,附加劇毒',lu:3,f:C=>{const L=C.big?320:240;C.line(L,38,C.big?5:3,{burn:{d:Math.max(3,atkNow()*.16),t:5,c:'#6ad84a'},kb:20});me.ifr=Math.max(me.ifr,.4);for(let i=0;i<6;i++)lateDo(i*.02,()=>{const k=20+i*L/6;spFx('spear_B',C.px+C.ca*k,C.py+C.sa*k,C.a,140,.28);(me.ghosts=me.ghosts||[]).push({x:C.px+C.ca*k,y:C.py+10+C.sa*k,f:me.face,t:.3,m:.3})})}}],
mage:[
 {n:['祓','大祓'],d:'淨化衝擊震退周圍敵人並回復生命',lu:0,f:C=>{const r=C.big?180:130;C.circ(me.x,me.y,r,C.big?4:2.4,{kb:220,stun:.4});if(!me.dead)me.hp=Math.min(me.mhp,me.hp+me.mhp*(C.big?.1:.05));snd('holy');spFx('n_ringO',me.x,me.y-6,0,r*1.6,.45);vRays(me.x,me.y-10,r,PALX.gold,.5,16);burst(me.x,me.y-10,['#fff','#fff6c0','#ffd34d'],30,240)}},
 {n:['扇風','神風'],d:'強風吹飛前方敵人',lu:-.4,f:C=>{const rg=C.big?260:200;C.cone(rg,C.big?1.6:1.2,C.big?3.8:2.2,{kb:360,stun:.4});snd('wind');C.sp('n_tornJ',rg*.5,rg*.8,.4);C.sp('n_fanP',rg*.3,rg*1.2,.36);for(let i=0;i<30;i++){const an=C.a+rnd(-.8,.8);parts.push({x:C.px,y:C.py,vx:Math.cos(an)*rnd(200,460),vy:Math.sin(an)*rnd(160,380),t:.6,m:.6,c:pick(['#fff','#d8f0e0','#a8d8c0']),g:0,s:2})}}},
 {n:['翠槍','翠槍・穿'],d:'翡翠長槍直線貫穿',lu:-.2,f:C=>{const L=C.big?460:340;C.line(L,C.big?40:30,C.big?5.2:3,{kb:80});snd('magic');for(let i=0;i<6;i++)lateDo(i*.02,()=>spFx(i%2?'crys_G':'spear',C.px+C.ca*(40+i*L/6),C.py+C.sa*(40+i*L/6),C.a,150,.32));C.dust(L,24)}},
 {n:['晶華','晶華・萬象'],d:'向四面八方射出水晶彈',lu:0,f:C=>{const n=C.big?18:10;for(let i=0;i<n;i++){const aa=C.a+i*6.2832/n;projs.push({x:me.x,y:me.y-14,vx:Math.cos(aa)*260,vy:Math.sin(aa)*260,life:1.3,m:C.big?1.5:1.3,own:1,kind:'m',pierce:0,hits:new Set(),rad:50})}snd('magic');vRing(me.x,me.y-10,70,C.pal,.4);spFx('n_starM',me.x,me.y-10,0,180,.4)}},
 {n:['日輪','日輪・墜'],d:'在目標位置降下烈日',lu:-.3,f:C=>{const e=near(me.x,me.y,340),x=e?e.x:me.x+C.ca*150,y=e?e.y:me.y+C.sa*120,r=C.big?170:120;vRing(x,y,r,PALX.fire,.35);spFx('n_flareW',x,y-120,0,120,.35);lateDo(.32,()=>{C.circ(x,y,r,C.big?7:4,{burn:{d:Math.max(3,atkNow()*.14),t:4},stun:.6,kb:80});spFx('n_impactAB',x,y-14,0,r*2,.5);spFx('star_K',x,y-10,0,r*1.4,.45);vShock(x,y,r,PALX.fire,.45);burst(x,y-8,['#fff0a0','#ff8a2a','#b02a10'],C.big?50:30,300,-30);shake(C.big?15:9);snd('boom');snd('fire')})}}]};
for(const c in CHGW)CHGW[c].forEach((T,t)=>{const it=ITEM['w_'+c+'_'+t];if(it)it.d+='【蓄力技・'+T.n[0]+'/'+T.n[1]+'】'+T.d+'。'});
function chargeAtk(lv){const big=lv===2,c=me.cls,w=me.eq.w|0,TB=CHGW[c]||CHGW.samurai,T=TB[Math.min(TB.length-1,w)]||TB[0],tg=near(me.x,me.y,(big?190:140)+60),a=document.body.classList.contains('touch')&&tg?Math.atan2(tg.y-me.y,tg.x-me.x):(typeof skAng==='function'?skAng():aimAngle());
 me.aim=a;me.face=Math.cos(a)>=0?1:-1;me.cdA=.35;swing();wearW(DUR.charge);me.atkT=me.atkM=Math.max(.44,me.atkM);me.cmb=2;me.cmbT=0;me.ifr=Math.max(me.ifr,.25);me.ifrMax=1;
 const lu=T.lu===undefined?1:T.lu,ca=Math.cos(a),sa=Math.sin(a);if(lu)me.lun={vx:ca*(big?430:300)*lu,vy:sa*(big?430:300)*.8*lu,t:.2};gs.hs=Math.max(gs.hs,big?.12:.07);shake(big?12:7);snd('heavy');snd('slash');if(big)lateDo(.08,()=>snd('boom'));vib(big?45:20);
 const ep=enchPal(),pal=c==='samurai'?(WFXT[Math.min(WFXT.length-1,w)]||WFXT[0]).pal:c==='ninja'?PALX.shadow:PALX.thunder,px=me.x,py=me.y-10,ox=me.x,oy=me.y;
 const H=(e,m,o)=>hitE(e,m,Object.assign({kb:big?190:120,stun:big?.7:.35,hc:ep||pal,wf:1,cm:2,fin:1},o||{},c==='samurai'?null:{wf:0}));
 const coneT=(rg,arc,live)=>{const X=live?me.x:ox,Y=live?me.y:oy,R=[];for(const e of vis()){if(e.dead)continue;const dd=dist(X,Y,e.x,e.y);if(dd>rg+e.r)continue;let df=Math.abs(Math.atan2(e.y-Y,e.x-X)-a);df=Math.min(df,6.2832-df);if(df<arc||dd<e.r+20)R.push(e)}return R};
 const cone=(rg,arc,m,o,live)=>{const R=coneT(rg,arc,live);for(const e of R)H(e,m,o);return R.length};
 const line=(len,wd,m,o,ang)=>{const d=ang===undefined?a:ang,c2=Math.cos(d),s2=Math.sin(d),R=[];for(const e of vis()){if(e.dead)continue;const dx=e.x-ox,dy=e.y-oy,fw=dx*c2+dy*s2,pp=Math.abs(-dx*s2+dy*c2);if(fw>-30&&fw<len&&pp<wd+e.r)R.push(e)}R.sort((p,q)=>dist(p.x,p.y,ox,oy)-dist(q.x,q.y,ox,oy));for(const e of R)H(e,m,o);return R};
 const circ=(x,y,r,m,o)=>{let n=0;for(const e of vis())if(!e.dead&&dist(x,y,e.x,e.y)<r+e.r){H(e,m,o);n++}return n};
 const sp=(n,d,sz,t)=>spFx(n,px+ca*d,py+sa*d*.8,a,sz,t);
 const dust=(L,wd)=>{for(let i=0;i<24;i++){const k=rnd(20,L);parts.push({x:px+ca*k-sa*rnd(-wd,wd),y:py+sa*k+ca*rnd(-wd,wd),vx:ca*rnd(40,160),vy:sa*rnd(40,160)-rnd(10,50),t:.7,m:.7,c:pick(pal),g:0,s:2})}};
 const fan=(n,spr,kind,m,s,pierce,life)=>{for(let i=0;i<n;i++){const aa=a+(i-(n-1)/2)*spr;projs.push({x:me.x,y:me.y-14,vx:Math.cos(aa)*s,vy:Math.sin(aa)*s,life:life||.9,m,own:1,kind,pierce,hits:new Set(),rad:48});send('fx',{k:'proj',x:me.x|0,y:(me.y-14)|0,a:+aa.toFixed(2),s,n:kind==='shuri'?'n':kind})}burst(me.x,me.y-12,pal,12,160)};
 T.f({a,big,ca,sa,px,py,pal,ep,w,H,cone,coneT,line,circ,sp,dust,fan});
 for(let i=0;i<(big?5:3);i++)lateDo(i*.04,()=>{(me.ghosts=me.ghosts||[]).push({x:me.x,y:me.y,f:me.face,t:.3,m:.3})});
 float(me.x,me.y-52,T.n[big?1:0],big?'#ff8a4a':(pal[1]||'#ffd34d'),true)}
function drawChg(){const c=me.chg||0;if(c<=0)return;const p=Math.min(1,c/1),x=SX(me.x),y=SY(me.y)+3,col=c>=1?'#ff6a3a':c>=.4?'#ffd34d':'#e8e0d0';ctx.save();ctx.lineWidth=2;ctx.strokeStyle='#000a';ctx.beginPath();ctx.ellipse(x,y,17,6,0,0,6.283);ctx.stroke();ctx.strokeStyle=col;ctx.beginPath();ctx.ellipse(x,y,17,6,0,-1.5708,-1.5708+6.283*p);ctx.stroke();
 if(c>=.4){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.25+.15*Math.sin(time*18);ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,20+Math.sin(time*12)*2,7,0,0,6.283);ctx.fill()}ctx.restore()}
function autoAttack(dt){chargeStep(dt);me.cdA-=dt;if(me.cdA>0||me.dead||me.spin||me.chg>0)return;
 const c=me.cls,rg=c==='samurai'?(100+me.lv):c==='ninja'?330:300,tg=near(me.x,me.y,rg);if(!(me.atkQ>0||keys.atkBtn))return;me.atkQ=0;
 const a=tg?Math.atan2(tg.y-me.y,tg.x-me.x):aimAngle();me.aim=a;me.face=Math.cos(a)>=0?1:-1;me.cdA=st.rate/(me.buff.rate>0?1.3:1);swing();
 me.cmb=me.cmbT>0?((me.cmb|0)+1)%3:0;me.cmbT=.85;const fin=me.cmb===2;me.lun={vx:Math.cos(a)*(fin?250:150),vy:Math.sin(a)*(fin?250:150)*.8,t:fin?.2:.16};if(fin){gs.hs=Math.max(gs.hs,.07);shake(6);if(c==='samurai'){me.atkT=me.atkM=Math.max(.44,me.atkM);me.air={t:.3,m:.3};me.ifr=Math.max(me.ifr,.35)}}
 if(c==='samurai'){const r=98+me.lv*.5,cm=me.cmb,wp=wpal(),ep=enchPal();
  for(const e of vis()){const dd=dist(me.x,me.y,e.x,e.y);if(dd>r*(fin?1.15:1)+e.r)continue;let df=Math.abs(Math.atan2(e.y-me.y,e.x-me.x)-a);df=Math.min(df,6.2832-df);if(fin||df<1.9||dd<e.r+16)hitE(e,fin?2.3:cm===1?1.15:1,{kb:fin?110:40,stun:fin?.3:0,hc:ep||undefined,wf:1,cm,fin})}
  const px=me.x,py=me.y-10;
  if(cm===0){for(let i=0;i<3;i++)lateDo(i*.03,()=>vfx.push({k:'iline',x:px-Math.cos(a)*30,y:py-Math.sin(a)*30+i*5-5,x2:px+Math.cos(a)*(r+20),y2:py+Math.sin(a)*(r+20)+i*5-5,t:.12,m:.12}))}
  else if(cm===1){burst(px+Math.cos(a)*40,py+4,['#fff',wp[1]||'#fff'],5,90)}
  else{lateDo(.1,()=>{xcut(px+Math.cos(a)*50,py,ep||PALX.gold);burst(px,py,['#fff','#ffd34d'],24,220,-20);shake(7)});for(let i=0;i<4;i++)lateDo(i*.05,()=>{(me.ghosts=me.ghosts||[]).push({x:me.x,y:me.y,f:me.face,t:.3})})}
  wfxAtk(cm,px,py,a,r,fin);
  send('fx',{k:'slash',x:me.x|0,y:(me.y-10)|0,a:+a.toFixed(2),r,p:me.eq.w|0,cm,fin:fin?1:0})}
 else{const n=1+Math.floor(me.lv/8)+(fin?2:0),spr=.17;if(fin){vRing(me.x,me.y,48,c==='ninja'?PALX.shadow:PALX.thunder,.35);burst(me.x,me.y-10,c==='ninja'?PALX.shadow:PALX.thunder,10,120)}
  for(let i=0;i<n;i++){const aa=a+(i-(n-1)/2)*spr,s=c==='ninja'?420:250;
   projs.push({x:me.x,y:me.y-14,vx:Math.cos(aa)*s,vy:Math.sin(aa)*s,life:c==='ninja'?.85:1.7,m:c==='ninja'?1:1.1,own:1,kind:c==='ninja'?'n':'m',pierce:c==='ninja'?1:0,hits:new Set(),rad:48});
   if(i===0)wfxShoot(me.x,me.y-14,aa);
   send('fx',{k:'proj',x:me.x|0,y:(me.y-14)|0,a:+aa.toFixed(2),s,n:c==='ninja'?'n':'m'})}}}
const inTel=(q,x,y)=>{const dx=x-q.x,dy=y-q.y;
 if(q.k==='c')return Math.hypot(dx,dy/.72)<q.r;
 if(q.k==='d'){const d=Math.hypot(dx,dy/.72);return d>=q.r0&&d<=q.r1}
 const c=Math.cos(q.a),s=Math.sin(q.a),al=dx*c+dy*s,pe=-dx*s+dy*c;return al>=-10&&al<=q.len&&Math.abs(pe)<q.w/2+6};
function telFx(q){if(q.sc!==me.sc)return;shake(q.k==='r'?4:6);
 if(q.k==='c'){vRing(q.x,q.y,q.r,PALX.fire,.4);burst(q.x,q.y-6,['#ff6a3a','#ffd34d','#fff'],16,150)}
 else if(q.k==='d'){vRing(q.x,q.y,q.r1,PALX.fire,.5);vRing(q.x,q.y,q.r0,PALX.gold,.4);burst(q.x,q.y,['#ff6a3a','#ffd34d'],24,200)}
 else{const c=Math.cos(q.a),s=Math.sin(q.a);for(let d=0;d<=q.len;d+=26)burst(q.x+c*d,q.y+s*d,['#ff6a3a','#fff'],4,70)}}
function updTels(dt){for(let i=tels.length-1;i>=0;i--){const q=tels[i];q.age+=dt;
  if(!q.fired&&q.age>=q.t){q.fired=1;if(q.sc===me.sc&&!me.dead&&inTel(q,me.x,me.y)){if(HELL()){const h0=me.hp;hurtMe(me.mhp*.25,true);float(me.x,me.y-50,'血獄 -25%','#ff2a3a',true);if(me.hp<h0&&!me.dead)hellCurse()}else hurtMe(q.d)}telFx(q)}
  if(q.age>=q.t+.3||q.age>6)tels.splice(i,1)}
 for(let i=eps.length-1;i>=0;i--){const p=eps[i];p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(p.sc===me.sc&&!me.dead&&dist(p.x,p.y,me.x,me.y-10)<p.r+9){if(HELL()){const h0=me.hp;hurtMe(me.mhp*.25,true);if(me.hp<h0&&!me.dead)hellCurse()}else hurtMe(p.d);burst(p.x,p.y,['#ff6a3a','#ffd34d'],6,70);eps.splice(i,1);continue}
  if(p.life<=0||(scn(p.sc)&&hitsSolid(p.x,p.y,2,scn(p.sc))))eps.splice(i,1)}}
function updateProjs(dt){for(let i=projs.length-1;i>=0;i--){const p=projs[i];p.life-=dt;
 if(p.home&&p.own){const t=near(p.x,p.y,280);if(t){const a=Math.atan2(t.y-p.y,t.x-p.x),sp=Math.hypot(p.vx,p.vy),ca=Math.atan2(p.vy,p.vx);let df=a-ca;while(df>3.1416)df-=6.2832;while(df<-3.1416)df+=6.2832;const na=ca+clamp(df,-4.5*dt,4.5*dt);p.vx=Math.cos(na)*sp;p.vy=Math.sin(na)*sp}}
 if(p.kind==='m'&&p.own&&!p.home)p.home=1;
 if(p.boom&&p.life<p.half){if(!p.back){p.back=1;p.hits.clear()}const aa=Math.atan2(me.y-12-p.y,me.x-p.x);p.vx=Math.cos(aa)*430;p.vy=Math.sin(aa)*430;if(dist(p.x,p.y,me.x,me.y-12)<20){p.life=0;burst(me.x,me.y-12,['#cfd6e4','#fff'],6,60)}}
 if(p.kind==='phx'&&Math.random()<1){parts.push({x:p.x+rnd(-12,12),y:p.y+rnd(-10,10),vx:rnd(-20,20),vy:rnd(-20,10),t:.45,m:.45,c:pick(['#ff8a2a','#ffd34d','#fff0a0','#ff3a2a']),g:0,s:Math.random()<.5?2:3})}
 p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.trail!==undefined&&Math.random()<.7)parts.push({x:p.x,y:p.y,vx:rnd(-12,12),vy:rnd(-12,12),t:.28,m:.28,c:p.trail,g:0,s:1});
 if(p.kind==='wave'&&Math.random()<.9)parts.push({x:p.x+rnd(-8,8),y:p.y+rnd(-8,8),vx:0,vy:0,t:.25,m:.25,c:'#9fd0ff',g:0,s:2});
 if(hitsSolid(p.x,p.y+6,2)&&p.kind!=='wave'&&p.kind!=='shuri'&&p.kind!=='phx')p.life=0;
 if(p.own&&p.life>0){for(const e of vis()){if(p.hits&&p.hits.has(e.id))continue;if(dist(p.x,p.y,e.x,e.y-e.r*.6)<e.r+(p.kind==='wave'?22:p.kind==='shuri'?16:p.kind==='phx'?26:6)){
   if(p.kind==='m'||p.kind==='f'){hitArea(p.x,p.y,p.rad||46,p.m,{kb:20,burn:p.burn});vRing(p.x,p.y,p.rad||46,p.kind==='f'?PALX.fire:PALX.gold,.3);burst(p.x,p.y,p.kind==='f'?['#ff8a2a','#ffd34d']:['#fff6c0','#ffd34d'],10,110);p.life=0;if(p.kind==='f'&&p.pierce>0){}break}
   else{hitE(e,p.m,{kb:p.kind==='wave'?30:14,fx:p.x-p.vx*.1,fy:p.y-p.vy*.1,stun:p.stun,burn:p.burn});p.hits.add(e.id);p.pierce--;if(p.pierce<0){p.life=0;break}}}}}
 if(p.life<=0)projs.splice(i,1)}}

/* ---- 技能 ---- */
const SKF={
 ryu(rk,m){const a=skAng();me.face=Math.cos(a)>=0?1:-1;me.lock=.3;pose('cast',.3);vRing(me.x,me.y,60,PALX.gold,.4);vPillar(me.x,me.y,PALX.gold,.4);toast('龍牙衝!');
  for(let i=0;i<3;i++)lateDo(.22+i*.14,()=>{const aa=a+(i-1)*.1;swing();shake(4);projs.push({x:me.x,y:me.y-12,vx:Math.cos(aa)*480,vy:Math.sin(aa)*480,life:1.05,m:4*m,own:1,kind:'wave',a:aa,pierce:99,hits:new Set(),trail:'#ffd34d'});send('fx',{k:'proj',x:me.x|0,y:(me.y-12)|0,a:+aa.toFixed(2),s:480,n:'wave'});vSlash(me.x,me.y-10,aa,90,PALX.gold,2.4,.25)})},
 rai(rk,m){const mp=skPt(420),t=mp?null:near(me.x,me.y,420),a=skAng(),tx=mp?mp[0]:t?t.x:me.x+Math.cos(a)*180,ty=mp?mp[1]:t?t.y:me.y+Math.sin(a)*180;me.lock=.62;me.ifr=Math.max(me.ifr,.9);me.air={t:.5,m:.5};pose('cast',.3);burst(me.x,me.y,['#c8b890','#fff'],12,90);vRing(me.x,me.y,40,PALX.sam,.3);
  lateDo(.2,()=>{let f=[tx,ty];if(hitsSolid(tx,ty,9,cur))f=freeNear(tx,ty,9,cur);me.x=f[0];me.y=f[1];vPillar(me.x,me.y,PALX.thunder,.4)});
  lateDo(.5,()=>{crack(me.x,me.y,140);vRing(me.x,me.y,140,PALX.thunder,.5);vRing(me.x,me.y,90,PALX.gold,.4);vBolt(me.x,me.y);burst(me.x,me.y,['#c8b890','#ffec7a','#fff'],30,200);shake(12);gs.hs=Math.max(gs.hs,.07);gs.flash=Math.max(gs.flash,.25);hitArea(me.x,me.y,140,4.5*m,{kb:70,stun:1,hc:['#ffec7a','#fff']});send('fx',{k:'ring',x:me.x|0,y:me.y|0,r:140,p:'thunder'})})},
 batto(rk,m){const a=skAng();me.face=Math.cos(a)>=0?1:-1;me.lock=.62;me.ifr=Math.max(me.ifr,1.6);pose('draw',.3);cine(1.4);slowmo(.3,.8);toast('抜刀術・閃',true);vRing(me.x,me.y,50,PALX.sam,.5);vPillar(me.x,me.y,PALX.sam,.4);
  lateDo(.26,()=>{const x0=me.x,y0=me.y;let n=0;gs.flash=.9;shake(10);gs.hs=Math.max(gs.hs,.09);
   for(let s=0;s<280;s+=10){const nx=me.x+Math.cos(a)*10,ny=me.y+Math.sin(a)*10;if(hitsSolid(nx,ny,9,cur))break;me.x=nx;me.y=ny;if(++n%4===0)vTrail(me.x,me.y,me.face)}
   vfx.push({k:'iline',x:x0,y:y0-10,x2:me.x,y2:me.y-10,t:.5,m:.5});vfx.push({k:'iline',x:x0+Math.cos(a+1.57)*30,y:y0-10+Math.sin(a+1.57)*30,x2:me.x-Math.cos(a+1.57)*30,y2:me.y-10-Math.sin(a+1.57)*30,t:.5,m:.5});
   const sx=me.x-x0,sy=me.y-y0,L2=sx*sx+sy*sy||1;
   for(const e of vis()){const u=clamp(((e.x-x0)*sx+(e.y-y0)*sy)/L2,0,1),d=dist(e.x,e.y,x0+sx*u,y0+sy*u);if(d<e.r+52){hitE(e,8*m,{kb:90,stun:.5,fx:x0,fy:y0,hc:['#fff','#ffd34d']});xcut(e.x,e.y-e.r*.6,PALX.gold)}}
   vRing(me.x,me.y,110,PALX.sam,.5);send('fx',{k:'slash',x:me.x|0,y:(me.y-8)|0,a:+a.toFixed(2),r:130,p:4});
   lateDo(.12,()=>{burst(me.x,me.y-10,['#fff','#ffd34d'],14,110);vRing(me.x,me.y,34,PALX.gold,.35)})})},
 fuma(rk,m){const a=skAng();me.lock=.2;pose('cast',.3);swing();projs.push({x:me.x,y:me.y-12,vx:Math.cos(a)*420,vy:Math.sin(a)*420,life:1.7,half:.85,boom:1,m:3*m,own:1,kind:'shuri',pierce:99,hits:new Set(),trail:'#cfd6e4'});toast('風魔手裏劍!');vRing(me.x,me.y,40,PALX.shadow,.3)},
 kage2(rk,m){const ts=vis().filter(e=>dist(e.x,e.y,me.x,me.y)<230+rk*10);vfx.push({k:'rune',x:me.x,y:me.y,r:140,t:.7,m:.7,pal:PALX.shadow});me.lock=.25;pose('cast',.3);toast('影縫!');
  for(const e of ts){hitE(e,2.5*m,{stun:3,hc:['#a06aff','#fff']});vfx.push({k:'shadowbind',x:e.x,y:e.y,r:e.r,t:3,m:3});burst(e.x,e.y,['#a06aff','#2a1a4a'],12,100)}shake(4)},
 ansatsu(rk,m){const t=near(me.x,me.y,420);if(!t){toast('範圍內沒有敵人');me.cd.ansatsu=0;return}me.lock=.8;me.ifr=Math.max(me.ifr,1.3);cine(.9);burst(me.x,me.y,['#3a3a4a','#a06aff'],20,130);vRing(me.x,me.y,50,PALX.shadow,.3);vTrail(me.x,me.y,me.face);
  let hold=0;lateDo(.12,()=>{const bx=t.x-(t.fx||1)*30,by=t.y+4;let f=[bx,by];if(hitsSolid(bx,by,9,cur))f=freeNear(bx,by,9,cur);me.x=f[0];me.y=f[1];me.face=t.x>=me.x?1:-1;burst(me.x,me.y,['#3a3a4a','#a06aff'],16,140);vRing(me.x,me.y,60,PALX.shadow,.3)});
  for(let i=0;i<6;i++)lateDo(.25+i*.07,()=>{if(t.dead)return;swing();hitE(t,2*m,{kb:10,hc:['#f0e0ff','#a06aff']});xcut(t.x+rnd(-8,8),t.y-t.r*.6+rnd(-8,8),PALX.shadow);vSlash(t.x,t.y-t.r*.6,rnd(0,6.28),60,PALX.shadow,2.2,.18);me.ghosts=me.ghosts||[];me.ghosts.push({x:me.x+rnd(-14,14),y:me.y+rnd(-6,6),f:me.face,t:.22});if(i===5){gs.hs=Math.max(gs.hs,.08);shake(8)}})},
 raijin(rk,m){const a=skAng();me.lock=.35;pose('cast',.35);vfx.push({k:'rune',x:me.x,y:me.y,r:40,t:.5,m:.5,pal:PALX.thunder});toast('雷神槌!');
  for(let i=0;i<8;i++)lateDo(.3+i*.07,()=>{const x=me.x+Math.cos(a)*(60+i*46),y=me.y+Math.sin(a)*(60+i*46);vBolt(x,y);vRing(x,y,56,PALX.thunder,.3);burst(x,y,['#ffec7a','#fff'],8,120);hitArea(x,y,56,3.4*m,{stun:.4,hc:['#ffec7a','#fff']});if(i%3===0)shake(4)})},
 hinotori(rk,m){const a=skAng();me.lock=.3;pose('cast',.35);vPillar(me.x,me.y,PALX.fire,.5);vRing(me.x,me.y,70,PALX.fire,.4);toast('火之鳥!',true);
  lateDo(.28,()=>{swing();shake(6);projs.push({x:me.x,y:me.y-14,vx:Math.cos(a)*330,vy:Math.sin(a)*330,life:1.3,m:6*m,own:1,kind:'phx',a,pierce:99,hits:new Set(),burn:{d:atkNow()*.3,t:3},trail:'#ff8a2a'});send('fx',{k:'proj',x:me.x|0,y:(me.y-14)|0,a:+a.toFixed(2),s:330,n:'f'})})},
 kekkai(rk,m){me.lock=.4;pose('cast',.4);zonesFx.push({k:'pent',x:me.x,y:me.y,r:150+rk*10,t:6,m:6,tick:.4,mult:m});vRing(me.x,me.y,160,PALX.gold,.6);vPillar(me.x,me.y,PALX.gold,.7);toast('五芒星結界!',true);cine(.7)},
 iai(rk,m){const a=skAng();me.face=Math.cos(a)>=0?1:-1;me.lock=.3;me.ifr=Math.max(me.ifr,.9);pose('draw',.3);vRing(me.x,me.y,34,PALX.sam,.25);burst(me.x,me.y-10,['#fff','#9fd0ff'],6,60);
  lateDo(.22,()=>{const hs=new Set();let n=0;const x0=me.x,y0=me.y;swing();vTrail(me.x,me.y,me.face);gs.hs=Math.max(gs.hs,.05);slowmo(.5,.08);
  for(let s=0;s<200;s+=8){const nx=me.x+Math.cos(a)*8,ny=me.y+Math.sin(a)*8;if(hitsSolid(nx,ny,9,cur))break;me.x=nx;me.y=ny;if(++n%5===0)vTrail(me.x,me.y,me.face);
   for(const e of vis())if(!hs.has(e.id)&&dist(e.x,e.y,me.x,me.y)<e.r+34){hs.add(e.id);hitE(e,3.2*m,{kb:60,fx:me.x-Math.cos(a)*20,fy:me.y-Math.sin(a)*20});xcut(e.x,e.y-e.r*.6,PALX.gold)}}
  vfx.push({k:'iline',x:x0,y:y0-10,x2:me.x,y2:me.y-10,t:.3,m:.3});vSlash(me.x,me.y-8,a,100,PALX.gold,3.2,.35);vRing(me.x,me.y,70,PALX.sam,.3);shake(5);send('fx',{k:'slash',x:me.x|0,y:(me.y-8)|0,a:+a.toFixed(2),r:100,p:4})})},
 whirl(rk,m){me.spin={t:.9,tick:0,m};me.ifr=Math.max(me.ifr,.25)},
 wave(rk,m){const a=skAng();swing();for(const o of[-.28,0,.28]){const aa=a+o;projs.push({x:me.x,y:me.y-12,vx:Math.cos(aa)*380,vy:Math.sin(aa)*380,life:.85,m:3.6*m,own:1,kind:'wave',a:aa,pierce:99,hits:new Set()});send('fx',{k:'proj',x:me.x|0,y:(me.y-12)|0,a:+aa.toFixed(2),s:380,n:'wave'})}shake(3)},
 fudo(rk,m){me.guard=4;me.guardM=m;me.guardT=0;vPillar(me.x,me.y,PALX.gold,.8);toast('不動明王!')},
 amat(rk,m){me.ifr=Math.max(me.ifr,1.2);me.lock=.6;pose('cast',.6);cine(1.5);swing();vPillar(me.x,me.y,PALX.gold,1.1);vRing(me.x,me.y,100,PALX.gold,.8);toast('奧義・天照',true);
  lateDo(.6,()=>{gs.flash=.7;shake(14);for(let i=0;i<6;i++)vSlash(me.x,me.y-8,i*1.047,270,PALX.gold,2.6,.45);vRing(me.x,me.y,270,PALX.gold,.6);for(const e of vis())if(dist(e.x,e.y,me.x,me.y)<270+e.r)hitE(e,9*m,{kb:80});send('fx',{k:'nova',x:me.x|0,y:me.y|0,p:4})})},
 kage(rk,m){const a=skAng();me.ifr=Math.max(me.ifr,.5);me.face=Math.cos(a)>=0?1:-1;vTrail(me.x,me.y,me.face);burst(me.x,me.y,['#3a3a4a','#6a6a7a'],14,110);
  for(let s=0;s<210;s+=8){const nx=me.x+Math.cos(a)*8,ny=me.y+Math.sin(a)*8;if(hitsSolid(nx,ny,9,cur))break;me.x=nx;me.y=ny}
  burst(me.x,me.y,['#3a3a4a','#a06aff'],16,130);vRing(me.x,me.y,60,PALX.shadow,.3);const n=10+rk*2;
  for(let i=0;i<n;i++){const aa=i/n*6.2832;projs.push({x:me.x,y:me.y-12,vx:Math.cos(aa)*400,vy:Math.sin(aa)*400,life:.7,m:1.3*m,own:1,kind:'n',pierce:1,hits:new Set()});send('fx',{k:'proj',x:me.x|0,y:(me.y-12)|0,a:+aa.toFixed(2),s:400,n:'n'})}},
 kunai(rk,m){const mp=skPt(320),t=mp?null:near(me.x,me.y,320),cx=mp?mp[0]:t?t.x:me.x+Math.cos(skAng())*150,cy=mp?mp[1]:t?t.y:me.y+Math.sin(skAng())*150,n=12+rk*2;vRing(cx,cy,95,PALX.shadow,.5);
  for(let i=0;i<n;i++)lateDo(i*.07,()=>{const a=Math.random()*6.2832,r=Math.sqrt(Math.random())*92,px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r;vfx.push({k:'kunai',x:px,y:py,t:.18,m:.18});lateDo(.16,()=>{hitArea(px,py,30,1.5*m,{kb:16,hc:['#cfd6e4','#fff']});burst(px,py,['#cfd6e4','#fff'],5,80)})})},
 clone(rk,m){for(let i=0;i<2;i++)allies.push({k:'clone',x:me.x+(i?30:-30),y:me.y,t:8,cd:.3,m});burst(me.x,me.y,['#6a6a8a','#fff'],18,110);vRing(me.x,me.y,50,PALX.shadow,.35);toast('分身術!')},
 smoke(rk,m){zonesFx.push({k:'smoke',x:me.x,y:me.y,r:115+rk*8,t:4.2,m:4.2,tick:0});burst(me.x,me.y,['#c4c8d4','#8a8a9a'],20,100);toast('煙玉!')},
 chidori(rk,m){let cx=me.x,cy=me.y-10;const hit=new Set();const n=6+rk*2;vPillar(me.x,me.y,PALX.thunder,.5);
  for(let i=0;i<n;i++){let b=null,bd=240;for(const e of vis())if(!hit.has(e.id)){const d=dist(e.x,e.y,cx,cy);if(d<bd){bd=d;b=e}}if(!b)break;hit.add(b.id);const ex=b.x,ey=b.y-b.r*.6,ee=b;lateDo(i*.09,()=>{vZap(cx,cy,ex,ey);hitE(ee,3.4*m,{stun:.8,hc:['#ffec7a','#fff']});burst(ex,ey,['#ffec7a','#fff'],8,120)});cx=ex;cy=ey}
  if(!hit.size)for(let i=0;i<3;i++)vZap(me.x,me.y-10,me.x+rnd(-80,80),me.y+rnd(-80,40))},
 thunder(rk,m){const ts=vis().filter(e=>dist(e.x,e.y,me.x,me.y)<310).sort((p,q)=>dist(p.x,p.y,me.x,me.y)-dist(q.x,q.y,me.x,me.y)).slice(0,5+rk);swing();
  ts.forEach((e,i)=>lateDo(i*.07,()=>{vBolt(e.x,e.y);hitE(e,3.4*m,{stun:.5,hc:['#ffec7a','#fff']});burst(e.x,e.y,['#ffec7a','#fff'],8,120)}));
  me.ifr=Math.max(me.ifr,.9);vRing(me.x,me.y,115,PALX.shadow,.5);send('fx',{k:'ring',x:me.x|0,y:me.y|0,r:115,p:'shadow'})},
 fireball(rk,m){const a=skAng();swing();for(let i=-2;i<=2;i++){const aa=a+i*.2;projs.push({x:me.x,y:me.y-14,vx:Math.cos(aa)*320,vy:Math.sin(aa)*320,life:1.1,m:2.2*m,own:1,kind:'f',pierce:0,hits:new Set(),rad:52,burn:{d:atkNow()*.25,t:3},trail:'#ff8a2a'});send('fx',{k:'proj',x:me.x|0,y:(me.y-14)|0,a:+aa.toFixed(2),s:320,n:'f'})}},
 shiki(rk,m){for(let i=0;i<3;i++)allies.push({k:'shiki',x:me.x,y:me.y-20,t:10,cd:.4+i*.2,m,ang:i*2.094});burst(me.x,me.y-14,['#fff','#ffd34d'],16,110);toast('式神召喚!')},
 ice(rk,m){vRing(me.x,me.y,170,PALX.ice,.7);vPillar(me.x,me.y,PALX.ice,.6);for(const e of vis())if(dist(e.x,e.y,me.x,me.y)<170+e.r){hitE(e,2.2*m,{stun:2,slow:3,hc:['#9ae0ff','#fff']});burst(e.x,e.y-e.r,['#9ae0ff','#fff'],10,90)}burst(me.x,me.y,['#9ae0ff','#fff'],24,170);shake(4);send('fx',{k:'ring',x:me.x|0,y:me.y|0,r:170,p:'ice'})},
 meteor(rk,m){toast('天罰!',true);cine(1.8);me.lock=.5;pose('cast',.5);const base=vis().filter(e=>dist(e.x,e.y,me.x,me.y)<340);
  for(let i=0;i<5;i++){const e=base.length?base[Math.floor(Math.random()*base.length)]:null;const tx=(e?e.x:me.x+rnd(-140,140))+rnd(-26,26),ty=(e?e.y:me.y+rnd(-100,100))+rnd(-20,20);
   lateDo(i*.25,()=>{vfx.push({k:'meteor',x:tx,y:ty,t:.55,m:.55});lateDo(.55,()=>{vRing(tx,ty,80,PALX.fire,.45);burst(tx,ty,['#ff8a2a','#ffd34d','#fff'],24,170);shake(8);gs.flash=Math.max(gs.flash,.25);hitArea(tx,ty,76,6*m,{kb:50,burn:{d:atkNow()*.4,t:3},hc:['#ff8a2a','#ffd34d']})})})}}};
const cine=t=>{gs.cine=Math.max(gs.cine||0,t)};
const slowmo=(f,t)=>{gs.ts=f;gs.tsT=t};
const pose=(k,t)=>{me.pose={k,t,m:t}};
const xcut=(x,y,pal)=>vfx.push({k:'xcut',x,y,t:.32,m:.32,pal:pal||PALX.sam});
const crack=(x,y,r)=>vfx.push({k:'crack',x,y,r,t:.7,m:.7,seed:Math.random()*100});
const SKS={iai:['heavy','shine'],batto:['heavy','shine'],whirl:['wind','heavy'],wave:['heavy','wind'],fudo:['magic','boom'],ryu:['heavy','ice'],rai:['thunder','heavy'],amat:['holy'],raijin:['thunder','boom'],hinotori:['fire','boom'],kekkai:['magic'],fuma:['wind'],kage2:['magic'],ansatsu:['heavy'],kage:['magic'],kunai:['slash'],clone:['magic'],smoke:['wind'],chidori:['thunder'],thunder:['thunder'],fireball:['fire'],shiki:['magic'],ice:['ice'],meteor:['fire','boom']};
function castSkill(id){if(gs.mode!=='play'||me.dead||(me.cd[id]|0)>0.001||!SKF[id]||!(me.learned[id]|0))return;(SKS[id]||['heavy']).forEach((n,i)=>lateDo(i*.06,()=>snd(n)));scareNpcs(230);
 if(MOUSE.on){const a=skAng();me.face=Math.cos(a)>=0?1:-1;me.skA=a}else me.skA=undefined;const rk=me.learned[id],m=1+.25*(rk-1),cd=Math.max(.8,SK[id].cd*(1-.08*(rk-1))*(1-st.cdr));me.cd[id]=cd;me.cdM[id]=cd;const rp=me.cls==='mage'?PALX.thunder:me.cls==='ninja'?PALX.shadow:PALX.sam;vfx.push({k:'rune',x:me.x,y:me.y,r:34,t:.55,m:.55,pal:rp});vRays(me.x,me.y,64,rp,.35,10);vShock(me.x,me.y,52,rp,.3);shake(2);burst(me.x,me.y-6,rp,10,90,-10);me.ga=.4;if(!['iai','batto','ryu','rai','fuma','kage2','ansatsu','raijin','hinotori','kekkai','amat','meteor'].includes(id))pose('cast',.3);SKF[id](rk,m);skBuff(id,rk)}
function castSlot(i){const h=hotbar();if(h[i])castSkill(h[i])}
function updateSkills(dt){
 for(const k in me.cd)if(me.cd[k]>0)me.cd[k]-=dt;
 for(const k in me.buff)if(me.buff[k]>0)me.buff[k]-=dt;
 if(me.guard>0){me.guard-=dt;me.guardT+=dt;if(me.guardT>=1){me.guardT=0;vRing(me.x,me.y,95,PALX.gold,.4);hitArea(me.x,me.y,95,1.3*me.guardM,{kb:70,stun:.3})}}
 if(me.dom){const dm=me.dom;dm.t-=dt;dm.tick-=dt;if(dm.tick<=0){dm.tick=.4;snd('shine',null,null,{vol:.6});if(Math.random()<.5)spFx('ts13',dm.x,dm.y,0,400,.5);vRing(dm.x,dm.y,200,WPAL.gold,.45);vRing(dm.x,dm.y,130,WPAL.gold,.4);vRing(dm.x,dm.y,60,WPAL.gold,.35);for(let i=0;i<4;i++){const a=Math.random()*6.28,d=rnd(40,190);vPillar(dm.x+Math.cos(a)*d,dm.y+Math.sin(a)*d*.8,WPAL.gold,.5)}burst(dm.x,dm.y-6,['#fff0b0','#ffd060','#ffffff'],24,230);hitArea(dm.x,dm.y,200,.9,{hc:WPAL.gold,noRage:1,stun:.15})}me.buff.atk=Math.max(me.buff.atk||0,.6);if(dm.t<=0)me.dom=null}
 if(me.iring){const R=me.iring;R.t-=dt;R.tick-=dt;if((me.eq.w|0)!==16)R.t=0;if(R.tick<=0){R.tick=.28;snd('wind',null,null,{vol:.6});if(Math.random()<.5)snd('ice',null,null,{vol:.4});spFx('n_tornJ',me.x+Math.sin(time*7)*5,me.y-26,0,112,.3,false,Math.random()<.5);if(Math.random()<.6)spFx('n_sky1',me.x,me.y-4,0,150,.28,false,Math.random()<.5);for(let i=0;i<9;i++){const a=Math.random()*6.28,rr=rnd(20,120);parts.push({x:me.x+Math.cos(a)*rr,y:me.y-10+Math.sin(a)*rr*.6,vx:-Math.sin(a)*170,vy:Math.cos(a)*100-30,t:.6,m:.6,c:pick(['#ffffff','#9ae0ff','#4aa0ff']),g:-30,s:2})}hitArea(me.x,me.y,135,.7,{hc:['#f0faff','#7ad0ff'],noRage:1,slow:1.6})}if(R.t<=0)me.iring=null}
 if(me.rring){const R=me.rring;R.t-=dt;R.tick-=dt;if(R.tick<=0){R.tick=.3;snd('blood',null,null,{vol:.6});spFx('bx2',me.x,me.y-8,time*3%6.28,260,.32);burst(me.x,me.y-8,['#ff2a3a','#a0101c'],8,180);hitArea(me.x,me.y,120,.6,{hc:['#ffd0d0','#ff2a3a'],noRage:1})}if(R.t<=0)me.rring=null}
 if(me.rtor){const R=me.rtor;R.t-=dt;R.tick-=dt;if(R.tick<=0){R.tick=.25;snd('wind',null,null,{vol:.7});for(let i=0;i<4;i++)spFx(i%2?'bx3':'bx2',me.x+Math.sin(time*6+i)*10,me.y-20-i*26,time*4+i,300-i*40,.32);if(Math.random()<.5)spFx('bx8',me.x,me.y-40,0,260,.4);for(let i=0;i<10;i++)parts.push({x:me.x+rnd(-60,60),y:me.y-rnd(0,120),vx:rnd(-160,160),vy:rnd(-120,40),t:.7,m:.7,c:pick(['#ff2a3a','#a0101c','#ff8090']),g:200,s:2});shake(3);hitArea(me.x,me.y,180,.7,{hc:['#ffd0d0','#ff2a3a'],noRage:1,kb:40})}me.buff.atk=Math.max(me.buff.atk||0,.5);if(R.t<=0)me.rtor=null}
 if(me.spin){const sp=me.spin;sp.t-=dt;sp.tick-=dt;me.atkT=Math.max(me.atkT,.1);if(sp.tick<=0){sp.tick=.2;vSlash(me.x,me.y-10,time*14,104,PALX.sam,6.2,.2);hitArea(me.x,me.y,104,1.8*sp.m,{kb:46});send('fx',{k:'slash',x:me.x|0,y:(me.y-10)|0,a:0,r:104,p:0,full:1})}if(sp.t<=0)me.spin=null}
 for(let i=later.length-1;i>=0;i--){later[i].t-=dt;if(later[i].t<=0){const f=later[i].f;later.splice(i,1);try{f()}catch(e){}}}
 // 分身 / 式神
 for(let i=allies.length-1;i>=0;i--){const a=allies[i];a.t-=dt;if(a.t<=0){burst(a.x,a.y,['#fff','#a06aff'],10,90);allies.splice(i,1);continue}
  const idx=allies.filter(o=>o.k===a.k).indexOf(a);
  if(a.k==='clone'){const tx=me.x+(idx%2?36:-36),ty=me.y+6;a.x+=(tx-a.x)*Math.min(1,dt*5);a.y+=(ty-a.y)*Math.min(1,dt*5);a.face=me.face;a.cd-=dt;
   if(a.cd<=0){const t=near(a.x,a.y,320);if(t){a.cd=.55;const aa=Math.atan2(t.y-a.y,t.x-a.x);a.face=Math.cos(aa)>=0?1:-1;projs.push({x:a.x,y:a.y-14,vx:Math.cos(aa)*420,vy:Math.sin(aa)*420,life:.8,m:.75*a.m,own:1,kind:'n',pierce:1,hits:new Set()})}}}
  else{a.ang+=dt*3;const tx=me.x+Math.cos(a.ang)*46,ty=me.y-30+Math.sin(a.ang)*20;a.x+=(tx-a.x)*Math.min(1,dt*6);a.y+=(ty-a.y)*Math.min(1,dt*6);a.cd-=dt;
   if(a.cd<=0){const t=near(a.x,a.y,320);if(t){a.cd=.75;const aa=Math.atan2(t.y-a.y,t.x-a.x);projs.push({x:a.x,y:a.y,vx:Math.cos(aa)*260,vy:Math.sin(aa)*260,life:1.6,m:1.1*a.m,own:1,kind:'m',pierce:0,hits:new Set(),rad:42})}}}}
 for(let i=zonesFx.length-1;i>=0;i--){const z=zonesFx[i];if(z.k==='pent'){z.t-=dt;z.tick-=dt;if(z.tick<=0){z.tick=.5;hitArea(z.x,z.y,z.r,.9*z.mult,{hc:['#ffd34d','#fff'],burn:{d:atkNow()*.15,t:1.5}});if(dist(me.x,me.y,z.x,z.y)<z.r&&me.hp<me.mhp){me.hp=Math.min(me.mhp,me.hp+me.mhp*.025);float(me.x,me.y-30,'+',PALX.jade[1])}}if(Math.random()<.6)parts.push({x:z.x+rnd(-z.r,z.r)*.8,y:z.y+rnd(-z.r,z.r)*.6,vx:0,vy:-30,t:.8,m:.8,c:'#ffd34d',g:0,s:2});if(z.t<=0)zonesFx.splice(i,1);continue}z.t-=dt;z.tick-=dt;if(z.tick<=0){z.tick=.25;for(const e of vis())if(dist(e.x,e.y,z.x,z.y)<z.r){if(isHost){e.slow=Math.max(e.slow||0,.6);if(!e.smk){e.smk=1;e.stun=Math.max(e.stun||0,.8)}}else hitBuf.push([e.id,0,0,.6,0,0,0,0])}if(Math.random()<.7)parts.push({x:z.x+rnd(-z.r,z.r)*.8,y:z.y+rnd(-z.r,z.r)*.6,vx:rnd(-10,10),vy:rnd(-14,-4),t:.9,m:.9,c:pick(['#c4c8d4','#8a8a9a','#e0e4ec']),g:0,s:3})}
  if(z.t<=0){zonesFx.splice(i,1);for(const e of enemies)e.smk=0}}
}

/* ================= 輸入 ================= */
const keys={},joyV={x:0,y:0};
const typing=e=>e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA');
addEventListener('keydown',e=>{if(typing(e))return;keys[e.code]=true;
 if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
 if(e.repeat)return;const c=e.code;
 if(c==='KeyE'||c==='Enter')interact();
 else if(c==='Space')castSlot(0);else if(c==='KeyJ'){atkPress()}
 else if(c>='Digit1'&&c<='Digit4')castSlot(+c.slice(5)-1);
 else if(c==='KeyB')toggleUI('bag');else if(c==='KeyK')toggleUI('skill');else if(c==='KeyQ')toggleUI('quest');else if(c==='KeyM')toggleUI('map');
 else if(c==='KeyF')summonSpirit();else if(c==='ShiftLeft'||c==='ShiftRight'||c==='KeyV')dodge();else if(c==='KeyU')toggleUI('train');else if(c==='KeyR')toggleMount();else if(c==='KeyN')toggleUI('mount');
 else if(c==='Escape'){if(gs.mode==='ui')closeUI();else if(gs.mode==='dialog')endDialog()}});
addEventListener('keyup',e=>{keys[e.code]=false;if(e.code==='KeyJ')atkRelease()});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
function toggleMount(){if(gs.mode!=='play'||me.dead)return;if(me.sc!=='w'){toast('室內無法騎乘');return}if(!me.eq.m){toast('你還沒有坐騎,去坐騎屋看看');return}me.riding=me.riding?0:1;burst(me.x,me.y,['#fff','#c8c8d8'],8,60);toast(me.riding?'上馬!':'下馬')}

/* ================= 區域 / 場景 ================= */
function zoneAt(x,y){const tx=x/T|0,ty=y/T|0;for(const z of ZONES)if(tx>=z.x0&&tx<z.x1&&ty>=z.y0&&ty<z.y1)return z;return null}
const ROLEN={tenshu:'天守閣',tea:'茶屋',gem:'寶玉屋',smith:'鍛冶屋',stable:'坐騎屋',gear:'裝束屋',dojo:'道場',office:'奉行所',home:'民宅'};
function tryEnter(b){enterB(b)}
function useLink(L){if(L.lock==='ten'){let m=null;if(me.q<15)m='注連繩封住了通往最上層的樓梯。(先推進主線)';else if(me.q===15)m='先回城南門內,與「神代源十郎」談一談。';else if((me.flags.tenT|0)>Date.now()/1000){const r=Math.ceil(((me.flags.tenT|0)-Date.now()/1000)/60);m='最上層的火暫時熄了……宗信將在約 '+r+' 分鐘後再次現身。(每 20 分鐘重生一次)'}if(m){toast(m);me.lkT=1.6;me.y=L.y+20;return}}
 const s=INT[L.to];if(!s)return;me.sc=s.id;cur=s;me.x=L.ax;me.y=L.ay;gs.fade=.3;me.lkT=.5;toast(s.name);AU.play('step',{pitch:2});setTimeout(()=>AU.play('step',{pitch:2}),160);setTimeout(()=>AU.play('step',{pitch:2}),320)}
function enterB(b){const s=buildInterior(b);me.riding=0;me.sc=s.id;cur=s;me.x=s.spawn.x;me.y=s.spawn.y;me.bx=b.id;gs.fade=.35;toast(s.name);AU.play('door')}
function leaveB(){if(me.sc==='dg')return dgLeave();if(me.sc==='lobby')return lobbyLeave();AU.play('door');const b=B[me.bx|0]||B[0];me.sc='w';cur=WORLD;const d=b.door||{x:b.x+b.w/2,y:b.y+b.h+10};me.x=d.x;me.y=d.y+16;if(hitsSolid(me.x,me.y,9,WORLD)){const f=freeNear(me.x,me.y,9,WORLD);me.x=f[0];me.y=f[1]}gs.fade=.35}

/* ================= 玩家 ================= */
const HELL=()=>me.sc==='dg'&&DGC.id==='chiya'&&enemies.some(e=>e.t===18&&e.sc==='dg');
const RDP=['#ffd0d0','#ff2a3a','#7a0a14'],RDC=['#ff2a3a','#a0101c','#ff8090'];
function rdLine(a,len,w,m,o){enchHit.busy=1;const ca=Math.cos(a),sa=Math.sin(a);for(const q of vis()){const dx=q.x-me.x,dy=q.y-me.y,fw=dx*ca+dy*sa,pp=Math.abs(-dx*sa+dy*ca);if(fw>-20&&fw<len&&pp<w+q.r)hitE(q,m,Object.assign({hc:RDP,noRage:1},o||{}))}enchHit.busy=0}
function rdSlash(){me.rdCast=.7;snd('flap');lateDo(.15,()=>{snd('heavy',null,null,{pitch:.8});snd('bloodBig')});const a=me.face>0?0:Math.PI,ca=Math.cos(a);lateDo(.15,()=>{spFx('bx1',me.x+ca*110,me.y-14,a,170,.4,ca<0);spFx('rd1',me.x+ca*100,me.y-20,0,160,.4,0,ca<0);burst(me.x+ca*70,me.y-10,RDC,14,200);shake(4);float(me.x,me.y-56,'血月龍斬','#ff4a5a');rdLine(a,320,44,4,{kb:110})})}
function rdStorm(){me.rdCast=.6;snd('wind');lateDo(.4,()=>{snd('bloodBig');snd('boom')});spFx('bx2',me.x,me.y-12,time*2,160,.45);hitArea(me.x,me.y,130,1.2,{hc:RDP,noRage:1});
 lateDo(.4,()=>{spFx('bx5',me.x,me.y-14,0,170,.45);vShock(me.x,me.y,140,RDP,.3);burst(me.x,me.y-10,RDC,18,220);shake(4);float(me.x,me.y-56,'血獄風暴','#ff4a5a');hitArea(me.x,me.y,170,2.6,{kb:130,hc:RDP,noRage:1})})}
function rdFinale(){me.rdCast=1;snd('roar');lateDo(.35,()=>{snd('bloodBig');snd('boom')});const a=me.face>0?0:Math.PI,ca=Math.cos(a);float(me.x,me.y-64,'赤夜終焉!','#ff2a3a',true);me.ifr=Math.max(me.ifr,1);
 lateDo(.35,()=>{for(let i=0;i<3;i++)lateDo(i*.1,()=>spFx('rd2',me.x+ca*(110+i*60),me.y-50,0,180,.55,0,ca<0));spFx('bx8',me.x+ca*200,me.y-30,0,180,.55);gs.flash=Math.max(gs.flash,.2);shake(7);burst(me.x+ca*170,me.y-14,RDC,24,240);rdLine(a,400,80,7,{kb:160,stun:.8})})}
/* ---- 坐騎小技能(衝刺起手觸發,冷卻 4 秒) ---- */
function petStep(dt){const k=me.eq.p;if(!k||me.dead||gs.mode!=='play')return;me.petT=(me.petT==null?2:me.petT)-dt;
 if(k==='hakuja'){me.petH=(me.petH||0)+dt;if(me.petH>=1){me.petH=0;if(me.hp<me.mhp)me.hp=Math.min(me.mhp,me.hp+me.mhp*.01)}}
 if(me.petT>0)return;const near=()=>vis().filter(e=>!e.dead&&!ET[e.t].dm&&dist(e.x,e.y,pet.x,pet.y)<300).sort((a,b)=>dist(a.x,a.y,pet.x,pet.y)-dist(b.x,b.y,pet.x,pet.y))[0];
 if(k==='tengu'){me.petT=4;const e=near();if(e){vfx.push({k:'iline',x:pet.x,y:pet.y-14,x2:e.x,y2:e.y-10,t:.18,m:.18});burst(e.x,e.y-8,['#fff','#c8e8ff'],10,140);snd('wind',e.x,e.y,{vol:.6});hitE(e,1,{noRage:1})}}
 else if(k==='kitsune'){me.petT=3;const e=near();if(e){vZap(pet.x,pet.y-14,e.x,e.y-10);burst(e.x,e.y-8,['#5ab8ff','#d8f8ff'],12,140);snd('fire',e.x,e.y,{vol:.5});hitE(e,.8,{noRage:1,burn:{d:Math.max(3,atkNow()*.1),t:3,c:'#5ab8ff'}})}}
 else if(k==='yata'){me.petT=6;me.hp=Math.min(me.mhp,me.hp+me.mhp*.03);vPillar(me.x,me.y,PALX.gold,.5);snd('shine',null,null,{vol:.5});hitArea(me.x,me.y,110,.6,{noRage:1})}
 else if(k==='raiju'){me.petT=5;const e=near();if(e){vBolt(e.x,e.y);snd('thunder',e.x,e.y,{vol:.6});hitE(e,1.2,{noRage:1,stun:.3})}}
 else me.petT=2}
function mountSkill(){const k=me.eq.m;if(!k||k==='rdragon'||time-(me.mskT||-9)<4)return;me.mskT=time;const a=me.face>0?0:Math.PI,ca=Math.cos(a);
 snd({horse:'boom',deer:'chime',wolf:'howl',tiger:'heavy',dragon:'thunder',qilin:'holy'}[k]||'dash');if(k==='horse'){vRing(me.x,me.y,70,['#d8c8a0','#fff'],.35);burst(me.x,me.y,['#d8c8a0','#a89070'],16,160);float(me.x,me.y-46,'踏蹄','#f0e6d0');hitArea(me.x,me.y,80,.8,{kb:150,noRage:1})}
 else if(k==='deer'){me.hp=Math.min(me.mhp,me.hp+me.mhp*.05);vRing(me.x,me.y,60,['#9affc8','#fff'],.4);burst(me.x,me.y-14,['#9affc8','#fff6c0'],18,120,-40);float(me.x,me.y-46,'靈鹿祝福 +5%','#9affc8')}
 else if(k==='wolf'){vShock(me.x,me.y-8,130,['#c8d0ff','#8a9ab8'],.35);float(me.x,me.y-46,'狼嚎','#c8d0ff');hitArea(me.x,me.y,130,.4,{stun:.8,noRage:1})}
 else if(k==='tiger'){float(me.x,me.y-46,'虎爪','#ffd08a');for(let i=0;i<3;i++)lateDo(i*.07,()=>{vfx.push({k:'iline',x:me.x+ca*20,y:me.y-24+i*10,x2:me.x+ca*110,y2:me.y-4+i*10,t:.15,m:.15});hitArea(me.x+ca*70,me.y,60,.6,{noRage:1})})}
 else if(k==='qilin'){me.rdCast=.8;const QP=['#fff6c8','#ffd34d','#ffb030'];float(me.x,me.y-52,'聖焰奔騰!!','#ffe08a',true);me.hp=Math.min(me.mhp,me.hp+me.mhp*.05);
  spFx('ql1',me.x+ca*90,me.y-24,0,330,.6,0,ca<0);spFx('ql2',me.x,me.y-26,0,240,.55,0,ca<0);vShock(me.x,me.y,120,QP,.4);vRays(me.x,me.y-10,150,QP,.45,14);burst(me.x,me.y-10,['#ffe08a','#fff','#ffb030'],40,260);shake(6);gs.flash=Math.max(gs.flash,.15);
  enchHit.busy=1;for(const q of vis()){const dx=q.x-me.x,dy=q.y-me.y,fw=dx*ca,pp=Math.abs(dy);if(fw>-30&&fw<300&&pp<60+q.r)hitE(q,2.2,{noRage:1,kb:120,burn:{d:Math.max(3,atkNow()*.12),t:3,c:'#ffd34d'}})}enchHit.busy=0;
  for(let i=0;i<8;i++)lateDo(i*.1,()=>{spFx('ts13',me.x,me.y,0,150,.4);vPillar(me.x-me.face*rnd(0,40),me.y+rnd(-14,14),QP,.45);burst(me.x,me.y-6,['#ffe08a','#fff','#ffb030'],14,150,-30);hitArea(me.x,me.y,90,.9,{noRage:1,burn:{d:Math.max(3,atkNow()*.12),t:3,c:'#ffd34d'}})})}
 else if(k==='dragon'){float(me.x,me.y-46,'雲雷','#9ad0ff');const ts=vis().filter(e=>!e.dead&&dist(e.x,e.y,me.x,me.y)<260).sort((p,q)=>dist(p.x,p.y,me.x,me.y)-dist(q.x,q.y,me.x,me.y)).slice(0,2);for(const e of ts){vBolt(e.x,e.y);hitE(e,1.8,{stun:.4,noRage:1})}}}
function hurtMe(d,raw){if(me.ifr>0||me.dead||gs.mode!=='play')return;if(!raw&&me.eq.p==='komainu'&&Math.random()<.15){float(me.x,me.y-40,'狛犬格擋','#c8e8c8');snd('ice',null,null,{vol:.5});vRing(me.x,me.y-8,30,['#c8e8c8','#fff'],.25);me.ifr=.25;me.ifrMax=.25;return}snd(raw?'bloodBig':'hurt');if(!raw)d*=WLD();
 let k=raw?1:1-dmgRed();if(me.guard>0)k*=.3;if(smokeOn(me))k*=.5;
 const v=Math.max(1,Math.round(d*k));me.hp-=v;me.ifr=.6;me.ifrMax=.6;me.ifrMax=.6;float(me.x,me.y-34,'-'+v,'#ff6a5a');burst(me.x,me.y-12,['#ff4a3a','#ffb0a0'],7,80);shake(3);gs.hs=Math.max(gs.hs,.03);
 if(me.hp<=0){if(has('gem_rev')){takeItem('gem_rev');me.hp=Math.round(me.mhp/2);me.ifr=2.5;me.ifrMax=2.5;toast('紫玉發動!你站了起來',true);vPillar(me.x,me.y,PALX.shadow,1)}else die()}}
const smokeOn=o=>zonesFx.some(z=>z.k==='smoke'&&dist(z.x,z.y,o.x,o.y)<z.r);
function die(){wearW(DUR.death);me.hp=0;me.dead=3.2;me.riding=0;me.spin=null;me.guard=0;toast('你倒下了……')}
function respawn(){me.dead=0;if(me.sc==='lobby')return lobbyRespawn();if(me.sc!=='w'){me.sc='w';cur=WORLD}const f=freeSpot(162,134,11,WORLD);me.x=f[0];me.y=f[1];me.hp=Math.round(me.mhp*.6);me.ifr=2;me.ifrMax=2;
 const lost=Math.min(200,Math.floor(me.gold*.05));if(lost){me.gold-=lost;toast('在城門醒來……遺失了 '+lost+' 金幣')}else toast('在城門醒來');gs.fade=.5;dirty()}
function updateMe(dt){
 if(me.dead){me.dead-=dt;if(me.dead<=0)respawn();return}
 me.ifr=Math.max(0,me.ifr-dt);curseStep(dt);me.atkT=Math.max(0,me.atkT-dt);if(me.lock>0)me.lock-=dt;if(me.pose&&(me.pose.t-=dt)<=0)me.pose=null;if(me.air&&(me.air.t-=dt)<=0)me.air=null;me.cmbT=(me.cmbT||0)-dt;me.ga=Math.max(0,(me.ga||0)-dt);
 if(me.lun&&me.lun.t>0){me.lun.t-=dt;moveC(me,me.lun.vx*dt,me.lun.vy*dt,9,cur);me.gT=(me.gT||0)-dt;if(me.gT<=0){me.gT=.03;(me.ghosts=me.ghosts||[]).push({x:me.x,y:me.y,f:me.face,t:.22})}if(Math.random()<.7)parts.push({x:me.x,y:me.y,vx:rnd(-20,20),vy:rnd(-14,-4),t:.35,m:.35,c:'#d8c8a0',g:0,s:2})}
 if(me.ghosts)for(let i=me.ghosts.length-1;i>=0;i--){me.ghosts[i].t-=dt;if(me.ghosts[i].t<=0)me.ghosts.splice(i,1)}
 if(me.moving){me.dT=(me.dT||0)-dt;if(me.dT<=0){me.dT=me.riding?.06:.14;parts.push({x:me.x-me.face*4,y:me.y,vx:rnd(-12,12),vy:rnd(-12,-3),t:.4,m:.4,c:me.sc==='w'?'#b8a880':'#d8c8a8',g:0,s:Math.random()<.4?2:1})}}
 {const rg=st.regen+(me.buff.regen>0?me.mhp*.03:0);if(rg&&me.hp<me.mhp)me.hp=Math.min(me.mhp,me.hp+rg*dt)}
 let ax=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joyV.x,ay=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0)+joyV.y;if(me.lock>0){ax=0;ay=0}
 const l=Math.hypot(ax,ay);if(l>.12){me.dx=ax/l;me.dy=ay/l}me.moving=false;if(me.sit&&(l>.12||me.atkT>0||me.sc!=='lobby'||gs.mode==='dialog')){me.sit=null;me.tea=0}
 if(me.stam===undefined)me.stam=100;
 me.sprint=!!(me.riding&&me.sc==='w'&&l>.12&&(keys.ShiftLeft||keys.ShiftRight||keys.sprintBtn)&&me.stam>(me.exh?25:0)&&gs.mode==='play'&&!(me.lock>0));
 if(me.eq.m==='rdragon'&&me.riding){if(me.sprint&&!me.wasSpr){me.rdN=(me.rdN|0)+1;me.rdS=1;if(me.rdN%3===0)rdFinale();else rdSlash()}if(me.sprint){me.rdS-=dt;if(me.rdS<=0){me.rdS=1.1;rdStorm()}if(Math.random()<.3)parts.push({x:me.x-me.face*20,y:me.y-10-rnd(0,20),vx:-me.face*rnd(30,90),vy:rnd(-20,20),t:.6,m:.6,c:pick(['#ff2a3a','#a0101c','#ff8090']),g:60,s:2})}}if(me.sprint&&!me.wasSpr&&me.riding){mountSkill();snd('dash')}if(me.sprint&&me.eq.m==='rdragon'&&Math.random()<dt*3)snd('flap');if(me.rdCast>0)me.rdCast-=dt;me.wasSpr=me.sprint;
 if(me.sprint){me.stam-=(me.eq.m==='qilin'?3.75:7.5)*dt;if(me.stam<=0){me.stam=0;me.exh=1;toast('坐騎喘不過氣了')}me.trT=(me.trT||0)-dt;me.gT=(me.gT||0)-dt;
  if(me.gT<=0){me.gT=me.eq.m==='rdragon'?.12:.045;if(me.eq.m==='qilin'){const QC=['#ffe08a','#ffffff','#ffb030','#fff6c8','#ffd34d'];
   for(let i=0;i<14;i++)parts.push({x:me.x-me.face*rnd(6,60),y:me.y-rnd(0,46),vx:-me.face*rnd(50,200),vy:rnd(-70,14),t:rnd(.5,1),m:1,c:pick(QC),g:-24,s:Math.random()<.45?3:2});
   for(let i=0;i<4;i++)parts.push({x:me.x-me.face*rnd(0,34),y:me.y+rnd(-3,4),vx:-me.face*rnd(4,30),vy:-rnd(18,60),t:rnd(.7,1.2),m:1.2,c:pick(['#ffb030','#ff8a2a','#ffe08a']),g:-30,s:3});
   me.qlT=(me.qlT||0)+1;vfx.push({k:'iline',x:me.x-me.face*70,y:me.y-rnd(8,36),x2:me.x+me.face*10,y2:me.y-rnd(8,36),t:.14,m:.14});
   if(me.qlT%4===0){vRing(me.x-me.face*10,me.y,34,['#fff6c8','#ffd34d','#ffb030'],.35);spFx('ts11',me.x-me.face*30,me.y-18,0,90,.3)}
   if(me.qlT%9===0){spFx('ql3',me.x-me.face*20,me.y-26,0,170,.35,0,me.face<0);snd('shine',null,null,{vol:.3})}}else(me.ghosts=me.ghosts||[]).push({x:me.x,y:me.y,f:me.face,t:.25,mt:me.eq.m})}
  if(me.trT<=0){me.trT=.22;hitArea(me.x+me.face*16,me.y,34,1.5,{kb:95,stun:.25,fx:me.x-me.face*20,fy:me.y})}
  if(me.eq.m!=='qilin'&&Math.random()<.8)parts.push({x:me.x-me.face*14,y:me.y,vx:rnd(-30,10)*me.face,vy:rnd(-22,-4),t:.45,m:.45,c:'#d8c8a0',g:0,s:Math.random()<.4?3:2})}
 else{me.stam=Math.min(100,me.stam+(me.riding?16:28)*dt);if(me.stam>25)me.exh=0}
 if(gs.mode==='play'&&l>.12){if(l>1){ax/=l;ay/=l}const sp=spdNow()*(me.guard>0?.7:1)*(me.sprint?1.6:1),mv=moveC(me,ax*sp*dt,ay*sp*dt,9,cur);if(mv>.01){me.stT=(me.stT||0)-dt;if(me.stT<=0&&!me.riding){me.stT=me.sprint?.2:.3;AU.play('step',{pitch:me.sc==='w'?1:2,vol:.8})}me.moving=true;me.wk+=dt*8*(sp/150)}
  if(Math.abs(ax)>.15&&me.atkT<=0&&!me.spin)me.face=ax>0?1:-1}
 if(!me.sit&&hitsSolid(me.x,me.y,9,cur)){const f=freeNear(me.x,me.y,9,cur);me.x=f[0];me.y=f[1]}
 if(me.sc!=='w'&&tileAt(cur,me.x/T|0,me.y/T|0)===IDOOR)leaveB();
 me.lkT=Math.max(0,(me.lkT||0)-dt);if(me.sc!=='w'&&cur.links&&cur.links.length&&me.lkT<=0&&gs.mode==='play')for(const L of cur.links)if(Math.abs(L.x-me.x)<15&&Math.abs(L.y-me.y)<15){useLink(L);break}
 if(gs.mode==='play'){if(!(me.lock>0))autoAttack(dt);
  for(const e of vis()){if(me.ifr>0)break;if(dist(e.x,e.y,me.x,me.y)<e.r+9&&!(e.stun>0)&&e.s!==3&&!(ET[e.t].boss&&!(e.dash>0)))hurtMe(ET[e.t].dmg*(e.dm||1)*(e.dash>0?1.3:1))}}}

/* ================= 敵人(房主模擬) ================= */
const worldTargets=()=>targetsIn('w');
function targetsIn(sc){const a=[];if(!me.dead&&me.sc===sc)a.push(me);for(const r of remotes.values())if(!r.dead&&r.sc===sc)a.push(r);return a}
function spawnIn(zi,t,pre){const z=ZONES[zi],ts=worldTargets();
 for(let k=0;k<14;k++){const x=rnd(z.x0+1,z.x1-1)*T,y=rnd(z.y0+1,z.y1-1)*T;
  if(hitsSolid(x,y,ET[t].r*.6+4,WORLD)||(!pre&&ts.some(p=>dist(p.x,p.y,x,y)<240)))continue;
  const e=mkEnemy(nextId++,t,x,y,ET[t].hp);e.hx=x;e.hy=y;return e}}
function moveE(e,dx,dy){const s=scn(e.sc),r=e.r*.6,ox=e.x,oy=e.y;
 if(hitsSolid(e.x,e.y,r,s)){const f=freeNear(e.x,e.y,r,s,420);e.x=f[0];e.y=f[1]}
 moveC(e,dx,dy,r,s);return Math.hypot(e.x-ox,e.y-oy)}
/* ---- Boss 招式系統:host 決定招式,以 tel(預警)/ep(彈幕)/say 事件同步給所有人 ---- */
const MINION={5:0,8:4,14:1};
function spawnBoss8(){const s=scn('ten');const e=mkEnemy(nextId++,16,s.W*T/2,5.2*T,ET[16].hp);e.sc='ten';e.hx=e.x;e.hy=e.y;e.mc=2.2;return e}
function spawnMinion(e,t){const s=scn(e.sc);const a=Math.random()*6.283,d=rnd(80,150);let x=e.x+Math.cos(a)*d,y=e.y+Math.sin(a)*d;
 if(hitsSolid(x,y,10,s)){const f=freeNear(x,y,10,s,220);x=f[0];y=f[1]}
 const m=mkEnemy(nextId++,t,x,y,ET[t].hp);m.sc=e.sc;m.hx=x;m.hy=y;m.minion=1;send('fx',{k:'ring',x:x|0,y:y|0,r:36,p:'fire'})}
const telS=(e,o)=>send('tel',Object.assign({sc:e.sc},o));
function startMove(e,E,tg,bd,ph){
 let list=E.mv.filter(m=>!(m==='charge'&&bd<100)&&!(m==='barrage'&&bd<80)&&!(m==='leap'&&bd<140)&&!(m==='summon'&&enemies.filter(o=>o.minion&&o.sc===e.sc).length>=4));
 if(!list.length)list=['slam'];
 const l2=list.filter(x=>x!==e.last);const m=pick(l2.length?l2:list);e.last=m;e.mv=m;
 const a=Math.atan2(tg.y-e.y,tg.x-e.x),dm=E.dmg;e.fx=tg.x<e.x?-1:1;
 if(m==='slam'){e.mt=1.0;telS(e,{k:'c',x:e.x|0,y:e.y|0,r:E.sl.r,t:1.0,d:E.sl.dmg});if(ph>=3)telS(e,{k:'d',x:e.x|0,y:e.y|0,r0:E.sl.r+30,r1:E.sl.r+120,t:1.5,d:Math.round(dm*1.2)})}
 else if(m==='charge'){e.mt=1.25;e.cx=Math.cos(a);e.cy=Math.sin(a);telS(e,{k:'r',x:e.x|0,y:e.y|0,a:+a.toFixed(3),len:310,w:58,t:.82,d:Math.round(dm*1.5)})}
 else if(m==='barrage'){e.bn=2+ph;e.bt=.55;e.mt=.55+e.bn*.4+.45;e.bk=0}
 else if(m==='rain'){e.mt=2.3;const n=4+ph*2;for(let i=0;i<n;i++){const ang=Math.random()*6.283,d=i?rnd(40,230):0;telS(e,{k:'c',x:(tg.x+Math.cos(ang)*d)|0,y:(tg.y+Math.sin(ang)*d*.8)|0,r:60,t:1.0+i*.14,d:Math.round(dm*1.2)})}}
 else if(m==='summon'){e.mt=1.3;const t=MINION[e.t]|0,n=Math.min(1+ph,3);for(let i=0;i<n;i++)spawnMinion(e,t)}
 else if(m==='leap'){e.mt=1.15;e.lx=tg.x;e.ly=tg.y;e.s=3;telS(e,{k:'c',x:tg.x|0,y:tg.y|0,r:100,t:1.1,d:Math.round(dm*1.5)})}
 else if(m==='nova'){e.mt=1.4;telS(e,{k:'d',x:e.x|0,y:e.y|0,r0:100,r1:340,t:1.3,d:Math.round(dm*1.3)});if(ph>=3)telS(e,{k:'c',x:e.x|0,y:e.y|0,r:60,t:1.3,d:Math.round(dm*1.3)})}}
function bossAI(e,E,tg,bd,dt){
 const ph=e.hp<emax(e)*.33?3:e.hp<emax(e)*.66?2:1,f=ph>1?.72:1;
 if(ph>e.ph){e.ph=ph;e.mv=0;e.s=0;e.mc=.9;send('fx',{k:'ring',x:e.x|0,y:e.y|0,r:ph===3?320:240,p:'fire'});send('say',{n:E.n,t:ph===3?(E.s3||'吼啊啊啊——!'):(E.s2||'……激怒了……')})}
 if(!e.mv){e.mc-=dt*2;if(e.mc<=0&&tg)startMove(e,E,tg,bd,ph);return null}
 e.mt-=dt;const mv=e.mv;
 if(tg&&mv!=='charge')e.fx=tg.x<e.x?-1:1;
 if(mv==='charge'){if(e.mt>.42)return{sp:0};if(e.mt>0)return{vx:e.cx,vy:e.cy,sp:680,dash:1};e.mv=0;e.mc=rnd(1,1.6)*f;return{sp:0}}
 if(mv==='barrage'){e.bt-=dt;
  if(e.bt<=0&&e.bn>0){e.bn--;e.bt=.4;e.bk++;const base=tg?Math.atan2(tg.y-e.y,tg.x-e.x):0,a=[];
   if(ph>=3&&e.bk%2===0){const n=14,o=Math.random()*6;for(let i=0;i<n;i++)a.push(o+i*6.283/n)}
   else{const n=(e.t===16||e.t===12?5:3)+ph*2,sp=.95;for(let i=0;i<n;i++)a.push(base+(i/(n-1)-.5)*sp)}
   send('ep',{sc:e.sc,x:e.x|0,y:(e.y-e.r*.6)|0,a:a.map(v=>+v.toFixed(3)),s:ph>1?210:180,d:Math.round(E.dmg*.75),l:2.6})}
  if(e.mt<=0){e.mv=0;e.mc=rnd(.9,1.5)*f}return{sp:0}}
 if(mv==='leap'){if(e.mt<=0){const s=scn(e.sc);e.x=e.lx;e.y=e.ly;if(hitsSolid(e.x,e.y,e.r*.6,s)){const q=freeNear(e.x,e.y,e.r*.6,s,300);e.x=q[0];e.y=q[1]}e.s=0;e.mv=0;e.mc=rnd(.9,1.4)*f}return{sp:0}}
 if(e.mt<=0){e.mv=0;e.mc=rnd(.9,1.6)*f}return{sp:0}}
function hostStep(dt){dgStep(dt);const tsW=worldTargets(),tsT=targetsIn('ten'),tsD=targetsIn('dg'),tsU=targetsIn('ug');
 if(UB.cool>0)UB.cool-=dt;
 if(tsU.length){UB.idle=0;const s=scn('ug');UB.t-=dt;if(UB.t<=0){UB.t=1.6;if(UB.cool<=0&&(me.bd[5]||(me.q>=12&&STORY_OK()))&&!enemies.some(e=>e.t===14)){const e=mkEnemy(nextId++,14,s.W*T/2,7*T,ET[14].hp);e.sc='ug';e.hx=e.x;e.hy=e.y;e.mc=2}
  if(enemies.filter(e=>e.sc==='ug'&&e.t!==14).length<7){const x=rnd(3,s.W-3)*T,y=rnd(3,s.H-5)*T;if(!hitsSolid(x,y,12,s)&&!tsU.some(p=>dist(p.x,p.y,x,y)<200)){const m=mkEnemy(nextId++,pick([4,1,0]),x,y,ET[4].hp);m.sc='ug';m.hx=x;m.hy=y}}}}
 else{UB.idle+=dt;UB.t=1.6;if(UB.idle>4)for(const e of enemies.slice())if(e.sc==='ug')removeEnemy(e)}
 for(const[dx,dy]of DUMMIES)if(!enemies.some(e=>e.t===17&&e.hx===dx*T&&e.sc==='w')){const e=mkEnemy(nextId++,17,dx*T,dy*T,ET[17].hp);e.hx=dx*T;e.hy=dy*T}
 if(TB.cool>0)TB.cool-=dt;
 if(tsT.length){TB.idle=0;if(TB.cool<=0&&me.q>=16&&(me.bd[7]||STORY_OK())&&!enemies.some(e=>e.t===16)){TB.t-=dt;if(TB.t<=0){TB.t=2.5;spawnBoss8()}}}
 else{TB.idle+=dt;TB.t=2.5;if(TB.idle>4)for(const e of enemies.slice())if(e.sc==='ten')removeEnemy(e)}
 if(!enemies.some(e=>e.t===16))for(const e of enemies.slice())if(e.sc==='ten'&&e.minion)removeEnemy(e);
 ZONES.forEach((z,zi)=>{let c=0;for(const e of enemies)if(e.t===zi&&e.sc==='w'&&!e.minion)c++;
  z.st=(z.st||0)-dt;if(c<22&&z.st<=0){z.st=.8;spawnIn(zi,zi)}
 });
 for(const sb of SBOSS){if(enemies.some(e=>e.t===sb.t&&e.sc==='w'))continue;if(!(me.q>=sb.q||me.bd[sb.t-9]))continue;if(!me.bd[sb.t-9]&&!STORY_OK())continue;if(sb.bt===undefined)sb.bt=0;sb.bt-=dt;
  if(sb.bt<=0){sb.bt=undefined;const f=freeSpot(sb.x,sb.y,11,WORLD);const e=mkEnemy(nextId++,sb.t,f[0],f[1],ET[sb.t].hp);e.hx=e.x;e.hy=e.y}}
 for(const e of enemies.slice()){
  if(ET[e.t].dm){e.hurt-=dt;e.hp=Math.min(ET[e.t].hp,e.hp+ET[e.t].hp*dt*.2);e.x=e.hx;e.y=e.hy;continue}
  const E=ET[e.t],w=e.sc==='w',z=w?(E.arz||ZONES[ezone(e.t)]||ZONES[0]):null,ts=w?tsW:e.sc==='dg'?tsD:e.sc==='ug'?tsU:tsT,sS=scn(e.sc);e.hurt-=dt;e.hitCd-=dt;
  if(e.burn){e.burn.t-=dt;e.bt=(e.bt||0)-dt;if(e.bt<=0){e.bt=1;applyHit(e,Math.round(e.burn.d),null);float(e.x,e.y-e.r*1.5,Math.round(e.burn.d),e.burn.c||'#ff8a2a');if(e.dead)continue}if(e.burn.t<=0)e.burn=null}
  e.stun=Math.max(0,(e.stun||0)-dt);e.slow=Math.max(0,(e.slow||0)-dt);
  let tg=null,bd=E.boss?(w?650:900):300;for(const p of ts){if(smokeOn(p)&&!E.boss)continue;const d=dist(p.x,p.y,e.x,e.y);if(d<bd){bd=d;tg=p}}
  let vx=0,vy=0,sp=E.sp*(e.slow>0?.45:1)*(e.sc==='dg'?1.25:1),dashing=false;
  if(tg){const a=Math.atan2(tg.y-e.y,tg.x-e.x);vx=Math.cos(a);vy=Math.sin(a);
   if(E.beh===1&&e.dash<=0&&e.stun<=0){e.cd-=dt;if(e.cd<=0&&bd>70&&bd<260){e.dash=.45;e.dx=vx;e.dy=vy;e.cd=rnd(2.6,4.6)}}
   if(e.dash>0){e.dash-=dt;vx=e.dx;vy=e.dy;sp*=3.2}
   if(E.mv){const o=bossAI(e,E,tg,bd,dt);if(o){if(o.sp!==undefined)sp=o.sp;if(o.vx!==undefined){vx=o.vx;vy=o.vy}dashing=!!o.dash}}
   if(e.stun>0&&!dashing)sp=0;if(e.stun>0)sp=0}
  else if(E.mv&&e.mv){bossAI(e,E,null,9999,dt);sp=0}
  else if(w){e.wt-=dt;if(e.wt<=0){e.wt=rnd(2,4);e.wx=rnd(z.x0+1,z.x1-1)*T;e.wy=rnd(z.y0+1,z.y1-1)*T}
   const d=dist(e.wx,e.wy,e.x,e.y);if(d>8){vx=(e.wx-e.x)/d;vy=(e.wy-e.y)/d;sp*=.4}}
  else sp=0;
  if(e.altD>0){e.altD-=dt;const c=Math.cos(e.alt*1.25),s=Math.sin(e.alt*1.25),nx=vx*c-vy*s,ny=vx*s+vy*c;vx=nx;vy=ny}
  if(vx>.1)e.fx=1;else if(vx<-.1)e.fx=-1;
  const want=Math.hypot(vx,vy)*sp*dt;let moved=moveE(e,vx*sp*dt,vy*sp*dt);
  if(e.kx||e.ky){moved+=moveE(e,e.kx*dt,e.ky*dt);e.kx*=Math.max(0,1-dt*8);e.ky*=Math.max(0,1-dt*8);if(Math.abs(e.kx)<2)e.kx=0;if(Math.abs(e.ky)<2)e.ky=0}
  if(want>.01&&moved<want*.35&&!dashing)e.stk+=dt;else e.stk=Math.max(0,e.stk-dt*2);
  if(e.stk>.3){e.stk=0;e.alt=Math.random()<.5?1:-1;e.altD=.9;e.stc=(e.stc||0)+1;
   if(e.stc>=4){e.stc=0;const f=freeNear(e.hx||e.x,e.hy||e.y,e.r*.6,sS,420);e.x=f[0];e.y=f[1]}}
  else if(e.stk===0&&e.altD<=0&&moved>want*.8)e.stc=0;
  if(w){e.x=clamp(e.x,z.x0*T+e.r,z.x1*T-e.r);e.y=clamp(e.y,z.y0*T+e.r,z.y1*T-e.r)}
  else{e.x=clamp(e.x,T*1.4,(sS.W-1.4)*T);e.y=clamp(e.y,T*2.8,(sS.H-1.3)*T)}
  if(hitsSolid(e.x,e.y,e.r*.6,sS)){const f=freeNear(e.x,e.y,e.r*.6,sS,420);e.x=f[0];e.y=f[1]}
  for(const o of enemies){if(o===e||o.sc!==e.sc)continue;const dx=e.x-o.x,dy=e.y-o.y,d=Math.hypot(dx,dy),m=e.r+o.r-4;if(d<m&&d>.1&&!E.boss&&!hitsSolid(e.x+dx/d*(m-d)*.3,e.y+dy/d*(m-d)*.3,e.r*.6,sS)){e.x+=dx/d*(m-d)*.3;e.y+=dy/d*(m-d)*.3}}}
 lastSnap+=dt;
 if(nr&&lastSnap>.125){lastSnap=0;const k=[];for(const e of enemies)if(!e.loc)k.push(e.id,e.t,e.x|0,e.y|0,Math.ceil(e.hp),e.s|0,e.sc==='w'?0:e.sc==='dg'?2:e.sc==='ug'?3:1,e.ph|0,e.hm|0);send('st',{k,wl:me.wl|0})}}
function clientStep(dt){for(const e of enemies){e.x+=(e.tx-e.x)*Math.min(1,dt*10);e.y+=(e.ty-e.y)*Math.min(1,dt*10);if(e.tx-e.x>1)e.fx=1;else if(e.tx-e.x<-1)e.fx=-1;e.hurt-=dt}}
function seedWorld(){for(let zi=0;zi<5;zi++){for(let i=0;i<8;i++)spawnIn(zi,zi,true);}}

/* ================= 網路事件 ================= */
const PALT=p=>p>=4?PALX.gold:p===3?PALX.fire:p===2?PALX.ice:PALX.sam;
const NH={
 st:(d,m)=>{if(isHost||(m&&m.isMe))return;if(d.wl!=null&&(gs.hostWL|0)!==(d.wl|0)){gs.hostWL=d.wl|0;toast('連線世界等級:'+gs.hostWL+'(依房主)')}const k=d.k,seen=new Set();
  for(let i=0;i<k.length;i+=9){const id=k[i];seen.add(id);let e=eById.get(id);if(!e)e=mkEnemy(id,k[i+1],k[i+2],k[i+3],k[i+4]);e.tx=k[i+2];e.ty=k[i+3];e.hp=k[i+4];e.s=k[i+5];e.sc=k[i+6]===2?'dg':k[i+6]===3?'ug':k[i+6]?'ten':'w';e.ph=k[i+7]||1;e.hm=k[i+8]||0}
  for(const e of enemies.slice())if(!seen.has(e.id)&&!e.loc)removeEnemy(e)},
 hit:(d)=>{if(!isHost)return;for(const h of d.h){const e=eById.get(h[0]);if(e)applyHit(e,h[1],{stun:h[2],slow:h[3],burn:h[4]?{d:h[4],t:h[5]}:null,kx:h[6],ky:h[7]})}},
 kill:(d)=>{const e=eById.get(d.i);if(e)removeEnemy(e);addRage(5);deathFx(d,ET[d.t]);const t=ET[d.t];{const wb=1+WLV()*.5;gain(t.xp*wb);addGold(t.g*(1+st.gold)*GK*(1+WLV()*.3),true)}if(Math.random()<.02){addItem('tticket');me.flags.tkTot=(me.flags.tkTot|0)+1;toast('獲得「天堂門票」!(選單「活動」可抽獎)',true);burst(me.x,me.y-14,['#fff0b0','#ffd060'],20,160)}
  burst(d.x,d.y,t.boss?PALX.gold:['#c9b8ff','#fff'],t.boss?40:10,t.boss?230:100);if(t.boss){shake(10);gs.flash=.3}
  if(!t.boss){me.sk=me.sk||{};me.sk[d.t]=(me.sk[d.t]|0)+1}
  if(d.dg&&DGC.id==='chiya'&&Math.random()<.03){addItem('rdscale');toast('獲得「血龍皇之鱗」('+(me.bag.rdscale|0)+'/25)',true);burst(me.x,me.y-14,['#ff2a3a','#fff'],40,220)}
  if(d.dg){const mid=DGC.id==='tengu'?'tfeather':DGC.id==='kappa'?'kdish':'';if(mid&&Math.random()<.025){addItem(mid);toast('獲得稀有素材「'+ITEM[mid].n+'」!',true)}}if(t.boss&&Math.random()<.05){addItem('bsoul');toast('獲得「妖王之魂」',true)}if(t.boss&&d.dg){toast(t.n+' 被討伐!',true);shake(10);gs.flash=.3;dgReward(d.t);dirty()}else if(t.boss&&d.t>=9){snd('boom');lateDo(.3,()=>snd('holy'));const bi=d.t-9,first=!me.bd[bi];me.bd[bi]=true;if(first&&(me.wl|0)<WLMAX()){me.wl=WLMAX();lateDo(3,()=>toast('世界等級提升至 Lv'+me.wl+'(小怪生命 ×'+(6*me.wl)+'、頭目生命 ×'+(1+me.wl)+'、攻擊 ×'+(1+me.wl*.4).toFixed(1)+')',true))}toast(t.n+' 被討伐!',true);addGold(t.g*.5,true);if(first){if(bi===0){addItem('letter1');toast('獲得:鬼塚的密信')}if(bi===5){addItem('secretdoc');toast('獲得:秘密文件')}}syncQuest();
  if(first&&t.dl)lateDo(1.2,()=>playCut([{pan:[d.x/T,d.y/T],t:1.2},{say:[t.n,t.ti||'',t.dl]},{back:1}]));
  if(d.t===16&&me.sc==='ten'){me.flags.tenT=Math.floor(Date.now()/1000)+1200;tels.length=0;eps.length=0;lateDo(2.6,()=>{if(me.sc==='ten'&&gs.mode==='play'){if(me.trueF===1){me.trueF=2;gs.mode='end';playEndAnim('C',()=>finishEnd2('C'))}else openEnding()}})}}dirty()},
 tel:(d)=>{tels.push(Object.assign({age:0,fired:0},d))},
 ep:(d)=>{for(const a of d.a)eps.push({x:d.x,y:d.y,vx:Math.cos(a)*d.s,vy:Math.sin(a)*d.s,life:d.l,d:d.d,sc:d.sc,r:7})},
 say:(d)=>{toast(d.n+':'+d.t,true);shake(6)},
 slam:(d)=>{vRing(d.x,d.y,d.r,PALX.fire,.45);shake(4);if(!me.dead&&me.sc==='w'&&dist(me.x,me.y,d.x,d.y)<d.r)hurtMe(d.d)},
 fx:(d,m)=>{if(m&&m.isMe)return;
  if(d.k==='slash'){if(d.cm!==undefined){const cm=d.cm|0,fin=!!d.fin,a=+d.a||0,px=d.x,py=d.y,tw=d.p|0,wp=(WFXT[Math.min(16,tw)]||WFXT[7]).pal;
   if(cm===0){for(let i=0;i<3;i++)lateDo(i*.03,()=>vfx.push({k:'iline',x:px-Math.cos(a)*30,y:py-Math.sin(a)*30+i*5-5,x2:px+Math.cos(a)*(d.r+20),y2:py+Math.sin(a)*(d.r+20)+i*5-5,t:.12,m:.12}))}
   else if(cm===1)burst(px+Math.cos(a)*40,py+4,['#fff',wp[1]||'#fff'],5,90);
   else{lateDo(.1,()=>{xcut(px+Math.cos(a)*50,py,PALX.gold);burst(px,py,['#fff','#ffd34d'],24,220,-20)})}
   wfxAtk(cm,px,py,a,d.r,fin,tw)}else vSlash(d.x,d.y,d.a,d.r,PALT(d.p|0),d.full?6.2:2.4,.2)}
  else if(d.k==='proj')projs.push({x:d.x,y:d.y,vx:Math.cos(d.a)*d.s,vy:Math.sin(d.a)*d.s,life:.9,vis:1,kind:d.n,a:d.a,hits:new Set(),trail:d.n==='f'?'#ff8a2a':undefined});
  else if(d.k==='ring')vRing(d.x,d.y,d.r,PALX[d.p]||PALX.sam,.5);
  else if(d.k==='nova'){gs.flash=Math.max(gs.flash,.3);for(let i=0;i<6;i++)vSlash(d.x,d.y-8,i*1.047,270,PALX.gold,2.6,.45);vRing(d.x,d.y,270,PALX.gold,.6)}}};
const NHX=['tel','ep','say','dg'];
function send(tp,d){if(nr){if(NHX.includes(tp)){try{nr.emit('fx',{_t:tp,d}).catch(()=>{})}catch(_){}NH[tp](d,{isMe:true,peer:'me'})}else nr.emit(tp,d).catch(()=>{})}else if(['kill','slam','hit','tel','ep','say','dg'].includes(tp))NH[tp](d,{isMe:true,peer:'me'})}

/* ================= NPC ================= */
let festT=1.5;function festStep(dt){if(me.sc!=='w')return;const fx=FEST.cx*T,fy=FEST.cy*T,d=dist(fx,fy,me.x,me.y);if(d>1100)return;festT-=dt;if(festT>0)return;festT=rnd(.5,1.7);
 const x=fx+rnd(-430,430),y=fy-rnd(200,620),cs=pick([['#ff5a4a','#ffd34d','#fff6d0'],['#6ad0ff','#e8f6ff','#9a8aff'],['#7aff9a','#f4ffd0','#ffd34d'],['#ff8ad0','#ffe0f0','#c08aff'],['#ffb03a','#fff0b0','#ff5a2a']],Math.random);
 const n=34+(Math.random()*20|0),sp=rnd(90,150);for(let i=0;i<n;i++){const a=i/n*6.2832+Math.random()*.2,s=sp*(i%3===0?.55:1)*rnd(.9,1.05);parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.9,t:rnd(.9,1.4),m:1.4,c:cs[i%3],g:60,s:i%4===0?3:2})}
 for(let i=0;i<7;i++)parts.push({x:x+rnd(-3,3),y:y+60+i*22,vx:0,vy:-30,t:.35,m:.35,c:'#ffe9a0',g:0,s:2});snd('pop',x,y+300)}
const SCARE={def:['呀——!','別、別過來!','殺、殺人啦!','武士大人饒命!','快跑啊!','刀、刀……!','救命!','我什麼都沒看見!'],kid:['嗚哇——!','媽媽——!','好可怕!'],stay:['咿……!','請、請別在這裡動刀!','客、客官冷靜!','(縮成一團)']};
function scareNpcs(r){if(me.sc==='ten'||me.sc==='dg'||me.sc==='ug')return;let said=0;for(const n of npcs){if(n.sc!==me.sc||n.main)continue;const d=dist(n.x,n.y,me.x,me.y);if(d>r)continue;const fresh=!(n.fear>0);
  n.scT=time;n.talk=0;if(n.wander&&!n.dance){n.fear=Math.max(n.fear||0,rnd(2.2,3.2));n.flee=1}else{n.fear=Math.max(n.fear||0,rnd(1.6,2.4));n.flee=0;if(fresh)n.bx0=n.x}
  if(fresh){n.fa=Math.atan2(n.y-me.y,n.x-me.x)+rnd(-.5,.5);if(said<4&&Math.random()<.75){said++;const L=n.flee?(n.look&&n.look.small?SCARE.kid:SCARE.def):SCARE.stay;float(n.x,n.y-46,pick(L,Math.random),'#ffe9a0')}
   for(let i=0;i<3;i++)parts.push({x:n.x+rnd(-5,5),y:n.y-34,vx:rnd(-30,30),vy:rnd(-60,-30),t:.5,m:.5,c:'#9ad8ff',g:200,s:1})}}}
function fearStep(n,dt){n.fear-=dt;if(Math.random()<dt*5)parts.push({x:n.x+rnd(-6,6),y:n.y-32,vx:rnd(-14,14),vy:rnd(-40,-20),t:.45,m:.45,c:'#9ad8ff',g:160,s:1});
 if(n.flee){const pd=dist(n.x,n.y,me.x,me.y);if(pd<150)n.fa=n.fa*.9+Math.atan2(n.y-me.y,n.x-me.x)*.1;const sp=pd>260?0:104,vx=Math.cos(n.fa),vy=Math.sin(n.fa)*.8,mv=sp?moveC(n,vx*sp*dt,vy*sp*dt,9,scn(n.sc)):0;if(sp&&mv<sp*dt*.3)n.fa+=rnd(.8,1.6)*(Math.random()<.5?-1:1);n.mv=mv>.01?1:0;n.wk+=dt*14;if(sp){if(Math.abs(vx)>.2)n.dir=vx>0?1:-1}else n.dir=me.x>n.x?1:-1}
 else{n.mv=0;if(!n.dance&&n.bx0!=null)n.x=n.bx0+Math.sin(time*46)*1.3;n.dir=me.x>n.x?1:-1}
 if(n.fear<=0){n.fear=0;if(!n.flee&&!n.dance&&n.bx0!=null){n.x=n.bx0;n.bx0=null}n.walking=0;n.wait=rnd(.8,2);n.stk=0}}
function updNpcs(dt){festStep(dt);for(const n of npcs)if(n.cond)n.sc=n.cond()?'w':'_';for(const n of npcs){if(n.sc!==me.sc)continue;
 if(n.fear>0){fearStep(n,dt);continue}
 if(n.talk>0){n.talk-=dt;n.mv=0;continue}
 if(n.dance){const d=n.dance;d.a+=dt*.42;const nx=FEST.cx*T+Math.cos(d.a)*118,ny=FEST.cy*T+Math.sin(d.a)*70+Math.sin(time*5+d.a*3)*2;n.dir=nx>n.x?1:-1;n.x=nx;n.y=ny;n.mv=1;n.wk+=dt*6;continue}
 if(!n.wander){n.mv=0;continue}
 const s=scn(n.sc),R_=n.sc==='w'?110:70;
 if(!n.walking){n.wait-=dt;n.mv=0;if(n.wait<=0){const a=Math.random()*6.2832,r=rnd(20,R_);n.tx=n.hx+Math.cos(a)*r;n.ty=n.hy+Math.sin(a)*r*.6;n.walking=1;n.stk=0}continue}
 const d=dist(n.tx,n.ty,n.x,n.y);if(d<5||n.stk>.6){n.walking=0;n.wait=rnd(1.5,4.5);n.mv=0;continue}
 const vx=(n.tx-n.x)/d,vy=(n.ty-n.y)/d,mv=moveC(n,vx*38*dt,vy*38*dt,9,s);n.mv=mv>.01?1:0;n.wk+=dt*7;if(mv<38*dt*.3)n.stk+=dt;if(Math.abs(vx)>.2)n.dir=vx>0?1:-1}}
const nearNpcs=()=>npcs.filter(n=>n.sc===me.sc);

/* ================= 互動 ================= */
function focusT(){if(gs.mode!=='play'||me.dead)return null;let best=null,bd=1e9;
 const cand=(o,d,lim,k,label,bias=0)=>{if(d<lim&&d+bias<bd){bd=d+bias;best={k,o,label}}};
 if(me.sc==='w')for(const b of B)if(b.enter)cand(b,dist(me.x,me.y,b.door.x,b.door.y-10),46,'door','進入'+ROLEN[b.role||'home'],-8);
 for(const n of nearNpcs())cand(n,dist(n.x,n.y,me.x,me.y),58,'npc','對話:'+n.name,-12);
 for(const c of CHESTS)if(c.sc===me.sc&&!c.open)cand(c,dist(c.x,c.y,me.x,me.y),42,'chest','打開寶箱');
 if(me.sc==='w'){for(const f of FLOWERS)if(!f.got)cand(f,dist(f.x,f.y,me.x,me.y),38,'flower','採摘彼岸花');if(!CATSPOT.got&&(me.sq.cat|0)>=1)cand(CATSPOT,dist(CATSPOT.x,CATSPOT.y,me.x,me.y),46,'cat','抱起小貓')}
 else{const s=cur;for(const o of s.ints)if(o.k==='seat')cand(o,dist(o.x,o.y,me.x,me.y),30,'seat',me.sit?(me.sit.o===o?(o.tea?'喝茶(移動即可起身)':'移動即可起身'):'換到這個位子'):(o.tea?'坐下喝茶':'坐下'),-6);else cand(o,dist(o.x,o.y,me.x,me.y),42,'note','閱讀')}
 return best}
function interact(){if(gs.mode==='dialog')return advance();if(gs.mode!=='play'||me.dead)return;const f=focusT();if(!f)return;
 if(f.k==='door')tryEnter(f.o);else if(f.k==='npc')talk(f.o);
 else if(f.k==='chest'){const c=f.o;c.open=time;const g=Math.round(rnd(.75,1.3)*(30+c.tier*38)*(1+st.gold)*GK);addGold(g);burst(c.x,c.y-14,['#ffd34d','#fff6c0'],16,110,-20);vRing(c.x,c.y-8,40,PALX.gold,.4);toast('寶箱:金幣 +'+g);
  if(Math.random()<.28){const id=pick(GEMS.filter(x=>x!=='gem_nuke'||c.tier>2));addItem(id);toast('獲得:'+itemName(id))}
  if(Math.random()<.5){const rx=Math.round(c.tier*8*rnd(.6,1.4));gain(rx,true)}}
 else if(f.k==='flower'){f.o.got=time;addItem('flower');burst(f.o.x,f.o.y-6,['#d83a3a','#ffd0d0'],10,60,-20);toast('採到一朵彼岸花('+(me.bag.flower|0)+')');updQuest()}
 else if(f.k==='cat'){CATSPOT.got=time;addItem('lostcat');toast('找到小橘了!',true);updQuest()}
 else if(f.k==='seat')lbSeat(f.o);
 else if(f.k==='note')startScript({n:{name:'留書',role:''},lines:[f.o.text],opts:null})}

/* ================= 對話 ================= */
let dl=null;
const sqState=id=>me.sq[id]|0;
function scriptFor(n){
 // 1. 送件對象
 for(const id in SQ){const q=SQ[id];if(q.to===n.id&&sqState(id)===1&&has(q.give.item)){return{lines:q.toLines,done:()=>{takeItem(q.give.item);me.sq[id]=2;toast('已送達,回去向委託人回報',true);updQuest()}}}}
 // 2. 主線
 const Q=QUEST[me.q];if(Q&&Q.npc===n.id&&!STORY_OK())return{lines:['……(主線被封印了。世界等級需調到目前最高的 Lv'+WLMAX()+' 才能推進下一段劇情。)','(請從選單「世界」把世界等級調到最高。)'],n};const isMain=Q&&Q.npc===n.id;
 // 3. 支線委託人
 for(const id in SQ){const q=SQ[id];if(q.g!==n.id)continue;if(q.after&&sqState(q.after)<3)continue;if(q.lv&&me.lv<q.lv)continue;const s=sqState(id);
  if(isMain&&s===0)break;
  if(s===0)return{lines:q.offer,opts:[{t:'好,交給我。',lines:['拜託你了。'+q.hint],act:()=>{me.sq[id]=1;if(q.give)addItem(q.give.item,q.give.n);me.sk={};toast('接下委託:'+q.n,true);updQuest()}},{t:'現在沒空。',lines:['……沒關係,等你有空再說。']}]};
  if(s===1){let ok=false;if(q.need)ok=has(q.need.item,q.need.n);else if(q.kill)ok=(me.sk&&me.sk[q.kill.t]|0)>=q.kill.n;
   if(ok)return{lines:q.done,done:()=>{if(q.need)takeItem(q.need.item,q.need.n);completeSQ(id)}};
   const pr=q.need?'('+(me.bag[q.need.item]|0)+'/'+q.need.n+')':q.kill?'('+Math.min(q.kill.n,me.sk&&me.sk[q.kill.t]|0)+'/'+q.kill.n+')':'';
   return{lines:['還沒好嗎?'+q.hint+pr]}}
  if(s===2)return{lines:q.done,done:()=>completeSQ(id)}}
 let lines=n.d[me.q]||n.d.def||['……'],opts=[];if(typeof lines==='function')lines=lines();if(n.fear>0){n.fear=0;if(n.bx0!=null&&!n.dance){n.x=n.bx0;n.bx0=null}}if(n.scT&&time-n.scT<8&&!n.main)lines=['(還在發抖)……請、請先把刀收起來。'].concat(lines);
 const mc=MC[n.id];if(mc)for(let i=0;i<mc.length;i++){const[t,r,eff]=mc[i];opts.push({t,lines:[r],act:()=>{const key='mc:'+n.id+':'+i;if(eff&&(eff.spi||eff.train||eff.rdx))applyEff(eff);else if(eff&&!me.chOpen[key]){me.chOpen[key]=1;applyEff(eff)}else if(eff&&eff.heal)applyEff({heal:1})}})}
 if(n.shop)opts.unshift({t:'看看商品。',act:()=>openShop(n.shop,n)});
 if(n.shop==='smith'){{const RL=repairList(),tot=RL.reduce((s,id)=>s+repairCost(id),0);
  opts.push({t:'【修理】武器'+(RL.length?'('+tot+' G)':''),lines:RL.length?['刀用久了會鈍、會裂。讓我看看……'].concat(RL.map(id=>'「'+ITEM[id].n+'」耐久 '+Math.ceil(durOf(id))+'/'+DUR.max+' → 修理費 '+repairCost(id)+' G'),['全部修好一共 '+tot+' G(你有 '+Math.floor(me.gold)+' G)。金幣不夠的話,我會從最便宜的開始修。']):['你的武器狀態都很好,不用修。(副本與活動的傳說武器、十萬金以上的名刀不會損耗。)'],act:()=>{if(!RL.length)return;let n=0,paid=0;for(const id of RL.slice().sort((a,b)=>repairCost(a)-repairCost(b))){const c=repairCost(id);if(me.gold<c)continue;me.gold-=c;paid+=c;durSet(id,DUR.max);n++}if(!n){toast('金幣不足,無法修理',true);return}recalc();snd('heavy');AU.play('fanfare');toast('修理完成:'+n+' 把武器,花費 '+paid+' G',true);dirty()}})}
  const own=has('w_samurai_12')||(me.eq.w|0)===12;const dgOk=DUNGEON.filter(d=>d.id!=='chiya').every(d=>(me.dgc[d.id]|0)>=3),storyOk=!!(me.end||me.flags.oldEnd),pre=!!me.flags.yumeiPre;
  opts.push({t:'【前置任務】妖刀的試煉',lines:pre?['你已通過試煉。']:['想鍛造「幽冥・紫煙丸」,得先證明自己:','①通關全部 '+DUNGEON.filter(d=>!d.legend).length+' 個一般副本的「修羅」難度:'+(dgOk?'已完成 ✓':'未完成'),'②通關主線劇情(天守閣結局):'+(storyOk?'已完成 ✓':'未完成'),'③等級達 Lv.40:'+(me.lv>=40?'已完成 ✓':'未完成(目前 Lv.'+me.lv+')')],act:()=>{if(pre)return;if(!(dgOk&&storyOk&&me.lv>=40)){toast('試煉條件尚未滿足',true);return}me.flags.yumeiPre=1;toast('通過試煉!可以合成「幽冥・紫煙丸」',true);dirty()}});
  opts.push({t:'【合成】幽冥・紫煙丸',lines:own?['這把刀你已經有了。']:!pre?['你還沒通過「妖刀的試煉」。']:['要合成「幽冥・紫煙丸」,需要:妖王之魂 ×4(Boss 掉落,機率 5%)、彼岸花 ×25、80000G。','你目前有:妖王之魂 '+(me.bag.bsoul|0)+'、彼岸花 '+(me.bag.flower|0)+'、'+Math.floor(me.gold)+'G。'],act:()=>{if(own||!pre)return;if(!has('bsoul',4)||!has('flower',25)||me.gold<80000){toast('素材或金幣不足',true);return}takeItem('bsoul',4);takeItem('flower',25);me.gold-=80000;addItem('w_samurai_12');burst(me.x,me.y-10,['#d89aff','#fff','#6a2ab0'],26,140);toast('合成成功:幽冥・紫煙丸!',true);dirty()}})
  {const own16=has('w_samurai_16')||(me.eq.w|0)===16,h11=has('w_samurai_11')||(me.eq.w|0)===11,h13=has('w_samurai_13')||(me.eq.w|0)===13;
  opts.push({t:'【合成】冰獄・霜華雙刃',lines:own16?['這對雙刀你已經有了。']:['……兩把冰刀放在一起,寒氣會互相咬合。要鍛成「冰獄・霜華雙刃」,需要:','①持有「氷華・雪走」:'+(h11?'有 ✓':'沒有(河童淵副本掉落)')+';②持有「蒼天・霜牙」:'+(h13?'有 ✓':'沒有(雪音支線獎勵)')+'。兩把刀只是引子,不會消耗。','③妖王之魂 ×40(目前 '+(me.bag.bsoul|0)+')、120000G(目前 '+Math.floor(me.gold)+'G)。'],act:()=>{if(own16)return;if(!h11||!h13){toast('需要同時持有「氷華・雪走」與「蒼天・霜牙」',true);return}if(!has('bsoul',40)||me.gold<120000){toast('素材或金幣不足',true);return}takeItem('bsoul',40);me.gold-=120000;addItem('w_samurai_16');burst(me.x,me.y-10,['#f0faff','#7ad0ff','#2a5ab0'],40,180);snd('ice');AU.play('fanfare');toast('合成成功:冰獄・霜華雙刃!',true);dirty()}})}}
 if(!n.main&&!n.shop&&!mc){const rl=n.role;opts=[{t:'最近有什麼消息?',lines:[n.news||pick(CHAT)]},{t:'你覺得朝廷怎麼樣?',lines:[n.court||pick(['……這種話,在城裡別亂說。','朝廷?我只想平平安安過日子。','你問這個,是想害我嗎?','嗯……有些事,不知道比較好。'])]},{t:'告辭。',lines:['保重。']}]}
 else if(opts.length&&!(isMain&&(n.id==='masamune'||n.id==='honda')))opts.push({t:'告辭。',lines:['保重。']});
 if(n.sell){if(!opts.length)opts.push({t:'告辭。',lines:['保重。']});for(const id of n.sell.slice().reverse()){const R=RELIC[id],own=!!me.bag[id];opts.unshift({t:'【小物】'+R.n+(own?'(已持有)':'  '+R.p+'G'),lines:own?['這個你已經有了。……好好帶著它。',...R.d.split('\n')]:me.gold<R.p?['……這東西不便宜。(需要 '+R.p+'G,你只有 '+me.gold+'G)']:['……你看得上這個?(付了 '+R.p+'G)',...R.d.split('\n'),'〈獲得小物「'+R.n+'」:'+R.fx+'〉'],act:()=>{if(own||me.gold<R.p)return;me.gold-=R.p;addItem(id);recalc();snd('coin');lateDo(.1,()=>snd('chime'));toast('獲得小物「'+R.n+'」('+RELIC_IDS.filter(k=>me.bag[k]).length+'/'+RELIC_IDS.length+')',true);dirty()}})}}
 return{lines,opts:opts.length?opts:null,main:isMain,n}}
/* ================= 過場動畫 ================= */
const SBP=t=>{const s=SBOSS.find(b=>b.t===t);return s?[s.x,s.y]:[162,134]};
const CUTS={
 pro:[{tint:'night'},{title:'十四年前',sub:'慶長五年・大坂・神原家',t:3},{say:['旁白','','那一夜,大坂下著冷雨。','神原家的燈火,一盞一盞地熄滅。','年幼的你躲在倉庫的米缸裡,只聽得見刀聲、雨聲,和兄長的叫喊。','天亮的時候,神原家上下三十九口,抬出了三十八口棺材。','第三十八口,是兄長的——棺材裡空空如也,誰也說不清他去了哪裡。','而第三十九位,是躲在米缸裡、沒有被找到的你。']},{say:['旁白','','那之後,你沒有主家,也沒有名字。','你成了一個浪人,腰間只帶著一把父親留下的斷刀。','人們只知道:神原家還剩一個人。第三十九位。']},{tint:''},{title:'卅九殘刃',sub:'——十四年後・復仇的浪人',t:2.8},{pan:[162,116],t:2},{say:['神代源十郎','神原家舊臣','那身破舊的浪人裝束……那把斷刀……少主!是少主嗎?請到南門內來,老臣有話要說。']},{back:1}],
 1:[{title:'第一章',sub:'斷首鬼・鬼塚重藏',t:2.6},{pan:SBP(9),t:2},{say:['鬼塚重藏','斷首鬼','神原家的小鬼?哈!十四年前我砍下的頭,可不只一顆!']},{back:1}],
 3:[{title:'第二章',sub:'無刀之劍・柳生宗矩',t:2.6},{pan:SBP(10),t:2},{say:['柳生宗矩','無刀之劍','劍術試煉,不問生死。看穿我的假動作——拔刀吧。']},{back:1}],
 5:[{title:'第三章',sub:'無名之鬼・白面武士',t:2.6},{tint:'night'},{pan:SBP(11),t:2.2},{say:['白面武士','無名之鬼','……(白色鬼面下,傳來低沉的笑聲。那握刀的姿勢,你似乎在哪裡見過。)']},{tint:''},{back:1}],
 7:[{title:'第四章',sub:'獨眼之龍・伊達政宗',t:2.6},{pan:SBP(12),t:2},{say:['伊達政宗','獨眼之龍','你就是神原家的次子?來!讓獨眼龍看看你的本事!']},{back:1}],
 9:[{title:'第五章',sub:'德川之猛將・本多忠朝',t:2.6},{pan:[94,222],t:2},{say:['本多忠朝','德川之猛將','天王寺的槍,只問一次。……過來吧,神原家的孩子。']},{back:1}],
 12:[{title:'第六章',sub:'黑夜之影・服部影丸',t:2.6},{tint:'night'},{pan:[284,206],t:2},{say:['服部影丸','黑夜之影','(禁地的樓梯深處,有人在黑暗裡低語)影子裡的東西,不該被看見。']},{tint:''},{back:1}],
 14:[{title:'第七章',sub:'紙文之師・神原玄齋',t:2.6},{pan:SBP(15),t:2.2},{say:['神原玄齋','紙文之師','你終於來了……徒兒。']},{back:1}],
 16:[{title:'最終章',sub:'最後的武士・神原宗信',t:3},{tint:'fire'},{pan:[162,70],t:2.4},{say:['神原宗信','最後的武士','弟弟。十四年了——我在火裡等你。']},{tint:''},{back:1}]};
const CUT={on:0,q:[],t:0,cur:null};
function playCut(steps){if(!steps||!steps.length)return;CUT.q.push(...steps);if(!CUT.on){CUT.on=1;nextCut()}}
function cutEnd(){CUT.q.length=0;CUT.on=0;CUT.cur=null;gs.camT=null;$('cut').className='';$('cut').style.display='none';gs.cutTint='';if(dl&&dl.n&&dl.n.id==='_cut')endDialog(true);if(gs.mode==='dialog'&&!dl)gs.mode='play';me.ifr=1;me.ifrMax=1;if(!me.flags.tut)setTimeout(()=>{if(gs.mode==='play'&&!CUT.on)showTut()},500)}
function nextCut(){const s=CUT.q.shift();if(!s){cutEnd();return}CUT.cur=s;CUT.t=0;gs.mode='dialog';me.ifr=Math.max(me.ifr,99);const el=$('cut');el.style.display='flex';
 if(s.title){snd('boom');lateDo(.2,()=>snd('chime'));$('cutT').textContent=s.title;$('cutS').textContent=s.sub||'';el.className='show';CUT.t=s.t||2.6}
 else if(s.pan){el.className='';gs.camT={x:s.pan[0]*T,y:s.pan[1]*T};CUT.t=s.t||2}
 else if(s.tint!=null){gs.cutTint=s.tint;CUT.t=.01}
 else if(s.back){el.className='';gs.camT=null;CUT.t=.7}
 else if(s.say){el.className='';startScript({n:{id:'_cut',name:s.say[0],role:s.say[1]||''},lines:s.say.slice(2),done:()=>{}});CUT.t=-1}}
function updCut(dt){if(!CUT.on)return;gs.cine=Math.max(gs.cine||0,.5);if(gs.mode!=='dialog'&&CUT.t<0&&!dl){nextCut();return}if(CUT.t>0){CUT.t-=dt;if(CUT.t<=0)nextCut()}}
function completeSQ(id){const q=SQ[id];me.sq[id]=3;applyEff(q.rw);toast('委託完成:'+q.n,true);burst(me.x,me.y-10,['#ffd34d','#fff'],18,120);updQuest()}
function talk(n){const sc=scriptFor(n);sc.n=n;n.talk=5;n.dir=me.x<n.x?-1:1;startScript(sc)}
function startScript(sc){gs.mode='dialog';dl={n:sc.n,lines:sc.lines,opts:sc.opts||null,done:sc.done,main:sc.main,i:0,pos:0,fin:false};
 $('dnm').textContent=sc.n.name;$('drole').textContent=sc.n.role||'';$('dlg').style.display='block';$('dch').innerHTML='';showLine()}
function showLine(){dl.pos=0;dl.fin=false;$('dtx').textContent='';$('dch').innerHTML='';$('dk').style.visibility='visible'}
function advance(){if(!dl||dl.choosing)return;const L=dl.lines[dl.i];
 if(dl.pos<L.length){dl.pos=L.length;$('dtx').textContent=L;dl.fin=true;checkChoices();return}
 dl.i++;if(dl.i<dl.lines.length){showLine();return}
 if(dl.opts&&!dl.replied){dl.i--;dl.pos=L.length;checkChoices(true);return}
 endDialog()}
function checkChoices(force){if(!dl||!dl.opts||dl.replied)return;if(dl.i<dl.lines.length-1&&!force)return;
 const box=$('dch');box.innerHTML='';dl.choosing=true;$('dk').style.visibility='hidden';
 dl.opts.forEach(o=>{const b=document.createElement('button');b.className='choice';b.textContent=o.t;b.onclick=ev=>{ev.stopPropagation();pickOpt(o)};box.appendChild(b)})}
function pickOpt(o){if(!dl)return;dl.choosing=false;$('dch').innerHTML='';
 if(o.act&&!o.lines){const a=o.act;endDialog(true);a();return}
 if(o.act)o.act();dl.replied=true;dl.opts=null;dl.lines=o.lines||['……'];dl.i=0;showLine();$('dnm').textContent=dl.n.name}
function endDialog(skip){if(!dl)return;const d=dl;$('dlg').style.display='none';$('dch').innerHTML='';dl=null;if(gs.mode==='dialog')gs.mode='play';
 if(skip)return;
 if(d.done)d.done();const n=d.n;
 if(n&&n.heal&&me.hp<me.mhp){me.hp=me.mhp;toast('傷勢痊癒')}
 const q=QUEST[me.q];if(d.main&&q&&q.npc===n.id){{if(n.id==='genjuro'&&me.q===0){addItem('fsword');toast('獲得:父親的短刀')}advanceQuest()}}}
function typeDlg(dt){if(!dl||dl.choosing)return;const L=dl.lines[dl.i]||'';if(dl.pos<L.length){dl.pos=Math.min(L.length,dl.pos+dt*42);$('dtx').textContent=L.slice(0,Math.floor(dl.pos))}else if(!dl.fin){dl.fin=true;checkChoices()}}

/* ================= 任務 ================= */
function advanceQuest(){me.q=Math.min(QUEST.length-1,me.q+1);syncQuest(true);dirty()}
function syncQuest(loud){let moved=false;while(QUEST[me.q].boss!=null&&me.bd[QUEST[me.q].boss]&&me.q<QUEST.length-1){me.q++;moved=true}
 if(loud||moved)toast('任務更新:'+QUEST[me.q].h,true);updQuest();me.flags.cs=me.flags.cs||{};if((loud||moved)&&CUTS[me.q]&&!me.flags.cs[me.q]){me.flags.cs[me.q]=1;lateDo(.6,()=>playCut(CUTS[me.q]))}}
/* ---- 任務指引 ---- */
const ARW=['→','↘','↓','↙','←','↖','↑','↗'];
const dirOf=(dx,dy)=>ARW[(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8];
function npcLoc(id){const n=npcs.find(n=>n.id===id);if(!n)return null;
 if(n.sc==='w')return{sc:'w',x:n.x,y:n.y,label:n.name,in:''};
 const b=B.find(b=>'i'+b.id===n.sc);if(!b||!b.door)return null;
 return{sc:n.sc,x:n.x,y:n.y,label:n.name,in:'在'+(ROLEN[b.role||'home']||'屋')+'內',door:{x:b.door.x,y:b.door.y-10}}}
function mainTarget(){const q=QUEST[me.q];if(!q||q.free)return null;
 if(q.npc)return npcLoc(q.npc);
 if(q.loc==='keep'){const k=B.find(b=>b.k==='keep'),e=enemies.find(e=>e.t===16&&e.sc==='ten');
  return{sc:'ten',x:e?e.x:(scn('ten').W*T/2),y:e?e.y:5*T,label:e?'神原宗信':'天守閣',in:'在天守閣內',door:{x:k.door.x,y:k.door.y-10}}}
 if(q.loc==='ug'){const k=B.find(b=>b.k==='stairs'),e=enemies.find(e=>e.t===14&&e.sc==='ug');return{sc:'ug',x:e?e.x:20*T,y:e?e.y:7*T,label:e?'服部影丸':'大阪城地下',in:'走樓梯下到地下',door:{x:k.door.x,y:k.door.y-10}}}
 if(q.boss!=null){const t=9+q.boss,e=enemies.find(e=>e.t===t&&e.sc==='w');if(e)return{sc:'w',x:e.x,y:e.y,label:ET[t].n,in:''};
  const sb=SBOSS.find(b=>b.t===t);return sb?{sc:'w',x:sb.x*T,y:sb.y*T,label:ET[t].n,in:ET[t].ti}:null}
 return null}
function sqTarget(id){const s=SQ[id],stt=sqState(id);
 if(stt===2)return npcLoc(s.g);
 if(stt===1){
  if(s.need){if(has(s.need.item,s.need.n))return npcLoc(s.g);
   if(s.need.item==='flower'){let b=null,bd=1e9;for(const f of FLOWERS)if(!f.got){const d=dist(f.x,f.y,me.x,me.y);if(d<bd){bd=d;b=f}}return b?{sc:'w',x:b.x,y:b.y,label:'彼岸花',in:''}:npcLoc(s.g)}
   if(s.need.item==='lostcat')return{sc:'w',x:CATSPOT.x,y:CATSPOT.y,label:'小橘',in:'竹林深處'};return npcLoc(s.g)}
  if(s.kill){const z=ZONES[s.kill.t>4?0:s.kill.t];return{sc:'w',x:(z.x0+z.x1)/2*T,y:(z.y0+z.y1)/2*T,label:ET[s.kill.t].n+'棲地',in:z.n}}
  if(s.give)return npcLoc(s.to)}
 if(stt===0)return npcLoc(s.g);return null}
function resolveT(t){if(!t)return null;
 if(t.sc===me.sc)return{x:t.x,y:t.y,label:t.label,sub:t.in||''};
 if(me.sc!=='w'){const TO=['ten1','ten2','ten3','ten'],a=TO.indexOf(me.sc),b2=TO.indexOf(t.sc);if(a>=0&&b2>a){const L=cur.links.find(L=>L.to===TO[a+1]);if(L)return{x:L.x,y:L.y,label:'樓梯',sub:'往上層'}}const ex=cur.exit;return ex&&me.sc!=='lobby'?{x:ex.x,y:ex.y-16,label:'出口',sub:'先離開'+(cur.name||'此處')}:null}
 return t.door?{x:t.door.x,y:t.door.y,label:t.label,sub:t.in||''}:null}
function guideStr(r){if(!r)return'';const dx=r.x-me.x,dy=r.y-me.y,d=Math.round(Math.hypot(dx,dy)/T);return dirOf(dx,dy)+' '+(d<3?'就在附近':d+' 步')}
function updGuide(){const q=QUEST[me.q],mt=mainTarget(),r=resolveT(mt);
 gs.guide={main:r,mainRaw:mt,side:[]};
 const qg=$('qg');
 if(q.free)qg.style.display='none';else{qg.style.display='block';qg.textContent='';
  const b=document.createElement('b');b.textContent=r?(r.label+'  '+guideStr(r)):'目標位置不明';qg.appendChild(b);
  if(r&&r.sub){qg.appendChild(document.createElement('br'));qg.appendChild(document.createTextNode(r.sub))}}
 const lines=[];
 for(const id of Object.keys(SQ)){const stt=sqState(id);if(stt!==1&&stt!==2)continue;const sT=sqTarget(id),rr=resolveT(sT),s=SQ[id];let p='';
  if(stt===2)p=' 回報';else if(s.need)p=' '+Math.min(s.need.n,me.bag[s.need.item]|0)+'/'+s.need.n;else if(s.kill)p=' '+Math.min(s.kill.n,me.sk&&me.sk[s.kill.t]|0)+'/'+s.kill.n;else if(s.give)p=' 送件中';
  lines.push('・'+s.n+p+(rr?'  '+guideStr(rr):''));if(sT)gs.guide.side.push({raw:sT,r:rr,id})}
 $('qp').textContent=lines.length?lines.join('\n'):'魔王 '+me.bd.filter(Boolean).length+'/8 ・ 世界Lv'+WLV()+' ・ 居民 '+NPC_TOTAL}
function updQuest(){const q=QUEST[me.q];$('qh').textContent=q.h;$('qt').textContent=(!q.free&&!STORY_OK()?'【需將世界等級調到最高 Lv'+WLMAX()+' 才能推進】':'')+q.t;updGuide()}
const TRUE_PROG=()=>[RELIC_IDS.filter(k=>me.bag[k]).length,RELIC_IDS.length,Object.keys(SQ).filter(k=>me.sq[k]===3).length,Object.keys(SQ).length];
const HIDDEN_END=()=>{const p=TRUE_PROG();return p[0]>=p[1]&&p[2]>=p[3]};
function openEnding(){if(!gs.preE){gs.preE=1;playCut([{tint:'fire'},{say:['神原宗信','最後的武士','(兄長的刀碎成兩截。他跪在火光裡,摘下了裂開的白色面具。)','……那一夜,我沒有睡。','我看見師父提著刀,走進父親的房間。父親沒有拔刀——他跪著,像是早就在等。','我以為父親背叛了神原家,以為玄齋是德川的狗。我逃了出去,在真田丸的死人堆裡活了下來。','十四年。我戴著那張面具殺了很多人,每一個,我都告訴自己是為了神原家。','後來,我也讀到了那份文件。……太遲了。','父親用自己的命換了我們兩個。而我用這十四年,把那條命糟蹋得一乾二淨。','這座天守閣裡,藏著讓神原家滅門的所有帳冊。我燒了它——至少讓這件事,到我為止。','三十九口人,死了三十七個。我是第三十八口那具空棺——一個早就該死的人。','而你,是第三十九位。是父親用命換回來的最後一個。……你來決定吧。']},{tint:''}]);const iv=setInterval(()=>{if(CUT.on)return;clearInterval(iv);openEnding()},250);return}gs.preE=0;gs.mode='end';const box=$('endTx');box.innerHTML='';
 const p=document.createElement('p');p.textContent='宗信放下了斷刀,等著你的答案。火已經燒到了第三層。';box.appendChild(p);
 const mkB=(t,s,k,dis)=>{const b=document.createElement('button');b.className='opt';b.innerHTML='<b></b><span></span>';b.firstChild.textContent=t;b.lastChild.textContent=s;if(dis){b.disabled=true;b.style.opacity=.45}else b.onclick=()=>finishEnd(k);box.appendChild(b)};
 mkB('結局 A|斬殺兄長','親手了結一切。復仇之路,就此終結。','A');mkB('結局 B|放下武器','鬆開手中的刀,放棄最後的復仇。','B');
 {const tp=TRUE_PROG();if(HIDDEN_END())mkB('真結局|一起離開','向兄長伸出手。——妖刀的怨念不會輕易放人。(真・最終戰)','C');else mkB('真結局|???','需完成一切:小物 '+tp[0]+'/'+tp[1]+'(祭典屋台販售)・委託 '+tp[2]+'/'+tp[3],'C',1)}
 $('endBtn').style.display='none';$('end').style.display='flex'}
/* ---- 結局動畫 ---- */
function playEndAnim(k,done){const W_=480,H_=270,SS=3,cv=document.createElement('canvas');cv.width=W_*SS;cv.height=H_*SS;cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:60;background:#000;image-rendering:pixelated;object-fit:contain';document.body.appendChild(cv);
 const sk=document.createElement('button');sk.textContent='略過 ▶▶';sk.style.cssText='position:fixed;right:14px;bottom:14px;z-index:61;background:#0008;color:#e8dcc0;border:1px solid #8a7a5a;padding:6px 12px;font:14px "DotGothic16","Noto Sans TC",sans-serif;cursor:pointer';document.body.appendChild(sk);
 const c=cv.getContext('2d');c.imageSmoothingEnabled=false;let t=0,lt=0,si=0,last=performance.now(),dead=0;const ev={};
 const FL=me.flags||{},HON=FL.honda||'unsure',DATE=FL.date||'refuse',YUKI=me.sq&&me.sq.yuki6===3;
 const once=(id,at,f)=>{const key=si+':'+id;if(lt>=at&&!ev[key]){ev[key]=1;f()}};
 const R=(x,y,w,h,col)=>{if(h<0){y+=h;h=-h}c.fillStyle=col;c.fillRect(Math.round(x*SS)/SS,Math.round(y*SS)/SS,Math.max(1/SS,Math.round(w*SS)/SS),Math.max(1/SS,Math.round(h*SS)/SS))};
 const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=(a,b,v)=>{const u=cl((v-a)/(b-a),0,1);return u*u*(3-2*u)},lerp=(a,b,u)=>a+(b-a)*u;
 const ell=(x,y,rx,ry,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,6.283);c.fill()};
 const ps=[];const emit=(x,y,col,n,sp,g,life)=>{for(let i=0;i<n;i++){const a=Math.random()*6.283,s=sp*(.3+Math.random()*.7);ps.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:life*(.5+Math.random()*.5),g,col})}};
 function fig(x,y,o){const p=HEROP();if(!p){figOld(x,y,o);return}const sc=(o.s||1.7)/1.7*1.7,dir=o.dir||1,al=o.a==null?1:o.a;
  let kk='walk',fi=o.walk?Math.floor(t*7)%4:0;if(o.sword===1&&o.sa>0){kk='atk';fi=1}const fr=p[kk][fi],hd=p.hand[kk][fi],fc=HEROD.fc[kk][fi];
  let img=o.who==='b'?hTint(fr,'#ece8f4',.5):o.who==='ka'?hTint(fr,'#2a4a8a',.32):o.who==='kb'?hTint(fr,'#a8352a',.32):fr;img=hTint(img,LIT.amb,LIT.aa*.45);
  const kn=o.kneel?9:0,lie=o.lie||0;c.save();c.translate(x,y);
  // 落影(依光源方向斜投)
  if(al>.05){c.save();const shx=LIT.fan?(x-240)/260:LIT.shx;c.globalAlpha=al*.42;c.transform(1,0,shx,LIT.sy,0,0);if(lie)c.rotate(dir*1.5708*lie);c.scale(dir*sc,-sc);c.drawImage(hTint(fr,'#000000',1),-p.ax,-p.ay+kn);c.restore();
   c.globalAlpha=al*.35;c.fillStyle='#000';c.beginPath();c.ellipse(0,0,11*sc,2.6*sc,0,0,6.283);c.fill()}
  c.globalAlpha=al;if(lie)c.rotate(dir*1.5708*lie);c.scale(dir*sc,sc);
  if(kn){c.beginPath();c.rect(-p.ax,-p.ay-4,p.w,p.ay+4);c.clip();c.translate(0,kn)}
  if(o.sword===2){c.save();c.translate(-6,-22);c.rotate(2.55);R(0,-1,24,1.6,'#1a1a22');R(-1,-1.6,2,3,'#d4a72c');c.restore()}
  c.drawImage(img,-p.ax,-p.ay);
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=al*LIT.rim*.55;c.drawImage(hTint(fr,LIT.col,1),-p.ax,-p.ay);c.restore();
  const hx=hd.x-p.ax,hy=hd.y-p.ay,fx=fc[0]-p.ax,fy=fc[1]-p.ay;
  if(o.mask){R(fx-3,fy-6,8,11,'#f4f4f8');R(fx-4,fy-4,10,7,'#f4f4f8');R(fx-1,fy-2,2,1,'#14101c');R(fx+3,fy-2,2,1,'#14101c');R(fx+1,fy-6,.7,11,'#7a1a1a');R(fx+1.5,fy-1,2,.7,'#7a1a1a')}
  if(o.arm){const L=o.arm*10;R(hx-2,hy-1.5,L+2,3,o.who==='b'?'#3a2226':'#3a3a52');R(hx+L,hy-1.5,2.5,3,'#e8c8a0')}
  if(o.hold){R(hx,hy-4,4,5,o.hold);R(hx,hy-4,4,1,'rgba(255,255,255,.4)')}
  if(o.sword===1&&kk!=='atk'){c.save();c.translate(hx,hy);c.rotate(o.sa==null?-.9:o.sa);R(0,-.8,27,1.6,'#dfe8f4');R(0,-.8,27,.5,'#ffffff');R(26,-.8,1.5,1,'#ffffff');R(-6,-1,6,2,'#2a1a14');R(-1,-2.6,1.6,5.2,'#d4a72c');c.restore()}
  if(o.sword===1&&kk==='atk'){c.save();c.translate(hx,hy);c.rotate(.35);R(0,-.8,27,1.6,'#dfe8f4');R(0,-.8,27,.5,'#fff');R(-6,-1,6,2,'#2a1a14');R(-1,-2.6,1.6,5.2,'#d4a72c');c.restore()}
  c.restore();c.globalAlpha=1}
 function figOld(x,y,o){const u=o.s||1.7,dir=o.dir||1,wk=o.walk?Math.sin(t*9)*2:0;c.save();c.translate(Math.round(x),Math.round(y));c.globalAlpha=o.a==null?1:o.a;if(o.lie)c.rotate(dir*1.5708*o.lie);c.scale(dir*u,u);
  const kn=o.kneel?4:0,P=o.pal||(v=>v);c.fillStyle='#0006';c.fillRect(-9,-1,18,3);
  R(-4,-10+kn,3,10-kn,P(o.hak||'#2a2a3a'));R(1,-10+kn,3,10-kn,P(o.hak||'#2a2a3a'));if(o.walk)R(-4+wk,-3,3,3,P(o.hak||'#2a2a3a'));
  R(-6,-26+kn,12,17,P(o.robe));R(-6,-26+kn,12,2,P(o.trim||'#e8dcc0'));R(-1,-26+kn,2,17,P(o.trim||'#e8dcc0'));R(-6,-13+kn,12,2,P(o.sash||'#17141f'));
  if(o.arm){R(5,-23+kn,2+o.arm*9,3,P(o.robe));R(7+o.arm*9,-23+kn,3,3,P('#e8c8a0'))}else R(5,-24+kn,3,10,P(o.robe));
  if(o.hold){R(5,-22+kn,4,3,P(o.robe));R(8,-24+kn,4,4,P(o.hold))}
  R(-5,-36+kn,10,10,P('#e8c8a0'));R(-5,-38+kn,10,4,P('#17141f'));R(-6,-36+kn,2,7,P('#17141f'));R(-1,-41+kn,3,4,P('#17141f'));R(2,-32+kn,2,2,P('#17141f'));
  if(o.mask){R(-1,-37+kn,7,10,P('#f4f0e8'));R(2,-34+kn,3,1,P('#17141f'));R(-1,-33+kn,1,1,'#c8282a');R(3,-37+kn,1,10,P('#5a2a2a'))}
  if(o.sword===1){c.save();c.translate(7,-20+kn);c.rotate(o.sa==null?-.9:o.sa);R(0,-1,26,2,'#e8f0ff');R(-5,-1,5,2,'#3a2a1a');R(-1,-3,2,6,'#d4a72c');c.restore()}
  if(o.sword===2){c.save();c.translate(-8,-15+kn);c.rotate(2.5);R(0,-1,22,2,'#2a2a30');c.restore()}
  c.restore();c.globalAlpha=1}
 const sep=h=>{const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,l=(r*.3+g*.59+b*.11);return'rgb('+Math.min(255,l*1.08+28|0)+','+(l*.88+14|0)+','+(l*.62|0)+')'};
 let LIT={shx:0,sy:-.4,col:'#ff7a2a',rim:.2,amb:'#2a0a00',aa:.25,vp:240},SEP=0,PAN=0;
 const grad=(x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach((s,i)=>g.addColorStop(s[0],s[1]));return g};
 const glow=(x,y,r,col,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a==null?1:a;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()};
 const poly=(pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
 const hsh=(i)=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
 function flames(x0,x1,base,amp,seed,al,stp){stp=stp||1;c.globalAlpha=al;for(let x=x0;x<x1;x+=stp){const tg=Math.pow(Math.abs(Math.sin(x*.045+seed+t*.6)),.5),h=amp*tg*(.5+.28*Math.sin(x*.13+t*6+seed)+.22*Math.sin(x*.37-t*9+seed*2.3))+amp*.12;if(h<1)continue;
   R(x,base-h,stp,h,'#8a1a06');R(x,base-h*.78,stp,h*.78,'#c8380a');R(x,base-h*.56,stp,h*.56,'#f07a14');R(x,base-h*.34,stp,h*.34,'#ffc23a');R(x,base-h*.14,stp,h*.14,'#fff3b0')}c.globalAlpha=1}
 function pfloor(y0,vp,ca,cb,seam,seamCol){c.fillStyle=grad(0,y0,0,H_,[[0,ca],[1,cb]]);c.fillRect(0,y0,W_,H_-y0);c.strokeStyle=seamCol;c.lineWidth=.5;c.beginPath();for(let i=-14;i<=14;i++){c.moveTo(vp+i*16,y0);c.lineTo(vp+i*86,H_)}for(let k=1;k<=seam;k++){const y=y0+(H_-y0)*Math.pow(k/seam,1.9);c.moveTo(0,y);c.lineTo(W_,y)}c.stroke()}
 function vign(a){const g=c.createRadialGradient(W_/2,H_/2-10,90,W_/2,H_/2-10,300);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+a+')');c.fillStyle=g;c.fillRect(0,0,W_,H_)}
 function fire(bright){bright=bright==null?1:bright;PAN=Math.sin(t*.12)*6;LIT={shx:0,sy:.42,col:'#ff8a3a',rim:.26*bright+.06,amb:'#3a0c00',aa:.3,vp:240,fan:1};
  c.fillStyle=grad(0,0,0,172,[[0,'#0c0403'],[.5,'#2a0c06'],[1,'#5a1c0a']]);c.fillRect(0,0,W_,172);
  // 後牆:襖繪(金箔已焦)與欄間
  const bx=-PAN*.3;for(let i=-1;i<7;i++){const x=bx+i*76+8;c.fillStyle=grad(x,70,x,168,[[0,'#3a2408'],[.45,'#8a5a14'],[1,'#2a1206']]);c.fillRect(x,70,70,98);R(x,70,70,1,'#c89a3a');R(x,70,1,98,'#1a0c06');R(x+69,70,1,98,'#1a0c06');
   for(let j=0;j<5;j++){const px=x+8+hsh(i*7+j)*52,py=92+hsh(i*3+j*5)*50;c.globalAlpha=.5;R(px,py,10+hsh(j+i)*10,1.5,'#d8b04a');R(px+3,py-3,5,3,'#1a2a14');c.globalAlpha=1}
   c.fillStyle=grad(x,70,x,168,[[0,'rgba(0,0,0,.75)'],[.6,'rgba(0,0,0,.15)'],[1,'rgba(40,8,0,.5)']]);c.fillRect(x,70,70,98);
   R(x,54,70,14,'#1a0c06');for(let k=0;k<11;k++)R(x+3+k*6,56,1,10,'#4a2a10')}
  R(0,48,W_,6,'#140805');R(0,166,W_,6,'#1a0a05');
  // 天花樑(透視)
  c.strokeStyle='#1a0a05';c.lineWidth=3;c.beginPath();for(let i=-5;i<=5;i++){c.moveTo(240+i*46,48);c.lineTo(240+i*150,0)}c.stroke();
  flames(0,W_,172,34*bright,1.3,.85,1);
  pfloor(172,240,'#4a1a0a','#160604',9,'rgba(10,2,0,.55)');
  c.fillStyle=grad(0,172,0,H_,[[0,'rgba(255,140,40,'+.42*bright+')'],[.5,'rgba(255,90,20,'+.1*bright+')'],[1,'rgba(0,0,0,0)']]);c.fillRect(0,172,W_,H_-172);
  // 中景柱(有受光面與落影)
  for(const[px,w]of[[70,12],[168,10],[312,10],[410,12]]){const x=px-PAN*.6;c.fillStyle=grad(x,0,x+w,0,[[0,'#120604'],[.5,'#3a160a'],[.8,'#7a3410'],[1,'#1a0804']]);c.fillRect(x,0,w,184);R(x-2,180,w+4,5,'#0c0403');poly([[x,185],[x+w,185],[x+w+(px-240)*.5,H_],[x+(px-240)*.5-w*1.5,H_]],'rgba(0,0,0,.34)')}
  glow(240,176,214,'rgba(255,120,30,.5)',bright*.8);
  if(Math.random()<.9*bright)ps.push({x:Math.random()*W_,y:176+Math.random()*30,vx:(Math.random()-.5)*26,vy:-30-Math.random()*60,t:2.4,g:-6,col:Math.random()<.5?'#ffd060':'#ff7a2a',gl:1})}
 function fireFg(bright){bright=bright==null?1:bright;// 前景:近柱剪影與大火舌(視差較大)
  for(const[px,w]of[[-14,40],[452,44]]){const x=px-PAN*2.2;c.fillStyle=grad(x,0,x+w,0,[[0,'#050202'],[.7,'#0e0503'],[1,'#3a1406']]);c.fillRect(x,0,w,H_)}
  flames(-10,84,H_-40,58*bright,4.1,.9,2);flames(398,W_+10,H_-40,62*bright,7.7,.9,2);
  c.fillStyle=grad(0,0,0,90,[[0,'rgba(8,4,4,.9)'],[1,'rgba(8,4,4,0)']]);c.fillRect(0,0,W_,90);for(let i=0;i<7;i++){const sx=((i*91+t*(9+i*2))%(W_+160))-80;c.globalAlpha=.16;c.fillStyle='#1a1414';c.beginPath();c.ellipse(sx,34+hsh(i)*26,58,13,0,0,6.283);c.fill()}c.globalAlpha=1;vign(.55)}
 function sky(dawn,cloudLit){c.fillStyle=grad(0,0,0,200,[[0,mixc([8,8,26],[62,104,176],dawn)],[.55,mixc([30,18,44],[236,168,128],dawn)],[1,mixc([84,34,24],[255,224,160],dawn)]]);c.fillRect(0,0,W_,H_);
  if(dawn<.7){c.globalAlpha=1-dawn/.7;for(let i=0;i<90;i++){const tw=.5+.5*Math.sin(t*2+i*1.7);c.globalAlpha=(1-dawn/.7)*(.3+.7*tw*hsh(i));R(hsh(i*3)*W_,hsh(i*5+1)*150,hsh(i)>.85?1:.5,hsh(i)>.85?1:.5,'#f4ecd8')}c.globalAlpha=1}
  if(dawn>0){const sy=206-dawn*72;glow(120,sy,150,'rgba(255,200,120,.55)',dawn);glow(120,sy,60,'rgba(255,240,200,.9)',dawn);c.globalAlpha=dawn;c.fillStyle='#fff6dc';c.beginPath();c.arc(120,sy,15,0,6.283);c.fill();c.globalAlpha=1}
  for(let L=0;L<2;L++)for(let i=0;i<6;i++){const cx=((i*113+L*57+t*(1.5+L))%(W_+200))-100,cy=44+L*38+hsh(i+L*9)*26,w=50+hsh(i*2+L)*50;for(let k=0;k<4;k++){const ww=w*(1-k*.2),yy=cy-k*3;c.globalAlpha=.5;R(cx-ww/2,yy,ww,3,mixc([30,26,48],[250,214,200],dawn));}c.globalAlpha=.22*(cloudLit||0);R(cx-w/2+6,cy+2.4,w-12,.7,'#ff8a4a');c.globalAlpha=1}}
 const mixc=(a,b,u)=>'rgb('+a.map((v,i)=>Math.round(lerp(v,b[i],u))).join(',')+')';
 function hills(dawn,y,amp,seed,ca,cb){c.fillStyle=mixc(ca,cb,dawn);c.beginPath();c.moveTo(0,H_);for(let x=0;x<=W_;x+=4)c.lineTo(x,y-amp*(.5+.5*Math.sin(x*.012+seed))-amp*.3*Math.sin(x*.041+seed*2));c.lineTo(W_,H_);c.fill()}
 function castle(kx,kb,dawn,burn,sc){const wall=mixc([34,28,40],[226,220,204],dawn*.8),roof=mixc([16,14,22],[58,84,78],dawn*.7),dk=mixc([10,8,14],[120,112,100],dawn*.6);
  poly([[kx-78*sc,kb],[kx+78*sc,kb],[kx+62*sc,kb-30*sc],[kx-62*sc,kb-30*sc]],mixc([24,22,30],[120,116,108],dawn*.7));for(let r=0;r<5;r++)for(let i=0;i<14;i++){const yy=kb-4-r*6*sc,xx=kx-70*sc+i*10*sc+(r%2)*5*sc+r*2.6*sc;if(xx<kx+66*sc-r*3*sc)R(xx,yy,8*sc,.6,dk)}
  let w=104*sc,y=kb-30*sc;for(let i=0;i<4;i++){const h=(22-i*2)*sc;R(kx-w/2,y-h,w,h,wall);R(kx-w/2,y-h,w*.18,h,'rgba(0,0,0,.28)');R(kx-w/2,y-5*sc,w,5*sc,dk);for(let j=0;j<(4-i)+1;j++){const wx=kx-w/2+w*(j+.5)/((4-i)+1)-2*sc;R(wx,y-h+5*sc,4*sc,6*sc,burn>0?'rgba(255,'+(150+70*Math.sin(t*9+i*3+j)|0)+',50,'+burn+')':'#1a1622')}
   y-=h;const ov=14*sc;poly([[kx-w/2-ov,y+2*sc],[kx+w/2+ov,y+2*sc],[kx+w/2+ov*.5,y-2*sc],[kx+w*.36,y-9*sc],[kx-w*.36,y-9*sc],[kx-w/2-ov*.5,y-2*sc]],roof);R(kx-w/2-ov,y+1.5*sc,w+ov*2,1,dawn>.4?'#d4a72c':'#3a3040');poly([[kx-9*sc,y-2*sc],[kx+9*sc,y-2*sc],[kx,y-13*sc]],roof);R(kx-1,y-14*sc,2,2,'#d4a72c');
   if(burn>0){flames(kx-w/2,kx+w/2,y+1,(16+i*5)*sc*burn,i*2.1,.9*burn,1);glow(kx,y-4,60*sc,'rgba(255,110,30,.5)',burn*.7)}y-=9*sc;w*=.74}
  // 煙柱
  for(let i=0;i<14;i++){const life=((t*.22+i/14)%1),sx=kx+Math.sin(i*2.1+t*.3)*18*life+life*40,sy2=kb-110*sc-life*150;c.globalAlpha=(1-life)*.34*(burn>0?1:.6);c.fillStyle=dawn>.5?'#6a6468':'#18141c';c.beginPath();c.ellipse(sx,sy2,10+life*34,7+life*18,0,0,6.283);c.fill()}c.globalAlpha=1}
 function outside(dawn,burn){PAN=Math.sin(t*.1)*5;LIT=burn>.4&&dawn<.5?{shx:1.5,sy:.2,col:'#ff8a3a',rim:.22,amb:'#0a0818',aa:.45}:{shx:-1.3,sy:.22,col:'#ffd8a0',rim:.18,amb:mixc([10,8,24],[90,60,50],dawn),aa:.4-dawn*.25};
  sky(dawn,burn);hills(dawn,186,38,1.2,[20,18,36],[150,150,180]);hills(dawn,196,26,4.4,[14,12,24],[96,110,120]);
  castle(336-PAN*.5,188,dawn,burn,1);
  // 護城河與倒影
  c.fillStyle=grad(0,188,0,206,[[0,mixc([10,10,24],[120,150,180],dawn)],[1,mixc([6,6,14],[70,96,120],dawn)]]);c.fillRect(0,188,W_,18);
  if(burn>0)for(let i=0;i<46;i++){const rx=276+hsh(i)*120-PAN*.5+Math.sin(t*3+i)*2,ry=189+hsh(i*3)*16;c.globalAlpha=burn*(.25+.5*hsh(i*7))*(.6+.4*Math.sin(t*5+i));R(rx,ry,5+hsh(i)*10,.5,i%3?'#ff8a2a':'#ffd060')}c.globalAlpha=1;
  if(dawn>.1)for(let i=0;i<24;i++){c.globalAlpha=dawn*.5*(.5+.5*Math.sin(t*4+i));R(96+hsh(i)*50+Math.sin(t*2+i)*2,189+hsh(i*3)*16,6+hsh(i)*8,.5,'#fff0c8')}c.globalAlpha=1;
  // 地面(透視)與石垣邊
  c.fillStyle=grad(0,206,0,H_,[[0,mixc([26,22,30],[112,104,84],dawn)],[1,mixc([8,6,12],[58,54,44],dawn)]]);c.fillRect(0,206,W_,H_-206);R(0,205,W_,1.5,mixc([44,38,52],[160,150,124],dawn));
  c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=.5;c.beginPath();for(let i=-10;i<=10;i++){c.moveTo(240+i*30,206);c.lineTo(240+i*110,H_)}c.stroke();
  for(let i=0;i<60;i++){const gx=hsh(i)*W_,gy=208+hsh(i*5)*12;R(gx,gy,.5,-1.5-hsh(i*2)*2,mixc([30,40,30],[90,120,70],dawn))}
  if(burn>.3)glow(336,150,220,'rgba(255,110,30,.4)',burn*.7)}
 function outsideFg(dawn){// 前景:松枝與石燈籠剪影
  const x0=-PAN*2;c.fillStyle='#07060c';poly([[x0-10,22],[x0+150,22],[x0+120,36],[x0+60,44],[x0-10,58]],'#07060c');for(let i=0;i<16;i++){const bx=x0+hsh(i)*140,by=30+hsh(i*3)*26;c.beginPath();c.ellipse(bx,by,16,5,-.2,0,6.283);c.fill()}
  const lx=438-PAN*2;R(lx,150,14,70,'#07060c');R(lx-6,140,26,12,'#07060c');poly([[lx-10,140],[lx+24,140],[lx+7,126]],'#07060c');R(lx-4,214,22,8,'#07060c');vign(.5)}
 function graves(dawn,n){PAN=Math.sin(t*.1)*4;LIT={shx:-1.5,sy:.18,col:'#ffd8a0',rim:.2,amb:mixc([14,12,30],[80,60,50],dawn),aa:.38-dawn*.2};
  sky(dawn,0);hills(dawn,172,30,2.2,[22,22,40],[150,160,186]);hills(dawn,184,22,5.1,[16,20,26],[104,128,110]);
  c.fillStyle=grad(0,168,0,H_,[[0,mixc([22,30,22],[110,140,84],dawn)],[1,mixc([8,12,8],[52,72,40],dawn)]]);c.beginPath();c.moveTo(0,188);c.quadraticCurveTo(240,158,W_,182);c.lineTo(W_,H_);c.lineTo(0,H_);c.fill();
  // 大樹
  const tx=404-PAN;c.fillStyle=grad(tx,0,tx+10,0,[[0,'#3a2c1c'],[1,'#120c08']]);poly([[tx-2,186],[tx+12,186],[tx+8,90],[tx+2,90]],c.fillStyle);poly([[tx+12,186],[tx+60,198],[tx+90,196],[tx+12,182]],'rgba(0,0,0,.3)');
  for(let i=0;i<26;i++){const a=hsh(i)*6.283,r=hsh(i*3)*34,cx=tx+5+Math.cos(a)*r*1.3,cy=86+Math.sin(a)*r*.7+Math.sin(t*.8+i)*.6;c.fillStyle=i%3===0?mixc([14,26,14],[70,104,50],dawn):mixc([20,36,20],[98,136,64],dawn);c.beginPath();c.ellipse(cx,cy,13,7,0,0,6.283);c.fill()}
  // 墓碑(三排透視:遠小近大,皆有受光面與長影)
  const rows=[[178,.6,15],[194,.8,13],[214,1.05,n-28]];let idx=0;for(const[gy,sc,cnt]of rows){for(let i=0;i<cnt&&idx<n;i++,idx++){const x=40+(i+.5)*(400/Math.max(cnt,13))+(gy===194?12:0)-PAN*sc,w=8*sc,h=15*sc;
    poly([[x,gy],[x+w,gy],[x+w+h*1.5,gy+h*.2],[x+h*1.5,gy+h*.2]],'rgba(0,0,0,.3)');
    R(x-1.5*sc,gy-2*sc,w+3*sc,2*sc,mixc([44,44,52],[150,150,146],dawn));R(x,gy-h,w,h-2*sc,mixc([58,58,68],[176,176,170],dawn));R(x,gy-h,w*.3,h-2*sc,mixc([90,88,96],[232,213,206],dawn));R(x+w*.72,gy-h,w*.28,h-2*sc,'rgba(0,0,0,.25)');R(x-.5*sc,gy-h-1.5*sc,w+sc,1.5*sc,mixc([70,70,80],[196,196,188],dawn));R(x+w*.42,gy-h+3*sc,sc,h*.5,'rgba(0,0,0,.4)')}}
  for(let i=0;i<70;i++){const gx=hsh(i)*W_,gy=186+hsh(i*5)*40;R(gx,gy,.5,-2-hsh(i*2)*3,mixc([34,50,30],[120,156,80],dawn))}
  if(dawn<.5&&Math.random()<.2)ps.push({x:Math.random()*W_,y:-4,vx:-10,vy:16+Math.random()*10,t:12,g:0,col:'#c8782a'})}
 function gravesFg(){const x0=-PAN*2.4;for(let i=0;i<34;i++){const gx=x0+i*15+hsh(i)*8,h=14+hsh(i*3)*16;poly([[gx,226],[gx+2,226],[gx+1+Math.sin(t*1.5+i)*2,226-h]],'#06080a')}vign(.5)}
 function road(dawn,rain,sak){PAN=Math.sin(t*.1)*4;LIT={shx:-1.3,sy:.2,col:'#ffe0b0',rim:.2,amb:mixc([12,12,26],[90,70,60],dawn),aa:.4-dawn*.24};
  sky(dawn,0);hills(dawn,160,40,.6,[22,22,40],[140,156,196]);hills(dawn,172,26,3.3,[16,20,28],[100,130,120]);
  c.fillStyle=grad(0,170,0,H_,[[0,mixc([20,28,22],[124,150,84],dawn)],[1,mixc([8,12,10],[60,84,44],dawn)]]);c.fillRect(0,170,W_,H_-170);
  c.strokeStyle=mixc([14,20,16],[96,124,64],dawn);c.lineWidth=.5;c.beginPath();for(let k=1;k<9;k++){const y=170+50*Math.pow(k/8,1.8);c.moveTo(0,y);c.lineTo(W_,y)}c.stroke();
  poly([[228,170],[252,170],[400,H_],[80,H_]],mixc([40,36,34],[196,176,130],dawn));poly([[236,170],[240,170],[262,H_],[214,H_]],mixc([30,28,28],[170,150,110],dawn));
  // 行道樹(遠小近大)
  for(const[sd,d]of[[-1,.12],[1,.16],[-1,.3],[1,.36],[-1,.58],[1,.66]]){const y=170+56*d,x=240+sd*(26+d*250)-PAN*(.5+d*2),sc=.35+d*1.5,h=58*sc;poly([[x,y],[x+h*1.4,y+h*.16],[x+h*1.4+10*sc,y+h*.2],[x+3*sc,y+2]],'rgba(0,0,0,.28)');
   c.fillStyle=grad(x-2*sc,0,x+3*sc,0,[[0,'#4a3626'],[1,'#140e0a']]);c.fillRect(x-2*sc,y-h*.6,4*sc,h*.6);
   for(let i=0;i<12;i++){const a=hsh(i+d*50)*6.283,r=hsh(i*3+d*9)*16*sc;c.fillStyle=sak?(i%3?mixc([70,40,60],[255,190,208],dawn):mixc([90,60,80],[255,213,234],dawn)):(i%3?mixc([14,26,16],[60,104,56],dawn):mixc([20,36,22],[88,136,70],dawn));c.beginPath();c.ellipse(x+Math.cos(a)*r*1.2,y-h*.72+Math.sin(a)*r*.7,10*sc,6*sc,0,0,6.283);c.fill()}}
  if(rain){c.fillStyle='rgba(60,66,90,.28)';c.fillRect(0,0,W_,H_);for(let L=0;L<3;L++){c.globalAlpha=.16+L*.14;c.fillStyle='#aab0c8';for(let i=0;i<90;i++){const x=(hsh(i+L*40)*W_+t*(50+L*30))%W_,y=(hsh(i*3+L)*H_+t*(380+L*160))%H_;c.fillRect(x,y,.5+L*.25,6+L*5)}}c.globalAlpha=1;
   for(let i=0;i<10;i++){const ph=(t*.9+hsh(i))%1,px=120+hsh(i*3)*240,py=186+hsh(i*7)*34;c.globalAlpha=(1-ph)*.5;c.strokeStyle='#c8d0e8';c.lineWidth=.5;c.beginPath();c.ellipse(px,py,ph*9,ph*2.5,0,0,6.283);c.stroke()}c.globalAlpha=1;c.fillStyle=grad(0,150,0,200,[[0,'rgba(140,150,170,0)'],[1,'rgba(140,150,170,.22)']]);c.fillRect(0,150,W_,50)}
  if(sak&&Math.random()<.7)ps.push({x:W_+4,y:Math.random()*200,vx:-40-Math.random()*30,vy:10+Math.random()*14,t:9,g:0,col:Math.random()<.6?'#ffb8c8':'#fff0f4'})}
 function roadFg(sak){const x0=-PAN*2.6;if(sak){poly([[x0+300,22],[W_+20,22],[W_+20,70],[x0+420,52],[x0+350,40]],'#1a0c10');for(let i=0;i<40;i++){const bx=x0+320+hsh(i)*170,by=26+hsh(i*3)*40;c.fillStyle=i%2?'#ffc0d0':'#ff9ab8';c.beginPath();c.ellipse(bx,by,7,4,0,0,6.283);c.fill()}}
  for(let i=0;i<30;i++){const gx=x0+i*17+hsh(i)*8,h=10+hsh(i*3)*14;poly([[gx,226],[gx+2,226],[gx+1+Math.sin(t*1.5+i)*2,226-h]],'#070a08')}vign(.45)}
 function fest(sepia,yr){PAN=Math.sin(t*.12)*5;SEP=sepia;LIT={shx:0,sy:.14,col:'#ffb060',rim:.24,amb:'#1a0c14',aa:.28};
  c.fillStyle=grad(0,0,0,170,[[0,'#06050e'],[1,'#1c1226']]);c.fillRect(0,0,W_,H_);for(let i=0;i<50;i++)R(hsh(i*3)*W_,hsh(i*5)*70,.5,.5,'#c8c0d8');
  // 遠景:街道深處的燈與人影
  for(let i=0;i<16;i++){const x=20+i*30-PAN*.3;glow(x,128+hsh(i)*10,10,'rgba(255,170,80,.6)',.7);R(x-1,126+hsh(i)*10,2,3,'#ffd890')}
  for(let i=0;i<22;i++){const x=hsh(i*7)*W_-PAN*.4+Math.sin(t*.4+i)*4;c.globalAlpha=.55;R(x,150,4,12,'#0c0812');R(x+.5,146,3,4,'#0c0812');c.globalAlpha=1}
  pfloor(162,240,'#3c3028','#120e0c',8,'rgba(0,0,0,.35)');
  // 屋台(有屋頂厚度、暖簾、落影、內部燈光)
  for(const[x0,col]of[[14,'#c8382e'],[352,'#2a4a8a']]){const x=x0-PAN;poly([[x+4,196],[x+120,196],[x+138,214],[x-14,214]],'rgba(0,0,0,.4)');R(x+6,112,4,84,'#2a1a10');R(x+104,112,4,84,'#2a1a10');c.fillStyle=grad(0,120,0,196,[[0,'#6a4426'],[1,'#2a180c']]);c.fillRect(x+8,150,98,46);R(x+8,150,98,2,'#8a6238');
   c.fillStyle=grad(0,118,0,150,[[0,'#ffd08a'],[1,'#b8702a']]);c.fillRect(x+10,120,94,30);for(let j=0;j<6;j++){R(x+16+j*15,134,8,8,['#e84a3a','#f4f0e8','#ffd34d','#7ac86a','#e88ab0','#8ab8f0'][j]);R(x+16+j*15,142,8,1,'rgba(0,0,0,.3)')}
   poly([[x-6,112],[x+120,112],[x+112,98],[x+2,98]],col);for(let j=0;j<6;j++)poly([[x-6+j*21,112],[x+4.5+j*21,112],[x+11.3+j*18.4,98],[x+2+j*18.4,98]],'#f0e8dc');R(x-6,112,126,2,'rgba(0,0,0,.35)');for(let j=0;j<5;j++)R(x+10+j*19,114,16,9,j%2?col:'#1a2a5a');
   glow(x+58,136,70,'rgba(255,170,70,.5)',.8)}
  // 提燈串(近大遠小)
  for(const[yy,sc,n,ph]of[[70,.6,26,0],[44,1,17,.5]]){c.strokeStyle='#2a1a14';c.lineWidth=.5;c.beginPath();for(let i=0;i<=n;i++){const x=i*(W_+40)/n-20-PAN*sc,y=yy+Math.sin(i*.9+ph)*5*sc;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
   for(let i=0;i<=n;i++){const x=i*(W_+40)/n-20-PAN*sc,y=yy+Math.sin(i*.9+ph)*5*sc+Math.sin(t*1.4+i)*.6,col=i%2?'#e83a2a':'#f4c040';glow(x,y+7*sc,16*sc,i%2?'rgba(255,90,50,.55)':'rgba(255,200,90,.55)',.8);c.fillStyle=col;c.beginPath();c.ellipse(x,y+7*sc,4.2*sc,5.6*sc,0,0,6.283);c.fill();R(x-2.5*sc,y+1.5*sc,5*sc,1.2*sc,'#1a1014');R(x-2.5*sc,y+11.5*sc,5*sc,1.2*sc,'#1a1014');c.globalAlpha=.5;R(x-2.5*sc,y+4*sc,1.2*sc,6*sc,'#fff4c8');c.globalAlpha=1}}
  // 金魚盆(水面高光、木桶厚度)
  const tx=232-PAN;c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(tx+6,205,50,8,0,0,6.283);c.fill();c.fillStyle='#4a321e';c.beginPath();c.ellipse(tx,199,46,11,0,0,6.283);c.fill();R(tx-46,193,92,6,'#4a321e');c.fillStyle='#6a4a2c';c.beginPath();c.ellipse(tx,193,46,11,0,0,6.283);c.fill();c.fillStyle=grad(tx-40,0,tx+40,0,[[0,'#2a5a78'],[.5,'#5aa0c0'],[1,'#2a5a78']]);c.beginPath();c.ellipse(tx,193,41,8.5,0,0,6.283);c.fill();
  for(let i=0;i<7;i++){const a=t*(.6+i*.17)+i*1.3,fx=tx+Math.cos(a)*(14+i*3.4),fy=193+Math.sin(a)*(2+i*.8),d=Math.cos(a)>0?1:-1;R(fx,fy,3.5,1.5,i%3?'#ff6a2a':'#fff0e0');R(fx-d*2,fy-.5,1.5,2.5,i%3?'#ff8a4a':'#ffd0c0')}
  c.globalAlpha=.5;for(let i=0;i<5;i++)R(tx-28+i*13+Math.sin(t*2+i)*3,189+i%2*5,7,.5,'#d8f4ff');c.globalAlpha=1;
  for(let i=0;i<5;i++)glow(40+i*100-PAN,214,60,'rgba(255,150,60,.3)',.6)}
 function festFg(yr){const x0=-PAN*2.6;if(yr)for(let i=0;i<2;i++){const x=((i*330+t*(14+i*5)+x0)%(W_+140))-70,h=96+hsh(i)*26;c.globalAlpha=.86;c.fillStyle='#050308';c.beginPath();c.ellipse(x,232-h,13,14,0,0,6.283);c.fill();poly([[x-20,230],[x+20,230],[x+15,232-h+12],[x-15,232-h+12]],'#050308');c.globalAlpha=1}vign(.6)}
 const hero={who:'h',robe:'#3a3a52',trim:'#c8c8e0',sash:'#8a2a30'},bro={who:'b',robe:'#e8e0d0',trim:'#8a2a2a',sash:'#17141f',hak:'#3a2a2a'},kidA={who:'ka',robe:'#2a4a8a',trim:'#f4f0e8',s:1.2},kidB={who:'kb',robe:'#a8352a',trim:'#f4f0e8',s:1.02};
 const O=(...a)=>Object.assign({},...a);
 const S=[];const sc=(d,draw,caps,title)=>{const src=draw.toString(),fg=/\bfire\(/.test(src)?()=>fireFg(LIT.rim*3):/\boutside\(/.test(src)?()=>outsideFg():/\bgraves\(/.test(src)?()=>gravesFg():/\broad\(/.test(src)?()=>roadFg(/road\(1,0,1\)/.test(src)):/\bfest\(/.test(src)?()=>festFg(/fest\(0,1\)/.test(src)):()=>vign(.4);S.push({d,draw,caps:caps||[],title,fg})};
 const card=(who,txt,dawn)=>sc(6.4,()=>{if(dawn){sky(.55,0);hills(.55,196,30,2,[20,20,30],[60,70,90]);c.fillStyle='rgba(6,4,10,.62)';c.fillRect(0,0,W_,H_)}else{c.fillStyle=grad(0,0,0,H_,[[0,'#0a070e'],[1,'#1c0c08']]);c.fillRect(0,0,W_,H_);flames(0,W_,H_-36,26,2.2,.35,2);if(Math.random()<.3)ps.push({x:Math.random()*W_,y:H_,vx:0,vy:-20,t:4,g:0,col:'#7a3a1a'})}
  const a=Math.min(1,lt*1.5,(6.4-lt)*1.5);c.globalAlpha=a;c.textAlign='center';c.fillStyle='#d4a72c';c.font='13px "DotGothic16","Noto Sans TC",sans-serif';c.fillText('— '+who+' —',W_/2,92);c.fillStyle='#e8dcc0';c.font='13px "DotGothic16","Noto Sans TC",sans-serif';wrap(txt,24).forEach((l,i)=>c.fillText(l,W_/2,124+i*22));c.globalAlpha=1},[]);
 function wrap(s,n){const out=[];let cur='';const PU='，,。、」』…!?！？)）';for(const ch of s){if(cur.length>=n&&PU.indexOf(ch)<0){out.push(cur);cur=''}cur+=ch}if(cur)out.push(cur);return out}
 // ---------- A 復仇 ----------
 if(k==='A'){
  sc(17.2,()=>{fire();const hx=lt<5?lerp(120,150,sm(0,3,lt)):lt<5.3?lerp(150,345,(lt-5)/.3):345,fall=sm(6.2,7.8,lt);
   fig(300,214,O(bro,{dir:-1,kneel:lt<5.3,lie:-fall}));fig(hx,214,O(hero,{dir:1,sword:1,sa:lt<5?-.9:lt<5.8?.5:-.2,walk:lt<3}));
   once('s',5.05,()=>{snd('slash');snd('crit');emit(300,190,'#c8182a',40,120,160,1.6)});once('s2',5.5,()=>{snd('bloodBig');snd('heavy')});if(lt>5&&lt<5.35){R(150,186,200,3,'#fff');c.fillStyle='rgba(255,255,255,'+(1-(lt-5)/.35)+')';c.fillRect(0,0,W_,H_)}
   if(lt>6&&Math.random()<.25)ps.push({x:280+Math.random()*40,y:200+Math.random()*10,vx:(Math.random()-.5)*14,vy:4,t:3,g:2,col:'#8a101a'})},
   [['你握緊了父親的刀。',2.4],['火光裡,兄長沒有閃避。他甚至閉上了眼睛。',2.8],['宗信','……很好。這一刀,比師父那一夜還快。',3.4],['宗信','別哭。你是第三十九位……神原家最後的人,不在敵人面前哭。',4],['宗信','……可我不是敵人啊。對吧,弟弟。',3.6]]);
  sc(10,()=>{outside(0,1);const hx=lerp(300,170,sm(0,10,lt));fig(hx,215,O(hero,{dir:-1,sword:2,walk:1}));c.save();c.translate(hx+4,184);c.rotate(-1.45);fig(0,0,O(bro,{dir:-1,s:1.5}));c.restore();if(Math.random()<.4)ps.push({x:Math.random()*W_,y:-4,vx:-8,vy:22+Math.random()*10,t:9,g:0,col:'#8a8490'});once('w',.2,()=>snd('wind'))},
   [['你背著他走下四層樓梯。',3],['走出城門的時候,他已經不重了。',3.2],['天亮之前,天守閣塌了。',3]]);
  sc(15.5,()=>{graves(.15,38);const gx=60+11*26+16,gy=208;R(gx-8,gy-30,16,6,'#3a2a1a');fig(gx-26,213,O(hero,{dir:1,kneel:1}));if(lt>9)c.save(),R(gx-2,gy-2,10,2,'#e8f0ff'),c.restore()},
   [['你在神原家的墓旁,把第三十八口棺材埋了下去。',3.6],['三十九口人,如今三十八塊碑。',3.2],['十四年前那口空棺,這一次,終於不再是空的。',3.8],['你把父親的斷刀,留在了碑前。',3],['第三十九位活了下來。……可是除了你,已經沒有人會數到這個數字了。',4]]);
  card('神代源十郎','他沒有問你天守閣裡發生了什麼。只是從那天起,他每天都去墓前掃兩次——掃完老爺的,再掃長公子的。');
  card('本多忠朝',HON==='bear'?'「那些因你而死的人,誰替他們復仇?」你終於懂了。沒有人。所以總有一天,會有一個孩子帶著短刀來找你。你會等他。':HON==='cold'?'你曾說,那是他們的命。如今你明白了——兄長的命,也只是「他的命」。這句話,你再也說不出口。':'你仍然答不出本多的問題。只是從那天起,你每殺一個人,都會記住他的臉。');
  card('伊達政宗',DATE==='join'?'你成了伊達家最鋒利的一把刀。戰場上的人說,那個神原家的武士從不吶喊,也從不回頭。':'你拒絕了所有的招攬。有人在西國見過你,說你像一把沒有鞘的刀——碰到什麼,就割傷什麼。');
  card('千姬','大坂城重建了天守閣。千姬站在新的最上層,望著城下的燈火:「這座城裡,沒有清白的人。」她停了一下,「——現在,連那孩子也是了。」');
  sc(13,()=>{road(0,1);fig(lerp(240,200,sm(0,13,lt)),213,O(hero,{dir:-1,walk:1,sword:2,s:1.2}))},[['你一個人走在雨裡。',3],['仇,報完了。',3],['剩下的,只有刀。',3.4]],['結局 A','復 仇','仇恨在你這裡結束——也在你這裡,開始。'])}
 // ---------- B 放下 ----------
 else if(k==='B'){
  sc(20,()=>{fire();const dr=sm(3,3.6,lt),bx=lt<15.6?300:lerp(300,470,sm(15.6,20,lt));fig(bx,214,O(bro,{dir:lt>15.6?1:-1,kneel:lt<14.8,walk:lt>15.6,a:1-sm(16.5,20,lt)}));fig(150,214,O(hero,{dir:1,sword:lt<3?1:0,sa:-.9}));
   if(lt>=3){c.save();c.translate(172,lerp(190,212,dr*dr));c.rotate(lerp(-.9,0,dr));R(0,-1,26,2,'#e8f0ff');R(-5,-1,5,2,'#3a2a1a');c.restore()}
   once('d',3.6,()=>{snd('hit');snd('chime');emit(180,212,'#fff0a0',16,70,120,.6)});once('f',15.6,()=>snd('fire'))},
   [['你舉起刀。',2.2],['——然後,鬆開了手。',2.6],['宗信','……為什麼?我殺了那麼多人。',3.2],['你','所以你得活著。',2.6],['你','死太輕了。你得記住他們每一個——就像我記住了我們家死去的三十七個。',4.6],['你','你是第三十八位。……別讓我變成最後一個。',3.4],['宗信','……你說話的樣子,跟父親一模一樣。',3.6]]);
  sc(8,()=>{outside(.25,.8);fig(150,215,O(hero,{dir:1,hold:'#3a2a1a'}))},[['濃煙散去的時候,沒有人找到宗信的屍體。',3.6],['也沒有人看見他離開。',3.2]]);
  sc(16.5,()=>{fest(0,1);const mx=lt<12?250:lerp(250,470,sm(12,16.5,lt));fig(mx,214,O(bro,{dir:lt<12?-1:1,mask:1,walk:lt>12,a:1-sm(13.5,16.5,lt)}));if(lt>8)fig(214,214,O(kidB,{dir:1,hold:lt>10.5?'#ff7a2a':null}));fig(60,215,O(hero,{dir:1,s:1.3}));once('p',.5,()=>snd('pop'))},
   [['第二年夏天,大坂城又辦了祭典。',3.2],['撈金魚的攤子前,有個戴著裂開狐面的男人,站了很久。',4],['他撈了十次,只撈到一條。',3.2],['他把那條金魚,交給了旁邊一個哭著的孩子——',3.6],['然後消失在人群裡。你沒有追上去。',2.6]]);
  card('神代源十郎','每年忌日,神原家的墓前都會多一束彼岸花。源十郎問過你,你只是搖頭——那不是你放的。');
  card('本多忠朝',HON==='bear'?'你背起了他們,也替兄長背起了他的。本多說過,那份重量會讓刀更穩。他沒說的是——會讓人走得很慢。':HON==='cold'?'你曾說,那是他們的命。可那一夜你放下了刀。原來你自己,也不相信那句話。':'你仍然不知道答案。但你知道了另一件事:不殺,也是一種回答。');
  card('伊達政宗',DATE==='join'?'你替伊達家做事,卻從沒殺過一個不必殺的人。政宗笑你是「天下最沒用的刀」,卻一直把你留在身邊。':'你留在大坂,在宮本的道場教孩子們揮木刀。第一課永遠是:收刀。');
  card('神原玄齋','師父仍住在沼澤深處的廢神社。他說,他在等一個人來喝茶。你知道他等的不是你。');
  sc(12,()=>{road(.6,0);fig(lerp(250,215,sm(0,12,lt)),213,O(hero,{dir:-1,walk:1,s:1.2}))},[['你沒有原諒他。',3],['你只是,不再讓仇恨替你握刀——第三十九位,選擇不讓這個數字再少一個。',3.6]],['結局 B','放 下','兄弟二人的命運,仍然懸在某處——像一條還沒撈起的金魚。'])}
 // ---------- 真結局 ----------
 else{
  sc(21,()=>{fire(1-sm(2,18,lt)*.55);const wisp=1-sm(1,8,lt);R(218,211,24,2,'#4a2a5a');R(232,211,10,2,'#2a1a30');if(wisp>0&&Math.random()<wisp)ps.push({x:225+Math.random()*12,y:208,vx:(Math.random()-.5)*16,vy:-40-Math.random()*40,t:2.2,g:-6,col:Math.random()<.5?'#6a2a9a':'#2a0a3a'});
   const hx=lt<15.5?150:lerp(150,262,sm(15.5,19,lt));fig(300,214,O(bro,{dir:-1,kneel:1}));fig(hx,214,O(hero,{dir:1,walk:lt>15.5&&lt<19,arm:lt>19?sm(19,19.8,lt):0}));
   once('b',12.4,()=>{snd('chime');lateDo(.5,()=>snd('chime'));emit(150,186,'#fff0a0',24,50,-10,1.6)});if(lt>12.4&&lt<15)for(let i=0;i<3;i++){const a=t*2+i*2.1;R(150+Math.cos(a)*18,186+Math.sin(a)*8,2,2,'#fff0a0')}},
   [['碎裂的妖刀,終於不再嘶吼。',3],['十四年的怨念化成黑煙,從屋頂的破洞散了出去。',3.8],['宗信','……原來一直在哭的,是這把刀。',3.2],['宗信','不——是我。我只是讓它替我哭。',3.4],['這時,你懷裡那只無舌之鈴,十四年來第一次,響了。',4],['你','哥。第三十八口棺材,用不著了。……回家吧。',3.6]]);
  sc(10,()=>{fire(.4);fig(300,214,O(bro,{dir:-1,kneel:lt<6.8,arm:lt>4&&lt<7?sm(4,5.6,lt):0}));fig(262,214,O(hero,{dir:1,arm:lt<7?1:0}));once('h',6.4,()=>{snd('holy');emit(282,192,'#fff0a0',40,90,-10,1.6)});if(lt>6.4&&lt<7.6){c.fillStyle='rgba(255,240,180,'+(1-(lt-6.4)/1.2)*.7+')';c.fillRect(0,0,W_,H_)}},
   [['宗信看著那隻手,很久、很久。',3.4],['——終於,握住了它。',3.2],['他的手很冷。但沒有在發抖。',3]]);
  sc(17,()=>{fest(1,0);fig(206,214,O(kidA,{dir:1,arm:lt>7.5&&lt<11?1:0}));fig(258,214,O(kidB,{dir:-1,hold:lt>9?'#ff7a2a':null}));if(lt<7.5&&(lt*2|0)%3===0)R(222+Math.random()*10,194,3,2,sep('#f4f0e8'));once('p',8.6,()=>snd('pop'))},
   [['(十四年前的夏天)',2.6],['哥哥撈了十次,才撈到一條金魚。',3.4],['哥哥','給你。',2.2],['哥哥','另一條……明年再撈給你。',3.4],['——那個「明年」,晚了十四年。',4]]);
  sc(12,()=>{outside(sm(0,12,lt)*.7,1-sm(0,12,lt)*.7);const px=lerp(330,200,sm(0,12,lt));fig(px,215,O(bro,{dir:-1,walk:1}));fig(px-26,215,O(hero,{dir:-1,walk:1,sword:2}));once('w',.2,()=>snd('wind'))},
   [['第三十八位與第三十九位,背著燃燒的天守閣,走出了大坂城。',3.8],['身後的火光,漸漸被晨光蓋過。',3.4],['誰都沒有回頭。',3]]);
  sc(17,()=>{graves(.8,37);const gx=60+6*26,pour=sm(6,9,lt);fig(gx-30,214,O(hero,{dir:1,kneel:1,hold:'#e8dcc0'}));fig(gx+40,214,O(bro,{dir:-1,kneel:1}));if(lt>6&&lt<11&&Math.random()<.7)ps.push({x:gx-8,y:206,vx:6,vy:20,t:.8,g:60,col:'#e8f0ff'})},
   [['神原家的墓前,你打開了那壺未開封的酒。',3.6],['封泥上的字,是你七歲時寫的——「待兄弟重逢之日」。',4.2],['宗信','……酒早就壞了吧。',2.8],['你','壞了也要喝。',2.8],['三十七塊碑,一口空棺,靜靜地聽著。',3],['宗信把那口空了十四年的棺材,親手燒成了灰。',3.4]]);
  card('神代源十郎','看見兄弟二人一起走進城門的那天,老人哭得像個孩子。他說,老爺用命換來的,終於一個不少地回來了。',1);
  card('神原玄齋','師父在廢神社前擺了三只茶碗。兩只給你們兄弟——第三只,是給父親的。',1);
  card('神原宗信','他走遍了戴著面具時去過的每一個地方,替死在他刀下的人立碑。'+(HON==='bear'?'本多的問題,他用餘生回答。':'有人問他為什麼,他說:總得有人記得。'),1);
  card('伊達政宗',DATE==='join'?'政宗聽說了這件事,派人送來一句話:「兩把刀,比一把好。伊達家的門,永遠開著。」':'政宗聽說了這件事,大笑三聲:「可惜!兩把好刀,都不肯姓伊達。」',1);
  if(YUKI)card('雪音','雪音背著霜牙離開大坂。臨走前她說:「你的刀,現在有春天的味道了。」',1);
  card('千姬','重建的天守閣最上層,點著一盞燈。千姬說,那是為所有沒能回家的人點的——也為那些終於回家的人。',1);
  sc(15,()=>{road(1,0,1);const px=lerp(250,205,sm(0,15,lt));fig(px+14,213,O(bro,{dir:-1,walk:1,s:1.2}));fig(px-10,213,O(hero,{dir:-1,walk:1,s:1.2}));once('f',8,()=>snd('fanfare'))},
   [['大坂的夏天,又到了。',3],['城下的祭典,今年也會有撈金魚的攤子。',3.6],['這一次,換你撈給他。',3.6]],['真 結 局','夜 明 け','卅九殘刃 —— 完'])}
 for(const s of S){let tt=.6;s.cap=s.caps.map(q=>{const o=q.length===3?{who:q[0],tx:q[1],a:tt,b:tt+q[2]}:{who:'',tx:q[0],a:tt,b:tt+q[1]};tt=o.b;return o})}
 const TOT=S.reduce((a,s)=>a+s.d,0);
 function step(now){if(dead)return;const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;lt+=dt;let s=S[si];if(lt>=s.d){si++;lt=0;ps.length=0;if(si>=S.length){fin();return}s=S[si]}c.setTransform(SS,0,0,SS,0,0);c.globalAlpha=1;SEP=0;
  s.draw();
  for(let i=ps.length-1;i>=0;i--){const p=ps[i];p.t-=dt;if(p.t<=0){ps.splice(i,1);continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.gl){c.globalAlpha=.25;R(p.x-1,p.y-1,3,3,p.col);c.globalAlpha=1}R(p.x,p.y,1.2,1.2,p.col)}
  if(s.fg)s.fg();if(SEP){c.save();c.globalCompositeOperation='color';c.fillStyle='#a8844e';c.fillRect(0,0,W_,H_);c.restore();c.fillStyle='rgba(40,24,8,.18)';c.fillRect(0,0,W_,H_);for(let i=0;i<40;i++){c.globalAlpha=.06;R(Math.random()*W_,Math.random()*H_,.5,2+Math.random()*10,'#fff')}c.globalAlpha=1}
  R(0,0,W_,22,'#000');R(0,H_-50,W_,50,'#000');c.textAlign='center';
  for(const q of s.cap)if(lt>=q.a&&lt<q.b){const al=Math.min(1,(lt-q.a)*2.5,(q.b-lt)*2.5);c.globalAlpha=al;const L=wrap(q.tx,30);let y=H_-(L.length>1?30:22);if(q.who){c.fillStyle='#d4a72c';c.font='11px "DotGothic16","Noto Sans TC",sans-serif';c.fillText(q.who,W_/2,H_-40);y+=4}c.fillStyle=q.who?'#fff6d0':'#cfc4aa';c.font='13px "DotGothic16","Noto Sans TC",sans-serif';L.forEach((l,i)=>c.fillText(l,W_/2,y+i*16))}c.globalAlpha=1;
  if(s.title){const ta=sm(s.d-5.5,s.d-4,lt);if(ta>0){c.globalAlpha=ta;c.fillStyle='#000b';c.fillRect(W_/2-120,56,240,92);c.fillStyle='#d4a72c';c.font='12px "DotGothic16","Noto Sans TC",sans-serif';c.fillText(s.title[0],W_/2,78);c.font='26px "DotGothic16","Noto Sans TC",sans-serif';c.fillStyle='#fff6d0';c.fillText(s.title[1],W_/2,110);c.font='11px "DotGothic16","Noto Sans TC",sans-serif';c.fillStyle='#cfc4aa';c.fillText(s.title[2],W_/2,134);c.globalAlpha=1}}
  const fo=lt<.6?1-lt/.6:lt>s.d-.6?(lt-(s.d-.6))/.6:0;if(fo>0){c.fillStyle='rgba(0,0,0,'+Math.min(1,fo)+')';c.fillRect(0,0,W_,H_)}
  requestAnimationFrame(step)}
 function fin(){if(dead)return;dead=1;cv.remove();sk.remove();done&&done()}gs.endBgm=k==='C'?'dawn':'elegy';sk.onclick=fin;snd('boom');window.__endS=S.map(s=>s.d);requestAnimationFrame(step)}

function startTrue(){$('end').style.display='none';gs.mode='play';me.trueF=1;me.flags.tenT=0;me.hp=me.mhp;
 playCut([{tint:'fire'},{say:['神原宗信','最後的武士','(他的手快要碰到你的時候——地上碎裂的妖刀發出了尖嘯。)','……不對。它不肯放我走。','弟弟,退後!這十四年的怨念,全在這把刀裡——']},{title:'真・最終戰',sub:'妖刀之怨念',t:2.8},{tint:''},{back:1}]);
 const iv=setInterval(()=>{if(CUT.on)return;clearInterval(iv);if(me.sc!=='ten'||me.trueF!==1)return;for(const e of enemies.slice())if(e.sc==='ten')removeEnemy(e);const e=spawnBoss8();e.tru=1;e.hp*=1.6;if(e.mhp)e.mhp*=1.6;TB.cool=0;shake(12);gs.flash=.5;snd('roar');toast('真・最終戰:妖刀之怨念',true)},300)}
function finishEnd(k){if(k==='C'&&isHost&&me.sc==='ten'&&me.trueF!==1){startTrue();return}$('end').style.display='none';playEndAnim(k,()=>finishEnd2(k))}

function finishEnd2(k){$('end').style.display='flex';gs.mode='end';me.trueF=0;me.end=k;const box=$('endTx');box.innerHTML='';const p=document.createElement('p');
 p.textContent=k==='A'?'【結局 A・復仇】你親手斬下了兄長,把第三十八口棺材埋進了神原家的墓。仇報完了,你卻再也沒有可以回去的地方。——仇恨在你這裡結束,也在你這裡開始。':k==='B'?'【結局 B・放下】你沒有殺他,也沒有原諒他。宗信消失在火裡,第二年的祭典上,有個戴狐面的男人把一條金魚交給了哭泣的孩子。你只是,不再讓仇恨替你握刀。':'【真結局・夜明け】妖刀的怨念散去,無舌之鈴第一次響起。第三十八位與第三十九位走出燃燒的大坂城,在父親墓前喝下那壺遲了十四年的酒。今年的祭典,換你撈金魚給他。';
 box.appendChild(p);$('endBtn').style.display='inline-block';$('endBtn').onclick=()=>{gs.endBgm=null;$('end').style.display='none';gs.mode='play';me.q=Math.max(me.q,17);addGold(k==='C'?3000:1500);gain(1500,true);toast('主線完結:'+(k==='A'?'復仇結局':k==='B'?'和平結局':'真結局'),true);updQuest();dirty()}}

/* ================= 連線 ================= */
function genCode(){const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<6;i++)s+=a[Math.floor(Math.random()*a.length)];return s}
async function connect(code,create){try{const rm=window.claude&&window.claude.use?await window.claude.use('room'):null;if(!rm)return false;
 nr=await rm.join('rpg-'+code.toLowerCase());netCode=code;isHost=!!create;joinT=performance.now();
 for(const tp of['st','hit','kill','slam','fx'])nr.on(tp,m=>{const d=m.data;if(tp==='fx'&&d&&d.tr){tradeRx(d,m,'nr');return}if(tp==='fx'&&d&&d._t){if(NHX.includes(d._t)&&!(m.isMe&&m.sameTab))NH[d._t](d.d,m);return}NH[tp](d,m)});return true}catch(e){nr=null;return false}}
function netStep(dt){if(!nr)return;
 const ps=nr.peers().filter(p=>p.kind==='viewer'),mp=ps.find(p=>p.isMe&&p.sameTab),seen=new Set();
 for(const p of ps){if(p.isMe&&p.sameTab)continue;const pr=p.presence;if(!pr||typeof pr.x!=='number')continue;seen.add(p.peer);
  let r=remotes.get(p.peer);if(!r){r={x:pr.x,y:pr.y,wk:0};remotes.set(p.peer,r)}
  r.tx=pr.x;r.ty=pr.y;r.n=String(pr.n||'旅人').slice(0,10);r.c=pr.c;r.hp=pr.hp;r.m=pr.m;r.f=pr.f||1;r.dead=!!pr.d;r.h=pr.h;r.sc=pr.s||'w';r.w=pr.w|0;r.mt=pr.mt||'';r.lv=pr.l||1;r.hd=pr.g||'';r.atk=pr.at||0;r.am=pr.am||.3;r.aim=pr.ai}
 for(const k of[...remotes.keys()])if(!seen.has(k))remotes.delete(k);
 for(const r of remotes.values()){const dx=r.tx-r.x,dy=r.ty-r.y;r.mv=Math.hypot(dx,dy)>1.5;r.x+=dx*Math.min(1,dt*12);r.y+=dy*Math.min(1,dt*12);if(r.mv)r.wk+=dt*10}
 if(mp){const hs=ps.filter(p=>p.presence&&p.presence.h===1);
  if(isHost){if(hs.some(p=>!(p.isMe&&p.sameTab)&&p.peer<mp.peer))isHost=false}
  else if(hs.length===0&&performance.now()-joinT>2500&&ps.every(p=>p.peer>=mp.peer)){isHost=true;for(const e of enemies)nextId=Math.max(nextId,e.id+1);toast('你成為世界主持者');if(!enemies.length)seedWorld()}}
 presT-=dt;if(presT<=0){presT=.07;nr.presence({x:me.x|0,y:me.y|0,n:me.name,c:me.cls,hp:Math.ceil(me.hp),m:me.mhp,f:me.face,d:me.dead?1:0,h:isHost?1:0,s:me.sc,w:me.eq.w|0,mt:me.riding?me.eq.m:'',l:me.lv,g:me.eq.h||'',at:me.atkT>0?+me.atkT.toFixed(2):0,am:me.atkM||.3,ai:me.atkT>0&&me.aim!==undefined?+me.aim.toFixed(2):undefined}).catch(()=>{})}
 hitT-=dt;if(hitT<=0&&hitBuf.length){hitT=.1;send('hit',{h:hitBuf.splice(0,40)})}
 $('peerN').textContent=ps.length+' 人'}

/* ================= 帳號 / 存檔 ================= */
async function sha(s){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const c of s)h=((h*33)^c.charCodeAt(0))>>>0;return'x'+h.toString(16)}}
const LS={get:k=>safe(()=>localStorage.getItem(k)),set:(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){LS.err=e.message;return false}}};
const accKey=async n=>'acc_'+(await sha('naniwa|'+n.trim().toLowerCase())).slice(0,20);
const Store={coll:null,rdy:null,q:Promise.resolve(),
 init(){return this.rdy||(this.rdy=(async()=>{try{const cl=window.claude;if(!cl||!cl.use)return;const[u,db]=await Promise.all([cl.use('user'),cl.use('db')]);if(!u||!db)return;const id=await u.id();if(id)this.coll=db.collection('data/users/'+id)}catch(e){}})())},
 async read(name){await this.init();const k=await accKey(name);let d=null;if(this.coll){try{const s=await this.coll.doc(k).get();if(s.exists)d=s.data()}catch(e){}}
  const l=LS.get('naniwa2:'+k);const ld=l?safe(()=>JSON.parse(l)):null;const r=(d&&ld)?((ld.t||0)>(d.t||0)?ld:d):(d||ld);return r?JSON.parse(JSON.stringify(r)):r},
 write(name,rec){rec.t=Date.now();const run=async()=>{const k=await accKey(name);this.localOk=LS.set('naniwa2:'+k,JSON.stringify(rec));this.cloudOk=null;if(this.coll){try{await Promise.race([this.coll.doc(k).set(JSON.parse(JSON.stringify(rec))).then(()=>{this.cloudOk=true}),new Promise(r=>setTimeout(r,5000))])}catch(e){this.cloudOk=false;this.cerr=e.message}}};this.q=this.q.then(run,run).catch(e=>{this.cerr=e&&e.message||String(e);this.localOk=false});return this.q}};
let acct=null;
const validName=n=>n.length>=2&&n.length<=12&&!/[\s\/\\.#$\[\]]/.test(n);
async function doRegister(name,pw){name=name.trim();if(!validName(name))return'帳號需為 2–12 字,不可含空白或特殊符號';if(pw.length<4)return'密碼至少 4 個字';
 if(await Store.read(name))return'這個帳號已經有人使用了';const salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
 const rec={name,salt,hash:await sha(salt+pw),save:null};await Store.write(name,rec);acct=rec;LS.set('naniwa2:last',name);return''}
async function doLogin(name,pw){name=name.trim();if(!name||!pw)return'請輸入帳號與密碼';const rec=await Store.read(name);if(!rec)return'找不到這個帳號,請先註冊';
 if(rec.hash!==await sha(rec.salt+pw))return'密碼不正確';acct=rec;LS.set('naniwa2:last',name);return''}
function snapshot(){const w=me.sc==='w';let px=me.x,py=me.y;if(me.sc==='lobby'&&LB.ret){px=LB.ret.x;py=LB.ret.y}else if(!w){const b=B[me.bx|0],d=b&&b.door;if(d){px=d.x;py=d.y+16}}
 return{v:4,st:3,wl:me.wl|0,fx1:me.fx1?1:0,name:me.name,cls:me.cls,lv:me.lv,xp:me.xp,sp:me.sp,gold:me.gold,learned:me.learned,bag:me.bag,eq:me.eq,q:me.q,sq:me.sq,bd:me.bd,flags:me.flags,end:me.end,sk:me.sk||{},x:Math.round(px),y:Math.round(py),hp:Math.round(me.hp),nm:NPC_TOTAL,codes:me.codes||{},adv:me.adv,awk:me.awk,school:me.school,wen:me.wen,spr:me.spr,dgc:me.dgc,lo:me.loadout}}
async function saveNow(){if(!acct||gs.mode==='title')return;acct=Object.assign({},acct,{save:snapshot()});gs.dirty=false;gs.saveT=10;await Store.write(acct.name,acct)}
function applySave(s){s=JSON.parse(JSON.stringify(s));const oldCls=s.cls;me.name=s.name||me.name;me.cls='samurai';if(oldCls!=='samurai'){s.learned={iai:1,whirl:1};s.eq=Object.assign({},s.eq,{w:0});s.lo=null;s.sp=(s.sp||0)+(s.lv||1);s.adv='';s.awk=0;s.school='';setTimeout(()=>toast('職業已統一為武士:舊職業技能已重置並返還技能點',true),1800)}me.lv=s.lv||1;me.xp=s.xp||0;me.sp=s.sp||0;me.gold=s.gold||0;me.learned=s.learned||{};me.bag=s.bag||{};me.eq=Object.assign({w:0,m:'',p:'',h:''},s.eq);me.q=s.q||0;me.sq=s.sq||{};me.flags=s.flags||{doubt:0,loyal:0};me.wl=s.wl|0;if((s.st|0)<2){me.flags.oldbd=(s.bd||[]).slice(0,4).map(Boolean);if(s.end)me.flags.oldEnd=s.end;me.q=0;me.bd=[false,false,false,false,false,false,false,false];s.end='';setTimeout(()=>toast('主線劇情已全面改版:劇情進度重置(等級、裝備、金錢與已解鎖祖靈保留)',true),2200)}else me.bd=(s.bd||[]).concat([false,false,false,false,false,false,false,false]).slice(0,8).map(Boolean);me.codes=s.codes||{};me.adv=s.adv||'';me.awk=s.awk||0;me.school=s.school||'';me.wen=s.wen||(s.ench&&s.ench.lv?{[(s.eq&&s.eq.w)|0]:s.ench}:{});me.spr=s.spr||{sel:'',lv:{}};me.dgc=s.dgc||{yako:0,oni:0,nue:0};me.rage=0;me.ghost=null;if(!s.fx1){me.gold+=3000;setTimeout(()=>toast('存檔修復完成:已補償 3000 金幣(購買失敗時被多扣的)',true),1500)}me.fx1=1;me.end=s.end||'';me.sk=s.sk||{};
 if(!me.learned[START2[me.cls]])me.learned[START2[me.cls]]=1;me.loadout=Array.isArray(s.lo)?s.lo.slice(0,4):null;fixLoadout();recalc();me.hp=Math.max(1,Math.min(me.mhp,s.hp||me.mhp));me.sc='w';cur=WORLD;const f=freeNear(s.st>=3&&s.x?s.x:162*T,s.st>=3&&s.y?s.y:134*T,9,WORLD);me.x=f[0];me.y=f[1]}
const START2={samurai:'whirl',ninja:'kunai',mage:'fireball'};
function newChar(name,cls){cls='samurai';me.wen={};me.name=name;me.cls=cls;me.lv=1;me.xp=0;me.sp=1;me.gold=60;me.learned={[TREE[cls][0].id]:1,[START2[cls]]:1};me.bag={gem_hp:2};me.eq={w:0,m:'',p:'',h:''};me.q=0;me.sq={};me.wl=0;me.bd=[false,false,false,false,false,false,false,false];me.flags={doubt:0,loyal:0};me.end='';me.codes={};me.adv='';me.awk=0;me.school='';me.ench={e:'',lv:0};me.spr={sel:'',lv:{}};me.dgc={yako:0,oni:0,nue:0};me.rage=0;me.ghost=null;me.loadout=null;fixLoadout();recalc();me.hp=me.mhp;me.sc='w';cur=WORLD;const f=freeSpot(162,134,11,WORLD);me.x=f[0];me.y=f[1];lateDo(.8,()=>playCut(CUTS.pro))}
addEventListener('pagehide',()=>{saveNow()});document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow()});

/* ================= 每幀更新 ================= */
/* ================= 天氣 ================= */
const WX={
 hare:{n:'晴',l:'十四年前那一夜之前,也是這樣一個尋常的晴天。'},
 ame:{n:'雨',l:'那一夜,大坂也下著這樣的冷雨。'},
 rai:{n:'雷雨',l:'雷聲蓋過了刀聲——所以那一夜,鄰人什麼都沒聽見。'},
 kiri:{n:'霧',l:'晨霧裡抬出三十八口棺材,第三十八口,輕得不像話。'},
 hana:{n:'花吹雪',l:'那年春天,哥哥說:櫻花落盡之前,要教會你拔刀。'},
 yuu:{n:'夕燒',l:'十四年前的火光,把整片天也燒成了這個顏色。'},
 yuki:{n:'雪',l:'頭七那天下了雪。三十七座新墳,一夜全白。'},
 tsuki:{n:'月夜',l:'躲在米缸裡的孩子,從縫隙裡看見的,就是這樣的月亮。'}};
const WXK=Object.keys(WX);let wxEl=null;
function wxSet(k){gs.wx={k,t:0,a:gs.wx?0:0,prev:gs.wx?gs.wx.k:null,pa:gs.wx?gs.wx.a:0,th:rnd(4,9)};if(!wxEl){wxEl=document.createElement('div');wxEl.id='wx';document.body.appendChild(wxEl)}
 wxEl.innerHTML='<small>'+WX[k].n+'</small><b></b>';wxEl.lastChild.textContent=WX[k].l;wxEl.classList.remove('show');void wxEl.offsetWidth;wxEl.classList.add('show');snd(k==='rai'?'thunder':k==='ame'||k==='yuki'||k==='kiri'?'wind':'chime')}
let wxT=35;function wxStep(dt){if(gs.mode==='title')return;if(gs.wx){gs.wx.t+=dt;gs.wx.a=Math.min(1,gs.wx.a+dt/3);gs.wx.pa=Math.max(0,gs.wx.pa-dt/3)}
 if(gs.mode!=='play'||CUT.on||me.sc!=='w')return;wxT-=dt;if(wxT<=0){wxT=150;let k;do{k=pick(WXK,Math.random)}while(gs.wx&&k===gs.wx.k);wxSet(k)}
 const w=gs.wx;if(w&&w.k==='rai'){w.th-=dt;if(w.th<=0){w.th=rnd(6,14);w.fl=.35;snd('thunder')}}if(w&&w.fl>0)w.fl-=dt}
const wxh=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
function wxLayer(k,a,w){if(!k||a<=0)return;const t=time,W_=LW,H_=LH;ctx.save();
 const tint=(c,al)=>{ctx.globalAlpha=al*a;ctx.fillStyle=c;ctx.fillRect(0,0,W_,H_)};
 const vig=(c,al)=>{const g=ctx.createRadialGradient(W_/2,H_/2,H_*.3,W_/2,H_/2,W_*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,c);ctx.globalAlpha=al*a;ctx.fillStyle=g;ctx.fillRect(0,0,W_,H_)};
 if(k==='hare'){ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,0,W_*.6,H_);g.addColorStop(0,'rgba(255,240,190,.16)');g.addColorStop(1,'rgba(255,240,190,0)');ctx.globalAlpha=a;ctx.fillStyle=g;ctx.fillRect(0,0,W_,H_);
  for(let i=0;i<5;i++){ctx.globalAlpha=a*(.05+.03*Math.sin(t*.7+i));ctx.beginPath();const x=i*W_*.16-40+Math.sin(t*.2+i)*10;ctx.moveTo(x,0);ctx.lineTo(x+26,0);ctx.lineTo(x+26+H_*.6,H_);ctx.lineTo(x+H_*.6-10,H_);ctx.fillStyle='#fff6d0';ctx.fill()}}
 else if(k==='ame'||k==='rai'){tint(k==='rai'?'#0a0c22':'#141a34',k==='rai'?.36:.26);ctx.globalAlpha=a*.55;ctx.fillStyle='#b8c4e8';const n=k==='rai'?150:100;for(let i=0;i<n;i++){const sp=260+wxh(i)*180,x=((wxh(i*3)*W_+t*sp*.28)%(W_+40))-20,y=(wxh(i*7)*H_+t*sp)%H_,l=5+wxh(i)*6;ctx.fillRect(x|0,y|0,1,l);ctx.fillRect((x-1)|0,(y+l)|0,1,2)}
  ctx.globalAlpha=a*.3;ctx.strokeStyle='#c8d4f4';ctx.lineWidth=1;for(let i=0;i<10;i++){const ph=(t*1.2+wxh(i*5))%1,x=wxh(i*11+Math.floor(t*1.2+wxh(i*5)))*W_,y=wxh(i*13+Math.floor(t*1.2+wxh(i*5)))*H_;ctx.globalAlpha=a*.35*(1-ph);ctx.beginPath();ctx.ellipse(x,y,ph*7,ph*2.5,0,0,6.283);ctx.stroke()}
  vig('rgba(4,6,20,.8)',.6);if(w&&w.fl>0){ctx.globalAlpha=Math.min(1,w.fl*3)*.7;ctx.fillStyle='#e8f0ff';ctx.fillRect(0,0,W_,H_)}}
 else if(k==='kiri'){tint('#c8ccd8',.2);for(let i=0;i<9;i++){const x=((wxh(i)*W_*1.6+t*(6+wxh(i*3)*8))%(W_*1.6))-W_*.3,y=wxh(i*7)*H_,r=70+wxh(i*5)*60,g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(230,234,244,.34)');g.addColorStop(1,'rgba(230,234,244,0)');ctx.globalAlpha=a;ctx.fillStyle=g;ctx.fillRect(x-r,y-r*.5,r*2,r)}vig('rgba(200,206,220,.9)',.55)}
 else if(k==='hana'){tint('#ff9ab8',.07);for(let i=0;i<46;i++){const sp=18+wxh(i)*26,x=((wxh(i*3)*W_-t*(26+wxh(i*5)*30))%(W_+20)+W_+20)%(W_+20)-10+Math.sin(t*1.6+i)*6,y=(wxh(i*7)*H_+t*sp)%H_,s=wxh(i*9)>.6?2:1;ctx.globalAlpha=a*(.6+.4*Math.sin(t*3+i));ctx.fillStyle=i%3?'#ffb8cc':'#fff0f4';ctx.fillRect(x|0,y|0,s+1,s);ctx.fillRect((x+1)|0,(y+s)|0,s,1)}}
 else if(k==='yuu'){ctx.globalCompositeOperation='multiply';const g=ctx.createLinearGradient(0,0,0,H_);g.addColorStop(0,'#ff8a4a');g.addColorStop(1,'#c84a3a');ctx.globalAlpha=a*.42;ctx.fillStyle=g;ctx.fillRect(0,0,W_,H_);ctx.globalCompositeOperation='lighter';const g2=ctx.createLinearGradient(W_,0,0,H_);g2.addColorStop(0,'rgba(255,150,60,.3)');g2.addColorStop(.6,'rgba(255,120,40,0)');ctx.globalAlpha=a;ctx.fillStyle=g2;ctx.fillRect(0,0,W_,H_);
  ctx.globalCompositeOperation='source-over';for(let i=0;i<14;i++){const x=(wxh(i*3)*W_+Math.sin(t*.5+i)*12),y=H_-((wxh(i*7)*H_+t*(8+wxh(i)*10))%H_);ctx.globalAlpha=a*.7;ctx.fillStyle=i%2?'#ffb050':'#ff6a3a';ctx.fillRect(x|0,y|0,1,1)}}
 else if(k==='yuki'){tint('#c8d8f0',.14);for(let i=0;i<80;i++){const sp=14+wxh(i)*22,x=((wxh(i*3)*W_+Math.sin(t*.9+i)*10+t*4)%W_),y=(wxh(i*7)*H_+t*sp)%H_,s=wxh(i*9)>.7?2:1;ctx.globalAlpha=a*(.55+.45*wxh(i*2));ctx.fillStyle='#fff';ctx.fillRect(x|0,y|0,s,s)}vig('rgba(190,206,236,.9)',.35)}
 else if(k==='tsuki'){tint('#080a2a',.46);ctx.globalCompositeOperation='lighter';const mx=W_-46,my=34,g=ctx.createRadialGradient(mx,my,2,mx,my,120);g.addColorStop(0,'rgba(200,214,255,.5)');g.addColorStop(1,'rgba(200,214,255,0)');ctx.globalAlpha=a;ctx.fillStyle=g;ctx.fillRect(mx-120,my-120,240,240);ctx.fillStyle='#f4f0d8';ctx.beginPath();ctx.arc(mx,my,11,0,6.283);ctx.fill();
  for(let i=0;i<16;i++){const x=wxh(i*3)*W_+Math.sin(t*.8+i*2)*14,y=wxh(i*7)*H_+Math.cos(t*.6+i)*10;ctx.globalAlpha=a*(.4+.6*Math.max(0,Math.sin(t*2+i*1.7)));ctx.fillStyle='#d8ff8a';ctx.fillRect(x|0,y|0,1,1);ctx.globalAlpha*=.3;ctx.fillRect((x-1)|0,(y-1)|0,3,3)}ctx.globalCompositeOperation='source-over';vig('rgba(2,2,14,.9)',.6)}
 ctx.restore()}
function drawWx(){const w=gs.wx;if(!w||me.sc!=='w'||gs.mode==='title')return;if(w.prev&&w.pa>0)wxLayer(w.prev,w.pa,null);wxLayer(w.k,w.a,w)}
/* ================= 寵物演出 ================= */
const PETFX={fox:['#ffb060','#fff0c0'],cat:['#ffd34d','#fff6c0'],crow:['#8a6aff','#d0c0ff'],wisp:['#6ad0ff','#e0f8ff'],kappa:['#6ae08a','#e0ffe8'],tanuki:['#d8a060','#fff0d0'],tengu:['#ff4a3a','#ffd0a0'],komainu:['#c8e8c8','#ffffff'],kitsune:['#ffb8e0','#fff0f8'],hakuja:['#d8f0ff','#ffffff'],yata:['#ffd34d','#fff8d0'],raiju:['#8ad0ff','#ffffff']};
function drawPetX(){const k=me.eq.p,p=SPR.pet(k),fr=p.frames[Math.floor(pet.fr)%2],C=PETFX[k]||['#ffffff','#ffffff'],god=(PET[k].n||'').indexOf('神獸')>=0,S=god?1.55:1.3,gx=SX(pet.x),gy=SY(pet.y),x=gx,y=gy-3-Math.sin(time*3)*2,fl=(pet.fc||me.face)<0;
 pet.tr=pet.tr||[];const L=pet.tr[pet.tr.length-1];if(!L||Math.abs(L.x-pet.x)+Math.abs(L.y-pet.y)>5){pet.tr.push({x:pet.x,y:pet.y,t:.35,fl});if(pet.tr.length>5)pet.tr.shift()}
 ctx.save();ctx.imageSmoothingEnabled=false;
 ctx.globalAlpha=.3;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(gx,gy+1,9*S,3*S,0,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.2+.08*Math.sin(time*4);ctx.fillStyle=C[0];ctx.beginPath();ctx.ellipse(gx,gy+1,13*S,5*S,0,0,6.283);ctx.fill();
 if(god){ctx.globalAlpha=.5;ctx.strokeStyle=C[0];ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(gx,gy+1,15*S,5.5*S,0,time*1.5,time*1.5+4.2);ctx.stroke()}
 const g=ctx.createRadialGradient(x,y-9*S,1,x,y-9*S,19*S);g.addColorStop(0,C[0]+'70');g.addColorStop(1,C[0]+'00');ctx.globalAlpha=.75;ctx.fillStyle=g;ctx.fillRect(x-20*S,y-29*S,40*S,40*S);
 for(const q of pet.tr){q.t-=1/60;if(q.t<=0)continue;ctx.globalAlpha=q.t*.7;ctx.save();ctx.translate(SX(q.x),SY(q.y)-3);ctx.scale(q.fl?-S:S,S);ctx.drawImage(SPR.white(fr),-p.ax,-p.ay);ctx.restore()}
 ctx.globalCompositeOperation='source-over';ctx.translate(x,y);ctx.scale(fl?-S:S,S);ctx.globalAlpha=god?.6:.4;const wf=SPR.white(fr);for(const[ox,oy]of[[1,0],[-1,0],[0,1],[0,-1]])ctx.drawImage(wf,-p.ax+ox,-p.ay+oy);ctx.globalAlpha=1;ctx.drawImage(fr,-p.ax,-p.ay);ctx.restore();
 const n=god?4:2;ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const a=time*2.4+i*6.283/n,px=x+Math.cos(a)*15*S,py=y-9*S+Math.sin(a)*5*S,b=Math.sin(a)>0?1:.45;ctx.globalAlpha=b;ctx.fillStyle=C[1];ctx.fillRect(px|0,py|0,2,2);if(god){ctx.globalAlpha=b*.6;ctx.fillRect((px-2)|0,py|0,6,1);ctx.fillRect(px|0,(py-2)|0,1,6)}}ctx.restore();
 if(Math.random()<(god?.25:.1))parts.push({x:pet.x+rnd(-8,8),y:pet.y-rnd(2,18),vx:rnd(-6,6),vy:rnd(-22,-8),t:.8,m:.8,c:Math.random()<.5?C[0]:C[1],g:0,s:1})}

let ambA=0;function ambStep(dt){if(gs.mode==='title'||parts.length>420)return;ambA+=dt;const P=(o)=>parts.push(Object.assign({x:CX+Math.random()*LW,y:CY+Math.random()*LH,vx:0,vy:0,t:3,m:3,g:0,s:2},o));
 const z=me.sc==='w'?zoneAt(me.x,me.y):null,zi=z?ZONES.indexOf(z):-1,tx=me.x/T,ty=me.y/T;
 while(ambA>0){ambA-=.11;
  if(me.sc==='ten'){P({y:CY+LH,vx:rnd(-20,20),vy:rnd(-70,-30),c:Math.random()<.5?'#ffc83a':'#ff7a2a',t:2.2,m:2.2,g:-8});continue}
  if(me.sc==='ug'||me.sc==='dg'){if(Math.random()<.4)P({vx:rnd(-6,6),vy:rnd(-10,-2),c:'#8a7ab8',t:4,m:4,s:1});continue}
  if(me.sc!=='w')continue;
  if(zi===0){if(Math.random()<.6)P({vx:rnd(-8,8),vy:rnd(-26,-10),c:Math.random()<.6?'#7ac8ff':'#c8f0ff',t:3.5,m:3.5})}
  else if(zi===1){if(Math.random()<.7)P({vx:Math.sin(time*2+parts.length)*14,vy:rnd(-8,8),c:Math.random()<.7?'#c8ff7a':'#f4ffb0',t:2.6,m:2.6})}
  else if(zi===2){if(Math.random()<.6)P({vx:rnd(8,24),vy:rnd(-4,4),c:'#6aa88a',t:4,m:4,s:3})}
  else if(zi===3){if(Math.random()<.6)P({y:CY-4,vx:rnd(-30,-10),vy:rnd(20,40),c:Math.random()<.5?'#d8782a':'#c8a03a',t:6,m:6})}
  else if(zi===4){if(Math.random()<.6)P({y:CY-4,vx:rnd(-12,-2),vy:rnd(18,34),c:'#7a7480',t:7,m:7})}
  else if(tx>140&&tx<186&&ty>70&&ty<110){if(Math.random()<.5)P({vx:rnd(-6,6),vy:rnd(-22,-8),c:Math.random()<.5?'#ffd88a':'#ff9a6a',t:2.4,m:2.4,s:1})}
  else if(Math.random()<.35)P({y:CY-4,vx:rnd(-34,-14),vy:rnd(16,30),c:Math.random()<.6?'#ffb8c8':'#fff0f4',t:8,m:8})}}
let bgmT=0;function bgmPick(dt){bgmT-=dt;if(bgmT>0)return;bgmT=.5;let n='town';
 if(gs.endBgm)n=gs.endBgm;else if(gs.mode==='title')n='interior';
 else{const boss=enemies.some(e=>e.sc===me.sc&&e.hp>0&&ET[e.t]&&ET[e.t].boss&&!ET[e.t].dm&&dist(e.x,e.y,me.x,me.y)<(me.sc==='w'?560:1400));
  if(boss)n='boss';else if(me.sc==='w'){const tx=me.x/T,ty=me.y/T;if(zoneAt(me.x,me.y))n='field';else if(tx>140&&tx<186&&ty>70&&ty<110)n='festival';else n='town'}
  else if(me.sc==='ten'||me.sc==='dg'||me.sc==='ug')n='dungeon';else if(me.sc==='lobby')n='festival';else n=null}
 AU.bgm(n)}
function update(dt){bgmPick(dt);wxStep(dt);ambStep(dt);if(gs.tsT>0){gs.tsT-=dt;if(gs.tsT<=0)gs.ts=1}dt*=gs.ts||1;gs.cine=Math.max(0,(gs.cine||0)-dt/Math.max(.2,gs.ts||1));time+=dt;if(gs.mode==='title')return;
 const paused=gs.mode==='ui'&&!nr&&me.sc!=='lobby';
 if(!paused){updateMe(dt);updateSkills(dt);updateProjs(dt);updNpcs(dt);updSpirit(dt);updFx(dt);updTels(dt);
  if(isHost)hostStep(dt);else clientStep(dt);netStep(dt);
  if(!me.dead&&me.hp>0&&me.hp<me.mhp*.1&&HELL()){me.ifr=0;gs.flash=.5;shake(14);toast('紅夜叉:「……汝之血,吾收下了。」(處決)',true);snd('roar');spFx('bx5',me.x,me.y-20,0,300,.6);hurtMe(me.hp+99,true)}
  for(const c of CHESTS)if(c.open&&time-c.open>420)c.open=0;for(const f of FLOWERS)if(f.got&&time-f.got>90)f.got=0;if(CATSPOT.got&&time-CATSPOT.got>120)CATSPOT.got=0;
  if(me.buff.xp<=0&&me.buff.xp>-1){}}
 lobbyStep(dt);tradeStep();typeDlg(dt);gs.gT=(gs.gT||0)-dt;if(gs.gT<=0&&gs.mode!=='title'){gs.gT=.25;try{updGuide();giftHorse()}catch(e){}}
 for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.t-=dt;if(p.t<=0){parts.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;p.vx*=.98}
 for(let i=vfx.length-1;i>=0;i--){vfx[i].t-=dt;if(vfx[i].t<=0)vfx.splice(i,1)}
 for(let i=floats.length-1;i>=0;i--){const f=floats[i];f.t-=dt;f.y-=26*dt;if(f.t<=0)floats.splice(i,1)}
 gs.shake=Math.max(0,gs.shake-dt*30);gs.flash=Math.max(0,gs.flash-dt*1.5);gs.fade=Math.max(0,gs.fade-dt);
 // 寵物
 petStep(dt);const tx=me.x-me.face*26,ty=me.y+4,pdx=(tx-pet.x)*Math.min(1,dt*4);pet.x+=pdx;pet.y+=(ty-pet.y)*Math.min(1,dt*4);if(Math.abs(pdx)>.12)pet.fc=pdx<0?-1:1;else pet.fc=pet.fc||me.face;if(dist(pet.x,pet.y,me.x,me.y)>260){pet.x=me.x;pet.y=me.y}pet.fr+=dt*6;
 // 鏡頭
 const wd=cur.W*T,ht=cur.H*T;let cx=(gs.camT?gs.camT.x:me.x)-LW/2,cy=(gs.camT?gs.camT.y:me.y)-LH/2-10;
 if(wd<=LW)cx=(wd-LW)/2;else cx=clamp(cx,0,wd-LW);if(ht<=LH)cy=(ht-LH)/2;else cy=clamp(cy,0,ht-LH);
 const ck=gs.camT?dt*2.2:dt*9;cam.x+=(cx-cam.x)*Math.min(1,ck);cam.y+=(cy-cam.y)*Math.min(1,ck);if(!gs.camT&&Math.abs(cam.x-cx)>200)cam.x=cx;if(!gs.camT&&Math.abs(cam.y-cy)>200)cam.y=cy;updCut(dt);
 gs.saveT-=dt;if(gs.dirty&&gs.saveT<=0&&acct)saveNow()}
