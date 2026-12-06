/* ================= 音效引擎(Web Audio 程序合成) ================= */
const AU=(()=>{
 let COMP=null,C=null,M=null,REV=null,WET=null,NB=null,on=true,vol=.75,voices=0;const last={};
 try{const s=localStorage.getItem('naniwa_sfx');if(s){const o=JSON.parse(s);on=o.on!==false;vol=o.vol!=null?o.vol:.75}}catch(e){}
 function init(){if(C)return C;try{C=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return null}
  const comp=C.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=12;comp.ratio.value=4;comp.attack.value=.003;comp.release.value=.18;comp.connect(C.destination);COMP=comp;
  M=C.createGain();M.gain.value=on?vol:0;M.connect(comp);
  // 程序生成殘響
  REV=C.createConvolver();const len=C.sampleRate*2.4,ir=C.createBuffer(2,len,C.sampleRate);
  for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++){const t=i/len;d[i]=(Math.random()*2-1)*Math.pow(1-t,3.2)*(i<C.sampleRate*.012?.25:1)}}
  REV.buffer=ir;WET=C.createGain();WET.gain.value=.32;REV.connect(WET);WET.connect(M);
  NB=C.createBuffer(1,C.sampleRate*2,C.sampleRate);const nd=NB.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  return C}
 const unlock=()=>{const c=init();if(c&&c.state==='suspended')c.resume()};
 addEventListener('pointerdown',unlock,{passive:true});addEventListener('keydown',unlock);
 // ---- 基本積木 ----
 function out(pan,rv){const g=C.createGain();let n=g;if(C.createStereoPanner){const p=C.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan||0));g.connect(p);n=p}n.connect(M);if(rv){const s=C.createGain();s.gain.value=rv;g.connect(s);s.connect(REV)}return g}
 function env(g,t,a,peak,dur,curve){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,peak),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dur)}
 function tone(dst,type,f0,f1,t,a,peak,dur,det){const o=C.createOscillator(),g=C.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1&&f1!==f0)o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+a+dur);if(det)o.detune.value=det;env(g,t,a,peak,dur);o.connect(g);g.connect(dst);o.start(t);o.stop(t+a+dur+.05)}
 function noise(dst,ft,f0,f1,q,t,a,peak,dur,rate){const s=C.createBufferSource();s.buffer=NB;s.loop=true;s.playbackRate.value=rate||1;const f=C.createBiquadFilter();f.type=ft;f.frequency.setValueAtTime(f0,t);if(f1&&f1!==f0)f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+a+dur);f.Q.value=q||1;const g=C.createGain();env(g,t,a,peak,dur);s.connect(f);f.connect(g);g.connect(dst);s.start(t,Math.random()*1.5);s.stop(t+a+dur+.05)}
 function bell(dst,f,t,peak,dur){const P=[[1,1],[2.01,.5],[3.03,.28],[4.2,.16],[5.4,.08]];for(const[m,a]of P)tone(dst,'sine',f*m,0,t,.002,peak*a,dur/(m*.6+.4))}
 const R=(a,b)=>a+Math.random()*(b-a);
 // ---- 音色庫 ----
 const LIB={
  step(g,t,p){noise(g,'bandpass',p===2?900:420,p===2?500:260,1.2,t,.002,.5,.05)},
  door(g,t){noise(g,'bandpass',700,260,2,t,.01,.6,.22);tone(g,'triangle',180,120,t+.16,.002,.5,.09)},
  taikoS(g,t){tone(g,'sine',130,46,t,.002,1,.4);noise(g,'lowpass',900,200,1,t,.001,.6,.1)},
  slash(d,t,p){const k=p||1;noise(d,'bandpass',1100*k,4200*k,1.4,t,.012,.55,.16);noise(d,'highpass',5000,7000,.7,t+.01,.005,.12,.07);tone(d,'sine',2900*k,2600*k,t+.02,.002,.06,.22);tone(d,'sine',4350*k,4100*k,t+.02,.002,.035,.18)},
  heavy(d,t,p){const k=p||1;noise(d,'bandpass',500*k,2600*k,1.1,t,.02,.7,.26);tone(d,'sine',110,48,t+.03,.005,.5,.22);noise(d,'highpass',3500,6000,.7,t+.05,.005,.15,.12);tone(d,'triangle',1900*k,1700*k,t+.04,.002,.06,.4)},
  hit(d,t,p){tone(d,'sine',160*(p||1),52,t,.002,.7,.13);noise(d,'bandpass',1800,900,1.6,t,.001,.5,.05);noise(d,'lowpass',900,300,.8,t,.002,.35,.09)},
  crit(d,t){LIB.hit(d,t,1.2);tone(d,'triangle',1760,1720,t+.01,.002,.12,.35);tone(d,'triangle',2637,2600,t+.03,.002,.08,.4);noise(d,'highpass',6000,8000,.7,t,.002,.2,.06)},
  blood(d,t){// 濕潤噴濺 + 滴落
   noise(d,'lowpass',1400,300,1.2,t,.004,.55,.18);for(let i=0;i<5;i++){const tt=t+R(0,.09);noise(d,'bandpass',R(280,750),R(200,500),R(5,9),tt,.003,R(.25,.45),R(.04,.08))}
   tone(d,'sine',240,85,t,.004,.35,.16);for(let i=0;i<4;i++){const tt=t+R(.08,.32),f=R(900,1700);tone(d,'sine',f,f*.55,tt,.002,R(.05,.1),.06)}},
  bloodBig(d,t){LIB.blood(d,t);LIB.blood(d,t+.05);noise(d,'lowpass',600,120,.9,t,.01,.8,.5);tone(d,'sine',95,32,t,.006,.75,.55);for(let i=0;i<7;i++){const tt=t+R(.15,.6),f=R(700,1500);tone(d,'sine',f,f*.5,tt,.002,R(.04,.09),.07)}},
  shine(d,t){const base=R(1046,1175),arp=[1,1.26,1.5,2];arp.forEach((m,i)=>bell(d,base*m,t+i*.045,.16,1.6));for(let i=0;i<8;i++){const tt=t+R(0,.6),f=R(4200,7800);tone(d,'sine',f,f*1.02,tt,.002,R(.02,.05),R(.08,.2))}noise(d,'highpass',7000,9000,.5,t,.02,.05,.5)},
  holy(d,t){noise(d,'bandpass',300,5000,.9,t,.25,.35,.35);tone(d,'sine',70,40,t+.28,.01,.8,.9);noise(d,'lowpass',500,90,.8,t+.28,.01,.7,.9);LIB.shine(d,t+.27);bell(d,523,t+.3,.22,2.4);bell(d,784,t+.32,.16,2.2)},
  thunder(d,t){for(let i=0;i<7;i++){const tt=t+i*R(.012,.03);noise(d,'highpass',R(1200,2600),900,.8,tt,.001,R(.4,.7),.03)}noise(d,'lowpass',260,60,.7,t+.05,.03,.75,1.3);tone(d,'sawtooth',62,35,t+.05,.02,.12,.9)},
  fire(d,t){noise(d,'bandpass',500,1600,.9,t,.05,.5,.45);for(let i=0;i<10;i++){const tt=t+R(0,.45);noise(d,'highpass',R(3000,6000),3000,1,tt,.001,R(.15,.35),.015)}tone(d,'sine',120,60,t,.02,.3,.35)},
  ice(d,t){for(let i=0;i<6;i++){const tt=t+R(0,.12),f=R(2400,5200);tone(d,'sine',f,f*R(.98,1.03),tt,.001,R(.07,.13),R(.25,.7))}noise(d,'highpass',6000,9000,.6,t,.003,.18,.12);tone(d,'triangle',1320,1300,t,.002,.06,.5)},
  boom(d,t){noise(d,'lowpass',900,70,.7,t,.004,.9,.9);tone(d,'sine',85,28,t,.004,.95,.8);noise(d,'bandpass',2200,400,.9,t,.001,.4,.12)},
  wind(d,t){const s=C.createBufferSource();s.buffer=NB;s.loop=true;const f=C.createBiquadFilter();f.type='bandpass';f.Q.value=2.2;f.frequency.setValueAtTime(400,t);f.frequency.exponentialRampToValueAtTime(2400,t+.3);f.frequency.exponentialRampToValueAtTime(600,t+.7);const g=C.createGain();env(g,t,.12,.55,.6);s.connect(f);f.connect(g);g.connect(d);s.start(t);s.stop(t+.8)},
  magic(d,t){[261.6,329.6,392,523.3].forEach((f,i)=>{tone(d,'sawtooth',f,f,t+i*.03,.08,.05,1.1,R(-8,8));tone(d,'sine',f*2,f*2,t+i*.03,.05,.06,1.2)});for(let i=0;i<10;i++){const tt=t+R(.1,.9),f=R(3000,6500);tone(d,'sine',f,f,tt,.002,.04,.18)}noise(d,'bandpass',800,3000,.8,t,.3,.18,.7)},
  dash(d,t){noise(d,'bandpass',700,2600,1.2,t,.02,.4,.18)},
  roar(d,t){const o=C.createOscillator(),ws=C.createWaveShaper(),cv=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;cv[i]=Math.tanh(x*3.5)}ws.curve=cv;const f=C.createBiquadFilter();f.type='bandpass';f.Q.value=3;f.frequency.setValueAtTime(500,t);f.frequency.linearRampToValueAtTime(900,t+.4);f.frequency.linearRampToValueAtTime(380,t+1.3);const g=C.createGain();env(g,t,.12,.6,1.2);o.type='sawtooth';o.frequency.setValueAtTime(95,t);o.frequency.linearRampToValueAtTime(130,t+.35);o.frequency.exponentialRampToValueAtTime(55,t+1.3);o.connect(ws);ws.connect(f);f.connect(g);g.connect(d);o.start(t);o.stop(t+1.4);noise(d,'lowpass',700,200,1,t,.1,.45,1.1);tone(d,'sine',60,35,t+.05,.05,.5,1.1)},
  flap(d,t){noise(d,'lowpass',500,180,1,t,.01,.35,.12)},
  coin(d,t){tone(d,'square',1318,1318,t,.002,.06,.07);tone(d,'square',1760,1760,t+.07,.002,.06,.16);tone(d,'sine',3520,3520,t+.07,.002,.04,.25)},
  level(d,t){[523.3,659.3,784,1046.5].forEach((f,i)=>bell(d,f,t+i*.09,.22,1.4));LIB.shine(d,t+.36)},
  hurt(d,t){tone(d,'sine',180,70,t,.003,.5,.16);noise(d,'lowpass',1200,300,.9,t,.002,.35,.12)},
  click(d,t){tone(d,'triangle',1800,1700,t,.001,.08,.04)},
  pop(d,t){tone(d,'sine',600,180,t,.002,.25,.1);noise(d,'bandpass',1200,500,2,t,.001,.2,.06)},
  howl(d,t){tone(d,'sawtooth',420,620,t,.15,.12,.9);tone(d,'sine',420,620,t,.15,.18,.9)},
  chime(d,t){[1568,2093,2637].forEach((f,i)=>bell(d,f,t+i*.06,.12,1.1))},
  fanfare(d,t){[523.3,659.3,784,1046.5,1318.5].forEach((f,i)=>{bell(d,f,t+i*.1,.25,1.8);tone(d,'sawtooth',f/2,f/2,t+i*.1,.02,.04,.5)});LIB.holy(d,t+.4)}};
 // 每種音效的最短間隔 / 殘響量 / 音量
 const CFG={step:[.2,.05,.22],door:[.3,.2,.6],taikoS:[.18,.35,.8],slash:[.035,.12,.8],heavy:[.06,.2,.9],hit:[.04,.06,.7],crit:[.05,.15,.8],blood:[.06,.18,.85],bloodBig:[.15,.3,1],shine:[.09,.5,.7],holy:[.3,.55,1],thunder:[.12,.4,.9],fire:[.1,.25,.8],ice:[.08,.45,.75],boom:[.1,.3,.95],wind:[.15,.3,.8],magic:[.2,.5,.8],dash:[.1,.1,.6],roar:[.6,.4,1],flap:[.14,.05,.5],coin:[.06,.15,.5],level:[.5,.5,.9],hurt:[.12,.08,.8],click:[.03,0,.4],pop:[.05,.08,.5],howl:[.5,.4,.8],chime:[.3,.5,.7],fanfare:[1,.6,1]};
 function play(n,o){if(!on)return;const c=init();if(!c||c.state!=='running'||!LIB[n])return;const cf=CFG[n]||[.05,.2,.8],now=c.currentTime;
  if(now-(last[n]||-9)<cf[0])return;if(voices>40&&cf[2]<.9)return;last[n]=now;voices++;setTimeout(()=>voices--,900);
  const g=out(o&&o.pan,cf[1]);g.gain.value=cf[2]*(o&&o.vol!=null?o.vol:1);try{LIB[n](g,now+.005,o&&o.pitch)}catch(e){}}
 // ================= BGM(程序作曲:箏・尺八・三味線・太鼓) =================
 let MG=null,mOn=true,mVol=.34,cur=null,want=null,TG=null,seqT=0,stepI=0,timer=null,loopN=0;
 try{const s=localStorage.getItem('naniwa_bgm');if(s){const o=JSON.parse(s);mOn=o.on!==false}}catch(e){}
 const NN={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
 const hz=n=>{if(!n||n==='-')return 0;const m=/^([A-G])([#b]?)(\d)$/.exec(n);if(!m)return 0;const k=NN[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(+m[3]+1)*12;return 440*Math.pow(2,(k-69)/12)};
 const P=s=>s.trim().split(/\s+/).map(hz);
 const L=s=>s.trim().split(/\s+/).map(tk=>{if(tk==='-')return null;const[a,b]=tk.split(':');return[hz(a),+b||1]});
 function mOut(rv){const g=C.createGain();g.connect(TG);if(rv){const s=C.createGain();s.gain.value=rv;g.connect(s);s.connect(REV)}return g}
 // Karplus-Strong 撥弦(真實弦樂質感,無電子振盪器)
 const KS={};function ksBuf(f,kind){const N=Math.max(8,Math.round(C.sampleRate/f)),key=kind+N;if(KS[key])return KS[key];const dur=kind==='h'?3.4:kind==='k'?2.2:.7,len=C.sampleRate*dur|0,buf=C.createBuffer(1,len,C.sampleRate),d=buf.getChannelData(0);
  let prev=0;const br=kind==='h'?.22:kind==='k'?.55:.85;for(let i=0;i<N;i++){const w=Math.random()*2-1;prev=prev+(w-prev)*br;d[i]=prev*(kind==='k'?(i<N*.5?1:.6):1)}
  const dec=kind==='h'?Math.pow(.001,1/(f*3.2)):kind==='k'?Math.pow(.001,1/(f*1.9)):Math.pow(.001,1/(f*.42)),bl=kind==='k'?.5:.42;
  for(let i=N;i<len;i++)d[i]=dec*(bl*d[i-N]+(1-bl)*d[i-N+1>i-1?i-N:i-N+1]);
  {const at_=kind==='h'?260:60;for(let i=0;i<at_;i++)d[i]*=i/at_}for(let i=1;i<=400&&i<len;i++)d[len-i]*=i/400;return KS[key]={buf,N}}
 function pluck(f,t,v,kind,rv,lpf){if(!f)return;const k=ksBuf(f,kind),g=mOut(rv),s=C.createBufferSource(),e=C.createGain(),lp=C.createBiquadFilter();s.buffer=k.buf;s.playbackRate.value=f*k.N/C.sampleRate;lp.type='lowpass';lp.frequency.value=lpf;lp.Q.value=.5;e.gain.value=v;s.connect(lp);lp.connect(e);e.connect(g);s.start(t)}
 function harp(f,t,v){if(!f)return;pluck(f,t,v,'h',.8,Math.min(4200,f*5+500))}
 function koto(f,t,v){harp(f,t,v*2.3)}
 function shami(f,t,v){harp(f,t,v*1.5)}
 function shaku(f,t,d,v,hi){if(!f)return;harp(f,t,v*3.2);if(d>.9)harp(f*2,t+.02,v*.9)}
 function taiko(t,v,big){if(!big)return;v*=.3;const g=mOut(.35);tone(g,'sine',big?130:210,big?46:120,t,.002,v,big?.42:.14);noise(g,'lowpass',big?900:2600,big?200:900,1,t,.001,v*(big?.6:.5),big?.1:.05)}
 function rim(t,v){return;const g=mOut(.25);noise(g,'bandpass',2400,1800,4,t,.001,v,.04);tone(g,'sine',900,700,t,.001,v*.3,.03)}
 function kane(t,v){return;const g=mOut(.5);for(const[m,a_,d]of[[1,1,.3],[2.76,.45,.18],[5.4,.2,.1]])tone(g,'sine',1320*m,1320*m,t,.001,v*a_,d)}
 function pad(f,t,d,v){if(!f)return;const g=mOut(.7),lp=C.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;lp.connect(g);for(const[m,dt,a_]of[[1,-4,1],[1,4,1],[2,0,.25]]){const o=C.createOscillator(),e=C.createGain();o.type='sine';o.frequency.value=f*m;o.detune.value=dt;e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(v*a_*1.1,t+d*.35);e.gain.setValueAtTime(v*a_*1.1,t+d*.7);e.gain.exponentialRampToValueAtTime(.0001,t+d+.5);o.connect(e);e.connect(lp);o.start(t);o.stop(t+d+.6)}}
 function gong(f,t,v){harp(f,t,v*3);harp(f*1.5,t+.12,v*2);return;const g=mOut(.7);for(const[m,a,d]of[[1,1,3],[2.41,.4,2],[3.9,.2,1.2]])tone(g,'sine',f*m,f*m,t,.004,v*a,d)}
 const at=(arr,i)=>arr[i%arr.length];
 const TR={
  town:{bpm:84,len:64,vol:1,mel:P('A4 - B4 A4 G4 - E4 - D4 - E4 G4 A4 - - - B4 - D5 B4 A4 - G4 - A4 - - - - - E4 G4 A4 - B4 D5 E5 - D5 B4 A4 - G4 E4 G4 - - - E4 - G4 A4 B4 - A4 G4 D4 - - - - - - -'),
   bas:P('D3 - - - A2 - - - D3 - - - A2 - - - G2 - - - D3 - - - A2 - - - E3 - - - D3 - - - A2 - - - E3 - - - B2 - - - G2 - - - A2 - - - D3 - - - A2 - - -'),
   sh:L('- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - A4:4 - - - B4:4 - - - A4:8 - - - - - - - E4:4 - - - G4:4 - - - D4:8 - - - - - - -'),
   play(i,t,s){koto(this.mel[i],t,.34);koto(this.bas[i],t,.3);if(loopN%2===1){const q=this.sh[i];if(q)shaku(q[0],t,q[1]*s,.16)}if(i%8===4&&loopN%4>=2)koto(this.bas[i-4]*2,t,.1)}},
  festival:{bpm:110,len:64,vol:1,mel:P('D5 E5 G5 E5 D5 - B4 - A4 B4 D5 B4 A4 - - - D5 E5 G5 A5 G5 E5 D5 - E5 - D5 - B4 - A4 - G5 - G5 A5 B5 - A5 G5 E5 - G5 E5 D5 - - - B4 D5 E5 D5 B4 A4 G4 A4 D5 - - - D5 - - -'),
   rf:P('D3 - A3 - D3 - A3 D3'),
   play(i,t,s){const b=i%8;if(loopN>0||i>=16){const f=this.mel[i];if(f)shaku(f,t,s*.9,.2,1)}shami(this.rf[b],t,.2);if(b===0||b===4)taiko(t,.5,1);else if(b===2||b===3||b===6)rim(t,.22);if(b===2||b===5||b===6)kane(t,.09);if(i%32===28||i%32===30)taiko(t,.4,1)}},
  field:{bpm:70,len:64,vol:1,mel:P('D4 - - Eb4 - - D4 - A3 - - - - - - - G4 - - A4 - Bb4 A4 - D4 - - - - - - - Bb4 - A4 - G4 - Eb4 - D4 - - - A3 - - - D4 Eb4 G4 - A4 - - - - - - - - - - -'),
   play(i,t,s){koto(this.mel[i],t,.3);if(i%16===0)pad(i%32?hz('Eb2'):hz('D2'),t,s*16,.1);if(i%16===0)pad(hz('A2'),t,s*16,.05);if(i%32===0)taiko(t,.3,1);if(i%32===3)taiko(t,.16,1);if(loopN%2&&i===56)shaku(hz('D5'),t,s*7,.1)}},
  boss:{bpm:126,len:64,vol:1.05,rf:P('D3 D3 F3 D3 A3 D3 G3 F3 D3 D3 F3 D3 Bb3 A3 G3 F3 D3 D3 F3 D3 A3 D3 C4 A3 Bb3 A3 G3 F3 Eb3 D3 A2 C3'),
   ld:L('- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - D5:3 - - A4:2 - D5:1 F5:2 - Eb5:2 - D5:2 - A4:4 - - - D5:3 - - A4:2 - D5:1 G5:2 - F5:1 Eb5:1 D5:2 - C5:2 - D5:2 -'),
   play(i,t,s){const b=i%8;shami(this.rf[i%32],t,.26);shami(this.rf[i%32]*2,t,.08);if(b===0||b===3||b===4||b===6)taiko(t,b===0?.62:.46,1);else rim(t,.2);if(i%16===0)pad(hz('D2'),t,s*16,.12);const q=this.ld[i];if(q)shaku(q[0],t,q[1]*s,.2,1);if(i===62||i===63)taiko(t,.6,1);if(i%32===0&&loopN%2===0)gong(hz('D3'),t,.12)}},
  interior:{bpm:60,len:32,vol:1.3,mel:P('D4 - A4 - E5 - A4 - G4 - B4 - D5 - - - E4 - A4 - B4 - G4 - D4 - - - A3 - - -'),play(i,t,s){koto(this.mel[i],t,.26);if(i===0&&loopN%2)shaku(hz('A4'),t,s*6,.07)}},
  dungeon:{bpm:56,len:64,vol:1,mel:P('D4 - - - - - Eb4 - - - - - A3 - - - - - - - G3 - - - Bb3 - A3 - - - - - D4 - - - - - - - Eb4 - D4 - - - - - A3 - - Bb3 - - A3 - - - - - - - - -'),
   play(i,t,s){koto(this.mel[i],t,.2);if(i%16===0)pad(i%32?hz('Eb2'):hz('D2'),t,s*16,.13);if(i%32===0)gong(hz('D2'),t,.16);if(i%16===8)taiko(t,.22,1);if(i%32===20)gong(hz('A4'),t,.03)}},
  elegy:{bpm:58,len:64,vol:.65,ar:P('D3 - A3 - D4 - A3 - G3 - D4 - G4 - D4 - Eb3 - Bb3 - Eb4 - Bb3 - D3 - A3 - D4 - - -'),
   sh:L('A4:6 - - - - - Bb4:2 - A4:4 - - - G4:4 - - - Eb4:2 - D4:6 - - - - - - - - - - - - - D5:4 - - - Bb4:4 - - - A4:6 - - - - - G4:2 - A4:3 - - Bb4:1 A4:4 - - - D4:8 - - - - - - -'),
   play(i,t,s){koto(this.ar[i%32],t,.24);const q=this.sh[i];if(q)shaku(q[0],t,q[1]*s,.22);if(i%32===0)pad(hz('D2'),t,s*30,.07)}},
  dawn:{bpm:76,len:64,vol:1.35,ar:P('D3 A3 D4 F#4 A4 F#4 D4 A3 B2 F#3 B3 D4 F#4 D4 B3 F#3 G2 D3 G3 B3 D4 B3 G3 D3 A2 E3 A3 C#4 E4 C#4 A3 E3'),
   sh:L('A4:4 - - - B4:4 - - - D5:6 - - - - - B4:2 - A4:4 - - - F#4:4 - - - E4:8 - - - - - - - F#4:2 - A4:2 - B4:4 - - - D5:4 - - - E5:4 - - - F#5:6 - - - - - E5:2 - D5:8 - - - - - - -'),
   play(i,t,s){koto(this.ar[i%32],t,.22);if(loopN>0||i>=32){const q=this.sh[i];if(q)shaku(q[0],t,q[1]*s,.2)}if(i%16===0)pad(at([hz('D2'),hz('B1'),hz('G2'),hz('A2')],i/16|0),t,s*15,.07);if(loopN>0&&i%8===0)taiko(t,.2,1)}}};
 function tick(){if(!C||C.state!=='running')return;const now=C.currentTime;
  if(want!==cur){if(TG){const g=TG;g.gain.cancelScheduledValues(now);g.gain.setValueAtTime(g.gain.value,now);g.gain.linearRampToValueAtTime(0,now+1.1);setTimeout(()=>{try{g.disconnect()}catch(e){}},2600)}
   cur=want;TG=null;if(cur&&TR[cur]){TG=C.createGain();TG.gain.setValueAtTime(0,now);TG.gain.linearRampToValueAtTime(TR[cur].vol,now+1.4);TG.connect(MG);seqT=now+.35;stepI=0;loopN=0}}
  if(!cur||!TG||!mOn)return;const tr=TR[cur],s=30/tr.bpm;if(seqT<now-.5)seqT=now+.05;
  while(seqT<now+.28){try{tr.play(stepI,seqT,s)}catch(e){}seqT+=s;stepI++;if(stepI>=tr.len){stepI=0;loopN++}}}
 function bgm(n){want=n||null;if(!MG){const c=init();if(!c)return;MG=C.createGain();MG.gain.value=mOn?mVol:0;MG.connect(COMP)}if(!timer)timer=setInterval(tick,70)}
 function setMusic(v){mOn=v;if(MG)MG.gain.value=mOn?mVol:0;try{localStorage.setItem('naniwa_bgm',JSON.stringify({on:mOn}))}catch(e){}}
 function setOn(v){on=v;if(M)M.gain.value=on?vol:0;try{localStorage.setItem('naniwa_sfx',JSON.stringify({on,vol}))}catch(e){}}
 return{play,setOn,get on(){return on},init,bgm,setMusic,get music(){return mOn}}})();
