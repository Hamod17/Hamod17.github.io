/* WORLD OF EDUCATION 1.0 - Multiplayer for Science and English.
Reuses the Math party code (PeerJS, party code, avatars, chat, public Find-a-game, rewards, reconnect from mpfix12.js).
A party's world is identified by MP.w: a number for Math, a string id like "sc3" / "en7" for Science / English.
The host chooses the subject by choosing the world before pressing Multiplayer. Loaded after mpfix12.js and subjects15.js. */
(function(){"use strict";
try{
const EDU=window.EDU,H=EDU.h;
const isEdu=w=>typeof w==="string";
/* back button of the multiplayer menu */
const oMenu=window.mpMenu;
window.mpMenu=function(){
const r=oMenu.apply(this,arguments);
try{if(isEdu(MPW)){const f=H.findW(MPW);const b=document.querySelector(".center .btn");
if(f&&b)b.setAttribute("onclick",`eduWorld('${f.s.id}',${f.wi})`)}}catch(e){}
return r;
};
/* lobby: the original draws the header, party code and players (WORLDS[id] is a stand-in made in subjects15.js);
we replace its step list with the real steps of the Science / English world */
const oLobby=window.mpLobby;
window.mpLobby=function(){
const r=oLobby.apply(this,arguments);
try{
if(MP&&isEdu(MP.w)){
const f=H.findW(MP.w),box=document.querySelector("#app .steps");
if(f){const W=f.W,n=W.steps.length;
const h=document.querySelector("#app h1");if(h)h.insertAdjacentHTML("afterend",`<p class="center" id="mpsubj"><span class="chip">${f.s.ic} ${tr(f.s.name)} · ${tr(W.grade)}</span></p>`);
if(box)box.innerHTML=W.steps.map((s,i)=>`<div class="step" data-s="${i}" onclick="mpPick(${i})">${T("Step","الخطوة")} ${i+1}<br><b>${s.ic||""} ${tr(s.n)}</b></div>`).join("")+
`<div class="step boss" data-s="${n}" onclick="mpPick(${n})">${W.bossIcon} <b>${tr(W.boss)}</b><small>${T("BOSS · 10 questions","الزعيم · 10 أسئلة")}</small></div>`;
}
}
}catch(e){console.error(e)}
return r;
};
/* a round starts: same questions for everybody (seeded by the host) */
const oStart=window.mpStart;
window.mpStart=function(w,s,seed){
if(!isEdu(w))return oStart.apply(this,arguments);
if(!MP)return;
MP.inRound=true;MP.playing=true;MP.myDone=false;MP.myScore=0;MP.applied=false;MP.screen="play";
if(!EDU.startMP(w,s,seed)){toast(T("Could not start the round","تعذّر بدء الجولة"));window.mpLeave()}
};
/* if the party drops below 2 players, stop our own round too */
function dropWrap(name){
const o=window[name];if(typeof o!=="function")return false;
window[name]=function(){const r=o.apply(this,arguments);try{if(MP&&MP.players.length<2)H.stopAll()}catch(e){}return r};return true;
}
if(!dropWrap("__mwOrigDrop"))dropWrap("mpDrop");
}catch(err){console.error("multi15 failed",err)}
})();
