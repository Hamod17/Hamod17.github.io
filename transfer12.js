(function(){
"use strict";
const tx=(a,b)=>LANG==="ar"?b:a;
function saveFile(){
  const ta=document.getElementById("acode");if(!ta)return;
  const nm=(typeof ACC==="string"&&ACC?ACC:"account").replace(/[^A-Za-z0-9]/g,"")||"account";
  try{
    const bl=new Blob([ta.value],{type:"text/plain"});
    const a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download="MathWorld-"+nm+".txt";
    document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
    if(typeof toast==="function")toast("📁 "+tx("Saved to a file","تم الحفظ في ملف"));
  }catch(e){}
}
function shareCode(){
  const ta=document.getElementById("acode");if(!ta||!navigator.share)return;
  navigator.share({title:"MATH WORLD",text:ta.value}).catch(()=>{});
}
function mk(txt,cls,fn){const b=document.createElement("button");b.className="btn "+cls;b.textContent=txt;b.onclick=fn;return b}
const oS=window.accShowCode,oI=window.accImportForm;
if(typeof oS==="function")window.accShowCode=function(){
  const r=oS.apply(this,arguments);
  try{
    const ta=document.getElementById("acode");const row=ta&&ta.parentNode&&ta.parentNode.nextElementSibling;
    if(row){row.appendChild(mk("📁 "+tx("Save to file","حفظ في ملف"),"alt",saveFile));
      if(navigator.share)row.appendChild(mk("📤 "+tx("Share","مشاركة"),"alt",shareCode))}
  }catch(e){}
  return r;
};
if(typeof oI==="function")window.accImportForm=function(){
  const r=oI.apply(this,arguments);
  try{
    const ok=document.getElementById("abtn");const ta=document.getElementById("acode");
    if(ok&&ta&&!document.getElementById("acfile")){
      const inp=document.createElement("input");inp.type="file";inp.id="acfile";inp.accept=".txt,text/plain";inp.style.display="none";
      inp.onchange=()=>{const f=inp.files&&inp.files[0];if(!f)return;const fr=new FileReader();
        fr.onload=()=>{ta.value=String(fr.result||"").trim();ok.click()};fr.readAsText(f)};
      ok.parentNode.appendChild(inp);
      ok.parentNode.appendChild(mk("📂 "+tx("Load from file","فتح من ملف"),"alt",()=>inp.click()));
    }
  }catch(e){}
  return r;
};
})();
