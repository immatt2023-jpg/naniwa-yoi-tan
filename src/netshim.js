/* GitHub 版連線層:用 PeerJS(WebRTC)模擬 claude.use('room')。第一個加入的人成為中繼主機,其餘連到主機;主機離開時自動換人接手。 */
(function(){
if(window.claude&&window.claude.use)return;
function hash(s){let h=5381;for(const c of s)h=((h*33)^c.charCodeAt(0))>>>0;return h.toString(36)}
function makeRoom(name){
 const hubId='naniwa2-'+hash(name)+'-'+name.replace(/[^a-z0-9]/gi,'').slice(0,12).toLowerCase();
 const H={},members=new Map(); // hub: id->{conn,presence}
 let peer=null,myId=null,isHub=false,hubConn=null,list=[],myPres=null,closed=false,tick=null,resolveJoin=null,joined=false;
 const call=(topic,data,from)=>{(H[topic]||[]).forEach(fn=>{try{fn({data,peer:from,isMe:false,sameTab:false,kind:'viewer'})}catch(e){}})};
 function snapshot(){const a=[{peer:myId,presence:myPres}];members.forEach((m,id)=>a.push({peer:id,presence:m.presence}));return a}
 function sendAll(msg,except){members.forEach((m,id)=>{if(id!==except&&m.conn.open){try{m.conn.send(msg)}catch(e){}}})}
 function becomeHub(p){isHub=true;myId=p.id;
  p.on('connection',c=>{const id=c.peer;c.on('open',()=>{members.set(id,{conn:c,presence:null})});
   c.on('data',d=>{if(!d)return;const m=members.get(id);if(!m){members.set(id,{conn:c,presence:null})}
    if(d.t==='pres'){const mm=members.get(id);if(mm)mm.presence=d.p}
    else if(d.t==='emit'){sendAll({t:'emit',topic:d.topic,data:d.data,peer:id},id);call(d.topic,d.data,id)}});
   c.on('close',()=>members.delete(id));c.on('error',()=>members.delete(id))});
  tick=setInterval(()=>{if(members.size)sendAll({t:'peers',list:snapshot()})},90);
  if(!joined){joined=true;resolveJoin(true)}}
 function becomeClient(){isHub=false;const p=new Peer(undefined,{debug:0});peer=p;
  p.on('open',id=>{myId=id;const c=p.connect(hubId,{serialization:'json',reliable:true});hubConn=c;
   const fail=setTimeout(()=>{if(!c.open){try{c.close()}catch(e){}retry()}},7000);
   c.on('open',()=>{clearTimeout(fail);if(myPres)c.send({t:'pres',p:myPres});if(!joined){joined=true;resolveJoin(true)}});
   c.on('data',d=>{if(!d)return;if(d.t==='peers')list=d.list;else if(d.t==='emit')call(d.topic,d.data,d.peer)});
   c.on('close',()=>{clearTimeout(fail);retry()});c.on('error',()=>{});});
  p.on('error',e=>{if(e&&e.type==='peer-unavailable')retry()})}
 function retry(){if(closed)return;if(peer){try{peer.destroy()}catch(e){}peer=null}if(tick){clearInterval(tick);tick=null}members.clear();hubConn=null;list=[];setTimeout(start,400+Math.random()*1800)}
 function start(){if(closed)return;let p;try{p=new Peer(hubId,{debug:0})}catch(e){return becomeClient()}peer=p;let opened=false;
  p.on('open',()=>{opened=true;becomeHub(p)});
  p.on('error',e=>{if(!opened&&e&&e.type==='unavailable-id'){try{p.destroy()}catch(x){}becomeClient()}else if(!opened&&e&&e.type==='network'){}})}
 const room={
  on(topic,fn){(H[topic]=H[topic]||[]).push(fn)},
  emit(topic,data){if(isHub){sendAll({t:'emit',topic,data,peer:myId})}else if(hubConn&&hubConn.open){try{hubConn.send({t:'emit',topic,data})}catch(e){}}return Promise.resolve()},
  presence(p){myPres=p;if(!isHub&&hubConn&&hubConn.open){try{hubConn.send({t:'pres',p})}catch(e){}}return Promise.resolve()},
  peers(){const src=isHub?snapshot():(list.length?list:[{peer:myId,presence:myPres}]);return src.map(x=>({peer:x.peer,presence:x.presence,isMe:x.peer===myId,sameTab:x.peer===myId,kind:'viewer'}))},
  leave(){closed=true;if(tick)clearInterval(tick);try{peer&&peer.destroy()}catch(e){}}};
 return new Promise(res=>{resolveJoin=res;start();setTimeout(()=>{if(!joined)res(null)},12000)}).then(ok=>ok?room:null)}
window.__netMake=makeRoom;
window.claude={use:async function(n){if(n==='room'){if(typeof Peer==='undefined')return null;return{join:async nm=>{const r=await makeRoom(nm);if(!r)throw new Error('join failed');return r}}}return null}};
})();
