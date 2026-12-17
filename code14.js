(function(){"use strict";
try{
const AL="ABCDEFGHJKMNPQRSTUVWXYZ23456789",B=31n;
const enc=u=>Array.from(new TextEncoder().encode(u)),dec=b=>new TextDecoder().decode(new Uint8Array(b));
const vi=(n,o)=>{while(n>127){o.push(n%128+128);n=Math.floor(n/128)}o.push(n)};
const rv=(b,i)=>{let n=0,m=1,c;do{c=b[i.p++];if(c===undefined)throw 0;n+=(c&127)*m;m*=128}while(c&128);return n};
const pk=(a,w)=>{const o=[];let acc=0,nb=0;for(let i=0;i<a.length;i++){acc|=((a[i]||0)&((1<<w)-1))<<nb;nb+=w;while(nb>=8){o.push(acc&255);acc>>=8;nb-=8}}if(nb>0)o.push(acc&255);while(o.length&&!o[o.length-1])o.pop();return o};
const up=(b,w,n)=>{const a=[];let acc=0,nb=0,i=0;while(a.length<n){while(nb<w){acc|=(b[i++]||0)<<nb;nb+=8}a.push(acc&((1<<w)-1));acc>>=w;nb-=w}return a};
const put=(o,b)=>{vi(b.length,o);for(const x of b)o.push(x)};
const get=(b,i)=>{const n=rv(b,i);if(i.p+n>b.length)throw 0;const r=b.slice(i.p,i.p+n);i.p+=n;return r};
const NUM=["points","gems","hearts","streak","freeHints","freezes"],HAND=NUM.concat(["seenRules","mute","lang","mode","done","badges","stars"]);
const trivDaily=x=>!x||typeof x!=="object"||(!x.streak&&!x.best&&!x.total&&!x.last&&!x.doneDate&&!x.claimDate);
const keyIdx=k=>{const m=/^(\d+)_(\d+)$/.exec(k);return m&&+m[1]<32&&+m[2]<8?m[1]*8+ +m[2]:-1};
function pack(n,p,d){
const o=[];put(o,enc(n));
const pi=Number(p);if(!Number.isInteger(pi)||String(pi)!==String(p)||pi<-2147483648||pi>2147483647)throw 0;
const u=pi>>>0;o.push(u&255,(u>>>8)&255,(u>>>16)&255,(u>>>24)&255);
for(const k of NUM){const v=d[k];if(!Number.isSafeInteger(v)||v<0)throw 0;vi(v,o)}
if(d.lang!=null&&d.lang!=="en"&&d.lang!=="ar")throw 0;
if(d.mode!=null&&d.mode!=="normal"&&d.mode!=="conf")throw 0;
o.push((d.seenRules?1:0)|(d.mute?2:0)|((d.lang==="en"?0:d.lang==="ar"?1:2)<<2)|((d.mode==="normal"?1:d.mode==="conf"?2:0)<<4));
const ex={},db=[],bb=[],sb=[];
for(const k in d.done){if(!d.done[k])continue;const i=keyIdx(k);if(i>=0)db[i]=1;else(ex.dx=ex.dx||[]).push(k)}
for(const k in d.badges){if(!d.badges[k])continue;const i=BADGES.findIndex(b=>b.id===k);if(i>=0)bb[i]=1;else(ex.bx=ex.bx||[]).push(k)}
for(const k in d.stars){const v=d.stars[k];if(!v)continue;const i=keyIdx(k);if(i>=0&&Number.isInteger(v)&&v>0&&v<4)sb[i]=v;else(ex.sx=ex.sx||{})[k]=v}
put(o,pk(db,1));put(o,pk(bb,1));put(o,pk(sb,2));
const f=fresh();
for(const k in d){if(HAND.includes(k)||(k==="daily"&&trivDaily(d[k])))continue;if(JSON.stringify(d[k])!==JSON.stringify(f[k]))ex[k]=d[k]}
if(Object.keys(ex).length)put(o,enc(JSON.stringify(ex)));else o.push(0);
return o;
}
function unpack(b){
const i={p:0},n=dec(get(b,i));
if(i.p+4>b.length)throw 0;
const pi=(b[i.p]|(b[i.p+1]<<8)|(b[i.p+2]<<16)|(b[i.p+3]<<24))|0;i.p+=4;
const d=fresh();
for(const k of NUM)d[k]=rv(b,i);
const fl=b[i.p++];if(fl===undefined)throw 0;
d.seenRules=!!(fl&1);d.mute=!!(fl&2);d.lang=["en","ar",null,null][(fl>>2)&3];d.mode=[null,"normal","conf",null][(fl>>4)&3];
const db=get(b,i),bb=get(b,i),sb=get(b,i),xb=get(b,i);
d.done={};d.badges={};d.stars={};
up(db,1,256).forEach((v,j)=>{if(v)d.done[(j>>3)+"_"+(j&7)]=1});
up(bb,1,BADGES.length).forEach((v,j)=>{if(v)d.badges[BADGES[j].id]=1});
up(sb,2,256).forEach((v,j)=>{if(v)d.stars[(j>>3)+"_"+(j&7)]=v});
if(xb.length){const ex=JSON.parse(dec(xb));
if(ex.dx)ex.dx.forEach(k=>d.done[k]=1);if(ex.bx)ex.bx.forEach(k=>d.badges[k]=1);if(ex.sx)Object.assign(d.stars,ex.sx);
delete ex.dx;delete ex.bx;delete ex.sx;Object.assign(d,ex)}
return{n,p:String(pi),d};
}
const norm=d=>{const c={};Object.keys(d).sort().forEach(k=>{let v=d[k];if(k==="daily"&&trivDaily(v))return;if(k==="done"||k==="badges"){const r={};Object.keys(v||{}).sort().forEach(x=>{if(v[x])r[x]=1});v=r}
else if(k==="stars"){const r={};Object.keys(v||{}).sort().forEach(x=>{if(v[x])r[x]=v[x]});v=r}c[k]=v});return JSON.stringify(c)};
const chk=b=>{let h=7;for(const x of b)h=(h*31+x)%961;return h};
function toS(b){let n=1n;for(const x of b)n=n*256n+BigInt(x);let s="";while(n>0n){s=AL[Number(n%B)]+s;n/=B}const h=chk(b);s+=AL[Math.floor(h/31)]+AL[h%31];return s.match(/.{1,5}/g).join("-")}
function fromS(t){t=t.replace(/^\s*MW2[-\s:.]*/i,"").toUpperCase().replace(/[^A-Z0-9]/g,"");const dg=[];for(const c of t){let x=AL.indexOf(c);if(x<0)x=AL.indexOf(c==="O"?"Q":c==="I"||c==="L"?"J":c==="U"?"V":c==="0"?"Q":c==="1"?"J":"?");if(x<0)throw 0;dg.push(x)}
if(dg.length<4)throw 0;const h=dg[dg.length-2]*31+dg[dg.length-1];let n=0n;for(const x of dg.slice(0,-2))n=n*B+BigInt(x);
let hx=n.toString(16);if(hx.length%2)hx="0"+hx;const bs=[];for(let i=2;i<hx.length;i+=2)bs.push(parseInt(hx.substr(i,2),16));
if(hx.substr(0,2)!=="01"||chk(bs)!==h)throw 0;return bs}
const oldCode=window.accCode,oldLogin=window.accLoginCode;
window.accCode=function(){
try{if(!ACC)throw 0;const u=accLoad().users[ACC];if(!u)throw 0;
const b=pack(ACC,u.pin,S),r=unpack(b);
if(r.n!==ACC||r.p!==String(u.pin)||norm(r.d)!==norm(Object.assign(fresh(),S)))throw 0;
return"MW2-"+toS(b)}catch(e){return oldCode()}
};
window.accLoginCode=function(){
const el=document.getElementById("acode");
if(el&&/^\s*MW2/i.test(el.value)){
try{const o=unpack(fromS(el.value));el.value="MW1."+btoa(unescape(encodeURIComponent(JSON.stringify(o))))}
catch(e){return accImportForm(T("That code does not work","هذا الرمز لا يعمل"))}
}
return oldLogin.apply(this,arguments);
};
}catch(e){}
})();
