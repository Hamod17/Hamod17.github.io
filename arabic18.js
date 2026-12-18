/* WORLD OF EDUCATION - Arabic reading section: letters, short vowels, words, a reading coach (listens to the child and helps with the letters they miss) and quizzes.
   Progress is saved in S.edu.ara = {d:{quizId:bestPercent}, s:"28 chars 0/1 (letters seen)", c:"word chars 0/1", w:{letter:misses}} (travels inside account codes).
   Please have an Arabic teacher check the content before you share the game widely. */
(function(){"use strict";
try{
const T_=(a,b)=>LANG==="ar"?b:a;
const E=()=>EDU.h.ed();
const own=()=>{try{return !!isOwner()}catch(e){return false}};
const eh=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function A(){const e=E();if(!e.ara||typeof e.ara!=="object")e.ara={};const a=e.ara;if(!a.d||typeof a.d!=="object")a.d={};if(!a.w||typeof a.w!=="object")a.w={};if(typeof a.s!=="string")a.s="";if(typeof a.c!=="string")a.c="";a.s=a.s.padEnd(28,"0");return a}
/* letter, name (Arabic), name (English), sound, example word, English, emoji */
const L=[
["أ","ألف","Alif","a / aa","أَسَد","lion","🦁"],["ب","باء","Baa","b","بَطَّة","duck","🦆"],["ت","تاء","Taa","t","تُفَّاحَة","apple","🍎"],
["ث","ثاء","Thaa","th (as in think)","ثَعْلَب","fox","🦊"],["ج","جيم","Jeem","j","جَمَل","camel","🐪"],["ح","حاء","Haa","h (soft, from the throat)","حِصَان","horse","🐴"],
["خ","خاء","Khaa","kh (like a rough h)","خَرُوف","sheep","🐑"],["د","دال","Daal","d","دُبّ","bear","🐻"],["ذ","ذال","Dhaal","dh (as in this)","ذُرَة","corn","🌽"],
["ر","راء","Raa","r (rolled)","رَسْم","drawing","🎨"],["ز","زاي","Zay","z","زَرَافَة","giraffe","🦒"],["س","سين","Seen","s","سَمَكَة","fish","🐟"],
["ش","شين","Sheen","sh","شَمْس","sun","☀️"],["ص","صاد","Saad","s (heavy)","صَقْر","falcon","🦅"],["ض","ضاد","Daad","d (heavy)","ضِفْدَع","frog","🐸"],
["ط","طاء","Taa (heavy)","t (heavy)","طَائِر","bird","🐦"],["ظ","ظاء","Dhaa (heavy)","dh (heavy)","ظَرْف","envelope","✉️"],["ع","عين","Ayn","ʿ (deep throat sound)","عِنَب","grapes","🍇"],
["غ","غين","Ghayn","gh (like gargling)","غَيْمَة","cloud","☁️"],["ف","فاء","Faa","f","فِيل","elephant","🐘"],["ق","قاف","Qaaf","q (deep k)","قَمَر","moon","🌙"],
["ك","كاف","Kaaf","k","كِتَاب","book","📖"],["ل","لام","Laam","l","لَيْمُون","lemon","🍋"],["م","ميم","Meem","m","مَوْز","banana","🍌"],
["ن","نون","Noon","n","نَحْلَة","bee","🐝"],["ه","هاء","Haa (light)","h (breath)","هَدِيَّة","gift","🎁"],["و","واو","Waaw","w / oo","وَرْدَة","rose","🌹"],["ي","ياء","Yaa","y / ee","يَد","hand","✋"]];
const NJ="أادذرزو"; /* letters that do not join to the next letter */
const TIP={"ع":["Say it from deep in your throat, like a gentle squeeze.","اخرجه من عمق الحلق بضغطة لطيفة."],"غ":["Like gargling softly, from the back of the throat.","كأنك تتغرغر بلطف من آخر الحلق."],"ق":["A deep k, from the very back of the mouth.","كاف عميقة من آخر الفم."],"خ":["Like a rough h, as if you are clearing your throat.","هاء خشنة كأنك تنظف حلقك."],"ح":["A soft breathy h from the middle of the throat.","هاء رقيقة تخرج من وسط الحلق."],"ث":["Put the tip of your tongue between your teeth and blow.","ضع طرف لسانك بين أسنانك وانفخ."],"ذ":["Tongue between the teeth, and let your voice buzz.","طرف اللسان بين الأسنان مع اهتزاز الصوت."],"ص":["A heavy s: make your mouth round and full.","سين مفخمة: اجعل فمك ممتلئاً."],"ض":["A heavy d: press the side of your tongue.","دال مفخمة: اضغط بجانب لسانك."],"ط":["A heavy t: round, full sound.","تاء مفخمة: صوت ممتلئ."],"ظ":["A heavy dh: tongue between the teeth, full sound.","ذال مفخمة: اللسان بين الأسنان بصوت ممتلئ."],"ر":["Roll the tip of your tongue quickly.","حرّك طرف لسانك بسرعة."],"ه":["Just a soft breath, like fogging a mirror.","نفَس خفيف كأنك تبخّ على مرآة."]};
/* syllables for the vowel lesson */
const VS=[["ب","b"],["ت","t"],["م","m"],["ن","n"],["ل","l"],["س","s"],["ك","k"],["ر","r"],["د","d"],["ف","f"]];
const VW=[["َ","a","Fatha — a small line above: the sound 'a'.","الفتحة — خط صغير فوق الحرف: صوت «a»."],["ِ","i","Kasra — a small line below: the sound 'i'.","الكسرة — خط صغير تحت الحرف: صوت «i»."],["ُ","u","Damma — a little و above: the sound 'u'.","الضمة — واو صغيرة فوق الحرف: صوت «u»."],["ْ","","Sukun — a small circle: no vowel, the letter is quiet.","السكون — دائرة صغيرة: الحرف ساكن بلا حركة."]];
const W=[["بَاب","door","🚪"],["بَيْت","house","🏠"],["شَمْس","sun","☀️"],["قَمَر","moon","🌙"],["كِتَاب","book","📖"],["قَلَم","pen","✏️"],["مَاء","water","💧"],["سَمَكَة","fish","🐟"],["وَرْدَة","rose","🌹"],["جَمَل","camel","🐪"],["فِيل","elephant","🐘"],["تُفَّاحَة","apple","🍎"],["مَوْز","banana","🍌"],["عِنَب","grapes","🍇"],["نَحْلَة","bee","🐝"],["بَطَّة","duck","🦆"],["أَسَد","lion","🦁"],["قِطَّة","cat","🐱"],["كَلْب","dog","🐶"],["شَجَرَة","tree","🌳"],["سَيَّارَة","car","🚗"],["طَائِرَة","plane","✈️"],["مَدْرَسَة","school","🏫"],["هَدِيَّة","gift","🎁"]];
const DIA=/[ً-ٰٟـ]/g;
const norm=s=>String(s).replace(DIA,"").replace(/[إأآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[^ء-ي]/g,"");
const CL=x=>{const o=[];for(const ch of x){if(/\p{M}/u.test(ch)&&o.length)o[o.length-1]+=ch;else o.push(ch)}return o};
const base=c=>norm(c).charAt(0);
const ac=t=>CL(String(t)).map(c=>`<span class="ac">${eh(c)}</span>`).join("");
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pickN=(a,n,not)=>shuffle(a.filter(x=>x!==not)).slice(0,n);
const st=document.createElement("style");
st.textContent=`.ar{max-width:760px;margin:0 auto}.ar h1,.ar h2{text-align:center;color:var(--gold)}
.ar-card{display:flex;align-items:center;gap:12px;width:100%;text-align:start;background:#ffffff18;border:1px solid var(--line);border-radius:16px;padding:14px;margin:8px 0;color:inherit;font:inherit;cursor:pointer}.ar-card:hover{background:#ffffff28}
.ar-ic{font-size:2rem}.ar-nm{flex:1;font-weight:bold;font-size:1.1rem}.ar-s{font-size:.9rem;opacity:.9}
.ar-box{background:#ffffff18;border:1px solid var(--line);border-radius:16px;padding:16px;margin:10px 0;font-size:1.1rem;line-height:1.6}
.ar-bar{height:10px;background:#ffffff30;border-radius:6px;overflow:hidden;margin:8px 0}.ar-bar i{display:block;height:100%;background:var(--gold)}
.ar-font{font-family:"Amiri","Scheherazade New","Traditional Arabic",serif;direction:rtl}
.ar-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:8px;margin:10px 0}
.ar-lt{font-family:"Amiri","Scheherazade New","Traditional Arabic",serif;font-size:2.2rem;line-height:1.5;border:2px solid #ffffff40;background:#ffffff18;color:inherit;border-radius:14px;padding:6px 0;cursor:pointer;position:relative}
.ar-lt.seen{border-color:#7dffb0;background:#1fa05a55}
.ar-big{font-family:"Amiri","Scheherazade New","Traditional Arabic",serif;font-size:7rem;line-height:1.4;text-align:center;direction:rtl;background:#ffffff1f;border-radius:18px;margin:8px 0}
.ar-word{font-family:"Amiri","Scheherazade New","Traditional Arabic",serif;font-size:3.6rem;line-height:1.6;text-align:center;direction:rtl;background:#ffffff1f;border-radius:18px;margin:8px 0;padding:6px}
.ar-forms{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;direction:rtl}
.ar-forms span{font-family:"Amiri","Scheherazade New","Traditional Arabic",serif;font-size:2.4rem;background:#ffffff1f;border-radius:12px;padding:2px 14px}
.ar-opt{display:block;width:100%;text-align:start;margin:6px 0;padding:12px;border-radius:12px;border:2px solid #ffffff40;background:#ffffff18;color:inherit;font:inherit;font-size:1.05rem;cursor:pointer}
.ar-opt.fa{font-family:"Amiri","Scheherazade New","Traditional Arabic",serif;font-size:1.8rem;text-align:center}
.ar-opt.ok{background:#1fa05a;border-color:#7dffb0}.ar-opt.no{background:#b3392f;border-color:#ff9a90}
.ar .btn{margin:4px}.ac.good{color:#2ee66b!important}.ac.bad{color:#ff2d2d!important;text-shadow:0 0 8px #ff2d2d88}.ac.on{color:#ff2d2d!important;text-shadow:0 0 8px #ff2d2d88}
.ar-say{font-size:3rem;text-align:center}.ar-heard{font-family:"Amiri","Scheherazade New",serif;font-size:1.6rem;direction:rtl;text-align:center}
.sj-ara{background:linear-gradient(135deg,#b45309,#f59e0b 55%,#c2410c)}`;
document.head.appendChild(st);
function wrap(h){app.innerHTML=`${hud()}<div class="ar">${h}</div>`}
function back(to,lab){return `<div class="center"><button class="btn" onclick="${to}">${lab||T_("⬅ Back","رجوع ➡")}</button></div>`}
/* ---------- voice ---------- */
const canTTS=()=>"speechSynthesis" in window&&typeof SpeechSynthesisUtterance!=="undefined";
let VC=[];function loadV(){try{VC=speechSynthesis.getVoices()||[]}catch(e){}}
if(canTTS()){loadV();try{speechSynthesis.addEventListener("voiceschanged",loadV)}catch(e){}}
function arVoice(){loadV();const f=x=>String(x.lang).toLowerCase().replace("_","-");let v=VC.filter(x=>f(x).startsWith("ar"));v=v.concat(VC.filter(x=>/arab|عرب/i.test(x.name)&&!v.includes(x)));v.sort((a,b)=>(f(b)==="ar-sa")-(f(a)==="ar-sa"));return v[0]||null}
const devVoice=()=>canTTS()&&!!arVoice();
const hasVoice=()=>devVoice()||(typeof Audio!=="undefined"&&navigator.onLine!==false);
let AU=null;
let gen=0,tm=null;
function clr(){document.querySelectorAll(".ac.on").forEach(x=>x.classList.remove("on"))}
function stopSay(){gen++;clearTimeout(tm);clr();try{speechSynthesis.cancel()}catch(e){}try{if(AU){AU.onended=AU.onerror=AU.onplaying=null;AU.pause();AU=null}}catch(e){}}
/* speak Arabic text; red letter moves across the letters of element `id` while it is spoken */
function say(text,id,rate,done){
  stopSay();const g=gen;rate=rate||.7;
  const el=id&&document.getElementById(id),cs=el?[...el.querySelectorAll(".ac")]:[];
  if(!hasVoice()){const m=document.getElementById("armsg");if(m)m.textContent=T_("There is no Arabic voice and no internet, so I cannot speak. Connect to the internet and try again.","لا يوجد صوت عربي ولا إنترنت فلا أستطيع النطق. اتصل بالإنترنت وحاول مرة أخرى.");if(done)done(false);return false}
  if(!devVoice()){/* online Arabic voice when the device has none */
    let fin2=false;const end2=ok=>{if(g!==gen||fin2)return;fin2=true;clearTimeout(tm);clr();if(done)done(ok)};
    try{const a=new Audio("https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar"+(rate<.65?"&ttsspeed=0.3":"")+"&q="+encodeURIComponent(text));AU=a;let t0=0,ms=1500;
      const step=()=>{if(g!==gen||fin2)return;const p=Math.min(.999,(performance.now()-t0)/ms);if(cs.length){const k=cs[Math.min(cs.length-1,Math.floor(p*cs.length))];if(!k.classList.contains("on")){clr();k.classList.add("on")}}tm=setTimeout(step,40)};
      a.onplaying=()=>{t0=performance.now();ms=(isFinite(a.duration)&&a.duration>0?a.duration*1000:ms);step()};
      a.onended=()=>end2(true);
      a.onerror=()=>{const m=document.getElementById("armsg");if(m)m.textContent=T_("I could not load the Arabic voice. Check the internet and try again.","تعذّر تحميل الصوت العربي. تأكد من الإنترنت وحاول مرة أخرى.");end2(false)};
      const pr=a.play();if(pr&&pr.catch)pr.catch(()=>a.onerror&&a.onerror())}catch(e){end2(false)}
    return true}
  const u=new SpeechSynthesisUtterance(text);u.lang="ar-SA";u.voice=arVoice();u.rate=rate;
  const ms=Math.max(500,(text.replace(DIA,"").length*330+300)/rate);let t0=0,fin=false;
  const step=()=>{if(g!==gen||fin)return;const p=Math.min(.999,(performance.now()-t0)/ms);if(cs.length){const k=cs[Math.min(cs.length-1,Math.floor(p*cs.length))];if(!k.classList.contains("on")){clr();k.classList.add("on")}}tm=setTimeout(step,40)};
  const end=()=>{if(g!==gen||fin)return;fin=true;clearTimeout(tm);clr();if(done)done(true)};
  u.onstart=()=>{t0=performance.now();step()};u.onend=end;u.onerror=end;
  t0=performance.now();try{speechSynthesis.speak(u)}catch(e){end()}
  if(cs.length)step();
  return true}
/* ---------- helpers: rewards ---------- */
function reward(p,id){const a=A();const first=(a.d[id]||0)<75&&p>=75;if(p>(a.d[id]||0))a.d[id]=p;let rw="";if(first){S.gems+=3;S.points+=50;rw=`<p><b>🎁 +3 💎 · +50 ⭐</b></p>`}try{save()}catch(e){}return rw}
const best=id=>own()?100:(A().d[id]||0);
const seenCount=()=>own()?28:A().s.split("1").length-1;
const wordsDone=()=>own()?W.length:A().c.padEnd(W.length,"0").slice(0,W.length).split("1").length-1;
/* ---------- screens ---------- */
let V=null;
function home(){
  stopSay();V={mode:"home"};const a=A();
  const weak=Object.keys(a.w).filter(k=>a.w[k]>0).sort((x,y)=>a.w[y]-a.w[x]).slice(0,5);
  wrap(`<h1>🔤 ${T_("Learn to read Arabic","تعلّم القراءة بالعربية")}</h1>
  <p class="center ar-s">${T_("Your reading helper teaches you the letters, the little vowel marks and real words. Press 🔊 to hear, and use the coach to practise reading out loud.","مساعدك في القراءة يعلّمك الحروف والحركات والكلمات. اضغط 🔊 لتسمع، واستخدم المدرّب لتتدرّب على القراءة بصوتك.")}</p>
  <button class="ar-card" onclick="araLetters()"><span class="ar-ic">🔤</span><span class="ar-nm">${T_("The 28 letters","الحروف الـ ٢٨")}<br><span class="ar-s">${seenCount()} / 28 ✔</span></span><span>›</span></button>
  <button class="ar-card" onclick="araVowels()"><span class="ar-ic">✨</span><span class="ar-nm">${T_("Short vowels (َ ِ ُ ْ)","الحركات (َ ِ ُ ْ)")}<br><span class="ar-s">${best("vowels")?best("vowels")+"%":T_("Make syllables","كوّن مقاطع")}</span></span><span>›</span></button>
  <button class="ar-card" onclick="araWords()"><span class="ar-ic">📖</span><span class="ar-nm">${T_("Read words","اقرأ كلمات")}<br><span class="ar-s">${wordsDone()} / ${W.length} ✔</span></span><span>›</span></button>
  <button class="ar-card" onclick="araCoach()"><span class="ar-ic">🎤</span><span class="ar-nm">${T_("Reading coach (AI helper)","مدرّب القراءة (المساعد الذكي)")}<br><span class="ar-s">${T_("Read out loud and get help","اقرأ بصوتك واحصل على مساعدة")}</span></span><span>›</span></button>
  ${weak.length?`<div class="ar-box center"><b>🎯 ${T_("Your helper says: practise these letters","مساعدك يقول: تدرّب على هذه الحروف")}</b><div class="ar-forms">${weak.map(k=>`<span onclick="araLetter(${L.findIndex(x=>x[0]===k)})" style="cursor:pointer">${k}</span>`).join("")}</div></div>`:""}
  <div class="ar-box ar-s">🛡️ ${T_("Tip: ask a parent or teacher to listen to you too.","نصيحة: اطلب من والديك أو معلمك أن يستمعوا إليك أيضاً.")}</div>
  ${back("araClose()")}`)}
function letters(){
  stopSay();V={mode:"letters"};const a=A();
  wrap(`<h2>🔤 ${T_("The 28 letters","الحروف الـ ٢٨")}</h2><p class="center ar-s">${seenCount()} / 28 ✔ · ${T_("Tap a letter","اضغط على حرف")}</p>
  <div class="ar-bar"><i style="width:${Math.round(100*seenCount()/28)}%"></i></div>
  <div class="ar-grid">${L.map((l,i)=>`<button class="ar-lt${own()||a.s[i]==="1"?" seen":""}" onclick="araLetter(${i})">${l[0]}</button>`).join("")}</div>
  <div class="center"><button class="btn green" onclick="araQuiz('letters')">📝 ${T_("Letters quiz","اختبار الحروف")}</button></div>
  ${back("araHome()")}`)}
function letter(i){
  i=Math.max(0,Math.min(27,i|0));stopSay();V={mode:"letter",i};const l=L[i],a=A();
  if(a.s[i]!=="1"){a.s=a.s.slice(0,i)+"1"+a.s.slice(i+1);try{save()}catch(e){}}
  const c=l[0],join=NJ.indexOf(c)<0;
  const forms=[[c,T_("alone","منفصل")],join?[c+"\u200D",T_("start","أول")]:null,join?["\u200D"+c+"\u200D",T_("middle","وسط")]:null,["\u200D"+c,T_("end","آخر")]].filter(Boolean);
  const tip=TIP[c];
  wrap(`<h2>${i+1} / 28</h2>
  <div class="ar-big" id="arbig"><span class="ac">${c}</span></div>
  <div class="ar-box center"><b>${T_(l[2],l[1])}</b> · ${T_("sound","الصوت")}: <b>${eh(l[3])}</b></div>
  <div class="ar-forms">${forms.map(f=>`<span title="${f[1]}">${f[0]}</span>`).join("")}</div>
  <div class="ar-box center"><div class="ar-word" id="arex" style="font-size:2.6rem"><span class="ar-ic">${l[6]}</span> ${ac(l[4])}</div><span class="ar-s">${eh(l[5])}</span></div>
  ${tip?`<div class="ar-box ar-s">💡 ${T_(tip[0],tip[1])}</div>`:""}
  <p id="armsg" class="center ar-s"></p>
  <div class="center"><button class="btn green" onclick="araSayL(${i})">🔊 ${T_("Hear the letter","اسمع الحرف")}</button><button class="btn green" onclick="araSayW(${i})">🔊 ${T_("Hear the word","اسمع الكلمة")}</button></div>
  <div class="center">${i>0?`<button class="btn" onclick="araLetter(${i-1})">${T_("⬅ Previous","السابق ➡")}</button>`:""}${i<27?`<button class="btn green" onclick="araLetter(${i+1})">${T_("Next ➡","التالي ⬅")}</button>`:`<button class="btn green" onclick="araQuiz('letters')">📝 ${T_("Letters quiz","اختبار الحروف")}</button>`}</div>
  ${back("araLetters()",T_("⬅ All letters","كل الحروف ➡"))}`)}
function vowels(){
  stopSay();V={mode:"vowels",s:0};const v=V;
  wrap(`<h2>✨ ${T_("Short vowels","الحركات")}</h2>
  ${VW.map(x=>`<div class="ar-box"><div class="ar-forms"><span>ب${x[0]}</span></div><p class="center ar-s">${T_(x[2],x[3])}</p></div>`).join("")}
  <h2>${T_("Try it","جرّب")}</h2><p class="center ar-s">${T_("Tap a syllable to hear it.","اضغط على مقطع لتسمعه.")}</p>
  <div class="ar-grid" style="grid-template-columns:repeat(auto-fill,minmax(110px,1fr))">${VS.slice(0,6).map(s=>VW.slice(0,3).map(w=>`<button class="ar-lt" style="font-size:1.8rem" onclick="araSayS('${s[0]+w[0]}')">${s[0]+w[0]}<br><small style="font-size:.9rem;font-family:inherit">${s[1]+w[1]}</small></button>`).join("")).join("")}</div>
  <p id="armsg" class="center ar-s"></p>
  <div class="center"><button class="btn green" onclick="araQuiz('vowels')">📝 ${T_("Vowels quiz","اختبار الحركات")}</button></div>${back("araHome()")}`)}
function words(){
  stopSay();V={mode:"words"};
  wrap(`<h2>📖 ${T_("Read words","اقرأ كلمات")}</h2><p class="center ar-s">${wordsDone()} / ${W.length} ✔ · ${T_("Tap a word","اضغط على كلمة")}</p>
  ${W.map((w,i)=>`<button class="ar-card" onclick="araWord(${i})"><span class="ar-ic">${w[2]}</span><span class="ar-nm ar-font" style="font-size:1.7rem">${w[0]}</span><span class="ar-s">${eh(w[1])}</span></button>`).join("")}
  <div class="center"><button class="btn green" onclick="araQuiz('words')">📝 ${T_("Words quiz","اختبار الكلمات")}</button></div>${back("araHome()")}`)}
function word(i){
  i=(i+W.length)%W.length;stopSay();V={mode:"word",i};const w=W[i];
  wrap(`<h2>${i+1} / ${W.length}</h2><div class="ar-box center"><span style="font-size:3rem">${w[2]}</span><div class="ar-word" id="arw">${ac(w[0])}</div><span class="ar-s">${eh(w[1])}</span></div>
  <p id="armsg" class="center ar-s"></p>
  <div class="center"><button class="btn green" onclick="araSayWord(${i},.55)">🐢 ${T_("Slowly","ببطء")}</button><button class="btn green" onclick="araSayWord(${i},.8)">🔊 ${T_("Normal","عادي")}</button><button class="btn alt" onclick="araCoach(${i})">🎤 ${T_("Read it to me","اقرأها لي")}</button></div>
  <div class="center"><button class="btn" onclick="araWord(${i-1})">${T_("⬅ Previous","السابق ➡")}</button><button class="btn green" onclick="araWord(${i+1})">${T_("Next ➡","التالي ⬅")}</button></div>${back("araWords()",T_("⬅ All words","كل الكلمات ➡"))}`)}
/* ---------- reading coach ---------- */
const SR=()=>window.SpeechRecognition||window.webkitSpeechRecognition;
function lev(a,b){const m=a.length,n=b.length,d=[];for(let i=0;i<=m;i++){d[i]=[i];}for(let j=1;j<=n;j++)d[0][j]=j;for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
function pickWord(not){
  const a=A(),sc=W.map((w,i)=>{let s=Math.random()*2;for(const ch of norm(w[0]))s+=(a.w[ch]||0)*1.5;if(i===not)s-=99;if(a.c[i]==="1")s-=.5;return[s,i]});
  sc.sort((x,y)=>y[0]-x[0]);return sc[0][1]}
function coach(i){
  stopSay();if(typeof i!=="number")i=pickWord(V&&V.mode==="coach"?V.i:-1);
  V={mode:"coach",i};const w=W[i],can=!!SR();
  wrap(`<h2>🎤 ${T_("Reading coach","مدرّب القراءة")}</h2>
  <div class="ar-box center"><span style="font-size:3rem">${w[2]}</span><div class="ar-word" id="arw">${ac(w[0])}</div><span class="ar-s">${eh(w[1])}</span></div>
  <div id="arres" class="ar-box center ar-s">${can?T_("1) Press 🔊 and listen.  2) Press 🎤 and read the word out loud yourself. Right letters turn green, wrong letters turn red.","١) اضغط 🔊 واستمع.  ٢) اضغط 🎤 واقرأ الكلمة بصوتك أنت. الحروف الصحيحة تصبح خضراء والخاطئة حمراء."):T_("This browser cannot listen to you. Listen, read it yourself, then press ✔ I read it.","هذا المتصفح لا يستطيع الاستماع إليك. استمع، ثم اقرأ بنفسك، ثم اضغط ✔ قرأتها.")}</div>
  <p id="armsg" class="center ar-s"></p>
  <div class="center"><button class="btn green" onclick="araSayWord(${i},.6)">🔊 ${T_("Listen","استمع")}</button>${can?`<button class="btn alt" id="armic" onclick="araMic(${i})">🎤 ${T_("Read it (you read, I listen)","اقرأ أنت (وأنا أستمع)")}</button>`:`<button class="btn alt" onclick="araSelf(${i})">✔ ${T_("I read it","قرأتها")}</button>`}</div>
  <div class="center"><button class="btn" onclick="araCoach()">${T_("Next word ➡","كلمة أخرى ⬅")}</button></div>${back("araHome()")}`)}
let REC=null;
function stopMic(){try{REC&&REC.abort()}catch(e){}REC=null}
function good(i){const a=A();const c=a.c.padEnd(W.length,"0");if(c[i]!=="1"){a.c=c.slice(0,i)+"1"+c.slice(i+1);S.points+=5;try{save()}catch(e){}}}
function mic(i){
  stopSay();stopMic();const R=SR();if(!R)return;const w=W[i],res=document.getElementById("arres"),b=document.getElementById("armic");
  let heard=[],done=false;const r=new R();REC=r;r.lang="ar-SA";r.interimResults=false;r.maxAlternatives=5;r.continuous=false;
  paint(i,[]);res.innerHTML=`<div class="ar-say">🎧</div>${T_("I am listening… read the word!","أنا أستمع… اقرأ الكلمة!")}`;if(b)b.disabled=true;
  const fin=()=>{if(done)return;done=true;REC=null;if(b)b.disabled=false;judge(i,heard)};
  r.onresult=e=>{try{for(const x of e.results[0])heard.push(x.transcript)}catch(_){}};
  r.onerror=e=>{if(e&&(e.error==="not-allowed"||e.error==="service-not-allowed")){heard=null}};r.onend=fin;
  try{r.start()}catch(e){fin()}
  setTimeout(()=>{try{r.stop()}catch(e){}},7000)}
function align(t,n){ /* t, n: arrays of letters; returns for each target letter true (read well) or false (mistake) */
  const m=t.length,k=n.length,d=[];for(let i=0;i<=m;i++){d[i]=[i]}for(let j=1;j<=k;j++)d[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=k;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(t[i-1]===n[j-1]?0:1));
  const ok=new Array(m).fill(false);let i=m,j=k;
  while(i>0){if(j>0&&d[i][j]===d[i-1][j-1]+(t[i-1]===n[j-1]?0:1)){ok[i-1]=t[i-1]===n[j-1];i--;j--}else if(d[i][j]===d[i-1][j]+1){i--}else{j--}}
  return ok}
function paint(i,ok){const cs=[...document.querySelectorAll("#arw .ac")];cs.forEach((c,x)=>{c.classList.remove("good","bad");if(ok[x]===true)c.classList.add("good");else if(ok[x]===false)c.classList.add("bad")})}
function judge(i,heard){
  const res=document.getElementById("arres");if(!res||!V||V.mode!=="coach"||V.i!==i)return;const w=W[i];
  if(heard===null){res.innerHTML=T_("I need permission to use the microphone. Allow it in your browser, or use the Listen button.","أحتاج إذن الميكروفون. اسمح به في المتصفح، أو استخدم زر الاستماع.");return}
  if(!heard.length){res.innerHTML=T_("I did not hear anything. Press 🎤 and read a little louder.","لم أسمع شيئاً. اضغط 🎤 واقرأ بصوت أعلى قليلاً.");return}
  /* one entry per letter of the word (a letter together with its vowel mark) */
  const cl=CL(w[0]),tb=cl.map(c=>base(c));let bestH=heard[0],ok=null,bad=99;
  for(const h of heard){const nb=[...norm(h)];const o=align(tb,nb);const r=o.filter((x,k)=>!x&&tb[k]).length+Math.max(0,nb.length-tb.length);if(r<bad){bad=r;ok=o;bestH=h}}
  ok=ok.map((x,k)=>tb[k]?x:true);paint(i,ok);
  const reds=ok.map((x,k)=>x?-1:k).filter(k=>k>=0);
  if(!reds.length&&bad===0){good(i);res.innerHTML=`<div class="ar-say">🌟</div><b>${T_("Excellent! Every letter is right!","ممتاز! كل الحروف صحيحة!")}</b><div class="ar-heard">${eh(bestH)}</div>`;const m=document.getElementById("armsg");if(m)m.textContent="+5 ⭐";return}
  const a=A();for(const k of reds){const ch=tb[k];if(ch)a.w[ch]=(a.w[ch]||0)+1}try{save()}catch(e){}
  const ch=reds.length?tb[reds[0]]:"",li=L.findIndex(x=>base(x[0])===ch),tip=TIP[ch],lname=li>=0?L[li][1]:ch;
  res.innerHTML=`<div class="ar-say">💪</div><b>${T_("Nice try! The red letters need help. The green letters are right.","محاولة جميلة! الحروف الحمراء تحتاج مساعدة، والخضراء صحيحة.")}</b>
  <div class="ar-heard">${T_("I heard","سمعتُ")}: ${eh(bestH)}</div>
  ${ch?`<div class="ar-box">${T_("The mistake is in the letter","الخطأ في الحرف")} <span class="ar-font" style="font-size:2rem;color:#ff4d4d">${ch}</span> (${eh(lname)}).${tip?"<br>💡 "+T_(tip[0],tip[1]):""}</div>`:`<div class="ar-box">${T_("I heard extra sounds. Read just the word.","سمعت أصواتاً زائدة. اقرأ الكلمة فقط.")}</div>`}
  <div class="center">${li>=0?`<button class="btn" onclick="araLetter(${li})">🔤 ${T_("Learn this letter","تعلّم هذا الحرف")}</button>`:""}<button class="btn green" onclick="araSayWord(${i},.5)">🐢 ${T_("Listen slowly","استمع ببطء")}</button><button class="btn alt" onclick="araMic(${i})">🎤 ${T_("Try again","حاول مرة أخرى")}</button></div>`}
/* ---------- quizzes ---------- */
function makeQ(kind){
  const o=[];
  if(kind==="letters"){
    for(const l of pickN(L,8)){
      const r=Math.random(),w3=pickN(L,3,l);
      if(r<.34&&hasVoice())o.push({sd:l[1],h:`<div class="ar-say">🔊</div><p class="center">${T_("Which letter did you hear?","أي حرف سمعت؟")}</p>`,o:[l,...w3].map(x=>({t:x[0],f:1})),c:l[0]});
      else if(r<.67)o.push({h:`<div class="ar-big">${l[0]}</div><p class="center">${T_("What is the name of this letter?","ما اسم هذا الحرف؟")}</p>`,o:[l,...w3].map(x=>({t:T_(x[2],x[1])})),c:T_(l[2],l[1])});
      else o.push({h:`<div class="ar-say">${l[6]}</div><p class="center">${T_(`"${l[5]}" begins with which letter?`,`بأي حرف تبدأ كلمة «${l[4].replace(DIA,"")}»؟`)}</p>`,o:[l,...w3].map(x=>({t:x[0],f:1})),c:l[0]})}
  }else if(kind==="vowels"){
    for(let q=0;q<8;q++){const s=VS[Math.floor(Math.random()*VS.length)],w=VW[Math.floor(Math.random()*3)],ans=s[1]+w[1];
      const opts=new Set([ans]);while(opts.size<4){const s2=VS[Math.floor(Math.random()*VS.length)],w2=VW[Math.floor(Math.random()*3)];opts.add(s2[1]+w2[1])}
      o.push({h:`<div class="ar-big">${s[0]+w[0]}</div><p class="center">${T_("How do you read this?","كيف تقرأ هذا؟")}</p>`,o:shuffle([...opts]).map(x=>({t:x})),c:ans,sd:s[0]+w[0]})}
  }else{
    for(const w of pickN(W,8)){const w3=pickN(W,3,w);
      o.push({h:`<div class="ar-say">${w[2]}</div><p class="center">${T_(`Which word means "${w[1]}"?`,`أي كلمة تعني "${w[1]}"؟`)}</p>`,o:[w,...w3].map(x=>({t:x[0],f:1})),c:w[0]})}
  }
  return o.map(q=>{const opts=shuffle(q.o);return{h:q.h,sd:q.sd,o:opts,a:opts.findIndex(x=>x.t===q.c)}})}
function quiz(){
  const q=V.qs[V.n];stopSay();
  wrap(`<h2>📝 ${V.n+1} / ${V.qs.length}</h2><div class="ar-bar"><i style="width:${Math.round(100*V.n/V.qs.length)}%"></i></div>
  <div class="ar-box">${q.h}${q.sd?`<div class="center"><button class="btn green" onclick="araSayS('${q.sd}')">🔊 ${T_("Hear","اسمع")}</button></div><p id="armsg" class="center ar-s"></p>`:""}</div>
  ${q.o.map((x,i)=>`<button class="ar-opt${x.f?" fa":""}" onclick="araAns(${i})">${eh(x.t)}</button>`).join("")}`);
  if(q.sd&&hasVoice())setTimeout(()=>{if(V&&V.mode==="quiz"&&V.qs[V.n]===q)say(q.sd,null,.7)},350)}
function startQuiz(kind){V={mode:"quiz",kind,qs:makeQ(kind),n:0,ok:0,lock:false};quiz()}
function endQuiz(){
  const n=V.qs.length,p=Math.round(100*V.ok/n),rw=reward(p,V.kind),k=V.kind;V.mode="end";
  wrap(`<h2>${p>=75?"🎉":"💪"} ${V.ok} / ${n}</h2><div class="ar-box center">${p>=75?T_("Excellent! Masha Allah!","ممتاز! ما شاء الله!"):T_("Good try! Practise a little more and try again.","محاولة جيدة! تدرّب أكثر وحاول من جديد.")}${rw}</div>
  <div class="center"><button class="btn" onclick="araQuiz('${k}')">${T_("🔁 Again","🔁 من جديد")}</button><button class="btn alt" onclick="araHome()">${T_("⬅ Back","رجوع ➡")}</button></div>`)}
/* ---------- globals used by the buttons ---------- */
window.araHome=home;window.araLetters=letters;window.araLetter=letter;window.araVowels=vowels;window.araWords=words;window.araWord=word;window.araCoach=coach;window.araQuiz=startQuiz;
window.araSayL=i=>say(L[i][1],"arbig",.6);window.araSayW=i=>say(L[i][4],"arex",.6);
window.araSayWord=(i,r)=>say(W[i][0],"arw",r);window.araSayS=t=>say(t,null,.6);
window.araMic=mic;window.araSelf=i=>{good(i);const r=document.getElementById("arres");if(r)r.innerHTML=`<div class="ar-say">🌟</div><b>${T_("Well done! +5 ⭐","أحسنت! +5 ⭐")}</b>`};
window.araAns=function(i){
  if(!V||V.mode!=="quiz"||V.lock)return;V.lock=true;const q=V.qs[V.n],bs=[...document.querySelectorAll(".ar-opt")];
  bs.forEach((b,k)=>{if(k===q.a)b.classList.add("ok");else if(k===i)b.classList.add("no")});if(i===q.a)V.ok++;
  setTimeout(()=>{if(!V||V.mode!=="quiz")return;V.n++;V.lock=false;if(V.n>=V.qs.length)endQuiz();else quiz()},1000)};
window.araClose=function(){stopSay();stopMic();V=null;try{subjectsHome()}catch(e){window.home()}};
window.araOpen=function(){try{EDU.h.stopAll()}catch(e){}home()};
/* a card on the subject picker, right after Islam */
const _home=window.home;
window.home=function(){
  const r=_home.apply(this,arguments);
  try{V=null;stopSay();
    if(EDU.h.SUBJ===null&&S.lang){const g=document.querySelector(".subjs");
      if(g&&!g.querySelector(".sj-ara")){
        const card=`<div class="subj sj-ara" id="arabtn" role="button" tabindex="0" onclick="araOpen()" onkeydown="if(event.key==='Enter')araOpen()">${["✏️","⭐","📖","🔤"].map((e,i)=>`<span class="dc" style="left:${[4,82,3,84][i]}%;top:${[4,4,50,50][i]}%" aria-hidden="true">${e}</span>`).join("")}<span class="big">ع</span><h2>${T_("Arabic","العربية")}</h2><div class="o">${T_("العربية","Arabic")}</div><div class="pg">🎤 ${T_("Learn to read with a helper","تعلّم القراءة مع مساعد")} · ✔ ${seenCount()}/28</div></div>`;
        const isl=g.querySelector(".sj-isl")||g.querySelector(".sj-lib");
        if(isl)isl.insertAdjacentHTML("afterend",card);else g.insertAdjacentHTML("beforeend",card)}}
  }catch(e){}
  return r};
EDU.arabic={L,W,home};
}catch(err){console.error("arabic18 failed",err)}
})();
