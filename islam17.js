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
const own=()=>{try{return !!isOwner()}catch(e){return false}};
const best=id=>{if(own())return 100;const e=E();return e.isl&&e.isl.d&&e.isl.d[id]||0};
const rd=n=>{if(own())return true;const e=E();return !!(e.isl&&typeof e.isl.r==="string"&&e.isl.r[n-1]==="1")};
const rdCount=()=>own()?114:((E().isl&&typeof E().isl.r==="string")?E().isl.r.split("1").length-1:0);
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
.is-ar2{font-family:"Amiri","Scheherazade New","Traditional Arabic",serif;font-size:1.7rem;line-height:2.2;direction:rtl;text-align:right;background:#ffffff1f;border-radius:14px;padding:10px 14px;margin:8px 0}
.is-en{font-size:1.02rem;line-height:1.55;opacity:.95;margin:0 0 6px;padding:0 6px}
.is-in{width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:2px solid #ffffff40;background:#ffffff18;color:inherit;font:inherit;margin:6px 0}
.is-cr{font-size:.8rem;opacity:.8;text-align:center;margin:10px 0}
.is .btn{margin:4px}
.c.on{color:#ff2d2d!important;text-shadow:0 0 8px #ff2d2d88}`;
document.head.appendChild(st);
function wrap(h){app.innerHTML=`${hud()}<div class="is">${h}</div>`}
function home(){
  stopL();V={mode:"home"};
  const tot=D.reduce((n,s)=>n+s.topics.length,0),dn=D.reduce((n,s)=>n+s.topics.filter(t=>best(t.id)>=75).length,0);
  wrap(`<h1>☪️ ${T_("Islam","الإسلام")}</h1><p class="center is-s">${T_("Learn the Quran, the stories of the prophets and the basics of Islam. Finish a quiz with 75% or more to earn rewards.","تعلّم القرآن وقصص الأنبياء وأساسيات الإسلام. أنهِ الاختبار بنسبة ٧٥٪ أو أكثر لتحصل على مكافآت.")}</p>
  <div class="is-bar"><i style="width:${Math.round(100*dn/tot)}%"></i></div><p class="center is-s">${dn} / ${tot} ✔</p>
  ${D.map(s=>{const d=s.topics.filter(t=>best(t.id)>=75).length;return`<button class="is-card" onclick="islSec('${s.id}')"><span class="is-ic">${s.ic}</span><span class="is-nm">${eh(pick(s.t))}<br><span class="is-s">${d} / ${s.topics.length} ✔</span></span><span>›</span></button>`}).join("")}
  <button class="is-card" onclick="islSur()"><span class="is-ic">📜</span><span class="is-nm">${T_("All 114 Surahs of the Quran","سور القرآن الكريم كلها (١١٤)")}<br><span class="is-s">${rdCount()} / 114 ✔</span></span><span>›</span></button>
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
const AI=n=>String(n).replace(/[0-9]/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const QB="https://cdn.jsdelivr.net/gh/risan/quran-json@6523a9ad3b73bb7e8cb3a9cdf0ea774b8bab3123/data/";
let QP=null;
function ensureQ(){
  if(window.QMETA&&window.QD)return Promise.resolve();
  if(!QP)QP=Promise.all(["tanzil/chapters.json","tanzil/simple.json","extra/english_itani.json"].map(f=>fetch(QB+f).then(r=>{if(!r.ok)throw new Error(f);return r.json()}))).then(([c,a,e])=>{
    const D={};for(let n=1;n<=114;n++){D[n]=[a[n].map(v=>v.text),e[n].map(v=>v.text)]}
    window.QMETA=c.chapters.map(x=>[x.id,x.name,x.transliteration,x.translation,x.type==="meccan"?"M":"D",x.total_verses,0]);
    window.QBAS=[a[1][0].text,e[1][0].text];window.QD=D;
  }).catch(err=>{QP=null;throw err});
  return QP;
}
function qfail(){wrap(`<h2>📜</h2><div class="is-box center">${T_("Could not load the Quran text. Please check your internet and try again.","تعذّر تحميل نص القرآن. تأكد من الإنترنت وحاول مرة أخرى.")}</div><div class="center"><button class="btn" onclick="islHome()">${T_("⬅ Back","رجوع ➡")}</button></div>`)}
const CREDIT=()=>`<div class="is-cr">${T_("Arabic text: Tanzil Quran Text (tanzil.net), CC BY 3.0. English: Translation by Talal Itani, ClearQuran.com. Please ask a parent or teacher to help you read and learn the Quran.","النص العربي: مشروع تنزيل (tanzil.net). الترجمة الإنجليزية: Talal Itani, ClearQuran.com. اطلب من والديك أو معلمك مساعدتك في قراءة القرآن وتعلّمه.")}</div>`;
async function sur(q){
  stopL();V={mode:"sur"};
  try{await ensureQ()}catch(e){return qfail()}
  const M=window.QMETA||[];q=String(q||"").trim().toLowerCase();
  const list=M.filter(m=>!q||String(m[0])===q||m[1].includes(q)||m[2].toLowerCase().includes(q)||m[3].toLowerCase().includes(q));
  wrap(`<h2>📜 ${T_("All 114 Surahs","سور القرآن الكريم (١١٤)")}</h2><p class="center is-s">${rdCount()} / 114 ✔</p>
  <input id="islq" class="is-in" placeholder="${T_("Search: name or number","ابحث: اسم السورة أو رقمها")}" value="${eh(q)}" onkeydown="if(event.key==='Enter')islSur(this.value)">
  <div class="center"><button class="btn" onclick="islSur(document.getElementById('islq').value)">🔍 ${T_("Search","بحث")}</button></div>
  ${list.map(m=>`<button class="is-card" onclick="islRead(${m[0]},0)"><span class="is-ic" style="font-size:1.2rem;min-width:2.2em;text-align:center">${LANG==="ar"?AI(m[0]):m[0]}</span><span class="is-nm">${eh(m[1])}${LANG==="ar"?"":" · "+eh(m[2])}<br><span class="is-s">${LANG==="ar"?AI(m[5])+" آية · "+(m[4]==="M"?"مكية":"مدنية"):eh(m[3])+" · "+m[5]+" verses · "+(m[4]==="M"?"Meccan":"Medinan")}</span></span><span class="btn green" style="margin:0;white-space:nowrap">${rd(m[0])?"✔ ":""}📖 ${T_("Read","اقرأ")}</span></button>`).join("")||`<div class="is-box center">${T_("Nothing found.","لا توجد نتيجة.")}</div>`}
  ${CREDIT()}<div class="center"><button class="btn" onclick="islHome()">${T_("⬅ Back","رجوع ➡")}</button></div>`);
}
const TS={on:false,auto:false,id:0,au:null,mode:"ar"};
const RB="https://cdn.islamic.network/quran/audio/128/ar.alafasy/";
const canTTS=()=>"speechSynthesis" in window&&typeof SpeechSynthesisUtterance!=="undefined";
const CL=x=>{const o=[];for(const ch of x){if(/\p{M}/u.test(ch)&&o.length)o[o.length-1]+=ch;else o.push(ch)}return o};
const ww=t=>String(t).split(" ").map((w,i)=>/[\u0621-\u064A\u0671-\u06D3A-Za-z0-9]/.test(w)?`<span class="w" data-t="${i}">${CL(w).map(c=>`<span class="c">${eh(c)}</span>`).join("")}</span>`:eh(w)).join(" ");
function clr(){document.querySelectorAll(".c.on").forEach(x=>x.classList.remove("on"))}
function hl(id,i,f,tok){const el=document.getElementById(id);if(!el)return;const w=tok?el.querySelector('.w[data-t="'+i+'"]'):el.querySelectorAll(".w")[i];if(!w)return;const cs=w.querySelectorAll(".c");if(!cs.length)return;const t=cs[Math.min(cs.length-1,Math.floor(Math.max(0,Math.min(.999,f||0))*cs.length))];if(document.querySelector(".c.on")===t)return;clr();t.classList.add("on")}
function hlEnd(){try{TS.cx&&TS.cx()}catch(e){}TS.cx=null;clr()}
function offs(t){const o=[];let p=0;for(const w of t.split(" ")){o.push(p);p+=w.length+1}return o}
function track(id,text,lang,rate,box){
  const ws=text.split(" "),per=ws.map(w=>(lang==="ar"?w.length*115+220:w.length*68+140)/rate);
  let tm=null,gen=0;
  function run(i){clearTimeout(tm);if(i>=ws.length)return;const g=++gen,t0=performance.now(),d=per[i]||300;
    (function f(){if(g!==gen)return;const p=(performance.now()-t0)/d;hl(id,i,Math.min(p,.999),true);if(p<1)tm=setTimeout(f,35);else if(!box.b)run(i+1)})()}
  box.run=run;run(0);
  return()=>{gen++;clearTimeout(tm)}
}
function trackAu(id,text,au){
  const w=text.split(" ").map(x=>x.length+1),tot=w.reduce((a,b)=>a+b,0);
  const iv=setInterval(()=>{const d=au.duration;if(!d||!isFinite(d))return;const f=au.currentTime/d*tot;let a=0,k=0;for(;k<w.length-1;k++){if(f<a+w[k])break;a+=w[k]}hl(id,k,(f-a)/w[k],true)},50);
  return()=>clearInterval(iv)
}
const SG={},SP={};
function segLoad(n,v){
  const pg=Math.ceil(v/50),k=n+"_"+pg;
  if(!SP[k])SP[k]=fetch("https://api.quran.com/api/v4/verses/by_chapter/"+n+"?audio=7&per_page=50&page="+pg).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{for(const x of j.verses||[]){if(x.audio&&x.audio.segments&&x.audio.url)SG[n+":"+x.verse_number]={u:x.audio.url,s:x.audio.segments}}}).catch(()=>{delete SP[k]});
  return SP[k];
}
function trackSeg(id,sg,au){
  let raf=0,on=true,last=-1;
  const f=()=>{if(!on)return;const ms=au.currentTime*1000;let q=null;for(const g of sg){if(g[2]<=ms+15)q=g;else break}if(q)hl(id,q[0],(ms-q[2])/Math.max(1,q[3]-q[2]));raf=requestAnimationFrame(f)};
  raf=requestAnimationFrame(f);
  return()=>{on=false;cancelAnimationFrame(raf)}
}
function stopL(){hlEnd();TS.on=false;TS.auto=false;TS.id++;try{speechSynthesis.cancel()}catch(e){}try{if(TS.au){TS.au.onended=TS.au.onerror=null;TS.au.pause();TS.au=null}}catch(e){}const b=document.getElementById("islmsg");if(b)b.textContent=""}
let VC=[];
function loadV(){try{VC=speechSynthesis.getVoices()||[]}catch(e){}}
if(canTTS()){loadV();try{speechSynthesis.addEventListener("voiceschanged",loadV)}catch(e){}}
function pickV(l){loadV();const f=x=>String(x.lang).toLowerCase().replace("_","-");let v=VC.filter(x=>f(x).startsWith(l));if(l==="ar"){v=v.concat(VC.filter(x=>/arab|عرب/i.test(x.name)&&!v.includes(x)));v.sort((a,b)=>(f(b)==="ar-sa")-(f(a)==="ar-sa"))}return v[0]||null}
const noAr=()=>{loadV();return !pickV("ar")}
function arOf(n){const AR=window.QD[n][0].slice();if(n!==1&&n!==9){const w=AR[0].split(" ");if(w.length>4)AR[0]=w.slice(4).join(" ")}return AR}
function speak(){
  if(!V||V.mode!=="read"||!canTTS())return;
  const n=V.n,p=V.p,d=window.QD[n],AR=arOf(n),a=p*5,b=Math.min(AR.length,a+5),last=b>=AR.length,items=[];
  let base=0;for(const m of window.QMETA){if(m[0]>=n)break;base+=m[5]}
  const wAr=TS.mode!=="en",wEn=TS.mode==="en";
  if(wAr&&n!==1&&n!==9&&p===0&&window.QBAS)items.push({t:window.QBAS[0],l:"ar",g:1,id:"iab",n:1,v:1});
  for(let i=a;i<b;i++){if(wAr)items.push({t:AR[i],l:"ar",g:base+i+1,id:"ia"+i,n:n,v:i+1});if(wEn)items.push({t:d[1][i],l:"en",id:"ie"+i})}
  const my=++TS.id;TS.on=true;let k=0;
  const msg=document.getElementById("islmsg");
  if(msg)msg.textContent=(!wAr||!noAr())?"":T_("This device has no Arabic voice, so the Arabic is played as a recitation by Sheikh Mishary Alafasy.","لا يوجد صوت عربي في هذا الجهاز، لذلك تُسمع التلاوة بصوت الشيخ مشاري العفاسي.");
  try{speechSynthesis.cancel()}catch(e){}
  function next(){
    if(!TS.on||my!==TS.id)return;
    if(k>=items.length){if(TS.auto&&!last){window.islRead(n,p+1);return}TS.on=false;TS.auto=false;return}
    const it=items[k++];
    const el=document.getElementById(it.id);
    if(el)try{el.scrollIntoView({block:"center",behavior:"smooth"})}catch(e){}
    const fin=()=>{hlEnd();next()};
    if(it.l==="ar"&&noAr()){
      const sq=SG[it.n+":"+it.v];
      const au=new Audio(sq?"https://verses.quran.com/"+sq.u:RB+it.g+".mp3");TS.au=au;
      TS.cx=sq?trackSeg(it.id,sq.s,au):trackAu(it.id,it.t,au);
      au.onended=()=>{TS.au=null;fin()};au.onerror=()=>{TS.au=null;fin()};
      const pr=au.play();if(pr&&pr.catch)pr.catch(()=>{TS.au=null;fin()});
      return;
    }
    const u=new SpeechSynthesisUtterance(it.t);u.lang=it.l==="ar"?"ar-SA":"en-US";
    const v=pickV(it.l);if(v)u.voice=v;const rate=u.rate=it.l==="ar"?0.8:0.95;
    const box={b:false},of=offs(it.t);
    u.onboundary=e=>{if(!TS.on||my!==TS.id)return;if(e.name&&e.name!=="word")return;box.b=true;let w=0;for(let q=0;q<of.length;q++){if(of[q]<=e.charIndex)w=q}box.run(w)};
    TS.cx=track(it.id,it.t,it.l,rate,box);
    u.onend=fin;u.onerror=fin;speechSynthesis.speak(u);
  }
  const need=[];
  if(wAr&&noAr()){for(const it of items)if(it.n&&!SG[it.n+":"+it.v])need.push(segLoad(it.n,it.v))}
  Promise.race([Promise.all(need),new Promise(r=>setTimeout(r,3500))]).then(()=>setTimeout(next,need.length?0:500));
}
window.islListen=function(mode){TS.mode=mode==="en"?"en":"ar";TS.auto=true;speak()};
window.islStopL=stopL;
const PG=5;
async function read(n,p){
  hlEnd();TS.id++;try{speechSynthesis.cancel()}catch(e){}
  try{await ensureQ();if(!window.QMETA.find(x=>x[0]===n))return sur()}catch(e){return qfail()}
  const m=window.QMETA.find(x=>x[0]===n),d=window.QD&&window.QD[n];if(!d)return qfail();
  const AR=d[0].slice();if(n!==1&&n!==9){const w=AR[0].split(" ");if(w.length>4)AR[0]=w.slice(4).join(" ")}
  const pages=Math.ceil(AR.length/PG);p=Math.max(0,Math.min(pages-1,p|0));V={mode:"read",n,p};
  const a=p*PG,b=Math.min(AR.length,a+PG),last=p===pages-1;
  const bas=(n!==1&&n!==9&&p===0&&window.QBAS)?`<div id="iab" class="is-ar2" style="text-align:center">${ww(window.QBAS[0])}</div>`:"";
  const verses=[];for(let i=a;i<b;i++)verses.push(`<div id="ia${i}" class="is-ar2">${ww(AR[i])} ﴿${AI(i+1)}﴾</div>${LANG==="ar"?"":`<p id="ie${i}" class="is-en">${i+1}. ${ww(d[1][i])}</p>`}`);
  wrap(`<h2>📜 ${LANG==="ar"?"سورة "+eh(m[1]):n+". "+eh(m[2])+" — "+eh(m[3])}</h2><div class="is-bar"><i style="width:${Math.round(100*(p+1)/pages)}%"></i></div><p class="center is-s">${T_("Page","صفحة")} ${LANG==="ar"?AI(p+1)+" / "+AI(pages):(p+1)+" / "+pages} · ${T_("verses","الآيات")} ${LANG==="ar"?AI(a+1)+"–"+AI(b):(a+1)+"–"+b}</p>
  ${canTTS()?`<div class="center"><button class="btn green" onclick="islListen('ar')">🔊 ${T_("Arabic voice","صوت عربي")}</button>${LANG!=="ar"?`<button class="btn green" onclick="islListen('en')">🔊 English voice</button>`:""}<button class="btn red" onclick="islStopL()">⏹ ${T_("Stop","إيقاف")}</button></div><p id="islmsg" class="center is-s"></p>`:""}
  ${bas}${verses.join("")}${CREDIT()}
  <div class="center">${p>0?`<button class="btn" onclick="islRead(${n},${p-1})">${T_("⬅ Previous","السابق ➡")}</button>`:""}${!last?`<button class="btn green" onclick="islRead(${n},${p+1})">${T_("Next ➡","التالي ⬅")}</button>`:`<button class="btn green" onclick="islDone(${n})">✔ ${T_("I finished this surah","أنهيت هذه السورة")}</button>`}</div>
  <div class="center"><button class="btn red" onclick="islSur()">✖ ${T_("Close","إغلاق")}</button></div>`);
  window.scrollTo(0,0);
  if(TS.auto)setTimeout(speak,300);
}
window.islSur=function(q){sur(q)};
window.islRead=function(n,p){read(n|0,p|0)};
window.islDone=function(n){
  n=n|0;if(n<1||n>114)return;
  if(!own()){const e=isl();let r=typeof e.r==="string"?e.r:"";r=r.padEnd(114,"0");
    if(r[n-1]!=="1"){r=r.slice(0,n-1)+"1"+r.slice(n);e.r=r;S.gems+=1;S.points+=10;try{save()}catch(x){}
      wrap(`<h2>🎉</h2><div class="is-box center">${T_("Masha Allah! You finished a surah!","ما شاء الله! أنهيت سورة!")}<p><b>🎁 +1 💎 · +10 ⭐</b></p></div><div class="center">${n<114?`<button class="btn green" onclick="islRead(${n+1},0)">📖 ${T_("Read the next surah","اقرأ السورة التالية")} ➡</button>`:""}<button class="btn" onclick="islRead(${n},0)">🔁 ${T_("Read again","اقرأ مرة أخرى")}</button><button class="btn alt" onclick="islSur()">${T_("All surahs","كل السور")}</button></div>`);return}}
  sur();
};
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
