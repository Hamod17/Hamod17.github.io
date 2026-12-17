(function(){
"use strict";
const KEY="mw_mp_sess",GRACE=20000,DEAD=25000,RETRY_MAX=45000;
const tx=(a,b)=>LANG==="ar"?b:a;
try{const st=document.createElement("style");st.textContent=".pcode{background:#fff!important;border:3px solid #1b1464!important;color:#1b1464!important}.pcode b{color:#1b1464!important;text-shadow:none!important}";document.head.appendChild(st)}catch(e){}
function saveSess(){try{
if(!MP||!MP.code||!((MP.host)||(!MP.host&&MP.live)))return;
const o={host:!!MP.host,w:MP.w,av:MP.myAv,code:MP.code,pub:!!MP.pub,tok:MP.tok||"",ts:Date.now()};
if(MP.host)o.players=MP.players.map(p=>({id:p.id,av:p.av,tok:p.tok||""}));
sessionStorage.setItem(KEY,JSON.stringify(o));
}catch(e){}}
function clearSess(){try{sessionStorage.removeItem(KEY)}catch(e){}}
const cm=()=>(MP.cmap=MP.cmap||{});
function patchPeer(){
if(!window.Peer||window.Peer.__mwp)return;window.Peer.__mwp=1;
const pc=window.Peer.prototype.connect;
window.Peer.prototype.connect=function(){
const c=pc.apply(this,arguments),on=c.on.bind(c);
c.on=function(ev,fn){
if(ev==="close")return on(ev,function(){
const m=MP;
if(m&&!m.host&&m.live&&!m.byed&&m.conn===c&&!m.reconnecting){startReconnect();return}
fn.apply(this,arguments);
});
return on(ev,fn);
};
return c;
};
}
const oLoad=window.mpLoad;
window.mpLoad=function(ok){return oLoad.call(this,()=>{patchPeer();ok()})};
function dropNow(c){
if(!MP||c.pid===undefined)return;
const m=MP.cmap;if(m&&m[c.pid]===c)delete m[c.pid];
window.__mwOrigDrop(c);
}
window.__mwOrigDrop=window.mpDrop;
window.mpDrop=function(c){
if(!MP||c.pid===undefined)return;
const m=cm();
if(m[c.pid]&&m[c.pid]!==c)return;
if(c.bye){dropNow(c);return}
const p=MP.players.find(x=>x.id===c.pid);if(!p)return;
m[c.pid]=c;clearTimeout(p.gt);
p.gt=setTimeout(()=>{if(MP&&MP.cmap&&MP.cmap[c.pid]===c)dropNow(c)},GRACE);
toast("⏳ "+p.av+" "+tx("reconnecting…","يعيد الاتصال…"));
};
window.mpRoster=function(){
mpBroadcast({t:"roster",players:MP.players.map(p=>({id:p.id,av:p.av,done:p.done,score:p.score}))});
mpRefresh();saveSess();
};
const oHost=window.mpHostMsg;
window.mpHostMsg=function(c,m){
if(!MP||!m)return;
c.last=Date.now();
if(m.t==="pong")return;
if(m.t==="bye"){if(c.pid!==undefined){c.bye=true;dropNow(c)}return}
if(m.t==="hello"&&m.tok&&c.pid===undefined){
const p=MP.players.find(x=>x.tok===m.tok);
if(p){
const old=cm()[p.id];
if(old&&old!==c){old.stale=true;try{old.close&&old.close()}catch(e){}}
MP.conns=MP.conns.filter(x=>x!==old);
clearTimeout(p.gt);c.pid=p.id;cm()[p.id]=c;MP.conns.push(c);
if(m.fresh&&MP.inRound&&!p.done){p.done=true;p.score=0}
MP.live=true;
try{c.send({t:"welcome",id:p.id,w:MP.w})}catch(e){}
window.mpRoster();return;
}
}
const r=oHost.apply(this,arguments);
if(MP&&c.pid!==undefined&&!cm()[c.pid])cm()[c.pid]=c;
return r;
};
const oG=window.mpGuestMsg;
window.mpGuestMsg=function(m){
if(!MP||!m)return;
MP.lastHost=Date.now();
if(m.t==="ping"){try{MP.conn.send({t:"pong"})}catch(e){}return}
if(m.t==="bye"){MP.byed=true;toast(tx("The party ended","انتهت المجموعة"));window.mpLeave();return}
if((m.t==="full"||m.t==="busy")&&MP.live){toast(tx("Could not rejoin the party","تعذّر العودة إلى المجموعة"));window.mpLeave();return}
if(m.t==="welcome"){
MP.reconnecting=false;MP.fresh=false;clearTimeout(MP.rt);
oG.call(this,m);
if(MP&&MP.myDone){try{MP.conn.send({t:"done",score:MP.myScore})}catch(e){}}
saveSess();return;
}
if(m.t==="roster"&&MP.live&&MP.id&&Array.isArray(m.players)&&!m.players.some(p=>p.id===MP.id)){startReconnect(true);return}
return oG.apply(this,arguments);
};
function startReconnect(rejoin){
if(!MP||MP.host||MP.reconnecting||MP.byed)return;
const me=MP;me.reconnecting=true;me.rstart=Date.now();
if(rejoin)me.id=0;
toast("⏳ "+tx("Connection lost. Reconnecting…","انقطع الاتصال. جارٍ إعادة الاتصال…"));
const attempt=()=>{
if(MP!==me||!me.reconnecting)return;
if(Date.now()-me.rstart>RETRY_MAX){toast(tx("The party ended","انتهت المجموعة"));window.mpLeave();return}
const oldP=me.peer;me.conn=null;
try{oldP&&oldP.destroy()}catch(e){}
clearTimeout(me.rt);me.rt=setTimeout(attempt,6000);
mpLoad(()=>{
if(MP!==me||!me.reconnecting)return;
const np=new Peer();me.peer=np;
np.on("error",()=>{});
np.on("open",()=>{
if(MP!==me||me.peer!==np)return;
const c=np.connect("mw1-"+me.code,{reliable:true});me.conn=c;
c.on("data",x=>window.mpGuestMsg(x));
c.on("open",()=>{try{c.send({t:"hello",av:me.myAv,tok:me.tok,fresh:!!me.fresh})}catch(e){}});
c.on("error",()=>{});
c.on("close",()=>{});
});
});
};
attempt();
}
const oLeave=window.mpLeave;
window.mpLeave=function(){
const m=MP,self=this,args=arguments;
clearSess();
if(m&&!m.leaving){
m.leaving=true;
try{if(m.host)mpBroadcast({t:"bye"});else if(m.conn&&m.live)m.conn.send({t:"bye"})}catch(e){}
["chatbtn","chatp"].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});
setTimeout(()=>{if(MP===m)oLeave.apply(self,args)},120);
return;
}
return oLeave.apply(this,arguments);
};
const oQuiet=window.mpQuiet;
window.mpQuiet=function(){if(MP)clearTimeout(MP.rt);return oQuiet.apply(this,arguments)};
const oLobby=window.mpLobby;
window.mpLobby=function(){const r=oLobby.apply(this,arguments);saveSess();return r};
const oRef=window.mpRefresh;
window.mpRefresh=function(){
try{return oRef.apply(this,arguments)}finally{saveSess()}
};
const oRes=window.mpResults;
window.mpResults=function(){
if(!MP||!MP.players.some(p=>p.id===MP.id))return;
return oRes.apply(this,arguments);
};
function tick(){
if(!MP)return;const now=Date.now();
if(MP.host){
MP.conns.forEach(c=>{try{c.send({t:"ping"})}catch(e){}});
Object.values(MP.cmap||{}).forEach(c=>{
if(!c.fake&&c.last&&!c.dead&&now-c.last>DEAD){c.dead=true;try{c.close()}catch(e){}window.mpDrop(c)}
});
}else if(MP.live&&!MP.reconnecting&&!MP.byed&&MP.lastHost&&now-MP.lastHost>DEAD)startReconnect();
}
setInterval(tick,4000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)setTimeout(tick,3000)});
window.addEventListener("online",()=>{if(MP&&!MP.host&&MP.live)startReconnect()});
function resume(){
let o=null;try{o=JSON.parse(sessionStorage.getItem(KEY)||"null")}catch(e){}
if(!o||MP)return;
if(Date.now()-o.ts>10*60*1000){clearSess();return}
try{const a=accLoad();if(!(ACC||a.guest))return}catch(e){}
MPW=o.w;
MP={host:!!o.host,w:o.w,myAv:o.av,id:0,players:[],code:o.code,live:false,inRound:false,playing:false,screen:"",conns:[],applied:false,myDone:false,myScore:0,chat:[],unread:0,chatOpen:false,tok:o.tok||"",pub:!!o.pub,cmap:{},resumed:true};
chatBtn();
mpLoad(()=>{
if(!MP||!MP.resumed)return;
mpMsg(tx("Reconnecting to your party…","جارٍ العودة إلى مجموعتك…"));
if(o.host)resumeHost(o);
else{MP.live=true;MP.fresh=true;MP.lastHost=Date.now();startReconnect()}
});
}
function resumeHost(o){
const me=MP;me.starting=true;let tries=0;
me.players=[{id:0,av:o.av,done:false,score:0}].concat((o.players||[]).filter(p=>p.id!==0).map(p=>({id:p.id,av:p.av,tok:p.tok,done:false,score:0})));
const go=()=>{
if(MP!==me)return;tries++;
const p=new Peer("mw1-"+me.code);me.peer=p;
p.on("open",()=>{
if(MP!==me)return;
me.live=me.players.length>1;
me.players.slice(1).forEach(pl=>{window.mpDrop({pid:pl.id,fake:true,send(){},close(){}})});
mpLobby();
});
p.on("connection",c=>{c.on("data",m=>window.mpHostMsg(c,m));c.on("close",()=>window.mpDrop(c))});
p.on("error",e=>{
if(MP!==me)return;
if(e.type==="unavailable-id"){try{p.destroy()}catch(_){}if(tries<15)setTimeout(go,2000);else{toast(tx("Could not restore the party","تعذّرت استعادة المجموعة"));window.mpLeave()}}
});
};
go();
}
setTimeout(resume,60);
})();
