/* Realistic football renderer for Superstar FC: stadium, following camera, sprite players, scoreboard. */
(function(){
var T={"chike": {"catch": [122, 299, 56], "crouch": [173, 193, 44], "dive_left": [218, 263, 188], "dive_right": [224, 266, 10], "fallen": [295, 92, 130], "jump_catch": [122, 259, 36], "punch_clear": [222, 297, 45], "ready": [163, 300, 66], "walk_a": [153, 295, 119], "walk_b": [164, 298, 19]}, "k_mapalo": {"celebrate": [205, 299, 95], "crouch": [112, 203, 47], "fall": [293, 90, 116], "idle": [93, 300, 41], "jump": [174, 243, 72], "kick": [224, 284, 66], "run": [218, 277, 165], "slide": [221, 157, 108], "walk_a": [163, 293, 112], "walk_b": [179, 286, 94]}, "k_rejoice": {"celebrate": [219, 298, 104], "crouch": [113, 200, 49], "fall": [301, 74, 141], "idle": [99, 300, 45], "jump": [188, 243, 78], "kick": [224, 294, 82], "run": [213, 252, 123], "slide": [226, 148, 87], "walk_a": [155, 292, 106], "walk_b": [174, 286, 100]}, "kato": {"celebrate": [223, 298, 116], "crouch": [121, 197, 59], "fall": [299, 129, 130], "idle": [102, 300, 49], "jump": [185, 238, 67], "kick": [224, 289, 78], "run": [205, 258, 7], "slide": [223, 151, 78], "walk_a": [162, 293, 125], "walk_b": [199, 288, 129]}, "kelechi": {"celebrate": [206, 299, 98], "crouch": [107, 201, 42], "fall": [298, 71, 136], "idle": [89, 300, 39], "jump": [181, 240, 66], "kick": [227, 294, 83], "run": [196, 255, 14], "slide": [224, 148, 68], "walk_a": [163, 290, 118], "walk_b": [177, 283, 102]}, "kundwe": {"celebrate": [217, 300, 101], "crouch": [130, 200, 56], "fall": [298, 95, 177], "idle": [118, 300, 53], "jump": [189, 248, 26], "kick": [226, 277, 62], "run": [219, 272, 190], "slide": [224, 143, 107], "walk_a": [162, 293, 124], "walk_b": [156, 301, 18]}, "mandla": {"celebrate": [217, 300, 93], "crouch": [113, 205, 44], "fall": [298, 90, 134], "idle": [106, 300, 44], "jump": [183, 232, 71], "kick": [224, 293, 71], "run": [207, 259, 13], "slide": [228, 146, 83], "walk_a": [164, 290, 115], "walk_b": [186, 284, 113]}, "mwelwa": {"celebrate": [218, 299, 93], "crouch": [110, 197, 47], "fall": [300, 105, 121], "idle": [105, 300, 43], "jump": [180, 240, 67], "kick": [225, 289, 79], "run": [204, 256, 45], "slide": [225, 137, 83], "walk_a": [152, 289, 102], "walk_b": [168, 283, 108]}, "nkosana": {"celebrate": [222, 300, 111], "crouch": [128, 194, 56], "fall": [301, 104, 126], "idle": [106, 300, 51], "jump": [186, 224, 79], "kick": [227, 286, 63], "run": [210, 270, 11], "slide": [226, 152, 71], "walk_a": [185, 298, 135], "walk_b": [201, 294, 111]}, "tayo": {"celebrate": [223, 298, 104], "crouch": [122, 215, 47], "fall": [301, 106, 112], "idle": [104, 300, 43], "jump": [188, 239, 64], "kick": [226, 282, 83], "run": [220, 248, 156], "slide": [227, 141, 81], "walk_a": [159, 292, 115], "walk_b": [179, 285, 127]}, "wisdom": {"celebrate": [212, 300, 97], "crouch": [135, 266, 59], "fall": [302, 95, 163], "idle": [91, 300, 39], "jump": [187, 253, 77], "kick": [226, 289, 70], "run": [199, 286, 170], "slide": [220, 156, 103], "walk_a": [146, 293, 107], "walk_b": [177, 287, 110]}};
var imgs={},total=0,loaded=0,stad={},tints={};
var STAR={'Wisdom':'wisdom','K Rejoice':'k_rejoice','K Mapalo':'k_mapalo'};
var OUT=['kato','kelechi','kundwe','mandla','mwelwa','nkosana','tayo'];
function load(){
  if(total)return;
  Object.keys(T).forEach(function(s){imgs[s]={};Object.keys(T[s]).forEach(function(p){
    total++;var im=new Image();im.onload=im.onerror=function(){loaded++};im.src='assets/foot/'+s+'/'+p+'.webp';imgs[s][p]=im;
  })});
}
function ready(){return total>0&&loaded>=total}
function slugFor(p){
  if(p.gk)return 'chike';
  if(STAR[p.name])return STAR[p.name];
  var n=p.name||('P'+p.num),h=0;for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))>>>0;
  return OUT[(h+(p.num||0))%OUT.length];
}
function spr(slug,pose,fb){
  var t=T[slug];if(!t)return null;
  if(!t[pose])pose=fb;if(!t[pose])return null;
  var im=imgs[slug][pose];if(!im||!im.complete||!im.naturalWidth)return null;
  return {im:im,w:t[pose][0],h:t[pose][1],ax:t[pose][2]};
}
function tinted(im,key,color){
  var k=key+color;if(tints[k])return tints[k];
  var c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;
  var g=c.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=color;g.fillRect(0,0,c.width,c.height);
  return tints[k]=c;
}
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function stadium(W,TOP){
  var k=W+'x'+TOP;if(stad[k])return stad[k];
  var c=document.createElement('canvas');c.width=W;c.height=TOP;var g=c.getContext('2d'),r=rng(7);
  var sky=g.createLinearGradient(0,0,0,TOP);sky.addColorStop(0,'#04060c');sky.addColorStop(1,'#0e1322');g.fillStyle=sky;g.fillRect(0,0,W,TOP);
  var pal=['#3a2f3f','#2f3a4a','#4a3a2f','#2f4a3f','#5a4a55','#44485a','#6a3f3f','#2b2f3a'];
  var y0=Math.round(TOP*.16),yb=TOP-16;
  for(var y=y0,row=0;y<yb;y+=7,row++){
    var lift=(y-y0)/(yb-y0);
    for(var x=-3+(row%2)*3;x<W;x+=6){
      g.globalAlpha=.35+.5*lift*r();g.fillStyle=pal[(r()*pal.length)|0];
      g.fillRect(x,y,4,5);
      if(r()<.18){g.globalAlpha=.55;g.fillStyle='#d9b99b';g.fillRect(x+1,y-2,2,2)}
    }
  }
  g.globalAlpha=1;
  // roof edge and stand shade
  var sh=g.createLinearGradient(0,y0,0,yb);sh.addColorStop(0,'rgba(0,0,0,.7)');sh.addColorStop(.6,'rgba(0,0,0,.1)');sh.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=sh;g.fillRect(0,y0,W,yb-y0);
  g.fillStyle='#05070b';g.fillRect(0,y0-5,W,5);
  // advertising boards (colour blocks only, no text)
  var bc=['#7c1d3a','#17406b','#14532d','#6b3a0e','#3b1a6b'];
  for(var x=0,i=0;x<W;x+=90,i++){g.fillStyle=bc[i%bc.length];g.fillRect(x,yb,86,12);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x,yb,86,2)}
  g.fillStyle='#000';g.fillRect(0,TOP-4,W,4);
  // floodlight glows
  g.globalCompositeOperation='lighter';
  [.14,.5,.86].forEach(function(f){
    var cx=W*f,cy=TOP*.08,gr=g.createRadialGradient(cx,cy,2,cx,cy,TOP*1.05);
    gr.addColorStop(0,'rgba(255,250,235,.95)');gr.addColorStop(.12,'rgba(200,220,255,.35)');gr.addColorStop(1,'rgba(120,150,220,0)');
    g.fillStyle=gr;g.fillRect(cx-TOP*1.1,0,TOP*2.2,TOP);
    for(var j=-2;j<=2;j++){g.fillStyle='rgba(255,255,255,.9)';g.fillRect(cx+j*9-2,cy-3,4,6)}
  });
  g.globalCompositeOperation='source-over';
  return stad[k]=c;
}
function pitch(g,s,c){
  var W=s.W,H=s.H,GY0=s.GY0,GY1=s.GY1;
  for(var i=0;i<10;i++){g.fillStyle=i%2?'#2c7a49':'#276f42';g.fillRect(i*W/10,0,W/10,H)}
  g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.6;
  g.strokeRect(6,6,W-12,H-12);
  g.beginPath();g.moveTo(W/2,6);g.lineTo(W/2,H-6);g.stroke();
  g.beginPath();g.arc(W/2,H/2,42,0,7);g.stroke();
  g.strokeRect(6,H/2-85,85,170);g.strokeRect(W-91,H/2-85,85,170);
  g.strokeRect(6,GY0-12,32,GY1-GY0+24);g.strokeRect(W-38,GY0-12,32,GY1-GY0+24);
  g.fillStyle='#fff';[[W*.1,H/2],[W*.9,H/2],[W/2,H/2]].forEach(function(q){g.beginPath();g.arc(q[0],q[1],2.5,0,7);g.fill()});
  g.beginPath();g.arc(W*.1,H/2,48,-.75,.75);g.stroke();g.beginPath();g.arc(W*.9,H/2,48,Math.PI-.75,Math.PI+.75);g.stroke();
  [[6,6,0,1.57],[W-6,6,1.57,3.14],[W-6,H-6,3.14,4.71],[6,H-6,4.71,6.28]].forEach(function(a){g.beginPath();g.arc(a[0],a[1],10,a[2],a[3]);g.stroke()});
  // goals: frame and net
  g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,GY0,6,GY1-GY0);g.fillRect(W-6,GY0,6,GY1-GY0);
  g.fillStyle='#fff';g.fillRect(0,GY0-2,6,3);g.fillRect(0,GY1-1,6,3);g.fillRect(W-6,GY0-2,6,3);g.fillRect(W-6,GY1-1,6,3);
}
function player(g,s,c,p){
  var W=s.W,H=s.H,TOP=c.TOP,q=c.sc(p.x,p.y),sx=q[0],sy=q[1];
  var dx=p.x-(p.lx==null?p.x:p.lx),dy=p.y-(p.ly==null?p.y:p.ly);p.lx=p.x;p.ly=p.y;
  p.v=(p.v||0)*.7+Math.hypot(dx,dy)*.3;
  var b=s.b,d=Math.hypot(p.x-b.x,p.y-b.y),bs=Math.hypot(b.vx,b.vy);
  if(d<30&&bs>5.5&&(p.kc||0)<=0){p.kt=9;p.kc=25}if(p.kt>0)p.kt--;if(p.kc>0)p.kc--;
  if(p.gk)p.f=p.team?-1:1;
  else if(Math.abs(dx)>.25)p.f=dx>0?1:-1;
  else if(p.f==null)p.f=p.team?-1:1;
  else if(p.v<.5){if(b.x>p.x+6)p.f=1;else if(b.x<p.x-6)p.f=-1}
  if(sx<-120||sx>W+120||sy<TOP-90||sy>H+90)return;
  var wk=(((c.t>>3)+(p.num||0))&1)?'walk_a':'walk_b',pose;
  if(p.gk)pose=d<42?'catch':(p.kt>0?'punch_clear':(p.v>.6?wk:'ready'));
  else if(p.kt>0)pose='kick';
  else if(s.cel===p.team)pose='celebrate';
  else if(p.v>2)pose='run';
  else if(p.v>.45)pose=wk;
  else pose='idle';
  var slug=slugFor(p),S=spr(slug,pose,p.gk?'ready':'idle');
  var ds=.9+.22*((sy-TOP)/(H-TOP)),SPH=108*ds,gy=sy+6;
  var isC=p===s.C;
  g.fillStyle='rgba(0,0,0,.38)';g.beginPath();g.ellipse(sx,gy,26*ds,8*ds,0,0,7);g.fill();
  g.strokeStyle=isC?'#ff2e63':(p.team?'rgba(56,189,248,.85)':'rgba(255,255,255,.8)');g.lineWidth=isC?4:2.5;
  g.beginPath();g.ellipse(sx,gy,30*ds,10*ds,0,0,7);g.stroke();
  var top=gy-SPH;
  if(S){
    var sc=SPH*(S.h/300)/S.h,dw=S.w*sc,dh=S.h*sc,im=S.im;
    if(p.gk)im=tinted(S.im,slug+pose,p.team?'rgba(110,115,125,.45)':'rgba(47,191,113,.42)');
    g.save();g.translate(sx,gy);if(p.f<0)g.scale(-1,1);g.drawImage(im,-S.ax*sc,-dh,dw,dh);g.restore();
    top=gy-dh;
  }else{g.fillStyle=p.team?'#3b82f6':'#ececee';g.beginPath();g.arc(sx,gy-30,18,0,7);g.fill()}
  // number tag (name for the controlled player)
  var ty=Math.min(top,gy-SPH*.55)-14;
  g.font='700 20px "Barlow Condensed","Arial Narrow",sans-serif';g.textAlign='center';
  var tw=22;g.fillStyle=isC?'#ff2e63':'rgba(8,10,18,.82)';
  g.beginPath();if(g.roundRect)g.roundRect(sx-tw/2,ty-16,tw,20,5);else g.rect(sx-tw/2,ty-16,tw,20);g.fill();
  g.fillStyle='#fff';g.fillText(p.num,sx,ty);
  if(isC){
    g.font='700 22px "Barlow Condensed","Arial Narrow",sans-serif';g.fillStyle='#fff';g.fillText(p.name||'',sx,ty-24);
    g.fillStyle='#ff2e63';g.beginPath();g.moveTo(sx-8,ty-52);g.lineTo(sx+8,ty-52);g.lineTo(sx,ty-40);g.closePath();g.fill();
  }
}
function ball(g,s,c){
  var b=s.b,q=c.sc(b.x,b.y),x=q[0],y=q[1],R=10;
  g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(x,y+3,R*.95,R*.35,0,0,7);g.fill();
  var cy=y-R+2;g.fillStyle='#fff';g.beginPath();g.arc(x,cy,R,0,7);g.fill();
  g.strokeStyle='#1a1a1f';g.lineWidth=1.5;g.stroke();
  var a=Math.atan2(b.vy,b.vx);if(!(b.vx||b.vy))a=0;
  g.fillStyle='#1a1a1f';g.beginPath();g.arc(x+Math.cos(a)*3,cy+Math.sin(a)*3,3.4,0,7);g.fill();
  g.beginPath();g.arc(x-Math.cos(a)*6,cy-Math.sin(a)*5,2,0,7);g.fill();
}
function board(g,s){
  var W=s.W,nm=s.names||[],a=(nm[0]||'HOM').slice(0,3).toUpperCase(),b=(nm[1]||'AWY').slice(0,3).toUpperCase();
  var w=360,h=40,x=W/2-w/2,y=10;
  g.fillStyle='rgba(6,8,16,.86)';g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,8);else g.rect(x,y,w,h);g.fill();
  g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=1;g.stroke();
  g.fillStyle='#fff';g.fillRect(x+14,y+12,6,16);g.fillStyle='#38bdf8';g.fillRect(x+w-20,y+12,6,16);
  g.textAlign='center';g.fillStyle='#fff';
  g.font='700 24px "Barlow Condensed","Arial Narrow",sans-serif';g.fillText(a,x+60,y+28);g.fillText(b,x+w-100,y+28);
  g.font='800 30px "Barlow Condensed","Arial Narrow",sans-serif';g.fillText(s.ps+'  -  '+s.cs,x+w/2-22,y+30);
  if(s.o.time){
    var m=Math.min(90,Math.floor((1-s.tl/s.o.time)*90));
    g.fillStyle='#ff2e63';g.fillRect(x+w-70,y+6,1,28);g.font='700 20px "Barlow Condensed","Arial Narrow",sans-serif';g.textAlign='center';
    g.fillText(m+"'",x+w-46,y+27);
  }
}
function frame(g,s){
  var W=s.W,H=s.H,TOP=Math.round(H*.23),Z=2,vw=W/Z,vh=(H-TOP)/Z,c=s.cam;
  var tx=.72*s.b.x+.28*s.C.x-vw/2,ty=.72*s.b.y+.28*s.C.y-vh/2;
  if(c.x==null){c.x=tx;c.y=ty;c.t=0}else{c.x+=(tx-c.x)*.12;c.y+=(ty-c.y)*.12}
  c.x=Math.max(0,Math.min(W-vw,c.x));c.y=Math.max(0,Math.min(H-vh,c.y));c.t++;
  c.Z=Z;c.TOP=TOP;c.sc=function(x,y){return[(x-c.x)*Z,TOP+(y-c.y)*Z]};
  c.inv=function(x,y){return[x/Z+c.x,(y-TOP)/Z+c.y]};
  g.drawImage(stadium(W,TOP),0,0);
  g.save();g.beginPath();g.rect(0,TOP,W,H-TOP);g.clip();g.translate(0,TOP);g.scale(Z,Z);g.translate(-c.x,-c.y);
  pitch(g,s,c);g.restore();
  var gr=g.createLinearGradient(0,TOP,0,TOP+110);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,TOP,W,110);
  g.save();g.globalCompositeOperation='lighter';
  [.2,.5,.8].forEach(function(f){var cx=W*f,cy=TOP+(H-TOP)*.55,rg=g.createRadialGradient(cx,cy,10,cx,cy,W*.3);rg.addColorStop(0,'rgba(255,255,240,.07)');rg.addColorStop(1,'rgba(255,255,240,0)');g.fillStyle=rg;g.fillRect(0,TOP,W,H-TOP)});
  g.restore();
  var items=[];
  s.P.forEach(function(p){items.push({y:p.y,f:function(){player(g,s,c,p)}})});
  items.push({y:s.b.y+14,f:function(){ball(g,s,c)}});
  items.sort(function(a,b){return a.y-b.y});items.forEach(function(i){i.f()});
  var vg=g.createRadialGradient(W/2,H*.55,H*.35,W/2,H*.55,W*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');
  g.fillStyle=vg;g.fillRect(0,0,W,H);
  board(g,s);
}
window.FSPR={load:load,ready:ready,frame:frame};
})();
