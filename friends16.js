/* WORLD OF EDUCATION - Friends: search for a player by exact name, send/accept friend requests, see who is online, join their multiplayer party.
   No server: every logged-in player is a PeerJS peer called "woe1-<name>". Friend data lives in S.edu.fr (saved in account codes).
   Safety: exact-name search only, requests must be accepted, no chat with strangers, a "hide me" switch, block, and a secret shared at accept time so nobody can pretend to be a friend. */
(function(){"use strict";
try{
const T_=(a,b)=>LANG==="ar"?b:a;
const E=()=>EDU.h.ed();
const enc=n=>"woe1-"+String(n).trim().toLowerCase().replace(/[^a-wyz0-9]/g,c=>"x"+c.codePointAt(0).toString(16)+"x");
const lc=s=>String(s||"").trim().toLowerCase();
const clean=s=>String(s||"").replace(/[<>]/g,"").trim().slice(0,24);
function F(w){const e=E();if(!e.fr||typeof e.fr!=="object"){if(!w)return{f:[],o:[],i:[],b:[],h:0};e.fr={}}const f=e.fr;["f","o","i","b"].forEach(k=>{if(!Array.isArray(f[k]))f[k]=[]});return f}
const ST={};let FP=null,FN=null,up=false,poll=null,view="",found=null,msg="";const pend={};
const st=document.createElement("style");
st.textContent=`.fr{max-width:760px;margin:0 auto}.fr h1{text-align:center;color:var(--gold)}
.fr-box{background:#ffffff18;border:1px solid var(--line);border-radius:16px;padding:12px;margin:10px 0}
.fr-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 4px;border-bottom:1px solid #ffffff22}.fr-row:last-child{border:0}
.fr-nm{flex:1;min-width:120px;font-weight:bold;font-size:1.1rem;overflow-wrap:anywhere}
.fr-in{flex:1 1 200px;min-height:44px;border-radius:12px;border:0;padding:0 12px;font:inherit;font-size:1.05rem;color:#1b1464}
.fr-s{font-size:.9rem;opacity:.95}.fr .btn{margin:2px;padding:8px 14px}
.fr-av{position:relative;display:inline-block;font-size:1.9rem;width:46px;height:46px;line-height:46px;text-align:center;background:#ffffff30;border-radius:50%}.fr-dot{position:absolute;right:0;bottom:0;width:15px;height:15px;border-radius:50%;border:2px solid #fff}.fr-dot.on{background:#22c55e;box-shadow:0 0 8px #22c55e}.fr-dot.off{background:#111}.fr-badge{background:var(--red);color:#fff;border-radius:999px;padding:0 7px;font-size:.8rem;margin-inline-start:4px}`;
document.head.appendChild(st);

/* ---------- connection ---------- */
function loadPeer(cb){
  if(window.Peer)return cb();
  if(loadPeer.q){loadPeer.q.push(cb);return}
  loadPeer.q=[cb];const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js";
  s.onload=()=>{const q=loadPeer.q;loadPeer.q=null;q.forEach(f=>f())};s.onerror=()=>{loadPeer.q=null};document.head.appendChild(s);
}
function stop(){clearInterval(poll);poll=null;up=false;if(FP){try{FP.destroy()}catch(e){}}FP=null;FN=null}
function start(){
  if(typeof ACC==="undefined"||!ACC||!S.lang){if(FP)stop();return}
  if(FP&&FN===ACC)return;
  stop();const me=ACC;FN=me;
  loadPeer(()=>{
    if(FN!==me||FP)return;
    let p;try{p=new Peer(enc(me))}catch(e){return}FP=p;
    p.on("open",()=>{up=true;pollAll();clearInterval(poll);poll=setInterval(pollAll,20000);if(view)render()});
    p.on("connection",c=>{c.on("data",m=>{try{onMsg(c,m)}catch(e){}})});
    p.on("disconnected",()=>{up=false;try{p.reconnect()}catch(e){}});
    p.on("close",()=>{up=false;if(FP===p)FP=null});
    p.on("error",e=>{
      if(e.type==="unavailable-id"){up=false;msg=T("Someone is already online with your name on another device.","شخص آخر متصل باسمك على جهاز آخر.");if(FP===p)FP=null;try{p.destroy()}catch(_){}if(view)render();return}
      if(e.type==="peer-unavailable"){const m=String(e.message||"");Object.keys(pend).forEach(id=>{if(m.indexOf(id)>=0&&pend[id]){const f=pend[id];delete pend[id];f(null)}})}
    });
  });
}
function ask(name,m,ms){
  return new Promise(res=>{
    if(!FP||!up){res(null);return}
    const id=enc(name);let done=false,c,t;
    const fin=v=>{if(done)return;done=true;clearTimeout(t);delete pend[id];try{c&&c.close()}catch(e){}res(v)};
    pend[id]=fin;
    try{c=FP.connect(id,{reliable:true})}catch(e){return fin(null)}
    t=setTimeout(()=>fin(null),ms||6000);
    c.on("open",()=>{try{c.send(m)}catch(e){fin(null)}});c.on("data",d=>fin(d));c.on("close",()=>fin(null));c.on("error",()=>fin(null));
  });
}
function party(){try{if(MP&&MP.code&&MP.peer&&(MP.live||MP.host))return String(MP.code).slice(0,8)}catch(e){}return null}
function addFriend(n,k){const fr=F(true);if(!fr.f.find(x=>lc(x.n)===lc(n)))fr.f.push({n,k});fr.o=fr.o.filter(x=>lc(x.n)!==lc(n));fr.i=fr.i.filter(x=>lc(x.n)!==lc(n));save()}
function onMsg(c,m){
  if(!m||typeof m!=="object")return;
  const fr=F(),nm=clean(m.n);
  if(m.t==="who"){c.send(fr.h?{t:"no"}:{t:"me",n:ACC,a:S.skin||"🧑‍🎓"});return}
  if(!nm||c.peer!==enc(nm)||lc(nm)===lc(ACC))return;
  const f=fr.f.find(x=>lc(x.n)===lc(nm)),k=String(m.k||"").slice(0,40);
  if(m.t==="st"){c.send(f&&f.k===k?{t:"st",k,p:party(),a:S.skin||"🧑‍🎓"}:{t:"no"});return}
  if(m.t==="req"){
    if(fr.b.some(x=>lc(x)===lc(nm)))return;
    if(f&&f.k===k){c.send({t:"acc",n:ACC,k});return}
    if(!k)return;
    if(!fr.i.find(x=>lc(x.n)===lc(nm))){const w=F(true);w.i.push({n:nm,k});save();try{toast("👥 "+T(nm+" wants to be your friend",nm+" يريد أن يصبح صديقك"))}catch(e){}if(view)render()}
    c.send({t:"got"});return}
  if(m.t==="acc"){const o=fr.o.find(x=>lc(x.n)===lc(nm));if(o&&o.k===k){addFriend(o.n,k);if(view)render()}return}
  if(m.t==="rm"){if(f&&f.k===k){const w=F(true);w.f=w.f.filter(x=>x!==f&&lc(x.n)!==lc(nm));save();delete ST[lc(nm)];if(view)render()}}
}
function reply(n,d){if(d&&d.t==="acc"){const o=F().o.find(x=>lc(x.n)===lc(n));if(o&&o.k===d.k){addFriend(o.n,o.k);return true}}return false}
async function pollAll(){
  if(!FP||!up)return;const fr=F();
  for(const o of fr.o.slice()){const d=await ask(o.n,{t:"req",n:ACC,k:o.k});if(reply(o.n,d)&&view)render()}
  for(const f of F().f.slice()){const d=await ask(f.n,{t:"st",n:ACC,k:f.k});const on=d&&d.t==="st"&&d.k===f.k;ST[lc(f.n)]=on?{on:true,p:d.p||null}:{on:false};if(on&&d.a&&typeof d.a==="string"&&d.a.length<12&&f.a!==d.a){f.a=d.a;save()}}
  if(view==="list")render();
}

/* ---------- screens ---------- */
const needAcc=()=>`<div class="fr-box center"><p>${T("Friends need an account, so your friends can find you by your name.","الأصدقاء يحتاجون حساباً حتى يجدك أصدقاؤك باسمك.")}</p><button class="btn green" onclick="accScreen()">👤 ${T("Account","الحساب")}</button></div>`;
const AVH=(a,on)=>`<span class="fr-av">${esc(a||"🧑‍🎓")}<i class="fr-dot ${on?"on":"off"}"></i></span>`;
function head(){return`${hud()}<div class="fr"><h1>👥 ${T("Friends","الأصدقاء")}</h1>`}
function render(){
  if(!view)return;
  if(typeof ACC==="undefined"||!ACC){app.innerHTML=head()+needAcc()+`<div class="center"><button class="btn" onclick="frClose()">${T("⬅ Back","رجوع ➡")}</button></div></div>`;return}
  start();
  const fr=F(),keep=$("frq")?$("frq").value:"";
  const stat=up?`🟢 ${T("You are online as","أنت متصل باسم")} <b>${esc(ACC)}</b>`:`⏳ ${T("Connecting…","جارٍ الاتصال…")}`;
  const foundHtml=found?(found.err?`<p class="fr-s">${esc(found.err)}</p>`:`<div class="fr-row">${AVH(found.a,!found.off)}<span class="fr-nm">${esc(found.n)}<br><span class="fr-s">${found.off?"⚫ "+T("Not online right now. You can still send a request.","غير متصل الآن. يمكنك إرسال طلب مع ذلك."):"🟢 "+T("Online","متصل")}</span></span>${found.state==="friend"?`<span class="fr-s">✅ ${T("Already your friend","صديقك بالفعل")}</span>`:found.state==="sent"?`<span class="fr-s">📨 ${T("Request sent","تم إرسال الطلب")}</span>`:`<button class="btn green" onclick="frAdd()">➕ ${T("Add friend","أضف صديقاً")}</button>`}</div>`):"";
  const reqs=fr.i.length?`<div class="fr-box"><h3>📨 ${T("Friend requests","طلبات الصداقة")}</h3>${fr.i.map((r,k)=>`<div class="fr-row">${AVH("🧑‍🎓",false)}<span class="fr-nm">${esc(r.n)}</span><button class="btn green" onclick="frAccept(${k})">✔ ${T("Accept","قبول")}</button><button class="btn" onclick="frDecline(${k},0)">✖</button><button class="btn red" onclick="frDecline(${k},1)" title="${T("Block","حظر")}">🚫</button></div>`).join("")}</div>`:"";
  const out=fr.o.map((o,k)=>`<div class="fr-row">${AVH("🧑‍🎓",false)}<span class="fr-nm">${esc(o.n)}<br><span class="fr-s">📤 ${T("Waiting for them to accept","بانتظار موافقتهم")}</span></span><button class="btn" onclick="frCancel(${k})" title="${T("Cancel","إلغاء")}">✖</button></div>`).join("");
  const list=fr.f.length?fr.f.map((f,k)=>{const s=ST[lc(f.n)];const label=!s?`⏳ ${T("checking…","جارٍ التحقق…")}`:!s.on?`⚪ ${T("Offline","غير متصل")}`:s.p?`🎮 ${T("In a party","في مجموعة")}`:`🟢 ${T("Online","متصل")}`;
    return`<div class="fr-row">${AVH(f.a,s&&s.on)}<span class="fr-nm">${esc(f.n)}</span><span class="fr-s">${label}</span>${s&&s.p?`<button class="btn green" onclick="frJoin('${esc(s.p)}')">🎮 ${T("Join","انضم")}</button>`:""}<button class="btn" onclick="frRemove(${k})" title="${T("Remove","إزالة")}">🗑️</button></div>`}).join(""):fr.o.length?"":`<p class="center fr-s">${T("No friends yet. Search for a friend by their exact name above.","لا أصدقاء بعد. ابحث عن صديق بكتابة اسمه كاملاً في الأعلى.")}</p>`;
  view="list";
  app.innerHTML=`${head()}<p class="center fr-s">${stat}${msg?`<br>⚠️ ${esc(msg)}`:""}</p>
  <div class="fr-box"><h3>🔍 ${T("Search for people","ابحث عن أشخاص")}</h3><div style="display:flex;gap:8px;flex-wrap:wrap"><input id="frq" class="fr-in" maxlength="24" autocomplete="off" value="${esc(keep)}" placeholder="${T("Type your friend's exact name","اكتب اسم صديقك كما هو")}" onkeydown="if(event.key==='Enter')frSearch()"><button class="btn green" onclick="frSearch()">🔍 ${T("Search","بحث")}</button></div><div id="frres">${foundHtml}</div>
  <p class="fr-s">${T("Green dot = online, black dot = offline. You can add people even when they are offline. Only add people you know.","النقطة الخضراء = متصل، السوداء = غير متصل. يمكنك إضافة الأشخاص حتى لو كانوا غير متصلين. أضف فقط من تعرفهم.")}</p></div>
  ${reqs}<div class="fr-box"><h3>👥 ${T("My friends","أصدقائي")} (${fr.f.length})</h3>${list}${out}</div>
  <div class="fr-box"><label><input type="checkbox" ${fr.h?"checked":""} onchange="frHide(this.checked)"> 🔒 ${T("Hide me from search (friends can still see me)","أخفني من البحث (يبقى أصدقائي قادرين على رؤيتي)")}</label>
  ${fr.b.length?`<p class="fr-s">🚫 ${T("Blocked","المحظورون")}: ${fr.b.map(esc).join("، ")} <button class="btn" onclick="frUnblock()">${T("Unblock all","إلغاء الحظر")}</button></p>`:""}</div>
  <div class="fr-box"><h3>🛡️ ${T("Safety & limits","الأمان والحدود")}</h3><ul class="fr-s" style="margin:0;padding-inline-start:20px;line-height:1.6"><li>${T("Only add people you know in real life.","أضف فقط أشخاصاً تعرفهم في الواقع.")}</li><li>${T("People are found by their exact name only. Offline friends get your request when you are both online at the same time. Check the spelling!","يُعثر على الأشخاص باسمهم الكامل فقط. يصل طلبك للصديق غير المتصل عندما تكونان متصلين معاً. تأكد من الإملاء!")}</li><li>${T("Nobody becomes a friend unless they accept. There is no chat with strangers.","لا يصبح أحد صديقاً إلا إذا قبل. لا توجد محادثة مع الغرباء.")}</li><li>${T("Never share your real name, address, school or phone number.","لا تشارك اسمك الحقيقي أو عنوانك أو مدرستك أو رقم هاتفك أبداً.")}</li><li>${T("Requests to offline people are delivered when they come online.","تصل الطلبات للأشخاص غير المتصلين عندما يتصلون.")}</li><li>${T("Use 🚫 to block anyone, or 🔒 to hide yourself from search. Ask a parent if unsure.","استخدم 🚫 لحظر أي شخص أو 🔒 للاختباء من البحث. اسأل أحد والديك عند الشك.")}</li></ul></div>
  <div class="center"><button class="btn" onclick="frClose()">${T("⬅ Back","رجوع ➡")}</button></div></div>`;
}
window.frOpen=function(){view="list";found=null;msg="";try{EDU.h.stopAll()}catch(e){}render();start()};
window.frClose=function(){view="";clearTimeout(window.__frt);try{subjectsHome()}catch(e){home()}};
window.frSearch=async function(){
  const n=clean($("frq").value);if(!n)return;
  const fr=F();
  if(lc(n)===lc(ACC)){found={err:T("That is you!","هذا أنت!")};render();return}
  if(!FP||!up){found={err:T("Still connecting. Try again in a moment.","ما زلنا نتصل. حاول بعد قليل.")};render();return}
  $("frres").innerHTML=`<p class="fr-s">⏳ ${T("Searching…","جارٍ البحث…")}</p>`;
  const d=await ask(n,{t:"who",n:ACC});
  if(view!=="list")return;
  const isF0=x=>fr.f.some(y=>lc(y.n)===lc(x)),isO0=x=>fr.o.some(y=>lc(y.n)===lc(x));
  if(!d||d.t!=="me"||lc(d.n)!==lc(n)){found={n,off:true,state:isF0(n)?"friend":isO0(n)?"sent":""}}
  else{found={n:String(d.n).slice(0,24),a:typeof d.a==="string"&&d.a.length<12?d.a:"",state:isF0(d.n)?"friend":isO0(d.n)?"sent":""}}
  render();
};
window.frAdd=async function(){
  if(!found||!found.n)return;const w=F(true),n=found.n;
  if(w.b.some(x=>lc(x)===lc(n)))w.b=w.b.filter(x=>lc(x)!==lc(n));
  const k=Math.random().toString(36).slice(2)+Date.now().toString(36);
  w.o.push({n,k});save();if(found.a){}found.state="sent";render();
  const d=await ask(n,{t:"req",n:ACC,k});reply(n,d);if(view)render();
};
window.frAccept=async function(k){
  const w=F(true),r=w.i[k];if(!r)return;addFriend(r.n,r.k);render();
  await ask(r.n,{t:"acc",n:ACC,k:r.k});pollAll();
};
window.frCancel=function(k){const w=F(true);w.o.splice(k,1);save();render()};
window.frDecline=function(k,block){const w=F(true),r=w.i[k];if(!r)return;w.i.splice(k,1);if(block)w.b.push(r.n);save();render()};
window.frRemove=async function(k){
  const w=F(true),f=w.f[k];if(!f)return;if(!confirm(T("Remove "+f.n+" from your friends?","هل تريد إزالة "+f.n+" من أصدقائك؟")))return;
  w.f.splice(k,1);save();delete ST[lc(f.n)];render();ask(f.n,{t:"rm",n:ACC,k:f.k},3000);
};
window.frHide=function(v){const w=F(true);w.h=v?1:0;if(!v&&!w.f.length&&!w.o.length&&!w.i.length&&!w.b.length)delete E().fr;save()};
window.frUnblock=function(){const w=F(true);w.b=[];save();render()};
window.frJoin=function(code){
  try{
    view="";mpAv("join",AVS[0]);mpJoinScreen();
    const i=$("pcode");if(i){i.value=String(code).toUpperCase().slice(0,4);mpJoin()}
  }catch(e){toast(T("Could not join. Try again.","تعذّر الانضمام. حاول مجدداً."))}
};

/* ---------- wiring: a Friends button on the subject picker ---------- */
const _home=window.home;
window.home=function(){
  const r=_home.apply(this,arguments);
  try{
    view=view&&view==="list"?"":view;
    if(EDU.h.SUBJ===null&&S.lang){
      const sh=[...document.querySelectorAll("#app .btn")].find(b=>/shop\(\)/.test(b.getAttribute("onclick")||""));
      if(sh&&!document.getElementById("frbtn")){
        const n=F().i.length;
        sh.insertAdjacentHTML("afterend",`<button class="btn alt" id="frbtn" onclick="frOpen()">👥 ${T("Friends","الأصدقاء")}${n?`<span class="fr-badge">${n}</span>`:""}</button>`);
      }
    }
    start();
  }catch(e){}
  return r;
};
setInterval(()=>{try{if(typeof ACC!=="undefined"&&ACC&&S.lang&&(FN!==ACC||!FP))start();else if((typeof ACC==="undefined"||!ACC)&&FP)stop()}catch(e){}},5000);
EDU.friends={enc,F,ask,start,stop,ST,status:()=>({up,FN})};
}catch(err){console.error("friends16 failed",err)}
})();
