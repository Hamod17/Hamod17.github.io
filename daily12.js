/* MATH WORLD 1.2 - part 2: Secret Owner World access, Daily Math Challenge, streak rewards, streak badges. Loaded after worlds12.js. */
(function(){
"use strict";
const VERSION="MATH WORLD 1.2 — THE SECRET WORLD & DAILY CHALLENGES UPDATE";
const SECRET=15, REW=[100,200,300,400,500,600,1000], RCAP=1e300;
const rewardFor=n=>n<=7?REW[n-1]:Math.min(RCAP,1000*Math.pow(2,n-7));
const nf=n=>{n=Number(n);return n<1e15?n.toLocaleString("en-US"):n.toExponential(2).replace("e+","e")};
const z2=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+z2(d.getMonth()+1)+"-"+z2(d.getDate());
const today=()=>ymd(new Date());
const yest=()=>{const d=new Date();d.setDate(d.getDate()-1);return ymd(d)};
const msLeft=()=>{const n=new Date(),m=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1);return m-n};
const fmt=ms=>{const s=Math.max(0,Math.floor(ms/1000));return z2(Math.floor(s/3600))+":"+z2(Math.floor(s/60)%60)+":"+z2(s%60)};

/* ---------- styles ---------- */
const st=document.createElement("style");
st.textContent=`
.fire{display:inline-block;font-size:3.2rem;animation:flame .55s ease-in-out infinite alternate;filter:drop-shadow(0 0 10px #ff9f1c);transform-origin:50% 90%}
@keyframes flame{from{transform:scale(1) rotate(-5deg)}to{transform:scale(1.18) rotate(5deg)}}
.dailycard{cursor:pointer;border-color:var(--gold);background:linear-gradient(135deg,#ff9f1c33,#ffd23f22)}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin:10px 0}
.cald{font-size:.78rem;padding:8px 2px;text-align:center;border-radius:12px;border:2px solid var(--line);background:var(--card);font-weight:bold}
.cald b{display:block;font-size:1rem;color:var(--gold)}
.cald.got{background:#3ddc8444;border-color:var(--green)}
.cald.now{border-color:var(--gold);animation:glow 1s ease-in-out infinite alternate}
.cald.big{background:linear-gradient(135deg,#ffd70066,#ff9f1c66)}
@keyframes glow{from{box-shadow:0 0 2px var(--gold)}to{box-shadow:0 0 14px var(--gold)}}
.claim{font-size:1.5rem;padding:16px 28px;animation:pulse 1s ease-in-out infinite alternate}
@keyframes pulse{from{transform:scale(1)}to{transform:scale(1.07)}}
.cd{font-variant-numeric:tabular-nums;color:var(--gold)}
.ov{position:fixed;inset:0;z-index:100;background:#000b;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff;overflow:hidden;cursor:pointer}
.ov>*{position:relative}
.rays{position:absolute!important;width:150vmax;height:150vmax;background:repeating-conic-gradient(#ffd70066 0 8deg,transparent 8deg 16deg);animation:spin 9s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.bigbadge{font-size:7rem;animation:pop .9s;filter:drop-shadow(0 0 24px gold)}
.chest{width:150px;height:130px;position:relative;margin:10px auto}
.chest .bd{position:absolute;bottom:0;left:0;right:0;height:70px;background:linear-gradient(#e0a100,#a86f00);border:5px solid #5c3b00;border-radius:6px 6px 14px 14px}
.chest .bd:after{content:"";position:absolute;left:50%;top:10px;width:22px;height:26px;margin-left:-11px;background:#ffe066;border:3px solid #5c3b00;border-radius:5px}
.chest .lid{position:absolute;bottom:62px;left:0;right:0;height:46px;background:linear-gradient(#ffd23f,#e0a100);border:5px solid #5c3b00;border-radius:60px 60px 4px 4px;transform-origin:0 100%;animation:lid 1.1s .3s forwards}
@keyframes lid{to{transform:rotate(-65deg)}}
.chest .gl{position:absolute;left:10%;right:10%;bottom:60px;height:70px;background:radial-gradient(#fff6b0,#ffd70000 70%);opacity:0;animation:gl 1s .5s forwards}
@keyframes gl{to{opacity:1;transform:translateY(-34px) scale(1.5)}}
.coin{position:absolute;font-size:1.6rem;bottom:70px;left:50%;opacity:0;animation:coin 1.4s ease-out forwards}
@keyframes coin{0%{opacity:0;transform:translate(0,0)}20%{opacity:1}100%{opacity:0;transform:translate(var(--dx),-150px)}}
.gport{width:190px;height:190px;border-radius:50%;background:conic-gradient(gold,#ff6b6b,#a06cd5,#4cc9f0,#90be6d,gold);animation:spin 1.2s linear infinite;box-shadow:0 0 60px gold;display:flex;align-items:center;justify-content:center}
.gport:after{content:"👑";font-size:4rem;background:#1b1464;border-radius:50%;width:120px;height:120px;display:flex;align-items:center;justify-content:center;animation:spin 1.2s linear infinite reverse}
.portal{border:3px solid gold!important;box-shadow:0 0 22px #ffd700aa;position:relative;overflow:hidden}
.portal h2,.portal div{color:#3a2000}
body.goldw{--ink:#3a2000;background:radial-gradient(circle at 20% 0%,#fff6bf,#ffd700 45%,#c98a00 100%) fixed}
body.goldw:before{content:"";position:fixed;left:0;right:0;top:0;height:7px;z-index:90;background:linear-gradient(90deg,#f00,#ff9f1c,#ffe500,#3ddc84,#4cc9f0,#7b61ff,#f0f,#f00);background-size:200% 100%;animation:rbar 3s linear infinite}
@keyframes rbar{to{background-position:200% 0}}
body.goldw .card,body.goldw .hud,body.goldw .step,body.goldw .world{background:#ffffff77;border-color:#b8860b}
body.goldw .opt{color:#3a2000;background:#ffffffaa;border-color:#b8860b}
body.goldw .opt.right{color:#073;background:var(--green)}body.goldw .opt.wrong{color:#fff;background:var(--red)}
body.goldw .mute,body.goldw .hud span,body.goldw .step small{color:#3a2000}
@media (prefers-reduced-motion:reduce){.fire,.claim,.cald.now,.rays,.chest .lid,.gport,.gport:after,.w15,body.goldw:before{animation:none!important}.chest .lid{transform:rotate(-65deg)}}
@media (max-width:480px){.cald{font-size:.62rem;padding:6px 1px}.cald b{font-size:.8rem}.claim{font-size:1.2rem;padding:14px 18px}}
`;
document.head.appendChild(st);

/* ---------- streak badges ---------- */
const SB=[
 [7,"d7","🔥",{en:"Math Explorer",ar:"مستكشف الرياضيات"}],
 [14,"d14","⚡",{en:"Math Master",ar:"أستاذ الرياضيات"}],
 [30,"d30","💎",{en:"Math Legend",ar:"أسطورة الرياضيات"}],
 [100,"d100","👑",{en:"Math Emperor",ar:"إمبراطور الرياضيات"}],
 [365,"d365","🌌",{en:"Math God",ar:"إله الرياضيات"}]];
SB.forEach(([n,id,ic,nm])=>BADGES.push({id,ic,n:nm,d:{en:`Keep a ${n}-day daily challenge streak`,ar:`حافظ على سلسلة تحدٍّ يومي لمدة ${n} يوماً`}}));
function ensureOwnerBadge(){if(!BADGES.some(b=>b.id==="owner"))BADGES.push({id:"owner",ic:"👑",n:{en:"OWNER",ar:"المالك"},d:{en:"Exclusive badge of the website owner",ar:"وسام حصري لمالك الموقع"}})}

/* award(): never crash for a badge that is not in the public list */
const _award=window.award;
window.award=function(id){if(!BADGES.some(b=>b.id===id)){if(!S.badges[id]){S.badges[id]=1;save()}return}return _award(id)};

/* ---------- daily state ---------- */
function D(){if(!S.daily||typeof S.daily!=="object")S.daily={};const d=S.daily;
  if(typeof d.streak!=="number")d.streak=0;if(typeof d.best!=="number")d.best=0;if(typeof d.total!=="number")d.total=0;
  if(typeof d.last!=="string")d.last="";if(typeof d.doneDate!=="string")d.doneDate="";if(typeof d.claimDate!=="string")d.claimDate="";return d}
const effStreak=()=>{const d=D();return(d.last===today()||d.last===yest())?d.streak:0};
const nextStreak=()=>{const d=D();return d.last===today()?d.streak:d.last===yest()?d.streak+1:1};
const doneToday=()=>D().doneDate===today();
const claimedToday=()=>D().claimDate===today();
const levelWorlds=()=>ORDER.filter(w=>worldUnlocked(w));
function chosenWorld(){const d=D(),l=levelWorlds();if(d.grade!=null&&l.includes(d.grade))return d.grade;return l[l.length-1]}
function dailyQs(w,date){
  const r=rng(Number(c53("daily|"+date+"|"+w)%4294967296)),idx=[0,1,2,3,4,5,6];
  for(let i=6;i>0;i--){const j=Math.floor(r()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]]}
  return idx.slice(0,5).map(k=>mk(r,GEN[w][k]));
}
const nextBadgeHint=()=>{const s=effStreak(),n=SB.find(b=>b[0]>s);return n?T(`Next badge: ${n[2]} ${n[3].en} at ${n[0]} days (${n[0]-s} to go)`,`الوسام القادم: ${n[2]} ${n[3].ar} عند ${n[0]} يوماً (باقي ${n[0]-s})`):T("You have every streak badge! 🌌","لديك كل أوسمة التتابع! 🌌")};

/* ---------- screens ---------- */
function calendar(){
const k=claimedToday()?D().streak-1:effStreak(),base=Math.floor(k/7)*7,got=claimedToday()?k-base+1:k-base,nowIdx=claimedToday()?-1:got;
return`<div class="cal">${[0,1,2,3,4,5,6].map(i=>{const day=base+i+1,p=rewardFor(day),big=day%7===0;return`<div class="cald ${i<got?"got":""} ${i===nowIdx?"now":""} ${big?"big":""}">${T("Day","يوم")} ${day}<b>${big?"🧰":i<got?"✅":"⭐"}</b>${nf(p)}</div>`}).join("")}</div>`;
}
function dailyHome(){
  clearTimer();G=null;gold(false);
  const d=D(),t=today(),s=effStreak(),dn=doneToday(),cl=claimedToday();
  const missed=d.streak>0&&d.last&&d.last!==t&&d.last!==yest();
  const w=chosenWorld(),l=levelWorlds(),running=d.run&&d.run.date===t&&!dn;
const ns=nextStreak(),rew=rewardFor(ns);
  let action;
  if(cl)action=`<p>✅ <b>${T("Reward claimed today! Great job!","تم استلام مكافأة اليوم! أحسنت!")}</b></p><p>${T("Next challenge in","التحدي القادم بعد")} <b class="cd">${fmt(msLeft())}</b></p>`;
else if(dn)action=`<p>🎉 ${T(`You finished today's challenge: ${d.run?d.run.correct:5}/5 correct!`,`أنهيت تحدي اليوم: ${d.run?d.run.correct:5}/5 صحيحة!`)}</p><button class="btn green claim" onclick="dailyClaim()">🎁 ${T("CLAIM REWARD","استلم المكافأة")} (+${nf(rew)} ⭐)</button>`;
  else action=`<p>${running?T("Pick up where you stopped!","أكمل من حيث توقفت!"):T("Today's challenge: 5 questions matched to your grade.","تحدي اليوم: 5 أسئلة مناسبة لصفك.")}</p>
    ${running?"":`<div><button class="btn alt" onclick="dailyGrade(-1)" ${l.indexOf(w)<=0?"disabled":""}>◀</button> <b>${tr(WORLDS[w].grade)}</b> <button class="btn alt" onclick="dailyGrade(1)" ${l.indexOf(w)>=l.length-1?"disabled":""}>▶</button></div>`}
    <button class="btn green" onclick="dailyStart()">▶ ${running?T("Continue","متابعة"):T("Start today's challenge","ابدأ تحدي اليوم")}</button>
<p>${T("Finish it to claim","أنهِه لتستلم")} <b>${nf(rew)} ⭐</b> · ${T("resets in","يتجدد بعد")} <b class="cd">${fmt(msLeft())}</b></p>`;
  app.innerHTML=`${hud()}<div id="dailyRoot" data-daily-root="1"></div><h1 class="center">📅 ${T("Daily Math Challenge","تحدي الرياضيات اليومي")}</h1>
  <div class="card center"><span class="fire">🔥</span><h2>${T(`${s}-day streak`,`سلسلة ${s} يوم`)}</h2>
    <small>${T("Best streak","أفضل سلسلة")}: ${Math.max(d.best,s)} · ${T("Challenges claimed","التحديات المستلمة")}: ${d.total}</small>
    <p>${missed?T("A fresh streak starts today. Your points and badges are safe! 💪","تبدأ سلسلة جديدة اليوم. نقاطك وأوسمتك بأمان! 💪"):nextBadgeHint()}</p></div>
<div class="card center"><h3>🗓️ ${T("Reward calendar","تقويم المكافآت")}</h3>${calendar()}<small>${T("Days 1 to 7 give 100, 200, 300, 400, 500, 600 and 1,000. After that the reward doubles every single day, forever!","الأيام 1 إلى 7 تعطي 100 و200 و300 و400 و500 و600 و1,000. بعد ذلك تتضاعف المكافأة كل يوم، إلى ما لا نهاية!")}</small></div>
  <div class="card center">${action}</div>
  <div class="center"><button class="btn" onclick="home()">${back()}</button></div>`;
}
window.dailyHome=dailyHome;
window.dailyGrade=function(dl){const d=D(),l=levelWorlds(),i=l.indexOf(chosenWorld())+dl;if(i>=0&&i<l.length){d.grade=l[i];save();dailyHome()}};

let DQ=window.DQ={qs:null,locked:false};
window.dailyStart=function(){
  const d=D(),t=today();if(doneToday()||claimedToday()){dailyHome();return}
  if(!d.run||d.run.date!==t)d.run={date:t,w:chosenWorld(),i:0,correct:0};
  save();DQ.qs=dailyQs(d.run.w,t);DQ.locked=false;dailyQ();
};
function dailyQ(){
  const r=D().run,q=DQ.qs[r.i],W=WORLDS[r.w];
  app.innerHTML=`${hud()}<div class="card"><div class="center"><b>📅 ${T("Daily Challenge","التحدي اليومي")} · ${tr(W.grade)} · ${r.i+1}/5</b></div>
  <div class="qbox">${q.q}</div>${q.vis?`<div class="vis" aria-hidden="true">${q.vis}</div>`:""}
  <div class="opts">${q.opts.map((o,k)=>`<button class="opt" id="do${k}" data-k="${k+1}" onclick="dailyPick(${k})">${o}</button>`).join("")}</div>
  <div class="msg" id="dmsg" aria-live="polite"></div><div class="center" id="dnext"></div></div>`;
}
window.dailyPick=function(k){
  if(DQ.locked)return;DQ.locked=true;
  const r=D().run,q=DQ.qs[r.i],ok=q.opts[k]===q.ans,right=q.opts.indexOf(q.ans);
  document.querySelectorAll(".opt").forEach(b=>b.disabled=true);
  $("do"+right).classList.add("right");if(!ok)$("do"+k).classList.add("wrong");
  if(ok){r.correct++;sfx.ok()}else sfx.bad();
  $("dmsg").textContent=ok?T("✅ Correct! Well done!","✅ إجابة صحيحة! أحسنت!"):T(`💪 Nice try! The answer is ${q.ans}.`,`💪 محاولة جميلة! الإجابة هي ${q.ans}.`);
  save();
  const last=r.i===4;
  $("dnext").innerHTML=`<button class="btn green" onclick="dailyNext()">${last?T("Finish ➜","إنهاء ⬅"):T("Next ➜","التالي ⬅")}</button>`;
};
window.dailyNext=function(){
  const d=D(),r=d.run;
  if(r.i>=4){d.doneDate=today();save();confetti();sfx.clear();dailyHome();return}
  r.i++;save();DQ.locked=false;dailyQ();
};

function overlay(html,ms){
  const o=document.createElement("div");o.className="ov";o.innerHTML=html;o.onclick=()=>o.remove();document.body.appendChild(o);setTimeout(()=>o.remove(),ms||6000);return o;
}
function chestOverlay(rew,day,streak){
  const coins=Array.from({length:9},(_,i)=>`<span class="coin" style="--dx:${(i-4)*22}px;animation-delay:${.6+i*.08}s">🪙</span>`).join("");
  overlay(`<div class="rays"></div><div class="chest"><div class="gl"></div><div class="bd"></div><div class="lid"></div>${coins}</div>
<h1 style="color:#ffd23f;margin-top:50px">+${nf(rew)} ⭐</h1><h3>${T(`Day ${day} reward!`,`مكافأة اليوم ${day}!`)} 🔥 ${T(`${streak}-day streak`,`سلسلة ${streak} يوم`)}</h3><small>${T("Tap to continue","المس للمتابعة")}</small>`,5200);
}
function badgeOverlay(b){
  overlay(`<div class="rays"></div><div class="bigbadge">${b.ic}</div><h1 style="color:#ffd23f">${T("STREAK BADGE UNLOCKED!","وسام التتابع!")}</h1><h2>${tr(b.n)}</h2><small>${T("Tap to continue","المس للمتابعة")}</small>`,7000);
}
window.dailyClaim=function(){
  const d=D(),t=today();if(d.claimDate===t||d.doneDate!==t)return;
const ns=nextStreak(),day=ns,rew=rewardFor(ns);
  d.streak=ns;d.last=t;d.claimDate=t;d.best=Math.max(d.best,ns);d.total++;
  S.points+=rew;save();
  const got=[];SB.forEach(([n,id])=>{if(ns>=n&&!S.badges[id]){S.badges[id]=1;got.push(BADGES.find(b=>b.id===id))}});
  save();confetti();sfx.win();chestOverlay(rew,day,ns);
  if(got.length)setTimeout(()=>{got.forEach(badgeOverlay);confetti()},5300);
  dailyHome();
};

/* ---------- Secret Owner World ---------- */
function gold(on){document.body.classList.toggle("goldw",!!on)}
window.gold=gold;
function deny(){toast(T("🔒 This world is only for the website owner","🔒 هذا العالم لمالك الموقع فقط"))}
const _ss=window.startStep,_we=window.worldEntry,_wm=window.worldMap,_fin=window.finish,_home=window.home,_rules=window.rules,_hud=window.hud,_al=window.applyLang;
window.startStep=function(w,s){if(w===SECRET&&!isOwner()){deny();return}gold(w===SECRET);return _ss(w,s)};
window.worldEntry=function(w){if(w===SECRET){if(!isOwner()){deny();return}ensureOwnerBadge();award("owner")}gold(w===SECRET);return _we(w)};
window.worldMap=function(w){if(w===SECRET&&!isOwner()){deny();return}gold(w===SECRET);return _wm(w)};
window.enterSecret=function(){
  if(!isOwner()){deny();return}
  const o=overlay(`<div class="rays"></div><div class="gport"></div><h2 style="margin-top:26px;color:#ffd23f">${T("Entering the Secret Owner World…","جارٍ دخول عالم المالك السري…")}</h2>`,1500);
  setTimeout(()=>{o.remove();worldEntry(SECRET)},1250);
};
window.finish=function(){
  const g=G,sec=!!(g&&g.w===SECRET&&!g.mp&&isOwner()),first=sec&&!S.done[`${SECRET}_${g.s}`],boss=sec&&g.boss;
  _fin();
  if(!sec)return;
  document.querySelectorAll("#app p").forEach(p=>{if(p.textContent.includes("🔓"))p.remove()});
  let txt="";
  if(first){
    const pts=boss?2000:300,gm=boss?50:5;S.points+=pts;S.gems+=gm;txt=T(`👑 Owner reward: +${pts} ⭐ and +${gm} 💎`,`👑 مكافأة المالك: +${pts} ⭐ و +${gm} 💎`);
    if(boss){if(!S.skins.includes("👑"))S.skins.push("👑");S.skin="👑";txt+=" · "+T("You earned the golden crown avatar!","حصلت على شخصية التاج الذهبي!")}
    save();updateHud();
  }
  const card=document.querySelector("#app .card");
  if(card&&txt)card.insertAdjacentHTML("afterbegin",`<h3 style="color:#8a5a00">${txt}</h3>`);
};

/* ---------- home, rules, hud, title ---------- */
window.hud=function(x){return _hud(x).replace("MATH WORLD 1.1","MATH WORLD 1.2")};
window.applyLang=function(){_al();document.title=VERSION};
window.home=function(){
  gold(false);_home();
  const wl=document.querySelector(".worlds");if(!wl)return;
  const logo=document.querySelector(".logo");if(logo&&LANG!=="ar")logo.textContent="MATH WORLD 1.2";
  const sub=document.querySelector(".sub");
  if(sub)sub.innerHTML=T("Fifteen worlds from Pre-KG1 to Grade 12. Become a maths hero!","خمسة عشر عالماً من ما قبل الروضة إلى الصف الثاني عشر. كن بطل الرياضيات!")+`<br><small>${T(VERSION,"عالم الرياضيات 1.2 — تحديث العالم السري والتحديات اليومية")}</small>`;
  const s=effStreak(),cl=claimedToday(),dn=doneToday();
  let html=`<div class="card center dailycard" onclick="dailyHome()"><span class="fire">🔥</span> <b>${T(`${s}-day streak`,`سلسلة ${s} يوم`)}</b> · 📅 ${T("Daily Math Challenge","تحدي الرياضيات اليومي")}<br>
    ${cl?`✅ ${T("Claimed! Next in","تم الاستلام! القادم بعد")} <b class="cd">${fmt(msLeft())}</b>`:dn?`🎁 <b>${T("Reward ready — tap to CLAIM!","المكافأة جاهزة — المس للاستلام!")}</b>`:`▶ ${T("5 questions waiting for you today","5 أسئلة بانتظارك اليوم")} · <b class="cd">${fmt(msLeft())}</b>`}</div>`;
  if(isOwner())html+=`<div class="world w15 portal center" style="margin-bottom:12px" onclick="enterSecret()"><div class="big">👑</div><h2>${tr(WORLDS[SECRET].name)}</h2><div>🌈 ${T("Golden portal · owner only","البوابة الذهبية · للمالك فقط")}</div></div>`;
  wl.insertAdjacentHTML("beforebegin",html);
};
window.rules=function(){
  _rules();
  let h=app.innerHTML.replace("<b>6 worlds</b>","<b>15 worlds</b>").replace("(Pre-KG1, KG1, KG2, G1, G2, G3)","(Pre-KG1 → Grade 12)").replace("<b>6 عوالم</b>","<b>15 عالماً</b>");
  h=h.replace("</ul>",`<li>📅 ${T("<b>Daily Math Challenge</b>: 5 questions a day. Finish it, press <b>CLAIM REWARD</b>, and keep your 🔥 streak going for bigger rewards (Day 7 = 1,000 points).","<b>تحدي الرياضيات اليومي</b>: 5 أسئلة كل يوم. أنهِها واضغط <b>استلم المكافأة</b> وحافظ على سلسلة 🔥 لمكافآت أكبر (اليوم 7 = 1,000 نقطة).")}</li></ul>`);
  app.innerHTML=h;
};

/* ---------- countdown ticker (also rolls the screen over at midnight) ---------- */
let lastDay=today();
setInterval(()=>{
  document.querySelectorAll(".cd").forEach(e=>e.textContent=fmt(msLeft()));
  if(today()!==lastDay){lastDay=today();
    if(document.querySelector("[data-daily-root]"))dailyHome();else if(document.querySelector(".dailycard"))home();}
},1000);

applyLang();   /* refresh the page title */
if(document.querySelector(".worlds"))home();   /* boot() already drew the old home screen */
})();
