/* WORLD OF EDUCATION - Short vowels "Try it": all 28 letters with fatha, kasra and damma. */
(function(){"use strict";
if(window.__arV30)return;window.__arV30=1;
var orig=window.araVowels;if(typeof orig!=="function")return;
window.araVowels=function(){
  orig.apply(this,arguments);
  try{
    var A=window.EDU&&window.EDU.arabic;if(!A||!A.L)return;
    var g=document.querySelector(".ar-grid");if(!g)return;
    var V=[["َ","a"],["ِ","i"],["ُ","u"]],h="";
    A.L.forEach(function(l){
      var s=String(l[3]||"").split(/[ \/(]/)[0];
      V.forEach(function(w){
        var t=l[0]+w[0];
        h+='<button class="ar-lt" style="font-size:1.8rem" onclick="araSayS(\''+t+'\')">'+t+'<br><small style="font-size:.9rem;font-family:inherit">'+s+w[1]+'</small></button>';
      });
    });
    g.innerHTML=h;
  }catch(e){}
};
})();
