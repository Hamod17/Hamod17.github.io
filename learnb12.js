/* MATH WORLD - Learn Math: lessons for Grade 4 to Grade 12 */
(function(){
"use strict";
const B=window.LB;if(!B)return;
const {lines,grid,fr,pie,numline,rectgrid,pct,tenths,coord,tri,circ,objs,row,big}=B;
const D=B.data,H=s=>`<b class='hl'>${s}</b>`;
const isP=v=>{if(v<2)return false;for(let k=2;k*k<=v;k++)if(v%k===0)return false;return true};
/* factor rectangles: every way to arrange n squares in a rectangle */
const facr=n=>{let s="",i=0;for(let a=1;a<=n;a++){if(n%a)continue;const b=n/a;if(a>b)break;
  let g=`<svg viewBox="0 0 ${b*14+6} ${a*14+6}" width="${Math.min(b*14+6,170)}">`;for(let y=0;y<a;y++)for(let x=0;x<b;x++)g+=`<rect x="${3+x*14}" y="${3+y*14}" width="12" height="12" fill="#ffd23f"/>`;
  s+=B.it(i,`<span class="fc">${g}</svg><small>${a} × ${b}</small></span>`);i+=2}
  return `<div class="lrow">${s}</div>`};
if(!document.getElementById("lbx")){const t=document.createElement("style");t.id="lbx";t.textContent=".fc{display:inline-flex;flex-direction:column;align-items:center;margin:6px;font-size:1rem}.fc small{font-size:1.1rem;color:#fff}";document.head.appendChild(t)}

D[6]=[
{ic:"🔁",t:["Multiples","المضاعفات"],sc:[
 ["A multiple is what you get when you multiply a number by 1, 2, 3, 4... Let's find multiples of 4.","المضاعف هو ناتج ضرب العدد في 1 و2 و3 و4... لنجد مضاعفات العدد 4.",()=>lines(["4 × 1 = "+H(4),"4 × 2 = "+H(8),"4 × 3 = "+H(12),"4 × 4 = "+H(16)])],
 ["On the number grid, the multiples of 4 are 4, 8, 12, 16, 20, 24...","على لوحة الأعداد، مضاعفات 4 هي 4 و8 و12 و16 و20 و24...",()=>grid(40,10,[4])],
 ["Common multiples: yellow is a multiple of 2, blue of 3, green of both. 6, 12, 18, 24, 30 are common multiples.","المضاعفات المشتركة: الأصفر مضاعف 2 والأزرق مضاعف 3 والأخضر مضاعف للاثنين: 6 و12 و18 و24 و30.",()=>grid(30,10,[2,3])],
 ["The smallest common multiple is the LCM. LCM of 2 and 3 is 6.","أصغر مضاعف مشترك هو المضاعف المشترك الأصغر. هو للعددين 2 و3 يساوي 6.",()=>lines(["Multiples of 2: 2, 4, "+H(6)+", 8","Multiples of 3: 3, "+H(6)+", 9","LCM(2, 3) = "+H(6)])]],
 q:["Which number is a multiple of 7?","أيّ عدد من مضاعفات 7؟",["17","21","27"],1]},
{ic:"🧩",t:["Factors","العوامل"],sc:[
 ["Factors are numbers that divide a number exactly. Let's find the factors of 12 by making rectangles.","العوامل هي أعداد تقسم العدد دون باقٍ. لنجد عوامل 12 بتكوين مستطيلات.",()=>facr(12)],
 ["Each rectangle gives a pair: 1 × 12, 2 × 6 and 3 × 4.","كل مستطيل يعطي زوجاً: 1 × 12 و2 × 6 و3 × 4.",()=>lines(["1 × 12 = 12","2 × 6 = 12","3 × 4 = 12"])],
 ["The factors of 12 are 1, 2, 3, 4, 6 and 12.","عوامل 12 هي 1 و2 و3 و4 و6 و12.",()=>lines(["Factors of 12:",H("1, 2, 3, 4, 6, 12")])],
 ["The greatest common factor (GCF) is the biggest factor two numbers share. GCF of 12 and 18 is 6.","العامل المشترك الأكبر هو أكبر عامل يشترك فيه عددان. للعددين 12 و18 هو 6.",()=>lines(["12: 1, 2, 3, 4, 6, 12","18: 1, 2, 3, 6, 9, 18","GCF(12, 18) = "+H(6)])]],
 q:["Which number is NOT a factor of 10?","أيّ عدد ليس عاملاً للعدد 10؟",["2","5","4"],2]},
{ic:"⭐",t:["Prime and composite","الأعداد الأولية والمركبة"],sc:[
 ["A prime number has exactly 2 factors: 1 and itself. 7 has only 1 and 7.","العدد الأولي له عاملان فقط: 1 والعدد نفسه. العدد 7 عاملاه 1 و7.",()=>lines(["7 = 1 × 7","Factors: 1, 7","7 is "+H("prime")])],
 ["A composite number has more than 2 factors. 12 has 1, 2, 3, 4, 6, 12.","العدد المركب له أكثر من عاملين. العدد 12 له 1 و2 و3 و4 و6 و12.",()=>lines(["12: 1, 2, 3, 4, 6, 12","6 factors","12 is "+H("composite")])],
 ["The yellow numbers up to 30 are prime: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.","الأعداد الصفراء حتى 30 أولية: 2 و3 و5 و7 و11 و13 و17 و19 و23 و29.",()=>grid(30,10,[isP])]],
 q:["Which number is prime?","أيّ عدد أولي؟",["9","11","15"],1]}
];
D[7]=[
{ic:"🟰",t:["Equivalent fractions","الكسور المتكافئة"],sc:[
 ["1/2 of the circle is coloured.","نصف الدائرة ملون.",()=>fr(1,2)],
 ["Cut into 4 parts: 2/4 is the same amount. 1/2 = 2/4.","قسّمناها إلى 4 أجزاء: 2/4 هي الكمية نفسها. 1/2 = 2/4.",()=>fr(2,4)],
 ["Cut into 8 parts: 4/8 is the same again.","قسّمناها إلى 8 أجزاء: 4/8 هي الكمية نفسها.",()=>fr(4,8)],
 ["Multiply the top and the bottom by the same number to make an equivalent fraction.","اضرب البسط والمقام في العدد نفسه لتحصل على كسر مكافئ.",()=>lines(["1/2 = (1×2)/(2×2) = "+H("2/4"),"1/2 = (1×4)/(2×4) = "+H("4/8")])]],
 q:["1/3 = ?/6","1/3 = ؟/6",["1","2","3"],1]},
{ic:"🔹",t:["Decimals","الأعداد العشرية"],sc:[
 ["A decimal shows parts of a whole. 0.3 means 3 tenths.","العدد العشري يعبّر عن أجزاء من الكل. 0.3 تعني 3 أعشار.",()=>tenths(3)],
 ["0.5 is 5 tenths, which is the same as one half.","0.5 تعني 5 أعشار وهي تساوي النصف.",()=>tenths(5)],
 ["Place value: in 3.45 the 3 is ones, the 4 is tenths and the 5 is hundredths.","القيمة المكانية: في 3.45 الرقم 3 آحاد و4 أعشار و5 أجزاء من مئة.",()=>lines(["3 . 4 5","ones . tenths hundredths",H("3 + 0.4 + 0.05 = 3.45")])]],
 q:["0.7 is how many tenths?","0.7 تساوي كم عُشراً؟",["3","7","70"],1]},
{ic:"📐",t:["Area and perimeter","المساحة والمحيط"],sc:[
 ["Area is the space inside a shape. Count the squares: 4 across and 3 down.","المساحة هي الحيّز داخل الشكل. عُدّ المربعات: 4 أفقياً و3 عمودياً.",()=>rectgrid(4,3)],
 ["Area = length × width = 4 × 3 = 12 square units.","المساحة = الطول × العرض = 4 × 3 = 12 وحدة مربعة.",()=>lines(["Area = length × width","= 4 × 3","= "+H("12 square units")])],
 ["Perimeter is the distance around the shape: 4 + 3 + 4 + 3 = 14.","المحيط هو المسافة حول الشكل: 4 + 3 + 4 + 3 = 14.",()=>lines(["Perimeter = 4 + 3 + 4 + 3","= "+H(14)])]],
 q:["What is the area of a 5 by 2 rectangle?","ما مساحة مستطيل أبعاده 5 و2؟",["7","10","14"],1]}
];
D[8]=[
{ic:"🍎",t:["Ratios","النِّسَب"],sc:[
 ["A ratio compares two amounts. 2 apples to 3 bananas is the ratio 2 : 3.","النسبة تقارن بين كميتين. 2 تفاح إلى 3 موز هي النسبة 2 : 3.",()=>row(objs(2,"🍎",0))+row(objs(3,"🍌",2))+big("2 : 3",6)],
 ["Multiply both parts by the same number to get an equal ratio: 2 : 3 = 4 : 6.","اضرب الطرفين في العدد نفسه لنحصل على نسبة مكافئة: 2 : 3 = 4 : 6.",()=>row(objs(4,"🍎",0))+row(objs(6,"🍌",4))+big("4 : 6",11)],
 ["Simplify by dividing both parts by their GCF: 10 : 15 = 2 : 3.","نبسّط بقسمة الطرفين على العامل المشترك الأكبر: 10 : 15 = 2 : 3.",()=>lines(["10 : 15","÷ 5 ÷ 5","= "+H("2 : 3")])]],
 q:["Simplify the ratio 4 : 6.","بسّط النسبة 4 : 6.",["2 : 3","4 : 6","3 : 2"],0]},
{ic:"💯",t:["Percent","النسبة المئوية"],sc:[
 ["Percent means out of 100. 25 squares out of 100 is 25%.","النسبة المئوية تعني من كل 100. 25 مربعاً من 100 هي 25%.",()=>pct(25)],
 ["50% is half of everything.","50% هي نصف الكل.",()=>pct(50)],
 ["25% = 25/100 = 1/4. To find 20% of 50: 20/100 × 50 = 10.","25% = 25/100 = 1/4. لإيجاد 20% من 50: 20/100 × 50 = 10.",()=>lines(["25% = 1/4","20% of 50","= 20/100 × 50 = "+H(10)])]],
 q:["What is 50% of 80?","كم تساوي 50% من 80؟",["20","40","50"],1]},
{ic:"🌡️",t:["Negative numbers","الأعداد السالبة"],sc:[
 ["Numbers to the left of zero are negative. They are smaller than zero.","الأعداد على يسار الصفر سالبة، وهي أصغر من الصفر.",()=>numline(-5,5,[],[-3,0,3])],
 ["Start at 2 and subtract 5. We jump 5 steps left and land on −3.","ابدأ من 2 واطرح 5. نقفز 5 خطوات لليسار ونصل إلى −3.",()=>numline(-5,5,[[2,-3]],[2,-3])],
 ["The further left a number is, the smaller it is: −4 &lt; −1.","كلما كان العدد أبعد نحو اليسار كان أصغر: −4 &lt; −1.",()=>numline(-5,5,[],[-4,-1])]],
 q:["Which number is smaller?","أيّ العددين أصغر؟",["−4","−1"],0]}
];
D[9]=[
{ic:"⚖️",t:["Solving equations","حل المعادلات"],sc:[
 ["An equation is a balance. Whatever you do to one side, do to the other. Solve x + 5 = 12.","المعادلة كالميزان. ما تفعله في طرف افعله في الطرف الآخر. لنحل x + 5 = 12.",()=>lines(["x + 5 = 12","x + 5 − 5 = 12 − 5","x = "+H(7)])],
 ["For 3x = 15, divide both sides by 3.","في 3x = 15 نقسم الطرفين على 3.",()=>lines(["3x = 15","3x ÷ 3 = 15 ÷ 3","x = "+H(5)])],
 ["Two steps: 2x + 3 = 11. Subtract 3, then divide by 2.","خطوتان: 2x + 3 = 11. نطرح 3 ثم نقسم على 2.",()=>lines(["2x + 3 = 11","2x = 8","x = "+H(4)])]],
 q:["x − 4 = 9. What is x?","x − 4 = 9. ما قيمة x؟",["5","13","36"],1]},
{ic:"🛒",t:["Rates and proportions","المعدلات والتناسب"],sc:[
 ["A unit rate tells the price of one. 3 pens cost 6 dirhams, so 1 pen costs 6 ÷ 3 = 2.","المعدل الوحدوي هو سعر الواحدة. 3 أقلام بـ 6 دراهم إذن القلم بـ 6 ÷ 3 = 2.",()=>lines(["3 pens = 6 AED","1 pen = 6 ÷ 3 = "+H("2 AED"),"5 pens = 5 × 2 = "+H("10 AED")])],
 ["A proportion says two ratios are equal. Cross multiply: a/b = c/d means a × d = b × c.","التناسب يعني أن نسبتين متساويتان. اضرب تبادلياً: a/b = c/d تعني a × d = b × c.",()=>lines(["2/5 = x/20","2 × 20 = 5 × x","40 = 5x","x = "+H(8)])]],
 q:["4 books cost 20 dirhams. How much do 7 books cost?","4 كتب بـ 20 درهماً. كم تكلفة 7 كتب؟",["28","35","40"],1]},
{ic:"⭕",t:["Circles","الدائرة"],sc:[
 ["The radius r goes from the centre to the edge. The diameter d goes across: d = 2r.","نصف القطر r من المركز إلى الحافة. والقطر d يعبر الدائرة: d = 2r.",()=>circ()],
 ["Circumference is the distance around: C = 2πr. Area is the space inside: A = πr².","المحيط هو المسافة حول الدائرة: C = 2πr والمساحة داخلها: A = πr².",()=>lines(["C = 2πr","A = πr²","π ≈ 3.14"])],
 ["Example with r = 3: C = 2 × π × 3 ≈ 18.85 and A = π × 9 ≈ 28.27.","مثال r = 3: المحيط ≈ 18.85 والمساحة ≈ 28.27.",()=>lines(["r = 3","C = 6π ≈ "+H("18.85"),"A = 9π ≈ "+H("28.27")])]],
 q:["The diameter is 10. What is the radius?","القطر 10. كم نصف القطر؟",["5","10","20"],0]}
];
D[10]=[
{ic:"📈",t:["Linear graphs","الرسم الخطي"],sc:[
 ["For y = 2x + 1, pick x and find y. x = 0 gives 1, x = 1 gives 3, x = 2 gives 5.","في y = 2x + 1 اختر x واحسب y. عندما x = 0 تكون y = 1، وx = 1 تعطي 3، وx = 2 تعطي 5.",()=>lines(["x = 0 → y = 1","x = 1 → y = 3","x = 2 → y = 5"])],
 ["Plot the points (0,1), (1,3) and (2,5), then draw a straight line through them.","ارسم النقاط (0,1) و(1,3) و(2,5) ثم مرّر خطاً مستقيماً بينها.",()=>coord(5,{pts:[[0,1],[1,3],[2,5]],lines:[[2,1]]})],
 ["In y = mx + c, m is the slope (rise over run) and c is where the line crosses the y-axis.","في y = mx + c العدد m هو الميل (الارتفاع على المسافة الأفقية) وc نقطة التقاء الخط بمحور y.",()=>lines(["y = "+H("2")+"x + "+H("1"),"slope m = 2","y-intercept c = 1"])]],
 q:["What is the slope of y = 3x − 2?","ما ميل المستقيم y = 3x − 2؟",["3","−2","2"],0]},
{ic:"📏",t:["Pythagoras' theorem","نظرية فيثاغورس"],sc:[
 ["In a right triangle, the longest side is the hypotenuse.","في المثلث القائم أطول ضلع هو الوتر.",()=>tri("a = 4","b = 3","c = ?",false)],
 ["Pythagoras: a² + b² = c². For 3 and 4: 9 + 16 = 25.","فيثاغورس: a² + b² = c². للضلعين 3 و4: 9 + 16 = 25.",()=>lines(["3² + 4² = c²","9 + 16 = 25","c = √25 = "+H(5)])],
 ["Use it to find a missing side: legs 6 and 8 give 36 + 64 = 100, so c = 10.","نستخدمها لإيجاد ضلع مجهول: الضلعان 6 و8 يعطيان 36 + 64 = 100 إذن c = 10.",()=>lines(["6² + 8² = 36 + 64","= 100","c = "+H(10)])]],
 q:["The legs are 6 and 8. What is the hypotenuse?","الضلعان القائمان 6 و8. كم الوتر؟",["10","12","14"],0]},
{ic:"🚀",t:["Exponents","الأسس"],sc:[
 ["An exponent tells how many times to multiply: 2³ = 2 × 2 × 2 = 8.","الأس يخبرنا كم مرة نضرب العدد في نفسه: 2³ = 2 × 2 × 2 = 8.",()=>lines(["2³","= 2 × 2 × 2","= "+H(8)])],
 ["Same base? Add the exponents: 2³ × 2⁴ = 2⁷ = 128.","الأساس نفسه؟ اجمع الأسس: 2³ × 2⁴ = 2⁷ = 128.",()=>lines(["aᵐ × aⁿ = aᵐ⁺ⁿ","2³ × 2⁴ = 2⁷ = "+H(128)])],
 ["Scientific notation writes big numbers short: 3,000,000 = 3 × 10⁶.","الصيغة العلمية تكتب الأعداد الكبيرة باختصار: 3,000,000 = 3 × 10⁶.",()=>lines(["3,000,000","= 3 × 1,000,000","= "+H("3 × 10⁶")])]],
 q:["2⁵ = ?","2⁵ = ؟",["10","25","32"],2]}
];
D[11]=[
{ic:"🧮",t:["Factoring quadratics","تحليل المعادلات التربيعية"],sc:[
 ["To factor x² + 5x + 6, find two numbers that multiply to 6 and add to 5.","لتحليل x² + 5x + 6 ابحث عن عددين حاصل ضربهما 6 ومجموعهما 5.",()=>lines(["x² + 5x + 6","multiply to 6, add to 5","2 × 3 = 6 and 2 + 3 = 5"])],
 ["The numbers are 2 and 3, so x² + 5x + 6 = (x + 2)(x + 3).","العددان 2 و3 إذن x² + 5x + 6 = (x + 2)(x + 3).",()=>lines(["x² + 5x + 6","= "+H("(x + 2)(x + 3)")])],
 ["Check by expanding: x² + 3x + 2x + 6 = x² + 5x + 6 ✓","نتحقق بالفك: x² + 3x + 2x + 6 = x² + 5x + 6 ✓",()=>lines(["(x + 2)(x + 3)","= x² + 3x + 2x + 6","= x² + 5x + 6 ✓"])]],
 q:["Factor x² + 7x + 12.","حلّل x² + 7x + 12.",["(x + 3)(x + 4)","(x + 2)(x + 6)","(x + 1)(x + 12)"],0]},
{ic:"⛰️",t:["Slope of a line","ميل المستقيم"],sc:[
 ["Slope measures steepness: rise (up) divided by run (across).","الميل يقيس الانحدار: الارتفاع مقسوماً على المسافة الأفقية.",()=>coord(10,{pts:[[1,2],[4,8]],lines:[[2,0]]})],
 ["Formula: m = (y₂ − y₁) ÷ (x₂ − x₁). For (1, 2) and (4, 8): m = 6 ÷ 3 = 2.","القانون: m = (y₂ − y₁) ÷ (x₂ − x₁). للنقطتين (1,2) و(4,8): m = 6 ÷ 3 = 2.",()=>lines(["m = (8 − 2) ÷ (4 − 1)","= 6 ÷ 3","= "+H(2)])]],
 q:["What is the slope through (0, 1) and (2, 5)?","ما ميل المستقيم المار بالنقطتين (0,1) و(2,5)؟",["2","4","1/2"],0]},
{ic:"🔀",t:["Systems of equations","جملة معادلتين"],sc:[
 ["Two equations, two unknowns: x + y = 10 and x − y = 2.","معادلتان ومجهولان: x + y = 10 و x − y = 2.",()=>lines(["x + y = 10","x − y = 2"])],
 ["Add them: the y's cancel. 2x = 12, so x = 6. Then y = 4.","اجمعهما فيختفي y. 2x = 12 إذن x = 6، ثم y = 4.",()=>lines(["2x = 12","x = "+H(6),"y = 10 − 6 = "+H(4)])],
 ["On the graph the solution is where the two lines cross: (6, 4).","على الرسم الحل هو نقطة تقاطع المستقيمين: (6, 4).",()=>coord(10,{lines:[[-1,10,"#ffd23f"],[1,-2,"#4cc9f0"]],pts:[[6,4]]})]],
 q:["x + y = 7 and x − y = 1. What is x?","x + y = 7 و x − y = 1. ما قيمة x؟",["3","4","6"],1]}
];
D[12]=[
{ic:"📐",t:["Trigonometry","علم المثلثات"],sc:[
 ["In a right triangle, label the sides from the angle θ: opposite, adjacent and the hypotenuse.","في المثلث القائم سمِّ الأضلاع من الزاوية θ: المقابل والمجاور والوتر.",()=>tri("adjacent","opposite","hypotenuse",true)],
 ["Remember SOH CAH TOA: sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent.","تذكّر SOH CAH TOA: sin = المقابل ÷ الوتر، cos = المجاور ÷ الوتر، tan = المقابل ÷ المجاور.",()=>lines(["SOH: sin θ = O ÷ H","CAH: cos θ = A ÷ H","TOA: tan θ = O ÷ A"])],
 ["Example: opposite 3, hypotenuse 5. sin θ = 3/5 = 0.6.","مثال: المقابل 3 والوتر 5. sin θ = 3/5 = 0.6.",()=>tri("4","3","5",true)+lines(["sin θ = 3 ÷ 5 = "+H("0.6")])]],
 q:["cos θ equals...","تساوي cos θ...",[["opposite ÷ hypotenuse","المقابل ÷ الوتر"],["adjacent ÷ hypotenuse","المجاور ÷ الوتر"],["opposite ÷ adjacent","المقابل ÷ المجاور"]],1]},
{ic:"🧪",t:["The quadratic formula","قانون المعادلة التربيعية"],sc:[
 ["For ax² + bx + c = 0, the solutions are x = (−b ± √(b² − 4ac)) ÷ 2a.","للمعادلة ax² + bx + c = 0 الحلول هي x = (−b ± √(b² − 4ac)) ÷ 2a.",()=>lines(["ax² + bx + c = 0","x = (−b ± √(b² − 4ac)) ÷ 2a"])],
 ["Example x² − 5x + 6 = 0 with a = 1, b = −5, c = 6. The discriminant is 25 − 24 = 1.","مثال x² − 5x + 6 = 0 حيث a = 1 وb = −5 وc = 6. المميّز = 25 − 24 = 1.",()=>lines(["a = 1, b = −5, c = 6","b² − 4ac = 25 − 24 = 1"])],
 ["Then x = (5 ± 1) ÷ 2, so x = 3 or x = 2.","إذن x = (5 ± 1) ÷ 2 أي x = 3 أو x = 2.",()=>lines(["x = (5 ± 1) ÷ 2","x = "+H(3)+" or x = "+H(2)])]],
 q:["What is the discriminant of x² − 4x + 4?","ما مميّز x² − 4x + 4؟",["0","8","16"],0]},
{ic:"🎲",t:["Probability","الاحتمال"],sc:[
 ["Probability = favourable outcomes ÷ all outcomes. A bag has 3 red and 2 blue balls: P(red) = 3/5.","الاحتمال = النتائج المرغوبة ÷ كل النتائج. كيس فيه 3 كرات حمراء و2 زرقاء: احتمال الأحمر = 3/5.",()=>row(objs(3,"🔴",0))+row(objs(2,"🔵",3))+big("P(🔴) = 3/5",6)],
 ["A coin: P(heads) = 1/2. Two heads in a row: 1/2 × 1/2 = 1/4.","قطعة نقود: احتمال الصورة = 1/2. صورتان متتاليتان: 1/2 × 1/2 = 1/4.",()=>lines(["P(H) = 1/2","P(H and H) = 1/2 × 1/2","= "+H("1/4")])],
 ["For independent events, multiply the probabilities.","للحوادث المستقلة نضرب الاحتمالات.",()=>lines(["P(A and B)","= P(A) × P(B)"])]],
 q:["Roll a die. What is P(even number)?","ألقِ حجر النرد. ما احتمال ظهور عدد زوجي؟",["1/6","1/2","2/3"],1]}
];
const sq=x=>x*x;
D[13]=[
{ic:"🔀",t:["Function graphs","منحنيات الدوال"],sc:[
 ["The graph of y = x² is a U-shaped curve called a parabola.","منحنى y = x² على شكل حرف U ويسمى قطعاً مكافئاً.",()=>coord(5,{fns:[[sq,"#ffd23f"]]})],
 ["Adding 3, y = x² + 3, moves the graph up by 3.","إضافة 3 في y = x² + 3 ترفع المنحنى 3 وحدات.",()=>coord(6,{fns:[[sq,"#ffffff66"],[x=>x*x+3,"#ffd23f"]]})],
 ["y = (x − 2)² moves the graph right by 2.","y = (x − 2)² تنقل المنحنى وحدتين إلى اليمين.",()=>coord(6,{fns:[[sq,"#ffffff66"],[x=>(x-2)*(x-2),"#4cc9f0"]]})]],
 q:["How does y = x² + 3 move the graph of y = x²?","كيف تنقل y = x² + 3 منحنى y = x²؟",[["Up 3","لأعلى 3"],["Down 3","لأسفل 3"],["Right 3","لليمين 3"]],0]},
{ic:"🔑",t:["Logarithms","اللوغاريتمات"],sc:[
 ["A logarithm asks: what power gives this number? Since 2³ = 8, log₂ 8 = 3.","اللوغاريتم يسأل: أي أُس يعطي هذا العدد؟ بما أن 2³ = 8 فإن log₂ 8 = 3.",()=>lines(["2³ = 8","⇔","log₂ 8 = "+H(3)])],
 ["Another one: 10³ = 1000, so log₁₀ 1000 = 3.","مثال آخر: 10³ = 1000 إذن log₁₀ 1000 = 3.",()=>lines(["10³ = 1000","log₁₀ 1000 = "+H(3)])],
 ["Log rule: log(a × b) = log a + log b. Example: log₂ 32 = log₂ 4 + log₂ 8 = 2 + 3 = 5.","قاعدة: log(a × b) = log a + log b. مثال: log₂ 32 = log₂ 4 + log₂ 8 = 2 + 3 = 5.",()=>lines(["log₂(4 × 8)","= log₂ 4 + log₂ 8","= 2 + 3 = "+H(5)])]],
 q:["log₂ 16 = ?","log₂ 16 = ؟",["3","4","8"],1]},
{ic:"🪜",t:["Sequences and series","المتتاليات والمتسلسلات"],sc:[
 ["An arithmetic sequence adds the same number each time: 2, 5, 8, 11... The difference is d = 3.","المتتالية الحسابية تضيف العدد نفسه كل مرة: 2 و5 و8 و11... الفرق d = 3.",()=>lines(["2, 5, 8, 11, ...","+3  +3  +3","d = "+H(3)])],
 ["Formula: aₙ = a₁ + (n − 1)d. The 10th term is 2 + 9 × 3 = 29.","القانون: aₙ = a₁ + (n − 1)d. الحد العاشر = 2 + 9 × 3 = 29.",()=>lines(["a₁₀ = 2 + (10 − 1) × 3","= 2 + 27","= "+H(29)])],
 ["A geometric sequence multiplies each time: 3, 6, 12, 24... The ratio is r = 2.","المتتالية الهندسية تضرب كل مرة: 3 و6 و12 و24... النسبة r = 2.",()=>lines(["3, 6, 12, 24, ...","×2  ×2  ×2","r = "+H(2)])]],
 q:["What comes next? 5, 10, 20, 40, ...","ما العدد التالي؟ 5، 10، 20، 40، ...",["60","80","50"],1]}
];
D[14]=[
{ic:"📉",t:["Derivatives","المشتقات"],sc:[
 ["The derivative is the slope of a curve at a point. At x = 1 the curve y = x² has the tangent line y = 2x − 1.","المشتقة هي ميل المنحنى عند نقطة. عند x = 1 يكون مماس y = x² هو y = 2x − 1.",()=>coord(3,{fns:[[sq,"#ffd23f"]],lines:[[2,-1,"#4cc9f0"]],pts:[[1,1]]})],
 ["Power rule: the derivative of xⁿ is n·xⁿ⁻¹. So x³ becomes 3x².","قاعدة القوة: مشتقة xⁿ هي n·xⁿ⁻¹. إذن x³ تصبح 3x².",()=>lines(["d/dx ( xⁿ ) = n·xⁿ⁻¹","d/dx ( x³ ) = "+H("3x²")])],
 ["Differentiate each term: 3x² + 5x gives 6x + 5.","نشتق كل حد: 3x² + 5x تعطي 6x + 5.",()=>lines(["f(x) = 3x² + 5x","f′(x) = 3·2x + 5","= "+H("6x + 5")])]],
 q:["What is the derivative of x⁴?","ما مشتقة x⁴؟",["4x³","x³","4x"],0]},
{ic:"📊",t:["Integrals","التكامل"],sc:[
 ["An integral gives the area under a curve. Here is the area under y = x² from 0 to 3.","التكامل يعطي المساحة تحت المنحنى. هنا المساحة تحت y = x² من 0 إلى 3.",()=>coord(4,{fns:[[sq,"#ffd23f"]],fill:[sq,0,3]})],
 ["Integration reverses differentiation: ∫xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C.","التكامل عكس الاشتقاق: ∫xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C.",()=>lines(["∫ xⁿ dx = xⁿ⁺¹ ÷ (n+1) + C","∫ 2x dx = "+H("x² + C")])],
 ["The area from 0 to 3: [x³ ÷ 3] = 27 ÷ 3 − 0 = 9.","المساحة من 0 إلى 3: [x³ ÷ 3] = 27 ÷ 3 − 0 = 9.",()=>lines(["∫₀³ x² dx = [x³ ÷ 3]₀³","= 27 ÷ 3 − 0","= "+H(9)])]],
 q:["∫ 3x² dx = ?","∫ 3x² dx = ؟",["x³ + C","6x + C","3x³ + C"],0]},
{ic:"🎯",t:["Permutations and combinations","التباديل والتوافيق"],sc:[
 ["Order matters? Arrange 3 books on a shelf: 3 × 2 × 1 = 6 ways. That is 3! (3 factorial).","هل الترتيب مهم؟ رتّب 3 كتب على رف: 3 × 2 × 1 = 6 طرق. وهذا هو 3! (مضروب 3).",()=>lines(["3! = 3 × 2 × 1","= "+H(6)+" ways"])],
 ["Permutations (order matters): P(n, r) = n! ÷ (n − r)!. Combinations (order does not matter): C(n, r) = n! ÷ (r! (n − r)!).","التباديل (الترتيب مهم): P(n, r) = n! ÷ (n − r)! والتوافيق (الترتيب غير مهم): C(n, r) = n! ÷ (r! (n − r)!).",()=>lines(["P(n, r) = n! ÷ (n − r)!","C(n, r) = n! ÷ (r! (n − r)!)"])],
 ["Choose 2 friends from 5: C(5, 2) = 120 ÷ (2 × 6) = 10.","اختر صديقين من 5: C(5, 2) = 120 ÷ (2 × 6) = 10.",()=>lines(["C(5, 2) = 5! ÷ (2! × 3!)","= 120 ÷ 12","= "+H(10)])]],
 q:["C(4, 2) = ?","C(4, 2) = ؟",["4","6","12"],1]}
];
})();
