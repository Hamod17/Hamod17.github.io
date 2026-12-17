(function(){"use strict";
try{
const w=WORLDS.find(x=>x.id===15),g=GEN[15];
w.steps[0].n={en:"Golden multiply + add",ar:"الضرب والجمع الذهبي"};
w.steps[0].tip={en:"Multiply: 47 × 36 = 47 × 30 + 47 × 6. Add: line up the digits.",ar:"الضرب: 47 × 36 = 47 × 30 + 47 × 6. الجمع: رتّب الخانات."};
w.steps[1].n={en:"Golden divide + subtract",ar:"القسمة والطرح الذهبي"};
w.steps[1].tip={en:"Divide: check by multiplying back. Subtract: check by adding back.",ar:"القسمة: تحقق بالضرب. الطرح: تحقق بالجمع."};
const m0=g[0],m1=g[1];
g[0]=r=>{if(r()<.5)return m0(r);const a=ri(r,1234,9876),b=ri(r,1234,9876);return[E(`${a} + ${b} = ?`),a+b]};
g[1]=r=>{if(r()<.5)return m1(r);const a=ri(r,5000,9999),b=ri(r,1234,4999);return[E(`${a} − ${b} = ?`),a-b]};
}catch(e){}
})();
