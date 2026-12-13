/* ===== SPR: procedural pixel-art library (all sprites face RIGHT) ===== */
const SPR=(()=>{
const cache=new Map(),wmW=new WeakMap(),wmF=new WeakMap();
const CW={};let PORT=null;try{for(const t of[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]){const a=ASSETS[t];if(!a)continue;const frs=a.fr||[a.hand],ims=frs.map(()=>new Image()),ic=new Image(),o={im:ims[0],ims,ic,a,ok:false};let n=0;ims.forEach((im,k)=>{im.onload=()=>{if(++n===ims.length){o.ok=true;for(const k of[...cache.keys()])if(/^I?Wsamurai/.test(k))cache.delete(k);try{for(const k in IUC)delete IUC[k]}catch(e){}}};im.src=frs[k]});ic.src=a.icon;CW[t]=o}PORT=new Image();PORT.src=ASSETS.por}catch(e){}
let X;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=false;return[c,x]};
const R=(x,y,w,h,c)=>{if(w<=0||h<=0)return;X.fillStyle=c;X.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const P=(x,y,c)=>R(x,y,1,1,c);
const hx=h=>{h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
const rg=(r,g,b)=>'#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const A=hx(a),B=hx(b);return rg(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,A[2]+(B[2]-A[2])*t)};
const lit=(c,t=.25)=>mix(c,'#fff0c0',t),drk=(c,t=.3)=>mix(c,'#1c1432',t);
const ell=(cx,cy,rx,ry,c)=>{for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-y*y/(ry*ry||1))));R(cx-w,cy+y,w*2+1,1,c)}};
const sell=(cx,cy,rx,ry,c)=>{ell(cx,cy,rx,ry,drk(c,.32));ell(cx-1,cy-1,Math.max(1,rx-1),Math.max(1,ry-1),c);if(rx>3&&ry>3)ell(cx-2,cy-2,Math.max(1,rx-3),Math.max(1,ry-3),lit(c,.22))};
const ln=(x0,y0,x1,y1,c,t=1)=>{x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(;;){R(x0,y0,t,t,c);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}};
const sh=(x,y,w,h,c)=>{R(x,y,w,h,c);if(w>2&&h>2){R(x,y,w,1,lit(c,.22));R(x,y,1,h,lit(c,.12));R(x,y+h-1,w,1,drk(c,.25));R(x+w-1,y,1,h,drk(c,.18))}};
function finish(c,ol='#1b1424',rim=true){const w=c.width,h=c.height,x=c.getContext('2d'),id=x.getImageData(0,0,w,h),d=id.data,o=new Uint8ClampedArray(d),oc=hx(ol);
 const A=(i,j)=>i<0||j<0||i>=w||j>=h?0:o[(j*w+i)*4+3];
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const p=(j*w+i)*4;
  if(o[p+3]>0){if(rim&&o[p+3]>200){const up=!A(i,j-1),lf=!A(i-1,j),dn=!A(i,j+1),rt=!A(i+1,j);
    if(dn||rt){d[p]=d[p]*.72+10;d[p+1]=d[p+1]*.72+6;d[p+2]=d[p+2]*.74+24}
    else if(up||lf){d[p]=d[p]+(255-d[p])*.26;d[p+1]=d[p+1]+(240-d[p+1])*.26;d[p+2]=d[p+2]+(190-d[p+2])*.22}}}
  else{let f=-1;if(A(i,j-1))f=((j-1)*w+i)*4;else if(A(i-1,j))f=(j*w+i-1)*4;else if(A(i+1,j))f=(j*w+i+1)*4;else if(A(i,j+1))f=((j+1)*w+i)*4;
   if(f>=0){d[p]=oc[0]*.72+o[f]*.28*.5;d[p+1]=oc[1]*.72+o[f+1]*.28*.5;d[p+2]=oc[2]*.72+o[f+2]*.28*.5;d[p+3]=255}}}
 x.putImageData(id,0,0);return c}
const memo=(k,f)=>{if(!cache.has(k))cache.set(k,f());return cache.get(k)};

/* ---------- 人物 ---------- */
const PO={idle:[{b:0},{b:1}],
 walk:[{b:0,lfx:3,rfx:-3,rfy:-1,fay:-1,bay:1},{b:-1,lfy:-1,fay:0,bay:0},{b:0,lfx:-3,rfx:3,lfy:-1,fay:1,bay:-1},{b:-1,rfy:-1,fay:0,bay:0}],
 atk:[{fax:-3,fay:-8,lean:-1,b:0,rfx:-1},{fax:6,fay:-3,lean:2,lfx:2,rfx:-2,b:0},{fax:3,fay:0,lean:1,b:0}]};
function person(spec){return memo('P'+JSON.stringify(spec),()=>{
 const s=Object.assign({robe:'#7a6a52',robe2:'#c8b27a',pants:null,hair:'#1a1418',skin:'#f2d2ac',sash:'#8a3b2e',hat:'none',cls:null,female:false,small:false},spec);
 const out={w:32,h:40,ax:16,ay:37,idle:[],walk:[],atk:[],hand:{idle:[],walk:[],atk:[]}};
 for(const kind of['idle','walk','atk'])PO[kind].forEach((p,i)=>{const r=drawPerson(s,p,i,kind);out[kind].push(r.c);out.hand[kind].push(r.h)});
 return out})}
function drawPerson(s,p,fi,kind){
 const[c,x]=mk(32,40);X=x;
 const sm=s.small,legH=sm?3:5,skH=sm?4:6,toH=sm?6:9,heH=10,heW=sm?12:10,feetB=36,legTop=feetB-legH+1,skTop=legTop-skH,toTop=skTop-toH;
 const b=p.b|0,lean=p.lean|0,fax=p.fax|0,fay=p.fay|0,bay=p.bay|0,lfx=p.lfx|0,lfy=p.lfy|0,rfx=p.rfx|0,rfy=p.rfy|0;
 const cl=s.cls,robe=s.robe,r2=s.robe2,skin=s.skin,pants=s.pants||(cl==='ninja'?'#23212c':cl==='mage'?'#7a4aaa':cl==='samurai'?'#3d4a7a':drk(robe,.32));
 const female=s.female;
 const cx=16+lean,hl=cx-(heW>>1),hr=hl+heW-1,hy=toTop-heH+1+b;
 // scarf tail (behind)
 if(cl==='ninja'){const f=[0,1,0,-1][(fi+(kind==='atk'?1:0))%4];for(let i=0;i<9;i++){R(cx-7-i,toTop-1+b+((i>>1)%2?f:0)+(i>5?1:0),1,2,i%3?'#b3282d':'#d83a3a')}}
 // back arm
 const bax=cx-8,bay0=toTop+1+b;
 if(cl==='mage'){sh(bax-1,bay0,4,toH-1+bay,'#efe8d8');R(bax-1,bay0+toH-2+bay,4,1,'#6f3fa5');R(bax,bay0+toH+bay,2,2,skin)}
 else{sh(bax,bay0,3,toH-2+bay,cl==='ninja'?'#2b2935':robe);if(cl==='ninja')R(bax,bay0+toH-4+bay,3,1,'#9a98a6');R(bax,bay0+toH-2+bay,3,2,skin)}
 // legs
 const leg=(lx,ly,col)=>{const t=legTop+(ly<0?ly:0);R(lx,legTop,4,legH-2,pants);if(cl==='ninja'){R(lx,legTop+1,4,1,'#9a98a6');R(lx,legTop+3,4,1,'#9a98a6')}
  const fy=feetB-1+(ly<0?-1:0);R(lx-1,fy,6,1,'#efe8d8');R(lx-1,fy+1,6,1,s.female?'#6a3b2a':'#3a2a2a')};
 leg(cx-5+lfx,lfy);leg(cx+1+rfx,rfy);
 // hakama / skirt
 for(let i=0;i<skH;i++){const hw=6+Math.ceil(i/2)+(female?0:1);R(cx-hw,skTop+i+b*(i<2?1:0),hw*2,1,i===skH-1?drk(pants,.3):pants);}
 for(let i=2;i<12;i+=3)R(cx-6+i,skTop+1,1,skH-1,drk(pants,.22));
 if(female||(!cl&&s.kimono))R(cx-6,skTop,12,skH-1,robe);
 // torso
 sh(cx-6,toTop+b,12,toH,robe);
 if(s.pat==='stripe')for(let i=1;i<12;i+=3)R(cx-6+i,toTop+b+1,1,toH-2,r2);
 if(s.pat==='dots')for(let j=2;j<toH-2;j+=3)for(let i=2+((j/3|0)%2)*2;i<11;i+=4)P(cx-6+i,toTop+b+j,r2);
 if(s.pat==='check')for(let j=1;j<toH-1;j+=2)for(let i=1+(j%4?1:0);i<11;i+=2)P(cx-6+i,toTop+b+j,r2);
 // 布料陰影
 for(let i=0;i<toH;i++)P(cx-6,toTop+b+i,drk(robe,.22));R(cx-5,toTop+toH-2+b,10,1,drk(robe,.14));R(cx+4,toTop+b+1,1,toH-3,lit(robe,.14));
 if(s.pat==='happi'){R(cx-6,toTop+b,2,toH,'#f4f0e8');R(cx+4,toTop+b,2,toH,'#f4f0e8');R(cx-2,toTop+b+3,4,4,r2);P(cx-1,toTop+b+4,'#f4f0e8');P(cx,toTop+b+5,'#f4f0e8')}
 if(s.pat==='hem'){R(cx-6,toTop+toH-3+b,12,2,r2);for(let i=0;i<12;i+=3)P(cx-6+i,toTop+toH-4+b,r2)}
 // collar
 R(cx-1,toTop+b,3,1,'#f0e8d4');R(cx,toTop+b+1,1,2,'#f0e8d4');R(cx-2,toTop+b,1,1,r2);R(cx+2,toTop+b,1,1,r2);
 // sash
 const sy=toTop+toH-3+b;R(cx-6,sy,12,2,s.sash);R(cx-6,sy,12,1,lit(s.sash,.2));R(cx-9,sy-1,4,4,drk(s.sash,.1));R(cx-9,sy-1,4,1,lit(s.sash,.2));
 // class extras
 if(cl==='samurai'){R(cx-6,toTop+b,3,3,'#8a2a30');R(cx+3,toTop+b,3,3,'#8a2a30');R(cx-6,toTop+b+3,3,1,'#d4a72c');R(cx+3,toTop+b+3,3,1,'#d4a72c');
  R(cx-1,toTop+b+3,3,3,'#f0e8d4');P(cx,toTop+b+4,'#2b3b72');R(cx-6,toTop+toH-1+b,12,1,'#d4a72c');
  R(cx-9,sy+1,2,6,'#1b1824');P(cx-9,sy+1,'#d4a72c');P(cx-9,sy+6,'#d4a72c')}
 if(cl==='ninja'){R(cx-6,toTop+b,12,2,'#b3282d');R(cx-5,toTop+b+3,10,1,drk('#23212c',.1));P(cx-2,toTop+b+5,'#4a4858');P(cx+2,toTop+b+5,'#4a4858')}
 if(cl==='mage'){R(cx-6,toTop+b,3,toH-1,'#6f3fa5');R(cx+3,toTop+b,3,toH-1,'#6f3fa5');R(cx-1,sy+2,2,5,'#efe8d8');P(cx,sy+4,'#b3282d');R(cx+3,sy+2,2,5,'#efe8d8');P(cx+4,sy+4,'#b3282d')}
 // head(圓臉、尖下巴、2×2 眼睛、腮紅、瀏海)
 const H=heH,hsh=(()=>{let q=7;const t=JSON.stringify(s);for(let i=0;i<t.length;i++)q=(q*31+t.charCodeAt(i))>>>0;return q})(),lum=c=>{const a=hx(c);return a[0]*.3+a[1]*.59+a[2]*.11};
 const ins=j=>j===0?2:j===1?1:j===H-1?3:j===H-2?1:0;
 for(let j=0;j<H;j++){const k=ins(j);R(hl+k,hy+j,heW-2*k,1,skin)}
 for(let j=3;j<H-2;j++)P(hl,hy+j,drk(skin,.18));R(hl+3,hy+H-1,heW-6,1,drk(skin,.13));P(hl+1,hy+H-2,drk(skin,.16));P(hr-1,hy+3,lit(skin,.32));P(hr-2,hy+4,lit(skin,.16));
 R(cx-1,hy+H,3,1,drk(skin,.26));
 const hair=s.hair,hat=s.hat,old=lum(hair)>150,cute=female||sm;
 const ey=hy+5,fe=hl+heW-(sm?4:3),re=fe-(sm?5:4),DK='#231520',IR=['#7a4a2a','#6a4028','#3a5a8a','#4a6a4a','#8a5a3a','#5a3a6a'][hsh%6],BL=mix(skin,'#f0708a',cute?.5:.18);
 const eyes=()=>{for(const ex of[re,fe]){R(ex,ey,2,1,DK);P(ex,ey+1,IR);P(ex+1,ey+1,DK);P(ex,ey,'#ffffff')}
  if(cute){if(fe+2<=hr)P(fe+2,ey-1,DK);P(re,ey-1,mix(skin,DK,.45));P(fe,ey-1,mix(skin,DK,.45))}else{const bw=old?mix(hair,skin,.35):drk(mix(hair,skin,.2),.15);R(re,ey-2,2,1,bw);R(fe,ey-2,2,1,bw);if(hsh%4===0){P(re-1,ey-1,bw)}}};
 eyes();
 P(re-1,ey+2,BL);P(re,ey+2,mix(skin,BL,.5));P(fe+1,ey+2,BL);if(fe+2<=hr)P(fe+2,ey+2,mix(skin,BL,.5));
 if(female){P(fe-2,ey+3,'#d0465a');P(fe-3,ey+3,mix(skin,'#d0465a',.35))}else if(sm)P(fe-2,ey+3,'#c2584e');else{R(fe-3,ey+3,2,1,mix(skin,'#8a4238',.7));if(old)P(fe+1,ey+3,drk(skin,.26))}
 const cap=()=>{const h2=lit(hair,old?.5:.42),h1=lit(hair,.2),st=hsh%3;
  R(hl+1,hy-1,heW-2,1,hair);R(hl,hy,heW,3,hair);R(hl-1,hy+1,1,5,hair);R(hl,hy+3,1,4,hair);
  if(st===0){R(hl+1,hy+3,heW-2,1,hair);for(let i=2;i<heW-1;i+=2)P(hl+i,hy+4,hair)}
  else if(st===1){R(hl+1,hy+3,heW-4,1,hair);R(hl+1,hy+4,2,1,hair);P(hr,hy+3,hair);P(hr,hy+4,hair)}
  else{R(hl+1,hy+3,2,1,hair);R(hr-2,hy+3,3,1,hair);P(hr,hy+4,hair);P(hl+1,hy+4,hair)}
  R(hl+3,hy,heW-6,1,h2);P(hl+2,hy+1,h1);P(hr-2,hy+1,h1);P(hl+4,hy-1,h1);P(hl-1,hy+4,drk(hair,.25))};
 if(female&&hat!=='kasa'&&hat!=='hood'){R(hl-3,hy+2,3,sm?10:13,hair);R(hl-2,hy+(sm?12:15),2,1,hair);R(hl-3,hy+3,1,sm?8:11,lit(hair,.3));P(hl-2,hy+5,lit(hair,.45));P(hl-2,hy+6,lit(hair,.45))}
 if(hat==='topknot'){cap();R(hl-3,hy-4,4,4,hair);R(hl-3,hy-4,2,1,lit(hair,.4));R(hl-3,hy,4,1,'#e8e0cc');}
 else if(hat==='kasa'){R(hl-1,hy+1,2,6,hair);for(let i=0;i<6;i++){const w=6+i*4,yy=hy-3+i;R(cx-(w>>1),yy,w,1,i%2?'#d6b86c':'#e4c97e');R(cx-(w>>1),yy,1,1,'#a98a44');R(cx+(w>>1)-1,yy,1,1,'#a98a44')}R(hl+1,hy+2,1,6,'#8a3b2e');R(hr-1,hy+2,1,6,'#8a3b2e')}
 else if(hat==='eboshi'){cap();const hc=s.hatc||'#17141f';R(hl+2,hy-8,6,3,hc);R(hl+1,hy-5,8,5,hc);R(hl+2,hy-8,2,1,lit(hc,.5));R(hl+1,hy-5,8,1,lit(hc,.3));R(hl,hy,heW,1,s.cord||'#6f3fa5')}
 else if(hat==='bald'){R(hl+2,hy+1,3,1,lit(skin,.5));P(hl+2,hy+2,lit(skin,.3));if(hair&&hair!=='#1a1418')R(hl,hy+4,1,3,hair)}
 else if(hat==='ornament'){cap();R(hl+3,hy-5,5,5,hair);R(hl+3,hy-5,2,1,lit(hair,.4));R(hl+7,hy-6,1,4,'#ffd34d');P(hl+8,hy-6,'#b3282d');R(hl-1,hy+2,2,2,'#b3282d')}
 else if(hat==='bun'){cap();R(hl+2,hy-4,6,4,hair);R(hl+3,hy-5,4,1,hair);R(hl+3,hy-4,2,1,lit(hair,.4));R(hl+8,hy-3,3,1,'#b3282d')}
 else if(hat==='tenugui'){cap();R(hl-1,hy-1,heW+2,3,s.hatc||'#2a4a8a');for(let i=0;i<heW;i+=3)P(hl+i,hy,'#f4f0e8');R(hl-3,hy+1,3,2,s.hatc||'#2a4a8a')}
 else if(hat==='mask'){cap();R(hl-4,hy-2,6,7,'#f4f0e8');R(hl-4,hy-4,2,3,'#f4f0e8');R(hl,hy-4,2,3,'#f4f0e8');P(hl-3,hy,'#b3282d');P(hl,hy,'#b3282d');P(hl-2,hy+3,'#b3282d');R(hl-3,hy+1,1,1,'#17141f');R(hl,hy+1,1,1,'#17141f')}
 else if(hat==='straw'){cap();for(let i=0;i<3;i++){const w=10+i*5;R(cx-(w>>1),hy-3+i,w,1,i%2?'#c8a850':'#e0c068')}R(hl,hy-5,heW,2,'#d8b860')}
 else if(hat==='headband'){cap();R(hl-1,hy+1,heW+2,2,'#f0e8d4');R(hl-4,hy+2,3,1,'#f0e8d4');R(hl-5,hy+3,2,1,'#f0e8d4')}
 else if(hat==='hood'){const hc='#23212c';R(hl-1,hy-2,heW+2,heH+1,hc);R(hl,hy-3,heW,1,hc);R(hl+2,hy-2,4,1,'#4a4858');R(hl+1,ey-1,heW-1,3,skin);R(hl,ey+2,heW,5,hc);R(hl+1,ey+2,heW-3,1,'#4a4858');R(hl-1,hy+heH-1,heW+2,2,'#b3282d');eyes()}
 else if(hat==='helmet'){cap();R(hl-1,hy-3,heW+2,4,'#3a3a4a');R(hl,hy-4,heW,1,'#5a5a6a');R(hl-2,hy+1,2,5,'#8a2a30');R(hr+1,hy+1,2,5,'#8a2a30');ln(cx,hy-4,cx+3,hy-10,'#d4a72c');ln(cx,hy-4,cx-3,hy-10,'#d4a72c')}
 else{cap();if(female){const oc=['#e8486a','#f0b030','#6ab0e8','#f4f0e8'][hsh%4];R(hl+1,hy+1,2,2,oc);P(hl+1,hy+1,lit(oc,.5));P(hl+2,hy+2,'#ffd34d')}}
 if(female&&hat!=='kasa'&&hat!=='hood'&&hat!=='mask'&&hsh%2)R(hr,hy+3,1,5,hair);
 if(cl==='samurai'&&!hat.length){}
 if(cl==='samurai'&&hat==='topknot'){R(hl-1,hy+1,heW+2,2,'#efe8d8');R(hl-4,hy+2,3,1,'#efe8d8')}
 if(cl==='mage'&&hat==='eboshi'){R(hl+2,hy-8,6,3,'#17141f');R(hl+1,hy-9,8,1,'#17141f');R(hl+3,hy-9,2,1,'#6f3fa5')}
 // front arm
 const fx0=cx+6,fy0=toTop+2+b,ar=toH-3,hxp=fx0+(kind==='atk'?fax:(fay?1:0)),hyp=fy0+ar+(kind==='atk'?fay:fay*1);
 const slv=cl==='ninja'?'#2b2935':cl==='mage'?'#efe8d8':robe;
 if(kind==='atk'){ln(fx0,fy0,hxp,hyp,slv,3);if(cl==='ninja')ln(fx0+(hxp-fx0)*.6,fy0+(hyp-fy0)*.6,hxp,hyp,'#9a98a6',3);R(hxp,hyp,3,3,skin)}
 else{sh(fx0,fy0,3,ar+fay,slv);if(cl==='mage'){R(fx0-1,fy0+ar+fay-1,5,1,'#6f3fa5');R(fx0-1,fy0+1,1,ar+fay,'#efe8d8');}if(cl==='samurai')R(fx0,fy0+ar+fay-1,3,1,'#d4a72c');if(cl==='ninja')R(fx0,fy0+ar+fay-3,3,1,'#9a98a6');R(fx0,fy0+ar+fay,3,2,skin)}
 if(kind!=='atk'&&s.item){const ix=fx0+1,iy=fy0+ar+fay+1;if(s.item==='fan'){for(let i=0;i<5;i++)ln(ix,iy,ix+4+i,iy-7+i*2,i%2?'#d83a30':'#f4f0e8',1);P(ix,iy,'#d4a72c')}else if(s.item==='lantern'){R(ix,iy,1,3,'#5a3a26');ell(ix+1,iy+6,3,4,'#e03a2a');R(ix-1,iy+5,5,1,'#a8201a');P(ix+1,iy+6,'#ffe08a')}else if(s.item==='dango'){R(ix,iy-8,1,9,'#c8a878');ell(ix,iy-8,2,2,'#f4a0b8');ell(ix,iy-5,2,2,'#f4f0e8');ell(ix,iy-2,2,2,'#a8d880')}else if(s.item==='bachi'){ln(ix,iy,ix+5,iy-8,'#e8d8b0',2)}else if(s.item==='broom'){ln(ix,iy-10,ix,iy+4,'#8a5a34',1);R(ix-2,iy+3,5,4,'#d8b860')}}
 finish(c);
 return{c,h:{x:hxp+1.5,y:hyp+1.5}}}

/* ---------- 武器 (朝上) ---------- */
const WT={samurai:[['#a9adb8','#6a5a3a'],['#d4dcec','#b8903a'],['#8fc4ee','#e3c25a'],['#ff7a6a','#7a1f2a'],['#ffe27a','#fff0a0']],
 ninja:[['#8a8d98','#3a2a2a'],['#aab4c4','#b3282d'],['#8fd0b8','#3a6a5a'],['#9a8ae8','#4a3a7a'],['#c07aff','#2a1a4a']],
 mage:[['#8a6a3a','#d8d0c0'],['#6ad0a0','#d8f0e0'],['#9ad8ff','#e8f6ff'],['#ffd46a','#fff0b0'],['#ffe27a','#fff6d0']]};
function weapon(cls,tier){return memo('W'+cls+tier,()=>{if(cls==='samurai'&&CW[tier]&&CW[tier].ok){const o=CW[tier],[c,x]=mk(o.a.hw,o.a.hh);x.drawImage(o.im,0,0);const fr=o.ims.length>1?o.ims.map(im=>{const[c2,x2]=mk(o.a.hw,o.a.hh);x2.drawImage(im,0,0);return c2}):null;return{c,fr,w:o.a.hw,h:o.a.hh,gx:o.a.gx,gy:o.a.gy}}const[c,x]=mk(16,38);X=x;const[A,B]=WT[cls][Math.min(4,tier)],g=tier>=3;
 if(cls==='samurai'){const gl=tier===3?'#ff3a2a':'#ffd34d';  R(7,2,3,25,A);R(7,2,1,25,lit(A,.55));R(9,2,1,25,drk(A,.3));R(8,1,1,1,lit(A,.6));R(8,2,1,1,A);if(tier>=1)R(8,6,1,18,lit(A,.8));if(tier>=3)for(let i=4;i<24;i+=5)P(8,i,gl);
  R(4,27,9,2,B);R(4,27,9,1,lit(B,.4));R(5,29,7,1,drk(B,.3));R(7,30,3,7,'#232a52');for(let i=31;i<37;i+=2)R(7,i,3,1,'#c8b27a');R(7,36,3,1,B)}
 else if(cls==='ninja'){  R(7,5,2,22,A);R(7,5,1,22,lit(A,.55));R(8,4,1,1,lit(A,.5));R(9,7,1,18,drk(A,.3));R(5,27,6,2,'#2a2a36');R(5,27,6,1,'#4a4a58');R(7,29,2,7,'#2a2a36');for(let i=30;i<36;i+=2)R(7,i,2,1,B);R(6,36,4,1,B);ln(7,36,6,37,B)}
 else{const o=tier===0?'#c04a3a':B;R(7,6,2,31,tier===0?'#8a6a3a':tier===1?'#4fb88a':tier===2?'#b8e0ff':'#e8b83a');R(7,6,1,31,lit(A,.4));
  if(tier===0){for(let i=0;i<4;i++){R(9+(i%2),6+i*3,3,2,'#f4eede');R(5-(i%2),7+i*3,3,2,'#f4eede')}}
  else if(tier===1){sell(8,4,3,3,'#4fe0a0');R(5,10,6,1,'#d8f0e0')}
  else if(tier===2){R(6,0,4,4,'#9ad8ff');R(7,-1,2,1,'#d8f2ff');R(5,2,6,1,'#cfeaff');R(7,0,1,3,'#fff')}
  else{ell(8,5,4,4,A);ell(8,5,2,2,'#fff6c0');for(let i=0;i<8;i++){const a=i*.785;R(8+Math.round(Math.cos(a)*6),5+Math.round(Math.sin(a)*6),1,1,'#fff0a0')}}
  if(tier>=3){R(7,14,2,2,'#d4453f')}}
 finish(c,tier===4?'#5a3a10':'#1b1424',false);
 if(g){X.globalCompositeOperation='destination-over';X.globalAlpha=.32;const gc=cls==='samurai'?(tier===3?'#ff3a2a':'#ffd34d'):cls==='ninja'?'#b06aff':'#ffd46a';
  if(cls==='mage')ell(8,5,8,8,gc);else{R(5,1,7,27,gc);R(4,5,9,19,gc)}X.globalAlpha=.16;if(cls==='mage')ell(8,5,10,10,gc);else R(3,0,11,30,gc);X.globalAlpha=1;X.globalCompositeOperation='source-over'}
 return{c,w:16,h:38,gx:8,gy:32}})}
function iconWeapon(cls,tier){return memo('IW'+cls+tier,()=>{if(cls==='samurai'&&CW[tier]&&CW[tier].ok&&CW[tier].ic.complete){const[c0,x0]=mk(40,40);x0.drawImage(CW[tier].ic,0,0);return c0}const w=weapon(cls,tier),[c,x]=mk(20,20);x.imageSmoothingEnabled=false;x.translate(10,10);x.rotate(.785);const sc=cls==='mage'?.5:.5;x.drawImage(w.c,-8,-19);const[c2,x2]=mk(20,20);x2.imageSmoothingEnabled=false;x2.drawImage(c,0,0);return c2})}
function white(c){if(wmW.has(c))return wmW.get(c);const[o,x]=mk(c.width,c.height);x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);wmW.set(c,o);return o}
function flip(c){if(wmF.has(c))return wmF.get(c);const[o,x]=mk(c.width,c.height);x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0);wmF.set(c,o);return o}
function tint(c,col,a){const[o,x]=mk(c.width,c.height);x.drawImage(c,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,c.width,c.height);return o}
const api={get portrait(){return PORT},person,weapon,iconWeapon,white,flip,tint,_:{mk,R,P,ell,sell,ln,sh,finish,memo,hx,rg,mix,lit,drk,set:c=>{X=c}}};
