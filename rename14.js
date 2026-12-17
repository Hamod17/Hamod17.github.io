(function(){"use strict";
try{
const N="MATH 1.4";
const fix=s=>s.replace(/MATH WORLD( 1\.[0-9])?/g,N);
let busy=false,q=false;
const run=()=>{
q=false;busy=true;
try{
if(/MATH WORLD/.test(document.title))document.title=fix(document.title);
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
let n;
while((n=w.nextNode())){if(n.nodeValue.indexOf("MATH WORLD")>-1)n.nodeValue=fix(n.nodeValue)}
}catch(e){}
busy=false;
};
const sched=()=>{if(q||busy)return;q=true;requestAnimationFrame(run)};
new MutationObserver(sched).observe(document.body,{childList:true,subtree:true,characterData:true});
document.title=N;
const m=document.querySelector('meta[name="apple-mobile-web-app-title"]');
if(m)m.content=N;
run();
}catch(e){}
})();
