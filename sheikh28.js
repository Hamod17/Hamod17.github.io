/* WORLD OF EDUCATION - Sheikh voice: Quran verses (Arabic verses, How to pray, and the surah pages) are played in the recitation voice of Sheikh Yasser Al-Dosari, not the computer voice. If a recording cannot load, the old Alafasy recording plays instead. */
(function(){"use strict";try{
if(window.__sheikh)return;window.__sheikh=1;
var IDS=[1,2,3,4,5,6,7,6222,6223,6224,6225,6226,6227,6228,6229,6230,6231,6232,6233,6234,6235,6236,6205,6206,6207,6177,6178,6179,6214,6215,6216,6208,6209,6210,6211,6212,6213,6189,6190,6191,6192,6193,6194,6195,6196,6197,6198,6199,6200,6201,6202,6203,6204,6095,6096,6082,6083,6084,208,301,2373,2374,2375,2376,1790,262];
var RB="https://cdn.islamic.network/quran/audio/128/ar.alafasy/";
var nz=function(s){return String(s).replace(/[ً-ٰٟۖ-ۭـ]/g,"").replace(/ٱ/g,"ا").replace(/\s+/g,"")};
var MAP=null;
function map(){if(MAP)return MAP;MAP={};try{var Q=window.EDU&&EDU.arabic&&EDU.arabic.Q||[];Q.forEach(function(x,i){if(IDS[i])MAP[nz(x[0])]=IDS[i]})}catch(e){}return MAP}
var CNT=[7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
var YB="https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/";
function yurl(g){var s=0;while(s<114&&g>CNT[s]){g-=CNT[s];s++}if(s>=114)return null;var p=function(n){return("00"+n).slice(-3)};return YB+p(s+1)+p(g)+".mp3"}
var NA=window.Audio;
if(NA)window.Audio=function(u){
  var m=/ar\.alafasy\/(\d+)\.mp3/.exec(String(u||"")),y=m&&yurl(+m[1]);
  if(!y)return u===undefined?new NA():new NA(u);
  var a=new NA(y),tried=false;
  a.addEventListener("error",function(){if(tried)return;tried=true;try{a.src=u;var p=a.play();if(p&&p.catch)p.catch(function(){})}catch(e){}});
  return a};
if(NA)window.Audio.prototype=NA.prototype;
var au=null;
function halt(){try{if(au){au.onended=au.onerror=null;au.pause();au=null}}catch(e){}}
var os=window.araSayS,ostop=window.araSayStop;
function play(id,fb){
  halt();try{ostop&&ostop()}catch(e){}
  var a=new Audio(RB+id+".mp3");au=a;
  var p=a.play();if(p&&p.catch)p.catch(function(){if(au===a){au=null;try{fb&&fb()}catch(e){}}});
}
window.araSayS=function(t){
  var args=arguments,id=map()[nz(t)];
  if(!id)return os&&os.apply(this,args);
  play(id,function(){os&&os.apply(null,args)});
};
var osw=window.araSayWord;
window.araSayWord=function(i,r){
  var args=arguments,w=null,id=0;
  try{w=EDU.arabic.W[i];id=w&&map()[nz(w[0])]}catch(e){}
  if(!id)return osw&&osw.apply(this,args);
  play(id,function(){osw&&osw.apply(null,args)});
};
window.araSayStop=function(){halt();return ostop&&ostop.apply(this,arguments)};
}catch(err){console.error("sheikh28 failed",err)}})();
