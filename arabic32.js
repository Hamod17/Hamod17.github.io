/* WORLD OF EDUCATION - Reading coach microphone fix for Android phones: waits for the microphone permission, listens at least 5 seconds, shows the real error, never gets stuck. */
(function(){"use strict";try{
var R=window.SpeechRecognition||window.webkitSpeechRecognition;
if(window.__ar32||!R||typeof window.araMic!=="function")return;window.__ar32=1;
var orig=window.araMic;
function note(h){var p=document.getElementById("armsg");if(p)p.innerHTML=h}
function Wrap(){
  var r=new R(),self=this,t0=0,ended=false,fs=null,cb={};
  ["lang","continuous","interimResults","maxAlternatives"].forEach(function(k){Object.defineProperty(self,k,{get:function(){return r[k]},set:function(v){try{r[k]=v}catch(e){}}})});
  ["onresult","onerror","onend"].forEach(function(k){Object.defineProperty(self,k,{get:function(){return cb[k]},set:function(v){cb[k]=v}})});
  r.onstart=function(){t0=Date.now()};
  r.onresult=function(e){if(cb.onresult)cb.onresult(e)};
  r.onerror=function(e){
    var c=e&&e.error,L=(typeof LANG!=="undefined"&&LANG==="ar");
    if(c==="network")note("⚠ "+(L?"المتصفح يحتاج إنترنت لسماعك.":"Chrome needs the internet to hear you. Check your connection."));
    else if(c==="language-not-supported")note("⚠ "+(L?"اللغة العربية غير مثبتة في التعرف على الصوت.":"This phone has no Arabic voice recognition. In Android Settings add Arabic to Google voice typing."));
    else if(c==="audio-capture")note("⚠ "+(L?"لا أجد الميكروفون.":"I cannot find the microphone."));
    else if(c&&c!=="aborted"&&c!=="no-speech"&&c!=="not-allowed")note("⚠ "+c);
    if(cb.onerror)cb.onerror(e)};
  r.onend=function(){if(ended)return;ended=true;clearTimeout(fs);if(cb.onend)cb.onend()};
  self.start=function(){r.start();fs=setTimeout(function(){try{r.abort()}catch(e){}if(!ended){ended=true;if(cb.onend)cb.onend()}},25000)};
  self.stop=function(){var p0=Date.now();(function tryStop(){
    if(!t0){if(Date.now()-p0<15000)return setTimeout(tryStop,400)}
    else if(Date.now()-t0<5000)return setTimeout(tryStop,300);
    try{r.stop()}catch(e){}})()};
  self.abort=function(){try{r.abort()}catch(e){}};
}
window.araMic=function(a){
  if(typeof a!=="number")return orig.apply(this,arguments);
  var s=window.SpeechRecognition,w=window.webkitSpeechRecognition;
  window.SpeechRecognition=window.webkitSpeechRecognition=Wrap;
  try{return orig.apply(this,arguments)}finally{window.SpeechRecognition=s;window.webkitSpeechRecognition=w}};
}catch(err){console.error("arabic32 failed",err)}})();
