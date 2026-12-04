/* DOM Games portraits: shaded face renderer. Drop faces/<name>.png (e.g. faces/wisdom.png) to use your own picture instead. */
/* iPhone fix: older iPhones (iOS 15 and below) have no roundRect, which stopped the whole home screen from drawing. */
if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect){CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Array.isArray(r)?(r[0]||0):(r||0);r=Math.max(0,Math.min(r,Math.abs(w)/2,Math.abs(h)/2));this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()}}
/* "Turn your phone sideways" screen for landscape games. Phones cannot be forced into landscape by a web page, so we ask. */
window.landscapeHint=function(cond){
 if(!document.getElementById('rotcss')){var st=document.createElement('style');st.id='rotcss';st.textContent='@keyframes rotph{0%,25%{transform:rotate(0)}60%,100%{transform:rotate(-90deg)}}';document.head.appendChild(st)}
 var d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;background:rgba(5,7,13,.97);display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;color:#fff;font:700 28px/1.15 "Barlow Condensed","Arial Narrow",sans-serif;letter-spacing:.06em;text-transform:uppercase';
 d.innerHTML='<svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke="#ff2e63" stroke-width="1.6" style="animation:rotph 2.4s ease-in-out infinite;margin-bottom:18px"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18.5h2"/></svg><div>Turn your phone sideways</div><div style="font:500 14px/1.4 system-ui,sans-serif;color:#a2a5ac;letter-spacing:0;text-transform:none;margin:8px 0 22px">This game plays best in landscape.<br>If it will not turn, switch off the portrait lock in Control Centre.</div><button style="font:700 15px system-ui,sans-serif;background:transparent;color:#fff;border:1px solid #444;border-radius:10px;padding:10px 18px">Play anyway</button>';
 document.body.appendChild(d);var skip=false;d.querySelector('button').onclick=function(){skip=true;d.style.display='none'};
 function chk(){var portrait=window.innerHeight>window.innerWidth,touch=window.matchMedia&&matchMedia('(pointer:coarse)').matches;d.style.display=(portrait&&touch&&!skip&&(!cond||cond()))?'flex':'none'}
 addEventListener('resize',chk);addEventListener('orientationchange',function(){setTimeout(chk,250)});setInterval(chk,600);chk()};
(function(){
var SK=['#f0c8a4','#dfaa80','#c58a5d','#a8693f','#7e4d2f','#5b3823'],HC=['#0b0a0a','#1a110e','#3a2415','#6a4a2a','#b08a50'],EC=['#3b2a1a','#2d4a3a','#4a3a2a','#1d1d1d'];
var KN={wisdom:[3,'fade',0,1,0],mapalo:[4,'short',0,1,0],rejoice:[3,'curly',0,1,0],zara:[3,'long',0,0,1]};
function sh(h,k){if(h.length==4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];var n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,f=function(v){return Math.max(0,Math.min(255,v*k|0))};return'rgb('+f(r)+','+f(g)+','+f(b)+')'}
function H(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function R(seed){var s=seed||1;return function(){s=Math.imul(s^s>>>15,1|s);s^=s+Math.imul(s^s>>>7,61|s);return((s^s>>>14)>>>0)/4294967296}}
function slug(n){return n.toLowerCase().replace(/^k /,'').replace(/[^a-z]+/g,'')}
var FEM={};'zara natasha mwila thandi chipo bupe namwali lubuto temwa mutale'.split(' ').forEach(function(n){FEM[n]=1});
function draw(name,kit,bare){
 var key=slug(name),r=R(H(name)),K=KN[key],S=160,c=document.createElement('canvas');c.width=c.height=S;var g=c.getContext('2d');
 var skin=SK[K?K[0]:(r()*6|0)],style=K?K[1]:['fade','short','afro','curly','bald','braids'][r()*6|0],hc=HC[K?K[2]:(r()*4|0)],beard=K?K[3]:(r()<.4?1:0),fem=K?K[4]:(FEM[key]?1:0),ec=EC[r()*4|0];
 if(fem&&!K)style=['long','wavy','bun','pony'][r()*4|0];var jw=fem?.9:1;if(fem)beard=0;
 var sk=sh(skin,1),sd=sh(skin,.72),sl=sh(skin,1.12),hd=sh(hc,1.0),hl=sh(hc,2.4);
 function rg(x,y,r0,r1,st){var q=g.createRadialGradient(x,y,r0,x,y,r1);st.forEach(function(a){q.addColorStop(a[0],a[1])});return q}
 if(!bare){g.fillStyle=rg(80,60,10,130,[[0,'#3a3b41'],[1,'#07070a']]);g.fillRect(0,0,S,S);}
 /* shoulders + kit */
 if(!bare){g.fillStyle=rg(80,150,5,80,[[0,sh(kit||'#d33',1.15)],[1,sh(kit||'#d33',.55)]]);
 g.beginPath();g.moveTo(0,S);g.bezierCurveTo(4,138,40,128,64,124);g.lineTo(96,124);g.bezierCurveTo(120,128,156,138,160,S);g.fill();}
 /* back hair */
 g.fillStyle=hd;
 if(style==='afro'){g.beginPath();g.arc(80,58,50,0,7);g.fill()}
 if(style==='bun'){g.beginPath();g.arc(80,24,13,0,7);g.fill()}
 if(style==='pony'){g.beginPath();g.moveTo(116,60);g.bezierCurveTo(146,70,148,120,132,148);g.bezierCurveTo(128,118,124,98,114,84);g.fill()}
 if(style==='long'||style==='wavy'){g.beginPath();g.moveTo(38,70);g.bezierCurveTo(24,110,30,140,40,150);g.lineTo(120,150);g.bezierCurveTo(130,140,136,110,122,70);g.bezierCurveTo(110,20,50,20,38,70);g.fill()}
 /* neck */
 if(!bare){g.fillStyle=rg(80,112,5,40,[[0,sd],[1,sh(skin,.5)]]);g.beginPath();g.moveTo(62,104);g.lineTo(98,104);g.lineTo(104,136);g.bezierCurveTo(90,146,70,146,56,136);g.fill();
 g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=3;g.beginPath();g.moveTo(58,130);g.quadraticCurveTo(80,148,102,130);g.stroke();}
 /* ears */
 [44,116].forEach(function(x,i){g.fillStyle=sd;g.beginPath();g.ellipse(x,82,6,11,0,0,7);g.fill();g.fillStyle=sh(skin,.55);g.beginPath();g.ellipse(x+(i?-1:1),83,2.4,6,0,0,7);g.fill()});
 /* head */
 function head(){g.beginPath();g.moveTo(44,68);g.bezierCurveTo(44,34,116,34,116,68);g.bezierCurveTo(80+37*jw,100,80+20*jw,126,80,128);g.bezierCurveTo(80-20*jw,126,80-37*jw,100,44,68);g.closePath()}
 head();g.fillStyle=rg(66,62,6,80,[[0,sl],[.45,sk],[1,sh(skin,.6)]]);g.fill();
 g.save();head();g.clip();
 g.fillStyle=rg(80,125,8,46,[[0,'rgba(0,0,0,.45)'],[1,'rgba(0,0,0,0)']]);g.fillRect(0,80,S,60);
 [[52,98],[108,98]].forEach(function(p){g.fillStyle=rg(p[0],p[1],2,16,[[0,'rgba(255,255,255,.14)'],[1,'rgba(255,255,255,0)']]);g.fillRect(p[0]-20,p[1]-20,40,40)});
 for(var i=0;i<420;i++){g.fillStyle='rgba('+(r()<.5?'0,0,0':'255,255,255')+',.045)';g.fillRect(40+r()*80,36+r()*92,1.3,1.3)}
 /* eyes */
 [64,96].forEach(function(x,i){var d=i?-1:1;
  g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(x,74,11,6,0,0,7);g.fill();
  g.fillStyle='#f3eee8';g.beginPath();g.moveTo(x-8.5,77);g.quadraticCurveTo(x,70,x+8.5,77);g.quadraticCurveTo(x,82.5,x-8.5,77);g.fill();
  g.save();g.beginPath();g.moveTo(x-8.5,77);g.quadraticCurveTo(x,70,x+8.5,77);g.quadraticCurveTo(x,82.5,x-8.5,77);g.clip();
  g.fillStyle=rg(x,77,.5,4.6,[[0,'#050505'],[.4,ec],[1,sh(ec,.45)]]);g.beginPath();g.arc(x+d*.4,77,4.5,0,7);g.fill();
  g.fillStyle='#000';g.beginPath();g.arc(x+d*.4,77,1.9,0,7);g.fill();g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(x-1.2,75.6,1.2,0,7);g.fill();
  g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x-10,70,20,4.5);g.restore();
  g.strokeStyle='#150d09';g.lineWidth=1.9;g.beginPath();g.moveTo(x-9,77.5);g.quadraticCurveTo(x,69.5,x+9,77.5);g.stroke();
  if(fem){g.fillStyle='rgba(176,70,110,.28)';g.beginPath();g.ellipse(x,71.5,10,4,0,0,7);g.fill();g.strokeStyle='#0a0506';g.lineWidth=2.6;g.beginPath();g.moveTo(x-9,77.5);g.quadraticCurveTo(x,68.5,x+9,77.5);g.stroke();g.lineWidth=1.6;g.beginPath();g.moveTo(x+d*9,77.5);g.lineTo(x+d*14,73.5);g.stroke();for(var q=-2;q<=2;q++){g.lineWidth=1;g.beginPath();g.moveTo(x+q*3.4,72.6-Math.abs(q)*-.8);g.lineTo(x+q*4.4,70.6+Math.abs(q)*.7);g.stroke()}}
  g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1;g.beginPath();g.moveTo(x-7,81);g.quadraticCurveTo(x,84,x+7,81);g.stroke();
  g.strokeStyle=fem?sh(hc,.9):hd;g.lineWidth=fem?1.9:4;g.lineCap='round';g.beginPath();g.moveTo(x-d*-9,65.5+(fem?1:0));g.quadraticCurveTo(x,60.5,x+d*9,66.5);g.stroke()});
 if(fem){[[53,96],[107,96]].forEach(function(p){g.fillStyle=rg(p[0],p[1],1,15,[[0,'rgba(225,100,120,.38)'],[1,'rgba(225,100,120,0)']]);g.fillRect(p[0]-16,p[1]-16,32,32)})}
 /* nose */
 g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(73,78);g.quadraticCurveTo(71,92,70,97);g.stroke();
 g.fillStyle=rg(80,95,1,11,[[0,sl],[1,sk]]);g.beginPath();g.ellipse(80,95,8.5,6.5,0,0,7);g.fill();
 g.fillStyle='rgba(0,0,0,.55)';[74.5,85.5].forEach(function(x){g.beginPath();g.ellipse(x,99,2.3,1.5,0,0,7);g.fill()});
 g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1.5;g.beginPath();g.moveTo(70,97);g.quadraticCurveTo(72,101,77,101);g.moveTo(90,97);g.quadraticCurveTo(88,101,83,101);g.stroke();
 g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.ellipse(79,91,2,5,0,0,7);g.fill();
 /* mouth */
 g.fillStyle=fem?'#b8405a':sh('#8a3c3c',skin==='#f0c8a4'?1.1:.8);g.beginPath();g.moveTo(68,112);g.quadraticCurveTo(74,107.5,80,109.5);g.quadraticCurveTo(86,107.5,92,112);g.quadraticCurveTo(80,114,68,112);g.fill();
 g.fillStyle=fem?'#cf5370':sh('#9a4a47',skin==='#f0c8a4'?1.15:.9);g.beginPath();g.moveTo(68,112);g.quadraticCurveTo(80,114.5,92,112);g.quadraticCurveTo(80,121,68,112);g.fill();
 g.strokeStyle='rgba(20,5,5,.85)';g.lineWidth=1.4;g.beginPath();g.moveTo(66.5,111.5);g.quadraticCurveTo(80,115,93.5,111.5);g.stroke();
 g.fillStyle='rgba(255,255,255,'+(fem?.5:.2)+')';g.beginPath();g.ellipse(80,117,fem?6:5,fem?1.8:1.3,0,0,7);g.fill();
 /* beard */
 if(beard){g.fillStyle=hd;g.globalAlpha=.9;g.beginPath();g.moveTo(45,86);g.bezierCurveTo(48,112,62,128,80,129);g.bezierCurveTo(98,128,112,112,115,86);g.bezierCurveTo(112,100,104,106,96,106);g.quadraticCurveTo(80,102,64,106);g.bezierCurveTo(56,106,48,100,45,86);g.fill();
  g.beginPath();g.ellipse(80,106.5,13,2.6,0,0,7);g.fill();g.globalAlpha=1;
  g.fillStyle=sh(skin,.85);g.beginPath();g.ellipse(80,117,8,4,0,0,7);g.fill();g.fillStyle=sh('#9a4a47',.9);g.beginPath();g.ellipse(80,116,8,2.6,0,0,7);g.fill()}
 g.restore();
 if(fem){g.fillStyle='#f4f1f6';[43,117].forEach(function(x){g.beginPath();g.arc(x,95,2.6,0,7);g.fill()})}
 /* hair front */
 g.fillStyle=rg(70,36,4,60,[[0,hl],[.3,hd],[1,sh(hc,.7)]]);
 if(style==='afro'){g.beginPath();g.moveTo(42,66);g.bezierCurveTo(40,22,120,22,118,66);g.bezierCurveTo(112,50,100,44,80,44);g.bezierCurveTo(60,44,48,50,42,66);g.fill()}
 else if(style==='bald'){g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(70,46,18,8,-.4,0,7);g.fill()}
 else if(style==='long'||style==='wavy'||style==='bun'||style==='pony'){g.beginPath();g.moveTo(42,76);g.bezierCurveTo(38,26,120,22,118,76);g.bezierCurveTo(116,56,100,40,76,42);g.bezierCurveTo(58,46,46,58,42,76);g.fill()}
 if(fem||style==='wavy'){g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=2;for(var w=0;w<5;w++){g.beginPath();g.moveTo(52+w*14,38);g.quadraticCurveTo(48+w*14,48,52+w*13,58);g.stroke()}}
 else{var t=style==='fade'?.7:1;g.beginPath();g.moveTo(43,70);g.bezierCurveTo(38,26,122,26,117,70);g.bezierCurveTo(113,56,104,50+(1-t)*-6,80,50);g.bezierCurveTo(56,50,47,56,43,70);g.fill();
  if(style==='curly')for(var i=0;i<9;i++){g.beginPath();g.arc(48+i*8,40+Math.abs(4-i)*3.2,7,0,7);g.fill()}
  if(style==='braids'){g.strokeStyle=hd;g.lineWidth=5;g.lineCap='round';for(var j=0;j<4;j++){var x=46+j*5;[x,160-x].forEach(function(X){g.beginPath();g.moveTo(X,50+j*2);g.lineTo(X+(X<80?-3:3),86+j*7);g.stroke()})}}}
 if(!bare){g.fillStyle=rg(80,80,50,120,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.6)']]);g.fillRect(0,0,S,S)}
 return c}
var cache={};
/* Named portraits use their own files. Randomly generated career players are
   assigned a stable portrait from the academy pool instead of the old drawn fallback. */
var NAMED='zara adaeze amari bako chike chisomo eshe ife kamau kato kelechi kundwe luyando mandla mapalo mwelwa naledi nia nkiru nkosana obinna rejoice sade sefu tayo tendai wisdom zanele zola'.split(' ');
var NAMED_SET={};NAMED.forEach(function(n){NAMED_SET[n]=1});
function portraitPath(name){var key=slug(name);if(NAMED_SET[key])return 'faces/'+key+'.png';var idx=(H(String(name))%20)+1;return 'faces/generated/career_'+('0'+idx).slice(-2)+'.png'}
window.FACE=function(name,kit){var k=name+'|'+(kit||''),e=cache[k];if(e)return e.img||e.c;e=cache[k]={c:draw(name,kit)};
 var im=new Image();im.onload=function(){e.img=im;(window.onFaceLoad||function(){})()};im.onerror=function(){var fb=new Image();fb.onload=function(){e.img=fb;(window.onFaceLoad||function(){})()};fb.src='faces/generated/career_'+('0'+((H(String(name))%20)+1)).slice(-2)+'.png'};im.src=portraitPath(name);return e.c};
var cb={};window.FACEB=function(n){return cb[n]||(cb[n]=draw(n,'#000',1))};window.FSKIN=function(n){var k=slug(n);return KN[k]?SK[KN[k][0]]:SK[(R(H(n))()*6|0)]};window.isFem=function(n){return !!FEM[slug(n)]};
window.faceURL=function(n,k){return portraitPath(n)};

var GM={soccer:['Superstar FC','Sign the stars. Win the cup.','#22c55e',['Wisdom','K Rejoice','K Mapalo']],street:['Street Kings','Five a side. No rules.','#ff6a3d',['K Rejoice','K Mapalo']],soccer3d:['Superstar FC 3D','Wisdom, Rejoice and Mapalo. Pick your camera.','#22c55e',['K Rejoice','Wisdom','K Mapalo']],fight:['Street Legends','20 fighters. One champion.','#ff2e63',['Zara','Wisdom','Natasha','K Mapalo']],chase:['Neon Chase','Outrun them all.','#e11d90',[]],draft:['Draft Masters','Think three moves ahead.','#d97706',[]],cards:['Card Clash','Match the colour. Win the hand.','#a855f7',[]],word:['Word Gauntlet','Spell your way through.','#2dd4bf',[]],ghost:['Last Letter','Do not finish the word.','#8b5cf6',[]],board:['Hall of Fame','Top players.','#e5e7eb',[]]};
window.GAMES=GM;var cvc={};
window.COVER=function(k,W,H,nt){if({soccer:1,soccer3d:1,fight:1,street:1}[k])return 'covers/'+k+(nt?'_n':'')+'.jpg';W=W||480;H=H||330;var q=k+W+(nt?'n':''),x;if(cvc[q])return cvc[q];var c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d'),G=GM[k];if(!G)return '';var col=G[2];
 var bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,sh(col,.28));bg.addColorStop(.55,'#0a0a0c');bg.addColorStop(1,'#000');g.fillStyle=bg;g.fillRect(0,0,W,H);
 var gl=g.createRadialGradient(W*.75,H*.2,5,W*.75,H*.2,W*.6);gl.addColorStop(0,col+'88');gl.addColorStop(1,col+'00');g.fillStyle=gl;g.fillRect(0,0,W,H);
 g.strokeStyle='rgba(255,255,255,.05)';g.lineWidth=14;for(var i=-3;i<9;i++){g.beginPath();g.moveTo(i*70,H);g.lineTo(i*70+170,0);g.stroke()}
 var F=G[3],n=F.length;
 F.forEach(function(nm,i){var h=H*(W>800?.62:1)*(n>2?.66:.78)*(i===(n>2?1:0)?1.12:1),w=h*120/138,cx=W*(n===1?.72:.3+(i+.5)/n*.66)-w/2;g.save();g.shadowColor='#000';g.shadowBlur=22;g.drawImage(FACEB(nm),20,10,120,138,cx,H*.9-h,w,h);g.restore()});
 g.save();g.translate(W*.72,H*.42);
 if(!n){g.fillStyle='rgba(255,255,255,.1)';
  if(k==='chase'){g.fillStyle=col;g.beginPath();g.arc(-40,20,26,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(70,20,18,0,7);g.fill();g.strokeStyle=col;g.setLineDash([8,8]);g.lineWidth=4;g.beginPath();g.moveTo(-10,20);g.lineTo(50,20);g.stroke()}
  else if(k==='draft'){for(var i=0;i<5;i++)for(var j=0;j<4;j++){g.fillStyle=(i+j)%2?'#2a1d12':'#c9b48a';g.fillRect(-100+i*40,-60+j*40,40,40)}g.fillStyle='#ece4d0';g.beginPath();g.arc(-20,0,15,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(60,40,15,0,7);g.fill()}
  else if(k==='cards'){[['#ef4444',-26],['#22c55e',0],[col,26]].forEach(function(a){g.save();g.rotate(a[1]*Math.PI/180);g.fillStyle=a[0];g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.roundRect(-34,-96,68,100,8);g.fill();g.stroke();g.restore()})}
  else if(k==='word'||k==='ghost'){'WORD'.split('').forEach(function(l,i){g.fillStyle=i?'#1a1b20':col;g.strokeStyle=col;g.lineWidth=3;g.beginPath();g.roundRect(-110+i*56,-30,48,56,8);g.fill();g.stroke();g.fillStyle='#fff';g.font='700 34px "Barlow Condensed","Arial Narrow",sans-serif';g.textAlign='center';g.fillText(l,-86+i*56,10)})}
  else{[[-62,70],[0,120],[62,50]].forEach(function(a,i){g.fillStyle=i===1?col:'#9ca3af';g.fillRect(a[0]-26,60-a[1]+40,52,a[1])});g.fillStyle='#fff';g.font='700 40px sans-serif';g.textAlign='center';g.fillText('1',0,-36)}}
 g.restore();
 var ov=g.createLinearGradient(0,H*.5,0,H);ov.addColorStop(0,'rgba(0,0,0,0)');ov.addColorStop(1,'rgba(0,0,0,.92)');g.fillStyle=ov;g.fillRect(0,0,W,H);
 if(nt)return cvc[q]=c.toDataURL('image/jpeg',.9);g.fillStyle=col;g.fillRect(18,H-70,46,5);g.fillStyle='#fff';var fs=Math.min(54,H*.17);g.textAlign='left';g.shadowColor='#000';g.shadowBlur=10;do{g.font='700 '+fs+'px "Barlow Condensed","Arial Narrow",sans-serif';fs-=2}while(g.measureText(G[0].toUpperCase()).width>W-40&&fs>10);g.fillText(G[0].toUpperCase(),18,H-24);
 g.shadowBlur=0;g.fillStyle='rgba(255,255,255,.75)';g.font='600 '+Math.max(12,W/34)+'px sans-serif';g.fillText(G[1],18,H-48-fs*.0);
 g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.roundRect(14,12,86,24,12);g.fill();g.fillStyle='#fff';g.font='700 12px sans-serif';g.fillText('DOM GAMES',26,29);
 return cvc[q]=c.toDataURL('image/jpeg',.9)};
window.titleCard=function(k){var G=GM[k];if(!G)return;var d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;transition:opacity .6s;pointer-events:none;font-family:"Barlow Condensed","Arial Narrow",sans-serif';
 d.innerHTML='<img src="'+COVER(k,640,440)+'" style="width:min(88vw,520px);border-radius:18px;box-shadow:0 0 60px '+G[2]+'66"><div style="color:#fff;font-size:15px;letter-spacing:.4em;opacity:.7">LOADING</div>';
 document.body.appendChild(d);setTimeout(function(){d.style.opacity=0},1500);setTimeout(function(){d.remove()},2200)};
})();
