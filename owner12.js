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
ownerAll();
if(document.querySelector(".worlds"))home();
})();
