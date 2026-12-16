/* MATH WORLD 1.2 - part 1: Grade 4 to 12 worlds + the Secret Owner World (id 15). Loaded after the main game script. */
(function(){
"use strict";
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a/gcd(a,b)*b;
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const f1=x=>Math.round(x*10)/10;
const S7=a=>a.map(([ne,na,te,ta])=>({n:{en:ne,ar:na},tip:{en:te,ar:ta}}));
const sty=document.createElement("style");
sty.textContent=".w6{background:linear-gradient(135deg,#00b4d8,#0077b6)}.w7{background:linear-gradient(135deg,#2ec4b6,#0b6e63)}.w8{background:linear-gradient(135deg,#f72585,#7209b7)}.w9{background:linear-gradient(135deg,#ff9f1c,#b5651d)}.w10{background:linear-gradient(135deg,#8ecae6,#023e8a)}.w11{background:linear-gradient(135deg,#90be6d,#386641)}.w12{background:linear-gradient(135deg,#e76f51,#6a040f)}.w13{background:linear-gradient(135deg,#9d4edd,#240046)}.w14{background:linear-gradient(135deg,#adb5bd,#212529)}"
+".w15{background:linear-gradient(135deg,#ffd700,#ffb703,#ff6b6b,#a06cd5,#4cc9f0,#ffd700);background-size:300% 300%;animation:rb 6s linear infinite;color:#3a2a00}@keyframes rb{0%{background-position:0 50%}100%{background-position:300% 50%}}";
document.head.appendChild(sty);

/* ---------- worlds ---------- */
const NEW=[
{id:6,name:{en:"G4 World",ar:"عالم الصف الرابع"},grade:{en:"Grade 4",ar:"الصف الرابع"},icon:"🏝️",cls:"w6",boss:{en:"Captain Carry",ar:"القبطان الحامل"},bossIcon:"🏴‍☠️",steps:S7([
["Big multiplying","الضرب الكبير","Multiply the ones, then the tens, then add the parts.","اضرب الآحاد ثم العشرات ثم اجمع الأجزاء."],
["Division & remainders","القسمة والباقي","Think: how many groups fit? What is left over is the remainder.","فكّر: كم مجموعة تتسع؟ وما يتبقى هو الباقي."],
["Add & subtract big numbers","جمع وطرح الأعداد الكبيرة","Line up the digits. Carry or borrow when needed.","رتّب الأرقام تحت بعضها. احمل أو استلف عند الحاجة."],
["Rounding","التقريب","Look at the digit to the right. 5 or more rounds up.","انظر إلى الرقم الذي على يمينك. 5 أو أكثر يقرّب للأعلى."],
["Same-bottom fractions","الكسور المتشابهة","When the bottoms match, add the tops and keep the bottom.","عندما يتساوى المقام اجمع البسطين وأبقِ المقام."],
["Perimeter & area","المحيط والمساحة","Perimeter = 2 × (l + w). Area = l × w.","المحيط = 2 × (الطول + العرض). المساحة = الطول × العرض."],
["Factors & multiples","العوامل والمضاعفات","Factors multiply to make the number. Multiples are its times table.","العوامل تُضرب لتعطي العدد. المضاعفات هي جدول ضربه."]])},
{id:7,name:{en:"G5 World",ar:"عالم الصف الخامس"},grade:{en:"Grade 5",ar:"الصف الخامس"},icon:"🌊",cls:"w7",boss:{en:"Fraction Kraken",ar:"أخطبوط الكسور"},bossIcon:"🦑",steps:S7([
["Multiply 2-digit numbers","ضرب عددين من رقمين","Break one number into tens and ones: 24 × 13 = 24 × 10 + 24 × 3.","جزّئ أحد العددين إلى عشرات وآحاد: 24 × 13 = 24 × 10 + 24 × 3."],
["Long division","القسمة الطويلة","Divide, multiply, subtract, bring down. Repeat.","اقسم ثم اضرب ثم اطرح ثم أنزل الرقم. كرّر."],
["Decimals","الأعداد العشرية","Line up the decimal points, then add or subtract.","رتّب الفواصل العشرية تحت بعضها ثم اجمع أو اطرح."],
["Fractions, different bottoms","الكسور المختلفة المقام","Make the bottoms the same first.","وحّد المقامات أولاً."],
["Fraction of a number","كسر من عدد","Divide by the bottom, then multiply by the top.","اقسم على المقام ثم اضرب في البسط."],
["Volume of a box","حجم الصندوق","Volume = length × width × height.","الحجم = الطول × العرض × الارتفاع."],
["Order of operations","ترتيب العمليات","Brackets first, then × and ÷, then + and −.","الأقواس أولاً ثم الضرب والقسمة ثم الجمع والطرح."]])},
{id:8,name:{en:"G6 World",ar:"عالم الصف السادس"},grade:{en:"Grade 6",ar:"الصف السادس"},icon:"🏔️",cls:"w8",boss:{en:"Ratio Mammoth",ar:"ماموث النسب"},bossIcon:"🦣",steps:S7([
["Ratios","النسب","Multiply or divide both sides of a ratio by the same number.","اضرب أو اقسم طرفي النسبة على العدد نفسه."],
["Percent of a number","النسبة المئوية لعدد","10% is one tenth. 50% is half. 25% is a quarter.","10% هي العُشر. 50% هي النصف. 25% هي الربع."],
["Greatest common factor","القاسم المشترك الأكبر","The biggest number that divides both.","أكبر عدد يقسم العددين معاً."],
["Least common multiple","المضاعف المشترك الأصغر","The smallest number both numbers divide into.","أصغر عدد يقبل القسمة على العددين."],
["Simple equations","المعادلات البسيطة","Do the opposite operation to both sides.","نفّذ العملية العكسية على طرفي المعادلة."],
["Exponents","الأسس","3³ means 3 × 3 × 3.","3³ تعني 3 × 3 × 3."],
["Area of a triangle","مساحة المثلث","Area = ½ × base × height.","المساحة = ½ × القاعدة × الارتفاع."]])},
{id:9,name:{en:"G7 World",ar:"عالم الصف السابع"},grade:{en:"Grade 7",ar:"الصف السابع"},icon:"🏜️",cls:"w9",boss:{en:"Sign Scorpion",ar:"عقرب الإشارات"},bossIcon:"🦂",steps:S7([
["Negative numbers","الأعداد السالبة","Think of a number line. Adding moves right, taking away moves left.","تخيّل خط الأعداد. الجمع يتحرك لليمين والطرح لليسار."],
["Proportions","التناسب","Find the price of one, then multiply.","أوجد ثمن الواحد ثم اضرب."],
["Discounts","الخصومات","Take the percent off, then subtract it from the price.","احسب مقدار الخصم ثم اطرحه من السعر."],
["Two-step equations","معادلات من خطوتين","Undo the adding first, then undo the multiplying.","تخلّص من الجمع أولاً ثم من الضرب."],
["Mean (average)","المتوسط الحسابي","Add everything, then divide by how many numbers there are.","اجمع كل الأعداد ثم اقسم على عددها."],
["Angles","الزوايا","A triangle's angles add to 180°. A straight line is 180°.","زوايا المثلث مجموعها 180°. والمستقيم 180°."],
["Chance as a percent","الاحتمال كنسبة مئوية","Chance = wanted ÷ total, then × 100.","الاحتمال = المطلوب ÷ الكل ثم × 100."]])},
{id:10,name:{en:"G8 World",ar:"عالم الصف الثامن"},grade:{en:"Grade 8",ar:"الصف الثامن"},icon:"🌌",cls:"w10",boss:{en:"Slope Serpent",ar:"ثعبان الميل"},bossIcon:"🐍",steps:S7([
["Equations, x on both sides","معادلات فيها x في الطرفين","Collect all the x's on one side first.","اجمع كل حدود x في طرف واحد أولاً."],
["Slope","الميل","Slope = rise ÷ run = (y₂ − y₁) ÷ (x₂ − x₁).","الميل = التغير الرأسي ÷ التغير الأفقي."],
["Pythagoras","فيثاغورس","a² + b² = c² in a right triangle.","a² + b² = c² في المثلث القائم."],
["Squares & roots","المربعات والجذور","The square root undoes squaring.","الجذر التربيعي يعكس التربيع."],
["Powers of ten","قوى العشرة","× 10ⁿ adds n zeros.","الضرب في 10ⁿ يضيف n من الأصفار."],
["Two equations","معادلتان","Add the equations to find x, then find y.","اجمع المعادلتين لتجد x ثم أوجد y."],
["Exponent laws","قوانين الأسس","Same base: multiply → add the powers. Divide → subtract.","الأساس نفسه: الضرب يجمع الأسس والقسمة تطرحها."]])},
{id:11,name:{en:"G9 World",ar:"عالم الصف التاسع"},grade:{en:"Grade 9",ar:"الصف التاسع"},icon:"🏰",cls:"w11",boss:{en:"Quadratic Knight",ar:"فارس التربيعيات"},bossIcon:"🤺",steps:S7([
["Evaluating expressions","حساب العبارات","Put the number in for x and follow the order of operations.","عوّض بالعدد مكان x واتبع ترتيب العمليات."],
["Factoring","التحليل إلى عوامل","Find two numbers that add to the middle and multiply to the end.","جد عددين مجموعهما الحد الأوسط وحاصل ضربهما الحد الأخير."],
["Quadratic equations","المعادلات التربيعية","Factor, then set each bracket to zero.","حلّل ثم ساوِ كل قوس بالصفر."],
["Linear functions","الدوال الخطية","f(x) = mx + c. Put the number in for x.","f(x) = mx + c. عوّض بالعدد مكان x."],
["Arithmetic sequences","المتتاليات الحسابية","nth term = first + (n − 1) × difference.","الحد النوني = الأول + (n − 1) × الفرق."],
["Surface area","المساحة السطحية","Add up the area of every face.","اجمع مساحة كل الأوجه."],
["Counting outcomes","عدّ الاحتمالات","Multiply the number of choices at each step.","اضرب عدد الخيارات في كل خطوة."]])},
{id:12,name:{en:"G10 World",ar:"عالم الصف العاشر"},grade:{en:"Grade 10",ar:"الصف العاشر"},icon:"⚡",cls:"w12",boss:{en:"Trig Titan",ar:"عملاق المثلثات"},bossIcon:"🗿",steps:S7([
["Right-triangle trig","حساب المثلثات","sin 30° = ½, so the side opposite 30° is half the hypotenuse.","جا 30° = ½ لذا الضلع المقابل لزاوية 30° نصف الوتر."],
["Similar triangles","التشابه","Same shape: every side is multiplied by the same scale factor.","الشكل نفسه: كل ضلع يُضرب في معامل التكبير نفسه."],
["Circles & angles","الدوائر والزوايا","A full circle is 360°. A central angle is double the inscribed angle.","الدائرة 360°. الزاوية المركزية ضعف المحيطية."],
["Parabola vertex","رأس القطع المكافئ","The vertex of y = ax² + bx + c is at x = −b ÷ 2a.","رأس y = ax² + bx + c عند x = −b ÷ 2a."],
["Logarithms","اللوغاريتمات","log₂(8) asks: 2 to what power gives 8?","log₂(8) تسأل: 2 أُسّ كم يعطي 8؟"],
["Arrangements","الترتيبات","Order matters: n × (n−1) × (n−2) …","الترتيب مهم: n × (n−1) × (n−2) …"],
["Combinations","التوافيق","Order does not matter: C(n,2) = n(n−1) ÷ 2.","الترتيب غير مهم: C(n,2) = n(n−1) ÷ 2."]])},
{id:13,name:{en:"G11 World",ar:"عالم الصف الحادي عشر"},grade:{en:"Grade 11",ar:"الصف الحادي عشر"},icon:"🌠",cls:"w13",boss:{en:"Log Lord",ar:"سيّد اللوغاريتمات"},bossIcon:"🧛",steps:S7([
["Logarithms","اللوغاريتمات","log_b(n) is the power you raise b to, to get n.","log_b(n) هو الأُسّ الذي نرفع إليه b لنحصل على n."],
["Exponential equations","المعادلات الأسية","Write both sides as powers of the same base.","اكتب الطرفين كقوى للأساس نفسه."],
["Series sums","مجموع المتسلسلات","Sum = n × (first + last) ÷ 2.","المجموع = n × (الأول + الأخير) ÷ 2."],
["Radians","الراديان","π radians = 180°.","π راديان = 180°."],
["Complex numbers","الأعداد المركبة","(a+bi)(a−bi) = a² + b². And i² = −1.","(a+bi)(a−bi) = a² + b². و i² = −1."],
["Polynomials","كثيرات الحدود","Remainder theorem: the remainder of f ÷ (x−k) is f(k).","نظرية الباقي: باقي قسمة f على (x−k) هو f(k)."],
["Geometric series","المتسلسلات الهندسية","Sum = a(rⁿ − 1) ÷ (r − 1).","المجموع = a(rⁿ − 1) ÷ (r − 1)."]])},
{id:14,name:{en:"G12 World",ar:"عالم الصف الثاني عشر"},grade:{en:"Grade 12",ar:"الصف الثاني عشر"},icon:"🏛️",cls:"w14",boss:{en:"Calculus Colossus",ar:"عملاق التفاضل"},bossIcon:"👹",steps:S7([
["Derivatives of powers","مشتقة القوى","d/dx xⁿ = n·xⁿ⁻¹.","مشتقة xⁿ هي n·xⁿ⁻¹."],
["Derivatives of quadratics","مشتقة التربيعيات","d/dx (ax² + bx + c) = 2ax + b.","مشتقة (ax² + bx + c) هي 2ax + b."],
["Definite integrals","التكامل المحدد","Find the antiderivative, then put in the top limit minus the bottom.","جد المشتقة العكسية ثم عوّض الحد الأعلى ناقص الأدنى."],
["Limits","النهايات","Factor and cancel the part that makes zero over zero.","حلّل واختصر الجزء الذي يعطي صفراً على صفر."],
["Infinite series","المتسلسلات اللانهائية","Sum = a ÷ (1 − r) when |r| < 1.","المجموع = a ÷ (1 − r) عندما |r| < 1."],
["Vectors","المتجهات","Dot product: multiply matching parts and add.","الضرب القياسي: اضرب المركبات المتناظرة ثم اجمع."],
["Determinants","المحدّدات","For a 2×2 matrix: ad − bc.","للمصفوفة 2×2: ad − bc."]])},
{id:15,name:{en:"Secret Owner World",ar:"عالم المالك السري"},grade:{en:"👑 OWNER",ar:"👑 المالك"},icon:"👑",cls:"w15",boss:{en:"The Golden Dragon",ar:"التنين الذهبي"},bossIcon:"🐲",steps:S7([
["Golden multiplication","الضرب الذهبي","Break it into parts: 47 × 36 = 47 × 30 + 47 × 6.","جزّئ العدد: 47 × 36 = 47 × 30 + 47 × 6."],
["Golden division","القسمة الذهبية","Estimate first, then check by multiplying back.","قدّر أولاً ثم تحقق بالضرب."],
["Golden percents","النسب الذهبية","Find 10% first, then build the rest.","جد 10% أولاً ثم ابنِ الباقي."],
["Golden equations","المعادلات الذهبية","Collect x's on one side, numbers on the other.","اجمع x في طرف والأعداد في الطرف الآخر."],
["Golden triangles","المثلثات الذهبية","Use a² + b² = c² with the big triples.","استعمل a² + b² = c² مع الثلاثيات الكبيرة."],
["Golden powers","القوى الذهبية","Know your squares up to 40².","احفظ المربعات حتى 40²."],
["Golden patterns","الأنماط الذهبية","Sequences and sums: look for the rule.","المتتاليات والمجاميع: ابحث عن القاعدة."]])}
];
NEW.forEach(w=>WORLDS.push(w));
ORDER.push(6,7,8,9,10,11,12,13,14);   /* the secret world (15) is never in ORDER */

/* ---------- generators ---------- */
const g4=[
r=>{const k=r()<.5,a=k?ri(r,12,99):ri(r,101,499),b=k?ri(r,3,9):ri(r,2,9);return[E(`${a} × ${b} = ?`),a*b]},
r=>{const b=ri(r,3,9),q=ri(r,12,99);if(r()<.5)return[E(`${b*q} ÷ ${b} = ?`),q];const m=ri(r,1,b-1),n=b*q+m;return[T(`What is the remainder of ${n} ÷ ${b}?`,`ما باقي قسمة ${E(n+" ÷ "+b)}؟`),m]},
r=>{const a=ri(r,2000,9000),b=ri(r,1000,a-500);return r()<.5?[E(`${a} + ${b} = ?`),a+b]:[E(`${a} − ${b} = ?`),a-b]},
r=>{const n=ri(r,101,9899),p=pick(r,[10,100]);return[T(`Round ${n} to the nearest ${p}.`,`قرّب ${E(n)} إلى أقرب ${p}.`),Math.round(n/p)*p]},
r=>{const d=ri(r,5,12),a=ri(r,1,d-3),b=ri(r,1,d-1-a);return[T("Fill in the missing top number: ","أكمل البسط الناقص: ")+E(`${a}/${d} + ${b}/${d} = ?/${d}`),a+b]},
r=>{const l=ri(r,3,20),w=ri(r,2,l);return r()<.5?[T(`A rectangle is ${l} long and ${w} wide. What is its area?`,`مستطيل طوله ${l} وعرضه ${w}. ما مساحته؟`),l*w]:[T(`A rectangle is ${l} long and ${w} wide. What is its perimeter?`,`مستطيل طوله ${l} وعرضه ${w}. ما محيطه؟`),2*(l+w)]},
r=>{if(r()<.5){const n=pick(r,[12,18,20,24,28,30,36,40]);let c=0;for(let i=1;i<=n;i++)if(n%i===0)c++;return[T(`How many factors does ${n} have?`,`كم عاملاً للعدد ${n}؟`),c]}const b=ri(r,3,9),n=ri(r,20,80);return[T(`What is the smallest multiple of ${b} that is bigger than ${n}?`,`ما أصغر مضاعف للعدد ${b} أكبر من ${n}؟`),(Math.floor(n/b)+1)*b]}
];
const g5=[
r=>{const a=ri(r,12,45),b=ri(r,11,29);return[E(`${a} × ${b} = ?`),a*b]},
r=>{const b=ri(r,11,25),q=ri(r,11,40);return[E(`${b*q} ÷ ${b} = ?`),q]},
r=>{const A=ri(r,11,99),B=ri(r,11,99),s=r()<.5,hi=Math.max(A,B),lo=Math.min(A,B),ans=f1((s?A+B:hi-lo)/10),dis=[ans+.1,ans-.1,ans+1,ans-1,ans+.5,ans+2].map(f1).filter(x=>x>=0&&x!==ans);
  return[E(s?`${(A/10).toFixed(1)} + ${(B/10).toFixed(1)} = ?`:`${(hi/10).toFixed(1)} − ${(lo/10).toFixed(1)} = ?`),ans,{dis}]},
r=>{const [d1,d2]=pick(r,[[2,4],[3,6],[4,8],[5,10],[2,8],[3,9],[2,6]]),a=ri(r,1,d1-1),b=ri(r,1,Math.max(1,d2-1-a*(d2/d1)));return[T("Fill in the missing top number: ","أكمل البسط الناقص: ")+E(`${a}/${d1} + ${b}/${d2} = ?/${d2}`),a*(d2/d1)+b]},
r=>{const d=pick(r,[2,3,4,5,6,8,10]),n=d*ri(r,2,12),a=ri(r,1,d-1);return[T(`What is ${a}/${d} of ${n}?`,`ما هو ${E(a+"/"+d)} من ${n}؟`),n/d*a]},
r=>{const l=ri(r,2,9),w=ri(r,2,9),h=ri(r,2,9);return[T(`A box is ${l} long, ${w} wide and ${h} tall. What is its volume (cubic units)?`,`صندوق طوله ${l} وعرضه ${w} وارتفاعه ${h}. ما حجمه (وحدات مكعبة)؟`),l*w*h]},
r=>{const a=ri(r,2,9),b=ri(r,2,9),c=ri(r,2,9),k=ri(r,0,2);return k===0?[E(`${a} + ${b} × ${c} = ?`),a+b*c]:k===1?[E(`(${a} + ${b}) × ${c} = ?`),(a+b)*c]:[E(`${a*b+c} − ${b} × ${a} = ?`),c]}
];
const g6=[
r=>{const a=ri(r,2,6),b=ri(r,3,9),k=ri(r,2,9);return[E(`${a} : ${b} = ${a*k} : ?`),b*k]},
r=>{const p=pick(r,[10,20,25,50,75,5,40,60]),n=20*ri(r,1,15);return[T(`What is ${p}% of ${n}?`,`ما هو ${E(p+"%")} من ${n}؟`),p*n/100]},
r=>{let x,y;do{x=ri(r,2,9);y=ri(r,2,9)}while(gcd(x,y)!==1||x===y);const g=ri(r,2,12);return[T(`What is the greatest common factor of ${g*x} and ${g*y}?`,`ما القاسم المشترك الأكبر للعددين ${g*x} و ${g*y}؟`),g]},
r=>{let a,b;do{a=ri(r,2,12);b=ri(r,2,12)}while(a===b);return[T(`What is the least common multiple of ${a} and ${b}?`,`ما المضاعف المشترك الأصغر للعددين ${a} و ${b}؟`),lcm(a,b)]},
r=>{const x=ri(r,2,20),a=ri(r,2,12),k=ri(r,0,2),P=T("Solve for x: ","جد قيمة x: ");return k===0?[P+E(`x + ${a} = ${x+a}`),x]:k===1?[P+E(`x − ${a} = ${x}`),x+a]:[P+E(`${a}x = ${a*x}`),x]},
r=>{const b=ri(r,2,9),e=ri(r,2,b>5?2:4);return[E(`${b}^${e} = ?`),b**e]},
r=>{const b=2*ri(r,2,10),h=ri(r,3,15);return[T(`A triangle has base ${b} and height ${h}. What is its area?`,`مثلث قاعدته ${b} وارتفاعه ${h}. ما مساحته؟`),b*h/2]}
];
const g7=[
r=>{if(r()<.65){const a=ri(r,2,15),b=ri(r,a+1,a+20);return[E(`(−${a}) + ${b} = ?`),b-a]}const n=ri(r,2,50);return[T(`What is the absolute value of −${n}?`,`ما القيمة المطلقة للعدد ${E("−"+n)}؟`),n]},
r=>{const u=ri(r,2,9),n1=ri(r,2,6),n2=ri(r,n1+1,12);return[T(`${n1} pens cost ${u*n1}. How much do ${n2} pens cost?`,`ثمن ${n1} أقلام ${u*n1}. كم ثمن ${n2} أقلام؟`),u*n2]},
r=>{const p=20*ri(r,2,15),d=pick(r,[10,20,25,50]);return[T(`A toy costs ${p}. It is ${d}% off. What is the sale price?`,`لعبة سعرها ${p} عليها خصم ${d}%. ما سعرها بعد الخصم؟`),p*(100-d)/100]},
r=>{const x=ri(r,2,12),a=ri(r,2,6),b=ri(r,1,15);return[T("Solve for x: ","جد قيمة x: ")+E(`${a}x + ${b} = ${a*x+b}`),x]},
r=>{const n=ri(r,4,5),m=ri(r,5,30);let a,s,last;do{a=Array.from({length:n-1},()=>ri(r,1,2*m));s=a.reduce((p,c)=>p+c,0);last=n*m-s}while(last<1||last>3*m);const arr=[...a,last];return[T("What is the mean of ","ما المتوسط الحسابي للأعداد ")+E(arr.join(", "))+"?",m]},
r=>{const a=ri(r,30,90),b=ri(r,30,Math.min(100,170-a));return r()<.5?[T(`Two angles of a triangle are ${a}° and ${b}°. What is the third angle (in degrees)?`,`زاويتان في مثلث قياسهما ${a}° و ${b}°. ما قياس الزاوية الثالثة (بالدرجات)؟`),180-a-b]:[T(`On a straight line, one angle is ${a}°. What is the other angle (in degrees)?`,`على مستقيم، قياس إحدى الزاويتين ${a}°. ما قياس الأخرى (بالدرجات)؟`),180-a]},
r=>{const t=pick(r,[4,5,10,20]),f=ri(r,1,t-1);return[T(`A bag has ${f} red and ${t-f} blue marbles. What is the chance (in %) of picking red?`,`في كيس ${f} كرات حمراء و ${t-f} زرقاء. ما احتمال سحب كرة حمراء (بالنسبة المئوية)؟`),100*f/t]}
];
const g8=[
r=>{const x=ri(r,1,12),a=ri(r,3,7),c=ri(r,1,a-1),b=ri(r,1,10),d=(a-c)*x+b;return[T("Solve for x: ","جد قيمة x: ")+E(`${a}x + ${b} = ${c}x + ${d}`),x]},
r=>{const x1=ri(r,0,5),y1=ri(r,0,5),m=ri(r,1,6),dx=ri(r,1,5);return[T("What is the slope between ","ما ميل المستقيم المار بالنقطتين ")+E(`(${x1}, ${y1})`)+T(" and "," و ")+E(`(${x1+dx}, ${y1+m*dx})`)+"?",m]},
r=>{const [a,b,c]=pick(r,[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15]]);return r()<.5?[T(`A right triangle has legs ${a} and ${b}. How long is the hypotenuse?`,`مثلث قائم طولا ضلعيه ${a} و ${b}. ما طول الوتر؟`),c]:[T(`A right triangle has hypotenuse ${c} and one leg ${a}. How long is the other leg?`,`مثلث قائم وتره ${c} وأحد ضلعيه ${a}. ما طول الضلع الآخر؟`),b]},
r=>{const n=ri(r,2,30);return r()<.6?[E(`√${n*n} = ?`),n]:[E(`${n}² = ?`),n*n]},
r=>{const a=ri(r,2,9),e=ri(r,2,4);return[E(`${a} × 10^${e} = ?`),a*10**e]},
r=>{const y=ri(r,1,9),x=ri(r,y+1,y+12);return[T("If ","إذا كان ")+E(`x + y = ${x+y}`)+T(" and "," و ")+E(`x − y = ${x-y}`)+T(", what is x?","، فما قيمة x؟"),x]},
r=>{const b=pick(r,[2,3,5]),k=ri(r,0,2),a=ri(r,2,6),c=ri(r,2,6);return k===0?[E(`${b}^${a} × ${b}^${c} = ${b}^?`),a+c]:k===1?[E(`(${b}^${a})^${c} = ${b}^?`),a*c]:[E(`${b}^${a+c} ÷ ${b}^${c} = ${b}^?`),a]}
];
const g9=[
r=>{const x=ri(r,2,7),b=ri(r,1,5),c=ri(r,1,9);return[T(`If x = ${x}, what is `,`إذا كانت x = ${x} فما قيمة `)+E(`x² + ${b}x + ${c}`)+"?",x*x+b*x+c]},
r=>{const p=ri(r,1,8),q=ri(r,1,8);return[T("Fill in the missing number: ","أكمل العدد الناقص: ")+E(`x² + ${p+q}x + ${p*q} = (x + ${p})(x + ?)`),q]},
r=>{let p=ri(r,1,8),q=ri(r,1,9);if(p===q)q++;return[T("What is the larger solution of ","ما الحل الأكبر للمعادلة ")+E(`x² − ${p+q}x + ${p*q} = 0`)+"?",Math.max(p,q)]},
r=>{const m=ri(r,2,7),c=ri(r,1,9),k=ri(r,1,9);return[T("If ","إذا كانت ")+E(`f(x) = ${m}x + ${c}`)+T(", what is "," فما قيمة ")+E(`f(${k})`)+"?",m*k+c]},
r=>{const a=ri(r,1,10),d=ri(r,2,8),n=ri(r,5,15);return[T(`An arithmetic sequence starts at ${a} and adds ${d} each time. What is term number ${n}?`,`متتالية حسابية تبدأ بـ ${a} وتزيد ${d} في كل مرة. ما الحد رقم ${n}؟`),a+(n-1)*d]},
r=>{if(r()<.5){const s=ri(r,2,12);return[T(`What is the surface area of a cube with sides of ${s}?`,`ما المساحة السطحية لمكعب طول ضلعه ${s}؟`),6*s*s]}const l=ri(r,2,9),w=ri(r,2,9),h=ri(r,2,9);return[T(`A box is ${l} × ${w} × ${h}. What is its surface area?`,`صندوق أبعاده ${l} × ${w} × ${h}. ما مساحته السطحية؟`),2*(l*w+l*h+w*h)]},
r=>{const a=ri(r,2,6),b=ri(r,2,6),c=ri(r,2,5);return[T(`There are ${a} shirts, ${b} pants and ${c} hats. How many different outfits (one of each)?`,`هناك ${a} قمصان و ${b} بناطيل و ${c} قبعات. كم زياً مختلفاً (قطعة من كل نوع)؟`),a*b*c]}
];
const g10=[
r=>{const h=2*ri(r,3,20);if(r()<.5)return[T(`A right triangle has hypotenuse ${h} and a 30° angle. How long is the side opposite the 30° angle?`,`مثلث قائم وتره ${h} وفيه زاوية 30°. ما طول الضلع المقابل للزاوية 30°؟`),h/2];const k=5*ri(r,2,8);return[T(`In a right triangle sin θ = 3/5 and the hypotenuse is ${k}. How long is the side opposite θ?`,`في مثلث قائم جا θ = 3/5 والوتر ${k}. ما طول الضلع المقابل للزاوية θ؟`),3*k/5]},
r=>{const a=ri(r,2,9),k=ri(r,2,6),m=ri(r,3,12);return[T(`Two similar triangles: a side of ${a} in the small one matches ${a*k} in the big one. A side of ${m} in the small triangle matches what side in the big one?`,`مثلثان متشابهان: ضلع طوله ${a} في الصغير يقابل ${a*k} في الكبير. ما الضلع في الكبير الذي يقابل ضلعاً طوله ${m} في الصغير؟`),m*k]},
r=>{if(r()<.5){const d=pick(r,[2,3,4,5,6,8,9,10,12]);return[T(`A slice is 1/${d} of a whole circle. How many degrees is it?`,`قطعة تمثل ${E("1/"+d)} من الدائرة كاملة. كم درجة هي؟`),360/d]}const t=ri(r,20,85);return[T(`An inscribed angle is ${t}°. How big is the central angle on the same arc (in degrees)?`,`زاوية محيطية قياسها ${t}°. ما قياس الزاوية المركزية على القوس نفسه (بالدرجات)؟`),2*t]},
r=>{const a=ri(r,1,4),h=ri(r,1,8),c=ri(r,1,9);return[T("At which x is the lowest point (vertex) of ","عند أي قيمة x تقع النقطة الدنيا (الرأس) للدالة ")+E(`y = ${a===1?"":a}x² − ${2*a*h}x + ${c}`)+"?",h]},
r=>{const b=pick(r,[2,3,5,10]),e=ri(r,1,b===2?6:4);return[E(`log${b===2?"₂":b===3?"₃":b===5?"₅":"₁₀"}(${b**e}) = ?`),e]},
r=>{const n=ri(r,4,8),k=ri(r,2,3);let p=1;for(let i=0;i<k;i++)p*=n-i;return[T(`In how many ways can you pick ${k} different people from ${n} for gold${k===3?", silver and bronze":" and silver"} (order matters)?`,`بكم طريقة يمكن اختيار ${k} أشخاص مختلفين من ${n} للميدالية الذهبية${k===3?" والفضية والبرونزية":" والفضية"} (الترتيب مهم)؟`),p]},
r=>{const n=ri(r,4,12);return[T(`There are ${n} friends. How many different handshakes if everyone shakes hands once with everyone else?`,`هناك ${n} أصدقاء. كم مصافحة تحدث إذا صافح كل واحد كل الآخرين مرة واحدة؟`),n*(n-1)/2]}
];
const g11=[
r=>{const b=pick(r,[2,3,4,5,10]),e=ri(r,2,b===2?7:4);return r()<.6?[T(`What is log base ${b} of ${b**e}?`,`ما قيمة لوغاريتم ${b**e} للأساس ${b}؟`),e]:[T(`If log base ${b} of x is ${e}, what is x?`,`إذا كان لوغاريتم x للأساس ${b} يساوي ${e} فما قيمة x؟`),b**e]},
r=>{const b=pick(r,[2,3,4,5]),e=ri(r,2,b===2?8:4);return[T("Solve for x: ","جد قيمة x: ")+E(`${b}^x = ${b**e}`),e]},
r=>{const a=ri(r,1,9),d=ri(r,1,6),n=ri(r,5,12),l=a+(n-1)*d;return[T(`What is the sum of the first ${n} terms of the sequence that starts at ${a} and adds ${d} each time?`,`ما مجموع أول ${n} حدود من المتتالية التي تبدأ بـ ${a} وتزيد ${d} في كل مرة؟`),n*(a+l)/2]},
r=>{const k=pick(r,[2,3,4,5,6,9,10,12]);return[T(`π/${k} radians is how many degrees?`,`كم درجة تساوي ${E("π/"+k)} راديان؟`),180/k]},
r=>{if(r()<.5){const a=ri(r,1,9),b=ri(r,1,9);return[T("What is ","ما قيمة ")+E(`(${a} + ${b}i)(${a} − ${b}i)`)+"?",a*a+b*b]}const [a,b,c]=pick(r,[[3,4,5],[6,8,10],[5,12,13],[8,15,17]]);return[T("What is the size (modulus) of ","ما طول (معيار) العدد ")+E(`${a} + ${b}i`)+"?",c]},
r=>{const a=ri(r,1,4),b=ri(r,1,6),c=ri(r,1,9),d=ri(r,1,9),k=ri(r,1,4);return[T(`What is the remainder when ${E(`${a}x³ + ${b}x² + ${c}x + ${d}`)} is divided by ${E("x − "+k)}?`,`ما باقي قسمة ${E(`${a}x³ + ${b}x² + ${c}x + ${d}`)} على ${E("x − "+k)}؟`),a*k**3+b*k*k+c*k+d]},
r=>{const a=ri(r,1,5),q=ri(r,2,3),n=ri(r,3,5);return[T(`What is the sum of the first ${n} terms of ${a}, ${a*q}, ${a*q*q}, …?`,`ما مجموع أول ${n} حدود من ${a}، ${a*q}، ${a*q*q}، …؟`),a*(q**n-1)/(q-1)]}
];
const g12=[
r=>{const n=ri(r,2,4),a=ri(r,1,5);return[T(`If f(x) = x${["","","²","³","⁴"][n]}, what is f′(${a})?`,`إذا كانت f(x) = x${["","","²","³","⁴"][n]} فما قيمة f′(${a})؟`),n*a**(n-1)]},
r=>{const a=ri(r,1,6),b=ri(r,1,9),c=ri(r,1,9),k=ri(r,1,8);return[T("If ","إذا كانت ")+E(`f(x) = ${a}x² + ${b}x + ${c}`)+T(", what is "," فما قيمة ")+E(`f′(${k})`)+"?",2*a*k+b]},
r=>{const n=ri(r,2,9),k=ri(r,0,2),P=T("Find the definite integral from 0 to "+n+" of ","جد التكامل المحدد من 0 إلى "+n+" للدالة ");return k===0?[P+E("2x"),n*n]:k===1?[P+E("3x²"),n**3]:[P+E("2x + 1"),n*n+n]},
r=>{const a=ri(r,2,12);return[T("What does ","إلى ماذا تقترب ")+E(`(x² − ${a*a}) ÷ (x − ${a})`)+T(` get close to as x gets close to ${a}?`,` عندما تقترب x من ${a}؟`),2*a]},
r=>{const k=pick(r,[2,3,4,5]),a=(k-1)*ri(r,1,6);return[T(`What is the sum of the never-ending series ${a} + ${a/k} + ${a/k/k} + … (each term is 1/${k} of the one before)?`,`ما مجموع المتسلسلة اللانهائية ${a} + ${a/k} + ${a/k/k} + … (كل حد هو ${E("1/"+k)} من الذي قبله)؟`),a*k/(k-1)]},
r=>{const a=ri(r,1,9),b=ri(r,1,9),c=ri(r,1,9),d=ri(r,1,9);return[T("What is the dot product of ","ما الضرب القياسي للمتجهين ")+E(`(${a}, ${b})`)+T(" and "," و ")+E(`(${c}, ${d})`)+"?",a*c+b*d]},
r=>{let a,b,c,d;do{a=ri(r,2,9);b=ri(r,1,6);c=ri(r,1,6);d=ri(r,2,9)}while(a*d<=b*c);return[T("What is the determinant of the matrix with rows ","ما محدّد المصفوفة التي صفاها ")+E(`[${a}, ${b}]`)+T(" and "," و ")+E(`[${c}, ${d}]`)+"?",a*d-b*c]}
];
/* Secret Owner World: hard questions */
const g15=[
r=>{const a=ri(r,23,99),b=ri(r,12,48);return[E(`${a} × ${b} = ?`),a*b]},
r=>{const b=ri(r,12,48),q=ri(r,25,199);return[E(`${b*q} ÷ ${b} = ?`),q]},
r=>{const p=pick(r,[15,35,45,65,85,12,18,22]),n=20*ri(r,6,30);return[T(`What is ${p}% of ${n}?`,`ما هو ${E(p+"%")} من ${n}؟`),p*n/100]},
r=>{const x=ri(r,3,25),a=ri(r,5,12),c=ri(r,2,a-2),b=ri(r,3,30),d=(a-c)*x+b;return[T("Solve for x: ","جد قيمة x: ")+E(`${a}x + ${b} = ${c}x + ${d}`),x]},
r=>{const [a,b,c]=pick(r,[[20,21,29],[9,40,41],[11,60,61],[12,35,37],[28,45,53],[16,63,65]]);return[T(`A right triangle has legs ${a} and ${b}. How long is the hypotenuse?`,`مثلث قائم طولا ضلعيه ${a} و ${b}. ما طول الوتر؟`),c]},
r=>{const n=ri(r,13,40);return r()<.5?[E(`${n}² = ?`),n*n]:[E(`√${n*n} = ?`),n]},
r=>{const a=ri(r,3,20),d=ri(r,3,15),n=ri(r,20,60);return r()<.5?[T(`A sequence starts at ${a} and adds ${d} each time. What is term number ${n}?`,`متتالية تبدأ بـ ${a} وتزيد ${d} في كل مرة. ما الحد رقم ${n}؟`),a+(n-1)*d]:[T(`What is 1 + 2 + 3 + … + ${n}?`,`ما قيمة ${E("1 + 2 + 3 + … + "+n)}؟`),n*(n+1)/2]}
];
[g4,g5,g6,g7,g8,g9,g10,g11,g12].forEach(a=>GEN.push(a));
GEN.push(g15);
/* GEN is indexed by world id; ids 6..14 then 15 line up with the push order above */

/* world badges (same pattern as the original worlds); the secret world keeps no public badges */
NEW.filter(w=>w.id<15).forEach(w=>{
  w.steps.forEach((s,i)=>BADGES.push({id:`s${w.id}_${i}`,ic:["🔢","➕","➖","🎯","🧮","🔟","⭐"][i],
    n:{en:`${w.grade.en}: ${s.n.en}`,ar:`${w.grade.ar}: ${s.n.ar}`},d:{en:`Clear step ${i+1} in ${w.name.en}`,ar:`اجتز الخطوة ${i+1} في ${w.name.ar}`}}));
  BADGES.push({id:`b${w.id}`,ic:w.bossIcon,n:{en:`${w.boss.en} Slayer`,ar:`قاهر ${w.boss.ar}`},d:{en:`Defeat the ${w.name.en} boss`,ar:`اهزم زعيم ${w.name.ar}`}});
});
})();
