/* WORLD OF EDUCATION - Islam section: the Quran (short surahs), stories of the prophets, and learning Islam. Every topic has slides and a quiz.
   Text format: "English|العربية". A Quran slide is ["V", arabicVerses, "meaning EN|meaning AR"]. A quiz question is [question, option1..option4, indexOfCorrect].
   Progress is saved in S.edu.isl = {d:{topicId:bestPercent}} (travels inside account codes).
   Please have a knowledgeable Muslim adult check the content before you share the game widely. */
(function(){"use strict";
try{
const PBUH=" ﷺ";
const D=window.ISLD||[];
const pick=(s,i)=>{const p=String(s).split("|");return(LANG==="ar"?(p[1]||p[0]):p[0])};
const T_=(a,b)=>LANG==="ar"?b:a;
const E=()=>EDU.h.ed();
function isl(){const e=E();if(!e.isl||typeof e.isl!=="object")e.isl={};if(!e.isl.d||typeof e.isl.d!=="object")e.isl.d={};return e.isl}
const best=id=>{const e=E();return e.isl&&e.isl.d&&e.isl.d[id]||0};
const find=id=>{for(const s of D)for(const t of s.topics)if(t.id===id)return t;return null};
const secOf=id=>D.find(s=>s.topics.some(t=>t.id===id));
const eh=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let V=null; /* {mode:"home"|"sec"|"slide"|"quiz"|"end", sec, id, i, qs, n, ok, lock} */
const st=document.createElement("style");
st.textContent=`.is{max-width:760px;margin:0 auto}.is h1,.is h2{text-align:center;color:var(--gold)}
.is-card{display:flex;align-items:center;gap:12px;width:100%;text-align:start;background:#ffffff18;border:1px solid var(--line);border-radius:16px;padding:14px;margin:8px 0;color:inherit;font:inherit;cursor:pointer}
.is-card:hover{background:#ffffff28}.is-ic{font-size:2rem}.is-nm{flex:1;font-weight:bold;font-size:1.1rem}.is-s{font-size:.9rem;opacity:.9}
.is-box{background:#ffffff18;border:1px solid var(--line);border-radius:16px;padding:16px;margin:10px 0;font-size:1.15rem;line-height:1.7}
.is-ar{font-family:"Amiri","Scheherazade New","Traditional Arabic",serif;font-size:2rem;line-height:2.3;text-align:center;direction:rtl;background:#ffffff1f;border-radius:14px;padding:12px;margin:6px 0;white-space:pre-line}
.is-bar{height:10px;background:#ffffff30;border-radius:6px;overflow:hidden;margin:8px 0}.is-bar i{display:block;height:100%;background:var(--gold)}
.is-opt{display:block;width:100%;text-align:start;margin:6px 0;padding:12px;border-radius:12px;border:2px solid #ffffff40;background:#ffffff18;color:inherit;font:inherit;font-size:1.05rem;cursor:pointer}
.is-opt.ok{background:#1fa05a;border-color:#7dffb0}.is-opt.no{background:#b3392f;border-color:#ff9a90}
.is .btn{margin:4px}`;
document.head.appendChild(st);
function wrap(h){app.innerHTML=`${hud()}<div class="is">${h}</div>`}
function home(){
  V={mode:"home"};
  const tot=D.reduce((n,s)=>n+s.topics.length,0),dn=D.reduce((n,s)=>n+s.topics.filter(t=>best(t.id)>=75).length,0);
  wrap(`<h1>☪️ ${T_("Islam","الإسلام")}</h1><p class="center is-s">${T_("Learn the Quran, the stories of the prophets and the basics of Islam. Finish a quiz with 75% or more to earn rewards.","تعلّم القرآن وقصص الأنبياء وأساسيات الإسلام. أنهِ الاختبار بنسبة ٧٥٪ أو أكثر لتحصل على مكافآت.")}</p>
  <div class="is-bar"><i style="width:${Math.round(100*dn/tot)}%"></i></div><p class="center is-s">${dn} / ${tot} ✔</p>
  ${D.map(s=>{const d=s.topics.filter(t=>best(t.id)>=75).length;return`<button class="is-card" onclick="islSec('${s.id}')"><span class="is-ic">${s.ic}</span><span class="is-nm">${eh(pick(s.t))}<br><span class="is-s">${d} / ${s.topics.length} ✔</span></span><span>›</span></button>`}).join("")}
  <div class="is-box is-s">🛡️ ${T_("These lessons are written for children. Ask a parent or teacher if you want to learn more.","هذه الدروس مكتوبة للأطفال. اسأل والديك أو معلمك إن أردت معرفة المزيد.")}</div>
  <div class="center"><button class="btn" onclick="islClose()">${T_("⬅ Back","رجوع ➡")}</button></div>`);
}
function sec(id){
  const s=D.find(x=>x.id===id);if(!s)return home();V={mode:"sec",sec:id};
  wrap(`<h2>${s.ic} ${eh(pick(s.t))}</h2>
  ${s.topics.map(t=>{const b=best(t.id);return`<button class="is-card" onclick="islTopic('${t.id}')"><span class="is-ic">${t.ic}</span><span class="is-nm">${eh(pick(t.t))}<br><span class="is-s">${t.s.length} ${T_("slides","شرائح")} · ${t.q.length} ${T_("questions","أسئلة")}</span></span><span>${b>=75?"⭐ "+b+"%":b?b+"%":"›"}</span></button>`}).join("")}
  <div class="center"><button class="btn" onclick="islHome()">${T_("⬅ Back","رجوع ➡")}</button></div>`);
}
function slide(){
  const t=find(V.id),n=t.s.length,x=t.s[V.i];
  let body;
  if(Array.isArray(x)){body=`<div class="is-ar">${eh(x[1])}</div><div class="is-box">${eh(pick(x[2]))}</div>`}
  else body=`<div class="is-box">${eh(pick(x))}</div>`;
  wrap(`<h2>${t.ic} ${eh(pick(t.t))}</h2><div class="is-bar"><i style="width:${Math.round(100*(V.i+1)/n)}%"></i></div><p class="center is-s">${V.i+1} / ${n}</p>${body}
  <div class="center">${V.i>0?`<button class="btn" onclick="islStep(-1)">${T_("⬅ Previous","السابق ➡")}</button>`:""}<button class="btn green" onclick="islStep(1)">${V.i<n-1?T_("Next ➡","التالي ⬅"):T_("Start the quiz 📝","ابدأ الاختبار 📝")}</button></div>
  <div class="center"><button class="btn red" onclick="islSec('${secOf(V.id).id}')">✖ ${T_("Close","إغلاق")}</button></div>`);
}
function quiz(){
  const t=find(V.id),q=V.qs[V.n];
  wrap(`<h2>📝 ${eh(pick(t.t))}</h2><div class="is-bar"><i style="width:${Math.round(100*V.n/V.qs.length)}%"></i></div><p class="center is-s">${V.n+1} / ${V.qs.length}</p>
  <div class="is-box">${eh(pick(q.q))}</div>${q.o.map((o,i)=>`<button class="is-opt" onclick="islAns(${i})">${eh(pick(o))}</button>`).join("")}`);
}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function startQuiz(){
  const t=find(V.id);
  V.qs=shuffle(t.q).map(r=>{const o=shuffle([0,1,2,3].map(i=>({s:r[i+1],c:i===r[5]})));return{q:r[0],o:o.map(x=>x.s),a:o.findIndex(x=>x.c)}});
  V.mode="quiz";V.n=0;V.ok=0;V.lock=false;quiz();
}
function end(){
  const t=find(V.id),n=V.qs.length,p=Math.round(100*V.ok/n),first=best(V.id)<75&&p>=75;
  const w=isl(true);if(p>(w.d[V.id]||0))w.d[V.id]=p;
  let rw="";if(first){S.gems+=3;S.points+=50;rw=`<p><b>🎁 +3 💎 · +50 ⭐</b></p>`}
  try{save()}catch(e){}
  const nx=(()=>{const s=secOf(V.id),i=s.topics.findIndex(x=>x.id===V.id);return s.topics[i+1]})();
  wrap(`<h2>${p>=75?"🎉":"💪"} ${V.ok} / ${n}</h2><div class="is-box center">${p>=75?T_("Excellent! Masha Allah!","ممتاز! ما شاء الله!"):T_("Good try! Read the lesson again and try once more.","محاولة جيدة! اقرأ الدرس مرة أخرى وحاول من جديد.")}${rw}</div>
  <div class="center"><button class="btn" onclick="islTopic('${V.id}')">${T_("🔁 Again","🔁 من جديد")}</button>${nx&&p>=75?`<button class="btn green" onclick="islTopic('${nx.id}')">${T_("Next lesson ➡","الدرس التالي ⬅")}</button>`:""}<button class="btn alt" onclick="islSec('${secOf(V.id).id}')">${T_("⬅ Back","رجوع ➡")}</button></div>`);
  V.mode="end";
}
window.islOpen=function(){try{EDU.h.stopAll()}catch(e){}home()};
window.islHome=home;
window.islSec=sec;
window.islTopic=function(id){if(!find(id))return;V={mode:"slide",id,i:0};slide()};
window.islStep=function(d){const t=find(V.id);if(!t||V.mode!=="slide")return;const i=V.i+d;if(i>=t.s.length)return startQuiz();if(i<0)return;V.i=i;slide()};
window.islAns=function(i){
  if(!V||V.mode!=="quiz"||V.lock)return;V.lock=true;
  const q=V.qs[V.n],bs=[...document.querySelectorAll(".is-opt")];
  bs.forEach((b,k)=>{if(k===q.a)b.classList.add("ok");else if(k===i)b.classList.add("no")});
  if(i===q.a)V.ok++;
  setTimeout(()=>{V.n++;V.lock=false;if(V.n>=V.qs.length)end();else quiz()},1100);
};
window.islClose=function(){V=null;try{subjectsHome()}catch(e){window.home()}};
/* a card on the subject picker, right after School Subjects */
st.textContent+=`.sj-isl{background:linear-gradient(135deg,#0b8f6a,#14b8a6 55%,#2b6cb0)}`;
const _home=window.home;
window.home=function(){
  const r=_home.apply(this,arguments);
  try{
    V=null;
    if(EDU.h.SUBJ===null&&S.lang){
      const g=document.querySelector(".subjs");
      if(g&&!g.querySelector(".sj-isl")){
        const tot=D.reduce((n,x)=>n+x.topics.length,0),dn=D.reduce((n,x)=>n+x.topics.filter(t=>best(t.id)>=75).length,0);
        const card=`<div class="subj sj-isl" id="islbtn" role="button" tabindex="0" onclick="islOpen()" onkeydown="if(event.key==='Enter')islOpen()">
        ${["🌙","⭐","🕋","📖"].map((e,i)=>`<span class="dc" style="left:${[4,82,3,84][i]}%;top:${[4,4,50,50][i]}%" aria-hidden="true">${e}</span>`).join("")}
        <span class="big">☪️</span><h2>${T_("Islam","الإسلام")}</h2><div class="o">${T_("الإسلام","Islam")}</div><div class="pg">📖 ${T_("Quran, prophets, learn Islam","القرآن والأنبياء وتعلّم الإسلام")} · ✔ ${dn}/${tot}</div></div>`;
        const lib=g.querySelector(".sj-lib");
        if(lib)lib.insertAdjacentHTML("afterend",card);else g.insertAdjacentHTML("beforeend",card);
      }
    }
  }catch(e){}
  return r;
};
EDU.islam={D,find,best};
}catch(err){console.error("islam17 failed",err)}
})();
