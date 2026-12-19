/* WORLD OF EDUCATION - "Read my words": (1) microphone buttons so the child can talk instead of typing, (2) English sentences are translated to Arabic online (needs internet) when the game does not know them. */
(function(){"use strict";try{
if(window.__arRM31||!window.EDU||!EDU.arabic||typeof window.araReadGo!=="function"||typeof window.araReadMe!=="function")return;window.__arRM31=1;
var T_=function(a,b){return LANG==="ar"?b:a};
var eh=function(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var origMe=window.araReadMe,origGo=window.araReadGo,tok=0,rec=null;
function msg(h){var m=document.getElementById("arrm-mic");if(m)m.innerHTML=h}
function stopRec(){try{if(rec){rec.onresult=rec.onerror=rec.onend=null;rec.abort()}}catch(e){}rec=null}
window.araReadMe=function(){
  stopRec();tok++;origMe();
  try{
    var el=document.getElementById("arrm");if(!el)return;
    var row=el.parentNode.querySelector(".center");if(!row)return;
    var d=document.createElement("div");d.className="center";d.style.marginTop="6px";
    d.innerHTML='<button class="btn" onclick="araMic(\'en-US\')">🎤 '+T_("Speak English","تكلّم بالإنجليزية")+'</button> <button class="btn" onclick="araMic(\'ar-SA\')">🎤 '+T_("Speak Arabic","تكلّم بالعربية")+'</button><p id="arrm-mic" class="ar-s" style="margin:6px 0 0"></p>';
    row.parentNode.insertBefore(d,row.nextSibling)}catch(e){}};
var origMic=window.araMic;
window.araMic=function(lang){
  if(typeof lang==="number"&&origMic)return origMic.apply(this,arguments);
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){msg(T_("Talking is not supported in this browser. Try Chrome, Edge or Safari, or type your words.","الكلام غير مدعوم في هذا المتصفح. جرّب كروم أو إيدج أو سفاري، أو اكتب كلماتك."));return}
  stopRec();try{window.araSayStop()}catch(e){}
  var got=false,t0=Date.now(),r;
  try{r=new SR()}catch(e){msg(T_("Could not start the microphone.","تعذّر تشغيل الميكروفون."));return}
  rec=r;r.lang=lang;r.continuous=false;r.interimResults=false;r.maxAlternatives=1;
  r.onstart=function(){msg("🔴 "+T_("Listening... say your words now.","أستمع... قل كلماتك الآن."))};
  r.onresult=function(ev){
    try{var tx=ev.results[0][0].transcript||"";
      if(tx){got=true;var el=document.getElementById("arrm");if(el){el.value=tx.trim();msg("✅ "+eh(tx));window.araReadGo()}}}catch(e){}};
  r.onerror=function(ev){var c=ev&&ev.error;
    if(c==="not-allowed"||c==="service-not-allowed")msg(T_("The microphone is blocked. Allow the microphone for this website and try again.","الميكروفون محجوب. اسمح للموقع باستخدام الميكروفون ثم حاول مرة أخرى."));
    else if(c==="no-speech")msg(T_("I did not hear anything. Press the microphone button and speak.","لم أسمع شيئاً. اضغط زر الميكروفون وتكلّم."));
    else if(c!=="aborted")msg(T_("The microphone did not work ("+c+"). You can type instead.","الميكروفون لم يعمل ("+c+"). يمكنك الكتابة بدلاً منه."))};
  r.onend=function(){if(rec===r)rec=null;if(!got){var m=document.getElementById("arrm-mic");if(m&&/Listening|أستمع/.test(m.textContent))msg(T_("I did not hear anything. Press the microphone button and speak.","لم أسمع شيئاً. اضغط زر الميكروفون وتكلّم."))}};
  try{r.start()}catch(e){msg(T_("Could not start the microphone.","تعذّر تشغيل الميكروفون."))}};
window.araSayData=function(b){try{window.araSayS(b.getAttribute("data-t"))}catch(e){}};
function online(t,out,my){
  out.innerHTML='<div class="ar-box center ar-s">⏳ '+T_("Translating to Arabic...","جارٍ الترجمة إلى العربية...")+'</div>';
  var ctl=null,timer=null;
  try{ctl=new AbortController();timer=setTimeout(function(){try{ctl.abort()}catch(e){}},9000)}catch(e){}
  fetch("https://api.mymemory.translated.net/get?langpair=en%7Car&q="+encodeURIComponent(t.slice(0,300)),ctl?{signal:ctl.signal}:{})
  .then(function(r){return r.json()}).then(function(j){
    if(my!==tok||document.getElementById("arrm-out")!==out)return;
    var ar=j&&j.responseData&&j.responseData.translatedText||"";
    if(!/[\u0600-ۿ]/.test(ar)||/MYMEMORY|QUERY LENGTH|INVALID/i.test(ar))throw new Error("bad");
    ar=ar.replace(/&#39;|&quot;/g,"").replace(/[A-Za-z]+/g," ").replace(/\s+/g," ").trim();
    out.innerHTML='<div class="ar-box center"><div class="ar-font" style="font-size:1.7rem;line-height:2;direction:rtl">'+eh(ar)+'</div><div class="ar-s">'+eh(t)+'</div>'+
      '<button class="btn green" data-t="'+eh(ar)+'" onclick="araSayData(this)">🔊 '+T_("Read it for me","اقرأها لي")+'</button></div>'+
      '<div class="ar-box center ar-s">'+T_("This translation was made by a computer on the internet, so it can have mistakes. Ask an Arabic teacher if you are not sure. The words you typed were sent to a translation website.","هذه الترجمة صنعها حاسوب على الإنترنت، فقد تحتوي على أخطاء. اسأل معلم اللغة العربية إذا لم تكن متأكداً. أُرسلت الكلمات التي كتبتها إلى موقع للترجمة.")+'</div>';
    try{window.araSayS(ar)}catch(e){}
  }).catch(function(){
    if(my!==tok||document.getElementById("arrm-out")!==out)return;
    out.innerHTML='<div class="ar-box center ar-s">'+T_("I could not translate this sentence. Check that you are connected to the internet, or type it in Arabic.","لم أستطع ترجمة هذه الجملة. تأكد من اتصالك بالإنترنت أو اكتبها بالعربية.")+'</div>'+out.getAttribute("data-fb")
  }).then(function(){if(timer)clearTimeout(timer)})}
window.araReadGo=function(){
  var el=document.getElementById("arrm"),out=document.getElementById("arrm-out");
  var t=el?el.value.trim():"";
  origGo();tok++;var my=tok;
  try{
    if(!t||!out||/[\u0600-ۿ]/.test(t))return;
    var h=out.innerHTML;
    if(/can't translate whole|لا أستطيع ترجمة|did not find those|لم أجد هذه|I can read Arabic or English|أستطيع قراءة الحروف/.test(h)){
      if(/^[^A-Za-z]*$/.test(t))return;
      out.setAttribute("data-fb",h);online(t,out,my)}
  }catch(e){}};
}catch(err){console.error("arabic31 failed",err)}})();
