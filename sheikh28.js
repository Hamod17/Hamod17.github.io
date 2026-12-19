/* WORLD OF EDUCATION - Sheikh voice: Quran verses in Arabic and in How to pray are played in the voice of Sheikh Mishary Alafasy (recitation), not the computer voice. */
(function(){"use strict";try{
if(window.__sheikh)return;window.__sheikh=1;
var IDS=[1,2,3,4,5,6,7,6222,6223,6224,6225,6226,6227,6228,6229,6230,6231,6232,6233,6234,6235,6236,6205,6206,6207,6177,6178,6179,6214,6215,6216,6208,6209,6210,6211,6212,6213,6189,6190,6191,6192,6193,6194,6195,6196,6197,6198,6199,6200,6201,6202,6203,6204,6095,6096,6082,6083,6084,208,301,2373,2374,2375,2376,1790,262];
var RB="https://cdn.islamic.network/quran/audio/128/ar.alafasy/";
var nz=function(s){return String(s).replace(/[ً-ٰٟۖ-ۭـ]/g,"").replace(/ٱ/g,"ا").replace(/\s+/g,"")};
var MAP=null;
function map(){if(MAP)return MAP;MAP={};try{var Q=window.EDU&&EDU.arabic&&EDU.arabic.Q||[];Q.forEach(function(x,i){if(IDS[i])MAP[nz(x[0])]=IDS[i]})}catch(e){}return MAP}
var au=null;
function halt(){try{if(au){au.onended=au.onerror=null;au.pause();au=null}}catch(e){}}
var os=window.araSayS,ostop=window.araSayStop;
window.araSayS=function(t){
  var args=arguments,id=map()[nz(t)];
  if(!id)return os&&os.apply(this,args);
  halt();try{ostop&&ostop()}catch(e){}
  var a=new Audio(RB+id+".mp3");au=a;
  a.onerror=function(){if(au===a){au=null;try{os&&os.apply(null,args)}catch(e){}}};
  var p=a.play();if(p&&p.catch)p.catch(function(){if(au===a){au=null;try{os&&os.apply(null,args)}catch(e){}}});
};
window.araSayStop=function(){halt();return ostop&&ostop.apply(this,arguments)};
}catch(err){console.error("sheikh28 failed",err)}})();
