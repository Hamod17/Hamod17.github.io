/* WORLD OF EDUCATION 1.0 - subjects: colourful background, subject picker, and the shared engine for Science and English.
Loaded after all the Math add-ons. Content files (science15.js, english15.js) call EDU.reg({...}). */
(function(){"use strict";
try{
const REG=[];
const EDU=window.EDU={subjects:REG,reg(s){normalizeSub(s);REG.push(s);REG.sort((a,b)=>a.ord-b.ord)}};
let SUBJ=null,EG=null,ET=null;
const other=()=>LANG==="ar"?"en":"ar";

/* ---------- colourful animated background (compositor-only animation, no heavy filters) ---------- */
const st=document.createElement("style");
st.textContent=`
html body,html[lang=ar] body{background:#2b1a9e!important}
#bgfx{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none;background:linear-gradient(135deg,#2b1a9e 0%,#7a1fa2 38%,#b0236b 68%,#0b5fa5 100%)}
#bgfx::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#14084a40,#14084a10 40%,#14084a50)}
#bgfx .bl{position:absolute;border-radius:50%;will-change:transform;opacity:.8}
#bgfx .b1{width:70vmax;height:70vmax;left:-20vmax;top:-20vmax;background:radial-gradient(circle,#ff3d9a 0%,#ff3d9a00 66%);animation:bga 38s ease-in-out infinite alternate}
#bgfx .b2{width:65vmax;height:65vmax;right:-22vmax;top:-10vmax;background:radial-gradient(circle,#18e0c8 0%,#18e0c800 66%);animation:bgb 46s ease-in-out infinite alternate}
#bgfx .b3{width:75vmax;height:75vmax;left:10vmax;bottom:-35vmax;background:radial-gradient(circle,#ffb020 0%,#ffb02000 64%);animation:bgc 52s ease-in-out infinite alternate}
#bgfx .b4{width:60vmax;height:60vmax;right:-18vmax;bottom:-22vmax;background:radial-gradient(circle,#3d8bff 0%,#3d8bff00 66%);animation:bga 44s ease-in-out infinite alternate-reverse}
#bgfx .b5{width:45vmax;height:45vmax;left:35vw;top:25vh;background:radial-gradient(circle,#9b5cff 0%,#9b5cff00 66%);animation:bgb 60s ease-in-out infinite alternate-reverse}
#bgfx .em{position:absolute;font-size:2.2rem;opacity:.3;will-change:transform;animation:bgf 14s ease-in-out infinite alternate}
@keyframes bga{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(22vw,16vh,0) scale(1.18)}}
@keyframes bgb{from{transform:translate3d(0,0,0) scale(1.1)}to{transform:translate3d(-24vw,20vh,0) scale(.92)}}
@keyframes bgc{from{transform:translate3d(0,0,0) scale(.95)}to{transform:translate3d(-18vw,-18vh,0) scale(1.2)}}
@keyframes bgf{from{transform:translate3d(0,0,0) rotate(-10deg)}to{transform:translate3d(14px,-46px,0) rotate(12deg)}}
@media (prefers-reduced-motion:reduce){#bgfx .bl,#bgfx .em{animation:none!important}}
.subjs{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px;margin:18px 0}
.subj{position:relative;overflow:hidden;border-radius:28px;padding:26px 14px 20px;min-height:250px;text-align:center;cursor:pointer;border:4px solid #ffffff88;color:#fff;box-shadow:0 10px 26px #0006;transition:.15s;font:inherit}
.subj:hover{transform:translateY(-6px) scale(1.03)}
.subj:focus-visible{outline:4px solid #fff}
.subj>*{position:relative;z-index:1}
.subj .big{font-size:4.6rem;line-height:1.1;display:block}
.subj h2{font-size:2rem;margin:6px 0 0;text-shadow:0 2px 0 #0004}
.subj .o{font-size:1.25rem;opacity:.92;font-weight:bold}
.subj .pg{font-size:.9rem;margin-top:8px;opacity:.95}
.subj .dc{position:absolute;z-index:0;font-size:1.8rem;opacity:.3;pointer-events:none}
.sj-math{background:linear-gradient(135deg,#4cc9f0,#2f5be8 60%,#5b21b6)}
.sj-sci{background:linear-gradient(135deg,#43e97b,#0a9a6a 60%,#087b8f)}
.sj-eng{background:linear-gradient(135deg,#ffb347,#f0447d 60%,#a02fd1)}
.subhead{text-align:center;font-size:clamp(1.4rem,5vw,2.2rem);font-weight:900;text-shadow:0 3px 0 #0005;margin:.2em 0}
.edq{font-size:clamp(1.2rem,4.6vw,1.9rem);text-align:center;padding:18px 8px 10px;font-weight:bold;line-height:1.6}
.edq .pass{display:block;font-size:clamp(1rem,3.6vw,1.3rem);font-weight:normal;background:#0000002e;border-radius:14px;padding:10px 14px;margin-bottom:10px;line-height:1.7;direction:ltr;text-align:left}
.eopt{font-size:clamp(1.05rem,4vw,1.45rem)!important;min-height:64px}
.eopt bdi{unicode-bidi:isolate}
.edbtn{margin-top:6px}
.sjbar{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:6px 0}
html body.goldw{background:radial-gradient(circle at 20% 0%,#fff6bf,#ffd700 45%,#c98a00 100%) fixed!important}
body.goldw #bgfx{display:none}
body.goldw .edq,body.goldw .subhead{color:#3a2000;text-shadow:none}
body.goldw .eopt{color:#3a2000;background:#ffffffaa;border-color:#b8860b}
body.goldw .eopt.right{color:#073;background:var(--green)}body.goldw .eopt.wrong{color:#fff;background:var(--red)}
`;
document.head.appendChild(st);
(function bg(){
const d=document.createElement("div");d.id="bgfx";d.setAttribute("aria-hidden","true");
let h='<i class="bl b1"></i><i class="bl b2"></i><i class="bl b3"></i><i class="bl b4"></i><i class="bl b5"></i>';
const em=["🔬","📖","🔢","⭐","🌈","🧪","✏️","🪐","🦋","🔤","🌍","💡","🎈","🧠"];
em.forEach((e,i)=>{h+=`<span class="em" style="left:${(i*37+8)%94}%;top:${(i*53+11)%88}%;animation-duration:${11+(i%5)*3}s;animation-delay:-${i*1.7}s;font-size:${1.6+(i%4)*.6}rem">${e}</span>`});
d.innerHTML=h;document.body.insertBefore(d,document.body.firstChild);
})();


/* ---------- registry normalisation ---------- */
const bi2=s=>{const i=s.indexOf("|");return i<0?{en:s,ar:s}:{en:s.slice(0,i),ar:s.slice(i+1)}};
const SECS=[
{id:1,ic:"🧸",name:{en:"Preschool",ar:"ما قبل المدرسة"},c1:"#ff7eb6",c2:"#ff9a5c",deco:["🧸","🎈","🌈","🍭","⭐"]},
{id:2,ic:"🎨",name:{en:"Kindergarten",ar:"رياض الأطفال"},c1:"#ffd23f",c2:"#ff8c00",deco:["🎨","🖍️","🧩","🦄","🌻"]},
{id:3,ic:"📚",name:{en:"Elementary School",ar:"المرحلة الابتدائية"},c1:"#3ddc84",c2:"#0a8f5a",deco:["📚","✏️","🔢","🚀","🍎"]},
{id:4,ic:"🧪",name:{en:"Middle School",ar:"المرحلة المتوسطة"},c1:"#4cc9f0",c2:"#1565c0",deco:["🧪","🔬","📐","🧬","🔭"]},
{id:5,ic:"🎓",name:{en:"High School",ar:"المرحلة الثانوية"},c1:"#a06cd5",c2:"#3a0ca3",deco:["🎓","💡","📊","⚛️","🧠"]}];
const FIX15=[1,2,2,3,3,3,3,3,4,4,4,5,5,5,5];
function secOfWorld(s,i){
const W=s.worlds[i];
if(W.sec>=1&&W.sec<=5)return W.sec|0;
if(s.worlds.length===15)return FIX15[i];
const g=(W.grade&&W.grade.en)||"";
let m;
if(/pre-?\s*kg/i.test(g))return 1;
if(/\bkg\b|kindergarten/i.test(g))return 2;
if((m=/grades?\s*(\d+)/i.exec(g))){const n=+m[1];return n<=5?3:n<=8?4:5}
return Math.min(5,1+Math.floor(i/Math.max(1,s.worlds.length/5)));
}
function secretBank(s){
const c=s.secret;
if(c&&Array.isArray(c.steps)&&c.steps.length){const L=[];c.steps.forEach(x=>x.q.forEach(q=>L.push(q)));return L}
if(Array.isArray(c)&&c.length)return c;
if(c&&Array.isArray(c.q)&&c.q.length)return c.q;
if(c&&Array.isArray(c.bank)&&c.bank.length)return c.bank;
if(Array.isArray(s.secretBank)&&s.secretBank.length)return s.secretBank;
// fallback: the hardest questions we have (the last worlds)
const L=[];s.worlds.slice(-3).forEach(W=>W.steps.forEach(x=>x.q.forEach(q=>L.push(q))));
return L.slice(-40);
}
function buildSecret(s){
const bank=secretBank(s),c=(s.secret&&!Array.isArray(s.secret))?s.secret:{};
const nm=c.name||(s.secretName)||{en:`Secret Owner World · ${s.name.en}`,ar:`عالم المالك السري · ${s.name.ar}`};
const per=Math.max(4,Math.ceil(bank.length/5)),steps=[];
if(c.steps&&c.steps.length)c.steps.forEach((x,i)=>steps.push({n:x.n||{en:`Secret level ${i+1}`,ar:`المستوى السري ${i+1}`},ic:x.ic||"🗝️",tip:x.tip||{en:"Read slowly and think like a champion! 👑",ar:"اقرأ ببطء وفكّر مثل البطل! 👑"},q:x.q}));
else for(let i=0;i<bank.length;i+=per){
const q=bank.slice(i,i+per);if(q.length<4&&steps.length)steps[steps.length-1].q.push(...q);else steps.push({n:{en:`Secret level ${steps.length+1}`,ar:`المستوى السري ${steps.length+1}`},ic:["🗝️","💎","🔮","🏺","🧿","⚜️"][steps.length%6],tip:{en:"Read slowly and think like a champion! 👑",ar:"اقرأ ببطء وفكّر مثل البطل! 👑"},q});
}
return{id:c.id||s.id+"X",icon:c.icon||"👑",cls:c.cls||"w15",name:nm,grade:c.grade||{en:"👑 OWNER",ar:"👑 المالك"},boss:c.boss||{en:"The Golden Dragon",ar:"التنين الذهبي"},bossIcon:c.bossIcon||"🐲",steps,secret:true,subj:s};
}
function normalizeSub(s){
if(!s.tag)s.tag={en:"",ar:""};
s.worlds.forEach((W,i)=>{W.subj=s;W.wi=i;W.sec=secOfWorld(s,i);if(!W.grade)W.grade=W.name});
s.sw=buildSecret(s);
// fake entry so the original multiplayer lobby code can find this world by its id
try{s.worlds.concat([s.sw]).forEach(W=>{WORLDS[W.id]={icon:W.icon,name:W.name,grade:W.grade,steps:[],boss:W.boss,bossIcon:W.bossIcon,edu:true}})}catch(e){}
}

/* ---------- helpers ---------- */
const lt=s=>{if(typeof s!=="string")return"";const i=s.indexOf("|");return i<0?s:(LANG==="ar"?(s.slice(i+1)||s.slice(0,i)):s.slice(0,i))};
const sub=id=>REG.find(s=>s.id===id);
function ed(){if(!S.edu||typeof S.edu!=="object")S.edu={};["done","stars","badges","learn","daily"].forEach(k=>{if(!S.edu[k]||typeof S.edu[k]!=="object")S.edu[k]={}});return S.edu}
const eDone=k=>!!(S.edu&&S.edu.done&&S.edu.done[k]);
const eStars=k=>(S.edu&&S.edu.stars&&S.edu.stars[k])||0;
const nSteps=W=>W.steps.length;           // steps before the boss; the boss has index nSteps
const worldAt=(s,wi)=>wi>=s.worlds.length?s.sw:s.worlds[wi];
const findW=id=>{for(const s of REG){for(const W of s.worlds)if(W.id===id)return{s,W,wi:W.wi};if(s.sw.id===id)return{s,W:s.sw,wi:s.worlds.length}}return null};
const wDone=W=>eDone(W.id+"_"+nSteps(W));
const wUnlocked=(s,wi)=>isOwner()||wi===0||wDone(s.worlds[wi-1]);
const sUnlocked=(s,wi,si)=>isOwner()||(wUnlocked(s,wi)&&(si===0||eDone(s.worlds[wi].id+"_"+(si-1))));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function subProgress(s){let n=0,t=0;s.worlds.forEach(W=>{for(let i=0;i<=nSteps(W);i++){t++;if(eDone(W.id+"_"+i))n++}});return{n,t}}
const DAILY_BADGES=[[7,"d7","🔥",{en:"Explorer",ar:"مستكشف"}],[14,"d14","⚡",{en:"Master",ar:"أستاذ"}],[30,"d30","💎",{en:"Legend",ar:"أسطورة"}],[100,"d100","👑",{en:"Emperor",ar:"إمبراطور"}],[365,"d365","🌌",{en:"Genius",ar:"عبقري"}]];
const badgeCache=new Map();
function allBadges(s){
if(badgeCache.has(s.id))return badgeCache.get(s.id);
const L=[];
s.worlds.forEach(W=>{
W.steps.forEach((x,i)=>L.push({id:W.id+"_"+i,w:W.id,ic:x.ic||"⭐",n:{en:`${W.grade.en}: ${x.n.en}`,ar:`${W.grade.ar}: ${x.n.ar}`},d:{en:`Clear step ${i+1} in ${W.name.en}`,ar:`اجتز الخطوة ${i+1} في ${W.name.ar}`}}));
L.push({id:W.id+"_boss",w:W.id,ic:W.bossIcon,n:{en:`${W.boss.en} Champion`,ar:`بطل ${W.boss.ar}`},d:{en:`Beat the ${W.name.en} boss`,ar:`اهزم زعيم ${W.name.ar}`}});
});
L.push({id:"p_"+s.id,ic:"🎓",n:{en:`Perfect ${s.name.en} Boss`,ar:`زعيم ${s.name.ar} بدرجة كاملة`},d:{en:"Score 10/10 on a boss",ar:"احصل على 10/10 في معركة زعيم"}});
L.push({id:"m_"+s.id,ic:s.ic,n:{en:`${s.name.en} Master`,ar:`سيّد ${s.name.ar}`},d:{en:`Beat every boss in ${s.name.en}`,ar:`اهزم كل الزعماء في ${s.name.ar}`}});
L.push({id:"st_"+s.id,ic:"🔥",n:{en:`${s.name.en} Streak Master`,ar:`بطل تتابع ${s.name.ar}`},d:{en:"Get 9 correct answers in a row",ar:"أجب 9 إجابات صحيحة متتالية"}});
L.push({id:"ln_"+s.id,ic:"📚",n:{en:`${s.name.en} Scholar`,ar:`دارس ${s.name.ar}`},d:{en:`Finish every ${s.name.en} lesson`,ar:`أنهِ كل دروس ${s.name.ar}`}});
DAILY_BADGES.forEach(([n,id,ic,nm])=>L.push({id:id+"_"+s.id,ic,n:{en:`${s.name.en} ${nm.en}`,ar:`${nm.ar} ${s.name.ar}`},d:{en:`Keep a ${n}-day ${s.name.en} daily challenge streak`,ar:`حافظ على سلسلة تحدٍّ يومي في ${s.name.ar} لمدة ${n} يوماً`}}));
L.push({id:"ow_"+s.id,ic:"👑",n:{en:`${s.name.en} OWNER`,ar:`مالك ${s.name.ar}`},d:{en:"Exclusive badge of the website owner",ar:"وسام حصري لمالك الموقع"}});
badgeCache.set(s.id,L);return L;
}
function eAward(s,id){
const e=ed();if(e.badges[id])return;
const b=allBadges(s).find(x=>x.id===id);if(!b)return;
e.badges[id]=1;toast(`🏅 ${T("Badge unlocked","وسام جديد")}: ${tr(b.n)}`);
}
/* old builds had 6 (Science) / 7 (English) steps in sc1-3 / en1-3 and the boss at that index; the boss now sits after 8 steps */
const LEGACY_BOSS={sc1:6,sc2:6,sc3:6,en1:7,en2:7,en3:7};   // boss index in the first Science/English build
function migrateEdu(){
try{
const e=S.edu;if(!e||!e.badges||!e.done)return;let ch=false;
REG.forEach(s=>s.worlds.forEach(W=>{
const L=LEGACY_BOSS[W.id],n=nSteps(W);
if(L===undefined||L>=n||!e.badges[W.id+"_boss"])return;
if(!e.done[W.id+"_"+n]){e.done[W.id+"_"+n]=1;e.stars[W.id+"_"+n]=Math.max(e.stars[W.id+"_"+n]||0,e.stars[W.id+"_"+L]||1);ch=true}
if(e.done[W.id+"_"+L]&&!e.badges[W.id+"_"+L]){delete e.done[W.id+"_"+L];delete e.stars[W.id+"_"+L];ch=true}
}));
if(ch)save();
}catch(x){}
}
function ownerEdu(){
try{
if(!isOwner())return;
const e=ed();let ch=false;
REG.forEach(s=>{
s.worlds.forEach(W=>{for(let i=0;i<=nSteps(W);i++){const k=W.id+"_"+i;if(!e.done[k]){e.done[k]=1;ch=true}if((e.stars[k]||0)<3){e.stars[k]=3;ch=true}}});
allBadges(s).forEach(b=>{if(!e.badges[b.id]){e.badges[b.id]=1;ch=true}});
const d=e.daily[s.id]=e.daily[s.id]&&typeof e.daily[s.id]==="object"?e.daily[s.id]:{};
if((d.streak||0)<999999){d.streak=999999;ch=true}if((d.best||0)<999999){d.best=999999;ch=true}
});
if(ch)save();
}catch(x){}
}
EDU.h={migrate:migrateEdu,sub,ed,eDone,eStars,nSteps,worldAt,findW,wDone,wUnlocked,sUnlocked,shuffle,subProgress,allBadges,eAward,ownerEdu,lt,SECS,DAILY_BADGES,get SUBJ(){return SUBJ},set SUBJ(v){SUBJ=v},stopAll:()=>stopAll()};

/* ---------- screens ---------- */
function stopAll(){try{clearTimer()}catch(e){}clearInterval(ET);ET=null;EG=null;try{if(EDU.stopLearn)EDU.stopLearn()}catch(e){}}
const mathSteps=()=>Object.keys(S.done||{}).filter(k=>S.done[k]).length;
function subjectPick(){
stopAll();G=null;gold(false);migrateEdu();
try{ownerEdu()}catch(e){}
const cards=[
{id:"math",cls:"sj-math",ic:"🔢",n:{en:"Math",ar:"الرياضيات"},pg:`✅ ${mathSteps()} ${T("steps cleared","خطوات منجزة")}`,deco:["➕","➗","📐","🔟"]},
...REG.map(s=>{const p=subProgress(s);return{id:s.id,cls:s.cls,ic:s.ic,n:s.name,pg:`✅ ${p.n}/${p.t} ${T("steps cleared","خطوات منجزة")}`,deco:s.deco||["⭐","✨"]}})
];
app.innerHTML=`${hud()}<div class="logo">${T("WORLD OF EDUCATION 1.0","عالم التعليم 1.0")}</div>
<div class="sub">${T("Pick a subject and start learning!","اختر مادة وابدأ التعلّم!")}</div>
<div class="subjs">${cards.map(c=>`<div class="subj ${c.cls}" role="button" tabindex="0" onclick="subjectOpen('${c.id}')" onkeydown="if(event.key==='Enter')subjectOpen('${c.id}')">
${c.deco.map((e,i)=>`<span class="dc" style="left:${[4,82,3,84][i%4]}%;top:${[4,4,50,50][i%4]}%" aria-hidden="true">${e}</span>`).join("")}
<span class="big">${c.ic}</span><h2>${tr(c.n)}</h2><div class="o">${c.n[other()]}</div><div class="pg">${c.pg}</div></div>`).join("")}</div>
<div class="center">
<button class="btn green" onclick="shop()">🛒 ${T("Shop","المتجر")}</button>
<button class="btn alt" onclick="eduRules()">📜 ${T("How to play","كيف تلعب")}</button>
<button class="btn alt" onclick="modePick()">🎮 ${S.mode==="conf"?T("Confidence","الثقة"):S.mode==="normal"?T("Normal","عادي"):T("Mode","الوضع")}</button>
<button class="btn alt" onclick="eduLang()">🌐 ${T("العربية","English")}</button>
<button class="btn" onclick="accMenu()">👤 ${ACC?esc(ACC):T("Guest","ضيف")}</button>
<button class="btn red" onclick="resetAll()">${T("Reset","إعادة تعيين")}</button></div>`;
try{window.scrollTo(0,0)}catch(e){}
}
window.subjectsHome=function(){stopAll();SUBJ=null;window.home()};
window.subjectOpen=function(id){SUBJ=id;window.home()};
window.eduLang=function(){LANG=LANG==="en"?"ar":"en";S.lang=LANG;save();applyLang();window.home()};
window.eduRules=function(){
stopAll();G=null;gold(false);
const en=`<li>🔬 <b>Science</b>, 📖 <b>English</b> and 🔢 <b>Math</b>: pick any subject from the home screen. You can switch any time with the 🧭 button.</li>
<li>Every subject has <b>15 worlds</b> in five school sections (Preschool, Kindergarten, Elementary, Middle and High School). Each world has <b>steps</b> (4 questions each) and a <b>Boss</b> (10 questions). Beat the boss to unlock the next world.</li>
<li>✅ Correct: <b>+100 points</b> and +1 💎. ❌ Wrong: <b>+10 points</b> but you lose a ❤️. 🔥 3 in a row gives <b>+50</b>.</li>
<li>💡 A hint costs <b>25 points</b>. The second hint removes two wrong answers. 🧊 Freeze stops the clock.</li>
<li>⏱️ You have <b>30 seconds</b> per question (more time for reading questions).</li>
<li>★ Get 1 to 3 stars on every step. New random questions every time you play!</li>
<li>📅 <b>Daily Challenge</b> in every subject: 5 questions a day, claim a reward and keep your 🔥 streak. 📚 <b>Learn</b> has animated lessons. 👥 <b>Multiplayer</b>: play a world with 2 to 4 friends.</li>
<li>🎮 <b>Normal</b> mode: just questions. <b>Confidence</b> mode: pick a 🎁 mystery box after each right answer.</li>
<li>💎 Gems, ⭐ points, ❤️ hearts, the shop and your account are shared by all subjects. Use <b>Save code</b> in 👤 to move your progress.</li>
<li>⌨️ Keyboard: <b>1–4</b> to answer, <b>H</b> for a hint, <b>Enter</b> for Next.</li>`;
const ar=`<li>🔬 <b>العلوم</b> و📖 <b>الإنجليزي</b> و🔢 <b>الرياضيات</b>: اختر أي مادة من الشاشة الرئيسية. يمكنك التبديل في أي وقت بزر 🧭.</li>
<li>لكل مادة <b>15 عالماً</b> في خمس مراحل دراسية (ما قبل المدرسة، رياض الأطفال، الابتدائية، المتوسطة، الثانوية). في كل عالم <b>خطوات</b> (4 أسئلة لكل خطوة) و<b>زعيم</b> (10 أسئلة). اهزم الزعيم لتفتح العالم التالي.</li>
<li>✅ إجابة صحيحة: <b>+100 نقطة</b> و+1 💎. ❌ إجابة خاطئة: <b>+10 نقاط</b> لكنك تخسر ❤️. 🔥 3 متتالية تعطي <b>+50</b>.</li>
<li>💡 التلميح يكلّف <b>25 نقطة</b>. التلميح الثاني يحذف إجابتين خاطئتين. 🧊 التجميد يوقف الساعة.</li>
<li>⏱️ لديك <b>30 ثانية</b> لكل سؤال (وقت أطول لأسئلة القراءة).</li>
<li>★ احصل على نجمة إلى 3 نجوم في كل خطوة. أسئلة عشوائية جديدة في كل مرة!</li>
<li>📅 <b>التحدي اليومي</b> في كل مادة: 5 أسئلة كل يوم، استلم مكافأتك وحافظ على سلسلة 🔥. 📚 <b>التعلّم</b> فيه دروس متحركة. 👥 <b>اللعب الجماعي</b>: العب عالماً مع 2 إلى 4 أصدقاء.</li>
<li>🎮 الوضع <b>العادي</b>: الأسئلة فقط. وضع <b>الثقة</b>: اختر 🎁 صندوقاً غامضاً بعد كل إجابة صحيحة.</li>
<li>💎 الجواهر و⭐ النقاط و❤️ القلوب والمتجر وحسابك مشتركة بين كل المواد. استخدم <b>رمز الحفظ</b> في 👤 لنقل تقدمك.</li>
<li>⌨️ لوحة المفاتيح: <b>1–4</b> للإجابة، <b>H</b> للتلميح، <b>Enter</b> للتالي.</li>`;
app.innerHTML=`${hud()}<h1 class="center">📜 ${T("How to play","كيف تلعب")}</h1><div class="card"><ul class="rules">${T(en,ar)}</ul></div>
<div class="center"><button class="btn" onclick="home()">${T("Got it!","فهمت!")}</button></div>`;
};
/* progress numbers for a world / a section */
function wStats(s,W){
let dn=0,stars=0,bd=0;const n=nSteps(W);
for(let i=0;i<=n;i++){const k=W.id+"_"+i;if(eDone(k))dn++;stars+=eStars(k)}
const e=(S.edu&&S.edu.badges)||{};
for(let i=0;i<n;i++)if(e[W.id+"_"+i])bd++;
if(e[W.id+"_boss"])bd++;
return{dn,stars,bd,tot:n+1};
}
function sStats(s,list){const t={dn:0,stars:0,bd:0,tot:0,worlds:list.length,wd:0};list.forEach(W=>{const x=wStats(s,W);t.dn+=x.dn;t.stars+=x.stars;t.bd+=x.bd;t.tot+=x.tot;if(wDone(W))t.wd++});return t}
const sbg=c=>`background:linear-gradient(135deg,${c.c1},${c.c2})`;
const decos=c=>c.deco.map((e,i)=>`<span class="dc" style="left:${8+i*21}%;top:${i%2?62:8}%;animation-delay:${i*.6}s" aria-hidden="true">${e}</span>`).join("");
const chips=t=>`<div class="chips"><span class="chip">✅ ${t.dn}/${t.tot} ${T("steps","خطوات")}</span><span class="chip">★ ${t.stars}/${t.tot*3}</span><span class="chip">🏅 ${t.bd}/${t.tot}</span></div>`;
const secWorlds=(s,k)=>s.worlds.filter(W=>W.sec===k);

function subHome(s){
stopAll();G=null;gold(false);migrateEdu();ownerEdu();
const L=allBadges(s),eb=(S.edu&&S.edu.badges)||{},nb=L.filter(b=>eb[b.id]).length,tb=L.length;
let nt=null;
for(let wi=0;wi<s.worlds.length&&!nt;wi++)for(let i=0;i<=nSteps(s.worlds[wi]);i++)if(sUnlocked(s,wi,i)&&!eDone(s.worlds[wi].id+"_"+i)){nt=[wi,i];break}
const secs=SECS.filter(c=>secWorlds(s,c.id).length);
const dc=EDU.dailyCard?EDU.dailyCard(s):"";
const lc=(EDU.learnCount&&EDU.learnCount(s)>0)?`<div class="center" style="margin:6px 0 16px"><button class="btn green learnbtn big" onclick="eduLearn('${s.id}')">📚 ${T(`Learn ${s.name.en}`,`تعلّم ${s.name.ar}`)}</button><div style="opacity:.85;font-size:.9rem">${T("Animated lessons for every grade","دروس متحركة لكل صف")}</div></div>`:"";
app.innerHTML=`${hud()}
<div class="center"><button class="btn alt" onclick="subjectsHome()">${T("⬅ Subjects","المواد ➡")}</button></div>
<div class="subhead">${s.ic} ${tr(s.name)}</div><div class="sub">${tr(s.tag)}</div>
${nt?`<div class="center"><button class="btn green" onclick="eduStart('${s.id}',${nt[0]},${nt[1]})">▶ ${T("Continue","متابعة")}: ${tr(s.worlds[nt[0]].grade)} · ${nt[1]<nSteps(s.worlds[nt[0]])?tr(s.worlds[nt[0]].steps[nt[1]].n):tr(s.worlds[nt[0]].boss)}</button></div>`:""}
${dc}${lc}
<div class="secs">${secs.map(c=>{
const ws=secWorlds(s,c.id),t=sStats(s,ws),pct=Math.round(t.dn/t.tot*100);
return`<div class="sec" style="${sbg(c)}" role="button" tabindex="0" onclick="eduSec('${s.id}',${c.id})" onkeydown="if(event.key==='Enter')eduSec('${s.id}',${c.id})" data-sec="${c.id}">${decos(c)}
<div class="big">${c.ic}</div><h2>${c.id}. ${tr(c.name)}</h2><div>${ws.map(W=>tr(W.grade)).join(" · ")}</div>
<div class="bar"><i style="width:${pct}%"></i></div><small>${t.wd}/${t.worlds} ${T("worlds cleared","عوالم منجزة")} · ${pct}%</small>${chips(t)}</div>`}).join("")}</div>
${isOwner()?`<div class="world w15 portal center" style="margin:12px 0" onclick="eduSecret('${s.id}')"><div class="big">👑</div><h2>${tr(s.sw.name)}</h2><div>🌈 ${T("Golden portal · owner only","البوابة الذهبية · للمالك فقط")}</div></div>`:""}
<div class="center" style="margin-top:14px">
<button class="btn alt" onclick="eduRules()">📜 ${T("How to play","كيف تلعب")}</button>
<button class="btn green" onclick="shop()">🛒 ${T("Shop","المتجر")}</button>
<button class="btn" onclick="eduBadges('${s.id}')">🏅 ${T("Badges","الأوسمة")} ${nb}/${tb}</button>
<button class="btn alt" onclick="eduMode()">🎮 ${S.mode==="conf"?T("Confidence","الثقة"):S.mode==="normal"?T("Normal","عادي"):T("Mode","الوضع")}</button>
<button class="btn alt" onclick="eduLang()">🌐 ${T("العربية","English")}</button>
<button class="btn" onclick="accMenu()">👤 ${ACC?esc(ACC):T("Guest","ضيف")}</button></div>`;
try{window.scrollTo(0,0)}catch(e){}
}
window.eduSec=function(sid,k){
stopAll();G=null;gold(false);
const s=sub(sid),c=SECS.find(x=>x.id===k),ws=secWorlds(s,k);if(!s||!c||!ws.length){window.home();return}
const t=sStats(s,ws);
const cards=ws.map(W=>{
const wi=W.wi,x=wStats(s,W),lk=!wUnlocked(s,wi),pv=wi?s.worlds[wi-1]:null;
return`<div class="world ${W.cls} ${lk?"locked":""}" data-w="${W.id}" onclick="${lk?"":`eduWorld('${sid}',${wi})`}">
<div class="big">${lk?"🔒":W.icon}</div><h2>${tr(W.name)}</h2><div>${tr(W.grade)} · ${T("boss","الزعيم")}: ${tr(W.boss)}</div>
<div class="bar"><i style="width:${x.dn/x.tot*100}%"></i></div>
<small>${x.dn}/${x.tot} ${T("steps","خطوات")}${lk?T(` · beat ${tr(pv.boss)} to unlock`,` · اهزم ${tr(pv.boss)} لتفتحه`):""}</small>
<div class="chips"><span class="chip">★ ${x.stars}/${x.tot*3}</span><span class="chip">🏅 ${x.bd}/${x.tot}</span></div></div>`}).join("");
app.innerHTML=`${hud()}<div class="secpage" style="${sbg(c)}">${decos(c)}
<h1 class="center">${c.ic} ${c.id}. ${tr(c.name)} · ${s.ic} ${tr(s.name)}</h1>
<div class="center"><span class="chip">⭐ ${T("Points","النقاط")}: ${isOwner()?"∞":S.points}</span> <span class="chip">💎 ${isOwner()?"∞":S.gems}</span></div>
${chips(t)}
<div class="worlds" style="margin-top:12px">${cards}</div></div>
<div class="center"><button class="btn" onclick="home()">${back()}</button></div>`;
try{window.scrollTo(0,0)}catch(e){}
};
/* world entry: solo or multiplayer, like Math */
window.eduWorld=function(sid,wi){
stopAll();G=null;const s=sub(sid),W=worldAt(s,wi);
if(W.secret){window.eduMap(sid,wi);return}
app.innerHTML=`${hud()}<h1 class="center">${W.icon} ${tr(W.name)}</h1><p class="center">${tr(W.grade)}</p>
<div class="langs">
<button class="lang m1" onclick="eduMap('${sid}',${wi})">🧍 ${T("Solo mode","اللعب الفردي")}<small>${T("Play the steps on your own","العب الخطوات وحدك")}</small></button>
<button class="lang m2" onclick="eduMulti('${W.id}')">👥 ${T("Multiplayer","اللعب الجماعي")}<small>${T("Play together with friends (2 to 4 players)","العب مع أصدقائك (من 2 إلى 4 لاعبين)")}</small></button>
</div>
<div class="center"><button class="btn" onclick="eduSec('${sid}',${W.sec})">${back()}</button></div>`;
};
window.eduMulti=function(wid){MPW=wid;window.mpMenu()};
function denyOwner(){toast(T("🔒 This world is only for the website owner","🔒 هذا العالم لمالك الموقع فقط"))}
window.eduSecret=function(sid){
if(!isOwner()){denyOwner();return}
const s=sub(sid);eAward(s,"ow_"+sid);ownerEdu();
const o=document.createElement("div");o.className="ov";o.innerHTML=`<div class="rays"></div><div class="gport"></div><h2 style="margin-top:26px;color:#ffd23f">${T("Entering the Secret Owner World…","جارٍ دخول عالم المالك السري…")}</h2>`;
o.onclick=()=>o.remove();document.body.appendChild(o);
setTimeout(()=>{o.remove();window.eduMap(sid,s.worlds.length)},1250);
};
window.eduBadges=function(id){
stopAll();gold(false);const s=sub(id),L=allBadges(s),e=(S.edu&&S.edu.badges)||{};
app.innerHTML=`${hud()}<h1 class="center">🏅 ${tr(s.name)} ${T("Badges","الأوسمة")} ${L.filter(b=>e[b.id]).length}/${L.length}</h1>
<div class="badges">${L.map(b=>`<div class="badge ${e[b.id]?"":"off"}"><span class="ic">${b.ic}</span><b>${tr(b.n)}</b><br><small>${tr(b.d)}</small></div>`).join("")}</div>
<div class="center"><button class="btn" onclick="home()">${back()}</button></div>`;
};
window.eduMap=function(sid,wi){
stopAll();G=null;const s=sub(sid),W=worldAt(s,wi),n=nSteps(W);
if(W.secret&&!isOwner()){denyOwner();window.home();return}
gold(!!W.secret);
const card=(i,name,sb)=>{const ok=W.secret?isOwner():sUnlocked(s,wi,i),k=W.id+"_"+i,d=eDone(k),stt=eStars(k)||(d?1:0),boss=i===n;
return`<div class="step ${boss?"boss":""} ${d?"done":""} ${ok?"":"locked"}" data-s="${i}" onclick="${ok?`eduStart('${sid}',${wi},${i})`:""}">${ok?(d?"✅":boss?"⚔️":"▶️"):"🔒"} ${boss?"":`${T("Step","الخطوة")} ${i+1}<br>`}<b>${name}</b><small>${sb}</small>${d?`<span class="st">${starStr(stt)}</span>`:""}</div>`};
const lessons=(!W.secret&&EDU.lessonCount&&EDU.lessonCount(W)>0)?`<button class="btn green" onclick="eduLearnWorld('${sid}',${wi})">📚 ${T("Learn","تعلّم")}</button>`:"";
app.innerHTML=`${hud()}<h1 class="center">${W.icon} ${tr(W.name)}</h1><p class="center">${tr(W.grade)} · ${W.secret?T("👑 Owner-only world","👑 عالم للمالك فقط"):T(`Beat <b>${tr(W.boss)}</b> to unlock the next world`,`اهزم <b>${tr(W.boss)}</b> لتفتح العالم التالي`)}</p>
<div class="steps">${W.steps.map((x,i)=>card(i,`${x.ic||""} ${tr(x.n)}`,T("4 questions","4 أسئلة"))).join("")}${card(n,`${W.bossIcon} ${tr(W.boss)}`,T("BOSS · 10 questions","الزعيم · 10 أسئلة"))}</div>
<div class="center" style="margin-top:14px">${lessons}${W.secret?"":`<button class="btn alt" onclick="eduWorld('${sid}',${wi})">👥 ${T("Multiplayer","اللعب الجماعي")}</button>`}<button class="btn" onclick="${W.secret?"home()":`eduSec('${sid}',${W.sec})`}">${W.secret?T("⬅ Back","رجوع ➡"):T("⬅ Worlds","العوالم ➡")}</button></div>`;
try{window.scrollTo(0,0)}catch(e){}
};
window.eduMode=function(sid,wi,si){
stopAll();G=null;
const go=sid===undefined?"home()":`eduMap('${sid}',${wi})`,args=sid===undefined?"":`,'${sid}',${wi},${si}`;
app.innerHTML=`${hud()}<h1 class="center">🎮 ${T("Choose your mode","اختر وضع اللعب")}</h1>
<div class="langs">
<button class="lang m1" onclick="eduSetMode('normal'${args})">${T("Normal mode","الوضع العادي")}<small>${T("Just the questions, no surprises","الأسئلة فقط، بدون مفاجآت")}</small></button>
<button class="lang m2" onclick="eduSetMode('conf'${args})">🎁 ${T("Confidence mode","وضع الثقة")}<small>${T("Pick a mystery box after each right answer: win or lose points!","اختر صندوقاً غامضاً بعد كل إجابة صحيحة: اربح نقاطاً أو اخسرها!")}</small></button>
</div><div class="center"><button class="btn" onclick="${go}">${back()}</button></div>`;
};
window.eduSetMode=function(m,sid,wi,si){S.mode=m;save();if(sid===undefined)window.home();else eduStart(sid,wi,si)};

/* ---------- playing ---------- */
function buildQ(raw,subj){
const opts=shuffle([raw[2],...String(raw[3]).split(";")]);
return{p:raw[0],v:raw[1]||"",c:raw[2],opts,a:opts.indexOf(raw[2]),t:raw[4]||30,ltr:!!(subj&&subj.ltrOpts)};
}
function pickQs(W,si,r){
const n=nSteps(W),rnd=r||Math.random;
const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
if(si<n)return sh(W.steps[si].q.slice()).slice(0,4);
const all=[];W.steps.forEach(x=>x.q.forEach(q=>all.push(q)));
return sh(all).slice(0,10);
}
window.eduStart=function(sid,wi,si){
const s=sub(sid),W=worldAt(s,wi);
if(W.secret&&!isOwner()){denyOwner();return}
if(!S.mode){window.eduMode(sid,wi,si);return}
if(S.hearts<=0)S.hearts=5;
stopAll();G=null;gold(!!W.secret);
EG={sid,wi,si,s,W,boss:si===nSteps(W),qs:pickQs(W,si).map(r=>buildQ(r,s)),i:0,correct:0,hints:0,locked:false,frozen:false};
save();eduQ();
};
EDU.startMP=function(wid,si,seed){
const f=findW(wid);if(!f)return false;
const r=rng(seed);
if(S.hearts<=0)S.hearts=5;
stopAll();G=null;
EG={sid:f.s.id,wi:f.wi,si,s:f.s,W:f.W,boss:si===nSteps(f.W),qs:pickQs(f.W,si,r).map(q=>buildQ(q,f.s)),i:0,correct:0,hints:0,locked:false,frozen:false,mp:true,p0:S.points};
eduQ();return true;
};
const eTip=()=>EG.boss?tr(BOSS_TIP):tr(EG.W.steps[EG.si].tip);
const bdi=(q,t)=>q.ltr?`<bdi dir="ltr">${t}</bdi>`:t;
function eduQ(){
clearInterval(ET);
const q=EG.qs[EG.i],W=EG.W;
EG.hints=0;EG.locked=false;EG.frozen=false;EG.time=q.t;
app.innerHTML=`${hud()}
<div class="card"><div class="center"><b>${tr(W.name)} · ${EG.boss?`${W.bossIcon} ${T("BOSS","الزعيم")} ${tr(W.boss)}`:`${T("Step","الخطوة")} ${EG.si+1}: ${tr(W.steps[EG.si].n)}`}</b> · ${T("Question","السؤال")} ${EG.i+1}/${EG.qs.length}</div>
<div class="timer"><i id="etbar"></i></div><div class="center">⏱️ <b id="etnum">${q.t}</b>${T("s","ث")} · 🔥 ${T("streak","التتابع")} ${S.streak%3}/3</div>
<div class="edq">${lt(q.p)}</div>${q.v?`<div class="vis" aria-hidden="true">${q.v}</div>`:""}<div class="hintbox" id="ehint" style="display:none"></div>
<div class="opts" id="eopts">${q.opts.map((o,k)=>`<button class="opt eopt" id="eo${k}" data-k="${k+1}" onclick="eduAns(${k})">${bdi(q,lt(o))}</button>`).join("")}</div>
<div class="msg" id="emsg" aria-live="polite"></div>
<div class="center" id="etools">
<button class="btn alt" id="ehb" onclick="eduHint()">💡 ${T("Hint","تلميح")} (${S.freeHints?T("free","مجاني"):"−25"})</button>
<button class="btn alt" id="efb" onclick="eduFreeze()" ${S.freezes?"":"disabled"}>🧊 ${T("Freeze","تجميد")} (${S.freezes})</button>
<button class="btn red" onclick="eduQuit()">${T("Quit","خروج")}</button></div>
<div class="center" id="enext"></div></div>`;
eTick();
ET=setInterval(()=>{if(!EG||EG.locked||EG.frozen||document.hidden)return;EG.time--;eTick();if(EG.time<=0)window.eduAns(-1);else if(EG.time<=5)sfx.low()},1000);
}
function eTick(){
const b=$("etbar");if(!b||!EG)return;const q=EG.qs[EG.i];
b.style.width=Math.max(0,EG.time/q.t*100)+"%";
b.style.background=EG.time<=10?"var(--red)":EG.time<=20?"var(--gold)":"var(--green)";
$("etnum").textContent=Math.max(0,EG.time);
}
window.eduFreeze=function(){
if(!EG||EG.locked||EG.frozen||!S.freezes)return;
S.freezes--;EG.frozen=true;save();$("efb").disabled=true;$("efb").textContent=T("🧊 Frozen!","🧊 متجمّد!");
};
window.eduHint=function(){
if(!EG||EG.locked||EG.hints>=2||!$("ehint"))return;
const q=EG.qs[EG.i];
if(S.freeHints>0)S.freeHints--;else if(!isOwner())S.points=Math.max(0,S.points-25);
EG.hints++;
const box=$("ehint");box.style.display="block";
if(EG.hints===1)box.innerHTML="💡 "+eTip();
else{
const wrong=q.opts.map((o,k)=>k).filter(k=>k!==q.a);
shuffle(wrong).slice(0,2).forEach(k=>{const e=$("eo"+k);e.disabled=true;e.classList.add("gone")});
box.textContent=T("💡💡 Two wrong answers removed!","💡💡 تم حذف إجابتين خاطئتين!");
}
save();updateHud();
$("ehb").disabled=EG.hints>=2;$("ehb").textContent=`💡 ${T("Hint","تلميح")} (${S.freeHints?T("free","مجاني"):"−25"}) ${EG.hints}/2`;
};
window.eduAns=function(k){
if(!EG||EG.locked)return;EG.locked=true;clearInterval(ET);
const q=EG.qs[EG.i],ok=k>=0&&k===q.a,own=isOwner();
document.querySelectorAll(".eopt").forEach(b=>b.disabled=true);
$("eo"+q.a).classList.add("right");
let m;
if(ok){
S.points+=100;S.gems+=1;EG.correct++;S.streak++;m=T("✅ Correct! +100 points, +1 💎","✅ إجابة صحيحة! +100 نقطة، +1 💎");
if(S.streak%3===0){S.points+=50;m+=T(" · 🔥 3 in a row! +50 bonus"," · 🔥 3 متتالية! +50 مكافأة")}
if(S.streak>=9)eAward(EG.s,"st_"+EG.s.id);
sfx.ok();
}else{
S.points+=10;if(!own)S.hearts--;S.streak=0;
if(k>=0)$("eo"+k).classList.add("wrong");
const ans=bdi(q,lt(q.c));
m=(k<0?T("⏰ Time's up! ","⏰ انتهى الوقت! "):T("❌ Not quite. ","❌ ليست صحيحة. "))+T(`The answer is ${ans}. +10 points${own?"":", −1 ❤️"}`,`الإجابة هي ${ans}. +10 نقاط${own?"":"، −1 ❤️"}`);
const box=$("ehint");box.style.display="block";box.innerHTML=T("📘 Remember: ","📘 تذكّر: ")+eTip();
sfx.bad();
}
$("emsg").innerHTML=m;save();updateHud();
const last=EG.i===EG.qs.length-1,dead=S.hearts<=0&&!own;
$("etools").style.display="none";
const act=EG.mp?(dead||last?"eduMpFinish()":"eduNext()"):(dead?"eduFail()":last?"eduFinish()":"eduNext()");
const nb=`<button class="btn green go" onclick="${act}">${dead?T("Continue","متابعة"):last?T("Finish ➜","إنهاء ⬅"):T("Next ➜","التالي ⬅")}</button>`;
if(ok&&S.mode==="conf"&&!EG.mp){
EG.nxt=nb;EG.box=[boxVal(),boxVal(),boxVal()];EG.picked=false;
$("enext").innerHTML=`<p><b>🎁 ${T("Pick a mystery box!","اختر صندوقاً غامضاً!")}</b></p><div class="boxes">${[0,1,2].map(i=>`<button class="bx" id="ebx${i}" onclick="eduBox(${i})" aria-label="${T("Box","صندوق")} ${i+1}">🎁</button>`).join("")}</div>`;
}else $("enext").innerHTML=nb;
};
window.eduMpFinish=function(){
clearInterval(ET);
if(!EG||!EG.mp)return;
G={p0:EG.p0};EG=null;mpFinish();
};
window.eduBox=function(i){
if(!EG||EG.picked)return;EG.picked=true;
const v=EG.box[i];if(!isOwner())S.points=Math.max(0,S.points+v);save();updateHud();
EG.box.forEach((x,k)=>{const b=$("ebx"+k);b.disabled=true;b.textContent=boxTxt(x);b.classList.add(x>0?"plus":x<0?"minus":"zero");if(k===i)b.classList.add("pick")});
if(v>0)sfx.ok();else if(v<0)sfx.bad();
$("emsg").textContent=v>0?T(`🎁 Lucky! +${v} points`,`🎁 محظوظ! +${v} نقطة`):v<0?T(`🎁 Oh no! −${-v} points`,`🎁 يا للأسف! −${-v} نقطة`):T("🎁 Nothing inside this time","🎁 الصندوق فارغ هذه المرة");
$("enext").insertAdjacentHTML("beforeend",EG.nxt);
};
window.eduNext=function(){EG.i++;eduQ()};
window.eduQuit=function(){
clearInterval(ET);
const d=document.createElement("div");d.id="qd";d.className="toast";d.style.top="120px";
const go=EG.mp?"mpLeave()":`eduMap(EDU.cur.sid,EDU.cur.wi)`;
d.innerHTML=T("Quit this step? Points and gems stay.","الخروج من هذه الخطوة؟ تبقى نقاطك وجواهرك.")+`<br><button class="btn red" onclick="document.getElementById('qd').remove();${go}">${T("Quit","خروج")}</button><button class="btn green" onclick="eduResume()">${T("Keep playing","أكمل اللعب")}</button>`;
EDU.cur=EG;document.body.appendChild(d);
};
window.eduResume=function(){const d=$("qd");if(d)d.remove();if(EG&&!EG.locked){clearInterval(ET);ET=setInterval(()=>{if(!EG||EG.locked||EG.frozen||document.hidden)return;EG.time--;eTick();if(EG.time<=0)window.eduAns(-1);else if(EG.time<=5)sfx.low()},1000)}};
window.eduFail=function(){
clearInterval(ET);S.hearts=5;S.streak=0;save();const {sid,wi,si,correct}=EG;
app.innerHTML=`${hud()}<div class="card center"><h1>${T("💔 Out of hearts!","💔 نفدت قلوبك!")}</h1><p>${T(`You answered ${correct} correctly. Your hearts are restored. Practise and try again!`,`أجبت ${correct} إجابات صحيحة. تمت استعادة قلوبك. تدرّب وحاول مجدداً!`)}</p>
<button class="btn green" onclick="eduStart('${sid}',${wi},${si})">${T("Try again","حاول مجدداً")}</button><button class="btn" onclick="eduMap('${sid}',${wi})">${T("World map","خريطة العالم")}</button></div>`;
EG=null;
};
window.eduFinish=function(){
clearInterval(ET);
const {sid,wi,si,boss,correct,qs,s,W}=EG,key=W.id+"_"+si,e=ed(),first=!e.done[key],n=nSteps(W),sec=!!W.secret;
e.done[key]=1;
const gain=first?(boss?15:5):0;S.gems+=gain;
const ratio=correct/qs.length,stars=ratio>=1?3:ratio>=.75?2:1;
e.stars[key]=Math.max(e.stars[key]||0,stars);
let ownTxt="";
if(sec){
if(first&&isOwner()){
const pts=boss?2000:300,gm=boss?50:5;S.points+=pts;S.gems+=gm;ownTxt=T(`👑 Owner reward: +${pts} ⭐ and +${gm} 💎`,`👑 مكافأة المالك: +${pts} ⭐ و +${gm} 💎`);
if(boss){if(!S.skins.includes("👑"))S.skins.push("👑");S.skin="👑";ownTxt+=" · "+T("You earned the golden crown avatar!","حصلت على شخصية التاج الذهبي!")}
}
}else if(boss){S.points+=500;eAward(s,W.id+"_boss");if(correct===qs.length)eAward(s,"p_"+s.id);if(s.worlds.every(x=>e.done[x.id+"_"+nSteps(x)]))eAward(s,"m_"+s.id)}
else eAward(s,key);
save();
if(boss){sfx.win();confetti()}else sfx.clear();
const nw=sec?null:s.worlds[wi+1],gemTxt=gain?` · +${gain} 💎`:"";
app.innerHTML=`${hud()}<div class="card center">
${ownTxt?`<h3 style="color:#8a5a00">${ownTxt}</h3>`:""}
${boss?`<div class="victory">🏆 ${T("VICTORY!","نصر!")}</div><h2>${T(`You defeated ${tr(W.boss)}!`,`لقد هزمت ${tr(W.boss)}!`)}</h2><p><b>${T(`+${sec?0:500} bonus points`,`+${sec?0:500} نقطة مكافأة`)}</b>${gemTxt}</p>
${correct===qs.length?`<h2 style="color:var(--gold)">${T("🎓 PERFECT 10/10! 🎓","🎓 درجة كاملة 10/10! 🎓")}</h2>`:""}
${sec?"":nw?`<p>🔓 ${T(`<b>${tr(nw.name)}</b> is now unlocked!`,`تم فتح <b>${tr(nw.name)}</b>!`)}</p>`:`<p>${T(`🎉 You finished every world in ${tr(s.name)}!`,`🎉 لقد أنهيت كل العوالم في ${tr(s.name)}!`)}</p>`}`
:`<h1>${T("🎉 Step cleared!","🎉 أحسنت! اجتزت الخطوة!")}</h1><p>${tr(W.steps[si].n)}</p>${gain?`<p>+${gain} 💎</p>`:""}`}
<div class="bigstars" aria-label="${stars}/3">${starStr(stars)}</div>
<p>${T("Score this round","درجتك في هذه الجولة")}: ${correct}/${qs.length} ${T("correct","صحيحة")} · ${T("Total","المجموع")} ⭐ ${S.points}</p>
${!boss?`<button class="btn green" onclick="eduStart('${sid}',${wi},${si+1})">${si===n-1?T("Boss fight ⚔️","معركة الزعيم ⚔️"):T("Next step ➜","الخطوة التالية ⬅")}</button>`:""}
<button class="btn alt" onclick="eduStart('${sid}',${wi},${si})">${T("Play again","العب مجدداً")}</button>
<button class="btn" onclick="eduMap('${sid}',${wi})">${T("World map","خريطة العالم")}</button><button class="btn alt" onclick="home()">${T("Home","الرئيسية")}</button></div>`;
EG=null;
};
document.addEventListener("keydown",e=>{
if(e.target&&e.target.tagName==="INPUT")return;
if(!EG||!$("eopts")||$("qd")||e.ctrlKey||e.metaKey||e.altKey)return;
const k=e.key;
if(/^[1-4]$/.test(k)){const b=$("eo"+(k-1));if(b&&!b.disabled)window.eduAns(k-1)}
else if(k==="h"||k==="H")window.eduHint();
else if((k==="Enter"||k===" ")&&!(e.target&&e.target.tagName==="BUTTON")){const n=document.querySelector("#enext .go");if(n){e.preventDefault();n.click()}}
});

/* ---------- wiring into the existing game ---------- */
const _home=window.home;
function decorateMath(){
try{
if(!document.querySelector(".secs,.worlds"))return;
const h=document.querySelector(".hud");
if(h&&!document.getElementById("subbtn"))h.insertAdjacentHTML("afterend",`<div class="center" id="subbtn"><button class="btn alt" onclick="subjectsHome()">${T("⬅ Subjects","المواد ➡")}</button></div>`);
const lg=document.querySelector(".logo");if(lg)lg.textContent=T("WORLD OF EDUCATION","عالم التعليم");
document.querySelectorAll("#app .sub").forEach(e=>{if(/MATH WORLD 1\.\d/.test(e.innerHTML))e.innerHTML=e.innerHTML.replace(/MATH WORLD 1\.\d[^<]*/,T("WORLD OF EDUCATION 1.0 · 🔢 Math","عالم التعليم 1.0 · 🔢 الرياضيات"))});
}catch(e){}
}
window.home=function(){
stopAll();
if(!S.lang)return _home.apply(this,arguments);          // language picker
if(SUBJ===null){subjectPick();return}
if(SUBJ==="math"){const r=_home.apply(this,arguments);decorateMath();return r}
const s=sub(SUBJ);if(!s){SUBJ=null;subjectPick();return}
subHome(s);
};
const _hud=window.hud;
window.hud=function(){
let h=_hud.apply(this,arguments);
try{
const busy=EG||G||(typeof MP!=="undefined"&&MP);
if(!busy)h=h.replace('<button class="mute"',`<button class="mute" onclick="subjectsHome()" title="${T("Subjects","المواد")}" aria-label="${T("Subjects","المواد")}">🧭</button><button class="mute"`);
}catch(e){}
return h;
};
const _al=window.applyLang;
window.applyLang=function(){_al.apply(this,arguments);document.title=T("WORLD OF EDUCATION 1.0","عالم التعليم 1.0")};
const _lp=window.langPick;window.langPick=function(){SUBJ=null;return _lp.apply(this,arguments)};
const _as=window.accScreen;window.accScreen=function(){SUBJ=null;return _as.apply(this,arguments)};
(window.EDU_REG||[]).forEach(x=>EDU.reg(x));
window.EDU_REG={push(x){EDU.reg(x);return REG.length}};   // content files loaded later register straight away
window.EDU.state=()=>({SUBJ,EG});
EDU.boot=function(){if(EDU.booted)return;EDU.booted=true;applyLang();window.home()};
}catch(err){console.error("subjects15 failed",err)}
})();
