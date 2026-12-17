/* WORLD OF EDUCATION 1.0 - Learn Science / Learn English: animated bilingual lessons (same player style as Learn Math).
Lessons come from the content files: world.lessons = [lesson, ...] (or subject.lessons[worldId]).
A lesson is accepted in these shapes (see norm()):
{ic, t:"en|ar" | {en,ar} | [en,ar], sc:[[en,ar,visual],...], q:[en,ar,[options],correctIndex]}   (Math-style)
{ic, t/n/title, scenes|steps|sc:[{en,ar,vis|v|visual|e}|[en,ar,vis]], q|quiz:{p|q,opts|o,a}|[...]}   (the Science/English files use {ic,t,steps:[{e,en,ar}],q:{p,o,a}})
visual = html string, or a function returning html (called at draw time), or an emoji string.
Loaded after subjects15.js. */
(function(){"use strict";
try{
const EDU=window.EDU,H=EDU.h;
const bil=x=>{if(x==null)return{en:"",ar:""};if(typeof x==="string"){const i=x.indexOf("|");return i<0?{en:x,ar:x}:{en:x.slice(0,i),ar:x.slice(i+1)||x.slice(0,i)}}if(Array.isArray(x))return{en:String(x[0]),ar:String(x[1]!=null?x[1]:x[0])};return{en:x.en!=null?x.en:"",ar:x.ar!=null?x.ar:(x.en||"")}};
const cache=new WeakMap();
function norm(raw){
if(!raw)return null;if(cache.has(raw))return cache.get(raw);
const sc=(raw.sc||raw.scenes||raw.steps||[]).map(x=>{
if(Array.isArray(x))return{en:x[0],ar:x[1],vis:x[2],ex:x[3]||""};
const t=bil(x.t!=null?x.t:x.text!=null?x.text:x.cap);
return{en:x.en!=null?x.en:t.en,ar:x.ar!=null?x.ar:t.ar,vis:x.vis!=null?x.vis:x.v!=null?x.v:x.visual!=null?x.visual:x.e!=null?x.e:x.ic,ex:x.ex||""};
});
let q=raw.q||raw.quiz,Q;
if(Array.isArray(q)){
Q={en:q[0],ar:q[1],opts:(q[2]||[]).map(bil),a:q[3]|0};
}else if(q){
const p=bil(q.p!=null?q.p:q.q!=null?q.q:q.prompt);
let opts,a;
if(typeof q.opts==="string"){opts=q.opts.split(";").map(bil);a=0}else{opts=(q.opts||q.options||q.o||[]).map(bil);a=q.a!=null?q.a:q.ans!=null?q.ans:0}
if(typeof a==="string"){const k=opts.findIndex(o=>o.en===a||o.ar===a);a=k<0?0:k}
Q={en:p.en,ar:p.ar,opts,a:a|0};
}
const n={ic:raw.ic||"📘",title:bil(raw.t!=null?raw.t:raw.n!=null?raw.n:raw.title),sc,q:Q};
cache.set(raw,n);return n;
}
const lessonsOf=(s,W)=>{
let L=W.lessons;if(!L&&s.lessons)L=s.lessons[W.id];
return Array.isArray(L)?L.map(norm).filter(l=>l&&l.sc.length):[];
};
EDU.lessonsOf=lessonsOf;
EDU.lessonCount=W=>lessonsOf(W.subj,W).length;
EDU.learnCount=s=>s.worlds.reduce((n,W)=>n+lessonsOf(s,W).length,0);
const key=(W,l)=>W.id+"_"+l;
const done=(W,l)=>!!(S.edu&&S.edu.learn&&S.edu.learn[key(W,l)]);
let LS=null;
function stopL(){try{if(LS&&LS.tm)clearTimeout(LS.tm)}catch(e){}if(LS)LS.tm=null;try{speechSynthesis.cancel()}catch(e){}}
EDU.stopLearn=function(){stopL();LS=null};
EDU.lessonState=()=>LS;
const visHtml=(l,sc)=>{
const h=visHtml0(l,sc);
return sc.ex?h+`<div class="lex it" style="--i:2" dir="ltr">${sc.ex}</div>`:h;
};
const visHtml0=(l,sc)=>{
let v=sc.vis;if(typeof v==="function"){try{v=v()}catch(e){v=""}}
if(v==null||v==="")return`<div class="lbig"><span class="it" style="--i:0">${l.ic}</span></div>`;
v=String(v);
// a few emoji (no tags) are shown one after another
if(v.indexOf("<")<0&&v.length<60){const t=v.replace(/\s+/g,""),seg=typeof Intl!=="undefined"&&Intl.Segmenter?Array.from(new Intl.Segmenter().segment(t),x=>x.segment):Array.from(t);
if(seg.length===1)return`<div class="lbig"><span class="it ebig" style="--i:0">${seg[0]}</span></div>`;
return`<div class="lrow">${seg.map((c,i)=>`<span class="it" style="--i:${i}">${c}</span>`).join("")}</div>`}
return v;
};
const css=`.lex{font-size:1.5rem;font-weight:bold;color:var(--gold);background:#0000003a;border-radius:14px;padding:8px 16px;text-align:center;max-width:100%}.ebig{font-size:5.2rem;animation:lpop .6s forwards,lbob 2s ease-in-out .8s infinite!important}.lessonw{border-radius:18px;padding:12px;margin:12px 0;background:linear-gradient(135deg,var(--g1),var(--g2));box-shadow:0 6px 18px #0005}.lessonw h2{margin:0 0 8px;color:#fff}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

window.eduLearn=function(sid){
stopL();LS=null;H.stopAll();try{gold(false)}catch(e){}G=null;H.SUBJ=sid;
const s=H.sub(sid);S.edu=S.edu||{};H.ed();
const grp=H.SECS.map(c=>({c,ws:s.worlds.filter(W=>W.sec===c.id&&lessonsOf(s,W).length)})).filter(g=>g.ws.length);
app.innerHTML=hud()+`<div class="logo" style="font-size:clamp(1.6rem,6vw,2.6rem)">📚 ${T(`Learn ${s.name.en}`,`تعلّم ${s.name.ar}`)}</div><div class="sub">${T("Pick your grade, watch the lesson, then try a question!","اختر صفّك، شاهد الدرس، ثم جرّب سؤالاً!")}</div>`+
grp.map(g=>`<div class="lgrp" style="--g1:${g.c.c1};--g2:${g.c.c2}"><h2>${g.c.ic} ${tr(g.c.name)}</h2><div class="lgrid">${g.ws.map(W=>{const L=lessonsOf(s,W),d=L.filter((_,i)=>done(W,i)).length;return`<div class="lgrade" data-w="${W.id}" onclick="eduLearnWorld('${sid}',${W.wi})"><div class="big">${W.icon}</div><b>${tr(W.grade)}</b><small>${d}/${L.length} ${T("lessons","دروس")}</small></div>`}).join("")}</div></div>`).join("")+
`<div class="center"><button class="btn alt" onclick="home()">⬅ ${T("Back","رجوع")}</button></div>`;
try{window.scrollTo(0,0)}catch(e){}
};
window.eduLearnWorld=function(sid,wi){
stopL();LS=null;H.stopAll();G=null;H.SUBJ=sid;
const s=H.sub(sid),W=s.worlds[wi],L=lessonsOf(s,W);
app.innerHTML=hud()+`<div class="logo" style="font-size:clamp(1.5rem,6vw,2.4rem)">${W.icon} ${tr(W.grade)}</div><div class="sub">${tr(W.name)} · ${T("Pick a lesson and press play!","اختر درساً واضغط تشغيل!")}</div>`+
L.map((l,i)=>`<div class="lcard" data-l="${i}" onclick="eduLesson('${sid}',${wi},${i})"><span class="big">${l.ic}</span><b>${T(l.title.en,l.title.ar)}</b><span>${done(W,i)?"✅":"▶️"}</span></div>`).join("")+
`<div class="center"><button class="btn alt" onclick="eduLearn('${sid}')">⬅ ${T("All grades","كل الصفوف")}</button></div>`;
try{window.scrollTo(0,0)}catch(e){}
};
window.eduLesson=function(sid,wi,li){stopL();H.SUBJ=sid;const s=H.sub(sid),W=s.worlds[wi];LS={sid,wi,li,s,W,l:lessonsOf(s,W)[li],s0:0,auto:true,tm:null};drawL()};
function drawL(){
const {l,W,wi,sid}=LS,n=l.sc.length,sc=l.sc[LS.s0],last=LS.s0>=n-1;
app.innerHTML=hud()+`<div class="card lrn"><div class="lt">${l.ic} ${T(l.title.en,l.title.ar)}</div><div class="stage" id="lstage">${visHtml(l,sc)}</div><div class="cap" id="lcap">${T(sc.en,sc.ar)}</div><div class="dots">${l.sc.map((_,i)=>`<i class="${i<=LS.s0?"on":""}"></i>`).join("")}</div>
<div class="center"><button class="btn alt" onclick="eduLPrev()" aria-label="Back">◀</button><button class="btn green" onclick="eduLAuto()" id="lauto">${LS.auto?"⏸":"▶"}</button><button class="btn alt" onclick="eduLReplay()" aria-label="Replay">🔁</button><button class="btn alt" onclick="eduLSay()" aria-label="Read aloud">🔊</button><button class="btn" id="lnext" onclick="eduLNext()">${last?T("Try a question","جرّب سؤالاً")+" ❓":T("Next","التالي")+" ▶"}</button></div>
<div class="center"><button class="btn red" onclick="eduLearnWorld('${sid}',${wi})">✖ ${T("Close","إغلاق")}</button></div></div>`;
sched();
}
function sched(){
if(!LS)return;if(LS.tm)clearTimeout(LS.tm);LS.tm=null;if(!LS.auto)return;
const l=LS.l,sc=l.sc[LS.s0];if(LS.s0>=l.sc.length-1)return;
const ms=Math.max(5500,T(sc.en,sc.ar).length*85);
LS.tm=setTimeout(()=>{if(!LS||!document.getElementById("lstage"))return;LS.s0++;drawL()},ms);
}
window.eduLPrev=function(){if(LS&&LS.s0>0){LS.s0--;drawL()}};
window.eduLNext=function(){if(!LS)return;if(LS.s0<LS.l.sc.length-1){LS.s0++;drawL()}else quiz()};
window.eduLReplay=function(){if(LS)drawL()};
window.eduLAuto=function(){if(!LS)return;LS.auto=!LS.auto;const b=document.getElementById("lauto");if(b)b.textContent=LS.auto?"⏸":"▶";sched()};
window.eduLSay=function(){try{const c=document.getElementById("lcap");if(!c)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(c.textContent);u.lang=LANG==="ar"?"ar-SA":"en-US";u.rate=.9;speechSynthesis.speak(u)}catch(e){}};
/* English lessons have no quiz of their own: ask one question from the same world instead */
function fallbackQ(W){
const all=[];W.steps.forEach(x=>x.q.forEach(r=>all.push(r)));if(!all.length)return null;
const r=all[Math.floor(Math.random()*all.length)],opts=[r[2],...String(r[3]).split(";")];
for(let i=opts.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[opts[i],opts[j]]=[opts[j],opts[i]]}
const p=bil(r[0]);
return{en:p.en,ar:p.ar,opts:opts.map(bil),a:opts.indexOf(r[2]),html:true};
}
function quiz(){
stopL();const {l,sid,wi}=LS;if(!l.q)LS.fq=LS.fq||fallbackQ(LS.W);const q=l.q||LS.fq;
if(!q||!q.opts.length){const x=finishL();app.innerHTML=hud()+`<div class="card lrn center"><h2>🎉 ${T("Lesson finished!","انتهى الدرس!")}${x}</h2><button class="btn red" onclick="eduLearnWorld('${sid}',${wi})">📚 ${T("All lessons","كل الدروس")}</button></div>`;return}
app.innerHTML=hud()+`<div class="card lrn"><div class="lt">❓ ${T("Your turn!","دورك!")}</div><div class="lq">${T(q.en,q.ar)}</div><div class="lopts">${q.opts.map((o,i)=>`<button class="btn alt lopt" onclick="eduLAns(${i},this)">${T(o.en,o.ar)}</button>`).join("")}</div><div class="cap" id="lmsg"></div>
<div class="center" id="lend"><button class="btn" onclick="eduLesson('${sid}',${wi},${LS.li})">🔁 ${T("Watch again","شاهد مرة أخرى")}</button><button class="btn red" onclick="eduLearnWorld('${sid}',${wi})">✖ ${T("Close","إغلاق")}</button></div></div>`;
}
function finishL(){
const {l,W,s,sid,wi,li}=LS,e=H.ed();let extra="";
if(!e.learn[key(W,li)]){e.learn[key(W,li)]=1;S.points+=50;S.gems+=1;extra=" +50 ⭐ +1 💎"}
if(s.worlds.every(x=>lessonsOf(s,x).every((_,i)=>e.learn[key(x,i)])))H.eAward(s,"ln_"+s.id);
save();return extra;
}
window.eduLAns=function(i,b){
if(!LS)return;const {l,sid,wi,li,W}=LS,q=l.q||LS.fq,m=document.getElementById("lmsg");
if(i===q.a){
document.querySelectorAll(".lopt").forEach(x=>x.disabled=true);b.classList.add("ok");
const extra=finishL();m.innerHTML=`🎉 ${T("Correct!","صحيح!")}${extra}`;
const L=lessonsOf(LS.s,W),e=document.getElementById("lend");
e.innerHTML=(L[li+1]?`<button class="btn green" onclick="eduLesson('${sid}',${wi},${li+1})">${T("Next lesson","الدرس التالي")} ▶</button>`:"")+`<button class="btn alt" onclick="eduLesson('${sid}',${wi},${li})">🔁 ${T("Watch again","شاهد مرة أخرى")}</button><button class="btn red" onclick="eduLearnWorld('${sid}',${wi})">📚 ${T("All lessons","كل الدروس")}</button>`;
}else{b.disabled=true;b.classList.add("bad");m.textContent=T("Not quite. Try again! 💪","ليس تماماً. حاول مرة أخرى! 💪")}
};
}catch(err){console.error("learn15 failed",err)}
})();
