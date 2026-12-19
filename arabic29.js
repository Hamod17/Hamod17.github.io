/* WORLD OF EDUCATION - Arabic: "Read my words" - type anything, press "Read it for me", and the Arabic voice reads it. Arabic text is read as it is typed; English words are matched with the game's Arabic words and sentences. */
(function(){"use strict";try{
if(window.__arRM||!window.EDU||!EDU.arabic)return;window.__arRM=1;
var T_=function(a,b){return LANG==="ar"?b:a};
var eh=function(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var base=null;
function grab(){try{var W=EDU.arabic.W;if(!base&&W.length>1000&&W[0][1]==="door")base=W.map(function(x){return x.slice()})}catch(e){}}
var norm=function(s){return String(s).toLowerCase().replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim()};
var SAYL=[];
function wrap(h){app.innerHTML=hud()+'<div class="ar">'+h+'</div>'}
function stop(){try{window.araSayStop()}catch(e){}}
window.araReadSay=function(i){if(SAYL[i])try{window.araSayS(SAYL[i])}catch(e){}};
function item(ar,en,emo){var i=SAYL.length;SAYL.push(ar);
  return '<div class="ar-box center"><div class="ar-font" style="font-size:1.7rem;line-height:2;direction:rtl">'+eh(ar)+'</div>'+(en?'<div class="ar-s">'+(emo?emo+' ':'')+eh(en)+'</div>':'')+
  '<button class="btn green" onclick="araReadSay('+i+')">🔊 '+T_("Read it for me","اقرأها لي")+'</button></div>'}
window.araReadMe=function(){
  stop();grab();SAYL.length=0;
  wrap('<h2>✍️ '+T_("Read my words","اقرأ كلماتي")+'</h2>'+
  '<p class="center ar-s">'+T_("Type a word or a sentence, then press the button and the Arabic voice reads it. Type it in Arabic to hear exactly what you wrote. You can also type English words and I will look for their Arabic.","اكتب كلمة أو جملة ثم اضغط الزر ليقرأها لك الصوت العربي. اكتبها بالعربية لتسمع ما كتبته بالضبط. ويمكنك كتابة كلمات إنجليزية وسأبحث لك عن معناها بالعربية.")+'</p>'+
  '<div class="ar-box"><textarea id="arrm" rows="3" dir="auto" style="width:100%;box-sizing:border-box;font-size:1.3rem;padding:10px;border-radius:12px;border:2px solid #fff6;background:#0003;color:#fff" placeholder="'+T_("Type here... (example: هذه أمي)","اكتب هنا... (مثال: هذه أمي)")+'"></textarea>'+
  '<div class="center"><button class="btn green" onclick="araReadGo()">🔊 '+T_("Read it for me","اقرأها لي")+'</button> <button class="btn" onclick="document.getElementById(\'arrm\').value=\'\';document.getElementById(\'arrm-out\').innerHTML=\'\'">🧹 '+T_("Clear","مسح")+'</button></div></div>'+
  '<div id="arrm-out"></div><div class="center"><button class="btn" onclick="araHome()">'+T_("⬅ Back","رجوع ➡")+'</button></div>');
  try{window.scrollTo(0,0)}catch(e){}};
window.araReadGo=function(){
  var el=document.getElementById("arrm"),out=document.getElementById("arrm-out");if(!el||!out)return;
  var t=el.value.trim();SAYL.length=0;stop();
  if(!t){out.innerHTML='<div class="ar-box center">'+T_("Type something first.","اكتب شيئاً أولاً.")+'</div>';return}
  if(/[\u0600-ۿ]/.test(t)){
    var ar=t.replace(/[A-Za-z]+/g," ").replace(/\s+/g," ").trim();
    out.innerHTML=item(ar,"","");try{window.araSayS(ar)}catch(e){}return}
  var n=norm(t);
  if(!n){out.innerHTML='<div class="ar-box center">'+T_("I can read Arabic or English letters. Try typing a word.","أستطيع قراءة الحروف العربية أو الإنجليزية. جرّب كتابة كلمة.")+'</div>';return}
  grab();var S=EDU.arabic.S||[],h="",found=false,i,k;
  for(i=0;i<S.length;i++)if(norm(S[i][1])===n){h+=item(S[i][0],S[i][1],S[i][2]);found=true;break}
  if(!found&&base)for(i=0;i<base.length;i++)if(norm(base[i][1])===n){h+=item(base[i][0],base[i][1],base[i][2]);found=true;break}
  if(found){out.innerHTML=h;try{window.araSayS(SAYL[0])}catch(e){}return}
  var toks=n.split(" "),seen={},list=[];
  toks.forEach(function(w){if(seen[w])return;seen[w]=1;var cand=[w];if(w.length>3&&/s$/.test(w))cand.push(w.slice(0,-1));
    for(k=0;k<cand.length&&base;k++){for(i=0;i<base.length;i++)if(norm(base[i][1])===cand[k]){list.push(base[i]);return}}});
  h='<div class="ar-box center ar-s">'+T_("I can't translate whole English sentences yet. Here are the Arabic words I know from what you typed. To hear a full sentence, type it in Arabic.","لا أستطيع ترجمة جمل إنجليزية كاملة بعد. هذه هي الكلمات العربية التي أعرفها مما كتبته. لتسمع جملة كاملة اكتبها بالعربية.")+'</div>';
  if(list.length){list.forEach(function(w){h+=item(w[0],w[1],w[2])})}
  else h+='<div class="ar-box center">'+T_("I did not find those words. Try other words, or type in Arabic.","لم أجد هذه الكلمات. جرّب كلمات أخرى أو اكتب بالعربية.")+'</div>';
  out.innerHTML=h};
/* the button on the Arabic home screen */
function addCard(){try{
  var box=document.querySelector(".ar");if(!box||box.querySelector("[data-readme]"))return;
  var anchor=box.querySelector("[data-quran]")||box.querySelector("[data-sent]");if(!anchor)return;
  grab();
  var b=document.createElement("button");b.className="ar-card";b.setAttribute("data-readme","1");b.setAttribute("onclick","araReadMe()");
  b.innerHTML='<span class="ar-ic">✍️</span><span class="ar-nm">'+T_("Read my words","اقرأ كلماتي")+'<br><span class="ar-s">'+T_("Type anything and hear it","اكتب أي شيء واسمعه")+'</span></span><span>›</span>';
  anchor.parentNode.insertBefore(b,anchor.nextSibling)}catch(e){}}
try{var ob=new MutationObserver(addCard);ob.observe(document.body,{childList:true,subtree:true});addCard()}catch(e){}
}catch(err){console.error("arabic29 failed",err)}})();
