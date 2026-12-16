/* Owner-only: unlock every badge. Works only when isOwner() is true (verified account). */
(function(){
"use strict";
function ownerAll(){
  try{
    if(!isOwner())return;
    try{ensureOwnerBadge()}catch(e){}
    let ch=false;
    BADGES.forEach(b=>{if(!S.badges[b.id]){S.badges[b.id]=1;ch=true}});
    if(ch)save();
  }catch(e){}
}
const _badges=window.badges;
window.badges=function(){ownerAll();return _badges.apply(this,arguments)};
const _home=window.home;
window.home=function(){ownerAll();return _home.apply(this,arguments)};
ownerAll();
if(document.querySelector(".worlds"))home();
})();
