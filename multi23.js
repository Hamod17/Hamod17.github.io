/* WORLD OF EDUCATION - multiplayer for up to 10 players (was 4). Loaded after the other scripts; patches the party limit, medals, bonuses and texts. */
(function(){"use strict";try{
if(window.__mp10)return;window.__mp10=1;
var MAXP=10;
/* bonus points and medals for places 5 to 10 (the first four stay the same) */
try{[40,30,20,10,10,10].forEach(function(x){BONUS.push(x)});["5\ufe0f⃣","6\ufe0f⃣","7\ufe0f⃣","8\ufe0f⃣","9\ufe0f⃣","🔟"].forEach(function(x){MEDAL.push(x)})}catch(e){console.error(e)}
/* the host accepts new players while there are fewer than 10 */
var oHost=window.mpHostMsg;
window.mpHostMsg=function(c,m){
  try{
    if(MP&&m&&m.t==="hello"&&c.pid===undefined&&MP.players.length>=4&&MP.players.length<MAXP&&!MP.playing&&!(m.tok&&MP.players.some(function(p){return p.tok===m.tok}))){
      var id=1;while(MP.players.some(function(p){return p.id===id}))id++;
      c.last=Date.now();c.pid=id;MP.conns.push(c);
      MP.players.push({id:id,av:m.av,done:false,score:0,tok:m.tok||""});MP.live=true;
      if(!MP.cmap)MP.cmap={};MP.cmap[id]=c;
      c.send({t:"welcome",id:id,w:MP.w});mpRoster();return;
    }
  }catch(e){console.error(e)}
  return oHost.apply(this,arguments);
};
/* the row of players in the lobby */
window.mpPlayersRow=function(){return '<div class="center prow" style="flex-wrap:wrap">'+MP.players.map(function(p){return '<span class="pl '+(p.id===MP.id?"me":"")+'">'+p.av+'</span>'}).join("")+(MP.players.length<MAXP?'<span class="pl empty">❔</span>':"")+'</div>'};
/* texts: "2 to 4 players" -> "2 to 10 players" */
var busy=false;
function fix(){if(busy)return;busy=true;try{
  var tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,L=[];while((n=tw.nextNode()))L.push(n);
  L.forEach(function(n){var t=n.nodeValue;if(t.indexOf("4")<0&&t.indexOf("\u0664")<0)return;
    var u=t.replace(/2 to 4 players/g,"2 to 10 players").replace(/من 2 إلى 4 لاعبين/g,"من 2 إلى 10 لاعبين").replace(/\(4 players\)/g,"(10 players)");
    if(u!==t)n.nodeValue=u})}catch(e){}finally{busy=false}}
try{new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});fix()}catch(e){}
}catch(err){console.error("multi23 failed",err)}})();
