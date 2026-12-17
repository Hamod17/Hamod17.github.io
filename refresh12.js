(function(){"use strict";
try{
const st=document.createElement("style");
st.textContent=".rfbtn{position:fixed;bottom:14px;left:14px;z-index:80;width:52px;height:52px;border-radius:50%;border:3px solid #fff;background:#3ddc84;color:#073;font-size:1.6rem;cursor:pointer;box-shadow:0 4px 14px #0008;padding:0;line-height:1}.rfbtn:active{transform:scale(.92)}.rfbtn.spin{animation:rfs .8s linear infinite}@keyframes rfs{to{transform:rotate(360deg)}}";
document.head.appendChild(st);
const b=document.createElement("button");
b.className="rfbtn";b.textContent="🔄";
const lab=()=>{const a=document.documentElement.lang==="ar";b.title=b.ariaLabel=a?"تحديث الصفحة":"Refresh page"};
lab();new MutationObserver(lab).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
b.onclick=async()=>{
b.classList.add("spin");
try{if(navigator.serviceWorker){const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(r=>r.unregister()))}}catch(e){}
try{if(window.caches){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}}catch(e){}
location.reload();
};
document.body.appendChild(b);
}catch(e){}
})();
