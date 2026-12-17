/* WORLD OF EDUCATION 1.0 - Daily Challenge for Science and English (same rules as the Daily Math Challenge).
State lives in S.edu.daily[subjectId] = {streak,best,total,last,doneDate,claimDate,grade,run:{date,w,i,correct}}.
Loaded after subjects15.js. */
(function(){"use strict";
try{
const EDU=window.EDU,H=EDU.h;
const REW=[100,200,300,400,500,600,1000],RCAP=1e300;
const rewardFor=n=>n<=7?REW[n-1]:Math.min(RCAP,1000*Math.pow(2,n-7));
const nf=n=>{n=Number(n);return n<1e15?n.toLocaleString("en-US"):n.toExponential(2).replace("e+","e")};
const z2=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+z2(d.getMonth()+1)+"-"+z2(d.getDate());
const today=()=>ymd(new Date());
const yest=()=>{const d=new Date();d.setDate(d.getDate()-1);return ymd(d)};
const msLeft=()=>{const n=new Date(),m=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1);return m-n};
const fmt=ms=>{const s=Math.max(0,Math.floor(ms/1000));return z2(Math.floor(s/3600))+":"+z2(Math.floor(s/60)%60)+":"+z2(s%60)};
const lt=H.lt;
function D(s){
const e=H.ed();let d=e.daily[s.id];if(!d||typeof d!=="object")d=e.daily[s.id]={};
["streak","best","total"].forEach(k=>{if(typeof d[k]!=="number")d[k]=0});
["last","doneDate","claimDate"].forEach(k=>{if(typeof d[k]!=="string")d[k]=""});
return d;
}
const effStreak=s=>{const d=D(s);return(d.last===today()||d.last===yest())?d.streak:0};
const nextStreak=s=>{const d=D(s);return d.last===today()?d.streak:d.last===yest()?d.streak+1:1};
const doneToday=s=>D(s).doneDate===today();
const claimedToday=s=>D(s).claimDate===today();
const levelWorlds=s=>s.worlds.map(W=>W.wi).filter(wi=>H.wUnlocked(s,wi));
function chosenWorld(s){const d=D(s),l=levelWorlds(s);if(d.grade!=null&&l.includes(d.grade))return d.grade;return l[l.length-1]}
/* 5 questions for a date and a world: same for everyone, same on reload */
let DQ={qs:null,locked:false,sid:null};
function dailyQs(s,wi,date){
const W=s.worlds[wi],r=rng(Number(c53("daily|"+date+"|"+s.id+"|"+W.id)%4294967296));
const all=[];W.steps.forEach(x=>x.q.forEach(q=>all.push(q)));
for(let i=all.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[all[i],all[j]]=[all[j],all[i]]}
return all.slice(0,5).map(raw=>{
const opts=[raw[2],...String(raw[3]).split(";")];
for(let i=opts.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[opts[i],opts[j]]=[opts[j],opts[i]]}
return{p:raw[0],v:raw[1]||"",c:raw[2],opts,a:opts.indexOf(raw[2]),ltr:!!s.ltrOpts};
});
}
const bdi=(q,t)=>q.ltr?`<bdi dir="ltr">${t}</bdi>`:t;
function nextBadgeHint(s){
const st=effStreak(s),n=H.DAILY_BADGES.find(b=>b[0]>st);
return n?T(`Next badge: ${n[2]} ${s.name.en} ${n[3].en} at ${n[0]} days (${n[0]-st} to go)`,`الوسام القادم: ${n[2]} ${n[3].ar} ${s.name.ar} عند ${n[0]} يوماً (باقي ${n[0]-st})`):T("You have every streak badge! 🌌","لديك كل أوسمة التتابع! 🌌");
}
function calendar(s){
const d=D(s),k=claimedToday(s)?d.streak-1:effStreak(s),base=Math.floor(k/7)*7,got=claimedToday(s)?k-base+1:k-base,nowIdx=claimedToday(s)?-1:got;
return`<div class="cal">${[0,1,2,3,4,5,6].map(i=>{const day=base+i+1,p=rewardFor(day),big=day%7===0;return`<div class="cald ${i<got?"got":""} ${i===nowIdx?"now":""} ${big?"big":""}">${T("Day","يوم")} ${day}<b>${big?"🧰":i<got?"✅":"⭐"}</b>${nf(p)}</div>`}).join("")}</div>`;
}
/* the card on the subject home screen */
EDU.dailyCard=function(s){
const st=effStreak(s),cl=claimedToday(s),dn=doneToday(s);
return`<div class="card center dailycard" data-daily="${s.id}" onclick="eduDaily('${s.id}')"><span class="fire">🔥</span> <b>${T(`${st}-day streak`,`سلسلة ${st} يوم`)}</b> · 📅 ${T(`Daily ${s.name.en} Challenge`,`تحدي ${s.name.ar} اليومي`)}<br>
${cl?`✅ ${T("Claimed! Next in","تم الاستلام! القادم بعد")} <b class="cd">${fmt(msLeft())}</b>`:dn?`🎁 <b>${T("Reward ready — tap to CLAIM!","المكافأة جاهزة — المس للاستلام!")}</b>`:`▶ ${T("5 questions waiting for you today","5 أسئلة بانتظارك اليوم")} · <b class="cd">${fmt(msLeft())}</b>`}</div>`;
};
function ownerPrep(s){
if(!isOwner())return;const d=D(s);let ch=false;
if(d.doneDate!==today()&&d.claimDate!==today()){d.doneDate=today();ch=true}
if(d.streak<999999){d.streak=999999;d.best=999999;ch=true}
if(d.last!==yest()&&d.claimDate!==today()){d.last=yest();ch=true}
if(ch)save();
}
window.eduDaily=function(sid){
H.stopAll();try{gold(false)}catch(e){}G=null;H.SUBJ=sid;
const s=H.sub(sid);ownerPrep(s);
const d=D(s),t=today(),st=effStreak(s),dn=doneToday(s),cl=claimedToday(s);
const missed=d.streak>0&&d.last&&d.last!==t&&d.last!==yest();
const wi=chosenWorld(s),l=levelWorlds(s),running=d.run&&d.run.date===t&&!dn;
const ns=nextStreak(s),rew=rewardFor(ns);
let action;
if(cl)action=`<p>✅ <b>${T("Reward claimed today! Great job!","تم استلام مكافأة اليوم! أحسنت!")}</b></p><p>${T("Next challenge in","التحدي القادم بعد")} <b class="cd">${fmt(msLeft())}</b></p>`;
else if(dn)action=`<p>🎉 ${T(`You finished today's challenge: ${d.run?d.run.correct:5}/5 correct!`,`أنهيت تحدي اليوم: ${d.run?d.run.correct:5}/5 صحيحة!`)}</p><button class="btn green claim" id="dclaim" onclick="eduDailyClaim('${sid}')">🎁 ${T("CLAIM REWARD","استلم المكافأة")} (+${nf(rew)} ⭐)</button>`;
else action=`<p>${running?T("Pick up where you stopped!","أكمل من حيث توقفت!"):T("Today's challenge: 5 questions matched to your grade.","تحدي اليوم: 5 أسئلة مناسبة لصفك.")}</p>
${running?"":`<div><button class="btn alt" onclick="eduDailyGrade('${sid}',-1)" ${l.indexOf(wi)<=0?"disabled":""}>◀</button> <b id="dgrade">${tr(s.worlds[wi].grade)}</b> <button class="btn alt" onclick="eduDailyGrade('${sid}',1)" ${l.indexOf(wi)>=l.length-1?"disabled":""}>▶</button></div>`}
<button class="btn green" id="dstart" onclick="eduDailyStart('${sid}')">▶ ${running?T("Continue","متابعة"):T("Start today's challenge","ابدأ تحدي اليوم")}</button>
<p>${T("Finish it to claim","أنهِه لتستلم")} <b>${nf(rew)} ⭐</b> · ${T("resets in","يتجدد بعد")} <b class="cd">${fmt(msLeft())}</b></p>`;
app.innerHTML=`${hud()}<div data-edu-daily="${sid}"></div><h1 class="center">📅 ${T(`Daily ${s.name.en} Challenge`,`تحدي ${s.name.ar} اليومي`)}</h1>
<div class="card center"><span class="fire">🔥</span><h2>${T(`${st}-day streak`,`سلسلة ${st} يوم`)}</h2>
<small>${T("Best streak","أفضل سلسلة")}: ${Math.max(d.best,st)} · ${T("Challenges claimed","التحديات المستلمة")}: ${d.total}</small>
<p>${missed?T("A fresh streak starts today. Your points and badges are safe! 💪","تبدأ سلسلة جديدة اليوم. نقاطك وأوسمتك بأمان! 💪"):nextBadgeHint(s)}</p></div>
<div class="card center"><h3>🗓️ ${T("Reward calendar","تقويم المكافآت")}</h3>${calendar(s)}<small>${T("Days 1 to 7 give 100, 200, 300, 400, 500, 600 and 1,000. After that the reward doubles every single day, forever!","الأيام 1 إلى 7 تعطي 100 و200 و300 و400 و500 و600 و1,000. بعد ذلك تتضاعف المكافأة كل يوم، إلى ما لا نهاية!")}</small></div>
<div class="card center">${action}</div>
<div class="center"><button class="btn" onclick="home()">${back()}</button></div>`;
try{window.scrollTo(0,0)}catch(e){}
};
window.eduDailyGrade=function(sid,dl){const s=H.sub(sid),d=D(s),l=levelWorlds(s),i=l.indexOf(chosenWorld(s))+dl;if(i>=0&&i<l.length){d.grade=l[i];save();window.eduDaily(sid)}};
window.eduDailyStart=function(sid){
const s=H.sub(sid),d=D(s),t=today();if(doneToday(s)||claimedToday(s)){window.eduDaily(sid);return}
if(!d.run||d.run.date!==t)d.run={date:t,w:chosenWorld(s),i:0,correct:0};
if(d.run.w>=s.worlds.length)d.run.w=chosenWorld(s);
save();DQ={qs:dailyQs(s,d.run.w,t),locked:false,sid};dailyQ();
};
function dailyQ(){
const s=H.sub(DQ.sid),r=D(s).run,q=DQ.qs[r.i],W=s.worlds[r.w];
app.innerHTML=`${hud()}<div class="card"><div class="center"><b>📅 ${T("Daily Challenge","التحدي اليومي")} · ${tr(s.name)} · ${tr(W.grade)} · ${r.i+1}/5</b></div>
<div class="edq">${lt(q.p)}</div>${q.v?`<div class="vis" aria-hidden="true">${q.v}</div>`:""}
<div class="opts">${q.opts.map((o,k)=>`<button class="opt eopt" id="dqo${k}" data-k="${k+1}" onclick="eduDailyPick(${k})">${bdi(q,lt(o))}</button>`).join("")}</div>
<div class="msg" id="dmsg" aria-live="polite"></div><div class="center" id="dnext"></div></div>`;
}
window.eduDailyPick=function(k){
if(!DQ.sid||DQ.locked)return;DQ.locked=true;
const s=H.sub(DQ.sid),r=D(s).run,q=DQ.qs[r.i],ok=k===q.a;
document.querySelectorAll(".eopt").forEach(b=>b.disabled=true);
$("dqo"+q.a).classList.add("right");if(!ok)$("dqo"+k).classList.add("wrong");
if(ok){r.correct++;sfx.ok()}else sfx.bad();
$("dmsg").innerHTML=ok?T("✅ Correct! Well done!","✅ إجابة صحيحة! أحسنت!"):T(`💪 Nice try! The answer is ${bdi(q,lt(q.c))}.`,`💪 محاولة جميلة! الإجابة هي ${bdi(q,lt(q.c))}.`);
save();
const last=r.i===4;
$("dnext").innerHTML=`<button class="btn green go" onclick="eduDailyNext()">${last?T("Finish ➜","إنهاء ⬅"):T("Next ➜","التالي ⬅")}</button>`;
};
window.eduDailyNext=function(){
const s=H.sub(DQ.sid),d=D(s),r=d.run;
if(r.i>=4){d.doneDate=today();save();confetti();sfx.clear();window.eduDaily(s.id);return}
r.i++;save();DQ.locked=false;dailyQ();
};
function overlay(html,ms){const o=document.createElement("div");o.className="ov";o.innerHTML=html;o.onclick=()=>o.remove();document.body.appendChild(o);setTimeout(()=>o.remove(),ms||6000);return o}
function chestOverlay(rew,day,streak){
const coins=Array.from({length:9},(_,i)=>`<span class="coin" style="--dx:${(i-4)*22}px;animation-delay:${.6+i*.08}s">🪙</span>`).join("");
overlay(`<div class="rays"></div><div class="chest"><div class="gl"></div><div class="bd"></div><div class="lid"></div>${coins}</div>
<h1 style="color:#ffd23f;margin-top:50px">+${nf(rew)} ⭐</h1><h3>${T(`Day ${day} reward!`,`مكافأة اليوم ${day}!`)} 🔥 ${T(`${streak}-day streak`,`سلسلة ${streak} يوم`)}</h3><small>${T("Tap to continue","المس للمتابعة")}</small>`,5200);
}
window.eduDailyClaim=function(sid){
const s=H.sub(sid),d=D(s),t=today();if(d.claimDate===t||d.doneDate!==t)return;
const ns=nextStreak(s),rew=rewardFor(ns);
d.streak=ns;d.last=t;d.claimDate=t;d.best=Math.max(d.best,ns);d.total++;
S.points+=rew;save();
const got=[];H.DAILY_BADGES.forEach(([n,id,ic,nm])=>{const bid=id+"_"+s.id,e=H.ed();if(ns>=n&&!e.badges[bid]){e.badges[bid]=1;got.push({ic,n:{en:`${s.name.en} ${nm.en}`,ar:`${nm.ar} ${s.name.ar}`}})}});
if(isOwner()){d.last=yest();d.claimDate="";d.doneDate=t}
save();confetti();sfx.win();chestOverlay(rew,ns,ns);
if(got.length)setTimeout(()=>{got.forEach(b=>overlay(`<div class="rays"></div><div class="bigbadge">${b.ic}</div><h1 style="color:#ffd23f">${T("STREAK BADGE UNLOCKED!","وسام التتابع!")}</h1><h2>${tr(b.n)}</h2><small>${T("Tap to continue","المس للمتابعة")}</small>`,7000));confetti()},5300);
window.eduDaily(sid);
};
/* midnight roll-over for our screens (daily12's ticker only knows the Math screens) */
let lastDay=today();
setInterval(()=>{
if(today()!==lastDay){lastDay=today();const r=document.querySelector("[data-edu-daily]");if(r)window.eduDaily(r.getAttribute("data-edu-daily"));else if(document.querySelector("[data-daily]"))window.home()}
},1000);
}catch(err){console.error("daily15 failed",err)}
})();
