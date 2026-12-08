var __base=document.currentScript.src;
(()=>{var Rd=0,Gl=1,Cd=2;var Au=1,Fc=2,Zn=3,Bn=0,Wt=1,Nt=2;var mi=0,ys=1,Wl=2,Xl=3,ql=4,Pd=5,Di=100,Id=101,Ld=102,Yl=103,Kl=104,Dd=200,Nd=201,Ud=202,Od=203,Ya=204,Ka=205,Fd=206,Bd=207,zd=208,kd=209,Hd=210,Vd=211,Gd=212,Wd=213,Xd=214,qd=0,Yd=1,Kd=2,ho=3,Zd=4,jd=5,Jd=6,$d=7,Bc=0,Qd=1,ef=2,gi=0,tf=1,nf=2,sf=3,zc=4,rf=5,of=6,Zl="attached",af="detached",Ru=300,bs=301,Ss=302,Za=303,ja=304,Wo=306,Qn=1e3,un=1001,cr=1002,Ot=1003,uo=1004;var tr=1005;var tn=1006,kc=1007;var _i=1008;var xi=1009,cf=1010,lf=1011,Hc=1012,Cu=1013,fi=1014,Jn=1015,lr=1016,Pu=1017,Iu=1018,Ui=1020,hf=1021,_n=1023,uf=1024,df=1025,Oi=1026,ws=1027,ff=1028,Lu=1029,pf=1030,Du=1031,Nu=1033,ua=33776,da=33777,fa=33778,pa=33779,jl=35840,Jl=35841,$l=35842,Ql=35843,Uu=36196,eh=37492,th=37496,nh=37808,ih=37809,sh=37810,rh=37811,oh=37812,ah=37813,ch=37814,lh=37815,hh=37816,uh=37817,dh=37818,fh=37819,ph=37820,mh=37821,ma=36492,gh=36494,xh=36495,mf=36283,_h=36284,yh=36285,vh=36286,Vc=2200,gf=2201,xf=2202,Ts=2300,Bi=2301,ga=2302,ps=2400,ms=2401,fo=2402,Gc=2500,_f=2501,Ou=0,Xo=1,Sr=2,Fu=3e3,Fi=3001,yf=3200,vf=3201,Wc=0,Mf=1,yn="",ct="srgb",Bt="srgb-linear",Xc="display-p3",qo="display-p3-linear",po="linear",St="srgb",mo="rec709",go="p3";var Ji=7680;var Mh=519,bf=512,Sf=513,wf=514,Bu=515,Tf=516,Ef=517,Af=518,Rf=519,Ja=35044,Vi=35048;var bh="300 es",$a=1035,$n=2e3,xo=2001,ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=1234567,nr=Math.PI/180,Es=180/Math.PI;function Cn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[s&255]+Zt[s>>8&255]+Zt[s>>16&255]+Zt[s>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Gt(s,e,t){return Math.max(e,Math.min(t,s))}function qc(s,e){return(s%e+e)%e}function Cf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Pf(s,e,t){return s!==e?(t-s)/(e-s):0}function ir(s,e,t){return(1-t)*s+t*e}function If(s,e,t,n){return ir(s,e,1-Math.exp(-t*n))}function Lf(s,e=1){return e-Math.abs(qc(s,e*2)-e)}function Df(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Nf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Uf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Of(s,e){return s+Math.random()*(e-s)}function Ff(s){return s*(.5-Math.random())}function Bf(s){s!==void 0&&(Sh=s);let e=Sh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zf(s){return s*nr}function kf(s){return s*Es}function Qa(s){return(s&s-1)===0&&s!==0}function Hf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _o(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Vf(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Fn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _t(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Pt={DEG2RAD:nr,RAD2DEG:Es,generateUUID:Cn,clamp:Gt,euclideanModulo:qc,mapLinear:Cf,inverseLerp:Pf,lerp:ir,damp:If,pingpong:Lf,smoothstep:Df,smootherstep:Nf,randInt:Uf,randFloat:Of,randFloatSpread:Ff,seededRandom:Bf,degToRad:zf,radToDeg:kf,isPowerOfTwo:Qa,ceilPowerOfTwo:Hf,floorPowerOfTwo:_o,setQuaternionFromProperEuler:Vf,normalize:_t,denormalize:Fn},Ie=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],v=i[4],M=i[7],R=i[2],E=i[5],S=i[8];return r[0]=o*x+a*y+l*R,r[3]=o*m+a*v+l*E,r[6]=o*p+a*M+l*S,r[1]=c*x+h*y+u*R,r[4]=c*m+h*v+u*E,r[7]=c*p+h*M+u*S,r[2]=d*x+f*y+g*R,r[5]=d*m+f*v+g*E,r[8]=d*p+f*M+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(xa.makeScale(e,t)),this}rotate(e){return this.premultiply(xa.makeRotation(-e)),this}translate(e,t){return this.premultiply(xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xa=new je;function zu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gf(){let s=hr("canvas");return s.style.display="block",s}var wh={};function sr(s){s in wh||(wh[s]=!0,console.warn(s))}var Th=new je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Eh=new je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ur={[Bt]:{transfer:po,primaries:mo,toReference:s=>s,fromReference:s=>s},[ct]:{transfer:St,primaries:mo,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[qo]:{transfer:po,primaries:go,toReference:s=>s.applyMatrix3(Eh),fromReference:s=>s.applyMatrix3(Th)},[Xc]:{transfer:St,primaries:go,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Eh),fromReference:s=>s.applyMatrix3(Th).convertLinearToSRGB()}},Wf=new Set([Bt,qo]),ht={enabled:!0,_workingColorSpace:Bt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Wf.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Ur[e].toReference,i=Ur[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Ur[s].primaries},getTransfer:function(s){return s===yn?po:Ur[s].transfer}};function vs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _a(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var $i,yo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$i===void 0&&($i=hr("canvas")),$i.width=e.width,$i.height=e.height;let n=$i.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=$i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vs(t[n]/255)*255):t[n]=vs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xf=0,vo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Cn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ya(i[o].image)):r.push(ya(i[o]))}else r=ya(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ya(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qf=0,Kt=class s extends ei{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=un,i=un,r=tn,o=_i,a=_n,l=xi,c=s.DEFAULT_ANISOTROPY,h=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Cn(),this.name="",this.source=new vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Fi?ct:yn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case un:e.x=e.x<0?0:1;break;case cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case un:e.y=e.y<0?0:1;break;case cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ct?Fi:Fu}set encoding(e){sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Fi?ct:yn}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Ru;Kt.DEFAULT_ANISOTROPY=1;var bt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(f+1)/2,R=(p+1)/2,E=(h+d)/4,S=(u+x)/4,z=(g+m)/4;return v>M&&v>R?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=S/n):M>R?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=z/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=S/r,i=z/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends ei{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(sr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Fi?ct:yn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Kt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new vo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends ec{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mo=class extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tc=class extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let R=Math.sqrt(v),E=Math.atan2(R,p*y);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}let M=a*y;if(l=l*m+d*M,c=c*m+f*M,h=h*m+g*M,u=u*m+x*M,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return va.copy(this).projectOnVector(e),this.sub(va)}reflect(e){return this.sub(va.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},va=new B,Ah=new Xt,vn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ks),Fr.subVectors(this.max,Ks),Qi.subVectors(e.a,Ks),es.subVectors(e.b,Ks),ts.subVectors(e.c,Ks),ci.subVectors(es,Qi),li.subVectors(ts,es),Ri.subVectors(Qi,ts);let t=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Ri.z,Ri.y,ci.z,0,-ci.x,li.z,0,-li.x,Ri.z,0,-Ri.x,-ci.y,ci.x,0,-li.y,li.x,0,-Ri.y,Ri.x,0];return!Ma(t,Qi,es,ts,Fr)||(t=[1,0,0,0,1,0,0,0,1],!Ma(t,Qi,es,ts,Fr))?!1:(Br.crossVectors(ci,li),t=[Br.x,Br.y,Br.z],Ma(t,Qi,es,ts,Fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Gn=[new B,new B,new B,new B,new B,new B,new B,new B],En=new B,Or=new vn,Qi=new B,es=new B,ts=new B,ci=new B,li=new B,Ri=new B,Ks=new B,Fr=new B,Br=new B,Ci=new B;function Ma(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ci.fromArray(s,r);let a=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),l=e.dot(Ci),c=t.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Yf=new vn,Zs=new B,ba=new B,nn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);let t=Zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Zs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(ba)),this.expandByPoint(Zs.copy(e.center).sub(ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wn=new B,Sa=new B,zr=new B,hi=new B,wa=new B,kr=new B,Ta=new B,As=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Sa.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(Sa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zr),a=hi.dot(this.direction),l=-hi.dot(zr),c=hi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Sa).addScaledVector(zr,d),f}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),i=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,i,r){wa.subVectors(t,e),kr.subVectors(n,e),Ta.crossVectors(wa,kr);let o=this.direction.dot(Ta),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,e);let l=a*this.direction.dot(kr.crossVectors(hi,kr));if(l<0)return null;let c=a*this.direction.dot(wa.cross(hi));if(c<0||l+c>o)return null;let h=-a*hi.dot(Ta);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,g,x,m)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),o=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kf,e,Zf)}lookAt(e,t,n){let i=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ui.crossVectors(n,ln),ui.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ui.crossVectors(n,ln)),ui.normalize(),Hr.crossVectors(ln,ui),i[0]=ui.x,i[4]=Hr.x,i[8]=ln.x,i[1]=ui.y,i[5]=Hr.y,i[9]=ln.y,i[2]=ui.z,i[6]=Hr.z,i[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],M=n[11],R=n[15],E=i[0],S=i[4],z=i[8],b=i[12],T=i[1],_=i[5],P=i[9],k=i[13],A=i[2],N=i[6],H=i[10],F=i[14],X=i[3],Y=i[7],V=i[11],$=i[15];return r[0]=o*E+a*T+l*A+c*X,r[4]=o*S+a*_+l*N+c*Y,r[8]=o*z+a*P+l*H+c*V,r[12]=o*b+a*k+l*F+c*$,r[1]=h*E+u*T+d*A+f*X,r[5]=h*S+u*_+d*N+f*Y,r[9]=h*z+u*P+d*H+f*V,r[13]=h*b+u*k+d*F+f*$,r[2]=g*E+x*T+m*A+p*X,r[6]=g*S+x*_+m*N+p*Y,r[10]=g*z+x*P+m*H+p*V,r[14]=g*b+x*k+m*F+p*$,r[3]=y*E+v*T+M*A+R*X,r[7]=y*S+v*_+M*N+R*Y,r[11]=y*z+v*P+M*H+R*V,r[15]=y*b+v*k+M*F+R*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+x*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,M=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,R=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,E=t*y+n*v+i*M+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return e[0]=y*S,e[1]=(x*d*r-u*m*r-x*i*f+n*m*f+u*i*p-n*d*p)*S,e[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*p+n*l*p)*S,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*S,e[4]=v*S,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*S,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*S,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*f+t*l*f)*S,e[8]=M*S,e[9]=(g*u*r-h*x*r-g*n*f+t*x*f+h*n*p-t*u*p)*S,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*S,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*S,e[12]=R*S,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*m+t*u*m)*S,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*m-t*a*m)*S,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=l*c,v=l*h,M=l*u,R=n.x,E=n.y,S=n.z;return i[0]=(1-(x+p))*R,i[1]=(f+M)*R,i[2]=(g-v)*R,i[3]=0,i[4]=(f-M)*E,i[5]=(1-(d+p))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(g+v)*S,i[9]=(m-y)*S,i[10]=(1-(d+x))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ns.set(i[0],i[1],i[2]).length(),o=ns.set(i[4],i[5],i[6]).length(),a=ns.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],An.copy(this);let c=1/r,h=1/o,u=1/a;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,t.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=$n){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(a===$n)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===xo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=$n){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*c,f=(n+i)*h,g,x;if(a===$n)g=(o+r)*u,x=-2*u;else if(a===xo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new B,An=new Je,Kf=new B(0,0,0),Zf=new B(1,1,1),ui=new B,Hr=new B,ln=new B,Rh=new Je,Ch=new Xt,zi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jf=0,Ph=new B,is=new Xt,Xn=new Je,Vr=new B,js=new B,Jf=new B,$f=new Xt,Ih=new B(1,0,0),Lh=new B(0,1,0),Dh=new B(0,0,1),Qf={type:"added"},ep={type:"removed"},dt=class s extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new B,t=new zi,n=new Xt,i=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new je}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Ih,e)}rotateY(e){return this.rotateOnAxis(Lh,e)}rotateZ(e){return this.rotateOnAxis(Dh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ih,e)}translateY(e){return this.translateOnAxis(Lh,e)}translateZ(e){return this.translateOnAxis(Dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vr.copy(e):Vr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(js,Vr,this.up):Xn.lookAt(Vr,js,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),is.setFromRotationMatrix(Xn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Qf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ep)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,Jf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,$f,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};dt.DEFAULT_UP=new B(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new B,qn=new B,Ea=new B,Yn=new B,ss=new B,rs=new B,Nh=new B,Aa=new B,Ra=new B,Ca=new B,Gr=!1,gs=class s{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Rn.subVectors(e,t),i.cross(Rn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Rn.subVectors(i,t),qn.subVectors(n,t),Ea.subVectors(e,t);let o=Rn.dot(Rn),a=Rn.dot(qn),l=Rn.dot(Ea),c=qn.dot(qn),h=qn.dot(Ea),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getUV(e,t,n,i,r,o,a,l){return Gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Gr=!0),this.getInterpolation(e,t,n,i,r,o,a,l)}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static isFrontFacing(e,t,n,i){return Rn.subVectors(n,t),qn.subVectors(e,t),Rn.cross(qn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Rn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return Gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Gr=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ss.subVectors(i,n),rs.subVectors(r,n),Aa.subVectors(e,n);let l=ss.dot(Aa),c=rs.dot(Aa);if(l<=0&&c<=0)return t.copy(n);Ra.subVectors(e,i);let h=ss.dot(Ra),u=rs.dot(Ra);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ss,o);Ca.subVectors(e,r);let f=ss.dot(Ca),g=rs.dot(Ca);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(rs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Nh.subVectors(r,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Nh,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(ss,o).addScaledVector(rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function Pa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=qc(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Pa(o,r,e+1/3),this.g=Pa(o,r,e),this.b=Pa(o,r,e-1/3)}return ht.toWorkingColorSpace(this,i),this}setStyle(e,t=ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let n=ku[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return ht.fromWorkingColorSpace(jt.copy(this),e),Math.round(Gt(jt.r*255,0,255))*65536+Math.round(Gt(jt.g*255,0,255))*256+Math.round(Gt(jt.b*255,0,255))}getHexString(e=ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(jt.copy(this),t);let n=jt.r,i=jt.g,r=jt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=ct){ht.fromWorkingColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,i=jt.b;return e!==ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Wr);let n=ir(di.h,Wr.h,t),i=ir(di.s,Wr.s,t),r=ir(di.l,Wr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Le;Le.NAMES=ku;var tp=0,on=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=ys,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=Ka,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Ka&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ho&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},At=class extends on{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new B,Xr=new Ie,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ja,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ja&&(e.usage=this.usage),e}};var So=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wo=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var np=0,xn=new Je,Ia=new dt,os=new B,hn=new vn,Js=new vn,Vt=new B,xt=class s extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zu(e)?wo:So)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Ia.lookAt(e),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new He(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(hn.min,Js.min),hn.expandByPoint(Vt),Vt.addVectors(hn.max,Js.max),hn.expandByPoint(Vt)):(hn.expandByPoint(Js.min),hn.expandByPoint(Js.max))}hn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Vt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Vt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Vt.fromBufferAttribute(a,c),l&&(os.fromBufferAttribute(e,c),Vt.add(os)),i=Math.max(i,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let T=0;T<a;T++)c[T]=new B,h[T]=new B;let u=new B,d=new B,f=new B,g=new Ie,x=new Ie,m=new Ie,p=new B,y=new B;function v(T,_,P){u.fromArray(i,T*3),d.fromArray(i,_*3),f.fromArray(i,P*3),g.fromArray(o,T*2),x.fromArray(o,_*2),m.fromArray(o,P*2),d.sub(u),f.sub(u),x.sub(g),m.sub(g);let k=1/(x.x*m.y-m.x*x.y);isFinite(k)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-x.y).multiplyScalar(k),y.copy(f).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(k),c[T].add(p),c[_].add(p),c[P].add(p),h[T].add(y),h[_].add(y),h[P].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let T=0,_=M.length;T<_;++T){let P=M[T],k=P.start,A=P.count;for(let N=k,H=k+A;N<H;N+=3)v(n[N+0],n[N+1],n[N+2])}let R=new B,E=new B,S=new B,z=new B;function b(T){S.fromArray(r,T*3),z.copy(S);let _=c[T];R.copy(_),R.sub(S.multiplyScalar(S.dot(_))).normalize(),E.crossVectors(z,_);let k=E.dot(h[T])<0?-1:1;l[T*4]=R.x,l[T*4+1]=R.y,l[T*4+2]=R.z,l[T*4+3]=k}for(let T=0,_=M.length;T<_;++T){let P=M[T],k=P.start,A=P.count;for(let N=k,H=k+A;N<H;N+=3)b(n[N+0]),b(n[N+1]),b(n[N+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uh=new Je,Pi=new As,qr=new nn,Oh=new B,as=new B,cs=new B,ls=new B,La=new B,Yr=new B,Kr=new Ie,Zr=new Ie,jr=new Ie,Fh=new B,Bh=new B,zh=new B,Jr=new B,$r=new B,et=class extends dt{constructor(e=new xt,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(La.fromBufferAttribute(u,e),o?Yr.addScaledVector(La,h):Yr.addScaledVector(La.sub(t),h))}t.add(Yr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(qr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(qr,Oh)===null||Pi.origin.distanceToSquared(Oh)>(e.far-e.near)**2))&&(Uh.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Uh),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,R=v;M<R;M+=3){let E=a.getX(M),S=a.getX(M+1),z=a.getX(M+2);i=Qr(this,p,e,n,c,h,u,E,S,z),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);i=Qr(this,o,e,n,c,h,u,y,v,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,R=v;M<R;M+=3){let E=M,S=M+1,z=M+2;i=Qr(this,p,e,n,c,h,u,E,S,z),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,M=m+2;i=Qr(this,o,e,n,c,h,u,y,v,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function ip(s,e,t,n,i,r,o,a){let l;if(e.side===Wt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Bn,a),l===null)return null;$r.copy(a),$r.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo($r);return c<t.near||c>t.far?null:{distance:c,point:$r.clone(),object:s}}function Qr(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,as),s.getVertexPosition(l,cs),s.getVertexPosition(c,ls);let h=ip(s,e,t,n,as,cs,ls,Jr);if(h){i&&(Kr.fromBufferAttribute(i,a),Zr.fromBufferAttribute(i,l),jr.fromBufferAttribute(i,c),h.uv=gs.getInterpolation(Jr,as,cs,ls,Kr,Zr,jr,new Ie)),r&&(Kr.fromBufferAttribute(r,a),Zr.fromBufferAttribute(r,l),jr.fromBufferAttribute(r,c),h.uv1=gs.getInterpolation(Jr,as,cs,ls,Kr,Zr,jr,new Ie),h.uv2=h.uv1),o&&(Fh.fromBufferAttribute(o,a),Bh.fromBufferAttribute(o,l),zh.fromBufferAttribute(o,c),h.normal=gs.getInterpolation(Jr,as,cs,ls,Fh,Bh,zh,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new B,materialIndex:0};gs.getNormal(as,cs,ls,u.normal),h.face=u}return h}var dn=class s extends xt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function g(x,m,p,y,v,M,R,E,S,z,b){let T=M/S,_=R/z,P=M/2,k=R/2,A=E/2,N=S+1,H=z+1,F=0,X=0,Y=new B;for(let V=0;V<H;V++){let $=V*_-k;for(let ee=0;ee<N;ee++){let G=ee*T-P;Y[x]=G*y,Y[m]=$*v,Y[p]=A,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[p]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(ee/S),u.push(1-V/z),F+=1}}for(let V=0;V<z;V++)for(let $=0;$<S;$++){let ee=d+$+N*V,G=d+$+N*(V+1),te=d+($+1)+N*(V+1),ue=d+($+1)+N*V;l.push(ee,G,ue),l.push(G,te,ue),X+=6}a.addGroup(f,X,b),f+=X,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Rs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function en(s){let e={};for(let t=0;t<s.length;t++){let n=Rs(s[t]);for(let i in n)e[i]=n[i]}return e}function sp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Hu(s){return s.getRenderTarget()===null?s.outputColorSpace:ht.workingColorSpace}var rp={clone:Rs,merge:en},op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends on{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},To=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=$n}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ft=class extends To{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hs=-90,us=1,nc=class extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ft(hs,us,e,t);i.layers=this.layers,this.add(i);let r=new Ft(hs,us,e,t);r.layers=this.layers,this.add(r);let o=new Ft(hs,us,e,t);o.layers=this.layers,this.add(o);let a=new Ft(hs,us,e,t);a.layers=this.layers,this.add(a);let l=new Ft(hs,us,e,t);l.layers=this.layers,this.add(l);let c=new Ft(hs,us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Eo=class extends Kt{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:bs,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ic=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(sr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Fi?ct:yn),this.texture=new Eo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:tn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new dn(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:mi});r.uniforms.tEquirect.value=t;let o=new et(i,r),a=t.minFilter;return t.minFilter===_i&&(t.minFilter=tn),new nc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Da=new B,cp=new B,lp=new je,jn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Da.subVectors(n,t).cross(cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Da),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lp.getNormalMatrix(e),i=this.coplanarPoint(Da).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new nn,eo=new B,ur=class{constructor(e=new jn,t=new jn,n=new jn,i=new jn,r=new jn,o=new jn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],y=i[13],v=i[14],M=i[15];if(n[0].setComponents(l-r,d-c,m-f,M-p).normalize(),n[1].setComponents(l+r,d+c,m+f,M+p).normalize(),n[2].setComponents(l+o,d+h,m+g,M+y).normalize(),n[3].setComponents(l-o,d-h,m-g,M-y).normalize(),n[4].setComponents(l-a,d-u,m-x,M-v).normalize(),t===$n)n[5].setComponents(l+a,d+u,m+x,M+v).normalize();else if(t===xo)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(eo.x=i.normal.x>0?e.max.x:e.min.x,eo.y=i.normal.y>0?e.max.y:e.min.y,eo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vu(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function hp(s,e){let t=e.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,d=c.usage,f=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=s.SHORT;else if(u instanceof Uint32Array)x=s.UNSIGNED_INT;else if(u instanceof Int32Array)x=s.INT;else if(u instanceof Int8Array)x=s.BYTE;else if(u instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,c),f.count===-1&&g.length===0&&s.bufferSubData(u,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];t?s.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):s.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(t?s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Mn=class s extends xt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let v=0;v<c;v++){let M=v*u-r;g.push(M,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,M=y+c*(p+1),R=y+1+c*(p+1),E=y+1+c*p;f.push(v,M,E),f.push(M,R,E)}this.setIndex(f),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yp=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,wp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Tp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Np=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Up=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Op=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Gp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$p=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,im=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,sm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,om=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,um=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,xm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,_m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Em=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Ym=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,_g=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Tg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ag=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ig=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ng=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ug=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Og=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,zg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:up,alphahash_pars_fragment:dp,alphamap_fragment:fp,alphamap_pars_fragment:pp,alphatest_fragment:mp,alphatest_pars_fragment:gp,aomap_fragment:xp,aomap_pars_fragment:_p,batching_pars_vertex:yp,batching_vertex:vp,begin_vertex:Mp,beginnormal_vertex:bp,bsdfs:Sp,iridescence_fragment:wp,bumpmap_pars_fragment:Tp,clipping_planes_fragment:Ep,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Rp,clipping_planes_vertex:Cp,color_fragment:Pp,color_pars_fragment:Ip,color_pars_vertex:Lp,color_vertex:Dp,common:Np,cube_uv_reflection_fragment:Up,defaultnormal_vertex:Op,displacementmap_pars_vertex:Fp,displacementmap_vertex:Bp,emissivemap_fragment:zp,emissivemap_pars_fragment:kp,colorspace_fragment:Hp,colorspace_pars_fragment:Vp,envmap_fragment:Gp,envmap_common_pars_fragment:Wp,envmap_pars_fragment:Xp,envmap_pars_vertex:qp,envmap_physical_pars_fragment:sm,envmap_vertex:Yp,fog_vertex:Kp,fog_pars_vertex:Zp,fog_fragment:jp,fog_pars_fragment:Jp,gradientmap_pars_fragment:$p,lightmap_fragment:Qp,lightmap_pars_fragment:em,lights_lambert_fragment:tm,lights_lambert_pars_fragment:nm,lights_pars_begin:im,lights_toon_fragment:rm,lights_toon_pars_fragment:om,lights_phong_fragment:am,lights_phong_pars_fragment:cm,lights_physical_fragment:lm,lights_physical_pars_fragment:hm,lights_fragment_begin:um,lights_fragment_maps:dm,lights_fragment_end:fm,logdepthbuf_fragment:pm,logdepthbuf_pars_fragment:mm,logdepthbuf_pars_vertex:gm,logdepthbuf_vertex:xm,map_fragment:_m,map_pars_fragment:ym,map_particle_fragment:vm,map_particle_pars_fragment:Mm,metalnessmap_fragment:bm,metalnessmap_pars_fragment:Sm,morphcolor_vertex:wm,morphnormal_vertex:Tm,morphtarget_pars_vertex:Em,morphtarget_vertex:Am,normal_fragment_begin:Rm,normal_fragment_maps:Cm,normal_pars_fragment:Pm,normal_pars_vertex:Im,normal_vertex:Lm,normalmap_pars_fragment:Dm,clearcoat_normal_fragment_begin:Nm,clearcoat_normal_fragment_maps:Um,clearcoat_pars_fragment:Om,iridescence_pars_fragment:Fm,opaque_fragment:Bm,packing:zm,premultiplied_alpha_fragment:km,project_vertex:Hm,dithering_fragment:Vm,dithering_pars_fragment:Gm,roughnessmap_fragment:Wm,roughnessmap_pars_fragment:Xm,shadowmap_pars_fragment:qm,shadowmap_pars_vertex:Ym,shadowmap_vertex:Km,shadowmask_pars_fragment:Zm,skinbase_vertex:jm,skinning_pars_vertex:Jm,skinning_vertex:$m,skinnormal_vertex:Qm,specularmap_fragment:eg,specularmap_pars_fragment:tg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:sg,transmission_pars_fragment:rg,uv_pars_fragment:og,uv_pars_vertex:ag,uv_vertex:cg,worldpos_vertex:lg,background_vert:hg,background_frag:ug,backgroundCube_vert:dg,backgroundCube_frag:fg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:xg,distanceRGBA_vert:_g,distanceRGBA_frag:yg,equirect_vert:vg,equirect_frag:Mg,linedashed_vert:bg,linedashed_frag:Sg,meshbasic_vert:wg,meshbasic_frag:Tg,meshlambert_vert:Eg,meshlambert_frag:Ag,meshmatcap_vert:Rg,meshmatcap_frag:Cg,meshnormal_vert:Pg,meshnormal_frag:Ig,meshphong_vert:Lg,meshphong_frag:Dg,meshphysical_vert:Ng,meshphysical_frag:Ug,meshtoon_vert:Og,meshtoon_frag:Fg,points_vert:Bg,points_frag:zg,shadow_vert:kg,shadow_frag:Hg,sprite_vert:Vg,sprite_frag:Gg},Se={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},On={basic:{uniforms:en([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:en([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Le(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:en([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:en([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:en([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Le(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:en([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:en([Se.points,Se.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:en([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:en([Se.common,Se.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:en([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:en([Se.sprite,Se.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:en([Se.common,Se.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:en([Se.lights,Se.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};On.physical={uniforms:en([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var to={r:0,b:0,g:0};function Wg(s,e,t,n,i,r,o){let a=new Le(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(m,p){let y=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?t:e).get(v)),v===null?x(a,l):v&&v.isColor&&(x(v,1),y=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Wo)?(h===void 0&&(h=new et(new dn(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Rs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ht.getTransfer(v.colorSpace)!==St,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new et(new Mn(2,2),new ni({name:"BackgroundMaterial",uniforms:Rs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ht.getTransfer(v.colorSpace)!==St,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,p){m.getRGB(to,Hu(s)),n.buffers.color.setClear(to.r,to.g,to.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(a,l)},render:g}}function Xg(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(A,N,H,F,X){let Y=!1;if(o){let V=x(F,H,N);c!==V&&(c=V,f(c.object)),Y=p(A,F,H,X),Y&&y(A,F,H,X)}else{let V=N.wireframe===!0;(c.geometry!==F.id||c.program!==H.id||c.wireframe!==V)&&(c.geometry=F.id,c.program=H.id,c.wireframe=V,Y=!0)}X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,z(A,N,H,F),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(A){return n.isWebGL2?s.bindVertexArray(A):r.bindVertexArrayOES(A)}function g(A){return n.isWebGL2?s.deleteVertexArray(A):r.deleteVertexArrayOES(A)}function x(A,N,H){let F=H.wireframe===!0,X=a[A.id];X===void 0&&(X={},a[A.id]=X);let Y=X[N.id];Y===void 0&&(Y={},X[N.id]=Y);let V=Y[F];return V===void 0&&(V=m(d()),Y[F]=V),V}function m(A){let N=[],H=[],F=[];for(let X=0;X<i;X++)N[X]=0,H[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:F,object:A,attributes:{},index:null}}function p(A,N,H,F){let X=c.attributes,Y=N.attributes,V=0,$=H.getAttributes();for(let ee in $)if($[ee].location>=0){let te=X[ee],ue=Y[ee];if(ue===void 0&&(ee==="instanceMatrix"&&A.instanceMatrix&&(ue=A.instanceMatrix),ee==="instanceColor"&&A.instanceColor&&(ue=A.instanceColor)),te===void 0||te.attribute!==ue||ue&&te.data!==ue.data)return!0;V++}return c.attributesNum!==V||c.index!==F}function y(A,N,H,F){let X={},Y=N.attributes,V=0,$=H.getAttributes();for(let ee in $)if($[ee].location>=0){let te=Y[ee];te===void 0&&(ee==="instanceMatrix"&&A.instanceMatrix&&(te=A.instanceMatrix),ee==="instanceColor"&&A.instanceColor&&(te=A.instanceColor));let ue={};ue.attribute=te,te&&te.data&&(ue.data=te.data),X[ee]=ue,V++}c.attributes=X,c.attributesNum=V,c.index=F}function v(){let A=c.newAttributes;for(let N=0,H=A.length;N<H;N++)A[N]=0}function M(A){R(A,0)}function R(A,N){let H=c.newAttributes,F=c.enabledAttributes,X=c.attributeDivisors;H[A]=1,F[A]===0&&(s.enableVertexAttribArray(A),F[A]=1),X[A]!==N&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](A,N),X[A]=N)}function E(){let A=c.newAttributes,N=c.enabledAttributes;for(let H=0,F=N.length;H<F;H++)N[H]!==A[H]&&(s.disableVertexAttribArray(H),N[H]=0)}function S(A,N,H,F,X,Y,V){V===!0?s.vertexAttribIPointer(A,N,H,X,Y):s.vertexAttribPointer(A,N,H,F,X,Y)}function z(A,N,H,F){if(n.isWebGL2===!1&&(A.isInstancedMesh||F.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let X=F.attributes,Y=H.getAttributes(),V=N.defaultAttributeValues;for(let $ in Y){let ee=Y[$];if(ee.location>=0){let G=X[$];if(G===void 0&&($==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),$==="instanceColor"&&A.instanceColor&&(G=A.instanceColor)),G!==void 0){let te=G.normalized,ue=G.itemSize,me=t.get(G);if(me===void 0)continue;let ye=me.buffer,Re=me.type,Ne=me.bytesPerElement,Ee=n.isWebGL2===!0&&(Re===s.INT||Re===s.UNSIGNED_INT||G.gpuType===Cu);if(G.isInterleavedBufferAttribute){let Ve=G.data,Q=Ve.stride,Ke=G.offset;if(Ve.isInstancedInterleavedBuffer){for(let Ce=0;Ce<ee.locationSize;Ce++)R(ee.location+Ce,Ve.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let Ce=0;Ce<ee.locationSize;Ce++)M(ee.location+Ce);s.bindBuffer(s.ARRAY_BUFFER,ye);for(let Ce=0;Ce<ee.locationSize;Ce++)S(ee.location+Ce,ue/ee.locationSize,Re,te,Q*Ne,(Ke+ue/ee.locationSize*Ce)*Ne,Ee)}else{if(G.isInstancedBufferAttribute){for(let Ve=0;Ve<ee.locationSize;Ve++)R(ee.location+Ve,G.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Ve=0;Ve<ee.locationSize;Ve++)M(ee.location+Ve);s.bindBuffer(s.ARRAY_BUFFER,ye);for(let Ve=0;Ve<ee.locationSize;Ve++)S(ee.location+Ve,ue/ee.locationSize,Re,te,ue*Ne,ue/ee.locationSize*Ve*Ne,Ee)}}else if(V!==void 0){let te=V[$];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(ee.location,te);break;case 3:s.vertexAttrib3fv(ee.location,te);break;case 4:s.vertexAttrib4fv(ee.location,te);break;default:s.vertexAttrib1fv(ee.location,te)}}}}E()}function b(){P();for(let A in a){let N=a[A];for(let H in N){let F=N[H];for(let X in F)g(F[X].object),delete F[X];delete N[H]}delete a[A]}}function T(A){if(a[A.id]===void 0)return;let N=a[A.id];for(let H in N){let F=N[H];for(let X in F)g(F[X].object),delete F[X];delete N[H]}delete a[A.id]}function _(A){for(let N in a){let H=a[N];if(H[A.id]===void 0)continue;let F=H[A.id];for(let X in F)g(F[X].object),delete F[X];delete H[A.id]}}function P(){k(),h=!0,c!==l&&(c=l,f(c.object))}function k(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:P,resetDefaultState:k,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:M,disableUnusedAttributes:E}}function qg(s,e,t,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,g;if(i)f=s,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Yg(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,M=o||e.has("OES_texture_float"),R=v&&M,E=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:M,floatVertexTextures:R,maxSamples:E}}function Kg(s){let e=this,t=null,n=0,i=!1,r=!1,o=new jn,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,v=y*4,M=p.clippingState||null;l.value=M,M=h(g,d,v,f);for(let R=0;R!==v;++R)M[R]=t[R];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,M=f;v!==x;++v,M+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Zg(s){let e=new WeakMap;function t(o,a){return a===Za?o.mapping=bs:a===ja&&(o.mapping=Ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Za||a===ja)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ic(l.height/2);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Cs=class extends To{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xs=4,kh=[.125,.215,.35,.446,.526,.582],Ni=20,Na=new Cs,Hh=new Le,Ua=null,Oa=0,Fa=0,Li=(1+Math.sqrt(5))/2,ds=1/Li,Vh=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,Li,ds),new B(0,Li,-ds),new B(ds,0,Li),new B(-ds,0,Li),new B(Li,ds,0),new B(-Li,ds,0)],Ps=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ua=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ua,Oa,Fa),e.scissorTest=!1,no(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bs||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ua=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:lr,format:_n,colorSpace:Bt,depthBuffer:!1},i=Gh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jg(r)),this._blurMaterial=Jg(r,e,t)}return i}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,Na)}_sceneToCubeUV(e,t,n,i){let a=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Hh),h.toneMapping=gi,h.autoClear=!1;let f=new At({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),g=new et(new dn,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(Hh),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;no(i,y*v,p>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===bs||e.mapping===Ss;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;no(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Na)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Vh[(i-1)%Vh.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new et(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ni-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ni;m>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);let p=[],y=0;for(let S=0;S<Ni;++S){let z=S/x,b=Math.exp(-z*z/2);p.push(b),S===0?y+=b:S<m&&(y+=2*b)}for(let S=0;S<p.length;S++)p[S]=p[S]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let M=this._sizeLods[i],R=3*M*(i>v-xs?i-v+xs:0),E=4*(this._cubeSize-M);no(t,R,E,3*M,2*M),l.setRenderTarget(t),l.render(u,Na)}};function jg(s){let e=[],t=[],n=[],i=s,r=s-xs+1+kh.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-xs?l=kh[o-s+xs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),v=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let E=0;E<f;E++){let S=E%3*2/3-1,z=E>2?0:-1,b=[S,z,0,S+2/3,z,0,S+2/3,z+1,0,S,z,0,S+2/3,z+1,0,S,z+1,0];y.set(b,x*g*E),v.set(d,m*g*E);let T=[E,E,E,E,E,E];M.set(T,p*g*E)}let R=new xt;R.setAttribute("position",new Tt(y,x)),R.setAttribute("uv",new Tt(v,m)),R.setAttribute("faceIndex",new Tt(M,p)),e.push(R),i>xs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gh(s,e,t){let n=new ti(s,e,t);return n.texture.mapping=Wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function no(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Jg(s,e,t){let n=new Float32Array(Ni),i=new B(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Wh(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Xh(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Yc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function $g(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Za||l===ja,h=l===bs||l===Ss;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Ps(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new Ps(s));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Qg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function e0(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,M=y.length;v<M;v+=3){let R=y[v+0],E=y[v+1],S=y[v+2];d.push(R,E,E,S,S,R)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,M=y.length/3-1;v<M;v+=3){let R=v+0,E=v+1,S=v+2;d.push(R,E,E,S,S,R)}}else return;let m=new(zu(d)?wo:So)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function t0(s,e,t,n){let i=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,g){s.drawElements(r,g,a,f*l),t.update(g,r,1)}function u(f,g,x){if(x===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,x),t.update(g,r,x)}function d(f,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,x);let p=0;for(let y=0;y<x;y++)p+=g[y];t.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function n0(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function i0(s,e){return s[0]-e[0]}function s0(s,e){return Math.abs(e[1])-Math.abs(s[1])}function r0(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new bt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,x=r.get(h);if(x===void 0||x.count!==g){let A=function(){P.dispose(),r.delete(h),h.removeEventListener("dispose",A)};x!==void 0&&x.texture.dispose();let y=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],E=h.morphAttributes.normal||[],S=h.morphAttributes.color||[],z=0;y===!0&&(z=1),v===!0&&(z=2),M===!0&&(z=3);let b=h.attributes.position.count*z,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let _=new Float32Array(b*T*4*g),P=new Mo(_,b,T,g);P.type=Jn,P.needsUpdate=!0;let k=z*4;for(let N=0;N<g;N++){let H=R[N],F=E[N],X=S[N],Y=b*T*4*N;for(let V=0;V<H.count;V++){let $=V*k;y===!0&&(o.fromBufferAttribute(H,V),_[Y+$+0]=o.x,_[Y+$+1]=o.y,_[Y+$+2]=o.z,_[Y+$+3]=0),v===!0&&(o.fromBufferAttribute(F,V),_[Y+$+4]=o.x,_[Y+$+5]=o.y,_[Y+$+6]=o.z,_[Y+$+7]=0),M===!0&&(o.fromBufferAttribute(X,V),_[Y+$+8]=o.x,_[Y+$+9]=o.y,_[Y+$+10]=o.z,_[Y+$+11]=X.itemSize===4?o.w:1)}}x={count:g,texture:P,size:new Ie(b,T)},r.set(h,x),h.addEventListener("dispose",A)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",d),u.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let v=0;v<f;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<f;v++){let M=g[v];M[0]=v,M[1]=d[v]}g.sort(s0);for(let v=0;v<8;v++)v<f&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(i0);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let M=a[v],R=M[0],E=M[1];R!==Number.MAX_SAFE_INTEGER&&E?(x&&h.getAttribute("morphTarget"+v)!==x[R]&&h.setAttribute("morphTarget"+v,x[R]),m&&h.getAttribute("morphNormal"+v)!==m[R]&&h.setAttribute("morphNormal"+v,m[R]),i[v]=E,p+=E):(x&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),i[v]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function o0(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ao=class extends Kt{constructor(e,t,n,i,r,o,a,l,c,h){if(h=h!==void 0?h:Oi,h!==Oi&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Oi&&(n=fi),n===void 0&&h===ws&&(n=Ui),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ot,this.minFilter=l!==void 0?l:Ot,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gu=new Kt,Wu=new Ao(1,1);Wu.compareFunction=Bu;var Xu=new Mo,qu=new tc,Yu=new Eo,qh=[],Yh=[],Kh=new Float32Array(16),Zh=new Float32Array(9),jh=new Float32Array(4);function zs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=qh[i];if(r===void 0&&(r=new Float32Array(i),qh[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function zt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function kt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Yo(s,e){let t=Yh[e];t===void 0&&(t=new Int32Array(e),Yh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function a0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function c0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2fv(this.addr,e),kt(t,e)}}function l0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;s.uniform3fv(this.addr,e),kt(t,e)}}function h0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4fv(this.addr,e),kt(t,e)}}function u0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;jh.set(n),s.uniformMatrix2fv(this.addr,!1,jh),kt(t,n)}}function d0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;Zh.set(n),s.uniformMatrix3fv(this.addr,!1,Zh),kt(t,n)}}function f0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;Kh.set(n),s.uniformMatrix4fv(this.addr,!1,Kh),kt(t,n)}}function p0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function m0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2iv(this.addr,e),kt(t,e)}}function g0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3iv(this.addr,e),kt(t,e)}}function x0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4iv(this.addr,e),kt(t,e)}}function _0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function y0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2uiv(this.addr,e),kt(t,e)}}function v0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3uiv(this.addr,e),kt(t,e)}}function M0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4uiv(this.addr,e),kt(t,e)}}function b0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Wu:Gu;t.setTexture2D(e||r,i)}function S0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||qu,i)}function w0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Yu,i)}function T0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Xu,i)}function E0(s){switch(s){case 5126:return a0;case 35664:return c0;case 35665:return l0;case 35666:return h0;case 35674:return u0;case 35675:return d0;case 35676:return f0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return g0;case 35669:case 35673:return x0;case 5125:return _0;case 36294:return y0;case 36295:return v0;case 36296:return M0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return T0}}function A0(s,e){s.uniform1fv(this.addr,e)}function R0(s,e){let t=zs(e,this.size,2);s.uniform2fv(this.addr,t)}function C0(s,e){let t=zs(e,this.size,3);s.uniform3fv(this.addr,t)}function P0(s,e){let t=zs(e,this.size,4);s.uniform4fv(this.addr,t)}function I0(s,e){let t=zs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function L0(s,e){let t=zs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function D0(s,e){let t=zs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function N0(s,e){s.uniform1iv(this.addr,e)}function U0(s,e){s.uniform2iv(this.addr,e)}function O0(s,e){s.uniform3iv(this.addr,e)}function F0(s,e){s.uniform4iv(this.addr,e)}function B0(s,e){s.uniform1uiv(this.addr,e)}function z0(s,e){s.uniform2uiv(this.addr,e)}function k0(s,e){s.uniform3uiv(this.addr,e)}function H0(s,e){s.uniform4uiv(this.addr,e)}function V0(s,e,t){let n=this.cache,i=e.length,r=Yo(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Gu,r[o])}function G0(s,e,t){let n=this.cache,i=e.length,r=Yo(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||qu,r[o])}function W0(s,e,t){let n=this.cache,i=e.length,r=Yo(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Yu,r[o])}function X0(s,e,t){let n=this.cache,i=e.length,r=Yo(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Xu,r[o])}function q0(s){switch(s){case 5126:return A0;case 35664:return R0;case 35665:return C0;case 35666:return P0;case 35674:return I0;case 35675:return L0;case 35676:return D0;case 5124:case 35670:return N0;case 35667:case 35671:return U0;case 35668:case 35672:return O0;case 35669:case 35673:return F0;case 5125:return B0;case 36294:return z0;case 36295:return k0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}var sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=E0(t.type)}},rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q0(t.type)}},oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Ba=/(\w+)(\])?(\[|\.)?/g;function Jh(s,e){s.seq.push(e),s.map[e.id]=e}function Y0(s,e,t){let n=s.name,i=n.length;for(Ba.lastIndex=0;;){let r=Ba.exec(n),o=Ba.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Jh(t,c===void 0?new sc(a,s,e):new rc(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new oc(a),Jh(t,u)),t=u}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Y0(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function $h(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var K0=37297,Z0=0;function j0(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function J0(s){let e=ht.getPrimaries(ht.workingColorSpace),t=ht.getPrimaries(s),n;switch(e===t?n="":e===go&&t===mo?n="LinearDisplayP3ToLinearSRGB":e===mo&&t===go&&(n="LinearSRGBToLinearDisplayP3"),s){case Bt:case qo:return[n,"LinearTransferOETF"];case ct:case Xc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Qh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+j0(s.getShaderSource(e),o)}else return i}function $0(s,e){let t=J0(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Q0(s,e){let t;switch(e){case tf:t="Linear";break;case nf:t="Reinhard";break;case sf:t="OptimizedCineon";break;case zc:t="ACESFilmic";break;case of:t="AgX";break;case rf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ex(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(_s).join(`
`)}function tx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(_s).join(`
`)}function nx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ix(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function _s(s){return s!==""}function eu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(s){return s.replace(sx,ox)}var rx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ox(s,e){let t=Qe[e];if(t===void 0){let n=rx.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ac(t)}var ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nu(s){return s.replace(ax,cx)}function cx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function iu(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function lx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Au?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Fc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function hx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case bs:case Ss:e="ENVMAP_TYPE_CUBE";break;case Wo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ux(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ss&&(e="ENVMAP_MODE_REFRACTION"),e}function dx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Bc:e="ENVMAP_BLENDING_MULTIPLY";break;case Qd:e="ENVMAP_BLENDING_MIX";break;case ef:e="ENVMAP_BLENDING_ADD";break}return e}function fx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function px(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=lx(t),c=hx(t),h=ux(t),u=dx(t),d=fx(t),f=t.isWebGL2?"":ex(t),g=tx(t),x=nx(r),m=i.createProgram(),p,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(_s).join(`
`),p.length>0&&(p+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(_s).join(`
`),y.length>0&&(y+=`
`)):(p=[iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),y=[f,iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==gi?Q0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,$0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_s).join(`
`)),o=ac(o),o=eu(o,t),o=tu(o,t),a=ac(a),a=eu(a,t),a=tu(a,t),o=nu(o),a=nu(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let M=v+p+o,R=v+y+a,E=$h(i,i.VERTEX_SHADER,M),S=$h(i,i.FRAGMENT_SHADER,R);i.attachShader(m,E),i.attachShader(m,S),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function z(P){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(m).trim(),A=i.getShaderInfoLog(E).trim(),N=i.getShaderInfoLog(S).trim(),H=!0,F=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,E,S);else{let X=Qh(i,E,"vertex"),Y=Qh(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+k+`
`+X+`
`+Y)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(A===""||N==="")&&(F=!1);F&&(P.diagnostics={runnable:H,programLog:k,vertexShader:{log:A,prefix:p},fragmentShader:{log:N,prefix:y}})}i.deleteShader(E),i.deleteShader(S),b=new Ms(i,m),T=ix(i,m)}let b;this.getUniforms=function(){return b===void 0&&z(this),b};let T;this.getAttributes=function(){return T===void 0&&z(this),T};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(m,K0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=S,this}var mx=0,cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lc(e),t.set(e,n)),n}},lc=class{constructor(e){this.id=mx++,this.code=e,this.usedTimes=0}};function gx(s,e,t,n,i,r,o){let a=new bo,l=new cc,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return b===0?"uv":`uv${b}`}function m(b,T,_,P,k){let A=P.fog,N=k.geometry,H=b.isMeshStandardMaterial?P.environment:null,F=(b.isMeshStandardMaterial?t:e).get(b.envMap||H),X=F&&F.mapping===Wo?F.image.height:null,Y=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let V=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,$=V!==void 0?V.length:0,ee=0;N.morphAttributes.position!==void 0&&(ee=1),N.morphAttributes.normal!==void 0&&(ee=2),N.morphAttributes.color!==void 0&&(ee=3);let G,te,ue,me;if(Y){let Ct=On[Y];G=Ct.vertexShader,te=Ct.fragmentShader}else G=b.vertexShader,te=b.fragmentShader,l.update(b),ue=l.getVertexShaderID(b),me=l.getFragmentShaderID(b);let ye=s.getRenderTarget(),Re=k.isInstancedMesh===!0,Ne=k.isBatchedMesh===!0,Ee=!!b.map,Ve=!!b.matcap,Q=!!F,Ke=!!b.aoMap,Ce=!!b.lightMap,Oe=!!b.bumpMap,be=!!b.normalMap,it=!!b.displacementMap,Ge=!!b.emissiveMap,L=!!b.metalnessMap,C=!!b.roughnessMap,w=b.anisotropy>0,D=b.clearcoat>0,O=b.iridescence>0,U=b.sheen>0,Z=b.transmission>0,K=w&&!!b.anisotropyMap,J=D&&!!b.clearcoatMap,oe=D&&!!b.clearcoatNormalMap,ne=D&&!!b.clearcoatRoughnessMap,se=O&&!!b.iridescenceMap,de=O&&!!b.iridescenceThicknessMap,pe=U&&!!b.sheenColorMap,_e=U&&!!b.sheenRoughnessMap,fe=!!b.specularMap,he=!!b.specularColorMap,Ae=!!b.specularIntensityMap,De=Z&&!!b.transmissionMap,$e=Z&&!!b.thicknessMap,Xe=!!b.gradientMap,ve=!!b.alphaMap,W=b.alphaTest>0,ge=!!b.alphaHash,xe=!!b.extensions,Ue=!!N.attributes.uv1,Be=!!N.attributes.uv2,mt=!!N.attributes.uv3,lt=gi;return b.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(lt=s.toneMapping),{isWebGL2:h,shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:G,fragmentShader:te,defines:b.defines,customVertexShaderID:ue,customFragmentShaderID:me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ne,instancing:Re,instancingColor:Re&&k.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:ye===null?s.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Bt,map:Ee,matcap:Ve,envMap:Q,envMapMode:Q&&F.mapping,envMapCubeUVHeight:X,aoMap:Ke,lightMap:Ce,bumpMap:Oe,normalMap:be,displacementMap:d&&it,emissiveMap:Ge,normalMapObjectSpace:be&&b.normalMapType===Mf,normalMapTangentSpace:be&&b.normalMapType===Wc,metalnessMap:L,roughnessMap:C,anisotropy:w,anisotropyMap:K,clearcoat:D,clearcoatMap:J,clearcoatNormalMap:oe,clearcoatRoughnessMap:ne,iridescence:O,iridescenceMap:se,iridescenceThicknessMap:de,sheen:U,sheenColorMap:pe,sheenRoughnessMap:_e,specularMap:fe,specularColorMap:he,specularIntensityMap:Ae,transmission:Z,transmissionMap:De,thicknessMap:$e,gradientMap:Xe,opaque:b.transparent===!1&&b.blending===ys,alphaMap:ve,alphaTest:W,alphaHash:ge,combine:b.combine,mapUv:Ee&&x(b.map.channel),aoMapUv:Ke&&x(b.aoMap.channel),lightMapUv:Ce&&x(b.lightMap.channel),bumpMapUv:Oe&&x(b.bumpMap.channel),normalMapUv:be&&x(b.normalMap.channel),displacementMapUv:it&&x(b.displacementMap.channel),emissiveMapUv:Ge&&x(b.emissiveMap.channel),metalnessMapUv:L&&x(b.metalnessMap.channel),roughnessMapUv:C&&x(b.roughnessMap.channel),anisotropyMapUv:K&&x(b.anisotropyMap.channel),clearcoatMapUv:J&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:_e&&x(b.sheenRoughnessMap.channel),specularMapUv:fe&&x(b.specularMap.channel),specularColorMapUv:he&&x(b.specularColorMap.channel),specularIntensityMapUv:Ae&&x(b.specularIntensityMap.channel),transmissionMapUv:De&&x(b.transmissionMap.channel),thicknessMapUv:$e&&x(b.thicknessMap.channel),alphaMapUv:ve&&x(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(be||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:Ue,vertexUv2s:Be,vertexUv3s:mt,pointsUvs:k.isPoints===!0&&!!N.attributes.uv&&(Ee||ve),fog:!!A,useFog:b.fog===!0,fogExp2:A&&A.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:k.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ee,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&_.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Ee&&b.map.isVideoTexture===!0&&ht.getTransfer(b.map.colorSpace)===St,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Nt,flipSided:b.side===Wt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:xe&&b.extensions.derivatives===!0,extensionFragDepth:xe&&b.extensions.fragDepth===!0,extensionDrawBuffers:xe&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:xe&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xe&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let _ in b.defines)T.push(_),T.push(b.defines[_]);return b.isRawShaderMaterial===!1&&(y(T,b),v(T,b),T.push(s.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function y(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function v(b,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function M(b){let T=g[b.type],_;if(T){let P=On[T];_=rp.clone(P.uniforms)}else _=b.uniforms;return _}function R(b,T){let _;for(let P=0,k=c.length;P<k;P++){let A=c[P];if(A.cacheKey===T){_=A,++_.usedTimes;break}}return _===void 0&&(_=new px(s,T,b,r),c.push(_)),_}function E(b){if(--b.usedTimes===0){let T=c.indexOf(b);c[T]=c[c.length-1],c.pop(),b.destroy()}}function S(b){l.remove(b)}function z(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:R,releaseProgram:E,releaseShaderCache:S,programs:c,dispose:z}}function xx(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function _x(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function su(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ru(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,x,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||_x),n.length>1&&n.sort(d||su),i.length>1&&i.sort(d||su)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function yx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new ru,s.set(n,[o])):i>=r.length?(o=new ru,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function vx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Le};break;case"SpotLight":t={position:new B,direction:new B,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new B,halfWidth:new B,halfHeight:new B};break}return s[e.id]=t,t}}}function Mx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var bx=0;function Sx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function wx(s,e){let t=new vx,n=Mx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new B);let r=new B,o=new Je,a=new Je;function l(h,u){let d=0,f=0,g=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let x=0,m=0,p=0,y=0,v=0,M=0,R=0,E=0,S=0,z=0,b=0;h.sort(Sx);let T=u===!0?Math.PI:1;for(let P=0,k=h.length;P<k;P++){let A=h[P],N=A.color,H=A.intensity,F=A.distance,X=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)d+=N.r*H*T,f+=N.g*H*T,g+=N.b*H*T;else if(A.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(A.sh.coefficients[Y],H);b++}else if(A.isDirectionalLight){let Y=t.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity*T),A.castShadow){let V=A.shadow,$=n.get(A);$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.directionalShadow[x]=$,i.directionalShadowMap[x]=X,i.directionalShadowMatrix[x]=A.shadow.matrix,M++}i.directional[x]=Y,x++}else if(A.isSpotLight){let Y=t.get(A);Y.position.setFromMatrixPosition(A.matrixWorld),Y.color.copy(N).multiplyScalar(H*T),Y.distance=F,Y.coneCos=Math.cos(A.angle),Y.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),Y.decay=A.decay,i.spot[p]=Y;let V=A.shadow;if(A.map&&(i.spotLightMap[S]=A.map,S++,V.updateMatrices(A),A.castShadow&&z++),i.spotLightMatrix[p]=V.matrix,A.castShadow){let $=n.get(A);$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.spotShadow[p]=$,i.spotShadowMap[p]=X,E++}p++}else if(A.isRectAreaLight){let Y=t.get(A);Y.color.copy(N).multiplyScalar(H),Y.halfWidth.set(A.width*.5,0,0),Y.halfHeight.set(0,A.height*.5,0),i.rectArea[y]=Y,y++}else if(A.isPointLight){let Y=t.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity*T),Y.distance=A.distance,Y.decay=A.decay,A.castShadow){let V=A.shadow,$=n.get(A);$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,i.pointShadow[m]=$,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=A.shadow.matrix,R++}i.point[m]=Y,m++}else if(A.isHemisphereLight){let Y=t.get(A);Y.skyColor.copy(A.color).multiplyScalar(H*T),Y.groundColor.copy(A.groundColor).multiplyScalar(H*T),i.hemi[v]=Y,v++}}y>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=g;let _=i.hash;(_.directionalLength!==x||_.pointLength!==m||_.spotLength!==p||_.rectAreaLength!==y||_.hemiLength!==v||_.numDirectionalShadows!==M||_.numPointShadows!==R||_.numSpotShadows!==E||_.numSpotMaps!==S||_.numLightProbes!==b)&&(i.directional.length=x,i.spot.length=p,i.rectArea.length=y,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=E+S-z,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=b,_.directionalLength=x,_.pointLength=m,_.spotLength=p,_.rectAreaLength=y,_.hemiLength=v,_.numDirectionalShadows=M,_.numPointShadows=R,_.numSpotShadows=E,_.numSpotMaps=S,_.numLightProbes=b,i.version=bx++)}function c(h,u){let d=0,f=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let y=0,v=h.length;y<v;y++){let M=h[y];if(M.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),d++}else if(M.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),a.identity(),o.copy(M.matrixWorld),o.premultiply(p),a.extractRotation(o),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:i}}function ou(s,e){let t=new wx(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Tx(s,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new ou(s,e),t.set(r,[l])):o>=a.length?(l=new ou(s,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var hc=class extends on{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uc=class extends on{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ax=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Rx(s,e,t){let n=new ur,i=new Ie,r=new Ie,o=new bt,a=new hc({depthPacking:vf}),l=new uc,c={},h=t.maxTextureSize,u={[Bn]:Wt,[Wt]:Bn,[Nt]:Nt},d=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:Ex,fragmentShader:Ax}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new xt;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new et(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let p=this.type;this.render=function(E,S,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=s.getRenderTarget(),T=s.getActiveCubeFace(),_=s.getActiveMipmapLevel(),P=s.state;P.setBlending(mi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let k=p!==Zn&&this.type===Zn,A=p===Zn&&this.type!==Zn;for(let N=0,H=E.length;N<H;N++){let F=E[N],X=F.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let Y=X.getFrameExtents();if(i.multiply(Y),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Y.x),i.x=r.x*Y.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Y.y),i.y=r.y*Y.y,X.mapSize.y=r.y)),X.map===null||k===!0||A===!0){let $=this.type!==Zn?{minFilter:Ot,magFilter:Ot}:{};X.map!==null&&X.map.dispose(),X.map=new ti(i.x,i.y,$),X.map.texture.name=F.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let V=X.getViewportCount();for(let $=0;$<V;$++){let ee=X.getViewport($);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),P.viewport(o),X.updateMatrices(F,$),n=X.getFrustum(),M(S,z,X.camera,F,this.type)}X.isPointLightShadow!==!0&&this.type===Zn&&y(X,z),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,T,_)};function y(E,S){let z=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ti(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(S,null,z,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(S,null,z,f,x,null)}function v(E,S,z,b){let T=null,_=z.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(_!==void 0)T=_;else if(T=z.isPointLight===!0?l:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let P=T.uuid,k=S.uuid,A=c[P];A===void 0&&(A={},c[P]=A);let N=A[k];N===void 0&&(N=T.clone(),A[k]=N,S.addEventListener("dispose",R)),T=N}if(T.visible=S.visible,T.wireframe=S.wireframe,b===Zn?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:u[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,z.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=s.properties.get(T);P.light=z}return T}function M(E,S,z,b,T){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===Zn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,E.matrixWorld);let k=e.update(E),A=E.material;if(Array.isArray(A)){let N=k.groups;for(let H=0,F=N.length;H<F;H++){let X=N[H],Y=A[X.materialIndex];if(Y&&Y.visible){let V=v(E,Y,b,T);E.onBeforeShadow(s,E,S,z,k,V,X),s.renderBufferDirect(z,null,k,V,E,X),E.onAfterShadow(s,E,S,z,k,V,X)}}}else if(A.visible){let N=v(E,A,b,T);E.onBeforeShadow(s,E,S,z,k,N,null),s.renderBufferDirect(z,null,k,N,E,null),E.onAfterShadow(s,E,S,z,k,N,null)}}let P=E.children;for(let k=0,A=P.length;k<A;k++)M(P[k],S,z,b,T)}function R(E){E.target.removeEventListener("dispose",R);for(let z in c){let b=c[z],T=E.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}function Cx(s,e,t){let n=t.isWebGL2;function i(){let W=!1,ge=new bt,xe=null,Ue=new bt(0,0,0,0);return{setMask:function(Be){xe!==Be&&!W&&(s.colorMask(Be,Be,Be,Be),xe=Be)},setLocked:function(Be){W=Be},setClear:function(Be,mt,lt,It,Ct){Ct===!0&&(Be*=It,mt*=It,lt*=It),ge.set(Be,mt,lt,It),Ue.equals(ge)===!1&&(s.clearColor(Be,mt,lt,It),Ue.copy(ge))},reset:function(){W=!1,xe=null,Ue.set(-1,0,0,0)}}}function r(){let W=!1,ge=null,xe=null,Ue=null;return{setTest:function(Be){Be?Ne(s.DEPTH_TEST):Ee(s.DEPTH_TEST)},setMask:function(Be){ge!==Be&&!W&&(s.depthMask(Be),ge=Be)},setFunc:function(Be){if(xe!==Be){switch(Be){case qd:s.depthFunc(s.NEVER);break;case Yd:s.depthFunc(s.ALWAYS);break;case Kd:s.depthFunc(s.LESS);break;case ho:s.depthFunc(s.LEQUAL);break;case Zd:s.depthFunc(s.EQUAL);break;case jd:s.depthFunc(s.GEQUAL);break;case Jd:s.depthFunc(s.GREATER);break;case $d:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=Be}},setLocked:function(Be){W=Be},setClear:function(Be){Ue!==Be&&(s.clearDepth(Be),Ue=Be)},reset:function(){W=!1,ge=null,xe=null,Ue=null}}}function o(){let W=!1,ge=null,xe=null,Ue=null,Be=null,mt=null,lt=null,It=null,Ct=null;return{setTest:function(st){W||(st?Ne(s.STENCIL_TEST):Ee(s.STENCIL_TEST))},setMask:function(st){ge!==st&&!W&&(s.stencilMask(st),ge=st)},setFunc:function(st,Ht,$t){(xe!==st||Ue!==Ht||Be!==$t)&&(s.stencilFunc(st,Ht,$t),xe=st,Ue=Ht,Be=$t)},setOp:function(st,Ht,$t){(mt!==st||lt!==Ht||It!==$t)&&(s.stencilOp(st,Ht,$t),mt=st,lt=Ht,It=$t)},setLocked:function(st){W=st},setClear:function(st){Ct!==st&&(s.clearStencil(st),Ct=st)},reset:function(){W=!1,ge=null,xe=null,Ue=null,Be=null,mt=null,lt=null,It=null,Ct=null}}}let a=new i,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,x=[],m=null,p=!1,y=null,v=null,M=null,R=null,E=null,S=null,z=null,b=new Le(0,0,0),T=0,_=!1,P=null,k=null,A=null,N=null,H=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Y=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=Y>=2);let $=null,ee={},G=s.getParameter(s.SCISSOR_BOX),te=s.getParameter(s.VIEWPORT),ue=new bt().fromArray(G),me=new bt().fromArray(te);function ye(W,ge,xe,Ue){let Be=new Uint8Array(4),mt=s.createTexture();s.bindTexture(W,mt),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let lt=0;lt<xe;lt++)n&&(W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY)?s.texImage3D(ge,0,s.RGBA,1,1,Ue,0,s.RGBA,s.UNSIGNED_BYTE,Be):s.texImage2D(ge+lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Be);return mt}let Re={};Re[s.TEXTURE_2D]=ye(s.TEXTURE_2D,s.TEXTURE_2D,1),Re[s.TEXTURE_CUBE_MAP]=ye(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Re[s.TEXTURE_2D_ARRAY]=ye(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Re[s.TEXTURE_3D]=ye(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ne(s.DEPTH_TEST),l.setFunc(ho),Ge(!1),L(Gl),Ne(s.CULL_FACE),be(mi);function Ne(W){d[W]!==!0&&(s.enable(W),d[W]=!0)}function Ee(W){d[W]!==!1&&(s.disable(W),d[W]=!1)}function Ve(W,ge){return f[W]!==ge?(s.bindFramebuffer(W,ge),f[W]=ge,n&&(W===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ge),W===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ge)),!0):!1}function Q(W,ge){let xe=x,Ue=!1;if(W)if(xe=g.get(ge),xe===void 0&&(xe=[],g.set(ge,xe)),W.isWebGLMultipleRenderTargets){let Be=W.texture;if(xe.length!==Be.length||xe[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,lt=Be.length;mt<lt;mt++)xe[mt]=s.COLOR_ATTACHMENT0+mt;xe.length=Be.length,Ue=!0}}else xe[0]!==s.COLOR_ATTACHMENT0&&(xe[0]=s.COLOR_ATTACHMENT0,Ue=!0);else xe[0]!==s.BACK&&(xe[0]=s.BACK,Ue=!0);Ue&&(t.isWebGL2?s.drawBuffers(xe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(xe))}function Ke(W){return m!==W?(s.useProgram(W),m=W,!0):!1}let Ce={[Di]:s.FUNC_ADD,[Id]:s.FUNC_SUBTRACT,[Ld]:s.FUNC_REVERSE_SUBTRACT};if(n)Ce[Yl]=s.MIN,Ce[Kl]=s.MAX;else{let W=e.get("EXT_blend_minmax");W!==null&&(Ce[Yl]=W.MIN_EXT,Ce[Kl]=W.MAX_EXT)}let Oe={[Dd]:s.ZERO,[Nd]:s.ONE,[Ud]:s.SRC_COLOR,[Ya]:s.SRC_ALPHA,[Hd]:s.SRC_ALPHA_SATURATE,[zd]:s.DST_COLOR,[Fd]:s.DST_ALPHA,[Od]:s.ONE_MINUS_SRC_COLOR,[Ka]:s.ONE_MINUS_SRC_ALPHA,[kd]:s.ONE_MINUS_DST_COLOR,[Bd]:s.ONE_MINUS_DST_ALPHA,[Vd]:s.CONSTANT_COLOR,[Gd]:s.ONE_MINUS_CONSTANT_COLOR,[Wd]:s.CONSTANT_ALPHA,[Xd]:s.ONE_MINUS_CONSTANT_ALPHA};function be(W,ge,xe,Ue,Be,mt,lt,It,Ct,st){if(W===mi){p===!0&&(Ee(s.BLEND),p=!1);return}if(p===!1&&(Ne(s.BLEND),p=!0),W!==Pd){if(W!==y||st!==_){if((v!==Di||E!==Di)&&(s.blendEquation(s.FUNC_ADD),v=Di,E=Di),st)switch(W){case ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wl:s.blendFunc(s.ONE,s.ONE);break;case Xl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ql:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Xl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ql:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}M=null,R=null,S=null,z=null,b.set(0,0,0),T=0,y=W,_=st}return}Be=Be||ge,mt=mt||xe,lt=lt||Ue,(ge!==v||Be!==E)&&(s.blendEquationSeparate(Ce[ge],Ce[Be]),v=ge,E=Be),(xe!==M||Ue!==R||mt!==S||lt!==z)&&(s.blendFuncSeparate(Oe[xe],Oe[Ue],Oe[mt],Oe[lt]),M=xe,R=Ue,S=mt,z=lt),(It.equals(b)===!1||Ct!==T)&&(s.blendColor(It.r,It.g,It.b,Ct),b.copy(It),T=Ct),y=W,_=!1}function it(W,ge){W.side===Nt?Ee(s.CULL_FACE):Ne(s.CULL_FACE);let xe=W.side===Wt;ge&&(xe=!xe),Ge(xe),W.blending===ys&&W.transparent===!1?be(mi):be(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),l.setFunc(W.depthFunc),l.setTest(W.depthTest),l.setMask(W.depthWrite),a.setMask(W.colorWrite);let Ue=W.stencilWrite;c.setTest(Ue),Ue&&(c.setMask(W.stencilWriteMask),c.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),c.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),w(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Ne(s.SAMPLE_ALPHA_TO_COVERAGE):Ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(W){P!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),P=W)}function L(W){W!==Rd?(Ne(s.CULL_FACE),W!==k&&(W===Gl?s.cullFace(s.BACK):W===Cd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ee(s.CULL_FACE),k=W}function C(W){W!==A&&(X&&s.lineWidth(W),A=W)}function w(W,ge,xe){W?(Ne(s.POLYGON_OFFSET_FILL),(N!==ge||H!==xe)&&(s.polygonOffset(ge,xe),N=ge,H=xe)):Ee(s.POLYGON_OFFSET_FILL)}function D(W){W?Ne(s.SCISSOR_TEST):Ee(s.SCISSOR_TEST)}function O(W){W===void 0&&(W=s.TEXTURE0+F-1),$!==W&&(s.activeTexture(W),$=W)}function U(W,ge,xe){xe===void 0&&($===null?xe=s.TEXTURE0+F-1:xe=$);let Ue=ee[xe];Ue===void 0&&(Ue={type:void 0,texture:void 0},ee[xe]=Ue),(Ue.type!==W||Ue.texture!==ge)&&($!==xe&&(s.activeTexture(xe),$=xe),s.bindTexture(W,ge||Re[W]),Ue.type=W,Ue.texture=ge)}function Z(){let W=ee[$];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function J(){try{s.compressedTexImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function oe(){try{s.texSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ne(){try{s.texSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function se(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function de(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{s.texStorage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _e(){try{s.texStorage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function fe(){try{s.texImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function he(){try{s.texImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(W){ue.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),ue.copy(W))}function De(W){me.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),me.copy(W))}function $e(W,ge){let xe=u.get(ge);xe===void 0&&(xe=new WeakMap,u.set(ge,xe));let Ue=xe.get(W);Ue===void 0&&(Ue=s.getUniformBlockIndex(ge,W.name),xe.set(W,Ue))}function Xe(W,ge){let Ue=u.get(ge).get(W);h.get(ge)!==Ue&&(s.uniformBlockBinding(ge,Ue,W.__bindingPointIndex),h.set(ge,Ue))}function ve(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},$=null,ee={},f={},g=new WeakMap,x=[],m=null,p=!1,y=null,v=null,M=null,R=null,E=null,S=null,z=null,b=new Le(0,0,0),T=0,_=!1,P=null,k=null,A=null,N=null,H=null,ue.set(0,0,s.canvas.width,s.canvas.height),me.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ne,disable:Ee,bindFramebuffer:Ve,drawBuffers:Q,useProgram:Ke,setBlending:be,setMaterial:it,setFlipSided:Ge,setCullFace:L,setLineWidth:C,setPolygonOffset:w,setScissorTest:D,activeTexture:O,bindTexture:U,unbindTexture:Z,compressedTexImage2D:K,compressedTexImage3D:J,texImage2D:fe,texImage3D:he,updateUBOMapping:$e,uniformBlockBinding:Xe,texStorage2D:pe,texStorage3D:_e,texSubImage2D:oe,texSubImage3D:ne,compressedTexSubImage2D:se,compressedTexSubImage3D:de,scissor:Ae,viewport:De,reset:ve}}function Px(s,e,t,n,i,r,o){let a=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,C){return f?new OffscreenCanvas(L,C):hr("canvas")}function x(L,C,w,D){let O=1;if((L.width>D||L.height>D)&&(O=D/Math.max(L.width,L.height)),O<1||C===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){let U=C?_o:Math.floor,Z=U(O*L.width),K=U(O*L.height);u===void 0&&(u=g(Z,K));let J=w?g(Z,K):u;return J.width=Z,J.height=K,J.getContext("2d").drawImage(L,0,0,Z,K),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+Z+"x"+K+")."),J}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function m(L){return Qa(L.width)&&Qa(L.height)}function p(L){return a?!1:L.wrapS!==un||L.wrapT!==un||L.minFilter!==Ot&&L.minFilter!==tn}function y(L,C){return L.generateMipmaps&&C&&L.minFilter!==Ot&&L.minFilter!==tn}function v(L){s.generateMipmap(L)}function M(L,C,w,D,O=!1){if(a===!1)return C;if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let U=C;if(C===s.RED&&(w===s.FLOAT&&(U=s.R32F),w===s.HALF_FLOAT&&(U=s.R16F),w===s.UNSIGNED_BYTE&&(U=s.R8)),C===s.RED_INTEGER&&(w===s.UNSIGNED_BYTE&&(U=s.R8UI),w===s.UNSIGNED_SHORT&&(U=s.R16UI),w===s.UNSIGNED_INT&&(U=s.R32UI),w===s.BYTE&&(U=s.R8I),w===s.SHORT&&(U=s.R16I),w===s.INT&&(U=s.R32I)),C===s.RG&&(w===s.FLOAT&&(U=s.RG32F),w===s.HALF_FLOAT&&(U=s.RG16F),w===s.UNSIGNED_BYTE&&(U=s.RG8)),C===s.RGBA){let Z=O?po:ht.getTransfer(D);w===s.FLOAT&&(U=s.RGBA32F),w===s.HALF_FLOAT&&(U=s.RGBA16F),w===s.UNSIGNED_BYTE&&(U=Z===St?s.SRGB8_ALPHA8:s.RGBA8),w===s.UNSIGNED_SHORT_4_4_4_4&&(U=s.RGBA4),w===s.UNSIGNED_SHORT_5_5_5_1&&(U=s.RGB5_A1)}return(U===s.R16F||U===s.R32F||U===s.RG16F||U===s.RG32F||U===s.RGBA16F||U===s.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function R(L,C,w){return y(L,w)===!0||L.isFramebufferTexture&&L.minFilter!==Ot&&L.minFilter!==tn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function E(L){return L===Ot||L===uo||L===tr?s.NEAREST:s.LINEAR}function S(L){let C=L.target;C.removeEventListener("dispose",S),b(C),C.isVideoTexture&&h.delete(C)}function z(L){let C=L.target;C.removeEventListener("dispose",z),_(C)}function b(L){let C=n.get(L);if(C.__webglInit===void 0)return;let w=L.source,D=d.get(w);if(D){let O=D[C.__cacheKey];O.usedTimes--,O.usedTimes===0&&T(L),Object.keys(D).length===0&&d.delete(w)}n.remove(L)}function T(L){let C=n.get(L);s.deleteTexture(C.__webglTexture);let w=L.source,D=d.get(w);delete D[C.__cacheKey],o.memory.textures--}function _(L){let C=L.texture,w=n.get(L),D=n.get(C);if(D.__webglTexture!==void 0&&(s.deleteTexture(D.__webglTexture),o.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(w.__webglFramebuffer[O]))for(let U=0;U<w.__webglFramebuffer[O].length;U++)s.deleteFramebuffer(w.__webglFramebuffer[O][U]);else s.deleteFramebuffer(w.__webglFramebuffer[O]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[O])}else{if(Array.isArray(w.__webglFramebuffer))for(let O=0;O<w.__webglFramebuffer.length;O++)s.deleteFramebuffer(w.__webglFramebuffer[O]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let O=0;O<w.__webglColorRenderbuffer.length;O++)w.__webglColorRenderbuffer[O]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[O]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let O=0,U=C.length;O<U;O++){let Z=n.get(C[O]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(C[O])}n.remove(C),n.remove(L)}let P=0;function k(){P=0}function A(){let L=P;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),P+=1,L}function N(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function H(L,C){let w=n.get(L);if(L.isVideoTexture&&it(L),L.isRenderTargetTexture===!1&&L.version>0&&w.__version!==L.version){let D=L.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(w,L,C);return}}t.bindTexture(s.TEXTURE_2D,w.__webglTexture,s.TEXTURE0+C)}function F(L,C){let w=n.get(L);if(L.version>0&&w.__version!==L.version){ue(w,L,C);return}t.bindTexture(s.TEXTURE_2D_ARRAY,w.__webglTexture,s.TEXTURE0+C)}function X(L,C){let w=n.get(L);if(L.version>0&&w.__version!==L.version){ue(w,L,C);return}t.bindTexture(s.TEXTURE_3D,w.__webglTexture,s.TEXTURE0+C)}function Y(L,C){let w=n.get(L);if(L.version>0&&w.__version!==L.version){me(w,L,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+C)}let V={[Qn]:s.REPEAT,[un]:s.CLAMP_TO_EDGE,[cr]:s.MIRRORED_REPEAT},$={[Ot]:s.NEAREST,[uo]:s.NEAREST_MIPMAP_NEAREST,[tr]:s.NEAREST_MIPMAP_LINEAR,[tn]:s.LINEAR,[kc]:s.LINEAR_MIPMAP_NEAREST,[_i]:s.LINEAR_MIPMAP_LINEAR},ee={[bf]:s.NEVER,[Rf]:s.ALWAYS,[Sf]:s.LESS,[Bu]:s.LEQUAL,[wf]:s.EQUAL,[Af]:s.GEQUAL,[Tf]:s.GREATER,[Ef]:s.NOTEQUAL};function G(L,C,w){if(w?(s.texParameteri(L,s.TEXTURE_WRAP_S,V[C.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,V[C.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,V[C.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,$[C.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,$[C.minFilter])):(s.texParameteri(L,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(L,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(C.wrapS!==un||C.wrapT!==un)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(L,s.TEXTURE_MAG_FILTER,E(C.magFilter)),s.texParameteri(L,s.TEXTURE_MIN_FILTER,E(C.minFilter)),C.minFilter!==Ot&&C.minFilter!==tn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),C.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,ee[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");if(C.magFilter===Ot||C.minFilter!==tr&&C.minFilter!==_i||C.type===Jn&&e.has("OES_texture_float_linear")===!1||a===!1&&C.type===lr&&e.has("OES_texture_half_float_linear")===!1)return;(C.anisotropy>1||n.get(C).__currentAnisotropy)&&(s.texParameterf(L,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy)}}function te(L,C){let w=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",S));let D=C.source,O=d.get(D);O===void 0&&(O={},d.set(D,O));let U=N(C);if(U!==L.__cacheKey){O[U]===void 0&&(O[U]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,w=!0),O[U].usedTimes++;let Z=O[L.__cacheKey];Z!==void 0&&(O[L.__cacheKey].usedTimes--,Z.usedTimes===0&&T(C)),L.__cacheKey=U,L.__webglTexture=O[U].texture}return w}function ue(L,C,w){let D=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(D=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(D=s.TEXTURE_3D);let O=te(L,C),U=C.source;t.bindTexture(D,L.__webglTexture,s.TEXTURE0+w);let Z=n.get(U);if(U.version!==Z.__version||O===!0){t.activeTexture(s.TEXTURE0+w);let K=ht.getPrimaries(ht.workingColorSpace),J=C.colorSpace===yn?null:ht.getPrimaries(C.colorSpace),oe=C.colorSpace===yn||K===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ne=p(C)&&m(C.image)===!1,se=x(C.image,ne,!1,i.maxTextureSize);se=Ge(C,se);let de=m(se)||a,pe=r.convert(C.format,C.colorSpace),_e=r.convert(C.type),fe=M(C.internalFormat,pe,_e,C.colorSpace,C.isVideoTexture);G(D,C,de);let he,Ae=C.mipmaps,De=a&&C.isVideoTexture!==!0&&fe!==Uu,$e=Z.__version===void 0||O===!0,Xe=R(C,se,de);if(C.isDepthTexture)fe=s.DEPTH_COMPONENT,a?C.type===Jn?fe=s.DEPTH_COMPONENT32F:C.type===fi?fe=s.DEPTH_COMPONENT24:C.type===Ui?fe=s.DEPTH24_STENCIL8:fe=s.DEPTH_COMPONENT16:C.type===Jn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),C.format===Oi&&fe===s.DEPTH_COMPONENT&&C.type!==Hc&&C.type!==fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),C.type=fi,_e=r.convert(C.type)),C.format===ws&&fe===s.DEPTH_COMPONENT&&(fe=s.DEPTH_STENCIL,C.type!==Ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),C.type=Ui,_e=r.convert(C.type))),$e&&(De?t.texStorage2D(s.TEXTURE_2D,1,fe,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,fe,se.width,se.height,0,pe,_e,null));else if(C.isDataTexture)if(Ae.length>0&&de){De&&$e&&t.texStorage2D(s.TEXTURE_2D,Xe,fe,Ae[0].width,Ae[0].height);for(let ve=0,W=Ae.length;ve<W;ve++)he=Ae[ve],De?t.texSubImage2D(s.TEXTURE_2D,ve,0,0,he.width,he.height,pe,_e,he.data):t.texImage2D(s.TEXTURE_2D,ve,fe,he.width,he.height,0,pe,_e,he.data);C.generateMipmaps=!1}else De?($e&&t.texStorage2D(s.TEXTURE_2D,Xe,fe,se.width,se.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,se.width,se.height,pe,_e,se.data)):t.texImage2D(s.TEXTURE_2D,0,fe,se.width,se.height,0,pe,_e,se.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){De&&$e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Xe,fe,Ae[0].width,Ae[0].height,se.depth);for(let ve=0,W=Ae.length;ve<W;ve++)he=Ae[ve],C.format!==_n?pe!==null?De?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,he.width,he.height,se.depth,pe,he.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,fe,he.width,he.height,se.depth,0,he.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,he.width,he.height,se.depth,pe,_e,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,fe,he.width,he.height,se.depth,0,pe,_e,he.data)}else{De&&$e&&t.texStorage2D(s.TEXTURE_2D,Xe,fe,Ae[0].width,Ae[0].height);for(let ve=0,W=Ae.length;ve<W;ve++)he=Ae[ve],C.format!==_n?pe!==null?De?t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,he.width,he.height,pe,he.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,fe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?t.texSubImage2D(s.TEXTURE_2D,ve,0,0,he.width,he.height,pe,_e,he.data):t.texImage2D(s.TEXTURE_2D,ve,fe,he.width,he.height,0,pe,_e,he.data)}else if(C.isDataArrayTexture)De?($e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Xe,fe,se.width,se.height,se.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,pe,_e,se.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,fe,se.width,se.height,se.depth,0,pe,_e,se.data);else if(C.isData3DTexture)De?($e&&t.texStorage3D(s.TEXTURE_3D,Xe,fe,se.width,se.height,se.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,pe,_e,se.data)):t.texImage3D(s.TEXTURE_3D,0,fe,se.width,se.height,se.depth,0,pe,_e,se.data);else if(C.isFramebufferTexture){if($e)if(De)t.texStorage2D(s.TEXTURE_2D,Xe,fe,se.width,se.height);else{let ve=se.width,W=se.height;for(let ge=0;ge<Xe;ge++)t.texImage2D(s.TEXTURE_2D,ge,fe,ve,W,0,pe,_e,null),ve>>=1,W>>=1}}else if(Ae.length>0&&de){De&&$e&&t.texStorage2D(s.TEXTURE_2D,Xe,fe,Ae[0].width,Ae[0].height);for(let ve=0,W=Ae.length;ve<W;ve++)he=Ae[ve],De?t.texSubImage2D(s.TEXTURE_2D,ve,0,0,pe,_e,he):t.texImage2D(s.TEXTURE_2D,ve,fe,pe,_e,he);C.generateMipmaps=!1}else De?($e&&t.texStorage2D(s.TEXTURE_2D,Xe,fe,se.width,se.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe,_e,se)):t.texImage2D(s.TEXTURE_2D,0,fe,pe,_e,se);y(C,de)&&v(D),Z.__version=U.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function me(L,C,w){if(C.image.length!==6)return;let D=te(L,C),O=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+w);let U=n.get(O);if(O.version!==U.__version||D===!0){t.activeTexture(s.TEXTURE0+w);let Z=ht.getPrimaries(ht.workingColorSpace),K=C.colorSpace===yn?null:ht.getPrimaries(C.colorSpace),J=C.colorSpace===yn||Z===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let oe=C.isCompressedTexture||C.image[0].isCompressedTexture,ne=C.image[0]&&C.image[0].isDataTexture,se=[];for(let ve=0;ve<6;ve++)!oe&&!ne?se[ve]=x(C.image[ve],!1,!0,i.maxCubemapSize):se[ve]=ne?C.image[ve].image:C.image[ve],se[ve]=Ge(C,se[ve]);let de=se[0],pe=m(de)||a,_e=r.convert(C.format,C.colorSpace),fe=r.convert(C.type),he=M(C.internalFormat,_e,fe,C.colorSpace),Ae=a&&C.isVideoTexture!==!0,De=U.__version===void 0||D===!0,$e=R(C,de,pe);G(s.TEXTURE_CUBE_MAP,C,pe);let Xe;if(oe){Ae&&De&&t.texStorage2D(s.TEXTURE_CUBE_MAP,$e,he,de.width,de.height);for(let ve=0;ve<6;ve++){Xe=se[ve].mipmaps;for(let W=0;W<Xe.length;W++){let ge=Xe[W];C.format!==_n?_e!==null?Ae?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,W,0,0,ge.width,ge.height,_e,ge.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,W,he,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,W,0,0,ge.width,ge.height,_e,fe,ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,W,he,ge.width,ge.height,0,_e,fe,ge.data)}}}else{Xe=C.mipmaps,Ae&&De&&(Xe.length>0&&$e++,t.texStorage2D(s.TEXTURE_CUBE_MAP,$e,he,se[0].width,se[0].height));for(let ve=0;ve<6;ve++)if(ne){Ae?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,se[ve].width,se[ve].height,_e,fe,se[ve].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,he,se[ve].width,se[ve].height,0,_e,fe,se[ve].data);for(let W=0;W<Xe.length;W++){let xe=Xe[W].image[ve].image;Ae?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,W+1,0,0,xe.width,xe.height,_e,fe,xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,W+1,he,xe.width,xe.height,0,_e,fe,xe.data)}}else{Ae?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,_e,fe,se[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,he,_e,fe,se[ve]);for(let W=0;W<Xe.length;W++){let ge=Xe[W];Ae?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,W+1,0,0,_e,fe,ge.image[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,W+1,he,_e,fe,ge.image[ve])}}}y(C,pe)&&v(s.TEXTURE_CUBE_MAP),U.__version=O.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function ye(L,C,w,D,O,U){let Z=r.convert(w.format,w.colorSpace),K=r.convert(w.type),J=M(w.internalFormat,Z,K,w.colorSpace);if(!n.get(C).__hasExternalTextures){let ne=Math.max(1,C.width>>U),se=Math.max(1,C.height>>U);O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?t.texImage3D(O,U,J,ne,se,C.depth,0,Z,K,null):t.texImage2D(O,U,J,ne,se,0,Z,K,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),be(C)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,D,O,n.get(w).__webglTexture,0,Oe(C)):(O===s.TEXTURE_2D||O>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,D,O,n.get(w).__webglTexture,U),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(L,C,w){if(s.bindRenderbuffer(s.RENDERBUFFER,L),C.depthBuffer&&!C.stencilBuffer){let D=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(w||be(C)){let O=C.depthTexture;O&&O.isDepthTexture&&(O.type===Jn?D=s.DEPTH_COMPONENT32F:O.type===fi&&(D=s.DEPTH_COMPONENT24));let U=Oe(C);be(C)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,U,D,C.width,C.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,U,D,C.width,C.height)}else s.renderbufferStorage(s.RENDERBUFFER,D,C.width,C.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,L)}else if(C.depthBuffer&&C.stencilBuffer){let D=Oe(C);w&&be(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,D,s.DEPTH24_STENCIL8,C.width,C.height):be(C)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,D,s.DEPTH24_STENCIL8,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,L)}else{let D=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let O=0;O<D.length;O++){let U=D[O],Z=r.convert(U.format,U.colorSpace),K=r.convert(U.type),J=M(U.internalFormat,Z,K,U.colorSpace),oe=Oe(C);w&&be(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,J,C.width,C.height):be(C)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,J,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,J,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(C.depthTexture).__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),H(C.depthTexture,0);let D=n.get(C.depthTexture).__webglTexture,O=Oe(C);if(C.depthTexture.format===Oi)be(C)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,D,0,O):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,D,0);else if(C.depthTexture.format===ws)be(C)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,D,0,O):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,D,0);else throw new Error("Unknown depthTexture format")}function Ee(L){let C=n.get(L),w=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(w)throw new Error("target.depthTexture not supported in Cube render targets");Ne(C.__webglFramebuffer,L)}else if(w){C.__webglDepthbuffer=[];for(let D=0;D<6;D++)t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[D]),C.__webglDepthbuffer[D]=s.createRenderbuffer(),Re(C.__webglDepthbuffer[D],L,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer=s.createRenderbuffer(),Re(C.__webglDepthbuffer,L,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ve(L,C,w){let D=n.get(L);C!==void 0&&ye(D.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),w!==void 0&&Ee(L)}function Q(L){let C=L.texture,w=n.get(L),D=n.get(C);L.addEventListener("dispose",z),L.isWebGLMultipleRenderTargets!==!0&&(D.__webglTexture===void 0&&(D.__webglTexture=s.createTexture()),D.__version=C.version,o.memory.textures++);let O=L.isWebGLCubeRenderTarget===!0,U=L.isWebGLMultipleRenderTargets===!0,Z=m(L)||a;if(O){w.__webglFramebuffer=[];for(let K=0;K<6;K++)if(a&&C.mipmaps&&C.mipmaps.length>0){w.__webglFramebuffer[K]=[];for(let J=0;J<C.mipmaps.length;J++)w.__webglFramebuffer[K][J]=s.createFramebuffer()}else w.__webglFramebuffer[K]=s.createFramebuffer()}else{if(a&&C.mipmaps&&C.mipmaps.length>0){w.__webglFramebuffer=[];for(let K=0;K<C.mipmaps.length;K++)w.__webglFramebuffer[K]=s.createFramebuffer()}else w.__webglFramebuffer=s.createFramebuffer();if(U)if(i.drawBuffers){let K=L.texture;for(let J=0,oe=K.length;J<oe;J++){let ne=n.get(K[J]);ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&L.samples>0&&be(L)===!1){let K=U?C:[C];w.__webglMultisampledFramebuffer=s.createFramebuffer(),w.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let J=0;J<K.length;J++){let oe=K[J];w.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,w.__webglColorRenderbuffer[J]);let ne=r.convert(oe.format,oe.colorSpace),se=r.convert(oe.type),de=M(oe.internalFormat,ne,se,oe.colorSpace,L.isXRRenderTarget===!0),pe=Oe(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,pe,de,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,w.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(w.__webglDepthRenderbuffer=s.createRenderbuffer(),Re(w.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(O){t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture),G(s.TEXTURE_CUBE_MAP,C,Z);for(let K=0;K<6;K++)if(a&&C.mipmaps&&C.mipmaps.length>0)for(let J=0;J<C.mipmaps.length;J++)ye(w.__webglFramebuffer[K][J],L,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else ye(w.__webglFramebuffer[K],L,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);y(C,Z)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(U){let K=L.texture;for(let J=0,oe=K.length;J<oe;J++){let ne=K[J],se=n.get(ne);t.bindTexture(s.TEXTURE_2D,se.__webglTexture),G(s.TEXTURE_2D,ne,Z),ye(w.__webglFramebuffer,L,ne,s.COLOR_ATTACHMENT0+J,s.TEXTURE_2D,0),y(ne,Z)&&v(s.TEXTURE_2D)}t.unbindTexture()}else{let K=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(a?K=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(K,D.__webglTexture),G(K,C,Z),a&&C.mipmaps&&C.mipmaps.length>0)for(let J=0;J<C.mipmaps.length;J++)ye(w.__webglFramebuffer[J],L,C,s.COLOR_ATTACHMENT0,K,J);else ye(w.__webglFramebuffer,L,C,s.COLOR_ATTACHMENT0,K,0);y(C,Z)&&v(K),t.unbindTexture()}L.depthBuffer&&Ee(L)}function Ke(L){let C=m(L)||a,w=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let D=0,O=w.length;D<O;D++){let U=w[D];if(y(U,C)){let Z=L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,K=n.get(U).__webglTexture;t.bindTexture(Z,K),v(Z),t.unbindTexture()}}}function Ce(L){if(a&&L.samples>0&&be(L)===!1){let C=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],w=L.width,D=L.height,O=s.COLOR_BUFFER_BIT,U=[],Z=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=n.get(L),J=L.isWebGLMultipleRenderTargets===!0;if(J)for(let oe=0;oe<C.length;oe++)t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,K.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let oe=0;oe<C.length;oe++){U.push(s.COLOR_ATTACHMENT0+oe),L.depthBuffer&&U.push(Z);let ne=K.__ignoreDepthValues!==void 0?K.__ignoreDepthValues:!1;if(ne===!1&&(L.depthBuffer&&(O|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&(O|=s.STENCIL_BUFFER_BIT)),J&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,K.__webglColorRenderbuffer[oe]),ne===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Z]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Z])),J){let se=n.get(C[oe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,se,0)}s.blitFramebuffer(0,0,w,D,0,0,w,D,O,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,U)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let oe=0;oe<C.length;oe++){t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,K.__webglColorRenderbuffer[oe]);let ne=n.get(C[oe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,K.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.TEXTURE_2D,ne,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}}function Oe(L){return Math.min(i.maxSamples,L.samples)}function be(L){let C=n.get(L);return a&&L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function it(L){let C=o.render.frame;h.get(L)!==C&&(h.set(L,C),L.update())}function Ge(L,C){let w=L.colorSpace,D=L.format,O=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===$a||w!==Bt&&w!==yn&&(ht.getTransfer(w)===St?a===!1?e.has("EXT_sRGB")===!0&&D===_n?(L.format=$a,L.minFilter=tn,L.generateMipmaps=!1):C=yo.sRGBToLinear(C):(D!==_n||O!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",w)),C}this.allocateTextureUnit=A,this.resetTextureUnits=k,this.setTexture2D=H,this.setTexture2DArray=F,this.setTexture3D=X,this.setTextureCube=Y,this.rebindTextures=Ve,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=be}function Ix(s,e,t){let n=t.isWebGL2;function i(r,o=yn){let a,l=ht.getTransfer(o);if(r===xi)return s.UNSIGNED_BYTE;if(r===Pu)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Iu)return s.UNSIGNED_SHORT_5_5_5_1;if(r===cf)return s.BYTE;if(r===lf)return s.SHORT;if(r===Hc)return s.UNSIGNED_SHORT;if(r===Cu)return s.INT;if(r===fi)return s.UNSIGNED_INT;if(r===Jn)return s.FLOAT;if(r===lr)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===hf)return s.ALPHA;if(r===_n)return s.RGBA;if(r===uf)return s.LUMINANCE;if(r===df)return s.LUMINANCE_ALPHA;if(r===Oi)return s.DEPTH_COMPONENT;if(r===ws)return s.DEPTH_STENCIL;if(r===$a)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===ff)return s.RED;if(r===Lu)return s.RED_INTEGER;if(r===pf)return s.RG;if(r===Du)return s.RG_INTEGER;if(r===Nu)return s.RGBA_INTEGER;if(r===ua||r===da||r===fa||r===pa)if(l===St)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ua)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ua)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===da)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===fa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===pa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===jl||r===Jl||r===$l||r===Ql)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===jl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Jl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===$l)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ql)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Uu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===eh||r===th)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===eh)return l===St?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===th)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===nh||r===ih||r===sh||r===rh||r===oh||r===ah||r===ch||r===lh||r===hh||r===uh||r===dh||r===fh||r===ph||r===mh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===nh)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ih)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===sh)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===rh)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===oh)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ah)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ch)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===lh)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===hh)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===uh)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===dh)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===fh)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ph)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===mh)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ma||r===gh||r===xh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===ma)return l===St?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===gh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===xh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===mf||r===_h||r===yh||r===vh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===ma)return a.COMPRESSED_RED_RGTC1_EXT;if(r===_h)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===yh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===vh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ui?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var dc=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},wt=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lx={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fc=class extends ei{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=t.getContextAttributes(),m=null,p=null,y=[],v=[],M=new Ie,R=null,E=new Ft;E.layers.enable(1),E.viewport=new bt;let S=new Ft;S.layers.enable(2),S.viewport=new bt;let z=[E,S],b=new dc;b.layers.enable(1),b.layers.enable(2);let T=null,_=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let te=y[G];return te===void 0&&(te=new rr,y[G]=te),te.getTargetRaySpace()},this.getControllerGrip=function(G){let te=y[G];return te===void 0&&(te=new rr,y[G]=te),te.getGripSpace()},this.getHand=function(G){let te=y[G];return te===void 0&&(te=new rr,y[G]=te),te.getHandSpace()};function P(G){let te=v.indexOf(G.inputSource);if(te===-1)return;let ue=y[te];ue!==void 0&&(ue.update(G.inputSource,G.frame,c||o),ue.dispatchEvent({type:G.type,data:G.inputSource}))}function k(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",A);for(let G=0;G<y.length;G++){let te=v[G];te!==null&&(v[G]=null,y[G].disconnect(te))}T=null,_=null,e.setRenderTarget(m),f=null,d=null,u=null,i=null,p=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",k),i.addEventListener("inputsourceschange",A),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(M),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let te={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new ti(f.framebufferWidth,f.framebufferHeight,{format:_n,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let te=null,ue=null,me=null;x.depth&&(me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=x.stencil?ws:Oi,ue=x.stencil?Ui:fi);let ye={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(ye),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new ti(d.textureWidth,d.textureHeight,{format:_n,type:xi,depthTexture:new Ao(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Re=e.properties.get(p);Re.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function A(G){for(let te=0;te<G.removed.length;te++){let ue=G.removed[te],me=v.indexOf(ue);me>=0&&(v[me]=null,y[me].disconnect(ue))}for(let te=0;te<G.added.length;te++){let ue=G.added[te],me=v.indexOf(ue);if(me===-1){for(let Re=0;Re<y.length;Re++)if(Re>=v.length){v.push(ue),me=Re;break}else if(v[Re]===null){v[Re]=ue,me=Re;break}if(me===-1)break}let ye=y[me];ye&&ye.connect(ue)}}let N=new B,H=new B;function F(G,te,ue){N.setFromMatrixPosition(te.matrixWorld),H.setFromMatrixPosition(ue.matrixWorld);let me=N.distanceTo(H),ye=te.projectionMatrix.elements,Re=ue.projectionMatrix.elements,Ne=ye[14]/(ye[10]-1),Ee=ye[14]/(ye[10]+1),Ve=(ye[9]+1)/ye[5],Q=(ye[9]-1)/ye[5],Ke=(ye[8]-1)/ye[0],Ce=(Re[8]+1)/Re[0],Oe=Ne*Ke,be=Ne*Ce,it=me/(-Ke+Ce),Ge=it*-Ke;te.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ge),G.translateZ(it),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let L=Ne+it,C=Ee+it,w=Oe-Ge,D=be+(me-Ge),O=Ve*Ee/C*L,U=Q*Ee/C*L;G.projectionMatrix.makePerspective(w,D,O,U,L,C),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function X(G,te){te===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(te.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;b.near=S.near=E.near=G.near,b.far=S.far=E.far=G.far,(T!==b.near||_!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,_=b.far);let te=G.parent,ue=b.cameras;X(b,te);for(let me=0;me<ue.length;me++)X(ue[me],te);ue.length===2?F(b,E,S):b.projectionMatrix.copy(E.projectionMatrix),Y(G,b,te)};function Y(G,te,ue){ue===null?G.matrix.copy(te.matrixWorld):(G.matrix.copy(ue.matrixWorld),G.matrix.invert(),G.matrix.multiply(te.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(te.projectionMatrix),G.projectionMatrixInverse.copy(te.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Es*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)};let V=null;function $(G,te){if(h=te.getViewerPose(c||o),g=te,h!==null){let ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let me=!1;ue.length!==b.cameras.length&&(b.cameras.length=0,me=!0);for(let ye=0;ye<ue.length;ye++){let Re=ue[ye],Ne=null;if(f!==null)Ne=f.getViewport(Re);else{let Ve=u.getViewSubImage(d,Re);Ne=Ve.viewport,ye===0&&(e.setRenderTargetTextures(p,Ve.colorTexture,d.ignoreDepthValues?void 0:Ve.depthStencilTexture),e.setRenderTarget(p))}let Ee=z[ye];Ee===void 0&&(Ee=new Ft,Ee.layers.enable(ye),Ee.viewport=new bt,z[ye]=Ee),Ee.matrix.fromArray(Re.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(Re.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),ye===0&&(b.matrix.copy(Ee.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),me===!0&&b.cameras.push(Ee)}}for(let ue=0;ue<y.length;ue++){let me=v[ue],ye=y[ue];me!==null&&ye!==void 0&&ye.update(me,te,c||o)}V&&V(G,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let ee=new Vu;ee.setAnimationLoop($),this.setAnimationLoop=function(G){V=G},this.dispose=function(){}}};function Dx(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let v=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*v,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Nx(s,e,t,n){let i={},r={},o=[],a=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,v){let M=v.program;n.uniformBlockBinding(y,M)}function c(y,v){let M=i[y.id];M===void 0&&(g(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",m));let R=v.program;n.updateUBOMapping(y,R);let E=e.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function h(y){let v=u();y.__bindingPointIndex=v;let M=s.createBuffer(),R=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,R,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,M),M}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=i[y.id],M=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,S=M.length;E<S;E++){let z=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,T=z.length;b<T;b++){let _=z[b];if(f(_,E,b,R)===!0){let P=_.__offset,k=Array.isArray(_.value)?_.value:[_.value],A=0;for(let N=0;N<k.length;N++){let H=k[N],F=x(H);typeof H=="number"||typeof H=="boolean"?(_.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,P+A,_.__data)):H.isMatrix3?(_.__data[0]=H.elements[0],_.__data[1]=H.elements[1],_.__data[2]=H.elements[2],_.__data[3]=0,_.__data[4]=H.elements[3],_.__data[5]=H.elements[4],_.__data[6]=H.elements[5],_.__data[7]=0,_.__data[8]=H.elements[6],_.__data[9]=H.elements[7],_.__data[10]=H.elements[8],_.__data[11]=0):(H.toArray(_.__data,A),A+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,_.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,M,R){let E=y.value,S=v+"_"+M;if(R[S]===void 0)return typeof E=="number"||typeof E=="boolean"?R[S]=E:R[S]=E.clone(),!0;{let z=R[S];if(typeof E=="number"||typeof E=="boolean"){if(z!==E)return R[S]=E,!0}else if(z.equals(E)===!1)return z.copy(E),!0}return!1}function g(y){let v=y.uniforms,M=0,R=16;for(let S=0,z=v.length;S<z;S++){let b=Array.isArray(v[S])?v[S]:[v[S]];for(let T=0,_=b.length;T<_;T++){let P=b[T],k=Array.isArray(P.value)?P.value:[P.value];for(let A=0,N=k.length;A<N;A++){let H=k[A],F=x(H),X=M%R;X!==0&&R-X<F.boundary&&(M+=R-X),P.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=F.storage}}}let E=M%R;return E>0&&(M+=R-E),y.__size=M,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var dr=class{constructor(e={}){let{canvas:t=Gf(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ct,this._useLegacyLights=!1,this.toneMapping=gi,this.toneMappingExposure=1;let v=this,M=!1,R=0,E=0,S=null,z=-1,b=null,T=new bt,_=new bt,P=null,k=new Le(0),A=0,N=t.width,H=t.height,F=1,X=null,Y=null,V=new bt(0,0,N,H),$=new bt(0,0,N,H),ee=!1,G=new ur,te=!1,ue=!1,me=null,ye=new Je,Re=new Ie,Ne=new B,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ve(){return S===null?F:1}let Q=n;function Ke(I,j){for(let ie=0;ie<I.length;ie++){let ce=I[ie],re=t.getContext(ce,j);if(re!==null)return re}return null}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",W,!1),t.addEventListener("webglcontextcreationerror",ge,!1),Q===null){let j=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&j.shift(),Q=Ke(j,I),Q===null)throw Ke(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Q.getShaderPrecisionFormat===void 0&&(Q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Ce,Oe,be,it,Ge,L,C,w,D,O,U,Z,K,J,oe,ne,se,de,pe,_e,fe,he,Ae,De;function $e(){Ce=new Qg(Q),Oe=new Yg(Q,Ce,e),Ce.init(Oe),he=new Ix(Q,Ce,Oe),be=new Cx(Q,Ce,Oe),it=new n0(Q),Ge=new xx,L=new Px(Q,Ce,be,Ge,Oe,he,it),C=new Zg(v),w=new $g(v),D=new hp(Q,Oe),Ae=new Xg(Q,Ce,D,Oe),O=new e0(Q,D,it,Ae),U=new o0(Q,O,D,it),pe=new r0(Q,Oe,L),ne=new Kg(Ge),Z=new gx(v,C,w,Ce,Oe,Ae,ne),K=new Dx(v,Ge),J=new yx,oe=new Tx(Ce,Oe),de=new Wg(v,C,w,be,U,d,l),se=new Rx(v,U,Oe),De=new Nx(Q,it,Oe,be),_e=new qg(Q,Ce,it,Oe),fe=new t0(Q,Ce,it,Oe),it.programs=Z.programs,v.capabilities=Oe,v.extensions=Ce,v.properties=Ge,v.renderLists=J,v.shadowMap=se,v.state=be,v.info=it}$e();let Xe=new fc(v,Q);this.xr=Xe,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let I=Ce.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ce.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(I){I!==void 0&&(F=I,this.setSize(N,H,!1))},this.getSize=function(I){return I.set(N,H)},this.setSize=function(I,j,ie=!0){if(Xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=I,H=j,t.width=Math.floor(I*F),t.height=Math.floor(j*F),ie===!0&&(t.style.width=I+"px",t.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(N*F,H*F).floor()},this.setDrawingBufferSize=function(I,j,ie){N=I,H=j,F=ie,t.width=Math.floor(I*ie),t.height=Math.floor(j*ie),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(T)},this.getViewport=function(I){return I.copy(V)},this.setViewport=function(I,j,ie,ce){I.isVector4?V.set(I.x,I.y,I.z,I.w):V.set(I,j,ie,ce),be.viewport(T.copy(V).multiplyScalar(F).floor())},this.getScissor=function(I){return I.copy($)},this.setScissor=function(I,j,ie,ce){I.isVector4?$.set(I.x,I.y,I.z,I.w):$.set(I,j,ie,ce),be.scissor(_.copy($).multiplyScalar(F).floor())},this.getScissorTest=function(){return ee},this.setScissorTest=function(I){be.setScissorTest(ee=I)},this.setOpaqueSort=function(I){X=I},this.setTransparentSort=function(I){Y=I},this.getClearColor=function(I){return I.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor.apply(de,arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha.apply(de,arguments)},this.clear=function(I=!0,j=!0,ie=!0){let ce=0;if(I){let re=!1;if(S!==null){let we=S.texture.format;re=we===Nu||we===Du||we===Lu}if(re){let we=S.texture.type,Fe=we===xi||we===fi||we===Hc||we===Ui||we===Pu||we===Iu,ze=de.getClearColor(),We=de.getClearAlpha(),Ze=ze.r,qe=ze.g,Ye=ze.b;Fe?(f[0]=Ze,f[1]=qe,f[2]=Ye,f[3]=We,Q.clearBufferuiv(Q.COLOR,0,f)):(g[0]=Ze,g[1]=qe,g[2]=Ye,g[3]=We,Q.clearBufferiv(Q.COLOR,0,g))}else ce|=Q.COLOR_BUFFER_BIT}j&&(ce|=Q.DEPTH_BUFFER_BIT),ie&&(ce|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",W,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),J.dispose(),oe.dispose(),Ge.dispose(),C.dispose(),w.dispose(),U.dispose(),Ae.dispose(),De.dispose(),Z.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",Ct),Xe.removeEventListener("sessionend",st),me&&(me.dispose(),me=null),Ht.stop()};function ve(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function W(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let I=it.autoReset,j=se.enabled,ie=se.autoUpdate,ce=se.needsUpdate,re=se.type;$e(),it.autoReset=I,se.enabled=j,se.autoUpdate=ie,se.needsUpdate=ce,se.type=re}function ge(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function xe(I){let j=I.target;j.removeEventListener("dispose",xe),Ue(j)}function Ue(I){Be(I),Ge.remove(I)}function Be(I){let j=Ge.get(I).programs;j!==void 0&&(j.forEach(function(ie){Z.releaseProgram(ie)}),I.isShaderMaterial&&Z.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,ie,ce,re,we){j===null&&(j=Ee);let Fe=re.isMesh&&re.matrixWorld.determinant()<0,ze=oa(I,j,ie,ce,re);be.setMaterial(ce,Fe);let We=ie.index,Ze=1;if(ce.wireframe===!0){if(We=O.getWireframeAttribute(ie),We===void 0)return;Ze=2}let qe=ie.drawRange,Ye=ie.attributes.position,Rt=qe.start*Ze,Yt=(qe.start+qe.count)*Ze;we!==null&&(Rt=Math.max(Rt,we.start*Ze),Yt=Math.min(Yt,(we.start+we.count)*Ze)),We!==null?(Rt=Math.max(Rt,0),Yt=Math.min(Yt,We.count)):Ye!=null&&(Rt=Math.max(Rt,0),Yt=Math.min(Yt,Ye.count));let Lt=Yt-Rt;if(Lt<0||Lt===1/0)return;Ae.setup(re,ce,ze,ie,We);let q,ae=_e;if(We!==null&&(q=D.get(We),ae=fe,ae.setIndex(q)),re.isMesh)ce.wireframe===!0?(be.setLineWidth(ce.wireframeLinewidth*Ve()),ae.setMode(Q.LINES)):ae.setMode(Q.TRIANGLES);else if(re.isLine){let le=ce.linewidth;le===void 0&&(le=1),be.setLineWidth(le*Ve()),re.isLineSegments?ae.setMode(Q.LINES):re.isLineLoop?ae.setMode(Q.LINE_LOOP):ae.setMode(Q.LINE_STRIP)}else re.isPoints?ae.setMode(Q.POINTS):re.isSprite&&ae.setMode(Q.TRIANGLES);if(re.isBatchedMesh)ae.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else if(re.isInstancedMesh)ae.renderInstances(Rt,Lt,re.count);else if(ie.isInstancedBufferGeometry){let le=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Me=Math.min(ie.instanceCount,le);ae.renderInstances(Rt,Lt,Me)}else ae.render(Rt,Lt)};function mt(I,j,ie){I.transparent===!0&&I.side===Nt&&I.forceSinglePass===!1?(I.side=Wt,I.needsUpdate=!0,ai(I,j,ie),I.side=Bn,I.needsUpdate=!0,ai(I,j,ie),I.side=Nt):ai(I,j,ie)}this.compile=function(I,j,ie=null){ie===null&&(ie=I),m=oe.get(ie),m.init(),y.push(m),ie.traverseVisible(function(re){re.isLight&&re.layers.test(j.layers)&&(m.pushLight(re),re.castShadow&&m.pushShadow(re))}),I!==ie&&I.traverseVisible(function(re){re.isLight&&re.layers.test(j.layers)&&(m.pushLight(re),re.castShadow&&m.pushShadow(re))}),m.setupLights(v._useLegacyLights);let ce=new Set;return I.traverse(function(re){let we=re.material;if(we)if(Array.isArray(we))for(let Fe=0;Fe<we.length;Fe++){let ze=we[Fe];mt(ze,ie,re),ce.add(ze)}else mt(we,ie,re),ce.add(we)}),y.pop(),m=null,ce},this.compileAsync=function(I,j,ie=null){let ce=this.compile(I,j,ie);return new Promise(re=>{function we(){if(ce.forEach(function(Fe){Ge.get(Fe).currentProgram.isReady()&&ce.delete(Fe)}),ce.size===0){re(I);return}setTimeout(we,10)}Ce.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let lt=null;function It(I){lt&&lt(I)}function Ct(){Ht.stop()}function st(){Ht.start()}let Ht=new Vu;Ht.setAnimationLoop(It),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(I){lt=I,Xe.setAnimationLoop(I),I===null?Ht.stop():Ht.start()},Xe.addEventListener("sessionstart",Ct),Xe.addEventListener("sessionend",st),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(j),j=Xe.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,j,S),m=oe.get(I,y.length),m.init(),y.push(m),ye.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G.setFromProjectionMatrix(ye),ue=this.localClippingEnabled,te=ne.init(this.clippingPlanes,ue),x=J.get(I,p.length),x.init(),p.push(x),$t(I,j,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(X,Y),this.info.render.frame++,te===!0&&ne.beginShadows();let ie=m.state.shadowsArray;if(se.render(ie,I,j),te===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),de.render(x,I),m.setupLights(v._useLegacyLights),j.isArrayCamera){let ce=j.cameras;for(let re=0,we=ce.length;re<we;re++){let Fe=ce[re];Ki(x,I,Fe,Fe.viewport)}}else Ki(x,I,j);S!==null&&(L.updateMultisampleRenderTarget(S),L.updateRenderTargetMipmap(S)),I.isScene===!0&&I.onAfterRender(v,I,j),Ae.resetDefaultState(),z=-1,b=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function $t(I,j,ie,ce){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)ie=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||G.intersectsSprite(I)){ce&&Ne.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ye);let Fe=U.update(I),ze=I.material;ze.visible&&x.push(I,Fe,ze,ie,Ne.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||G.intersectsObject(I))){let Fe=U.update(I),ze=I.material;if(ce&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ne.copy(I.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ne.copy(Fe.boundingSphere.center)),Ne.applyMatrix4(I.matrixWorld).applyMatrix4(ye)),Array.isArray(ze)){let We=Fe.groups;for(let Ze=0,qe=We.length;Ze<qe;Ze++){let Ye=We[Ze],Rt=ze[Ye.materialIndex];Rt&&Rt.visible&&x.push(I,Fe,Rt,ie,Ne.z,Ye)}}else ze.visible&&x.push(I,Fe,ze,ie,Ne.z,null)}}let we=I.children;for(let Fe=0,ze=we.length;Fe<ze;Fe++)$t(we[Fe],j,ie,ce)}function Ki(I,j,ie,ce){let re=I.opaque,we=I.transmissive,Fe=I.transparent;m.setupLightsView(ie),te===!0&&ne.setGlobalState(v.clippingPlanes,ie),we.length>0&&ra(re,we,j,ie),ce&&be.viewport(T.copy(ce)),re.length>0&&Zi(re,j,ie),we.length>0&&Zi(we,j,ie),Fe.length>0&&Zi(Fe,j,ie),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function ra(I,j,ie,ce){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;let we=Oe.isWebGL2;me===null&&(me=new ti(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")?lr:xi,minFilter:_i,samples:we?4:0})),v.getDrawingBufferSize(Re),we?me.setSize(Re.x,Re.y):me.setSize(_o(Re.x),_o(Re.y));let Fe=v.getRenderTarget();v.setRenderTarget(me),v.getClearColor(k),A=v.getClearAlpha(),A<1&&v.setClearColor(16777215,.5),v.clear();let ze=v.toneMapping;v.toneMapping=gi,Zi(I,ie,ce),L.updateMultisampleRenderTarget(me),L.updateRenderTargetMipmap(me);let We=!1;for(let Ze=0,qe=j.length;Ze<qe;Ze++){let Ye=j[Ze],Rt=Ye.object,Yt=Ye.geometry,Lt=Ye.material,q=Ye.group;if(Lt.side===Nt&&Rt.layers.test(ce.layers)){let ae=Lt.side;Lt.side=Wt,Lt.needsUpdate=!0,ji(Rt,ie,ce,Yt,Lt,q),Lt.side=ae,Lt.needsUpdate=!0,We=!0}}We===!0&&(L.updateMultisampleRenderTarget(me),L.updateRenderTargetMipmap(me)),v.setRenderTarget(Fe),v.setClearColor(k,A),v.toneMapping=ze}function Zi(I,j,ie){let ce=j.isScene===!0?j.overrideMaterial:null;for(let re=0,we=I.length;re<we;re++){let Fe=I[re],ze=Fe.object,We=Fe.geometry,Ze=ce===null?Fe.material:ce,qe=Fe.group;ze.layers.test(ie.layers)&&ji(ze,j,ie,We,Ze,qe)}}function ji(I,j,ie,ce,re,we){I.onBeforeRender(v,j,ie,ce,re,we),I.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),re.onBeforeRender(v,j,ie,ce,I,we),re.transparent===!0&&re.side===Nt&&re.forceSinglePass===!1?(re.side=Wt,re.needsUpdate=!0,v.renderBufferDirect(ie,j,ce,re,I,we),re.side=Bn,re.needsUpdate=!0,v.renderBufferDirect(ie,j,ce,re,I,we),re.side=Nt):v.renderBufferDirect(ie,j,ce,re,I,we),I.onAfterRender(v,j,ie,ce,re,we)}function ai(I,j,ie){j.isScene!==!0&&(j=Ee);let ce=Ge.get(I),re=m.state.lights,we=m.state.shadowsArray,Fe=re.state.version,ze=Z.getParameters(I,re.state,we,j,ie),We=Z.getProgramCacheKey(ze),Ze=ce.programs;ce.environment=I.isMeshStandardMaterial?j.environment:null,ce.fog=j.fog,ce.envMap=(I.isMeshStandardMaterial?w:C).get(I.envMap||ce.environment),Ze===void 0&&(I.addEventListener("dispose",xe),Ze=new Map,ce.programs=Ze);let qe=Ze.get(We);if(qe!==void 0){if(ce.currentProgram===qe&&ce.lightsStateVersion===Fe)return Ys(I,ze),qe}else ze.uniforms=Z.getUniforms(I),I.onBuild(ie,ze,v),I.onBeforeCompile(ze,v),qe=Z.acquireProgram(ze,We),Ze.set(We,qe),ce.uniforms=ze.uniforms;let Ye=ce.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ye.clippingPlanes=ne.uniform),Ys(I,ze),ce.needsLights=ca(I),ce.lightsStateVersion=Fe,ce.needsLights&&(Ye.ambientLightColor.value=re.state.ambient,Ye.lightProbe.value=re.state.probe,Ye.directionalLights.value=re.state.directional,Ye.directionalLightShadows.value=re.state.directionalShadow,Ye.spotLights.value=re.state.spot,Ye.spotLightShadows.value=re.state.spotShadow,Ye.rectAreaLights.value=re.state.rectArea,Ye.ltc_1.value=re.state.rectAreaLTC1,Ye.ltc_2.value=re.state.rectAreaLTC2,Ye.pointLights.value=re.state.point,Ye.pointLightShadows.value=re.state.pointShadow,Ye.hemisphereLights.value=re.state.hemi,Ye.directionalShadowMap.value=re.state.directionalShadowMap,Ye.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Ye.spotShadowMap.value=re.state.spotShadowMap,Ye.spotLightMatrix.value=re.state.spotLightMatrix,Ye.spotLightMap.value=re.state.spotLightMap,Ye.pointShadowMap.value=re.state.pointShadowMap,Ye.pointShadowMatrix.value=re.state.pointShadowMatrix),ce.currentProgram=qe,ce.uniformsList=null,qe}function qs(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=Ms.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function Ys(I,j){let ie=Ge.get(I);ie.outputColorSpace=j.outputColorSpace,ie.batching=j.batching,ie.instancing=j.instancing,ie.instancingColor=j.instancingColor,ie.skinning=j.skinning,ie.morphTargets=j.morphTargets,ie.morphNormals=j.morphNormals,ie.morphColors=j.morphColors,ie.morphTargetsCount=j.morphTargetsCount,ie.numClippingPlanes=j.numClippingPlanes,ie.numIntersection=j.numClipIntersection,ie.vertexAlphas=j.vertexAlphas,ie.vertexTangents=j.vertexTangents,ie.toneMapping=j.toneMapping}function oa(I,j,ie,ce,re){j.isScene!==!0&&(j=Ee),L.resetTextureUnits();let we=j.fog,Fe=ce.isMeshStandardMaterial?j.environment:null,ze=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Bt,We=(ce.isMeshStandardMaterial?w:C).get(ce.envMap||Fe),Ze=ce.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,qe=!!ie.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Ye=!!ie.morphAttributes.position,Rt=!!ie.morphAttributes.normal,Yt=!!ie.morphAttributes.color,Lt=gi;ce.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Lt=v.toneMapping);let q=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,ae=q!==void 0?q.length:0,le=Ge.get(ce),Me=m.state.lights;if(te===!0&&(ue===!0||I!==b)){let gn=I===b&&ce.id===z;ne.setState(ce,I,gn)}let Te=!1;ce.version===le.__version?(le.needsLights&&le.lightsStateVersion!==Me.state.version||le.outputColorSpace!==ze||re.isBatchedMesh&&le.batching===!1||!re.isBatchedMesh&&le.batching===!0||re.isInstancedMesh&&le.instancing===!1||!re.isInstancedMesh&&le.instancing===!0||re.isSkinnedMesh&&le.skinning===!1||!re.isSkinnedMesh&&le.skinning===!0||re.isInstancedMesh&&le.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&le.instancingColor===!1&&re.instanceColor!==null||le.envMap!==We||ce.fog===!0&&le.fog!==we||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==ne.numPlanes||le.numIntersection!==ne.numIntersection)||le.vertexAlphas!==Ze||le.vertexTangents!==qe||le.morphTargets!==Ye||le.morphNormals!==Rt||le.morphColors!==Yt||le.toneMapping!==Lt||Oe.isWebGL2===!0&&le.morphTargetsCount!==ae)&&(Te=!0):(Te=!0,le.__version=ce.version);let ot=le.currentProgram;Te===!0&&(ot=ai(ce,j,re));let Pe=!1,ke=!1,gt=!1,at=ot.getUniforms(),Un=le.uniforms;if(be.useProgram(ot.program)&&(Pe=!0,ke=!0,gt=!0),ce.id!==z&&(z=ce.id,ke=!0),Pe||b!==I){at.setValue(Q,"projectionMatrix",I.projectionMatrix),at.setValue(Q,"viewMatrix",I.matrixWorldInverse);let gn=at.map.cameraPosition;gn!==void 0&&gn.setValue(Q,Ne.setFromMatrixPosition(I.matrixWorld)),Oe.logarithmicDepthBuffer&&at.setValue(Q,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&at.setValue(Q,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,ke=!0,gt=!0)}if(re.isSkinnedMesh){at.setOptional(Q,re,"bindMatrix"),at.setOptional(Q,re,"bindMatrixInverse");let gn=re.skeleton;gn&&(Oe.floatVertexTextures?(gn.boneTexture===null&&gn.computeBoneTexture(),at.setValue(Q,"boneTexture",gn.boneTexture,L)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}re.isBatchedMesh&&(at.setOptional(Q,re,"batchingTexture"),at.setValue(Q,"batchingTexture",re._matricesTexture,L));let la=ie.morphAttributes;if((la.position!==void 0||la.normal!==void 0||la.color!==void 0&&Oe.isWebGL2===!0)&&pe.update(re,ie,ot),(ke||le.receiveShadow!==re.receiveShadow)&&(le.receiveShadow=re.receiveShadow,at.setValue(Q,"receiveShadow",re.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Un.envMap.value=We,Un.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),ke&&(at.setValue(Q,"toneMappingExposure",v.toneMappingExposure),le.needsLights&&aa(Un,gt),we&&ce.fog===!0&&K.refreshFogUniforms(Un,we),K.refreshMaterialUniforms(Un,ce,F,H,me),Ms.upload(Q,qs(le),Un,L)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Ms.upload(Q,qs(le),Un,L),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&at.setValue(Q,"center",re.center),at.setValue(Q,"modelViewMatrix",re.modelViewMatrix),at.setValue(Q,"normalMatrix",re.normalMatrix),at.setValue(Q,"modelMatrix",re.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let gn=ce.uniformsGroups;for(let ha=0,Ad=gn.length;ha<Ad;ha++)if(Oe.isWebGL2){let Vl=gn[ha];De.update(Vl,ot),De.bind(Vl,ot)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ot}function aa(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function ca(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(I,j,ie){Ge.get(I.texture).__webglTexture=j,Ge.get(I.depthTexture).__webglTexture=ie;let ce=Ge.get(I);ce.__hasExternalTextures=!0,ce.__hasExternalTextures&&(ce.__autoAllocateDepthBuffer=ie===void 0,ce.__autoAllocateDepthBuffer||Ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(I,j){let ie=Ge.get(I);ie.__webglFramebuffer=j,ie.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,ie=0){S=I,R=j,E=ie;let ce=!0,re=null,we=!1,Fe=!1;if(I){let We=Ge.get(I);We.__useDefaultFramebuffer!==void 0?(be.bindFramebuffer(Q.FRAMEBUFFER,null),ce=!1):We.__webglFramebuffer===void 0?L.setupRenderTarget(I):We.__hasExternalTextures&&L.rebindTextures(I,Ge.get(I.texture).__webglTexture,Ge.get(I.depthTexture).__webglTexture);let Ze=I.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Fe=!0);let qe=Ge.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(qe[j])?re=qe[j][ie]:re=qe[j],we=!0):Oe.isWebGL2&&I.samples>0&&L.useMultisampledRTT(I)===!1?re=Ge.get(I).__webglMultisampledFramebuffer:Array.isArray(qe)?re=qe[ie]:re=qe,T.copy(I.viewport),_.copy(I.scissor),P=I.scissorTest}else T.copy(V).multiplyScalar(F).floor(),_.copy($).multiplyScalar(F).floor(),P=ee;if(be.bindFramebuffer(Q.FRAMEBUFFER,re)&&Oe.drawBuffers&&ce&&be.drawBuffers(I,re),be.viewport(T),be.scissor(_),be.setScissorTest(P),we){let We=Ge.get(I.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+j,We.__webglTexture,ie)}else if(Fe){let We=Ge.get(I.texture),Ze=j||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,We.__webglTexture,ie||0,Ze)}z=-1},this.readRenderTargetPixels=function(I,j,ie,ce,re,we,Fe){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ge.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze){be.bindFramebuffer(Q.FRAMEBUFFER,ze);try{let We=I.texture,Ze=We.format,qe=We.type;if(Ze!==_n&&he.convert(Ze)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ye=qe===lr&&(Ce.has("EXT_color_buffer_half_float")||Oe.isWebGL2&&Ce.has("EXT_color_buffer_float"));if(qe!==xi&&he.convert(qe)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_TYPE)&&!(qe===Jn&&(Oe.isWebGL2||Ce.has("OES_texture_float")||Ce.has("WEBGL_color_buffer_float")))&&!Ye){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-ce&&ie>=0&&ie<=I.height-re&&Q.readPixels(j,ie,ce,re,he.convert(Ze),he.convert(qe),we)}finally{let We=S!==null?Ge.get(S).__webglFramebuffer:null;be.bindFramebuffer(Q.FRAMEBUFFER,We)}}},this.copyFramebufferToTexture=function(I,j,ie=0){let ce=Math.pow(2,-ie),re=Math.floor(j.image.width*ce),we=Math.floor(j.image.height*ce);L.setTexture2D(j,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,ie,0,0,I.x,I.y,re,we),be.unbindTexture()},this.copyTextureToTexture=function(I,j,ie,ce=0){let re=j.image.width,we=j.image.height,Fe=he.convert(ie.format),ze=he.convert(ie.type);L.setTexture2D(ie,0),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,ie.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,ie.unpackAlignment),j.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,ce,I.x,I.y,re,we,Fe,ze,j.image.data):j.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,ce,I.x,I.y,j.mipmaps[0].width,j.mipmaps[0].height,Fe,j.mipmaps[0].data):Q.texSubImage2D(Q.TEXTURE_2D,ce,I.x,I.y,Fe,ze,j.image),ce===0&&ie.generateMipmaps&&Q.generateMipmap(Q.TEXTURE_2D),be.unbindTexture()},this.copyTextureToTexture3D=function(I,j,ie,ce,re=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let we=I.max.x-I.min.x+1,Fe=I.max.y-I.min.y+1,ze=I.max.z-I.min.z+1,We=he.convert(ce.format),Ze=he.convert(ce.type),qe;if(ce.isData3DTexture)L.setTexture3D(ce,0),qe=Q.TEXTURE_3D;else if(ce.isDataArrayTexture||ce.isCompressedArrayTexture)L.setTexture2DArray(ce,0),qe=Q.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,ce.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,ce.unpackAlignment);let Ye=Q.getParameter(Q.UNPACK_ROW_LENGTH),Rt=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),Yt=Q.getParameter(Q.UNPACK_SKIP_PIXELS),Lt=Q.getParameter(Q.UNPACK_SKIP_ROWS),q=Q.getParameter(Q.UNPACK_SKIP_IMAGES),ae=ie.isCompressedTexture?ie.mipmaps[re]:ie.image;Q.pixelStorei(Q.UNPACK_ROW_LENGTH,ae.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,ae.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,I.min.x),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,I.min.y),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,I.min.z),ie.isDataTexture||ie.isData3DTexture?Q.texSubImage3D(qe,re,j.x,j.y,j.z,we,Fe,ze,We,Ze,ae.data):ie.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Q.compressedTexSubImage3D(qe,re,j.x,j.y,j.z,we,Fe,ze,We,ae.data)):Q.texSubImage3D(qe,re,j.x,j.y,j.z,we,Fe,ze,We,Ze,ae),Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Ye),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Rt),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,Yt),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Lt),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,q),re===0&&ce.generateMipmaps&&Q.generateMipmap(qe),be.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?L.setTextureCube(I,0):I.isData3DTexture?L.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?L.setTexture2DArray(I,0):L.setTexture2D(I,0),be.unbindTexture()},this.resetState=function(){R=0,E=0,S=null,be.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Xc?"display-p3":"srgb",t.unpackColorSpace=ht.workingColorSpace===qo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ct?Fi:Fu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Fi?ct:Bt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},pc=class extends dr{};pc.prototype.isWebGL1Renderer=!0;var Ro=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Is=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ja,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qt=new B,pr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var au=new B,cu=new bt,lu=new bt,Ux=new B,hu=new Je,io=new B,za=new nn,uu=new Je,ka=new As,Co=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zl,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingBox.expandByPoint(io)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingSphere.expandByPoint(io)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(i),e.ray.intersectsSphere(za)!==!1&&(uu.copy(i).invert(),ka.copy(e.ray).applyMatrix4(uu),!(this.boundingBox!==null&&ka.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ka)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===af?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;cu.fromBufferAttribute(i.attributes.skinIndex,e),lu.fromBufferAttribute(i.attributes.skinWeight,e),au.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=lu.getComponent(r);if(o!==0){let a=cu.getComponent(r);hu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Ux.copy(au).applyMatrix4(hu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},mr=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},mc=class extends Kt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Ot,h=Ot,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},du=new Je,Ox=new Je,Po=class s{constructor(e=[],t=[]){this.uuid=Cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ox;du.multiplyMatrices(a,t[r]),du.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mc(t,e,e,_n,Jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new mr),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ii=class extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fs=new Je,fu=new Je,so=[],pu=new vn,Fx=new Je,$s=new et,Qs=new nn,bn=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ii(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),pu.copy(e.boundingBox).applyMatrix4(fs),this.boundingBox.union(pu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),Qs.copy(e.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),e.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,fs),fu.multiplyMatrices(n,fs),$s.matrixWorld=fu,$s.raycast(e,so);for(let o=0,a=so.length;o<a;o++){let l=so[o];l.instanceId=r,l.object=this,t.push(l)}so.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ii(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var gr=class extends on{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mu=new B,gu=new B,xu=new Je,Ha=new As,ro=new nn,Ls=class extends dt{constructor(e=new xt,t=new gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)mu.fromBufferAttribute(t,i-1),gu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=mu.distanceTo(gu);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(i),ro.radius+=r,e.ray.intersectsSphere(ro)===!1)return;xu.copy(i).invert(),Ha.copy(e.ray).applyMatrix4(xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new B,h=new B,u=new B,d=new B,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let v=p,M=y-1;v<M;v+=f){let R=g.getX(v),E=g.getX(v+1);if(c.fromBufferAttribute(m,R),h.fromBufferAttribute(m,E),Ha.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let z=e.ray.origin.distanceTo(d);z<e.near||z>e.far||t.push({distance:z,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let v=p,M=y-1;v<M;v+=f){if(c.fromBufferAttribute(m,v),h.fromBufferAttribute(m,v+1),Ha.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let E=e.ray.origin.distanceTo(d);E<e.near||E>e.far||t.push({distance:E,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},_u=new B,yu=new B,Io=class extends Ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)_u.fromBufferAttribute(t,i),yu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_u.distanceTo(yu);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Lo=class extends Ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xr=class extends on{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vu=new Je,gc=new As,oo=new nn,ao=new B,Do=class extends dt{constructor(e=new xt,t=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(i),oo.radius+=r,e.ray.intersectsSphere(oo)===!1)return;vu.copy(i).invert(),gc.copy(e.ray).applyMatrix4(vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);ao.fromBufferAttribute(u,m),Mu(ao,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)ao.fromBufferAttribute(u,g),Mu(ao,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mu(s,e,t,n,i,r,o){let a=gc.distanceSqToPoint(s);if(a<t){let l=new B;gc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Pn=class extends Kt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Ie:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new B,i=[],r=[],o=[],a=new B,l=new Je;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Gt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Gt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},No=class extends In{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new Ie,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xc=class extends No{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kc(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var co=new B,Va=new Kc,Ga=new Kc,Wa=new Kc,_r=class extends In{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new B){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(co.subVectors(i[0],i[1]).add(i[0]),c=co);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(co.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=co),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Va.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Ga.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Wa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Va.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ga.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Wa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Va.calc(l),Ga.calc(l),Wa.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new B().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bu(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Bx(s,e){let t=1-s;return t*t*e}function zx(s,e){return 2*(1-s)*s*e}function kx(s,e){return s*s*e}function or(s,e,t,n){return Bx(s,e)+zx(s,t)+kx(s,n)}function Hx(s,e){let t=1-s;return t*t*t*e}function Vx(s,e){let t=1-s;return 3*t*t*s*e}function Gx(s,e){return 3*(1-s)*s*s*e}function Wx(s,e){return s*s*s*e}function ar(s,e,t,n,i){return Hx(s,e)+Vx(s,t)+Gx(s,n)+Wx(s,i)}var _c=class extends In{constructor(e=new Ie,t=new Ie,n=new Ie,i=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ie){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(e,i.x,r.x,o.x,a.x),ar(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yc=class extends In{constructor(e=new B,t=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new B){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(e,i.x,r.x,o.x,a.x),ar(e,i.y,r.y,o.y,a.y),ar(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vc=class extends In{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends In{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends In{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(or(e,i.x,r.x,o.x),or(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ds=class extends In{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(or(e,i.x,r.x,o.x),or(e,i.y,r.y,o.y),or(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(bu(a,l.x,c.x,h.x,u.x),bu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ie().fromArray(i))}return this}},Xx=Object.freeze({__proto__:null,ArcCurve:xc,CatmullRomCurve3:_r,CubicBezierCurve:_c,CubicBezierCurve3:yc,EllipseCurve:No,LineCurve:vc,LineCurve3:Mc,QuadraticBezierCurve:bc,QuadraticBezierCurve3:Ds,SplineCurve:Sc});var Uo=class s extends xt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new B,h=new Ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ki=class s extends xt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(d,3)),this.setAttribute("uv",new He(f,2));function y(){let M=new B,R=new B,E=0,S=(t-e)/n;for(let z=0;z<=r;z++){let b=[],T=z/r,_=T*(t-e)+e;for(let P=0;P<=i;P++){let k=P/i,A=k*l+a,N=Math.sin(A),H=Math.cos(A);R.x=_*N,R.y=-T*n+m,R.z=_*H,u.push(R.x,R.y,R.z),M.set(N,S,H).normalize(),d.push(M.x,M.y,M.z),f.push(k,1-T),b.push(g++)}x.push(b)}for(let z=0;z<i;z++)for(let b=0;b<r;b++){let T=x[b][z],_=x[b+1][z],P=x[b+1][z+1],k=x[b][z+1];h.push(T,_,k),h.push(_,P,k),E+=6}c.addGroup(p,E,0),p+=E}function v(M){let R=g,E=new Ie,S=new B,z=0,b=M===!0?e:t,T=M===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),g++;let _=g;for(let P=0;P<=i;P++){let A=P/i*l+a,N=Math.cos(A),H=Math.sin(A);S.x=b*H,S.y=m*T,S.z=b*N,u.push(S.x,S.y,S.z),d.push(0,T,0),E.x=N*.5+.5,E.y=H*.5*T+.5,f.push(E.x,E.y),g++}for(let P=0;P<i;P++){let k=R+P,A=_+P;M===!0?h.push(A,A+1,k):h.push(A+1,A,k),z+=3}c.addGroup(p,z,M===!0?1:2),p+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var wc=class s extends xt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new B,M=new B,R=new B;for(let E=0;E<t.length;E+=3)f(t[E+0],v),f(t[E+1],M),f(t[E+2],R),l(v,M,R,y)}function l(y,v,M,R){let E=R+1,S=[];for(let z=0;z<=E;z++){S[z]=[];let b=y.clone().lerp(M,z/E),T=v.clone().lerp(M,z/E),_=E-z;for(let P=0;P<=_;P++)P===0&&z===E?S[z][P]=b:S[z][P]=b.clone().lerp(T,P/_)}for(let z=0;z<E;z++)for(let b=0;b<2*(E-z)-1;b++){let T=Math.floor(b/2);b%2===0?(d(S[z][T+1]),d(S[z+1][T]),d(S[z][T])):(d(S[z][T+1]),d(S[z+1][T+1]),d(S[z+1][T]))}}function c(y){let v=new B;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(y),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let y=new B;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let M=m(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;o.push(M,1-R)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],M=o[y+2],R=o[y+4],E=Math.max(v,M,R),S=Math.min(v,M,R);E>.9&&S<.1&&(v<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,v){let M=y*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function g(){let y=new B,v=new B,M=new B,R=new B,E=new Ie,S=new Ie,z=new Ie;for(let b=0,T=0;b<r.length;b+=9,T+=6){y.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),E.set(o[T+0],o[T+1]),S.set(o[T+2],o[T+3]),z.set(o[T+4],o[T+5]),R.copy(y).add(v).add(M).divideScalar(3);let _=m(R);x(E,T+0,y,_),x(S,T+2,v,_),x(z,T+4,M,_)}}function x(y,v,M,R){R<0&&y.x===1&&(o[v]=y.x-1),M.x===0&&M.z===0&&(o[v]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Oo=class s extends wc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Fo=class s extends xt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/i,f=new B,g=new Ie;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,v=y,M=y+n+1,R=y+n+2,E=y+1;a.push(v,M,E),a.push(M,R,E)}}this.setIndex(a),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var yi=class s extends xt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,d=new B,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,M=0;p===0&&o===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){let E=R/t;u.x=-e*Math.cos(i+E*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+E*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+M,1-v),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=h[p][y+1],M=h[p][y],R=h[p+1][y],E=h[p+1][y+1];(p!==0||o>0)&&f.push(v,M,E),(p!==n-1||l<Math.PI)&&f.push(M,R,E)}this.setIndex(f),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yr=class s extends xt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new B,u=new B,d=new B;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let x=g/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Bo=class s extends xt{constructor(e=new Ds(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new Ie,h=new B,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(d,3)),this.setAttribute("uv",new He(f,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),y(),p()}function m(v){h=e.getPointAt(v/t,h);let M=o.normals[v],R=o.binormals[v];for(let E=0;E<=i;E++){let S=E/i*Math.PI*2,z=Math.sin(S),b=-Math.cos(S);l.x=b*M.x+z*R.x,l.y=b*M.y+z*R.y,l.z=b*M.z+z*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let M=1;M<=i;M++){let R=(i+1)*(v-1)+(M-1),E=(i+1)*v+(M-1),S=(i+1)*v+M,z=(i+1)*(v-1)+M;g.push(R,E,z),g.push(E,S,z)}}function y(){for(let v=0;v<=t;v++)for(let M=0;M<=i;M++)c.x=v/t,c.y=M/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Xx[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Et=class extends on{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},an=class extends Et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ns=class extends on{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function lo(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function qx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Yx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Su(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Ku(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var vi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Tc=class extends vi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ps,endingEnd:ps}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ms:r=e,a=2*t-n;break;case fo:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ms:o=e,l=2*n-t;break;case fo:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+y*o[c+R]+v*o[l+R]+M*o[u+R];return r}},zo=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ec=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lo(t,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lo(e.times,Array),values:lo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ts:t=this.InterpolantFactoryMethodDiscrete;break;case Bi:t=this.InterpolantFactoryMethodLinear;break;case ga:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return Bi;case this.InterpolantFactoryMethodSmooth:return ga}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&qx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ga,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Bi;var Mi=class extends Sn{};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Ts;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Sn{};ko.prototype.ValueTypeName="color";var si=class extends Sn{};si.prototype.ValueTypeName="number";var Ac=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Xt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ln=class extends Sn{InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}};Ln.prototype.ValueTypeName="quaternion";Ln.prototype.DefaultInterpolation=Bi;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends Sn{};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Ts;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var zn=class extends Sn{};zn.prototype.ValueTypeName="vector";var Hi=class{constructor(e,t=-1,n,i=Gc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Cn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Zx(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Sn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Yx(l);l=Su(l,1,h),c=Su(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new si(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,x){if(f.length!==0){let m=[],p=[];Ku(f,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let v=d[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new si(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{let f=".bones["+t[u].name+"]";n(zn,f+".position",d,"pos",i),n(Ln,f+".quaternion",d,"rot",i),n(zn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Kx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return si;case"vector":case"vector2":case"vector3":case"vector4":return zn;case"color":return ko;case"quaternion":return Ln;case"bool":case"boolean":return Mi;case"string":return bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Zx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Kx(s.type);if(s.times===void 0){let t=[],n=[];Ku(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var pi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Rc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},jx=new Rc,ri=class{constructor(e){this.manager=e!==void 0?e:jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kn={},Cc=class extends Error{constructor(e,t){super(e),this.response=t}},vr=class extends ri{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=pi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Kn[e]!==void 0){Kn[e].push({onLoad:t,onProgress:n,onError:i});return}Kn[e]=[],Kn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Kn[e],u=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:M})=>{if(v)p.close();else{x+=M.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let E=0,S=h.length;E<S;E++){let z=h[E];z.onProgress&&z.onProgress(R)}p.enqueue(M),y()}})}}});return new Response(m)}else throw new Cc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{pi.add(e,c);let h=Kn[e];delete Kn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Kn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Kn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Pc=class extends ri{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=hr("img");function l(){h(),pi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Ho=class extends ri{constructor(e){super(e)}load(e,t,n,i){let r=new Kt,o=new Pc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Us=class extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Vo=class extends Us{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xa=new Je,wu=new B,Tu=new B,Mr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(wu),Tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tu),t.updateMatrixWorld(),Xa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ic=class extends Mr{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Es*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Os=class extends Us{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ic}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Eu=new Je,er=new B,qa=new B,Lc=class extends Mr{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ie(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),er.setFromMatrixPosition(e.matrixWorld),n.position.copy(er),qa.copy(n.position),qa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(qa),n.updateMatrixWorld(),i.makeTranslation(-er.x,-er.y,-er.z),Eu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eu)}},Fs=class extends Us{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Lc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Dc=class extends Mr{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends Us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new Dc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Si=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Go=class extends ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return pi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),pi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(e,l),r.manager.itemStart(e)}};var Nc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Xt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Xt.multiplyQuaternionsFlat(e,o,e,t,e,n),Xt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Zc="\\[\\]\\.:\\/",Jx=new RegExp("["+Zc+"]","g"),jc="[^"+Zc+"]",$x="[^"+Zc.replace("\\.","")+"]",Qx=/((?:WC+[\/:])*)/.source.replace("WC",jc),e_=/(WCOD+)?/.source.replace("WCOD",$x),t_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),n_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),i_=new RegExp("^"+Qx+e_+t_+n_+"$"),s_=["material","materials","bones","map"],Uc=class{constructor(e,t,n){let i=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jx,"")}static parseTrackName(e){let t=i_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);s_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Uc;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Oc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:ps,endingEnd:ps};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=gf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case _f:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Gc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===xf;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Vc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ms,i.endingEnd=ms):(e?i.endingStart=this.zeroSlopeAtStart?ms:ps:i.endingStart=fo,t?i.endingEnd=this.zeroSlopeAtEnd?ms:ps:i.endingEnd=fo)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},r_=new Float32Array(1),br=class extends ei{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=i[u],f=d.name,g=h[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;g=new Nc(Mt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new zo(new Float32Array(2),new Float32Array(2),1,r_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Hi.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Gc),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Oc(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Hi.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Ko=class extends Is{constructor(e=null){super();let t=new dn;t.deleteAttribute("uv");let n=new Et({side:Wt}),i=new Et,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let o=new Fs(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new et(t,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new et(t,i);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new et(t,i);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new et(t,i);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new et(t,i);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new et(t,i);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new et(t,i);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let g=new et(t,ks(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new et(t,ks(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let m=new et(t,ks(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let p=new et(t,ks(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let y=new et(t,ks(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let v=new et(t,ks(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ks(s){let e=new At;return e.color.setScalar(s),e}var ut=[-112,-78,-31,0,31,78,112],kn=118;function pt(s,e){return s===0?e?9:7:Math.abs(s)===31?3.5:Math.abs(s)===78?4.2:4}var Zo=ut.flatMap(s=>{let e=pt(s,!0),t=pt(s,!1);return[[s-e,s+e,-120,120],[-120,120,s-t,s+t]]}),Jt={quick:{x:-10.85,z:-19.7},matero:{x:62,z:-8.5},taxi:{x:-43,z:35.7},spawn:{x:-10.45,z:-11.3},dealerBay:{x:-66,z:-43},fuel:{x:53,z:-43}};function jo(s,e){return s>35&&e>-28&&e<33?"Matero":e>35&&s>33?"Kabulonga":s<-35&&e>4?"Kamwala":s>5&&(e<-34||e>34)?"Longacres":Math.abs(s)<14&&Math.abs(e)>7?"Cairo Road":s<-35&&e<-64?"Matero":"Town Centre"}function sn(s,e,t){let n=Math.cos(s.yaw),i=Math.sin(s.yaw);return{x:s.x+e*n+t*i,z:s.z-e*i+t*n}}function Zu(s,e,t){let n=Math.cos(s.yaw),i=Math.sin(s.yaw),r=e-s.x,o=t-s.z;return{x:r*n-o*i,z:r*i+o*n}}function Ti(s,e,t,n,i,r,o,a,l,c,h){let u={id:s,type:s,name:e,district:t,x:n,z:i,w:r,d:o,yaw:a,accent:l,body:c,sub:h};return u.face={x:Math.sin(a),z:Math.cos(a)},u.door=sn(u,0,o/2+.6),u.inside=sn(u,0,o/2-1.35),u.counter=sn(u,0,-o*.16),u.attendant=sn(u,1.15,-o*.425),u.outside=sn(u,0,o/2+1.45),u}var ft=[Ti("supermarket","Chisomo Grocers","Cairo Road",-19.9,-18.2,15.7,10.2,Math.PI/2,"#375345","#d2c9ab","FRESH FOOD  /  HOUSEHOLD"),Ti("restaurant","Manda Kitchen","Town Centre",19.3,-18.45,15,10.3,-Math.PI/2,"#934c31","#d7b89c","GRILL  /  LUNCH COUNTER"),Ti("convenience","Corner Pantry","Town Centre",19.4,17.7,14.6,10.2,-Math.PI/2,"#394d60","#c4c2b0","PROVISIONS  /  DAILY GOODS"),Ti("clothing","Kalo Cloth House","Kamwala",-53,18.55,20.1,12.3,Math.PI,"#795249","#cdbb9d","TAILORING  /  READY TO WEAR"),Ti("barber","Line & Comb","Matero",52.5,18.2,14.4,11.8,Math.PI,"#35474a","#c9b79e","BARBER STUDIO"),Ti("electronics","Signal Works","Longacres",19.2,51.35,20.8,11,Math.PI/2,"#334b5a","#c2c3b8","PHONES  /  AUDIO  /  REPAIR"),Ti("dealer","Copperline Motors","Town Centre",-51.5,-48,17.5,12.8,0,"#334447","#c0c1bc","SHOWROOM  /  VEHICLE SALES"),Ti("petrol","Mosi Fuel Stop","Longacres",52.8,-55.4,14.9,9.8,0,"#8d593a","#cebea7","FUEL  /  FORECOURT SERVICES")],tt=(s,e)=>({x:s,z:e}),Jo=[{role:"pedestrian",points:[tt(-10.45,-23.6),tt(-10.45,-11.1),tt(-10.45,-8.55),tt(-21.8,-8.55),tt(-25.65,-8.55)]},{role:"pedestrian",points:[tt(10.4,-23.5),tt(10.4,-9.05),tt(24.6,-8.55),tt(25.8,-19)]},{role:"shopper",shopId:"supermarket",points:[tt(-10.6,-23.2),tt(-11.2,-18.2),ft[0].outside,ft[0].inside,ft[0].counter,ft[0].inside,ft[0].outside,tt(-10.6,-18.2)]},{role:"shopper",shopId:"clothing",points:[tt(-62.5,8.55),tt(-53,8.55),ft[3].outside,ft[3].inside,ft[3].counter,ft[3].inside,ft[3].outside,tt(-53,8.55)]},{role:"vendor",points:[tt(60.1,-11.55)],heading:0},{role:"vendor",points:[tt(-60.4,37.55)],heading:0},{role:"security",shopId:"dealer",points:[tt(-61.7,-40.2),tt(-49.5,-38.7),tt(-43.1,-39.2)]},{role:"taxi passenger",points:[tt(-41.4,35.9)],heading:Math.PI},{role:"taxi passenger",points:[tt(-43.7,36.05)],heading:Math.PI},{role:"conversation",points:[tt(-23.5,-8.4)],heading:Math.PI/2},{role:"conversation",points:[tt(-22.25,-8.45)],heading:-Math.PI/2},{role:"pedestrian",points:[tt(42.4,8.6),tt(66.8,8.6),tt(70.7,11.6)]},{role:"pedestrian",points:[tt(36.1,43),tt(36.1,66),tt(36.1,72.25),tt(53,72.25)]},{role:"taxi passenger",points:[tt(-48.5,36.1)],heading:Math.PI},{role:"pedestrian",points:[tt(36.25,-68.5),tt(36.25,-38.1),tt(44,-36)]},{role:"pedestrian",points:[tt(26,40),tt(26,69),tt(15,72)]},{role:"conversation",points:[tt(14.95,8.55)],heading:2.1},{role:"conversation",points:[tt(16,8.65)],heading:-1.95}];function $o(s=23){let e=s>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Hs(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t.getContext("2d")}function wr(s,e=!1){let t=new Pn(s.canvas);return t.colorSpace=ct,t.anisotropy=4,e&&(t.wrapS=t.wrapT=Qn),t}function Jc(s,e,t,n,i,r,o,a="bold"){s.fillStyle=o,s.font=a+" "+i+"px Arial, sans-serif";for(let l of e)s.fillText(l,t,n),t+=s.measureText(l).width+r}function Vs(s,e,t,n,i,r,o="bold",a="Arial"){s.font=o+" "+r+"px "+a,s.fillText(e,t,n,i)}function Tr(s,e,t,n,i,r){s.fillStyle=r;for(let o=0;o<i;o++)s.fillRect(e()*t,e()*n,.5+e()*2,.5+e()*1.5)}function ju(){let s=Hs(2048,2048),e={},t=$o(1924),n=0;function i(d,f){let m=n++,p=m%4*512,y=Math.floor(m/4)*128,v=Hs(512,128);f(v,512,128),s.drawImage(v.canvas,p,y),e[d]=[(p+1.4)/2048,1-(y+128-1.4)/2048,(p+512-1.4)/2048,1-(y+1.4)/2048]}for(let d of ft)i(d.id,(f,g,x)=>{if(f.fillStyle=d.accent,f.fillRect(0,0,g,x),Tr(f,t,g,x,2400,"rgba(238,225,200,.065)"),f.fillStyle="#efe7cc",f.fillRect(0,120,g,2),f.fillRect(11,14,3,89),f.save(),f.translate(37,47),f.strokeStyle="#d8b88b",f.lineWidth=4,f.beginPath(),d.type==="supermarket")f.arc(0,12,14,0,Math.PI*2),f.moveTo(-5,-3),f.lineTo(2,3),f.quadraticCurveTo(13,-13,18,-4);else if(d.type==="barber"){for(let m=0;m<4;m++)f.moveTo(-12+m*6,-10),f.lineTo(-12+m*6,22);f.moveTo(-13,21),f.lineTo(15,21)}else if(d.type==="electronics")for(let m=0;m<4;m++)f.moveTo(-12+m*7,24),f.lineTo(-12+m*7,21-m*10);else f.moveTo(-16,13),f.lineTo(-3,-4),f.lineTo(7,8),f.lineTo(17,-6),f.moveTo(-15,24),f.lineTo(17,24);f.stroke(),f.restore(),Jc(f,d.district.toUpperCase(),67,25,11,2.3,"#ddd7bc"),f.fillStyle="#fff5df",Vs(f,d.name.toUpperCase(),65,76,433,d.type==="clothing"?40:45,"bold",d.type==="restaurant"?"Georgia,serif":"Arial,sans-serif"),Jc(f,d.sub,67,102,12,1.4,"#e8d4b3")});let r=[["rank","INTERCHANGE  02","WESTBOUND TAXI RANK","CITY PASSENGER SERVICES","#334037"],["market","MATERO  /  STALLS 04–08","FRESH PRODUCE","FRUIT  •  GRAIN  •  SEASONAL GREENS","#9f5838"],["kamwala","TRADING QUARTER","KAMWALA MARKET","CLOTH  /  REPAIRS  /  PRODUCE","#68554a"],["cairo","TOWN CENTRE","CAIRO ROAD","BUSINESS DISTRICT","#415948"],["office","CAIRO ROAD","MWILA HOUSE","COMMERCIAL OFFICES","#394a4c"],["typist","OFFICE SERVICES","TYPE & PRINT","COPYING   /   BINDING   /   SUPPLIES","#5c6263"],["hardware","EST. 1996","JUNCTION HARDWARE","TIMBER   /   PAINT   /   TOOLS","#795849"],["repair","TOWN CENTRE","CLOCKWORK RADIO","REPAIRS & ELECTRICAL","#56615b"],["homes","RESIDENTIAL","KABULONGA","LOW-DENSITY RESIDENTIAL AREA","#3e594e"],["long","BUSINESS & RESIDENTIAL","LONGACRES","EASTERN APPROACH","#465951"],["fuel","FORECOURT","MOSI  /  FUEL","UNLEADED     •     DIESEL","#86503b"],["garage","COPPERLINE MOTORS","SERVICE DEPARTMENT","INSPECTION    /    PARTS","#4b5656"],["pharmacy","COMMUNITY HEALTH","MUKWA PHARMACY","PRESCRIPTIONS   /   ESSENTIALS","#506957"],["bus","WEST RING ROAD","TAXI  /  KAMWALA","PASSENGER PICK-UP","#516950"],["diner","TODAY AT MANDA","NSHIMA & RELISH","GRILLED BREAM   •   BEANS   •   GREENS","#4c4c3d"],["menu","LUNCH COUNTER","LUNCH SERVICE","11:30 — 15:00     /     COUNTER ORDERS","#35403a"],["till","CHISOMO GROCERIES","CHECKOUT","FRESH FOOD   /   GROCERIES   /   HOUSEHOLD","#45624b"],["fruit","FROM THE MARKET","IN SEASON","BANANAS    /    TOMATOES    /    LEAFY GREENS","#8a5836"],["daily","CORNER PANTRY","PROVISIONS","OPEN DAILY    /    DRINKS & SNACKS","#41546b"],["tailor","KALO CLOTH HOUSE","FITTINGS","ALTERATIONS      /      READY TO WEAR","#7e5350"],["studio","LINE & COMB","THE STUDIO","CUT    /    TRIM    /    SHAVE","#526e67"],["service","SIGNAL WORKS","REPAIR DESK","PHONE SERVICE     /     AUDIO & ACCESSORIES","#45606d"],["petrodesk","MOSI FUEL STOP","PAY HERE","FUEL     /     TRAVEL ESSENTIALS","#8d593a"],["wait","COMMUNITY BOARD","CAIRO ROAD","LOCAL NOTICES     /     SHOP OPENING HOURS","#615948"]];for(let[d,f,g,x,m]of r)i(d,(p,y,v)=>{p.fillStyle=m,p.fillRect(0,0,y,v),p.strokeStyle="#dbd3b8",p.lineWidth=2,p.strokeRect(7,7,y-14,v-14),p.fillStyle="#dbb987",Vs(p,f,21,33,475,15),p.fillStyle="#f4ecd7",Vs(p,g,21,80,y-42,41),Jc(p,x,23,106,11,1.3,"#d5d0bb"),Tr(p,t,y,v,2200,"rgba(20,19,18,.055)")});for(let d=0;d<6;d++)i("facade"+d,(f,g,x)=>{let m=["#d4c7a8","#bbc1b6","#af8b70","#b9b7a4","#c2aa90","#9ca9a4"];if(f.fillStyle=m[d],f.fillRect(0,0,g,x),d===2||d===4)for(let v=0;v<16;v++)for(let M=-1;M<26;M++)f.fillStyle="rgba("+(t()>.5?"255,239,204":"57,43,35")+","+(t()*.15).toFixed(2)+")",f.fillRect(M*24+v%2*12,v*9.5,22,7.5);let p=[4,5,4,3,4,5][d],y=g/p;for(let v=0;v<p;v++){let M=v*y+y*.12,R=y*.76,E=19,S=72;f.fillStyle="#817b6b",f.fillRect(M-3,E-3,R+6,S+9);let z=f.createLinearGradient(M,E,M+R,E+S);z.addColorStop(0,"#354547"),z.addColorStop(.43,"#78878a"),z.addColorStop(.5,"#84928e"),z.addColorStop(1,"#40504e"),f.fillStyle=z,f.fillRect(M,E,R,S),f.save(),f.beginPath(),f.rect(M,E,R,S),f.clip();for(let b=0;b<4;b++){let T=M+t()*R;f.fillStyle="rgba(41,51,49,.25)",f.fillRect(T,E+42+t()*10,8+t()*12,40)}if((d+v)%3===0){f.fillStyle="#aaa298",f.fillRect(M+2,E,R-4,S*.42),f.fillStyle="#605f58";for(let b=0;b<5;b++)f.fillRect(M,E+3+b*5,R,1)}f.restore(),f.fillStyle="#5a625d",f.fillRect(M+R*.49,E,3,S),f.fillRect(M,E+S*.29,R,3),f.fillStyle="rgba(25,28,24,.35)",f.fillRect(M,E,R,5),f.fillRect(M,E,3,S),f.fillStyle="#ddd4be",f.fillRect(M-5,E+S+2,R+10,4),f.fillStyle="rgba(79,74,60,.28)",f.fillRect(M-5,E+S+6,R+10,3)}Tr(f,t,g,x,4300,"rgba(46,42,32,.065)"),f.fillStyle="rgba(72,68,59,.22)",f.fillRect(0,x-7,g,3)});i("coldcase",(d,f,g)=>{d.fillStyle="#415350",d.fillRect(0,0,f,g);for(let x=0;x<3;x++)for(let m=0;m<30;m++){let p=5+m*17,y=x*40+7;d.fillStyle=["#a75533","#899a56","#be9a53","#e0d1a2","#65827a"][Math.floor(t()*5)],d.fillRect(p,y+8,12,23),d.fillRect(p+4,y+3,4,7),d.fillStyle="#e3cca2",d.fillRect(p,y+16,12,6)}d.fillStyle="#949888";for(let x=0;x<3;x++)d.fillRect(0,x*40+38,f,3);d.fillStyle="#778783";for(let x=0;x<5;x++)d.fillRect(x*f/4,0,4,g)}),i("devices",(d,f,g)=>{d.fillStyle="#19292c",d.fillRect(0,0,f,g);let x=d.createLinearGradient(0,0,f,g);x.addColorStop(0,"#719da5"),x.addColorStop(.47,"#456778"),x.addColorStop(1,"#19333a"),d.fillStyle=x,d.fillRect(9,9,f-18,g-18);for(let m=0;m<7;m++)d.strokeStyle="rgba(167,204,184,.35)",d.lineWidth=2,d.beginPath(),d.moveTo(0,100+m*6),d.bezierCurveTo(100,-80+m*7,290,200,530,14+m*6),d.stroke()}),i("mirror",(d,f,g)=>{let x=d.createLinearGradient(0,0,f,g);x.addColorStop(0,"#758582"),x.addColorStop(.4,"#bec6ba"),x.addColorStop(.55,"#98a29b"),x.addColorStop(1,"#586966"),d.fillStyle=x,d.fillRect(0,0,f,g),d.fillStyle="rgba(236,231,206,.45)",d.fillRect(f*.22,7,8,g-14),d.fillRect(f*.72,7,4,g-14)}),i("pump",(d,f,g)=>{d.fillStyle="#303d3a",d.fillRect(0,0,f,g),d.fillStyle="#a3b4a6",d.fillRect(14,12,260,107),d.fillStyle="#27342b",Vs(d,"000.00",26,86,232,74,"bold","monospace"),d.fillStyle="#dcb88b",Vs(d,"LITRES",301,51,175,33),Vs(d,"PUMP  02",301,94,175,27)});let o=Hs(256,256),a=o.createImageData(256,256);for(let d=0;d<a.data.length;d+=4){let f=96+(t()-.5)*37;a.data.set([f,f*.995,f*.967,255],d)}o.putImageData(a,0,0),Tr(o,t,256,256,1e3,"rgba(225,218,195,.15)");let l=Hs(256,256);l.fillStyle="#c7bb9e",l.fillRect(0,0,256,256);for(let d=0;d<8;d++)for(let f=-1;f<5;f++){let g=f*64+d%2*32;l.fillStyle=["#c5b9a3","#c8bda6","#ccbea4","#c5b49a"][Math.floor(t()*4)],l.fillRect(g+1,d*32+1,62,30),l.fillStyle="rgba(59,49,39,.21)",l.fillRect(g,d*32,64,1),l.fillRect(g,d*32,1,32)}Tr(l,t,256,256,7800,"rgba(65,57,42,.075)");let c=Hs(64,64),h=c.createRadialGradient(32,32,1,32,32,32);h.addColorStop(0,"rgba(40,36,27,.63)"),h.addColorStop(.62,"rgba(42,38,31,.42)"),h.addColorStop(1,"rgba(45,42,37,0)"),c.fillStyle=h,c.fillRect(0,0,64,64);let u=Hs(160,160);for(let d=0;d<1550;d++){let f=t()*Math.PI*2,g=Math.pow(t(),.56)*71,x=80+Math.cos(f)*g,m=82+Math.sin(f)*g*.83,p=Math.max(0,Math.min(1,(104-m)/104+(t()-.5)*.65));u.save(),u.translate(x,m),u.rotate(t()*Math.PI*2),u.fillStyle="rgb("+[Math.round(51+p*68),Math.round(65+p*65),Math.round(40+p*40)].join(",")+")",u.beginPath(),u.ellipse(0,0,2.5+t()*5,1.8+t()*3.8,0,0,Math.PI*2),u.fill(),u.restore()}return{atlas:wr(s),keys:e,asphalt:wr(o,!0),pavers:wr(l,!0),shadow:wr(c),leaves:wr(u)}}function Ju(s,e){let t={vertexColors:!0,roughness:.84,metalness:.025},n={wall:new Et(t),metal:new Et({...t,roughness:.46,metalness:.38}),panel:new Et({...t,map:e.atlas,roughness:.69,side:Nt}),road:new Et({...t,map:e.asphalt,roughness:.89}),paver:new Et({...t,map:e.pavers,roughness:.96}),glass:new Et({...t,transparent:!0,opacity:.27,depthWrite:!1,side:Nt,metalness:.13,roughness:.16}),light:new At({vertexColors:!0}),leaf:new Et({...t,map:e.leaves,alphaTest:.4,side:Nt,roughness:.98}),shade:new At({map:e.shadow,vertexColors:!0,transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})},i={};for(let[V,$]of Object.entries(n))i[V]=$.isMeshBasicMaterial?$:new Ns({vertexColors:!0,map:$.map,side:$.side,opacity:$.opacity,transparent:$.transparent,depthWrite:$.depthWrite,alphaTest:$.alphaTest});let r=[],o="block",a=!1,l=1/0,c=1/0;function h(V="block"){o=V}function u(V){a=V==="low",l=1/0;for(let $ of r)$.mesh.material=(a?i:n)[$.material],$.mesh.visible=!0}function d(V,$){if(!(Math.abs(l-V)+Math.abs(c-$)<3.8)){l=V,c=$;for(let ee of r){let G=ee.bounds,te=Math.max(0,G.min.x-V,V-G.max.x),ue=Math.max(0,G.min.z-$,$-G.max.z),me=a?ee.lowRange:ee.highRange;ee.mesh.visible=te*te+ue*ue<me*me}}}let f=new xt,g=[[-.5,0,-.5],[.5,0,-.5],[0,1,-.5],[-.5,0,.5],[.5,0,.5],[0,1,.5]],x=[0,2,1,3,4,5,0,3,5,0,5,2,1,2,5,1,5,4,0,1,4,0,4,3];f.setAttribute("position",new He(x.flatMap(V=>g[V]),3)),f.computeVertexNormals();let m={box:new dn(1,1,1),plane:new Mn(1,1),post:new ki(.5,.5,1,8),trunk:new ki(.34,.52,1,7),ball:new yi(.5,7,5),roof:f},p=new Map,y=new Map,v=new Je,M=new Xt,R=new zi,E=new B,S=new B,z=new je,b=new B,T=new B,_=V=>(p.has(V)||p.set(V,new Le(V)),p.get(V));function P(V,$,ee,G,te,ue,me,ye,Re,Ne=0,Ee=0,Ve=0,Q=null){let Ke=m[V],Ce=Ke.attributes.position,Oe=Ke.attributes.normal,be=Ke.attributes.uv,it=o.startsWith("retail-"),Ge=$==="road"||$==="paver",L=o==="architecture"?96:48,C=Ge||it||o==="skyline",w=C?0:Math.floor(G/L),D=C?0:Math.floor(ue/L),O=Ge?"surfaces":o,U=O+"/"+w+"/"+D+"/"+$,Z=y.get(U);Z||(Z={material:$,category:O,positions:[],normals:[],uvs:[],colors:[],indices:[]},y.set(U,Z)),M.setFromEuler(R.set(Ee,Ne,Ve,"YXZ")),v.compose(b.set(G,te,ue),M,T.set(me,ye,Re)),z.getNormalMatrix(v);let K=_(ee),J=Q?e.keys[Q]:null,oe=Z.positions.length/3;for(let ne=0;ne<Ce.count;ne++){E.fromBufferAttribute(Ce,ne).applyMatrix4(v),S.fromBufferAttribute(Oe,ne).applyMatrix3(z).normalize(),Z.positions.push(E.x,E.y,E.z),Z.normals.push(S.x,S.y,S.z),Z.colors.push(K.r,K.g,K.b);let se=be?be.getX(ne):0,de=be?be.getY(ne):0;if(J&&(se=J[0]+se*(J[2]-J[0]),de=J[1]+de*(J[3]-J[1])),$==="road"||$==="paver"){let pe=$==="road"?3.7:3.2;se=E.x/pe,de=-E.z/pe}Z.uvs.push(se,de)}if(Ke.index)for(let ne of Ke.index.array)Z.indices.push(oe+ne);else for(let ne=0;ne<Ce.count;ne++)Z.indices.push(oe+ne)}function k(V,$,ee,G,te,ue,me,ye="wall",Re=0){P("box",ye,me,V,$,ee,G,te,ue,Re)}function A(V,$,ee,G,te,ue,me){P("plane","panel","#ffffff",V,$,ee,G,te,1,ue,0,0,me)}function N(V,$,ee,G,te,ue,me,ye,Re="wall",Ne=0,Ee="box",Ve=0,Q=0){let Ke=sn(V,$,G);P(Ee,Re,ye,Ke.x,ee,Ke.z,te,ue,me,V.yaw+Ne,Ve,Q)}function H(V,$,ee,G,te,ue,me,ye=0){let Re=sn(V,$,G);A(Re.x,ee,Re.z,te,ue,V.yaw+ye,me)}function F(V,$,ee,G,te,ue,me,ye,Re="metal"){let Ne=new B(V,$,ee),Ee=new B(G,te,ue),Ve=Ee.clone().sub(Ne),Q=Ve.length();if(Q<.001)return;let Ke=new Xt().setFromUnitVectors(new B(0,1,0),Ve.normalize()),Ce=new zi().setFromQuaternion(Ke,"YXZ");P("post",Re,ye,(V+G)/2,($+te)/2,(ee+ue)/2,me*2,Q,me*2,Ce.y,Ce.x,Ce.z)}function X(V,$,ee,G){P("plane","shade","#ffffff",V,.099,$,ee,G,1,0,-Math.PI/2)}function Y(){let V=0;for(let[$,ee]of y){let G=new xt;G.setAttribute("position",new He(ee.positions,3)),G.setAttribute("normal",new He(ee.normals,3)),G.setAttribute("color",new He(ee.colors,3)),G.setAttribute("uv",new He(ee.uvs,2)),G.setIndex(ee.indices),G.computeBoundingSphere(),G.computeBoundingBox();let te=new et(G,n[ee.material]);te.name="City "+$,te.castShadow=ee.material==="wall"||ee.material==="metal",te.receiveShadow=!["shade","light","glass"].includes(ee.material),ee.material==="shade"&&(te.renderOrder=1),ee.material==="glass"&&(te.renderOrder=2);let ue=ee.category,me=61,ye=1/0;ue==="architecture"||ue==="surfaces"||ue==="skyline"?me=1/0:ue.startsWith("retail-")?(me=ue==="retail-petrol"?69:25,ye=ue==="retail-petrol"?1/0:65):ee.material==="metal"||ee.material==="leaf"||ee.material==="shade"||ee.material==="glass"?me=41:(ee.material==="panel"||ee.material==="wall")&&(me=75),r.push({mesh:te,material:ee.material,bounds:G.boundingBox,lowRange:me,highRange:ye}),s.add(te),V+=ee.indices.length/3}return Object.values(m).forEach($=>$.dispose()),y.clear(),V}return{part:P,b:k,panel:A,local:N,localPanel:H,shadow:X,rod:F,finish:Y,setQuality:u,updateDistance:d,layer:h,allMaterials:[...new Set([...Object.values(n),...Object.values(i)])]}}function $u(s,e,t){let{local:n,localPanel:i}=s,r=[],o="#8f7054",a="#454e49",l="#969d93",c="#ded5be",h="#9caea6",u=["#b7724e","#a7a775","#b1bca9","#d8c79a","#a5b4b1","#9c6958","#cec7ad","#60746b"],d=["#b0b0a0","#60757a","#a76e53","#838b78","#c0a794","#88665f","#4d5655"];function f(_,P,k,A,N,H,F,X=0){let Y=sn(_,P,k),V=Math.abs(Math.sin(_.yaw))>.5;t(Y.x,Y.z,V?N:A,V?A:N,X,H,F)}function g(_,P,k,A,N=1.1,H="food"){let F=H==="folded"?3:4,X=H==="folded"?1.25:1.72;for(let Y of[-1,1])for(let V of[-1,1])n(_,P+Y*(A/2-.045),X/2+.11,k+V*(N/2-.035),.065,X,.065,l,"metal");n(_,P,.18,k,A,.15,N+.09,a,"metal");for(let Y=0;Y<F;Y++){let V=.27+Y*(X-.3)/F;n(_,P,V,k,A+.02,.065,N,c,"metal"),n(_,P,V-.018,k+N/2,.94*A,.035,.018,"#ded2a7");let $=H==="folded"?Math.floor(A/.5):Math.round(A/.29);for(let ee=0;ee<$;ee++){let G=P-A/2+(ee+.53)*A/$,te=u[(Y*3+Math.floor(ee/3))%u.length];if(H==="folded")for(let ue=0;ue<2+ee%3;ue++)n(_,G,V+.075+ue*.065,k,.39,.07,N*.69,d[(ue+ee+Y)%d.length]);else if((Y+ee)%6===0)n(_,G,V+.15,k+N*.19,.115,.24,.115,te,"wall",0,"post"),n(_,G,V+.28,k+N*.19,.07,.07,.07,c,"wall",0,"post");else{let ue=.16+(Y+ee)%4*.026;n(_,G,V+ue/2+.04,k+N*.12,.17,ue,N*.45,te),n(_,G,V+ue*.6,k+N*.35,.14,.04,.012,"#dfd3ac")}}}f(_,P,k,A,N,X+.17,"shelves")}function x(_,P,k,A,N,H=1,F=o){n(_,P,H,k,A,.105,N,F);for(let X of[-1,1])for(let Y of[-1,1])n(_,P+X*A*.4,H/2,k+Y*N*.36,.09,H,.09,a,"metal");f(_,P,k,A,N,H+.07,"furniture")}function m(_,P,k,A=0,N="#925f48"){n(_,P,.44,k,.52,.12,.54,N,"wall",A);let H=Math.cos(A);n(_,P,.745,k+H*.23,.52,.52,.065,N,"wall",A);for(let F of[-1,1])for(let X of[-1,1])n(_,P+F*.2,.24,k+X*.2,.045,.39,.055,a,"metal");f(_,P,k,.49,.5,1.01,"chair")}function p(_){let P=_.d/2,k=_.w/2,A=_.id==="dealer"?4.3:3.5;n(_,0,.053,0,_.w,.104,_.d,_.id==="dealer"?"#b5b8ab":_.id==="restaurant"?"#b88f70":"#c4baa4");for(let V=-Math.floor(k);V<=k;V++)n(_,V,.108,0,.012,.006,_.d,"#a59c8a");for(let V=-Math.floor(P);V<=P;V++)n(_,0,.108,V,_.w,.006,.012,"#a59c8a");n(_,0,A/2+.1,-P,_.w,.99*A,.22,_.body),f(_,0,-P,_.w,.23,A+.2,"shop back");for(let V of[-1,1]){n(_,V*k,A/2+.1,0,.24,A,_.d,_.body),f(_,V*k,0,.24,_.d,A+.2,"shop side");let $=k-1.22,ee=V*(k/2+.59);n(_,ee,.32,P,$,.48,.22,_.body),n(_,ee,1.69,P,$,2.3,.046,h,"glass"),n(_,ee,2.89,P,$,.1,.1,a,"metal"),n(_,ee,.59,P,$,.085,.12,a,"metal"),n(_,ee,2.35,P,$,.05,.08,"#748278","metal");let G=Math.ceil($/1.42);for(let te=0;te<=G;te++)n(_,V*(1.23+te*($/G)),1.72,P+.035,.055,2.33,.09,a,"metal");f(_,ee,P,$,.2,3.22,"shop window"),n(_,V*1.23,1.65,P+.025,.085,3.07,.14,a,"metal")}n(_,0,A+.1,0,_.w+.32,.22,_.d+.45,_.body),f(_,0,0,_.w+.3,_.d+.43,A+.22,"ceiling",A-.035),n(_,0,A+.03,P+.25,_.w+.12,.79,.24,_.accent),i(_,0,A+.05,P+.383,Math.min(_.w*.64,7),.76,_.id);for(let V of[-1,1])n(_,V*(k*.785),A+.03,P+.383,k*.3,.028,.015,"#c6ac82","metal"),n(_,V*(k*.785),A-.05,P+.383,k*.3,.013,.015,"#c6ac82","metal");n(_,0,A+.46,P+.23,_.w+.3,.1,.35,"#aaa99b","metal"),n(_,0,A-.4,P+.25,_.w+.1,.09,.55,"#646961","metal");let N=_.id==="restaurant"?2.06:_.id==="dealer"?1.05:1.24;n(_,0,A-.53,P+.65,_.w+.32,.12,N,_.id==="barber"?"#526965":_.accent,"metal"),n(_,0,A-.63,P+.65+N/2,_.w+.36,.19,.095,_.accent,"metal");for(let V of[-1,1])n(_,V*(k-.52),A-.83,P+.58,.1,.5,.67,a,"metal"),n(_,V*(k-.69),A-.67,P+.96,.51,.055,.14,"#e4d5a9","light"),n(_,V*(k-.3),A+.33,0,.15,.42,_.d,"#a9a99c"),n(_,V*(k-.5),.43,P+.31,.27,.72,.3,"#93948a");for(let V of[-1,1])r.push({s:_,side:V,open:0});for(let V of[-P*.5,P*.35])for(let $ of[-k*.55,k*.55])n(_,$,A-.05,V,_.id==="clothing"?1.9:1.35,.055,.2,"#b7b3a5"),n(_,$,A-.09,V,_.id==="clothing"?1.78:1.24,.022,.126,"#f5dfb1","light");let H=_.id==="restaurant"||_.id==="barber",F=H?1.88:1.12;n(_,0,.12+F/2,-P+.121,_.w-.22,F,.036,H?"#c0c7b9":"#ada494"),n(_,0,F+.13,-P+.154,_.w-.2,.083,.022,_.accent),n(_,0,.19,-P+.156,_.w-.2,.14,.028,a);for(let V of[-1,1])n(_,V*(k-.118),.17,0,.035,.13,_.d-.16,a),n(_,V*(k-.12),F+.13,0,.045,.074,_.d-.17,_.accent);if(H){for(let V=1;V<7;V++)n(_,0,.13+V*.25,-P+.148,_.w-.26,.014,.013,"#9da69a");for(let V=-k+.51;V<k;V+=.5)n(_,V,1.02,-P+.149,.012,1.8,.015,"#a7b1a5")}let X={supermarket:"till",convenience:"daily",clothing:"tailor",barber:"studio",electronics:"service",petrol:"petrodesk"};if(X[_.id]&&(n(_,0,2.55,-P+.155,3.98,.91,.045,"#867f6b"),i(_,0,2.55,-P+.19,3.84,.79,X[_.id])),_.id==="supermarket"||_.id==="convenience"||_.id==="petrol")for(let V of[-1,1]){let $=V*k*.57,ee=-P+.25,G=Math.min(2.86,k*.43);for(let te of[.84,1.25,1.66]){n(_,$,te,ee,G,.055,.33,o);for(let ue=0;ue<9;ue++){let me=$-G*.43+ue*G*.106,ye=u[(ue%3+Math.round(te*10))%u.length];n(_,me,te+.16,ee+.035,.195,.24,.2,ye,"wall",0,ue%4===0?"post":"box"),n(_,me,te+.155,ee+.145,.18,.048,.013,"#dacdb1")}}i(_,$,2.15,-P+.16,G,.52,_.id==="supermarket"?"fruit":_.id==="petrol"?"fuel":"daily")}let Y=-_.d*.31;n(_,.25,.62,Y,3.1,1.03,1,_.id==="dealer"?"#83755f":_.accent),n(_,.25,1.16,Y,3.28,.09,1.08,"#cebea1"),n(_,.25,.28,Y+.509,3.08,.13,.028,a);for(let V of[-1,1.53])n(_,V,.74,Y+.513,.025,.66,.016,"#a09c85");n(_,-.19,.7,Y+.524,.73,.24,.025,"#ddd2b9"),i(_,-.19,.7,Y+.543,.68,.19,_.id),f(_,.25,Y,3.25,1.02,1.22,"counter"),n(_,.82,1.29,Y,.14,.24,.15,a,"metal"),n(_,.82,1.52,Y,.66,.39,.095,"#404846","metal",0,"box",-.13),n(_,-.58,1.245,Y+.23,.39,.08,.29,"#4a524c","metal");for(let V=0;V<3;V++)n(_,-.68+V*.08,1.29,Y+.23,.03,.012,.14,"#bec7bc")}function y(_){let P=_.w/2,k=_.d/2;if(_.id==="supermarket"||_.id==="convenience"){for(let A of[-1,1]){let N=A*(P*.6);g(_,N,.25,Math.min(3.25,P*.53),.89),n(_,A*(P-.72),1.13,-k*.56,1.08,2.01,2.65,"#5f716a","metal"),i(_,A*(P-.72),1.21,-k*.56+1.34,1,1.64,"coldcase");for(let H=0;H<3;H++)n(_,A*(P-.72)+.41,1.04+H*.12,-k*.56+1.37,.03,.09,.04,l,"metal")}if(_.id==="supermarket")for(let A=0;A<2;A++){let N=-P+1.32+A*2.34,H=k-1.18;x(_,N,H,1.68,.8,.77,"#987352");for(let F=0;F<18;F++)n(_,N+(F%6-.5*5)*.235,.89+F%3*.014,H+(Math.floor(F/6)-1)*.18,.21,.16,.2,A%2?"#7f8a50":"#ae714a","wall",0,"ball")}else for(let A=0;A<3;A++)n(_,P-1.2,.45+A*.46,k-1.3,1.1,.44,.8,A%2?"#888b66":"#8f7156")}else if(_.id==="clothing"){g(_,-P*.57,-.88,P*.55,.88,"folded");for(let A of[-1,1]){let N=A*P*.6,H=k*.38;n(_,N,1.57,H,3.6,.054,.055,l,"metal");for(let F of[-1,1])n(_,N+F*1.67,.82,H,.075,1.47,.075,a,"metal"),n(_,N+F*1.67,.16,H,.15,.08,.73,a,"metal");for(let F=0;F<10;F++)n(_,N-1.42+F*.31,1.14,H,.14,.64,.47,d[(F+3)%d.length],"wall",.13),n(_,N-1.42+F*.31,1.43,H,.125,.19,.51,d[(F+3)%d.length],"wall",.13);f(_,N,H,3.6,.78,1.64,"garment rail")}n(_,P-1.4,1.38,-k+1,2.26,2.55,.14,"#9b796d");for(let A=0;A<12;A++)n(_,P-2.42+A*.186,1.4,-k+1.09,.078,2.29,.065,"#866b61")}else if(_.id==="restaurant"){for(let A of[-1,1])for(let N of[-1.3,2.46]){let H=A*P*.61;x(_,H,N,1.7,1.08,.79,"#9d7755"),m(_,H,N+.88,0),m(_,H,N-.88,Math.PI),n(_,H+.2,.91,N,.2,.12,.18,"#d6c7a2","wall",0,"post")}i(_,0,2.33,-k+.123,4.8,.78,"menu"),n(_,P-1.55,.87,-k+1,2.1,1.5,1.15,"#8a938b","metal"),n(_,P-1.55,2.24,-k+.87,2.62,.62,1.48,"#697671","metal");for(let A=0;A<3;A++)n(_,P-2.17+A*.55,1.66,-k+1,.36,.18,.36,"#424f4a","metal",0,"post")}else if(_.id==="barber"){for(let N of[-1,1]){let H=N*P*.64;n(_,H,1.67,-k+.14,2.46,1.64,.08,o),i(_,H,1.7,-k+.191,2.25,1.37,"mirror"),n(_,H,.86,-k+.49,2.6,.15,.65,"#695c4e");for(let F of[-1.5,1.65]){n(_,H,.33,F,.79,.38,.79,l,"metal",0,"post"),n(_,H,.54,F,.21,.31,.21,l,"metal",0,"post"),n(_,H,.75,F,.75,.21,.82,"#4a524c"),n(_,H,1.1,F+.33,.76,.69,.18,"#49514c","wall",0,"box",-.15);for(let X of[-1,1])n(_,H+X*.45,.9,F,.11,.13,.62,a);f(_,H,F,1.02,.97,1.46,"barber chair")}}let A=sn(_,-P+.52,k+.38);for(let N=0;N<12;N++)s.part("post","wall",["#ada496","#945d51","#a4aaa0","#596b77"][N%4],A.x,1.72+N*.068,A.z,.185,.071,.185)}else if(_.id==="electronics")for(let A of[-1,1]){let N=A*P*.57;x(_,N,.8,3.55,1.15,.92,"#c2bcac");for(let H=0;H<5;H++)n(_,N-1.25+H*.625,1.018,.8,.32,.04,.42,a,"metal"),n(_,N-1.25+H*.625,1.145,.8,.21,.25,.03,"#688488","metal",0,"box",-.29);n(_,N,1.97,-k+.19,3.2,1.48,.12,"#333e3c"),i(_,N,1.97,-k+.27,3.02,1.31,"devices")}else if(_.id==="dealer"){n(_,-4.12,.13,.75,4.48,.12,6.36,"#9b9c8e"),f(_,-4.12,.75,2.5,5.4,1.56,"display vehicle"),x(_,P-2.26,.27,2.47,1.12,.83,"#97765b"),m(_,P-2.26,1.26,0),m(_,P-2.26,-.73,Math.PI);for(let A=0;A<5;A++)n(_,P-.16,1.74,-.63+A*.65,.1,.69,.46,d[A],"metal");i(_,0,2.58,-k+.13,5.35,.82,"garage")}else if(_.id==="petrol"){g(_,-P*.58,0,2.46,.89),n(_,P-1.35,1.15,-.1,1.42,2.05,1.65,"#667872","metal"),i(_,P-1.35,1.18,.74,1.26,1.8,"coldcase");for(let A of[-5.8,6.1])n(_,A,.14,13.12,2.32,.22,5.3,"#c1b699"),f(_,A,13.12,2.25,4.88,.26,"pump island"),n(_,A,.75,13.15,1.1,1.08,.64,_.accent,"metal"),n(_,A,1.57,13.15,1.32,.66,.67,c,"metal"),i(_,A,1.59,13.5,1.13,.39,"pump"),n(_,A+.63,.9,13.1,.07,.78,.14,a,"metal"),n(_,A-.34,2.42,13,.23,4.5,.28,c,"metal"),f(_,A,13.15,1.38,.83,4.65,"fuel pump");n(_,0,4.66,12.36,19.3,.49,8.63,"#d5cab4","metal"),n(_,0,4.69,16.7,19.35,.39,.12,_.accent,"metal"),i(_,0,4.7,16.79,15.5,.37,"fuel"),n(_,0,4.37,12.3,18.6,.07,7.9,"#d8d2bf");for(let A=-1;A<=1;A++)n(_,A*6.1,4.32,12.2,1.2,.03,.4,"#f1deb4","light")}}function v(_){let P=_.id==="dealer"?4.3:3.5,k={supermarket:3,restaurant:1,convenience:2,barber:1,clothing:1,electronics:2,dealer:0,petrol:0}[_.id],A=_.w/2,N=_.d/2;for(let F=0;F<k;F++){let Y=P+.22+F*2.81;if(n(_,0,Y+2.81/2,-.13,_.w-.18,2.81,_.d-.34,_.body),i(_,0,Y+2.81/2,N-.272,_.w-.28,2.81-.12,"facade"+(F+ft.indexOf(_))%6),i(_,-A+.077,Y+2.81/2,-.1,_.d-.53,2.81-.1,"facade"+(ft.indexOf(_)+1)%6,-Math.PI/2),i(_,A-.077,Y+2.81/2,-.1,_.d-.53,2.81-.1,"facade"+(ft.indexOf(_)+1)%6,Math.PI/2),n(_,0,Y+2.81-.09,-.12,_.w+.19,.22,_.d+.17,"#b4ac98"),_.id==="restaurant"||_.id==="barber"){n(_,-_.w*.2,Y+.12,N+.25,_.w*.47,.19,1.05,_.body),n(_,-_.w*.2,Y+.96,N+.73,_.w*.47,.06,.07,a,"metal");for(let V=0;V<9;V++)n(_,-_.w*.423+V*_.w*.056,Y+.56,N+.73,.042,.85,.042,a,"metal")}}let H=P+.25+k*2.81;if(k&&f(_,0,0,_.w,_.d,H,"upper floors",P+.15),n(_,0,H+.125,0,_.w+.28,.21,_.d+.27,"#aaa794"),_.id!=="petrol"){n(_,-A*.47,H+.58,-.63,1.71,.98,.97,"#909a91","metal");for(let F=0;F<6;F++)n(_,-A*.47,H+.3+F*.11,-.12,1.34,.036,.025,a,"metal");n(_,A*.5,H+.14,-.5,.13,.16,_.d*.6,"#797d73","metal")}}for(let _ of ft)p(_),s.layer("retail-"+_.id),y(_),s.layer("architecture"),v(_),s.layer();let M=new dn(1,1,1),R=new Et({color:11057843,roughness:.16,metalness:.16,transparent:!0,opacity:.23,depthWrite:!1}),E=new Et({color:5858399,roughness:.45,metalness:.34}),S=new bn(M,R,r.length),z=new bn(M,E,r.length*3);S.name="Sliding entrance glass",z.name="Moving door rails and handles",S.renderOrder=2,S.instanceMatrix.setUsage(Vi),z.instanceMatrix.setUsage(Vi),e.add(S,z);let b=new dt;function T(_){let P=r[_],k=P.s,A=P.side*(.6+P.open*1);function N(H,F,X,Y,V,$,ee,G){let te=sn(k,A+X,k.d/2+V);b.position.set(te.x,Y+.11,te.z),b.rotation.set(0,k.yaw,0),b.scale.set($,ee,G),b.updateMatrix(),H.setMatrixAt(F,b.matrix)}N(S,_,0,1.32,0,1.19,2.54,.031),N(z,_*3,-P.side*.583,1.32,0,.045,2.55,.07),N(z,_*3+1,0,1.11,.035,1.19,.05,.052),N(z,_*3+2,-P.side*.45,1.3,.065,.035,.33,.05)}return r.forEach((_,P)=>T(P)),S.computeBoundingSphere(),z.computeBoundingSphere(),S.boundingSphere.radius+=1.02,z.boundingSphere.radius+=1.02,function(P,k,A){let N=!1,H=1-Math.exp(-Math.max(0,P)*7);for(let F=0;F<r.length;F++){let X=r[F],Y=k.x-X.s.door.x,V=k.z-X.s.door.z,$=Y*Y+V*V<12.25;if(!$&&Y*Y+V*V<3600)for(let G of A){let te=G.x-X.s.door.x,ue=G.z-X.s.door.z;if(te*te+ue*ue<6.76){$=!0;break}}let ee=$?1:0;X.open!==ee&&(X.open+=(ee-X.open)*H,Math.abs(ee-X.open)<.002&&(X.open=ee),T(F),N=!0)}N&&(S.instanceMatrix.needsUpdate=!0,z.instanceMatrix.needsUpdate=!0)}}var Qo=(s,e,t)=>Math.max(e,Math.min(t,s)),o_=(s,e,t=0)=>s.x0<e.x1+t&&s.x1>e.x0-t&&s.z0<e.z1+t&&s.z1>e.z0-t,fn=(s,e,t,n)=>({x0:s-t/2,x1:s+t/2,z0:e-n/2,z1:e+n/2});function Qu(s,e){return s===0&&[0,-31,31].includes(e)||e===0&&[-31,31].includes(s)}function ed(s,e={}){let t=new wt;t.name="Lusaka street plan",s.add(t);let n=ju(),i=Ju(t,n),r=$o(28401),o=[],a=new Map,l=[],c=new Le("#a8c476"),h=new Le("#bd5546"),u=new Le("#263a33"),d=new Map;function f(w,D,O,U,Z){let K={...fn(w,D,O,U),height:Z};for(let J=Math.floor(K.x0/12);J<=Math.floor(K.x1/12);J++)for(let oe=Math.floor(K.z0/12);oe<=Math.floor(K.z1/12);oe++){let ne=J+","+oe;d.has(ne)||d.set(ne,[]),d.get(ne).push(K)}}function g(w,D){let O=-.05,U=d.get(Math.floor(w/12)+","+Math.floor(D/12));if(U)for(let Z of U)w>=Z.x0&&w<=Z.x1&&D>=Z.z0&&D<=Z.z1&&Z.height>O&&(O=Z.height);return O}function x(w,D,O,U,Z,K,J){let oe={...fn(w,D,O,U),y0:Z,y1:K,kind:J};o.push(oe);for(let ne=Math.floor(oe.x0/12);ne<=Math.floor(oe.x1/12);ne++)for(let se=Math.floor(oe.z0/12);se<=Math.floor(oe.z1/12);se++){let de=ne+","+se;a.has(de)||a.set(de,[]),a.get(de).push(oe)}return oe}function m(w,D,O){let U=new Set;for(let Z=Math.floor((w-O)/12);Z<=Math.floor((w+O)/12);Z++)for(let K=Math.floor((D-O)/12);K<=Math.floor((D+O)/12);K++){let J=a.get(Z+","+K);if(J)for(let oe of J)U.add(oe)}return U}function p(w,D=.42){let O=!1;for(let K=0;K<2;K++){let J=!1;for(let oe of m(w.x,w.z,D+.1)){if(oe.y0>1.55||oe.y1<.18)continue;let ne=Qo(w.x,oe.x0,oe.x1),se=Qo(w.z,oe.z0,oe.z1),de=w.x-ne,pe=w.z-se,_e=Math.hypot(de,pe);if(!(_e>=D)){if(_e>1e-6){let fe=(D-_e)/_e;w.x+=de*fe,w.z+=pe*fe}else{let fe=w.x-oe.x0,he=oe.x1-w.x,Ae=w.z-oe.z0,De=oe.z1-w.z,$e=Math.min(fe,he,Ae,De);$e===fe?w.x=oe.x0-D:$e===he?w.x=oe.x1+D:$e===Ae?w.z=oe.z0-D:w.z=oe.z1+D}J=O=!0}}if(!J)break}let U=Qo(w.x,-kn,kn),Z=Qo(w.z,-kn,kn);return(U!==w.x||Z!==w.z)&&(O=!0),w.x=U,w.z=Z,O}function y(w,D,O=.19){let U=[w.x,w.y,w.z],Z=[D.x-w.x,D.y-w.y,D.z-w.z],K=Math.hypot(...Z);if(K<1e-4)return 0;let J=1,oe=m((w.x+D.x)/2,(w.z+D.z)/2,Math.max(Math.abs(Z[0]),Math.abs(Z[2]))/2+O+.1);for(let ne of oe){let se=[ne.x0-O,ne.y0-O,ne.z0-O],de=[ne.x1+O,ne.y1+O,ne.z1+O],pe=0,_e=J,fe=!0;for(let he=0;he<3;he++){if(Math.abs(Z[he])<1e-6){if(U[he]<se[he]||U[he]>de[he]){fe=!1;break}continue}let Ae=(se[he]-U[he])/Z[he],De=(de[he]-U[he])/Z[he];if(pe=Math.max(pe,Math.min(Ae,De)),_e=Math.min(_e,Math.max(Ae,De)),pe>_e){fe=!1;break}}fe&&pe>=0&&pe<=J&&(J=pe)}return J<1?Math.max(.05,J*K-.045):K}function v(w,D){return ft.find(O=>{let U=Zu(O,w,D);return Math.abs(U.x)<O.w/2-.05&&Math.abs(U.z)<O.d/2-.02})||null}function M(w,D,O=2.2){let U=null,Z=O;for(let K of ft){let J=Math.hypot(w-K.door.x,D-K.door.z);J<=Z&&(U=K,Z=J)}return U}let R="#898a82",E="#c9c5ad",S="#bda56d",z="#b0ac99",b="#677069";function T(w,D,O,U){f(w,D,O,U,.028),i.part("plane","road",R,w,.028,D,O,U,1,0,-Math.PI/2)}function _(w,D,O,U){f(w,D,O,U,.082),i.part("plane","paver","#e0d8c7",w,.082,D,O,U,1,0,-Math.PI/2)}function P(w,D,O,U,Z,K=.039){i.part("plane","wall",Z,w,K,D,O,U,1,0,-Math.PI/2)}i.part("plane","road","#b99e7f",0,-.05,0,610,610,1,0,-Math.PI/2);for(let w of ut)T(w,0,pt(w,!0)*2,240);for(let w of ut){let D=-120;for(let O of ut){let U=O-pt(O,!0);U>D&&T((D+U)/2,w,U-D,pt(w,!1)*2),D=O+pt(O,!0)}D<120&&T((D+120)/2,w,120-D,pt(w,!1)*2)}function k(w,D,O,U,Z,K,J){P(w?D+O:U,w?U:D+O,w?Z:K,w?K:Z,J,.041)}function A(w,D,O,U){let Z=pt(D,w),K=O+pt(O,!w),J=U-pt(U,!w),oe=J-K;if(oe<=4)return;for(let de of[-1,1]){let pe=de*(Z+1.02);w?_(D+pe,(K+J)/2,2.04,oe):_((K+J)/2,D+pe,oe,2.04),i.b(w?D+de*(Z+.1):(K+J)/2,-.011,w?(K+J)/2:D+de*(Z+.1),w?.2:oe,.17,w?oe:.2,z),k(w,D,de*(Z-.39),(K+J)/2,.075,oe-.25,E)}if(Z>6){k(w,D,-.12,(K+J)/2,.096,oe-.87,S),k(w,D,.12,(K+J)/2,.096,oe-.87,S);for(let de=K+2.6;de<J-2;de+=5.1)for(let pe of[-1,1])k(w,D,pe*Z/2,de,.095,2.1,E)}else for(let de=K+2.5;de<J-2;de+=5.4)k(w,D,0,de,.095,2.05,"#c4b99b");for(let de of[-1,1]){let pe=de<0?K+1.6:J-1.6,_e=w?Qu(D,de<0?O:U):Qu(de<0?O:U,D),fe=w?1:-1;if(_e){for(let he=-Z+.55;he<Z-.45;he+=.72)k(w,D,he,pe,.37,1.12,"#c9c7b3");k(w,D,-fe*de*Z*.5,pe-de*1.72,Z-.45,.18,E)}else if(Math.abs(D)!==0)for(let he=0;he<3;he++)k(w,D,-fe*de*(.4+he*(Z-.4)/3),pe,.55,.15,E)}let ne=w?D-Z*.65:(K+J)/2,se=w?(K+J)/2:D+Z*.64;i.part("post","metal","#585951",ne,.033,se,.74,.012,.74);for(let de=-1;de<2;de++)for(let pe=-1;pe<2;pe++)P(ne+.1*de,se+.12*pe,.054,.036,"#828479",.041)}for(let w of ut)for(let D=0;D<ut.length-1;D++)A(!0,w,ut[D],ut[D+1]),A(!1,w,ut[D],ut[D+1]);for(let w of ut)for(let D of ut)for(let O of[-1,1])for(let U of[-1,1])_(w+O*(pt(w,!0)+1.01),D+U*(pt(D,!1)+1.01),2.02,2.02);function N(w,D,O=0){let U=Math.sin(O),Z=Math.cos(O);i.part("trunk","metal","#777d74",w,2.98,D,.18,5.87,.18),i.part("post","metal","#84867b",w,.49,D,.265,.86,.265),i.rod(w,5.66,D,w+U*1.43,6.15,D+Z*1.43,.063,"#7e847b"),i.b(w+U*1.48,6.11,D+Z*1.48,.34,.15,.85,"#626b65","metal",O),i.b(w+U*1.48,6.027,D+Z*1.48,.23,.022,.67,"#d7cbb0","light",O),x(w,D,.24,.24,0,5.85,"street lamp")}for(let w of[-78,-31,0,31,78])for(let D=0;D<ut.length-1;D++){let O=(ut[D]+ut[D+1])/2,U=D%2?-1:1,Z=w+U*(pt(w,!0)+.35);w===0&&O<0&&O>-31||N(Z,O,U*-Math.PI/2);let K=w+U*(pt(w,!1)+.35);w===31&&O<0&&O>-78||N(O+3,K,U>0?Math.PI:0)}let H=new Uo(.092,9),F=[];for(let[w,D]of[[0,0],[0,-31],[0,31],[-31,0],[31,0]])for(let O=0;O<4;O++){let U=O*Math.PI/2,Z=Math.sin(U),K=Math.cos(U),J=Math.cos(U),oe=-Math.sin(U),ne=pt(w,!0),se=pt(D,!1),de=w+Z*(ne+1.18)+J*(ne+.48),pe=D+K*(se+1.18)+oe*(se+.48);i.part("post","metal","#626e66",de,1.55,pe,.135,3.1,.135),i.b(de,3.57,pe,.32,.89,.2,"#36423b","metal",U);for(let _e=0;_e<2;_e++){let fe=3.77-_e*.36;F.push({x:de+Z*.109,z:pe+K*.109,y:fe,yaw:U,xx:w,zz:D,axis:O%2?"ew":"ns",go:_e===1})}x(de,pe,.2,.2,0,4,"signal")}let X=new At,Y=new bn(H,X,F.length),V=new dt;F.forEach((w,D)=>{V.position.set(w.x,w.y,w.z),V.rotation.set(0,w.yaw,0),V.updateMatrix(),Y.setMatrixAt(D,V.matrix),Y.setColorAt(D,w.go?c:h)}),Y.name="Traffic signals",t.add(Y);let $=$u(i,t,x);for(let w of ft){let D=Math.abs(Math.sin(w.yaw))>.5;f(w.x,w.z,D?w.d:w.w,D?w.w:w.d,.109),l.push(fn(w.x,w.z,(D?w.d:w.w)+1.15,(D?w.w:w.d)+1.15));let O=sn(w,0,w.d/2+1.5);l.push(fn(O.x,O.z,D?4:w.w+1,D?w.w+1:4)),_(w.x,w.z,(D?w.d:w.w)+1.04,(D?w.w:w.d)+1.04);let U=3.2;if(!["dealer","petrol"].includes(w.id)){let K=D?w.face.x:w.face.z,J=(D?w.x:w.z)+K*w.d/2,oe=1/0;for(let ne of ut){let de=(ne-K*(pt(ne,D)+2.04)-J)*K;de>=0&&de<oe&&(oe=de)}Number.isFinite(oe)&&oe<6.6&&(U=oe+.035)}let Z=sn(w,0,w.d/2+U/2);_(Z.x,Z.z,D?U:w.w+.66,D?w.w+.66:U)}l.push(fn(-66,-44,10,17),fn(53,-45,27,19),fn(60.8,-13.8,20.5,12),fn(-49,38.6,28,9),fn(-12.7,-13,4.7,6.5));for(let w of Jo)for(let D of w.points)l.push(fn(D.x,D.z,1.1,1.1));function ee(w,D,O,U){i.b(w,.93,D,4.3,.16,2.65*.66,"#947557");for(let J of[-1,1])for(let oe of[-1,1])i.b(w+J*(4.3/2-.12),1.27,D+oe*2.65*.44,.084,2.53,.084,"#827058"),i.b(w+J*(4.3/2-.24),.53,D+oe*2.65*.28,.12,1.02,.12,"#7c6953");for(let J=0;J<8;J++){let oe=w-2.15+(J+.5)*4.3/8;i.part("box","wall",J%2?O:"#cbb78e",oe,2.53,D,4.3/8+.015,.063,2.65+.48,0,-.085),i.b(oe,2.45,D+(2.65+.46)/2,4.3/8+.02,.25,.05,J%2?O:"#cbb78e")}for(let J=0;J<3;J++){let oe=w-1.333+J*4.3*.31;i.b(oe,1.055,D,1.11,.18,1.14,"#986e49");for(let ne=0;ne<12;ne++)i.part("ball","wall",["#9b5337","#958448","#74834b","#a96d43"][(U+J)%4],oe+(ne%4-1.5)*.22,1.2+(ne+J)%3*.025,D+(Math.floor(ne/4)-1)*.27,.26,.22,.24)}x(w,D,4.3,1.8,0,1.25,"produce stall"),i.shadow(w+.37,D+.23,4.3*1.13,2.65*1.24)}for(let[w,D]of[55,60.7,66.4].entries())ee(D,-14.15,["#88835c","#91715d","#637f74"][w],w);for(let[w,D]of[-60.7,-55.15].entries())ee(D,40.3,["#7f8c71","#a57861"][w],w+1);function G(w,D,O,U,Z,K=0){i.b(w,2.28,D,O+.12,U+.16,.14,"#646d62","metal",K),i.panel(w+Math.sin(K)*.077,2.28,D+Math.cos(K)*.077,O,U,K,Z);for(let J of[-1,1]){let oe=w+Math.cos(K)*O*.35*J,ne=D-Math.sin(K)*O*.35*J;i.part("post","metal","#6a756c",oe,1.17,ne,.085,2.34,.085),x(oe,ne,.14,.14,0,2.4,"signpost")}}G(60.6,-15.8,4.7,1.09,"market"),G(-60.65,42.06,4.51,1.06,"kamwala",Math.PI),G(-11.1,-47.5,3.55,.88,"cairo",Math.PI/2),G(71.1,50.6,3.6,.9,"homes",-.52),G(51.5,-36.25,3.65,.9,"long",0);function te(){_(-45.1,38.1,14.6,5.24);for(let w of[-50.35,-44.75,-39.1])i.b(w,1.41,39.8,.12,2.7,.13,b,"metal"),x(w,39.8,.16,.16,0,2.8,"rank shelter");i.b(-44.7,2.86,38.77,12.9,.17,2.95,"#787e75","metal"),i.b(-44.7,2.68,40.18,12.9,.18,.07,"#5c6961","metal"),i.panel(-44.7,2.62,37.24,7.2,.36,Math.PI,"rank"),i.b(-44.4,.51,39,7.8,.13,.43,"#998569"),i.b(-44.4,.87,39.24,7.8,.38,.08,"#a59373");for(let w of[-47.6,-44.4,-41.2])i.b(w,.31,39,.1,.53,.24,b,"metal");x(-44.4,39,7.8,.53,0,1.12,"rank bench"),G(-39,37.2,1.6,.55,"bus",Math.PI)}te();function ue(w,D,O,U,Z,K=0){f(w,D,O,U,.043),i.part("plane","road","#c3b7a3",w,.043,D,O,U,1,K,-Math.PI/2);for(let J=0;J<=Z;J++)P(w-O*.47+J/Z*O*.94,D,.068,U*.7,"#c2bca6",.048)}ue(-66.1,-43.5,9.3,13,3),ue(52.8,-44.3,22.4,14.1,3);function me(w,D,O,U,Z=.7){let K=fn(w,D,O,U);return!l.some(J=>o_(J,K,Z))}let ye=["#c6bca3","#c6b09a","#ac9e87","#b5b8a7","#c9c3ae","#c4a68d","#b4aaa0"];function Re(w,D,O,U){let Z=$o(U),K=O*(.86+.19*Z());i.part("trunk","wall","#6d6451",w,K*.32,D,.41*O/5,K*.64,.45*O/5);let J=["#c6c7a8","#c2c1a2","#d2c9a5"][U%3],oe=3+Math.floor(Z()*2);for(let ne=0;ne<oe;ne++){let se=ne/oe*Math.PI*2+Z()*.55,de=(.15+Z()*.16)*K,pe=w+Math.cos(se)*de,_e=D+Math.sin(se)*de;i.rod(w,K*.38,D,pe,K*(.74+Z()*.09),_e,.06*K/5,"#665d4c","wall");for(let fe=0;fe<3;fe++){let he=K*(.56+Z()*.28);i.part("plane","leaf",J,pe,K*(.8+Z()*.11),_e,he,he*.68,1,fe*Math.PI/3+se,.15*(Z()-.5))}}i.shadow(w+K*.2,D+K*.12,K*.93,K*.69),x(w,D,.4*O/5,.45*O/5,0,K*.7,"tree trunk")}let Ne=0,Ee=0;function Ve(w,D,O,U,Z,K){let J={x:w,z:D,yaw:K},oe=2.91+Z%3*.23,ne=["#8e7b70","#898d80","#946e5b","#767c77"][Z%4],se=ye[Z%ye.length];i.layer("architecture"),i.local(J,0,oe/2,0,O,oe,U,se),i.local(J,0,oe+.01,0,O+.66,1.32+Z%2*.32,U+.69,ne,"metal",0,"roof"),i.local(J,0,oe-.04,0,O+.46,.23,U+.44,"#baae96"),i.layer();for(let pe of[-1,1]){let _e=pe*O*.31;i.local(J,_e,1.53,U/2+.045,O*.225,1,.088,"#74817d","metal"),i.local(J,_e,1.53,U/2+.12,.055,1.08,.045,"#cfbc9e"),i.local(J,_e,1.53,U/2+.12,O*.23,.065,.045,"#cfbc9e"),i.local(J,_e,.98,U/2+.12,O*.25,.115,.16,"#ccbaa0"),i.local(J,pe*(O/2+.021),1.58,.3,.055,1.07,U*.38,"#73817c","metal")}i.local(J,0,1.08,U/2+.024,.94,2.15,.07,"#655b4e"),i.local(J,.31,1.1,U/2+.077,.12,.045,.045,"#9e987b","metal"),i.local(J,0,2.51,U/2+.33,2.3,.12,.91,ne,"metal",0,"box",-.12),i.local(J,0,.13,U/2+.31,1.48,.25,.72,"#baae96");let de=Math.abs(Math.sin(K))>.5;x(w,D,de?U:O,de?O:U,0,oe+1.05,"residence"),i.shadow(w+1,D+.6,(de?U:O)*1.17,(de?O:U)*1.18),Ne++}function Q(w,D,O,U,Z,K,J,oe=!1){let ne={x:w,z:D,yaw:J},se=2.75+Z%2*.23,de=K*se,pe=ye[(Z+2)%ye.length],_e=Math.abs(Math.sin(J))>.5;oe||i.layer("architecture"),i.local(ne,0,de/2,0,O,de,U,pe);for(let fe=0;fe<K;fe++){let he=(fe+.5)*se,Ae="facade"+Z%6,De="facade"+(Z+1)%6;i.localPanel(ne,0,he,U/2+.022,O-.13,se-.12,Ae),i.localPanel(ne,0,he,-U/2-.022,O-.13,se-.12,Ae,Math.PI);for(let $e of[-1,1])i.localPanel(ne,$e*(O/2+.022),he,0,U-.13,se-.12,De,$e*Math.PI/2);(!oe||fe%2===0)&&i.local(ne,0,(fe+1)*se-.1,0,O+.31,.18,U+.31,"#bdb5a0")}if(!oe){i.layer();let fe=["office","typist","hardware","repair","pharmacy"][Z%5];if(i.local(ne,0,2.34,U/2+.18,Math.min(6.82,O*.83),.75,.31,"#6e746a","metal"),i.localPanel(ne,0,2.35,U/2+.347,Math.min(6.71,O*.81),.64,fe),i.local(ne,-O*.19,1,U/2+.04,1.6,1.95,.08,"#445656","metal"),K>2&&Z%2===1)for(let he=0;he<4;he++)i.local(ne,(-.42+.28*he)*O,de*.6,U/2+.23,.18,de*.78,.56,"#c5b69b");else if(K>1&&Z%3===0)for(let he=1;he<K;he++){let Ae=(he+.69)*se;for(let De=0;De<3;De++)i.local(ne,0,Ae+De*.16,U/2+.27,O*.87,.055,.5,"#82887d","metal",0,"box",-.21);for(let De of[-1,1])i.local(ne,De*O*.38,Ae+.12,U/2+.19,.083,.46,.34,"#737c73","metal")}else if(Z%3===1){i.local(ne,0,2.04,U/2+.38,O*.91,.095,.9,"#7c8275","metal",0,"box",-.075),i.local(ne,0,1.95,U/2+.82,O*.91,.17,.075,"#798174","metal");for(let he of[-1,1])i.local(ne,he*O*.39,1.84,U/2+.3,.072,.37,.12,"#666e65","metal",0,"box",-.4)}if(K>1){for(let he=1;he<K;he+=2){let Ae=(Z%2?.33:-.34)*O,De=(he+.22)*se;i.local(ne,Ae,De,U/2+.21,1.04,.55,.4,"#adb1a3","metal"),i.local(ne,Ae-.2,De,U/2+.422,.35,.36,.021,"#737c73","metal",0,"box");for(let $e=0;$e<4;$e++)i.local(ne,Ae+.2,De-.12+$e*.072,U/2+.422,.28,.019,.021,"#758077","metal")}i.local(ne,O*.48,de*.48,U/2+.1,.075,de*.93,.075,"#8c9589","metal",0,"post")}}if(i.local(ne,0,de+.1,0,O+.35,.21,U+.36,"#a9a798"),i.local(ne,-.17*O,de+.69,.12*U,O*.25,1.18,U*.27,"#a7a796"),!oe&&Z%2===1){i.local(ne,.24*O,de+.39,-U*.19,1.22,.71,1.29,"#7b8c84","metal");for(let fe=0;fe<4;fe++)i.local(ne,.24*O,de+.17+.102*fe,-U*.19+.664,1.01,.033,.035,"#4d5a54","metal")}oe||(x(w,D,_e?U:O,_e?O:U,0,de+.32,"commercial building"),i.shadow(w+1.48,D+.91,(_e?U:O)*1.19,(_e?O:U)*1.2)),Ee++}for(let w=0;w<ut.length-1;w++)for(let D=0;D<ut.length-1;D++){let O=ut[w]+pt(ut[w],!0)+2.23,U=ut[w+1]-pt(ut[w+1],!0)-2.23,Z=ut[D]+pt(ut[D],!1)+2.22,K=ut[D+1]-pt(ut[D+1],!1)-2.22,J=U-O,oe=K-Z,ne=J>22?2:1,se=oe>20.5?2:1;for(let de=0;de<ne;de++)for(let pe=0;pe<se;pe++){let _e=w*73+D*23+de*5+pe+9,fe=O+(de+.5)*J/ne,he=Z+(pe+.5)*oe/se,Ae=Math.abs(fe)<39&&Math.abs(he)<86||Math.abs(he)<26||fe<-33&&he<0,De=Math.min(Ae?15:12,J/ne*(.64+r()*.17)),$e=Math.min(Ae?15.5:12.5,oe/se*(.61+r()*.17));if(!me(fe,he,De,$e,1.35))continue;let Xe=pe===0?Math.PI:0;if(l.push(fn(fe,he,De,$e)),Ae){let ve=1+Math.floor(r()*(Math.abs(fe)<28&&Math.abs(he)<43?6:4));Q(fe,he,De,$e,_e,ve,Xe)}else{Ve(fe,he,De,$e,_e,Xe);let ve=he+(pe===0?-1:1)*($e/2+.97),W=De*.34;me(fe-De*.31,ve,W,.18,.1)&&(i.b(fe-De*.31,.59,ve,W,1.17,.16,"#ab9c80"),i.b(fe-De*.31,1.2,ve,W+.09,.1,.24,"#bdb19b"),x(fe-De*.31,ve,W,.2,0,1.21,"garden wall"))}}for(let de=0;de<3;de++){let pe=O+1.1+r()*(J-2.2),_e=Z+1.1+r()*(oe-2.2);me(pe,_e,2.4,2.4,.58)&&(l.push(fn(pe,_e,2.5,2.5)),Re(pe,_e,4.7+r()*2.6,w*81+D*14+de+3))}}i.layer("skyline");for(let w=0;w<48;w++){let D=w/48*2*Math.PI,O=145+r()*38,U=Math.sin(D)*O,Z=Math.cos(D)*O;Math.min(Math.abs(U),Math.abs(Z))<10||(w%4===1?Re(U,Z,5+r()*4,w+501):Q(U,Z,9+r()*15,10+r()*9,w+40,2+Math.floor(r()*(w%4===0?8:4)),w%3*Math.PI/2,!0))}i.layer();for(let w of[-1,1]){let D=w*71.4,O=null;for(let U of[-97,-62,-40,-14,17,49,69,97]){if(!me(D,U,.65,.65,1)){O=null;continue}i.part("trunk","wall","#756957",D,3.75,U,.26,7.5,.26),i.b(D,7.01,U,2.38,.16,.16,"#756d5f");for(let Z of[-.95,.95])if(i.part("post","wall","#b3b39c",D+Z,7.22,U,.13,.25,.13),O!==null){let K=(O+U)/2;i.rod(D+Z,7.24,O,D+Z,6.1,K,.026,"#4c5149"),i.rod(D+Z,6.1,K,D+Z,7.24,U,.026,"#4c5149")}x(D,U,.32,.32,0,7.5,"utility pole"),O=U}}let Ke=i.finish();function Ce(w){i.setQuality(String(w).toLowerCase()),i.updateDistance(Oe.x,Oe.z)}let Oe={...Jt.spawn};Ce(e.quality||"medium");let be=-1,it=[];function Ge(w){it=w||[]}function L(w,D,O=0,U=e.trafficSignal){if(!D)return;Oe.x=D.x,Oe.z=D.z,i.updateDistance(D.x,D.z),$(w,D,it);let Z=Math.floor(O*4);Z!==be&&(be=Z,F.forEach((K,J)=>{let oe=U?U(K.xx,K.zz,O):Math.floor(O/8)%2?"ns":"ew",ne=K.axis===oe;Y.setColorAt(J,K.go?ne?c:u:ne?u:h)}),Y.instanceColor.needsUpdate=!0)}function C(){let w=new Set,D=new Set(i.allMaterials),O=new Set;t.traverse(U=>{if(U.geometry&&w.add(U.geometry),U.material)for(let Z of[].concat(U.material)){D.add(Z);for(let K of Object.values(Z))K?.isTexture&&O.add(K)}U.isInstancedMesh&&U.dispose()}),O.forEach(U=>U.dispose()),D.forEach(U=>U.dispose()),w.forEach(U=>U.dispose()),t.removeFromParent(),t.clear()}return{group:t,shops:ft,roads:Zo,colliders:o,boxes:o,collide:p,cameraDistance:y,groundHeight:g,insideShop:v,nearDoor:M,update:L,dispose:C,setQuality:Ce,setDoorOccupants:Ge,statistics:{triangles:Ke,shops:ft.length,houses:Ne,commercial:Ee,colliders:o.length}}}function $c(s,e){if(e===Ou)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Sr||e===Xo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Sr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var ea=class extends ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rl(t)}),this.register(function(t){return new pl(t)}),this.register(function(t){return new ml(t)}),this.register(function(t){return new gl(t)}),this.register(function(t){return new al(t)}),this.register(function(t){return new cl(t)}),this.register(function(t){return new ll(t)}),this.register(function(t){return new hl(t)}),this.register(function(t){return new sl(t)}),this.register(function(t){return new ul(t)}),this.register(function(t){return new ol(t)}),this.register(function(t){return new fl(t)}),this.register(function(t){return new dl(t)}),this.register(function(t){return new nl(t)}),this.register(function(t){return new xl(t)}),this.register(function(t){return new _l(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Si.extractUrlBase(e);o=Si.resolveURL(c,this.path)}else o=Si.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new vr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===rd){try{o[rt.KHR_BINARY_GLTF]=new yl(e)}catch(u){i&&i(u);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new El(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:o[u]=new il;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[u]=new vl(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[u]=new Ml;break;case rt.KHR_MESH_QUANTIZATION:o[u]=new bl;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function a_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nl=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Le(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Bt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fs(h),c.distance=u;break;case"spot":c=new Os(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},il=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return At}extendParams(e,t,n){let i=[];e.color=new Le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Bt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,ct))}return Promise.all(i)}},sl=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},rl=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ie(a,a)}return Promise.all(r)}},ol=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},al=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Bt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ct)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},cl=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},ll=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(a[0],a[1],a[2],Bt),Promise.all(r)}},hl=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ul=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(a[0],a[1],a[2],Bt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ct)),Promise.all(r)}},dl=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},fl=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},pl=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ml=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},gl=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},xl=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},_l=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==wn.TRIANGLES&&c.mode!==wn.TRIANGLE_STRIP&&c.mode!==wn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let x=new Je,m=new B,p=new Xt,y=new B(1,1,1),v=new bn(g.geometry,g.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,x.compose(m,p,y));for(let M in l)if(M==="_COLOR_0"){let R=l[M];v.instanceColor=new ii(R.array,R.itemSize,R.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);dt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},rd="glTF",Er=12,td={JSON:1313821514,BIN:5130562},yl=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Er),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==rd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Er,r=new DataView(e,Er),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===td.JSON){let c=new Uint8Array(e,Er+o,a);this.content=n.decode(c)}else if(l===td.BIN){let c=Er+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},vl=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=wl[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=wl[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Gs[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(f)},a,c,Bt,d)})})}},Ml=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},bl=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},ta=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,y=1-m,v=p-d+u;for(let M=0;M!==a;M++){let R=o[x+M+a],E=o[x+M+l]*h,S=o[g+M+a],z=o[g+M]*h;r[M]=y*R+v*E+m*S+p*z}return r}},c_=new Xt,Sl=class extends ta{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return c_.fromArray(r).normalize().toArray(r),r}},wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Gs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},nd={9728:Ot,9729:tn,9984:uo,9985:kc,9986:tr,9987:_i},id={33071:un,33648:cr,10497:Qn},Qc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ei={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},l_={CUBICSPLINE:void 0,LINEAR:Bi,STEP:Ts},el={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function h_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bn})),s.DefaultMaterial}function Gi(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ai(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function u_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function d_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function f_(s){let e,t=s.extensions&&s.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tl(t.attributes):e=s.indices+":"+tl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+tl(s.targets[n]);return e}function tl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Tl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function p_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var m_=new Je,El=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new a_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new Ho(this.options.manager):this.textureLoader=new Go(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Gi(r,a,i),Ai(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Si.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Qc[i.type],a=Gs[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Tt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Qc[i.type],c=Gs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(y);v||(x=new c(a,p*f,i.count*f/h),v=new fr(x,f/h),t.cache.add(y,v)),m=new pr(v,l,d%f/h,g)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),m=new Tt(x,l,g);if(i.sparse!==void 0){let p=Qc.SCALAR,y=Gs[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,R=new y(o[1],v,i.sparse.count*p),E=new c(o[2],M,i.sparse.count*l);a!==null&&(m=new Tt(m.array.slice(),m.itemSize,m.normalized));for(let S=0,z=R.length;S<z;S++){let b=R[S];if(m.setX(b,E[S*l]),l>=2&&m.setY(b,E[S*l+1]),l>=3&&m.setZ(b,E[S*l+2]),l>=4&&m.setW(b,E[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=nd[d.magFilter]||tn,h.minFilter=nd[d.minFilter]||_i,h.wrapS=id[d.wrapS]||Qn,h.wrapT=id[d.wrapT]||Qn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Kt(x);m.needsUpdate=!0,d(m)}),t.load(Si.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),u.userData.mimeType=o.mimeType||p_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new xr,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new gr,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Et}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let u=i[rt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Le(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Bt),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,ct)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Nt);let h=r.alphaMode||el.OPAQUE;if(h===el.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===el.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==At&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ie(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==At&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==At){let u=r.emissiveFactor;a.emissive=new Le().setRGB(u[0],u[1],u[2],Bt)}return r.emissiveTexture!==void 0&&o!==At&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ct)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ai(u,r),t.associations.set(u,{materials:e}),r.extensions&&Gi(i,u,r),u})}createUniqueName(e){let t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return sd(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=f_(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=sd(new xt,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?h_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let x=h[f],m=o[f],p,y=c[f];if(m.mode===wn.TRIANGLES||m.mode===wn.TRIANGLE_STRIP||m.mode===wn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Co(x,y):new et(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===wn.TRIANGLE_STRIP?p.geometry=$c(p.geometry,Xo):m.mode===wn.TRIANGLE_FAN&&(p.geometry=$c(p.geometry,Sr));else if(m.mode===wn.LINES)p=new Io(x,y);else if(m.mode===wn.LINE_STRIP)p=new Ls(x,y);else if(m.mode===wn.LINE_LOOP)p=new Lo(x,y);else if(m.mode===wn.POINTS)p=new Do(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&d_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ai(p,r),m.extensions&&Gi(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Gi(i,u[0],r),u[0];let d=new wt;r.extensions&&Gi(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(Pt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Cs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Je;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Po(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,v=d.length;y<v;y++){let M=d[y],R=f[y],E=g[y],S=x[y],z=m[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let b=n._createAnimationTracks(M,R,E,S,z);if(b)for(let T=0;T<b.length;T++)p.push(b[T])}return new Hi(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,m_)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new mr:c.length>1?h=new wt:c.length===1?h=c[0]:h=new dt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ai(h,r),r.extensions&&Gi(n,h,r),r.matrix!==void 0){let u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new wt;n.name&&(r.name=i.createUniqueName(n.name)),Ai(r,n),n.extensions&&Gi(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof on||d instanceof Kt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ei[r.path]===Ei.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Ei[r.path]){case Ei.weights:c=si;break;case Ei.rotation:c=Ln;break;case Ei.position:case Ei.scale:c=zn;break;default:n.itemSize===1?c=si:c=zn;break}let h=i.interpolation!==void 0?l_[i.interpolation]:Bi,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Ei[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Tl(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ln?Sl:ta;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function g_(s,e,t){let n=e.attributes,i=new vn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new B(l[0],l[1],l[2]),new B(c[0],c[1],c[2])),a.normalized){let h=Tl(Gs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new B,l=new B;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Tl(Gs[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new nn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function sd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=wl[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ht.workingColorSpace!==Bt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),Ai(s,e),g_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?u_(s,e.targets,t):s})}function od(s){let e=new Map,t=new Map,n=s.clone();return ad(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ad(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)ad(s.children[n],e.children[n],t)}var x_=["wisdom","resident-m","resident-f","resident-f2","resident-work","resident-clerk"],cd={original:16777215,indigo:6915499,sienna:11762015,olive:8884842},ld=[["Chanda",4,13682358],["Bupe",2,15711137],["Mwila",3,11516561],["Bwalya",5,11246738],["Nsama",2,15848353],["Mwamba",4,12958877],["Mr Phiri",1,7438481],["Inonge",2,14724256],["Moses",4,11190699],["Misozi",3,15188635],["Mutale",1,13217179],["Chileshe",3,10332543],["Alick",1,11582368],["Lombe",2,14075343],["Nchimunya",5,13282467],["Chisanga",3,14791823],["Taonga",2,12766682],["Joseph",1,10857143]],__=["Esnart","Mubanga","Mary","Twaambo","Lukundo","Patrick","Sitali","Ruth"],y_={pedestrian:["I take the pavement along Cairo Road. It gets busy by the taxi rank.","Heading across town? The side streets are quieter in the afternoon.","I’m on my way to work. Enjoy the rest of your day."],shopper:["I’m picking up a few things before I head back home.","The counter is through the front doors."],vendor:["Morning, Wisdom. Fresh produce came in today.","People stop here on their way back from Kamwala."],security:["Good afternoon. The entrance to the showroom is just over there."],"taxi passenger":["Waiting for my ride. Drivers usually pick up at the rank.","I’m hoping to get across town before the traffic builds."],conversation:["We were just catching up. Have you been through the market today?","My friend knows the shops along this street better than I do."]},Al=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z),v_=(s,e)=>Math.atan2(Math.sin(e-s),Math.cos(e-s));function Rl(s,e,t){s.rotation.y+=v_(s.rotation.y,e)*(1-Math.exp(-6.8*t))}function M_(s,e){e.geometries.add(s.geometry);for(let t of Array.isArray(s.material)?s.material:[s.material]){e.materials.add(t);for(let n of Object.values(t))n?.isTexture&&e.textures.add(n)}}function b_(s){let e=document.createElement("canvas");e.width=e.height=48;let t=e.getContext("2d"),n=t.createRadialGradient(24,24,0,24,24,23);n.addColorStop(0,"rgba(39,27,19,.44)"),n.addColorStop(.48,"rgba(39,27,19,.23)"),n.addColorStop(1,"rgba(39,27,19,0)"),t.fillStyle=n,t.fillRect(0,0,48,48);let i=new Pn(e);i.colorSpace=ct;let r=new At({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return s.textures.add(i),s.materials.add(r),r}function Cl(s,e,t=!1){let n=od(s.scene),i={},r={},o=[],a;n.traverse(p=>{p.isSkinnedMesh&&(["Shirt","Trousers","Skin","Sneakers"].includes(p.material.name)&&(p.material=p.material.clone(),e.materials.add(p.material)),i[p.material.name]=p.material,r[p.material.name]=p,a?p.bind(a,p.bindMatrix):(a=p.skeleton,e.skeletons.add(a)),e.farMeshes.has(p.geometry)&&o.push([p,p.geometry,e.farMeshes.get(p.geometry)]),p.boundingSphere=new nn(new B(0,.91,.035),1.18),p.castShadow=t,p.receiveShadow=!0,p.frustumCulled=!0)}),r.HairClose&&(r.HairClose.visible=!1);let l=new et(e.contactGeo,e.contactMat);l.rotation.x=-Math.PI/2,l.position.set(0,.009,0),l.renderOrder=2,n.add(l);let c=new br(n),h=Object.fromEntries(s.animations.map(p=>[p.name,p])),u,d="",f=0,g=t?n.getObjectByName("Head"):null,x=t?n.getObjectByName("Spine2"):null,m={group:n,mixer:c,parts:r,materials:i,contact:l,setDistance(p,y=!1){let v=p>(y?7:17);for(let[M,R,E]of o)M.geometry=v?E:R;!t&&r.Eyebrows&&(r.Eyebrows.visible=!v),!t&&r.Eyes&&(r.Eyes.visible=!y||p<13)},play(p,y=1,v=null){if(h[p]||(p="Idle"),d!==p){let M=u;u=c.clipAction(h[p]),u.reset().setEffectiveWeight(1).play(),["Stop","Enter","Exit","Interact"].includes(p)&&(u.setLoop(Vc,1),u.clampWhenFinished=!0),M&&v===null?u.crossFadeFrom(M,.16,!1):M&&M.stop(),d=p}u.paused=v!==null,u.timeScale=y,v!==null&&(u.time=Pt.clamp(v,0,1)*(h[p].duration-1e-4))},update(p,y=0){g&&g.rotateY(-f),x&&x.rotateY(-f*.44),c.update(p),f+=(Pt.clamp(y,-1,1)*.24-f)*(1-Math.exp(-p*9)),g&&g.rotateY(f),x&&x.rotateY(f*.44)}};return m.play("Idle"),m}async function hd(s,{routes:e=[],shops:t=[],groundHeight:n=()=>.082}={}){let i=new ea,r=await Promise.all(x_.map(_=>i.loadAsync(new URL("./people/"+_+".glb",__base).href))),o={geometries:new Set,materials:new Set,textures:new Set,skeletons:new Set,farMeshes:new Map};o.contactGeo=new Mn(.7,.47),o.geometries.add(o.contactGeo),o.contactMat=b_(o);let a=[];for(let _ of r)_.scene.traverse(P=>{if(!P.isMesh)return;M_(P,o);let k=P.geometry,A=k.userData.farIndices;A!==void 0&&a.push(_.parser.getDependency("accessor",A).then(N=>{let H=new xt;for(let[F,X]of Object.entries(k.attributes))H.setAttribute(F,X);H.setIndex(N),o.geometries.add(H),o.farMeshes.set(k,H)}))});await Promise.all(a);let l=Cl(r[0],o,!0);l.group.name="WISDOM",s.add(l.group);let c=Cl(r[2],o);c.contact.visible=!1,c.group.name="Taxi passenger",c.group.visible=!1,c.play("Sit"),c.update(.03),s.add(c.group);let h=[],u=typeof matchMedia=="function"&&matchMedia("(pointer:coarse)").matches;function d(_,P,k=null){let[A,N,H]=k?[__[P-e.length]||"Attendant",[5,4,2,5,1,4,1,3][(P-e.length)%8],[12108974,12165509,11057349][P%3]]:ld[P%ld.length],F=Cl(r[N],o);F.materials.Shirt?.color.setHex(H),F.materials.Trousers?.color.setHex([16777215,12170920,8820901,13023406][(P+1)%4]),F.materials.Skin?.color.setHex([16775155,15785686,16777215,15259593][P%4]);let X=[.92,1.03,1,1.07,.96][P%5],Y=[1.01,.97,1.035,.985,1.015,1.055][P%6];F.group.scale.set(X,Y,X);let V=_.points,$=V.length>1&&P%3===1?1:0,ee=V[$];F.group.position.set(ee.x,n(ee.x,ee.z),ee.z),F.group.rotation.y=_.heading??(V.length>1?Math.atan2(V[1].x-V[0].x,V[1].z-V[0].z):0),F.group.name=A;let G=k?"shop attendant":_.role,te=y_[G]||[],ue=k?"Welcome to "+k.name+". Come to the counter and I can help you.":te[P%te.length],me={id:k?"staff-"+k.id:"resident-"+P,name:A,role:G,line:ue,shopId:_.shopId||k?.id||null,group:F.group},ye={actor:F,npc:me,points:V,role:G,shop:k,heading:_.heading,phase:$,dir:1,cadence:.82+P%7*.058,hold:P%4*.41,debt:P*.013%1,interest:P*.89,distance:1/0,moving:!1,shown:!1};V.length>1&&(ye.phase=($+1)%V.length),F.play(G==="conversation"?"Talk":"Idle"),F.update(P*.41%2.6),s.add(F.group),h.push(ye)}e.forEach((_,P)=>d(_,P)),t.forEach((_,P)=>d({points:[_.attendant],heading:_.yaw,shopId:_.id},e.length+P,_));let f=u,g=0,x=!1,m=0,p=null,y=l.group.position;function v(_,P,k){let{actor:A,points:N}=_,H=A.group,F=H.position,X=k.playerPosition||l.group.position;_.distance=Al(F,X),_.interest+=P;let Y=_.shown&&!k.driving&&_.distance<2.25&&_.distance>.18;if(_.moving=!1,Y)Rl(H,Math.atan2(X.x-F.x,X.z-F.z),P);else if(_.hold>0)_.hold-=P;else if(N.length>1){let G=N[_.phase],te=G.x-F.x,ue=G.z-F.z,me=Math.hypot(te,ue),ye=Math.min(me,P*_.cadence);if(me>1e-4){if(F.x+=te/me*ye,F.z+=ue/me*ye,_.shown)for(let Re of h){if(Re===_||!Re.shown)continue;let Ne=Re.npc.group.position,Ee=F.x-Ne.x,Ve=F.z-Ne.z,Q=Math.hypot(Ee,Ve);if(Q<.49&&Q>.004){let Ke=Math.min(.49-Q,P*.3);F.x+=Ee/Q*Ke,F.z+=Ve/Q*Ke}}F.y=n(F.x,F.z),Rl(H,Math.atan2(te,ue),P),_.moving=ye>.001}me<=ye+.017&&((_.phase===N.length-1||_.phase===0)&&(_.dir=_.phase===0?1:-1),_.role==="shopper"&&(_.phase===4||_.phase===0)?_.hold=3.2:(_.phase===0||_.phase===N.length-1)&&(_.hold=.9),_.phase+=_.dir)}else _.heading!=null&&Rl(H,_.heading,P);if(!_.shown)return;_.debt+=P;let V=_.distance<10?1/36:_.distance<23?1/18:1/9;if(_.debt<V)return;let $=_.debt;_.debt=0;let ee=Y||_.role==="conversation"||(_.role==="vendor"||_.shop)&&_.interest%9<2.8;A.play(_.moving?"Walk":ee?"Talk":"Idle",_.moving?_.cadence/.95:.9+_.interest%3*.035),A.update(Math.min($,.25))}function M(_,P={}){let k=P.playerPosition||l.group.position;p=P.insideShop?.id||P.insideShop||null,y=k;let A=Math.abs(P.speed||0),N=String(P.action||"").toLowerCase(),H="Idle",F=null,X=1;if(N==="enter"||N==="exit"?(H=N==="enter"?"Enter":"Exit",F=P.actionProgress??0):P.driving||N==="sit"||N==="seated"?H="Sit":N==="interact"||N==="talk"?H=N==="talk"?"Talk":"Interact":A>.11?(H=P.sprint||A>3.3?"Run":"Walk",X=Pt.clamp(A/(H==="Run"?4.6:1.58),.58,1.75),m=0):(x&&(m=.34),m=Math.max(0,m-_),m>0?H="Stop":Math.abs(P.turn||0)>.32&&(H="Turn")),x=H==="Walk"||H==="Run",l.contact.visible=!["Sit","Enter","Exit"].includes(H),l.play(H,X,F),l.update(_,(H==="Walk"||H==="Run"||H==="Turn")&&P.turn||0),g-=_,g<=0){g=.28;let Y=h.map(ee=>({n:ee,d:Al(ee.actor.group.position,k)})).sort((ee,G)=>ee.d-G.d),V=f?8:u?9:15,$=f?36:u?40:59;Y.forEach(({n:ee,d:G},te)=>{ee.shown=G<$&&te<V,ee.actor.group.visible=ee.shown,ee.shown&&ee.actor.setDistance(G,f),Object.values(ee.actor.parts).forEach(ue=>ue.castShadow=ee.shown&&G<(u?6:13))})}for(let Y of h)v(Y,_,P);c.group.visible&&c.update(_)}function R(_=y,P=3){let k=null,A=P;for(let N of h){if(N.shop&&p!==N.shop.id||!N.shown)continue;let H=Al(N.npc.group.position,_);H<A&&(A=H,k=N.npc)}return k}function E(_,P=.27){for(let k of h){if(!k.shown)continue;let A=k.actor.group.position,N=_.x-A.x,H=_.z-A.z,F=Math.hypot(N,H),X=.24+P;if(F<X){let Y=F>.001?Math.atan2(N,H):k.actor.group.rotation.y;_.x=A.x+Math.sin(Y)*X,_.z=A.z+Math.cos(Y)*X}}}function S(_){l.materials.Shirt.color.setHex(cd[_]??cd.original)}function z(_){l.parts.HairNatural&&(l.parts.HairNatural.visible=_!=="close"),l.parts.HairClose&&(l.parts.HairClose.visible=_==="close")}function b(_,P,k=0){c.group.visible=!!(_&&P),c.group.visible&&(c.group.position.set(P.x,P.y||0,P.z),c.group.rotation.y=k)}function T(){for(let _ of[l,c,...h.map(P=>P.actor)])_.mixer.stopAllAction(),_.mixer.uncacheRoot(_.group),_.group.removeFromParent();for(let _ of["skeletons","materials","textures","geometries"])for(let P of o[_])P.dispose()}return M(0,{playerPosition:l.group.position}),{player:l.group,update:M,setQuality(_){f=_==="low",g=0},npcs:h.map(_=>_.npc),nearest:R,collideWalker:E,setOutfit:S,setHair:z,setPassenger:b,dispose:T}}var yt=(s,e,t)=>new B(s,e,t),Ll=Pt.clamp,Pl=Math.PI*2,vt={sedan:{name:"Choma LX",className:"Sedan",price:0,color:8470323,length:4.59,width:1.79,height:1.46,wheel:.324,axes:[.184,.793],nose:.65,deck:.91,waist:.92,arch:.055,cabin:[.278,.413,.693,.807],roof:.77,doorEnd:.572,seat:.47,spokes:7,accel:4.15,braking:9.5,top:30.5,roll:.038},suv:{name:"Mukula Trail",className:"SUV",price:1500,color:4413520,length:4.83,width:1.96,height:1.81,wheel:.382,axes:[.18,.793],nose:.89,deck:1.17,waist:1.11,arch:.075,cabin:[.25,.366,.844,.92],roof:.84,doorEnd:.52,seat:.67,spokes:6,accel:3.85,braking:8.6,top:27.3,roll:.06},pickup:{name:"Copperline D4",className:"Pickup",price:1150,color:10259310,length:5.32,width:1.9,height:1.75,wheel:.374,axes:[.157,.787],nose:.84,deck:1.07,waist:1.045,arch:.07,cabin:[.238,.349,.546,.592],roof:.84,doorEnd:.475,seat:.62,spokes:6,accel:3.7,braking:8.3,top:28,roll:.052},minibus:{name:"Bluebird Commuter",className:"Minibus",price:1900,color:4549765,length:5.88,width:1.98,height:2.18,wheel:.348,axes:[.177,.795],nose:.9,deck:1.22,waist:1.245,arch:.052,cabin:[.073,.19,.889,.967],roof:.9,doorEnd:.356,seat:.8,spokes:5,accel:2.66,braking:7.6,top:22.5,roll:.079},taxi:{name:"Cityline Meter",className:"Taxi",price:800,color:11969664,length:4.36,width:1.71,height:1.48,wheel:.306,axes:[.179,.797],nose:.685,deck:.93,waist:.936,arch:.054,cabin:[.252,.391,.694,.817],roof:.81,doorEnd:.55,seat:.49,spokes:5,accel:3.85,braking:9,top:28.2,roll:.04},luxury:{name:"Kafue Meridian",className:"Luxury saloon",price:2800,color:4345180,length:5.03,width:1.94,height:1.46,wheel:.35,axes:[.176,.798],nose:.675,deck:.925,waist:.96,arch:.059,cabin:[.296,.433,.685,.825],roof:.75,doorEnd:.581,seat:.47,spokes:10,accel:5.3,braking:10.7,top:36,roll:.031}};function Wi(s,e){for(let t=1;t<s.length;t++)if(e<=s[t][0]){let[n,i]=s[t-1],[r,o]=s[t];return Pt.lerp(i,o,Ll((e-n)/(r-n),0,1))}return s.at(-1)[1]}function dd(s,e){return s.width*.5*Wi([[0,.82],[.034,.946],[.103,.994],[.195,1],[.32,.98],[.51,.968],[.68,.986],[.79,1],[.895,.993],[.975,.939],[1,.849]],e)}function fd(s,e){let[t,,n,i]=s.cabin;return Wi([[0,s.nose],[t*.28,s.nose+.075],[t*.72,Math.max(s.wheel*2+.11,s.nose+.125)],[t,s.waist+.042],[n,s.waist+.07],[i,s.deck+.014],[(i+1)*.5,s.deck],[1,s.deck-.06]],e)}function S_(s,e){let t=Wi([[0,.3],[.075,.159],[.898,.16],[1,.31]],e),n=Math.min(...s.axes.map(r=>Math.abs((e-r)*s.length))),i=s.wheel+s.arch;return n>i+.048?t:n>i?Pt.lerp(s.wheel,t,(n-i)/.048):s.wheel+Math.sqrt(Math.max(0,i*i-n*n))}var qt=(s,e)=>(e-.5)*s.length;function w_(s,e,t=.4,n=0,i={}){let r=new an({color:e,roughness:t,metalness:n,...i});return r.name=s,r}function pd(s,e=!1){let t=[],n=[],i=[],r=s[0].length;s.forEach((a,l)=>a.forEach((c,h)=>{if(t.push(c.x,c.y,c.z),n.push(h/(r-1),l/(s.length-1)),l&&h){let u=(l-1)*r+h-1,d=u+1,f=l*r+h-1,g=f+1;e?i.push(u,d,f,d,g,f):i.push(u,f,d,d,f,g)}}));let o=new xt;if(o.setAttribute("position",new He(t,3)),o.setAttribute("uv",new He(n,2)),o.setIndex(i),o.computeVertexNormals(),s[0][0].distanceToSquared(s[0][r-1])<1e-9){let a=o.attributes.normal,l=yt(0,0,0),c=yt(0,0,0);s.forEach((h,u)=>{let d=u*r,f=d+r-1;l.fromBufferAttribute(a,d).add(c.fromBufferAttribute(a,f)).normalize(),a.setXYZ(d,l.x,l.y,l.z),a.setXYZ(f,l.x,l.y,l.z)})}return o}function ud(s,e,t=!1){let n=s.reduce((c,h)=>c.add(h),yt(0,0,0)).multiplyScalar(1/s.length),i=Math.max(...s.map(c=>Math.abs(c.x)))||1,r=[],o=[],a=[];for(let c=0;c<s.length-1;c++)(e?[n,s[c],s[c+1]]:[n,s[c+1],s[c]]).forEach(u=>{if(r.push(u.x,u.y,u.z),o.push(u.x,u.y),t){let d=u.x/i,f=yt(.35*d*Math.abs(d),.035,e?-1:1).normalize();a.push(f.x,f.y,f.z)}});let l=new xt;return l.setAttribute("position",new He(r,3)),l.setAttribute("uv",new He(o,2)),t?l.setAttribute("normal",new He(a,3)):l.computeVertexNormals(),l}var Cr=class{constructor(e=!1){this.bins=new Map,this.compact=e}add(e,t,n=null,i=null,r=null){i&&e.scale(...i),r&&(e.rotateX(r[0]),e.rotateY(r[1]),e.rotateZ(r[2])),n&&e.translate(...n),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(e)}box(e,t,n,i=null){this.add(new dn(...n),e,t,null,i)}orb(e,t,n){this.add(new yi(1,this.compact?8:12,this.compact?5:8),e,t,n)}pipe(e,t,n=.012,i=18,r=5){let o=t.map(a=>Array.isArray(a)?yt(...a):a);this.add(new Bo(new _r(o,!1,"centripetal"),i,n,r,!1),e)}finish(e,t=!0,n=null,i=[]){if(n){let r=[];for(let[o,a]of this.bins)if(!(i.includes(o)||o.map)){for(let l of a){let c=l.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)o.color.toArray(h,u*3);l.setAttribute("color",new Tt(h,3)),r.push(l)}this.bins.delete(o)}r.length&&this.bins.set(n,r)}for(let[r,o]of this.bins){let l=o.map(p=>p.attributes.position.count).reduce((p,y)=>p+y,0),c=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l*2),d=[],f=r.vertexColors?new Float32Array(l*3):null,g=0;for(let p of o){c.set(p.attributes.position.array,g*3),h.set(p.attributes.normal.array,g*3),f&&p.attributes.color&&f.set(p.attributes.color.array,g*3),p.attributes.uv&&u.set(p.attributes.uv.array,g*2);let y=p.attributes.position.count;if(p.index)for(let v of p.index.array)d.push(v+g);else for(let v=0;v<y;v++)d.push(v+g);g+=y,p.dispose()}let x=new xt;f&&x.setAttribute("color",new Tt(f,3)),x.setAttribute("position",new Tt(c,3)),x.setAttribute("normal",new Tt(h,3)),x.setAttribute("uv",new Tt(u,2)),x.setIndex(d),x.computeBoundingSphere();let m=new et(x,r);m.name=r.name,m.castShadow=t&&!r.transparent,m.receiveShadow=!r.transparent,e.add(m)}this.bins.clear()}};function T_(s){let e=Array.from({length:42},(t,n)=>n/41);for(let t of s.axes){let n=(s.wheel+s.arch)/s.length;for(let i=0;i<=22;i++)e.push(t+n*Math.cos(i*Math.PI/22));e.push(t-n-.048/s.length,t+n+.048/s.length)}return[...new Set(e.filter(t=>t>=0&&t<=1).map(t=>Number(t.toFixed(5))))].sort((t,n)=>t-n)}function Ar(s,e){let t=dd(s,e),n=fd(s,e),i=S_(s,e),r=Ll((i-.28)/.46,0,1),o=qt(s,e),a=Math.exp(-e*32)*.125-Math.exp((e-1)*32)*.106,l=[[0,n],[.34,n+.014],[.64,n+.024],[.79,n+.028],[.905,n+.026],[.967,n+.014],[.994,n-.008],[1.002,n-.031],[1.003,Pt.lerp(n-.04,i+.025,.48)],[.984+r*.018,i+.026],[.98+r*.02,i],[.913,i-.001],[.77,i+.006],[.5,.213],[0,.213]];return l.concat(l.slice(1,-1).reverse().map(([h,u])=>[-h,u]),[l[0]]).map(([h,u])=>yt(h*t,u,o+a*Math.pow(Math.abs(h),3)))}function oi(s,e,t,n,i=.012){return yt(e*(dd(s,t)+i),n,qt(s,t))}function md(s,e){let[t,n,i,r]=s.cabin,o=Wi([[t,s.waist+.045],[t+(n-t)*.54,s.waist+(s.height-s.waist)*.56],[n,s.height-.022],[(n+i)*.5,s.height],[i,s.height-.025],[i+(r-i)*.5,s.waist+(s.height-s.waist)*.65],[r,s.deck+.014]],e),a=Wi([[t,.85],[n,s.roof],[i,s.roof*.99],[r,.84]],e)*s.width/2,l=Wi([[t,s.waist+.041],[n,s.waist+.057],[i,s.waist+.07],[r,s.deck+.015]],e),c=Wi([[t,.85],[n,.909],[i,.913],[r,.84]],e)*s.width/2,h=.02*Math.sin(Math.PI*Ll((e-t)/(r-t),0,1));return{h:o,wi:a,ybase:l,baseW:c,z:qt(s,e),lift:h}}function Rr(s,e,t){let n=md(s,e);return yt(n.wi*t,n.h+(1-t*t)*(.023+n.lift),n.z)}function Hn(s,e,t,n=1){let i=md(s,e);return yt(t*Pt.lerp(i.baseW,i.wi,n),Pt.lerp(i.ybase,i.h,n),i.z)}function E_(s,e,t,n,i=!1){let r=new Cr,o=new wt,a=s.wheel,l=s.width*.121,c=l*.5,h=[[.67,-.46],[.76,-.51],[.895,-.49],[.981,-.391],[1,-.24],[1,.24],[.981,.391],[.895,.49],[.75,.51],[.65,.46]],u=t?40:i?20:16;r.add(pd(h.map(([x,m])=>Array.from({length:u+1},(p,y)=>{let v=y*Pl/u;return yt(m*l,Math.cos(v)*a*x,Math.sin(v)*a*x)})),!0),e.rubber);let d=(x,m,p,y,v=u)=>r.add(new ki(p,p,y,v),x,[m,0,0],null,[0,0,-Math.PI/2]),f=a*.719;d(e.black,n*(c-.048),f,.035),(t||i)&&d(e.rotor,n*(c-.038),a*.586,.027);let g=(x,m,p,y)=>r.add(new yr(p,y,t?6:4,u),x,[n*m,0,0],null,[0,Math.PI/2,0]);g(e.alloy,c-.001,f,.014),t&&(g(e.brushed,c+.003,f+.009,.004),g(e.rubber,c+.001,a*.814,.004));for(let x=0;x<s.spokes;x++){let m=Pl*x/s.spokes+(n<0?.1:0),p=t&&s.spokes>=9?2:1;for(let y=0;y<p;y++){let v=y===0?-.029:.084,M=m+v*.43+(y?.175:.048),R=(_,P,k)=>yt(n*k,_*Math.cos(P),_*Math.sin(P)),E=.1,S=p===1?.082:.04,z=[R(a*.199,m-E,c+.004),R(a*.199,m+E,c+.004)],b=[R(a*.45,m+v-.07,c-.003),R(a*.45,m+v+.07,c-.003)],T=[R(a*.7,M-S,c+.005),R(a*.7,M+S,c+.005)];cn(r,e.alloy,[z,b,T],n<0)}if(t&&x%2===0){let y=m+.063,v=n*(c-.021);r.box(e.black,[v,a*.514*Math.cos(y),a*.514*Math.sin(y)],[.003,.012,.011])}}if(d(e.alloy,n*(c+.003),a*.222,.031,16),d(e.trim,n*(c+.023),a*.098,.008,12),t)for(let x=0;x<5;x++){let m=Pl*x/5;r.box(e.brushed,[n*(c+.023),a*.155*Math.cos(m),a*.155*Math.sin(m)],[.005,.012,.012])}return r.finish(o,t,i?e.opaque:null),o}function cn(s,e,t,n=!1){s.add(pd(t,n),e)}function A_(s,e){let t=(i,r,o=.55,a=.08)=>{let l=new Et({color:r,roughness:o,metalness:a,side:Nt});return l.name=i,l},n={paint:w_("Baked enamel",s,.29,.45,{clearcoat:.8,clearcoatRoughness:.2,side:Nt}),trim:t("Satin mouldings",2632233,.44,.36),black:t("Recessed vents",1251094,.57),brushed:t("Brushed brightwork",12171693,.26,.79),alloy:t("Cast alloy",8817545,.32,.68),rubber:t("Tyre sidewall",2434339,.87,.02),rotor:t("Brake rotor",7631979,.45,.66),inside:t("Woven upholstery",3684403,.91),cream:t("Commuter ivory",14342343),amber:t("Taxi amber",12032326),lamp:t("Projector lens",13686216,.19,.36),tail:t("Rear lamp",10368816,.23,.33),glass:t("Smoked safety glass",5662053,.21,.16)};return n.glass.transparent=e,n.glass.opacity=e?.36:1,n.glass.depthWrite=!e,n.glass.forceSinglePass=!0,n.lamp.emissive.setHex(16772556),n.lamp.emissiveIntensity=.14,n.tail.emissive.setHex(16720923),n.tail.emissiveIntensity=.22,n}function Dn(s,e,t){return Array.from({length:t+1},(n,i)=>Pt.lerp(s,e,i/t))}function Il(s,e,t){return[e,...s.filter(n=>n>e+1e-5&&n<t-1e-5),t]}function R_(s,e,t,n,i,r){let o=r?T_(t):[...new Set([...Dn(0,1,18),...t.axes.flatMap(g=>Dn(0,Math.PI,9).map(x=>g+(t.wheel+t.arch)/t.length*Math.cos(x)))])].sort((g,x)=>g-x),a=t.cabin[0],l=t.cabin[3],c=a+.012,h=t.doorEnd,u=(g,x)=>Ar(t,g).slice(0,5).map(m=>yt(m.x*x,m.y,m.z));for(let g of[-1,1]){[[0,a],[l,1]].forEach(([m,p])=>{i==="pickup"&&m===l||cn(s,n.paint,Il(o,m,p).map(y=>u(y,g)),g<0)});for(let[m,p]of[[0,c],[c,h],[h,1]]){let y=g===1&&m===c,v=y?e:s,R=Il(o,m,p).map(z=>Ar(t,z).slice(4,11).map(b=>yt(b.x*g,b.y,b.z)));cn(v,n.paint,R,g<0);let E=Math.max(m,a),S=Math.min(p,l);if(S>E+1e-5){let z=Il(o,E,S).map(b=>{let T=Ar(t,b)[4];return[Hn(t,b,g,0),yt(T.x*g,T.y,T.z)]});cn(v,n.paint,z,g<0)}y&&cn(e,n.inside,R.map(z=>[z[0].clone().add(yt(-.078,-.025,0)),z.at(-1).clone().add(yt(-.061,.018,0))]),!0)}for(let m of t.axes){let p=t.wheel+t.arch,y=Dn(0,Math.PI,r?20:10).map(v=>oi(t,g,m+Math.cos(v)*p/t.length,t.wheel+Math.sin(v)*p+.004,.002));s.pipe(i==="suv"||i==="pickup"?n.trim:n.paint,y,i==="suv"||i==="pickup"?.023:.011,r?20:9,4),cn(s,n.black,y.map(v=>[v.clone(),v.clone().add(yt(-g*.23,-.018,0))]),g>0)}let x=qt(t,(a+l)/2);s.box(n.trim,[g*t.width*.457,.198,x],[.094,.107,(l-a)*t.length*.82])}let d=Ar(t,0),f=Ar(t,1);s.add(ud(d,!0,!0),n.paint),s.add(ud(f,!1,!0),n.paint),s.box(n.black,[0,.233,0],[t.width*.86,.079,t.length*.82]),s.box(n.inside,[0,.285,qt(t,(a+l)/2)],[t.width*.89,.09,(l-a)*t.length])}function C_(s,e,t,n,i,r){let[o,a,l,c]=t.cabin,h=o+.012,u=t.doorEnd,d=x=>Dn(-1,1,r?9:5).map(m=>Rr(t,x,m));for(let[x,m,p]of[[o,a,n.glass],[a,l,i==="minibus"?n.cream:n.paint],[l,c,n.glass]])cn(s,p,Dn(x,m,r?5:3).map(d));for(let x of[-1,1]){for(let[y,v]of[[o,h],[h,u],[u,c]]){let M=x===1&&y===h?e:s,R=[...new Set([y,...[a,l].filter(E=>E>y&&E<v),v])];cn(M,n.glass,R.map(E=>[Hn(t,E,x,1),Hn(t,E,x,0)]),x<0),M.pipe(n.trim,R.map(E=>Hn(t,E,x,0)),.014,r?15:6,4)}let m=x===1?e:s;if(i==="minibus"||i==="suv"){let y=i==="minibus"?a:a+.01,M=Dn(y,l,12).map(R=>[Hn(t,R,x,1).add(yt(x*.009,.009,0)),Hn(t,R,x,i==="minibus"?.825:.94).add(yt(x*.009,0,0))]);cn(s,i==="minibus"?n.cream:n.paint,M,x<0)}s.pipe(n.paint,[o,(o+a)/2,a].map(y=>Rr(t,y,x)),i==="minibus"?.049:.034,10,5),s.pipe(i==="minibus"?n.cream:n.paint,[a,(a+l)/2,l].map(y=>Rr(t,y,x)),.033,10,5),s.pipe(n.paint,[l,(l+c)/2,c].map(y=>Rr(t,y,x)),i==="pickup"?.052:.038,10,5);let p=(y,v,M)=>cn(s,M,[[Hn(t,y-v,x,1),Hn(t,y-v,x,0)],[Hn(t,y+v,x,1),Hn(t,y+v,x,0)]],x<0);if(p(u+.009,.009,n.trim),i==="minibus")for(let y of[.48,.64,.8])p(y,.009,n.cream);else i==="suv"&&p(.756,.014,n.trim);if(r){let y=R=>oi(t,x,R,t.waist-.093,.004);m.box(n.brushed,y(u-.044).toArray(),[.037,.038,.16]),i!=="pickup"&&s.box(n.trim,y(c-.07).toArray(),[.03,.034,.137]);let v=oi(t,x,h+.046,t.waist+.08,.035);m.pipe(n.trim,[v,v.clone().add(yt(x*.12,.039,0))],.023,3,5),m.orb(n.paint,v.clone().add(yt(x*.134,.058,0)).toArray(),[.097,.057,.126]);let M=[oi(t,x,u-.002,t.waist-.015,.005),oi(t,x,u-.01,.48,.005),oi(t,x,u-.032,.3,0)];m.pipe(n.black,M,.008,8,4)}}let f=qt(t,(a+t.doorEnd)*.5+.018),g=(x,m=!1)=>{for(let p of[-1,1]){let y=p*t.width*.213;s.orb(n.inside,[y,t.seat-.07,x],[.245,.094,.265]),s.orb(n.inside,[y,t.seat+.189,x+.18],[.244,.286,.09]),r&&s.orb(n.inside,[y,t.seat+.475,x+.205],[.124,.095,.071])}};if(r){if(g(f),i==="minibus")for(let p of[.44,.585,.73,.855])g(qt(t,p),!0);else i!=="pickup"&&g(qt(t,Math.min(l-.02,.7)),!0);s.box(n.inside,[0,t.waist-.084,qt(t,o+.045)],[t.width*.8,.153,.27]);let x=f-.345,m=t.width*.213;s.add(new yr(.164,.017,6,28),n.trim,[m,t.seat+.36,x],null,[-.34,0,0]),s.orb(n.trim,[m,t.seat+.358,x],[.084,.047,.035]),s.box(n.trim,[0,t.seat-.09,f],[.176,.22,.63]),s.box(n.brushed,[0,t.seat+.042,f-.154],[.025,.12,.026],[-.22,0,0]),s.pipe(n.black,Dn(-.58,.53,9).map(p=>Rr(t,o+.014,p).add(yt(0,.007,0))),.008,9,4)}return f}function P_(s,e,t,n,i){let r=-e.length*.5,o=e.length*.5,a=e.width*.5,l=(c,h,u,d,f,g,x,m,p=0)=>{let y=(v,M,R)=>yt(c*v*a,M+(R?x:-x),g+p*v*v);cn(s,m,[[y(h,d,1),y(u,f,1)],[y(h,d,0),y(u,f,0)]])};for(let c of[-1,1]){let h=e.nose-.055,u=e.deck-.15,d=n==="minibus"||n==="pickup"||n==="suv",f=h+(d?.015:-.008),g=(R,E,S)=>yt(c*R*a,E,r+.124*Math.pow(Math.abs(R)/.83,3)+Math.max(0,R-.805)*.52+S),x=(R,E,S,z,b,T)=>cn(s,T,Dn(R,E,9).map(_=>[g(_,S(_)+z(_),b),g(_,S(_)-z(_),b)]),c>0),m=R=>()=>R,p=Dn(0,.94,18),y=[[.19,-.023],[.225,-.063],[.27,-.087],[.343,-.077],[.42,-.023],[.46,.004]].map(([R,E])=>p.map(S=>g(S,R+.042*Math.pow(S,3),E*(1-S*.13))));cn(s,t.paint,y,c>0),x(0,.87,R=>.234+.039*R**3,m(.015),-.07,t.trim),x(0,.47,R=>.325+.015*R,R=>.047-.036*R,-.095,t.black),x(.55,.81,R=>.329+(R-.54)*.074,R=>.04-(R-.55)*.036,-.085,t.trim);let v=R=>f+(R-.45)*.13,M=R=>(d?.068:.05)*(1.04-(R-.5)*.88);x(.41,.916,v,M,-.029,t.trim),x(.428,.895,R=>v(R)+M(R)*.7,m(d?.009:.006),-.046,t.lamp),x(.428,.878,R=>v(R)-M(R)*.71,m(.005),-.041,t.brushed);for(let R of i?[.56,.71]:[.65]){let E=g(R,v(R)-.004,-.046);s.orb(t.brushed,E.toArray(),[d?.056:.047,d?.045:.031,.015]),s.orb(t.lamp,E.clone().add(yt(0,0,-.013)).toArray(),[.027,d?.027:.019,.013])}x(0,.43,R=>f-.07+.019*R,R=>(d?.09:.069)-R*.077,-.03,t.black);for(let R=0;R<(i?4:2);R++)x(.014,.39,E=>f-.11+R*.024+.019*E,m(.0038),-.035,t.brushed);if(l(c,.5,.9,u,u+.04,o+.025,d?.064:.037,t.tail,-.1),l(c,.58,.87,u-.007,u+.025,o+.027,.008,t.brushed,-.1),i){let R=e.cabin[0];s.pipe(t.trim,Dn(.077,R-.019,10).map(E=>yt(c*a*(.58+E*.38),fd(e,E)+.027,qt(e,E))),.004,12,4)}if(n==="minibus"){let R=Dn(.222,.935,16).map(E=>[oi(e,c,E,.92,.004),oi(e,c,E,.825,.004)]);cn(s,t.cream,R),l(c,.56,.85,.56,.56,o+.02,.031,t.amber,-.083)}n==="suv"&&(s.pipe(t.trim,[[c*a*.67,e.height+.025,qt(e,.4)],[c*a*.67,e.height+.09,qt(e,.45)],[c*a*.67,e.height+.09,qt(e,.75)],[c*a*.67,e.height+.023,qt(e,.8)]],.028,12,5),s.box(t.brushed,[c*a*.982,.269,.02],[.121,.055,e.length*.36]))}if(n==="pickup"){let h=qt(e,.7965),u=(1-.593)*e.length;s.box(t.trim,[0,.745,h],[e.width*.882,.102,u*.955]),s.box(t.trim,[0,.894,o-.11],[e.width*.88,.26,.093]);for(let d of[-1,1])if(s.box(t.trim,[d*e.width*.438,.9,h],[.071,.33,u*.95]),s.box(t.paint,[d*e.width*.462,e.deck-.015,h],[.129,.06,u*.97]),i)for(let f=0;f<7;f++)s.box(t.black,[d*f*.099,.804,h],[.038,.023,u*.86])}if(n==="taxi"&&(s.box(t.amber,[0,e.height+.083,qt(e,.535)],[.41,.13,.172],[-.07,0,0]),i)){let c=document.createElement("canvas");c.width=128,c.height=40;let h=c.getContext("2d");h.fillStyle="#d6b35d",h.fillRect(0,0,128,40),h.font="bold 29px sans-serif",h.textAlign="center",h.fillStyle="#1a201e",h.fillText("TAXI",64,31);let u=new Pn(c);u.colorSpace=ct;let d=new Et({map:u});s.add(new Mn(.37,.105),d,[0,e.height+.086,qt(e,.535)-.09],null,[0,Math.PI,0])}if(i){let c=document.createElement("canvas");c.width=256,c.height=72;let h=c.getContext("2d");h.fillStyle="#c4bfa1",h.fillRect(0,0,256,72),h.fillStyle="#34383a",h.font="bold 34px sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText("DOM • "+n.slice(0,3).toUpperCase(),128,37);let u=new Pn(c);u.colorSpace=ct;let d=new Et({map:u,roughness:.49});d.name="Fictional registration",s.box(t.trim,[0,e.deck-.32,o+.028],[.408,.135,.056]),s.add(new Mn(.391,.118),d,[0,e.deck-.32,o+.059])}}function I_(s,e){s.updateMatrixWorld(!0);let t=[],n=[],i=[],r=[],o=[],a=[],l=new B,c=new je,h=new B;s.traverse(d=>{if(!d.isMesh)return;let f=d.geometry,g=t.length/3,x=d.material.color;c.getNormalMatrix(d.matrixWorld);let m=d;for(;m&&!m.userData.wheelHub;)m=m.parent;let p=m?.userData.wheelHub||[0,0,0,0],y=d.material.name==="Rear lamp"?1:0;for(let v=0;v<f.attributes.position.count;v++)h.fromBufferAttribute(f.attributes.position,v).applyMatrix4(d.matrixWorld),t.push(h.x,h.y,h.z),l.fromBufferAttribute(f.attributes.normal,v).applyMatrix3(c).normalize(),n.push(l.x,l.y,l.z),i.push(x.r,x.g,x.b),r.push(...p),o.push(y);if(f.index)for(let v of f.index.array)a.push(v+g);else for(let v=0;v<f.attributes.position.count;v++)a.push(v+g)});let u=new xt;for(let[d,f]of[["position",t],["normal",n],["color",i]])u.setAttribute(d,new He(f,3));return u.setAttribute("wheelHub",new He(r,4)),u.setAttribute("stopLens",new He(o,1)),u.setIndex(a),u.computeBoundingSphere(),new et(u,e)}function Xi(s){let e=new Set,t=new Set,n=new Set;s.traverse(i=>{i.geometry&&e.add(i.geometry),i.material&&t.add(i.material)});for(let i of t){for(let r of Object.values(i))r?.isTexture&&n.add(r);i.dispose()}for(let i of n)i.dispose();for(let i of e)i.dispose();s.removeFromParent()}function Pr(s,e=!0,t=null,n=!1){let i=vt[s],r=A_(t??i.color,e),o=new wt,a=new wt,l=new wt,c=new wt,h=new wt;n&&(r.opaque=new Ns({vertexColors:!0,side:Nt}));let u=new Cr(n),d=new Cr(n);R_(u,d,i,r,s,e&&!n);let f=C_(u,d,i,r,s,e);P_(u,i,r,s,e);let g=[r.paint,r.glass,r.lamp,r.tail];u.finish(l,e,r.opaque,g),d.finish(h,e,r.opaque,g);let x=oi(i,1,i.cabin[0]+.012,.3,-.038);c.position.copy(x),h.position.copy(x).multiplyScalar(-1),c.add(h),l.add(c),l.rotation.y=Math.PI,a.add(l),o.add(a);let m=[];for(let y of i.axes)for(let v of[-1,1]){let M=new wt,R=E_(i,r,e&&!n,v,n);M.add(R),M.position.set(-v*(i.width*.5-i.width*.059),i.wheel,-qt(i,y)),R.rotation.y=Math.PI,M.userData.wheelHub=[M.position.x,M.position.y,M.position.z,1];let E=new wt;M.remove(R),E.add(R),M.add(E),o.add(M),m.push({steer:M,spin:E,front:y===i.axes[0]})}let p=yt(-i.width*.213,i.seat,-f);return{group:o,suspension:a,wheels:m,hinge:c,seat:p,eye:p.clone().add(yt(0,.68,0)),materials:r}}function gd(s,e){let t=Pr(s,!1,e),n=new Et({vertexColors:!0,roughness:.41,metalness:.17,side:Nt}),i=I_(t.group,n);return n.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 wheelHub;
      attribute vec3 wheelMotion;
      attribute float stopLens;
      varying float stopIntensity;
      vec3 moveWheel(vec3 p){
        float c=cos(wheelMotion.x),s=sin(wheelMotion.x);
        p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);
        float yaw=wheelHub.z>0.?wheelMotion.y:0.;
        return vec3(cos(yaw)*p.x+sin(yaw)*p.z,p.y,-sin(yaw)*p.x+cos(yaw)*p.z);
      }`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      if(wheelHub.w>.5)objectNormal=moveWheel(objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      if(wheelHub.w>.5)transformed=wheelHub.xyz+moveWheel(transformed-wheelHub.xyz);
      stopIntensity=stopLens*wheelMotion.z;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float stopIntensity;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=stopIntensity*vec3(1.25,.035,.008);`)},Xi(t.group),i}var rn=Pt.clamp,pn=(s=0,e=0,t=0)=>new B(s,e,t);function L_(s,e){return s===0&&[0,31,-31].includes(e)||e===0&&Math.abs(s)===31}function Nl(s,e,t){let n=((t+Math.abs(s*7+e*3)%9)%23+23)%23;return n<10?"ns":n<11.5?"all-red":n<21.5?"ew":"all-red"}function D_(s,e){let t=1/0;for(let n of ut)t=Math.min(t,Math.abs(s-n)-pt(n,!0),Math.abs(e-n)-pt(n,!1));return t<0?"road":t<2.5?"pavement":"yard"}function qi(s,e,t,n){return s+(e-s)*(1-Math.exp(-n*t))}function Yi(s,e){return Math.hypot(s.x-e.x,s.z-e.z)}function N_(s,e,t,n=0){return pn(s.x+Math.sin(e)*t-Math.cos(e)*n,s.y||0,s.z+Math.cos(e)*t+Math.sin(e)*n)}function Ir(s,e){return pn(s.position.x+Math.cos(s.heading)*e.x+Math.sin(s.heading)*e.z,s.position.y+e.y,s.position.z-Math.sin(s.heading)*e.x+Math.cos(s.heading)*e.z)}var Dl=class{constructor(){this.ctx=null,this.enabled=!0,this.active=!1,this.lastKnock=-2}unlock(){if(this.enabled)try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=this.master=t.createGain(),i=this.tone=t.createBiquadFilter();n.gain.value=1e-4,n.connect(t.destination),i.type="lowpass",i.frequency.value=310,i.Q.value=.55,i.connect(n),this.oscs=[1,2.015].map((l,c)=>{let h=t.createOscillator(),u=t.createGain();return h.type=c?"triangle":"sawtooth",u.gain.value=c?.038:.065,h.connect(u),u.connect(i),h.start(),h});let r=t.createBuffer(1,Math.ceil(t.sampleRate*1.25),t.sampleRate),o=r.getChannelData(0),a=0;for(let l=0;l<o.length;l++)a=.72*a+.28*(Math.random()*2-1),o[l]=a;this.noise=t.createBufferSource(),this.noise.buffer=r,this.noise.loop=!0,this.road=t.createGain(),this.road.gain.value=.002,this.noise.connect(this.road),this.road.connect(n),this.noise.start()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}update(e,t,n,i,r){if(this.active=n,!this.ctx)return;let o=this.ctx,a=o.currentTime,l=Math.abs(e),c=l<4?1:l<8?2:l<15?3:l<23?4:5,h=[0,0,4,8,15,23][c],u=920+Math.min(1,(l-h)/(c===1||c===2?4:8))*2e3+t*590,d=(i==="minibus"||i==="pickup"?1.48:1.83)*u/60;this.oscs[0].frequency.setTargetAtTime(d,a,.085),this.oscs[1].frequency.setTargetAtTime(d*2.01,a,.085),this.tone.frequency.setTargetAtTime(255+u*.19,a,.1),this.road.gain.setTargetAtTime(.009+Math.min(.072,l*.0022)+(r?.017:0),a,.075),this.master.gain.setTargetAtTime(this.enabled&&n?.65:1e-4,a,.06)}knock(){if(!this.enabled||!this.ctx)return;let e=this.ctx,t=e.currentTime;if(t-this.lastKnock<.45)return;this.lastKnock=t;let n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(100,t),n.frequency.exponentialRampToValueAtTime(39,t+.14),i.gain.setValueAtTime(.095,t),i.gain.exponentialRampToValueAtTime(1e-4,t+.18),n.connect(i),i.connect(e.destination),n.start(),n.stop(t+.19),n.onended=()=>{n.disconnect(),i.disconnect()}}mute(e){this.enabled=!e,this.ctx&&this.master&&e&&this.master.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.025)}pause(){this.ctx&&this.master&&this.master.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.025)}dispose(){if(this.ctx){this.noise.stop();for(let e of this.oscs)e.stop();this.ctx.close().catch(()=>{}),this.ctx=null}}};function U_(s,e,t,n,i){let r=[pn(s,0,e),pn(s,0,n),pn(t,0,n),pn(t,0,e)];i&&r.reverse();let o=r.map((u,d)=>r[(d+1)%4].clone().sub(u).normalize()),a=o.map((u,d)=>{let f=u.z?r[d].x:r[d].z;return pt(f,!!u.z)*.51}),l=r.map((u,d)=>{let f=(d+3)%4,g=o[d],x=o[f],m=u.clone();m.x+=g.z*a[d]+x.z*a[f],m.z-=g.x*a[d]+x.x*a[f];let p=x.z*g.x-x.x*g.z<0,y=p?4.7:2.9;return{in:m.clone().addScaledVector(x,-y),q:m,out:m.clone().addScaledVector(g,y)}}),c=[];for(let u=0;u<4;u++){let d=l[u],f=l[(u+1)%4],g=new Ds(d.in,d.q,d.out);c.push(...g.getPoints(8).slice(0,-1),d.out.clone());let x=Math.max(1,Math.ceil(d.out.distanceTo(f.in)/1.6));for(let m=1;m<x;m++)c.push(d.out.clone().lerp(f.in,m/x))}let h=[0];for(let u=0;u<c.length;u++)h.push(h.at(-1)+c[u].distanceTo(c[(u+1)%c.length]));return{points:c,lengths:h,total:h.at(-1)}}function xd(s,e,t){let n=(e%s.total+s.total)%s.total,i=0,r=s.points.length;for(;i+1<r;){let c=i+r>>1;s.lengths[c]<=n?i=c:r=c}let o=s.points[i],a=s.points[(i+1)%s.points.length],l=s.lengths[i+1]-s.lengths[i];t.position.copy(o).lerp(a,(n-s.lengths[i])/l),t.heading=Math.atan2(a.x-o.x,a.z-o.z)}var _d=[[-31,-31,31,31,!1],[-31,-31,31,31,!0],[0,-78,78,0,!0],[-78,0,0,78,!1],[0,-31,78,31,!1],[-78,-31,0,31,!0],[-31,0,31,78,!1],[-78,-78,0,0,!1],[0,0,78,78,!1],[-78,-78,31,-31,!0],[-112,-31,-31,78,!0],[31,-112,112,31,!0],[-31,-78,31,0,!1],[-112,31,31,112,!1]];function O_(s,e){let t=Object.keys(vt),n=[],i=[],r=new dt;for(let h=0;h<t.length;h++){let u=t[h],d=gd(u),f=Math.ceil(e/t.length),g=Math.max(f,1),x=new ii(new Float32Array(g*3),3);x.setUsage(Vi),d.geometry.setAttribute("wheelMotion",x);let m=new bn(d.geometry,d.material,g);m.instanceMatrix.setUsage(Vi),m.count=0,m.frustumCulled=!1,m.name="Road traffic · "+u,m.castShadow=!1,m.receiveShadow=!0,s.add(m),n.push(m)}for(let h=0;h<e;h++){let u=h%t.length,d=t[u],f=U_(..._d[h%_d.length]),g=n[u].count++,x={id:h,kind:d,route:f,slot:g,batch:n[u],position:pn(),heading:0,speed:2.5,desired:5+h*3%6,length:vt[d].length,arc:f.total*((h*.369+.315)%1),braking:!1,wheelPhase:0,wheelYaw:0};xd(f,x.arc,x),i.push(x)}let o=new Map;for(let h of ut)for(let u of ut)o.set(h+","+u,{x:h,z:u,signal:L_(h,u),dir:"",until:0,owner:-1});function a(h,u,d){let f=Math.sin(h.heading),g=Math.cos(h.heading),x=Math.abs(g)>.9,m=Math.abs(f)>.9,p=h.desired;h.stopTravel=1/0;for(let M of d){if(!M||M===h)continue;let R=M.position||M;if(!Number.isFinite(R.x)||!Number.isFinite(R.z))continue;let E=R.x-h.position.x,S=R.z-h.position.z,z=E*f+S*g,b=Math.abs(E*g-S*f),T=Number.isFinite(M.length);if(z<=0||z>20||b>(T?1.45:1.55))continue;let _=z-h.length*.5-(T?M.length*.5:.3),P=Math.max(0,(M.speed||0)*Math.cos(M.heading-h.heading))||0;p=Math.min(p,_<=1.7?0:Math.sqrt(Math.max(0,P*P+4*(_-1.7))))}if(!x&&!m)return p;let y=h.position,v=x?"ns":"ew";for(let M of o.values()){let R=M.x-y.x,E=M.z-y.z,S=R*f+E*g,z=Math.abs(R*g-E*f);if(S<-.01||S>19||z>(x?pt(M.x,!0):pt(M.z,!1))+.45)continue;let b=x?pt(M.z,!1):pt(M.x,!0),T=S-b-1.65-h.length*.5;if(T<-.15)continue;if(M.signal?Nl(M.x,M.z,u)!==v:M.until>u&&M.dir!==v){let P=Math.max(0,T-.18);h.stopTravel=Math.min(h.stopTravel,P),p=Math.min(p,Math.sqrt(2*3.1*P),P*1.45)}else!M.signal&&T<4&&(M.dir=v,M.until=u+3.2,M.owner=h.id)}return p}let l=70;function c(h){for(let u of n)u.count=0;for(let u of i)h&&Yi(u.position,h)>l||(u.slot=u.batch.count++,r.position.copy(u.position),r.position.y=.028,r.rotation.set(0,u.heading,0),r.updateMatrix(),u.batch.setMatrixAt(u.slot,r.matrix),u.batch.geometry.attributes.wheelMotion.setXYZ(u.slot,u.wheelPhase,u.wheelYaw,u.braking?1:.02));for(let u of n)u.instanceMatrix.needsUpdate=!0,u.geometry.attributes.wheelMotion.needsUpdate=!0}return c(),{actors:i,setQuality(h){l=h==="low"?44:h==="high"?88:68},step(h,u,d,f,g){let x=g?.length?g:[],m=[...i,d,f,...x];for(let p of i){let y=a(p,u,m),v=p.heading;p.braking=y<p.speed-.18||y<.12,p.speed=Pt.lerp(p.speed,y,Math.min(1,h*(y<p.speed?4:1.3))),y<.1&&p.speed<.25&&(p.speed=0);let M=Math.min(p.speed*h,p.stopTravel);M<p.speed*h&&(p.speed=M/h),p.arc+=M,xd(p.route,p.arc,p);let R=Math.atan2(Math.sin(p.heading-v),Math.cos(p.heading-v));p.wheelPhase=(p.wheelPhase+p.speed*h/vt[p.kind].wheel)%(Math.PI*2),p.wheelYaw=qi(p.wheelYaw,rn(R*p.length/Math.max(.01,p.speed*h),-.55,.55),7,h)}c(f||d.position)},dispose(){for(let h of n)h.geometry.dispose(),h.material.dispose(),h.dispose(),h.removeFromParent()}}}function yd(s,e,t,n,i,r=!1){vt[e]||(e="sedan");let o=vt[e],a=Pr(e,!0,null,r),l=new wt;l.add(a.group),s.add(l),l.name=o.name,l.position.set(t,0,n),l.rotation.y=i;let c=[];for(let h of[-1,1]){let u=new Os(16769709,18,35,.42,.55,1.4);u.position.set(h*o.width*.36,o.nose-.025,o.length*.49),u.target.position.set(h*o.width*.43,0,15),l.add(u,u.target),u.visible=!1,c.push(u)}return{group:l,rig:a,kind:e,position:l.position,heading:i,speed:0,gear:"N",steer:0,slip:0,pitch:0,roll:0,heave:0,wheelPhase:0,reverseHold:0,seat:a.seat,eye:a.eye,lights:!1,braking:!1,spots:c,length:o.length,width:o.width,driverSeatHeight:a.seat.y}}function na(s,e,t){s.lights=!!e,s.braking=!!t;for(let n of s.spots)n.visible=s.lights;s.rig.materials.lamp.emissiveIntensity=e?1.55:.11,s.rig.materials.tail.emissiveIntensity=t?2.5:e?.57:.13}function F_(s,e,t,n){let i=vt[e.kind],r=i.width*.49,o=!1;for(let a of[-i.length*.5+r,0,i.length*.5-r]){let l=N_(e.position,e.heading,a),c=l.clone();s.collide(l,r)&&(e.position.x+=l.x-c.x,e.position.z+=l.z-c.z,o=!0);for(let h of t){if(Yi(h.position,e.position)>7.5)continue;let u=Math.sin(h.heading),d=Math.cos(h.heading),f=h.length*.5-.85,g=rn((l.x-h.position.x)*u+(l.z-h.position.z)*d,-f,f),x=l.x-(h.position.x+u*g),m=l.z-(h.position.z+d*g),p=Math.hypot(x,m),y=r+vt[h.kind].width*.47;p<y&&p>1e-4&&(e.position.x+=x/p*(y-p),e.position.z+=m/p*(y-p),o=!0)}for(let h of n||[]){let u=h.position||h,d=l.x-u.x,f=l.z-u.z,g=Math.hypot(d,f);g<r+.32&&g>.001&&(e.position.x+=d/g*(r+.32-g),e.position.z+=f/g*(r+.32-g),o=!0)}}for(let a of["x","z"]){let l=e.position[a];e.position[a]=rn(l,-kn+2.7,kn-2.7),l!==e.position[a]&&(o=!0)}return o}function B_(s,e,t,n,i){let r=vt[s.kind],o=s.speed,a=Math.abs(o),l=D_(s.position.x,s.position.z),c=rn(t.throttle||0,0,1),h=rn(t.brake||0,0,1),u=!!t.handbrake,d=l==="road"?1:l==="pavement"?.86:.68,f=o,g=h>.12&&c<.1&&f<.2;s.reverseHold=g?s.reverseHold+e:0,h>.01&&f>.025?f=Math.max(0,f-h*r.braking*d*e):c>.02&&f<-.025?f=Math.min(0,f+c*r.braking*e):s.reverseHold>.38?f-=h*r.accel*.61*e:c>.01&&(f+=c*r.accel*(1-.55*a/r.top)*e);let x=.21+a*a*.00165+(l==="road"?0:l==="pavement"?.53:1.35)+(u?r.braking*.77:0);f=Math.sign(f)*Math.max(0,Math.abs(f)-x*e);let m=r.top*(l==="road"?1:l==="pavement"?.66:.46);f>m&&(f=Math.max(m,f-3.2*e)),s.speed=rn(f,-6.5,r.top);let p=rn(t.steer||0,-1,1);s.steer=qi(s.steer,-p*(.55/(1+a*.065)),7.3,e);let y=r.length*(r.axes[1]-r.axes[0]),v=rn(Math.tan(s.steer)*s.speed/y*d*(u?1.38:1),-1.25,1.25);s.heading=Pt.euclideanModulo(s.heading+v*e+Math.PI,Math.PI*2)-Math.PI,s.slip=qi(s.slip,u&&a>4?rn(v*.18,-.22,.22):0,u?3.1:6,e),s.position.x+=Math.sin(s.heading-s.slip)*s.speed*e,s.position.z+=Math.cos(s.heading-s.slip)*s.speed*e;let M=F_(n,s,i,t.pedestrians),R=(s.speed-o)/Math.max(e,.001);M&&(s.speed*=.12,Math.abs(s.speed)<.18&&(s.speed=0));let E=l!=="road"&&s.surface==="road";s.surface=l,s.heave=qi(s.heave,0,7.5,e),E&&a>2&&(s.heave=.032),s.pitch=qi(s.pitch,rn(-R*.005,-.038,.059),6.3,e),s.roll=qi(s.roll,rn(v*s.speed*.004,-r.roll,r.roll),4.8,e),s.rig.suspension.position.y=s.heave+(l==="yard"?.01*Math.sin(s.position.z*2.21+s.position.x*.92)*Math.min(1,a/6):0),s.group.rotation.y=s.heading,s.wheelPhase+=s.speed*e/r.wheel;for(let S of s.rig.wheels)S.steer.rotation.y=S.front?s.steer:0,S.spin.rotation.x=s.wheelPhase;return s.gear=s.speed<-.03?"R":a<.15?"N":String(a<4?1:a<8?2:a<15?3:a<23?4:5),na(s,t.headlights??s.lights,h>.12||u),M&&a>1}function vd(s,e,{trafficCount:t=12}={}){let n=O_(s,rn(Math.floor(t),0,24)),i=new Dl,r=pn(-55.65,.15,-47.15),o=null,a=0,l=globalThis.matchMedia?.("(pointer:coarse)").matches??!1,c=yd(s,"sedan",-13,-13,Math.PI,l);function h(S){let z=Yi(S,r)<43;!o&&z&&(o=Pr("luxury",!0,6582658,l),o.group.name="Meridian showroom",o.group.position.copy(r),o.group.rotation.y=.3,s.add(o.group)),o&&(o.group.visible=z)}let u=document.createElement("canvas");u.width=u.height=64;let d=u.getContext("2d"),f=d.createRadialGradient(32,32,7,32,32,32);f.addColorStop(0,"rgba(10,12,10,.87)"),f.addColorStop(.62,"rgba(10,12,10,.54)"),f.addColorStop(1,"rgba(10,12,10,0)"),d.fillStyle=f,d.fillRect(0,0,64,64);let g=new Pn(u),x=new At({map:g,transparent:!0,opacity:.62,depthWrite:!1}),m=new bn(new Mn(1,1).rotateX(-Math.PI/2),x,n.actors.length+2),p=new dt;m.instanceMatrix.setUsage(Vi),m.frustumCulled=!1,m.renderOrder=2,s.add(m);function y(S){m.count=0;let z=(b,T,_,P=.088)=>{Yi(S,b)>78||(p.position.set(b.x,P,b.z),p.rotation.y=T,p.scale.set(_.width*1.36,1,_.length*1.19),p.updateMatrix(),m.setMatrixAt(m.count++,p.matrix))};z(c.position,c.heading,vt[c.kind],(e.groundHeight?.(c.position.x,c.position.z)??0)+.012);for(let b of n.actors)z(b.position,b.heading,vt[b.kind],.045);o?.group.visible&&z(o.group.position,.3,vt.luxury,.152),m.instanceMatrix.needsUpdate=!0}y(c.position);function v(S,z,b,T=0){let _=vt[b.kind],P=S.x-b.position.x,k=S.z-b.position.z,A=Math.sin(b.heading),N=Math.cos(b.heading),H=_.width*.48,F=_.length*.5-H,X=rn(P*A+k*N,-F,F+Math.max(0,b.speed)*T);return Math.hypot(P-A*X,k-N*X)<H+z}function M(S,z,b,T=0){let _=Yi(S,z),P=Math.max(1,Math.ceil(_/.22)),k=pn();for(let A=0;A<=P;A++)if(k.lerpVectors(S,z,A/P),Math.abs(k.x)>kn-b||Math.abs(k.z)>kn-b||e.collide(k,b)||v(k,b,c)||n.actors.some(N=>v(k,b,N,T)))return!1;return!0}function R(S){let z=vt[c.kind],b=Math.sin(c.heading),T=Math.cos(c.heading),_=c.rig.wheels,P=_.map(F=>{let X=F.steer.position;return e.groundHeight?.(c.position.x+T*X.x+b*X.z,c.position.z-b*X.x+T*X.z)??0}),k=P.reduce((F,X)=>F+X,0)/4;c.position.y=S?qi(c.position.y,k,12,S):k,_.forEach((F,X)=>F.steer.position.y=z.wheel+P[X]-c.position.y);let A=z.length*(z.axes[1]-z.axes[0]),N=(P[2]+P[3]-P[0]-P[1])/(2*A),H=(P[0]+P[2]-P[1]-P[3])/(z.width*1.76);c.rig.suspension.rotation.set(c.pitch+N,0,c.roll+H)}R(0);let E={get car(){return c},collideWalker(S,z=.33){let b=!1;for(let T of[c,...n.actors]){if(Yi(S,T.position)>T.length*.66+z+1)continue;let _=vt[T.kind],P=Math.sin(T.heading),k=Math.cos(T.heading),A=_.width*.48,N=T.length*.5-A,H=rn((S.x-T.position.x)*P+(S.z-T.position.z)*k,-N,N),F=S.x-T.position.x-H*P,X=S.z-T.position.z-H*k,Y=Math.hypot(F,X);if(Y<z+A){let V=z+A-Y;S.x+=V*(Y>1e-4?F/Y:k),S.z+=V*(Y>1e-4?X/Y:-P),b=!0}}return b},get traffic(){return n.actors},get speed(){return c.speed},setCar(S,z=-66,b=-43,T=0){return vt[S]?(c.kind!==S?(Xi(c.group),c=yd(s,S,z,b,T,l)):(c.position.set(z,0,b),c.heading=T,c.group.rotation.y=T,c.rig.hinge.rotation.y=0,c.speed=c.steer=c.reverseHold=c.slip=c.pitch=c.roll=c.heave=0,c.gear="N"),R(0),y(c.position),c):!1},setQuality(S){let z=String(S).toLowerCase();if(n.setQuality(z),l===(z==="low"))return;l=z==="low",o&&(Xi(o.group),o=null);let b=c.rig.hinge.rotation.y,T=Pr(c.kind,!0,null,l);Xi(c.rig.group),c.rig=T,c.group.add(T.group),T.hinge.rotation.y=b;for(let _ of T.wheels)_.steer.rotation.y=_.front?c.steer:0,_.spin.rotation.x=c.wheelPhase;R(0),na(c,c.lights,c.braking)},nearestDoor(S,z){let b=pn(S,0,z),T=E.doorPoint(),_=Yi(b,T);return _>3||!M(b,T,.22)?null:{distance:_,point:T,id:c.kind}},doorPoint(){return Ir(c,pn(-c.width*.5-.42,0,c.seat.z+.09))},exitPoint(){let S=E.doorPoint();for(let z of[.62,.82,1.07])for(let b of[.09,-.24,.36,-.54,.65]){let T=Ir(c,pn(-c.width*.5-z,0,c.seat.z+b));if(M(S,T,.32,.35))return T}return null},seatPoint(){return Ir(c,c.seat)},eyePoint(){return Ir(c,c.eye)},passengerPoint(){let S=vt[c.kind];return Ir(c,pn(S.width*.209,S.seat,S.length*(.5-(c.kind==="pickup"?.495:c.kind==="minibus"?.48:.67))))},openDoor(S){c.rig.hinge.rotation.y=Pt.clamp(S,0,1)*1},setHeadlights(S){na(c,S,c.braking)},get audioContext(){return i.ctx},unlockAudio(){i.unlock()},mute(S){i.mute(S)},pauseAudio(){i.pause()},update(S,z={}){S=rn(S,0,.09),a=Number.isFinite(z.elapsed)?z.elapsed:a+S;let b=z.pedestrians||[],T=!!z.driving;n.step(S,a,c,T?null:z.playerPosition,b);let _=!1;T?(_=B_(c,S,z,e,n.actors),R(S),_&&i.knock()):(c.speed=0,c.gear="N",c.reverseHold=0,na(c,z.headlights??c.lights,!1));let P=T?c.position:z.playerPosition||c.position;return h(P),y(P),i.update(c.speed,z.throttle||0,T,c.kind,c.braking),{collision:_,speed:c.speed,gear:c.gear}},dispose(){m.removeFromParent(),m.dispose(),m.geometry.dispose(),g.dispose(),x.dispose(),n.dispose(),o&&Xi(o.group),Xi(c.group),i.dispose()}};return E}var ia=class{constructor(){this.master=null,this.lastMix=-1,this.stride=0}connect(e){if(!e||this.master)return;this.ctx=e,this.master=e.createGain(),this.master.gain.value=0,this.master.connect(e.destination);let t=Math.ceil(e.sampleRate*2);this.buffer=e.createBuffer(1,t,e.sampleRate);let n=this.buffer.getChannelData(0),i=0;for(let r=0;r<t;r++)i=.67*i+.33*(Math.random()*2-1),n[r]=i;this.bed=e.createBufferSource(),this.bed.buffer=this.buffer,this.bed.loop=!0,this.filter=e.createBiquadFilter(),this.filter.type="bandpass",this.filter.Q.value=.52,this.bed.connect(this.filter),this.filter.connect(this.master),this.bed.start()}mute(){this.master&&this.master.gain.setTargetAtTime(0,this.ctx.currentTime,.027)}update(e,{inside:t,speed:n,driving:i,trafficDistance:r,enabled:o}){if(!this.master||!o)return;let a=this.ctx.currentTime;if(a-this.lastMix>.14){let l=Math.min(1,10/Math.max(3,r));this.master.gain.setTargetAtTime(t?.024:.055+l*.085,a,.22),this.filter.frequency.setTargetAtTime(t?240:350+l*380,a,.28),this.lastMix=a}if(!i&&n>.5){if(this.stride+=e*n,this.stride>(n>3.2?1.45:.82)){this.stride=0;let l=this.ctx.createBufferSource(),c=this.ctx.createBiquadFilter(),h=this.ctx.createGain();l.buffer=this.buffer,c.type="lowpass",c.frequency.value=t?680:465,h.gain.setValueAtTime(.001,a),h.gain.exponentialRampToValueAtTime(n>3.2?.13:.09,a+.009),h.gain.exponentialRampToValueAtTime(1e-4,a+.092),l.connect(c),c.connect(h),h.connect(this.ctx.destination),l.start(a,Math.random()),l.stop(a+.1),l.onended=()=>{l.disconnect(),c.disconnect(),h.disconnect()}}}else this.stride=0}doorbell(){if(!this.master)return;let e=this.ctx,t=e.currentTime;for(let[n,i]of[[0,1120],[.09,840]]){let r=e.createOscillator(),o=e.createGain(),a=t+n;r.frequency.value=i,o.gain.setValueAtTime(1e-4,a),o.gain.exponentialRampToValueAtTime(.035,a+.008),o.gain.exponentialRampToValueAtTime(1e-4,a+.35),r.connect(o),o.connect(e.destination),r.start(a),r.stop(a+.36),r.onended=()=>{r.disconnect(),o.disconnect()}}}dispose(){this.master&&(this.bed.stop(),this.bed.disconnect(),this.filter.disconnect(),this.master.disconnect())}};var Md=s=>Math.max(-1,Math.min(1,s)),sa=class{constructor(e,t){this.canvas=e,this.actions=t,this.keys=new Set,this.presses=new Map,this.joy={x:0,y:0},this.look={x:0,y:0},this.aimId=null,this.stickId=null,this.aborter=new AbortController;let n=(a,l,c,h={})=>a.addEventListener(l,c,{signal:this.aborter.signal,...h}),i={KeyE:"interact",KeyF:"business",KeyC:"camera",KeyM:"map",KeyJ:"jobs",KeyB:"bag",KeyH:"lights",Escape:"escape",KeyP:"escape"},r=["KeyW","KeyS","KeyA","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"];n(window,"keydown",a=>{if(!(a.ctrlKey||a.metaKey||a.altKey)){if(i[a.code]&&!a.repeat&&(t.playing()||["Escape","KeyP"].includes(a.code))){a.preventDefault(),t[i[a.code]]();return}t.playing()&&r.includes(a.code)&&(a.preventDefault(),this.keys.add(a.code))}}),n(window,"keyup",a=>this.keys.delete(a.code)),n(window,"blur",()=>this.reset()),this.base=document.querySelector("#stick"),this.knob=document.querySelector("#thumb");let o=a=>{let l=this.base.getBoundingClientRect(),c=l.width*.37,h=(a.clientX-l.left-l.width/2)/c,u=(l.top+l.height/2-a.clientY)/c,d=Math.hypot(h,u);d>1&&(h/=d,u/=d),this.joy={x:h,y:u},this.knob.style.transform="translate("+h*c+"px,"+-u*c+"px)"};n(this.base,"pointerdown",a=>{this.stickId===null&&(a.preventDefault(),this.stickId=a.pointerId,this.base.setPointerCapture(a.pointerId),o(a))}),n(this.base,"pointermove",a=>{this.stickId===a.pointerId&&o(a)}),n(this.base,"lostpointercapture",()=>{this.stickId=null,this.joy={x:0,y:0},this.knob.style.transform=""});for(let a of document.querySelectorAll("[data-hold]"))n(a,"pointerdown",l=>{l.preventDefault(),a.setPointerCapture(l.pointerId),this.presses.set(l.pointerId,a.dataset.hold),a.classList.add("held")}),n(a,"lostpointercapture",l=>{this.presses.delete(l.pointerId),a.classList.remove("held")});n(e,"pointerdown",a=>{if(!(!t.playing()||this.aimId!==null)&&(this.aimId=a.pointerId,this.prev=[a.clientX,a.clientY],e.setPointerCapture(a.pointerId),a.pointerType==="mouse"&&a.button===0&&document.pointerLockElement!==e))try{e.requestPointerLock()?.catch(()=>{})}catch{}}),n(e,"lostpointercapture",()=>{this.aimId=null}),n(e,"pointermove",a=>{if(t.playing()){if(document.pointerLockElement===e){this.look.x+=a.movementX,this.look.y+=a.movementY;return}this.aimId===a.pointerId&&(this.look.x+=a.clientX-this.prev[0],this.look.y+=a.clientY-this.prev[1],this.prev=[a.clientX,a.clientY])}}),n(e,"contextmenu",a=>a.preventDefault()),n(window,"pointerdown",a=>{a.pointerType==="touch"&&document.body.classList.add("touch")}),(navigator.maxTouchPoints||matchMedia("(pointer:coarse)").matches)&&document.body.classList.add("touch")}sample(){let e=this.keys,t=new Set(this.presses.values()),n=Number(e.has("KeyW")||e.has("ArrowUp"))-Number(e.has("KeyS")||e.has("ArrowDown")),i=Number(e.has("KeyD")||e.has("ArrowRight"))-Number(e.has("KeyA")||e.has("ArrowLeft"));return{forward:Md(n+this.joy.y),side:Md(i+this.joy.x),sprint:e.has("ShiftLeft")||e.has("ShiftRight")||t.has("sprint"),throttle:Math.max(0,n,Number(t.has("gas"))),brake:Math.max(0,-n,Number(t.has("brake"))),handbrake:e.has("Space")||t.has("handbrake")}}takeLook(){let e=this.look;return this.look={x:0,y:0},e}reset(){this.keys.clear(),this.presses.clear(),this.joy={x:0,y:0},this.look={x:0,y:0},this.stickId=null,this.aimId=null,this.knob&&(this.knob.style.transform=""),document.querySelectorAll(".held").forEach(e=>e.classList.remove("held"))}dispose(){this.reset(),this.aborter.abort()}};var z_=[["MATERO",76,-20],["CAIRO ROAD",0,-65],["TOWN CENTRE",-40,-67],["KAMWALA",-71,61],["LONGACRES",18,83],["KABULONGA",70,82]];function Ul(s,{x:e,z:t,heading:n,car:i,target:r,waypoint:o,city:a,overview:l=!1}){let c=s.getContext("2d"),h=s.width,u=s.height,d=l?Math.min(h/248,u/248):h/101,f=l?0:e,g=l?0:t,x=y=>h/2+(y-f)*d,m=y=>u/2+(y-g)*d;c.clearRect(0,0,h,u),c.fillStyle="#23352c",c.fillRect(0,0,h,u),c.fillStyle="#415248";for(let y of a.roads)c.fillRect(x(y[0]),m(y[2]),(y[1]-y[0])*d,(y[3]-y[2])*d);for(let y of a.shops){let v=Math.abs(y.face.x)>.5,M=v?y.d:y.w,R=v?y.w:y.d;c.fillStyle="#8c856b",c.fillRect(x(y.x-M/2),m(y.z-R/2),M*d,R*d),c.fillStyle="#e5c699",c.fillRect(x(y.door.x)-2,m(y.door.z)-2,4,4)}if(l){c.font="bold "+Math.max(10,h*.02)+"px Arial",c.textAlign="center",c.lineWidth=3,c.strokeStyle="#25362b";for(let[y,v,M]of z_)c.strokeText(y,x(v),m(M)),c.fillStyle="#c8cbb6",c.fillText(y,x(v),m(M))}function p(y,v,M,R){if(!y)return;let E=x(y.x),S=m(y.z);if((E<9||E>h-9||S<9||S>u-9)&&!l){let b=E-h/2,T=S-u/2,_=Math.min((h/2-10)/Math.max(.1,Math.abs(b)),(u/2-10)/Math.max(.1,Math.abs(T)));E=h/2+b*_,S=u/2+T*_}c.save(),c.translate(E,S),c.fillStyle=v,c.strokeStyle="#17241c",c.lineWidth=2,c.beginPath(),R==="diamond"?(c.moveTo(0,-M),c.lineTo(M,0),c.lineTo(0,M),c.lineTo(-M,0),c.closePath()):R==="car"?c.rect(-M,-M*.65,M*2,M*1.3):c.arc(0,0,M,0,2*Math.PI),c.fill(),c.stroke(),c.restore()}p(r,"#efb269",l?8:7,"diamond"),p(o,"#87cfc2",l?7:6,"circle"),i&&Math.hypot(e-i.x,t-i.z)>3&&p(i,"#d8dce1",5,"car"),c.save(),c.translate(x(e),m(t)),c.rotate(-n),c.beginPath(),c.moveTo(0,8),c.lineTo(-6,-6),c.lineTo(0,-3),c.lineTo(6,-6),c.closePath(),c.fillStyle="#fbf7e8",c.fill(),c.strokeStyle="#102818",c.lineWidth=1.5,c.stroke(),c.restore(),c.fillStyle="#f1ddba",c.textAlign="right",c.font="bold "+(l?13:16)+"px Arial",c.fillText("N",h-9,18)}var Lr="lusaka-hustle-save",Ol=[{title:"A quick favour",point:"quick",reward:150,detail:"Collect the sealed parcel from the Cairo Road stand."},{title:"Matero market run",point:"matero",reward:200,detail:"Take the parcel to the Matero market stall. Your sedan is parked near Chisomo Grocers."},{title:"Taxi rank",point:"taxi",reward:300,detail:"Deliver the last envelope to the western taxi rank."}],Dr=[{id:"lunch",title:"The lunch round",reward:285,requires:0,description:"Collect a lunch order from the restaurant counter and hand it to the market crew.",stages:[{type:"restaurant",place:"counter",text:"Collect the prepared lunch order at the restaurant counter."},{point:"matero",text:"Hand the order to the market crew in Matero."}]},{id:"fare",title:"Cross-town fare",reward:350,requires:0,description:"Pick up a passenger at the taxi rank and drive them to Longacres.",stages:[{point:"taxi",car:!0,text:"Stop your vehicle beside the western taxi rank and pick up the passenger."},{type:"electronics",place:"curb",car:!0,text:"Drive the passenger to the electronics shop and stop by the kerb."}]},{id:"stock",title:"Market stock run",reward:470,requires:1,description:"Buy two grocery packs and fulfil a restocking order at the convenience store. Packs cost K18 each.",stages:[{type:"supermarket",place:"counter",text:"Buy two grocery packs at Chisomo Grocers. Any packs already in your bag count."},{type:"convenience",place:"counter",text:"Hand two grocery packs to the convenience-store attendant."}]},{id:"shuttle",title:"Rank shuttle",reward:640,requires:2,vehicle:"minibus",description:"Use your own minibus for a two-stop passenger service.",stages:[{point:"taxi",car:!0,text:"Stop your minibus at the taxi rank to board a passenger."},{type:"clothing",place:"curb",car:!0,text:"Make the first stop beside the clothing shop."},{type:"dealer",place:"curb",car:!0,text:"Finish the service at the dealership kerb."}]}],Bl={supermarket:[{id:"groceries",name:"Grocery pack",price:18,description:"A pack of staples for market stock contracts."}],clothing:[{id:"indigo",name:"Indigo shirt",price:85},{id:"sienna",name:"Sienna shirt",price:85},{id:"olive",name:"Olive shirt",price:85}],restaurant:[{id:"meal",name:"Nshima lunch",price:32,description:"Eat at the counter and restore your stamina."}],barber:[{id:"cut",name:"Barber appointment",price:35,description:"Choose a closer cut for Wisdom."}],electronics:[{id:"radio",name:"Dispatch receiver",price:110,description:"Accept available jobs remotely from your field guide."}],convenience:[{id:"water",name:"Bottled water",price:8,description:"Carry a bottle. Drink it from your bag to restore stamina."}],petrol:[{id:"fuel",name:"Fill active vehicle",price:45,description:"Refill your active vehicle. Park it at this station first."}]},k_=["sedan","taxi","suv","pickup","minibus","luxury"],H_=["original","indigo","sienna","olive"],Ws=(s,e,t,n=e)=>Number.isFinite(s)?Math.max(e,Math.min(t,s)):n,bd=s=>s&&Number.isFinite(s.x)&&Number.isFinite(s.z)&&Math.abs(s.x)<=118&&Math.abs(s.z)<=118?{x:s.x,z:s.z,heading:Number.isFinite(s.heading)?Math.atan2(Math.sin(s.heading),Math.cos(s.heading)):0}:null;function Fl(s={}){let e=[...new Set(["sedan",...Array.isArray(s.owned)?s.owned.filter(a=>k_.includes(a)):[]])],t=e.includes(s.activeCar)?s.activeCar:"sedan",n=[...new Set(["original",...Array.isArray(s.shirts)?s.shirts.filter(a=>H_.includes(a)):[]])],i=a=>Math.floor(Ws(a,0,99999)),r=Dr.find(a=>a.id===s.job?.id),o=r?{id:r.id,stage:Math.floor(Ws(s.job.stage,0,r.stages.length-1))}:null;return{version:2,cash:Math.floor(Ws(s.cash,0,99999999,250)),m:Math.floor(Ws(s.m,0,Ol.length)),owned:e,activeCar:t,shirts:n,outfit:n.includes(s.outfit)?s.outfit:"original",hair:s.hair==="close"?"close":"natural",groceries:i(s.groceries),water:i(s.water),radio:s.radio===!0,jobsDone:i(s.jobsDone),job:o,fuel:Object.fromEntries(e.map(a=>[a,Ws(s.fuel?.[a],0,100,100)])),park:bd(s.park),foot:bd(s.foot),quality:["Auto","High","Low"].includes(s.quality)?s.quality:"Auto",sound:s.sound!==!1,first:s.first===!0,stamina:Ws(s.stamina,0,100,100)}}function Sd(){try{let s=JSON.parse(localStorage.getItem(Lr)||"{}");return Fl(s&&typeof s=="object"?s:{})}catch{return Fl()}}function wd(s){try{if(JSON.parse(localStorage.getItem(Lr)||"null")?.version>2)return!1}catch{}try{return localStorage.setItem(Lr,JSON.stringify(Fl(s))),!0}catch{return!1}}function zl(s,e){return!Number.isSafeInteger(e)||e<0||s.cash<e?!1:(s.cash-=e,!0)}function kl(s,e){s.cash=Math.min(99999999,s.cash+e)}function Hl(s,e){return s.m>=3&&s.jobsDone>=e.requires&&(!e.vehicle||s.owned.includes(e.vehicle))}function Td(s,e){if(s.m<Ol.length){let o=Ol[s.m];return{...o,target:e.points[o.point],story:!0,stage:s.m+1,total:3}}let t=Dr.find(o=>o.id===s.job?.id);if(!t)return null;let n=t.stages[s.job.stage],i=e.shops.find(o=>o.type===n.type),r=e.points[n.point];return i&&(r=n.place==="curb"?{electronics:{x:29.4,z:51.35},clothing:{x:-53,z:5.5},dealer:{x:-51.5,z:-32.8}}[i.type]||i.outside:i.counter),{title:t.title,detail:n.text,target:r,shop:i,car:n.car,story:!1,stage:s.job.stage+1,total:t.stages.length,reward:t.reward,id:t.id}}var nt=s=>document.getElementById(s),Vn=Pt.clamp,mn=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z),V_=(s,e=0)=>new B(s.x,e,s.z),Nr=(s,e)=>Math.atan2(Math.sin(e-s),Math.cos(e-s)),Nn=s=>"K "+Math.floor(s).toLocaleString("en-GB"),Tn=s=>String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ut=(s,e,t,n,i=!1)=>'<button class="row" data-do="'+Tn(s)+'" '+(i?"disabled":"")+"><span><strong>"+Tn(e)+"</strong><small>"+Tn(t)+"</small></span><em>"+Tn(n)+"</em></button>",Xs=(s,e,t=!1)=>'<button class="chip '+(t?"active":"")+'" data-do="'+Tn(s)+'">'+Tn(e)+"</button>";function G_(s){let e=new yi(290,32,18),t=e.attributes.position,n=[],i=new Le("#6c9ba9"),r=new Le("#e1d1b2"),o=new Le("#c3b38d"),a=new B(-.68,.62,-.42).normalize(),l=new B,c=new Le;for(let u=0;u<t.count;u++){l.fromBufferAttribute(t,u).normalize(),c.copy(l.y>0?r:o).lerp(l.y>0?i:r,l.y>0?Math.pow(l.y,.53):1+l.y);let d=Math.pow(Math.max(0,l.dot(a)),22)*.5;c.r+=d,c.g+=d*.74,c.b+=d*.29,n.push(c.r,c.g,c.b)}e.setAttribute("color",new He(n,3));let h=new et(e,new At({vertexColors:!0,side:Wt,depthWrite:!1,fog:!1}));return h.renderOrder=-10,s.add(h),h}function W_(s){let e=new wt,t=new At({color:15709289,transparent:!0,opacity:.85,depthWrite:!1}),n=new et(new Fo(.87,1,44).rotateX(-Math.PI/2),t);n.position.y=.105,e.add(n);let i=new et(new Oo(.19),t);return i.position.y=2.4,i.scale.y=1.5,e.add(i),s.add(e),e}async function Ed(){let s=Sd(),e=nt("view"),t=new Is,n=new Ft(58,1,.065,390);t.background=new Le("#d6c9ad"),t.fog=new Ro("#d4c5a9",.0061);let i=matchMedia("(pointer:coarse)").matches,r=new dr({canvas:e,antialias:!i,powerPreference:"high-performance",alpha:!1}),o=r.getContext(),a=o.getExtension("WEBGL_debug_renderer_info"),l=a&&/swiftshader|llvmpipe|software rasterizer|microsoft basic render/i.test(o.getParameter(a.UNMASKED_RENDERER_WEBGL)),c=i||l;r.outputColorSpace=ct,r.toneMapping=zc,r.toneMappingExposure=1,r.shadowMap.type=Fc;let h=G_(t),u=new Vo(15134975,10582869,1.22),d=new Bs(16769718,2.3);t.add(u,d,d.target),d.castShadow=!0,Object.assign(d.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:135}),d.shadow.camera.updateProjectionMatrix(),d.shadow.mapSize.set(1024,1024),d.shadow.normalBias=.035,d.shadow.bias=-3e-4;let f=new Ko(r),g=new Ps(r),x=g.fromScene(f,.026);t.environment=x.texture,f.dispose(),g.dispose();let m=ed(t,{quality:s.quality==="Low"?"low":"medium",trafficSignal:Nl}),p={roads:Zo,shops:ft,points:Jt},y=vd(t,m,{trafficCount:10}),v=await hd(t,{routes:Jo,shops:ft,groundHeight:m.groundHeight}),M=new ia,R=v.npcs.map(q=>q.group.position);m.setDoorOccupants?.(R);let E=q=>m.groundHeight?.(q.x,q.z)??0,S=v.player,z=W_(t),b=matchMedia("(prefers-reduced-motion: reduce)"),T=s.foot||Jt.spawn,_=s.park||{x:-13,z:-13,heading:Math.PI};S.position.set(T.x,0,T.z),S.rotation.y=s.foot?.heading??.58,m.collide(S.position,.28),S.position.y=E(S.position);function P(q,ae){y.setCar(q,ae.x,ae.z,ae.heading??Math.PI)}P(s.activeCar,_),v.setOutfit(s.outfit),v.setHair?.(s.hair);let k="intro",A="",N=null,H=null,F=!1,X=null,Y=!1,V=!1,$=!1,ee=0,G=null,te=0,ue=0,me=0,ye=0,Re=0,Ne=0,Ee=0,Ve=0,Q=!1,Ke=0,Ce=0,Oe=0,be=s.foot?.heading??Math.atan2(Jt.quick.x-T.x,Jt.quick.z-T.z),it=.24,Ge=4.15,L=null,C=!1,w=!0,D=0,O=0,U=0,Z=0,K=1,J=!0,oe,ne,se=new Ie,de=null,pe=null,_e=null,fe=new B,he=new B,Ae=new B,De=new B,$e=nt("menu-body"),Xe=nt("menu"),ve=nt("cash"),W=()=>({x:ge().x,z:ge().z,heading:F?y.car.heading:S.rotation.y,car:y.car.position,target:ne?.target,waypoint:G,city:p});function ge(){return F?y.car.position:S.position}function xe(q){nt("toast").textContent=q,nt("toast").classList.add("show"),me=3.4}function Ue(){let q=F?y.exitPoint()||s.foot||Jt.spawn:X?.kind==="enter"?X.from:X?.kind==="exit"?X.to:S.position;s.foot={x:q.x,z:q.z,heading:F?y.car.heading:S.rotation.y},s.park={x:y.car.position.x,z:y.car.position.z,heading:y.car.heading};let ae=wd(s);return!ae&&Y&&(nt("boot").textContent="Progress can be used for this session. Local storage is unavailable."),ae}function Be(q){k=q,document.body.dataset.state=q,nt("intro").hidden=q!=="intro",nt("hud").hidden=!["play","menu"].includes(q),document.body.classList.toggle("driving",F)}function mt(q){s.quality=q,K=q==="Low"?.72:q==="Auto"&&l?.62:q==="Auto"&&i?.78:1,U=0,Z=0,D=0,r.shadowMap.enabled=q==="High"||q==="Auto"&&!c,d.castShadow=r.shadowMap.enabled;let ae=q==="Low"||q==="Auto"&&c?"low":q==="High"?"high":"medium";v.setQuality?.(ae),y.setQuality(ae),m.setQuality?.(ae),lt()}function lt(){let q=Math.max(1,e.clientWidth),ae=Math.max(1,e.clientHeight);if(D===q&&O===ae)return;D=q,O=ae;let le=matchMedia("(pointer:coarse)").matches||q<750,Me=s.quality==="High"?14e5:s.quality==="Low"||l&&s.quality==="Auto"?32e4:le?5e5:92e4;r.setPixelRatio(Math.min(devicePixelRatio||1,s.quality==="High"?1.5:1.1,Math.sqrt(Me/(q*ae)))*K),r.setSize(q,ae,!1),n.aspect=q/ae,n.updateProjectionMatrix(),J=!0}function It(q){if(k!=="play"||!q)return;let ae=matchMedia("(pointer:coarse)").matches?1/30:1/60;q>ae*1.75?(U+=q>.18?3:1,Z=0):q<ae*1.1?(U=Math.max(0,U-1),Z++):(U=Math.max(0,U-1),Z=0),U>=12&&K>.4&&(K=Math.max(.39,K*.81),U=0,D=0,K<.67&&(r.shadowMap.enabled=!1,d.castShadow=!1,v.setQuality?.("low"),y.setQuality("low"),m.setQuality?.("low")),lt()),Z>260&&K<(s.quality==="Low"?.72:1)&&(K=Math.min(s.quality==="Low"?.72:1,K+.06),Z=0,D=0,K>.8&&s.quality!=="Low"&&(!c||s.quality==="High")&&(r.shadowMap.enabled=!0,d.castShadow=!0,v.setQuality?.(s.quality),y.setQuality(s.quality),m.setQuality?.(s.quality==="High"?"high":"medium")),lt())}function Ct(){ne=Td(s,p),z.visible=!!ne?.target,ne?.target&&z.position.set(ne.target.x,0,ne.target.z),nt("missionNo").textContent=ne?(ne.story?"First day":"Dispatch")+"  /  "+String(ne.stage).padStart(2,"0")+" of "+String(ne.total).padStart(2,"0"):"Free roam",nt("missionTitle").textContent=ne?.title||(G?"Map waypoint":"City jobs"),nt("missionText").textContent=ne?.detail||(G?"Follow the teal dot to "+G.name+".":"Open Jobs at the taxi rank to take a paid contract."),ve.textContent=Nn(s.cash)}function st(){Ct(),Ue()||xe("Progress is available for this session. Browser saving is unavailable.")}function Ht(){if(!ne||ne.story&&ye>0)return!1;let q=ne;if(q.story)kl(s,q.reward),s.m++,xe(q.title+" complete · +"+Nn(q.reward));else{if(q.car&&(!F||Math.abs(y.car.speed)>1.5))return xe("Bring your vehicle to a stop at the pickup point."),!1;if(q.id==="shuttle"&&s.activeCar!=="minibus")return xe("Use your minibus for this service."),!1;if(q.id==="stock"&&s.groceries<2)return xe("You need two grocery packs for this order."),!1;q.stage<q.total?(s.job.stage++,xe(q.car?"Passenger on board. The next stop is marked.":"Order collected. The next stop is marked.")):(q.id==="stock"&&(s.groceries-=2),kl(s,q.reward),s.jobsDone++,s.job=null,xe(q.title+" complete · +"+Nn(q.reward)))}return ye=.9,ee=.7,st(),!0}function $t(){let q=ge();pe=F?null:m.insideShop(q.x,q.z);let ae=F?null:m.nearDoor(q.x,q.z,2.6),le=F?null:v.nearest(q,2.3),Me=F?null:y.nearestDoor(q.x,q.z),Te=pe&&mn(q,pe.counter)<2.55?pe:null,ot=mn(q,Jt.taxi)<4.7;_e=ne&&!ne.story&&mn(q,ne.target)<(ne.car?6.4:2.35)?ne:null,de={door:ae,person:le,vehicle:Me&&Me.distance<2.75?Me:null,counter:Te,dispatch:ot};let Pe="",ke="";X?ke=X.label:_e&&(!_e.car||F)&&!(_e.id==="stock"&&_e.stage===1&&s.groceries<2)?(Pe="F",ke=_e.car?"Passenger service":"Complete job step"):Te?(Pe="F",ke=Te.name+" · counter"):ae?(Pe="F",ke=(pe?"Leave ":"Enter ")+ae.name):F&&Math.abs(y.car.speed)<1.4?(Pe="E",ke="Exit "+vt[s.activeCar].name):de.vehicle?(Pe="E",ke="Enter "+vt[s.activeCar].name):le?(Pe="E",ke="Talk to "+le.name):ot&&(Pe="F",ke="Open taxi-rank dispatch"),nt("prompt").hidden=!ke,nt("prompt-key").textContent=Pe,nt("prompt-key").hidden=!Pe,nt("prompt-label").textContent=ke,nt("mobileEnter").textContent=F?"Exit vehicle":de.vehicle?"Enter car":le?"Talk":"Vehicle",nt("mobileF").textContent=Te?"Counter":ae?pe?"Leave":"Enter shop":_e?"Job":"Interact"}function Ki(q){if(X)return;if(!q&&Math.abs(y.car.speed)>1.5){xe("Brake to a stop before getting out.");return}let ae=y.exitPoint();if(!ae){xe("The door is blocked. Park with more room on the driver’s side.");return}let le=S.position.clone(),Me=y.seatPoint().clone();Me.y-=.665,ae.y=E(ae);let Te=y.doorPoint();X={kind:q?"enter":"exit",t:0,duration:1.5,from:le,to:q?Me:ae.clone(),door:new B(Te.x,E(Te),Te.z),heading:S.rotation.y,label:q?"Entering vehicle":"Stepping out"},q||(F=!1,S.position.copy(Me),X.from.copy(Me)),oe.reset(),se.set(0,0),Ke=0,Oe=0,document.body.classList.toggle("driving",F)}function ra(q){let ae=X;ae.t=Math.min(ae.duration,ae.t+q);let le=ae.t/ae.duration,Me=Te=>Te*Te*(3-2*Te);if(ae.kind==="enter"||ae.kind==="exit"){let Te=ae.kind==="enter",ot=Te?.39:.61,Pe=Te?le<.31?le/.31:Math.min(1,(1-le)/.23):le<.24?le/.24:Math.min(1,(1-le)/.28);y.openDoor(Vn(Pe,0,1)),le<ot?S.position.lerpVectors(ae.from,ae.door,Me(le/ot)):S.position.lerpVectors(ae.door,ae.to,Me((le-ot)/(1-ot))),S.rotation.y=ae.heading+Nr(ae.heading,y.car.heading)*Me(le),le===1&&(F=Te,y.openDoor(0),document.body.classList.toggle("driving",F),Te?(s.sound&&y.unlockAudio(),be=y.car.heading,xe(i?"Gas accelerates · Hold Brake / Rev to reverse.":"W accelerates · S brakes and reverses.")):(m.collide(S.position,.28),be=S.rotation.y),X=null,ye=.5,Ue())}else S.position.lerpVectors(ae.from,ae.to,Me(le)),S.rotation.y=ae.heading+Nr(ae.heading,ae.face)*Me(le),le===1&&(X=null,ye=.5,Ue())}function Zi(q){let ae=!pe;s.sound&&M.doorbell();let le=ae?q.inside:q.outside;X={kind:"shop",t:0,duration:.5,from:S.position.clone(),to:V_(le,E(le)),heading:S.rotation.y,face:q.yaw+(ae?Math.PI:0),label:(ae?"Entering ":"Leaving ")+q.name},oe.reset(),se.set(0,0),Ke=0}function ji(){if(!(k!=="play"||X)){if($t(),F){Ki(!1);return}if(de.vehicle){Ki(!0);return}if(de.person){H=de.person;let q=H.group.position;S.rotation.y=Math.atan2(q.x-S.position.x,q.z-S.position.z),ee=.9,ie("talk");return}ai(!1)}}function ai(q=!0){if(!(k!=="play"||X)){if($t(),_e&&(!_e.car||F)&&!(_e.id==="stock"&&_e.stage===1&&s.groceries<2)){Ht();return}if(!F&&de.counter){N=de.counter,ee=.9,ie("shop");return}if(!F&&de.door){Zi(de.door);return}if(de.dispatch){ie("jobs");return}if(q&&de.person){ji();return}if(!F&&de.vehicle){Ki(!0);return}xe(F?"Stop at a marked pickup or park and get out.":"Approach a doorway, a counter or a person.")}}function qs(){L=b.matches?null:{position:n.position.clone(),rotation:n.quaternion.clone(),t:0}}function Ys(){k!=="play"||X||(qs(),s.first=!s.first,Oe=1.2,Ue(),xe(s.first?"First-person view":"Third-person view"))}function oa(q){let ae=F,le=ge(),Me=s.first&&!X,Te=oe.takeLook();Te.x||Te.y?(be-=Vn(Te.x,-200,200)*.0042,it=Vn(it+Vn(Te.y,-160,160)*.0033,Me?-.78:-.09,.9),Oe=2.5):Oe=Math.max(0,Oe-q),ae&&!Oe&&Math.abs(y.car.speed)>1.5&&(be+=Nr(be,y.car.heading)*(1-Math.exp(-q*2.8)),it+=(.23-it)*(1-Math.exp(-q*.8))),Me&&ae?fe.copy(y.eyePoint()):fe.set(le.x,ae?1.26:S.position.y+(Me?1.66:1.34),le.z);let ot=Me?69:ae?62:55;b.matches&&(ot=57);let Pe=n.fov+(ot-n.fov)*(1-Math.exp(-q*8));if(Math.abs(Pe-n.fov)>.008&&(n.fov=Pe,n.updateProjectionMatrix()),Ae.set(Math.sin(be)*Math.cos(it),-Math.sin(it),Math.cos(be)*Math.cos(it)).normalize(),Me)he.copy(fe),ae||he.addScaledVector(Ae,.1),De.copy(he).addScaledVector(Ae,8);else{let ke=ae?6.7:pe?2.5:3.95;he.copy(fe).addScaledVector(Ae,-ke),he.y=Math.max(.38,he.y);let gt=Vn(m.cameraDistance(fe,he,.18),.1,fe.distanceTo(he));Ge=gt<Ge?gt:Math.min(gt,Ge+q*4.8),he.sub(fe).normalize().multiplyScalar(Ge).add(fe),De.copy(fe).addScaledVector(Ae,.38)}if(w)n.position.copy(he),w=!1;else{let ke=Me?1:1-Math.exp(-q*(ae?12:17));if(n.position.lerp(he,ke),!Me){let gt=m.cameraDistance(fe,n.position,.12),at=fe.distanceTo(n.position);gt<at&&at>.001&&n.position.sub(fe).multiplyScalar(Math.max(.1,gt)/at).add(fe)}}if(n.lookAt(De),L){L.t=Math.min(1,L.t+q/.32);let ke=1-L.t*L.t*(3-2*L.t);n.position.lerp(L.position,ke);let gt=fe.distanceTo(n.position),at=m.cameraDistance(fe,n.position,.12);gt>.001&&at<gt&&n.position.sub(fe).multiplyScalar(Math.max(.1,at)/gt).add(fe),n.quaternion.slerp(L.rotation,ke),L.t===1&&(L=null)}S.visible=!(Me||!ae&&!X&&n.position.distanceTo(fe)<.62)}function aa(q,ae){let le=Math.sin(be)*ae.forward-Math.cos(be)*ae.side,Me=Math.cos(be)*ae.forward+Math.sin(be)*ae.side,Te=Math.hypot(le,Me),ot=ae.sprint&&s.stamina>3&&!pe&&Te>.1,Pe=ot?5.25:pe?1.7:2.05,ke=Te>1?Pe/Te:Pe,gt=1-Math.exp(-q*(Te>0?7:11));if(se.x+=(le*ke-se.x)*gt,se.y+=(Me*ke-se.y)*gt,Ke=se.length(),s.stamina=Vn(s.stamina+q*(ot&&Ke>3?-5.6:2.7),0,100),Ke>.07){let at=Math.atan2(se.x,se.y),Un=Nr(S.rotation.y,at);Ce=Vn(Un*1.4,-1,1),S.rotation.y+=Un*(1-Math.exp(-q*(ot?9:13))),S.position.x+=se.x*q,S.position.z+=se.y*q,m.collide(S.position,.27),y.collideWalker(S.position,.27),v.collideWalker?.(S.position,.27),S.position.y=E(S.position),S.position.x=Vn(S.position.x,-118,118),S.position.z=Vn(S.position.z,-118,118)}else{Ke=0;let at=Nr(S.rotation.y,be);Oe>0&&Math.abs(at)>(s.first?.26:1.55)&&(C=!0),Ce=C?Vn(at*2,-1,1):0,C&&(S.rotation.y+=at*(1-Math.exp(-q*5))),Math.abs(at)<.12&&(C=!1)}}function ca(q,ae){te+=q,ye=Math.max(0,ye-q),ee=Math.max(0,ee-q),X?ra(q):F||aa(q,ae);let le=s.fuel[s.activeCar],Me=F&&!X&&le>0;if(y.update(q,{elapsed:te,driving:F&&!X,throttle:Me?ae.throttle:0,brake:Me?ae.brake:0,steer:F?ae.side:0,handbrake:ae.handbrake||!!X||!le,headlights:V,playerPosition:S.position,pedestrians:R}),F){s.fuel[s.activeCar]=Math.max(0,le-Math.abs(y.car.speed)*q*.00125);let Te=y.seatPoint();S.position.set(Te.x,Te.y-.665,Te.z),S.rotation.y=y.car.heading,Ke=Math.abs(y.car.speed),le>0&&s.fuel[s.activeCar]===0&&xe("Tank empty. The field guide offers roadside fuel.")}!X&&ne?.story&&ye===0&&mn(ge(),ne.target)<(F?3.6:1.8)&&Ht(),G&&mn(ge(),G)<2.3&&(xe("Arrived at "+G.name+"."),G=null,Ct()),ue+=q,ue>=6&&(ue=0,Ue())}function I(q){v.update(q,{speed:F?0:Ke,sprint:!F&&Ke>3.25,turn:Ce,action:X?.kind==="shop"?"interact":X?.kind||(F?"sit":ee>0?"interact":"idle"),actionProgress:X?X.t/X.duration:0,playerPosition:ge(),insideShop:pe?.id||null,driving:F});let ae=!!s.job&&["fare","shuttle"].includes(s.job.id)&&s.job.stage>0;if(ae||$){let le=y.passengerPoint();le.y-=.56,v.setPassenger?.(ae,le,y.car.heading)}$=ae}function j(q,ae=""){A=q;let le="",Me="",Te=vt[s.activeCar],ot=["guide","map","jobs","bag","settings"];if(nt("tabs").innerHTML=ot.includes(q)?[["guide","Overview"],["map","Map"],["jobs","Jobs"],["bag","Bag"],["settings","Settings"]].map(([Pe,ke])=>Xs("page/"+Pe,ke,Pe===q)).join(""):"",q==="guide")le="Field guide",Me="<p>"+Tn(jo(ge().x,ge().z))+" · "+Nn(s.cash)+" · "+s.jobsDone+" dispatch jobs completed</p>",Me+=Ut("page/jobs",ne?.title||"Find work",ne?.detail||"Pick up local work at the taxi rank.","Jobs"),Me+=Ut("page/map",Te.name,"Your active vehicle is marked in white on the map.","Map"),Me+='<div class="actions">'+Xs("resume","Resume play")+'<a class="chip" href="index.html">DOM Games home</a></div>';else if(q==="jobs"){le="City jobs",ne?Me+="<h3>"+Tn(ne.title)+"</h3><p>"+Tn(ne.detail)+" "+Math.round(mn(ge(),ne.target))+" m · "+Nn(ne.reward)+" on completion</p>":Me+="<p>Take dispatch work at the western taxi rank, or use a dispatch receiver from Signal Works.</p>";let Pe=mn(ge(),Jt.taxi)<8||s.radio;s.m<3&&(Me+="<p>Finish the three first-day errands to join the dispatch register.</p>"),s.job&&(Me+=Ut("abandon","Release contract","Returns this job to dispatch.","Release")),!Pe&&s.m>=3&&(Me+=Ut("way/rank","Western taxi rank","Use the teal marker to reach dispatch.","Set waypoint"));for(let ke of Dr){let gt=Hl(s,ke),at=s.m<3?"First day":s.jobsDone<ke.requires?ke.requires+" jobs needed":ke.vehicle&&!s.owned.includes(ke.vehicle)?"Minibus needed":s.job?"On a job":Pe?Nn(ke.reward):"At rank";Me+=Ut("job/"+ke.id,ke.title,ke.description,at,!gt||!!s.job||!Pe)}}else if(q==="map"){le="City map",Me='<canvas id="cityMap" width="600" height="480" aria-label="Street map of the six districts"></canvas><p>Ivory arrow · Wisdom &nbsp; / &nbsp; Copper diamond · job &nbsp; / &nbsp; Teal dot · waypoint</p>',Me+=Ut("way/rank","Western taxi rank","Kamwala · dispatch and passenger pickup","Mark");for(let Pe of ft)Me+=Ut("way/"+Pe.id,Pe.name,Pe.district,"Mark");G&&(Me+=Ut("clearway","Clear waypoint",G.name,"Clear"))}else if(q==="bag")le="Wisdom’s bag",Me="<p>"+Nn(s.cash)+" · "+s.groceries+" grocery packs · "+s.water+" bottles of water</p>",s.water&&(Me+=Ut("drink","Drink water","Restore up to 38 stamina.","Use")),Me+='<p>Wardrobe</p><div class="chips">'+s.shirts.map(Pe=>Xs("wear/"+Pe,Pe==="original"?"Original shirt":Pe[0].toUpperCase()+Pe.slice(1),Pe===s.outfit)).join("")+"</div>",Me+="<p>Vehicles</p>"+s.owned.map(Pe=>Ut("way/dealer",vt[Pe].name,Pe===s.activeCar?"Active · "+Math.ceil(s.fuel[Pe])+"% fuel":"Owned · collect from Copperline Motors","Dealer")).join(""),s.radio&&(Me+="<p>Dispatch receiver · remote job acceptance enabled.</p>"),s.fuel[s.activeCar]<=.5&&(Me+=Ut("rescue","Roadside fuel","Receive a small reserve to reach a petrol station.","Request"));else if(q==="settings")le="Settings",Me='<p>Graphics</p><div class="chips">'+["Auto","High","Low"].map(Pe=>Xs("quality/"+Pe,Pe,Pe===s.quality)).join("")+"</div>",Me+=Ut("sound","Sound","Engine, braking, traffic and city ambience.",s.sound?"On":"Off")+Ut("camSetting","View","On-foot and driving cameras.",s.first?"First person":"Third person")+Ut("page/controls","Controls","Keyboard, mouse and touch.","View")+Ut("page/credits","Credits","Models, artwork and software licences.","View")+Ut("page/reset","Restart first day","Clear this game’s local career and purchases.","Review");else if(q==="controls")le="Controls",Me='<dl class="controls-grid"><dt>Walk / steer</dt><dd>WASD or arrow keys</dd><dt>Look around</dt><dd>Drag in the scene. Click for captured mouse look.</dd><dt>Sprint</dt><dd>Hold Shift on foot</dd><dt>Use a vehicle / talk</dt><dd>E</dd><dt>Door, counter, job</dt><dd>F</dd><dt>Drive / brake</dt><dd>W / S. Hold S after stopping to reverse.</dd><dt>Handbrake / lamps</dt><dd>Space / H</dd><dt>View / map / bag</dt><dd>C / M / B</dd><dt>Jobs / pause</dt><dd>J / Esc or P</dd></dl><p>On touchscreens, use the left joystick to move or steer and drag the open scene with another finger to look. Use Gas, Brake / Rev and Handbrake to drive. Tap the minimap or menu button for the field guide.</p>';else if(q==="credits")le="Game credits",Me='<p>Lusaka Hustle is a DOM Games original. This map condenses six Lusaka-inspired districts into a fictional street plan. Businesses, people and vehicle makes are fictional.</p><p>Wisdom and the residents use licensed 3D meshes from the MakeHuman community asset system, adapted for this game. Vehicle and city geometry are generated locally. Built on Three.js r160. Barlow Condensed by the Barlow Project Authors.</p><p><a href="assets/lusaka/CREDITS.txt" target="_blank" rel="noopener">Full asset credits and licences</a></p>';else if(q==="shop"&&N)if(le=N.name,Me="<p>"+Tn(N.district)+" · Counter service · "+Nn(s.cash)+"</p>",N.type==="dealer")for(let[Pe,ke]of Object.entries(vt)){let gt=s.owned.includes(Pe),at=s.activeCar===Pe;Me+=Ut("car/"+Pe,ke.name,gt?at?"Active vehicle":"Owned vehicle":"Purchase and collect in the forecourt",gt?"Collect":Nn(ke.price),!gt&&s.cash<ke.price)}else for(let Pe of Bl[N.type]||[]){let ke=N.type==="clothing"&&s.shirts.includes(Pe.id)||Pe.id==="radio"&&s.radio,gt=Pe.id==="fuel"&&s.fuel[s.activeCar]>99.5;Me+=Ut("buy/"+Pe.id,Pe.name,Pe.description||"Wear this finish immediately and keep it in your wardrobe.",ke?"Owned":gt?"Full tank":Nn(Pe.price),ke||gt||s.cash<Pe.price)}else q==="talk"&&H?(le=H.name,Me="<p>"+Tn(H.role)+"</p><h3>"+Tn(H.line||"Afternoon. The taxi rank has work if you’re looking.")+"</h3>",(H.role==="taxi passenger"||mn(ge(),Jt.taxi)<8)&&(Me+=Ut("page/jobs","Ask about work","Check the local dispatch register.","Jobs")),Me+=Ut("tip","Ask for directions","Get directions to a nearby business.","Ask")):q==="reset"&&(le="Start over?",Me='<p>This clears Wisdom’s cash, jobs, vehicles, clothing and location on this device. Your other DOM Games saves stay separate.</p><div class="actions">'+Xs("page/settings","Keep career")+Xs("reset","Clear Lusaka Hustle career")+"</div>");nt("menu-title").textContent=le,$e.innerHTML=Me,nt("feedback").textContent=ae,q==="map"&&Ul(nt("cityMap"),{...W(),overview:!0})}function ie(q="guide",ae=""){!Y||X||(k!=="menu"&&(Ue(),Be("menu"),oe.reset(),Ee=0,M.mute(),y.mute(!0),document.pointerLockElement&&document.exitPointerLock(),Xe.showModal()),j(q,ae),J=!0)}function ce(){k==="menu"&&(Xe.close(),Be("play"),oe.reset(),Ne=0,Ee=0,y.mute(!s.sound),s.sound&&(y.unlockAudio(),M.connect(y.audioContext)),J=!0)}function re(q){G=q.id==="rank"?{...Jt.taxi,name:"Western taxi rank"}:{...q.outside,name:q.name},Ct(),ce(),xe("Waypoint set · "+G.name)}function we(q){if(A!=="shop"||!N)return;let ae=Bl[N.type]?.find(Me=>Me.id===q);if(!ae||N.type==="clothing"&&s.shirts.includes(q)||q==="radio"&&s.radio)return;if(q==="fuel"&&(mn(y.car.position,Jt.fuel)>13||s.fuel[s.activeCar]>99.5)){j(A,"Park your active vehicle on the fuel forecourt with room in its tank.");return}if(!zl(s,ae.price)){j(A,"Insufficient cash.");return}let le=ae.name+" · paid "+Nn(ae.price);q==="groceries"&&s.groceries++,q==="water"&&s.water++,q==="meal"&&(s.stamina=100),q==="cut"&&(s.hair=s.hair==="close"?"natural":"close",v.setHair?.(s.hair),le+=" · "+(s.hair==="close"?"close cut":"natural finish")),q==="radio"&&(s.radio=!0),q==="fuel"&&(s.fuel[s.activeCar]=100),N.type==="clothing"&&(s.shirts.push(q),s.outfit=q,v.setOutfit(q)),ee=1,st(),j(A,le),J=!0}function Fe(q){if(!(!vt[q]||A!=="shop"||N?.type!=="dealer")){if(s.job&&["fare","shuttle"].includes(s.job.id)&&s.job.stage>0){j(A,"Finish your passenger service before changing vehicle.");return}if(!s.owned.includes(q)){if(!zl(s,vt[q].price)){j(A,"Insufficient cash.");return}s.owned.push(q),s.fuel[q]=100}s.activeCar=q,P(q,{...Jt.dealerBay,heading:Math.PI/2}),st(),j(A,vt[q].name+" is parked in the forecourt."),J=!0}}function ze(q){let[ae,le]=q.split("/");if(ae==="page"){ie(le);return}if(ae==="resume"){ce();return}if(ae==="job"){let Me=Dr.find(Te=>Te.id===le);Me&&!s.job&&Hl(s,Me)&&(s.radio||mn(ge(),Jt.taxi)<8)&&(s.job={id:le,stage:0},st(),ce(),xe("Accepted · "+Me.title));return}if(ae==="abandon"){s.job=null,st(),j("jobs","Contract released.");return}if(ae==="way"){let Me=le==="rank"?{id:"rank"}:ft.find(Te=>Te.id===le);Me&&re(Me);return}if(ae==="clearway"){G=null,Ct(),j("map");return}if(ae==="quality"){["High","Low","Auto"].includes(le)&&mt(le),Ue(),j("settings"),J=!0;return}if(ae==="sound"){s.sound=!s.sound,s.sound||M.mute(),y.mute(!0),Ue(),j("settings");return}if(ae==="camSetting"){qs(),s.first=!s.first,Ue(),j("settings");return}if(ae==="buy"){we(le);return}if(ae==="car"){Fe(le);return}if(ae==="drink"&&s.water){s.water--,s.stamina=Math.min(100,s.stamina+38),st(),j("bag","You had a bottle of water.");return}if(ae==="wear"&&s.shirts.includes(le)){s.outfit=le,v.setOutfit(le),st(),j("bag","Outfit changed."),J=!0;return}if(ae==="rescue"&&s.fuel[s.activeCar]<=.5){s.fuel[s.activeCar]=8,st(),j("bag","Reserve fuel delivered. Mosi Fuel Stop is marked."),G={...Jt.fuel,name:"Mosi Fuel Stop"};return}if(ae==="tip"){let Me=ft.reduce((Te,ot)=>mn(ot.door,ge())<mn(Te.door,ge())?ot:Te);re(Me);return}if(ae==="reset"&&A==="reset"){Q=!0;try{localStorage.removeItem(Lr)}catch{}location.reload()}}function We(){k==="play"?ie("guide"):k==="menu"&&ce()}function Ze(){V=!V,nt("headlights").setAttribute("aria-pressed",String(V)),xe("Headlights "+(V?"on":"off"))}oe=new sa(e,{playing:()=>k==="play",escape:We,camera:Ys,interact:ji,business:ai,jobs:()=>ie("jobs"),bag:()=>ie("bag"),map:()=>ie("map"),lights:Ze}),Xe.addEventListener("cancel",q=>{q.preventDefault(),ce()}),nt("close").onclick=ce,Xe.addEventListener("click",q=>{let ae=q.target.closest("[data-do]");ae&&!ae.disabled&&ze(ae.dataset.do)}),document.addEventListener("click",q=>{let ae=q.target.closest("[data-act]");if(!ae||k!=="play")return;let le=ae.dataset.act;le==="interact"?ji():le==="business"?ai():le==="camera"?Ys():le==="lights"?Ze():ie(le)}),nt("miniBtn").onclick=()=>ie("map"),nt("settingsBtn").onclick=()=>ie("guide");let qe=!1;document.addEventListener("pointerlockchange",()=>{let q=document.pointerLockElement===e;qe&&!q&&k==="play"&&ie("guide"),qe=q});function Ye(){Y||(Y=!0,Be("play"),w=!0,oe.reset(),Ee=0,Ne=0,s.foot||(S.rotation.y=be),y.mute(!s.sound),s.sound&&y.unlockAudio(),M.connect(y.audioContext),S.visible=!0,st(),$t(),xe(s.m===0?"Collect the parcel at the Cairo Road stand.":"Welcome back, Wisdom."))}function Rt(){$t();let q=ge();nt("area").textContent=pe?.name||jo(q.x,q.z),nt("mode").textContent=F?vt[s.activeCar].name:"On foot",nt("readout").textContent=F?Math.round(Math.abs(y.car.speed)*3.6)+" KM/H"+(y.car.speed<-.25?" · R":""):"WISDOM",nt("meterName").textContent=F?"Fuel · "+Math.ceil(s.fuel[s.activeCar])+"%":"Stamina",nt("meter").style.transform="scaleX("+(F?s.fuel[s.activeCar]:s.stamina)/100+")",Ul(nt("minimap"),W())}function Yt(q){if(Q||document.hidden)return;let ae=Ne?Math.max(0,(q-Ne)/1e3):0;if(Ne=q,lt(),k==="play"){It(ae);let le=Math.min(.48,ae),Me=oe.sample();for(Ee+=le,pe=F?null:m.insideShop(S.position.x,S.position.z);Ee>=1/60;)ca(1/60,Me),Ee-=1/60;I(Math.min(.22,le));let Te=ge();M.update(le,{inside:!!pe,speed:Ke,driving:F||!!X,enabled:s.sound,trafficDistance:y.traffic.reduce((Pe,ke)=>Math.min(Pe,mn(Te,ke.position)),1/0)}),m.update(Math.min(.22,le),ge(),te),oa(Math.min(.17,le)),Ve+=le,(Ve>.09||J)&&(Rt(),Ve=0);let ot=ge();d.position.set(ot.x-43,62,ot.z-37),d.target.position.set(ot.x,0,ot.z),h.position.copy(n.position),z.children[1].position.y=b.matches?2.25:2.38+.1*Math.sin(te*2),me-=le,me<=0&&nt("toast").classList.remove("show"),r.render(t,n),J=!1}else if(k==="intro"&&J){let le=S.position,Me=!s.foot,Te=D<O,ot=Me?.34:S.rotation.y,Pe=Te?3.75:2.72;n.fov=Te?53:39,n.updateProjectionMatrix(),fe.set(le.x,le.y+1.36,le.z),he.set(le.x+Math.sin(ot)*Pe,le.y+1.58,le.z+Math.cos(ot)*Pe);let ke=m.cameraDistance(fe,he,.12),gt=fe.distanceTo(he);ke<gt&&he.sub(fe).multiplyScalar(Math.max(.12,ke)/gt).add(fe),n.position.copy(he),n.lookAt(le.x-(Me?.5:0),le.y+1.38,le.z-(Me?.19:0)),Te?n.clearViewOffset():n.setViewOffset(D,O,-D*.12,0,D,O),d.position.set(le.x-43,62,le.z-37),d.target.position.set(le.x,0,le.z),h.position.copy(n.position),v.update(0,{speed:0,turn:0,action:"idle",playerPosition:S.position}),m.update(0,le,te),r.render(t,n),J=!1,n.clearViewOffset()}else J&&(r.render(t,n),J=!1);Re=requestAnimationFrame(Yt)}function Lt(){Y&&!Q&&Ue(),Q=!0,cancelAnimationFrame(Re),oe.dispose(),M.dispose(),y.dispose(),v.dispose(),m.dispose?.(),x.dispose(),z.children.forEach(q=>{q.geometry.dispose(),q.material.dispose()}),h.geometry.dispose(),h.material.dispose(),d.shadow.dispose(),r.dispose()}window.addEventListener("pagehide",Lt,{once:!0}),window.addEventListener("pageshow",q=>{q.persisted&&Q&&location.reload()}),document.addEventListener("visibilitychange",()=>{Q||(cancelAnimationFrame(Re),oe.reset(),Ne=0,Ee=0,document.hidden?(k==="play"&&!X&&ie("guide"),M.mute(),y.mute(!0),Y&&Ue()):Q||(k==="play"&&y.mute(!s.sound),Re=requestAnimationFrame(Yt)))}),window.addEventListener("resize",()=>{D=0,J=!0}),nt("start").disabled=!1,nt("start").textContent=s.m||s.foot?"Continue as Wisdom":"Start your day",nt("start").onclick=Ye,nt("boot").textContent=i?"Left stick to move · Drag the scene to look · Tap Interact at a door or counter":"WASD to move · E for vehicles and people · F for doors and counters",window.addEventListener("keydown",q=>{k==="intro"&&q.key==="Enter"&&Ye()}),Ct(),mt(s.quality),Be("intro"),Re=requestAnimationFrame(Yt),window.lusakaHustleStatus=()=>({started:Y,driving:F,first:s.first,cash:s.cash,mission:s.m,heading:y.car.heading,speed:y.car.speed,player:[S.position.x,S.position.z,S.rotation.y],car:[y.car.position.x,y.car.position.z],fov:n.fov,cam:[n.position.x,n.position.y,n.position.z,n.rotation.y],solids:m.colliders.length,inBuilding:(q,ae)=>!!m.insideShop(q,ae)||m.colliders.some(le=>q>le.x0&&q<le.x1&&ae>le.z0&&ae<le.z1),phase:k,menu:k==="menu"?A:null,transition:X?.kind||null,interior:pe?.id||null,activeCar:s.activeCar,owned:[...s.owned],outfit:s.outfit,fuel:s.fuel[s.activeCar],people:v.npcs.length,shops:ft.length,job:s.job?{...s.job}:null,drawCalls:r.info.render.calls,triangles:r.info.render.triangles,lookYaw:be,graphics:s.quality,pixelRatio:r.getPixelRatio(),waypoint:G?.name||null})}Ed().catch(window.__lusakaError);})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
