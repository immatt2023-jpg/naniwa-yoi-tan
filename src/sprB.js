/* ---------- 敵人 ---------- */
function enemy(t){return memo('E'+t,()=>{const fr=[];const D=[[30,36,15,32,'#2a3a7a'],[38,40,19,36,'#1b1424'],[32,36,16,34,'#1b2a24'],[40,46,20,43,'#3a0f14'],[38,46,19,44,'#1b1424'],[112,122,56,116,'#14101a'],[106,116,53,112,'#2a0a0e'],[116,100,58,95,'#1b1424'],[100,124,50,120,'#120a1c']][t];
 for(let fi=0;fi<4;fi++){const[c,x]=mk(D[0],D[1]);X=x;[eGhost,eTengu,eKappa,eOni,eMut,eGasha,eShuten,eNue,eKan][t](fi);finish(c,D[4]);fr.push(c)}
 return{w:D[0],h:D[1],ax:D[2],ay:D[3],frames:fr}})}
function eGhost(fi){const bob=[0,-1,0,1][fi],ph=fi*1.57;
 for(let y=14;y<33;y++){const t=(y-14)/19,w=Math.round(9*(1-t*.82)),off=Math.round(Math.sin(ph+y*.5)*2.4*t);R(15-w+off,y+bob,w*2,1,t>.7?'#9ab8e8':y%3?'#d8e8ff':'#c4d8f8')}
 ell(15,11+bob,9,8,'#b0c8f0');ell(14,10+bob,8,7,'#d8e8ff');ell(11,7+bob,4,3,'#f4faff');
 R(10,10+bob,2,4,'#161632');R(17,10+bob,2,4,'#161632');P(10,10+bob,'#8aa0ff');P(17,10+bob,'#8aa0ff');R(13,15+bob,3,3,'#161632');
 ell(5,17+bob+(fi%2),2,4,'#b0c8f0');ell(25,16+bob-(fi%2),2,4,'#b0c8f0')}
function eTengu(fi){const fl=[-6,0,6,0][fi],bob=[0,-1,0,-1][fi];
 const wing=(sx,dir,col)=>{for(let k=0;k<6;k++){const th=.35+k*.27+fl*.045,L=15-k*.8;ln(sx,17+bob,sx+dir*Math.cos(th)*L,17+bob-Math.sin(th)*L*.9+k*.6,k%2?col:lit(col,.15),2)}};
 wing(15,-1,'#2a2433');ell(19,23+bob,6,8,'#2e2838');ell(18,22+bob,4,6,'#403858');R(18,27+bob,2,2,'#efe8d8');
 R(17,31+bob,1,5,'#e8c040');R(21,31+bob,1,5,'#e8c040');R(15,35+bob,4,1,'#e8c040');R(20,35+bob,4,1,'#e8c040');ln(15,29+bob,10,36+bob,'#2e2838',2);
 ell(19,11+bob,5,5,'#d83a30');ell(18,10+bob,4,4,'#ef5a48');R(23,11+bob,5,2,'#e8c040');R(27,12+bob,2,1,'#c8a030');R(16,4+bob,7,3,'#17141f');R(17,3+bob,5,1,'#17141f');R(19,17+bob,2,2,'#efe8d8');
 R(21,9+bob,2,2,'#fff');P(22,9+bob,'#ffcf3a');P(22,10+bob,'#17141f');R(20,7+bob,4,1,'#17141f');
 wing(23,1,'#3a3248')}
function eKappa(fi){const bob=[0,-1,0,-1][fi],sw=[-1,0,1,0][fi];
 ell(16,28,10,3,'#0003');R(11,30,4,4,'#3f7f5a');R(18,30,4,4,'#3f7f5a');R(9,33,6,2,'#6aa84a');R(18,33,6,2,'#6aa84a');
 ell(14,23+bob,8,7,'#8a6a3a');ell(13,22+bob,6,5,'#a8844a');for(const[a,b]of[[11,20],[15,20],[13,23],[9,23],[17,23]])R(a,b+bob,2,1,'#6a4a2a');
 sell(18,22+bob,6,7,'#4a9468');R(14,25+bob,8,2,'#e8e0a0');
 ell(16+sw,12+bob,7,6,'#58a878');ell(15+sw,11+bob,5,4,'#6ac088');ell(16+sw,6+bob,4,2,'#cfeaff');ell(16+sw,6+bob,2,1,'#6ad0f0');
 R(20+sw,13+bob,6,3,'#e8c040');R(25+sw,14+bob,2,1,'#c8a030');
 R(16+sw,9+bob,3,3,'#fff');R(21+sw,9+bob,3,3,'#fff');P(18+sw,10+bob,'#17141f');P(22+sw,10+bob,'#17141f');R(26,20+bob+sw,3,3,'#4a9468');R(8,21+bob-sw,3,3,'#4a9468')}
function eOni(fi){const bob=[0,-1,0,-1][fi],sw=[0,1,2,1][fi];
 R(14,36+bob,5,6,'#a8322d');R(22,36+bob,5,6,'#a8322d');R(13,41,7,2,'#4a1010');R(21,41,7,2,'#4a1010');
 sell(19,28+bob,10,10,'#c8382f');R(12,32+bob,15,6,'#e8c040');for(let i=0;i<5;i++)R(13+i*3,32+bob,1,6,'#2a1a10');R(12,38+bob,15,1,'#2a1a10');
 sell(10,26+bob,3,5,'#b8322d');ln(30,22+bob,32+sw,10+bob-sw*2,'#c8382f',4);R(30+sw,8+bob-sw*2,4,4,'#c8382f');
 R(30+sw,-1+bob-sw*2+8,6,2,'#3a2418');sell(33+sw,3+bob-sw*2,4,6,'#6a4a2a');for(const[a,b]of[[31,1],[35,2],[33,5],[31,5]])P(a+sw,b+bob-sw*2,'#c8b8a0');
 sell(19,14+bob,8,8,'#d8453a');ln(14,5+bob,12,-1+bob+1,'#efe6c8',3);ln(24,5+bob,26,-1+bob+1,'#efe6c8',3);P(12,0+bob,'#8a7a60');
 R(15,12+bob,3,2,'#ffe070');R(21,12+bob,3,2,'#ffe070');R(14,10+bob,5,1,'#1a1010');R(21,10+bob,5,1,'#1a1010');R(16,18+bob,7,2,'#2a1010');P(16,17+bob,'#fff');P(22,17+bob,'#fff');ln(9,20+bob,6,28+bob,'#c8382f',3)}
function eMut(fi){const bob=[0,-1,0,-1][fi],g=[.5,.8,1,.8][fi];
 R(12,38,5,6,'#6a5a78');R(21,38,6,6,'#7b8a6a');R(11,43,7,1,'#2a2030');R(20,43,8,1,'#2a2030');
 sell(19,28+bob,10,12,'#6a5a78');ell(23,28+bob,6,10,'#7b8a6a');R(19,17+bob,1,22,'#1a1420');for(let i=0;i<20;i+=3)R(17,18+bob+i,5,1,'#1a1420');
 R(13,24+bob,6,1,'#d8c8c0');R(13,26+bob,6,1,'#d8c8c0');R(13,28+bob,6,1,'#d8c8c0');
 R(2,18+bob,5,16,'#7b8a6a');R(1,32+bob,7,5,'#5a4a68');R(30,20+bob,5,12,'#6a5a78');R(30,30+bob,6,4,'#7b8a6a');R(3,36+bob,3,3,'#b8a8a0');
 X.globalAlpha=.35*g+.15;R(9,8+bob,4,14,'#5affb0');X.globalAlpha=1;R(10,10+bob,2,10,'#5affb0');R(9,8+bob,4,2,'#2a3a3a');R(9,21+bob,4,2,'#2a3a3a');
 sell(19,12+bob,7,7,'#8a7a98');R(15,8+bob,4,4,'#ff4a4a');P(16,9+bob,'#fff');R(22,10+bob,2,2,'#ffd34d');R(15,16+bob,8,1,'#1a1420');for(let i=0;i<4;i++)R(16+i*2,15+bob,1,3,'#1a1420');R(13,5+bob,6,1,'#1a1420')}
function eGasha(fi){const sw=[-2,0,2,0][fi],jw=[0,1,2,1][fi],gl=[.6,.9,1,.9][fi];
 X.globalAlpha=.22;ell(56,32,34,30,'#ff3a2a');X.globalAlpha=1;
 for(let i=0;i<4;i++)ell(56,116-i,52-i*3,5,i%2?'#2a1a22':'#1a1018');
 const B='#e6dfc8',BD='#b0a890';
 R(52,48,8,66,B);R(52,48,2,66,lit(B,.4));R(58,48,2,66,BD);for(let i=0;i<10;i++)R(51,52+i*6,10,2,i%2?B:BD);
 for(let i=0;i<6;i++){const y=54+i*8,w=24-i*2;ln(56,y,56-w,y+5,B,4);ln(56,y,56+w,y+5,B,4);ln(56-w,y+5,56-w+3,y+10,BD,3);ln(56+w,y+5,56+w-3,y+10,BD,3)}
 R(26,48,60,5,B);R(26,48,60,1,lit(B,.5));sell(26,50,5,5,B);sell(86,50,5,5,B);
 const arm=(sx,dir,s)=>{const ex=sx+dir*20+s,ey=84,hx=ex+dir*(-2)+s*.5,hy=112;ln(sx,52,ex,ey,B,5);ln(sx,52,ex,ey,BD,1);sell(ex,ey,4,4,B);ln(ex,ey,hx,hy,B,4);for(let f=-2;f<=2;f++)ln(hx+f*2,hy,hx+f*3,hy+7,B,2)};
 arm(26,-1,sw);arm(86,1,-sw);
 sell(56,25,21,19,B);R(38,28,36,6,BD);R(40,30,32,2,drk(BD,.2));
 R(44,40,24,5+jw,'#2a1a22');for(let i=0;i<12;i++){R(44+i*2,40,1,3,'#f4eede');R(44+i*2,43+jw,1,2,i%2?'#f4eede':'#c8c0a8')}R(46,45+jw,20,4,B);R(46,45+jw,20,1,lit(B,.4));
 ell(47,25,7,8,'#1a0f14');ell(65,25,7,8,'#1a0f14');ell(47,26,3,4,`rgba(255,${Math.round(60+gl*40)},50,1)`);ell(65,26,3,4,`rgba(255,${Math.round(60+gl*40)},50,1)`);P(46,24,'#fff');P(64,24,'#fff');
 R(55,33,3,5,'#1a0f14');ln(40,14,44,22,'#8a8270',1);ln(70,12,66,19,'#8a8270',1)}
function eShuten(fi){const br=[0,1,2,1][fi],sw=[0,2,3,2][fi];
 R(34,86,14,24,'#a8322d');R(58,86,14,24,'#a8322d');R(32,108,18,4,'#3a1010');R(56,108,18,4,'#3a1010');
 sell(53,62,28,28,'#c0342d');ell(53,70,18,16,'#d8493a');for(const a of[-14,-5,5,14])R(53+a,52,1,12,'#a02a26');R(40,60,26,2,'#8a1f1c');
 R(24,82+br,58,7,'#4a2a5a');for(let i=0;i<9;i++){R(24+i*7,88+br,6,6+(i%3)*3,'#4a2a5a');R(24+i*7,88+br,6,1,'#6a3a7a')}R(24,80+br,58,3,'#d4a72c');
 ln(26,48,12,70,'#b8322d',11);sell(10,74,8,8,'#c8382f');ln(80,48,92,66,'#b8322d',11);sell(94,70,7,7,'#c8382f');
 ell(96,84+sw,10,12,'#8a5a2a');ell(95,83+sw,8,10,'#a8743a');R(93,70+sw,6,6,'#6a4a2a');ln(90,72,96,72+sw,'#e8d8a0',1);R(90,79+sw,12,2,'#e8d8a0');
 for(const[a,b,r]of[[34,16,9],[46,8,10],[60,8,10],[72,16,9],[40,26,8],[66,26,8]])ell(a+19,b+8,r,r-1,'#14101a');
 ln(40,14,28,2,'#efe6c8',5);ln(66,14,78,2,'#efe6c8',5);ln(28,2,26,8,'#bdb08a',3);ln(78,2,80,8,'#bdb08a',3);
 sell(53,26+br,17,16,'#c8382f');R(40,20+br,26,2,'#14101a');
 R(42,24+br,8,4,'#ffe070');R(56,24+br,8,4,'#ffe070');R(44,25+br,3,2,'#1a1010');R(59,25+br,3,2,'#1a1010');ln(40,19+br,50,24+br,'#14101a',2);ln(66,19+br,58,24+br,'#14101a',2);
 R(44,36+br,18,4,'#2a0a0e');for(const a of[46,58])R(a,32+br,3,5,'#f4eede')}
function eNue(fi){const ph=fi*1.57,g=[.5,.8,1,.8][fi];
 const leg=(lx,sw,col)=>{const ly=72-(sw>2?4:0);R(lx+sw,ly,7,18,col);R(lx+sw,ly,2,18,lit(col,.3));R(lx+sw-1,88,10,5,'#3a2a22');for(let i=0;i<3;i++)P(lx+sw+i*3,93,'#e8e0c0')};
 const sw=[-5,0,5,0][fi];leg(22,sw,'#b88030');leg(34,-sw,'#d8a040');
 ell(52,56,34,19,'#c88a38');ell(52,62,28,10,'#f0d090');ell(50,50,30,14,'#d8a040');ell(46,45,20,7,'#e8bd5a');
 for(let i=0;i<9;i++){R(30+i*5,38+(i%2)*2,2,14,'#3a2412');R(31+i*5,42,1,5,'#5a3a1c')}
 leg(66,-sw,'#d8a040');leg(78,sw,'#b88030');
 R(36,34,40,1,'#5affff');for(let i=0;i<8;i++)R(38+i*5,32,1,5,'#5affff');X.globalAlpha=.4*g+.1;R(52,24,7,11,'#5af0ff');X.globalAlpha=1;R(53,26,5,8,'#aaffff');
 ell(82,46,14,16,'#3a2a22');ell(80,44,10,12,'#4a3a2e');
 for(let i=0;i<16;i++){const t=i/15,tx=24-t*20+Math.sin(ph+i*.55)*3,ty=52-t*40+Math.sin(ph*1.2+i*.9)*4;sell(Math.round(tx),Math.round(ty),Math.max(2,4-t*2),Math.max(2,4-t*2),i%3?'#5a8a3a':'#8ab04a')}
 ell(2,10+Math.round(Math.sin(ph)*2),6,5,'#5a8a3a');R(6,11,6,1,'#d83a3a');R(11,10,3,1,'#d83a3a');R(1,8,2,2,'#ffe070');
 sell(94,38,11,11,'#c89048');ell(97,41,8,7,'#e8c898');ell(92,32,3,3,'#a07030');ell(100,30,3,3,'#a07030');
 R(92,35,3,3,'#ff4a4a');R(99,35,3,3,'#ff4a4a');P(93,36,'#fff');R(94,46,8,2,'#2a1010');R(95,44,1,3,'#fff');R(100,44,1,3,'#fff');R(96,41,2,1,'#a07050')}

/* ---------- 坐騎 ---------- */
let _RDM=null,_RDL=null;function rdMount(){if(_RDM)return _RDM;
 if(!_RDL){_RDL={walk:[],fly:[],cast:[]};for(const k of['walk','fly','cast'])for(const u of RDRAGON[k]){const i=new Image();i.src=u;_RDL[k].push(i)}}
 const ok=['walk','fly','cast'].every(k=>_RDL[k].every(i=>i.complete&&i.naturalWidth)),W=RDRAGON.W,H=RDRAGON.H;
 const cv=k=>_RDL[k].map(i=>{const c=document.createElement('canvas');c.width=W;c.height=H;if(ok){const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(i,0,0)}return c});
 const o={w:W,h:H,ax:W>>1,ay:H-2,seatX:RDRAGON.seat_walk[0],seatY:RDRAGON.seat_walk[1]-6,frames:cv('walk'),fly:cv('fly'),cast:cv('cast'),seatF:[RDRAGON.seat_fly[0],RDRAGON.seat_fly[1]-4],seatC:[RDRAGON.seat_cast[0],RDRAGON.seat_cast[1]-4]};if(ok)_RDM=o;return o}
let _QLM=null,_QLL=null;function qlMount(){if(_QLM)return _QLM;
 if(!_QLL){_QLL={walk:[],fly:[],cast:[]};for(const k of['walk','fly','cast'])for(const u of QILIN[k]){const i=new Image();i.src=u;_QLL[k].push(i)}}
 const ok=['walk','fly','cast'].every(k=>_QLL[k].every(i=>i.complete&&i.naturalWidth)),W=QILIN.W,H=QILIN.H;
 const cv=k=>_QLL[k].map(i=>{const c=document.createElement('canvas');c.width=W;c.height=H;if(ok){const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(i,0,0)}return c});
 const o={w:W,h:H,ax:W>>1,ay:H-2,seatX:QILIN.seat_walk[0],seatY:QILIN.seat_walk[1],frames:cv('walk'),fly:cv('fly'),cast:cv('cast'),seatF:QILIN.seat_fly,seatC:QILIN.seat_cast,ground:1};if(ok)_QLM=o;return o}
function mount(kind){if(kind==='rdragon')return rdMount();if(kind==='qilin')return qlMount();return memo('M'+kind,()=>{const fr=[];const dr=kind==='dragon',W=dr?74:64,T=dr?4:12,H=(dr?52:46)+T;
 for(let fi=0;fi<4;fi++){const[c,x]=mk(W,H);X=x;x.translate(0,T);(dr?mDragon:mQuad)(fi,kind);finish(c,'#1b1424');fr.push(c)}
 return{w:W,h:H,ax:W>>1,ay:(dr?46:43)+T,seatX:W>>1,seatY:(dr?22:16)+T,frames:fr}})}
const MQ={
 horse:{c:'#a4602e',belly:'#c88a52',mane:'#2a1810',hoof:'#2a1a14',sock:'#f2ead8',rx:15,ry:7,cloth:'#b3282d',trim:'#e8c04a'},
 deer:{c:'#d9a95e',belly:'#f6ecd2',mane:'#f6ecd2',hoof:'#4a3220',sock:null,rx:13,ry:6,cloth:'#2f9a86',trim:'#efe8d8'},
 wolf:{c:'#7c8296',belly:'#d8dcea',mane:'#a6adc0',hoof:'#2a2a34',sock:null,rx:14,ry:6,cloth:'#3a3a52',trim:'#c8484a'},
 tiger:{c:'#e48a2c',belly:'#fff0d0',mane:'#e48a2c',hoof:'#3a2418',sock:null,rx:15,ry:7,cloth:'#6a2a60',trim:'#e8c04a'}};
function mQuad(fi,kind){const K=MQ[kind],cx=32,ph=fi*Math.PI/2,bob=[0,-1,0,-1][fi],c=K.c,dk=drk(c,.32),hi=lit(c,.22),by=22+bob;
 const slim=kind==='deer'||kind==='wolf';
 const inB=(x,y)=>{const dx=(x-cx)/K.rx,dy=(y-by)/K.ry;return dx*dx+dy*dy<1};
 const leg=(hx,p,col,front,far)=>{const s=Math.sin(p),l=Math.max(0,Math.cos(p)),fx=hx+s*(slim?7:6),fy=42-l*4.5,hy=by+4,
   kx=(hx+fx)/2+(front?2.5:-2.5)+(front?l*2:0),ky=(hy+fy)/2-(front?0:1);const w=slim?2:3,cc=far?drk(col,.3):col;
  ln(hx,hy,kx,ky,cc,w+1);ln(kx,ky,fx,fy-2,cc,w);ln(hx,hy,kx,ky,far?cc:lit(cc,.18),1);
  if(K.sock&&kind==='horse'){ln(kx+(fx-kx)*.45,ky+(fy-2-ky)*.45,fx,fy-2,far?drk(K.sock,.25):K.sock,w)}
  R(fx-1,fy-2,w+2,2,far?drk(K.hoof,.1):K.hoof);R(fx-1,fy-2,w+2,1,lit(K.hoof,.3))};
 // far legs
 leg(cx-9,ph,c,0,1);leg(cx+9,ph+Math.PI,c,1,1);
 // tail
 {const bx=cx-14,tby=by-2,sw=Math.sin(ph+.5),pts=[];const L=kind==='deer'?4:kind==='wolf'?13:kind==='tiger'?15:15;
  for(let i=0;i<=8;i++){const t=i/8;pts.push([bx-t*(kind==='horse'?5:kind==='deer'?2:8)+sw*t*3,tby+(kind==='tiger'?-t*2+Math.sin(t*3)*6*t:kind==='wolf'?t*L*.7:t*L*.9)])}
  const tc=kind==='horse'?K.mane:kind==='deer'?K.belly:kind==='wolf'?K.mane:c;
  for(let i=0;i<8;i++){const th=kind==='wolf'?5-(i>5?1:0):kind==='horse'?4-(i>5?1:0):kind==='deer'?4:3;ln(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],i%2&&kind!=='tiger'?drk(tc,.15):tc,th)}
  if(kind==='tiger'){for(let i=1;i<8;i+=2)R(pts[i][0]-1,pts[i][1],4,1,'#2a1a10');R(pts[8][0]-1,pts[8][1],3,2,'#2a1a10')}
  if(kind==='horse'){ln(bx-1,tby+1,bx-6+sw*3,tby+L,lit(tc,.22),1)}}
 // body
 ell(cx,by,K.rx,K.ry,dk);ell(cx-1,by-1,K.rx-1,K.ry-1,c);ell(cx-3,by-3,K.rx-4,K.ry-4,hi);
 ell(cx+K.rx-4,by,5,K.ry-1,c);ell(cx+K.rx-5,by-2,3,3,hi);ell(cx-K.rx+4,by+1,5,K.ry-2,dk);ell(cx-K.rx+4,by,4,K.ry-3,c);
 ell(cx+1,by+K.ry-2,K.rx-5,2,K.belly);
 if(kind==='tiger'){for(let i=0;i<9;i++){const sx=cx-13+i*3,len=4+(i%3)*2;for(let y=by-7;y<by-7+len+(i%2);y++)if(inB(sx,y)){P(sx,y,'#2a1a10');if(i%2)P(sx+1,y,'#2a1a10')}}
  for(let i=0;i<4;i++){const sx=cx-9+i*6;for(let y=by+2;y<by+6;y++)if(inB(sx,y))P(sx,y,'#3a2418')}}
 if(kind==='deer'){for(let i=0;i<9;i++){const sx=cx-12+i*3,sy=by-4+(i*5%7)-1;if(inB(sx,sy)){P(sx,sy,'#fff6e0');P(sx+1,sy,'#f6ecd2')}}}
 if(kind==='wolf'){for(let i=0;i<9;i++){const sx=cx-12+i*3;for(let k=0;k<2;k++){const y=by-6+k*5+(i%2);if(inB(sx,y))P(sx,y,i%2?'#a6adc0':'#5c6278')}}}
 if(kind==='horse'){P(cx-10,by-1,lit(c,.3));P(cx-9,by,lit(c,.25));R(cx+K.rx-3,by-3,1,6,dk)}
 // near legs
 leg(cx-9,ph+Math.PI,c,0,0);leg(cx+9,ph,c,1,0);
 // neck
 const nx0=cx+10,ny0=by-3,hx=cx+22,hy=8+bob+(kind==='horse'?0:1);
 ln(nx0,ny0+1,hx-2,hy+3,dk,slim?6:8);ln(nx0,ny0,hx-2,hy+2,c,slim?5:7);ln(nx0,ny0-2,hx-3,hy-1,hi,2);
 if(kind==='deer'){ln(nx0,ny0+4,hx-2,hy+6,K.belly,2)}
 // mane
 const msw=Math.sin(ph+1);
 if(kind==='horse'){for(let i=0;i<7;i++){const t=i/6,mx=nx0-1+t*(hx-nx0-2)-2,my=ny0-3-t*(ny0-hy)*1.0-2+(i%2);ln(mx,my,mx-3-msw*1.5,my+4+(i%2),i%2?K.mane:drk(K.mane,-.3)==='x'?K.mane:'#4a3020',2)}}
 else if(kind==='wolf'||kind==='tiger'){for(let i=0;i<6;i++){const t=i/5,mx=nx0+t*(hx-nx0-3),my=ny0-3-t*(ny0-hy)-2;P(mx,my,lit(c,.3));R(mx-1,my+1,2,2,kind==='tiger'?lit(c,.18):K.mane)}}
 else{for(let i=0;i<5;i++){const t=i/4;R(nx0+3+t*(hx-nx0-5),ny0-3-t*(ny0-hy)+1+(i%2),2,2,K.belly)}}
 // head
 const hl=kind==='horse'?6:kind==='deer'?5:4;
 sell(hx,hy,5,4,c);
 if(kind==='wolf'||kind==='tiger'){ell(hx+4,hy+2,4,3,c);ell(hx+5,hy+3,3,2,K.belly);R(hx+8,hy+1,2,2,'#1a1014');R(hx+4,hy+5,1,2,'#fff');R(hx+7,hy+5,1,2,'#fff');R(hx+3,hy+4,5,1,'#5a1a20')}
 else{ell(hx+hl-1,hy+2,hl-1,3,lit(c,.12));ell(hx+hl,hy+3,hl-2,2,kind==='horse'?lit(c,.28):K.belly);R(hx+hl*2-3,hy+2,2,2,'#1a1014');R(hx+hl+1,hy+5,3,1,drk(c,.4))}
 R(hx+1,hy-1,3,3,'#fff');R(hx+2,hy-1,2,3,'#17141f');P(hx+1,hy-1,'#fff');
 // ears
 if(kind==='horse'||kind==='deer'){ln(hx-1,hy-4,hx-2,hy-8,c,2);ln(hx+1,hy-4,hx+2,hy-8,hi,2);P(hx-2,hy-8,dk)}
 else{ln(hx-2,hy-3,hx-3,hy-8,c,3);ln(hx+1,hy-3,hx+3,hy-8,c,3);P(hx-3,hy-8,dk);P(hx+3,hy-8,dk);P(hx-3,hy-6,'#f4b0b0')}
 if(kind==='horse'){ln(hx-1,hy-3,hx+hl+1,hy+2,'#f4ece0',1);ln(hx,hy-2,hx+hl+1,hy+3,'#f4ece0',1)}
 if(kind==='tiger'){for(let i=0;i<3;i++)R(hx-3+i*3,hy-4+(i%2),1,3,'#2a1a10');R(hx+2,hy+3,1,3,'#2a1a10')}
 // deer antlers
 if(kind==='deer'){const gl=['#7affd8','#a8ffee'][fi%2];
  for(const s of[-1,1]){const ax=hx+s*2+1,top=hy-5;ln(ax,top,ax+s*3,top-9,'#8a5a2a',2);ln(ax+s*1,top-4,ax+s*5,top-7,'#8a5a2a',2);ln(ax+s*3,top-8,ax+s*4,top-12,'#8a5a2a',1);P(ax+s*3,top-9,'#c8905a');
   P(ax+s*5,top-8,gl);P(ax+s*4,top-13,gl);P(ax+s*3,top-10,gl);P(ax+s*6,top-7,'#fff')}}
 // bridle / collar
 if(kind==='horse'){ln(hx+hl-1,hy+4,hx+hl+3,hy,K.trim,1);R(hx+1,hy+2,1,3,K.trim);ln(hx+2,hy+5,nx0+4,ny0+4,K.trim,1);R(hx+hl,hy+3,2,2,'#e8c04a')}
 if(kind==='wolf'){const w=Math.sin(ph);R(nx0+6,ny0+1,4,3,K.trim);ln(nx0+5,ny0+3,nx0+3-w,ny0+7+(fi%2),K.trim,1)}
 if(kind==='tiger'){R(nx0+5,ny0+1,5,2,K.trim);for(let i=0;i<3;i++)P(nx0+5+i*2,ny0+3,'#fff0a0')}
 if(kind==='deer'){R(nx0+5,ny0+2,4,2,K.cloth);P(nx0+6,ny0+4,'#7affd8');P(nx0+8,ny0+4,'#7affd8')}
 // saddle + cloth
 const sx=cx-6,sy=by-7;
 R(sx-1,sy+2,14,7,drk(K.cloth,.3));R(sx,sy+2,12,6,K.cloth);R(sx,sy+2,12,1,lit(K.cloth,.35));R(sx,sy+7,12,1,K.trim);R(sx,sy+8,1,2,K.trim);R(sx+11,sy+8,1,2,K.trim);
 for(let i=0;i<3;i++)P(sx+2+i*4,sy+5,K.trim);
 sh(sx+1,sy-1,10,4,'#4a2a1a');R(sx+1,sy-2,3,2,'#5a3624');R(sx+9,sy-2,3,3,'#5a3624');R(sx+4,sy-1,4,1,'#7a4a2a');
 ln(sx+11,sy+3,sx+11-Math.sin(ph)*1.2,sy+11,'#6a4a2a',1);R(sx+9.5,sy+11,4,1,K.trim);
 ln(cx-2,by+4,cx+2,by+K.ry,K.trim,1)}
function mDragon(fi){const ph=fi*1.57,G='#3ac0a0',G2='#2aa890',GD='#1c7a6c',BL='#e8e0a0';
 // clouds
 for(const[a,b,r]of[[10,47,10],[26,49,11],[44,48,11],[62,47,9],[36,50,9]]){X.globalAlpha=.55;ell(a,b-(fi%2),r+1,5,'#bcd4f0');X.globalAlpha=.95;ell(a,b-1-(fi%2),r,4,'#e8eef8');X.globalAlpha=1;ell(a-2,b-3-(fi%2),r-3,2,'#fff')}
 const N=20,pts=[];for(let i=0;i<N;i++){const t=i/(N-1),amp=1.2+10*Math.pow(Math.abs(t-.5)*2,1.6);pts.push([4+t*58,29+Math.sin(ph+t*6.2)*amp-t*4+(t<.5?0:0),t])}
 const rad=t=>2.2+Math.sin(Math.min(1,t*1.15)*Math.PI*.95)*3.6*(1-t*.1)+(1-t)*.6;
 // far legs
 for(const i of[6,13]){const[px,py,t]=pts[i];ln(px+2,py+4,px+5+Math.sin(ph+i)*2,py+10,GD,2);R(px+4+Math.sin(ph+i)*2,py+10,4,1,BL)}
 // wing fins behind
 for(const i of[7,10]){const[px,py,t]=pts[i];const f=Math.sin(ph+i)*3;ln(px,py-3,px-5,py-12+f,'#d4a72c',1);ln(px+2,py-3,px+1,py-14+f,'#e8c04a',1);ln(px-5,py-12+f,px+1,py-14+f,'#f4d870',1)}
 // body
 for(let i=0;i<N-1;i++){const[px,py,t]=pts[i],r=Math.round(rad(t));sell(Math.round(px),Math.round(py),Math.max(2,r),Math.max(2,r),i%2?G:G2);
  if(r>2){R(Math.round(px)-1,Math.round(py)+r-2,3,2,BL);P(Math.round(px),Math.round(py)-1,lit(G,.4));P(Math.round(px)+1,Math.round(py),GD);P(Math.round(px)-2,Math.round(py)+1,GD)}
  if(i>1&&i<N-3){const sp=Math.max(2,Math.round(r*.9));R(Math.round(px),Math.round(py)-r-sp+1,1,sp,'#d4a72c');P(Math.round(px),Math.round(py)-r-sp,'#f4d870')}}
 // tail tuft
 {const[px,py]=pts[0];ln(px,py,px-4,py-3+Math.sin(ph)*2,'#d4a72c',2);ln(px,py,px-3,py+4+Math.sin(ph+1)*2,'#f4d870',2);P(px-5,py-3+Math.sin(ph)*2,'#fff0a0')}
 // near legs
 for(const i of[5,12]){const[px,py,t]=pts[i],s=Math.sin(ph+i*1.3)*2;ln(px,py+4,px+2+s,py+9,G,3);ln(px+2+s,py+9,px+4+s,py+11,G2,2);R(px+3+s,py+11,4,1,BL);P(px+6+s,py+12,'#fff');P(px+4+s,py+12,'#fff')}
 // head
 const[hx0,hy0]=pts[N-1],hx=Math.round(hx0)+3,hy=Math.round(hy0)-1;
 sell(hx,hy,6,5,G);ell(hx+1,hy-2,4,2,lit(G,.35));
 ell(hx+8,hy+2,5,3,G2);ell(hx+9,hy+3,4,2,'#f0e8b0');R(hx+11,hy+1,2,2,'#14201e');P(hx+12,hy+1,'#7affd8');
 R(hx+6,hy+5,1,2,'#fff');R(hx+9,hy+5,1,2,'#fff');R(hx+5,hy+4,6,1,'#5a1a20');
 R(hx-1,hy-3,4,4,'#fff');R(hx,hy-3,3,4,'#e03a2a');P(hx+1,hy-2,'#17141f');P(hx,hy-3,'#fff');
 R(hx+2,hy-5,5,1,drk(G,.3));
 ln(hx-2,hy-4,hx-7,hy-12,'#efe0a8',2);ln(hx-7,hy-12,hx-9,hy-14,'#fff0c0',1);ln(hx,hy-5,hx-1,hy-14,'#e8d8a0',2);ln(hx+2,hy-5,hx+4,hy-13,'#e8d8a0',2);P(hx+4,hy-14,'#fff');
 // mane
 for(let k=0;k<5;k++)ln(hx-4,hy-2+k,hx-11-k*1.5,hy-1+k*2+Math.sin(ph+k)*2,k%2?'#d4a72c':'#f4d870',1);
 // whiskers
 const w1=Math.sin(ph)*3,w2=Math.sin(ph+1.5)*3;
 ln(hx+9,hy+4,hx+16,hy+7+w1,'#f4e8c0',1);ln(hx+9,hy+5,hx+15,hy+11+w2,'#f4e8c0',1);P(hx+16,hy+7+w1,'#fff');
 // pearl
 const pf=(Math.sin(ph*2)+1)/2;X.globalAlpha=.4+pf*.3;ell(hx+15,hy-3,3,3,'#9affe8');X.globalAlpha=1;ell(hx+15,hy-3,2,2,'#c8fff4');P(hx+14,hy-4,'#fff');
 // saddle
 const[sx0,sy0]=pts[9];const sx=Math.round(sx0)-6,sy=Math.round(sy0)-Math.round(rad(.47))-1;
 R(sx-1,sy+1,14,6,drk('#b3282d',.3));R(sx,sy+1,12,5,'#b3282d');R(sx,sy+1,12,1,'#f0705a');R(sx,sy+5,12,1,'#e8c04a');for(let i=0;i<3;i++)P(sx+2+i*4,sy+3,'#e8c04a');
 sh(sx+1,sy-2,10,3,'#5a3a22');R(sx+1,sy-3,3,2,'#6a4630');R(sx+9,sy-3,3,2,'#6a4630')}

/* ---------- 寵物 ---------- */
const DPET=['tengu','komainu','kitsune','hakuja','yata','raiju'];
function dpet(kind){return memo('T'+kind,()=>{const fr=[];for(let fi=0;fi<2;fi++){const[c,x]=mk(30,30);X=x;const b=fi?-1:0;
 if(kind==='tengu'){X.globalAlpha=.25;ell(14,14+b,12,12,'#ff6a4a');X.globalAlpha=1;ell(13,14+b,8,9,'#c8282a');ell(12,12+b,6,6,'#e0403a');ln(17,15+b,27,13+b-fi,'#c8282a',4);ln(17,14+b,27,12+b-fi,'#e85a4a',2);R(6,8+b,7,2,'#f4f0e8');R(14,8+b,6,2,'#f4f0e8');R(8,11+b,3,2,'#ffd34d');R(15,11+b,3,2,'#ffd34d');P(9,11+b,'#17141f');P(16,11+b,'#17141f');R(8,19+b,10,2,'#f4f0e8');R(9,21+b,8,3,'#f4f0e8');R(6,4+b,3,4,'#1a1a2a');R(11,3+b,4,3,'#1a1a2a');R(17,4+b,3,4,'#1a1a2a');P(3,20+b-fi*2,'#ffd34d');P(25,22+b+fi,'#ff9a7a')}
 else if(kind==='komainu'){ell(14,21,9,5,'#8a8a94');ell(13,19+b,8,6,'#a8a8b4');ell(18,11+b,6,6,'#a8a8b4');for(let i=0;i<5;i++)ell(13+i*2,8+b+(i%2),2,2,'#3a8a5a');ell(11,10+b,3,4,'#3a8a5a');R(21,12+b,3,2,'#7a7a84');P(19,10+b,'#ffd34d');P(20,10+b,'#17141f');R(22,14+b,3,1,'#c8282a');R(7,24,3,3,'#7a7a84');R(18,24,3,3,'#7a7a84');ell(5,15+b,3,4,'#3a8a5a');R(14,16+b,2,2,'#c8282a')}
 else if(kind==='kitsune'){for(let i=0;i<7;i++){const a=-2.5+i*.32;ln(10,18+b,10+Math.cos(a)*11,18+b+Math.sin(a)*9-fi,i%2?'#f4f0e8':'#e8e0f0',3);P(10+Math.round(Math.cos(a)*11),18+b+Math.round(Math.sin(a)*9)-fi,'#7ad0ff')}ell(15,19+b,6,4,'#f8f4ee');ell(21,13+b,4,4,'#f8f4ee');R(19,7+b,2,4,'#f8f4ee');R(23,7+b,2,4,'#f8f4ee');P(20,8+b,'#e86a8a');P(24,8+b,'#e86a8a');R(24,14+b,3,2,'#f8f4ee');P(21,12+b,'#c8282a');P(23,12+b,'#c8282a');R(13,23,2,3,'#e8e0f0');R(18,23,2,3,'#e8e0f0');X.globalAlpha=.6;ell(4,6+b+fi,3,3,'#5ab8ff');X.globalAlpha=1;ell(4,6+b+fi,1,2,'#d8f8ff')}
 else if(kind==='hakuja'){X.globalAlpha=.35;ell(15,8+b,7,2,'#ffd34d');X.globalAlpha=1;ell(15,22,10,4,'#e8e4f0');ell(15,21,8,3,'#f8f6ff');ell(14,17+b,7,3,'#e8e4f0');ell(15,16+b,5,2,'#f8f6ff');ln(16,15+b,19,9+b,'#f0eef8',4);ell(20,8+b,4,3,'#f8f6ff');P(21,7+b,'#c8282a');P(22,8+b,'#c8282a');R(24,9+b,2,1,'#c8282a');for(let i=0;i<5;i++)P(9+i*3,22,'#c8c0d8')}
 else if(kind==='yata'){X.globalAlpha=.4;ell(14,12+b,11,11,'#ffd34d');X.globalAlpha=.8;ell(14,12+b,7,7,'#ff8a2a');X.globalAlpha=1;ell(14,15+b,6,5,'#14101c');ell(19,10+b,4,4,'#14101c');R(22,10+b,4,2,'#ffd34d');P(20,9+b,'#ffd34d');ln(10,13+b,2,8+b-fi*4,'#2a2238',3);ln(18,13+b,26,8+b-fi*4,'#2a2238',3);P(4,9+b-fi*4,'#ffd34d');for(let i=0;i<3;i++)R(11+i*3,20+b,1,4,'#ffd34d')}
 else{X.globalAlpha=.3;ell(14,15+b,12,10,'#7ad0ff');X.globalAlpha=1;ell(13,18+b,8,5,'#e8c040');ell(13,19+b,6,3,'#fff0a0');ell(20,12+b,5,5,'#e8c040');R(18,6+b,2,4,'#e8c040');R(22,6+b,2,4,'#e8c040');P(21,11+b,'#5ad0ff');P(23,11+b,'#5ad0ff');ln(6,17+b,1,10+b-fi*3,'#5ad0ff',3);ln(1,10+b-fi*3,4,6+b,'#fff',1);R(9,23,2,3,'#c8a030');R(16,23,2,3,'#c8a030');ln(24,4,27,9,'#fff',1);ln(27,9,25,10,'#fff',1)}
 finish(c);fr.push(c)}return{w:30,h:30,ax:15,ay:27,frames:fr}})}
function pet(kind){if(DPET.includes(kind))return dpet(kind);return memo('T'+kind,()=>{const fr=[];for(let fi=0;fi<2;fi++){const[c,x]=mk(20,20);X=x;const b=fi?-1:0;
 if(kind==='fox'){ell(8,12+b,5,3,'#e8803a');ell(7,11+b,4,2,'#f0a050');ell(13,9+b,3,3,'#e8803a');R(15,10+b,3,2,'#f4e8d0');R(12,5+b,2,3,'#e8803a');R(15,5+b,2,3,'#e8803a');P(14,8+b,'#17141f');P(17,10+b,'#17141f');ln(4,12+b,1,8+b-fi*2,'#e8803a',3);R(0,7+b-fi*2,3,3,'#f4eede');R(6,15,2,3,'#7a3a1a');R(11,15,2,3,'#7a3a1a')}
 else if(kind==='cat'){ell(9,13+b,5,4,'#f4eede');ell(10,8+b,4,4,'#f4eede');R(7,4+b,2,3,'#f4eede');R(11,4+b,2,3,'#f4eede');P(9,8+b,'#17141f');P(12,8+b,'#17141f');R(8,12+b,4,2,'#b3282d');R(14+fi,9+b-fi*2,2,4,'#f4eede');P(10,10+b,'#e8908a');ln(4,15,2,12+b,'#f4eede',2)}
 else if(kind==='crow'){ell(9,11+b,5,4,'#2a2433');ell(14,7+b,3,3,'#2a2433');R(17,7+b,3,2,'#e8c040');P(15,6+b,'#fff');ln(6,10+b,2,13+b+fi*2,'#403858',2);ln(8,8+b,4,3+b-fi*3,'#403858',3);R(8,15,1,3,'#e8c040');R(11,15,1,3,'#e8c040')}
 else if(kind==='wisp'){X.globalAlpha=.35;ell(10,11+b,8,8,'#5ad0ff');X.globalAlpha=1;ell(10,12+b,5,5,'#7ae0ff');ell(10,12+b,3,3,'#d8f8ff');ln(9,7+b,10,1+b,'#7ae0ff',3);P(8,12+b,'#17141f');P(12,12+b,'#17141f')}
 else if(kind==='kappa'){ell(9,13+b,4,4,'#58a878');ell(9,8+b,4,3,'#6ac088');R(7,4+b,5,2,'#cfeaff');R(11,9+b,4,2,'#e8c040');P(9,7+b,'#fff');P(8,8+b,'#17141f');ell(6,13+b,3,3,'#a8844a');R(6,16,2,2,'#4a9468');R(11,16,2,2,'#4a9468')}
 else{ell(9,13+b,6,5,'#8a6a4a');ell(9,14+b,4,3,'#d8c8a0');ell(10,7+b,4,4,'#8a6a4a');R(7,3+b,2,3,'#5a4a3a');R(11,3+b,2,3,'#5a4a3a');R(7,7+b,6,2,'#3a2a22');P(8,8+b,'#fff');P(12,8+b,'#fff');P(10,10+b,'#17141f');R(14,13+b,5,3,'#8a6a4a');R(9,1+b,3,3,'#4aa84a')}
 finish(c);fr.push(c)}return{w:20,h:20,ax:10,ay:18,frames:fr}})}

/* ---------- 道具/擺設 ---------- */
function prop(kind){return memo('PR'+kind,()=>{const[c,x]=mk(44,44);X=x;let ax=22,ay=40;
 switch(kind){
 case 'chest':case 'chestOpen':{const o=kind==='chestOpen';sh(8,22,28,16,'#8a5230');R(8,28,28,2,'#3a2a2a');R(8,22,28,1,'#b07a4a');R(20,27,4,5,'#d4a72c');R(21,28,2,2,'#7a5a10');
  if(!o){sh(7,12,30,12,'#a86a3a');R(7,17,30,2,'#3a2a2a');R(7,12,30,1,'#d09a5a');R(20,19,4,4,'#d4a72c');R(11,12,2,12,'#3a2a2a');R(31,12,2,12,'#3a2a2a')}
  else{sh(7,4,30,9,'#8a5230');R(7,8,30,2,'#3a2a2a');R(9,23,26,3,'#ffd34d');R(11,21,6,2,'#fff0a0');R(21,20,5,3,'#ffd34d');R(28,21,5,2,'#d4a72c');P(14,20,'#fff')}break}
 case 'flower':{ax=22;ay=40;R(21,26,2,14,'#3a7a3a');R(18,34,4,1,'#3a7a3a');R(24,32,4,1,'#3a7a3a');for(let i=0;i<7;i++){const a=i*.9;ln(22,24,22+Math.cos(a)*8,22+Math.sin(a)*7-1,'#d83a3a',1);P(22+Math.cos(a)*9,22+Math.sin(a)*8-1,'#ff8a7a')}ell(22,24,2,2,'#7a1a1a');break}
 case 'cat':{ell(22,34,7,6,'#e8903a');ell(22,24,6,6,'#e8903a');R(17,16,3,4,'#e8903a');R(25,16,3,4,'#e8903a');R(19,23,2,2,'#17141f');R(25,23,2,2,'#17141f');P(22,27,'#e8908a');for(let i=0;i<3;i++)R(17+i*3,30,1,3,'#a8581a');ln(30,38,36,32,'#e8903a',3);R(18,38,3,3,'#f4eede');R(25,38,3,3,'#f4eede');break}
 case 'stairU':case 'stairD':{const up=kind==='stairU';for(let i=0;i<6;i++){const y=up?34-i*5:10+i*5,w=30-(up?i*2:10-i*2);sh(22-w/2,y,w,5,i%2?'#8a5a34':'#a06a3e');R(22-w/2,y,w,1,'#c89058')}R(6,6,2,32,'#5a3a26');R(36,6,2,32,'#5a3a26');R(6,6,32,2,'#5a3a26');R(18,up?2:36,8,4,'#ffd34d');P(21,up?1:40,'#ffd34d');P(22,up?0:41,'#ffd34d');break}
 case 'byobu':{for(let i=0;i<4;i++){const x0=4+i*9,yo=i%2?2:0;sh(x0,8+yo,9,30,'#e8d8a8');R(x0,8+yo,9,2,'#2a1a14');R(x0,36+yo,9,2,'#2a1a14');R(x0,8+yo,1,30,'#2a1a14')}ln(8,30,16,16,'#3a5a3a',2);ell(14,16,4,3,'#3a7a4a');ell(27,22,5,3,'#d8a0b0');ln(24,34,30,22,'#5a3a26',1);P(34,14,'#b3282d');R(33,13,3,3,'#d83a30');break}
 case 'scroll':{ay=38;R(13,4,18,2,'#5a3a26');sh(14,6,16,26,'#f0e8d4');R(13,32,18,2,'#5a3a26');for(let i=0;i<5;i++)R(20,9+i*4,(i*7%5)+2,2,'#17141f');R(24,10,2,10,'#17141f');R(18,26,3,3,'#b3282d');break}
 case 'barrel':{sh(11,14,22,24,'#8a5a34');R(11,18,22,2,'#3a2a22');R(11,32,22,2,'#3a2a22');for(let i=0;i<4;i++)R(14+i*5,14,1,24,'#6a4226');ell(22,14,11,3,'#a8703e');ell(22,14,8,2,'#5a3a26');break}
 case 'rice':{for(const[x0,y0]of[[6,26],[22,26],[14,15]]){sh(x0,y0,16,12,'#d8b860');R(x0+3,y0,2,12,'#a8843a');R(x0+11,y0,2,12,'#a8843a');R(x0,y0,16,1,'#f0d890')}break}
 case 'cobweb':{ay=40;X.globalAlpha=.75;for(let i=0;i<6;i++)ln(4,4,4+Math.cos(i*.32)*34,4+Math.sin(i*.32)*34,'#d8d8e0',1);for(let r=8;r<34;r+=7)for(let i=0;i<5;i++)ln(4+Math.cos(i*.32)*r,4+Math.sin(i*.32)*r,4+Math.cos((i+1)*.32)*r,4+Math.sin((i+1)*.32)*r,'#c8c8d0',1);X.globalAlpha=1;break}
 case 'saisen':{sh(6,18,32,20,'#6a4226');R(6,18,32,3,'#8a5a34');for(let i=0;i<7;i++)R(9+i*4,19,2,8,'#17141f');R(6,30,32,2,'#3a2a22');R(18,31,8,6,'#d4a72c');R(20,33,4,2,'#7a5a10');break}
 case 'tube':{sh(12,4,20,34,'#2a4a5a');X.globalAlpha=.7;R(14,8,16,26,'#5ad0c0');X.globalAlpha=1;R(12,4,20,4,'#6a6a7a');R(12,34,20,4,'#6a6a7a');ell(22,22,4,6,'#1a3a3a');P(20,14,'#d8fff8');P(25,28,'#d8fff8');R(15,9,2,10,'#b8fff0');break}
 case 'drum':{R(8,26,3,14,'#5a3a26');R(33,26,3,14,'#5a3a26');R(8,30,28,2,'#5a3a26');ell(22,18,13,13,'#8a2a20');ell(22,18,10,10,'#f0e8d4');ell(22,18,3,3,'#17141f');for(let i=0;i<8;i++)P(22+Math.round(Math.cos(i*.785)*12),18+Math.round(Math.sin(i*.785)*12),'#d4a72c');break}
 case 'table':{sh(6,22,32,6,'#8a5a34');R(6,22,32,1,'#c89058');R(8,28,3,10,'#5a3a26');R(33,28,3,10,'#5a3a26');R(12,17,6,5,'#f0e8d4');R(13,16,4,1,'#3a7a4a');ell(28,20,4,2,'#d8d0c0');R(26,18,4,2,'#b3282d');break}
 case 'armor':{R(20,34,4,6,'#3a2a22');R(14,38,16,2,'#3a2a22');sh(13,16,18,18,'#8a2a30');for(let i=0;i<4;i++)R(13,19+i*4,18,1,'#d4a72c');sh(15,6,14,10,'#3a3a4a');R(13,14,18,2,'#3a3a4a');ln(22,6,16,0,'#d4a72c',2);ln(22,6,28,0,'#d4a72c',2);R(18,10,8,4,'#17141f');R(9,18,4,10,'#8a2a30');R(31,18,4,10,'#8a2a30');break}
 case 'mapdesk':{sh(5,22,34,8,'#6a4226');R(5,22,34,1,'#a8703e');R(7,30,3,9,'#3a2a22');R(34,30,3,9,'#3a2a22');sh(9,16,26,8,'#e8dcb8');ln(12,22,20,18,'#b3282d',1);ln(20,18,30,21,'#2a4a8a',1);P(16,19,'#17141f');P(26,20,'#17141f');R(31,15,3,3,'#d4a72c');break}
 case 'yatai':{ax=22;ay=42;R(4,14,3,28,'#5a3a26');R(37,14,3,28,'#5a3a26');sh(4,26,36,6,'#8a5a34');R(4,26,36,1,'#c89058');R(4,32,36,10,'#6a4226');for(let i=0;i<6;i++)R(2+i*7,6,7,9,i%2?'#d83a30':'#f4f0e8');R(2,14,40,2,'#a8281e');for(let i=0;i<6;i++)R(4+i*7,15,4,3,i%2?'#f4f0e8':'#d83a30');ell(12,24,3,2,'#f4d8c0');ell(20,24,3,2,'#e8a0b0');ell(28,24,3,2,'#a8d880');R(33,20,2,6,'#d8b860');ell(8,4,3,4,'#ffb030');R(7,0,2,2,'#17141f');break}
 case 'chochin':{ay=42;R(21,0,2,8,'#5a3a26');ell(22,16,8,10,'#e03a2a');for(let i=0;i<4;i++)R(14,10+i*4,16,1,'#a8201a');R(17,6,10,2,'#17141f');R(17,25,10,2,'#17141f');X.globalAlpha=.5;ell(22,16,4,6,'#ffe08a');X.globalAlpha=1;R(21,27,2,5,'#d4a72c');break}
 case 'yaguraF':{ax=22;ay=42;for(const x0 of[6,34]){R(x0,14,4,28,'#8a2a20')}R(4,12,36,4,'#a8352a');R(4,26,36,2,'#8a2a20');ln(8,40,36,16,'#6a1f18',2);ln(36,40,8,16,'#6a1f18',2);for(let i=0;i<6;i++)R(3+i*6.5,2,7,8,i%2?'#f4f0e8':'#d83a30');R(2,10,40,2,'#d4a72c');ell(22,8,5,5,'#8a2a20');ell(22,8,3,3,'#f0e8d4');break}
 case 'tansu':sh(8,12,28,26,'#7a4a2a');for(let i=0;i<3;i++){R(10,15+i*8,24,6,'#8a5a34');R(20,17+i*8,4,2,'#d4a72c')}break;
 case 'futon':sh(6,28,32,10,'#c04a4a');R(6,28,32,3,'#e8d8c0');R(8,25,10,5,'#efe8d8');break;
 case 'hearth':sh(6,26,32,12,'#5a3a22');R(10,28,24,8,'#2a1a14');for(let i=0;i<4;i++)R(14+i*5,30+(i%2),3,2,i%2?'#ff7a2a':'#ffd34d');R(20,16,4,10,'#4a4a52');R(10,12,24,5,'#6a6a72');break;
 case 'shelf':sh(6,6,32,32,'#6a4426');for(let i=0;i<3;i++){R(8,12+i*10,28,2,'#4a2e18');R(10+i*3,6+i*10,5,6,['#b3282d','#2b5ab3','#d4a72c'][i]);R(20+i*2,7+i*10,6,5,['#6a3d9a','#3a8a5a','#c8b27a'][i])}break;
 case 'kotatsu':sh(6,20,32,14,'#c04a4a');R(6,20,32,3,'#e8d8c0');R(8,30,28,4,'#8a2a2a');R(14,14,16,6,'#d8c8a8');R(16,12,5,3,'#6a3d9a');break;
 case 'altar':sh(6,18,32,20,'#5a3a22');R(6,18,32,3,'#8a5a34');R(12,10,6,8,'#d4a72c');R(26,10,6,8,'#d4a72c');R(19,8,6,10,'#f4eede');R(12,6,2,4,'#ff7a2a');R(29,6,2,4,'#ff7a2a');break;
 case 'plant':sh(14,28,16,10,'#8a5a34');ln(22,28,22,12,'#5a3a22',3);for(const[a,b,r]of[[22,10,7],[14,16,5],[30,16,5]])sell(a,b,r,r-1,'#3a7a3a');break;
 case 'banner':R(20,2,4,38,'#5a3a22');sh(10,4,24,22,'#b3282d');R(10,4,24,2,'#d4a72c');R(17,10,10,10,'#f4eede');R(21,10,2,10,'#b3282d');break;
 case 'desk':sh(4,22,36,6,'#8a5a34');R(6,28,3,10,'#5a3a22');R(35,28,3,10,'#5a3a22');R(10,16,8,6,'#f4eede');R(24,17,6,5,'#2a2a36');break;
 case 'crate':sh(8,16,28,22,'#9a6a3a');R(8,26,28,2,'#5a3a22');R(21,16,2,22,'#5a3a22');break;
 case 'jar':sell(22,28,9,10,'#6a8aaa');R(17,16,10,3,'#4a6a8a');R(18,14,8,2,'#d8c8a0');R(15,24,14,2,'#d8c8a0');break;
 case 'tube':R(10,4,24,4,'#454a58');R(10,36,24,4,'#454a58');X.globalAlpha=.55;R(12,8,20,28,'#5af0c8');X.globalAlpha=1;ell(22,22,4,10,'#2a4a4a');R(15,10,2,22,'#d8fff0');break;
 case 'donation':sh(8,18,28,20,'#7a4a2a');for(let i=0;i<6;i++)R(10+i*4,18,2,3,'#3a2214');R(10,18,24,3,'#1a1010');R(8,24,28,2,'#2a1a10');break;
 case 'note':R(20,20,4,18,'#5a3a22');sh(10,10,24,16,'#efe3c4');R(13,14,18,1,'#6a5a4a');R(13,18,14,1,'#6a5a4a');R(13,22,16,1,'#6a5a4a');R(8,10,3,16,'#c8a868');R(33,10,3,16,'#c8a868');break;
 case 'lamp':R(18,30,8,8,'#5a3a22');sh(12,8,20,22,'#f4e4b8');R(12,8,20,2,'#5a3a22');R(12,28,20,2,'#5a3a22');R(21,8,2,22,'#5a3a22');ell(22,19,5,6,'#ffd070');break;
 case 'weaponrack':sh(6,16,32,4,'#6a4426');R(8,12,3,26,'#4a2e18');R(33,12,3,26,'#4a2e18');for(let i=0;i<4;i++){R(13+i*5,6,2,30,i%2?'#c4c8d4':'#8a8d98');R(13+i*5,30,2,4,'#8a2a30')}break;
 case 'anvil':sh(10,22,24,8,'#4a4a56');R(6,20,10,4,'#5a5a66');R(16,30,12,8,'#3a3a46');R(12,36,20,3,'#2a2a34');P(30,18,'#ffd34d');P(32,16,'#ff7a2a');break;
 case 'forge':sh(6,12,32,26,'#5a4a42');R(12,22,20,14,'#1a1010');for(let i=0;i<4;i++)R(14+i*4,28+(i%2)*2,3,5,i%2?'#ff7a2a':'#ffd34d');R(18,2,8,10,'#4a4a52');break;
 case 'stall':sh(6,20,32,16,'#7a4a2a');R(4,14,36,6,'#b3282d');for(let i=0;i<6;i++)R(4+i*6,14,3,6,'#f4eede');R(10,24,6,6,'#d4a72c');R(20,24,6,6,'#5ad0ff');R(30,24,6,6,'#d84a4a');break;
 case 'hay':sh(6,24,32,14,'#c8a848');for(let i=0;i<6;i++)R(8+i*5,26+(i%2)*4,1,8,'#a88828');break;
 case 'sign':R(20,16,4,24,'#5a3a22');sh(8,6,28,14,'#d8c08a');R(10,8,24,10,'#7a2a20');break;
 default:sh(10,14,24,24,'#8a5a34')}
 finish(c);return{c,w:44,h:44,ax,ay}})}

/* ---------- 寶玉/圖示 ---------- */
function gem(col){return memo('G'+col,()=>{const[c,x]=mk(18,18);X=x;const W=[0,4,8,10,12,12,10,8,4];
 W.forEach((w,i)=>{if(w)R(9-w/2,2+i,w,1,col)});for(let i=0;i<9;i++){const w=W[i];if(!w)continue;R(9-w/2,2+i,Math.max(1,w/3),1,lit(col,.5));R(9+w/2-Math.max(1,w/4),2+i,Math.max(1,w/4),1,drk(col,.4))}
 R(7,4,2,1,'#fff');R(6,5,1,2,'#fff');R(5,7,8,1,lit(col,.25));finish(c);return c})}
function iconItem(kind){return memo('II'+kind,()=>{const[c,x]=mk(18,18);X=x;
 switch(kind){
 case 'soul':sh(4,5,10,9,'#5a2aa0');R(6,3,6,3,'#a06aff');R(7,6,4,4,'#d89aff');R(8,7,2,2,'#fff');P(5,13,'#a06aff');P(12,12,'#a06aff');break;
 case 'flower':for(let i=0;i<6;i++){const a=i*1.05;ln(9,9,9+Math.cos(a)*5,8+Math.sin(a)*4,'#d83a3a',1)}R(8,9,2,6,'#3a7a3a');P(9,8,'#ffd34d');break;
 case 'package':sh(3,6,12,9,'#c8a060');R(3,10,12,1,'#8a6a30');R(8,6,2,9,'#b3282d');R(6,4,6,2,'#b3282d');break;
 case 'scroll':sh(4,4,10,11,'#efe3c4');R(3,4,2,11,'#c8a868');R(13,4,2,11,'#c8a868');R(6,7,6,1,'#6a5a4a');R(6,10,5,1,'#6a5a4a');break;
 case 'key':ell(6,6,3,3,'#e8c040');ell(6,6,1,1,'#17141f');R(8,8,2,8,'#e8c040');R(10,12,3,1,'#e8c040');R(10,14,3,1,'#e8c040');break;
 case 'bone':ln(4,13,13,4,'#e6dfc8',3);sell(4,13,2,2,'#e6dfc8');sell(13,4,2,2,'#e6dfc8');break;
 case 'tea':sh(4,8,10,7,'#7a9a6a');R(14,9,2,4,'#7a9a6a');R(5,6,8,2,'#5a8a4a');R(6,3,1,3,'#fff');R(9,2,1,4,'#fff');break;
 case 'letter':sh(3,5,12,9,'#f4eede');ln(3,5,9,10,'#c8b898',1);ln(15,5,9,10,'#c8b898',1);R(8,9,2,2,'#b3282d');break;
 case 'coin':ell(9,9,6,6,'#d4a72c');ell(8,8,5,5,'#ffd34d');R(7,6,4,6,'#d4a72c');R(8,7,2,4,'#7a5a10');R(8,5,2,1,'#7a5a10');break;
 case 'potion':sh(5,7,8,9,'#d84a4a');R(7,3,4,4,'#cfeaff');R(6,2,6,1,'#8a6a3a');R(7,9,2,3,'#ff9a8a');break;
 case 'herb':for(const[a,b]of[[9,5],[5,8],[13,8],[7,11],[11,11]])sell(a,b,3,2,'#5ab85a');R(8,10,2,6,'#3a7a3a');break;
 case 'cat':ell(9,11,5,4,'#e8903a');ell(9,6,4,4,'#e8903a');R(5,2,2,3,'#e8903a');R(11,2,2,3,'#e8903a');P(7,6,'#17141f');P(11,6,'#17141f');break;
 case 'gold':ell(9,9,6,6,'#d4a72c');ell(8,8,5,5,'#ffd34d');break;
 default:sh(4,4,10,10,'#8a5a34')}
 finish(c);return c})}
const SKI={iai:'sword',whirl:'spin',wave:'wave',fudo:'shield',amat:'sun',kage:'boot',kunai:'rain',clone:'twin',smoke:'cloud',chidori:'bolt',thunder:'bolt',fireball:'fire',shiki:'crane',ice:'snow',meteor:'meteor',ryu:'wave',rai:'bolt',batto:'sword',fuma:'spin',kage2:'cloud',ansatsu:'boot',raijin:'bolt',hinotori:'fire',kekkai:'star',dmg:'sword',def:'shield',hp:'heart',spd:'boot',crit:'eye',rate:'spin',life:'drop',cdr:'clock',xp:'star',gold:'coin',area:'wave',poison:'drop'};
function iconSkill(id){return memo('IS'+id,()=>{const[c,x]=mk(20,20);X=x;const k=SKI[id]||'star';
 const bg=id=>0;R(1,1,18,18,'#0000');
 switch(k){
 case 'sword':ln(4,16,15,4,'#d8e0f0',2);ln(3,17,6,14,'#8a6a3a',2);R(5,13,4,2,'#d4a72c');break;
 case 'spin':for(let i=0;i<14;i++){const a=i*.45;R(10+Math.cos(a)*(3+i*.45),10+Math.sin(a)*(3+i*.45),2,2,i>8?'#fff':'#9ac8ff')}break;
 case 'wave':for(let i=-6;i<=6;i++){R(10+Math.round(i*i*.18)+1,10+i,3,1,'#fff');R(10+Math.round(i*i*.18)-1,10+i,2,1,'#6ad0ff')}break;
 case 'shield':sh(5,3,10,13,'#d4a72c');R(9,5,2,9,'#b3282d');R(6,8,8,2,'#b3282d');R(7,16,6,1,'#d4a72c');break;
 case 'sun':ell(10,10,4,4,'#ffd34d');for(let i=0;i<8;i++){const a=i*.785;ln(10+Math.cos(a)*5,10+Math.sin(a)*5,10+Math.cos(a)*8,10+Math.sin(a)*8,'#ffec9a',1)}break;
 case 'boot':ln(7,5,7,13,'#4a4858',4);R(5,13,10,4,'#4a4858');R(5,16,10,1,'#b3282d');ln(15,6,18,4,'#9ac8ff',1);ln(15,9,18,9,'#9ac8ff',1);break;
 case 'rain':for(const[a,b]of[[4,2],[10,4],[15,1],[7,9],[13,10]])ln(a,b,a+2,b+6,'#cfd6e4',1);R(3,17,14,1,'#8a6a3a');break;
 case 'twin':ell(7,10,3,5,'#23212c');ell(14,10,3,5,'#4a4a7a');R(5,6,4,1,'#b3282d');R(12,6,4,1,'#b3282d');break;
 case 'cloud':for(const[a,b,r]of[[7,12,4],[12,10,5],[15,13,3],[10,14,4]])ell(a,b,r,r-1,'#c4c8d4');R(6,6,2,2,'#8a8a9a');R(14,5,2,2,'#8a8a9a');break;
 case 'bolt':ln(12,2,7,10,'#ffec7a',2);ln(7,10,12,10,'#ffec7a',2);ln(12,10,8,18,'#fff',2);break;
 case 'fire':ell(10,12,5,5,'#ff7a2a');ell(10,13,3,3,'#ffd34d');ln(10,2,9,8,'#ff7a2a',3);R(9,3,2,2,'#ffd34d');break;
 case 'crane':ln(4,12,10,8,'#f4eede',3);ln(16,12,10,8,'#f4eede',3);ln(10,8,12,3,'#f4eede',2);R(12,2,2,2,'#b3282d');ln(10,8,10,14,'#d8d0c0',2);break;
 case 'snow':for(let i=0;i<3;i++){const a=i*1.047;ln(10-Math.cos(a)*7,10-Math.sin(a)*7,10+Math.cos(a)*7,10+Math.sin(a)*7,'#cfeaff',2)}ell(10,10,2,2,'#fff');break;
 case 'meteor':ell(13,12,4,4,'#d86a2a');ell(12,11,2,2,'#ffd34d');ln(3,2,10,9,'#ff9a4a',3);break;
 case 'heart':ell(7,8,3,3,'#e0453f');ell(13,8,3,3,'#e0453f');for(let i=0;i<6;i++)R(4+i,10+i,12-i*2,1,'#e0453f');R(6,6,2,2,'#ff9a8a');break;
 case 'eye':ell(10,10,7,4,'#f4eede');ell(10,10,3,3,'#b3282d');R(9,9,2,2,'#17141f');break;
 case 'drop':ell(10,12,4,4,'#c8383a');ln(10,3,7,10,'#c8383a',3);ln(10,3,13,10,'#c8383a',3);R(8,11,2,2,'#ff9a8a');break;
 case 'clock':ell(10,10,7,7,'#d8c8a0');ell(10,10,5,5,'#f4eede');ln(10,10,10,5,'#17141f',1);ln(10,10,13,12,'#17141f',1);break;
 case 'star':for(let i=0;i<5;i++){const a=-1.57+i*1.2566;ln(10,10,10+Math.cos(a)*8,10+Math.sin(a)*8,'#ffd34d',2)}ell(10,10,3,3,'#fff0a0');break;
 case 'coin':ell(10,10,7,7,'#d4a72c');ell(9,9,6,6,'#ffd34d');R(8,6,4,8,'#d4a72c');break;
 default:ell(10,10,6,6,'#fff')}
 finish(c,'#14101c',false);return c})}
/* ---------- 投射物 ---------- */
function proj(kind,fi){return memo('PJ'+kind+fi,()=>{const[c,x]=mk(14,14);X=x;
 if(kind==='n'){if(fi%2){ln(2,2,11,11,'#cfd6e4',2);ln(11,2,2,11,'#cfd6e4',2)}else{R(5,0,3,13,'#cfd6e4');R(0,5,13,3,'#cfd6e4')}R(5,5,3,3,'#6a6e7a');P(6,6,'#fff')}
 else if(kind==='m'){R(4,1,6,11,'#f4eede');R(4,1,6,1,'#fff');R(5,3,4,3,'#b3282d');R(6,4,2,1,'#fff');X.globalAlpha=.4;R(2,0,10,13,'#ff9a3a');X.globalAlpha=1}
 else if(kind==='f'){const s=[5,6,5][fi%3];ell(7,7,s,s,'#ff5a2a');ell(7,7,s-2,s-2,'#ffa03a');ell(7,7,s-4,s-4,'#fff0a0')}
 else if(kind==='k'){ln(1,12,12,1,'#cfd6e4',2);R(10,0,3,3,'#8a6a3a');ln(1,12,0,13,'#fff',1)}
 finish(c,'#1b1424',false);return c})}
function crane(fi){return memo('CR'+fi,()=>{const[c,x]=mk(22,18);X=x;const w=fi%2?-3:3;ln(11,9,3,9+w,'#f4eede',4);ln(11,9,19,9-w,'#f4eede',4);ell(11,10,4,2,'#fff');ln(14,8,18,4,'#f4eede',2);R(18,3,3,2,'#b3282d');P(8,9,'#b3282d');finish(c);return c})}
function eKan(fi){const b=[0,-1,0,-1][fi],sw=[0,1,2,1][fi],g=[.5,.8,1,.8][fi];
 X.globalAlpha=.25*g+.1;ell(50,70+b,44,50,'#b04aff');X.globalAlpha=1;
 R(34,112,12,8,'#2a1830');R(54,112,12,8,'#2a1830');R(32,119,16,3,'#12081a');R(52,119,16,3,'#12081a');
 for(let y=60;y<114;y++){const t=(y-60)/54,w=Math.round(18+t*24);R(50-w,y+b,w*2,1,y%6<2?'#4a2a6a':'#3a2052')}
 for(let y=60;y<114;y+=1){const t=(y-60)/54,w=Math.round(18+t*24);R(50-w,y+b,3,1,'#6a3a8a');R(50+w-3,y+b,3,1,'#241038')}
 for(let i=0;i<7;i++)R(18+i*10,96+b+(i%2)*3,5,14,'#d4a72c');
 R(26,70+b,48,8,'#d4a72c');R(26,70+b,48,2,'#f0d070');R(30,78+b,40,3,'#8a6a1c');
 sell(50,66+b,22,14,'#5a3270');R(40,56+b,20,5,'#d4a72c');
 R(8,48+b-sw,9,28,'#4a2a6a');R(7,74+b-sw,11,6,'#c8382f');R(84,50+b+sw,9,26,'#4a2a6a');R(83,74+b+sw,11,6,'#c8382f');
 for(let i=0;i<5;i++)ln(10+i*2,76+b-sw,6+i*4,86+b-sw,'#c8382f',2);
 ln(94,76+b+sw,94,22+b+sw,'#e8e8f4',3);R(92,22+b+sw,5,8,'#fff');R(88,76+b+sw,13,3,'#d4a72c');X.globalAlpha=.5*g;ln(98,76+b+sw,98,24+b+sw,'#ff6aff',2);X.globalAlpha=1;
 sell(50,38+b,15,17,'#c8382f');sell(50,40+b,12,13,'#d8453a');
 R(40,22+b,20,6,'#1a0a14');R(36,20+b,28,3,'#d4a72c');R(44,12+b,12,9,'#1a0a14');R(46,8+b,8,5,'#d4a72c');
 ln(38,24+b,30,6+b,'#efe6c8',4);ln(62,24+b,70,6+b,'#efe6c8',4);ln(30,6+b,27,0+b,'#c8b8a0',2);ln(70,6+b,73,0+b,'#c8b8a0',2);
 R(40,38+b,6,3,'#ffe070');R(54,38+b,6,3,'#ffe070');P(42,39+b,'#ff2020');P(56,39+b,'#ff2020');R(38,34+b,9,2,'#1a0a14');R(53,34+b,9,2,'#1a0a14');
 R(42,48+b,16,4,'#2a0a10');for(let i=0;i<4;i++){P(43+i*4,48+b,'#fff');P(44+i*4,51+b,'#fff')}
 X.globalAlpha=.6*g;for(let i=0;i<6;i++)R(12+i*14,12+((fi*7+i*13)%40),2,3,'#d89aff');X.globalAlpha=1}

Object.assign(api,{enemy,mount,pet,prop,gem,iconItem,iconSkill,proj,crane});
return api})();
