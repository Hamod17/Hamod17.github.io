/* WORLD OF EDUCATION - Multiplayer quiz parties for the Arabic reading and Islam sections (2 to 10 players).
   Uses the same party system as Science and English: one player creates a party, the others join with the code, everybody gets the same questions.
   Loaded after arabic22.js and multi23.js. */
(function(){"use strict";try{
if(window.__mpx)return;window.__mpx=1;
var EDU=window.EDU,H=EDU&&EDU.h;if(!H||!EDU.arabic||!EDU.islam)return;
var T_=function(a,b){return LANG==="ar"?b:a};
var DIA=/[ً-ْٰـ]/g;
var WORDS=EDU.arabic.W.map(function(x){return x.slice()});
var SENTS=(EDU.arabic.S||[]).map(function(x){return x.slice()});
var LET=EDU.arabic.L;
function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var NAMES={
  mpar:{icon:"🔤",name:{en:"Arabic reading quiz",ar:"اختبار القراءة العربية"},grade:{en:"Arabic reading",ar:"القراءة العربية"},boss:{en:"The Golden Scribe",ar:"الكاتب الذهبي"},bossIcon:"📜"},
  mpis:{icon:"☪️",name:{en:"Islam quiz",ar:"اختبار الإسلام"},grade:{en:"Islam",ar:"الإسلام"},boss:{en:"The Wise Scholar",ar:"العالِم الحكيم"},bossIcon:"🌙"}
};
/* stand-ins so the original lobby code can show the name of the party */
try{Object.keys(NAMES).forEach(function(id){var n=NAMES[id];WORLDS[id]={icon:n.icon,name:n.name,grade:n.grade,steps:[],boss:n.boss,bossIcon:n.bossIcon,edu:true}})}catch(e){}
var cache={};
var cl=function(s){return String(s).replace(/;/g,",")};
function mk(p,v,c,w,t){return[p,v||"",cl(c),w.map(cl).join(";"),t||25]}
function shuf(a,R){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
/* three different wrong answers taken from a list (never equal to the right one) */
function wrongs(list,right,R){var out=[],seen={};seen[right]=1;var g=0;while(out.length<3&&g++<400){var x=list[Math.floor(R()*list.length)];if(!seen[x]){seen[x]=1;out.push(x)}}return out.length===3?out:null}
function buildArabic(){
  var R=rng(20261218),Q=[[],[],[],[],[]],i,l,w,x,q;
  var letters=LET.map(function(z){return z[0]}),namesEn=LET.map(function(z){return z[2]+"|"+z[1]});
  LET.forEach(function(z){
    if(x=wrongs(letters,z[0],R))Q[0].push(mk("Which letter is called “"+z[2]+"”?|أي حرف اسمه «"+z[1]+"»؟","",z[0],x,20));
    if(x=wrongs(namesEn,z[2]+"|"+z[1],R))Q[0].push(mk("What is the name of this letter?|ما اسم هذا الحرف؟","<span style=\"font-size:3.2rem;line-height:1.3\">"+z[0]+"</span>",z[2]+"|"+z[1],x,20));
    if(x=wrongs(letters,z[0],R))Q[0].push(mk("“"+z[5]+"” begins with which letter?|بأي حرف تبدأ كلمة «"+z[4].replace(DIA,"")+"»؟",z[6],z[0],x,20));
  });
  var VS=[["ب","b"],["ت","t"],["م","m"],["ن","n"],["ل","l"],["س","s"],["ك","k"],["ر","r"],["د","d"],["ف","f"]],VW=[["َ","a"],["ِ","i"],["ُ","u"]],all=[];
  VS.forEach(function(s){VW.forEach(function(v){all.push(s[1]+v[1])})});
  VS.forEach(function(s){VW.forEach(function(v){var ans=s[1]+v[1];if(x=wrongs(all,ans,R))Q[1].push(mk("How do you read this?|كيف تقرأ هذا؟","<span style=\"font-size:3.2rem;line-height:1.5\">"+s[0]+v[0]+"</span>",ans,x,20))})});
  var idx=shuf(WORDS.map(function(_,k){return k}),R),en=WORDS.map(function(z){return z[1]}),ar=WORDS.map(function(z){return z[0]});
  idx.slice(0,220).forEach(function(k){w=WORDS[k];if(x=wrongs(en,w[1],R))Q[2].push(mk("What does “"+w[0]+"” mean?|ماذا تعني «"+w[0]+"»؟","",w[1],x,22))});
  idx.slice(220,440).forEach(function(k){w=WORDS[k];if(x=wrongs(ar,w[0],R))Q[3].push(mk("Which word means “"+w[1]+"”?|أي كلمة تعني «"+w[1]+"»؟",w[2]||"",w[0],x,22))});
  var ss=SENTS.filter(function(z){return z[0].length<70&&z[1].length<70}),sen=ss.map(function(z){return z[1]});
  shuf(ss,R).slice(0,140).forEach(function(z){if(x=wrongs(sen,z[1],R))Q[4].push(mk("What does this sentence mean?|ماذا تعني هذه الجملة؟","<div style=\"font-size:1.5rem;line-height:2;direction:rtl\">"+z[0]+"</div>",z[1],x,30))});
  var st=[
    ["Letters|الحروف","🔤","Say the letter out loud and look at its shape.|انطق الحرف بصوت عالٍ وانظر إلى شكله."],
    ["Vowels|الحركات","🔡","Fatha is a, kasra is i, damma is u.|الفتحة a والكسرة i والضمة u."],
    ["Words|الكلمات","📝","Read the word slowly, letter by letter.|اقرأ الكلمة ببطء حرفاً حرفاً."],
    ["Word match|مطابقة الكلمات","🧩","Think of the picture and the meaning.|فكّر في الصورة والمعنى."],
    ["Sentences|الجمل","💬","Find the words you know inside the sentence.|ابحث عن الكلمات التي تعرفها داخل الجملة."]];
  return st.map(function(z,k){var p=z[0].split("|"),t=z[2].split("|");return{n:{en:p[0],ar:p[1]},ic:z[1],tip:{en:t[0],ar:t[1]},q:Q[k]}}).filter(function(s){return s.q.length>=4});
}
function buildIslam(){
  var out=[];
  (EDU.islam.D||[]).forEach(function(sec){
    var q=[];(sec.topics||[]).forEach(function(t){(t.q||[]).forEach(function(r){
      if(!r||r.length<6)return;var c=r[1+r[5]],w=[1,2,3,4].filter(function(k){return k!==1+r[5]}).map(function(k){return r[k]});
      q.push(mk(r[0],"",c,w,30))})});
    if(q.length>=4){var p=String(sec.t||"").split("|");out.push({n:{en:p[0],ar:p[1]||p[0]},ic:sec.ic||"⭐",tip:{en:"Think about what you learned in the lesson.",ar:"تذكّر ما تعلّمته في الدرس."},q:q})}
  });
  return out;
}
function get(id){
  if(cache[id])return cache[id];var n=NAMES[id];if(!n)return null;
  var steps=id==="mpar"?buildArabic():buildIslam();if(!steps.length)return null;
  var s={id:id,ic:n.icon,name:n.name,cls:"w15",ord:900,tag:{en:"",ar:""},worlds:[],sw:{id:id+"X",steps:[],name:n.name,grade:n.grade}};
  var W={id:id,icon:n.icon,cls:"w15",name:n.name,grade:n.grade,boss:n.boss,bossIcon:n.bossIcon,steps:steps,subj:s,wi:0};
  s.worlds.push(W);return(cache[id]={s:s,W:W,wi:0});
}
/* the party code finds our worlds */
var oFind=H.findW;
H.findW=function(id){return NAMES[id]?get(id):oFind.apply(this,arguments)};
/* starting a round: our world is added to the registry only while the round is being created */
var oStart=EDU.startMP;
EDU.startMP=function(w,s,seed){
  var x=NAMES[w]&&get(w);if(!x)return oStart.apply(this,arguments);
  var R=EDU.subjects;R.push(x.s);
  try{return oStart.apply(this,arguments)}finally{var i=R.indexOf(x.s);if(i>=0)R.splice(i,1)}
};
/* buttons */
window.mpxGo=function(id){try{MPW=id;window.mpMenu()}catch(e){console.error(e)}};
var oMenu=window.mpMenu;
window.mpMenu=function(){
  var r=oMenu.apply(this,arguments);
  try{if(NAMES[MPW]){var b=document.querySelector(".center .btn");if(b)b.setAttribute("onclick",MPW==="mpar"?"araHome()":"islHome()")}}catch(e){}
  return r;
};
function btn(cls,ic,nm,sub,id){return '<button class="'+cls+'-card" data-mpx="'+id+'" onclick="mpxGo(\''+id+'\')"><span class="'+cls+'-ic">'+ic+'</span><span class="'+cls+'-nm">'+nm+'<br><span class="'+cls+'-s">'+sub+'</span></span><span>›</span></button>'}
function addBtns(){try{
  var a=document.querySelector(".ar");
  if(a&&!a.querySelector("[data-mpx]")){
    var w=[].slice.call(a.querySelectorAll("button.ar-card")).filter(function(b){return/araWords\(/.test(b.getAttribute("onclick")||"")})[0];
    if(w){var after=a.querySelector("[data-sent]")||w;after.insertAdjacentHTML("afterend",btn("ar","👥",T_("Multiplayer quiz","اختبار جماعي"),T_("Play with friends (2 to 10 players)","العب مع أصدقائك (من 2 إلى 10 لاعبين)"),"mpar"))}
  }
  var s=document.querySelector(".is-card[onclick^='islSur(']");
  if(s&&!s.parentNode.querySelector("[data-mpx]"))s.insertAdjacentHTML("afterend",btn("is","👥",T_("Multiplayer quiz","اختبار جماعي"),T_("Play with friends (2 to 10 players)","العب مع أصدقائك (من 2 إلى 10 لاعبين)"),"mpis"));
}catch(e){}}
try{new MutationObserver(addBtns).observe(document.body,{childList:true,subtree:true});addBtns()}catch(e){}
}catch(err){console.error("multi24 failed",err)}})();
