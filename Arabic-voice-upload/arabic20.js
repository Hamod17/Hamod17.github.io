/* WORLD OF EDUCATION - built-in Arabic voice (offline eSpeak NG, GPL-3.0). Used only when the device has no Arabic voice of its own.
   It replaces the blocked online voice: arabic18.js asks for an Audio element, and this file answers with the built-in voice. */
(function(){"use strict";
try{
var NA=window.Audio;if(!NA||window.__arBuiltin)return;window.__arBuiltin=1;
try{Object.defineProperty(navigator,"onLine",{get:function(){return true},configurable:true})}catch(e){}
var eng=null,loading=null,ctx=null;
function loadJS(src){return new Promise(function(ok,no){var s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=function(){no(new Error(src))};document.head.appendChild(s)})}
function getEngine(){
  if(eng)return Promise.resolve(eng);if(loading)return loading;
  loading=(async function(){
    await loadJS("espeak-ar.js");await loadJS("espeak-ar-data.js");
    var b=atob(window.__arVoiceB64),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);window.__arVoiceB64=null;
    var m=await window.__espeakFactory({getPreloadedPackage:function(){return u.buffer}});
    var w=new m.eSpeakNGWorker();w.set_voice("ar","",0,0,0);eng=w;return w})()
  .catch(function(e){loading=null;throw e});
  return loading}
function synth(text,slow){
  eng.set_rate(slow?95:150);var parts=[],n=0;
  eng.synthesize(text,function(s){if(s&&s.length){var c=Int16Array.from(s);parts.push(c);n+=c.length}return 0});
  var f=new Float32Array(n),o=0;parts.forEach(function(p){for(var i=0;i<p.length;i++)f[o++]=p[i]/32768});return f}
function Fake(url){var q=new URL(url).searchParams;this.text=q.get("q")||"";this.slow=q.get("ttsspeed")!==null;this.duration=NaN;this.onplaying=null;this.onended=null;this.onerror=null;this.dead=false;this.node=null}
Fake.prototype.play=function(){
  var me=this;
  try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();if(ctx.resume)ctx.resume()}catch(e){}
  return getEngine().then(function(){
    if(me.dead)return;
    var f=synth(me.text,me.slow);if(!f.length)throw new Error("empty");
    var buf=ctx.createBuffer(1,f.length,22050);buf.getChannelData(0).set(f);me.duration=buf.duration;
    var src=ctx.createBufferSource();src.buffer=buf;src.connect(ctx.destination);me.node=src;
    src.onended=function(){if(!me.dead&&me.onended)me.onended()};
    src.start();if(me.onplaying)me.onplaying()
  }).catch(function(e){console.error("built-in voice failed",e);if(!me.dead&&me.onerror)me.onerror()})};
Fake.prototype.pause=function(){this.dead=true;try{if(this.node)this.node.stop()}catch(e){}};
window.Audio=function(src){
  if(typeof src==="string"&&src.indexOf("translate.google.com/translate_tts")>=0)return new Fake(src);
  return arguments.length?new NA(src):new NA()};
window.Audio.prototype=NA.prototype;
}catch(err){console.error("arabic20 failed",err)}
})();
