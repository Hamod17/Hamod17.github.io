(function(){"use strict";
try{
const N="MATH WORLD 1.4";
const fix=s=>s.replace(/MATH WORLD 1\.[0-9]/g,N);
let busy=false,q=false;
const run=()=>{
q=false;busy=true;
try{
const t=fix(document.title);
if(t!==document.title)document.title=t;
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
let n;
while((n=w.nextNode())){const v=n.nodeValue;if(v.indexOf("MATH WORLD 1.")>-1){const f=fix(v);if(f!==v)n.nodeValue=f}}
}catch(e){}
busy=false;
};
const sched=()=>{if(q||busy)return;q=true;requestAnimationFrame(run)};
new MutationObserver(sched).observe(document.body,{childList:true,subtree:true,characterData:true});
const m=document.querySelector('meta[name="apple-mobile-web-app-title"]');
if(m)m.content="Math World 1.4";
run();
}catch(e){}
})();
