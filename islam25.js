/* WORLD OF EDUCATION - Islam: (1) a "read it out loud yourself" microphone button under every verse of every surah (right letters green, wrong letters red),
   (2) Islamic sentences (same buttons as the Arabic sentences: hear it, read it to the coach, quiz). Data is in islam25d.js. */
(function(){"use strict";try{
if(window.__islx)return;window.__islx=1;
var T_=function(a,b){return LANG==="ar"?b:a};
var eh=function(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var SAF=/^((?!chrome|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent||"");
var SR=function(){return window.SpeechRecognition||window.webkitSpeechRecognition};

/* ================= part 1: read a verse out loud ================= */
/* reduce Arabic text to plain letters, so a spoken word matches however the Quran text is written */
function nb(s){return String(s).replace(/ـ/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/ء/g,"").replace(/[^ء-ي]/g,"")}
function align(t,n){var m=t.length,k=n.length,d=[],i,j;for(i=0;i<=m;i++)d[i]=[i];for(j=1;j<=k;j++)d[0][j]=j;
  for(i=1;i<=m;i++)for(j=1;j<=k;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(t[i-1]===n[j-1]?0:1));
  var ok=[];for(i=0;i<m;i++)ok.push(false);i=m;j=k;
  while(i>0){if(j>0&&d[i][j]===d[i-1][j-1]+(t[i-1]===n[j-1]?0:1)){ok[i-1]=t[i-1]===n[j-1];i--;j--}else if(d[i][j]===d[i-1][j]+1){i--}else{j--}}
  return ok}
var REC=null,CUR=null;
function stopRec(){try{REC&&REC.abort()}catch(e){}REC=null;CUR=null}
function setBtn(id,on){var b=document.querySelector('[data-isxmic="'+id+'"]');if(b)b.textContent=on?"⏹ "+T_("I finished reading","أنهيت القراءة"):"🎤 "+T_("Read this verse out loud","اقرأ هذه الآية بصوتك")}
function clearMarks(id){var el=document.getElementById(id);if(!el)return;[].forEach.call(el.querySelectorAll(".c.rg,.c.rb"),function(c){c.classList.remove("rg","rb")})}
function show(id,h){var r=document.getElementById("isx-"+id);if(!r)return;r.style.display="block";r.innerHTML=h}
function begin(id){
  try{window.islStopL&&window.islStopL()}catch(e){}
  stopRec();clearMarks(id);
  var R=SR(),el=document.getElementById(id);if(!el)return;
  if(!R){show(id,T_("This browser cannot listen to you. Open the game in Google Chrome or Microsoft Edge to use the microphone.","هذا المتصفح لا يستطيع الاستماع. افتح اللعبة في جوجل كروم أو مايكروسوفت إيدج."));return}
  var nW=el.querySelectorAll(".w").length,acc="",cur="",err="",wantStop=false,finished=false,t0=Date.now(),maxMs=Math.min(60000,12000+nW*2500),silT=0,tm=0,r=null,ev=[],best="",tries=0;
  var S={stop:function(f){if(!f&&Date.now()-t0<1500){ev.push("stop-ignored");return}ev.push("stop");wantStop=true;try{r&&r.stop()}catch(e){}},abort:function(){ev.push("abort");wantStop=true;finished=true;clearTimeout(tm);clearTimeout(silT);try{r&&r.abort()}catch(e){}}};
  REC=S;CUR=id;
  function live(){show(id,'<div style="font-size:2rem">🎧</div>'+T_("I am listening… read the verse. Press the button when you finish.","أنا أستمع… اقرأ الآية. اضغط الزر عندما تنتهي.")+(cur.trim()?'<div class="is-s" style="direction:rtl">'+eh(cur.trim())+'</div>':''))}
  live();setBtn(id,true);
  function fin(){if(finished)return;finished=true;clearTimeout(tm);clearTimeout(silT);if(REC===S){REC=null;CUR=null}setBtn(id,false);var h=(acc+" "+cur).trim();if(!nb(h).length&&nb(best).length)h=best.trim();judge(id,h,err,ev.join(" > "))}
  function start(){
    r=new R();r.lang="ar-SA";r.continuous=!SAF;r.interimResults=!SAF;r.maxAlternatives=1;cur="";
    r.onresult=function(e){var s2="";for(var k=0;k<e.results.length;k++)s2+=" "+e.results[k][0].transcript;cur=s2;err="";ev.push("result");if(nb(s2).length>=nb(best).length)best=s2;live();clearTimeout(silT);silT=setTimeout(function(){S.stop(true)},6000)};
    r.onerror=function(e){err=(e&&e.error)||"error";ev.push("error:"+err);if(err==="not-allowed"||err==="service-not-allowed"||err==="network"||err==="audio-capture"||err==="language-not-supported")wantStop=true};
    r.onend=function(){ev.push("end");if(finished)return;acc+=" "+cur;cur="";if(!nb(acc).length&&!nb(best).length&&tries<6&&Date.now()-t0<maxMs&&(err==="aborted"||(wantStop&&Date.now()-t0<2500))&&err!=="not-allowed"&&err!=="network"&&err!=="audio-capture"){tries++;wantStop=false;err="";setTimeout(function(){if(!finished){try{start()}catch(x){fin()}}},400);return}if(!wantStop&&Date.now()-t0<maxMs){setTimeout(function(){if(!finished&&!wantStop){try{start()}catch(x){fin()}}else fin()},120);return}fin()};
    ev.push("start");try{r.start()}catch(e){err=err||"start";fin()}
  }
  tm=setTimeout(function(){S.stop(true)},maxMs);
  start();
}
function judge(id,heard,err,trail){
  var el=document.getElementById(id);if(!el)return;
  var n=[].slice.call(nb(heard));
  if(!n.length){
    var m;
    if(err==="not-allowed"||err==="service-not-allowed")m=T_("I need permission to use the microphone. Allow it in your browser and try again.","أحتاج إذن الميكروفون. اسمح به في المتصفح ثم حاول من جديد.");
    else if(err==="audio-capture")m=T_("I cannot find a microphone on this device. Plug one in and try again.","لا أجد ميكروفوناً في هذا الجهاز. وصّل ميكروفوناً وحاول من جديد.");
    else if(err==="network"||err==="language-not-supported")m=T_("The listening service does not work in this app or browser. Please open the game website in Google Chrome or Microsoft Edge.","خدمة الاستماع لا تعمل في هذا التطبيق أو المتصفح. افتح موقع اللعبة في جوجل كروم أو مايكروسوفت إيدج.");
    else if(heard.trim())m=T_("I heard something, but it was not Arabic letters:","سمعت شيئاً لكنه ليس حروفاً عربية:")+' '+eh(heard);
    else m=T_("I did not hear anything. Press the microphone button and read a little louder.","لم أسمع شيئاً. اضغط زر الميكروفون واقرأ بصوت أعلى.")+(trail?'<div class="is-s">('+eh(trail)+')</div>':'');
    show(id,m);return}
  var spans=[].slice.call(el.querySelectorAll(".w .c")),T=[],TI=[];
  spans.forEach(function(s,i){var b=nb(s.textContent);for(var k=0;k<b.length;k++){T.push(b[k]);TI.push(i)}});
  if(!T.length)return;
  var ok=align(T,n),good=0,bad={};
  ok.forEach(function(x,k){var s=spans[TI[k]];if(x){good++;if(!bad[TI[k]])s.classList.add("rg")}else{bad[TI[k]]=1;s.classList.remove("rg");s.classList.add("rb")}});
  var pct=Math.round(100*good/T.length),part=n.length<T.length*0.6,ic=pct===100?"🌟":pct>=60?"💪":"🔁";
  var msg=part&&pct<100?T_("I heard only a small part. Read the whole verse, then press the button again.","سمعت جزءاً صغيراً فقط. اقرأ الآية كاملة ثم اضغط الزر."):pct===100?T_("Masha Allah! Excellent reading!","ما شاء الله! قراءة ممتازة!"):pct>=60?T_("Nice try! The red letters need help. The green letters are right.","محاولة جميلة! الحروف الحمراء تحتاج مساعدة والخضراء صحيحة."):T_("Let us try again. First press 🔊 to listen, then read slowly, word by word.","لنحاول من جديد. اضغط 🔊 لتستمع أولاً ثم اقرأ ببطء كلمة كلمة.");
  show(id,'<div style="font-size:2rem">'+ic+'</div><b>'+msg+'</b><div class="is-s">'+good+' / '+T.length+' '+T_("letters right","حرفاً صحيحاً")+'</div><div class="is-s" style="direction:rtl">'+T_("I heard","سمعتُ")+': '+eh(heard)+'</div>')}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-isxmic]");if(!b)return;var id=b.getAttribute("data-isxmic");if(REC&&CUR===id){try{REC.stop()}catch(x){}return}begin(id)});
var busyI=false;
function inject(){if(busyI)return;busyI=true;try{
  if(REC&&CUR&&!document.getElementById(CUR))stopRec();
  var vs=[].slice.call(document.querySelectorAll(".is-ar2[id^='ia']"));if(!vs.length)return;
  if(!document.querySelector(".isx-hint"))vs[0].insertAdjacentHTML("beforebegin",'<p class="center is-s isx-hint">🎤 '+T_("Now you read! Press the microphone under a verse and read it out loud. Right letters turn green, wrong letters turn red.","الآن أنت تقرأ! اضغط الميكروفون تحت الآية واقرأها بصوتك. الحروف الصحيحة تصير خضراء والخاطئة حمراء.")+'</p>');
  vs.forEach(function(v){if(document.getElementById("isx-"+v.id))return;
    var a=v;if(v.nextElementSibling&&/^ie/.test(v.nextElementSibling.id||""))a=v.nextElementSibling;
    a.insertAdjacentHTML("afterend",'<div class="isx center"><button class="btn alt" data-isxmic="'+v.id+'">🎤 '+T_("Read this verse out loud","اقرأ هذه الآية بصوتك")+'</button><div class="is-box isx-res" id="isx-'+v.id+'" style="display:none"></div></div>')})
}catch(e){}finally{busyI=false}}

/* ================= part 2: Islamic sentences ================= */
var D=window.ISL_SENT;
if(D&&window.EDU&&EDU.arabic&&EDU.arabic.W){
var W=EDU.arabic.W,SENT=[],GR=[];
D.forEach(function(g){var s=SENT.length;g.w.forEach(function(x){SENT.push([x[0],x[1],g.e])});GR.push({e:g.e,en:g.en,ar:g.ar,s:s,n:g.w.length})});
var mode="w",WB=null,cw="",dw=0;
var own=function(){try{return !!isOwner()}catch(e){return false}};
var ARA=function(){var e=EDU.h.ed();if(!e.ara||typeof e.ara!=="object")e.ara={};var a=e.ara;if(!a.d||typeof a.d!=="object")a.d={};if(typeof a.c!=="string")a.c="";if(typeof a.ic!=="string")a.ic="";return a};
function swapIn(){if(mode==="i")return;var a=ARA();WB=W.slice();W.length=0;SENT.forEach(function(x){W.push(x.slice())});cw=a.c;dw=a.d.words||0;a.c=a.ic;a.d.words=a.d.isents||0;mode="i";try{document.body.classList.add("ar-sent")}catch(e){}}
function swapOut(){if(mode!=="i")return;var a=ARA();a.ic=a.c;a.d.isents=a.d.words||0;a.c=cw;a.d.words=dw;W.length=0;WB.forEach(function(x){W.push(x)});WB=null;mode="w";try{document.body.classList.remove("ar-sent")}catch(e){}}
var os=window.save;
if(typeof os==="function")window.save=function(){if(mode!=="i")return os.apply(this,arguments);var a=ARA(),tc=a.c,td=a.d.words;a.ic=tc;a.d.isents=td||0;a.c=cw;a.d.words=dw;try{return os.apply(this,arguments)}finally{a.c=tc;a.d.words=td}};
var done=function(s,n){if(own())return n;var c=String(ARA().c||""),k=0;for(var i=s;i<s+n;i++)if(c[i]==="1")k++;return k};
var doneAll=function(){return own()?SENT.length:String(ARA().c||"").split("1").length-1};
var doneI=function(){var c=String(ARA().ic||""),k=0;for(var i=0;i<SENT.length;i++)if(c[i]==="1")k++;return own()?SENT.length:k};
function wrap(h){app.innerHTML=hud()+'<div class="ar">'+h+'</div>'}
var stop=function(){try{window.araSayStop()}catch(e){}};
function groups(){
  stop();
  wrap('<h2>💬 '+T_("Islamic sentences","جمل إسلامية")+'</h2><p class="center ar-s">'+doneAll()+' / '+SENT.length+' ✔ · '+T_("Pick a group","اختر مجموعة")+'</p>'+
  GR.map(function(g,i){return '<button class="ar-card" onclick="araGroup('+i+')"><span class="ar-ic">'+g.e+'</span><span class="ar-nm">'+T_(g.en,g.ar)+'<br><span class="ar-s">'+done(g.s,g.n)+' / '+g.n+' ✔</span></span><span>›</span></button>'}).join('')+
  '<div class="center"><button class="btn green" onclick="araQuiz(\'words\')">📝 '+T_("Sentences quiz","اختبار الجمل")+'</button></div><div class="center"><button class="btn" onclick="araHome()">'+T_("⬅ Back","رجوع ➡")+'</button></div>')}
function group(i){
  var g=GR[i];if(!g)return groups();stop();
  var h='<h2>'+g.e+' '+T_(g.en,g.ar)+'</h2><p class="center ar-s">'+done(g.s,g.n)+' / '+g.n+' ✔ · '+T_("Tap a sentence","اضغط على جملة")+'</p>';
  for(var k=g.s;k<g.s+g.n;k++){var w=W[k];h+='<button class="ar-card ar-scard" onclick="araWord('+k+')"><span class="ar-nm ar-font" style="font-size:1.35rem;line-height:1.8">'+w[0]+'<br><span class="ar-s" style="font-family:inherit">'+eh(w[1])+'</span></span></button>'}
  h+='<div class="center"><button class="btn green" onclick="araCoach('+g.s+')">🎤 '+T_("Start reading","ابدأ القراءة")+'</button></div><div class="center"><button class="btn" onclick="araWords()">'+T_("⬅ All groups","كل المجموعات ➡")+'</button></div>';
  wrap(h);try{window.scrollTo(0,0)}catch(e){}}
var pH=window.araHome,pW=window.araWords,pG=window.araGroup,pHome=window.home;
window.araHome=function(){if(mode==="i"){swapOut();return window.islHome()}return pH.apply(this,arguments)};
window.araWords=function(){return mode==="i"?groups():pW.apply(this,arguments)};
window.araGroup=function(i){return mode==="i"?group(i):pG.apply(this,arguments)};
/* the Arabic or Islam picture on the subject menu must never show the other list */
window.araOpen=function(){try{EDU.h.stopAll()}catch(e){}window.araHome()};
if(typeof pHome==="function")window.home=function(){swapOut();try{if(document.body.classList.contains("ar-sent"))window.araHome()}catch(e){}return pHome.apply(this,arguments)};
var pIO=window.islOpen;
window.islOpen=function(){swapOut();try{if(document.body.classList.contains("ar-sent"))window.araHome()}catch(e){}return pIO.apply(this,arguments)};
var pIH=window.islHome;
window.islHome=function(){swapOut();return pIH.apply(this,arguments)};
window.islSentences=function(){try{if(document.body.classList.contains("ar-sent")&&mode!=="i")window.araHome()}catch(e){}swapIn();groups()};
function addCard(){try{
  var s=document.querySelector(".is-card[onclick^='islSur(']");if(!s||s.parentNode.querySelector("[data-isent]"))return;
  s.insertAdjacentHTML("afterend",'<button class="is-card" data-isent="1" onclick="islSentences()"><span class="is-ic">💬</span><span class="is-nm">'+T_("Read sentences","اقرأ جملاً إسلامية")+'<br><span class="is-s">'+doneI()+' / '+SENT.length+' ✔</span></span><span>›</span></button>')}catch(e){}}
var busyF=false;
function fix(){if(busyF)return;busyF=true;try{
  var r=document.querySelector(".ar");if(!r)return;
  var tw=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),n,L=[];while((n=tw.nextNode()))L.push(n);
  L.forEach(function(n){var t=n.nodeValue,u=t.replace(/Which word means/g,"Which sentence means").replace(/Next word/g,"Next sentence").replace(/read the word/gi,"read the sentence").replace(/Read the word/g,"Read the sentence").replace(/read just the word/gi,"read just the sentence").replace(/Read just the word/g,"Read just the sentence").replace(/Words quiz/g,"Sentences quiz").replace(/All words/g,"All sentences").replace(/أي كلمة تعني/g,"أي جملة تعني").replace(/كلمة أخرى/g,"جملة أخرى").replace(/اقرأ الكلمة/g,"اقرأ الجملة").replace(/الكلمة/g,"الجملة").replace(/كل الكلمات/g,"كل الجمل");if(u!==t)n.nodeValue=u})}catch(e){}finally{busyF=false}}
window.__islxSent=function(){addCard();if(mode==="i")fix()};
}
/* page watcher */
try{var ob=new MutationObserver(function(){inject();if(window.__islxSent)window.__islxSent()});ob.observe(document.body,{childList:true,subtree:true});inject();if(window.__islxSent)window.__islxSent()}catch(e){}
/* colours for right/wrong letters */
try{var st=document.createElement("style");st.textContent=".c.rg{color:#2ee66b!important}.c.rb{color:#ff2d2d!important;text-shadow:0 0 8px #ff2d2d88}.isx{margin:2px 0 10px}.isx-res{margin:8px auto;max-width:560px;text-align:center}";document.head.appendChild(st)}catch(e){}
}catch(err){console.error("islam25 failed",err)}})();
