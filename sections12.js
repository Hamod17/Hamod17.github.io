/* MATH WORLD 1.2 - part 4: the 15 worlds organised into five school sections. Loaded last. */
(function(){
"use strict";
const SECS=[
 {id:1,ic:"🧸",name:{en:"Preschool",ar:"ما قبل المدرسة"},worlds:[3],c1:"#ff7eb6",c2:"#ff9a5c",deco:["🧸","🎈","🌈","🍭","⭐"]},
 {id:2,ic:"🎨",name:{en:"Kindergarten",ar:"رياض الأطفال"},worlds:[4,5],c1:"#ffd23f",c2:"#ff8c00",deco:["🎨","🖍️","🧩","🦄","🌻"]},
 {id:3,ic:"📚",name:{en:"Elementary School",ar:"المرحلة الابتدائية"},worlds:[0,1,2,6,7],c1:"#3ddc84",c2:"#0a8f5a",deco:["📚","✏️","🔢","🚀","🍎"]},
 {id:4,ic:"🧪",name:{en:"Middle School",ar:"المرحلة المتوسطة"},worlds:[8,9,10],c1:"#4cc9f0",c2:"#1565c0",deco:["🧪","🔬","📐","🧬","🔭"]},
 {id:5,ic:"🎓",name:{en:"High School",ar:"المرحلة الثانوية"},worlds:[11,12,13,14],c1:"#a06cd5",c2:"#3a0ca3",deco:["🎓","💡","📊","⚛️","🧠"]}
];
const st=document.createElement("style");
st.textContent=`
.secs{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
.sec{position:relative;overflow:hidden;border-radius:22px;padding:18px 14px;text-align:center;cursor:pointer;border:3px solid #ffffff55;color:#fff;transition:.15s;box-shadow:0 6px 18px #0004}
.sec:hover{transform:translateY(-5px) scale(1.02)}
.sec:focus-visible{outline:3px solid #fff}
.sec>*{position:relative;z-index:1}
.sec .big{font-size:3.4rem;animation:secbob 2.2s ease-in-out infinite alternate}
.sec h2{margin:4px 0}
.sec .dc,.secpage .dc{position:absolute!important;z-index:0!important;font-size:1.7rem;opacity:.32;animation:secfloat 5s ease-in-out infinite alternate;pointer-events:none}
@keyframes secbob{from{transform:translateY(0) rotate(-5deg)}to{transform:translateY(-8px) rotate(5deg)}}
@keyframes secfloat{from{transform:translateY(0) rotate(-8deg)}to{transform:translateY(-14px) rotate(8deg)}}
.chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px}
.chip{background:#00000033;border-radius:999px;padding:3px 10px;font-size:.82rem;font-weight:bold}
.secpage{position:relative;overflow:hidden;border-radius:24px;padding:14px;margin:10px 0;border:3px solid #ffffff55}
.secpage>*{position:relative;z-index:1}
.secpage h1{margin:4px 0}
.secpage .world{border-color:#ffffff66}
.secpage .world .chips{margin-top:6px}
@media (prefers-reduced-motion:reduce){.sec .big,.sec .dc,.secpage .dc{animation:none!important}}
`;
document.head.appendChild(st);
const bg=s=>`background:linear-gradient(135deg,${s.c1},${s.c2})`;
const decos=s=>s.deco.map((e,i)=>`<span class="dc" style="left:${8+i*21}%;top:${i%2?62:8}%;animation-delay:${i*.6}s" aria-hidden="true">${e}</span>`).join("");
function wStats(id){
  let dn=0,stars=0,bd=0;
  for(let i=0;i<8;i++){if(S.done[id+"_"+i])dn++;stars+=S.stars[id+"_"+i]||0}
  for(let i=0;i<7;i++)if(S.badges["s"+id+"_"+i])bd++;
  if(S.badges["b"+id])bd++;
  return{dn,stars,bd};
}
function sStats(s){
  const t={dn:0,stars:0,bd:0,worlds:s.worlds.length,wd:0};
  s.worlds.forEach(id=>{const x=wStats(id);t.dn+=x.dn;t.stars+=x.stars;t.bd+=x.bd;if(S.done[id+"_7"])t.wd++});
  return t;
}
const chips=(t,n)=>`<div class="chips"><span class="chip">✅ ${t.dn}/${n*8} ${T("steps","خطوات")}</span><span class="chip">★ ${t.stars}/${n*24}</span><span class="chip">🏅 ${t.bd}/${n*8}</span></div>`;
function secCards(){
  return SECS.map(s=>{
    const t=sStats(s),n=s.worlds.length,pct=Math.round(t.dn/(n*8)*100);
    const names=s.worlds.map(id=>tr(WORLDS[id].grade)).join(" · ");
    return`<div class="sec" style="${bg(s)}" role="button" tabindex="0" onclick="sectionOpen(${s.id})" onkeydown="if(event.key==='Enter')sectionOpen(${s.id})">${decos(s)}
      <div class="big">${s.ic}</div><h2>${s.id}. ${tr(s.name)}</h2>
      <div>${names}</div>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <small>${t.wd}/${n} ${T("worlds cleared","عوالم منجزة")} · ${pct}%</small>${chips(t,n)}</div>`}).join("");
}
window.sectionOpen=function(k){
  const s=SECS.find(x=>x.id===k);if(!s){home();return}
  try{clearTimer()}catch(e){}G=null;
  const t=sStats(s),n=s.worlds.length;
  const cards=s.worlds.map(id=>{
    const w=WORLDS[id],x=wStats(id),lk=!worldUnlocked(id),pi=ORDER.indexOf(id);
    const hint=lk&&pi>0?T(` · beat the ${tr(WORLDS[ORDER[pi-1]].boss)} to unlock`,` · اهزم ${tr(WORLDS[ORDER[pi-1]].boss)} لتفتحه`):"";
    return`<div class="world ${w.cls} ${lk?"locked":""}" onclick="${lk?"":`worldEntry(${id})`}">
      <div class="big">${lk?"🔒":w.icon}</div><h2>${tr(w.name)}</h2><div>${tr(w.grade)} · ${T("boss","الزعيم")}: ${tr(w.boss)}</div>
      <div class="bar"><i style="width:${x.dn/8*100}%"></i></div>
      <small>${x.dn}/8 ${T("steps","خطوات")}${hint}</small>
      <div class="chips"><span class="chip">★ ${x.stars}/24</span><span class="chip">🏅 ${x.bd}/8</span></div></div>`}).join("");
  app.innerHTML=`${hud()}<div class="secpage" style="${bg(s)}">${decos(s)}
    <h1 class="center">${s.ic} ${s.id}. ${tr(s.name)}</h1>
    <div class="center"><span class="chip">⭐ ${T("Points","النقاط")}: ${S.points}</span> <span class="chip">💎 ${S.gems}</span></div>
    ${chips(t,n)}
    <div class="worlds" style="margin-top:12px">${cards}</div></div>
    <div class="center"><button class="btn" onclick="home()">${back()}</button></div>`;
  try{window.scrollTo(0,0)}catch(e){}
};
const _home=window.home;
window.home=function(){
  _home.apply(this,arguments);
  try{
    const wl=document.querySelector(".worlds");if(!wl||document.querySelector(".secpage"))return;
    wl.className="secs";wl.innerHTML=secCards();
    const sub=document.querySelector(".sub");
    if(sub)sub.innerHTML=T("Five school sections, fifteen worlds. Pick a section and become a maths hero!","خمس مراحل دراسية و15 عالماً. اختر مرحلة وكن بطل الرياضيات!")+`<br><small>${T("MATH WORLD 1.2 — THE SECRET WORLD & DAILY CHALLENGES UPDATE","عالم الرياضيات 1.2 — تحديث العالم السري والتحديات اليومية")}</small>`;
  }catch(e){}
};
/* keep the 'Continue' button working and refresh the screen if we are on the home screen */
if(document.querySelector(".worlds"))home();
})();
