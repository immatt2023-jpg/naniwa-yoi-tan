(()=>{
'use strict';
/* ================= 基礎 ================= */
const T=32,W=320,H=248,PW=W*T,PH=H*T;
const {mk,R:RR,P:PP,ell,sell,ln,sh,finish,mix,lit,drk,set}=SPR._;
const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d');
const mini=$('mini'),mctx=mini.getContext('2d');
let VW=innerWidth,VH=innerHeight,SC=3,LW=400,LH=240;
function resize(){VW=innerWidth;VH=innerHeight;SC=(matchMedia('(pointer:coarse)').matches&&Math.min(VW,VH)<700)?Math.max(1.5,Math.min(3,Math.floor(Math.min(VW/280,VH/190)*2)/2)):Math.max(2,Math.min(4,Math.floor(Math.min(VW/400,VH/236))));LW=Math.ceil(VW/SC);LH=Math.ceil(VH/SC);cv.width=LW;cv.height=LH;cv.style.width=LW*SC+'px';cv.style.height=LH*SC+'px';ctx.imageSmoothingEnabled=false}
addEventListener('resize',resize);resize();
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const rnd=(a,b)=>a+Math.random()*(b-a);
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
function mulberry(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rng=mulberry(20261127);
const hash=(x,y,s=0)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,2246822519);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
const pick=(a,r=Math.random)=>a[Math.floor(r()*a.length)];
const safe=f=>{try{return f()}catch(e){return null}};

/* ================= 地圖 ================= */
const G=0,PATH=1,STONE=2,WATER=3,BRIDGE=4,GRAVE=5,BAMBOO=6,SWAMP=7,SHRINE=8,LAB=9,ROAD=10,WALL=11,FARM=13,IFLOOR=14,IWALL=15,IWOOD=16,IDOOR=17;
const SOLIDT=new Set([WATER,WALL,IWALL]);
const WORLD={id:'w',W,H,tm:new Uint8Array(W*H),B:[],props:[],name:'浪華'};
let cur=WORLD;
const tileAt=(s,x,y)=>x<0||y<0||x>=s.W||y>=s.H?(s.id==='w'?WATER:IWALL):s.tm[y*s.W+x];
const tile=(x,y)=>tileAt(cur,x,y);
const tm=WORLD.tm;
function fill(x0,y0,x1,y1,t,s=WORLD){for(let y=Math.max(0,y0);y<Math.min(s.H,y1);y++)for(let x=Math.max(0,x0);x<Math.min(s.W,x1);x++)s.tm[y*s.W+x]=t}
const ZONES=[
 {n:'真田丸跡・無緣塚',s:'亂葬崗 ・ 白面武士出沒',x0:8,y0:128,x1:82,y1:198,t:GRAVE,tint:[70,35,110,.24],tier:1},
 {n:'淀川竹林',s:'竹影幢幢 ・ 烏天狗棲息',x0:10,y0:4,x1:244,y1:34,t:BAMBOO,tint:[25,70,35,.12],tier:2},
 {n:'鴫野・廢棄神社',s:'瘴氣瀰漫 ・ 師父隱居之地',x0:228,y0:50,x1:314,y1:124,t:SWAMP,tint:[20,80,70,.24],tier:3},
 {n:'天王寺・生玉荒社',s:'荒廢神社 ・ 德川猛將坐鎮',x0:8,y0:204,x1:92,y1:244,t:SHRINE,tint:[110,25,25,.18],tier:4},
 {n:'禁地・地下入口',s:'禁地 ・ 樓梯通往大阪城地下',x0:252,y0:176,x1:314,y1:244,t:LAB,tint:[25,80,110,.28],tier:5}];
const AREAS=[{n:'伊達軍營',s:'獨眼龍的陣地',x0:250,y0:4,x1:314,y1:34},{n:'祖靈神社',s:'向祖靈祈願之地',x0:28,y0:50,x1:96,y1:110},{n:'二之丸道場',s:'柳生的劍術試煉場',x0:176,y0:84,x1:208,y1:118},{n:'商店街',s:'城下最熱鬧的街道',x0:88,y0:142,x1:236,y1:162},{n:'訓練道場',s:'稻草人任你砍',x0:192,y0:174,x1:216,y1:196},{n:'城下町廣場',s:'斷首鬼的地盤',x0:222,y0:176,x1:250,y1:198},{n:'鴫野村',s:'稻田與農家',x0:100,y0:204,x1:232,y1:246}];
const SBOSS=[{t:9,x:237,y:187,q:1},{t:10,x:192,y:108,q:3},{t:11,x:42,y:160,q:5},{t:12,x:282,y:19,q:7},{t:13,x:48,y:228,q:10},{t:15,x:282,y:90,q:14}];
fill(0,0,W,H,G);
for(const z of ZONES)fill(z.x0,z.y0,z.x1,z.y1,z.t);
fill(250,4,314,34,FARM);fill(100,206,232,244,FARM);
fill(0,0,W,2,WATER);fill(0,H-2,W,H,WATER);fill(0,0,2,H,WATER);fill(W-2,0,W,H,WATER);
// 淀川
fill(2,36,W-2,41,WATER);fill(60,36,66,41,BRIDGE);fill(158,36,166,41,BRIDGE);fill(262,36,268,41,BRIDGE);
// 道路
fill(158,126,166,246,ROAD);fill(60,128,264,132,ROAD);fill(84,150,240,154,ROAD);fill(84,170,264,174,ROAD);fill(84,196,240,200,ROAD);
fill(84,128,88,200,ROAD);fill(236,128,240,200,ROAD);
fill(60,41,66,128,PATH);fill(262,41,268,176,PATH);fill(98,42,226,46,PATH);fill(98,42,102,128,PATH);fill(222,42,226,128,PATH);fill(158,30,166,42,PATH);
fill(30,88,62,92,PATH);fill(40,198,84,202,PATH);fill(44,200,48,206,PATH);fill(82,160,84,164,PATH);fill(240,186,250,190,PATH);fill(264,170,268,178,PATH);fill(268,30,272,36,PATH);fill(228,84,262,88,PATH);
// 大坂城
fill(106,48,218,126,WATER);fill(110,52,214,122,STONE);
for(let x=114;x<=210;x++){tm[55*W+x]=WALL;tm[119*W+x]=WALL}for(let y=55;y<=119;y++){tm[y*W+114]=WALL;tm[y*W+210]=WALL}
fill(159,119,166,121,STONE);fill(159,122,166,126,BRIDGE);
fill(120,86,144,108,G);fill(125,91,139,102,WATER);fill(178,96,208,117,STONE);
// 祖靈神社
fill(34,56,92,106,G);
/* ---- 建築 ---- */
const B=WORLD.B;
const CHK={keep:76,hall:44,house:36,shrine:40,tower:52,lab:74,stairs:30};
function addB(tx,ty,tw,th,k,c){const b={x:tx*T,y:ty*T,w:tw*T,h:th*T,ch:Math.min(th*T,CHK[k]||36),k,c:c||'#7a5a3a',tx,ty,tw,th,id:B.length,role:null};B.push(b);return b}
addB(154,62,16,10,'keep');addB(124,64,8,5,'hall','#6d4a35');addB(190,64,8,5,'hall','#6d4a35');addB(130,76,6,4,'hall','#6d4a35');
addB(152,113,3,3,'tower');addB(169,113,3,3,'tower');addB(116,58,3,3,'tower');addB(205,58,3,3,'tower');
addB(186,86,12,6,'hall','#5a4630').role='dojo';
addB(56,64,10,6,'shrine');addB(276,74,9,5,'shrine');addB(40,212,10,6,'shrine');addB(34,146,3,3,'tower');addB(50,138,3,3,'tower');
addB(262,182,10,5,'lab');addB(282,204,4,3,'stairs');
// 商店街(北側/南側)
const SHOPN=[[92,'tea'],[99,'gem'],[106,null],[113,'smith'],[120,null],[127,'gear'],[134,null],[141,null],[168,'stable'],[177,null],[184,null],[191,'office'],[199,null],[206,null],[213,null],[220,null],[227,null]];
for(const[x,role]of SHOPN){const w=role==='stable'||role==='office'?8:6;const b=addB(x,144,w-1,5,role==='office'?'hall':'house',pick(['#6d4a35','#5b4a3d','#7a5a3a','#4d5a45','#6b4a4a','#8a3b2e'],rng));if(role)b.role=role}
for(let x=92;x<230;x+=7){if(x>=152&&x<=168)continue;addB(x,155,6,5,'house',pick(['#6d4a35','#5b4a3d','#7a5a3a','#4d5a45','#6b4a4a'],rng))}
addB(196,176,12,6,'hall','#4a3a2a').role='dojo';
const reserved=[[158,126,166,246],[60,128,264,132],[84,150,240,154],[84,170,264,174],[84,196,240,200],[84,128,88,200],[236,128,240,200],[88,142,236,161],[192,174,218,198],[222,176,250,198]];
const ov=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
for(const y0 of[134,163,178,188]){for(let x0=89;x0<234;x0+=6){const r=[x0,y0,x0+5,y0+4];
 if(reserved.some(q=>ov(r,q)))continue;if(B.some(b=>ov(r,[b.tx-1,b.ty-1,b.tx+b.tw+1,b.ty+b.th+1])))continue;
 addB(x0,y0,5,4,'house',pick(['#6d4a35','#5b4a3d','#7a5a3a','#4d5a45','#6b4a4a'],rng))}}
for(const[x,y]of[[110,212],[124,226],[140,214],[184,214],[200,228],[216,212],[110,236],[206,238]])addB(x,y,4,3,'house','#6b5a3e');

// ---- 密集化:村落/城內建築群 ----
const COLS=['#6d4a35','#5b4a3d','#7a5a3a','#4d5a45','#6b4a4a','#5a4a3a','#7a4a3a'];
function okRect(x0,y0,w,h,okT){for(let y=y0-1;y<=y0+h;y++)for(let x=x0-1;x<=x0+w;x++){const t=tm[y*W+x];if(!okT.includes(t))return false}
 if(B.some(b=>ov([x0,y0,x0+w,y0+h],[b.tx-1,b.ty-1,b.tx+b.tw+1,b.ty+b.th+1])))return false;
 if(SBOSS.some(s=>Math.abs(s.x-(x0+w/2))<12&&Math.abs(s.y-(y0+h/2))<10))return false;return true}
function cluster(x0,y0,x1,y1,n,okT,k,sz){for(let i=0,t=0;i<n&&t<n*60;t++){const[w,h]=pick(sz,rng),x=Math.floor(x0+rng()*(x1-x0-w)),y=Math.floor(y0+rng()*(y1-y0-h));if(!okRect(x,y,w,h,okT))continue;addB(x,y,w,h,pick(k,rng),pick(COLS,rng));i++}}
const HS=[[4,3],[5,4],[5,3],[4,4],[6,4]];
cluster(116,57,208,118,26,[STONE],['hall','house','house'],[[5,4],[6,4],[7,5],[4,3]]);
cluster(100,204,232,246,30,[FARM,G],['house'],[[4,3],[5,3],[4,4]]);
cluster(66,104,98,127,10,[G],['house'],HS);cluster(4,108,60,127,10,[G],['house'],HS);
cluster(226,126,262,176,18,[G],['house'],HS);cluster(240,176,252,204,3,[G],['house'],HS);
cluster(92,200,100,246,3,[G],['house'],HS);cluster(4,44,32,126,12,[G],['house'],HS);
cluster(34,56,92,106,8,[G],['house','shrine'],[[4,3],[5,3]]);
cluster(252,6,312,32,10,[FARM],['hall'],[[5,3],[6,4]]);
cluster(228,46,262,52,3,[G],['house'],HS);cluster(102,46,222,48,0,[G],['house'],HS);
cluster(240,200,252,246,5,[G],['house'],HS);cluster(10,130,80,196,12,[GRAVE],['house','shrine','tower'],[[4,3],[5,3],[3,3]]);cluster(230,52,312,122,10,[SWAMP],['house','shrine'],[[4,3],[5,4]]);cluster(10,206,90,242,10,[SHRINE],['shrine','hall','house'],[[4,3],[5,4],[6,4]]);cluster(254,178,312,242,6,[LAB],['lab','house'],[[6,4],[8,4],[4,3]]);cluster(4,200,8,246,0,[G],['house'],HS);
const SIGN={tea:'茶',smith:'鍛',gem:'玉',stable:'馬',gear:'裝',dojo:'道',office:'役'};
for(const b of B){if(['house','hall','shrine'].includes(b.k)&&!(b.k==='shrine'&&b.tw>=6)){b.enter=true;if(!b.role)b.role='home'}}
for(const b of B)if(b.k==='keep'){b.enter=true;b.role='tenshu'}
for(const b of B)if(b.k==='stairs'){b.enter=true;b.role='ug'}
for(const b of B)if(b.enter){b.door={x:b.x+b.w/2,y:b.y+b.h+10}}
const DUMMIES=[[198,188],[202,190],[206,188],[210,190],[200,193],[208,193]];
const circleRect=(cx,cy,r,rx,ry,rw,rh,sy)=>{const dx=cx-clamp(cx,rx,rx+rw),dy=(cy-clamp(cy,ry,ry+rh))/sy;return dx*dx+dy*dy<r*r};
function hitsSolid(x,y,r,s=cur){const sy=.6,x0=Math.floor((x-r)/T),x1=Math.floor((x+r)/T),y0=Math.floor((y-r*sy)/T),y1=Math.floor((y+r*sy)/T);
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++)if(SOLIDT.has(tileAt(s,tx,ty))&&circleRect(x,y,r,tx*T,ty*T,T,T,sy))return true;
 for(const b of s.B){const ch=b.ch||b.h;if(circleRect(x,y,r,b.x,b.y+b.h-ch,b.w,ch,sy))return true}return false}
function moveC(o,dx,dy,r,s=cur){let mv=0;
 if(dx&&!hitsSolid(o.x+dx,o.y,r,s)){o.x+=dx;mv+=Math.abs(dx)}else if(dx&&!hitsSolid(o.x+dx*.5,o.y,r,s)){o.x+=dx*.5;mv+=Math.abs(dx)*.5}
 if(dy&&!hitsSolid(o.x,o.y+dy,r,s)){o.y+=dy;mv+=Math.abs(dy)}else if(dy&&!hitsSolid(o.x,o.y+dy*.5,r,s)){o.y+=dy*.5;mv+=Math.abs(dy)*.5}
 return mv}
function freeNear(x,y,r,s=cur,max=420){if(!hitsSolid(x,y,r,s))return[x,y];
 for(let rad=8;rad<=max;rad+=8)for(let a=0;a<Math.max(8,rad/3|0);a++){const an=a/Math.max(8,rad/3|0)*6.2832,px=x+Math.cos(an)*rad,py=y+Math.sin(an)*rad;if(px>40&&py>40&&px<s.W*T-40&&py<s.H*T-40&&!hitsSolid(px,py,r,s))return[px,py]}
 return[x,y]}
function freeSpot(tx,ty,r=11,s=cur){return freeNear((tx+.5)*T,(ty+.5)*T,r,s,320)}

/* ---- 裝飾 ---- */
const D=[];
const bossClear=SBOSS.map(z=>[z.x*T,z.y*T]);
function okDecor(x,y){if(hitsSolid(x,y,10))return false;for(const[bx,by]of bossClear)if(dist(x,y,bx,by)<170)return false;
 const t=tile(x/T|0,y/T|0);if(t===ROAD||t===PATH||t===STONE||t===BRIDGE||t===FARM)return false;return true}
function scatter(x0,y0,x1,y1,k,n,tt,nv=1){for(let i=0,tries=0;i<n&&tries<n*14;tries++){const x=(x0+rng()*(x1-x0))*T,y=(y0+rng()*(y1-y0))*T;if(tt!=null&&tile(x/T|0,y/T|0)!==tt)continue;if(!okDecor(x,y))continue;D.push({x,y,k,v:Math.floor(rng()*nv)});i++}}
const Z=ZONES;
scatter(Z[0].x0,Z[0].y0,Z[0].x1,Z[0].y1,'grave',260,GRAVE,3);scatter(Z[0].x0,Z[0].y0,Z[0].x1,Z[0].y1,'dead',50,GRAVE,2);
scatter(Z[1].x0,Z[1].y0,Z[1].x1,Z[1].y1,'bamboo',1300,BAMBOO,3);
scatter(Z[2].x0,Z[2].y0,Z[2].x1,Z[2].y1,'reed',340,SWAMP,2);scatter(Z[2].x0,Z[2].y0,Z[2].x1,Z[2].y1,'dead',40,SWAMP,2);
scatter(Z[3].x0,Z[3].y0,Z[3].x1,Z[3].y1,'lantern',46,SHRINE,1);scatter(Z[3].x0,Z[3].y0,Z[3].x1,Z[3].y1,'dead',30,SHRINE,2);scatter(Z[3].x0,Z[3].y0,Z[3].x1,Z[3].y1,'torii',10,SHRINE,2);
scatter(Z[4].x0,Z[4].y0,Z[4].x1,Z[4].y1,'tube',60,LAB,1);
scatter(112,58,212,118,'sakura',50,G,2);scatter(112,58,212,118,'pine',30,G,3);
scatter(250,4,314,34,'tent',60,FARM,2);scatter(250,4,314,34,'flag',50,FARM,2);
scatter(34,56,92,106,'sakura',40,G,2);for(let x=34;x<62;x+=6)D.push({x:x*T,y:91*T,k:'torii',v:0});for(let x=40;x<62;x+=5){D.push({x:x*T,y:87.6*T,k:'lantern',v:0});D.push({x:x*T,y:94*T,k:'lantern',v:0})}
for(let y=132;y<244;y+=6){D.push({x:157*T,y:y*T,k:'lantern',v:0});D.push({x:167.6*T,y:y*T,k:'lantern',v:0})}
for(let x=88;x<238;x+=6){D.push({x:x*T,y:149.6*T,k:'flag',v:x%2});D.push({x:x*T,y:154.8*T,k:'lantern',v:0})}
for(let x=62;x<264;x+=8)D.push({x:x*T,y:132.8*T,k:'lantern',v:0});
for(let i=0,t=0;i<900&&t<20000;t++){const x=(3+rng()*(W-6))*T,y=(3+rng()*(H-6))*T,tx=x/T|0,ty=y/T|0;
 if(tile(tx,ty)!==G||!okDecor(x,y))continue;
 if(ZONES.some(z=>tx>=z.x0-1&&tx<z.x1+1&&ty>=z.y0-1&&ty<z.y1+1))continue;
 if(tx>104&&tx<220&&ty>46&&ty<128)continue;if(tx>82&&tx<242&&ty>126&&ty<202)continue;
 D.push({x,y,k:rng()<.72?'pine':'sakura',v:Math.floor(rng()*3)});i++}
for(let i=0,t=0;i<1000&&t<20000;t++){const x=(3+rng()*(W-6))*T,y=(3+rng()*(H-6))*T,tt=tile(x/T|0,y/T|0);
 if(!(tt===G||tt===GRAVE||tt===SHRINE||tt===SWAMP)||!okDecor(x,y))continue;if((x/T)>82&&(x/T)<242&&(y/T)>126&&(y/T)<202)continue;D.push({x,y,k:rng()<.5?'rock':'bush',v:Math.floor(rng()*3)});i++}
D.sort((a,b)=>a.y-b.y);


/* ---- 寶箱 / 採花點 / 迷路貓 ---- */
const CHESTS=[];
function placeChest(x0,y0,x1,y1,tier,sc='w',s=WORLD){for(let t=0;t<60;t++){const x=(x0+rng()*(x1-x0))*T,y=(y0+rng()*(y1-y0))*T;if(hitsSolid(x,y,14,s))continue;if(CHESTS.some(c=>c.sc===sc&&dist(c.x,c.y,x,y)<120))continue;if(sc==='w'&&bossClear.some(b=>dist(x,y,b[0],b[1])<200))continue;if(sc==='w'&&['ROAD'].includes(tile(x/T|0,y/T|0)))continue;
 CHESTS.push({id:sc+':'+CHESTS.length,sc,x,y,tier,open:0});return}}
for(const z of ZONES)for(let i=0;i<12;i++)placeChest(z.x0+1,z.y0+1,z.x1-1,z.y1-1,z.tier);
for(let i=0;i<14;i++)placeChest(90,134,234,198,2);for(let i=0;i<6;i++)placeChest(118,58,208,116,3);for(let i=0;i<5;i++)placeChest(102,206,230,244,1);for(let i=0;i<6;i++)placeChest(4,44,100,124,2);for(let i=0;i<4;i++)placeChest(252,6,312,32,3);
const FLOWERS=[];
function placeFlower(z,n){for(let i=0,t=0;i<n&&t<400;t++){const x=(z.x0+1+rng()*(z.x1-z.x0-2))*T,y=(z.y0+1+rng()*(z.y1-z.y0-2))*T;if(hitsSolid(x,y,10)||bossClear.some(b=>dist(x,y,b[0],b[1])<200))continue;FLOWERS.push({x,y,t:0,got:0});i++}}
placeFlower(Z[0],24);placeFlower(Z[1],14);placeFlower(Z[2],12);

const CATSPOT=(()=>{for(let t=0;t<200;t++){const x=(Z[1].x0+4+rng()*(Z[1].x1-Z[1].x0-8))*T,y=(Z[1].y0+2+rng()*(Z[1].y1-Z[1].y0-4))*T;if(!hitsSolid(x,y,10))return{x,y,got:0}}return{x:40*T,y:6*T,got:0}})();

/* ================= 貼圖(像素) ================= */
const TP={[G]:['#44622f','#4a6a34','#507038','#3c5a2c'],[PATH]:['#9c8255','#a58b5c','#ae9565','#8e7549'],[ROAD]:['#a89264','#b19a6e','#baa478','#9a8458'],[STONE]:['#85827e','#8d8a86','#95928d','#7a7773'],
 [GRAVE]:['#3a3542','#413b49','#48424f','#322e3a'],[BAMBOO]:['#4f6e36','#58783a','#608042','#46632f'],[SWAMP]:['#26413a','#2c4a3f','#33534a','#1f3630'],[SHRINE]:['#544d44','#5b5348','#645c50','#4a443c'],
 [LAB]:['#2c2e37','#33353e','#3a3c46','#262831'],[FARM]:['#6a5633','#725e3a','#7a6641','#5e4c2c'],[WATER]:['#244374','#2a4a7c','#305286','#1f3a68'],
 [IFLOOR]:['#c4b472','#ccbc7a','#d4c482','#b8a868'],[IWOOD]:['#7a4e2c','#845632','#8e5e38','#6e4626'],[IWALL]:['#d6ccb4','#ddd3bb','#e4dac2','#cdc3ab']};
const TILEC={};
function mkTile(t,v){const[c,x]=mk(32,32);set(x);const p=TP[t]||TP[G],r=mulberry(t*131+v*977+5);
 for(let y=0;y<32;y+=2)for(let xx=0;xx<32;xx+=2){const q=r();RR(xx,y,2,2,p[q<.55?1:q<.75?0:q<.92?2:3])}
 if(t===G||t===BAMBOO){for(let i=0;i<7;i++){const a=Math.floor(r()*30),b=Math.floor(r()*28)+2;PP(a,b,t===G?'#6e9348':'#76a04a');PP(a,b-1,t===G?'#6e9348':'#76a04a');PP(a+1,b-2,t===G?'#84a858':'#8ab85a');}
  for(let i=0;i<3;i++){PP(Math.floor(r()*30),Math.floor(r()*30),'#33502a')}
  if(t===G&&r()<.35){const a=Math.floor(r()*28)+2,b=Math.floor(r()*28)+2;PP(a,b,['#f0e070','#f4f4ff','#f0a0c0'][Math.floor(r()*3)]);PP(a,b+1,'#4a8a3a')}
  if(t===BAMBOO&&r()<.5){for(let i=0;i<3;i++){const a=Math.floor(r()*28),b=Math.floor(r()*28);RR(a,b,3,1,'#9ab04a');RR(a+1,b+1,2,1,'#7a8a38')}}}
 else if(t===PATH||t===ROAD){for(let i=0;i<9;i++){const a=Math.floor(r()*29),b=Math.floor(r()*30);RR(a,b,2,1,t===ROAD?'#8a7448':'#7a6440');PP(a,b-1,t===ROAD?'#cdb88a':'#c4aa7a')}
  if(t===ROAD){RR(0,10,32,1,'#9a845a');RR(0,22,32,1,'#9a845a')}}
 else if(t===STONE){RR(0,0,32,1,'#6a6660');RR(0,0,1,32,'#6a6660');RR(16,0,1,16,'#6a6660');RR(0,16,32,1,'#6a6660');RR(8,16,1,16,'#6a6660');RR(24,16,1,16,'#6a6660');
  RR(1,1,15,1,'#a09d98');RR(1,17,7,1,'#a09d98');RR(17,1,15,1,'#a09d98');RR(9,17,15,1,'#a09d98');RR(25,17,7,1,'#a09d98');if(r()<.4)RR(3+Math.floor(r()*10),4+Math.floor(r()*8),4,2,'#7d7a76')}
 else if(t===GRAVE){for(let i=0;i<6;i++){const a=Math.floor(r()*28),b=Math.floor(r()*28);RR(a,b,3,2,'#4a5a3a');PP(a+1,b-1,'#5a6a46')}if(r()<.3){const a=Math.floor(r()*26),b=Math.floor(r()*28);RR(a,b,4,1,'#d8d0c0');PP(a-1,b-1,'#d8d0c0');PP(a+4,b+1,'#d8d0c0')}}
 else if(t===SWAMP){if(r()<.5){const a=4+Math.floor(r()*14),b=4+Math.floor(r()*14);ell(a+6,b+4,7,4,'#18322e');ell(a+5,b+3,5,2,'#1f4a50');PP(a+3,b+2,'#6ac0b0')}for(let i=0;i<4;i++)RR(Math.floor(r()*28),Math.floor(r()*30),3,1,'#4a7a3a')}
 else if(t===SHRINE){RR(0,0,32,1,'#3a342c');RR(0,0,1,32,'#3a342c');RR(15,0,1,32,'#3a342c');RR(0,15,32,1,'#3a342c');for(let i=0;i<5;i++)RR(Math.floor(r()*26),Math.floor(r()*28),4,2,'#4a6a3a')}
 else if(t===LAB){RR(0,0,32,1,'#1e2028');RR(0,0,1,32,'#1e2028');RR(1,1,30,1,'#454855');for(const[a,b]of[[3,3],[28,3],[3,28],[28,28]]){PP(a,b,'#6a6e7a');PP(a,b+1,'#1e2028')}if(v===1)RR(6,14,20,3,'#1a5a6a')}
 else if(t===FARM){for(let i=0;i<4;i++){RR(0,i*8+2,32,2,'#4e3c20');RR(0,i*8+1,32,1,'#826c44')}for(let i=0;i<4;i++)for(let j=0;j<4;j++){const a=j*8+3+Math.floor(r()*3);PP(a,i*8,'#7ab04a');PP(a-1,i*8-1,'#8ac45a');PP(a+1,i*8-1,'#8ac45a')}}
 else if(t===IFLOOR){RR(0,0,32,1,'#5a6a3a');RR(0,0,1,32,'#5a6a3a');for(let y=3;y<32;y+=4)RR(1,y,31,1,'#b4a460')}
 else if(t===IWOOD){for(let i=0;i<4;i++){RR(0,i*8,32,1,'#4a2e18');RR(1,i*8+1,31,1,'#9a6a40');if(r()<.6)RR(Math.floor(r()*24),i*8+4,6,1,'#6e4626');}RR(Math.floor(r()*30),0,1,8,'#4a2e18')}
 else if(t===IWALL){for(const a of[0,15,16,31])RR(a,0,1,32,'#5a3a22');RR(0,28,32,4,'#5a3a22');RR(0,28,32,1,'#8a5a34');for(let i=0;i<2;i++){RR(3+i*16,3,11,22,'#efe6c4');RR(3+i*16,3,11,1,'#fff8e0');for(let y=8;y<24;y+=7)RR(3+i*16,y,11,1,'#c8b890')}}
 return c}
for(const t of[G,PATH,ROAD,STONE,GRAVE,BAMBOO,SWAMP,SHRINE,LAB,FARM,IFLOOR,IWOOD,IWALL,WATER])TILEC[t]=[0,1,2,3].map(v=>mkTile(t,v));
// 城牆
function mkWall(top){const[c,x]=mk(32,32);set(x);const r=mulberry(top?7:9);RR(0,0,32,32,'#d8d0bc');for(let y=0;y<20;y+=2)for(let xx=0;xx<32;xx+=2)if(r()<.12)RR(xx,y,2,2,'#cdc5b0');
 RR(0,0,32,3,'#4a4a56');RR(0,3,32,1,'#6a6a78');for(let i=0;i<4;i++)RR(i*8+2,5,1,13,'#a89f88');RR(0,18,32,2,'#8a8270');
 if(top){for(let y=20;y<32;y+=6)for(let xx=0;xx<32;xx+=8){const o=(y/6|0)%2*4;RR((xx+o)%32,y,7,5,'#8f8a82');RR((xx+o)%32,y,7,1,'#a8a39a');RR((xx+o)%32+6,y,1,5,'#6a665e')}RR(0,31,32,1,'#55524c')}
 else RR(0,20,32,12,'#d8d0bc');return c}
TILEC[WALL]=[mkWall(0),mkWall(1)];
const BRIDGEC=(()=>{const[c,x]=mk(32,32);set(x);RR(0,0,32,32,'#8a5a35');for(let i=0;i<4;i++){RR(0,i*8,32,1,'#4a2e18');RR(1,i*8+1,28,1,'#a87444')}RR(0,0,4,32,'#a8352a');RR(28,0,4,32,'#a8352a');RR(0,0,1,32,'#e0584a');RR(28,0,1,32,'#e0584a');RR(3,0,1,32,'#6a1a18');return c})();
const BKEY=[];

/* ---- 建築貼圖 ---- */
function roofShape(x0,y0,w,h,col,over,inset){// trapezoid roof with kawara
 const base=col,hi=lit(col,.28),lo=drk(col,.4);
 for(let r=0;r<h;r++){const t=r/(h-1||1),ins=Math.round((1-t)*inset),xa=x0-over+ins,wd=w+over*2-ins*2;
  RR(xa,y0+r,wd,1,base);if(r%4===3){RR(xa,y0+r,wd,1,lo)}else{for(let i=((r>>2)%2)*3;i<wd;i+=6)RR(xa+i,y0+r,1,1,lo)}
  RR(xa,y0+r,2,1,hi);RR(xa+wd-2,y0+r,2,1,drk(col,.25))}
 RR(x0-over,y0+h,w+over*2,3,lo);RR(x0-over,y0+h,w+over*2,1,drk(col,.1));RR(x0-over+2,y0+h+3,w+over*2-4,2,'#0003');
 RR(x0+inset-over,y0-1,w+2*over-2*inset,2,hi);RR(x0+inset-over-2,y0-3,3,4,lo);RR(x0+w+over-inset-1,y0-3,3,4,lo)}
function mkBuilding(b){const key=b.k;
 if(key==='keep')return mkKeep(b);if(key==='stairs'){const[c,x]=mk(b.w+8,b.h+40);set(x);const bot=b.h+36;RR(0,bot-b.h-14,b.w+8,b.h+14,'#6a6660');RR(2,bot-b.h-12,b.w+4,4,'#8a8680');RR(10,bot-b.h+4,b.w-12,b.h-6,'#0a0810');for(let i=0;i<5;i++)RR(12+i*2,bot-b.h+8+i*6,b.w-16-i*4,3,'#4a4640');RR(0,bot-b.h-18,b.w+8,5,'#3a3a48');RR(b.w/2-6,bot-b.h-30,20,12,'#2a2420');RR(b.w/2-4,bot-b.h-28,16,8,'#d4a72c');finish(c,'#1b1424');return{c,ox:4,hh:b.h+40,bot}}if(key==='lab')return mkLab(b);if(key==='tower')return mkTower(b);
 const over=12,wallH=b.k==='hall'?36:b.k==='shrine'?32:30,roofH=b.k==='hall'?44:38,Wc=b.w+over*2+2,Hc=wallH+roofH+10;
 const[c,x]=mk(Wc,Hc);set(x);const ox=over+1,bot=Hc-4,wy=bot-wallH;
 const rc=b.k==='shrine'?'#3a3a48':(b.c&&b.k!=='hall'?mix(b.c,'#2a2a38',.55):'#3a3a48');
 RR(ox-2,bot-3,b.w+4,4,'#8a8680');RR(ox-2,bot-3,b.w+4,1,'#b0aca4');
 if(b.k==='shrine'){RR(ox,wy,b.w,wallH-3,'#b02a28');for(let i=0;i<=b.w;i+=Math.floor(b.w/4)){RR(ox+i-2,wy,5,wallH-3,'#8a1f1c');RR(ox+i-2,wy,1,wallH-3,'#d8463e')}RR(ox+b.w*.35,wy+8,b.w*.3,wallH-11,'#2a1a14');RR(ox,wy+3,b.w,3,'#d4a72c')}
 else{RR(ox,wy,b.w,wallH-3,b.k==='hall'?'#e0d6bc':'#e6dcc2');
  RR(ox,wy,b.w,4,'#5a3a26');RR(ox,bot-7,b.w,4,'#5a3a26');
  for(let i=0;i<=b.w;i+=16)RR(ox+i,wy,2,wallH-3,'#5a3a26');
  const nw=Math.max(1,Math.floor(b.w/54));for(let i=0;i<b.w/32;i++){const wx=ox+8+i*32;if(Math.abs(wx-(ox+b.w/2))<14)continue;if(wx+18>ox+b.w-4)continue;RR(wx,wy+9,18,12,'#5a3a26');RR(wx+1,wy+10,16,10,'#f0d890');RR(wx+8,wy+10,1,10,'#5a3a26');RR(wx+1,wy+15,16,1,'#5a3a26')}
  if(b.k==='hall')RR(ox,wy+4,b.w,3,'#a8352a')}
 const dx=ox+b.w/2-9;RR(dx-2,wy+8,22,wallH-11,'#3a2418');RR(dx,wy+10,18,wallH-13,'#8a6038');RR(dx+8,wy+10,2,wallH-13,'#3a2418');for(let y=wy+13;y<bot-4;y+=4)RR(dx,y,18,1,'#6a4828');RR(dx+4,wy+20,2,2,'#d4a72c');RR(dx+12,wy+20,2,2,'#d4a72c');
 if(b.role&&SIGN[b.role]){const nc={tea:'#3a7a4a',smith:'#4a4a5a',gem:'#6a3d9a',stable:'#8a5a2a',gear:'#6a2a6a',dojo:'#2a3a6a',office:'#7a2a2a'}[b.role];RR(dx-4,wy+3,26,8,nc);RR(dx-4,wy+3,26,1,lit(nc,.3));RR(dx-4,wy+10,26,1,drk(nc,.3));for(let i=0;i<5;i++)RR(dx-3+i*5,wy+11,4,6,mix(nc,'#fff',.1));
  x.font='bold 9px "DotGothic16","Noto Sans TC",sans-serif';x.textAlign='center';x.fillStyle='#fff6d0';x.fillText(SIGN[b.role],dx+9,wy+10);
  RR(ox+b.w-14,wy+10,2,14,'#5a3a26');ell(ox+b.w-13,wy+27,4,5,'#d83a30');RR(ox+b.w-14,wy+22,2,3,'#d4a72c')}
 roofShape(ox,wy-roofH+4,b.w,roofH,rc,over,Math.floor(b.w*.2));
 if(b.k==='shrine')RR(ox+b.w/2-4,wy-roofH-1,8,4,'#d4a72c');
 finish(c,'#1b1424',false);return{c,ox,hh:Hc,bot}}
function mkKeep(b){const[c,x]=mk(b.w+40,420);set(x);const cx=(b.w+40)/2,bot=416;
 // stone base (batter)
 for(let r=0;r<62;r++){const t=r/61,ins=Math.round((1-t)*0+ (1-t)*14),xa=20+ins*-1+14-ins+ (0),w=b.w-(1-t)*28;const xs=cx-w/2;RR(xs,bot-62+r,w,1,'#7a7670');if(r%8===7)RR(xs,bot-62+r,w,1,'#55524c');else for(let i=((r>>3)%2)*10;i<w;i+=20)RR(xs+i,bot-62+r,1,1,'#55524c');RR(xs,bot-62+r,3,1,'#a29e96')}
 RR(cx-20,bot-36,40,36,'#1a1620');RR(cx-22,bot-38,44,3,'#4a4a56');
 let y=bot-62,w=b.w-70;
 for(let i=0;i<4;i++){const wh=46-i*4,rh=40-i*4;RR(cx-w/2,y-wh,w,wh,'#ece6d2');RR(cx-w/2,y-wh,w,3,'#5a3a26');RR(cx-w/2,y-4,w,4,'#5a3a26');for(let k=0;k<=w;k+=18)RR(cx-w/2+k,y-wh,2,wh,'#5a3a26');
  const n=Math.max(2,Math.floor(w/56));for(let j=0;j<n;j++){const wx=cx-w/2+(j+.5)*w/n-7;RR(wx,y-wh+12,14,16,'#2a2630');RR(wx+1,y-wh+13,12,14,'#f0d890');RR(wx+6,y-wh+13,2,14,'#2a2630')}
  y-=wh;roofShape(cx-w/2,y-rh+6,w,rh,'#3f7a68',14,Math.floor(w*.22));y-=rh-6;w=Math.round(w*.72)}
 RR(cx-3,y-30,6,32,'#3a2a2a');ell(cx-14,y-14,6,10,'#d4a72c');ell(cx+14,y-14,6,10,'#d4a72c');RR(cx-16,y-24,5,6,'#ffd34d');RR(cx+11,y-24,5,6,'#ffd34d');
 finish(c,'#1b1424',false);return{c,ox:20,hh:420,bot:416}}
function mkTower(b){const[c,x]=mk(b.w+24,150);set(x);const cx=(b.w+24)/2,bot=146;
 for(let r=0;r<48;r++){const t=r/47,w=b.w+(1-t)*0-(1-t)*0+4-(1-t)*-8;RR(cx-w/2,bot-48+r,w,1,'#7a7670');if(r%8===7)RR(cx-w/2,bot-48+r,w,1,'#55524c');RR(cx-w/2,bot-48+r,2,1,'#a29e96')}
 RR(cx-b.w/2+4,bot-86,b.w-8,40,'#ece6d2');RR(cx-b.w/2+4,bot-86,b.w-8,3,'#5a3a26');RR(cx-b.w/2+4,bot-50,b.w-8,4,'#5a3a26');RR(cx-5,bot-76,10,16,'#2a2630');RR(cx-4,bot-75,8,14,'#f0d890');
 roofShape(cx-b.w/2+4,bot-124,b.w-8,40,'#3f7a68',12,Math.floor(b.w*.18));finish(c,'#1b1424',false);return{c,ox:12,hh:150,bot:146}}
function mkLab(b){const over=6,Hc=140,[c,x]=mk(b.w+over*2,Hc);set(x);const bot=Hc-4;
 RR(over,bot-70,b.w,70,'#30333c');RR(over,bot-70,b.w,3,'#4a4e5a');RR(over-4,bot-82,b.w+8,14,'#3d414d');RR(over-4,bot-82,b.w+8,2,'#5a5e6c');for(let i=0;i<b.w;i+=12)RR(over+i,bot-68,1,66,'#262831');
 for(let i=0;i<5;i++){RR(over+14+i*58,bot-52,30,36,'#14161c');RR(over+16+i*58,bot-50,26,32,'#2a8a9a');RR(over+16+i*58,bot-50,26,2,'#6ae0f0')}
 RR(over+b.w/2-12,bot-34,24,34,'#14161c');RR(over+b.w/2-10,bot-32,20,32,'#3a3e4a');RR(over+b.w-40,bot-118,14,40,'#555a66');RR(over+22,bot-100,10,28,'#555a66');RR(over+b.w-42,bot-122,18,5,'#7a7e8a');
 for(let i=0;i<8;i++)RR(over+8+i*40,bot-66,12,2,'#d83a3a');finish(c,'#10121a',false);return{c,ox:over,hh:Hc,bot}}
const BSPR=new Map();
function bspr(b){if(!BSPR.has(b.id))BSPR.set(b.id,mkBuilding(b));return BSPR.get(b.id)}

/* ---- 裝飾貼圖 ---- */
const DEC={};
function dspr(k,v){const key=k+v;if(DEC[key])return DEC[key];const o=mkDec(k,v);DEC[key]=o;return o}
function mkDec(k,v){const r=mulberry(v*77+k.length*13);let W_=44,H_=56,ax=22,ay=52;const[c,x]=mk(64,80);set(x);ax=32;ay=74;
 const shadow=(rx)=>{x.globalAlpha=.28;ell(ax,ay,rx,3,'#000');x.globalAlpha=1};
 switch(k){
 case 'pine':{shadow(13);RR(ax-3,ay-18,6,18,'#5a3a26');RR(ax-3,ay-18,2,18,'#7a5236');const L=3+(v%2);for(let i=0;i<L;i++){const bw=18-i*3,top=ay-22-i*13,hh=15;for(let rr=0;rr<hh;rr++){const w=Math.round(2+rr*(bw/hh)*1);RR(ax-w,top+rr,w*2,1,i%2?'#2f5a34':'#386a3a');RR(ax-w,top+rr,Math.max(1,w/3),1,'#5a8a48');RR(ax+w-Math.max(1,w/3),top+rr,Math.max(1,w/3),1,'#1f4224');if(rr%4===3)RR(ax-w+1,top+rr,w*2-2,1,'#1f4224')}}break}
 case 'sakura':{shadow(15);RR(ax-3,ay-26,6,26,'#4a3326');RR(ax-3,ay-26,2,26,'#6a4a36');ln(ax,ay-20,ax-12,ay-30,'#4a3326',3);ln(ax,ay-22,ax+12,ay-32,'#4a3326',3);
  for(const[a,b,rr]of[[0,-42,15],[-13,-34,11],[13,-35,11],[0,-30,12],[-6,-50,9],[8,-48,8]])sell(ax+a,ay+b,rr,rr-1,v?'#f0b0c8':'#e8a0b8');for(let i=0;i<22;i++)PP(ax-20+Math.floor(r()*40),ay-60+Math.floor(r()*36),r()<.5?'#fff0f4':'#d07090');break}
 case 'grave':{shadow(9);const s=[0,3,6][v%3];sh(ax-7,ay-20+s*.3,14,20-s*.3,'#8f8c98');ell(ax,ay-20+s*.3,7,5,'#8f8c98');RR(ax-1,ay-17,2,10,'#4a4654');RR(ax-4,ay-13,8,2,'#4a4654');if(v)RR(ax-7,ay-4,14,3,'#5a7a48');RR(ax-9,ay-1,18,2,'#2a2630');break}
 case 'dead':{shadow(8);ln(ax,ay,ax,ay-38,'#2c2420',5);ln(ax,ay-24,ax-14,ay-42,'#2c2420',3);ln(ax,ay-30,ax+13,ay-48,'#2c2420',3);ln(ax+13,ay-48,ax+18,ay-46,'#2c2420',2);ln(ax-14,ay-42,ax-19,ay-46,'#2c2420',2);RR(ax-2,ay-38,1,36,'#4a3a32');break}
 case 'bamboo':{shadow(5);const h=56+v*10;for(let i=0;i<h;i++){RR(ax-2,ay-i,4,1,'#4f8a3c');RR(ax-2,ay-i,1,1,'#7ab85a');RR(ax+1,ay-i,1,1,'#2f5a28');if(i%14===13)RR(ax-3,ay-i,6,1,'#2a4a24')}
  for(const[a,b,s]of[[1,0,1],[-1,10,-1],[1,22,1]]){ln(ax,ay-h+b+4,ax+s*12,ay-h+b+10,'#5aa04a',2);ln(ax,ay-h+b+4,ax+s*10,ay-h+b,'#78c060',2)}break}
 case 'reed':{shadow(6);for(let i=-1;i<=1;i++){ln(ax+i*4,ay,ax+i*5,ay-26-v*8,'#6b7a3a',2)}RR(ax-1,ay-34-v*8,4,10,'#5a3d28');break}
 case 'lantern':{shadow(8);sh(ax-5,ay-5,10,5,'#8a8782');RR(ax-2,ay-16,4,11,'#8a8782');sh(ax-6,ay-24,12,8,'#9a9792');RR(ax-4,ay-22,8,5,'#2a2420');RR(ax-9,ay-28,18,4,'#6a6762');RR(ax-5,ay-32,10,4,'#7a7772');RR(ax-2,ay-35,4,3,'#8a8782');break}
 case 'torii':{shadow(26);const col=v?'#a02a24':'#8a2420';RR(ax-24,ay-60,7,60,col);RR(ax+17,ay-60,7,60,col);RR(ax-24,ay-60,2,60,lit(col,.3));RR(ax+17,ay-60,2,60,lit(col,.3));RR(ax-30,ay-66,60,7,'#1a1418');RR(ax-34,ay-72,68,5,'#1a1418');RR(ax-28,ay-50,56,5,col);RR(ax-3,ay-60,6,10,'#d4a72c');break}
 case 'tube':{const p=SPR.prop('tube');x.drawImage(p.c,ax-22,ay-40);break}
 case 'tent':{shadow(22);const col=v?'#d8d0c0':'#c8b898';for(let i=0;i<30;i++){const w=Math.round(4+i*.75);RR(ax-w,ay-34+i,w*2,1,i%6===0?drk(col,.2):col)}RR(ax-2,ay-14,5,14,'#2a2420');RR(ax-24,ay-4,48,2,drk(col,.3));RR(ax-1,ay-40,2,8,'#5a3a26');RR(ax,ay-42,8,4,v?'#b3282d':'#1a1a2a');break}
 case 'flag':{shadow(5);RR(ax-1,ay-58,2,58,'#3a2a1a');RR(ax+1,ay-56,10,30,v?'#1a1a2a':'#b3282d');RR(ax+1,ay-56,10,2,'#e8c050');RR(ax+3,ay-50,6,6,'#e8c050');RR(ax+1,ay-28,10,2,drk(v?'#1a1a2a':'#b3282d',.3));break}
 case 'rock':{shadow(9);const s=[7,9,6][v%3];sell(ax,ay-s*.6,s,s*.7,'#8a8782');RR(ax-s+2,ay-3,3,2,'#5a7a48');break}
 case 'bush':{shadow(11);for(const[a,b,rr]of[[-6,-6,6],[5,-6,7],[0,-10,6]])sell(ax+a,ay+b,rr,rr-1,v?'#3f7a44':'#4a8a48');for(let i=0;i<5;i++)PP(ax-8+Math.floor(r()*16),ay-14+Math.floor(r()*10),'#d86a8a');break}
 }
 finish(c,'#1b1424',false);return{c,ax,ay}}

/* ---- 房屋室內 ---- */
const INT={};
const LORE=['日記:「今天又有三輛黑車駛向後山。車上的人,沒有一個是自願的。」','告示:「勞役徵召令——凡十五至五十歲男丁,須赴御藥園服役。違者以通妖論處。」','舊書:「不老之藥,需以百人之魂為引。」……後面的字被人用墨塗掉了。','家書:「阿爹,我在藥園很好,有飯吃。別來找我。」(字跡顫抖,像在被人看著寫)','帳簿:「甲三百二十一,耗。甲三百二十二,耗。甲三百二十三,成。」','神籤:「大凶。凡事小心,莫信身邊的燈。」','孩子的塗鴉:一個大大的骷髏,旁邊歪歪扭扭寫著「別怕,爸爸去打它了」。','傳單:「無緣塚之歌,誰會唱?找『歌者』。」'];
const RES=[['老婆婆','今天的柴火夠燒一整夜了。','最近總夢見一首歌……是從塚那邊傳來的。','我兒子去藥園,說三個月就回來,已經兩年了。'],['少年','我長大要當武士!','我偷偷去過城牆邊,看見有人在埋東西。','噓,別告訴我娘我跑出去了。'],['學者','此地妖氣的來源,絕非自然。','我在研究結界的符文,可它們全是反著寫的。','書中記載鵺之傳說,與近日怪事何其相似。'],['寡婦','家裡只剩我一個人了。','官差說他是「自願」去的。','這茶,是丈夫最愛的味道。'],['行腳商','我走過許多國,浪華的氣味最怪。','藥味。到處都是藥味。','我賣的護身符,今年賣得特別好。'],['浪人','借個地方躲雨,別介意。','朝廷的刀,和山賊的刀,有時候是同一把。','你的刀不錯。別拿它對著不該砍的人。']];
function buildUG(b){if(INT.ug)return INT.ug;const w=40,h=30,s={id:'ug',W:w,H:h,tm:new Uint8Array(w*h),B:[],props:[],ints:[],type:'ug',bi:b?b.id:0,npcs:[],name:'大阪城地下・密室'};
 fill(0,0,w,h,LAB,s);fill(0,0,w,2,IWALL,s);fill(0,0,1,h,IWALL,s);fill(w-1,0,w,h,IWALL,s);fill(0,h-1,w,h,IWALL,s);const cxT=w>>1;s.tm[(h-1)*w+cxT]=IDOOR;
 const PL=[[7,7],[15,7],[24,7],[32,7],[7,19],[15,19],[24,19],[32,19]];for(const[px,py]of PL)s.B.push({x:px*T,y:py*T+8,w:T,h:T-8,ch:T-8});
 s.exit={x:cxT*T+16,y:(h-1)*T+16};s.spawn={x:cxT*T+16,y:(h-3)*T};
 const[c,x]=mk(w*T,h*T);set(x);for(let ty=0;ty<h;ty++)for(let tx=0;tx<w;tx++){const t=s.tm[ty*w+tx];if(t===IDOOR){x.drawImage(TILEC[LAB][0],tx*T,ty*T);for(let i=0;i<4;i++)RR(tx*T+2,ty*T+4+i*7,28,4,i%2?'#4a4640':'#6a6660')}else x.drawImage(TILEC[t][(tx*7+ty*3)%4],tx*T,ty*T)}
 for(const[px,py]of PL){RR(px*T+2,py*T-34,28,66,'#4a4654');RR(px*T+2,py*T-34,6,66,'#6a6674');RR(px*T,py*T-40,32,8,'#2a2632');RR(px*T,py*T+26,32,6,'#2a2632')}
 for(let i=0;i<14;i++){const a=4+((i*37)%32),bb=4+((i*53)%24);RR(a*T+8,bb*T+12,10,3,'#5a1a1a')}
 RR(0,2*T-3,w*T,3,'#0008');s.bg=c;INT.ug=s;return s}
function buildInterior(b){if(b.k==='stairs')return buildUG(b);const id=b.k==='keep'?'ten':b.k==='dg'?'dg':'i'+b.id;if(INT[id])return INT[id];
 const r=mulberry(b.id*977+13),type=b.role||'home',[w,h]={home:[11,8],tea:[12,9],gem:[13,9],smith:[13,9],stable:[15,9],gear:[13,9],dojo:[14,10],office:[12,9],tenshu:[17,13],dungeon:[19,13]}[type];
 const s={id,W:w,H:h,tm:new Uint8Array(w*h),B:[],props:[],ints:[],type,bi:b.id,npcs:[],name:{home:'民宅',tea:'茶屋「鶴屋」',gem:'寶玉屋',smith:'鍛冶屋',stable:'坐騎・靈獸屋',dojo:'道場',office:'町奉行所',tenshu:'天守閣・最上層',dungeon:'副本'}[type]};
 const shop=['gem','smith','stable','gear','tenshu','dungeon'].includes(type),fl=shop?IWOOD:IFLOOR;fill(0,0,w,h,fl,s);fill(0,0,w,2,IWALL,s);fill(0,0,1,h,IWALL,s);fill(w-1,0,w,h,IWALL,s);
 const cxT=w>>1;s.tm[(h-1)*w+cxT]=IDOOR;
 const put=(k,tx,ty,solid=true)=>{const x=tx*T+16,y=(ty+1)*T-2;s.props.push({k,x,y});if(solid)s.B.push({x:x-15,y:y-11,w:30,h:11})};
 const npc=(o,tx,ty)=>{s.npcs.push({...o,tx,ty})};
 if(type==='dungeon'){for(const[a,c]of[[3,3],[w-4,3],[3,h-4],[w-4,h-4],[cxT,3]])put('lamp',a,c);put('banner',5,2);put('banner',w-6,2);put('jar',2,5);put('jar',w-3,5)}
 else if(type==='tenshu'){put('banner',3,2);put('banner',w-4,2);put('banner',cxT,2);put('weaponrack',6,2);put('weaponrack',w-7,2);put('altar',cxT-2,2);put('altar',cxT+2,2);for(const[a,c]of[[3,5],[w-4,5],[3,9],[w-4,9]])put('jar',a,c);put('lamp',1,3);put('lamp',w-2,3);put('lamp',1,h-3);put('lamp',w-2,h-3)}
 else if(type==='home'){const L=r()<.5;put('tansu',2,2);put('shelf',3,2);if(L)put('hearth',w-4,2);else put('altar',w-4,2);put('jar',5,2);put('futon',w-3,5,false);put('kotatsu',cxT-1,5);put('plant',w-2,h-3);if(r()<.6)put('lamp',1,h-3);
  const res=pick(RES,r);npc({id:'res'+b.id,name:res[0]+(['','甲','乙'][b.id%3]),role:'住戶',lines:res.slice(1),look:{robe:['#7a6a52','#6a5a3a','#8a6a5a','#5a6a6a'][b.id%4],hat:['bald','topknot','kasa','ornament'][b.id%4],female:b.id%2===0,pat:['stripe','dots','check',null][b.id%4],robe2:'#e8d8c0'},wander:1},cxT+1,4);
  s.ints.push({k:'note',x:(w-2)*T+16,y:4*T,text:LORE[b.id%LORE.length]});s.props.push({k:'note',x:(w-2)*T+16,y:5*T-2});
  if(r()<.5)CHESTS.push({id:id+':c',sc:id,x:(w-2)*T+16,y:(h-2)*T+8,tier:1+(b.id%3),open:0})}
 else{
  for(let i=3;i<w-3;i++)put('desk',i,4);
  if(type==='gem'){for(let i=2;i<w-2;i+=2)put('shelf',i,2);put('jar',1,3);put('jar',w-2,3);put('lamp',1,h-3);put('plant',w-2,h-3);npc({id:'takeko',name:'玉屋のお竹',role:'寶玉商',look:{robe:'#6a3d9a',hat:'ornament',female:true,pat:'dots',robe2:'#e8d0ff'},shop:'gem',main:1},cxT,3)}
  else if(type==='smith'){put('forge',2,2);put('anvil',w-4,2);put('weaponrack',4,2);put('weaponrack',w-6,2);put('crate',w-2,3);put('lamp',1,h-3);npc({id:'kunimitsu',name:'國光',role:'鍛冶師',look:{robe:'#5a4030',hat:'headband',pat:'check',robe2:'#8a6a4a'},shop:'smith',main:1},cxT,3)}
  else if(type==='gear'){put('banner',2,2);put('banner',w-3,2);put('crate',1,3);put('crate',w-2,3);put('plant',w-2,h-3);put('lamp',1,h-3);put('weaponrack',5,2);put('weaponrack',w-7,2);npc({id:'gensai',name:'装束師・玄齋',role:'裝備商',look:{robe:'#4a2a5a',hat:'headband',pat:'check',robe2:'#a58ac0'},shop:'gear',main:1},cxT,3)}
  else if(type==='stable'){for(let i=2;i<w-2;i+=3)put('hay',i,2,false);put('crate',1,3);put('banner',w-3,2);put('plant',w-2,h-3);put('lamp',1,h-3);npc({id:'gonzo',name:'馬喰の源三',role:'坐騎・寵物商',look:{robe:'#6a5a3a',hat:'headband',pat:'stripe',robe2:'#c8b27a'},shop:'stable',main:1},cxT,3);s.stalls=true}
  else if(type==='tea'){put('kotatsu',2,6);put('kotatsu',w-4,6);put('stall',cxT-2,2,false);put('plant',1,h-3);put('lamp',w-2,h-3);npc({id:'chaya',name:'茶屋の主人',role:'茶屋',look:{robe:'#3a7a4a',hat:'headband',pat:'stripe',robe2:'#d8f0d0'},heal:1},cxT,3)}
  else if(type==='dojo'){put('weaponrack',3,2);put('weaponrack',w-5,2);put('banner',cxT,2);npc({id:'dojoman',name:'師範代',role:'道場',look:{robe:'#3a4a3a',hat:'topknot',pat:'check',robe2:'#8a9a7a'}},cxT,3);npc({id:'trainee1',name:'門下生',role:'弟子',look:{robe:'#d8d0c0',hat:'topknot',robe2:'#4a5a8a'},wander:1},4,6);npc({id:'trainee2',name:'門下生',role:'弟子',look:{robe:'#d8d0c0',hat:'topknot',robe2:'#4a5a8a'},wander:1},w-5,7);s.ints.push({k:'note',x:2*T+16,y:4*T,text:'道場訓:「刀為守護,非為服從。」——創派師範'});s.props.push({k:'note',x:2*T+16,y:5*T-2})}
  else if(type==='office'){put('banner',3,2);put('banner',w-4,2);put('shelf',cxT,2);put('crate',1,3);npc({id:'clerk',name:'奉行所書記',role:'書記',look:{robe:'#4a3a2a',hat:'eboshi',pat:'stripe',robe2:'#c8b898'}},cxT,3);s.ints.push({k:'note',x:(w-2)*T+16,y:5*T,text:'公告:「近日城西無緣塚異狀,居民不得靠近。違者以妨礙御用論。」(紙角被血跡暈開)'});s.props.push({k:'note',x:(w-2)*T+16,y:6*T-2})}
  if(r()<.7)CHESTS.push({id:id+':c',sc:id,x:(w-2)*T+16,y:(h-2)*T+8,tier:2+(b.id%3),open:0})}
 s.exit={x:cxT*T+16,y:(h-1)*T+16};s.spawn={x:cxT*T+16,y:(h-2)*T+8};
 // 預渲染背景
 const[c,x]=mk(w*T,h*T);set(x);for(let ty=0;ty<h;ty++)for(let tx=0;tx<w;tx++){const t=s.tm[ty*w+tx];if(t===IDOOR){x.drawImage(TILEC[fl][0],tx*T,ty*T);RR(tx*T,ty*T,32,6,'#3a2214');RR(tx*T+2,ty*T+8,28,2,'#d4a72c');RR(tx*T,ty*T+16,32,16,'#0004')}else x.drawImage(TILEC[t][(tx*7+ty*3)%4],tx*T,ty*T)}
 RR(0,2*T-3,w*T,3,'#0005');RR(0,0,w*T,2*T,'#0000');s.bg=c;INT[id]=s;return s}
