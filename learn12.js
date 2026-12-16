/* MATH WORLD - Learn Math: animated lessons for every grade (engine + Pre-KG..G3) */
(function(){
"use strict";
const LB=window.LB={data:{}};
const it=(i,h,c)=>`<span class="it ${c||""}" style="--i:${i}">${h}</span>`;
const row=h=>`<div class="lrow">${h}</div>`;
const big=(h,i)=>`<div class="lbig">${it(i||0,h)}</div>`;
const objs=(n,e,f,c)=>Array.from({length:n},(_,k)=>it((f||0)+k,e,c)).join("");
const cnt=(n,e)=>row(Array.from({length:n},(_,k)=>it(k,`<span class="oc">${e}<b>${k+1}</b></span>`)).join(""));
const add=(a,b,e)=>row(objs(a,e,0)+it(a,'<span class="op">+</span>')+objs(b,e,a+1)+it(a+b+1,'<span class="op">=</span>')+it(a+b+2,`<span class="res">${a+b}</span>`));
const sub=(n,k,e)=>row(objs(n-k,e,0)+Array.from({length:k},(_,j)=>it(n-k+j,e,"gone")).join(""))+big(`${n} − ${k} = <span class="res">${n-k}</span>`,n+3);
const lines=a=>`<div class="lines">${a.map((x,i)=>`<div class="ln it" style="--i:${i*2}">${x}</div>`).join("")}</div>`;
const arr=(r,c,e)=>`<div class="arr">${Array.from({length:r},(_,i)=>`<div>${Array.from({length:c},(_,j)=>it((i*c+j)*.5,e)).join("")}</div>`).join("")}</div>`;
const share=(n,k,e)=>row(Array.from({length:k},(_,j)=>`<div class="kid">${it(j,"🧒")}<div>${objs(n/k,e,k+j*(n/k)*.5)}</div></div>`).join(""));
const grid=(max,cols,sets)=>{let s="";for(let v=1;v<=max;v++){const m=sets.map(x=>typeof x==="function"?x(v):v%x===0);const c=m[0]&&m[1]?"m3":m[0]?"m1":m[1]?"m2":"";s+=`<span class="gc ${c}" style="--i:${c?Math.round(v/max*12):0}">${v}</span>`}return`<div class="grid" style="grid-template-columns:repeat(${cols},1fr)">${s}</div>`};
const place=(h,t,o)=>{let i=0;const p=(n,c)=>Array.from({length:n},()=>it(i++,`<span class="pv ${c}"></span>`)).join("");
  const a=p(h,"h")+p(t,"t")+p(o,"o");return row(a)+big(T(`${h} hundreds + ${t} tens + ${o} ones = <span class="res">${h*100+t*10+o}</span>`,`${h} مئات + ${t} عشرات + ${o} آحاد = <span class="res">${h*100+t*10+o}</span>`),i+1)};
const pie=(a,b,size)=>{let s=`<svg viewBox="0 0 140 140" width="${size||150}" height="${size||150}">`;
  for(let k=0;k<b;k++){const a0=k/b*2*Math.PI-Math.PI/2,a1=(k+1)/b*2*Math.PI-Math.PI/2,x0=70+60*Math.cos(a0),y0=70+60*Math.sin(a0),x1=70+60*Math.cos(a1),y1=70+60*Math.sin(a1);
    const d=b===1?"M10 70a60 60 0 1 0 120 0a60 60 0 1 0 -120 0":`M70 70L${x0} ${y0}A60 60 0 ${1/b>.5?1:0} 1 ${x1} ${y1}Z`;
    s+=`<path class="fi" style="--i:${k}" d="${d}" fill="${k<a?"#ffd23f":"#ffffff33"}" stroke="#1b1464" stroke-width="2"/>`}
  return s+"</svg>"};
const fr=(a,b)=>row(pie(a,b))+big(`<span class="frac"><i>${a}</i><i>${b}</i></span>`,2);
const numline=(min,max,jumps,hi)=>{const x=v=>30+(v-min)/(max-min)*540,lab=(max-min)>25?5:1;let s=`<svg viewBox="0 0 600 100" class="nl"><line x1="20" y1="70" x2="580" y2="70" stroke="#fff" stroke-width="3"/>`;
  for(let v=min;v<=max;v++){s+=`<line x1="${x(v)}" y1="64" x2="${x(v)}" y2="76" stroke="#fff"/>`;if((v-min)%lab===0)s+=`<text x="${x(v)}" y="94" fill="#fff" font-size="14" text-anchor="middle">${v}</text>`}
  (jumps||[]).forEach((j,k)=>{const a=x(j[0]),b=x(j[1]);s+=`<path class="fi" style="--i:${k*3}" d="M${a} 66 Q${(a+b)/2} 6 ${b} 66" fill="none" stroke="#ffd23f" stroke-width="4"/><text class="fi" style="--i:${k*3+1}" x="${(a+b)/2}" y="26" fill="#ffd23f" font-size="16" text-anchor="middle">${j[1]>j[0]?"+":"−"}${Math.abs(j[1]-j[0])}</text>`});
  (hi||[]).forEach(v=>{s+=`<circle class="fi" cx="${x(v)}" cy="70" r="8" fill="#ff5c6c"/>`});return s+"</svg>"};
const clock=(h,m,txt)=>{let s=`<svg viewBox="0 0 160 160" width="170"><circle cx="80" cy="80" r="74" fill="#fff" stroke="#ffd23f" stroke-width="6"/>`;
  for(let k=1;k<=12;k++){const a=k*30*Math.PI/180;s+=`<text x="${80+58*Math.sin(a)}" y="${85-58*Math.cos(a)}" font-size="14" text-anchor="middle" fill="#1b1464">${k}</text>`}
  const ha=((h%12)+m/60)*30*Math.PI/180,ma=m*6*Math.PI/180;
  s+=`<line class="fi" style="--i:1" x1="80" y1="80" x2="${80+34*Math.sin(ha)}" y2="${80-34*Math.cos(ha)}" stroke="#ff5c6c" stroke-width="6" stroke-linecap="round"/><line class="fi" style="--i:3" x1="80" y1="80" x2="${80+52*Math.sin(ma)}" y2="${80-52*Math.cos(ma)}" stroke="#1b1464" stroke-width="4" stroke-linecap="round"/><circle cx="80" cy="80" r="5" fill="#1b1464"/></svg>`;
  return row(s)+big(txt,5)};
const shape=(t,lab)=>{const f='fill="#4cc9f0" stroke="#fff" stroke-width="4"';
  const g={circle:`<circle cx="70" cy="70" r="55" ${f}/>`,square:`<rect x="20" y="20" width="100" height="100" ${f}/>`,triangle:`<polygon points="70,15 125,120 15,120" ${f}/>`,rect:`<rect x="10" y="35" width="120" height="70" ${f}/>`}[t];
  return row(it(0,`<svg viewBox="0 0 140 140" width="170">${g}</svg>`))+big(lab,2)};
const rectgrid=(w,h)=>{let s=`<svg viewBox="0 0 ${w*34+10} ${h*34+10}" width="${w*34+10}">`;for(let i=0;i<h;i++)for(let j=0;j<w;j++)s+=`<rect class="fi" style="--i:${(i*w+j)*.4}" x="${5+j*34}" y="${5+i*34}" width="32" height="32" fill="#4cc9f0" stroke="#fff" stroke-width="2"/>`;return row(s+"</svg>")};
const pct=p=>{let s="";for(let k=0;k<100;k++)s+=`<span class="pc ${k<p?"on":""}" style="--i:${k<p?k/8:0}"></span>`;return`<div class="pgrid">${s}</div>`+big(`${p}%`,13)};
const tenths=k=>{let s="";for(let j=0;j<10;j++)s+=it(j,`<span class="tn ${j<k?"on":""}"></span>`);return row(s)+big(`0.${k} = <span class="frac"><i>${k}</i><i>10</i></span>`,11)};
const coord=(r,o)=>{o=o||{};const sc=130/r,X=x=>150+x*sc,Y=y=>150-y*sc;let s='<svg viewBox="0 0 300 300" width="300" class="co">';
  for(let v=-Math.floor(r);v<=Math.floor(r);v++){s+=`<line x1="${X(v)}" y1="10" x2="${X(v)}" y2="290" stroke="#ffffff22"/><line x1="10" y1="${Y(v)}" x2="290" y2="${Y(v)}" stroke="#ffffff22"/>`}
  s+='<line x1="10" y1="150" x2="290" y2="150" stroke="#fff" stroke-width="2"/><line x1="150" y1="10" x2="150" y2="290" stroke="#fff" stroke-width="2"/><text x="288" y="144" fill="#fff" font-size="12">x</text><text x="156" y="20" fill="#fff" font-size="12">y</text>';
  if(o.fill){const f=o.fill[0],a=o.fill[1],b=o.fill[2];let p=`M${X(a)} ${Y(0)}`;for(let x=a;x<=b+1e-9;x+=(b-a)/40)p+=`L${X(x)} ${Y(f(x))}`;s+=`<path class="fi" style="--i:2" d="${p}L${X(b)} ${Y(0)}Z" fill="#ffd23f66" stroke="none"/>`}
  (o.lines||[]).forEach((l,k)=>{s+=`<line class="fi" style="--i:${k*2+1}" x1="${X(-r)}" y1="${Y(l[0]*-r+l[1])}" x2="${X(r)}" y2="${Y(l[0]*r+l[1])}" stroke="${l[2]||"#ffd23f"}" stroke-width="3"/>`});
  (o.fns||[]).forEach((f,k)=>{let p="";for(let x=-r;x<=r+1e-9;x+=r/30)p+=(p?"L":"M")+X(x)+" "+Y(f[0](x));s+=`<path class="fi" style="--i:${k*2+1}" d="${p}" fill="none" stroke="${f[1]||"#ffd23f"}" stroke-width="3"/>`});
  (o.pts||[]).forEach((p,k)=>{s+=`<circle class="fi" style="--i:${k+2}" cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="#ff5c6c"/><text class="fi" style="--i:${k+2}" x="${X(p[0])+7}" y="${Y(p[1])-7}" fill="#fff" font-size="12">(${p[0]},${p[1]})</text>`});
  return row(s+"</svg>")};
const tri=(lb,ll,lh,th)=>row(`<svg viewBox="0 0 380 190" width="330"><polygon class="fi" style="--i:0" points="90,160 320,160 90,40" fill="#4cc9f033" stroke="#fff" stroke-width="3"/><rect x="90" y="145" width="15" height="15" fill="none" stroke="#fff"/><text class="fi" style="--i:2" x="205" y="182" fill="#ffd23f" font-size="16" text-anchor="middle">${lb}</text><text class="fi" style="--i:3" x="82" y="108" fill="#ffd23f" font-size="16" text-anchor="end">${ll}</text><text class="fi" style="--i:4" x="215" y="88" fill="#ffd23f" font-size="16">${lh}</text>${th?'<text class="fi" style="--i:5" x="272" y="152" fill="#ff5c6c" font-size="20">θ</text>':""}</svg>`);
const circ=()=>row('<svg viewBox="0 0 160 160" width="190"><circle class="fi" style="--i:0" cx="80" cy="80" r="64" fill="#4cc9f033" stroke="#fff" stroke-width="3"/><line class="fi" style="--i:2" x1="16" y1="80" x2="144" y2="80" stroke="#ff5c6c" stroke-width="3"/><line class="fi" style="--i:3" x1="80" y1="80" x2="125" y2="35" stroke="#ffd23f" stroke-width="3"/><circle cx="80" cy="80" r="3" fill="#fff"/><text class="fi" style="--i:3" x="108" y="62" fill="#ffd23f" font-size="16">r</text><text class="fi" style="--i:2" x="30" y="72" fill="#ff5c6c" font-size="16">d = 2r</text></svg>');
Object.assign(LB,{it,row,big,objs,cnt,add,sub,lines,arr,share,grid,place,pie,fr,numline,clock,shape,rectgrid,pct,tenths,coord,tri,circ});

/* ---------- lessons: [english, arabic, ()=>visual] ---------- */
const D=LB.data;
D[3]=[
{ic:"🔢",t:["Counting 1 to 5","العدّ من 1 إلى 5"],sc:[
 ["Let's count the apples together!","هيا نعدّ التفاحات معاً!",()=>cnt(3,"🍎")],
 ["1, 2, 3. There are 3 apples!","1، 2، 3. هناك 3 تفاحات!",()=>cnt(3,"🍎")+big("3",4)],
 ["Now the stars: 1, 2, 3, 4, 5. That is 5 stars!","والآن النجوم: 1، 2، 3، 4، 5. إنها 5 نجوم!",()=>cnt(5,"⭐")],
 ["Count with your fingers too! One hand has 5 fingers.","عُدّ بأصابعك أيضاً! في اليد الواحدة 5 أصابع.",()=>big("✋ = 5",0)]],
 q:["How many dogs? 🐶🐶🐶🐶","كم عدد الكلاب؟ 🐶🐶🐶🐶",["3","4","5"],1]},
{ic:"🔷",t:["Shapes","الأشكال"],sc:[
 ["A circle is round, like a ball.","الدائرة مستديرة مثل الكرة.",()=>shape("circle",T("Circle","دائرة"))],
 ["A square has 4 equal sides.","المربع له 4 أضلاع متساوية.",()=>shape("square",T("Square","مربع"))],
 ["A triangle has 3 sides.","المثلث له 3 أضلاع.",()=>shape("triangle",T("Triangle","مثلث"))],
 ["A rectangle has 4 sides: 2 long and 2 short.","المستطيل له 4 أضلاع: ضلعان طويلان وضلعان قصيران.",()=>shape("rect",T("Rectangle","مستطيل"))]],
 q:["Which shape has 3 sides?","أيّ شكل له 3 أضلاع؟",[["Circle","دائرة"],["Square","مربع"],["Triangle","مثلث"]],2]}
];
D[4]=[
{ic:"🔟",t:["Numbers 6 to 10","الأعداد من 6 إلى 10"],sc:[
 ["Count the strawberries: 6!","عُدّ الفراولة: 6!",()=>cnt(6,"🍓")],
 ["8 fish swim in the sea.","8 أسماك تسبح في البحر.",()=>cnt(8,"🐟")],
 ["10 balloons! Ten is two hands of 5.","10 بالونات! العشرة هي يدان، في كل يد 5.",()=>cnt(10,"🎈")],
 ["5 + 5 = 10. Two hands make ten!","5 + 5 = 10. اليدان معاً تساويان عشرة!",()=>big("✋ + ✋ = 10",0)]],
 q:["How many? 🎈🎈🎈🎈🎈🎈🎈","كم العدد؟ 🎈🎈🎈🎈🎈🎈🎈",["6","7","8"],1]},
{ic:"⚖️",t:["More or less","أكثر أو أقل"],sc:[
 ["Which group has more? Count both groups.","أيّ مجموعة فيها أكثر؟ عُدّ المجموعتين.",()=>row(objs(3,"🍎",0))+row(objs(5,"🍌",3))],
 ["5 bananas is more than 3 apples.","5 موزات أكثر من 3 تفاحات.",()=>big("5 > 3",0)],
 ["3 apples is less than 5 bananas.","3 تفاحات أقل من 5 موزات.",()=>big("3 < 5",0)],
 ["4 and 4 are equal. The same amount!","4 و 4 متساويان. الكمية نفسها!",()=>row(objs(4,"🍪",0))+row(objs(4,"🥛",4))]],
 q:["Which number is more: 2 or 6?","أيّ عدد أكبر: 2 أم 6؟",["2","6"],1]}
];
D[5]=[
{ic:"➕",t:["Adding","الجمع"],sc:[
 ["Adding means putting groups together. 2 and 3 more...","الجمع يعني ضمّ المجموعات معاً. 2 ومعها 3 أخرى...",()=>add(2,3,"🍎")],
 ["4 + 1 = 5. One more star!","4 + 1 = 5. نجمة واحدة إضافية!",()=>add(4,1,"⭐")],
 ["Count on! Start at 3, then count 2 more: 4, 5.","عُدّ للأمام! ابدأ من 3 ثم عُدّ 2: 4، 5.",()=>lines(["3 + 2","3 → <b class='hl'>4</b> → <b class='hl'>5</b>","3 + 2 = 5"])]],
 q:["3 + 2 = ?","3 + 2 = ؟",["4","5","6"],1]},
{ic:"➖",t:["Taking away","الطرح"],sc:[
 ["5 cookies. Someone eats 2. How many are left?","5 بسكويتات. أكل أحدهم 2. كم بقي؟",()=>sub(5,2,"🍪")],
 ["4 donuts, take away 1. 3 are left.","4 كعكات، نأخذ واحدة. يبقى 3.",()=>sub(4,1,"🍩")],
 ["6 balloons, 3 pop. 3 are left.","6 بالونات، انفجرت 3. يبقى 3.",()=>sub(6,3,"🎈")]],
 q:["6 − 2 = ?","6 − 2 = ؟",["3","4","5"],1]}
];
D[0]=[
{ic:"➕",t:["Adding to 20","الجمع حتى 20"],sc:[
 ["Start at 8 on the number line.","ابدأ من 8 على خط الأعداد.",()=>numline(0,20,[],[8])],
 ["Jump forward 5 steps: 8 + 5 = 13.","اقفز 5 خطوات للأمام: 8 + 5 = 13.",()=>numline(0,20,[[8,13]],[8,13])],
 ["Make a ten! 8 + 2 = 10, then 10 + 3 = 13.","كوّن عشرة! 8 + 2 = 10 ثم 10 + 3 = 13.",()=>numline(0,20,[[8,10],[10,13]],[8,10,13])]],
 q:["9 + 4 = ?","9 + 4 = ؟",["12","13","14"],1]},
{ic:"🕒",t:["Telling time","قراءة الساعة"],sc:[
 ["The short hand points to 3. The long hand points to 12. It is 3 o'clock.","العقرب القصير على 3 والطويل على 12. الساعة الثالثة تماماً.",()=>clock(3,0,"3:00")],
 ["The long hand on 6 means 30 minutes: half past 6.","العقرب الطويل على 6 يعني 30 دقيقة: السادسة والنصف.",()=>clock(6,30,"6:30")],
 ["The long hand on 3 means 15 minutes: quarter past 9.","العقرب الطويل على 3 يعني 15 دقيقة: التاسعة والربع.",()=>clock(9,15,"9:15")]],
 q:["Short hand on 5, long hand on 12. What time is it?","العقرب القصير على 5 والطويل على 12. كم الساعة؟",["4:00","5:00","6:00"],1]},
{ic:"🧱",t:["Tens and ones","العشرات والآحاد"],sc:[
 ["13 is 1 ten and 3 ones.","13 هو عشرة واحدة و3 آحاد.",()=>place(0,1,3)],
 ["25 is 2 tens and 5 ones.","25 هو عشرتان و5 آحاد.",()=>place(0,2,5)],
 ["40 is 4 tens and 0 ones.","40 هو 4 عشرات و0 آحاد.",()=>place(0,4,0)]],
 q:["How many tens are in 36?","كم عشرة في العدد 36؟",["3","6","9"],0]}
];
D[1]=[
{ic:"💯",t:["Hundreds","المئات"],sc:[
 ["123 is 1 hundred, 2 tens and 3 ones.","123 هو مئة واحدة وعشرتان و3 آحاد.",()=>place(1,2,3)],
 ["305 has 0 tens. Zero holds the tens place.","في 305 لا توجد عشرات. الصفر يحفظ مكان العشرات.",()=>place(3,0,5)],
 ["Compare 245 and 198. Look at the hundreds first.","قارن 245 و198. انظر إلى المئات أولاً.",()=>lines(["245 and 198","Hundreds: 2 &gt; 1","So 245 &gt; 198"])]],
 q:["In 478, which place is the 7 in?","في العدد 478، في أيّ منزلة يقع الرقم 7؟",[["Ones","الآحاد"],["Tens","العشرات"],["Hundreds","المئات"]],1]},
{ic:"🦘",t:["Skip counting","العدّ القفزي"],sc:[
 ["Count by 5s: 5, 10, 15, 20, 25...","عُدّ بالخمسات: 5، 10، 15، 20، 25...",()=>grid(50,10,[5])],
 ["Count by 10s: 10, 20, 30, 40, 50.","عُدّ بالعشرات: 10، 20، 30، 40، 50.",()=>grid(50,10,[10])],
 ["Count by 2s: 2, 4, 6, 8... these are even numbers.","عُدّ بالاثنينات: 2، 4، 6، 8... هذه أعداد زوجية.",()=>grid(20,10,[2])]],
 q:["5, 10, 15, ?","5، 10، 15، ؟",["18","20","25"],1]}
];
D[2]=[
{ic:"✖️",t:["Multiplication","الضرب"],sc:[
 ["Here are 3 rows with 4 cookies in each row.","هنا 3 صفوف في كل صف 4 بسكويتات.",()=>arr(3,4,"🍪")],
 ["3 groups of 4: 4 + 4 + 4 = 12, so 3 × 4 = 12.","3 مجموعات من 4: 4 + 4 + 4 = 12 إذن 3 × 4 = 12.",()=>lines(["3 groups of 4","4 + 4 + 4 = 12","3 × 4 = <b class='hl'>12</b>"])],
 ["Flip it! 4 rows of 3 is also 12. So 4 × 3 = 12.","اقلبها! 4 صفوف من 3 تساوي 12 أيضاً. إذن 4 × 3 = 12.",()=>arr(4,3,"🍪")]],
 q:["5 × 2 = ?","5 × 2 = ؟",["7","10","12"],1]},
{ic:"➗",t:["Division","القسمة"],sc:[
 ["Share 12 sweets equally between 3 kids.","وزّع 12 حلوى بالتساوي على 3 أطفال.",()=>share(12,3,"🍬")],
 ["12 ÷ 3 = 4. Each kid gets 4 sweets.","12 ÷ 3 = 4. كل طفل يأخذ 4 حلوى.",()=>lines(["12 ÷ 3 = <b class='hl'>4</b>","Each kid gets 4","Check: 4 × 3 = 12 ✓"])]],
 q:["15 ÷ 3 = ?","15 ÷ 3 = ؟",["4","5","6"],1]},
{ic:"🍕",t:["Fractions","الكسور"],sc:[
 ["A half: 1 of 2 equal parts.","النصف: جزء واحد من جزأين متساويين.",()=>fr(1,2)],
 ["A quarter: 1 of 4 equal parts.","الربع: جزء واحد من 4 أجزاء متساوية.",()=>fr(1,4)],
 ["3/4 means 3 of the 4 equal parts are coloured.","3/4 تعني أن 3 من 4 أجزاء متساوية ملونة.",()=>fr(3,4)]],
 q:["Which is bigger?","أيّهما أكبر؟",["1/2","1/4"],0]}
];

/* ---------- player ---------- */
const css=`.lgrp{border-radius:18px;padding:12px;margin:12px 0;background:linear-gradient(135deg,var(--g1),var(--g2));box-shadow:0 6px 18px #0005}
.lgrp h2{margin:0 0 8px;color:#fff;text-shadow:0 2px 0 #0004}.lgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}
.lgrade,.lcard{background:#ffffff2e;border:2px solid #ffffff55;border-radius:14px;padding:12px;text-align:center;cursor:pointer;color:#fff;transition:transform .12s}
.lgrade:hover,.lcard:hover{transform:translateY(-3px) scale(1.03)}.lgrade .big{font-size:2.2rem}.lgrade small{display:block;opacity:.9}
.lcard{display:flex;align-items:center;gap:12px;text-align:start;margin:8px 0;background:var(--card)}.lcard .big{font-size:2rem}.lcard b{flex:1}
.lrn .lt{font-size:1.3rem;font-weight:bold;color:var(--gold);text-align:center}.stage{direction:ltr;min-height:240px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:#0003;border-radius:14px;padding:12px;margin:10px 0;font-size:2rem;overflow:hidden}
.cap{text-align:center;font-size:1.15rem;margin:8px 0;min-height:3em}.dots{text-align:center;margin:4px}.dots i{display:inline-block;width:10px;height:10px;border-radius:50%;background:#ffffff44;margin:0 3px}.dots i.on{background:var(--gold)}
.it{display:inline-block;opacity:0;animation:lpop .5s forwards;animation-delay:calc(var(--i)*.22s)}.it.gone{animation:lpop .5s forwards,lgone .6s forwards;animation-delay:calc(var(--i)*.22s),2.4s}
.fi{opacity:0;animation:lfade .5s forwards;animation-delay:calc(var(--i)*.22s)}
@keyframes lpop{0%{transform:scale(0);opacity:0}70%{transform:scale(1.25);opacity:1}100%{transform:scale(1);opacity:1}}@keyframes lfade{to{opacity:1}}@keyframes lgone{to{opacity:.15;filter:grayscale(1)}}
.lrow{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center}.lbig{font-size:2.2rem;font-weight:bold}.res{color:var(--gold);font-size:2.4rem}.op{font-size:2.2rem;margin:0 6px}.oc{display:inline-flex;flex-direction:column;align-items:center;font-size:2rem}.oc b{font-size:1rem;color:var(--gold)}
.lines{display:flex;flex-direction:column;gap:8px;align-items:center}.ln{font-size:1.6rem;display:block}.hl{color:var(--gold)}.arr>div{display:flex;justify-content:center}.kid{text-align:center;margin:0 8px}
.grid{display:grid;gap:3px;width:100%;max-width:520px}.gc{font-size:.95rem;text-align:center;padding:5px 0;border-radius:6px;background:#ffffff14;color:#fff9}.gc.m1,.gc.m2,.gc.m3{color:#1b1464;font-weight:bold;opacity:1;animation:lhit .4s forwards;animation-delay:calc(var(--i)*.22s)}
@keyframes lhit{0%{background:#ffffff14;transform:scale(1)}60%{transform:scale(1.3)}100%{background:var(--gold);transform:scale(1)}}.gc.m2{--c:#4cc9f0}.gc.m3{--c:#3ddc84}.gc.m2,.gc.m3{animation-name:lhit2}
@keyframes lhit2{0%{background:#ffffff14}100%{background:var(--c)}}
.pv{display:inline-block;margin:2px;border-radius:4px}.pv.h{width:46px;height:46px;background:#ffd23f}.pv.t{width:12px;height:46px;background:#4cc9f0}.pv.o{width:12px;height:12px;background:#3ddc84}
.pgrid{display:grid;grid-template-columns:repeat(10,1fr);gap:2px;width:200px}.pc{height:16px;background:#ffffff22;border-radius:2px}.pc.on{opacity:0;animation:lfade .3s forwards;animation-delay:calc(var(--i)*.22s);background:var(--gold)}
.tn{display:inline-block;width:28px;height:48px;border:2px solid #fff;background:#ffffff14;border-radius:4px}.tn.on{background:var(--gold)}
.frac{display:inline-flex;flex-direction:column;align-items:center;line-height:1.1}.frac i{font-style:normal;padding:0 8px}.frac i:first-child{border-bottom:3px solid #fff}
.nl{width:100%;max-width:600px}.co{max-width:100%}
.lq{font-size:1.5rem;text-align:center;margin:14px 0}.lopts{display:flex;flex-wrap:wrap;justify-content:center}.lopt{font-size:1.3rem;min-width:90px}.lopt.ok{background:var(--green);box-shadow:0 4px 0 #1b9a57}.lopt.bad{background:var(--red);color:#fff;box-shadow:0 4px 0 #b02a3a}
.learnbtn.big{font-size:1.25rem;padding:14px 26px;animation:lbob 2s ease-in-out infinite}@keyframes lbob{50%{transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){.it,.fi{animation-duration:.01s!important;animation-delay:0s!important}.learnbtn.big{animation:none}}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const grp=[{ic:"🧸",n:["Preschool","ما قبل المدرسة"],ids:[3],c:["#ff7eb6","#c2418a"]},{ic:"🎨",n:["Kindergarten","رياض الأطفال"],ids:[4,5],c:["#ffb347","#e0731d"]},
 {ic:"📚",n:["Elementary School","المرحلة الابتدائية"],ids:[0,1,2,6,7],c:["#3ddc84","#1b9a57"]},{ic:"🧪",n:["Middle School","المرحلة المتوسطة"],ids:[8,9,10],c:["#4cc9f0","#1f8fb0"]},{ic:"🎓",n:["High School","المرحلة الثانوية"],ids:[11,12,13,14],c:["#b388ff","#6a3fd1"]}];
const les=g=>LB.data[g]||[],key=(g,l)=>g+"_"+l,done=(g,l)=>!!(S.learn&&S.learn[key(g,l)]);
let LS=null;LB.st=()=>LS;
function stopL(){try{if(LS&&LS.tm)clearTimeout(LS.tm)}catch(e){}LS&&(LS.tm=null);try{speechSynthesis.cancel()}catch(e){}}
window.learnHome=function(){try{clearTimer()}catch(e){}stopL();S.learn=S.learn||{};
 app.innerHTML=hud()+`<div class="logo" style="font-size:clamp(1.6rem,6vw,2.6rem)">📚 ${T("Learn Math","تعلّم الرياضيات")}</div><div class="sub">${T("Pick your grade, watch the lesson, then try a question!","اختر صفّك، شاهد الدرس، ثم جرّب سؤالاً!")}</div>`+
 grp.map(g=>`<div class="lgrp" style="--g1:${g.c[0]};--g2:${g.c[1]}"><h2>${g.ic} ${T(g.n[0],g.n[1])}</h2><div class="lgrid">${g.ids.map(id=>{const w=WORLDS[id],n=les(id).length,d=les(id).filter((_,i)=>done(id,i)).length;return`<div class="lgrade" onclick="learnGrade(${id})"><div class="big">${w.icon}</div><b>${tr(w.grade)}</b><small>${d}/${n} ${T("lessons","دروس")}</small></div>`}).join("")}</div></div>`).join("")+
 `<div class="center"><button class="btn alt" onclick="home()">⬅ ${T("Back","رجوع")}</button></div>`};
window.learnGrade=function(g){stopL();const w=WORLDS[g];
 app.innerHTML=hud()+`<div class="logo" style="font-size:clamp(1.5rem,6vw,2.4rem)">${w.icon} ${tr(w.grade)}</div><div class="sub">${T("Pick a lesson and press play!","اختر درساً واضغط تشغيل!")}</div>`+
 les(g).map((l,i)=>`<div class="lcard" onclick="learnLesson(${g},${i})"><span class="big">${l.ic}</span><b>${T(l.t[0],l.t[1])}</b><span>${done(g,i)?"✅":"▶️"}</span></div>`).join("")+
 `<div class="center"><button class="btn alt" onclick="learnHome()">⬅ ${T("All grades","كل الصفوف")}</button></div>`};
window.learnLesson=function(g,l){stopL();LS={g,l,s:0,auto:true,tm:null};drawL()};
function drawL(){const ls=les(LS.g)[LS.l],n=ls.sc.length,sc=ls.sc[LS.s],last=LS.s>=n-1;
 app.innerHTML=hud()+`<div class="card lrn"><div class="lt">${ls.ic} ${T(ls.t[0],ls.t[1])}</div><div class="stage" id="lstage">${sc[2]()}</div><div class="cap" id="lcap">${T(sc[0],sc[1])}</div><div class="dots">${ls.sc.map((_,i)=>`<i class="${i<=LS.s?"on":""}"></i>`).join("")}</div>
 <div class="center"><button class="btn alt" onclick="lPrev()" aria-label="Back">◀</button><button class="btn green" onclick="lAuto()" id="lauto">${LS.auto?"⏸":"▶"}</button><button class="btn alt" onclick="lReplay()" aria-label="Replay">🔁</button><button class="btn alt" onclick="lSay()" aria-label="Read aloud">🔊</button><button class="btn" onclick="lNext()">${last?T("Try a question","جرّب سؤالاً")+" ❓":T("Next","التالي")+" ▶"}</button></div>
 <div class="center"><button class="btn red" onclick="learnGrade(${LS.g})">✖ ${T("Close","إغلاق")}</button></div></div>`;sched()}
function sched(){if(!LS)return;if(LS.tm)clearTimeout(LS.tm);LS.tm=null;if(!LS.auto)return;const ls=les(LS.g)[LS.l],sc=ls.sc[LS.s];if(LS.s>=ls.sc.length-1)return;
 const html=sc[2](),nl=(html.match(/class="ln /g)||[]).length,ms=Math.max(5500,T(sc[0],sc[1]).length*85,nl*900+3000);
 LS.tm=setTimeout(()=>{if(!LS||!document.getElementById("lstage"))return;LS.s++;drawL()},ms)}
window.lPrev=function(){if(LS&&LS.s>0){LS.s--;drawL()}};
window.lNext=function(){if(!LS)return;const n=les(LS.g)[LS.l].sc.length;if(LS.s<n-1){LS.s++;drawL()}else quiz()};
window.lReplay=function(){if(LS)drawL()};
window.lAuto=function(){if(!LS)return;LS.auto=!LS.auto;const b=document.getElementById("lauto");if(b)b.textContent=LS.auto?"⏸":"▶";sched()};
window.lSay=function(){try{const c=document.getElementById("lcap");if(!c)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(c.textContent);u.lang=LANG==="ar"?"ar-SA":"en-US";u.rate=.9;speechSynthesis.speak(u)}catch(e){}};
function quiz(){stopL();const ls=les(LS.g)[LS.l],q=ls.q;
 app.innerHTML=hud()+`<div class="card lrn"><div class="lt">❓ ${T("Your turn!","دورك!")}</div><div class="lq">${T(q[0],q[1])}</div><div class="lopts">${q[2].map((o,i)=>`<button class="btn alt lopt" onclick="lAns(${i},this)">${typeof o==="string"?o:T(o[0],o[1])}</button>`).join("")}</div><div class="cap" id="lmsg"></div>
 <div class="center" id="lend"><button class="btn" onclick="learnLesson(${LS.g},${LS.l})">🔁 ${T("Watch again","شاهد مرة أخرى")}</button><button class="btn red" onclick="learnGrade(${LS.g})">✖ ${T("Close","إغلاق")}</button></div></div>`}
window.lAns=function(i,b){if(!LS)return;const ls=les(LS.g)[LS.l],q=ls.q,m=document.getElementById("lmsg");
 if(i===q[3]){document.querySelectorAll(".lopt").forEach(x=>x.disabled=true);b.classList.add("ok");let extra="";S.learn=S.learn||{};
  if(!S.learn[key(LS.g,LS.l)]){S.learn[key(LS.g,LS.l)]=1;S.points+=50;S.gems+=1;save();extra=" +50 ⭐ +1 💎"}
  m.innerHTML=`🎉 ${T("Correct!","صحيح!")}${extra}`;const nx=les(LS.g)[LS.l+1],e=document.getElementById("lend");
  e.innerHTML=(nx?`<button class="btn green" onclick="learnLesson(${LS.g},${LS.l+1})">${T("Next lesson","الدرس التالي")} ▶</button>`:"")+`<button class="btn alt" onclick="learnLesson(${LS.g},${LS.l})">🔁 ${T("Watch again","شاهد مرة أخرى")}</button><button class="btn red" onclick="learnGrade(${LS.g})">📚 ${T("All lessons","كل الدروس")}</button>`}
 else{b.disabled=true;b.classList.add("bad");m.textContent=T("Not quite. Try again! 💪","ليس تماماً. حاول مرة أخرى! 💪")}};

const _home=window.home;
window.home=function(){stopL();const r=_home.apply(this,arguments);
 try{if(!document.querySelector(".learnbtn")){const host=document.querySelector(".secs")||document.querySelector(".worlds");
  if(host){const d=document.createElement("div");d.className="center";d.innerHTML=`<button class="btn green learnbtn big" onclick="learnHome()">📚 ${T("Learn Math","تعلّم الرياضيات")}</button><div style="opacity:.85;font-size:.9rem">${T("Fun lessons for every grade","دروس ممتعة لكل صف")}</div>`;host.parentNode.insertBefore(d,host)}}}catch(e){}
 return r};
if(document.querySelector(".secs")||document.querySelector(".worlds"))home();
})();
