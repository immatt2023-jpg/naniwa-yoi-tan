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
