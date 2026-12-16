/* Owner-only: unlock every badge. Works only when isOwner() is true (verified account). */
(function(){
"use strict";
function ownerAll(){
  try{
    if(!isOwner())return;
    try{ensureOwnerBadge()}catch(e){}
    let ch=false;
    BADGES.forEach(b=>{if(!S.badges[b.id]){S.badges[b.id]=1;ch=true}});
    WORLDS.forEach(w=>{if(w.id===15)return;for(let i=0;i<8;i++){const k=w.id+"_"+i;if(!S.done[k]){S.done[k]=1;ch=true}if((S.stars[k]||0)<3){S.stars[k]=3;ch=true}}});
    try{const n=new Date(),t=n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0");
      if(!S.daily||typeof S.daily!=="object")S.daily={};
      if(S.daily.doneDate!==t&&S.daily.claimDate!==t){S.daily.doneDate=t;ch=true}}catch(e){}
    if(ch)save();
  }catch(e){}
}
const _badges=window.badges;
window.badges=function(){ownerAll();return _badges.apply(this,arguments)};
const _home=window.home;
window.home=function(){ownerAll();return _home.apply(this,arguments)};
if(typeof window.dailyHome==="function"){const _dh=window.dailyHome;window.dailyHome=function(){ownerAll();return _dh.apply(this,arguments)}}
if(typeof window.dailyClaim==="function"){const _dc=window.dailyClaim;window.dailyClaim=function(){
  const r=_dc.apply(this,arguments);
  try{if(isOwner()&&S.daily){const p=x=>String(x).padStart(2,"0"),f=d=>d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate()),n=new Date(),t=f(n);
    if(S.daily.claimDate===t){const y=new Date();y.setDate(y.getDate()-1);S.daily.last=f(y);S.daily.claimDate="";S.daily.doneDate=t;save();window.dailyHome()}}}catch(e){}
  return r}}
ownerAll();
/* Owner infinity: unlimited points, gems, hearts and streak (owner only). */
const INF=1e15;
function ownerInf(){
  try{
    if(!isOwner())return;
    let ch=false;
    if(S.points!==INF){S.points=INF;ch=true}
    if(S.gems!==INF){S.gems=INF;ch=true}
    if(S.hearts!==5){S.hearts=5;ch=true}
    if((S.streak||0)<999999){S.streak=999999;ch=true}
    if(S.daily&&typeof S.daily==="object"){
      if((S.daily.streak||0)<999999){S.daily.streak=999999;ch=true}
      if((S.daily.best||0)<999999){S.daily.best=999999;ch=true}
      const p=x=>String(x).padStart(2,"0"),f=d=>d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate()),y=new Date();y.setDate(y.getDate()-1);
      if(S.daily.last!==f(y)&&S.daily.claimDate!==f(new Date())){S.daily.last=f(y);ch=true}
    }
    if(ch)save();
  }catch(e){}
}
if(typeof window.hud==="function"){const _hud=window.hud;window.hud=function(){
  ownerInf();let h=_hud.apply(this,arguments);
  try{if(isOwner())h=h.split("⭐ "+INF).join("⭐ ∞").split("💎 "+INF).join("💎 ∞")}catch(e){}
  return h}}
setInterval(ownerInf,300);
ownerInf();
if(document.querySelector(".worlds"))home();
})();
