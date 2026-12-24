
/* ================= 繪製工具 ================= */
let CX=0,CY=0;
const F10='10px "DotGothic16","Noto Sans TC",sans-serif',F8='8px "DotGothic16","Noto Sans TC",sans-serif',F14='bold 14px "DotGothic16","Noto Sans TC",sans-serif';
const tcv=document.createElement('canvas');tcv.style.cssText='position:fixed;left:0;top:0;pointer-events:none';cv.parentNode.insertBefore(tcv,cv.nextSibling);const tctx=tcv.getContext('2d');
let tDPR=1;function tsize(){tDPR=Math.min(2,window.devicePixelRatio||1);tcv.width=Math.round(RT.w*tDPR);tcv.height=Math.round(RT.h*tDPR);tcv.style.width=RT.w+'px';tcv.style.height=RT.h+'px'}tsize();addEventListener('resize',tsize);
function tclear(){if(tcv.width!==Math.round(RT.w*tDPR))tsize();tctx.clearRect(0,0,tcv.width,tcv.height)}
function txt(s,x,y,c,font,al){const k=SC*tDPR,f=(font||F10).replace(/(\d+(?:\.\d+)?)px/,(m,n)=>(n*SC*.9*tDPR).toFixed(1)+'px');tctx.font=f;tctx.textAlign=al||'center';tctx.lineJoin='round';tctx.lineWidth=Math.max(2,SC*tDPR*.8);tctx.strokeStyle='#0a0810';tctx.strokeText(s,x*k,y*k);tctx.fillStyle=c||'#fff';tctx.fillText(s,x*k,y*k)}
const SX=x=>Math.round(x-CX),SY=y=>Math.round(y-CY);
function blit(c,x,y,ax,ay,fl){if(fl){c=SPR.flip(c);ax=c.width-ax}ctx.drawImage(c,SX(x)-ax,SY(y)-ay)}
function shadowAt(x,y,r){ctx.fillStyle='rgba(0,0,0,.3)';const px=SX(x),py=SY(y);ctx.fillRect(px-r+2,py-1,r*2-4,3);ctx.fillRect(px-r,py,r*2,2)}
function disc(x,y,r,c){ctx.fillStyle=c;for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j));ctx.fillRect(x-w,y+j,w*2+1,1)}}
function pline(x1,y1,x2,y2,c,w){ctx.fillStyle=c;const n=Math.max(1,Math.ceil(Math.hypot(x2-x1,y2-y1)));for(let i=0;i<=n;i++){const t=i/n;ctx.fillRect(Math.round(x1+(x2-x1)*t-w/2),Math.round(y1+(y2-y1)*t-w/2),w,w)}}
function arcPx(x,y,a0,a1,r,pal,th,al){ctx.globalAlpha=al;const n=Math.max(6,Math.floor(Math.abs(a1-a0)*r/2));
 for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,ca=Math.cos(a),sa=Math.sin(a)*.8,e=Math.sin(i/n*Math.PI),tt=Math.max(1,Math.round(th*e));
  for(let k=0;k<3;k++){const rr=r-th/2+k*th/3;ctx.fillStyle=pal[k===1?0:k===0?2:1];ctx.fillRect(Math.round(SX(x)+ca*rr),Math.round(SY(y)+sa*rr),Math.max(1,Math.ceil(tt/3)+1),Math.max(1,Math.ceil(tt/3)+1))}}
 ctx.globalAlpha=1}
const atkI=(a,m)=>Math.max(0,Math.min(2,Math.floor((1-a/(m||.3))*3)|0));
const frameOf=(p,o)=>o.rdI!=null&&p.ride&&!(o.atk>0)?p.ride[o.rdI]:o.atk>0?p.atk[atkI(o.atk,o.am)]:o.mv?p.walk[Math.floor(o.wk)%4]:p.idle[Math.floor(time*2+(o.seed||0))%2];
const handOf=(p,o)=>o.rdI!=null&&p.hand.ride&&!(o.atk>0)?p.hand.ride[o.rdI]:o.atk>0?p.hand.atk[atkI(o.atk,o.am)]:o.mv?p.hand.walk[Math.floor(o.wk)%4]:p.hand.idle[Math.floor(time*2+(o.seed||0))%2];
function drawActor(o){const hero=o.hero&&HEROP(),p=hero||SPR.person(o.spec),fl=o.face<0;shadowAt(o.x,o.y,10);
 if(o.pose){const pf=o.pose==='draw'?(o.pp<.85?.29:.15):.29;o={...o,atk:pf}}
 let rx=o.x+(o.atk>0&&!o.mt?(o.face<0?-2:2):0)-(o.pose==='draw'&&o.pp<.85?(o.face<0?-2:2):0),ry=o.y-(o.air||0)-(o.pose==='cast'&&o.cls==='mage'?Math.sin(o.pp*3.14)*3:0)+(o.pose==='draw'&&o.pp<.85?1:0);
 if(o.mt&&MOUNT[o.mt]){const m=SPR.mount(o.mt);let fi=o.mv?Math.floor(o.wk*.7)%4:0,set=m.frames,sx=m.seatX,sy=m.seatY;if(o.mt==='qilin'&&!o.ga){const px=SX(o.x),py=SY(o.y),g0=ctx.globalAlpha;ctx.globalAlpha=g0*(.2+.08*Math.sin(time*4));ctx.fillStyle='#ffd34d';ctx.beginPath();ctx.ellipse(px,py-2,40+Math.sin(time*3)*4,9,0,0,6.2832);ctx.fill();ctx.globalAlpha=g0*.1;ctx.beginPath();ctx.ellipse(px,py-28,46,30,0,0,6.2832);ctx.fill();ctx.globalAlpha=g0;for(let i=0;i<2;i++)if(Math.random()<.7)parts.push({x:o.x+rnd(-48,48),y:o.y-rnd(2,56),vx:rnd(-24,24),vy:-rnd(24,80),t:rnd(.6,1.1),m:1.1,c:pick(['#ffe08a','#fff','#ffb030','#fff6c8']),g:-14,s:Math.random()<.3?3:2});if(o.mv&&Math.random()<.5)parts.push({x:o.x+rnd(-30,30),y:o.y+rnd(-2,3),vx:rnd(-40,40),vy:-rnd(30,70),t:.5,m:.5,c:'#ffd34d',g:120,s:2})}let dy=0;if(m.fly){const ga=ctx.globalAlpha,dw=(c,a,sy2,oy)=>{ctx.save();ctx.globalAlpha=ga*a;ctx.translate(Math.round(SX(o.x)),Math.round(SY(o.y)+oy));ctx.scale(fl?-1:1,sy2);ctx.drawImage(c,-m.ax,-m.ay);ctx.restore()};
  if(o.rc>0){const n=m.cast.length,p=Math.min(.999,(1-Math.min(1,o.rc/.7)))*(n-1),i=Math.floor(p),f=p-i;dw(m.cast[i],1,1,0);if(i+1<n)dw(m.cast[i+1],f,1,0);sx=m.seatC[0];sy=m.seatC[1]}
  else if((o.mv||o.spr)&&m.ground){const n=m.fly.length,tt=time*(o.spr?13:9),i=Math.floor(tt)%n,fr=tt%1,f=fr<.65?0:(fr-.65)/.35;dy=-Math.abs(Math.sin(tt*Math.PI/2))*2;dw(m.fly[i],1,1,dy);if(f>0)dw(m.fly[(i+1)%n],f,1,dy);sx=m.seatF[0];sy=m.seatF[1]}
  else if(o.mv||o.spr){const sp=o.spr?5:3,tt=time*sp,i=Math.floor(tt)%2,fr=tt%1,f=fr<.7?0:(fr-.7)/.3;dy=Math.sin(time*sp*Math.PI)*2-6;dw(m.fly[i],1,1,dy);if(f>0)dw(m.fly[1-i],f*f*(3-2*f),1,dy);sx=m.seatF[0];sy=m.seatF[1]}
  else{const br=Math.sin(time*2.2)*.02,tt=time*1.2,i=Math.floor(tt)%2,fr=tt%1,f=fr<.6?0:(fr-.6)/.4;dw(m.frames[i],1,1+br,0);if(f>0)dw(m.frames[1-i],f*f*(3-2*f),1+br,0);dy=-br*m.h*.55}
  ctx.globalAlpha=ga}else blit(set[fi],o.x,o.y,m.ax,m.ay,fl);rx=o.x-m.ax+(fl?m.w-sx:sx);ry=o.y-m.ay+sy+2+dy}
 const riding=!!o.mt;const ro=riding?{...o,mv:0,rdI:hero?(o.mv?Math.floor(o.wk*.7)%4:Math.floor(time*2)%2*2):null}:o;let fr=frameOf(p,ro);const al=(o.ga||1)*(o.blink&&Math.floor(time*20)%2?.4:1);ctx.globalAlpha=al;
 if(o.cls==='samurai'&&(o.w|0)===15&&!o.ga&&!o.noWpn){const px=SX(rx),py=SY(ry);ctx.globalAlpha=.22+.1*Math.sin(time*5);ctx.fillStyle='#c0101e';ctx.beginPath();ctx.ellipse(px,py-2,22+Math.sin(time*3)*3,6,0,0,6.2832);ctx.fill();ctx.globalAlpha=.12;ctx.beginPath();ctx.ellipse(px,py-26,18,30,0,0,6.2832);ctx.fill();ctx.globalAlpha=al;if(Math.random()<.45)parts.push({x:o.x+rnd(-16,16),y:o.y-rnd(10,46),vx:rnd(-8,8),vy:rnd(10,40),t:.9,m:.9,c:pick(['#ff2a3a','#a0101c','#ff6070']),g:160,s:2});if(Math.random()<.15)parts.push({x:o.x+rnd(-24,24),y:o.y-2,vx:rnd(-30,30),vy:-rnd(40,90),t:.6,m:.6,c:'#ff2a3a',g:300,s:2})}
 if(o.cls==='samurai'&&(o.w|0)===16&&!o.ga&&!o.noWpn){const px=SX(rx),py=SY(ry);ctx.globalAlpha=.2+.08*Math.sin(time*4);ctx.fillStyle='#4aa0ff';ctx.beginPath();ctx.ellipse(px,py-2,22+Math.sin(time*3)*3,6,0,0,6.2832);ctx.fill();ctx.globalAlpha=.1;ctx.fillStyle='#bfe8ff';ctx.beginPath();ctx.ellipse(px,py-26,18,30,0,0,6.2832);ctx.fill();ctx.globalAlpha=al;if(Math.random()<.4){const a=Math.random()*6.28;parts.push({x:o.x+Math.cos(a)*rnd(10,22),y:o.y-rnd(4,44),vx:-Math.sin(a)*22,vy:rnd(-22,8),t:.9,m:.9,c:pick(['#ffffff','#9ae0ff','#4aa0ff']),g:14,s:Math.random()<.25?3:2})}}
 if(o.cls==='samurai'&&(o.w|0)===14&&!o.ga&&!o.noWpn){ctx.globalAlpha=al;drawWings(SX(rx),SY(ry)-(riding?20:26),o);ctx.globalAlpha=al}
 const bx=riding?0:0;blit(fr,rx,ry+bx,p.ax,p.ay,fl);
 if(o.hurt>0){ctx.globalAlpha=.7;blit(SPR.white(fr),rx,ry,p.ax,p.ay,fl)}
 if(o.hd&&GEAR[o.hd]&&!o.pose){ctx.globalAlpha=al;drawGear(o.hd,fr,p,rx,ry+bx,fl);ctx.globalAlpha=1}
 if(!hero&&o.cls==='samurai'&&!o.noWpn&&!(o.atk>0)&&o.pose!=='draw'){const dd=fl?-1:1,sx=SX(rx)-dd*4,sy=SY(ry)-(riding?9:13);pline(sx,sy,sx-dd*15,sy-2,'#1b1424',3);pline(sx,sy-1,sx-dd*14,sy-3,'#2c2a52',1);pline(sx-dd*14,sy-2,sx-dd*17,sy-3,'#d4a72c',3);pline(sx-dd*3,sy,sx-dd*4,sy,'#c8b27a',3)}
 if(o.cls&&!o.noWpn){const w=SPR.weapon(o.cls,o.w|0),h=handOf(p,ro);if(h){const hx=(fl?p.w-h.x:h.x)-(fl?p.w-p.ax:p.ax)+rx,hy=h.y-p.ay+ry+(o.cls==='samurai'&&!hero&&!(o.atk>0)&&!o.pose?3:0);
  const hm=hero&&(o.mv||riding);let trail=null;const dual=o.cls==='samurai'&&(o.w|0)===16,big=o.cls==='samurai'&&((o.w|0)===14||dual);let ang2=null,k2=1;let ang=o.cls==='samurai'?(hero?(hm?.95:.16)+Math.sin(time*2.2)*.03:1.57+Math.sin(time*2.2)*.025):.3,kScale=1,aimd=0,mir=fl;if(o.pose==='draw'){ang=o.pp<.85?-1.5+Math.sin(time*70)*.04:1.5}else if(o.pose==='cast'){ang=o.cls==='mage'?-.5+Math.sin(o.pp*6)*.1:o.cls==='ninja'?-.9:.9-Math.sin(o.pp*3.14)*.5}else if(o.atk>0){const s=1-o.atk/(o.am||.3);if(o.cls==='samurai'){const q=samSweep(o.cmb|0,Math.min(1,Math.max(0,s)));ang=q.ang;kScale=q.k;if(o.aim!==undefined){aimd=1;mir=Math.cos(o.aim)<0;ang=o.aim+1.57+(mir?-1:1)*(q.ang-1.57)}{if(dual){const q3=samSweep(((o.cmb|0)+1)%3,Math.min(1,Math.max(0,s-.16)),true);ang2=aimd?o.aim+1.57+(mir?1:-1)*(q3.ang-1.57):-q3.ang;k2=q3.k;if(fl&&!aimd)ang2=-ang2}}if(big){trail=[];for(let i=1;i<=5;i++){const q2=samSweep(o.cmb|0,Math.min(1,Math.max(0,s-i*.06)),true);let a2=aimd?o.aim+1.57+(mir?-1:1)*(q2.ang-1.57):q2.ang;if(fl&&!aimd)a2=-a2;trail.push([a2,q2.k,.34-i*.055])}}}ang=o.cls==='samurai'?ang:o.cls==='ninja'?-.2+1.2*s:.1-.4*Math.sin(s*3.14)}else if(o.cls==='mage')ang=.12;
  if(fl&&!aimd)ang=-ang;if(dual&&ang2===null){ang2=(o.pose?ang:-ang*.6-(fl?-1:1)*(hm?.5:.75));if(o.pose)ang2=ang+(fl?-.35:.35)}const drawW=(ang,kScale,gm,ox,oy)=>{ctx.save();ctx.translate(SX(hx)+(ox|0),SY(hy)+(oy|0));ctx.rotate(ang);if(mir)ctx.scale(-1,1);if(kScale!==1)ctx.scale(1,kScale);{const X0=mir?-(w.w-w.gx):-w.gx,Y0=-(o.cls==='samurai'&&!o.pose&&!(o.atk>0)&&!hero?Math.round(w.h*.66):w.gy);if(w.fr){const ph=(time*1.7)%4,i=Math.floor(ph),f=ph-i,sm=f*f*(3-2*f),ga=ctx.globalAlpha;ctx.globalAlpha=ga*gm*(1-sm);ctx.drawImage(w.fr[[0,1,2,1][i]],X0,Y0);ctx.globalAlpha=ga*gm*sm;ctx.drawImage(w.fr[[0,1,2,1][(i+1)%4]],X0,Y0);ctx.globalAlpha=ga}else ctx.drawImage(w.c,X0,Y0)};ctx.restore()};if(dual)drawW(ang2,k2,1,(fl?1:-1)*7,1);if(trail)for(const[ta,tk,tg]of trail)if(tg>0)drawW(ta,tk,tg);drawW(ang,kScale,1)}}
 ctx.globalAlpha=1}
function samSweep(c,s,big){const e=big?s*s*s*(s*(s*6-15)+10):1-(1-s)*(1-s);let ph,k=1;if(big){if(c===1)ph=-.3-(Math.PI+.9)*e;else if(c===2){ph=-6.2832*1.3*e;k=1.35}else ph=4-(4+.7)*e;k*=1.25}else{if(c===1)ph=-.15-(Math.PI+.2)*e;else if(c===2){ph=-6.2832*e;k=1.18}else ph=3.4-(3.4+.2)*e}
 const dx=Math.cos(ph),dy=Math.sin(ph)*.62-.3,len=Math.hypot(dx,dy);return{ang:Math.atan2(dx,-dy),k:Math.max(.5,Math.min(big?1.6:1.1,len))*k}}
function drawWings(px,py,o){const fa=Math.sin(time*2.6)*.12+(o.atk>0?.28:0),pal=[['#8a6a28','#ffe890','#fff4c8'],['#a88a3a','#fff0b8','#ffffff']];
 for(const s of[-1,1])for(let layer=0;layer<2;layer++)for(let i=0;i<8;i++){const u=i/7,th=-1.15+u*1.95+fa*(1-u*.5),L=(16+Math.sin(u*Math.PI*.85+.25)*20+u*4)*(layer?.6:1),ca=Math.cos(th)*s,sa=Math.sin(th),x0=px+s*3,y0=py+(layer?2:0),x1=x0+ca*L,y1=y0+sa*L,c=pal[layer];
  pline(x0,y0,x1,y1,c[0],4);pline(x0,y0,x1,y1,c[1],3);pline(x0,y0,x1,y1,c[2],1)}
 ctx.globalAlpha=.16+.07*Math.sin(time*4);disc(px,py+2,12,'#ffd060');ctx.globalAlpha=1;
 if(Math.random()<.5)parts.push({x:o.x+rnd(-34,34),y:o.y-rnd(10,44),vx:rnd(-12,12),vy:-rnd(12,40),t:1,m:1,c:pick(['#fff4c8','#ffd060','#ffffff']),g:-8,s:2})}
const actorMe=()=>({spr:me.sprint,rc:me.rdCast||0,hero:1,hd:me.eq.h,aim:(me.atkT>0&&me.aim!==undefined)?me.aim:undefined,am:me.atkM||.3,pose:me.pose?me.pose.k:'',pp:me.pose?1-me.pose.t/me.pose.m:0,air:me.air?Math.sin((1-me.air.t/me.air.m)*Math.PI)*46:0,cmb:me.cmb|0,x:me.x,y:me.y,spec:personSpec(me),face:me.face,mv:me.moving,wk:me.wk,atk:me.atkT,cls:me.cls,w:me.eq.w|0,mt:me.riding&&me.sc==='w'?me.eq.m:'',blink:me.ifr>.05&&me.ifr<=.75&&me.ifrMax<1&&Math.floor(time*16)%2,hurt:0,seed:0});
const EGL=(x,y,r,c,a)=>{ctx.globalAlpha=a;ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(SX(x),SY(y),r,r*.72,0,0,6.2832);ctx.fill()};
function drawTels(){for(const q of tels){if(q.sc!==me.sc)continue;const p=Math.min(1,q.age/q.t),post=q.age>q.t,fl=post?Math.max(0,1-(q.age-q.t)/.3):0,pulse=.5+.5*Math.sin(time*26);
 ctx.save();
 if(q.k==='c'||q.k==='d'){const R1=q.k==='c'?q.r:q.r1,R0=q.k==='d'?q.r0:0;
  if(!post){ctx.globalAlpha=.14+.1*pulse;ctx.fillStyle='#ff2a1a';ctx.beginPath();ctx.ellipse(SX(q.x),SY(q.y),R1,R1*.72,0,0,6.2832);if(R0){ctx.ellipse(SX(q.x),SY(q.y),R0,R0*.72,0,0,6.2832);ctx.fill('evenodd')}else ctx.fill();
   ctx.globalAlpha=.3+.2*p;ctx.fillStyle='#ff5a2a';ctx.beginPath();const pr=R0+(R1-R0)*p;ctx.ellipse(SX(q.x),SY(q.y),pr,pr*.72,0,0,6.2832);if(R0){ctx.ellipse(SX(q.x),SY(q.y),R0,R0*.72,0,0,6.2832);ctx.fill('evenodd')}else ctx.fill();
   ctx.globalAlpha=.9;ctx.strokeStyle='#ff4a3a';ctx.lineWidth=1;for(const r of R0?[R0,R1]:[R1]){ctx.beginPath();ctx.ellipse(SX(q.x)+.5,SY(q.y)+.5,r,r*.72,0,0,6.2832);ctx.stroke()}}
  else{ctx.globalAlpha=fl*.6;ctx.fillStyle='#fff2c0';ctx.beginPath();ctx.ellipse(SX(q.x),SY(q.y),R1,R1*.72,0,0,6.2832);if(R0){ctx.ellipse(SX(q.x),SY(q.y),R0,R0*.72,0,0,6.2832);ctx.fill('evenodd')}else ctx.fill()}}
 else{const c=Math.cos(q.a),s=Math.sin(q.a),nx=-s*q.w/2,ny=c*q.w/2,x0=SX(q.x),y0=SY(q.y),x1=x0+c*q.len,y1=y0+s*q.len,L=post?1:p;
  const poly=(l,al,col)=>{ctx.globalAlpha=al;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x0+nx,y0+ny);ctx.lineTo(x0+c*q.len*l+nx,y0+s*q.len*l+ny);ctx.lineTo(x0+c*q.len*l-nx,y0+s*q.len*l-ny);ctx.lineTo(x0-nx,y0-ny);ctx.closePath();ctx.fill()};
  if(!post){poly(1,.14+.1*pulse,'#ff2a1a');poly(L,.35,'#ff5a2a');ctx.globalAlpha=.9;ctx.strokeStyle='#ff4a3a';ctx.beginPath();ctx.moveTo(x0+nx,y0+ny);ctx.lineTo(x1+nx,y1+ny);ctx.lineTo(x1-nx,y1-ny);ctx.lineTo(x0-nx,y0-ny);ctx.closePath();ctx.stroke()}
  else poly(1,fl*.6,'#fff2c0')}
 ctx.restore();ctx.globalAlpha=1}}
function drawEps(){for(const p of eps){if(p.sc!==me.sc)continue;const x=SX(p.x),y=SY(p.y);ctx.globalAlpha=.3;ctx.fillStyle='#ff5a2a';ctx.fillRect(x-6,y-6,12,12);ctx.globalAlpha=.6;ctx.fillStyle='#ff8a3a';ctx.fillRect(x-4,y-4,8,8);ctx.globalAlpha=1;ctx.fillStyle='#ffd34d';ctx.fillRect(x-2,y-2,4,4);ctx.fillStyle='#fff';ctx.fillRect(x-1,y-1,2,2);
  if(Math.random()<.5)parts.push({x:p.x-p.vx*.02,y:p.y-p.vy*.02,vx:0,vy:0,t:.25,m:.25,c:'#ff6a3a',g:0,s:2})}}
function drawGuide(){const g=gs.guide;if(!g||gs.mode==='title')return;
 const mark=(r,col,main)=>{if(!r)return;const sx=SX(r.x),sy=SY(r.y),pad=18,bob=Math.sin(time*5)*2;
  if(sx>pad&&sx<LW-pad&&sy>pad+18&&sy<LH-pad){
   if(main){ctx.globalAlpha=.55+.25*Math.sin(time*6);ctx.strokeStyle=col;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(sx+.5,sy+.5,13+Math.sin(time*4)*2,9,0,0,6.2832);ctx.stroke();ctx.globalAlpha=1}
   const y=sy-(main?40:34)+bob;ctx.fillStyle='#0a0710';ctx.beginPath();ctx.moveTo(sx-6,y-1);ctx.lineTo(sx+6,y-1);ctx.lineTo(sx,y+9);ctx.closePath();ctx.fill();
   ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(sx-4,y);ctx.lineTo(sx+4,y);ctx.lineTo(sx,y+7);ctx.closePath();ctx.fill();
   if(main)txt(r.label,sx,y-4,col,F8)}
  else if(main){const cx=LW/2,cy=LH/2,a=Math.atan2(sy-cy,sx-cx),k=Math.min((LW/2-pad)/Math.abs(Math.cos(a)||1e-6),(LH/2-pad-12)/Math.abs(Math.sin(a)||1e-6)),ex=cx+Math.cos(a)*k,ey=cy+Math.sin(a)*k+4;
   ctx.save();ctx.translate(ex,ey);ctx.rotate(a);const o=Math.sin(time*6)*2;ctx.fillStyle='#0a0710';ctx.beginPath();ctx.moveTo(11+o,0);ctx.lineTo(-6+o,-8);ctx.lineTo(-3+o,0);ctx.lineTo(-6+o,8);ctx.closePath();ctx.fill();
   ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(9+o,0);ctx.lineTo(-4+o,-6);ctx.lineTo(-2+o,0);ctx.lineTo(-4+o,6);ctx.closePath();ctx.fill();ctx.restore();
   const lx=clamp(ex-Math.cos(a)*30,40,LW-40),ly=clamp(ey-Math.sin(a)*22,26,LH-14);txt(r.label+' '+guideStr(r),lx,ly,col,F8)}};
 for(const s of g.side)mark(s.r,'#7ae0f0',false);mark(g.main,'#ffd34d',true)}
const HBT=new Map();
function hTint(c,col,a){let m=HBT.get(c);if(!m){m={};HBT.set(c,m)}const k=col+a;if(m[k])return m[k];const o=document.createElement('canvas');o.width=c.width;o.height=c.height;const x=o.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,o.width,o.height);m[k]=o;return o}
function drawHBoss(e,E){const p=HEROP(),H=E.H;if(!p){disc(SX(e.x),SY(e.y)-20,14,H.tint);return}
 const S=H.sc||1.5,fl=e.fx<0,act=!!(e.mv&&e.mt>0);let k='walk',i=Math.floor(time*6+e.an)%4;if(act){k='atk';i=Math.floor(time*9+e.an)%3}
 const fr=p[k][i],h=p.hand[k][i],fc=HEROD.fc[k][i],img=hTint(fr,H.tint,H.ta),ph=E.hu&&e.t===16?(e.hp<emax(e)*.33?3:e.hp<emax(e)*.66?2:1):1;
 ctx.save();ctx.translate(SX(e.x),SY(e.y)+(e.dash>0?-3:0));if(fl)ctx.scale(-1,1);ctx.scale(S,S);const ga=e.s===3?.18:1;
 const fx=fc[0]-p.ax,fy=fc[1]-p.ay;
 if(H.acc==='master'||H.acc==='brother'||H.acc==='hood'){ctx.globalAlpha=(.18+.08*Math.sin(time*5))*ga;ctx.fillStyle=H.acc==='brother'?(ph>1?'#ff5a1a':'#c02030'):H.acc==='hood'?'#3a1a6a':'#8a5aff';ctx.beginPath();ctx.ellipse(0,-p.ay*.45,16,26,0,0,6.2832);ctx.fill()}
 ctx.globalAlpha=ga;ctx.drawImage(img,-p.ax,-p.ay);
 if(e.hurt>0){ctx.globalAlpha=.7;ctx.drawImage(SPR.white(fr),-p.ax,-p.ay);ctx.globalAlpha=ga}
 const R=(x,y,w,hh,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(fx+x),Math.round(fy+y),w,hh)};
 switch(H.acc){
  case'oni':R(-5,-11,2,4,'#e03a2a');R(4,-11,2,4,'#e03a2a');R(-6,-13,1,2,'#ffd0a0');R(5,-13,1,2,'#ffd0a0');R(-3,0,7,1,'#c0302a');break;
  case'yagyu':R(-5,-7,11,1,'#e8e0d0');R(5,-6,3,1,'#e8e0d0');break;
  case'mask':R(-3,-6,8,11,'#f4f4f8');R(-4,-4,10,7,'#f4f4f8');R(-1,-2,2,1,'#14101c');R(3,-2,2,1,'#14101c');R(0,2,4,1,'#b3282d');R(-3,-6,8,1,'#d8d8e0');break;
  case'crescent':for(let j=-7;j<=7;j++){const yy=-12-Math.round(Math.sqrt(Math.max(0,49-j*j))*.55);R(j,yy,1,2,'#ffd34d')}R(-1,-11,3,2,'#ffd34d');R(2,-3,3,2,'#0a0a10');break;
  case'antler':R(-4,-12,1,5,'#2a1a0a');R(-6,-14,1,3,'#2a1a0a');R(-3,-15,1,3,'#2a1a0a');R(4,-12,1,5,'#2a1a0a');R(6,-14,1,3,'#2a1a0a');R(3,-15,1,3,'#2a1a0a');R(-5,-8,11,1,'#c8a050');break;
  case'hood':R(-6,-10,12,6,'#0a0a10');R(-5,3,10,2,'#b3282d');R(-9-Math.round(Math.sin(time*7)*2),4,5,1,'#b3282d');R(2,-3,3,1,'#ff3a3a');break;
  case'master':R(-5,-9,10,3,'#c8c8c8');R(-1,2,5,6,'#e8e8e8');R(0,8,3,2,'#d0d0d0');break;
  case'brother':R(-3,-6,5,11,'#f0f0f4');R(-1,-2,2,1,'#14101c');R(1,-6,1,4,'#2a2028');R(0,-2,1,3,'#2a2028');R(1,1,1,4,'#2a2028');break}
 const wps=e.t===16?(ph===1?[12,12]:ph===2?[9]:[0]):H.wp;
 for(let j=0;j<wps.length;j++){const hx=h.x-p.ax+(j?-7:0),hy=h.y-p.ay+(j?2:0);let ang=act?(-1.3+((time*7+j*1.3)%3.4)):.95+Math.sin(time*2.2+j)*.07+(j?-.55:0);
  ctx.save();ctx.translate(hx,hy);ctx.rotate(ang);
  if(wps[j]==='spear'){ctx.rotate(.5);ctx.fillStyle='#3a2414';ctx.fillRect(-1,-52,3,70);ctx.fillStyle='#c8c8d4';ctx.fillRect(-2,-64,5,12);ctx.fillStyle='#fff';ctx.fillRect(0,-64,1,11);ctx.fillStyle='#b3282d';ctx.fillRect(-3,-52,7,2);ctx.restore();continue}
  const w=SPR.weapon('samurai',wps[j]),ws=(H.ws||1)*(e.t===16&&ph===2?1.35:1);ctx.scale(ws,ws);
  if(e.t===16&&ph===3)ctx.drawImage(w.c,0,Math.round(w.h*.55),w.w,Math.round(w.h*.45),-w.gx,-w.gy+Math.round(w.h*.55),w.w,Math.round(w.h*.45));
  else ctx.drawImage(w.fr?w.fr[0]:w.c,-w.gx,-w.gy);ctx.restore()}
 ctx.restore();ctx.globalAlpha=1}
function drawEnemy(e){if(e.pv)return;const E=ET[e.t];if(e.wd===3){if(e.hurt>0){ctx.globalAlpha=.35;ctx.fillStyle='#fff';ctx.fillRect(SX(e.x)-7,SY(e.y)-36,14,34);ctx.globalAlpha=1}return}if(e.wd){drawWd(e);return}if(E.dm){shadowAt(e.x,e.y,10);const x=SX(e.x),y=SY(e.y),sw=e.hurt>0?Math.sin(time*60)*2:0;ctx.fillStyle='#5a3a26';ctx.fillRect(x-1,y-34,3,34);ctx.fillRect(x-12+sw,y-28,24,3);ctx.fillStyle='#d8b860';ctx.fillRect(x-7+sw,y-36,14,22);ctx.fillStyle='#b8984a';ctx.fillRect(x-7+sw,y-26,14,2);ctx.fillStyle='#e8d090';ctx.fillRect(x-5+sw,y-44,10,9);ctx.fillStyle='#b3282d';ctx.fillRect(x-3+sw,y-30,6,6);ctx.fillStyle='#fff';ctx.fillRect(x-1+sw,y-28,2,2);if(e.hurt>0){ctx.globalAlpha=.6;ctx.fillStyle='#fff';ctx.fillRect(x-7+sw,y-44,14,30);ctx.globalAlpha=1}return}
 if(E.hu){shadowAt(e.x,e.y,22);drawHBoss(e,E)}else{const s=SPR.enemy(e.t),fl=e.fx<0,fr=s.frames[Math.floor(time*6+e.an)%4];
 shadowAt(e.x,e.y,Math.min(40,e.r));
 const lp=e.s===3,bob=e.dash>0?-3:0;ctx.globalAlpha=lp?.18:e.stun>0?.85:1;blit(fr,e.x,e.y+bob,s.ax,s.ay,fl);
 if(e.hurt>0){ctx.globalAlpha=.75;blit(SPR.white(fr),e.x,e.y+bob,s.ax,s.ay,fl)}}
 if(e.slow>0){ctx.globalAlpha=.35;ctx.fillStyle='#8ad0ff';ctx.fillRect(SX(e.x)-6,SY(e.y)-e.r,12,e.r)}
 if(e.burn){ctx.globalAlpha=.8;ctx.fillStyle=e.burn.c||'#ff8a2a';ctx.fillRect(SX(e.x)-1+Math.round(Math.sin(time*20)*3),SY(e.y)-e.r*1.5,2,3)}
 ctx.globalAlpha=1;
 if(!E.boss&&!E.hu&&e.hp<emax(e)){const s=SPR.enemy(e.t),w=Math.min(26,Math.max(16,e.r*1.6)),x=SX(e.x)-w/2,y=SY(e.y)-s.ay-3;ctx.fillStyle='#0a0710';ctx.fillRect(x-1,y-1,w+2,4);ctx.fillStyle='#5a1a1a';ctx.fillRect(x,y,w,2);ctx.fillStyle='#e04a3a';ctx.fillRect(x,y,Math.max(1,w*e.hp/emax(e)),2)}
 if(E.boss&&e.ph>1){ctx.globalAlpha=.16+.1*Math.sin(time*8);ctx.fillStyle=e.ph>2?'#ff2a2a':'#ff8a2a';ctx.beginPath();ctx.ellipse(SX(e.x),SY(e.y)-e.r*.5,e.r*1.05,e.r*1.25,0,0,6.2832);ctx.fill();ctx.globalAlpha=1}}
function drawNpc(n){const sp=n.look,p=SPR.person(sp),fl=n.dir<0,fr=n.mv?p.walk[Math.floor(n.wk)%4]:p.idle[Math.floor(time*1.6+n.x)%2];
 shadowAt(n.x,n.y,9);blit(fr,n.x,n.y,p.ax,p.ay,fl);
 const q=QUEST[me.q];let mark=null;if(q.npc===n.id)mark='!';else for(const id in SQ){if(SQ[id].g===n.id&&sqState(id)===0&&!(SQ[id].after&&sqState(SQ[id].after)<3)&&!(SQ[id].lv&&me.lv<SQ[id].lv))mark='?';else if((SQ[id].g===n.id&&(sqState(id)===2||(sqState(id)===1&&SQ[id].need&&has(SQ[id].need.item,SQ[id].need.n))))||(SQ[id].to===n.id&&sqState(id)===1&&has(SQ[id].give.item)))mark='!'}
 const d=dist(n.x,n.y,me.x,me.y);
 if(mark){const by=SY(n.y)-p.ay-6+Math.round(Math.sin(time*5)*2);txt(mark,SX(n.x),by,mark==='!'?'#ffd34d':'#7ad0ff',F14)}
 else if(n.shop){const ic=SPR.iconItem(n.shop==='gem'?'coin':n.shop==='smith'?'potion':'package');ctx.drawImage(ic,SX(n.x)-9,SY(n.y)-p.ay-16+Math.round(Math.sin(time*4)*1))}
 if(d<84||n.main&&d<150)txt(n.name,SX(n.x),SY(n.y)-p.ay-(mark?18:4),n.main?'#ffd34d':'#f0e6d0',F8)}
function drawRemote(r){const spec=personSpec(r);drawActor({hero:1,hd:r.hd,aim:r.atk>0?r.aim:undefined,am:r.am||.3,x:r.x,y:r.y,spec,face:r.f,mv:r.mv,wk:r.wk,atk:r.atk||0,cls:r.c==='samurai'?'samurai':'samurai',w:r.w,mt:r.mt,seed:1});txt(r.n,SX(r.x),SY(r.y)-48-(r.mt?10:0),'#8ad8ff',F8)}
function drawProp(o,k){const p=SPR.prop(k);blit(p.c,o.x,o.y,p.ax,p.ay)}

/* ---- 特效繪製 ---- */
let PXT=null;function drawVfx(v){const p=1-v.t/v.m,a=Math.max(0,v.t/v.m);
 if(v.k==='sp'){const im=FXI[v.n],d=FXS[v.n];if(!im||!im.complete||!im.naturalWidth)return;const K=p<.42?0:(p-.42)/.58,w=v.w*(.8+.35*Math.min(1,p*2.2))*(1-K*.14),h=w*d.h/d.w;ctx.save();ctx.globalAlpha=1;ctx.translate(SX(v.x),SY(v.y));ctx.rotate(v.a-d.b);if(v.fy)ctx.scale(1,-1);if(v.fl)ctx.scale(-1,1);
  if(K<=0){ctx.drawImage(im,-w/2,-h/2,w,h)}else{const pw=Math.max(3,Math.round(w/2.5)),ph=Math.max(2,Math.round(h/2.5)),c=PXT||(PXT=document.createElement('canvas'));c.width=pw;c.height=ph;const g=c.getContext('2d');g.drawImage(im,0,0,pw,ph);const id=g.getImageData(0,0,pw,ph),dd=id.data;for(let y=0;y<ph;y++)for(let x=0;x<pw;x++){const q=(y*pw+x)*4;if(dd[q+3]){dd[q+3]=dd[q+3]>70?255:0;if(((x*73856093^y*19349663^(v.x|0))>>>0)%100<K*118)dd[q+3]=0}}g.putImageData(id,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(c,-pw*1.25,-ph*1.25,pw*2.5,ph*2.5);if(K<.9){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.34*(1-K);ctx.drawImage(c,-pw*1.42,-ph*1.42,pw*2.84,ph*2.84);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}}
  ctx.restore();return}
 if(v.k==='iline'){const x1=SX(v.x),y1=SY(v.y),x2=SX(v.x2),y2=SY(v.y2),w=Math.max(1,Math.round(7*a));ctx.globalAlpha=Math.min(1,a*1.5);ctx.lineCap='butt';
  ctx.strokeStyle='#ffd34d';ctx.lineWidth=w+2;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.globalAlpha=1;return}
 if(v.k==='xcut'){const L=18*(.5+p),x=SX(v.x),y=SY(v.y);ctx.globalAlpha=a;ctx.lineWidth=2;for(const s of[1,-1]){ctx.strokeStyle=v.pal[1];ctx.beginPath();ctx.moveTo(x-L,y-L*s);ctx.lineTo(x+L,y+L*s);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-L,y-L*s);ctx.lineTo(x+L,y+L*s);ctx.stroke();ctx.lineWidth=2}ctx.globalAlpha=1;return}
 if(v.k==='crack'){const n=9;ctx.globalAlpha=Math.min(1,a*1.6);ctx.strokeStyle='#1a1018';ctx.lineWidth=2;const R0=v.r*Math.min(1,p*3);for(let i=0;i<n;i++){const an=i*6.2832/n+v.seed;let x=SX(v.x),y=SY(v.y);ctx.beginPath();ctx.moveTo(x,y);for(let k=1;k<=4;k++){const r=R0*k/4*(.8+((i*7+k*3)%5)/12),aa=an+Math.sin(v.seed+i+k)*.25;ctx.lineTo(SX(v.x)+Math.cos(aa)*r,SY(v.y)+Math.sin(aa)*r*.72)}ctx.stroke()}ctx.strokeStyle='#ffec7a';ctx.lineWidth=1;for(let i=0;i<n;i++){const an=i*6.2832/n+v.seed;ctx.beginPath();ctx.moveTo(SX(v.x),SY(v.y));ctx.lineTo(SX(v.x)+Math.cos(an)*R0*.7,SY(v.y)+Math.sin(an)*R0*.7*.72);ctx.stroke()}ctx.globalAlpha=1;return}
 if(v.k==='shadowbind'){const x=SX(v.x),y=SY(v.y);ctx.globalAlpha=Math.min(1,a*2)*.9;ctx.strokeStyle='#a06aff';ctx.lineWidth=1;for(let i=0;i<4;i++){const r=v.r+4+i*3,o=time*4+i;ctx.beginPath();ctx.ellipse(x,y,r,r*.5,0,o,o+2.2);ctx.stroke()}ctx.fillStyle='#4a2a8a';ctx.globalAlpha=.35*a;ctx.beginPath();ctx.ellipse(x,y,v.r+6,(v.r+6)*.5,0,0,6.2832);ctx.fill();ctx.globalAlpha=1;return}
 if(v.k==='spark'){const n=v.big?9:6,L=(v.big?20:11)*(.4+p);ctx.globalAlpha=a;for(let i=0;i<n;i++){const an=v.a+i*6.2832/n+(i%2)*.2,l=L*(i%2?.6:1);ctx.fillStyle=i%2?'#ffd34d':'#fff';for(let k=3;k<l;k+=2)ctx.fillRect(Math.round(SX(v.x)+Math.cos(an)*k),Math.round(SY(v.y)+Math.sin(an)*k*.8),k<l*.5?2:1,k<l*.5?2:1)}ctx.fillStyle='#fff';ctx.fillRect(SX(v.x)-2,SY(v.y)-2,4,4);ctx.globalAlpha=1;return}
 if(v.k==='rays'){const r=v.r*Math.sqrt(p),r0=r*.35,x=SX(v.x),y=SY(v.y);ctx.globalAlpha=Math.min(1,a*1.6);for(let i=0;i<v.n;i++){const an=v.a0+i*6.2832/v.n,l=(i%2?.7:1);pline(x+Math.cos(an)*r0*l,y+Math.sin(an)*r0*.72*l,x+Math.cos(an)*r*l,y+Math.sin(an)*r*.72*l,v.pal[i%3===0?0:1],i%2?1:2)}ctx.globalAlpha=1;return}
 if(v.k==='shock'){const r=v.r*Math.sqrt(p),x=SX(v.x),y=SY(v.y);ctx.globalAlpha=a*.35;ctx.fillStyle=v.pal[0];ctx.beginPath();ctx.ellipse(x,y,r,r*.72,0,0,6.2832);ctx.fill();ctx.globalAlpha=Math.min(1,a*1.5);ctx.strokeStyle=v.pal[1];ctx.lineWidth=Math.max(1,Math.round(5*a));ctx.beginPath();ctx.ellipse(x,y,r,r*.72,0,0,6.2832);ctx.stroke();ctx.strokeStyle=v.pal[0];ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y,r*.92,r*.66,0,0,6.2832);ctx.stroke();ctx.globalAlpha=1;return}
 if(v.k==='rune'){const r=v.r*(.6+.4*Math.min(1,p*3)),rot=time*5;ctx.globalAlpha=Math.min(1,a*1.6);ctx.strokeStyle=v.pal[1];ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(SX(v.x)+.5,SY(v.y)+.5,r,r*.6,0,0,6.2832);ctx.stroke();ctx.beginPath();ctx.ellipse(SX(v.x)+.5,SY(v.y)+.5,r*.7,r*.42,0,0,6.2832);ctx.stroke();
  for(let i=0;i<8;i++){const an=rot+i*.7854;ctx.fillStyle=i%2?v.pal[0]:v.pal[2];ctx.fillRect(Math.round(SX(v.x)+Math.cos(an)*r)-1,Math.round(SY(v.y)+Math.sin(an)*r*.6)-1,3,3)}
  ctx.globalAlpha=a*.2;ctx.fillStyle=v.pal[1];ctx.beginPath();ctx.ellipse(SX(v.x),SY(v.y),r,r*.6,0,0,6.2832);ctx.fill();ctx.globalAlpha=1;return}
 if(v.k==='slash'){const head=v.a-v.span/2+v.span*Math.min(1,p*1.7),tail=Math.max(v.a-v.span/2,head-v.span*.65);arcPx(v.x,v.y,tail,head,v.r*(.82+.18*p),v.pal,Math.max(3,v.r*.1),a)}
 else if(v.k==='ring'){const r=v.r*Math.sqrt(p),n=Math.max(12,Math.floor(r*.9));ctx.globalAlpha=Math.min(1,a*1.4);for(let i=0;i<n;i++){const an=i/n*6.2832,x=SX(v.x)+Math.cos(an)*r,y=SY(v.y)+Math.sin(an)*r*.72;ctx.fillStyle=v.pal[i%3===0?0:1];ctx.fillRect(Math.round(x),Math.round(y),2,2)}
  ctx.globalAlpha=a*.12;ctx.fillStyle=v.pal[1];ctx.beginPath();ctx.ellipse(SX(v.x),SY(v.y),r,r*.72,0,0,6.2832);ctx.fill();ctx.globalAlpha=1}
 else if(v.k==='bolt'){ctx.globalAlpha=Math.min(1,a*2);const P=v.pts;for(let i=1;i<P.length;i++){pline(SX(P[i-1][0]),SY(P[i-1][1]),SX(P[i][0]),SY(P[i][1]),'#b8801a',4)}for(let i=1;i<P.length;i++){pline(SX(P[i-1][0]),SY(P[i-1][1]),SX(P[i][0]),SY(P[i][1]),'#ffec7a',2)}for(let i=1;i<P.length;i++){pline(SX(P[i-1][0]),SY(P[i-1][1]),SX(P[i][0]),SY(P[i][1]),'#fff',1)}
  if(!v.flat){disc(SX(v.x),SY(v.y),Math.round(10*(1-a)+4),'#fff8c0');ctx.globalAlpha=a*.5;disc(SX(v.x),SY(v.y),Math.round(16*p+6),'#ffec7a')}ctx.globalAlpha=1}
 else if(v.k==='pillar'){const h=210*Math.min(1,p*3),w=Math.max(2,Math.round(26*(1-p*.6)));ctx.globalAlpha=a*.55;const x=SX(v.x),y=SY(v.y);ctx.fillStyle=v.pal[2];ctx.fillRect(x-w/2-2,y-h,w+4,h);ctx.fillStyle=v.pal[1];ctx.fillRect(x-w/2,y-h,w,h);ctx.fillStyle=v.pal[0];ctx.fillRect(x-w/4,y-h,Math.max(1,w/2),h);ctx.globalAlpha=1;if(Math.random()<.6)parts.push({x:v.x+rnd(-12,12),y:v.y,vx:0,vy:rnd(-90,-40),t:.6,m:.6,c:v.pal[0],g:0,s:2})}
 else if(v.k==='trail'){const fr=v.fr;if(fr){ctx.globalAlpha=a*.5;blit(SPR.white(fr),v.x,v.y,16,37,v.face<0);ctx.globalAlpha=1}}
 else if(v.k==='kunai'){const y=v.y-(1-p)*80,im=SPR.proj('k',0);ctx.save();ctx.translate(SX(v.x),SY(y));ctx.rotate(1.57);ctx.drawImage(im,-7,-7);ctx.restore()}
 else if(v.k==='meteor'){const x=v.x+(1-p)*90,y=v.y-(1-p)*230,sx=SX(x),sy=SY(y);disc(sx,sy,9,'#b02a10');disc(sx,sy,7,'#ff8a2a');disc(sx,sy,4,'#fff0a0');
  for(let i=0;i<3;i++)parts.push({x,y,vx:rnd(-20,20),vy:rnd(-20,20),t:.4,m:.4,c:pick(['#ff8a2a','#ffd34d','#b02a10']),g:0,s:2});
  ctx.globalAlpha=.3;ctx.fillStyle='#ff3a2a';ctx.beginPath();ctx.ellipse(SX(v.x),SY(v.y),30*p,22*p,0,0,6.2832);ctx.fill();ctx.globalAlpha=1}}
function drawProj(p){let a=Math.atan2(p.vy,p.vx);const x=SX(p.x),y=SY(p.y);
 if(p.kind==='shuri'){ctx.save();ctx.translate(x,y);ctx.rotate(time*30);for(const[c,s]of[['#0a0710',15],['#cfd6e4',13],['#fff',6]]){ctx.fillStyle=c;ctx.beginPath();for(let i=0;i<8;i++){const r=i%2?s*.35:s,an=i*.7854;ctx.lineTo(Math.cos(an)*r,Math.sin(an)*r)}ctx.closePath();ctx.fill()}ctx.fillStyle='#3a2a4a';ctx.fillRect(-2,-2,4,4);ctx.restore();ctx.globalAlpha=.25;disc(x,y,16,'#a06aff');ctx.globalAlpha=1;return}
 if(p.kind==='phx'){ctx.globalAlpha=.3;disc(x,y,22,'#ff6a2a');ctx.globalAlpha=.5;disc(x,y,15,'#ff8a2a');ctx.globalAlpha=1;disc(x,y,9,'#ffd34d');disc(x,y,4,'#fff');
  const fl=Math.sin(time*18)*5;for(const s of[-1,1]){ctx.fillStyle='#ff8a2a';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-Math.cos(a)*10+Math.cos(a+1.57*s)*(26+fl),y-Math.sin(a)*10+Math.sin(a+1.57*s)*(26+fl));ctx.lineTo(x-Math.cos(a)*22,y-Math.sin(a)*22);ctx.closePath();ctx.fill();ctx.fillStyle='#ffd34d';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-Math.cos(a)*8+Math.cos(a+1.57*s)*(15+fl*.6),y-Math.sin(a)*8+Math.sin(a+1.57*s)*(15+fl*.6));ctx.lineTo(x-Math.cos(a)*16,y-Math.sin(a)*16);ctx.closePath();ctx.fill()}
  ctx.fillStyle='#ff3a2a';ctx.beginPath();ctx.moveTo(x-Math.cos(a)*8,y-Math.sin(a)*8);ctx.lineTo(x-Math.cos(a)*40+Math.cos(a+1.57)*5,y-Math.sin(a)*40+Math.sin(a+1.57)*5);ctx.lineTo(x-Math.cos(a)*40-Math.cos(a+1.57)*5,y-Math.sin(a)*40-Math.sin(a+1.57)*5);ctx.fill();return}
 if(p.kind==='wave'){const aa=a;arcPx(p.x+Math.cos(aa)*6,p.y,aa-.9,aa+.9,22,PALX.sam,6,.95);return}
 const im=SPR.proj(p.kind,Math.floor(time*12)%2);ctx.save();ctx.translate(x,y);ctx.rotate(p.kind==='n'?time*25:a);ctx.drawImage(im,-7,-7);ctx.restore();
 if(p.kind==='m'||p.kind==='f'){ctx.globalAlpha=.25;disc(x,y,7,p.kind==='f'?'#ff8a2a':'#ffd34d');ctx.globalAlpha=1}}

/* ================= 主繪製 ================= */
const MM=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const col={[G]:'#44622f',[PATH]:'#9c8255',[ROAD]:'#baa478',[STONE]:'#85827e',[GRAVE]:'#48424f',[BAMBOO]:'#608042',[SWAMP]:'#26413a',[SHRINE]:'#645c50',[LAB]:'#3a3c46',[FARM]:'#7a6641',[WATER]:'#305286',[BRIDGE]:'#8a5a35',[WALL]:'#e8e0cc'};
 for(let y=0;y<H;y++)for(let xx=0;xx<W;xx++){x.fillStyle=col[tm[y*W+xx]]||'#444';x.fillRect(xx,y,1,1)}
 for(const b of B){x.fillStyle=b.k==='keep'?'#3f7a68':b.role&&b.role!=='home'?'#e0a030':'#5a3a2a';x.fillRect(b.tx,b.ty,b.tw,b.th)}return c})();
function drawScene(){tclear();
 const sc=cur,w=sc.id==='w',sh=gs.shake>0?(Math.random()-.5)*gs.shake:0,sh2=gs.shake>0?(Math.random()-.5)*gs.shake:0;
 CX=Math.round(cam.x+sh);CY=Math.round(cam.y+sh2);
 const hiL=sc.id==='lobby'&&!!sc.hi;if(hiL!==!!LB.hiOn){LB.hiOn=hiL;document.body.classList.toggle('lbhi',hiL)}
 if(hiL)ctx.clearRect(0,0,LW,LH);else{ctx.fillStyle='#0e0b14';ctx.fillRect(0,0,LW,LH)}
 const ents=[];
 if(w){const tx0=Math.max(0,CX/T|0),ty0=Math.max(0,CY/T|0),tx1=Math.min(W-1,(CX+LW)/T|0),ty1=Math.min(H-1,(CY+LH)/T|0);
  for(let ty=ty0;ty<=ty1;ty++)for(let tx=tx0;tx<=tx1;tx++){const t=tm[ty*W+tx],px=tx*T-CX,py=ty*T-CY,v=(tx*7+ty*13)&3;
   if(t===BRIDGE){ctx.drawImage(TILEC[WATER][v],px,py);ctx.drawImage(BRIDGEC,px,py)}
   else if(t===WALL){ctx.drawImage(TILEC[WALL][tm[(ty+1)*W+tx]===WALL?0:1],px,py)}
   else{ctx.drawImage((TILEC[t]||TILEC[G])[v],px,py);
    if(t===WATER){const o=Math.sin(time*1.6+tx*.9+ty*.6)*5;ctx.fillStyle='rgba(150,200,255,.22)';ctx.fillRect(px+10+o,py+8+((tx*5+ty*3)%10),12,1);ctx.fillRect(px+3-o,py+22,8,1)}
    else if(t===SWAMP&&(tx+ty)%5===0){ctx.fillStyle='rgba(140,230,200,.18)';ctx.fillRect(px+8+Math.sin(time*2+tx)*3,py+14,8,1)}
    else if(t===LAB&&(tx+ty)%6===0){ctx.fillStyle='rgba(90,220,240,'+(.18+.1*Math.sin(time*3+tx))+')';ctx.fillRect(px+2,py+14,T-4,2)}}}
  // 彼岸花 / 道具貼地
  for(const b of B)if(b.x-60<CX+LW&&b.x+b.w+60>CX&&b.y-440<CY+LH&&b.y+b.h>CY){const s=bspr(b);ents.push({y:b.y+b.h,f:()=>{ctx.drawImage(s.c,Math.round(b.x-s.ox-CX),Math.round(b.y+b.h-s.bot-CY));
    if(b.enter&&b.role&&b.role!=='home'){const dx=b.door.x,dy=b.door.y;ctx.globalAlpha=.5+.3*Math.sin(time*4);ctx.fillStyle='#ffd34d';ctx.fillRect(SX(dx)-4,SY(dy)-2,8,2);ctx.globalAlpha=1}}})}
  for(const d of D){if(d.x<CX-50||d.x>CX+LW+50||d.y<CY-10||d.y>CY+LH+90)continue;const s=dspr(d.k,d.v);ents.push({y:d.y,f:()=>blit(s.c,d.x,d.y,s.ax,s.ay)})}
  for(const f of FLOWERS)if(!f.got&&f.x>CX-30&&f.x<CX+LW+30&&f.y>CY-30&&f.y<CY+LH+30)ents.push({y:f.y,f:()=>drawProp(f,'flower')});
  if(!CATSPOT.got&&(me.sq.cat|0)>=1)ents.push({y:CATSPOT.y,f:()=>drawProp(CATSPOT,'cat')});
 }else{
  const ox=Math.round(-CX),oy=Math.round(-CY);if(hiL)lbDraw(sc);else ctx.drawImage(sc.bg,ox,oy);
  for(const p of sc.props)ents.push({y:p.y,f:()=>drawProp(p,p.k)});
  if(sc.deco)for(const d of sc.deco)if(d.x>CX-220&&d.x<CX+LW+220)ents.push({y:d.y,f:()=>blit(d.c,d.x,d.y,d.ax,d.ay)});
  if(sc.stalls){const ks=['horse','deer','wolf'],ps=['fox','cat','tanuki'];ks.forEach((k,i)=>ents.push({y:2.7*T,f:()=>{const m=SPR.mount(k);ctx.drawImage(m.frames[Math.floor(time*1.5+i)%2*0],Math.round((2.3+i*3)*T-CX-m.ax+16),Math.round(2.9*T-CY-m.ay))}}));ps.forEach((k,i)=>ents.push({y:3.3*T,f:()=>{const m=SPR.pet(k);ctx.drawImage(m.frames[Math.floor(time*2+i)%2],Math.round((10.3+i*1.4)*T-CX-m.ax),Math.round(3.3*T-CY-m.ay))}}))}
 }
 for(const c of CHESTS)if(c.sc===sc.id)ents.push({y:c.y,f:()=>drawProp(c,c.open?'chestOpen':'chest')});
 for(const n of nearNpcs())if(n.x>CX-40&&n.x<CX+LW+40&&n.y>CY-40&&n.y<CY+LH+60)ents.push({y:n.y,f:()=>drawNpc(n)});
 for(const e of vis())if(e.x>CX-120&&e.x<CX+LW+120&&e.y>CY-120&&e.y<CY+LH+160)ents.push({y:e.y,f:()=>drawEnemy(e)});
 for(const r of remotes.values())if(r.sc===me.sc&&me.sc!=='lobby')ents.push({y:r.y,f:()=>drawRemote(r)});
 if(me.sc==='lobby')for(const o of LB.rem.values())ents.push({y:o.y,f:()=>drawLbR(o)});
 for(const a of allies)ents.push({y:a.y,f:()=>{if(a.k==='clone'){ctx.globalAlpha=.7;drawActor({hero:1,hd:me.eq.h,x:a.x,y:a.y,spec:personSpec(me),face:a.face||1,mv:1,wk:time*8,atk:0,cls:me.cls,w:me.eq.w|0,noWpn:0});ctx.globalAlpha=1}else{const im=SPR.crane(Math.floor(time*8)%2);ctx.drawImage(im,SX(a.x)-11,SY(a.y)-9+Math.round(Math.sin(time*6+a.ang)*2));ctx.globalAlpha=.3;disc(SX(a.x),SY(a.y),9,'#ffd34d');ctx.globalAlpha=1}}});
 if(me.eq.p&&PET[me.eq.p])ents.push({y:pet.y,f:drawPetX});
 if(me.chg>0)ents.push({y:me.y-2,f:drawChg});
 if(me.ghost){const gh=me.ghost,gx=me.x-26*me.face,gy=me.y-4+Math.sin(time*3)*2;ents.push({y:gy+.3,f:()=>{ctx.globalAlpha=.25+.1*Math.sin(time*6);ctx.fillStyle=gh.c;ctx.beginPath();ctx.ellipse(SX(gx),SY(gy)-14,18,26,0,0,6.2832);ctx.fill();ctx.globalAlpha=Math.min(.6,gh.t);drawActor({x:gx,y:gy,spec:personSpec(me),face:me.face,mv:0,wk:0,atk:0,cls:me.cls,w:me.eq.w|0,noWpn:0,ga:.6,seed:0});ctx.globalAlpha=1}})}
 if(me.ghosts)for(const g of me.ghosts)ents.push({y:g.y-.2,f:()=>{drawActor({hero:1,x:g.x,y:g.y,spec:personSpec(me),face:g.f,mv:0,wk:0,atk:0,cls:me.cls,w:me.eq.w|0,noWpn:1,mt:g.mt||'',ga:.32*g.t/.22,seed:0})}});
 if(!me.dead||me.dead>2.8)ents.push({y:me.y+.1,f:()=>{if(me.sit)drawSit(actorMe(),me.tea>0?1-me.tea/2.4:-1);else drawActor(actorMe());if(me.ga>0){ctx.globalAlpha=me.ga*.8;ctx.strokeStyle='#fff6c0';ctx.beginPath();ctx.ellipse(SX(me.x),SY(me.y)-14,16+(.4-me.ga)*30,20+(.4-me.ga)*30,0,0,6.2832);ctx.stroke();ctx.globalAlpha=1}
  if(me.guard>0){ctx.globalAlpha=.35+.15*Math.sin(time*10);ctx.strokeStyle='#ffd34d';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(SX(me.x),SY(me.y)-12,20,24,0,0,6.2832);ctx.stroke();ctx.globalAlpha=1}
  if(me.buff.atk>0&&Math.random()<.3)parts.push({x:me.x+rnd(-8,8),y:me.y-10,vx:0,vy:-40,t:.5,m:.5,c:'#ff6a5a',g:0,s:1});
  if(me.buff.def>0&&Math.random()<.25)parts.push({x:me.x+rnd(-9,9),y:me.y-4,vx:0,vy:-22,t:.5,m:.5,c:'#9ad0ff',g:0,s:2});
  if(me.buff.rate>0&&Math.random()<.25)parts.push({x:me.x+rnd(-9,9),y:me.y-14,vx:rnd(-20,20),vy:-14,t:.4,m:.4,c:'#ffe066',g:0,s:1});
  if(me.buff.crit>0&&Math.random()<.2)parts.push({x:me.x+rnd(-8,8),y:me.y-22,vx:0,vy:-30,t:.45,m:.45,c:'#fff6c0',g:0,s:2});
  if(me.buff.regen>0&&Math.random()<.25)parts.push({x:me.x+rnd(-8,8),y:me.y-6,vx:0,vy:-26,t:.6,m:.6,c:'#7aff9a',g:0,s:2});
  if(me.buff.spd>0&&me.moving&&Math.random()<.5)parts.push({x:me.x,y:me.y,vx:0,vy:-10,t:.4,m:.4,c:'#6ae0a8',g:0,s:2});
  txt(me.name,SX(me.x),SY(me.y)-48-(me.riding?10:0),'#fff6c0',F8);
  if(me.cmbN>=3){const pp=Math.max(0,me.cmbPop||0);me.cmbPop=pp-.016;txt(me.cmbN+' HIT',SX(me.x),SY(me.y)-62-(me.riding?10:0),me.cmbN>=50?'#ff6a3a':me.cmbN>=20?'#ffd34d':'#fff',F10)}
  if(me.riding&&me.stam!==undefined&&(me.stam<99||me.sprint)){const bx=SX(me.x)-12,by=SY(me.y)+5;ctx.fillStyle='#0a0710';ctx.fillRect(bx-1,by-1,26,5);ctx.fillStyle=me.exh?'#a04030':'#4ad88a';ctx.fillRect(bx,by,Math.round(24*me.stam/100),3)}
  if(me.sprint){ctx.globalAlpha=.55;ctx.fillStyle='#fff';for(let i=0;i<4;i++){const ox=-me.face*(20+((time*300+i*37)%40)),oy=-6-i*7;ctx.fillRect(SX(me.x)+ox,SY(me.y)+oy,me.face>0?-10:10,1)}ctx.globalAlpha=1}}});
 else ents.push({y:me.y,f:()=>{blit(SPR.white(SPR.person(personSpec(me)).idle[0]),me.x,me.y+2,16,37,false);txt('…',SX(me.x),SY(me.y)-40,'#fff')}});
 ents.sort((a,b)=>a.y-b.y);for(const e of ents)e.f();
 drawTels();for(const v of vfx)drawVfx(v);
 for(const p of projs)drawProj(p);drawEps();
 for(const z of zonesFx)if(z.k==='pent'){const r=z.r,x=SX(z.x),y=SY(z.y),al=Math.min(1,z.t)*.9,rot=time*.8;ctx.globalAlpha=al*.14;ctx.fillStyle='#ffd34d';ctx.beginPath();ctx.ellipse(x,y,r,r*.62,0,0,6.2832);ctx.fill();ctx.globalAlpha=al;ctx.strokeStyle='#ffd34d';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x+.5,y+.5,r,r*.62,0,0,6.2832);ctx.stroke();ctx.beginPath();for(let i=0;i<=5;i++){const an=rot+i*4*3.14159/5;const px=x+Math.cos(an)*r*.92,py=y+Math.sin(an)*r*.92*.62;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke();ctx.strokeStyle='#fff';ctx.globalAlpha=al*.5;ctx.beginPath();ctx.ellipse(x+.5,y+.5,r*.55,r*.34,0,0,6.2832);ctx.stroke();ctx.globalAlpha=1}
 for(const z of zonesFx)if(z.k==='smoke'){ctx.globalAlpha=.22*Math.min(1,z.t);ctx.fillStyle='#c4c8d4';ctx.beginPath();ctx.ellipse(SX(z.x),SY(z.y),z.r,z.r*.72,0,0,6.2832);ctx.fill();ctx.globalAlpha=1}
 for(const p of parts){ctx.globalAlpha=Math.min(1,p.t/p.m*1.6);ctx.fillStyle=p.c;ctx.fillRect(SX(p.x),SY(p.y),p.s,p.s)}ctx.globalAlpha=1;
 ctx.globalAlpha=1;if(me.sc==='ug'&&!me.dead){{const px=SX(me.x),py=SY(me.y)-12,g=ctx.createRadialGradient(px,py,34,px,py,120);g.addColorStop(0,'rgba(2,2,10,0)');g.addColorStop(1,'rgba(2,2,10,.94)');ctx.fillStyle=g;ctx.fillRect(0,0,LW,LH)}}
 drawWx();
 if(gs.cutTint==='night'){ctx.fillStyle='rgba(8,8,30,.6)';ctx.fillRect(0,0,LW,LH)}else if(gs.cutTint==='fire'){ctx.fillStyle='rgba(255,70,20,'+(.22+.06*Math.sin(time*9))+')';ctx.fillRect(0,0,LW,LH)}
 if(me.sc==='ten'&&me.q>=16&&!me.end){ctx.fillStyle='rgba(255,80,20,'+(.09+.05*Math.sin(time*7)+.03*Math.sin(time*13))+')';ctx.fillRect(0,0,LW,LH);if(Math.random()<.6)parts.push({x:CX+Math.random()*LW,y:CY+LH,vx:rnd(-20,20),vy:-rnd(40,110),t:1.6,m:1.6,c:pick(['#ff8a2a','#ffd34d','#ff4a1a']),g:-10,s:2})}
 for(const f of floats){ctx.globalAlpha=Math.min(1,f.t*3);txt(f.txt,SX(f.x),SY(f.y),f.c,f.big?F14:'bold 10px "DotGothic16","Noto Sans TC",sans-serif')}ctx.globalAlpha=1;
 // 區域色調
 if(w){const z=zoneAt(me.x,me.y);gs.tint=gs.tint||[0,0,0,0];const tg=z?z.tint:[0,0,0,0];for(let i=0;i<4;i++)gs.tint[i]+=(tg[i]-gs.tint[i])*.05;const t=gs.tint;if(t[3]>.01){ctx.fillStyle='rgba('+(t[0]|0)+','+(t[1]|0)+','+(t[2]|0)+','+t[3].toFixed(3)+')';ctx.fillRect(0,0,LW,LH)}}
 if(gs.flash>0){ctx.fillStyle='rgba(255,246,200,'+Math.min(.7,gs.flash)+')';ctx.fillRect(0,0,LW,LH)}
 if(gs.fade>0){ctx.fillStyle='rgba(10,8,14,'+Math.min(1,gs.fade*3)+')';ctx.fillRect(0,0,LW,LH)}
 if(gs.cine>0){const k=Math.min(1,gs.cine*3),h=Math.round(LH*.11*k);ctx.fillStyle='#000';ctx.fillRect(0,0,LW,h);ctx.fillRect(0,LH-h,LW,h);if(gs.ts<1){ctx.globalAlpha=.18;ctx.fillStyle='#1a2a5a';ctx.fillRect(0,0,LW,LH);ctx.globalAlpha=1}}
 drawGuide();
 // 魔王血條
 {let bb=null,bdd=900;for(const e of vis())if(ET[e.t].boss){const d=dist(e.x,e.y,me.x,me.y);if(d<bdd){bdd=d;bb=e}}
  if(bb){const E=ET[bb.t],bw=Math.min(200,LW-80),x=(LW-bw)/2|0;ctx.fillStyle='#0a0710';ctx.fillRect(x-2,16,bw+4,8);ctx.fillStyle='#4a1414';ctx.fillRect(x,18,bw,4);ctx.fillStyle='#e04a3a';ctx.fillRect(x,18,Math.max(1,bw*bb.hp/emax(bb)),4);ctx.fillStyle='#ff9a8a';ctx.fillRect(x,18,Math.max(1,bw*bb.hp/emax(bb)),1);for(const m of[.33,.66]){ctx.fillStyle='#0a0710';ctx.fillRect(x+Math.round(bw*m),17,1,6)}txt((E.ti?'〈'+E.ti+'〉':'')+E.n+(bb.ph>1?'  【'+['','','激昂','狂暴'][bb.ph]+'】':''),LW/2|0,13,bb.ph>2?'#ff6a5a':'#ffd34d',F10)}}
 if(me.dead){ctx.fillStyle='rgba(60,10,10,.45)';ctx.fillRect(0,0,LW,LH);txt('戰 敗',LW/2|0,LH/2|0,'#ff8a7a',F14);txt('即將在城門復活…',LW/2|0,(LH/2|0)+16,'#f0e6d0',F8)}}
function drawMini(){const c=mctx,mw=mini.width,mh=mini.height;c.imageSmoothingEnabled=false;c.fillStyle='#000';c.fillRect(0,0,mw,mh);
 if(me.sc==='lobby'){lbMap(c,mw,mh,0);return}
 if(me.sc!=='w'){c.fillStyle='#d6ccb4';c.font='bold 26px "Noto Sans TC",sans-serif';c.textAlign='center';c.fillText(cur.name,mw/2,mh/2);return}
 const VWt=192,VHt=VWt*mh/mw,ox=clamp(me.x/T-VWt/2,0,W-VWt),oy=clamp(me.y/T-VHt/2,0,H-VHt),sx=mw/VWt,sy=mh/VHt;c.drawImage(MM,ox,oy,VWt,VHt,0,0,mw,mh);c.save();c.translate(-ox*sx,-oy*sy);
 {const m=gs.guide&&gs.guide.mainRaw,q=m&&(m.sc==='w'?m:m.door);if(q){const qx=q.x/T,qy=q.y/T;if(qx<ox||qx>ox+VWt||qy<oy||qy>oy+VHt){const a=Math.atan2(qy-me.y/T,qx-me.x/T),ex=clamp(me.x/T+Math.cos(a)*VWt,ox+2,ox+VWt-2),ey=clamp(me.y/T+Math.sin(a)*VHt,oy+2,oy+VHt-2);c.fillStyle='#ffd34d';c.fillRect(ex*sx-3,ey*sy-3,6,6)}}}

 c.textAlign='center';c.lineJoin='round';const placed=[];
 const lbl=(t,x,y,f,col)=>{c.font='bold '+f+'px "Noto Sans TC","DotGothic16",sans-serif';const w=c.measureText(t).width+4,r=[x-w/2,y-f,x+w/2,y+3];if(placed.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]))return;placed.push(r);c.lineWidth=4;c.strokeStyle='#000';c.strokeText(t,x,y);c.fillStyle=col;c.fillText(t,x,y)};
 const SHN={tea:'茶屋',gem:'寶玉屋',smith:'鍛冶屋',gear:'裝束屋',stable:'坐騎屋',office:'奉行所',dojo:'道場',ug:'地下入口'};
 for(const b of B){const n=SHN[b.role];if(n)lbl(n,(b.tx+b.tw/2)*sx,b.ty*sy-1,22,'#ffd34d')}
 {const n=npcs.find(n=>n.id==='kannushi');if(n)lbl('⛩祖靈神社',n.x/T*sx,n.y/T*sy-8,22,'#ff9a9a')}
 {const k=B.find(b=>b.k==='keep');lbl('大坂城',(k.tx+k.tw/2)*sx,(k.ty-1)*sy,24,'#ffffff')}
 for(const a of AREAS.concat(ZONES))lbl(a.n.split('・')[0],(a.x0+a.x1)/2*sx,(a.y0+a.y1)/2*sy,20,'#ffe9b0');
 for(const n of npcs)if(n.main&&n.sc==='w'){c.fillStyle='#7ad0ff';c.fillRect(n.x/T*sx-3,n.y/T*sy-3,6,6)}
 for(const s of(gs.guide&&gs.guide.side)||[]){const r=s.raw;if(r&&r.sc==='w'||r&&r.door){const q=r.sc==='w'?r:r.door;c.fillStyle='#7ae0f0';c.fillRect(q.x/T*sx-2,q.y/T*sy-2,4,4)}}
 {const m=gs.guide&&gs.guide.mainRaw;if(m){const q=m.sc==='w'?m:m.door;if(q){const pr=6+(time*6%3|0)*2;c.strokeStyle='#ffd34d';c.lineWidth=2;c.strokeRect(q.x/T*sx-pr,q.y/T*sy-pr,pr*2,pr*2);c.fillStyle='#ffd34d';c.fillRect(q.x/T*sx-4,q.y/T*sy-4,8,8)}}}
 for(const e of enemies)if(ET[e.t].boss&&e.sc==='w'){c.fillStyle='#ff3a3a';c.fillRect(e.x/T*sx-5,e.y/T*sy-5,10,10)}
 for(const r of remotes.values()){if(r.sc!=='w')continue;c.fillStyle='#6aff8a';c.fillRect(r.x/T*sx-3,r.y/T*sy-3,7,7)}
 c.fillStyle=(time*4|0)%2?'#fff':'#ff6a5a';c.fillRect(me.x/T*sx-5,me.y/T*sy-5,10,10);c.restore()}

/* ================= HUD / 介面 ================= */
let hudT=0,lastHot='';
const IUC={};
function iu(key,c){if(!IUC[key])IUC[key]=c.toDataURL();return IUC[key]}
function itemIcon(id){const it=ITEM[id];if(!it)return'';
 if(it.w)return iu('w'+id,SPR.iconWeapon(it.w[0],it.w[1]));if(it.mt==='rdragon')return RDRAGON.icon;if(it.mt==='qilin')return QILIN.icon;if(it.mt)return iu('m'+id,SPR.mount(it.mt).frames[0]);if(it.pt)return iu('p'+id,SPR.pet(it.pt).frames[0]);if(it.h)return iu('h'+id,gearIcon(it.h));
 if(id.startsWith('gem_'))return iu('g'+id,SPR.gem(it.c));return iu('q'+id,SPR.iconItem(it.ic||'scroll'))}
const skillIcon=id=>iu('s'+id,SPR.iconSkill(id));
function imgEl(src,cls){const i=new Image();i.src=src;i.className=cls||'px';i.draggable=false;return i}
function renderHot(){const h=hotbar(),key=h.join(',')+me.cls;if(key===lastHot)return;lastHot=key;const box=$('hot');box.innerHTML='';
 h.forEach((id,i)=>{const b=document.createElement('button');b.className='slot';b.dataset.id=id;b.appendChild(imgEl(skillIcon(id)));const k=document.createElement('em');k.textContent=i+1;b.appendChild(k);const cd=document.createElement('div');cd.className='cd';b.appendChild(cd);b.title=SK[id].n;
  b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();castSlot(i)});box.appendChild(b)})}
function updateHud(){updBuffBar();{const cb=document.body.classList,ci=!!(typeof CUT!=='undefined'&&CUT.on)||gs.mode==='end',dg=gs.mode==='dialog';if(cb.contains('cine')!==ci)cb.toggle('cine',ci);if(cb.contains('talk')!==dg)cb.toggle('talk',dg)}document.body.classList.toggle('uiopen',$('ui').style.display==='flex');if($('ui').style.display==='flex'&&gs.mode==='play')gs.mode='ui';{const r=$('rage');trainInit();const on=gs.mode!=='title'&&!!me.spr.sel;r.style.display=on?'block':'none';if(on){r.firstChild.style.width=me.rage+'%';r.classList.toggle('full',me.rage>=100)}const f=$('tbF');f.style.display=gs.mode!=='title'?'block':'none';f.style.opacity=on&&me.rage>=100?1:.55;f.style.setProperty('--rg',(on?me.rage:0)+'%');f.classList.toggle('full',on&&me.rage>=100)}
 
 $('hName').textContent=me.name+(titleOf()?'・'+titleOf():'');$('hLv').textContent='Lv.'+me.lv+(me.lv>=LVCAP()?(me.lv>=LVMAX?' MAX':' 上限'):'');$('hpb').firstChild.style.width=Math.max(0,me.hp/me.mhp*100)+'%';$('xpb').firstChild.style.width=(me.lv>=LVCAP()?100:me.xp/need(me.lv)*100)+'%';
 $('hHp').textContent=Math.ceil(me.hp)+' / '+me.mhp;$('hGold').textContent=me.gold;$('hSp').style.display=me.sp>0?'inline-block':'none';$('hSp').textContent='技能點 '+me.sp;
 const z=me.sc==='w'?zoneAt(me.x,me.y):null;$('hZone').textContent=me.sc!=='w'?cur.name:z?z.n:(()=>{const tx=me.x/T,ty=me.y/T;const a=AREAS.find(a=>tx>=a.x0&&tx<a.x1&&ty>=a.y0&&ty<a.y1);if(a)return a.n;if(tx>106&&tx<218&&ty>46&&ty<126)return'大坂城';if(tx>82&&tx<242&&ty>126&&ty<202)return'城下町';return'浪華郊外'})();
 renderHot();for(const b of $('hot').children){const id=b.dataset.id,c=me.cd[id]>0?me.cd[id]/(me.cdM[id]||1):0;b.lastChild.style.height=(c*100)+'%';b.classList.toggle('rdy',c<=0)}
 const f=focusT(),p=$('prompt');if(f){p.style.display='block';const tc=document.body.classList.contains('touch');p.textContent=(tc?'▶ ':'E  ')+f.label}else p.style.display='none';{const hd=$('hDur'),du=durOf(wEqId()),sh=du!==null&&du<=50;if(hd){const ds=sh?'':'none';if(hd.style.display!==ds)hd.style.display=ds;if(sh){const tx=du<=0?'武器損壞':'耐久 '+Math.ceil(du)+'%';if(hd.textContent!==tx)hd.textContent=tx;hd.classList.toggle('bad',du<=20)}}const tt=$('tbT');tt.classList.toggle('hot',!!f);const qs=document.querySelectorAll('#quick .qk');for(const b of qs){const n=me.bag[b.dataset.id]|0,sh=n>0?'block':'none';if(b.style.display!==sh)b.style.display=sh;const em=b.lastChild;if(em.textContent!==String(n))em.textContent=n}}
 if(nr)$('code').style.display='flex';
 const ri=$('ride');ri.style.display=me.eq.m&&me.sc==='w'?'inline-block':'none';ri.classList.toggle('on',!!me.riding);{const hv=me.eq.m&&me.sc==='w';$('tbR').style.display=hv?'block':'none';$('tbD').style.display=me.riding?'none':'block';$('tbSp').style.display=hv&&me.riding?'block':'none'}}

/* ---- 彈出視窗 ---- */
const UI={tab:'bag',sel:null,shop:null,npc:null,flt:'all',cv:null};
const rarOf=id=>{const it=ITEM[id];if(!it||it.q)return 0;const p=it.p||0;return p>=900?3:p>=350?2:p>=120?1:0};
const tipEl=()=>$('tipx');
function tipOn(e,h,b){e.onmouseenter=ev=>{const t=tipEl();t.textContent='';const bb=document.createElement('b');bb.textContent=h;t.appendChild(bb);t.appendChild(document.createTextNode(b||''));t.style.display='block'};e.onmousemove=ev=>{const t=tipEl();t.style.left=Math.min(innerWidth-250,ev.clientX+14)+'px';t.style.top=Math.min(innerHeight-90,ev.clientY+14)+'px'};e.onmouseleave=()=>{tipEl().style.display='none'}}
function toggleUI(tab){if(gs.mode==='ui'&&UI.tab===tab)return closeUI();if(gs.mode==='play'){UI.tab=tab;UI.sel=null;gs.mode='ui';renderUI()}}
function closeUI(){tipEl().style.display='none';UI.cv=null;$('ui').style.display='none';if(gs.mode==='ui')gs.mode='play'}
function openShop(kind,n){UI.msg='';UI.tab='shop';UI.shop=kind;UI.npc=n;UI.sel=null;gs.mode='ui';renderUI()}
window.__ui={refresh:()=>{if(gs.mode==='ui'||$('ui').style.display==='flex')renderUI()}};
const statLines=()=>[['攻擊',Math.round(st.atk)],['防禦',Math.round(st.def)+'(減傷 '+Math.round(dmgRed()*100)+'%)'],['生命',me.mhp],['速度',Math.round(spdNow())],['暴擊',Math.round(st.crit*100)+'%'],['攻速',(1/st.rate).toFixed(2)+'/秒']];
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function renderUI(){const ui=$('ui'),box=$('uiBody');ui.style.display='flex';box.innerHTML='';
 const tabs=$('uiTabs');tabs.innerHTML='';
 for(const[k,n]of[['bag','背包 B'],['skill','技能樹 K'],['quest','任務 Q'],['map','地圖 M'],['mount','坐騎 N'],['train','修行 U']]){const b=el('button','tab'+(UI.tab===k?' on':''),(RT.w<640||document.body.classList.contains('touch'))?n.split(' ')[0]:n);b.onclick=()=>{UI.tab=k;UI.sel=null;UI.msg='';renderUI()};tabs.appendChild(b)}
 if(UI.tab==='shop'){const b=el('button','tab on',{gem:'寶玉屋',smith:'鍛冶屋',stable:'坐騎・靈獸屋'}[UI.shop]);tabs.appendChild(b)}
 const g=el('span','gold','金 '+me.gold);tabs.appendChild(g);const x=el('button','tab x','✕');x.onclick=closeUI;tabs.appendChild(x);
 UI.cv=null;tipEl().style.display='none';if(UI.tab==='bag')renderBag(box);else if(UI.tab==='skill')renderSkill(box);else if(UI.tab==='quest')renderQuest(box);else if(UI.tab==='map')renderMap(box);else if(UI.tab==='mount')renderMount(box);else if(UI.tab==='train')renderTrain(box);else renderShop(box)}
function detailBox(id,actions){const d=el('div','detail');if(!id){d.appendChild(el('div','hint','點選物品查看說明'));return d}
 const it=ITEM[id],t=el('div','dt');t.appendChild(imgEl(itemIcon(id),'px big'));const h=el('div');h.appendChild(el('b','rar'+rarOf(id),it.n));h.appendChild(el('div','sm',(it.p?'價格 '+it.p+' G':'')+(it.q?'任務物品':'')));t.appendChild(h);d.appendChild(t);d.appendChild(el('p','',it.d));
 if(it.w){const df=WATK[it.w[1]]-WATK[me.eq.w|0];d.appendChild(el('p','sm',df>0?'比目前武器 +'+df+' 攻擊':df<0?'比目前武器 '+df+' 攻擊':'目前裝備'));const du=durOf(id);if(du===null)d.appendChild(el('p','sm','耐久:不會損耗'));else{const w=el('div','durw'),b=el('div','durb'),f=el('i');f.style.width=(du/DUR.max*100)+'%';if(du<=20)f.style.background='#e04a3a';else if(du<=50)f.style.background='#e0a83a';b.appendChild(f);w.appendChild(el('span','sm','耐久 '+Math.ceil(du)+'/'+DUR.max+(du<=0?'(已損壞:攻擊減半、特性失效)':'')));w.appendChild(b);d.appendChild(w);if(du<DUR.max)d.appendChild(el('p','sm','可到鍛冶屋修理(修理費 '+repairCost(id)+' G)'))}}
 for(const a of actions||[]){const b=el('button','btn'+(a.alt?' alt':''),a.t);b.disabled=!!a.dis;b.onclick=a.f;d.appendChild(b)}return d}
function isEquipped(id){const it=ITEM[id];return it.w?me.eq.w===it.w[1]&&it.w[0]===me.cls:it.mt?me.eq.m===it.mt:it.pt?me.eq.p===it.pt:it.h?me.eq.h===it.h:false}
function renderBag(box){const wrap=el('div','bagw'),left=el('div','left');
 const eq=el('div','eqrow');const mk=(lab,id,sub)=>{const s=el('div','eq');s.appendChild(el('small','',lab));if(id){s.appendChild(imgEl(itemIcon(id)));s.appendChild(el('span','',ITEM[id].n))}else s.appendChild(el('span','dim','—'));if(id)s.onclick=()=>{UI.sel=id;renderUI()};return s};
 eq.appendChild(mk('武器',me.eq.w?'w_'+me.cls+'_'+me.eq.w:null));eq.appendChild(mk('坐騎',me.eq.m?'mt_'+me.eq.m:null));eq.appendChild(mk('寵物',me.eq.p?'pt_'+me.eq.p:null));left.appendChild(eq);
 const st_=el('div','stats');for(const[a,b]of statLines()){const r=el('div','');r.appendChild(el('span','',a));r.appendChild(el('b','',b));st_.appendChild(r)}left.appendChild(st_);
 const chips=el('div','chips');for(const[k,n]of[['all','全部'],['eq','裝備'],['use','消耗'],['q','任務']]){const c=el('button','chip'+(UI.flt===k?' on':''),n);c.onclick=()=>{UI.flt=k;renderUI()};chips.appendChild(c)}left.appendChild(chips);
 const grid=el('div','grid');const ids=Object.keys(me.bag).filter(id=>{const it=ITEM[id];if(!it)return false;return UI.flt==='all'||(UI.flt==='eq'&&(it.w||it.mt||it.pt||it.h))||(UI.flt==='q'&&it.q)||(UI.flt==='use'&&!it.w&&!it.mt&&!it.pt&&!it.h&&!it.q)}).sort();
 for(let i=0;i<Math.max(20,Math.ceil(ids.length/5)*5);i++){const id=ids[i],c=el('button','cell'+(id?' r'+rarOf(id):'')+(id&&UI.sel===id?' on':'')+(id&&isEquipped(id)?' eqd':''));if(id){tipOn(c,ITEM[id].n,ITEM[id].d);c.appendChild(imgEl(itemIcon(id)));if(!ITEM[id].w&&!ITEM[id].mt&&!ITEM[id].pt&&!ITEM[id].h)c.appendChild(el('em','',me.bag[id]));c.onclick=()=>{UI.sel=id;renderUI()}}grid.appendChild(c)}
 left.appendChild(grid);wrap.appendChild(left);
 const id=UI.sel&&has(UI.sel)?UI.sel:null,act=[];if(id){const it=ITEM[id];if(it.q)act.push({t:'(任務物品)',dis:1,alt:1});else if(it.passive)act.push({t:'持有即自動發動',dis:1,alt:1});else act.push({t:it.w||it.mt||it.pt||it.h?(isEquipped(id)?'卸下':'裝備'):'使用',f:()=>{useItem(id);renderUI()}});if(it.w){const why=trCanSell(id);act.push({t:why==='請先卸下再交易'?'交易(請先卸下)':'交易給玩家',alt:1,dis:!!why,f:()=>{closeUI();openTrade(id)}})}}
 wrap.appendChild(detailBox(id,act));box.appendChild(wrap)}
function renderSkill(box){const wrap=el('div','skw'),L=el('div','tree'),CW=78,TW=CW*5;L.style.width=TW+'px';L.style.height=CW*6+'px';
 const nodes=TREE[me.cls],svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('width',TW);svg.setAttribute('height',CW*6);
 for(const n of nodes)if(n.req){const p=nodeOf(n.req);const l=document.createElementNS('http://www.w3.org/2000/svg','line');l.setAttribute('x1',p.c*CW+CW/2);l.setAttribute('y1',p.r*CW+CW/2);l.setAttribute('x2',n.c*CW+CW/2);l.setAttribute('y2',n.r*CW+CW/2);l.setAttribute('class',(me.learned[n.req]|0)?'on':'');svg.appendChild(l)}
 L.appendChild(svg);
 for(const n of nodes){const r=me.learned[n.id]|0,b=el('button','node'+(n.kind==='a'?' act':'')+(r?' got':'')+(!r&&canLearn(n)==='需先學會前置技能'?' lock':'')+(!canLearn(n)?' can':'')+(UI.sel===n.id?' on':''));b.style.left=(n.c*CW+9)+'px';b.style.top=(n.r*CW+9)+'px';
  tipOn(b,n.n,n.kind==='a'?SK[n.id].d:Object.keys(n.mod).map(k=>(MODN[k]||k)+' +'+(PCT.has(k)?Math.round(n.mod[k]*100)+'%':n.mod[k])).join(' '));b.appendChild(imgEl(skillIcon(n.ic)));b.appendChild(el('em','',r+'/'+n.max));b.onclick=()=>{UI.sel=n.id;renderUI()};L.appendChild(b)}
 const left=el('div','left');const hd=el('div','skhd');hd.appendChild(el('span','','技能點 '+me.sp+'  ｜  已裝備 '+(fixLoadout(),me.loadout.length)+'/4'));if(UI.msg){const m=el('span','',UI.msg);m.style.cssText='color:#ffd34d;margin-left:10px;font-size:12px';hd.appendChild(m)}const rs=el('button','btn alt sm','洗點 300G');rs.onclick=()=>{respec()};hd.appendChild(rs);left.appendChild(hd);left.appendChild(L);wrap.appendChild(left);
 const d=el('div','detail'),n=UI.sel?nodeOf(UI.sel):null;
 if(!n)d.appendChild(el('div','hint','點選技能節點。金框為主動技能。最多同時攜帶 4 個技能(快捷鍵 1–4 / 空白鍵=第1格),可在此裝備或卸下;施放技能還會附帶增益效果。'));
 else{const r=me.learned[n.id]|0,t=el('div','dt');t.appendChild(imgEl(skillIcon(n.ic),'px big'));const h=el('div');h.appendChild(el('b','',n.n));h.appendChild(el('div','sm',(n.kind==='a'?'主動技能':'被動強化')+' ・ 等級 '+r+'/'+n.max));t.appendChild(h);d.appendChild(t);
  if(n.kind==='a'){d.appendChild(el('p','',SK[n.id].d));d.appendChild(el('p','sm','冷卻 '+SK[n.id].cd+' 秒 ・ 每升一級:威力 +25%、冷卻 -8%'));if(SKBUF[n.id]){const bp=el('p','sm','施放增益:'+buffText(n.id));bp.style.color='#7aff9a';d.appendChild(bp)}if(r){fixLoadout();const eq=me.loadout.includes(n.id),eb=el('button','btn alt',eq?'卸下(已裝備 '+me.loadout.length+'/4)':'裝備(已裝備 '+me.loadout.length+'/4)');eb.onclick=()=>toggleEquip(n.id);d.appendChild(eb)}}
  else{const lines=[];for(const k in n.mod)lines.push((MODN[k]||k)+' +'+(PCT.has(k)?Math.round(n.mod[k]*100)+'%':n.mod[k])+'(每級)');d.appendChild(el('p','',lines.join(' ')))}
  if(n.req)d.appendChild(el('p','sm','前置:'+nodeOf(n.req).n));
  const why=canLearn(n),b=el('button','btn',r?'升級('+n.cost+' 點)':'學習('+n.cost+' 點)');b.disabled=!!why;b.onclick=()=>learn(n.id);d.appendChild(b);if(why)d.appendChild(el('p','sm warn',why))}
 wrap.appendChild(d);box.appendChild(wrap)}
function shopList(kind){if(kind==='gem')return GEMS;if(kind==='gear')return Object.keys(GEAR).map(k=>'h_'+k);if(kind==='smith')return WN[me.cls].map((_,t)=>t).slice(1).filter(t=>t<=WSHOP).map(t=>'w_'+me.cls+'_'+t);return[...Object.keys(MOUNT).filter(k=>!MOUNT[k].nb).map(k=>'mt_'+k),...Object.keys(PET).map(k=>'pt_'+k)]}
function renderShop(box){const wrap=el('div','bagw'),left=el('div','left');if(UI.msg){const m=el('p','sm',UI.msg);m.style.cssText='color:#ffd34d;font-weight:bold';left.appendChild(m)}left.appendChild(el('p','sm',{gem:'寶玉:一次性的救命道具。',smith:'販售基礎名刀,買了會自動裝備。雷切、朱雀丸與更高階的名刀只能從副本掉落取得。',gear:'頭部裝備:穿戴後有專屬動態特效,並提供額外能力。',stable:'坐騎提升移動速度(按 R 上下馬);寵物提供被動加成。'}[UI.shop]));
 const grid=el('div','shoplist');for(const id of shopList(UI.shop)){const it=ITEM[id],own=(it.w||it.mt||it.pt||it.h)&&has(id),b=el('button','row'+(UI.sel===id?' on':'')+(own?' own':''));b.appendChild(imgEl(itemIcon(id)));b.appendChild(el('span','nm',it.n));b.appendChild(el('span','pr'+(!own&&me.gold<it.p?' no':''),own?'已擁有':it.p+' G'));tipOn(b,it.n,it.d);b.onclick=()=>{UI.sel=id;renderUI()};grid.appendChild(b)}
 left.appendChild(grid);if(UI.shop==='smith'){const ow=Object.keys(me.bag).filter(k=>ITEM[k]&&ITEM[k].w&&ITEM[k].w[0]===me.cls).map(k=>ITEM[k].n);const d=el('p','sm','背包內的武器:'+(ow.join('、')||'(無)')+'  ｜  金幣:'+me.gold);d.style.opacity='.8';left.appendChild(d)}wrap.appendChild(left);const id=UI.sel;const own=id&&(ITEM[id].w||ITEM[id].mt||ITEM[id].pt||ITEM[id].h)&&has(id);
 const act=id?[{t:own?'已擁有':'購買 '+ITEM[id].p+'G',dis:own||me.gold<ITEM[id].p,f:()=>{try{buy(id)}catch(e){UI.msg='購買發生錯誤:'+e.message}renderUI()}}]:[];if(id&&!ITEM[id].w&&!ITEM[id].mt&&!ITEM[id].pt&&!ITEM[id].h)act.push({t:'持有 '+(me.bag[id]|0),dis:1,alt:1});
 wrap.appendChild(detailBox(id,act));box.appendChild(wrap)}

function renderMount(box){const wrap=el('div','bagw'),left=el('div','left');
 left.appendChild(el('p','sm','坐騎提升移動速度。騎乘時按住 Shift(手機:「衝」鈕)可衝刺,會撞飛前方敵人,但會消耗耐力。坐騎與寵物到城下町的坐騎屋購買;到 Lv.5 會獲贈駿馬。'));
 const grid=el('div','shoplist');for(const id of[...Object.keys(MOUNT).filter(k=>!MOUNT[k].nb||has('mt_'+k)).map(k=>'mt_'+k),...Object.keys(PET).map(k=>'pt_'+k)]){const it=ITEM[id],own=has(id),b=el('button','row'+(UI.sel===id?' on':'')+(own?'':' own'));b.appendChild(imgEl(itemIcon(id)));b.appendChild(el('span','nm',it.n));b.appendChild(el('span','pr'+(own?'':' no'),isEquipped(id)?'裝備中':own?'已擁有':'未擁有'));tipOn(b,it.n,it.d);b.onclick=()=>{UI.sel=id;renderUI()};grid.appendChild(b)}
 left.appendChild(grid);wrap.appendChild(left);const id=UI.sel&&ITEM[UI.sel]&&(ITEM[UI.sel].mt||ITEM[UI.sel].pt)?UI.sel:null;
 const act=id?[{t:has(id)?(isEquipped(id)?'卸下':'裝備'):'尚未擁有(坐騎屋購買)',dis:!has(id),f:()=>{useItem(id);renderUI()}}]:[];
 if(id&&ITEM[id].mt&&isEquipped(id))act.push({t:me.riding?'下馬':'上馬',f:()=>{toggleMount();renderUI()},alt:1});
 wrap.appendChild(detailBox(id,act));box.appendChild(wrap)}
function renderQuest(box){const wrap=el('div','qw'),L=el('div','qlist');L.appendChild(el('h5','','主線 ・ 卅九殘刃'));
 QUEST.forEach((q,i)=>{if(q.free)return;const r=el('div','stg'+(i<me.q?' done':i===me.q?' cur':''));r.appendChild(el('i','',i<me.q?'✔':i===me.q?'▶':'・'));const d=el('div');d.appendChild(el('span','',i<=me.q?q.h:'？？？'));if(i===me.q)d.appendChild(el('small','',q.t));r.appendChild(d);L.appendChild(r)});
 wrap.appendChild(L);const R=el('div','qcard');
 const q=QUEST[me.q],g=gs.guide||{},m=g.main,b=el('div','qbox');b.appendChild(el('b','',q.free?'自由探索':q.h));b.appendChild(el('p','',q.t));
 if(!q.free){b.appendChild(el('div','go',m?'目標:'+m.label+'  '+guideStr(m):'目標位置不明'));if(m&&m.sub)b.appendChild(el('div','sm',m.sub));const bt=el('button','btn alt sm','在地圖上查看');bt.onclick=()=>{UI.tab='map';renderUI()};bt.style.marginTop='6px';b.appendChild(bt)}
 R.appendChild(b);
 let any=false;for(const id of Object.keys(SQ)){const stt=sqState(id),s=SQ[id];if(stt>2)continue;any=true;const c=el('div','qbox sq');c.appendChild(el('b','',s.n+(stt===0?'(可接取)':stt===2?'(可回報)':stt===3?'(完成)':'')));
  const sT=resolveT(sqTarget(id));let p='';if(stt===1){if(s.need)p='進度 '+Math.min(s.need.n,me.bag[s.need.item]|0)+'/'+s.need.n;else if(s.kill)p='進度 '+Math.min(s.kill.n,me.sk&&me.sk[s.kill.t]|0)+'/'+s.kill.n}
  c.appendChild(el('p','sm',(stt===0?'委託人:'+(npcs.find(n=>n.id===s.g)||{name:'?'}).name+'。':'')+(stt===1?s.hint:'')+(p?'  '+p:'')));
  if(sT)c.appendChild(el('div','go',(stt===0?'委託人位置':'目標')+':'+sT.label+'  '+guideStr(sT)+(sT.sub?'('+sT.sub+')':'')));
  const rw=s.rw||{},rt=[];if(rw.gold)rt.push(rw.gold+'G');if(rw.xp)rt.push('經驗 '+rw.xp);if(rw.item)rt.push((ITEM[rw.item]?ITEM[rw.item].n:rw.item)+'×'+(rw.n||1));c.appendChild(el('div','sm','獎勵:'+rt.join('、')));R.appendChild(c)}
 if(!any)R.appendChild(el('div','qbox','目前沒有委託。和城下町的居民聊聊,也許有人需要幫忙。'));
 wrap.appendChild(R);box.appendChild(wrap)}
function renderMap(box){if(me.sc==='lobby'){const cv=document.createElement('canvas');cv.id='bigmap';cv.width=LBIW;cv.height=LBIH;cv._lb=1;box.appendChild(cv);UI.cv=cv;const lg=el('div','legend');for(const[c,t]of[['#fff','你'],['#6aff8a','其他玩家'],['#ff6a5a','擂台中的玩家']]){const s=el('span','');const i=el('i');i.style.background=c;s.appendChild(i);s.appendChild(document.createTextNode(t));lg.appendChild(s)}box.appendChild(lg);lbMap(cv.getContext('2d'),LBIW,LBIH,1);return}
 const cv=document.createElement('canvas');cv.id='bigmap';cv.width=W*5;cv.height=H*5;box.appendChild(cv);UI.cv=cv;
 const lg=el('div','legend');for(const[c,t]of[['#ffd34d','主線目標'],['#7ae0f0','委託目標'],['#ff3a3a','Boss'],['#7ad0ff','主線居民'],['#fff','你'],['#6aff8a','同伴']]){const s=el('span','');const i=el('i');i.style.background=c;s.appendChild(i);s.appendChild(document.createTextNode(t));lg.appendChild(s)}box.appendChild(lg);drawBigMap(cv);requestAnimationFrame(()=>{drawBigMap(cv);if(document.body.classList.contains('touch')){const p=box.closest('#uiBody')||box;const r=cv.clientWidth/cv.width;let px=me.x,py=me.y;if(me.sc!=='w'){const b=B[me.bx|0];if(b&&b.door){px=b.door.x;py=b.door.y}}p.scrollLeft=px/T*5*r-p.clientWidth/2;p.scrollTop=py/T*5*r-p.clientHeight/2}})}
function drawBigMap(cv){if(cv._lb){lbMap(cv.getContext('2d'),cv.width,cv.height,1);return}const c=cv.getContext('2d'),k=5;c.imageSmoothingEnabled=false;c.drawImage(MM,0,0,cv.width,cv.height);
 const sc=Math.max(1,cv.width/Math.max(200,cv.clientWidth||700)),F=(px,b)=>(b?'bold ':'')+Math.round(px*sc)+'px "DotGothic16","Noto Sans TC",sans-serif';c.textAlign='center';c.textBaseline='middle';
 const lab=(s,x,y,col,px,b)=>{c.font=F(px||13,b);c.lineWidth=Math.max(3,3.2*sc);c.strokeStyle='rgba(0,0,0,.85)';c.lineJoin='round';c.strokeText(s,x,y);c.fillStyle=col||'#fff';c.fillText(s,x,y)};
 for(const z of ZONES)lab(z.n,(z.x0+z.x1)/2*k,z.y0*k+11*sc,'#ffb0a0',15,1);
 for(const a of AREAS)lab(a.n,(a.x0+a.x1)/2*k,(a.y0+a.y1)/2*k,'#f4ecd8',14,1);
 const kb=B.find(b=>b.k==='keep');if(kb)lab('大坂城・天守閣',(kb.tx+kb.tw/2)*k,kb.ty*k-8*sc,'#ffd34d',16,1);
 {const seen=[];for(const b of B)if(b.role&&b.role!=='home'&&b.role!=='ug'&&b.k!=='keep'){const n=({tea:'茶屋',gem:'寶玉屋',smith:'鍛冶屋',stable:'坐騎屋',gear:'裝束屋',dojo:'道場',office:'奉行所'})[b.role];if(!n)continue;const x=(b.tx+b.tw/2)*k,y=b.ty*k;if(seen.some(p=>Math.abs(p[0]-x)<60*sc&&Math.abs(p[1]-y)<16*sc))continue;seen.push([x,y]);lab(n,x,y,'#9ad8ff',12)}}
 {const sb=B.find(b=>b.k==='stairs');if(sb)lab('地下入口',(sb.tx+sb.tw/2)*k,sb.ty*k-6*sc,'#c8a8ff',13,1)}
 for(const n of npcs)if(n.main&&n.sc==='w'){c.fillStyle='#7ad0ff';c.fillRect(n.x/T*k-2,n.y/T*k-2,4,4)}
 for(const e of enemies)if(ET[e.t].boss&&e.sc==='w'){c.fillStyle='#ff3a3a';c.fillRect(e.x/T*k-4,e.y/T*k-4,8,8)}
 for(const r of remotes.values())if(r.sc==='w'){c.fillStyle='#6aff8a';c.fillRect(r.x/T*k-2,r.y/T*k-2,5,5)}
 const g=gs.guide||{};for(const s of g.side||[]){const r=s.raw,q=r&&(r.sc==='w'?r:r.door);if(q){c.fillStyle='#7ae0f0';c.beginPath();c.arc(q.x/T*k,q.y/T*k,4,0,6.3);c.fill();lab(r.label,q.x/T*k,q.y/T*k-7,'#7ae0f0')}}
 const mr=g.mainRaw,q=mr&&(mr.sc==='w'?mr:mr.door);if(q){const p=6+Math.sin(time*6)*2;c.strokeStyle='#ffd34d';c.lineWidth=2;c.beginPath();c.moveTo(q.x/T*k,q.y/T*k-p);c.lineTo(q.x/T*k+p,q.y/T*k);c.lineTo(q.x/T*k,q.y/T*k+p);c.lineTo(q.x/T*k-p,q.y/T*k);c.closePath();c.stroke();lab(mr.label,q.x/T*k,q.y/T*k-p-5,'#ffd34d')}
 let px=me.x,py=me.y;if(me.sc!=='w'){const b=B[me.bx|0];if(b&&b.door){px=b.door.x;py=b.door.y}}
 c.fillStyle=(time*4|0)%2?'#fff':'#ff6a5a';c.fillRect(px/T*k-3,py/T*k-3,7,7)}
$('menuCode').onclick=()=>{openCode()};$('codeOk').onclick=redeem;$('codeX').onclick=closeCode;$('codeIn').addEventListener('keydown',e=>{if(e.key==='Enter')redeem();else if(e.key==='Escape')closeCode()});$('menuTrain').onclick=()=>toggleUI('train');$('tbF').addEventListener('pointerdown',e=>{e.preventDefault();if(!me.spr||!me.spr.sel){toast('尚未結緣祖靈:到「祖靈神社」找神主祈願,再到「修行→祖靈」選擇出戰',true);return}if((me.rage|0)<100){toast('祖靈之怒尚未集滿('+(me.rage|0)+'%),擊敗敵人可累積',true);return}summonSpirit()});$('menuQuest').onclick=()=>toggleUI('quest');$('menuMap').onclick=()=>toggleUI('map');

/* ================= 開始畫面 ================= */
let selCls='samurai',pendingSave=null;
const sm=t=>{$('smsg').textContent=t||''};
function showStep(s){for(const id of['stAuth','stSetup'])$(id).style.display=id===s?'block':'none'}
function buildCls(){const row=$('clsRow');row.innerHTML='';for(const c of['samurai']){const b=el('button','cls'+(selCls===c?' on':''));const cvs=document.createElement('canvas');cvs.width=32;cvs.height=40;cvs.className='px';{const cx=cvs.getContext('2d'),po=SPR.portrait;if(c==='samurai'&&po&&po.complete&&po.naturalWidth){cx.imageSmoothingEnabled=false;cx.drawImage(po,5,0,21,40)}else cx.drawImage(SPR.person(personSpec({cls:c})).idle[0],0,0)}b.appendChild(cvs);const d=el('div');d.appendChild(el('b','',CLS[c].n));d.appendChild(el('span','',CLS[c].d));b.appendChild(d);b.onclick=()=>{selCls=c;buildCls()};row.appendChild(b)}}
function afterAuth(){showStep('stSetup');pendingSave=acct.save||null;$('who').textContent=acct.name;
 if(pendingSave){$('newChar').style.display='none';$('saveInfo').style.display='block';$('saveInfo').textContent='歡迎回來,'+pendingSave.name+' ・ '+CLS[pendingSave.cls].n+' Lv.'+pendingSave.lv+' ・ 金 '+pendingSave.gold}
 else{$('newChar').style.display='block';$('saveInfo').style.display='none';$('pname').value=acct.name;buildCls()}
 $('cloud').textContent=Store.coll?'☁ 雲端存檔已啟用(換裝置登入同一帳號也能繼續)':'💾 本機存檔(此環境未提供雲端儲存)'}
async function begin(mode,code){const msg=$('smsg');
 if(acct&&pendingSave)applySave(pendingSave);else{const nm=($('pname').value||'無名').trim().slice(0,10)||'無名';newChar(nm,selCls)}
 if(mode!=='solo'){msg.textContent='連線中…';const c=mode==='new'?genCode():code.toUpperCase().trim();if(!c||c.length<4){msg.textContent='請輸入世界代碼';return}
  const ok=await connect(c,mode==='new');if(!ok){msg.textContent='無法連線(請確認網路可連到 PeerJS 服務、世界代碼雙方一致;在 Claude 分享頁面則需有互動權限);可先單人冒險。';return}
  $('codeTxt').textContent=c;$('code').style.display='flex';if(mode==='new')toast('世界代碼:'+c+'(分享給朋友)',true)}
 else{isHost=true;nr=null}
 gs.mode='play';$('start').style.display='none';for(const id of['hud','side','menu'])$(id).hidden=false;pubStart();annAuto();annDot();lastHot='';enemies.length=0;eById.clear();
 if(isHost)seedWorld();cam.x=me.x-LW/2;cam.y=me.y-LH/2;pet.x=me.x;pet.y=me.y;syncQuest();updQuest();gs.saveT=3;dirty();
 if(!me.flags.tut)setTimeout(()=>{if(gs.mode==='play'&&!CUT.on&&!CUT.q.length)showTut()},2200);
 if(!me.flags.seen){me.flags.seen=1;toast(document.body.classList.contains('touch')?'左下搖桿移動 ・ 右下「攻」普攻 ・ 技能鈕放技能':'WASD 移動 ・ J/滑鼠 點按攻擊、長按蓄力 ・ 空白/1–4 技能 ・ E 互動 ・ R 上馬 ・ Shift 閃避(騎乘時衝刺) · F 祖靈 · U 修行 ・ Q 任務 ・ M 地圖')}}

/* ================= 事件綁定 ================= */
$('tabLogin').onclick=()=>{$('tabLogin').classList.add('on');$('tabReg').classList.remove('on');$('regOnly').style.display='none';$('bAuth').textContent='登入';sm('')};
$('tabReg').onclick=()=>{$('tabReg').classList.add('on');$('tabLogin').classList.remove('on');$('regOnly').style.display='block';$('bAuth').textContent='註冊並開始';sm('')};
$('bAuth').onclick=async()=>{const reg=$('tabReg').classList.contains('on'),n=$('uName').value,p=$('uPass').value;
 if(reg&&p!==$('uPass2').value){sm('兩次密碼不一致');return}$('bAuth').disabled=true;sm('處理中…');
 const e=reg?await doRegister(n,p):await doLogin(n,p);$('bAuth').disabled=false;if(e){sm(e);return}sm('');afterAuth()};
$('bGuest').onclick=()=>{acct=null;afterGuest()};
function afterGuest(){showStep('stSetup');pendingSave=null;$('who').textContent='訪客(進度不會保存)';$('newChar').style.display='block';$('saveInfo').style.display='none';$('pname').value='';buildCls();$('cloud').textContent=''}
$('bLogout').onclick=()=>{acct=null;pendingSave=null;showStep('stAuth');sm('')};
$('bSolo').onclick=()=>begin('solo');$('bNew').onclick=()=>begin('new');$('bJoin').onclick=()=>begin('join',$('wc').value);
$('copyBtn').onclick=()=>{safe(()=>navigator.clipboard.writeText(netCode));toast('已複製世界代碼')};
$('menuBag').onclick=()=>toggleUI('bag');$('menuSkill').onclick=()=>toggleUI('skill');$('ride').onclick=toggleMount;
$('menuSave').onclick=async()=>{if(!acct){toast('訪客無法存檔(請先登入帳號)',true);return}toast('存檔中…');const b0=$('menuSave');b0.textContent='存檔中…';let se='';try{await Promise.race([saveNow(),new Promise(r=>setTimeout(r,6000))])}catch(e){se=e&&e.message||String(e)}b0.textContent='存檔';if(se){toast('存檔錯誤:'+se,true);return}const ok=Store.localOk,cl=Store.cloudOk;toast(ok||cl?'已存檔'+(ok?'(本機)':'')+(cl?'(雲端)':Store.coll?'(雲端失敗)':''):'存檔失敗:瀏覽器不允許儲存('+(LS.err||Store.cerr||'未知')+')。請用「匯出存檔」備份',true)};
const bx=(t,f)=>{const b=document.createElement('button');b.className='mb';b.textContent=t;b.onclick=f;$('menu').appendChild(b);return b};
/* ================= 公告 ================= */
let ANN=[
 {d:'2026-12-08',t:'公頻聊天・公告系統上線',b:'・選單新增「公頻」:和所有線上玩家聊天(電腦按 T 開啟)。\n・選單新增「公告」:之後的更新與活動消息都會放在這裡。'},
 {d:'2026-12-07',t:'蓄力攻擊・路人會害怕',b:'・電腦:點按攻擊、長按蓄力;手機新增「蓄」鍵。\n・在路人附近揮刀,他們會嚇得逃跑或發抖。'},
 {d:'2026-12-06',t:'天氣・UI 改版・血獄赤夜之淵調整',b:'・八種天氣輪替,每種都藏著一句十四年前的回憶。\n・介面改為漆黑金箔像素風,寵物加上光環演出。\n・血獄・赤夜之淵改為 Lv.30 傳說副本,紅夜叉新增「血咒」。\n・副本頁可查看所有掉落機率。'},
 {d:'2026-12-06',t:'遊戲更名「卅九殘刃」',b:'神原家三十九口,一夜之間只剩第三十九位。三種結局各有過場動畫,集齊十件小物並完成所有委託可挑戰真結局。'}];
const annKey=a=>a?a.d+'|'+a.t:'';
function annUnread(){let r='';try{r=localStorage.getItem('naniwa_ann')||''}catch(_){}return ANN.length&&r!==annKey(ANN[0])}
function annDot(){const t=$('menuTg');if(t)t.classList.toggle('dot',annUnread()||PUB.unread>0);const b=$('menuAnn');if(b)b.classList.toggle('dot',annUnread());const c=$('menuChat');if(c)c.classList.toggle('dot',PUB.unread>0)}
function annShow(){let el=$('ann');if(!el){el=document.createElement('div');el.id='ann';el.innerHTML='<div class="card panel"><h3>公　告</h3><div id="annL"></div><div style="text-align:center;margin-top:10px"><button class="btn" id="annX">知道了</button></div></div>';document.body.appendChild(el);el.addEventListener('pointerdown',e=>{if(e.target===el)annHide()});$('annX').onclick=annHide}
 const L=$('annL');L.innerHTML='';ANN.forEach((a,i)=>{const c=document.createElement('div');c.className='annI'+(i===0?' new':'');const h=document.createElement('b');h.textContent=a.t;const d=document.createElement('span');d.textContent=a.d;const p=document.createElement('p');p.textContent=a.b||'';c.append(h,d,p);L.appendChild(c)});
 el.style.display='flex';try{localStorage.setItem('naniwa_ann',annKey(ANN[0]))}catch(_){}annDot()}
function annHide(){const el=$('ann');if(el)el.style.display='none'}
function annAuto(){let n=0;const iv=setInterval(()=>{n++;if(n>90){clearInterval(iv);return}if(!annUnread()){clearInterval(iv);return}const tut=$('tut');if(gs.mode==='play'&&!CUT.on&&!(tut&&tut.style.display&&tut.style.display!=='none')){clearInterval(iv);annShow()}},1000)}
try{if(/^https?:/.test(location.protocol)&&!/claude/.test(location.hostname))fetch('announce.json?'+Date.now()).then(r=>r.ok?r.json():null).then(j=>{if(Array.isArray(j)){const have=new Set(ANN.map(annKey));ANN=j.filter(a=>a&&a.t&&!have.has(annKey(a))).map(a=>({d:String(a.d||''),t:String(a.t).slice(0,60),b:String(a.b||'').slice(0,800)})).concat(ANN);annDot()}}).catch(()=>{})}catch(_){}
/* ---- 發言過濾:髒話遮蔽、連結/號碼隱藏、洗頻限制 ---- */
const BADW=['幹你娘','幹您娘','幹你媽','幹你老','幹拎娘','幹林娘','幹你','操你媽','操你','草泥馬','草你媽','肏','靠北','靠腰','靠杯','靠盃','機掰','雞掰','機八','雞八','雞巴','機巴','屌你','他媽的','你媽的','去你媽','媽的','媽逼','傻逼','傻屄','煞筆','沙雕','白癡','白痴','智障','低能','腦殘','賤人','賤貨','婊子','臭婊','王八蛋','王八','垃圾人','廢物','你去死','去死吧','去死啦','死全家','殺你全家','狗娘養','雜種','畜生','妓女','強姦','三小','啥小','殺小','北七','白目','滾蛋','你媽死','尼瑪','他馬的','gan你','nmsl','cnm','tmd',
 'fuck','fuk','fck','shit','bitch','asshole','bastard','dick','pussy','cunt','nigger','nigga','faggot','retard','whore','slut','motherfucker','stfu','kys'].sort((a,b)=>b.length-a.length);
const BNDW=new Set(['dick','fuk','fck','kys','tmd','cnm','stfu','slut','cunt','retard']);const fwd=c=>{const k=c.charCodeAt(0);return k>=0xFF01&&k<=0xFF5E?String.fromCharCode(k-0xFEE0):c};
function chatFilter(src){let t=String(src||'');let hit=0;
 t=t.replace(/(?:https?:\/\/|www\.)\S+|\b[\w-]+\.(?:com|net|org|tw|cn|io|gg|xyz|top|cc|me)\b\S*/gi,()=>{hit++;return'[連結已隱藏]'});
 t=t.replace(/(?:\d[\s\-]?){8,}/g,()=>{hit++;return'[號碼已隱藏]'});
 t=t.replace(/(.)\1{5,}/g,(m,c)=>c.repeat(5));
 const ch=[...t],norm=[],map=[];ch.forEach((c,i)=>{const d=fwd(c).toLowerCase();if(/[\s\.\-_*~!?,，。、·・'"`|\/\\+=^()\[\]{}<>:;@#$%&]/.test(d))return;norm.push(d);map.push(i)});const ns=norm.join('');
 const mask=new Set();for(const w of BADW){let p=0;while((p=ns.indexOf(w,p))>=0){const len=[...w].length;if(BNDW.has(w)){const b=ch[map[p]-1],a=ch[map[p+len-1]+1];if((b&&/[a-z]/i.test(fwd(b)))||(a&&/[a-z]/i.test(fwd(a)))){p+=1;continue}}for(let k=0;k<len;k++)mask.add(map[p+k]);hit++;p+=len}}
 if(mask.size)t=ch.map((c,i)=>mask.has(i)?'＊':c).join('');return{t,hit}}
function pubGuard(t){const now=performance.now();PUB.hist=(PUB.hist||[]).filter(h=>now-h.at<30000);if((PUB.mute||0)>now)return'你被暫時禁言,'+Math.ceil((PUB.mute-now)/1000)+' 秒後才能發言。';
 if(PUB.hist.filter(h=>h.t===t).length>=2)return'請不要重複洗頻。';if(PUB.hist.length>=8)return'發言太頻繁,請稍候。';PUB.hist.push({t,at:now});return null}
/* ================= 公頻聊天 ================= */
const PUB={r:null,log:[],open:0,last:0,unread:0,ing:0};
function pubEl(){let el=$('chat');if(el)return el;el=document.createElement('div');el.id='chat';el.innerHTML='<div id="chatH"><b>公頻</b><span id="chatN"></span><button id="chatX" class="mb">×</button></div><div id="chatL"></div><div id="chatF"><input id="chatI" type="text" maxlength="60" placeholder="輸入訊息,Enter 送出" autocomplete="off"><button id="chatS" class="btn">送出</button></div>';document.body.appendChild(el);
 const tk=document.createElement('div');tk.id='chatT';document.body.appendChild(tk);
 $('chatX').onclick=()=>chatOpen(0);$('chatS').onclick=pubSend;$('chatI').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();pubSend()}else if(e.key==='Escape'){chatOpen(0)}});$('chatI').addEventListener('keyup',e=>e.stopPropagation());
 for(const ev of['pointerdown','pointerup','click'])el.addEventListener(ev,e=>e.stopPropagation());return el}
function pubLine(m){const c=document.createElement('div');c.className='cl'+(m.sys?' sys':m.me?' me':'');if(m.sys){c.textContent='※ '+m.t}else{const b=document.createElement('b');b.textContent=(m.lv?'Lv'+m.lv+' ':'')+m.n;const s=document.createElement('span');s.textContent=':'+m.t;c.append(b,s)}return c}
function pubAdd(n,t,lv,mine,sys){pubEl();const m={n,t,lv,me:mine,sys};PUB.log.push(m);if(PUB.log.length>80)PUB.log.shift();const L=$('chatL');L.appendChild(pubLine(m));while(L.children.length>80)L.firstChild.remove();L.scrollTop=L.scrollHeight;
 if(!PUB.open){if(!sys&&!mine){PUB.unread++;annDot()}const T_=$('chatT'),c=pubLine(m);T_.appendChild(c);while(T_.children.length>3)T_.firstChild.remove();setTimeout(()=>c.remove(),8000)}}
const pubSys=t=>{const now=performance.now();if(PUB.lsT===t&&now-(PUB.lsA||0)<15000)return;PUB.lsT=t;PUB.lsA=now;pubAdd('',t,0,false,true)};
function chatOpen(v){const el=pubEl();PUB.open=v==null?!PUB.open:!!v;el.style.display=PUB.open?'flex':'none';$('chatT').style.display=PUB.open?'none':'';if(PUB.open){PUB.unread=0;annDot();$('chatT').innerHTML='';$('chatL').scrollTop=$('chatL').scrollHeight;pubCount();if(!document.body.classList.contains('touch'))setTimeout(()=>$('chatI').focus(),30);if(!PUB.r)pubStart()}else $('chatI').blur()}
function pubCount(){const e=$('chatN');if(!e)return;let n=0;try{n=PUB.r?PUB.r.peers().length:0}catch(_){}e.textContent=PUB.r?'線上 '+Math.max(1,n)+' 人':'未連線'}
function pubSend(){const i=$('chatI'),t=(i.value||'').replace(/\s+/g,' ').trim().slice(0,60);if(!t)return;const now=performance.now();if(now-PUB.last<1200){pubSys('說話太快了,請稍候。');return}if(!PUB.r){pubSys('尚未連上公頻,訊息沒有送出。');pubStart();return}
 const g=pubGuard(t);if(g){pubSys(g);return}const f=chatFilter(t),nm=chatFilter(String(me.name||'旅人').slice(0,10)).t;if(f.hit){PUB.bad=(PUB.bad||0)+1;if(PUB.bad>=3){PUB.bad=0;PUB.mute=now+30000;pubSys('多次使用不當字眼,禁言 30 秒。')}else pubSys('訊息含有不當內容,已自動遮蔽。('+PUB.bad+'/3)')}
 PUB.last=now;i.value='';try{PUB.r.emit('fx',{chat:1,n:nm,t:f.t,lv:me.lv|0})}catch(_){}pubAdd(nm,f.t,me.lv|0,true)}
async function pubStart(){if(PUB.r||PUB.ing)return;PUB.ing=1;pubEl();try{const rm=window.claude&&window.claude.use?await window.claude.use('room'):null;if(!rm){pubSys('公頻無法連線(此頁面沒有連線功能)。');return}
  const r=await rm.join('rpg-pubchat-v1');if(!r){pubSys('公頻連線失敗,稍後可再開啟公頻重試。');return}PUB.r=r;
  r.on('fx',m=>{const d=m&&m.data;if(d&&d.tr){tradeRx(d,m,'pub');return}if(d&&d.pvp){lobbyRx(d,m);return}if(!d||d.chat!==1||typeof d.t!=='string'||(m.isMe&&m.sameTab))return;const pid=String(m.peer||d.n||'');PUB.rx=PUB.rx||{};const now=performance.now(),q=(PUB.rx[pid]=(PUB.rx[pid]||[]).filter(x=>now-x<10000));if(q.length>=6)return;q.push(now);
   pubAdd(chatFilter(String(d.n||'旅人').replace(/\s+/g,' ').slice(0,10)).t,chatFilter(d.t.replace(/\s+/g,' ').slice(0,60)).t,Math.max(0,Math.min(999,d.lv|0)),false)});
  try{r.presence({n:String(me.name||'').slice(0,10),pub:1})}catch(_){}pubSys('已連上公頻。請友善交流,不要洩漏個人資料。');setInterval(pubCount,5000);pubCount()}catch(e){pubSys('公頻連線失敗,稍後可再開啟公頻重試。')}finally{PUB.ing=0}}
addEventListener('keydown',e=>{if(typing(e))return;if(e.code==='KeyT'&&gs.mode==='play'){e.preventDefault();chatOpen(1)}});
bx('公告',annShow).id='menuAnn';bx('公頻',()=>chatOpen()).id='menuChat';
/* ================= 畫中世界 ================= */
const LB={rem:new Map(),ret:null,k:0,d:0,id:-1000,pt:0,ht:0,me:null,z:''};
const inRect=(o,R)=>o.x>R.x&&o.x<R.x+R.w&&o.y>R.y&&o.y<R.y+R.h,lbIn=()=>me.sc==='lobby',lbAr=()=>lbIn()&&inRect(me,LBA);
function lobbyEnter(){if(gs.mode==='title'||me.dead)return;if(lbIn())return lobbyLeave();
 if(me.sc==='dg'||me.sc==='ug'||String(me.sc).startsWith('ten')||gs.mode==='cut'||HELL()){toast('這裡無法前往畫中世界,請先離開此處');return}
 if(enemies.some(e=>e.sc===me.sc&&ET[e.t].boss&&!ET[e.t].dm&&dist(e.x,e.y,me.x,me.y)<600)){toast('戰鬥中無法前往畫中世界');return}
 let rx=me.x,ry=me.y;if(me.sc!=='w'){const b=B[me.bx|0]||B[0],d=b.door||{x:b.x+b.w/2,y:b.y+b.h+10};rx=d.x;ry=d.y+16}
 LB.ret={x:rx,y:ry};const s=buildLobby();me.riding=0;me.spin=null;me.sc='lobby';cur=s;me.x=s.spawn.x;me.y=s.spawn.y;gs.fade=.4;AU.play('door');
 for(const[dx,dy,k]of LBD){const e=mkEnemy(LB.id--,17,dx,dy,ET[17].hp);e.sc='lobby';e.loc=1;e.hx=e.x;e.hy=e.y;e.wd=k}me.sit=null;me.tea=0;
 me.hp=me.mhp;LB.z='';toast('畫中世界',true);if(!PUB.r)pubStart();lbHud();const mb=$('menuLb');if(mb)mb.textContent='離開畫中'}
function lobbyLeave(){if(!lbIn())return;LB.hiOn=false;document.body.classList.remove('lbhi');me.sit=null;me.tea=0;for(const e of enemies.slice())if(e.loc)removeEnemy(e);LB.rem.clear();me.sc='w';cur=WORLD;const r=LB.ret||{x:162*T,y:134*T};me.x=r.x;me.y=r.y;
 if(hitsSolid(me.x,me.y,9,WORLD)){const f=freeNear(me.x,me.y,9,WORLD);me.x=f[0];me.y=f[1]}LB.ret=null;gs.fade=.4;AU.play('door');lbPres(1);lbHud();const mb=$('menuLb');if(mb)mb.textContent='畫中世界';toast('回到浪華')}
function lobbyRespawn(){me.sit=null;const s=buildLobby();me.x=s.spawn.x+rnd(-40,40);me.y=s.spawn.y-24;me.hp=me.mhp;me.ifr=2;me.ifrMax=2;gs.fade=.4;toast('在畫中世界入口醒來')}
function lbPres(off){const r=PUB.r;if(!r)return;const b={n:String(me.name||'').slice(0,10),pub:1};
 try{const p=off?Object.assign(b,{lb:0,ar:0}):Object.assign(b,{lb:1,ar:lbAr()?1:0,x:me.x|0,y:me.y|0,c:me.cls,hp:Math.ceil(me.hp),m:me.mhp,f:me.face,d:me.dead?1:0,w:me.eq.w|0,l:me.lv,g:me.eq.h||'',at:me.atkT>0?+me.atkT.toFixed(2):0,am:me.atkM||.3,ai:me.atkT>0&&me.aim!==undefined?+me.aim.toFixed(2):null,em:me.sit?(me.tea>0?2:1):0});
  const q=r.presence(p);if(q&&q.catch)q.catch(()=>{})}catch(_){}}
function lobbyStep(dt){if(!lbIn())return;if(!me.dead&&me.y>LBX.y&&me.x>LBX.x0&&me.x<LBX.x1){lobbyLeave();return}const r=PUB.r,seen=new Set();
 if(r){let ps=[];try{ps=r.peers()}catch(_){}
  for(const p of ps){if(p.isMe&&p.sameTab){LB.me=p.peer;continue}const pr=p.presence;if(!pr||pr.lb!==1||typeof pr.x!=='number'||typeof pr.y!=='number')continue;if(seen.size>=40)break;seen.add(p.peer);
   let o=LB.rem.get(p.peer);if(!o){o={x:pr.x,y:pr.y,wk:0,peer:p.peer};LB.rem.set(p.peer,o)}
   o.tx=clamp(pr.x,0,LBW*T);o.ty=clamp(pr.y,0,LBH*T);o.em=pr.em===1||pr.em===2?pr.em:0;o.n=chatFilter(String(pr.n||'旅人').replace(/\s+/g,' ').slice(0,10)).t;o.c=pr.c;o.hp=+pr.hp||0;o.m=Math.max(1,+pr.m||1);o.f=pr.f===-1?-1:1;o.dead=!!pr.d;o.w=pr.w|0;o.lv=Math.max(1,pr.l|0);o.hd=typeof pr.g==='string'?pr.g.slice(0,16):'';o.atk=+pr.at||0;o.am=+pr.am||.3;o.aim=typeof pr.ai==='number'?pr.ai:undefined;o.ar=pr.ar===1;o.sc='lobby';o.mt=''}}
 for(const k of[...LB.rem.keys()])if(!seen.has(k)){const o=LB.rem.get(k);if(o.e)removeEnemy(o.e);LB.rem.delete(k)}
 const mar=lbAr();
 for(const o of LB.rem.values()){const dx=o.tx-o.x,dy=o.ty-o.y;o.mv=Math.hypot(dx,dy)>1.5;o.x+=dx*Math.min(1,dt*12);o.y+=dy*Math.min(1,dt*12);if(o.mv)o.wk+=dt*10;
  const pv=mar&&o.ar&&!o.dead&&!me.dead;
  if(pv&&!o.e){const e=mkEnemy(LB.id--,17,o.x,o.y,1);e.sc='lobby';e.loc=1;e.pv=o;o.e=e}else if(!pv&&o.e){removeEnemy(o.e);o.e=null}
  if(o.e){const e=o.e;e.x=e.hx=e.tx=o.x;e.y=e.hy=e.ty=o.y;e.hp=Math.max(1,o.hp)}}
 if(me.tea>0){me.tea-=dt;if(Math.random()<dt*9)parts.push({x:me.x+me.face*8+rnd(-2,2),y:me.y-26,vx:rnd(-4,4),vy:rnd(-16,-8),t:.9,m:.9,c:'#f0f0f0',g:-4,s:1});if(me.tea<=0){me.tea=0;float(me.x,me.y-46,pick(['好茶','……呼','暖起來了','回甘']),'#c8e8a8')}}
 if(!mar&&!me.dead&&me.hp<me.mhp)me.hp=Math.min(me.mhp,me.hp+me.mhp*.08*dt);
 LB.pt-=dt;if(LB.pt<=0){LB.pt=.08;lbPres()}
 LB.ht-=dt;if(LB.ht<=0){LB.ht=.5;lbHud()}
 const z=mar?'ar':inRect(me,LBT)?'tr':'';if(z!==LB.z){LB.z=z;if(z==='ar')toast('進入擂台:可與同在擂台內的玩家切磋');else if(z==='tr')toast('訓練區:木人樁與沙袋不會還手')}}
function lobbyHit(e,d){const o=e.pv,r=PUB.r;if(!o||!r||!lbAr())return;const p=Math.max(.2,Math.min(6,d/Math.max(1,atkNow())));
 try{const q=r.emit('fx',{pvp:1,to:o.peer,p:+p.toFixed(2)});if(q&&q.catch)q.catch(()=>{})}catch(_){}}
function lobbyRx(d,m){if(!lbIn()||!m||(m.isMe&&m.sameTab)||!LB.me||d.to!==LB.me)return;const o=LB.rem.get(m.peer);if(!o)return;
 if(d.pvp===2){if(time-(o.kt||-9)<2)return;o.kt=time;LB.k++;toast('擊倒了 '+o.n+'!',true);snd('crit');lbHud();return}
 if(d.pvp!==1||!o.ar||!lbAr()||me.dead||me.ifr>0||dist(o.x,o.y,me.x,me.y)>520)return;
 const p=Math.max(.2,Math.min(6,+d.p||1)),v=Math.max(1,Math.round(me.mhp*Math.min(.32,p*.09)*(me.guard>0?.3:1)));
 me.hp-=v;me.ifr=.3;me.ifrMax=.3;float(me.x,me.y-34,'-'+v,'#ff6a5a');burst(me.x,me.y-12,['#ff4a3a','#ffb0a0'],7,80);shake(3);snd('hurt');
 if(me.hp<=0){me.hp=0;me.dead=2.4;me.spin=null;me.guard=0;LB.d++;toast('被 '+o.n+' 擊倒了……');try{const q=PUB.r.emit('fx',{pvp:2,to:o.peer});if(q&&q.catch)q.catch(()=>{})}catch(_){}lbPres();lbHud()}}
function lbHud(){let el=$('lbHud');if(!el){el=document.createElement('div');el.id='lbHud';document.body.appendChild(el)}if(!lbIn()){el.style.display='none';return}
 el.style.display='block';el.textContent='畫中世界 '+(LB.rem.size+1)+' 人'+(PUB.r?'':'(未連線)')+' | 擂台 擊倒 '+LB.k+'・倒下 '+LB.d}
function drawLbR(o){if(o.em){drawSit({hero:1,hd:o.hd,x:o.x,y:o.y,spec:personSpec(o),face:o.f,mv:false,wk:0,atk:0,cls:'samurai',w:o.w,seed:1},o.em===2?(time*.42+o.x*.01)%1:-1);txt(o.n,SX(o.x),SY(o.y)-40,'#8ad8ff',F8);return}if(o.dead)ctx.globalAlpha=.35;drawRemote(o);ctx.globalAlpha=1;if(o.ar&&!o.dead){const x=SX(o.x)-15,y=SY(o.y)-60;ctx.fillStyle='#000c';ctx.fillRect(x-1,y-1,32,6);ctx.fillStyle='#3a1414';ctx.fillRect(x,y,30,4);ctx.fillStyle='#e04a3a';ctx.fillRect(x,y,Math.round(30*clamp(o.hp/o.m,0,1)),4)}}
const lbcv=document.createElement('canvas'),lbov=document.createElement('canvas');lbcv.id='lbcv';lbov.id='lbov';cv.parentNode.insertBefore(lbcv,cv);cv.parentNode.insertBefore(lbov,cv.nextSibling);const lbx=lbcv.getContext('2d'),lbo=lbov.getContext('2d');
function lbDraw(s){const dpr=Math.min(2,window.devicePixelRatio||1),cw=Math.round(LW*SC*dpr),ch=Math.round(LH*SC*dpr),k=SC*dpr,[rx,ry,rw,rh]=LBROOF;
 for(const c of[lbcv,lbov])if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch;c.style.width=LW*SC+'px';c.style.height=LH*SC+'px'}
 lbx.setTransform(1,0,0,1,0,0);lbx.fillStyle='#15121a';lbx.fillRect(0,0,cw,ch);lbx.imageSmoothingEnabled=true;lbx.imageSmoothingQuality='high';lbx.setTransform(k,0,0,k,-CX*k,-CY*k);lbx.drawImage(s.hi,0,0,LBIW*LBS,LBIH*LBS);
 lbo.setTransform(1,0,0,1,0,0);lbo.clearRect(0,0,cw,ch);lbo.imageSmoothingEnabled=true;lbo.imageSmoothingQuality='high';lbo.setTransform(k,0,0,k,-CX*k,-CY*k);const q=s.hi.naturalWidth/LBIW;lbo.drawImage(s.hi,rx*q,ry*q,rw*q,rh*q,rx*LBS,ry*LBS,rw*LBS,rh*LBS);
 if(gs.fade>0){lbo.setTransform(1,0,0,1,0,0);lbo.globalAlpha=Math.min(1,gs.fade*2.5);lbo.fillStyle='#000';lbo.fillRect(0,0,cw,ch);lbo.globalAlpha=1}}
function lbMap(c,mw,mh,big){const s=INT.lobby;if(!s)return;const k=Math.min(mw/LBIW,mh/LBIH),ow=(mw-LBIW*k)/2,oh=(mh-LBIH*k)/2,kw=k/LBS;c.fillStyle='#0e0b14';c.fillRect(0,0,mw,mh);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 if(s.hi)c.drawImage(s.hi,ow,oh,LBIW*k,LBIH*k);else c.drawImage(s.bg,0,0,LBIW*LBS,LBIH*LBS,ow,oh,LBIW*k,LBIH*k);c.imageSmoothingEnabled=false;
 const fs=Math.max(11,Math.round(mw*(big?.022:.062)));c.font='bold '+fs+'px "DotGothic16","Noto Sans TC",sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=Math.max(3,fs*.28);
 for(const[t,x,y,col]of[['交流區',700,232,'#ffd34d'],['切磋擂台',700,525,'#ff9a8a'],['訓練區',1180,600,'#8ad8ff'],['庭園',180,400,'#a8e8a0'],['休憩區',190,620,'#f0e6d0'],['出口',700,935,'#f0e6d0']]){if(!big&&(t==='庭園'||t==='休憩區'))continue;c.strokeStyle='rgba(0,0,0,.85)';c.strokeText(t,ow+x*k,oh+y*k);c.fillStyle=col;c.fillText(t,ow+x*k,oh+y*k)}
 const P=(x,y,r,col)=>{const px=Math.round(ow+x*kw),py=Math.round(oh+y*kw);c.fillStyle='#000';c.fillRect(px-r-1,py-r-1,r*2+2,r*2+2);c.fillStyle=col;c.fillRect(px-r,py-r,r*2,r*2)};
 for(const o of LB.rem.values())P(o.x,o.y,big?6:4,o.ar?'#ff6a5a':'#6aff8a');P(me.x,me.y,big?7:5,(time*4|0)%2?'#fff':'#ffd34d')}
function lbSeat(o){if(!lbIn())return;if(me.sit&&me.sit.o===o){if(o.tea&&!(me.tea>0)){me.tea=2.4;snd('shine',null,null,{vol:.2})}return}
 for(const r of LB.rem.values())if(r.em&&dist(r.x,r.y,o.x,o.y)<14){toast('這個位子有人坐了');return}
 me.sit={o};me.tea=0;me.x=o.x;me.y=o.y;me.face=o.f||me.face;me.spin=null;AU.play('step',{pitch:.7});if(!LB.sh){LB.sh=1;toast(o.tea?'坐下了:再按一次互動可以喝茶,移動即可起身':'坐下了:移動即可起身')}}
function drawSit(a,tp){const px=SX(a.x),py=SY(a.y),f=a.face<0?-1:1;ctx.save();ctx.beginPath();ctx.rect(px-48,py-96,96,95);ctx.clip();ctx.translate(0,6);drawActor({...a,mv:false,atk:0,aim:undefined,pose:'',air:0,mt:'',noWpn:1,blink:0});ctx.restore();
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(px-12,py-2,24,3);ctx.fillStyle='#17121c';ctx.fillRect(px-9,py-5,18,4);ctx.fillStyle='#2a2234';ctx.fillRect(px-9,py-5,18,1);ctx.fillStyle='#17121c';ctx.fillRect(px+f*8-3,py-4,6,3);
 if(tp>=0){const k=Math.sin(Math.min(1,tp)*Math.PI),cx=px+f*9,cy=py-14-Math.round(k*10);ctx.fillStyle='#e8e0d0';ctx.fillRect(cx-3,cy,6,5);ctx.fillStyle='#7a9a4a';ctx.fillRect(cx-2,cy,4,1);ctx.fillStyle='#b8b0a0';ctx.fillRect(cx-3,cy+4,6,1);if(a.seed&&Math.random()<.12)parts.push({x:a.x+f*9,y:a.y-28,vx:rnd(-4,4),vy:rnd(-16,-8),t:.9,m:.9,c:'#f0f0f0',g:-4,s:1})}}
function drawWd(e){const x=SX(e.x),y=SY(e.y),F=(c,a,b,w,h)=>{ctx.fillStyle=c;ctx.fillRect(a,b,w,h)};
 if(e.wd===2){const a=Math.round(e.hurt>0?Math.sin(time*38)*4:Math.sin(time*1.4+e.x)*1);shadowAt(e.x,e.y,9);F('#8a7a5a',x,y-80,1,22);F('#8a7a5a',x+a/2|0,y-66,1,10);F('#4a2c1e',x-9+a,y-58,18,42);F('#6a4030',x-9+a,y-58,6,42);F('#7e5040',x-8+a,y-56,2,38);F('#2a1a10',x-9+a,y-54,18,3);F('#2a1a10',x-9+a,y-24,18,3);F('#3a2218',x-7+a,y-16,14,3);F('#d4a72c',x-2+a,y-42,4,8);if(e.hurt>0){ctx.globalAlpha=.5;F('#fff',x-9+a,y-58,18,42);ctx.globalAlpha=1}return}
 const sw=e.hurt>0?Math.round(Math.sin(time*60)*2):0;shadowAt(e.x,e.y,11);F('#3a2416',x-10,y-4,20,5);F('#5a3a22',x-10,y-4,20,2);F('#6a4428',x-5+sw,y-46,10,43);F('#8e6238',x-5+sw,y-46,3,43);F('#4a2e1a',x+3+sw,y-46,2,43);F('#3a2416',x-6+sw,y-48,12,3);F('#2a1a10',x-5+sw,y-36,10,2);F('#2a1a10',x-5+sw,y-20,10,2);
 F('#7a5232',x-17+sw,y-40,12,4);F('#9a6a3c',x-17+sw,y-40,12,1);F('#7a5232',x+5+sw,y-33,13,4);F('#9a6a3c',x+5+sw,y-33,13,1);F('#7a5232',x-15+sw,y-27,10,4);F('#9a6a3c',x-15+sw,y-27,10,1);F('#7a5232',x+5+sw,y-14,12,4);F('#6a4428',x+14+sw,y-14,4,10);
 if(e.hurt>0){ctx.globalAlpha=.5;F('#fff',x-5+sw,y-46,10,43);ctx.globalAlpha=1}}
bx('畫中世界',()=>lobbyEnter()).id='menuLb';


{const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
 const fsBtn=document.createElement('button');fsBtn.className='mb';fsBtn.id='menuFs';fsBtn.textContent='全螢幕';$('menu').insertBefore(fsBtn,$('menu').firstChild);
 const upd=()=>{fsBtn.textContent=fsEl()?'離開全螢幕':'全螢幕';setTimeout(()=>{try{resize()}catch(_){}},200)};document.addEventListener('fullscreenchange',upd);document.addEventListener('webkitfullscreenchange',upd);
 fsBtn.onclick=()=>{const d=document.documentElement;try{if(fsEl()){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
  const rq=d.requestFullscreen||d.webkitRequestFullscreen;if(!rq)throw 0;const p=rq.call(d,{navigationUI:'hide'});Promise.resolve(p).then(()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(_){}}).catch(()=>fsFail())}catch(_){fsFail()}};
 const fsFail=()=>toast(/iPhone|iPod/.test(navigator.userAgent)?'iPhone 的瀏覽器不支援網頁全螢幕:請按 Safari 下方「分享」→「加入主畫面」,從主畫面圖示開啟就是全螢幕。':'此頁面無法切換全螢幕(可能被內嵌頁面限制)。請用 GitHub 版直接開啟,或「加入主畫面」後開啟。',true)}
{const ios=/iPhone|iPad|iPod/.test(navigator.userAgent),sa=navigator.standalone||matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: standalone)').matches;
 if(sa)document.body.classList.add('standalone');
 try{if(location.protocol==='https:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(_){}
 if(document.body.classList.contains('touch')&&!sa){let shown=0;try{shown=sessionStorage.getItem('fsHint')}catch(_){}if(!shown){try{sessionStorage.setItem('fsHint',1)}catch(_){}setTimeout(()=>{if(gs.mode!=='title')toast(ios?'想要無網址列的全螢幕:Safari「分享」→「加入主畫面」,從主畫面圖示開啟。':'點選單「全螢幕」即可隱藏上下列;或用瀏覽器「加入主畫面」安裝後開啟。',true)},9000)}}}
{const tg=$('menuTg'),mn=$('menu');const sync=()=>{tg.hidden=mn.hidden;if(mn.hidden)document.body.classList.remove('menuOpen')};new MutationObserver(sync).observe(mn,{attributes:true,attributeFilter:['hidden']});sync();
 tg.onclick=e=>{e.stopPropagation();const o=document.body.classList.toggle('menuOpen');tg.textContent=o?'✕ 關閉':'☰ 選單'};new MutationObserver(()=>{const o=document.body.classList.contains('menuOpen'),t=o?'✕ 關閉':'☰ 選單';if(tg.textContent!==t)tg.textContent=t}).observe(document.body,{attributes:true,attributeFilter:['class']});
 mn.addEventListener('click',e=>{if(e.target.closest('.mb'))setTimeout(()=>document.body.classList.remove('menuOpen'),0)});
 addEventListener('pointerdown',e=>{if(document.body.classList.contains('menuOpen')&&!e.target.closest('#menu,#menuTg'))document.body.classList.remove('menuOpen')},true);
 addEventListener('keydown',e=>{if(e.code==='Escape')document.body.classList.remove('menuOpen')})}
bx('副本',()=>$('menuTrain').click());
bx('教學',()=>showTut());
bx('活動',()=>showEvt());
bx('世界',()=>showWL());
bx(AU.music?'音樂:開':'音樂:關',function(){AU.setMusic(!AU.music);this.textContent=AU.music?'音樂:開':'音樂:關'});bx(AU.on?'音效:開':'音效:關',function(){AU.setOn(!AU.on);this.textContent=AU.on?'音效:開':'音效:關';if(AU.on){AU.init();AU.play('chime')}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b)AU.play('click')},true);
function wlRefresh(){const mx=WLMAX(),cur=WLV();$('wlB').innerHTML='';const p=document.createElement('p');
 p.innerHTML=(nr&&!isHost?'<b>連線中:世界等級由房主決定。</b><br>':'')+'目前世界等級:<b>Lv'+cur+'</b>(小怪生命 ×'+(cur?6*cur:1)+'、頭目生命 ×'+(cur?1+cur:1)+'、攻擊 ×'+(1+cur*.4).toFixed(1)+')<br>已解鎖上限:Lv'+mx+'(每完成一章主線 +1)<br>'+(cur<mx?'<b style="color:#ff8a7a">⚠ 世界等級未達上限,主線劇情暫停推進。</b><br>':'')+'獎勵:經驗 ×'+(1+cur*.5).toFixed(1)+'、金幣 ×'+(1+cur*.3).toFixed(1)+'<br>等級上限:<b>Lv'+LVCAP()+'</b>(初始 20,世界等級每提升 1 級 +5,最高 Lv'+LVMAX+';以你到過的最高世界等級計算)'+(me.lv>=LVCAP()&&LVCAP()<LVMAX?'<br><b style="color:#ffd34d">你已達等級上限,提升世界等級即可繼續升級。</b>':'');$('wlB').appendChild(p);
 $('wlM').disabled=!(isHost||!nr)||(me.wl|0)<=0;$('wlP').disabled=!(isHost||!nr)||(me.wl|0)>=mx}
function wlSet(v){const mx=WLMAX();v=Math.max(0,Math.min(mx,v));if(v===(me.wl|0))return;me.wl=v;me.flags=me.flags||{};if(v>(me.flags.wlTop|0)){me.flags.wlTop=v;lateDo(1.6,()=>toast('等級上限提升至 Lv.'+LVCAP()+'!',true))}for(const e of enemies.slice())if((e.sc==='w'||e.sc==='ug')&&!ET[e.t].dm)removeEnemy(e);updQuest();toast('世界等級設為 Lv'+v+'(生命 ×'+(v?6*v:1)+'、攻擊 ×'+(1+v*.4).toFixed(1)+')',true);dirty();wlRefresh();updGuide&&updGuide()}
function showWL(){$('wl').style.display='flex';wlRefresh()}
$('wlX').onclick=()=>{$('wl').style.display='none'};$('wlM').onclick=()=>wlSet((me.wl|0)-1);$('wlP').onclick=()=>wlSet((me.wl|0)+1);

bx('匯出存檔',async()=>{if(!acct){toast('訪客無法存檔');return}await saveNow();const t=JSON.stringify(acct),u=URL.createObjectURL(new Blob([t],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='naniwa_'+acct.name+'.json';a.click();toast('已匯出存檔檔案')});
bx('匯入存檔',()=>{const i=document.createElement('input');i.type='file';i.accept='.json';i.onchange=async()=>{try{const r=JSON.parse(await i.files[0].text());if(!r||!r.name||!r.save)throw 0;await Store.write(r.name,r);toast('已匯入帳號「'+r.name+'」,請登出後重新登入',true)}catch(e){toast('匯入失敗:檔案格式不對')}};i.click()});
$('menuOut').onclick=async()=>{try{await Promise.race([saveNow(),new Promise(r=>setTimeout(r,3000))])}catch(e){}location.reload()};
$('ui').addEventListener('pointerdown',e=>{if(e.target===$('ui'))closeUI()});
cv.addEventListener('pointerdown',e=>{if(gs.mode==='dialog'){advance();return}if(gs.mode!=='play')return;const wx=CX+e.clientX/SC,wy=CY+e.clientY/SC;
 const n=nearNpcs().find(n=>dist(n.x,n.y-14,wx,wy)<22);if(n&&dist(n.x,n.y,me.x,me.y)<90)talk(n);else if(e.pointerType==='mouse'&&e.button===0)atkPress()});
addEventListener('pointerup',e=>{if(e.pointerType==='mouse')atkRelease()});addEventListener('blur',()=>atkRelease());$('cutK').onclick=e=>{e.stopPropagation();cutEnd()};
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){MOUSE.sx=e.clientX;MOUSE.sy=e.clientY;MOUSE.on=1}});addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){MOUSE.sx=e.clientX;MOUSE.sy=e.clientY;MOUSE.on=1}else MOUSE.on=0});
$('dlg').addEventListener('pointerdown',e=>{if(e.target.classList.contains('choice'))return;e.preventDefault();advance()});
if(matchMedia('(pointer:coarse)').matches||'ontouchstart' in window)document.body.classList.add('touch');
(function(){const lock=()=>{try{const e=document.documentElement;const p=(!document.fullscreenElement&&e.requestFullscreen)?e.requestFullscreen():Promise.resolve();Promise.resolve(p).catch(()=>{}).then(()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(_){}})}catch(_){}};
const b=document.getElementById('rotFs');if(b){b.onclick=lock;if(!(screen.orientation&&screen.orientation.lock&&document.documentElement.requestFullscreen))b.style.display='none'}
const go=document.getElementById('rotGo');if(go)go.onclick=()=>{RT.opt=1;try{localStorage.setItem('rotL','1')}catch(_){}resize();dispatchEvent(new Event('resize'))};
if(document.body.classList.contains('touch'))addEventListener('pointerdown',function f(){lock();removeEventListener('pointerdown',f)},{once:true});
try{addEventListener('orientationchange',()=>setTimeout(()=>{try{resize()}catch(_){}},250))}catch(_){}})();
{const joy=$('joy'),k=$('joyk');let id=null,bx=0,by=0;const zone=$('cv');joy.style.pointerEvents='none';
 const set=e=>{const r=(joy.offsetWidth||120)/2,q=PT(e);let dx=(q.x-bx)/r,dy=(q.y-by)/r;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}joyV.x=dx;joyV.y=dy;k.style.transform='translate('+dx*34+'px,'+dy*34+'px)'};
 addEventListener('pointerdown',e=>{if(id!==null||e.target!==zone||!document.body.classList.contains('touch')||PT(e).x>RT.w*.5||gs.mode!=='play')return;e.preventDefault();e.stopImmediatePropagation();id=e.pointerId;{const q=PT(e);bx=q.x;by=q.y}const w=joy.offsetWidth||120;joy.style.left=(bx-w/2)+'px';joy.style.top=(by-w/2)+'px';joy.style.bottom='auto';joy.classList.add('act');set(e)});addEventListener('pointermove',e=>{if(e.pointerId===id){set(e);e.stopImmediatePropagation()}},true);
 const up=e=>{if(e.pointerId===id){id=null;joyV.x=joyV.y=0;k.style.transform='';joy.style.left='';joy.style.top='';joy.style.bottom='';joy.classList.remove('act')}};addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);
 $('tbD').addEventListener('pointerdown',e=>{e.preventDefault();dodge()});$('tbS').addEventListener('pointerdown',e=>{e.preventDefault();castSlot(0)});{const a=$('tbA');a.addEventListener('pointerdown',e=>{e.preventDefault();a.setPointerCapture(e.pointerId);keys.atkBtn=1});const u=()=>{keys.atkBtn=0};a.addEventListener('pointerup',u);a.addEventListener('pointercancel',u)}{const c=$('tbC');c.addEventListener('pointerdown',e=>{e.preventDefault();c.setPointerCapture(e.pointerId);c.classList.add('on');chgPress()});const u=()=>{c.classList.remove('on');atkRelease()};c.addEventListener('pointerup',u);c.addEventListener('pointercancel',u)}$('tbT').addEventListener('pointerdown',e=>{e.preventDefault();interact()});$('prompt').addEventListener('pointerdown',e=>{if(!document.body.classList.contains('touch'))return;e.preventDefault();e.stopPropagation();interact()});if(document.body.classList.contains('touch')||matchMedia('(pointer:coarse)').matches){const k=$('dk');if(k)k.textContent='▼ 點一下繼續'}$('tbR').addEventListener('pointerdown',e=>{e.preventDefault();toggleMount()});{const s=$('tbSp');s.addEventListener('pointerdown',e=>{e.preventDefault();s.setPointerCapture(e.pointerId);keys.sprintBtn=1});const u=()=>{keys.sprintBtn=0};s.addEventListener('pointerup',u);s.addEventListener('pointercancel',u)}$('quest').addEventListener('click',()=>$('quest').classList.toggle('open'));
 /* 手機快捷列:騎乘 + 消耗寶玉 */
 {const q=document.createElement('div');q.id='quick';$('touch').appendChild(q);q.appendChild($('tbR'));
  for(const id of['gem_hp','gem_atk','gem_inv']){const b=document.createElement('button');b.className='tb qk';b.dataset.id=id;b.style.background=ITEM[id].c;b.innerHTML='<span>'+ITEM[id].n[0]+'</span><em>0</em>';b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(gs.mode!=='play'||me.dead)return;if(!has(id))return;if(id==='gem_hp'&&me.hp>=me.mhp){toast('生命已滿');return}useItem(id);vib(15)});q.appendChild(b)}
  $('mini').addEventListener('pointerdown',e=>{if(!document.body.classList.contains('touch')||gs.mode!=='play')return;e.preventDefault();toggleUI('map')});
  $('hSp').addEventListener('pointerdown',e=>{if(!document.body.classList.contains('touch')||gs.mode!=='play')return;e.preventDefault();e.stopPropagation();toggleUI('skill')})}}

/* ================= 主迴圈 ================= */
let last=performance.now();
function frame(now){let dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;
 if(gs.hs>0){gs.hs-=dt;dt=0}
 try{update(dt);
  if(gs.mode==='title'){cam.x=162*T-LW/2+Math.sin(time*.1)*60;cam.y=96*T-LH/2;time+=dt}
  drawScene();if(gs.mode==='ui'&&UI.cv&&UI.tab==='map')drawBigMap(UI.cv);hudT-=dt;if(hudT<=0&&gs.mode!=='title'){hudT=.06;updateHud();drawMini()}}catch(e){if(!window.__err){window.__err=e;console.error(e)}}
 requestAnimationFrame(frame)}
// 標題畫面:亂數小怪預覽
resize();showStep('stAuth');
{const last_=LS.get('naniwa2:last');if(last_)$('uName').value=last_}
Store.init();
window.__game={openTrade,TR,durOf,durSet,wearW,repairList,tradeRx,trPeers,SPR,chargeAtk,CHGW,chatFilter,wxSet,wlSet,showWL,NH,remotes,castSkill,hitE,openEnding,finishEnd,QUEST,SBOSS,ET,talk,npcs,get dl(){return dl},advance,summonSpirit,skFxSpawn,SK,toggleEquip,hotbar,skBuff,wfxAtk,learn,TREE,get cur(){return cur},scn,openShop,buy,dodge,deathFx,bumpCombo,applyHit,dgOpen,doAdv,doAwk,doSchool,doEnch,doSpi,summonSpirit,addRage,DG,DGC,recalc,st,snapshot,applySave,vis,UI,renderUI,FLOWERS,CATSPOT,CHESTS,personSpec,frameOf,actorMe,SPR:SPR,me,gs,enemies,npcs,B,CHESTS,begin,acct:()=>acct,newChar,cast:castSlot,gain,addGold,toggleUI,closeUI,talk,interact,learn,buy,useItem,enterB,leaveB,time:()=>time,hostStep,focusT,scriptFor,zoneAt,ZONES,ET,hitsSolid,WORLD,saveNow,doRegister,doLogin,selCls:c=>{selCls=c}};
/* ===== 新手教學 ===== */
let tutPg=0;
function tutWhere(role){const b=B.find(x=>x.role===role&&x.door);if(!b)return'(地圖上尋找)';const dx=b.door.x-me.x,dy=b.door.y-me.y,n=Math.round(Math.hypot(dx,dy)/T);if(n<4)return'就在你附近';const a=Math.atan2(dy,dx),dirs=['東','東南','南','西南','西','西北','北','東北'],d=dirs[(Math.round(a/(Math.PI/4))+8)%8];return'位在你的'+d+'方,約 '+n+' 格(小地圖 M 上標有「'+({gem:'寶',smith:'鍛',gear:'裝',stable:'騎',dojo:'道',tea:'茶'}[role]||ROLEN[role])+'」)'}
function tutPages(){const t=document.body.classList.contains('touch');return[
 ['① 基本操作',t?'<p><b>左下搖桿</b>移動,<b>右下「攻」</b>普攻,旁邊的技能鈕放技能,靠近人物/門會出現互動鈕。</p><p>請將手機<b>橫放</b>遊玩;左上「☰ 選單」可存檔、匯出存檔、開背包與任務。</p>':'<p><b>WASD</b> 移動 ・ <b>J</b> 普攻 ・ <b>空白 / 1–4</b> 放技能 ・ <b>E</b> 互動/進門 ・ <b>R</b> 上馬 ・ <b>Shift</b> 閃避(騎乘時衝刺)</p><p><b>F</b> 祖靈 ・ <b>U</b> 修行(技能樹) ・ <b>Q</b> 任務 ・ <b>M</b> 地圖。</p>'+'<p>你是一名黑衣浪人。按住方向攻擊會朝該方向揮刀。</p>'],
 ['② 戰鬥與成長','<p>普攻連按會形成連擊,<b>第 3 下是終結技</b>(範圍更大、傷害更高)。</p><p>升級獲得屬性與<b>技能點</b>,到「修行」學技能;技能欄<b>最多帶 4 個</b>,部分技能附帶增益。</p><p><b>閃避</b>有短暫無敵。血量低時別硬撐,可以回城下町茶屋/用寶玉補給。</p><p>武器可在背包<b>附魔</b>,而且<b>每把武器各自附魔</b>。</p>'],
 ['③ 各商店在哪','<p><b>鍛冶屋</b>(買刀、合成名刀、妖刀試煉):'+tutWhere('smith')+'</p><p><b>裝束屋</b>(頭盔/面具,有動態特效):'+tutWhere('gear')+'</p><p><b>寶玉屋</b>(一次性強化寶玉):'+tutWhere('gem')+'</p><p><b>坐騎屋</b>(坐騎與寵物):'+tutWhere('stable')+'</p><p><b>道場</b>(宮本師範):'+tutWhere('dojo')+'</p><p style="opacity:.8">走到門口按 E(手機按互動鈕)進入;NPC 頭上的 <b>?</b> 是可接任務、<b>!</b> 是可交任務。</p>'],
 ['④ 副本、素材與名刀','<p>選單的<b>「副本」</b>可進入 5 個副本,三種難度(常/修羅/羅刹)。副本怪血量極高,Boss 更強,建議組隊。</p><p>部分名刀只能由副本掉落(<b>機率 15%</b>);Boss 有 <b>5%</b> 掉「妖王之魂」,是合成名刀的素材。</p><p>野外的<b>彼岸花</b>可採集,也是任務與合成材料。聽說城外有位神祕旅人,身懷一把冰藍的名刀……</p>'],
 ['⑤ 存檔與連線','<p>遊戲會自動存檔,選單也有手動「存檔」,可<b>匯出/匯入存檔</b>備份。</p><p>主選單「開創世界」取得<b>世界代碼</b>,朋友輸入代碼即可一起冒險(GitHub 版為 P2P 連線)。</p><p>隨時可從選單「教學」重看這份說明。祝武運昌隆!</p>']]}
function showTut(pg){const P=tutPages();tutPg=Math.max(0,Math.min(P.length-1,pg==null?0:pg));const [h,b]=P[tutPg];$('tut').style.display='flex';$('tutT').textContent=h;$('tutB').innerHTML=b;$('tutN').textContent=(tutPg+1)+' / '+P.length;$('tutP').style.visibility=tutPg?'visible':'hidden';$('tutNx').textContent=tutPg===P.length-1?'開始冒險':'下一頁'}
function closeTut(){$('tut').style.display='none';me.flags.tut=1;dirty()}

const EVT_CODE='MUSOU-TENTUI-550';
function evtRefresh(){const n=me.bag.tticket|0;$('evtB').innerHTML='<p><b>天墜・無雙</b>(攻擊 +300,六大特性)<br>任務:擊敗任何敵人,<b>2%</b>機率掉落「天堂門票」。<br>用門票抽獎,每抽 <b>1%</b> 機率獲得天墜・無雙、<b>1%</b> 機率獲得傳說坐騎「聖焰麒麟」。</p><p>持有門票:<b>'+n+'</b> 張 ｜ 累計取得:'+(me.flags.tkTot|0)+' ｜ 累計抽獎:'+(me.flags.pulls|0)+(has('w_samurai_14')||(me.eq.w|0)===14?' ｜ <b>已擁有天墜・無雙</b>':'')+'</p><p style="opacity:.7;font-size:12px">未中獎品:金幣、經驗、妖王之魂。重複抽中改為 100000G。</p>';$('evt1').disabled=n<1;$('evt10').disabled=n<10}
function evtLog(t){const d=document.createElement('div');d.innerHTML=t;$('evtLog').prepend(d)}
function evtPull(){me.bag.tticket=(me.bag.tticket|0)-1;if(me.bag.tticket<=0)delete me.bag.tticket;me.flags.pulls=(me.flags.pulls|0)+1;const r=Math.random()*100;let s;
 if(r<1){if(has('w_samurai_14')||(me.eq.w|0)===14){addGold(100000,true);s='<b style="color:#ffd34d">★ 天墜・無雙(已擁有,轉為 100000G)</b>'}else{addItem('w_samurai_14');s='<b style="color:#ffd34d">★★★ 天墜・無雙!!!(已放入背包)</b>';toast('獲得「天墜・無雙」!',true);AU.play('fanfare');shake(10);gs.flash=.6;burst(me.x,me.y-14,['#fff0b0','#ffd060','#fff'],50,260)}}
 else if(r<2){if(has('mt_qilin')||me.eq.m==='qilin'){addGold(60000,true);s='<b style="color:#ffd34d">★ 聖焰麒麟(已擁有,轉為 60000G)</b>'}else{addItem('mt_qilin');s='<b style="color:#ffd34d">★★★ 聖焰麒麟!!!(坐騎,已放入背包)</b>';toast('獲得「聖焰麒麟」!',true);AU.play('fanfare');shake(8);gs.flash=.5}}
 else if(r<39){addGold(1500,true);s='金幣 1500G'}else if(r<69){addGold(4000,true);s='金幣 4000G'}else if(r<84){gain(2000,true);s='經驗 +2000'}else if(r<89){addItem('bsoul');s='妖王之魂 ×1'}else{addGold(20000,true);s='金幣 20000G'}
 dirty();return s}
function showEvt(){$('evt').style.display='flex';evtRefresh()}
$('evtX').onclick=()=>{$('evt').style.display='none'};
$('evt1').onclick=()=>{if((me.bag.tticket|0)<1)return;evtLog('抽獎:'+evtPull());evtRefresh()};
$('evt10').onclick=()=>{if((me.bag.tticket|0)<10)return;const a=[];for(let i=0;i<10;i++)a.push(evtPull());evtLog('十連:'+a.join('、'));evtRefresh()};
$('evtGo').onclick=()=>{const c=$('evtCode').value.trim().toUpperCase();if(!c)return;if(c==='CHIGOKU-AKAYO-550'){if(has('w_samurai_15')||(me.eq.w|0)===15){evtLog('你已擁有血獄・赤夜。')}else{addItem('w_samurai_15');dirty();evtLog('<b style="color:#ff4a5a">兌換成功!獲得「血獄・赤夜」(已放入背包)</b>');toast('獲得「血獄・赤夜」!',true);shake(10);gs.flash=.6;burst(me.x,me.y-14,['#ff2a3a','#a0101c','#fff'],50,260)}$('evtCode').value=''}else if(c===EVT_CODE){if(has('w_samurai_14')||(me.eq.w|0)===14){evtLog('你已擁有天墜・無雙。')}else{addItem('w_samurai_14');dirty();evtLog('<b style="color:#ffd34d">兌換成功!獲得「天墜・無雙」(已放入背包)</b>');toast('獲得「天墜・無雙」!',true);AU.play('fanfare');shake(10);gs.flash=.6;burst(me.x,me.y-14,['#fff0b0','#ffd060','#fff'],50,260)}$('evtCode').value=''}else evtLog('無效的兌換碼。');evtRefresh()};
$('tutP').onclick=()=>showTut(tutPg-1);$('tutNx').onclick=()=>{if(tutPg>=tutPages().length-1)closeTut();else showTut(tutPg+1)};$('tutX').onclick=closeTut;
{const mn=$('menu'),all=[...mn.querySelectorAll('button')],find=k=>all.find(b=>b.id===k)||all.find(b=>b.textContent.trim().startsWith(k));
 const G=[['角色',['menuBag','menuSkill','menuQuest','menuMap','menuTrain','ride']],['冒險・交流',['副本','世界','活動','menuLb','menuChat','menuAnn']],['系統',['menuFs','音樂','音效','menuSave','匯出','匯入']],['其他',['menuCode','教學','menuOut']]],used=new Set();
 const grp=(t,bs)=>{const d=document.createElement('div');d.className='mgrp';const h=document.createElement('div');h.className='mgh';h.textContent=t;const r=document.createElement('div');r.className='mgr';d.appendChild(h);d.appendChild(r);for(const b of bs)r.appendChild(b);mn.appendChild(d)};
 for(const[t,ks]of G){const bs=[];for(const k of ks){const b=find(k);if(b&&!used.has(b)){used.add(b);bs.push(b)}}grp(t,bs)}
 {const c=document.createElement('button');c.id='menuCl';c.className='btn';c.textContent='✕ 關閉選單';c.onclick=e=>{e.stopPropagation();document.body.classList.remove('menuOpen')};mn.insertBefore(c,mn.firstChild)}
 const rest=all.filter(b=>!used.has(b));if(rest.length)mn.lastChild.querySelector('.mgr').append(...rest)}
requestAnimationFrame(frame);
})();
