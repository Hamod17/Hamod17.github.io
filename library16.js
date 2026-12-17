/* WORLD OF EDUCATION - School Subjects library (engine).
Data lives in catalog16.js (376 subjects) and content16*.js (lessons/quizzes). To add lessons for a subject:
(window.LIB_CONTENT=window.LIB_CONTENT||[]).push({id:"<slug of the subject name>", intro:"...", levels:{b:{goal,lessons:[{t,body,ex,vis,practice:{q,a}}],quiz:[{q,o:[4 options],a:index,e}]}, i:{...}, a:{...}}});
Progress and favourites are saved in S.edu.lib (so they travel inside account codes). */
(function(){"use strict";
try{
const CATS=window.LIB_CATS||[],SUBJ=window.LIB_SUBJ||[],CONTENT={};
const slug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const SL=SUBJ.map(r=>slug(r[1])),IDX={};SL.forEach((s,i)=>IDX[s]=i);
(window.LIB_CONTENT||[]).forEach(c=>{CONTENT[c.id]=c});
window.LIB_CONTENT={push(c){CONTENT[c.id]=c;return Object.keys(CONTENT).length}};
const GAME={"mathematics-maths":"math","english":"english","general-science":"science"};
const GINTRO={"mathematics-maths":["Numbers, shapes and puzzles - play the full Math World with 15 worlds, bosses, badges and a daily challenge.","أرقام وأشكال وألغاز - العب في عالم الرياضيات الكامل: 15 عالماً وزعماء وشارات وتحدٍّ يومي."],
"english":["Letters, words, grammar and stories - play the full English World with 15 worlds, bosses, badges and lessons.","حروف وكلمات وقواعد وقصص - العب في عالم الإنجليزية الكامل: 15 عالماً وزعماء وشارات ودروس."],
"general-science":["Animals, plants, space, forces and more - play the full Science World with 15 worlds, bosses, badges and lessons.","حيوانات ونباتات وفضاء وقوى والمزيد - العب في عالم العلوم الكامل: 15 عالماً وزعماء وشارات ودروس."]};
const AL={"Mathematics (Maths)":"math","Islamic studies":"Islamic education Islam","Physical education (PE)":"P.E. gym sports","Visual art":"art fine arts","Computer programming (Coding)":"programming code","Information and communication technology (ICT)":"IT computing information technology","Computer science":"CS","Science, technology, engineering and mathematics (STEM)":"stem","Personal, social, health and economic education (PSHE)":"pshe","Qur’an recitation":"koran quran","Arabic":"arabic language","Food and nutrition":"food technology","Woodwork":"woodworking shop","Technical drawing":"drafting","Artificial intelligence (AI)":"ai","Football (soccer)":"soccer football","Computer-aided design (CAD)":"cad","English as a second language (ESL)":"esl"};
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f.’']/g,"").replace(/[-(),]/g," ").replace(/\s+/g," ").trim();
const HAY=SUBJ.map(r=>norm(r[1]+" "+(AL[r[1]]||"")));
const LV=[["b","🌱","Beginner","مبتدئ"],["i","🌿","Intermediate","متوسط"],["a","🌳","Advanced","متقدم"]];
const GR=[[1,"🧸","Kindergarten","الروضة"],[2,"📘","Elementary","الابتدائي"],[4,"📗","Middle","المتوسط"],[8,"🎓","High school","الثانوي"]];
const LS={q:"",cat:-1,gr:0,sort:"az",fav:false,ready:false,lv:"b",lim:48};
let QZ=null;
const T_=(en,ar)=>LANG==="ar"?ar:en;
const E=()=>EDU.h.ed();
const lib=()=>{const e=E();return e.lib&&typeof e.lib==="object"?e.lib:null};
function libW(){const e=E();if(!e.lib||typeof e.lib!=="object")e.lib={};const l=e.lib;if(!Array.isArray(l.f))l.f=[];if(!l.p||typeof l.p!=="object")l.p={};return l}
const isFav=i=>{const l=lib();return !!(l&&Array.isArray(l.f)&&l.f.includes(i))};
const prog=i=>{const l=lib(),p=l&&l.p&&l.p[i];return Array.isArray(p)?p.concat([0,0,0,0,0]).slice(0,5):[0,0,0,0,0]};
function setProg(i,k,v){const l=libW(),p=prog(i);p[k]=v;l.p[i]=p;save()}
const pop=n=>{let c=0;while(n){c+=n&1;n>>=1}return c};
const hasC=i=>!!CONTENT[SL[i]],isGame=i=>!!GAME[SL[i]];
const ready=i=>hasC(i)||isGame(i);
function pct(i){if(!hasC(i))return 0;const p=prog(i);return Math.round(100*(pop(p[0])+(p[1]>=75)+(p[2]>=75)+(p[3]>=75)+(p[4]>=60))/10)}
const nameOf=i=>SUBJ[i][1];
const cat=i=>CATS[SUBJ[i][0]];
const cn=c=>T_(c.en,c.ar);

/* ---------- style ---------- */
const st=document.createElement("style");
st.textContent=`
.sl-lib{max-width:1100px;margin:0 auto}
.sl-lib h1{font-size:clamp(1.7rem,6vw,2.6rem);margin:.3em 0 .1em;text-align:center;color:var(--gold);text-shadow:0 3px 0 #b8860b88}
.sl-lib .sl-lsub{text-align:center;opacity:.92;margin:0 0 10px}
.sl-lbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;background:#ffffff18;border:1px solid var(--line);border-radius:16px;padding:10px;position:sticky;top:58px;z-index:4;backdrop-filter:blur(8px)}
.sl-lsearch{flex:1 1 220px;display:flex;align-items:center;gap:8px;background:#fff;color:#1b1464;border-radius:12px;padding:0 12px;min-height:44px}
.sl-lsearch input{flex:1;min-width:0;border:0;outline:0;font:inherit;font-size:1.05rem;background:transparent;color:#1b1464}
.sl-lsearch:focus-within{box-shadow:0 0 0 3px var(--gold)}
.sl-lsel{font:inherit;min-height:44px;border-radius:12px;border:0;padding:0 10px;background:#fff;color:#1b1464;font-weight:bold}
.sl-lchips{display:flex;gap:6px;flex-wrap:nowrap;overflow-x:auto;margin:8px 0;padding-bottom:4px;scrollbar-width:thin}.sl-lchips .sl-lchip{flex:0 0 auto;white-space:nowrap}.sl-lchips.wr{flex-wrap:wrap;overflow:visible}
.sl-lchip{font:inherit;font-size:.9rem;font-weight:bold;border:2px solid var(--line);background:#ffffff18;color:#fff;border-radius:999px;padding:6px 12px;cursor:pointer;min-height:36px;transition:.15s}
.sl-lchip:hover{transform:translateY(-2px);background:#ffffff30}
.sl-lchip.on{background:var(--gold);color:#1b1464;border-color:#fff}
.sl-lcats{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:12px 0}
.sl-lcat{position:relative;overflow:hidden;border:0;font:inherit;color:#1b1464;text-align:start;border-radius:18px;padding:12px;cursor:pointer;min-height:92px;box-shadow:0 6px 14px #0005;transition:.18s;animation:lup .45s both}
.sl-lcat:hover{transform:translateY(-5px) scale(1.03);box-shadow:0 12px 22px #0007}
.sl-lcat .ci{font-size:2rem;display:block;transition:transform .25s}.sl-lcat:hover .ci{transform:rotate(-10deg) scale(1.2)}
.sl-lcat b{display:block;font-size:.95rem;line-height:1.2;margin-top:2px}.sl-lcat small{opacity:.8;font-weight:bold}
.sl-lgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:10px;margin:10px 0}
.sl-lcard{position:relative;border:2px solid var(--line);background:#ffffff1c;color:#fff;border-radius:16px;padding:12px 10px 10px;cursor:pointer;text-align:center;transition:.18s;animation:lup .4s both;content-visibility:auto;contain-intrinsic-size:150px;border-top:5px solid var(--cc)}
.sl-lcard:hover,.sl-lcard:focus-visible{transform:translateY(-5px);background:#ffffff32;box-shadow:0 10px 20px #0006;outline:0}
.sl-lcard .ic{font-size:2.2rem;display:block;transition:transform .25s}.sl-lcard:hover .ic{transform:scale(1.2) rotate(-6deg)}
.sl-lcard .nm{font-weight:bold;font-size:.95rem;line-height:1.2;margin:4px 0;min-height:2.4em;display:flex;align-items:center;justify-content:center;overflow-wrap:anywhere}
.sl-lcard .mt{font-size:.75rem;opacity:.9}
.sl-lcard .st{z-index:2;position:absolute;top:4px;inset-inline-end:4px;font-size:1.3rem;line-height:1;background:transparent;border:0;cursor:pointer;color:#fff8;padding:4px;min-width:34px;min-height:34px}
.sl-lcard .st.on{color:var(--gold)}.sl-lcard .st:hover{transform:scale(1.25)}
.sl-lcard .rd{display:inline-block;font-size:.72rem;font-weight:bold;border-radius:999px;padding:1px 8px;margin-top:3px;background:var(--green);color:#073}
.sl-lcard .rd.no{background:#ffffff26;color:#fffc}
.sl-lpb{height:6px;background:#0004;border-radius:4px;overflow:hidden;margin-top:6px}.sl-lpb i{display:block;height:100%;background:var(--green);transition:width .4s}
@keyframes lup{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.sl-lh{display:flex;gap:14px;align-items:center;flex-wrap:wrap;background:#ffffff18;border:1px solid var(--line);border-radius:20px;padding:14px;border-inline-start:8px solid var(--cc)}
.sl-lh .big{font-size:3.6rem;line-height:1}.sl-lh h1{margin:0;text-align:start}
.sl-llv{display:flex;gap:6px;margin:12px 0;flex-wrap:wrap}.sl-llv .sl-lchip{flex:1;text-align:center}
.sl-lles{background:#ffffff14;border:1px solid var(--line);border-radius:14px;margin:8px 0;overflow:hidden}
.sl-lles summary{cursor:pointer;padding:12px 14px;font-weight:bold;list-style:none;display:flex;gap:8px;align-items:center}
.sl-lles summary::-webkit-details-marker{display:none}.sl-lles summary::before{content:"▸";transition:transform .2s}.sl-lles[open] summary::before{transform:rotate(90deg)}
.sl-lles .bd{padding:0 14px 14px}
.sl-lvis{font-size:1.5rem;text-align:center;padding:12px;border-radius:12px;background:linear-gradient(135deg,#ffffff22,#ffffff0d);margin:8px 0;direction:ltr;overflow-wrap:anywhere}
.sl-lex{border-inline-start:4px solid var(--blue);padding:4px 10px;margin:8px 0;background:#4cc9f014;border-radius:6px}
.sl-lpr{background:#ffd23f1c;border:1px dashed var(--gold);border-radius:10px;padding:8px 10px;margin:8px 0}
.sl-lpr details summary{cursor:pointer;color:var(--gold);font-weight:bold;margin-top:4px}
.sl-lopt{display:block;width:100%;text-align:start;font:inherit;font-size:1.1rem;font-weight:bold;padding:12px 14px;margin:8px 0;border-radius:12px;border:2px solid var(--line);background:#ffffff1c;color:#fff;cursor:pointer;transition:.15s}
.sl-lopt:hover:not(:disabled){background:#ffffff38;transform:translateX(3px)}
[dir=rtl] .sl-lopt:hover:not(:disabled){transform:translateX(-3px)}
.sl-lopt.right{background:var(--green);color:#073;border-color:#fff}.sl-lopt.wrong{background:var(--red);border-color:#fff}.sl-lopt.pick{border-color:var(--gold);background:#ffd23f33}
.sl-lq{font-size:1.35rem;font-weight:bold;margin:10px 0}
.sl-lex2{background:#4cc9f022;border-radius:10px;padding:8px 12px;margin:8px 0}
.sl-lrev{border-radius:12px;padding:8px 12px;margin:6px 0;background:#ffffff14;border-inline-start:6px solid var(--red)}.sl-lrev.ok{border-color:var(--green)}
.sl-lstat{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:8px 0}.sl-lstat span{background:#ffffff1c;border:1px solid var(--line);border-radius:999px;padding:4px 12px;font-weight:bold;font-size:.9rem}
.sl-lnone{text-align:center;padding:24px 10px;opacity:.95}
.sj-lib{background:linear-gradient(135deg,#ffd43b,#ff6b6b 55%,#845ef7)}
@media(max-width:560px){.sl-lbar{top:52px}.sl-lgrid{grid-template-columns:repeat(auto-fill,minmax(140px,1fr))}.sl-lcats{grid-template-columns:repeat(2,1fr)}.sl-lh .big{font-size:2.6rem}}
@media(prefers-reduced-motion:reduce){.sl-lcat,.sl-lcard{animation:none}.sl-lcat:hover,.sl-lcard:hover{transform:none}}
`;
document.head.appendChild(st);

/* ---------- helpers ---------- */
const gradeChips=m=>GR.filter(g=>m&g[0]).map(g=>`<span title="${T_(g[2],g[3])}">${g[1]}</span>`).join(" ");
const gradeText=m=>GR.filter(g=>m&g[0]).map(g=>g[1]+" "+T_(g[2],g[3])).join(" · ");
const BAND=["#ff6b9d"];
function match(i){
if(LS.cat>=0&&SUBJ[i][0]!==LS.cat)return false;
if(LS.gr&&!(SUBJ[i][2]&LS.gr))return false;
if(LS.fav&&!isFav(i))return false;
if(LS.ready&&!ready(i))return false;
const w=norm(LS.q).split(" ").filter(Boolean);
return w.every(x=>HAY[i].includes(x));
}
function list(){
const r=[];for(let i=0;i<SUBJ.length;i++)if(match(i))r.push(i);
const az=(a,b)=>nameOf(a).localeCompare(nameOf(b),"en",{sensitivity:"base"});
const s=LS.sort;
r.sort(s==="za"?(a,b)=>az(b,a):s==="cat"?(a,b)=>SUBJ[a][0]-SUBJ[b][0]||a-b:s==="fav"?(a,b)=>(isFav(b)-isFav(a))||az(a,b):s==="rdy"?(a,b)=>(ready(b)-ready(a))||az(a,b):az);
return r;
}
const active=()=>LS.q.trim()||LS.cat>=0||LS.gr||LS.fav||LS.ready;
function card(i,d){
const c=cat(i),p=pct(i);
return `<div class="sl-lcard" style="--cc:${c.col};animation-delay:${Math.min(d,20)*18}ms" role="button" tabindex="0" onclick="libOpen(${i})" onkeydown="if(event.key==='Enter')libOpen(${i})" aria-label="${esc(nameOf(i))}">
<button class="st ${isFav(i)?"on":""}" onclick="libFav(${i},event)" aria-label="${T_("Favorite","المفضلة")}" aria-pressed="${isFav(i)}">${isFav(i)?"★":"☆"}</button>
<span class="ic" aria-hidden="true">${SUBJ[i][3]}</span><div class="nm">${esc(nameOf(i))}</div>
<div class="mt">${gradeChips(SUBJ[i][2])}</div>
${ready(i)?`<span class="rd">${isGame(i)?T_("🎮 Play","🎮 العب"):T_("📗 Lessons","📗 دروس")}</span>`:`<span class="rd no">${T_("Soon","قريباً")}</span>`}
${p?`<div class="sl-lpb"><i style="width:${p}%"></i></div>`:""}</div>`;
}
function renderResults(){
const box=$("libres");if(!box)return;
if(!active()){
const rd=SUBJ.map((_,i)=>i).filter(ready);
box.innerHTML=`<h3 style="margin:14px 0 4px">🚀 ${T_("Start learning now","ابدأ التعلّم الآن")}</h3>
<div class="sl-lgrid">${rd.map((i,k)=>card(i,k)).join("")}</div>
<h3 style="margin:14px 0 0">🗂️ ${T_("16 areas","16 مجالاً")}</h3>
<div class="sl-lcats">${CATS.map((c,k)=>{const n=SUBJ.filter(r=>r[0]===c.id).length,rr=SUBJ.filter((r,i)=>r[0]===c.id&&ready(i)).length;
return `<button class="sl-lcat" style="background:linear-gradient(135deg,${c.col},${c.col}bb);animation-delay:${k*30}ms" onclick="libSet('cat',${c.id})"><span class="ci">${c.ic}</span><b>${cn(c)}</b><small>${n} ${T_("subjects","مادة")}${rr?" · "+rr+" 📗":""}</small></button>`}).join("")}</div>`;
$("libcount").textContent=T_(`${SUBJ.length} subjects in ${CATS.length} areas`,`${SUBJ.length} مادة في ${CATS.length} مجالاً`);
return;
}
const r=list(),shown=r.slice(0,LS.lim);
$("libcount").textContent=T_(`${r.length} of ${SUBJ.length} subjects`,`${r.length} من ${SUBJ.length} مادة`);
if(!r.length){box.innerHTML=`<div class="sl-lnone">🔍<h3>${T_("No subjects found","لم يتم العثور على مواد")}</h3><p>${T_("Try another spelling or clear the filters.","جرّب كتابة مختلفة أو امسح الفلاتر.")}</p><button class="btn" onclick="libReset()">${T_("Clear filters","مسح الفلاتر")}</button></div>`;return}
box.innerHTML=`${LS.cat>=0&&!LS.q&&CATS[LS.cat]&&CATS[LS.cat].tip&&LANG!=="ar"?`<p class="sl-lsub">${esc(CATS[LS.cat].tip)}</p>`:""}
<div class="sl-lgrid">${shown.map((i,k)=>card(i,k)).join("")}</div>
${r.length>shown.length?`<div class="center"><button class="btn alt" onclick="libMore()">${T_(`Show all ${r.length}`,`عرض الكل (${r.length})`)}</button></div>`:""}`;
}
function chipsHtml(){
return `<div class="sl-lchips" role="group" aria-label="${T_("Areas","المجالات")}"><button class="sl-lchip ${LS.cat<0?"on":""}" onclick="libSet('cat',-1)">${T_("All areas","كل المجالات")}</button>${CATS.map(c=>`<button class="sl-lchip ${LS.cat===c.id?"on":""}" style="${LS.cat===c.id?"":`border-color:${c.col}`}" onclick="libSet('cat',${c.id})">${c.ic} ${cn(c)}</button>`).join("")}</div>
<div class="sl-lchips" role="group" aria-label="${T_("Grade level","المرحلة")}"><button class="sl-lchip ${!LS.gr?"on":""}" onclick="libSet('gr',0)">${T_("All grades","كل المراحل")}</button>${GR.map(g=>`<button class="sl-lchip ${LS.gr===g[0]?"on":""}" onclick="libSet('gr',${g[0]})">${g[1]} ${T_(g[2],g[3])}</button>`).join("")}
<button class="sl-lchip ${LS.fav?"on":""}" onclick="libSet('fav',${!LS.fav})">★ ${T_("Favorites","المفضلة")}</button><button class="sl-lchip ${LS.ready?"on":""}" onclick="libSet('ready',${!LS.ready})">📗 ${T_("With lessons","فيها دروس")}</button></div>`;
}
function libHome(){
try{EDU.h.stopAll()}catch(e){}
const l=lib(),fav=l&&l.f?l.f.length:0,st=SUBJ.reduce((n,_,i)=>n+(pct(i)>0?1:0),0);
app.innerHTML=`${hud()}<div class="sl-lib"><div class="center"><button class="btn alt" onclick="subjectsHome()">${T_("⬅ Subjects","المواد ➡")}</button></div>
<h1>📚 ${T_("School Subjects","المواد الدراسية")}</h1><p class="sl-lsub">${T_("Kindergarten to high school · find a subject, learn, take quizzes and exams","من الروضة إلى الثانوية · ابحث عن مادة وتعلّم واختبر نفسك")}</p>
<div class="sl-lbar"><label class="sl-lsearch"><span aria-hidden="true">🔍</span><input id="libq" type="search" autocomplete="off" value="${esc(LS.q)}" placeholder="${T_("Find a subject, like robotics","ابحث عن مادة، مثل Robotics")}" aria-label="${T_("Search subjects","ابحث في المواد")}" oninput="libQ(this.value)"></label>
<select class="sl-lsel" aria-label="${T_("Sort","الترتيب")}" onchange="libSet('sort',this.value)"><option value="az" ${LS.sort==="az"?"selected":""}>${T_("A → Z","أ → ي")}</option><option value="za" ${LS.sort==="za"?"selected":""}>${T_("Z → A","ي → أ")}</option><option value="cat" ${LS.sort==="cat"?"selected":""}>${T_("By area","حسب المجال")}</option><option value="fav" ${LS.sort==="fav"?"selected":""}>${T_("Favorites first","المفضلة أولاً")}</option><option value="rdy" ${LS.sort==="rdy"?"selected":""}>${T_("Lessons first","الدروس أولاً")}</option></select>
<button class="btn red" style="margin:0;padding:10px 14px" onclick="libReset()">${T_("Reset","إعادة")}</button></div>
<div id="libchips">${chipsHtml()}</div>
<div class="sl-lstat"><span id="libcount" role="status"></span><span>★ ${fav}</span><span>📈 ${st} ${T_("started","بدأتها")}</span></div>
<div id="libres"></div>
<div class="center"><button class="btn alt" onclick="subjectsHome()">${T_("⬅ Subjects","المواد ➡")}</button></div></div>`;
renderResults();try{window.scrollTo(0,0)}catch(e){}
}
window.libHome=libHome;
window.libQ=v=>{LS.q=v;LS.lim=48;renderResults()};
window.libSet=(k,v)=>{LS[k]=v;LS.lim=48;if(k==="cat"||k==="gr"||k==="fav"||k==="ready"){const c=$("libchips");if(c)c.innerHTML=chipsHtml()}renderResults();if(k==="cat"&&v>=0)try{$("libres").scrollIntoView({block:"start",behavior:"smooth"})}catch(e){}};
window.libReset=()=>{LS.q="";LS.cat=-1;LS.gr=0;LS.fav=false;LS.ready=false;LS.lim=48;libHome();const q=$("libq");if(q)q.focus()};
window.libMore=()=>{LS.lim=9999;renderResults()};
window.libFav=(i,ev)=>{
if(ev){ev.stopPropagation();ev.preventDefault()}
const l=libW(),k=l.f.indexOf(i);if(k>=0)l.f.splice(k,1);else l.f.push(i);
if(!l.f.length&&!Object.keys(l.p).length)delete E().lib;
save();
if($("libres")&&(LS.fav||LS.sort==="fav"))renderResults();
else document.querySelectorAll(".sl-lcard").forEach(c=>{});
document.querySelectorAll(`[onclick^="libFav(${i},"]`).forEach(b=>{const on=isFav(i);b.classList.toggle("on",on);b.textContent=on?"★":"☆";b.setAttribute("aria-pressed",on)});
};

/* ---------- subject page ---------- */
window.libOpen=function(i,lv){
const c=cat(i),slg=SL[i],ct=CONTENT[slg],g=GAME[slg];
if(lv)LS.lv=lv;
const p=prog(i),pc=pct(i);
let body="";
if(g){
const gi=GINTRO[slg];
body=`<div class="card center"><p>${T_(gi[0],gi[1])}</p><button class="btn green" style="font-size:1.4rem" onclick="subjectOpen('${g}')">🎮 ${T_("Play now","العب الآن")}</button></div>`;
}else if(ct){
const L=ct.levels[LS.lv]||ct.levels.b,ix=LV.findIndex(x=>x[0]===LS.lv),bt=LV[ix]||LV[0];
body=`<div class="card"><p style="margin:0">${esc(ct.intro)}</p>${LANG==="ar"?`<p style="margin:6px 0 0;opacity:.85">📌 ${"نصوص الدروس بالإنجليزية حالياً."}</p>`:""}</div>
<div class="sl-llv" role="tablist">${LV.map(x=>`<button class="sl-lchip ${LS.lv===x[0]?"on":""}" role="tab" aria-selected="${LS.lv===x[0]}" onclick="libOpen(${i},'${x[0]}')">${x[1]} ${T_(x[2],x[3])}</button>`).join("")}</div>
<p style="margin:4px 0"><b>🎯 ${T_("Goal","الهدف")}:</b> ${esc(L.goal)}</p>
${L.lessons.map((ls,k)=>{const bit=ix*2+k,dn=(p[0]>>bit)&1;
return `<details class="sl-lles"><summary><span>📖 ${esc(ls.t)}</span><span id="ld${bit}" style="margin-inline-start:auto">${dn?"✅":""}</span></summary><div class="bd">
<p>${esc(ls.body)}</p>${ls.vis?`<div class="sl-lvis">${esc(ls.vis)}</div>`:""}
<div class="sl-lex">💡 <b>${T_("Example","مثال")}:</b> ${esc(ls.ex)}</div>
${ls.practice?`<div class="sl-lpr">✏️ <b>${T_("Practice","تمرين")}:</b> ${esc(ls.practice.q)}<details><summary>${T_("Show the answer","أظهر الإجابة")}</summary><p style="margin:4px 0">${esc(ls.practice.a)}</p></details></div>`:""}
<button class="btn ${dn?"alt":"green"}" id="lb${bit}" onclick="libMark(${i},${bit})">${dn?T_("✅ Learned (tap to undo)","✅ تعلّمتها (اضغط للتراجع)"):T_("✔ I learned this","✔ تعلّمت هذا")}</button></div></details>`}).join("")}
<div class="center"><button class="btn green" onclick="libQuiz(${i},'${LS.lv}')">📝 ${T_("Quiz","اختبار قصير")} ${bt[1]} ${p[1+ix]?`<small>(${T_("best","الأفضل")} ${p[1+ix]}%)</small>`:""}</button>
<button class="btn red" onclick="libExam(${i})">🎓 ${T_("Exam (all levels)","امتحان (كل المستويات)")} ${p[4]?`<small>(${T_("best","الأفضل")} ${p[4]}%)</small>`:""}</button></div>`;
}else{
const rel=SUBJ.map((_,j)=>j).filter(j=>j!==i&&SUBJ[j][0]===SUBJ[i][0]&&ready(j)).slice(0,8);
body=`<div class="card center"><h3>📝 ${T_("Lessons for this subject are not written yet","دروس هذه المادة لم تُكتب بعد")}</h3>
<p>${T_("When they are added, you will find three levels here - 🌱 Beginner, 🌿 Intermediate and 🌳 Advanced - each with lessons, examples, practice, a quiz and an exam.","عند إضافتها ستجد هنا ثلاثة مستويات - 🌱 مبتدئ و🌿 متوسط و🌳 متقدم - في كل منها دروس وأمثلة وتمارين واختبار وامتحان.")}</p>
<p>${T_("Typical grades","المراحل المعتادة")}: ${gradeText(SUBJ[i][2])}</p>
${rel.length?`<p><b>${T_("Ready to learn in the same area","جاهزة للتعلّم في المجال نفسه")}:</b></p><div class="sl-lchips wr" style="justify-content:center">${rel.map(j=>`<button class="sl-lchip" onclick="libOpen(${j})">${SUBJ[j][3]} ${esc(nameOf(j))}</button>`).join("")}</div>`:`<p>${T_("Try one of the subjects marked 📗 Lessons.","جرّب إحدى المواد التي عليها 📗 دروس.")}</p>`}
<button class="btn alt" onclick="libReady()">📗 ${T_("Show subjects with lessons","اعرض المواد التي فيها دروس")}</button></div>`;
}
app.innerHTML=`${hud()}<div class="sl-lib"><div class="center"><button class="btn alt" onclick="libHome()">${T_("⬅ All subjects","⬅ كل المواد")}</button></div>
<div class="sl-lh" style="--cc:${c.col}"><span class="big">${SUBJ[i][3]}</span><div style="flex:1;min-width:180px"><h1>${esc(nameOf(i))}</h1>
<div><button class="sl-lchip" onclick="libCat(${c.id})">${c.ic} ${cn(c)}</button> <span>${gradeChips(SUBJ[i][2])}</span></div>
${ct?`<div class="sl-lpb" style="height:10px"><i id="libpb" style="width:${pc}%"></i></div><small id="libpc">${pc}% ${T_("complete","مكتمل")}</small>`:""}</div>
<button class="btn ${isFav(i)?"":"alt"}" onclick="libFav(${i},event)" aria-pressed="${isFav(i)}">${isFav(i)?"★":"☆"} ${T_("Favorite","المفضلة")}</button></div>${body}</div>`;
try{window.scrollTo(0,0)}catch(e){}
};
window.libCat=id=>{LS.cat=id;LS.q="";LS.gr=0;LS.fav=false;LS.ready=false;libHome()};
window.libReady=()=>{LS.cat=-1;LS.q="";LS.ready=true;LS.sort="az";libHome()};
window.libMark=(i,bit)=>{
const p=prog(i),on=!((p[0]>>bit)&1);
setProg(i,0,on?p[0]|(1<<bit):p[0]&~(1<<bit));
if(on){try{sfx.ok()}catch(e){}}
const b=$("lb"+bit),d=$("ld"+bit);if(b){b.className="btn "+(on?"alt":"green");b.textContent=on?T_("✅ Learned (tap to undo)","✅ تعلّمتها (اضغط للتراجع)"):T_("✔ I learned this","✔ تعلّمت هذا")}if(d)d.textContent=on?"✅":"";
const pc=pct(i);if($("libpb"))$("libpb").style.width=pc+"%";if($("libpc"))$("libpc").textContent=pc+"% "+T_("complete","مكتمل");
};

/* ---------- quiz and exam ---------- */
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function mk(q){return{q:q.q,e:q.e,o:shuf(q.o.map((t,k)=>({t,ok:k===q.a})))}}
window.libQuiz=function(i,lv){
const L=CONTENT[SL[i]].levels[lv];QZ={i,mode:"q",lv,qs:shuf(L.quiz).map(mk),k:0,sc:0,ans:[]};qShow();
};
window.libExam=function(i){
const lv=CONTENT[SL[i]].levels;let all=[];["b","i","a"].forEach(x=>{if(lv[x])all=all.concat(lv[x].quiz)});
QZ={i,mode:"x",qs:shuf(all).map(mk),k:0,sc:0,ans:[]};qShow();
};
function qShow(){
const z=QZ;LS.cur=z.i;const q=z.qs[z.k],n=z.qs.length;
app.innerHTML=`${hud()}<div class="sl-lib"><div class="card"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>${z.mode==="x"?"🎓 "+T_("Exam","امتحان"):"📝 "+T_("Quiz","اختبار")} · ${SUBJ[z.i][3]} ${esc(nameOf(z.i))}</b><span>${z.k+1}/${n}</span></div>
<div class="sl-lpb" style="height:10px"><i style="width:${Math.round(100*z.k/n)}%"></i></div>
<div class="sl-lq">${esc(q.q)}</div><div id="libopts">${q.o.map((o,j)=>`<button class="sl-lopt" id="lo${j}" onclick="libAns(${j})"><span style="opacity:.7">${j+1}.</span> ${esc(o.t)}</button>`).join("")}</div>
<div id="libfb"></div></div><div class="center"><button class="btn alt" onclick="libQuit()">${T_("Quit","خروج")}</button></div></div>`;
try{window.scrollTo(0,0)}catch(e){}
}
window.libQuit=()=>{const i=QZ?QZ.i:LS.cur;QZ=null;libOpen(i)};
window.libAns=function(j){
const z=QZ;if(!z||z.done)return;z.done=true;const q=z.qs[z.k],o=q.o[j];
z.ans.push(j);if(o.ok)z.sc++;
const last=z.k===z.qs.length-1;
document.querySelectorAll(".sl-lopt").forEach((b,k)=>{b.disabled=true;if(z.mode==="q"){if(q.o[k].ok)b.classList.add("right");else if(k===j)b.classList.add("wrong")}else if(k===j)b.classList.add("pick")});
if(z.mode==="q"){try{o.ok?sfx.ok():sfx.bad()}catch(e){}}
$("libfb").innerHTML=`${z.mode==="q"?`<div class="sl-lex2">${o.ok?"✅ "+T_("Correct!","صحيح!"):"❌ "+T_("Not quite.","ليس تماماً.")} ${esc(q.e||"")}</div>`:""}<div class="center"><button class="btn green go" onclick="libNext()">${last?T_("See my result","اعرض نتيجتي"):T_("Next ➜","التالي ⬅")}</button></div>`;
};
window.libNext=function(){const z=QZ;if(!z)return;z.done=false;z.k++;if(z.k>=z.qs.length)qEnd();else qShow()};
function qEnd(){
const z=QZ,n=z.qs.length,pc=Math.round(100*z.sc/n),i=z.i,p=prog(i);
const slot=z.mode==="x"?4:1+LV.findIndex(x=>x[0]===z.lv),need=z.mode==="x"?60:75,pass=pc>=need,first=pass&&p[slot]<need;
if(pc>p[slot])setProg(i,slot,pc);
let rw="";
if(first){const gm=z.mode==="x"?10:3,pt=z.mode==="x"?200:50;S.gems+=gm;S.points+=pt;rw=`<p><b>🎁 +${gm} 💎 · +${pt} ⭐</b></p>`;save()}
try{pass?(z.mode==="x"?sfx.win():sfx.clear()):sfx.low();if(pass&&z.mode==="x")confetti()}catch(e){}
const grade=pc>=90?"A":pc>=80?"B":pc>=70?"C":pc>=60?"D":"F",stars=pc>=100?3:pc>=75?2:pc>=50?1:0;
const review=z.mode==="x"?`<h3>${T_("Review","المراجعة")}</h3>`+z.qs.map((q,k)=>{const a=z.ans[k],ok=q.o[a]&&q.o[a].ok,right=q.o.find(o=>o.ok);
return `<div class="sl-lrev ${ok?"ok":""}"><b>${k+1}. ${esc(q.q)}</b><br>${ok?"✅":"❌"} ${esc(q.o[a].t)}${ok?"":`<br>✔ ${esc(right.t)}`}<br><small>${esc(q.e||"")}</small></div>`}).join(""):"";
app.innerHTML=`${hud()}<div class="sl-lib"><div class="card center"><h1>${pass?"🎉":"💪"} ${pass?T_("Well done!","أحسنت!"):T_("Keep practising!","واصل التدريب!")}</h1>
<div class="bigstars" aria-label="${stars}/3">${"⭐".repeat(stars)||"☆"}</div>
<h2>${z.sc}/${n} · ${pc}%${z.mode==="x"?` · ${T_("Grade","التقدير")} ${grade}`:""}</h2>
<p>${pass?T_("You passed","لقد نجحت"):T_(`You need ${need}% to pass`,`تحتاج ${need}% للنجاح`)} · ${T_("best","الأفضل")} ${Math.max(pc,p[slot])}%</p>${rw}
<button class="btn green" onclick="${z.mode==="x"?`libExam(${i})`:`libQuiz(${i},'${z.lv}')`}">${T_("Try again","حاول مجدداً")}</button>
<button class="btn alt" onclick="libQuit()">${T_("Back to the subject","العودة إلى المادة")}</button></div>${review}</div>`;
QZ=null;
}
document.addEventListener("keydown",e=>{
if(!QZ||e.ctrlKey||e.metaKey||e.altKey||(e.target&&e.target.tagName==="INPUT"))return;
if(/^[1-4]$/.test(e.key)){const b=$("lo"+(e.key-1));if(b&&!b.disabled)libAns(e.key-1)}
else if(e.key==="Enter"&&!(e.target&&e.target.tagName==="BUTTON")){const n=document.querySelector("#libfb .go");if(n){e.preventDefault();n.click()}}
});

/* ---------- wiring ---------- */
const _home=window.home;
window.home=function(){
if(EDU.h.SUBJ==="lib"&&S.lang){QZ=null;libHome();return}
const r=_home.apply(this,arguments);
try{
if(EDU.h.SUBJ===null&&S.lang){
const g=document.querySelector(".subjs");
if(g&&!g.querySelector(".sj-lib")){
const tot=SUBJ.length,rd=SUBJ.filter((_,i)=>ready(i)).length;
g.insertAdjacentHTML("beforeend",`<div class="subj sj-lib" role="button" tabindex="0" onclick="subjectOpen('lib')" onkeydown="if(event.key==='Enter')subjectOpen('lib')">
${["📐","🎨","🎵","🌍"].map((e,i)=>`<span class="dc" style="left:${[4,82,3,84][i]}%;top:${[4,4,50,50][i]}%" aria-hidden="true">${e}</span>`).join("")}
<span class="big">📚</span><h2>${T_("School Subjects","المواد الدراسية")}</h2><div class="o">${T_("المواد الدراسية","School Subjects")}</div><div class="pg">🗂️ ${tot} ${T_("subjects","مادة")} · 📗 ${rd} ${T_("with lessons","فيها دروس")}</div></div>`);
}
}
}catch(e){}
return r;
};
EDU.lib={subjects:SUBJ,cats:CATS,content:CONTENT,slug,ready,pct,open:i=>libOpen(i),LS};
if(document.readyState!=="loading"&&window.EDU&&EDU.booted&&S.lang)try{window.home()}catch(e){}
}catch(err){console.error("library16 failed",err)}
})();
