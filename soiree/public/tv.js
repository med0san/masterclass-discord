var Th=0,gc=1,Eh=2;var ds=1,Ah=2,Qs=3,$i=0,on=1,ln=2,fs=0,er=1,_c=2,xc=3,vc=4,Ch=5;var ps=100,Rh=101,Ph=102,Ih=103,Lh=104,Dh=200,Nh=201,Uh=202,Fh=203,yc=204,Mc=205,Oh=206,Bh=207,zh=208,kh=209,Gh=210,Vh=211,Hh=212,Wh=213,qh=214,qa=0,$a=1,Xa=2,qs=3,Ya=4,Ja=5,Za=6,ja=7,wo=0,$h=1,Xh=2,di=0,bc=1,Sc=2,wc=3,Tc=4,Ec=5,Ac=6,Cc=7;var Rc=300,Ii=301,Xi=302,$r=303,Xr=304,$s=1e3,si=1001,Ka=1002,Lt=1003,To=1004;var Pc=1005;var xn=1006,Yh=1007;var ms=1008;var Sn=1009,Ic=1010,Lc=1011,tr=1012,Eo=1013,jn=1014,Pn=1015,Kn=1016,Ao=1017,Co=1018,gs=1020,Dc=35902,Nc=35899,Uc=1021,Fc=1022,Qn=1023,ai=1026,fi=1027,Ro=1028,Po=1029,Yi=1030,Io=1031;var Lo=1033,Yr=33776,Jr=33777,Zr=33778,jr=33779,Do=35840,No=35841,Uo=35842,Fo=35843,Oo=36196,Bo=37492,zo=37496,ko=37488,Go=37489,Kr=37490,Vo=37491,Ho=37808,Wo=37809,qo=37810,$o=37811,Xo=37812,Yo=37813,Jo=37814,Zo=37815,jo=37816,Ko=37817,Qo=37818,el=37819,tl=37820,nl=37821,il=36492,sl=36494,rl=36495,al=36283,ol=36284,Qr=36285,ll=36286;var yr=2300,Qa=2301,Ha=2302,cc=2303,uc=2400,hc=2401,dc=2402;var Jh=3200;var cl=0,Zh=1,Li="",Bt="srgb",Mr="srgb-linear",br="linear",ft="srgb";var Wa=7680;var jh=519,Kh=512,Qh=513,ed=514,Oc=515,td=516,nd=517,Bc=518,zc=519,id=35044;var kc="300 es",On=2e3,Xs=2001;function Wf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var qf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qf.Float16Array=Float16Array);function $f(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sd(){let n=Sr("canvas");return n.style.display="block",n}var Ju={},Ys=null;function Gc(...n){let e="THREE."+n.shift();Ys?Ys("log",e,...n):console.log(e,...n)}function rd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=rd(n);let e="THREE."+n.shift();if(Ys)Ys("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ge(...n){n=rd(n);let e="THREE."+n.shift();if(Ys)Ys("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ri(...n){let e=n.join(" ");e in Ju||(Ju[e]=!0,Ve(...n))}function ad(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var od={[qa]:qa,[Xa]:Za,[Ya]:Ya,[qs]:Ja,[$a]:$a,[Za]:Xa,[ja]:ja,[Ja]:qs},oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bl=Math.PI/180,eo=180/Math.PI;function ea(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Xf(n,e){return(n%e+e)%e}function zl(n,e,t){return(1-t)*n+t*e}function ul(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Vc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Jf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Xc=class Xc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xc.prototype.isVector2=!0;var je=Xc,li=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],_=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==_||u!==g){let f=l*d+c*_+u*g+h*x;f<0&&(d=-d,_=-_,g=-g,x=-x,f=-f);let p=1-o;if(f<.9995){let v=Math.acos(f),M=Math.sin(v);p=Math.sin(p*v)/M,o=Math.sin(o*v)/M,l=l*p+d*o,c=c*p+_*o,u=u*p+g*o,h=h*p+x*o}else{l=l*p+d*o,c=c*p+_*o,u=u*p+g*o,h=h*p+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],_=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*_-c*d,e[t+1]=l*g+u*d+c*h-o*_,e[t+2]=c*g+u*_+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),_=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*_*g,this._y=c*_*h-d*u*g,this._z=c*u*g+d*_*h,this._w=c*u*h-d*_*g;break;case"YXZ":this._x=d*u*h+c*_*g,this._y=c*_*h-d*u*g,this._z=c*u*g-d*_*h,this._w=c*u*h+d*_*g;break;case"ZXY":this._x=d*u*h-c*_*g,this._y=c*_*h+d*u*g,this._z=c*u*g+d*_*h,this._w=c*u*h-d*_*g;break;case"ZYX":this._x=d*u*h-c*_*g,this._y=c*_*h+d*u*g,this._z=c*u*g-d*_*h,this._w=c*u*h+d*_*g;break;case"YZX":this._x=d*u*h+c*_*g,this._y=c*_*h+d*u*g,this._z=c*u*g-d*_*h,this._w=c*u*h-d*_*g;break;case"XZY":this._x=d*u*h-c*_*g,this._y=c*_*h-d*u*g,this._z=c*u*g+d*_*h,this._w=c*u*h+d*_*g;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let _=.5/Math.sqrt(d+1);this._w=.25/_,this._x=(u-l)*_,this._y=(r-c)*_,this._z=(a-s)*_}else if(i>o&&i>h){let _=2*Math.sqrt(1+i-o-h);this._w=(u-l)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+c)/_}else if(o>h){let _=2*Math.sqrt(1+o-i-h);this._w=(r-c)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(l+u)/_}else{let _=2*Math.sqrt(1+h-i-o);this._w=(a-s)/_,this._x=(r+c)/_,this._y=(l+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yc=class Yc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yc.prototype.isVector3=!0;var H=Yc,kl=new H,Zu=new li,Jc=class Jc{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],_=i[5],g=i[8],x=s[0],f=s[3],p=s[6],v=s[1],M=s[4],E=s[7],R=s[2],w=s[5],m=s[8];return r[0]=a*x+o*v+l*R,r[3]=a*f+o*M+l*w,r[6]=a*p+o*E+l*m,r[1]=c*x+u*v+h*R,r[4]=c*f+u*M+h*w,r[7]=c*p+u*E+h*m,r[2]=d*x+_*v+g*R,r[5]=d*f+_*M+g*w,r[8]=d*p+_*E+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,_=c*r-a*l,g=t*h+i*d+s*_;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=_*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gl.makeScale(e,t)),this}rotate(e){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gl.makeRotation(-e)),this}translate(e,t){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jc.prototype.isMatrix3=!0;var $e=Jc,Gl=new $e,ju=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zf(){let n={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Mr]:{primaries:e,whitePoint:i,transfer:br,toXYZ:ju,fromXYZ:Ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:ju,fromXYZ:Ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),n}var st=Zf();function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ps,to=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ps===void 0&&(Ps=Sr("canvas")),Ps.width=e.width,Ps.height=e.height;let s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ps}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ei(t[i]/255)*255):t[i]=Ei(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jf=0,Js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=ea(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vl(s[a].image)):r.push(Vl(s[a]))}else r=Vl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Vl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?to.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Kf=0,Hl=new H,vn=class n extends oi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=si,s=si,r=xn,a=ms,o=Qn,l=Sn,c=n.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ea(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hl).x}get height(){return this.source.getSize(Hl).y}get depth(){return this.source.getSize(Hl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $s:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $s:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Rc;vn.DEFAULT_ANISOTROPY=1;var Zc=class Zc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],_=l[5],g=l[9],x=l[2],f=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+_+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,E=(_+1)/2,R=(p+1)/2,w=(u+d)/4,m=(h+x)/4,y=(g+f)/4;return M>E&&M>R?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=m/i):E>R?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=w/s,r=y/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=m/r,s=y/r),this.set(i,s,r,t),this}let v=Math.sqrt((f-g)*(f-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(h-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+_+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zc.prototype.isVector4=!0;var Mt=Zc,no=class extends oi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends no{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wr=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var io=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var So=class So{constructor(e,t,i,s,r,a,o,l,c,u,h,d,_,g,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,_,g,x,f)}set(e,t,i,s,r,a,o,l,c,u,h,d,_,g,x,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=_,p[7]=g,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new So().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Is.setFromMatrixColumn(e,0).length(),r=1/Is.setFromMatrixColumn(e,1).length(),a=1/Is.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,_=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=_+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+_*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,_=l*h,g=c*u,x=c*h;t[0]=d+x*o,t[4]=g*o-_,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=_*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,_=l*h,g=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=g+_*o,t[1]=_+g*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,_=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-_,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=_*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,_=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+_,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=_*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*l,_=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=_*h-g,t[2]=g*h-_,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qf,e,ep)}lookAt(e,t,i){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Bi.crossVectors(i,En),Bi.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Bi.crossVectors(i,En)),Bi.normalize(),ma.crossVectors(En,Bi),s[0]=Bi.x,s[4]=ma.x,s[8]=En.x,s[1]=Bi.y,s[5]=ma.y,s[9]=En.y,s[2]=Bi.z,s[6]=ma.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],_=i[13],g=i[2],x=i[6],f=i[10],p=i[14],v=i[3],M=i[7],E=i[11],R=i[15],w=s[0],m=s[4],y=s[8],T=s[12],S=s[1],b=s[5],I=s[9],P=s[13],F=s[2],O=s[6],V=s[10],z=s[14],Y=s[3],$=s[7],ie=s[11],be=s[15];return r[0]=a*w+o*S+l*F+c*Y,r[4]=a*m+o*b+l*O+c*$,r[8]=a*y+o*I+l*V+c*ie,r[12]=a*T+o*P+l*z+c*be,r[1]=u*w+h*S+d*F+_*Y,r[5]=u*m+h*b+d*O+_*$,r[9]=u*y+h*I+d*V+_*ie,r[13]=u*T+h*P+d*z+_*be,r[2]=g*w+x*S+f*F+p*Y,r[6]=g*m+x*b+f*O+p*$,r[10]=g*y+x*I+f*V+p*ie,r[14]=g*T+x*P+f*z+p*be,r[3]=v*w+M*S+E*F+R*Y,r[7]=v*m+M*b+E*O+R*$,r[11]=v*y+M*I+E*V+R*ie,r[15]=v*T+M*P+E*z+R*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],_=e[14],g=e[3],x=e[7],f=e[11],p=e[15],v=l*_-c*d,M=o*_-c*h,E=o*d-l*h,R=a*_-c*u,w=a*d-l*u,m=a*h-o*u;return t*(x*v-f*M+p*E)-i*(g*v-f*R+p*w)+s*(g*M-x*R+p*m)-r*(g*E-x*w+f*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],_=e[11],g=e[12],x=e[13],f=e[14],p=e[15],v=t*o-i*a,M=t*l-s*a,E=t*c-r*a,R=i*l-s*o,w=i*c-r*o,m=s*c-r*l,y=u*x-h*g,T=u*f-d*g,S=u*p-_*g,b=h*f-d*x,I=h*p-_*x,P=d*p-_*f,F=v*P-M*I+E*b+R*S-w*T+m*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return e[0]=(o*P-l*I+c*b)*O,e[1]=(s*I-i*P-r*b)*O,e[2]=(x*m-f*w+p*R)*O,e[3]=(d*w-h*m-_*R)*O,e[4]=(l*S-a*P-c*T)*O,e[5]=(t*P-s*S+r*T)*O,e[6]=(f*E-g*m-p*M)*O,e[7]=(u*m-d*E+_*M)*O,e[8]=(a*I-o*S+c*y)*O,e[9]=(i*S-t*I-r*y)*O,e[10]=(g*w-x*E+p*v)*O,e[11]=(h*E-u*w-_*v)*O,e[12]=(o*T-a*b-l*y)*O,e[13]=(t*b-i*T+s*y)*O,e[14]=(x*M-g*R-f*v)*O,e[15]=(u*R-h*M+d*v)*O,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,_=r*u,g=r*h,x=a*u,f=a*h,p=o*h,v=l*c,M=l*u,E=l*h,R=i.x,w=i.y,m=i.z;return s[0]=(1-(x+p))*R,s[1]=(_+E)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(_-E)*w,s[5]=(1-(d+p))*w,s[6]=(f+v)*w,s[7]=0,s[8]=(g+M)*m,s[9]=(f-v)*m,s[10]=(1-(d+x))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),l=Is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,u=1/o,h=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,t.setFromRotationMatrix(Hn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=On,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),_=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===On)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Xs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=On,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),_=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===On)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Xs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};So.prototype.isMatrix4=!0;var pt=So,Is=new H,Hn=new pt,Qf=new H(0,0,0),ep=new H(1,1,1),Bi=new H,ma=new H,En=new H,Qu=new pt,eh=new li,Ai=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,_),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,_),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eh.setFromEuler(this),this.setFromQuaternion(eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tp=0,th=new H,Ls=new li,Mi=new pt,ga=new H,fr=new H,np=new H,ip=new li,nh=new H(1,0,0),ih=new H(0,1,0),sh=new H(0,0,1),rh={type:"added"},sp={type:"removed"},Ds={type:"childadded",child:null},Wl={type:"childremoved",child:null},ql=!0,$l=!0,sn=class n extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Ai,i=new li,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new $e}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=ql,this.matrixWorldAutoUpdate=$l,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(nh,e)}rotateY(e){return this.rotateOnAxis(ih,e)}rotateZ(e){return this.rotateOnAxis(sh,e)}translateOnAxis(e,t){return th.copy(e).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nh,e)}translateY(e){return this.translateOnAxis(ih,e)}translateZ(e){return this.translateOnAxis(sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ga.copy(e):ga.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(fr,ga,this.up):Mi.lookAt(ga,fr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(Mi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rh),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sp),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rh),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),_=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),_.length>0&&(i.animations=_),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l=e}};sn.DEFAULT_UP=new H(0,1,0);var at=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},rp={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,i),p=this._getHandJoint(c,x);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),_=.02,g=.005;c.inputState.pinching&&d>_+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=_-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new at;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},as={h:0,s:0,l:0};function Xl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=Xf(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Xl(a,r,e+1/3),this.g=Xl(a,r,e),this.b=Xl(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function i(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let i=ld[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return st.workingToColorSpace(dn.copy(this),e),Math.round(rt(dn.r*255,0,255))*65536+Math.round(rt(dn.g*255,0,255))*256+Math.round(rt(dn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(dn.copy(this),t);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Bt){st.workingToColorSpace(dn.copy(this),e);let t=dn.r,i=dn.g,s=dn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(as),Wn.s===0&&(Wn.h=as.h),as.s===0&&(as.h=Wn.h);let i=zl(Wn.h,as.h,t),s=zl(Wn.s,as.s,t),r=zl(Wn.l,as.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Je;Je.NAMES=ld;var Er=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ar=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new H,bi=new H,Yl=new H,Si=new H,Ns=new H,Us=new H,ah=new H,Jl=new H,Zl=new H,jl=new H,Kl=new Mt,Ql=new Mt,ec=new Mt,Cr=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){qn.subVectors(s,t),bi.subVectors(i,t),Yl.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(bi),l=qn.dot(Yl),c=bi.dot(bi),u=bi.dot(Yl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,_=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-_-g,g,_)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(a,Si.y),l.addScaledVector(o,Si.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Kl.setScalar(0),Ql.setScalar(0),ec.setScalar(0),Kl.fromBufferAttribute(e,t),Ql.fromBufferAttribute(e,i),ec.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Kl,r.x),a.addScaledVector(Ql,r.y),a.addScaledVector(ec,r.z),a}static isFrontFacing(e,t,i,s){return qn.subVectors(i,t),bi.subVectors(e,t),qn.cross(bi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),qn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ns.subVectors(s,i),Us.subVectors(r,i),Jl.subVectors(e,i);let l=Ns.dot(Jl),c=Us.dot(Jl);if(l<=0&&c<=0)return t.copy(i);Zl.subVectors(e,s);let u=Ns.dot(Zl),h=Us.dot(Zl);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ns,a);jl.subVectors(e,r);let _=Ns.dot(jl),g=Us.dot(jl);if(g>=0&&_<=g)return t.copy(r);let x=_*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Us,o);let f=u*g-_*h;if(f<=0&&h-u>=0&&_-g>=0)return ah.subVectors(r,s),o=(h-u)/(h-u+(_-g)),t.copy(s).addScaledVector(ah,o);let p=1/(f+x+d);return a=x*p,o=d*p,t.copy(i).addScaledVector(Ns,a).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ci=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_a.copy(i.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pr),xa.subVectors(this.max,pr),Fs.subVectors(e.a,pr),Os.subVectors(e.b,pr),Bs.subVectors(e.c,pr),!tc(ap,Fs,Os,Bs,xa)))return!1;zi.subVectors(Os,Fs),ki.subVectors(Bs,Os),os.subVectors(Fs,Bs);let t=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-os.z,os.y,zi.z,0,-zi.x,ki.z,0,-ki.x,os.z,0,-os.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-os.y,os.x,0];return tc(t,Fs,Os,Bs,xa)?(va.crossVectors(zi,ki),t=[va.x,va.y,va.z],tc(t,Fs,Os,Bs,xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new H,new H,new H,new H,new H,new H,new H,new H],$n=new H,_a=new ci,Fs=new H,Os=new H,Bs=new H,zi=new H,ki=new H,os=new H,pr=new H,xa=new H,va=new H,ls=new H,ap=[1,0,0,0,1,0,0,0,1];function tc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ls.fromArray(n,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=e.dot(ls),c=t.dot(ls),u=i.dot(ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Vt=new H,ya=new je,op=0,Yn=class extends oi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:op++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=id,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?Vc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jf(e,this.array)}};var Rr=class extends Yn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Pr=class extends Yn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ht=class extends Yn{constructor(e,t,i){super(new Float32Array(e),t,i)}},lp=new ci,mr=new H,nc=new H,Ci=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):lp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(mr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(nc)),this.expandByPoint(mr.copy(e.center).sub(nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cp=0,Fn=new pt,ic=new sn,zs=new H,An=new ci,gr=new ci,ni=new H,Ma=new H,ba=new H,rn=class n extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wf(e)?Pr:Rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return ic.lookAt(e),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Ma.addVectors(this.boundingBox.min,An.min),ba.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ma),this.boundingBox.expandByPoint(ba)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ma.addVectors(An.min,gr.min),ba.addVectors(An.max,gr.max),An.expandByPoint(Ma),An.expandByPoint(ba)):(An.expandByPoint(gr.min),An.expandByPoint(gr.max))}An.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ni.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ni));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ni.fromBufferAttribute(o,c),l&&(zs.fromBufferAttribute(e,c),ni.add(zs)),s=Math.max(s,i.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Yn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)o[T]=new H,l[T]=new H;let u=new H,h=new H,d=new H,_=new je,g=new je,x=new je,f=new H,p=new H;function v(T,S,b){c[T]=c[S]=c[b]=1,u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,S),d.fromBufferAttribute(i,b),_.fromBufferAttribute(r,T),g.fromBufferAttribute(r,S),x.fromBufferAttribute(r,b),h.sub(u),d.sub(u),g.sub(_),x.sub(_);let I=1/(g.x*x.y-x.x*g.y);isFinite(I)&&(f.copy(h).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(I),p.copy(d).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(I),o[T].add(f),o[S].add(f),o[b].add(f),l[T].add(p),l[S].add(p),l[b].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,S=M.length;T<S;++T){let b=M[T],I=b.start,P=b.count;for(let F=I,O=Math.min(e.count,I+P);F<O;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let E=new H,R=new H,w=new H,m=new H;function y(T){w.fromBufferAttribute(s,T),m.copy(w);let S=o[T];E.copy(S),E.sub(w.multiplyScalar(w.dot(S))).normalize(),E.lengthSq()===0&&(Math.abs(m.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(m,E).normalize()),R.crossVectors(m,S);let I=R.dot(l[T])<0?-1:1;a.setXYZW(T,E.x,E.y,E.z,I)}for(let T=0,S=i.count;T<S;++T)c[T]&&y(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Yn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,_=i.count;d<_;d++)i.setXYZ(d,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let d=0,_=e.count;d<_;d+=3){let g=e.getX(d+0),x=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,_=t.count;d<_;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ni.fromBufferAttribute(e,t),ni.normalize(),e.setXYZ(t,ni.x,ni.y,ni.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),_=0,g=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?_=l[x]*o.data.stride+o.offset:_=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[_++]}return new Yn(d,u,h)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],_=e(d,i);l.push(_)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let _=c[h];u.push(_.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,_=h.length;d<_;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sc=new H,up=new H,hp=new $e,Xn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=sc.subVectors(i,t).cross(up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||hp.getNormalMatrix(e),s=this.coplanarPoint(sc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dp=0,Ri=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=ea(),this.name="",this.type="Material",this.blending=er,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Mc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Xn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ti=new H,rc=new H,Sa=new H,wa=new H,Ir=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){rc.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),wa.copy(this.origin).sub(rc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Sa),o=wa.dot(this.direction),l=-wa.dot(Sa),c=wa.lengthSq(),u=Math.abs(1-a*a),h,d,_,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,_=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),_=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),_=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),_=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),_=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),_=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),_=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(rc).addScaledVector(Sa,d),_}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,_=e.z-a.z,g=t.x-a.x,x=t.y-a.y,f=t.z-a.z,p=i.x-a.x,v=i.y-a.y,M=i.z-a.z,E=Math.abs(l),R=Math.abs(c),w=Math.abs(u),m,y,T,S,b,I,P,F,O,V,z,Y;if(E>=R&&E>=w?(T=l,I=h,O=g,Y=p,l>=0?(m=c,y=u,S=d,b=_,P=x,F=f,V=v,z=M):(m=u,y=c,S=_,b=d,P=f,F=x,V=M,z=v)):R>=w?(T=c,I=d,O=x,Y=v,c>=0?(m=u,y=l,S=_,b=h,P=f,F=g,V=M,z=p):(m=l,y=u,S=h,b=_,P=g,F=f,V=p,z=M)):(T=u,I=_,O=f,Y=M,u>=0?(m=l,y=c,S=h,b=d,P=g,F=x,V=p,z=v):(m=c,y=l,S=d,b=h,P=x,F=g,V=v,z=p)),T===0)return null;let $=m/T,ie=y/T,be=1/T,Te=S-$*I,qe=b-ie*I,te=P-$*O,ye=F-ie*O,Ae=V-$*Y,Fe=z-ie*Y,Me=Ae*ye-Fe*te,Ye=Te*Fe-qe*Ae,kt=te*qe-ye*Te;if(s){if(Me<0||Ye<0||kt<0)return null}else if((Me<0||Ye<0||kt<0)&&(Me>0||Ye>0||kt>0))return null;let Be=Me+Ye+kt;if(Be===0)return null;let gt=be*(Me*I+Ye*O+kt*Y);return(Be>0?gt<0:gt>0)?null:this.at(gt/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},oh=new pt,cs=new Ir,Ta=new Ci,lh=new H,Ea=new H,Aa=new H,Ca=new H,ch=new H,uh=new H,hh=new H,Ra=new je,Pa=new je,Ia=new je,ac=new Mt,La=new Mt,dh=new H,Da=new H,Ne=class extends sn{constructor(e=new rn,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){La.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(ac.fromBufferAttribute(a[c],t),o?La.addScaledVector(ac,h):La.addScaledVector(ac.sub(i),h))}i.add(La)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(Ta.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Ta,lh)===null||cs.origin.distanceToSquared(lh)>(e.far-e.near)**2))&&(oh.copy(r).invert(),cs.copy(e.ray).applyMatrix4(oh),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,_=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let f=d[g],p=a[f.materialIndex],v=Math.max(f.start,_.start),M=Math.min(o.count,Math.min(f.start+f.count,_.start+_.count));for(let E=v,R=M;E<R;E+=3){let w=o.getX(E),m=o.getX(E+1),y=o.getX(E+2);s=Na(this,p,e,i,c,u,h,w,m,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,_.start),x=Math.min(o.count,_.start+_.count);for(let f=g,p=x;f<p;f+=3){let v=o.getX(f),M=o.getX(f+1),E=o.getX(f+2);s=Na(this,a,e,i,c,u,h,v,M,E),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let f=d[g],p=a[f.materialIndex],v=Math.max(f.start,_.start),M=Math.min(l.count,Math.min(f.start+f.count,_.start+_.count));for(let E=v,R=M;E<R;E+=3){let w=E,m=E+1,y=E+2;s=Na(this,p,e,i,c,u,h,w,m,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,_.start),x=Math.min(l.count,_.start+_.count);for(let f=g,p=x;f<p;f+=3){let v=f,M=f+1,E=f+2;s=Na(this,a,e,i,c,u,h,v,M,E),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function fp(n,e,t,i,s,r,a,o){let l;if(e.side===on?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===$i,o),l===null)return null;Da.copy(o),Da.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Da);return c<t.near||c>t.far?null:{distance:c,point:Da.clone(),object:n}}function Na(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ea),n.getVertexAttribute("position",l,Aa),n.getVertexAttribute("position",c,Ca);let u=fp(n,e,t,i,Ea,Aa,Ca,dh);if(u){let h=new H;Cr.getBarycoord(dh,Ea,Aa,Ca,h),s&&(n.getVertexAttribute("uv",o,Ra),n.getVertexAttribute("uv",l,Pa),n.getVertexAttribute("uv",c,Ia),u.uv=new je().addScaledVector(Ra,h.x).addScaledVector(Pa,h.y).addScaledVector(Ia,h.z)),r&&(n.getVertexAttribute("uv1",o,Ra),n.getVertexAttribute("uv1",l,Pa),n.getVertexAttribute("uv1",c,Ia),u.uv1=new je().addScaledVector(Ra,h.x).addScaledVector(Pa,h.y).addScaledVector(Ia,h.z)),a&&(n.getVertexAttribute("normal",o,ch),n.getVertexAttribute("normal",l,uh),n.getVertexAttribute("normal",c,hh),u.normal=new H().addScaledVector(ch,h.x).addScaledVector(uh,h.y).addScaledVector(hh,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new H,materialIndex:0};Cr.getNormal(Ea,Aa,Ca,d.normal),u.face=d,u.barycoord=h}return u}var Lr=class extends vn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Lt,u=Lt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dr=class extends Yn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ks=new pt,fh=new pt,Ua=[],ph=new ci,pp=new pt,_r=new Ne,xr=new Ci,Nr=class extends Ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,pp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),ph.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(ph)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),xr.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(i),e.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),fh.multiplyMatrices(i,ks),_r.matrixWorld=fh,_r.raycast(e,Ua);for(let a=0,o=Ua.length;a<o;a++){let l=Ua[a];l.instanceId=r,l.object=this,t.push(l)}Ua.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,Ro,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},us=new Ci,mp=new je(.5,.5),Fa=new H,Vi=class{constructor(e=new Xn,t=new Xn,i=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=On,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],_=r[7],g=r[8],x=r[9],f=r[10],p=r[11],v=r[12],M=r[13],E=r[14],R=r[15];if(s[0].setComponents(c-a,_-u,p-g,R-v).normalize(),s[1].setComponents(c+a,_+u,p+g,R+v).normalize(),s[2].setComponents(c+o,_+h,p+x,R+M).normalize(),s[3].setComponents(c-o,_-h,p-x,R-M).normalize(),i)s[4].setComponents(l,d,f,E).normalize(),s[5].setComponents(c-l,_-d,p-f,R-E).normalize();else if(s[4].setComponents(c-l,_-d,p-f,R-E).normalize(),t===On)s[5].setComponents(c+l,_+d,p+f,R+E).normalize();else if(t===Xs)s[5].setComponents(l,d,f,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=mp.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Fa.x=s.normal.x>0?e.max.x:e.min.x,Fa.y=s.normal.y>0?e.max.y:e.min.y,Fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mh=new pt,so=class n{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];mh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Vi),i[s].setFromProjectionMatrix(mh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var js=class extends Ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ro=new H,ao=new H,gh=new pt,vr=new Ir,Oa=new Ci,oc=new H,_h=new H,Ur=class extends sn{constructor(e=new rn,t=new js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ro.fromBufferAttribute(t,s-1),ao.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ro.distanceTo(ao);e.setAttribute("lineDistance",new ht(i,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;gh.copy(s).invert(),vr.copy(e.ray).applyMatrix4(gh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let _=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=_,f=g-1;x<f;x+=c){let p=u.getX(x),v=u.getX(x+1),M=Ba(this,e,vr,l,p,v,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(g-1),f=u.getX(_),p=Ba(this,e,vr,l,x,f,g-1);p&&t.push(p)}}else{let _=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=_,f=g-1;x<f;x+=c){let p=Ba(this,e,vr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ba(this,e,vr,l,g-1,_,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ba(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(ro.fromBufferAttribute(o,s),ao.fromBufferAttribute(o,r),t.distanceSqToSegment(ro,ao,oc,_h)>i)return;oc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(oc);if(!(c<e.near||c>e.far))return{distance:c,point:_h.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Fr=class extends vn{constructor(e=[],t=Ii,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jn=class extends vn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends vn{constructor(e,t,i=jn,s,r,a,o=Lt,l=Lt,c,u=ai,h=1){if(u!==ai&&u!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Or=class extends Pi{constructor(e,t=jn,i=Ii,s,r,a=Lt,o=Lt,l,c=ai){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Br=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},an=class n extends rn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,_=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(h,2));function g(x,f,p,v,M,E,R,w,m,y,T){let S=E/m,b=R/y,I=E/2,P=R/2,F=w/2,O=m+1,V=y+1,z=0,Y=0,$=new H;for(let ie=0;ie<V;ie++){let be=ie*b-P;for(let Te=0;Te<O;Te++){let qe=Te*S-I;$[x]=qe*v,$[f]=be*M,$[p]=F,c.push($.x,$.y,$.z),$[x]=0,$[f]=0,$[p]=w>0?1:-1,u.push($.x,$.y,$.z),h.push(Te/m),h.push(1-ie/y),z+=1}}for(let ie=0;ie<y;ie++)for(let be=0;be<m;be++){let Te=d+be+O*ie,qe=d+be+O*(ie+1),te=d+(be+1)+O*(ie+1),ye=d+(be+1)+O*ie;l.push(Te,qe,ye),l.push(qe,te,ye),Y+=6}o.addGroup(_,Y,T),_+=Y,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},yn=class n extends rn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,_=2*h+d,g=i*2+r,x=s+1,f=new H,p=new H;for(let v=0;v<=g;v++){let M=0,E=0,R=0,w=0;if(v<=i){let T=v/i,S=T*Math.PI/2;E=-u-e*Math.cos(S),R=e*Math.sin(S),w=-e*Math.cos(S),M=T*h}else if(v<=i+r){let T=(v-i)/r;E=-u+T*t,R=e,w=0,M=h+T*d}else{let T=(v-i-r)/i,S=T*Math.PI/2;E=u+e*Math.sin(S),R=e*Math.cos(S),w=e*Math.sin(S),M=h+d+T*h}let m=Math.max(0,Math.min(1,M/_)),y=0;v===0?y=-.5/s:v===g&&(y=.5/s);for(let T=0;T<=s;T++){let S=T/s,b=S*Math.PI*2,I=Math.sin(b),P=Math.cos(b);p.x=-R*P,p.y=E,p.z=R*I,o.push(p.x,p.y,p.z),f.set(-R*P,w,R*I),f.normalize(),l.push(f.x,f.y,f.z),c.push(S+y,m)}if(v>0){let T=(v-1)*x;for(let S=0;S<s;S++){let b=T+S,I=T+S+1,P=v*x+S,F=v*x+S+1;a.push(b,I,P),a.push(I,F,P)}}}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Bn=class n extends rn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new H,u=new je;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let _=i+h/t*s;c.x=e*Math.cos(_),c.y=e*Math.sin(_),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class n extends rn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],_=[],g=0,x=[],f=i/2,p=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(_,2));function v(){let E=new H,R=new H,w=0,m=(t-e)/i;for(let y=0;y<=r;y++){let T=[],S=y/r,b=S*(t-e)+e;for(let I=0;I<=s;I++){let P=I/s,F=P*l+o,O=Math.sin(F),V=Math.cos(F);R.x=b*O,R.y=-S*i+f,R.z=b*V,h.push(R.x,R.y,R.z),E.set(O,m,V).normalize(),d.push(E.x,E.y,E.z),_.push(P,1-S),T.push(g++)}x.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){let S=x[T][y],b=x[T+1][y],I=x[T+1][y+1],P=x[T][y+1];(e>0||T!==0)&&(u.push(S,b,P),w+=3),(t>0||T!==r-1)&&(u.push(b,I,P),w+=3)}c.addGroup(p,w,0),p+=w}function M(E){let R=g,w=new je,m=new H,y=0,T=E===!0?e:t,S=E===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,f*S,0),d.push(0,S,0),_.push(.5,.5),g++;let b=g;for(let I=0;I<=s;I++){let F=I/s*l+o,O=Math.cos(F),V=Math.sin(F);m.x=T*V,m.y=f*S,m.z=T*O,h.push(m.x,m.y,m.z),d.push(0,S,0),w.x=O*.5+.5,w.y=V*.5*S+.5,_.push(w.x,w.y),g++}for(let I=0;I<s;I++){let P=R+I,F=b+I;E===!0?u.push(F,F+1,P):u.push(F+1,F,P),y+=3}c.addGroup(p,y,E===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hs=class n extends Ot{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Zn=class n extends rn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,_=[],g=[],x=[],f=[];for(let p=0;p<u;p++){let v=p*d-a;for(let M=0;M<c;M++){let E=M*h-r;g.push(E,-v,0),x.push(0,0,1),f.push(M/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let M=v+c*p,E=v+c*(p+1),R=v+1+c*(p+1),w=v+1+c*p;_.push(M,E,w),_.push(E,R,w)}this.setIndex(_),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},zr=class n extends rn{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/s,_=new H,g=new je;for(let x=0;x<=s;x++){for(let f=0;f<=i;f++){let p=r+f/i*a;_.x=h*Math.cos(p),_.y=h*Math.sin(p),l.push(_.x,_.y,_.z),c.push(0,0,1),g.x=(_.x/t+1)/2,g.y=(_.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<s;x++){let f=x*(i+1);for(let p=0;p<i;p++){let v=p+f,M=v,E=v+i+1,R=v+i+2,w=v+1;o.push(M,E,w),o.push(E,R,w)}}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var vt=class n extends rn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new H,d=new H,_=[],g=[],x=[],f=[];for(let p=0;p<=i;p++){let v=[],M=p/i,E=a+M*o,R=e*Math.cos(E),w=Math.sqrt(e*e-R*R),m=0;p===0&&a===0?m=.5/t:p===i&&l===Math.PI&&(m=-.5/t);for(let y=0;y<=t;y++){let T=y/t,S=s+T*r;h.x=-w*Math.cos(S),h.y=R,h.z=w*Math.sin(S),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),f.push(T+m,1-M),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let M=u[p][v+1],E=u[p][v],R=u[p+1][v],w=u[p+1][v+1];(p!==0||a>0)&&_.push(M,E,w),(p!==i-1||l<Math.PI)&&_.push(E,R,w)}this.setIndex(_),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ui=class n extends rn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new H,_=new H,g=new H;for(let x=0;x<=i;x++){let f=a+x/i*o;for(let p=0;p<=s;p++){let v=p/s*r;_.x=(e+t*Math.cos(f))*Math.cos(v),_.y=(e+t*Math.cos(f))*Math.sin(v),_.z=t*Math.sin(f),c.push(_.x,_.y,_.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(_,d).normalize(),u.push(g.x,g.y,g.z),h.push(p/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let f=1;f<=s;f++){let p=(s+1)*x+f-1,v=(s+1)*(x-1)+f-1,M=(s+1)*(x-1)+f,E=(s+1)*x+f;l.push(p,v,E),l.push(v,M,E)}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function _s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(xh(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(xh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function fn(n){let e={};for(let t=0;t<n.length;t++){let i=_s(n[t]);for(let s in i)e[s]=i[s]}return e}function xh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function gp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var cd={clone:_s,merge:fn},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new pt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oo=class extends hi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var bt=class extends Ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=wo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lo=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},co=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function za(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Hi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uo=class extends Hi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hc:r=e,o=2*t-i;break;case dc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:a=e,l=2*i-t;break;case dc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,_=this._weightNext,g=(i-t)/(s-t),x=g*g,f=x*g,p=-d*f+2*d*x-d*g,v=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-_)*f+(1.5+_)*x+.5*g,E=_*f-_*x;for(let R=0;R!==o;++R)r[R]=p*a[u+R]+v*a[c+R]+M*a[l+R]+E*a[h+R];return r}},ho=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},fo=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},po=class extends Hi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-t)/(s-t),x=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*x+a[l+f]*g;return r}let d=o*2,_=e-1;for(let g=0;g!==o;++g){let x=a[c+g],f=a[l+g],p=_*d+g*2,v=h[p],M=h[p+1],E=e*d+g*2,R=u[E],w=u[E+1],m=yp(i,t,v,R,s);r[g]=ud(m,x,M,w,f)}return r}};function ud(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function vp(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function yp(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=ud(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=vp(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),za(e.settings)&&(i.settings={inTangents:Gs(e.settings.inTangents,Array),outTangents:Gs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new po(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case Qa:t=this.InterpolantFactoryMethodLinear;break;case Ha:t=this.InterpolantFactoryMethodSmooth;break;case cc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ve("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;za(this.settings)&&(vh(this.settings.inTangents,e),vh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;za(this.settings)&&(yh(this.settings.inTangents,e),yh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&$f(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ha,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,d=h-i,_=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[_+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let _=0;_!==i;++_)t[d+_]=t[h+_]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function yh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Qa;var Wi=class extends Rn{constructor(e,t,i){super(e,t,i)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=yr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};mo.prototype.ValueTypeName="color";var go=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};go.prototype.ValueTypeName="number";var _o=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)li.slerpFlat(r,0,a,c-o,a,c,l);return r}},kr=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Rn{constructor(e,t,i){super(e,t,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=yr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};xo.prototype.ValueTypeName="vector";var vo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let _=c[h],g=c[h+1];if(_.global&&(_.lastIndex=0),_.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hd=new vo,yo=class{constructor(e){this.manager=e!==void 0?e:hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vr=class extends Gr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lc=new pt,Mh=new H,bh=new H,Mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mh),bh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(lc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Xs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ka=new H,Ga=new li,ii=new H,Hr=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ka,Ga,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ga,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ka,Ga,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ga,ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gi=new H,Sh=new je,wh=new je,_n=class extends Hr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Sh,wh),t.subVectors(wh,Sh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Wr=class extends Hr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fc=class extends Mo{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new fc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vs=-90,Hs=1,Ks=class extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Vs,Hs,e,t);s.layers=this.layers,this.add(s);let r=new _n(Vs,Hs,e,t);r.layers=this.layers,this.add(r);let a=new _n(Vs,Hs,e,t);a.layers=this.layers,this.add(a);let o=new _n(Vs,Hs,e,t);o.layers=this.layers,this.add(o);let l=new _n(Vs,Hs,e,t);l.layers=this.layers,this.add(l);let c=new _n(Vs,Hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===On)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,_),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},bo=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wc="\\[\\]\\.:\\/",Mp=new RegExp("["+Wc+"]","g"),qc="[^"+Wc+"]",bp="[^"+Wc.replace("\\.","")+"]",Sp=/((?:WC+[\/:])*)/.source.replace("WC",qc),wp=/(WCOD+)?/.source.replace("WCOD",bp),Tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),Ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),Ap=new RegExp("^"+Sp+wp+Tp+Ep+"$"),Cp=["material","materials","bones","map"],Va=["__proto__","constructor","prototype"],pc=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mp,"")}static parseTrackName(e){let t=Ap.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(Va.includes(i)||Va.includes(t.objectIndex)||Va.includes(s)||Va.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=pc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lv=new Float32Array(1);var jc=class jc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};jc.prototype.isMatrix2=!0;var mc=jc;function $c(n,e,t,i){let s=Rp(i);switch(t){case Uc:return n*e;case Ro:return n*e/s.components*s.byteLength;case Po:return n*e/s.components*s.byteLength;case Yi:return n*e*2/s.components*s.byteLength;case Io:return n*e*2/s.components*s.byteLength;case Fc:return n*e*3/s.components*s.byteLength;case Qn:return n*e*4/s.components*s.byteLength;case Lo:return n*e*4/s.components*s.byteLength;case Yr:case Jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zr:case jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case No:case Fo:return Math.max(n,16)*Math.max(e,8)/4;case Do:case Uo:return Math.max(n,8)*Math.max(e,8)/2;case Oo:case Bo:case ko:case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zo:case Kr:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $o:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case il:case sl:case rl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case al:case ol:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Qr:case ll:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rp(n){switch(n){case Sn:case Ic:return{byteLength:1,components:1};case tr:case Lc:case Kn:return{byteLength:2,components:1};case Ao:case Co:return{byteLength:2,components:4};case jn:case Eo:case Pn:return{byteLength:4,components:1};case Dc:case Nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ip(n){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,_=n.createBuffer();n.bindBuffer(c,_),n.bufferData(c,u,h),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let h=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,h);else{d.sort(s);let _=0;for(let g=1;g<d.length;g++){let x=d[_],f=d[g];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++_,d[_]=f)}d.length=_+1;for(let g=0,x=d.length;g<x;g++){let f=d[g];n.bufferSubData(u,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,tm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,nm=`vec3 transformedNormal = objectNormal;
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
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Sm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Rm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Pm=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,gg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wg=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Eg=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Bg=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zg=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,kg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wg=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qg=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,$g=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Xg=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,Yg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Jg=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,Zg=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,jg=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,Kg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qg=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,e0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,t0=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,n0=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,i0=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,s0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,r0=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,a0=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,o0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,l0=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,c0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,u0=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,Qe={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Np,alphamap_pars_fragment:Up,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:zp,batching_pars_vertex:kp,batching_vertex:Gp,begin_vertex:Vp,beginnormal_vertex:Hp,bsdfs:Wp,iridescence_fragment:qp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:Yp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:Zp,color_fragment:jp,color_pars_fragment:Kp,color_pars_vertex:Qp,color_vertex:em,common:tm,defaultnormal_vertex:nm,displacementmap_pars_vertex:im,displacementmap_vertex:sm,emissivemap_fragment:rm,emissivemap_pars_fragment:am,colorspace_fragment:om,colorspace_pars_fragment:lm,envmap_fragment:cm,envmap_common_pars_fragment:um,envmap_pars_fragment:hm,envmap_pars_vertex:dm,envmap_physical_pars_fragment:Sm,envmap_vertex:fm,fog_vertex:pm,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:_m,gradientmap_pars_fragment:xm,lightmap_pars_fragment:vm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Mm,lights_pars_begin:bm,lights_toon_fragment:wm,lights_toon_pars_fragment:Tm,lights_phong_fragment:Em,lights_phong_pars_fragment:Am,lights_physical_fragment:Cm,lights_physical_pars_fragment:Rm,lights_fragment_begin:Pm,lights_fragment_maps:Im,lights_fragment_end:Lm,lightprobes_pars_fragment:Dm,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:zm,map_particle_fragment:km,map_particle_pars_fragment:Gm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Wm,morphcolor_vertex:qm,morphnormal_vertex:$m,morphtarget_pars_vertex:Xm,morphtarget_vertex:Ym,normal_fragment_begin:Jm,normal_fragment_maps:Zm,normal_pars_fragment:jm,normal_pars_vertex:Km,normal_vertex:Qm,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:ag,premultiplied_alpha_fragment:og,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:ug,roughnessmap_fragment:hg,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:_g,skinning_pars_vertex:xg,skinning_vertex:vg,skinnormal_vertex:yg,specularmap_fragment:Mg,specularmap_pars_fragment:bg,tonemapping_fragment:Sg,tonemapping_pars_fragment:wg,transmission_fragment:Tg,transmission_pars_fragment:Eg,uv_pars_fragment:Ag,uv_pars_vertex:Cg,uv_vertex:Rg,worldpos_vertex:Pg,background_vert:Ig,background_frag:Lg,backgroundCube_vert:Dg,backgroundCube_frag:Ng,cube_vert:Ug,cube_frag:Fg,depth_vert:Og,depth_frag:Bg,distance_vert:zg,distance_frag:kg,equirect_vert:Gg,equirect_frag:Vg,linedashed_vert:Hg,linedashed_frag:Wg,meshbasic_vert:qg,meshbasic_frag:$g,meshlambert_vert:Xg,meshlambert_frag:Yg,meshmatcap_vert:Jg,meshmatcap_frag:Zg,meshnormal_vert:jg,meshnormal_frag:Kg,meshphong_vert:Qg,meshphong_frag:e0,meshphysical_vert:t0,meshphysical_frag:n0,meshtoon_vert:i0,meshtoon_frag:s0,points_vert:r0,points_frag:a0,shadow_vert:o0,shadow_frag:l0,sprite_vert:c0,sprite_frag:u0},ia=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:fs});r.uniforms.tEquirect.value=t;let a=new Ne(s,r),o=t.minFilter;return t.minFilter===ms&&(t.minFilter=xn),new Ks(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},fl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new Ne(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ii||e.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pl(n,e,t){return new ia(n,{minFilter:ms,generateMipmaps:e,type:Kn,colorSpace:Mr,depthBuffer:t})}function ir(n,e,t){return new hi({name:n,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:on,blending:fs,depthTest:!1,depthWrite:!1})}function dd(n){return ir(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function fd(n){return ir(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var h0=256,pd=256,d0=512,eu=class{constructor(e){this._cubeMapGenerator=new fl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ul(6/r),16),h0),o=Math.min(2*a,pd),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=pl(a,!1,!1),i.texture.minFilter=xn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=f0());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ii||e.mapping===Xi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ul(s),pd),d0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function f0(){return ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ve={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},mi={basic:{uniforms:fn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:fn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:fn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:fn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:fn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Je(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:fn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:fn([ve.points,ve.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:fn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:fn([ve.common,ve.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:fn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:fn([ve.sprite,ve.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:fn([ve.common,ve.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:fn([ve.lights,ve.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};mi.physical={uniforms:fn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var hl={r:0,b:0,g:0},p0=new pt,Nd=new $e;Nd.set(-1,0,0,0,1,0,0,0,1);function m0(n,e,t,i,s,r){let a=new Je(0),o=s===!0?0:1,l,c,u=null,h=0,d=null,_=new WeakMap,g=null;function x(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let m=w.mapping;(m===Ii||m===Xi||m===$r||m===Xr)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=f(R):w=e.get(w)}return w}function f(R){let w=R.background,m=_.get(R);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},_.set(R,m));let y=R.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==y){let T=w.image;if(!(T&&(w.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;g===null&&(g=new eu(n)),m.renderTarget=g.fromTexture(w,y,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function p(R){let w=!1,m=x(R);m===null?M(a,o):m&&m.isColor&&(M(m,1),w=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(R,w){let m=x(w);m&&m.isCubeTexture?(c===void 0&&(c=new Ne(new an(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:_s(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nd),c.material.toneMapped=st.getTransfer(m.colorSpace)!==ft,(u!==m||h!==m.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=m,h=m.version,d=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ne(new Zn(2,2),new hi({name:"BackgroundMaterial",uniforms:_s(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=st.getTransfer(m.colorSpace)!==ft,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,d=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function M(R,w){R.getRGB(hl,Hc(n)),t.buffers.color.setClear(hl.r,hl.g,hl.b,w,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),_=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,M(a,o)},render:p,addToRenderList:v,dispose:E}}function g0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(b,I,P,F,O){let V=!1,z=h(b,F,P,I);r!==z&&(r=z,c(r.object)),V=_(b,F,P,O),V&&g(b,F,P,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,E(b,I,P,F),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function h(b,I,P,F){let O=F.wireframe===!0,V=i[I.id];V===void 0&&(V={},i[I.id]=V);let z=b.isInstancedMesh===!0?b.id:0,Y=V[z];Y===void 0&&(Y={},V[z]=Y);let $=Y[P.id];$===void 0&&($={},Y[P.id]=$);let ie=$[O];return ie===void 0&&(ie=d(l()),$[O]=ie),ie}function d(b){let I=[],P=[],F=[];for(let O=0;O<t;O++)I[O]=0,P[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:F,object:b,attributes:{},index:null}}function _(b,I,P,F){let O=r.attributes,V=I.attributes,z=0,Y=P.getAttributes();for(let $ in Y)if(Y[$].location>=0){let be=O[$],Te=V[$];if(Te===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(Te=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(Te=b.instanceColor)),be===void 0||be.attribute!==Te||Te&&be.data!==Te.data)return!0;z++}return r.attributesNum!==z||r.index!==F}function g(b,I,P,F){let O={},V=I.attributes,z=0,Y=P.getAttributes();for(let $ in Y)if(Y[$].location>=0){let be=V[$];be===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(be=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(be=b.instanceColor));let Te={};Te.attribute=be,be&&be.data&&(Te.data=be.data),O[$]=Te,z++}r.attributes=O,r.attributesNum=z,r.index=F}function x(){let b=r.newAttributes;for(let I=0,P=b.length;I<P;I++)b[I]=0}function f(b){p(b,0)}function p(b,I){let P=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;P[b]=1,F[b]===0&&(n.enableVertexAttribArray(b),F[b]=1),O[b]!==I&&(n.vertexAttribDivisor(b,I),O[b]=I)}function v(){let b=r.newAttributes,I=r.enabledAttributes;for(let P=0,F=I.length;P<F;P++)I[P]!==b[P]&&(n.disableVertexAttribArray(P),I[P]=0)}function M(b,I,P,F,O,V,z){z===!0?n.vertexAttribIPointer(b,I,P,O,V):n.vertexAttribPointer(b,I,P,F,O,V)}function E(b,I,P,F){x();let O=F.attributes,V=P.getAttributes(),z=I.defaultAttributeValues;for(let Y in V){let $=V[Y];if($.location>=0){let ie=O[Y];if(ie===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor)),ie!==void 0){let be=ie.normalized,Te=ie.itemSize,qe=e.get(ie);if(qe===void 0)continue;let te=qe.buffer,ye=qe.type,Ae=qe.bytesPerElement,Fe=ye===n.INT||ye===n.UNSIGNED_INT||ie.gpuType===Eo;if(ie.isInterleavedBufferAttribute){let Me=ie.data,Ye=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,kt=ie.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Be=0;Be<$.locationSize;Be++)p($.location+Be,Me.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Be=0;Be<$.locationSize;Be++)f($.location+Be);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Be=0;Be<$.locationSize;Be++)M($.location+Be,Te/$.locationSize,ye,be,Ye*Ae,(kt+Te/$.locationSize*Be)*Ae,Fe)}else{if(ie.isInstancedBufferAttribute){for(let Me=0;Me<$.locationSize;Me++)p($.location+Me,ie.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Me=0;Me<$.locationSize;Me++)f($.location+Me);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Me=0;Me<$.locationSize;Me++)M($.location+Me,Te/$.locationSize,ye,be,Te*Ae,Te/$.locationSize*Me*Ae,Fe)}}else if(z!==void 0){let be=z[Y];if(be!==void 0)switch(be.length){case 2:n.vertexAttrib2fv($.location,be);break;case 3:n.vertexAttrib3fv($.location,be);break;case 4:n.vertexAttrib4fv($.location,be);break;default:n.vertexAttrib1fv($.location,be)}}}}v()}function R(){T();for(let b in i){let I=i[b];for(let P in I){let F=I[P];for(let O in F){let V=F[O];for(let z in V)u(V[z].object),delete V[z];delete F[O]}}delete i[b]}}function w(b){if(i[b.id]===void 0)return;let I=i[b.id];for(let P in I){let F=I[P];for(let O in F){let V=F[O];for(let z in V)u(V[z].object),delete V[z];delete F[O]}}delete i[b.id]}function m(b){for(let I in i){let P=i[I];for(let F in P){let O=P[F];if(O[b.id]===void 0)continue;let V=O[b.id];for(let z in V)u(V[z].object),delete V[z];delete O[b.id]}}}function y(b){for(let I in i){let P=i[I],F=b.isInstancedMesh===!0?b.id:0,O=P[F];if(O!==void 0){for(let V in O){let z=O[V];for(let Y in z)u(z[Y].object),delete z[Y];delete O[V]}delete P[F],Object.keys(P).length===0&&delete i[I]}}}function T(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:f,disableUnusedAttributes:v}}function _0(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let _=0;_<u;_++)d+=c[_];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function x0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Qn&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let y=m===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Sn&&m!==Pn&&!y&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:_,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:E,maxSamples:R,samples:w}}function v0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Xn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let _=h.length!==0||d||i!==0||s;return s=d,i=h.length,_},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,_){let g=h.clippingPlanes,x=h.clipIntersection,f=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{let v=r?0:i,M=v*4,E=p.clippingState||null;l.value=E,E=u(g,d,M,_);for(let R=0;R!==M;++R)E[R]=t[R];p.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,_,g){let x=h!==null?h.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let p=_+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<p)&&(f=new Float32Array(p));for(let M=0,E=_;M!==x;++M,E+=4)a.copy(h[M]).applyMatrix4(v,o),a.normal.toArray(f,E),f[E+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}var md=256,y0=3,M0=20,Ud=256,Fd=16,b0=3,S0=new H,w0=new Je,ml=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=S0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,_=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(w0));let f=new Ks(i,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=_,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(md,ul(e))}_fromTexture(e,t){e.mapping===Ii||e.mapping===Xi?this._setSize(e.image.length===0?md:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=pl(e,!1,!1),i=Math.log2(e)-y0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=T0(),this._integrationMaterial=E0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Fd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-b0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ud*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=A0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function T0(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ud}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function E0(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function A0(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function C0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,_=!1){return d==null?null:_?a(d):r(d)}function r(d){if(d&&d.isTexture){let _=d.mapping;if(_===$r||_===Xr)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new ia(g.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let _=d.mapping,g=_===$r||_===Xr,x=_===Ii||_===Xi;if(g||x){let f=t.get(d),p=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new ml(n)),f=g?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let v=d.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new ml(n)),f=g?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,_){return _===$r?d.mapping=Ii:_===Xr&&(d.mapping=Xi),d}function l(d){let _=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&_++;return _===g}function c(d){let _=d.target;_.removeEventListener("dispose",c);let g=e.get(_);g!==void 0&&(e.delete(_),g.dispose())}function u(d){let _=d.target;_.removeEventListener("dispose",u);let g=t.get(_);g!==void 0&&(t.delete(_),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function R0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ri("WebGLRenderer: "+i+" extension not supported."),s}}}function P0(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let f in x)e.update(x[f],n.ARRAY_BUFFER)}function h(g){let x=g.index,f=g.attributes.position,p=0;if(f===void 0)return;let v=x!==null?x.count:f.count-1,M=f.count>=65535?Pr:Rr,E=new M(Math.ceil(v/3)*6,1),R=E.array;if(x!==null){let m=x.array;p=x.version;for(let y=0,T=0;y<v;y+=3){let S=m[y+0],b=m[y+1],I=m[y+2];R[T++]=S,R[T++]=b,R[T++]=b,R[T++]=I,R[T++]=I,R[T++]=S}}else{p=f.version;for(let m=0,y=0;m<v;m+=3){let T=m+0,S=m+1,b=m+2;R[y++]=T,R[y++]=S,R[y++]=S,R[y++]=b,R[y++]=b,R[y++]=T}}E.version=p;let w=r.get(g);w&&e.remove(w),r.set(g,E)}function d(g){let x=r.get(g);if(x){let f=g.index;f!==null&&x.version<f.version&&h(g)}else h(g);return r.get(g)}function _(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:_}}function I0(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function c(h,d,_){_!==0&&(n.drawElementsInstanced(i,d,r,h*a,_),t.update(d,i,_))}function u(h,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,_);let x=0;for(let f=0;f<_;f++)x+=d[f];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function L0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function D0(n,e,t){let i=new WeakMap,s=new Mt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let T=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;_===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let E=o.attributes.position.count*M,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let w=new Float32Array(E*R*4*h),m=new wr(w,E,R,h);m.type=Pn,m.needsUpdate=!0;let y=M*4;for(let S=0;S<h;S++){let b=f[S],I=p[S],P=v[S],F=E*R*4*S;for(let O=0;O<b.count;O++){let V=O*y;_===!0&&(s.fromBufferAttribute(b,O),w[F+V+0]=s.x,w[F+V+1]=s.y,w[F+V+2]=s.z,w[F+V+3]=0),g===!0&&(s.fromBufferAttribute(I,O),w[F+V+4]=s.x,w[F+V+5]=s.y,w[F+V+6]=s.z,w[F+V+7]=0),x===!0&&(s.fromBufferAttribute(P,O),w[F+V+8]=s.x,w[F+V+9]=s.y,w[F+V+10]=s.z,w[F+V+11]=P.itemSize===4?s.w:1)}}d={count:h,texture:m,size:new je(E,R)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let x=0;x<c.length;x++)_+=c[x];let g=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function N0(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let _=c.skeleton;r.get(_)!==u&&(_.update(),r.set(_,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var U0={[bc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[wc]:"CINEON_TONE_MAPPING",[Tc]:"ACES_FILMIC_TONE_MAPPING",[Ac]:"AGX_TONE_MAPPING",[Cc]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};function F0(n,e,t,i,s,r){let a=new Cn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new rn;u.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ht([0,2,0,0,2,0],2));let h=new oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ne(u,h),_=new Wr(-1,1,1,-1,0,1),g=null,x=null,f=!1,p,v=null,M=[],E=!1,R=performance.now();this.setSize=function(w,m){a.setSize(w,m),o!==null&&o.setSize(w,m),l!==null&&l.setSize(w,m);for(let y=0;y<M.length;y++){let T=M[y];T.setSize&&T.setSize(w,m)}},this.setEffects=function(w){M=w,E=M.length>0&&M[0].isRenderPass===!0;let m=a.width,y=a.height;M.length>0&&o===null&&(o=new Cn(m,y,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(m,y,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&M.some(S=>S.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Pi(m,y),r===!0&&(c.format=fi,c.type=gs)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let S=0;S<M.length;S++){let b=M[S];b.setSize&&b.setSize(m,y),T&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(w,m){if(f||w.toneMapping===di&&M.length===0)return!1;if(v=m,m!==null){let y=m.width,T=m.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return E===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=di,!0},this.hasRenderPass=function(){return E},this.end=function(w){w.toneMapping=p,f=!0;let m=performance.now(),y=(m-R)/1e3;R=m;let T=a,S=o;for(let b=0;b<M.length;b++){let I=M[b];I.enabled!==!1&&(I.render(w,S,T,y),I.needsSwap!==!1&&(T=S,S=S===o?l:o))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,h.defines={},st.getTransfer(g)===ft&&(h.defines.SRGB_TRANSFER="");let b=U0[x];b&&(h.defines[b]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=T.texture,w.setRenderTarget(v),w.render(d,_),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Od=new vn,Bd=new Pi(1,1),zd=new Or(1),kd=new wr,Gd=new io,Vd=new Fr,gd=[],_d=[],xd=new Float32Array(16),vd=new Float32Array(9),yd=new Float32Array(4);function sr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=gd[s];if(r===void 0&&(r=new Float32Array(s),gd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _l(n,e){let t=_d[e];t===void 0&&(t=new Int32Array(e),_d[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function O0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function B0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function k0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function G0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;yd.set(i),n.uniformMatrix2fv(this.addr,!1,yd),Yt(t,i)}}function V0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;vd.set(i),n.uniformMatrix3fv(this.addr,!1,vd),Yt(t,i)}}function H0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;xd.set(i),n.uniformMatrix4fv(this.addr,!1,xd),Yt(t,i)}}function W0(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function q0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function $0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function X0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function Y0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function J0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function Z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function j0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function xl(n){return n.version===0&&(n.compareFunction=zc,n.needsUpdate=!0),n}function K0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=xl(Bd):r=Od,t.setTexture2D(e||r,s)}function Q0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Gd,s)}function e_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=xl(zd):r=Vd,t.setTextureCube(e||r,s)}function t_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||kd,s)}function n_(n){switch(n){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return k0;case 35674:return G0;case 35675:return V0;case 35676:return H0;case 5124:case 35670:return W0;case 35667:case 35671:return q0;case 35668:case 35672:return $0;case 35669:case 35673:return X0;case 5125:return Y0;case 36294:return J0;case 36295:return Z0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}function i_(n,e){n.uniform1fv(this.addr,e)}function s_(n,e){let t=sr(e,this.size,2);n.uniform2fv(this.addr,t)}function r_(n,e){let t=sr(e,this.size,3);n.uniform3fv(this.addr,t)}function a_(n,e){let t=sr(e,this.size,4);n.uniform4fv(this.addr,t)}function o_(n,e){let t=sr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function l_(n,e){let t=sr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function c_(n,e){let t=sr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function u_(n,e){n.uniform1iv(this.addr,e)}function h_(n,e){n.uniform2iv(this.addr,e)}function d_(n,e){n.uniform3iv(this.addr,e)}function f_(n,e){n.uniform4iv(this.addr,e)}function p_(n,e){n.uniform1uiv(this.addr,e)}function m_(n,e){n.uniform2uiv(this.addr,e)}function g_(n,e){n.uniform3uiv(this.addr,e)}function __(n,e){n.uniform4uiv(this.addr,e)}function x_(n,e,t){let i=this.cache,s=e.length,r=_l(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=xl(Bd):a=Od;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function v_(n,e,t){let i=this.cache,s=e.length,r=_l(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Gd,r[a])}function y_(n,e,t){let i=this.cache,s=e.length,r=_l(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=xl(zd):a=Vd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function M_(n,e,t){let i=this.cache,s=e.length,r=_l(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||kd,r[a])}function b_(n){switch(n){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return u_;case 35667:case 35671:return h_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return M_}}var tu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=n_(t.type)}},nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b_(t.type)}},iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function Md(n,e){n.seq.push(e),n.map[e.id]=e}function S_(n,e,t){let i=n.name,s=i.length;for(Kc.lastIndex=0;;){let r=Kc.exec(i),a=Kc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Md(t,c===void 0?new tu(o,n,e):new nu(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new iu(o),Md(t,h)),t=h}}}var nr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);S_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function bd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var w_=37297,T_=0;function E_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Sd=new $e;function A_(n){st._getMatrix(Sd,st.workingColorSpace,n);let e=`mat3( ${Sd.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case br:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function wd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+E_(n.getShaderSource(e),o)}else return r}function C_(n,e){let t=A_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var R_={[bc]:"Linear",[Sc]:"Reinhard",[wc]:"Cineon",[Tc]:"ACESFilmic",[Ac]:"AgX",[Cc]:"Neutral",[Ec]:"Custom"};function P_(n,e){let t=R_[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dl=new H;function I_(){st.getLuminanceCoefficients(dl);let n=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function D_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function N_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function na(n){return n!==""}function Td(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ed(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(n){return n.replace(U_,F_)}function F_(n,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return su(t)}var O_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(n){return n.replace(O_,B_)}function B_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var z_={[ds]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function k_(n){return z_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G_={[Xi]:"ENVMAP_MODE_REFRACTION"};function V_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":G_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H_={[wo]:"ENVMAP_BLENDING_MULTIPLY",[$h]:"ENVMAP_BLENDING_MIX",[Xh]:"ENVMAP_BLENDING_ADD"};function W_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":H_[n.combine]||"ENVMAP_BLENDING_NONE"}function q_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=k_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=V_(t),h=W_(t),d=L_(t),_=D_(r),g=s.createProgram(),x,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(na).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(na).join(`
`),f.length>0&&(f+=`
`)):(x=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),f=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?Qe.tonemapping_pars_fragment:"",t.toneMapping!==di?P_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,C_("linearToOutputTexel",t.outputColorSpace),I_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),a=su(a),a=Td(a,t),a=Ed(a,t),o=su(o),o=Td(o,t),o=Ed(o,t),a=Ad(a),o=Ad(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=p+x+a,M=p+f+o,E=bd(s,s.VERTEX_SHADER,v),R=bd(s,s.FRAGMENT_SHADER,M);s.attachShader(g,E),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(S){if(n.debug.checkShaderErrors){let b=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(E)||"",P=s.getShaderInfoLog(R)||"",F=b.trim(),O=I.trim(),V=P.trim(),z=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,E,R);else{let $=wd(s,E,"vertex"),ie=wd(s,R,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+F+`
`+$+`
`+ie)}else F!==""?Ve("WebGLProgram: Program Info Log:",F):(O===""||V==="")&&(Y=!1);Y&&(S.diagnostics={runnable:z,programLog:F,vertexShader:{log:O,prefix:x},fragmentShader:{log:V,prefix:f}})}s.deleteShader(E),s.deleteShader(R),m=new nr(s,g),y=N_(s,g)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,w_)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=R,this}var $_=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new au(e),t.set(e,i)),i}},au=class{constructor(e){this.id=$_++,this.code=e,this.usedTimes=0}};function X_(n){return n===Yi||n===Kr||n===Qr}function Y_(n,e,t,i,s,r){let a=new Tr,o=new ru,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,y,T,S,b,I){let P=S.fog,F=b.geometry,O=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?S.environment:null,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=e.get(m.envMap||O,V),Y=d[m.type],$=i.precision;m.precision!==null&&($=i.getMaxPrecision(m.precision),$!==m.precision&&Ve("WebGLProgram.getParameters:",m.precision,"not supported, using",$,"instead."));let ie=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,be=ie!==void 0?ie.length:0,Te=0;F.morphAttributes.position!==void 0&&(Te=1),F.morphAttributes.normal!==void 0&&(Te=2),F.morphAttributes.color!==void 0&&(Te=3);let qe,te,ye,Ae;if(Y){let xe=mi[Y];qe=xe.vertexShader,te=xe.fragmentShader}else{qe=m.vertexShader,te=m.fragmentShader;let xe=o.getVertexShaderStage(m),Ke=o.getFragmentShaderStage(m);o.update(m,xe,Ke),ye=xe.id,Ae=Ke.id}let Fe=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Ye=b.isInstancedMesh===!0,kt=b.isBatchedMesh===!0,Be=!!m.map,gt=!!m.matcap,Tt=!!z,nt=Tt&&z.isPMREMTexture===!0,tn=!!m.aoMap,Ut=!!m.lightMap,Ln=!!m.bumpMap&&m.wireframe===!1,Et=!!m.normalMap,kn=!!m.displacementMap,nn=!!m.emissiveMap,Tn=!!m.metalnessMap,Dn=!!m.roughnessMap,Nn=m.anisotropy>0,G=m.clearcoat>0,Un=m.diffuseRoughness>0,At=m.dispersion>0,Ct=m.retroreflectivity>0,he=m.iridescence>0,qt=m.sheen>0,ze=m.transmission>0,Xe=Nn&&!!m.anisotropyMap,D=G&&!!m.clearcoatMap,A=G&&!!m.clearcoatNormalMap,W=G&&!!m.clearcoatRoughnessMap,re=Un&&!!m.diffuseRoughnessMap,ne=he&&!!m.iridescenceMap,ce=he&&!!m.iridescenceThicknessMap,de=qt&&!!m.sheenColorMap,K=qt&&!!m.sheenRoughnessMap,Q=!!m.specularMap,ue=!!m.specularColorMap,Ee=!!m.specularIntensityMap,B=ze&&!!m.transmissionMap,Z=ze&&!!m.thicknessMap,ae=!!m.gradientMap,le=!!m.alphaMap,me=m.alphaTest>0,_e=!!m.alphaHash,ke=!!m.extensions,oe=di;m.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Ze=nt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Le={shaderID:Y,shaderType:m.type,shaderName:m.name,vertexShader:qe,fragmentShader:te,defines:m.defines,customVertexShaderID:ye,customFragmentShaderID:Ae,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:$,batching:kt,batchingColor:kt&&b._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&b.instanceColor!==null,instancingMorph:Ye&&b.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Be,matcap:gt,envMap:Tt,envMapMode:Tt&&z.mapping,envMapPMREM:nt,envMapMaxLod:nt?Ze.length-1:null,envMapSize:nt?Ze[0].width:null,aoMap:tn,lightMap:Ut,bumpMap:Ln,normalMap:Et,displacementMap:kn,emissiveMap:nn,normalMapObjectSpace:Et&&m.normalMapType===Zh,normalMapTangentSpace:Et&&m.normalMapType===cl,packedNormalMap:Et&&m.normalMapType===cl&&X_(m.normalMap.format),metalnessMap:Tn,roughnessMap:Dn,anisotropy:Nn,anisotropyMap:Xe,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:W,diffuseRoughness:Un,diffuseRoughnessMap:re,dispersion:At,retroreflection:Ct,iridescence:he,iridescenceMap:ne,iridescenceThicknessMap:ce,sheen:qt,sheenColorMap:de,sheenRoughnessMap:K,specularMap:Q,specularColorMap:ue,specularIntensityMap:Ee,transmission:ze,transmissionMap:B,thicknessMap:Z,gradientMap:ae,opaque:m.transparent===!1&&m.blending===er&&m.alphaToCoverage===!1,alphaMap:le,alphaTest:me,alphaHash:_e,combine:m.combine,mapUv:Be&&_(m.map.channel),aoMapUv:tn&&_(m.aoMap.channel),lightMapUv:Ut&&_(m.lightMap.channel),bumpMapUv:Ln&&_(m.bumpMap.channel),normalMapUv:Et&&_(m.normalMap.channel),displacementMapUv:kn&&_(m.displacementMap.channel),emissiveMapUv:nn&&_(m.emissiveMap.channel),metalnessMapUv:Tn&&_(m.metalnessMap.channel),roughnessMapUv:Dn&&_(m.roughnessMap.channel),anisotropyMapUv:Xe&&_(m.anisotropyMap.channel),clearcoatMapUv:D&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&_(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&_(m.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:de&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:K&&_(m.sheenRoughnessMap.channel),specularMapUv:Q&&_(m.specularMap.channel),specularColorMapUv:ue&&_(m.specularColorMap.channel),specularIntensityMapUv:Ee&&_(m.specularIntensityMap.channel),transmissionMapUv:B&&_(m.transmissionMap.channel),thicknessMapUv:Z&&_(m.thicknessMap.channel),alphaMapUv:le&&_(m.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Et||Nn),vertexNormals:!!F.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!F.attributes.uv&&(Be||le),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||F.attributes.normal===void 0&&Et===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Te,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Be&&m.map.isVideoTexture===!0&&st.getTransfer(m.map.colorSpace)===ft,decodeVideoTextureEmissive:nn&&m.emissiveMap.isVideoTexture===!0&&st.getTransfer(m.emissiveMap.colorSpace)===ft,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ln,flipSided:m.side===on,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ke&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&m.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function x(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let T in m.defines)y.push(T),y.push(m.defines[T]);return m.isRawShaderMaterial===!1&&(f(y,m),p(y,m)),y.push(m.customProgramCacheKey),y.join()}function f(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function p(m,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function v(m){let y=d[m.type],T;if(y){let S=mi[y];T=cd.clone(S.uniforms)}else T=m.uniforms;return T}function M(m,y){let T=u.get(y);return T!==void 0?++T.usedTimes:(T=new q_(n,y,m,s),c.push(T),u.set(y,T)),T}function E(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function R(m){o.remove(m)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:w}}function J_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Z_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Rd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let _=0;return d.isInstancedMesh&&(_+=2),d.isSkinnedMesh&&(_+=1),_}function o(d,_,g,x,f,p){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:_,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:f,group:p},n[e]=v):(v.id=d.id,v.object=d,v.geometry=_,v.material=g,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=f,v.group=p),e++,v}function l(d,_,g,x,f,p,v){v.reversedDepth===!0&&(f=-f);let M=o(d,_,g,x,f,p);g.transmission>0?i.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(d,_,g,x,f,p){let v=o(d,_,g,x,f,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,_){t.length>1&&t.sort(d||Z_),i.length>1&&i.sort(_||Rd),s.length>1&&s.sort(_||Rd)}function h(){for(let d=e,_=n.length;d<_;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function j_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Pd,n.set(i,[a])):s>=r.length?(a=new Pd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function K_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Je};break;case"SpotLight":t={position:new H,direction:new H,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function Q_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ex=0;function tx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function nx(n){let e=new K_,t=Q_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new pt,a=new pt;function o(c){let u=0,h=0,d=0,_=0,g=0,x=0,f=0,p=0,v=0,M=0,E=0,R=0,w=0,m=0,y=0,T=0;c.sort(tx);for(let b=0,I=c.length;b<I;b++){let P=c[b],F=P.color,O=P.intensity,V=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Yi?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=F.r*O,h+=F.g*O,d+=F.b*O;else if(P.isSunLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,ie=t.get(P);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=ie,i.sunShadowMap[g]=z;let be=$.getViewportCount();for(let Te=0;Te<be;Te++)i.sunShadowMatrix[x+Te]=$.getMatrix(Te),i.sunShadowCascade[x+Te]=$._cascadeData[Te];x+=be,g++}i.sun[_]=Y,_++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,ie=t.get(P);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,i.directionalShadow[f]=ie,i.directionalShadowMap[f]=z,i.directionalShadowMatrix[f]=P.shadow.matrix,R++}i.directional[f]=Y,f++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(F).multiplyScalar(O),Y.distance=V,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[v]=Y;let $=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,$.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[v]=$.matrix,P.castShadow){let ie=t.get(P);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,i.spotShadow[v]=ie,i.spotShadowMap[v]=z,m++}v++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(F).multiplyScalar(O),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=Y,M++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let $=P.shadow,ie=t.get(P);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,ie.shadowCameraNear=$.camera.near,ie.shadowCameraFar=$.camera.far,i.pointShadow[p]=ie,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=P.shadow.matrix,w++}i.point[p]=Y,p++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(O),Y.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[E]=Y,E++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let S=i.hash;(S.sunLength!==_||S.directionalLength!==f||S.pointLength!==p||S.spotLength!==v||S.rectAreaLength!==M||S.hemiLength!==E||S.numSunShadows!==g||S.numDirectionalShadows!==R||S.numPointShadows!==w||S.numSpotShadows!==m||S.numSpotMaps!==y)&&(i.sun.length=_,i.directional.length=f,i.spot.length=v,i.rectArea.length=M,i.point.length=p,i.hemi.length=E,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,S.sunLength=_,S.directionalLength=f,S.pointLength=p,S.spotLength=v,S.rectAreaLength=M,S.hemiLength=E,S.numSunShadows=g,S.numDirectionalShadows=R,S.numPointShadows=w,S.numSpotShadows=m,S.numSpotMaps=y,i.version=ex++)}function l(c,u){let h=0,d=0,_=0,g=0,x=0,f=0,p=u.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let E=c[v];if(E.isSunLight){let R=i.sun[h];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(p),h++}else if(E.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),d++}else if(E.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(E.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let R=i.point[_];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(p),_++}else if(E.isHemisphereLight){let R=i.hemi[f];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:i}}function Id(n){let e=new nx(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ix(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Id(n),e.set(s,[o])):r>=a.length?(o=new Id(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ax=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],ox=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Ld=new pt,ta=new H,Qc=new H;function lx(n,e,t){let i=new Vi,s=new je,r=new je,a=new Mt,o=new lo,l=new co,c={},u=t.maxTextureSize,h={[$i]:on,[on]:$i,[ln]:ln},d=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:sx,fragmentShader:rx}),_=d.clone();_.defines.HORIZONTAL_PASS=1;let g=new rn;g.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ne(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let p=this.type;this.render=function(w,m,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Ah&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);let T=n.getRenderTarget(),S=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),I=n.state;I.setBlending(fs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=p!==this.type;P&&m.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=w.length;F<O;F++){let V=w[F],z=V.shadow;if(z===void 0){Ve("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Y=z.getFrameExtents();s.multiply(Y),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=$,z.map===null||P===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Qs){if(V.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Cn(s.x,s.y,{format:Yi,type:Kn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new Pi(s.x,s.y,Pn),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=ai,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Lt,z.map.depthTexture.magFilter=Lt}else V.isPointLight?(z.map=new ia(s.x),z.map.depthTexture=new Or(s.x,jn)):(z.map=new Cn(s.x,s.y),z.map.depthTexture=new Pi(s.x,s.y,jn)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=ai,this.type===ds?(z.map.depthTexture.compareFunction=$?Bc:Oc,z.map.depthTexture.minFilter=xn,z.map.depthTexture.magFilter=xn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Lt,z.map.depthTexture.magFilter=Lt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let ie=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,y);let be=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let Te=0;Te<ie;Te++){let qe=z.getCamera(Te);if(V.isPointLight){let te=z.camera,ye=z.matrix,Ae=V.distance||te.far;Ae!==te.far&&(te.far=Ae,te.updateProjectionMatrix()),ta.setFromMatrixPosition(V.matrixWorld),te.position.copy(ta),Qc.copy(te.position),Qc.add(ax[Te]),te.up.copy(ox[Te]),te.lookAt(Qc),te.updateMatrixWorld(),ye.makeTranslation(-ta.x,-ta.y,-ta.z),Ld.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ld,te.coordinateSystem,te.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Te),n.clear();else{Te===0&&(n.setRenderTarget(z.map),n.clear());let te=z.getViewport(Te);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),I.viewport(a)}i=z.getFrustum(Te),E(m,y,qe,V,be,this.type)}z.isPointLightShadow!==!0&&this.type===Qs&&v(z,y),z.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(T,S,b)};function v(w,m){let y=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,_.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,_.needsUpdate=!0),w.mapPass===null?w.mapPass=new Cn(s.x,s.y,{format:Yi,type:Kn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(m,null,y,d,x,null),_.uniforms.shadow_pass.value=w.mapPass.texture,_.uniforms.resolution.value.set(w.map.width,w.map.height),_.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(m,null,y,_,x,null)}function M(w,m,y,T){let S=null,b=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)S=b;else if(S=y.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let I=S.uuid,P=m.uuid,F=c[I];F===void 0&&(F={},c[I]=F);let O=F[P];O===void 0&&(O=S.clone(),F[P]=O,m.addEventListener("dispose",R)),S=O}if(S.visible=m.visible,S.wireframe=m.wireframe,T===Qs?S.side=m.shadowSide!==null?m.shadowSide:m.side:S.side=m.shadowSide!==null?m.shadowSide:h[m.side],S.alphaMap=m.alphaMap,S.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,S.map=m.map,S.clipShadows=m.clipShadows,S.clippingPlanes=m.clippingPlanes,S.clipIntersection=m.clipIntersection,S.displacementMap=m.displacementMap,S.displacementScale=m.displacementScale,S.displacementBias=m.displacementBias,S.wireframeLinewidth=m.wireframeLinewidth,S.linewidth=m.linewidth,y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=n.properties.get(S);I.light=y}return S}function E(w,m,y,T,S,b){if(w.visible===!1)return;if(w.layers.test(S)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Qs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let F=e.update(w),O=w.material;if(Array.isArray(O)){let V=F.groups;for(let z=0,Y=V.length;z<Y;z++){let $=V[z],ie=O[$.materialIndex];if(ie&&ie.visible){let be=M(w,ie,T,b);w.onBeforeShadow(n,w,m,y,F,be,$),n.renderBufferDirect(y,null,F,be,w,$),w.onAfterShadow(n,w,m,y,F,be,$)}}}else if(O.visible){let V=M(w,O,T,b);w.onBeforeShadow(n,w,m,y,F,V,null),n.renderBufferDirect(y,null,F,V,w,null),w.onAfterShadow(n,w,m,y,F,V,null)}}let P=w.children;for(let F=0,O=P.length;F<O;F++)E(P[F],m,y,T,S,b)}function R(w){w.target.removeEventListener("dispose",R);for(let y in c){let T=c[y],S=w.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}function cx(n,e){function t(){let B=!1,Z=new Mt,ae=null,le=new Mt(0,0,0,0);return{setMask:function(me){ae!==me&&!B&&(n.colorMask(me,me,me,me),ae=me)},setLocked:function(me){B=me},setClear:function(me,_e,ke,oe,Ze){Ze===!0&&(me*=oe,_e*=oe,ke*=oe),Z.set(me,_e,ke,oe),le.equals(Z)===!1&&(n.clearColor(me,_e,ke,oe),le.copy(Z))},reset:function(){B=!1,ae=null,le.set(-1,0,0,0)}}}function i(){let B=!1,Z=!1,ae=null,le=null,me=null;return{setReversed:function(_e){if(Z!==_e){let ke=e.get("EXT_clip_control");_e?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Z=_e;let oe=me;me=null,this.setClear(oe)}},getReversed:function(){return Z},setTest:function(_e){_e?Me(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(_e){ae!==_e&&!B&&(n.depthMask(_e),ae=_e)},setFunc:function(_e){if(Z&&(_e=od[_e]),le!==_e){switch(_e){case qa:n.depthFunc(n.NEVER);break;case $a:n.depthFunc(n.ALWAYS);break;case Xa:n.depthFunc(n.LESS);break;case qs:n.depthFunc(n.LEQUAL);break;case Ya:n.depthFunc(n.EQUAL);break;case Ja:n.depthFunc(n.GEQUAL);break;case Za:n.depthFunc(n.GREATER);break;case ja:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=_e}},setLocked:function(_e){B=_e},setClear:function(_e){me!==_e&&(me=_e,Z&&(_e=1-_e),n.clearDepth(_e))},reset:function(){B=!1,ae=null,le=null,me=null,Z=!1}}}function s(){let B=!1,Z=null,ae=null,le=null,me=null,_e=null,ke=null,oe=null,Ze=null;return{setTest:function(Le){B||(Le?Me(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(Le){Z!==Le&&!B&&(n.stencilMask(Le),Z=Le)},setFunc:function(Le,xe,Ke){(ae!==Le||le!==xe||me!==Ke)&&(n.stencilFunc(Le,xe,Ke),ae=Le,le=xe,me=Ke)},setOp:function(Le,xe,Ke){(_e!==Le||ke!==xe||oe!==Ke)&&(n.stencilOp(Le,xe,Ke),_e=Le,ke=xe,oe=Ke)},setLocked:function(Le){B=Le},setClear:function(Le){Ze!==Le&&(n.clearStencil(Le),Ze=Le)},reset:function(){B=!1,Z=null,ae=null,le=null,me=null,_e=null,ke=null,oe=null,Ze=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},_=new WeakMap,g=[],x=null,f=!1,p=null,v=null,M=null,E=null,R=null,w=null,m=null,y=new Je(0,0,0),T=0,S=!1,b=null,I=null,P=null,F=null,O=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec($)[1]),z=Y>=1):$.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=Y>=2);let ie=null,be={},Te=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),te=new Mt().fromArray(Te),ye=new Mt().fromArray(qe);function Ae(B,Z,ae,le){let me=new Uint8Array(4),_e=n.createTexture();n.bindTexture(B,_e),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<ae;ke++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(Z+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return _e}let Fe={};Fe[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(n.DEPTH_TEST),a.setFunc(qs),Et(!1),kn(gc),Me(n.CULL_FACE),Ut(fs);function Me(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function Ye(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function kt(B,Z){return B===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===Z&&d[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),d[n.DRAW_FRAMEBUFFER]=Z,d[n.READ_FRAMEBUFFER]=Z,!0):d[B]===Z?!1:(n.bindFramebuffer(B,Z),d[B]=Z,!0)}function Be(B){return B===n.FRAMEBUFFER&&(B=n.DRAW_FRAMEBUFFER),d[B]||null}function gt(B,Z){let ae=g,le=!1;if(B){ae=_.get(Z),ae===void 0&&(ae=[],_.set(Z,ae));let me=B.textures;if(ae.length!==me.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,ke=me.length;_e<ke;_e++)ae[_e]=n.COLOR_ATTACHMENT0+_e;ae.length=me.length,le=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,le=!0);le&&n.drawBuffers(ae)}function Tt(B){return x!==B?(n.useProgram(B),x=B,!0):!1}let nt={[ps]:n.FUNC_ADD,[Rh]:n.FUNC_SUBTRACT,[Ph]:n.FUNC_REVERSE_SUBTRACT};nt[Ih]=n.MIN,nt[Lh]=n.MAX;let tn={[Dh]:n.ZERO,[Nh]:n.ONE,[Uh]:n.SRC_COLOR,[yc]:n.SRC_ALPHA,[Gh]:n.SRC_ALPHA_SATURATE,[zh]:n.DST_COLOR,[Oh]:n.DST_ALPHA,[Fh]:n.ONE_MINUS_SRC_COLOR,[Mc]:n.ONE_MINUS_SRC_ALPHA,[kh]:n.ONE_MINUS_DST_COLOR,[Bh]:n.ONE_MINUS_DST_ALPHA,[Vh]:n.CONSTANT_COLOR,[Hh]:n.ONE_MINUS_CONSTANT_COLOR,[Wh]:n.CONSTANT_ALPHA,[qh]:n.ONE_MINUS_CONSTANT_ALPHA};function Ut(B,Z,ae,le,me,_e,ke,oe,Ze,Le){if(B===fs){f===!0&&(Ye(n.BLEND),f=!1);return}if(f===!1&&(Me(n.BLEND),f=!0),B!==Ch){if(B!==p||Le!==S){if((v!==ps||R!==ps)&&(n.blendEquation(n.FUNC_ADD),v=ps,R=ps),Le)switch(B){case er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFunc(n.ONE,n.ONE);break;case xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ge("WebGLState: Invalid blending: ",B);break}else switch(B){case er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xc:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",B);break}M=null,E=null,w=null,m=null,y.set(0,0,0),T=0,p=B,S=Le}return}me=me||Z,_e=_e||ae,ke=ke||le,(Z!==v||me!==R)&&(n.blendEquationSeparate(nt[Z],nt[me]),v=Z,R=me),(ae!==M||le!==E||_e!==w||ke!==m)&&(n.blendFuncSeparate(tn[ae],tn[le],tn[_e],tn[ke]),M=ae,E=le,w=_e,m=ke),(oe.equals(y)===!1||Ze!==T)&&(n.blendColor(oe.r,oe.g,oe.b,Ze),y.copy(oe),T=Ze),p=B,S=!1}function Ln(B,Z){B.side===ln?Ye(n.CULL_FACE):Me(n.CULL_FACE);let ae=B.side===on;Z&&(ae=!ae),Et(ae),B.blending===er&&B.transparent===!1?Ut(fs):Ut(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let le=B.stencilWrite;o.setTest(le),le&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Tn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(B){b!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),b=B)}function kn(B){B!==Th?(Me(n.CULL_FACE),B!==I&&(B===gc?n.cullFace(n.BACK):B===Eh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),I=B}function nn(B){B!==P&&(z&&n.lineWidth(B),P=B)}function Tn(B,Z,ae){B?(Me(n.POLYGON_OFFSET_FILL),(F!==Z||O!==ae)&&(F=Z,O=ae,a.getReversed()&&(Z=-Z,ae=-ae),n.polygonOffset(Z,ae))):Ye(n.POLYGON_OFFSET_FILL)}function Dn(B){B?Me(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function Nn(B){B===void 0&&(B=n.TEXTURE0+V-1),ie!==B&&(n.activeTexture(B),ie=B)}function G(B,Z,ae){ae===void 0&&(ie===null?ae=n.TEXTURE0+V-1:ae=ie);let le=be[ae];le===void 0&&(le={type:void 0,texture:void 0},be[ae]=le),(le.type!==B||le.texture!==Z)&&(ie!==ae&&(n.activeTexture(ae),ie=ae),n.bindTexture(B,Z||Fe[B]),le.type=B,le.texture=Z)}function Un(){let B=be[ie];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function At(){try{n.compressedTexImage2D(...arguments)}catch(B){Ge("WebGLState:",B)}}function Ct(){try{n.compressedTexImage3D(...arguments)}catch(B){Ge("WebGLState:",B)}}function he(){try{n.texSubImage2D(...arguments)}catch(B){Ge("WebGLState:",B)}}function qt(){try{n.texSubImage3D(...arguments)}catch(B){Ge("WebGLState:",B)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(B){Ge("WebGLState:",B)}}function Xe(){try{n.compressedTexSubImage3D(...arguments)}catch(B){Ge("WebGLState:",B)}}function D(){try{n.texStorage2D(...arguments)}catch(B){Ge("WebGLState:",B)}}function A(){try{n.texStorage3D(...arguments)}catch(B){Ge("WebGLState:",B)}}function W(){try{n.texImage2D(...arguments)}catch(B){Ge("WebGLState:",B)}}function re(){try{n.texImage3D(...arguments)}catch(B){Ge("WebGLState:",B)}}function ne(B){return h[B]!==void 0?h[B]:n.getParameter(B)}function ce(B,Z){h[B]!==Z&&(n.pixelStorei(B,Z),h[B]=Z)}function de(B){te.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),te.copy(B))}function K(B){ye.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),ye.copy(B))}function Q(B,Z){let ae=c.get(Z);ae===void 0&&(ae=new WeakMap,c.set(Z,ae));let le=ae.get(B);le===void 0&&(le=n.getUniformBlockIndex(Z,B.name),n.uniformBlockBinding(Z,le,le),ae.set(B,le))}function ue(B,Z,ae){let me=c.get(Z).get(B);l[me]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,me,ae),l[me]=ae)}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},ie=null,be={},d={},l={},_=new WeakMap,g=[],x=null,f=!1,p=null,v=null,M=null,E=null,R=null,w=null,m=null,y=new Je(0,0,0),T=0,S=!1,b=null,I=null,P=null,F=null,O=null,te.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Ye,bindFramebuffer:kt,getBoundFramebuffer:Be,drawBuffers:gt,useProgram:Tt,setBlending:Ut,setMaterial:Ln,setFlipSided:Et,setCullFace:kn,setLineWidth:nn,setPolygonOffset:Tn,setScissorTest:Dn,activeTexture:Nn,bindTexture:G,unbindTexture:Un,compressedTexImage2D:At,compressedTexImage3D:Ct,texImage2D:W,texImage3D:re,pixelStorei:ce,getParameter:ne,updateUBOMapping:Q,uniformBlockBinding:ue,texStorage2D:D,texStorage3D:A,texSubImage2D:he,texSubImage3D:qt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Xe,scissor:de,viewport:K,reset:Ee}}function ux(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,u=new WeakMap,h=new Set,d,_=new WeakMap,g=new Set,x=new FinalizationRegistry(D=>g.delete(D)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,A){return f?new OffscreenCanvas(D,A):Sr("canvas")}function v(D,A,W){let re=1,ne=Xe(D);if((ne.width>W||ne.height>W)&&(re=W/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ce=Math.floor(re*ne.width),de=Math.floor(re*ne.height);d===void 0&&(d=p(ce,de));let K=A?p(ce,de):d;return K.width=ce,K.height=de,K.getContext("2d").drawImage(D,0,0,ce,de),Ve("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ce+"x"+de+")."),K}else return"data"in D&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),D;return D}function M(D){return D.type===Pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function E(D){n.generateMipmap(D)}function R(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(D,A,W,re,ne,ce=!1){if(D!==null){if(n[D]!==void 0)return n[D];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let de;re&&(de=e.get("EXT_texture_norm16"),de||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=A;if(A===n.RED&&(W===n.FLOAT&&(K=n.R32F),W===n.HALF_FLOAT&&(K=n.R16F),W===n.UNSIGNED_BYTE&&(K=n.R8),W===n.UNSIGNED_SHORT&&de&&(K=de.R16_EXT),W===n.SHORT&&de&&(K=de.R16_SNORM_EXT)),A===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.R8UI),W===n.UNSIGNED_SHORT&&(K=n.R16UI),W===n.UNSIGNED_INT&&(K=n.R32UI),W===n.BYTE&&(K=n.R8I),W===n.SHORT&&(K=n.R16I),W===n.INT&&(K=n.R32I)),A===n.RG&&(W===n.FLOAT&&(K=n.RG32F),W===n.HALF_FLOAT&&(K=n.RG16F),W===n.UNSIGNED_BYTE&&(K=n.RG8),W===n.UNSIGNED_SHORT&&de&&(K=de.RG16_EXT),W===n.SHORT&&de&&(K=de.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RG8UI),W===n.UNSIGNED_SHORT&&(K=n.RG16UI),W===n.UNSIGNED_INT&&(K=n.RG32UI),W===n.BYTE&&(K=n.RG8I),W===n.SHORT&&(K=n.RG16I),W===n.INT&&(K=n.RG32I)),A===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGB8UI),W===n.UNSIGNED_SHORT&&(K=n.RGB16UI),W===n.UNSIGNED_INT&&(K=n.RGB32UI),W===n.BYTE&&(K=n.RGB8I),W===n.SHORT&&(K=n.RGB16I),W===n.INT&&(K=n.RGB32I)),A===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),W===n.UNSIGNED_INT&&(K=n.RGBA32UI),W===n.BYTE&&(K=n.RGBA8I),W===n.SHORT&&(K=n.RGBA16I),W===n.INT&&(K=n.RGBA32I)),A===n.RGB&&(W===n.UNSIGNED_SHORT&&de&&(K=de.RGB16_EXT),W===n.SHORT&&de&&(K=de.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),A===n.RGBA){let Q=ce?br:st.getTransfer(ne);W===n.FLOAT&&(K=n.RGBA32F),W===n.HALF_FLOAT&&(K=n.RGBA16F),W===n.UNSIGNED_BYTE&&(K=Q===ft?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&de&&(K=de.RGBA16_EXT),W===n.SHORT&&de&&(K=de.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function m(D,A){let W;return D?A===null||A===jn||A===gs?W=n.DEPTH24_STENCIL8:A===Pn?W=n.DEPTH32F_STENCIL8:A===tr&&(W=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===jn||A===gs?W=n.DEPTH_COMPONENT24:A===Pn?W=n.DEPTH_COMPONENT32F:A===tr&&(W=n.DEPTH_COMPONENT16),W}function y(D,A){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Lt&&D.minFilter!==xn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function T(D){let A=new WeakRef(D);i.get(D).__ref=A,g.add(A),x.register(D,A,A)}function S(D){let A=i.get(D).__ref;A!==void 0&&(g.delete(A),x.unregister(A))}function b(D){P(D.target)}function I(D){F(D.target)}function P(D){D.removeEventListener("dispose",b),S(D),V(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&h.delete(D)}function F(D){D.removeEventListener("dispose",I),S(D),Y(D)}function O(){for(let D of g){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?F(A):P(A))}g.clear(),h.clear()}function V(D){let A=i.get(D);if(A.__webglInit===void 0)return;let W=D.source,re=_.get(W);if(re){let ne=re[A.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&z(D),Object.keys(re).length===0&&_.delete(W)}i.remove(D)}function z(D){let A=i.get(D);n.deleteTexture(A.__webglTexture);let W=D.source,re=_.get(W);delete re[A.__cacheKey],a.memory.textures--}function Y(D){let A=i.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let W=D.depthTexture;if(W&&W.renderTarget===D&&P(W),D.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(A.__webglFramebuffer[ne]))for(let ce=0;ce<A.__webglFramebuffer[ne].length;ce++)n.deleteFramebuffer(A.__webglFramebuffer[ne][ce]);else n.deleteFramebuffer(A.__webglFramebuffer[ne]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ne])}else{if(Array.isArray(A.__webglFramebuffer))for(let ne=0;ne<A.__webglFramebuffer.length;ne++)n.deleteFramebuffer(A.__webglFramebuffer[ne]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ne=0;ne<A.__webglColorRenderbuffer.length;ne++)A.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ne]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let re=D.textures;for(let ne=0,ce=re.length;ne<ce;ne++){let de=i.get(re[ne]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(re[ne])}i.remove(D)}let $=0;function ie(){$=0}function be(){return $}function Te(D){$=D}function qe(){let D=$;return D>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,D}function te(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function ye(D,A){let W=i.get(D);if(D.isVideoTexture&&qt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){let re=D.image;if(re===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(W,D,A);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+A)}function Ae(D,A){let W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){Ut(W,D,A);return}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+A)}function Fe(D,A){let W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){Ut(W,D,A);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+A)}function Me(D,A){let W=i.get(D);if(D.version>0&&W.__version!==D.version){Ln(W,D,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+A)}let Ye={[$s]:n.REPEAT,[si]:n.CLAMP_TO_EDGE,[Ka]:n.MIRRORED_REPEAT},kt={[Lt]:n.NEAREST,[To]:n.NEAREST_MIPMAP_NEAREST,[Pc]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[Yh]:n.LINEAR_MIPMAP_NEAREST,[ms]:n.LINEAR_MIPMAP_LINEAR},Be={[Kh]:n.NEVER,[zc]:n.ALWAYS,[Qh]:n.LESS,[Oc]:n.LEQUAL,[ed]:n.EQUAL,[Bc]:n.GEQUAL,[td]:n.GREATER,[nd]:n.NOTEQUAL};function gt(D,A){let W=A.magFilter,re=A.minFilter;if(A.type===Pn&&A.format!==ai&&A.format!==fi&&e.has("OES_texture_float_linear")===!1&&((W!==Lt||re!==Lt&&re!==To)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Lt,re=re!==Lt&&re!==xn&&A.mipmaps.length>0?To:Lt),n.texParameteri(D,n.TEXTURE_WRAP_S,Ye[A.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Ye[A.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Ye[A.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,kt[W]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,kt[re]),A.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Be[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Lt||A.minFilter!==Pc&&A.minFilter!==ms||A.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Tt(D,A){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",b),T(A));let re=A.source,ne=_.get(re);ne===void 0&&(ne={},_.set(re,ne));let ce=te(A);if(ce!==D.__cacheKey){ne[ce]===void 0&&(ne[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ne[ce].usedTimes++;let de=ne[D.__cacheKey];de!==void 0&&(ne[D.__cacheKey].usedTimes--,de.usedTimes===0&&z(A)),D.__cacheKey=ce,D.__webglTexture=ne[ce].texture}return W}function nt(D,A,W){return Math.floor(Math.floor(D/W)/A)}function tn(D,A,W,re){let ce=D.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,W,re,A.data);else{ce.sort((Ee,B)=>Ee.start-B.start);let de=0;for(let Ee=1;Ee<ce.length;Ee++){let B=ce[de],Z=ce[Ee],ae=B.start+B.count,le=nt(Z.start,A.width,4),me=nt(B.start,A.width,4);Z.start<=ae+1&&le===me&&nt(Z.start+Z.count-1,A.width,4)===le?B.count=Math.max(B.count,Z.start+Z.count-B.start):(++de,ce[de]=Z)}ce.length=de+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Ee=0,B=ce.length;Ee<B;Ee++){let Z=ce[Ee],ae=Math.floor(Z.start/4),le=Math.ceil(Z.count/4),me=ae%A.width,_e=Math.floor(ae/A.width),ke=le,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(n.TEXTURE_2D,0,me,_e,ke,oe,W,re,A.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Ut(D,A,W){let re=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(re=n.TEXTURE_3D);let ne=Tt(D,A),ce=A.source;t.bindTexture(re,D.__webglTexture,n.TEXTURE0+W);let de=i.get(ce);if(ce.version!==de.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let oe=st.getPrimaries(st.workingColorSpace),Ze=A.colorSpace===Li?null:st.getPrimaries(A.colorSpace),Le=A.colorSpace===Li||oe===Ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=v(A.image,!1,s.maxTextureSize);Q=ze(A,Q);let ue=r.convert(A.format,A.colorSpace),Ee=r.convert(A.type),B=w(A.internalFormat,ue,Ee,A.normalized,A.colorSpace,A.isVideoTexture);gt(re,A);let Z,ae=A.mipmaps,le=A.isVideoTexture!==!0,me=de.__version===void 0||ne===!0,_e=ce.dataReady,ke=y(A,Q);if(A.isDepthTexture)B=m(A.format===fi,A.type),me&&(le?t.texStorage2D(n.TEXTURE_2D,1,B,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,B,Q.width,Q.height,0,ue,Ee,null));else if(A.isDataTexture)if(ae.length>0){le&&me&&t.texStorage2D(n.TEXTURE_2D,ke,B,ae[0].width,ae[0].height);for(let oe=0,Ze=ae.length;oe<Ze;oe++)Z=ae[oe],le?_e&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Z.width,Z.height,ue,Ee,Z.data):t.texImage2D(n.TEXTURE_2D,oe,B,Z.width,Z.height,0,ue,Ee,Z.data);A.generateMipmaps=!1}else le?(me&&t.texStorage2D(n.TEXTURE_2D,ke,B,Q.width,Q.height),_e&&tn(A,Q,ue,Ee)):t.texImage2D(n.TEXTURE_2D,0,B,Q.width,Q.height,0,ue,Ee,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){le&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,B,ae[0].width,ae[0].height,Q.depth);for(let oe=0,Ze=ae.length;oe<Ze;oe++)if(Z=ae[oe],A.format!==Qn)if(ue!==null)if(le){if(_e)if(A.layerUpdates.size>0){let Le=$c(Z.width,Z.height,A.format,A.type);for(let xe of A.layerUpdates){let Ke=Z.data.subarray(xe*Le/Z.data.BYTES_PER_ELEMENT,(xe+1)*Le/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,xe,Z.width,Z.height,1,ue,Ke)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,Q.depth,ue,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,B,Z.width,Z.height,Q.depth,0,Z.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,Q.depth,ue,Ee,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,B,Z.width,Z.height,Q.depth,0,ue,Ee,Z.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{le&&me&&t.texStorage2D(n.TEXTURE_2D,ke,B,ae[0].width,ae[0].height);for(let oe=0,Ze=ae.length;oe<Ze;oe++)Z=ae[oe],A.format!==Qn?ue!==null?le?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,Z.width,Z.height,ue,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,B,Z.width,Z.height,0,Z.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?_e&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Z.width,Z.height,ue,Ee,Z.data):t.texImage2D(n.TEXTURE_2D,oe,B,Z.width,Z.height,0,ue,Ee,Z.data)}else if(A.isDataArrayTexture)if(le){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,B,Q.width,Q.height,Q.depth),_e)if(A.layerUpdates.size>0){let oe=$c(Q.width,Q.height,A.format,A.type);for(let Ze of A.layerUpdates){let Le=Q.data.subarray(Ze*oe/Q.data.BYTES_PER_ELEMENT,(Ze+1)*oe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ze,Q.width,Q.height,1,ue,Ee,Le)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ue,Ee,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,B,Q.width,Q.height,Q.depth,0,ue,Ee,Q.data);else if(A.isData3DTexture)le?(me&&t.texStorage3D(n.TEXTURE_3D,ke,B,Q.width,Q.height,Q.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ue,Ee,Q.data)):t.texImage3D(n.TEXTURE_3D,0,B,Q.width,Q.height,Q.depth,0,ue,Ee,Q.data);else if(A.isFramebufferTexture){if(me)if(le)t.texStorage2D(n.TEXTURE_2D,ke,B,Q.width,Q.height);else{let oe=Q.width,Ze=Q.height;for(let Le=0;Le<ke;Le++)t.texImage2D(n.TEXTURE_2D,Le,B,oe,Ze,0,ue,Ee,null),oe>>=1,Ze>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let oe=n.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==oe){oe.appendChild(Q),h.add(A),oe.onpaint=Ke=>{let Gt=Ke.changedElements;for(let Gn of h)Gt.includes(Gn.image)&&(Gn.needsUpdate=!0)},oe.requestPaint();return}let Ze;try{Ze=oe.getElementImageDefaultSize(Q)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;oe.requestPaint();return}let Le=Math.ceil(Ze.width),xe=Math.ceil(Ze.height);if(Le===0||xe===0)return;(me||D.__width!==Le||D.__height!==xe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Le,xe,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=Le,D.__height=xe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Le,height:xe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(le&&me){let oe=Xe(ae[0]);t.texStorage2D(n.TEXTURE_2D,ke,B,oe.width,oe.height)}for(let oe=0,Ze=ae.length;oe<Ze;oe++)Z=ae[oe],le?_e&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue,Ee,Z):t.texImage2D(n.TEXTURE_2D,oe,B,ue,Ee,Z);A.generateMipmaps=!1}else if(le){if(me){let oe=Xe(Q);t.texStorage2D(n.TEXTURE_2D,ke,B,oe.width,oe.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Ee,Q)}else t.texImage2D(n.TEXTURE_2D,0,B,ue,Ee,Q);M(A)&&A.mipmapsAutoUpdate===!0&&E(re),de.__version=ce.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Ln(D,A,W){if(A.image.length!==6)return;let re=Tt(D,A),ne=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+W);let ce=i.get(ne);if(ne.version!==ce.__version||re===!0){t.activeTexture(n.TEXTURE0+W);let de=st.getPrimaries(st.workingColorSpace),K=A.colorSpace===Li?null:st.getPrimaries(A.colorSpace),Q=A.colorSpace===Li||de===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ue=A.isCompressedTexture||A.image[0].isCompressedTexture,Ee=A.image[0]&&A.image[0].isDataTexture,B=[];for(let xe=0;xe<6;xe++)!ue&&!Ee?B[xe]=v(A.image[xe],!0,s.maxCubemapSize):B[xe]=Ee?A.image[xe].image:A.image[xe],B[xe]=ze(A,B[xe]);let Z=B[0],ae=r.convert(A.format,A.colorSpace),le=r.convert(A.type),me=w(A.internalFormat,ae,le,A.normalized,A.colorSpace),_e=A.isVideoTexture!==!0,ke=ce.__version===void 0||re===!0,oe=ne.dataReady,Ze=y(A,Z);gt(n.TEXTURE_CUBE_MAP,A);let Le;if(A.isDepthTexture){if(me=m(A.format===fi,A.type),ke)if(_e)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,me,Z.width,Z.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,Z.width,Z.height,0,ae,le,null)}else if(ue){_e&&ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,me,Z.width,Z.height);for(let xe=0;xe<6;xe++){Le=B[xe].mipmaps;for(let Ke=0;Ke<Le.length;Ke++){let Gt=Le[Ke];A.format!==Qn?ae!==null?_e?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,0,0,Gt.width,Gt.height,ae,Gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,me,Gt.width,Gt.height,0,Gt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,0,0,Gt.width,Gt.height,ae,le,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,me,Gt.width,Gt.height,0,ae,le,Gt.data)}}}else{if(Le=A.mipmaps,_e&&ke){Le.length>0&&Ze++;let xe=Xe(B[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,me,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ee){_e?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,B[xe].width,B[xe].height,ae,le,B[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,B[xe].width,B[xe].height,0,ae,le,B[xe].data);for(let Ke=0;Ke<Le.length;Ke++){let Gn=Le[Ke].image[xe].image;_e?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,0,0,Gn.width,Gn.height,ae,le,Gn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,me,Gn.width,Gn.height,0,ae,le,Gn.data)}}else{_e?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ae,le,B[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,ae,le,B[xe]);for(let Ke=0;Ke<Le.length;Ke++){let Gt=Le[Ke];_e?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,0,0,ae,le,Gt.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,me,ae,le,Gt.image[xe])}}}M(A)&&A.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),ce.__version=ne.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Et(D,A,W,re,ne,ce){let de=r.convert(W.format,W.colorSpace),K=r.convert(W.type),Q=w(W.internalFormat,de,K,W.normalized,W.colorSpace),ue=i.get(A),Ee=i.get(W);if(Ee.__renderTarget=A,!ue.__hasExternalTextures){let B=Math.max(1,A.width>>ce),Z=Math.max(1,A.height>>ce);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,ce,Q,B,Z,A.depth,0,de,K,null):t.texImage2D(ne,ce,Q,B,Z,0,de,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),he(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ne,Ee.__webglTexture,0,Ct(A)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ne,Ee.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function kn(D,A,W){if(n.bindRenderbuffer(n.RENDERBUFFER,D),A.depthBuffer){let re=A.depthTexture,ne=re&&re.isDepthTexture?re.type:null,ce=m(A.stencilBuffer,ne),de=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;he(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(A),ce,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(A),ce,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ce,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,D)}else{let re=A.textures;for(let ne=0;ne<re.length;ne++){let ce=re[ne],de=r.convert(ce.format,ce.colorSpace),K=r.convert(ce.type),Q=w(ce.internalFormat,de,K,ce.normalized,ce.colorSpace);he(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(A),Q,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(A),Q,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Q,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nn(D,A,W){let re=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(A.depthTexture);ne.__renderTarget=A;let ce=re?A.depthTexture.image[0]:A.depthTexture.image;(!ne.__webglTexture||ce.width!==A.width||ce.height!==A.height)&&(ce.width=A.width,ce.height=A.height,A.depthTexture.needsUpdate=!0),re?Me(A.depthTexture,0):ye(A.depthTexture,0);let de=ne.__webglTexture,K=Ct(A),Q=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ue=A.depthTexture.format===fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===ai)he(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Q,de,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Q,de,0);else if(A.depthTexture.format===fi)he(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Q,de,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Q,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tn(D){let A=i.get(D),W=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let re=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),re){let ne=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),A.__depthDisposeCallback=ne}A.__boundDepthTexture=re}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)nn(A.__webglFramebuffer[re],D,re);else D.texture.mipmaps.length>0?nn(A.__webglFramebuffer[0],D,0):nn(A.__webglFramebuffer,D,0);else if(W){A.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[re]),A.__webglDepthbuffer[re]===void 0)A.__webglDepthbuffer[re]=n.createRenderbuffer(),kn(A.__webglDepthbuffer[re],D,!1);else{let ne=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=A.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,ce)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),kn(A.__webglDepthbuffer,D,!1);else{let ne=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Dn(D,A,W){let re=i.get(D);A!==void 0&&Et(re.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Tn(D)}function Nn(D){let A=D.texture,W=i.get(D),re=i.get(A);D.addEventListener("dispose",I),T(D);let ne=D.textures,ce=D.isWebGLCubeRenderTarget===!0,de=ne.length>1;if(de||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=A.version,a.memory.textures++),ce){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(A.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let Q=0;Q<A.mipmaps.length;Q++)W.__webglFramebuffer[K][Q]=n.createFramebuffer()}else W.__webglFramebuffer[K]=n.createFramebuffer()}else{if(A.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<A.mipmaps.length;K++)W.__webglFramebuffer[K]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(de)for(let K=0,Q=ne.length;K<Q;K++){let ue=i.get(ne[K]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&he(D)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<ne.length;K++){let Q=ne[K];W.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let ue=r.convert(Q.format,Q.colorSpace),Ee=r.convert(Q.type),B=w(Q.internalFormat,ue,Ee,Q.normalized,Q.colorSpace,D.isXRRenderTarget===!0),Z=Ct(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,B,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,W.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),kn(W.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),gt(n.TEXTURE_CUBE_MAP,A);for(let K=0;K<6;K++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)Et(W.__webglFramebuffer[K][Q],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else Et(W.__webglFramebuffer[K],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);M(A)?E(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(de){for(let K=0,Q=ne.length;K<Q;K++){let ue=ne[K],Ee=i.get(ue),B=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(B=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,Ee.__webglTexture),gt(B,ue),Et(W.__webglFramebuffer,D,ue,n.COLOR_ATTACHMENT0+K,B,0),M(ue)&&E(B)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,re.__webglTexture),gt(K,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)Et(W.__webglFramebuffer[Q],D,A,n.COLOR_ATTACHMENT0,K,Q);else Et(W.__webglFramebuffer,D,A,n.COLOR_ATTACHMENT0,K,0);M(A)?E(K):A.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Tn(D)}function G(D){let A=D.textures;for(let W=0,re=A.length;W<re;W++){let ne=A[W];if(M(ne)&&ne.mipmapsAutoUpdate===!0){let ce=R(D),de=i.get(ne).__webglTexture;t.bindTexture(ce,de),E(ce),t.unbindTexture()}}}let Un=[];function At(D){if(D.samples>0){if(he(D)===!1){let A=D.textures,W=D.width,re=D.height,ne=n.COLOR_BUFFER_BIT,ce=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(D),K=A.length>1;if(K)for(let ue=0;ue<A.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ue=0;ue<A.length;ue++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let Ee=i.get(A[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ee,0)}n.blitFramebuffer(0,0,W,re,0,0,W,re,ne,n.NEAREST),l===!0&&(Un.length=0,Un.push(n.COLOR_ATTACHMENT0+ue),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Un.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Un))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<A.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let Ee=i.get(A[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,Ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ct(D){return Math.min(s.maxSamples,D.samples)}function he(D){let A=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qt(D){let A=a.render.frame;u.get(D)!==A&&(u.set(D,A),D.update())}function ze(D,A){let W=D.colorSpace,re=D.format,ne=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==Mr&&W!==Li&&(st.getTransfer(W)===ft?(re!==Qn||ne!==Sn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",W)),A}function Xe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=ie,this.getTextureUnits=be,this.setTextureUnits=Te,this.setTexture2D=ye,this.setTexture2DArray=Ae,this.setTexture3D=Fe,this.setTextureCube=Me,this.rebindTextures=Dn,this.setupRenderTarget=Nn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Tn,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=he,this.dispose=O}function hx(n,e){function t(i,s=Li){let r,a=st.getTransfer(s);if(i===Sn)return n.UNSIGNED_BYTE;if(i===Ao)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Co)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ic)return n.BYTE;if(i===Lc)return n.SHORT;if(i===tr)return n.UNSIGNED_SHORT;if(i===Eo)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===Pn)return n.FLOAT;if(i===Kn)return n.HALF_FLOAT;if(i===Uc)return n.ALPHA;if(i===Fc)return n.RGB;if(i===Qn)return n.RGBA;if(i===ai)return n.DEPTH_COMPONENT;if(i===fi)return n.DEPTH_STENCIL;if(i===Ro)return n.RED;if(i===Po)return n.RED_INTEGER;if(i===Yi)return n.RG;if(i===Io)return n.RG_INTEGER;if(i===Lo)return n.RGBA_INTEGER;if(i===Yr||i===Jr||i===Zr||i===jr)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Do||i===No||i===Uo||i===Fo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Do)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oo||i===Bo||i===zo||i===ko||i===Go||i===Kr||i===Vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oo||i===Bo)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ko)return r.COMPRESSED_R11_EAC;if(i===Go)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Kr)return r.COMPRESSED_RG11_EAC;if(i===Vo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ho||i===Wo||i===qo||i===$o||i===Xo||i===Yo||i===Jo||i===Zo||i===jo||i===Ko||i===Qo||i===el||i===tl||i===nl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ho)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$o)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ko)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===el)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===il||i===sl||i===rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===il)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===al||i===ol||i===Qr||i===ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===al)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hi({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new Zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends oi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,_=null,g=null,x=typeof XRWebGLBinding<"u",f=new ou,p={},v=t.getContextAttributes(),M=null,E=null,R=[],w=[],m=new je,y=null,T=null,S=new _n;S.viewport=new Mt;let b=new _n;b.viewport=new Mt;let I=[S,b],P=new bo,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ye=R[te];return ye===void 0&&(ye=new Zs,R[te]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(te){let ye=R[te];return ye===void 0&&(ye=new Zs,R[te]=ye),ye.getGripSpace()},this.getHand=function(te){let ye=R[te];return ye===void 0&&(ye=new Zs,R[te]=ye),ye.getHandSpace()};function V(te){let ye=w.indexOf(te.inputSource);if(ye===-1)return;let Ae=R[ye];Ae!==void 0&&(Ae.update(te.inputSource,te.frame,c||a),Ae.dispatchEvent({type:te.type,data:te.inputSource}))}function z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let te=0;te<R.length;te++){let ye=w[te];ye!==null&&(w[te]=null,R[te].disconnect(ye))}F=null,O=null,f.reset();for(let te in p)delete p[te];if(e.setRenderTarget(M),_=null,d=null,h=null,s=null,E=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(m.width,m.height,!1),T!==null){let te=T.camera;te.fov=T.fov,te.zoom=T.zoom,te.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:_},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Fe=null,Me=null;v.depth&&(Me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=v.stencil?fi:ai,Fe=v.stencil?gs:jn);let Ye={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Cn(d.textureWidth,d.textureHeight,{format:Qn,type:Sn,depthTexture:new Pi(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),E=new Cn(_.framebufferWidth,_.framebufferHeight,{format:Qn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Y(te){for(let ye=0;ye<te.removed.length;ye++){let Ae=te.removed[ye],Fe=w.indexOf(Ae);Fe>=0&&(w[Fe]=null,R[Fe].disconnect(Ae))}for(let ye=0;ye<te.added.length;ye++){let Ae=te.added[ye],Fe=w.indexOf(Ae);if(Fe===-1){for(let Ye=0;Ye<R.length;Ye++)if(Ye>=w.length){w.push(Ae),Fe=Ye;break}else if(w[Ye]===null){w[Ye]=Ae,Fe=Ye;break}if(Fe===-1)break}let Me=R[Fe];Me&&Me.connect(Ae)}}function $(te,ye){ye===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ye.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let ye=te.near,Ae=te.far;f.texture!==null&&(f.depthNear>0&&(ye=f.depthNear),f.depthFar>0&&(Ae=f.depthFar)),P.near=b.near=S.near=ye,P.far=b.far=S.far=Ae,(F!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,O=P.far),P.layers.mask=te.layers.mask|6,S.layers.mask=P.layers.mask&-5,b.layers.mask=P.layers.mask&-3;let Fe=te.parent,Me=P.cameras;$(P,Fe);for(let Ye=0;Ye<Me.length;Ye++)$(Me[Ye],Fe);P.projectionMatrix.copy(S.projectionMatrix),P.projectionMatrixInverse.copy(S.projectionMatrixInverse),T===null&&te.isPerspectiveCamera&&(T={camera:te,fov:te.fov,zoom:te.zoom}),ie(te,P,Fe)};function ie(te,ye,Ae){Ae===null?te.matrix.copy(ye.matrixWorld):(te.matrix.copy(Ae.matrixWorld),te.matrix.invert(),te.matrix.multiply(ye.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ye.projectionMatrix),te.projectionMatrixInverse.copy(ye.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=eo*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&_===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=te)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(P)},this.getCameraTexture=function(te){return p[te]};let be=null;function Te(te,ye){if(u=ye.getViewerPose(c||a),g=ye,u!==null){let Ae=u.views;_!==null&&(e.setRenderTargetFramebuffer(E,_.framebuffer),e.setRenderTarget(E));let Fe=!1;Ae.length!==P.cameras.length&&(P.cameras.length=0,Fe=!0);for(let Be=0;Be<Ae.length;Be++){let gt=Ae[Be],Tt=null;if(_!==null)Tt=_.getViewport(gt);else{let tn=h.getViewSubImage(d,gt);Tt=tn.viewport,Be===0&&(e.setRenderTargetTextures(E,tn.colorTexture,tn.depthStencilTexture),e.setRenderTarget(E))}let nt=I[Be];nt===void 0&&(nt=new _n,nt.layers.enable(Be),nt.viewport=new Mt,I[Be]=nt),nt.matrix.fromArray(gt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(gt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),Be===0&&(P.matrix.copy(nt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Fe===!0&&P.cameras.push(nt)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Be=h.getDepthInformation(Ae[0]);Be&&Be.isValid&&Be.texture&&f.init(Be,s.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Be=0;Be<Ae.length;Be++){let gt=Ae[Be].camera;if(gt){let Tt=p[gt];Tt||(Tt=new Br,p[gt]=Tt);let nt=h.getCameraImage(gt);Tt.sourceTexture=nt}}}}for(let Ae=0;Ae<R.length;Ae++){let Fe=w[Ae],Me=R[Ae];Fe!==null&&Me!==void 0&&Me.update(Fe,ye,c||a)}be&&be(te,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),g=null}let qe=new Dd;qe.setAnimationLoop(Te),this.setAnimationLoop=function(te){be=te},this.dispose=function(){}}},px=new pt,Hd=new $e;Hd.set(-1,0,0,0,1,0,0,0,1);function mx(n,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,Hc(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,v,M,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),h(f,p)):p.isMeshPhongMaterial?(r(f,p),u(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&_(f,p,E)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),x(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,v,M):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===on&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===on&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let v=e.get(p),M=v.envMap,E=v.envMapRotation;M&&(f.envMap.value=M,f.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(E)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Hd),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,v,M){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*v,f.scale.value=M*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function h(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function _(f,p,v){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){let v=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gx(n,e,t,i){let s={},r={};function a(v,M){let E=M.program;i.uniformBlockBinding(v,E,s[v.id])}function o(v,M){let E=s[v.id];E===void 0&&(g(v),E=l(v),s[v.id]=E,v.addEventListener("dispose",f));let R=M.program;i.updateUBOMapping(v,R);let w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let M=n.createBuffer(),E=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,E,R),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],E=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,m=E.length;w<m;w++){let y=E[w];if(Array.isArray(y))for(let T=0,S=y.length;T<S;T++)u(y[T],w,T,R);else u(y,w,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,M,E,R){if(d(v,M,E,R)===!0){let w=v.__offset,m=v.value;if(Array.isArray(m)){let y=0;for(let T=0;T<m.length;T++){let S=m[T],b=x(S,!0);h(S,v.__data,y),y+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function h(v,M,E){typeof v=="number"||typeof v=="boolean"?M[E]=v:v.isMatrix3?(M[E]=v.elements[0],M[E+1]=v.elements[1],M[E+2]=v.elements[2],M[E+3]=0,M[E+4]=v.elements[3],M[E+5]=v.elements[4],M[E+6]=v.elements[5],M[E+7]=0,M[E+8]=v.elements[6],M[E+9]=v.elements[7],M[E+10]=v.elements[8],M[E+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-E),E):v.toArray(M,E)}function d(v,M,E,R){let w=v.value,m=M+"_"+E;if(Array.isArray(w)){R[m]===void 0&&(R[m]=[]);let y=R[m],T=!1;for(let S=0;S<w.length;S++)_(w[S],y,S)===!0&&(T=!0);return T}return _(w,R,m)}function _(v,M,E){if(M[E]===void 0)return typeof v=="number"||typeof v=="boolean"?M[E]=v:ArrayBuffer.isView(v)?M[E]=v.slice():M[E]=v.clone(),!0;{let R=M[E];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return M[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(v){let M=v.uniforms,E=0,R=16;for(let m=0,y=M.length;m<y;m++){let T=Array.isArray(M[m])?M[m]:[M[m]];for(let S=0,b=T.length;S<b;S++){let I=T[S],P=Array.isArray(I.value)?I.value:[I.value],F=Array.isArray(M[m])||Array.isArray(I.value),O=E;for(let z=0,Y=P.length;z<Y;z++){let $=P[z],ie=x($,F),be=E%R,Te=be%ie.boundary,qe=be+Te;E+=Te,qe!==0&&R-qe<ie.storage&&(E+=R-qe),z===0&&(O=E),E+=ie.storage}let V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((E-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}let w=E%R;return w>0&&(E+=R-w),v.__size=E,v.__cache={},this}function x(v,M){let E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=16,E.storage=48):v.isMatrix4?(E.boundary=16,E.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(E.boundary=16,E.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function f(v){let M=v.target;M.removeEventListener("dispose",f),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var _x=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function xx(){return pi===null&&(pi=new Lr(_x,16,16,Yi,Kn),pi.name="DFG_LUT",pi.minFilter=xn,pi.magFilter=xn,pi.wrapS=si,pi.wrapT=si,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var gl=class{constructor(e={}){let{canvas:t=sd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:_=Sn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=_,f=new Set([Lo,Io,Po]),p=new Set([Sn,jn,tr,gs,Ao,Co]),v=new Uint32Array(4),M=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,m=[],y=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,b=!1,I=null,P=null,F=null,O=null;this._outputColorSpace=Bt;let V=0,z=0,Y=null,$=-1,ie=null,be=new Mt,Te=new Mt,qe=null,te=new Je(0),ye=0,Ae=t.width,Fe=t.height,Me=1,Ye=null,kt=null,Be=new Mt(0,0,Ae,Fe),gt=new Mt(0,0,Ae,Fe),Tt=!1,nt=new Vi,tn=new so,Ut=!1,Ln=!1,Et=new pt,kn=new H,nn=new Mt,Tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dn=!1;function Nn(){return Y===null?Me:1}let G=i;function Un(C,k){return t.getContext(C,k)}let At,Ct,he,qt,ze,Xe,D,A,W,re,ne,ce,de,K,Q,ue,Ee,B,Z,ae,le,me,_e;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",xe,!1),G===null){let k="webgl2";if(G=Un(k,C),G===null)throw Un(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(C){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ge("WebGLRenderer: "+C.message),C}function ke(){At=new R0(G),At.init(),le=new hx(G,At),Ct=new x0(G,At,e,le),he=new cx(G,At),Ct.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),P=G.createFramebuffer(),F=G.createFramebuffer(),O=G.createFramebuffer(),qt=new L0(G),ze=new J_,Xe=new ux(G,At,he,ze,Ct,le,qt),D=new C0(S),A=new Ip(G),me=new g0(G,A),W=new P0(G,A,qt,me),re=new N0(G,W,A,me,qt),B=new D0(G,Ct,Xe),Q=new v0(ze),ne=new Y_(S,D,At,Ct,me,Q),ce=new mx(S,ze),de=new j_,K=new ix(At),Ee=new m0(S,D,he,re,g,l),ue=new lx(S,re,Ct),_e=new gx(G,qt,Ct,he),Z=new _0(G,At,qt),ae=new I0(G,At,qt),qt.programs=ne.programs,S.capabilities=Ct,S.extensions=At,S.properties=ze,S.renderLists=de,S.shadowMap=ue,S.state=he,S.info=qt}x!==Sn&&(T=new F0(x,t.width,t.height,o,s,r));let oe=new lu(S,G);this.xr=oe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=At.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=At.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(C){C===void 0||C===Me||(Me=C,this.setSize(Ae,Fe,!1))},this.getSize=function(C){return C.set(Ae,Fe)},this.setSize=function(C,k,J=!0){if(oe.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=C,Fe=k,t.width=Math.floor(C*Me),t.height=Math.floor(k*Me),J===!0&&(t.style.width=C+"px",t.style.height=k+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(Ae*Me,Fe*Me).floor()},this.setDrawingBufferSize=function(C,k,J){Ae=C,Fe=k,Me=J,t.width=Math.floor(C*J),t.height=Math.floor(k*J),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,C,k)},this.setEffects=function(C){if(x===Sn){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let k=0;k<C.length;k++)if(C[k].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(be)},this.getViewport=function(C){return C.copy(Be)},this.setViewport=function(C,k,J,q){C.isVector4?Be.set(C.x,C.y,C.z,C.w):Be.set(C,k,J,q),he.viewport(be.copy(Be).multiplyScalar(Nn()).round())},this.getScissor=function(C){return C.copy(gt)},this.setScissor=function(C,k,J,q){C.isVector4?gt.set(C.x,C.y,C.z,C.w):gt.set(C,k,J,q),he.scissor(Te.copy(gt).multiplyScalar(Nn()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(C){he.setScissorTest(Tt=C)},this.setOpaqueSort=function(C){Ye=C},this.setTransparentSort=function(C){kt=C},this.getClearColor=function(C){return C.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,J=!0){let q=0;if(C){let X=!1;if(Y!==null){let fe=Y.texture.format;X=f.has(fe)}if(X){let fe=Y.texture.type,Ce=p.has(fe),pe=Ee.getClearColor(),Se=Ee.getClearAlpha(),Ue=pe.r,We=pe.g,it=pe.b;Ce?(v[0]=Ue,v[1]=We,v[2]=it,v[3]=Se,G.clearBufferuiv(G.COLOR,0,v)):(M[0]=Ue,M[1]=We,M[2]=it,M[3]=Se,G.clearBufferiv(G.COLOR,0,M))}else q|=G.COLOR_BUFFER_BIT}k&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),T!==null&&T.dispose(),Ee.dispose(),de.dispose(),K.dispose(),Xe.dispose(),ze.dispose(),D.dispose(),re.dispose(),W.dispose(),me.dispose(),_e.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",zu),oe.removeEventListener("sessionend",ku),is.stop()};function Ze(C){C.preventDefault(),Gc("WebGLRenderer: Context Lost."),b=!0}function Le(){Gc("WebGLRenderer: Context Restored."),b=!1;let C=qt.autoReset,k=ue.enabled,J=ue.autoUpdate,q=ue.needsUpdate,X=ue.type;ke(),qt.autoReset=C,ue.enabled=k,ue.autoUpdate=J,ue.needsUpdate=q,ue.type=X}function xe(C){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ke(C){let k=C.target;k.removeEventListener("dispose",Ke),Gt(k)}function Gt(C){Gn(C),ze.remove(C)}function Gn(C){let k=ze.get(C).programs;k!==void 0&&(k.forEach(function(J){ne.releaseProgram(J)}),(C.isShaderMaterial||C.isNodeMaterial)&&ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,J,q,X,fe){k===null&&(k=Tn);let Ce=X.isMesh&&X.matrixWorld.determinantAffine()<0,pe=Gf(C,k,J,q,X);he.setMaterial(q,Ce);let Se=J.index,Ue=1;if(q.wireframe===!0){if(Se=W.getWireframeAttribute(J),Se===void 0)return;Ue=2}let We=J.drawRange,it=J.attributes.position,Ie=We.start*Ue,et=(We.start+We.count)*Ue;fe!==null&&(Ie=Math.max(Ie,fe.start*Ue),et=Math.min(et,(fe.start+fe.count)*Ue)),Se!==null?(Ie=Math.max(Ie,0),et=Math.min(et,Se.count)):it!=null&&(Ie=Math.max(Ie,0),et=Math.min(et,it.count));let Ft=et-Ie;if(Ft<0||Ft===1/0)return;me.setup(X,q,pe,J,Se);let yt,xt=Z;if(Se!==null&&(yt=A.get(Se),xt=ae,xt.setIndex(yt)),X.isMesh)q.wireframe===!0?(he.setLineWidth(q.wireframeLinewidth*Nn()),xt.setMode(G.LINES)):xt.setMode(G.TRIANGLES);else if(X.isLine){let cn=q.linewidth;cn===void 0&&(cn=1),he.setLineWidth(cn*Nn()),X.isLineSegments?xt.setMode(G.LINES):X.isLineLoop?xt.setMode(G.LINE_LOOP):xt.setMode(G.LINE_STRIP)}else X.isPoints?xt.setMode(G.POINTS):X.isSprite&&xt.setMode(G.TRIANGLES);if(X.isBatchedMesh)if(At.get("WEBGL_multi_draw"))xt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let cn=X._multiDrawStarts,Re=X._multiDrawCounts,gn=X._multiDrawCount,ut=Se?A.get(Se).bytesPerElement:1,ss=ze.get(q).currentProgram.getUniforms();for(let un=0;un<gn;un++)ss.setValue(G,"_gl_DrawID",un),xt.render(cn[un]/ut,Re[un])}else if(X.isInstancedMesh)xt.renderInstances(Ie,Ft,X.count);else if(J.isInstancedBufferGeometry){let cn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Re=Math.min(J.instanceCount,cn);xt.renderInstances(Ie,Ft,Re)}else xt.render(Ie,Ft)};function Bu(C,k,J,q){I!==null&&C.isNodeMaterial&&I.setObject(q,C),Ut===!0&&Q.setState(C,J,!1),C.transparent===!0&&C.side===ln&&C.forceSinglePass===!1?(C.side=on,C.needsUpdate=!0,dr(C,k,q),C.side=$i,C.needsUpdate=!0,dr(C,k,q),C.side=ln):dr(C,k,q)}this.compile=function(C,k,J=null){J===null&&(J=C),I!==null&&I.renderStart(C,k,J),w=K.get(J),w.init(k),y.push(w),J.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),C!==J&&C.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),Ln=this.localClippingEnabled,Ut=Q.init(this.clippingPlanes,Ln),Ut===!0&&Q.setGlobalState(this.clippingPlanes,k),I!==null&&ue.render(w.state.shadowsArray,J,k);let q=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let fe=X.material;if(fe)if(Array.isArray(fe))for(let Ce=0;Ce<fe.length;Ce++){let pe=fe[Ce];Bu(pe,J,k,X),q.add(pe)}else Bu(fe,J,k,X),q.add(fe)}),w=y.pop(),I!==null&&I.renderEnd(),q},this.compileAsync=function(C,k,J=null){let q=this.compile(C,k,J);return new Promise(X=>{function fe(){if(q.forEach(function(Ce){let Se=ze.get(Ce).currentProgram;(Se===void 0||Se.isReady())&&q.delete(Ce)}),q.size===0){X(C);return}setTimeout(fe,10)}At.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Fl=null;function zf(C){Fl&&Fl(C)}function zu(){is.stop()}function ku(){is.start()}let is=new Dd;is.setAnimationLoop(zf),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(C){Fl=C,oe.setAnimationLoop(C),C===null?is.stop():is.start()},oe.addEventListener("sessionstart",zu),oe.addEventListener("sessionend",ku),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;I!==null&&I.renderStart(C,k);let J=oe.enabled===!0&&oe.isPresenting===!0,q=T!==null&&(Y===null||J)&&T.begin(S,Y);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(k),k=oe.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,k,Y),w=K.get(C,y.length),w.init(k),w.state.textureUnits=Xe.getTextureUnits(),y.push(w),Et.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?tn.setFromArrayCamera(k):nt.setFromProjectionMatrix(Et,On,k.reversedDepth),Ln=this.localClippingEnabled,Ut=Q.init(this.clippingPlanes,Ln),R=de.get(C,m.length),R.init(),m.push(R),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ce=S.xr.getDepthSensingMesh();Ce!==null&&Ol(Ce,k,-1/0,S.sortObjects)}Ol(C,k,0,S.sortObjects),R.finish(),I!==null&&I.updateLights(w.state.lightsArray),S.sortObjects===!0&&R.sort(Ye,kt),Dn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Dn&&Ee.addToRenderList(R,C),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&Q.beginShadows();let X=w.state.shadowsArray;if(ue.render(X,C,k),Ut===!0&&Q.endShadows(),(q&&T.hasRenderPass())===!1){let Ce=R.opaque,pe=R.transmissive;if(w.setupLights(),k.isArrayCamera){let Se=k.cameras;if(pe.length>0)for(let Ue=0,We=Se.length;Ue<We;Ue++){let it=Se[Ue];Vu(Ce,pe,C,it)}Dn&&Ee.render(C);for(let Ue=0,We=Se.length;Ue<We;Ue++){let it=Se[Ue];Gu(R,C,it,it.viewport)}}else pe.length>0&&Vu(Ce,pe,C,k),Dn&&Ee.render(C),Gu(R,C,k)}Y!==null&&z===0&&(Xe.updateMultisampleRenderTarget(Y),Xe.updateRenderTargetMipmap(Y)),q&&T.end(S),C.isScene===!0&&C.onAfterRender(S,C,k),me.resetDefaultState(),$=-1,ie=null,y.pop(),y.length>0?(w=y[y.length-1],Xe.setTextureUnits(w.state.textureUnits),Ut===!0&&Q.setGlobalState(S.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?R=m[m.length-1]:R=null,I!==null&&I.renderEnd()};function Ol(C,k,J,q){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Ce=k.isArrayCamera?tn:nt;if(!C.frustumCulled||C.intersectsFrustum(Ce)){q&&nn.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Et);let pe=re.update(C),Se=C.material;Se.visible&&R.push(C,pe,Se,J,nn.z,null,k)}}else if(C.isMesh||C.isLine||C.isPoints){let Ce=k.isArrayCamera?tn:nt;if(!C.frustumCulled||C.intersectsFrustum(Ce)){let pe=re.update(C),Se=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),nn.copy(C.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),nn.copy(pe.boundingSphere.center)),nn.applyMatrix4(C.matrixWorld).applyMatrix4(Et)),Array.isArray(Se)){let Ue=pe.groups;for(let We=0,it=Ue.length;We<it;We++){let Ie=Ue[We],et=Se[Ie.materialIndex];et&&et.visible&&R.push(C,pe,et,J,nn.z,Ie,k)}}else Se.visible&&R.push(C,pe,Se,J,nn.z,null,k)}}}let fe=C.children;for(let Ce=0,pe=fe.length;Ce<pe;Ce++)Ol(fe[Ce],k,J,q)}function Gu(C,k,J,q){let{opaque:X,transmissive:fe,transparent:Ce}=C;w.setupLightsView(J),Ut===!0&&Q.setGlobalState(S.clippingPlanes,J),q&&he.viewport(be.copy(q)),X.length>0&&fa(X,k,J),fe.length>0&&fa(fe,k,J),Ce.length>0&&fa(Ce,k,J),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Vu(C,k,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Ie=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new Cn(1,1,{generateMipmaps:!0,type:Ie?Kn:Sn,minFilter:ms,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let fe=w.state.transmissionRenderTarget[q.id],Ce=q.viewport||be;fe.setSize(Ce.z*S.transmissionResolutionScale,Ce.w*S.transmissionResolutionScale);let pe=S.getRenderTarget(),Se=S.getActiveCubeFace(),Ue=S.getActiveMipmapLevel();S.setRenderTarget(fe),S.getClearColor(te),ye=S.getClearAlpha(),ye<1&&S.setClearColor(16777215,.5),S.clear(),Dn&&Ee.render(J);let We=S.toneMapping;S.toneMapping=di;let it=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),Ut===!0&&Q.setGlobalState(S.clippingPlanes,q),fa(C,J,q),Xe.updateMultisampleRenderTarget(fe),Xe.updateRenderTargetMipmap(fe),At.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let et=0,Ft=k.length;et<Ft;et++){let yt=k[et],{object:xt,geometry:cn,material:Re,group:gn}=yt;if(Re.side===ln&&xt.layers.test(q.layers)){let ut=Re.side;Re.side=on,Re.needsUpdate=!0,Hu(xt,J,q,cn,Re,gn),Re.side=ut,Re.needsUpdate=!0,Ie=!0}}Ie===!0&&(Xe.updateMultisampleRenderTarget(fe),Xe.updateRenderTargetMipmap(fe))}S.setRenderTarget(pe,Se,Ue),S.setClearColor(te,ye),it!==void 0&&(q.viewport=it),S.toneMapping=We}function fa(C,k,J){let q=k.isScene===!0?k.overrideMaterial:null;for(let X=0,fe=C.length;X<fe;X++){let Ce=C[X],{object:pe,geometry:Se,group:Ue}=Ce,We=Ce.material;We.allowOverride===!0&&q!==null&&(We=q),pe.layers.test(J.layers)&&Hu(pe,k,J,Se,We,Ue)}}function Hu(C,k,J,q,X,fe){I!==null&&X.isNodeMaterial&&I.setObject(C,X),C.onBeforeRender(S,k,J,q,X,fe),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(S,k,J,q,C,fe),X.transparent===!0&&X.side===ln&&X.forceSinglePass===!1?(X.side=on,X.needsUpdate=!0,S.renderBufferDirect(J,k,q,X,C,fe),X.side=$i,X.needsUpdate=!0,S.renderBufferDirect(J,k,q,X,C,fe),X.side=ln):S.renderBufferDirect(J,k,q,X,C,fe),C.onAfterRender(S,k,J,q,X,fe)}function Wu(C){let k=0;for(let J of C)J.texture!==null&&k++;return k}function dr(C,k,J){k.isScene!==!0&&(k=Tn);let q=ze.get(C),X=w.state.lights,fe=w.state.shadowsArray,Ce=X.state.version,pe=ne.getParameters(C,X.state,fe,k,J,w.state.lightProbeGridArray),Se=ne.getProgramCacheKey(pe),Ue=q.programs;q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let We=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;q.envMap=D.get(C.envMap||q.environment,We),q.envMapRotation=q.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Ue===void 0&&(C.addEventListener("dispose",Ke),Ue=new Map,q.programs=Ue,q.programVariants=new Map);let it=Ue.get(Se);if(it!==void 0){if(q.currentProgram===it&&q.lightsStateVersion===Ce)return $u(C,pe),it}else pe.uniforms=ne.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,J,pe),C.onBeforeCompile(pe,S),it=ne.acquireProgram(pe,Se),Ue.set(Se,it),q.uniforms=pe.uniforms;let Ie=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ie.clippingPlanes=Q.uniform),$u(C,pe),q.needsLights=Hf(C),q.lightsStateVersion=Ce,q.needsLights&&(Ie.ambientLightColor.value=X.state.ambient,Ie.sunLights.value=X.state.sun,Ie.sunLightShadows.value=X.state.sunShadow,Ie.directionalLights.value=X.state.directional,Ie.directionalLightShadows.value=X.state.directionalShadow,Ie.spotLights.value=X.state.spot,Ie.spotLightShadows.value=X.state.spotShadow,Ie.rectAreaLights.value=X.state.rectArea,Ie.ltc_1.value=X.state.rectAreaLTC1,Ie.ltc_2.value=X.state.rectAreaLTC2,Ie.pointLights.value=X.state.point,Ie.pointLightShadows.value=X.state.pointShadow,Ie.hemisphereLights.value=X.state.hemi,Ie.sunShadowMatrix.value=X.state.sunShadowMatrix,Ie.sunShadowCascade.value=X.state.sunShadowCascade,Ie.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ie.spotLightMatrix.value=X.state.spotLightMatrix,Ie.spotLightMap.value=X.state.spotLightMap,Ie.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=Wu(w.state.lightProbeGridArray),q.currentProgram=it,q.uniformsList=null,it}function kf(C,k,J,q,X){let fe=ze.get(C),Ce=fe.currentProgram.id+","+q+","+X,pe=fe.programVariants.get(Ce);return pe===void 0?(pe=dr(C,k,J),fe.programVariants.set(Ce,pe)):(fe.currentProgram=pe,fe.uniformsList=null,fe.outputColorSpace=q,fe.toneMapping=X),pe}function qu(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=nr.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function $u(C,k){let J=ze.get(C);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function Gf(C,k,J,q,X){k.isScene!==!0&&(k=Tn),Xe.resetTextureUnits();let fe=k.fog,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,pe=Y===null?S.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:st.workingColorSpace,Se=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ue=D.get(q.envMap||Ce,Se),We=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,it=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ie=!!J.morphAttributes.position,et=!!J.morphAttributes.normal,Ft=!!J.morphAttributes.color,yt=di;q.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(yt=S.toneMapping);let xt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,cn=xt!==void 0?xt.length:0,Re=ze.get(q),gn=w.state.lights;if(Ut===!0&&(Ln===!0||C!==ie)){let St=C===ie&&q.id===$;Q.setState(q,C,St)}let ut=!1,ss=!1;q.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==gn.state.version||X.isBatchedMesh&&Re.batching===!1||!X.isBatchedMesh&&Re.batching===!0||X.isBatchedMesh&&Re.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Re.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Re.instancing===!1||!X.isInstancedMesh&&Re.instancing===!0||X.isSkinnedMesh&&Re.skinning===!1||!X.isSkinnedMesh&&Re.skinning===!0||X.isInstancedMesh&&Re.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Re.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Re.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Re.instancingMorph===!1&&X.morphTexture!==null||Re.envMap!==Ue||q.fog===!0&&Re.fog!==fe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Q.numPlanes||Re.numIntersection!==Q.numIntersection)||Re.vertexAlphas!==We||Re.vertexTangents!==it||Re.morphTargets!==Ie||Re.morphNormals!==et||Re.morphColors!==Ft||Re.morphTargetsCount!==cn||Re.numLightProbeGrids!==Wu(w.state.lightProbeGridArray)?ut=!0:(Re.outputColorSpace!==pe||Re.toneMapping!==yt)&&(ss=!0):(ut=!0,Re.__version=q.version);let un=Re.currentProgram;(ut===!0||ss===!0)&&(un=ss===!0?kf(q,k,X,pe,yt):dr(q,k,X),I&&q.isNodeMaterial&&I.onUpdateProgram(q,un,Re));let pa=!1,Oi=!1,rs=!1,ot=un.getUniforms(),Kt=Re.uniforms;if(he.useProgram(un.program)&&(pa=!0,Oi=!0,rs=!0),q.id!==$&&($=q.id,Oi=!0),pa||ie!==C){he.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ot.setValue(G,"projectionMatrix",C.projectionMatrix),ot.setValue(G,"viewMatrix",C.matrixWorldInverse);let $t=ot.map.cameraPosition;$t!==void 0&&$t.setValue(G,kn.setFromMatrixPosition(C.matrixWorld)),Ct.logarithmicDepthBuffer&&ot.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ot.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),ie!==C&&(ie=C,Oi=!0,rs=!0)}if(Re.needsLights&&(gn.state.sunShadowMap.length>0&&ot.setValue(G,"sunShadowMap",gn.state.sunShadowMap,Xe),gn.state.directionalShadowMap.length>0&&ot.setValue(G,"directionalShadowMap",gn.state.directionalShadowMap,Xe),gn.state.spotShadowMap.length>0&&ot.setValue(G,"spotShadowMap",gn.state.spotShadowMap,Xe),gn.state.pointShadowMap.length>0&&ot.setValue(G,"pointShadowMap",gn.state.pointShadowMap,Xe)),X.isSkinnedMesh){ot.setOptional(G,X,"bindMatrix"),ot.setOptional(G,X,"bindMatrixInverse");let St=X.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ot.setValue(G,"boneTexture",St.boneTexture,Xe))}X.isBatchedMesh&&(ot.setOptional(G,X,"batchingTexture"),ot.setValue(G,"batchingTexture",X._matricesTexture,Xe),ot.setOptional(G,X,"batchingIdTexture"),ot.setValue(G,"batchingIdTexture",X._indirectTexture,Xe),ot.setOptional(G,X,"batchingColorTexture"),X._colorsTexture!==null&&ot.setValue(G,"batchingColorTexture",X._colorsTexture,Xe));let Vn=J.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&B.update(X,J,un),(Oi||Re.receiveShadow!==X.receiveShadow)&&(Re.receiveShadow=X.receiveShadow,ot.setValue(G,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(Kt.envMapIntensity.value=k.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=xx()),Oi){if(ot.setValue(G,"toneMappingExposure",S.toneMappingExposure),Re.needsLights&&Vf(Kt,rs),fe&&q.fog===!0&&ce.refreshFogUniforms(Kt,fe),ce.refreshMaterialUniforms(Kt,q,Me,Fe,w.state.transmissionRenderTarget[C.id]),Re.needsLights&&Re.numLightProbeGrids>0){let St=E,$t=0;for(let ti of w.state.lightProbeGridArray)ti.texture!==null&&(St.textures[$t]=ti.texture,St.min[$t]=ti.boundingBox.min,St.max[$t]=ti.boundingBox.max,St.resolution[$t]=ti.resolution,St.intensity[$t]=ti.intensity,$t++);for(let ti in St)St[ti].length=$t;Kt.probesSH.value=St.textures,Kt.probesMin.value=St.min,Kt.probesMax.value=St.max,Kt.probesResolution.value=St.resolution,Kt.probesIntensity.value=St.intensity}nr.upload(G,qu(Re),Kt,Xe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(nr.upload(G,qu(Re),Kt,Xe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ot.setValue(G,"center",X.center),ot.setValue(G,"modelViewMatrix",X.modelViewMatrix),ot.setValue(G,"normalMatrix",X.normalMatrix),ot.setValue(G,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let St=q.uniformsGroups;for(let $t=0,ti=St.length;$t<ti;$t++){let Yu=St[$t];_e.update(Yu,un),_e.bind(Yu,un)}}return un}function Vf(C,k){C.ambientLightColor.needsUpdate=k,C.sunLights.needsUpdate=k,C.sunLightShadows.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Hf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(C,k,J){let q=ze.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ze.get(C.texture).__webglTexture=k,ze.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let J=ze.get(C);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,J=0){Y=C,V=k,z=J;let q=null,X=!1,fe=!1;if(C){let pe=ze.get(C);if(pe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(G.FRAMEBUFFER,pe.__webglFramebuffer),be.copy(C.viewport),Te.copy(C.scissor),qe=C.scissorTest,he.viewport(be),he.scissor(Te),he.setScissorTest(qe),$=-1;return}else if(pe.__webglFramebuffer===void 0)Xe.setupRenderTarget(C);else if(pe.__hasExternalTextures)Xe.rebindTextures(C,ze.get(C.texture).__webglTexture,ze.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let We=C.depthTexture;if(pe.__boundDepthTexture!==We){if(We!==null&&ze.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(C)}}let Se=C.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(fe=!0);let Ue=ze.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ue[k])?q=Ue[k][J]:q=Ue[k],X=!0):C.samples>0&&Xe.useMultisampledRTT(C)===!1?q=ze.get(C).__webglMultisampledFramebuffer:Array.isArray(Ue)?q=Ue[J]:q=Ue,be.copy(C.viewport),Te.copy(C.scissor),qe=C.scissorTest}else be.copy(Be).multiplyScalar(Me).round(),Te.copy(gt).multiplyScalar(Me).round(),qe=Tt;if(J!==0&&(q=P),he.bindFramebuffer(G.FRAMEBUFFER,q)&&he.drawBuffers(C,q),he.viewport(be),he.scissor(Te),he.setScissorTest(qe),X){let pe=ze.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,pe.__webglTexture,J)}else if(fe){let pe=k;for(let Se=0;Se<C.textures.length;Se++){let Ue=ze.get(C.textures[Se]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Se,Ue.__webglTexture,J,pe)}}else if(C!==null&&J!==0){let pe=ze.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pe.__webglTexture,J)}$=-1};function Xu(C){let k=ze.get(C);return(k.__readFormat!==C.format||k.__readType!==C.type)&&(k.__readFormat=C.format,k.__readType=C.type,k.__formatReadable=Ct.textureFormatReadable(C.format),k.__typeReadable=Ct.textureTypeReadable(C.type)),k}this.readRenderTargetPixels=function(C,k,J,q,X,fe,Ce,pe=0){if(!(C&&C.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ze.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Se=Se[Ce]),Array.isArray(Se)&&(Se=Se[0]),Se){let Ue=he.getBoundFramebuffer(G.READ_FRAMEBUFFER);he.bindFramebuffer(G.READ_FRAMEBUFFER,Se);try{let We=C.textures[pe],it=We.format,Ie=We.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+pe);let et=Xu(We);if(et.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-q&&J>=0&&J<=C.height-X&&G.readPixels(k,J,q,X,le.convert(it),le.convert(Ie),fe)}finally{he.bindFramebuffer(G.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(C,k,J,q,X,fe,Ce,pe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ze.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Se=Se[Ce]),Array.isArray(Se)&&(Se=Se[0]),Se)if(k>=0&&k<=C.width-q&&J>=0&&J<=C.height-X){let Ue=he.getBoundFramebuffer(G.READ_FRAMEBUFFER);he.bindFramebuffer(G.READ_FRAMEBUFFER,Se);let We=C.textures[pe],it=We.format,Ie=We.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+pe);let et=Xu(We);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ft),G.bufferData(G.PIXEL_PACK_BUFFER,fe.byteLength,G.STREAM_READ),G.readPixels(k,J,q,X,le.convert(it),le.convert(Ie),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(G.READ_FRAMEBUFFER,Ue);let yt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await ad(G,yt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ft),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,fe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ft),G.deleteSync(yt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,J=0){let q=Math.pow(2,-J),X=Math.floor(C.image.width*q),fe=Math.floor(C.image.height*q),Ce=k!==null?k.x:0,pe=k!==null?k.y:0;Xe.setTexture2D(C,0),he.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,Ce,pe,X,fe),he.unbindTexture()},this.copyTextureToTexture=function(C,k,J=null,q=null,X=0,fe=0){let Ce,pe,Se,Ue,We,it,Ie,et,Ft,yt=C.isCompressedTexture?C.mipmaps[fe]:C.image;if(J!==null)Ce=J.max.x-J.min.x,pe=J.max.y-J.min.y,Se=J.isBox3?J.max.z-J.min.z:1,Ue=J.min.x,We=J.min.y,it=J.isBox3?J.min.z:0;else{let ot=Math.pow(2,-X);Ce=Math.floor(C.width*ot),pe=Math.floor(C.height*ot),C.isDataArrayTexture?Se=yt.depth:C.isData3DTexture?Se=Math.floor(yt.depth*ot):Se=1,Ue=0,We=0,it=0}q!==null?(Ie=q.x,et=q.y,Ft=q.z):(Ie=0,et=0,Ft=0);let xt=le.convert(k.format),cn=le.convert(k.type),Re;k.isData3DTexture?(Xe.setTexture3D(k,0),Re=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Xe.setTexture2DArray(k,0),Re=G.TEXTURE_2D_ARRAY):(Xe.setTexture2D(k,0),Re=G.TEXTURE_2D),he.activeTexture(G.TEXTURE0),he.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),he.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),he.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let gn=he.getParameter(G.UNPACK_ROW_LENGTH),ut=he.getParameter(G.UNPACK_IMAGE_HEIGHT),ss=he.getParameter(G.UNPACK_SKIP_PIXELS),un=he.getParameter(G.UNPACK_SKIP_ROWS),pa=he.getParameter(G.UNPACK_SKIP_IMAGES);he.pixelStorei(G.UNPACK_ROW_LENGTH,yt.width),he.pixelStorei(G.UNPACK_IMAGE_HEIGHT,yt.height),he.pixelStorei(G.UNPACK_SKIP_PIXELS,Ue),he.pixelStorei(G.UNPACK_SKIP_ROWS,We),he.pixelStorei(G.UNPACK_SKIP_IMAGES,it);let Oi=C.isDataArrayTexture||C.isData3DTexture,rs=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let ot=ze.get(C),Kt=ze.get(k),Vn=ze.get(ot.__renderTarget),St=ze.get(Kt.__renderTarget);he.bindFramebuffer(G.READ_FRAMEBUFFER,Vn.__webglFramebuffer),he.bindFramebuffer(G.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let $t=0;$t<Se;$t++)Oi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(C).__webglTexture,X,it+$t),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(k).__webglTexture,fe,Ft+$t)),G.blitFramebuffer(Ue,We,Ue+Ce,We+pe,Ie,et,Ie+Ce,et+pe,G.DEPTH_BUFFER_BIT,G.NEAREST);he.bindFramebuffer(G.READ_FRAMEBUFFER,null),he.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||ze.has(C)){let ot=ze.get(C),Kt=ze.get(k);he.bindFramebuffer(G.READ_FRAMEBUFFER,F),he.bindFramebuffer(G.DRAW_FRAMEBUFFER,O);for(let Vn=0;Vn<Se;Vn++)Oi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ot.__webglTexture,X,it+Vn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ot.__webglTexture,X),rs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Kt.__webglTexture,fe,Ft+Vn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Kt.__webglTexture,fe),X!==0?G.blitFramebuffer(Ue,We,Ue+Ce,We+pe,Ie,et,Ie+Ce,et+pe,G.COLOR_BUFFER_BIT,G.NEAREST):rs?G.copyTexSubImage3D(Re,fe,Ie,et,Ft+Vn,Ue,We,Ce,pe):G.copyTexSubImage2D(Re,fe,Ie,et,Ue,We,Ce,pe);he.bindFramebuffer(G.READ_FRAMEBUFFER,null),he.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else rs?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(Re,fe,Ie,et,Ft,Ce,pe,Se,xt,cn,yt.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(Re,fe,Ie,et,Ft,yt.width,yt.height,Se,xt,yt.data):G.texSubImage3D(Re,fe,Ie,et,Ft,Ce,pe,Se,xt,cn,yt):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,fe,Ie,et,Ce,pe,xt,cn,yt.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,fe,Ie,et,yt.width,yt.height,xt,yt.data):G.texSubImage2D(G.TEXTURE_2D,fe,Ie,et,Ce,pe,xt,cn,yt);he.pixelStorei(G.UNPACK_ROW_LENGTH,gn),he.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ut),he.pixelStorei(G.UNPACK_SKIP_PIXELS,ss),he.pixelStorei(G.UNPACK_SKIP_ROWS,un),he.pixelStorei(G.UNPACK_SKIP_IMAGES,pa),fe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(Re),he.unbindTexture()},this.initRenderTarget=function(C){ze.get(C).__webglFramebuffer===void 0&&Xe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Xe.setTextureCube(C,0):C.isData3DTexture?Xe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Xe.setTexture2DArray(C,0):Xe.setTexture2D(C,0),he.unbindTexture()},this.resetState=function(){V=0,z=0,Y=null,he.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var rr=function(n,e){let s=n,r=sa[e],a=null,o=0,l=null,c=[],u={},h=function(m,y){o=s*4+17,a=(function(T){let S=new Array(T);for(let b=0;b<T;b+=1){S[b]=new Array(T);for(let I=0;I<T;I+=1)S[b][I]=null}return S})(o),d(0,0),d(o-7,0),d(0,o-7),x(),g(),p(m,y),s>=7&&f(m),l==null&&(l=E(s,r,c)),v(l,y)},d=function(m,y){for(let T=-1;T<=7;T+=1)if(!(m+T<=-1||o<=m+T))for(let S=-1;S<=7;S+=1)y+S<=-1||o<=y+S||(0<=T&&T<=6&&(S==0||S==6)||0<=S&&S<=6&&(T==0||T==6)||2<=T&&T<=4&&2<=S&&S<=4?a[m+T][y+S]=!0:a[m+T][y+S]=!1)},_=function(){let m=0,y=0;for(let T=0;T<8;T+=1){h(!0,T);let S=ji.getLostPoint(u);(T==0||m>S)&&(m=S,y=T)}return y},g=function(){for(let m=8;m<o-8;m+=1)a[m][6]==null&&(a[m][6]=m%2==0);for(let m=8;m<o-8;m+=1)a[6][m]==null&&(a[6][m]=m%2==0)},x=function(){let m=ji.getPatternPosition(s);for(let y=0;y<m.length;y+=1)for(let T=0;T<m.length;T+=1){let S=m[y],b=m[T];if(a[S][b]==null)for(let I=-2;I<=2;I+=1)for(let P=-2;P<=2;P+=1)I==-2||I==2||P==-2||P==2||I==0&&P==0?a[S+I][b+P]=!0:a[S+I][b+P]=!1}},f=function(m){let y=ji.getBCHTypeNumber(s);for(let T=0;T<18;T+=1){let S=!m&&(y>>T&1)==1;a[Math.floor(T/3)][T%3+o-8-3]=S}for(let T=0;T<18;T+=1){let S=!m&&(y>>T&1)==1;a[T%3+o-8-3][Math.floor(T/3)]=S}},p=function(m,y){let T=r<<3|y,S=ji.getBCHTypeInfo(T);for(let b=0;b<15;b+=1){let I=!m&&(S>>b&1)==1;b<6?a[b][8]=I:b<8?a[b+1][8]=I:a[o-15+b][8]=I}for(let b=0;b<15;b+=1){let I=!m&&(S>>b&1)==1;b<8?a[8][o-b-1]=I:b<9?a[8][15-b-1+1]=I:a[8][15-b-1]=I}a[o-8][8]=!m},v=function(m,y){let T=-1,S=o-1,b=7,I=0,P=ji.getMaskFunction(y);for(let F=o-1;F>0;F-=2)for(F==6&&(F-=1);;){for(let O=0;O<2;O+=1)if(a[S][F-O]==null){let V=!1;I<m.length&&(V=(m[I]>>>b&1)==1),P(S,F-O)&&(V=!V),a[S][F-O]=V,b-=1,b==-1&&(I+=1,b=7)}if(S+=T,S<0||o<=S){S-=T,T=-T;break}}},M=function(m,y){let T=0,S=0,b=0,I=new Array(y.length),P=new Array(y.length);for(let z=0;z<y.length;z+=1){let Y=y[z].dataCount,$=y[z].totalCount-Y;S=Math.max(S,Y),b=Math.max(b,$),I[z]=new Array(Y);for(let qe=0;qe<I[z].length;qe+=1)I[z][qe]=255&m.getBuffer()[qe+T];T+=Y;let ie=ji.getErrorCorrectPolynomial($),Te=ra(I[z],ie.getLength()-1).mod(ie);P[z]=new Array(ie.getLength()-1);for(let qe=0;qe<P[z].length;qe+=1){let te=qe+Te.getLength()-P[z].length;P[z][qe]=te>=0?Te.getAt(te):0}}let F=0;for(let z=0;z<y.length;z+=1)F+=y[z].totalCount;let O=new Array(F),V=0;for(let z=0;z<S;z+=1)for(let Y=0;Y<y.length;Y+=1)z<I[Y].length&&(O[V]=I[Y][z],V+=1);for(let z=0;z<b;z+=1)for(let Y=0;Y<y.length;Y+=1)z<P[Y].length&&(O[V]=P[Y][z],V+=1);return O},E=function(m,y,T){let S=Wd.getRSBlocks(m,y),b=qd();for(let P=0;P<T.length;P+=1){let F=T[P];b.put(F.getMode(),4),b.put(F.getLength(),ji.getLengthInBits(F.getMode(),m)),F.write(b)}let I=0;for(let P=0;P<S.length;P+=1)I+=S[P].dataCount;if(b.getLengthInBits()>I*8)throw"code length overflow. ("+b.getLengthInBits()+">"+I*8+")";for(b.getLengthInBits()+4<=I*8&&b.put(0,4);b.getLengthInBits()%8!=0;)b.putBit(!1);for(;!(b.getLengthInBits()>=I*8||(b.put(236,8),b.getLengthInBits()>=I*8));)b.put(17,8);return M(b,S)};u.addData=function(m,y){y=y||"Byte";let T=null;switch(y){case"Numeric":T=vx(m);break;case"Alphanumeric":T=yx(m);break;case"Byte":T=Mx(m);break;case"Kanji":T=bx(m);break;default:throw"mode:"+y}c.push(T),l=null},u.isDark=function(m,y){if(m<0||o<=m||y<0||o<=y)throw m+","+y;return a[m][y]},u.getModuleCount=function(){return o},u.make=function(){if(s<1){let m=1;for(;m<40;m++){let y=Wd.getRSBlocks(m,r),T=qd();for(let b=0;b<c.length;b++){let I=c[b];T.put(I.getMode(),4),T.put(I.getLength(),ji.getLengthInBits(I.getMode(),m)),I.write(T)}let S=0;for(let b=0;b<y.length;b++)S+=y[b].dataCount;if(T.getLengthInBits()<=S*8)break}s=m}h(!1,_())},u.createTableTag=function(m,y){m=m||2,y=typeof y>"u"?m*4:y;let T="";T+='<table style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: "+y+"px;",T+='">',T+="<tbody>";for(let S=0;S<u.getModuleCount();S+=1){T+="<tr>";for(let b=0;b<u.getModuleCount();b+=1)T+='<td style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: 0px;",T+=" width: "+m+"px;",T+=" height: "+m+"px;",T+=" background-color: ",T+=u.isDark(S,b)?"#000000":"#ffffff",T+=";",T+='"/>';T+="</tr>"}return T+="</tbody>",T+="</table>",T},u.createSvgTag=function(m,y,T,S){let b={};typeof arguments[0]=="object"&&(b=arguments[0],m=b.cellSize,y=b.margin,T=b.alt,S=b.title),m=m||2,y=typeof y>"u"?m*4:y,T=typeof T=="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-description":null,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-title":null;let I=u.getModuleCount()*m+y*2,P,F,O,V,z="",Y;for(Y="l"+m+",0 0,"+m+" -"+m+",0 0,-"+m+"z ",z+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',z+=b.scalable?"":' width="'+I+'px" height="'+I+'px"',z+=' viewBox="0 0 '+I+" "+I+'" ',z+=' preserveAspectRatio="xMinYMin meet"',z+=S.text||T.text?' role="img" aria-labelledby="'+R([S.id,T.id].join(" ").trim())+'"':"",z+=">",z+=S.text?'<title id="'+R(S.id)+'">'+R(S.text)+"</title>":"",z+=T.text?'<description id="'+R(T.id)+'">'+R(T.text)+"</description>":"",z+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',z+='<path d="',O=0;O<u.getModuleCount();O+=1)for(V=O*m+y,P=0;P<u.getModuleCount();P+=1)u.isDark(O,P)&&(F=P*m+y,z+="M"+F+","+V+Y);return z+='" stroke="transparent" fill="black"/>',z+="</svg>",z},u.createDataURL=function(m,y){m=m||2,y=typeof y>"u"?m*4:y;let T=u.getModuleCount()*m+y*2,S=y,b=T-y;return Ex(T,T,function(I,P){if(S<=I&&I<b&&S<=P&&P<b){let F=Math.floor((I-S)/m),O=Math.floor((P-S)/m);return u.isDark(O,F)?0:1}else return 1})},u.createImgTag=function(m,y,T){m=m||2,y=typeof y>"u"?m*4:y;let S=u.getModuleCount()*m+y*2,b="";return b+="<img",b+=' src="',b+=u.createDataURL(m,y),b+='"',b+=' width="',b+=S,b+='"',b+=' height="',b+=S,b+='"',T&&(b+=' alt="',b+=R(T),b+='"'),b+="/>",b};let R=function(m){let y="";for(let T=0;T<m.length;T+=1){let S=m.charAt(T);switch(S){case"<":y+="&lt;";break;case">":y+="&gt;";break;case"&":y+="&amp;";break;case'"':y+="&quot;";break;default:y+=S;break}}return y},w=function(m){m=typeof m>"u"?2:m;let T=u.getModuleCount()*1+m*2,S=m,b=T-m,I,P,F,O,V,z={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Y={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},$="";for(I=0;I<T;I+=2){for(F=Math.floor((I-S)/1),O=Math.floor((I+1-S)/1),P=0;P<T;P+=1)V="\u2588",S<=P&&P<b&&S<=I&&I<b&&u.isDark(F,Math.floor((P-S)/1))&&(V=" "),S<=P&&P<b&&S<=I+1&&I+1<b&&u.isDark(O,Math.floor((P-S)/1))?V+=" ":V+="\u2588",$+=m<1&&I+1>=b?Y[V]:z[V];$+=`
`}return T%2&&m>0?$.substring(0,$.length-T-1)+Array(T+1).join("\u2580"):$.substring(0,$.length-1)};return u.createASCII=function(m,y){if(m=m||1,m<2)return w(y);m-=1,y=typeof y>"u"?m*2:y;let T=u.getModuleCount()*m+y*2,S=y,b=T-y,I,P,F,O,V=Array(m+1).join("\u2588\u2588"),z=Array(m+1).join("  "),Y="",$="";for(I=0;I<T;I+=1){for(F=Math.floor((I-S)/m),$="",P=0;P<T;P+=1)O=1,S<=P&&P<b&&S<=I&&I<b&&u.isDark(F,Math.floor((P-S)/m))&&(O=0),$+=O?V:z;for(F=0;F<m;F+=1)Y+=$+`
`}return Y.substring(0,Y.length-1)},u.renderTo2dContext=function(m,y){y=y||2;let T=u.getModuleCount();for(let S=0;S<T;S++)for(let b=0;b<T;b++)m.fillStyle=u.isDark(S,b)?"black":"white",m.fillRect(b*y,S*y,y,y)},u};rr.stringToBytes=function(n){let e=[];for(let t=0;t<n.length;t+=1){let i=n.charCodeAt(t);e.push(i&255)}return e};rr.createStringToBytes=function(n,e){let t=(function(){let s=wx(n),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),u=r(),h=r(),d=String.fromCharCode(l<<8|c),_=u<<8|h;o[d]=_,a+=1}if(a!=e)throw a+" != "+e;return o})(),i=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=t[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var pn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},sa={L:1,M:0,Q:3,H:2},Zi={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},ji=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,t=7973,i=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return(a<<10|o)^i},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return a<<12|o},s.getPatternPosition=function(a){return n[a-1]},s.getMaskFunction=function(a){switch(a){case Zi.PATTERN000:return function(o,l){return(o+l)%2==0};case Zi.PATTERN001:return function(o,l){return o%2==0};case Zi.PATTERN010:return function(o,l){return l%3==0};case Zi.PATTERN011:return function(o,l){return(o+l)%3==0};case Zi.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Zi.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Zi.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Zi.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=ra([1],0);for(let l=0;l<a;l+=1)o=o.multiply(ra([1,Ki.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case pn.MODE_NUMBER:return 10;case pn.MODE_ALPHA_NUM:return 9;case pn.MODE_8BIT_BYTE:return 8;case pn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case pn.MODE_NUMBER:return 12;case pn.MODE_ALPHA_NUM:return 11;case pn.MODE_8BIT_BYTE:return 16;case pn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case pn.MODE_NUMBER:return 14;case pn.MODE_ALPHA_NUM:return 13;case pn.MODE_8BIT_BYTE:return 16;case pn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let h=0;h<o;h+=1)for(let d=0;d<o;d+=1){let _=0,g=a.isDark(h,d);for(let x=-1;x<=1;x+=1)if(!(h+x<0||o<=h+x))for(let f=-1;f<=1;f+=1)d+f<0||o<=d+f||x==0&&f==0||g==a.isDark(h+x,d+f)&&(_+=1);_>5&&(l+=3+_-5)}for(let h=0;h<o-1;h+=1)for(let d=0;d<o-1;d+=1){let _=0;a.isDark(h,d)&&(_+=1),a.isDark(h+1,d)&&(_+=1),a.isDark(h,d+1)&&(_+=1),a.isDark(h+1,d+1)&&(_+=1),(_==0||_==4)&&(l+=3)}for(let h=0;h<o;h+=1)for(let d=0;d<o-6;d+=1)a.isDark(h,d)&&!a.isDark(h,d+1)&&a.isDark(h,d+2)&&a.isDark(h,d+3)&&a.isDark(h,d+4)&&!a.isDark(h,d+5)&&a.isDark(h,d+6)&&(l+=40);for(let h=0;h<o;h+=1)for(let d=0;d<o-6;d+=1)a.isDark(d,h)&&!a.isDark(d+1,h)&&a.isDark(d+2,h)&&a.isDark(d+3,h)&&a.isDark(d+4,h)&&!a.isDark(d+5,h)&&a.isDark(d+6,h)&&(l+=40);let c=0;for(let h=0;h<o;h+=1)for(let d=0;d<o;d+=1)a.isDark(d,h)&&(c+=1);let u=Math.abs(100*c/o/o-50)/5;return l+=u*10,l},s})(),Ki=(function(){let n=new Array(256),e=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)e[n[i]]=i;let t={};return t.glog=function(i){if(i<1)throw"glog("+i+")";return e[i]},t.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},t})(),ra=function(n,e){if(typeof n.length>"u")throw n.length+"/"+e;let t=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+e);for(let a=0;a<n.length-s;a+=1)r[a]=n[a+s];return r})(),i={};return i.getAt=function(s){return t[s]},i.getLength=function(){return t.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let a=0;a<i.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=Ki.gexp(Ki.glog(i.getAt(a))+Ki.glog(s.getAt(o)));return ra(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=Ki.glog(i.getAt(0))-Ki.glog(s.getAt(0)),a=new Array(i.getLength());for(let o=0;o<i.getLength();o+=1)a[o]=i.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=Ki.gexp(Ki.glog(s.getAt(o))+r);return ra(a,0).mod(s)},i},Wd=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},t={},i=function(s,r){switch(r){case sa.L:return n[(s-1)*4+0];case sa.M:return n[(s-1)*4+1];case sa.Q:return n[(s-1)*4+2];case sa.H:return n[(s-1)*4+3];default:return}};return t.getRSBlocks=function(s,r){let a=i(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let u=a[c*3+0],h=a[c*3+1],d=a[c*3+2];for(let _=0;_<u;_+=1)l.push(e(h,d))}return l},t})(),qd=function(){let n=[],e=0,t={};return t.getBuffer=function(){return n},t.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},t.put=function(i,s){for(let r=0;r<s;r+=1)t.putBit((i>>>s-r-1&1)==1)},t.getLengthInBits=function(){return e},t.putBit=function(i){let s=Math.floor(e/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>e%8),e+=1},t},vx=function(n){let e=pn.MODE_NUMBER,t=n,i={};i.getMode=function(){return e},i.getLength=function(a){return t.length},i.write=function(a){let o=t,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return i},yx=function(n){let e=pn.MODE_ALPHA_NUM,t=n,i={};i.getMode=function(){return e},i.getLength=function(r){return t.length},i.write=function(r){let a=t,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},Mx=function(n){let e=pn.MODE_8BIT_BYTE,t=n,i=rr.stringToBytes(n),s={};return s.getMode=function(){return e},s.getLength=function(r){return i.length},s.write=function(r){for(let a=0;a<i.length;a+=1)r.put(i[a],8)},s},bx=function(n){let e=pn.MODE_KANJI,t=n,i=rr.stringToBytes;(function(a,o){let l=i(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return e},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},$d=function(){let n=[],e={};return e.writeByte=function(t){n.push(t&255)},e.writeShort=function(t){e.writeByte(t),e.writeByte(t>>>8)},e.writeBytes=function(t,i,s){i=i||0,s=s||t.length;for(let r=0;r<s;r+=1)e.writeByte(t[r+i])},e.writeString=function(t){for(let i=0;i<t.length;i+=1)e.writeByte(t.charCodeAt(i))},e.toByteArray=function(){return n},e.toString=function(){let t="";t+="[";for(let i=0;i<n.length;i+=1)i>0&&(t+=","),t+=n[i];return t+="]",t},e},Sx=function(){let n=0,e=0,t=0,i="",s={},r=function(o){i+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(n=n<<8|o&255,e+=8,t+=1;e>=6;)r(n>>>e-6),e-=6},s.flush=function(){if(e>0&&(r(n<<6-e),n=0,e=0),t%3!=0){let o=3-t%3;for(let l=0;l<o;l+=1)i+="="}},s.toString=function(){return i},s},wx=function(n){let e=n,t=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(t>=e.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=e.charAt(t);if(t+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;i=i<<6|a(l.charCodeAt(0)),s+=6}let o=i>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},Tx=function(n,e){let t=n,i=e,s=new Array(n*e),r={};r.setPixel=function(c,u,h){s[u*t+c]=h},r.write=function(c){c.writeString("GIF87a"),c.writeShort(t),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(t),c.writeShort(i),c.writeByte(0);let u=2,h=o(u);c.writeByte(u);let d=0;for(;h.length-d>255;)c.writeByte(255),c.writeBytes(h,d,255),d+=255;c.writeByte(h.length-d),c.writeBytes(h,d,h.length-d),c.writeByte(0),c.writeString(";")};let a=function(c){let u=c,h=0,d=0,_={};return _.write=function(g,x){if(g>>>x)throw"length over";for(;h+x>=8;)u.writeByte(255&(g<<h|d)),x-=8-h,g>>>=8-h,d=0,h=0;d=g<<h|d,h=h+x},_.flush=function(){h>0&&u.writeByte(d)},_},o=function(c){let u=1<<c,h=(1<<c)+1,d=c+1,_=l();for(let v=0;v<u;v+=1)_.add(String.fromCharCode(v));_.add(String.fromCharCode(u)),_.add(String.fromCharCode(h));let g=$d(),x=a(g);x.write(u,d);let f=0,p=String.fromCharCode(s[f]);for(f+=1;f<s.length;){let v=String.fromCharCode(s[f]);f+=1,_.contains(p+v)?p=p+v:(x.write(_.indexOf(p),d),_.size()<4095&&(_.size()==1<<d&&(d+=1),_.add(p+v)),p=v)}return x.write(_.indexOf(p),d),x.write(h,d),x.flush(),g.toByteArray()},l=function(){let c={},u=0,h={};return h.add=function(d){if(h.contains(d))throw"dup key:"+d;c[d]=u,u+=1},h.size=function(){return u},h.indexOf=function(d){return c[d]},h.contains=function(d){return typeof c[d]<"u"},h};return r},Ex=function(n,e,t){let i=Tx(n,e);for(let o=0;o<e;o+=1)for(let l=0;l<n;l+=1)i.setPixel(l,o,t(l,o));let s=$d();i.write(s);let r=Sx(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Xd=rr,N1=rr.stringToBytes;var j={t:0,speed:1,paused:0,_s:new Set,tick(n){if(this.paused)return 0;n*=this.speed,this.t+=n;for(let e of[...this._s])this.t>=e.at&&(this._s.delete(e),e.ok(!1));return n},sleep(n,e=!0){return new Promise(t=>this._s.add({at:this.t+n,ok:t,skippable:e}))},skip(){let n=0;for(let e of[...this._s])e.skippable&&(this._s.delete(e),e.ok(!0),n++);return n}},se=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),Rt=(n,e)=>Math.floor(se(n,e+1)),Oe=n=>n[Math.floor(Math.random()*n.length)],_t=n=>{n=[...n];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n},Wt=(n,e,t)=>n<e?e:n>t?t:n,Ax=(n,e,t)=>n+(e-n)*t,zn=(n,e,t,i)=>Ax(n,e,1-Math.exp(-t*i)),cu=n=>String(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/gi,"oe").replace(/æ/gi,"ae").toLowerCase().replace(/[^a-z0-9]+/g," ").trim(),Qt=n=>n.length<2?n.join(""):n.slice(0,-1).join(", ")+" et "+n[n.length-1],Pe=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function wn(n,e,t=1,i=[]){let s=l=>typeof l=="string"?l:l.id||l.q||l.c||JSON.stringify(l),r=[];try{r=JSON.parse(localStorage["rr_q_"+n]||"[]")}catch{}let a=new Set(r),o=[..._t(e.filter(l=>!a.has(s(l)))),..._t(i.filter(l=>!a.has(s(l))))].slice(0,t);o.length<t&&(r=[],o=[...o,..._t([...e,...i].filter(l=>!o.includes(l)))].slice(0,t));try{localStorage["rr_q_"+n]=JSON.stringify([...r,...o.map(s)].slice(-600))}catch{}return o}var De={vert:"#0B5D4B",vertN:"#063B31",rose:"#FFB3C7",roseP:"#FFD9E3",beurre:"#FFE08A",creme:"#FFF6E3",tomate:"#FF4B2B",encre:"#06251F"},zt=[{n:"Tomate",c:"#FF4B2B",i:"#fff"},{n:"Bleu",c:"#2B5BFF",i:"#fff"},{n:"Jaune",c:"#FFC800",i:"#231a00"},{n:"Violet",c:"#8A3FFC",i:"#fff"},{n:"Turquoise",c:"#00B8B0",i:"#00221f"},{n:"Orange",c:"#FF8A00",i:"#241200"},{n:"Fuchsia",c:"#F0349A",i:"#fff"},{n:"Pomme",c:"#7ED348",i:"#122600"},{n:"Ciel",c:"#6CCBFF",i:"#032437"},{n:"Choco",c:"#8C4B2A",i:"#fff"},{n:"Craie",c:"#F3EBDA",i:"#2a2415"},{n:"Encre",c:"#30303C",i:"#fff"}];var mt={};function Yd(){return mt.body||(mt.body=new yn(.34,.34,6,16),mt.arm=new yn(.085,.34,4,8),mt.arm.translate(0,-.2,0),mt.leg=new yn(.1,.2,4,8),mt.leg.translate(0,-.16,0),mt.shoe=new vt(.14,12,8),mt.shoe.scale(1,.65,1.35),mt.shoe.translate(0,-.33,.05),mt.hand=new vt(.115,10,8),mt.hand.translate(0,-.44,0),mt.head=new Ot(.54,.54,.2,40,1),mt.head.rotateX(Math.PI/2),mt.rim=new ui(.54,.06,10,40),mt.face=new Bn(.5,40),mt.cone=new hs(.24,.5,20),mt.cone.translate(0,.25,0),mt.pom=new vt(.09,10,8),mt.top=new Ot(.24,.22,.38,20),mt.top.translate(0,.19,0),mt.brim=new Ot(.38,.38,.04,24),mt.crown=new Ot(.3,.25,.2,10,1,!0),mt.crown.translate(0,.1,0),mt.spike=new hs(.075,.2,6),mt.bow=new hs(.1,.17,8),mt.bow.rotateZ(Math.PI/2),mt.shadow=new Bn(.5,24),mt.shadow.rotateX(-Math.PI/2)),mt}var uu,He=Math.sin,gi=Math.abs,aa={idle(n,e){n.y=gi(He(e*2.4))*.035,n.lz=.22+He(e*2.4)*.06,n.rz=.22+He(e*2.4+.6)*.06,n.tilt=He(e*1.2)*.03,n.hz=He(e*1.2+1)*.05},run(n,e){let t=e*13;n.lx=He(t)*1.15,n.rx=-He(t)*1.15,n.kl=-He(t)*1.05,n.kr=He(t)*1.05,n.y=gi(He(t))*.11,n.lean=.22,n.lz=n.rz=.2,n.hz=He(t)*.08},walk(n,e){let t=e*8;n.lx=He(t)*.6,n.rx=-He(t)*.6,n.kl=-He(t)*.6,n.kr=He(t)*.6,n.y=gi(He(t))*.05,n.lz=n.rz=.15},freeze(n,e,t){n.lx=-1.3+t%1*.6,n.lz=.5+t*7%1,n.rx=.4,n.rz=.3+t*3%1*1.6,n.kl=-.5*(t*5%1),n.tilt=(t*11%1-.5)*.35,n.hz=(t*13%1-.5)*.3},cheer(n,e){let t=e*9;n.y=gi(He(t*.5))*.38,n.lz=2.6+He(t)*.3,n.rz=2.6-He(t)*.3,n.sq=1+He(t)*.05,n.hz=He(t*.5)*.12,n.kl=n.kr=-gi(He(t*.5))*.4},dance(n,e,t){let i=e*6.6+t*6;n.y=gi(He(i))*.1,n.tilt=He(i)*.16,n.lz=1.2+He(i)*.9,n.rz=1.2-He(i)*.9,n.lx=-.5,n.rx=-.5,n.hz=-He(i)*.22,n.kl=He(i)*.25,n.kr=-He(i)*.25},sad(n,e){n.lean=.22,n.head=.42,n.lx=n.rx=.12,n.lz=n.rz=.06,n.y=-.03+He(e*1.6)*.012},hand(n,e){aa.idle(n,e),n.rz=2.85+He(e*5)*.1},think(n,e,t){n.y=gi(He(e*1.6+t))*.02,n.rx=-2.1,n.rz=-.35,n.lx=-.7,n.lz=-.3,n.hz=.14+He(e*.9+t*5)*.08,n.tilt=-.03},write(n,e,t){n.lean=.12,n.head=.3,n.rx=-1.25+He(e*17+t)*.13,n.rz=-.2+He(e*11+t)*.12,n.lx=-1.1,n.lz=-.3},scared(n,e){n.lz=2.3+He(e*31)*.13,n.rz=2.3+He(e*29)*.13,n.lx=n.rx=-.4,n.tilt=He(e*37)*.035,n.y=gi(He(e*23))*.03,n.hz=He(e*33)*.06},fall(n,e){let t=e*15;n.lz=1.9+He(t)*.7,n.rz=1.9-He(t)*.7,n.kl=He(t)*.8,n.kr=-He(t)*.8,n.lean=.3},point(n,e){aa.idle(n,e),n.rx=-1.5,n.rz=.1,n.lz=.8,n.lx=.3},swear(n,e){aa.idle(n,e),n.rz=2.3,n.rx=-.35,n.lx=-1.1,n.lz=-.65},laugh(n,e){let t=e*14;n.y=gi(He(t))*.05,n.lean=-.14+He(t)*.05,n.head=-.2+He(t)*.08,n.lx=n.rx=-.8,n.lz=n.rz=-.35},hold(n,e){n.lx=n.rx=-1.45,n.lz=n.rz=-.12,n.y=gi(He(e*12))*.04},dash(n){n.lean=.85,n.lx=n.rx=1.2,n.lz=n.rz=.3,n.kl=.6,n.kr=-.2}},vl={lx:0,lz:.2,rx:0,rz:.2,kl:0,kr:0,y:0,lean:0,tilt:0,head:0,hz:0,sq:1},yl=class{constructor(e){let t=Yd(),i=new Je(zt[e.color].c);this.p=e,this.seed=(e.color*.37+.13)%1,this.state="idle",this.speed=1,this.t=this.seed*5,this.cur={...vl},this.o={...vl},this.yaw=0,this.wantYaw=0,this.pos=new H,this.goal=null,this.vy=0,this.spin=0;let s=this.mat=new bt({color:i}),r=this.dark=new bt({color:i.clone().multiplyScalar(.62)}),a=new bt({color:De.creme});this.root=new at,this.lift=new at,this.root.add(this.lift),this.in=new at,this.lift.add(this.in);let o=(h,d,_,g=0,x=0,f=0)=>{let p=new Ne(h,d);return p.position.set(g,x,f),p.castShadow=!0,_.add(p),p};this.body=o(t.body,s,this.in,0,.82),o(t.bow,a,this.in,-.08,1.12,.3).rotation.z=Math.PI,o(t.bow,a,this.in,.08,1.12,.3);let l=(h,d,_,g,x)=>{let f=new at;return f.position.set(h,d,0),o(_,s,f),o(g,x,f),this.in.add(f),f};this.aL=l(-.36,1.06,t.arm,t.hand,a),this.aR=l(.36,1.06,t.arm,t.hand,a),this.lL=l(-.16,.42,t.leg,t.shoe,r),this.lR=l(.16,.42,t.leg,t.shoe,r),this.neck=new at,this.neck.position.set(0,1.2,0),this.in.add(this.neck),this.hd=new at,this.hd.position.set(0,.52,0),this.neck.add(this.hd),o(t.head,r,this.hd),o(t.rim,s,this.hd),this.tex=null,this.fm=new Ht({color:"#fff"});let c=new Ne(t.face,this.fm),u=new Ne(t.face,this.fm);c.position.z=.108,u.position.z=-.108,u.rotation.y=Math.PI,this.hd.add(c,u),this.hat=new at,this.hat.position.set(0,.5,0),this.hat.rotation.z=(this.seed-.5)*.5,this.hd.add(this.hat),this.setHat(e.color%2?"cone":"haut"),uu||(uu=new Ht({color:"#000",transparent:!0,opacity:.2,depthWrite:!1})),this.blob=new Ne(t.shadow,uu),this.blob.position.y=.015,this.root.add(this.blob),e.av?this.setAvatar(e.av):this.setAvatar(null)}setHat(e){if(this.hatKind===e)return;this.hatKind=e;let t=Yd();this.hat.clear();let i=(s,r,a=0,o=0,l=0)=>{let c=new Ne(s,new bt({color:r,side:ln}));return c.position.set(a,o,l),c.castShadow=!0,this.hat.add(c),c};if(e==="cone")i(t.cone,De.beurre),i(t.pom,De.tomate,0,.52);else if(e==="haut")i(t.brim,De.encre),i(t.top,De.encre),i(t.top,this.mat.color).scale.set(1.06,.3,1.06);else if(e==="couronne"){i(t.crown,"#FFC928");for(let s=0;s<6;s++){let r=s/6*Math.PI*2;i(t.spike,"#FFC928",Math.cos(r)*.28,.28,Math.sin(r)*.28)}}}setAvatar(e){let t=document.createElement("canvas");t.width=t.height=256;let i=t.getContext("2d"),s=()=>{let a=new Jn(t);a.colorSpace=Bt,a.anisotropy=4,this.tex&&this.tex.dispose(),this.tex=a,this.fm.map=a,this.fm.needsUpdate=!0};if(i.fillStyle=De.creme,i.fillRect(0,0,256,256),!e){i.fillStyle=De.encre,i.beginPath(),i.arc(92,110,15,0,7),i.arc(164,110,15,0,7),i.fill(),i.lineWidth=11,i.lineCap="round",i.strokeStyle=De.encre,i.beginPath(),i.arc(128,138,46,.35,Math.PI-.35),i.stroke(),s();return}let r=new Image;r.onload=()=>{i.drawImage(r,0,0,256,256),s()},r.src=e}set(e,t=1){return this.state!==e&&(this.state=e,this.t=this.seed*5),this.speed=t,this}place(e,t,i=0){return this.pos.set(e,i,t),this.goal=null,this.vy=0,this}go(e,t,i=4,s="idle"){return this.goal={x:e,z:t,sp:i,end:s},this}jump(e=4){return this.pos.y<=(this.floor||0)+.01&&(this.vy=e),this}face(e){return this.wantYaw=e,this}update(e){if(this.t+=e*this.speed,this.goal){let u=this.goal,h=u.x-this.pos.x,d=u.z-this.pos.z,_=Math.hypot(h,d),g=u.sp*e;_<=g?(this.pos.x=u.x,this.pos.z=u.z,this.goal=null,this.wantYaw=0,u.end&&this.set(u.end)):(this.pos.x+=h/_*g,this.pos.z+=d/_*g,this.wantYaw=Math.atan2(h,d),this.set("run",Math.min(1.2,u.sp/4.5)))}let t=this.floor||0;this.free||(this.vy||this.pos.y>t?(this.vy-=16*e,this.pos.y+=this.vy*e,this.pos.y<=t&&(this.pos.y=t,this.vy=0,this.cur.sq=.72)):this.pos.y=t);let i=Object.assign(this.o,vl);(aa[this.state]||aa.idle)(i,this.t,this.seed);let s=this.cur,r=1-Math.exp(-16*e);for(let u in vl)s[u]+=(i[u]-s[u])*r;let a=this.wantYaw-this.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),this.yaw+=a*(1-Math.exp(-12*e)),this.root.position.set(this.pos.x,0,this.pos.z),this.lift.position.y=this.pos.y,this.blob.position.y=Math.min(this.pos.y,t)+.015;let o=Math.max(.3,1-(this.pos.y-t)*.25);this.blob.scale.set(o,1,o),this.blob.visible=this.pos.y>-.5;let l=this.in;l.position.y=s.y,l.rotation.set(s.lean,this.yaw+this.spin,s.tilt,"YXZ"),l.scale.set(2-s.sq,s.sq,2-s.sq),this.aL.rotation.set(s.lx,0,-s.lz),this.aR.rotation.set(s.rx,0,s.rz),this.lL.rotation.x=s.kl,this.lR.rotation.x=s.kr;let c=Math.max(-.7,Math.min(.7,Math.atan2(He(this.yaw),Math.cos(this.yaw))));this.neck.rotation.set(s.head-s.lean*.6,this.lockHead===!1?0:c-this.yaw,s.hz)}dispose(){this.root.removeFromParent(),this.tex&&this.tex.dispose(),this.fm.dispose(),this.mat.dispose(),this.dark.dispose()}};var In=(n,e)=>new bt({color:n,...e}),Ml=class{constructor(){let t=this.root=new at,i=this.b=new at;t.add(i);let s=(()=>{let f=document.createElement("canvas");f.width=f.height=512;let p=f.getContext("2d");p.fillStyle="#FFD257",p.fillRect(0,0,512,512);for(let M=0;M<130;M++)p.fillStyle=M%2?"rgba(255,238,170,.5)":"rgba(235,160,30,.25)",p.beginPath(),p.ellipse(se(512),se(512),se(5,34),se(3,14),se(3),0,7),p.fill();for(let M=0;M<9;M++){let E=se(6.28),R=se(120,225);p.fillStyle="rgba(214,138,20,.6)",p.beginPath(),p.ellipse(256+Math.cos(E)*R,256+Math.sin(E)*R,se(5,13),se(4,9),E,0,7),p.fill()}let v=new Jn(f);return v.colorSpace=Bt,v})(),r=(f,p,v=0,M=0,E=0,R=i)=>{let w=new Ne(f,p);return w.position.set(v,M,E),w.castShadow=!0,R.add(w),w},a=new Ot(2.6,2.6,1,56);a.rotateX(Math.PI/2),r(a,[In("#D9812B"),In("#fff",{map:s}),In("#E9A13B")]);let o=r(new ui(2.6,.15,10,56),In("#C56F22"),0,0,.46),l=In("#FFC73A");this.drips=[];for(let[f,p]of[[-2.35,.5],[-2.05,.95],[-1.8,.55],[-1.45,.8],[-1.2,1.15],[-.95,.5],[-.7,.75]]){let v=new yn(.17,1,4,12);v.translate(0,-.5,0);let M=r(v,l,Math.cos(f)*(2.6-.05),Math.sin(f)*(2.6-.05),.38);this.drips.push({d:M,l:p,p:se(6)})}let c=new bt({color:"#fff"}),u=new Ht({color:"#1c1206"});this.eyes=[];for(let f of[-1,1]){let p=new at;p.position.set(f*.78,.72,.52),i.add(p);let v=r(new vt(.52,24,18),c,0,0,0,p);v.scale.z=.55;let M=r(new vt(.2,16,12),u,0,0,.27,p);M.scale.z=.35;let E=r(new vt(.06,8,6),new Ht({color:"#fff"}),.07,.08,.345,p),R=r(new vt(.56,24,12,0,Math.PI*2,0,Math.PI/2),In("#F2B52E"),0,0,0,p);R.scale.z=.62,this.eyes.push({e:p,pu:M,gl:E,lid:R,s:f})}r(new vt(.42,18,14),In("#E3B768"),0,.12,.72).scale.set(1.05,.85,.9),this.st=[];for(let f of[-1,1]){let p=new yn(.25,1.15,8,16,14),v=p.attributes.position;for(let E=0;E<v.count;E++){let R=v.getY(E),w=1+.11*Math.sin(R*13+Math.atan2(v.getZ(E),v.getX(E))*3)-Math.max(0,R)*.22;v.setXYZ(E,v.getX(E)*w-f*R*R*.2,R,v.getZ(E)*w)}p.translate(0,.72,0),p.computeVertexNormals();let M=new at;M.position.set(f*.12,-.38,.74),i.add(M),r(p,In("#5F8F2B"),0,0,0,M),this.st.push({j:M,s:f})}this.mouth=r(new vt(.5,20,14),new Ht({color:"#5a1712"}),0,-1.12,.42),this.tongue=r(new vt(.3,14,10),In("#FF8FA3"),0,-1.32,.5);let d=this.hat=new at;d.position.set(.35,2.32,0),d.rotation.z=-.16,i.add(d),r(new vt(1.15,26,14,0,Math.PI*2,0,Math.PI/2),In(De.tomate),0,0,0,d).scale.set(1,1.05,.8);let g=r(new ui(1.12,.22,10,30),In(De.creme),0,.02,0,d);g.rotation.x=Math.PI/2,g.scale.y=.82,r(new vt(.36,14,10),In(De.creme),0,1.4,0,d);let x=r(new Bn(2.6-.05,48),In("#C56F22"),0,0,-.51);x.rotation.y=Math.PI,this.t=0,this.x=this.gx=0,this.y=this.gy=3.1,this.s=this.gs=1,this.z=this.gz=-4.5,this.talk=0,this.open=0,this.m="normal",this.a={up:.15,lid:.15,sq:0},this.lx=this.ly=0,this.glx=this.gly=0,this.turn=this.gturn=0,this.blink=2,this.root.position.set(0,3.1,-4.5)}mood(e){this.m=e}look(e,t){this.glx=e,this.gly=t}go(e){let t={centre:[0,3.1,-4.5,1],cote:[-6.6,4.5,-4.5,.78],haut:[0,26,-14,.9],bas:[-7.4,2.1,-3,.7],course:[0,4.2,-17,1.55],salon:[4.6,4.1,-4.5,1.1]}[e];[this.gx,this.gy,this.gz,this.gs]=t,this.where=e}update(e){this.t+=e;let t=this.t,i={normal:[.12,.12],content:[.62,.02],triste:[-.75,.45],choc:[1.15,-.35],louche:[.05,.62],fache:[-.4,.5]}[this.m]||[.12,.12];for(let a of["x","y","z","s"])this[a]=zn(this[a],this["g"+a],4,e);this.a.up=zn(this.a.up,i[0],9,e),this.a.lid=zn(this.a.lid,i[1],9,e),this.lx=zn(this.lx,this.glx,7,e),this.ly=zn(this.ly,this.gly,7,e),this.turn=zn(this.turn,this.gturn,this.turnSpeed||13,e);let s=this.talk>0?.35+.65*Math.abs(Math.sin(t*17)*Math.sin(t*7.3)):0;this.talk=Math.max(0,this.talk-e),this.open=zn(this.open,this.m==="choc"?1:s,24,e),this.root.position.set(this.x,this.y+Math.sin(t*1.5)*.07,this.z),this.root.scale.setScalar(this.s),this.b.rotation.set(0,this.turn+Math.sin(t*.8)*.06,Math.sin(t*1.1)*.025+this.open*.02*Math.sin(t*11)),this.st.forEach(({j:a,s:o})=>{a.rotation.z=-o*(Math.PI/2-this.a.up-Math.sin(t*2+o)*.03-this.open*.16)}),this.blink-=e;let r=this.blink<.13?1:0;this.blink<0&&(this.blink=se(1.5,4.5)),this.eyes.forEach(({pu:a,gl:o,lid:l})=>{a.position.x=this.lx*.2,a.position.y=this.ly*.2,o.position.x=a.position.x+.07,o.position.y=a.position.y+.08,l.rotation.x=r?1.45:-.35+this.a.lid*1.5}),this.mouth.scale.set(.9+this.open*.1,.1+this.open*.75,.4),this.tongue.scale.set(.9,.2+this.open*.7,.5),this.tongue.visible=this.open>.2,this.drips.forEach(({d:a,l:o,p:l})=>{a.scale.y=o*(.75+.3*Math.sin(t*.6+l))})}};var hu=(n,e,t)=>{let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Jn(i);return s.colorSpace=Bt,s.anisotropy=4,s};var U={chars:new Map,updaters:new Set,labels:null,q:1,focus:null,init(n,e){this.labels=e;let t=this.r=new gl({canvas:n,antialias:!0,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=ds,t.setClearColor(De.vertN),this.s=new Ar,this.s.fog=new Er(De.vertN,26,60),this.c=new _n(38,16/9,.1,120),this.cp=new H(0,4,15),this.cl=new H(0,2.4,0),this.gp=this.cp.clone(),this.gl=this.cl.clone(),this.gf=38,this.lam=3,this.shake=0,this.s.add(new Vr("#fff4dc","#8fb59a",2.1));let i=this.sun=new qr("#fff0d0",2.2);i.position.set(-6,13,9),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),i.shadow.bias=-.0015,i.shadow.normalBias=.03,Object.assign(i.shadow.camera,{left:-13,right:13,top:11,bottom:-11,near:1,far:40}),this.s.add(i,i.target),this.sets={},this.table(),this.fx(),this.size(),addEventListener("resize",()=>this.size())},size(){let n=innerWidth,e=innerHeight;this.r.setPixelRatio(Math.min(devicePixelRatio||1,1.5)*this.q),this.r.setSize(n,e,!1),this.c.aspect=n/e,this.fovFix()},fovFix(){let n=innerWidth/innerHeight;this.c.fov=n<1.7?2*Math.atan(Math.tan(this.gf*Math.PI/360)*1.7778/n)*180/Math.PI:this.gf,this.c.updateProjectionMatrix()},table(){let n=this.sets.table=new at;this.s.add(n);let e=hu(256,256,(d,_)=>{d.fillStyle=De.creme,d.fillRect(0,0,_,_),d.fillStyle="rgba(255,120,155,.55)",d.fillRect(0,0,_/2,_),d.fillRect(0,0,_,_/2)});e.wrapS=e.wrapT=$s,e.repeat.set(34,34),this.napTex=e;let t=this.floor=new Ne(new Bn(48,48),new bt({map:e}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,this.s.add(t);let i=new Ne(new Ot(46,46,40,48,1,!0,Math.PI*.6,Math.PI*.8),new Ht({side:on,fog:!1,map:hu(16,256,(d,_,g)=>{let x=d.createLinearGradient(0,0,0,g);x.addColorStop(0,"#042a23"),x.addColorStop(.62,"#0B5D4B"),x.addColorStop(1,"#0d6a56"),d.fillStyle=x,d.fillRect(0,0,_,g)})}));i.position.y=14,this.s.add(i),this.bulbs=[];let s=new vt(.17,10,8),r=[];for(let d=0;d<2;d++)for(let _=0;_<=26;_++){let g=_/26,x=-19+g*38,f=9.6+d*2-Math.sin(g*Math.PI*(d?3:2))**2*1.7,p=-9-d*3;r.push([d,x,f,p]);let v=new Ne(s,new Ht({color:De.beurre,fog:!1}));v.position.set(x,f-.25,p),this.s.add(v),this.bulbs.push(v)}for(let d of[0,1]){let _=r.filter(g=>g[0]===d).map(g=>new H(g[1],g[2],g[3]));this.s.add(new Ur(new rn().setFromPoints(_),new js({color:"#032019",fog:!1})))}let a=(d,_)=>new bt({color:d,..._}),o=(d,_,g,x,f=n)=>(d.position.set(_,g,x),d.castShadow=!0,d.receiveShadow=!0,f.add(d),d),l=(d,_,g,x="#E8C27A")=>{let f=new vt(1,18,14),p=f.attributes.position;for(let M=0;M<p.count;M++){let E=1+.09*Math.sin(p.getX(M)*5+d)*Math.cos(p.getZ(M)*4+_);p.setXYZ(M,p.getX(M)*1.3*E,p.getY(M)*.85*E,p.getZ(M)*E)}f.computeVertexNormals();let v=o(new Ne(f,a(x)),d,g*.8,_);return v.scale.setScalar(g),v.rotation.y=d*2,v};l(-10.5,-4,1.5),l(-8.3,-6.2,1.2,"#DDB368"),l(-12.6,-1.4,1.05,"#EFCD8B"),l(9,-6.6,1.1,"#EFCD8B");let c=hu(256,256,(d,_)=>{d.fillStyle="#C93F4E",d.fillRect(0,0,_,_);for(let g=0;g<90;g++)d.fillStyle=Oe(["#F7C9CC","#FFE7E3","#E98A93"]),d.beginPath(),d.ellipse(se(_),se(_),se(4,13),se(3,9),se(3),0,7),d.fill()}),u=(d,_,g,x,f,p=1)=>{let v=o(new Ne(new Ot(1.5,1.5,.26,32),[a("#8E2B33"),a("#fff",{map:c}),a("#fff",{map:c})]),d,_,g);v.rotation.set(x,0,f),v.scale.setScalar(p)};u(10.4,.15,-2.8,0,0),u(11.6,.42,-3.6,.1,-.12),u(12.4,1.4,-5,1.15,.3);let h=new at;h.position.set(10.6,0,-8.6),n.add(h);for(let d=0;d<12;d++)o(new Ne(new yn(.36,1.5,4,10),a(d%3?"#6E9B34":"#587F27")),Math.cos(d*1.1)*.95,1.3+d%4*.85,Math.sin(d*1.1)*.95,h).rotation.set(se(-.5,.5),0,se(-.5,.5));o(new Ne(new Ot(1.9,1.9,5.2,28,1,!0),a("#d8ffe9",{transparent:!0,opacity:.24,side:ln,depthWrite:!1})),0,2.6,0,h).castShadow=!1,o(new Ne(new Ot(2,2,.7,28),a(De.tomate)),0,5.4,0,h),this.meule=new Ml,this.s.add(this.meule.root)},fx(){this.conf=new Nr(new Zn(.16,.24),new Ht({side:ln}),320),this.conf.frustumCulled=!1,this.s.add(this.conf),this.cfd=Array.from({length:320},()=>({on:!1}));let e=[De.tomate,De.beurre,De.rose,"#6E9B34","#fff","#2B5BFF"].map(i=>new Je(i)),t=new pt().makeScale(0,0,0);for(let i=0;i<320;i++)this.conf.setMatrixAt(i,t),this.conf.setColorAt(i,e[i%e.length]);this._d=new sn,this._hid=t,this.tom=[],this._ci=0},confetti(n=160,e=0,t=7,i=1,s=9){for(let r=0;r<n;r++){let a=this.cfd[this._ci++%this.cfd.length];Object.assign(a,{on:!0,x:e+se(-s,s),y:t+se(0,5),z:i+se(-3,4),vx:se(-1,1),vy:se(-1,1),vz:se(-.5,.5),r:se(6),w:se(-7,7),life:6})}},burst(n,e,t,i=40,s=6){for(let r=0;r<i;r++){let a=this.cfd[this._ci++%this.cfd.length],o=se(6.28),l=se(.2,1.4);Object.assign(a,{on:!0,x:n,y:e,z:t,vx:Math.cos(o)*Math.cos(l)*s,vy:Math.sin(l)*s*1.3,vz:Math.sin(o)*Math.cos(l)*s,r:se(6),w:se(-12,12),life:3})}},lance(n,e,t,i){this._tg||(this._tg=new vt(.2,12,10)),this._cg||(this._cg=new yn(.1,.3,4,8));let s=new Ne(n==="cornichon"?this._cg:this._tg,new bt({color:n==="cornichon"?"#6E9B34":De.tomate}));this.s.add(s),this.tom.push({m:s,t:0,a:e,to:t,cb:i,kind:n})},view(n){let e={centre:[[0,3.7,14.6],[0,2.75,0],38],question:[[0,3.6,14.6],[0,2.85,0],38],joueurs:[[0,2.7,10.2],[0,1.35,1],40],hote:[[0,3.7,9.5],[0,3.6,-4],38],large:[[-3,7.5,18],[0,2.4,0],40]}[n];this.cam(...e)},cam(n,e,t=38,i=3){this.gp.set(...n),this.gl.set(...e),this.gf=t,this.lam=i,this.focus=null},cut(){this.cp.copy(this.gp),this.cl.copy(this.gl),this.c.fov=this.gf,this.fovFix()},close(n,e=4.2){this.focus=null,this.gp.set(n.pos.x+.3,1.9+n.pos.y,n.pos.z+e),this.gl.set(n.pos.x,1.45+n.pos.y,n.pos.z),this.gf=36,this.lam=5},add(n){let e=new yl(n);return this.chars.set(n.id,e),this.s.add(e.root),e},remove(n){let e=this.chars.get(n);e&&(e.dispose(),this.chars.delete(n))},row(n,{z:e=2.2,w:t=12.4,y:i=0,walk:s=!0,state:r="idle"}={}){let a=n.length,o=a>9;n.forEach((l,c)=>{let u=this.chars.get(l);if(!u)return;let h=Math.min(1.55,t/Math.max(1,a-1)),d=(c-(a-1)/2)*h,_=e+(o?c%2?-.55:.35:0);u.free=!1,u.floor=0,u.spin=0,u.root.visible=!0,u.lockHead=!0,u.pos.y=Math.max(0,u.pos.y),s?u.go(d,_,6,r):u.place(d,_).set(r).face(0)})},frame(n,e){let t=j.t,i=Math.max(1,Math.ceil(n/.034));for(let l=0;l<i;l++)for(let c of[...this.updaters])this.updaters.has(c)&&c(n/i);for(let l of this.chars.values())l.update(n);this.meule.update(n),this.bulbs.forEach((l,c)=>{let u=this.party?(c+Math.floor(t*8))%3===0:!0;l.material.color.set(u?this.party?zt[c%12].c:De.beurre:"#7a5a1e")});let s=!1,r=this._d;this.cfd.forEach((l,c)=>{if(l.on){if(s=!0,l.life-=n,l.vy-=5*n,l.vy=Math.max(l.vy,-2.2),l.vx*=.985,l.vz*=.985,l.x+=(l.vx+Math.sin(t*3+c)*.5)*n,l.y+=l.vy*n,l.z+=l.vz*n,l.r+=l.w*n,l.life<=0||l.y<0){l.on=!1,this.conf.setMatrixAt(c,this._hid);return}r.position.set(l.x,l.y,l.z),r.rotation.set(l.r,l.r*.7,c),r.updateMatrix(),this.conf.setMatrixAt(c,r.matrix)}}),s&&(this.conf.instanceMatrix.needsUpdate=!0),this.tom=this.tom.filter(l=>{l.t+=n*1.7;let c=l.to(),u=l.t,h=l.a;return l.m.position.set(h.x+(c.x-h.x)*u,h.y+(c.y-h.y)*u+Math.sin(u*Math.PI)*2.2,h.z+(c.z-h.z)*u),l.m.rotation.x+=n*9,u<1?!0:(this.s.remove(l.m),l.m.material.dispose(),l.cb&&l.cb(),!1)});let a=this.lam;for(let l of["x","y","z"])this.cp[l]=zn(this.cp[l],this.gp[l],a,e),this.cl[l]=zn(this.cl[l],this.gl[l],a,e);if(Math.abs(this._f-this.gf)>.01||!this._f){this._f=this._f?zn(this._f,this.gf,a,e):this.gf;let l=this.gf;this.gf=this._f,this.fovFix(),this.gf=l}this.shake=Math.max(0,this.shake-e*1.8);let o=this.shake*this.shake*.5;this.c.position.copy(this.cp),this.c.position.x+=se(-o,o),this.c.position.y+=se(-o,o),this.c.lookAt(this.cl),this.noRender||this.r.render(this.s,this.c),this.perf(e)},perf(n){if(this._n=(this._n||0)+1,this._a=(this._a||0)+n,this._a<3)return;let e=this._n/this._a;this._n=this._a=0,this.fps=e,!(document.hidden||this.lockQ)&&e<38&&this.q>.5&&(this.q=this.q>.8?.75:.5,this.q<=.5&&(this.sun.castShadow=!1),this.size())},project(n,e,t){let i=(this._v||(this._v=new H)).set(n,e,t).project(this.c);return{x:(i.x+1)*50,y:(1-i.y)*50,ok:i.z<1}}};var tt,xs,en,lt,or,mu,ys={music:.55,sfx:.9};function Jd(){if(tt)return tt.resume(),tt;tt=new(window.AudioContext||window.webkitAudioContext),xs=tt.createDynamicsCompressor(),xs.threshold.value=-14,xs.ratio.value=5,xs.connect(tt.destination),en=tt.createGain(),en.gain.value=ys.music,en.connect(xs),lt=tt.createGain(),lt.gain.value=ys.sfx,lt.connect(xs),mu=tt.createBuffer(1,tt.sampleRate,tt.sampleRate);let n=mu.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;or=tt.createConvolver();let e=tt.createBuffer(2,tt.sampleRate*1.1,tt.sampleRate);for(let i=0;i<2;i++){let s=e.getChannelData(i);for(let r=0;r<s.length;r++)s[r]=(Math.random()*2-1)*Math.pow(1-r/s.length,3.2)}or.buffer=e;let t=tt.createGain();return t.gain.value=.22,or.connect(t),t.connect(xs),tt}function Zd(n,e){ys[n]=e;let t=n==="music"?en:lt;t&&t.gain.setTargetAtTime(e,tt.currentTime,.05)}var du=0;function _u(n){tt&&(du=Math.max(0,du+(n?1:-1)),en.gain.setTargetAtTime(ys.music*(du?.32:1),tt.currentTime,.09))}var Cx={c:0,d:2,e:4,f:5,g:7,a:9,b:11},vs=n=>{let e=/^([a-g])(#|b)?(\d)$/.exec(n);return 440*Math.pow(2,(Cx[e[1]]+(e[2]==="#"?1:e[2]==="b"?-1:0)+(e[3]-4)*12-9)/12)},jd=(n,e,t,i,s,r=0,a=.05)=>{n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(i,e+t),n.gain.exponentialRampToValueAtTime(Math.max(8e-4,r||8e-4),e+t+s),n.gain.linearRampToValueAtTime(0,e+t+s+a)};function dt(n,e,t,i,s,r,{a=.005,slide:o,det:l=0,lp:c,wet:u}={}){let h=tt.createOscillator(),d=tt.createGain();h.type=n,h.frequency.setValueAtTime(e,t),o&&h.frequency.exponentialRampToValueAtTime(Math.max(20,o),t+i),h.detune.value=l,jd(d,t,a,s,i);let _=h;if(c){let g=tt.createBiquadFilter();g.type="lowpass",g.frequency.value=c,h.connect(g),_=g}_.connect(d),d.connect(r),u&&d.connect(or),h.start(t),h.stop(t+i+a+.1)}function _i(n,e,t,i,{type:s="bandpass",f:r=2e3,q:a=1,to:o,a:l=.002,wet:c}={}){let u=tt.createBufferSource();u.buffer=mu,u.loop=!0;let h=tt.createBiquadFilter();h.type=s,h.Q.value=a,h.frequency.setValueAtTime(r,n),o&&h.frequency.exponentialRampToValueAtTime(o,n+e);let d=tt.createGain();jd(d,n,l,t,e),u.connect(h),h.connect(d),d.connect(i),c&&d.connect(or),u.start(n,Math.random()*.5),u.stop(n+e+l+.1)}function Rx(n,e,t,i){let s=tt.createGain(),r=tt.createBiquadFilter();r.type="lowpass",r.frequency.value=2600,s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(i,e+.025),s.gain.setValueAtTime(i*.85,e+t*.8),s.gain.linearRampToValueAtTime(0,e+t);for(let[a,o]of[[-13,.5],[0,.5],[12,.5]]){let l=tt.createOscillator();l.type="sawtooth",l.frequency.value=n,l.detune.value=a;let c=tt.createGain();c.gain.value=o,l.connect(c),c.connect(r),l.start(e),l.stop(e+t+.05)}r.connect(s),s.connect(en),s.connect(or)}var Px={C:["c3","g2","e4","g4","c4"],G:["g2","d3","d4","g4","b3"],F:["f2","c3","f4","a4","c4"],Am:["a2","e2","e4","a4","c4"],Dm:["d3","a2","f4","a4","d4"],E:["e2","b2","e4","g#4","b3"],Em:["e2","b2","e4","g4","b3"]},Ix={lobby:{bpm:112,ch:"C C G G F C G C C C G G Dm Am G C",mel:["e5 g5 e5 c5 d5 e5 c5 -","e5 g5 c6 b5 a5 g5 e5 -","d5 g5 d5 b4 c5 d5 b4 -","d5 f5 a5 g5 f5 e5 d5 -","a5 a5 g5 a5 c6 a5 g5 f5","g5 g5 f5 g5 c6 g5 e5 c5","d5 e5 f5 g5 a5 b5 d6 b5","c6 - g5 - c5 - - -","- - - - - - - -","- - - - g4 a4 b4 -","- - - - - - - -","- - - - d5 e5 f5 -","f5 - a5 - d5 - f5 -","e5 - a5 - c5 - e5 -","d5 c5 b4 a4 g4 a4 b4 d5","c5 - - - - - - -"],kit:"polka"},pense:{bpm:92,ch:"Am Am Dm Dm Am Am E E",mel:["a4 - c5 - e5 - c5 -","b4 - a4 - - - - -","d5 - f5 - a5 - f5 -","e5 - d5 - - - - -","c5 - b4 - a4 - e4 -","a4 - - - c5 - - -","b4 - g#4 - e4 - g#4 -","b4 - - - - - - -"],kit:"tic",inst:"pizz"},action:{bpm:156,ch:"Am Am Dm E Am Am Dm E F G Am Am F G E E",mel:["a5 a5 e5 a5 b5 c6 b5 a5","e6 e6 c6 a5 b5 c6 a5 -","d6 d6 a5 d6 c6 b5 a5 f5","g#5 b5 e5 g#5 b5 d6 c6 b5","a5 a5 e5 a5 b5 c6 b5 a5","e6 e6 c6 a5 b5 c6 e6 -","f6 e6 d6 c6 b5 a5 g5 f5","e5 g#5 b5 d6 c6 b5 a5 g#5","a5 - f5 - a5 c6 a5 -","b5 - g5 - b5 d6 b5 -","c6 b5 a5 b5 c6 d6 c6 b5","a5 - e5 - a5 - - -","a5 - f5 - a5 c6 a5 -","b5 - g5 - b5 d6 b5 -","e6 d6 c6 b5 a5 g#5 f5 e5","e5 f5 g#5 a5 b5 c6 d6 e6"],kit:"galop"},tension:{bpm:74,ch:"Am Am Dm E",mel:["- - - - - - - -","- - - - e5 - - -","- - - - - - - -","- - - - g#4 - - -"],kit:"coeur",inst:"pizz"},fete:{bpm:128,ch:"C F C G C F G C",mel:["c6 c6 - g5 a5 g5 e5 g5","a5 a5 - f5 a5 c6 a5 f5","g5 g5 - e5 g5 c6 g5 e5","d5 e5 f5 a5 g5 f5 e5 d5","c6 c6 - g5 a5 g5 e5 g5","a5 c6 a5 f5 a5 c6 d6 c6","b5 b5 a5 b5 d6 b5 a5 b5","c6 - c6 - c6 - - -"],kit:"polka"}},fu=null,bl=null,pu=0,ar=0,gu=1;function xi(n){gu=n}function we(n){if(!tt){fu=n;return}if(fu===n&&bl||(fu=n,clearInterval(bl),bl=null,!n))return;pu=0,gu=1,ar=tt.currentTime+.08;let e=Ix[n],t=e.mel.map(s=>s.split(" ")),i=e.ch.split(" ");bl=setInterval(()=>{if(!document.hidden)for(ar<tt.currentTime-.5&&(ar=tt.currentTime+.05);ar<tt.currentTime+.18;)Lx(e,t,i,pu,ar),ar+=30/(e.bpm*gu),pu++},45)}function Lx(n,e,t,i,s){let r=Math.floor(i/8),a=i%8,o=Px[t[r%t.length]],l=e[r%e.length][a],c=30/n.bpm;if(l!=="-")if(n.inst==="pizz")dt("triangle",vs(l),s,.28,.2,en,{wet:1});else{let u=1;for(;e[r%e.length][a+u]==="-"&&u<3;)u++;Rx(vs(l),s,c*u*.92,.062)}if(n.kit==="polka"||n.kit==="galop"){if(a%2===0)dt("triangle",vs(o[a/2%2]),s,.2,.34,en),dt("sine",120,s,.11,.4,en,{slide:45});else{for(let u of o.slice(2))dt("sawtooth",vs(u),s,.07,.035,en,{lp:1800});_i(s,.05,.1,en,{type:"highpass",f:6e3})}(a===2||a===6)&&_i(s,.09,.13,en,{f:1800,q:.7}),n.kit==="galop"&&dt("square",1500+a%2*260,s,.018,.04,en)}else if(n.kit==="tic")a%2===0&&dt("square",a%4?980:1320,s,.02,.05,en,{wet:1}),a===0&&dt("triangle",vs(o[0]),s,.4,.26,en),a===4&&dt("triangle",vs(o[1]),s,.3,.18,en);else if(n.kit==="coeur"&&((a===0||a===1)&&dt("sine",72,s,.16,a?.3:.5,en,{slide:38}),a===0))for(let u of o.slice(2))dt("sawtooth",vs(u)/2,s,1.5,.02,en,{lp:500,a:.3})}var ee=new Proxy({pop:n=>dt("sine",420,n,.09,.35,lt,{slide:980}),clic:n=>dt("square",1500,n,.018,.1,lt),ding:n=>{dt("sine",1318,n,.5,.22,lt,{wet:1}),dt("sine",1975,n+.07,.6,.18,lt,{wet:1})},bon:n=>[523,659,784,1046].forEach((e,t)=>dt("triangle",e,n+t*.07,.25,.24,lt,{wet:1})),rat\u00E9:n=>{dt("sawtooth",196,n,.22,.2,lt,{lp:900}),dt("sawtooth",147,n+.2,.42,.2,lt,{lp:800,slide:120})},buzz:n=>dt("sawtooth",110,n,.4,.26,lt,{lp:1200}),woosh:n=>_i(n,.35,.3,lt,{f:500,to:3200,q:1.2,a:.08}),splat:n=>{_i(n,.2,.5,lt,{f:900,to:260,q:.8}),dt("sine",190,n,.14,.4,lt,{slide:60})},boing:n=>{dt("sine",180,n,.32,.4,lt,{slide:520})},choc:n=>{dt("sine",160,n,.16,.6,lt,{slide:50}),_i(n,.08,.35,lt,{f:1200,q:.6})},chute:n=>dt("sine",1250,n,.85,.22,lt,{slide:170}),tic:n=>dt("square",1150,n,.025,.13,lt),tac:n=>dt("square",830,n,.03,.15,lt),fonte:n=>{_i(n,.7,.28,lt,{f:300,to:120,q:2}),dt("sine",130,n,.6,.3,lt,{slide:42})},sous:n=>{[2093,2637,3136].forEach((e,t)=>dt("square",e,n+t*.05,.12,.06,lt,{wet:1}))},roul:n=>{for(let e=0;e<26;e++)_i(n+e*.055,.05,.08+e*.008,lt,{f:1500,q:.5})},tada:n=>{[[523,0],[523,.13],[523,.26],[698,.39],[880,.39],[1046,.39]].forEach(([e,t])=>{dt("sawtooth",e,n+t,t>=.39?.9:.11,.13,lt,{lp:3e3,wet:1})}),_i(n+.39,.9,.16,lt,{type:"highpass",f:5e3,wet:1})},stab:n=>{[220,261,311,415].forEach(e=>dt("sawtooth",e,n,.8,.1,lt,{lp:1900,wet:1})),dt("sine",60,n,.6,.5,lt)},bravo:n=>{for(let e=0;e<70;e++)_i(n+Math.random()*1.9,.03,.05+Math.random()*.09,lt,{f:900+Math.random()*1500,q:.8})},feu:n=>{dt("sine",300,n,.5,.12,lt,{slide:1500}),_i(n+.5,.7,.4,lt,{f:700,to:200,q:.5,wet:1})},babil:n=>{dt("sawtooth",130+Math.random()*90,n,.07,.12,lt,{lp:700+Math.random()*900})}},{get:(n,e)=>(t=0)=>{if(!(!tt||tt.state!=="running"||!n[e]))try{n[e](tt.currentTime+t+.005)}catch{}}});var ei=n=>document.querySelector(n),Pt=(n,e="")=>`<span class="av ${e}" style="--c:${zt[n.color].c}">${n.av?`<img src="${n.av}" alt="">`:`<b>${Pe(n.name[0]||"?")}</b>`}</span>`,Kd=n=>`<span class="chip" style="--c:${zt[n.color].c};--i:${zt[n.color].i}">${Pe(n.name)}</span>`,L={tags:new Map,end:0,last:0,panel(n,e=""){let t=ei("#panel");return t.className="on "+e,t.innerHTML=n,t},clear(){let n=ei("#panel");n.className="",n.innerHTML=""},$:n=>ei("#panel").querySelector(n),$$:n=>[...ei("#panel").querySelectorAll(n)],fit(n,e,t=1.4){if(!n)return;let i=e;for(n.style.fontSize=i+"rem";i>t&&(n.scrollHeight>n.clientHeight+2||n.scrollWidth>n.clientWidth+2);)i-=.15,n.style.fontSize=i+"rem"},timer(n,e){this.end=n,this.total=e,this.last=99,ei("#timer").classList.toggle("on",!!n)},tag(n,{txt:e=null,st:t="",hide:i=!1}={}){let s=this.tags.get(n.id);if(!s){let r=document.createElement("div");r.className="tag",r.innerHTML="<i></i><span></span><em></em>",r.style.setProperty("--c",zt[n.color].c),r.style.setProperty("--i",zt[n.color].i),ei("#labels").append(r),s={e:r,p:n},this.tags.set(n.id,s)}return s.e.querySelector("span").textContent=n.name,s.e.querySelector("em").textContent=e??"",s.e.dataset.st=t,s.hide=i,s},untag(n){let e=this.tags.get(n);e&&(e.e.remove(),this.tags.delete(n))},tagsMode(n){this.tm=n,ei("#labels").dataset.m=n},bulle(n,e,t=2.4){let i=U.chars.get(n);if(!i)return;let s=document.createElement("div");s.className="bulle",s.textContent=e,ei("#labels").append(s);let r={e:s,c:i,until:j.t+t};(this.bs||(this.bs=[])).push(r)},frame(){let n=innerWidth,e=innerHeight;for(let[t,i]of this.tags){let s=U.chars.get(t),r=!s||i.hide||this.tm==="non"||!s.root.visible||s.pos.y<-.4;if(i.e.style.display=r?"none":"",r)continue;let a=this.tm==="tete"?U.project(s.pos.x,s.pos.y+2.75,s.pos.z):U.project(s.pos.x,Math.min(s.pos.y,s.floor||0)-.1,s.pos.z+.45);i.e.style.transform=`translate(${a.x*n/100}px,${a.y*e/100}px) translate(-50%,${this.tm==="tete"?"-100%":"0"})`,i.e.classList.toggle("off",!(i.p.on||i.p.bot))}if(this.bs&&(this.bs=this.bs.filter(t=>{if(j.t>t.until)return t.e.remove(),!1;let i=U.project(t.c.pos.x,t.c.pos.y+2.6,t.c.pos.z);return t.e.style.transform=`translate(${i.x*n/100}px,${i.y*e/100}px) translate(-50%,-100%)`,!0})),this.end){let t=Math.max(0,this.end-j.t),i=Math.ceil(t);i!==this.last&&(this.last=i,ei("#timer b").textContent=i,ei("#timer").classList.toggle("vite",i<=5),i<=5&&i>0&&(i%2?ee.tic:ee.tac)()),ei("#timer").style.setProperty("--k",this.total?t/this.total:0)}}};var Sl=location.pathname.replace(/\/(tv|tele|tv\.html)\/?$/,"").replace(/\/$/,""),Jt={on:!1,code:null,key:null,h:{},base:Sl,start(n){this.h=n;try{let e=JSON.parse(sessionStorage.rr_room||"null");e&&(this.code=e.code,this.key=e.key)}catch{}this.open()},open(){let n=this.ws=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+Sl+"/ws");n.onopen=()=>{this.tries=0,n.send(JSON.stringify({t:"host",code:this.code,key:this.key}))},n.onmessage=e=>{let t=JSON.parse(e.data);if(t.t==="room"){let i=this.code!==t.code;this.on=!0,this.code=t.code,this.key=t.key;try{sessionStorage.rr_room=JSON.stringify({code:t.code,key:t.key})}catch{}this.h.room(t,i)}else t.t==="in"?this.h.in(t.id,t.back):t.t==="out"?this.h.out(t.id):t.t==="m"?this.h.msg(t.id,t.d):t.t==="fin"?(this.dead=!0,this.h.dead&&this.h.dead(t.why)):t.t==="err"&&this.h.err&&this.h.err(t.why)},n.onclose=()=>{this.on=!1,!this.dead&&(this.h.off&&this.h.off(),setTimeout(()=>this.open(),Math.min(4e3,400*2**(this.tries=(this.tries||0)+1))))}},send(n,e){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify({t:"s",to:n,d:e}))},kick(n){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify({t:"kick",id:n}))}},Qd=async()=>{try{if(/^(localhost|127\.)/.test(location.hostname)){let n=await(await fetch("/reseau")).json();if(n.url)return n.url+Sl+"/"}}catch{}return location.origin+Sl+"/"};var Zt={on:!0,v:null,sub:null,busy:0},ef=n=>(/^fr/i.test(n.lang)?10:0)+(/fr[-_]FR/i.test(n.lang)?3:0)+(/natural|neural|premium|enhanced/i.test(n.name)?8:0)+(/henri|remy|rémy|thomas|paul|claude/i.test(n.name)?3:0)+(/google/i.test(n.name)?4:0);function xu(){try{return speechSynthesis.getVoices().filter(n=>/^fr/i.test(n.lang)).sort((n,e)=>ef(e)-ef(n))}catch{return[]}}function nf(){let n=()=>{Zt.v||(Zt.v=xu()[0]||null)};n();try{speechSynthesis.onvoiceschanged=n}catch{}}var tf=0;async function ge(n,{mood:e="normal",hold:t=.35,fast:i=1}={}){let s=++tf,r=Math.max(1.3,n.length*.064/i);U.meule.mood(e),Zt.sub.textContent=n,Zt.sub.classList.add("on"),_u(!0),U.meule.talk=r;let a,o=new Promise(h=>{a=h}),l=!1,c=Zt.on&&Zt.v&&j.speed===1;if(c)try{(speechSynthesis.speaking||speechSynthesis.pending)&&speechSynthesis.cancel();let h=n.replace(/[«»*]/g,"").replace(/Jean-Raclette/g,"Jean Raclette").match(/[^.!?…]+[.!?…]*/g).map(d=>d.trim()).filter(d=>/[\p{L}\d]/u.test(d));Zt.u=h.map((d,_)=>{let g=new SpeechSynthesisUtterance(d);g.voice=Zt.v,g.lang=Zt.v.lang,g.rate=1.14*i,g.pitch=.82;let x=_===h.length-1;return g.onend=()=>{x&&(l=!0,a())},g.onerror=()=>{l=!0,a()},g}),Zt.u.forEach(d=>speechSynthesis.speak(d))}catch{l=!0,a()}else if(j.speed===1)for(let h=0;h<r;h+=.11)Math.random()<.8&&ee.babil(h);let u=c?await Promise.race([o.then(()=>!1),j.sleep(r*1.9+2)]):await j.sleep(r);if(c&&!l)try{speechSynthesis.cancel()}catch{}return U.meule.talk=0,_u(!1),u||await j.sleep(t),s===tf&&Zt.sub.classList.remove("on"),u}var sf=["Un cornichon","La patate de trop","Ma belle-m\xE8re","Du fromage sur le canap\xE9","C\u2019est la faute du chien","Trois kilos de jambon","Appeler les pompiers","Dormir dans le po\xEAlon","Un pingouin en doudoune","Je pr\xE9f\xE8re ne pas r\xE9pondre","Le wifi de la voisine","Une sieste de 14 heures","Deux raclettes par jour","Mon ex en trottinette"],Dx=["Robot Patate","Robot Jambon","Robot Oignon","Robot Tomme","Robot Reblo","Robot Pain","Robot Comt\xE9","Robot Bacon","Robot Poivre"],Nx=()=>({w:300,s:Array.from({length:Rt(3,7)},()=>{let n=se(60,240),e=se(60,240),t=[],i=se(6),s=se(15,70);for(let r=0;r<22;r++)t.push(Math.round(n+Math.cos(i+r*.3)*s),Math.round(e+Math.sin(i+r*.33)*s));return{c:Rt(0,6),b:Rt(4,9),p:t}})}),Ms={add(){let n=Dx.find(t=>!N.players.some(i=>i.name===t));if(!n||N.players.length>=12)return;let e={id:"b"+Math.random().toString(36).slice(2,7),name:n,color:N.freeColor(),av:null,score:0,on:!0,bot:!0,ready:!0,dossier:{},in:{},ev:[]};return N.players.push(e),N.arrive(e),N.onChange&&N.onChange(),e},fillDossier(n,e){e.forEach(t=>{n.dossier[t.id]=Oe(sf)})},react(n,e){if(e.n==null)return;let t=e.n;if(e.s==="mg"){let s=Math.max(3,e.end-j.t),r=0,a=()=>{r++,n.live=e.lower?void 0:e.bot*Math.min(1,r/5),r<5?j.sleep(s*.15,!1).then(a):N.answer(n,t,e.bot)};j.sleep(s*.2,!1).then(a);return}if(!["text","choice","draw"].includes(e.s))return;let i=e.s==="text"?e.items.map(()=>Oe(sf)):e.s==="draw"?Nx():Oe(e.opts.filter(s=>!s.dis)).v;j.sleep(se(1.5,Math.min(9,Math.max(2,(e.left||12)*.6))),!1).then(()=>N.answer(n,t,i))}};var Qi={envers:{n:"Monde \xE0 l\u2019envers",d:"Son t\xE9l\xE9phone s\u2019affiche la t\xEAte en bas"},savon:{n:"Doigts gras",d:"Ses boutons glissent partout"},brume:{n:"Vapeur de fromage",d:"Son \xE9cran s\u2019embue sans arr\xEAt"},miroir:{n:"Commandes invers\xE9es",d:"Gauche devient droite, haut devient bas"},clavier:{n:"Clavier fondu",d:"Une lettre sur six se transforme"},pinceau:{n:"Gros pinceau",d:"Il dessine avec un \xE9norme pinceau"}},Ux=1,N={players:[],log:[],stat:{},drawings:[],cur:null,vip:null,phase:"lobby",opts:{voice:!0},P(n){return this.players.find(e=>e.id===n)},here(){return this.players.filter(n=>(n.on||n.bot)&&n.ready)},st(n,e,t=1){var s,r;let i=(s=this.stat)[r=n.id]||(s[r]={});i[e]=(i[e]||0)+t},onIn(n){let e=this.P(n);e||(e={id:n,name:"",color:this.freeColor(),av:null,score:0,on:!0,bot:!1,ready:!1,dossier:{},in:{},ev:[]},this.players.push(e)),e.on=!0,this.elect(),e.ready?this.resend(e):Jt.send(n,{k:"who",color:e.color}),this.onChange&&this.onChange()},onOut(n){let e=this.P(n);e&&(e.on=!1,e.in={},this.elect(),e.ready||(this.players=this.players.filter(t=>t!==e)),this.check(),this.onChange&&this.onChange())},freeColor(){let n=new Set(this.players.map(e=>e.color));for(let e=0;e<12;e++)if(!n.has(e))return e;return Rt(0,11)},elect(){let n=this.P(this.vip);if(!n||!n.on||!n.ready){let e=this.players.find(t=>t.on&&t.ready&&!t.bot);this.vip=e?e.id:null,e&&this.resend(e)}},msg(n,e){let t=this.P(n);if(!(!t||!e))if(e.k==="hi"){let i=!t.ready,s=String(e.name||"").replace(/\s+/g," ").trim().slice(0,12)||"Joueur",r=i&&this.players.find(o=>o!==t&&o.ready&&!o.on&&!o.bot&&o.name.toLowerCase()===s.toLowerCase());if(r){t.score=r.score,t.gain=r.gain,t.dossier=r.dossier,t.dq=r.dq,t.color=r.color,this.stat[r.id]&&(this.stat[t.id]=this.stat[r.id],delete this.stat[r.id]);for(let o of this.log)o.id===r.id&&(o.id=t.id),o.v===r.id&&(o.v=t.id);for(let o of this.drawings)o.id===r.id&&(o.id=t.id);this.kick(r.id),t.back=!0}let a=o=>this.players.some(l=>l!==t&&l.ready&&l.name.toLowerCase()===o.toLowerCase());if(a(s)){let o=2;for(;a(s+" "+o);)o++;s+=" "+o}if(t.name=s,typeof e.av=="string"&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(e.av)&&e.av.length<9e4&&(t.av=e.av),t.ready=!0,i)this.arrive(t);else{let o=U.chars.get(n);o&&o.setAvatar(t.av),L.tag(t)}this.elect(),this.resend(t),this.onChange&&this.onChange()}else if(e.k==="x")typeof e.x=="number"&&(t.in.x=Wt(e.x,-1,1)),typeof e.y=="number"&&(t.in.y=Wt(e.y,-1,1)),"h"in e&&(t.in.h=!!e.h),typeof e.sc=="number"&&isFinite(e.sc)&&(t.live=e.sc),typeof e.ax=="number"&&typeof e.ay=="number"&&(t.aim={x:Wt(e.ax,0,1),y:Wt(e.ay,0,1)}),e.tap&&t.ev.push(e.tap);else if(e.k==="a")this.answer(t,e.n,e.v);else if(e.k==="dr")this.cur&&this.cur.n===e.n&&this.cur.draft.set(t.id,e.v);else if(e.k==="re")this.react(t,e.e);else if(e.k==="dos"){for(let i in e.v||{}){if(t.dq&&t.dqi&&!t.dqi.includes(i))continue;let s=String(e.v[i]||"").trim().slice(0,90);s?t.dossier[i]=s:delete t.dossier[i]}this.onChange&&this.onChange()}else e.k==="vip"&&n===this.vip&&this.onVip&&this.onVip(e.a,e.v)},arrive(n){let e=U.add(n);if(L.tag(n),!n.score&&!n.back&&this.phase!=="lobby"){let t=this.here().filter(i=>i!==n).map(i=>i.score);n.score=t.length?Math.min(...t):0}if(this.phase==="jeu"){e.place(0,2),e.root.visible=!1;return}e.pos.set(se(-4,4),9,2),e.set("fall"),ee.chute(),setTimeout(()=>ee.boing(),800),setTimeout(()=>{this.phase!=="jeu"&&this.line()},900)},line(n){U.row(this.players.filter(e=>e.ready).map(e=>e.id),n)},kick(n){Jt.kick(n),this.players=this.players.filter(e=>e.id!==n),U.remove(n),L.untag(n),this.elect(),this.check(),this.onChange&&this.onChange()},ui(n,e){n.ui=e,this.resend(n)},uiAll(n,e=this.players){for(let t of e)this.ui(t,typeof n=="function"?n(t):n)},resend(n){if(!n.ready)return;let e=n.ui||{s:"wait",title:"Regarde la t\xE9l\xE9"},t={k:"ui",d:{...e,left:e.end?Math.max(0,e.end-j.t):void 0},me:{n:n.name,c:n.color,s:Math.round(n.score),r:this.rank(n),vip:n.id===this.vip,cur:n.curse||null,ph:this.phase}};n.bot?Ms.react(n,e):Jt.send(n.id,t)},rank(n){return 1+this.players.filter(e=>e.ready&&e.score>n.score).length},wait(n=this.players,e="Regarde la t\xE9l\xE9",t=""){for(let i of n)this.ui(i,{s:"wait",title:e,sub:t,react:!0})},ask(n,e,{time:t=30,onAns:i,early:s=!0,minimum:r=0}={}){n=n.filter(l=>this.players.includes(l));let a=++Ux,o=j.t+t;return new Promise(l=>{let c=this.cur={n:a,l:n,res:new Map,draft:new Map,ok:l,onAns:i,early:s,t0:j.t,minimum:r};L.timer(o,t);for(let h of n)this.ui(h,{...e(h),n:a,end:o});let u=()=>{if(this.cur===c){if(j.t>=o)return this.flush();if(s&&c.wantEnd&&j.t>=c.t0+r)return this.close();requestAnimationFrame(u)}};requestAnimationFrame(u),this.check()})},answer(n,e,t){let i=this.cur;if(!i||i.n!==e||!i.l.includes(n)||i.res.has(n.id))return;i.res.set(n.id,t);let s={s:"wait",title:"C\u2019est envoy\xE9",sub:"Regarde la t\xE9l\xE9",react:!0};n.ui=s,n.bot||this.resend(n),ee.pop(),i.onAns&&i.onAns(n,t),this.check()},check(){let n=this.cur;n&&(n.l.every(e=>n.res.has(e.id)||!(e.on||e.bot)||!this.players.includes(e))?n.wantEnd=!0:n.wantEnd=!1)},async flush(){let n=this.cur;if(!n||n.fl)return;n.fl=!0;let e=n.l.filter(t=>!n.res.has(t.id)&&t.on&&!t.bot);if(e.length&&(Jt.send(e.map(t=>t.id),{k:"flush",n:n.n}),await j.sleep(.7,!1)),this.cur===n){for(let t of n.l)!n.res.has(t.id)&&n.draft.has(t.id)&&n.res.set(t.id,n.draft.get(t.id));this.close()}},close(){let n=this.cur;if(n){this.cur=null,L.timer(0);for(let e of n.l)e.ui&&e.ui.n===n.n&&this.ui(e,{s:"wait",title:"Regarde la t\xE9l\xE9",react:!0});n.ok(n.res)}},skip(){try{speechSynthesis.cancel()}catch{}this.cur?this.flush():j.skip()},buzz(n,e){n.on&&!n.bot&&Jt.send(n.id,{k:"buzz",ms:e})},toast(n,e){n.on&&!n.bot&&Jt.send(n.id,{k:"toast",txt:e})},give(n,e){n.score=Math.max(0,n.score+e),n.gain=(n.gain||0)+e},react(n,e){let t=performance.now();if(t-(n.lastR||0)<260)return;n.lastR=t;let i=U.chars.get(n.id);if(!(!i||this.noReact))if(e.k==="tomate"||e.k==="cornichon"){let s=this.P(e.to),r=s&&U.chars.get(s.id);if(!r||!r.root.visible)return;this.st(n,"lance"),this.st(s,"touche"),ee.woosh(),U.lance(e.k,{x:i.pos.x,y:i.pos.y+1.6,z:i.pos.z+.3},()=>({x:r.pos.x,y:r.pos.y+1.7,z:r.pos.z+.2}),()=>{ee.splat(),r.jump(2.4),r.cur.tilt=se(-.6,.6),r.cur.sq=.7;let a=U.project(r.pos.x,r.pos.y+1.7,r.pos.z);this.splat(a,e.k),!s.bot&&s.on&&Jt.send(s.id,{k:"hit",e:e.k,by:n.name})})}else e.k==="emo"&&/^(😂|👏|😱|❤️|💀|🔥)$/u.test(e.v)&&L.bulle(n.id,e.v,1.4)},splat(n,e){let t=document.createElement("div");t.className="splat "+e,t.style.left=n.x+"%",t.style.top=n.y+"%",t.style.setProperty("--r",se(360)+"deg"),document.querySelector("#labels").append(t),setTimeout(()=>t.remove(),1500)}};var Di=12,bs=-11,wl;function Fx(){if(wl)return wl;let n=new at;U.s.add(n),wl=n;let e=i=>new bt({color:i}),t=new Ne(new an(15.5,.3,Di-bs+7),e("#D9A566"));t.position.set(0,-.13,(Di+bs)/2),t.receiveShadow=!0,n.add(t);for(let i=0;i<9;i++){let s=new Ne(new an(15.5,.02,.07),e("#B9834A"));s.position.set(0,.03,Di-i*(Di-bs)/8),n.add(s)}for(let i=0;i<16;i++)for(let s=0;s<2;s++){let r=new Ne(new an(.97,.03,.6),e((i+s)%2?De.vertN:De.creme));r.position.set(-7.27+i*.97,.03,bs-s*.6),n.add(r)}return wl}var vu={id:"soleil",name:"1, 2, 3, raclette !",short:"Avance quand il ne regarde pas",min:2,action:!0,curses:["envers","savon","brume"],rules:"Reste appuy\xE9 pour courir vers moi quand je suis retourn\xE9. Quand je dis \xAB raclette \xBB, plus un geste, sinon tu recules. Et tu as deux poussettes : si tu pousses quelqu\u2019un pendant que je regarde, c\u2019est lui qui se fait choper.",async run(n){let e=n(),t=Fx();t.visible=!0,U.sets.table.visible=!1,U.meule.go("course"),U.meule.turnSpeed=13,L.tagsMode("tete");let i=U.meule,s=Math.min(1.5,13.4/Math.max(1,e.length-1)),r=e.map((M,E)=>{let R=U.chars.get(M.id);return R.free=!0,R.floor=0,R.goal=null,R.pos.set((E-(e.length-1)/2)*s,0,Di),R.wantYaw=Math.PI,R.lockHead=!1,R.set("idle"),M.ev=[],M.in={},L.tag(M),{p:M,c:R,v:0,stun:0,push:2,forced:0,fin:0,rt:se(.12,.42),nerve:se(.4,1)}});U.chars.forEach((M,E)=>{e.some(R=>R.id===E)||(M.root.visible=!1)}),U.cam([0,6.2,20.6],[0,2.4,-1],40,3),U.cut();let a=M=>({s:"pad",kind:"run",b1:"COURIR",b2:`POUSSER (${M.push})`,b2off:M.push<=0,title:"Reste appuy\xE9 pour courir"});r.forEach(M=>N.ui(M.p,a(M)));let o=0,l=!1,c=0,u=!1,h=[],d="",_=j.t,g,x=new Promise(M=>{g=M}),f=M=>{M.stun=1.5,M.v=0,M.forced=0,M.back=5.5,M.c.set("scared"),ee.buzz(),N.st(M.p,"grille"),L.bulle(M.p.id,"Grill\xE9 !",1.5),i.look(Wt(M.c.pos.x/6,-1,1),-.6),M.p.bot||N.buzz(M.p,200),M.by&&j.t-M.byT<1.2&&(L.bulle(M.by.id,"Hi hi hi",1.6),N.st(M.by,"traitre"),N.log.push({t:"pousse",id:M.by.id,v:M.p.id}))},p=M=>{let E=Di;for(let m of r){let y=m.c,T=m.p;if(m.fin){y.wantYaw=0;continue}T.bot&&(T.in.h=!l&&j.t-(m.seen||0)>m.rt||l&&j.t-l<m.rt*(Math.random()<.5?1:1.2),l?m.seen=0:m.seen=m.seen||j.t,l&&m.push&&Math.random()<M*.16&&T.ev.push(2)),m.stun-=M,m.forced-=M;let S=m.forced>0||T.in.h&&m.stun<=0&&(T.on||T.bot);for(m.v+=((S?m.forced>0?2.7:1.62:0)-m.v)*Math.min(1,M*(S?9:16));T.ev.length;)if(T.ev.shift()===2&&m.push>0&&m.stun<=0){let I=null,P=3.6;for(let F of r){if(F===m||F.fin||F.stun>0)continue;let O=Math.hypot(F.c.pos.x-y.pos.x,F.c.pos.z-y.pos.z);O<P&&(P=O,I=F)}I?(m.push--,I.forced=.75,I.by=T,I.byT=j.t,y.set("point"),m.pt=.5,ee.woosh(),ee.boing(),L.bulle(I.p.id,"H\xE9 !",1),N.st(T,"pousse"),N.ui(T,a(m))):N.toast(T,"Personne \xE0 port\xE9e")}if(m.back>0){let b=Math.min(m.back,M*9);m.back-=b,y.pos.z=Math.min(Di,y.pos.z+b),y.set("fall")}else y.pos.z-=m.v*M,m.pt-=M,m.stun>0?y.set("scared"):m.pt>0?y.set("point"):m.v>.4?y.set("run",.55+m.v/5):y.set(l?"freeze":"idle"),l&&j.t-l>c&&m.v>.42&&m.stun<=0&&m.last!==o&&(m.last=o,f(m));if(y.wantYaw=Math.PI,E=Math.min(E,y.pos.z),y.pos.z<=bs){m.fin=h.push(m),y.pos.z=bs-1.2,y.set("cheer"),ee.bon(),U.burst(y.pos.x,1.6,y.pos.z,40);let b=Math.max(350,900-(m.fin-1)*130);N.give(T,b),L.tag(T,{txt:"+"+b,st:"up"}),N.ui(T,{s:"wait",title:"Arriv\xE9 !",sub:`+${b} points`,react:!0}),m.fin===1&&N.st(T,"sprint")}}let R=Math.max(...r.map(m=>m.c.pos.z)),w=R-E;U.gp.set(0,6+w*.16,R+8.6),U.gl.set(0,2.4,R-13),U.lam=1.6,!u&&(h.length>=Math.max(1,Math.ceil(r.length*.6))||j.t-_>125)&&(u=!0,g())};U.updaters.add(p),i.gturn=Math.PI,await j.sleep(.6,!1),(async()=>{for(;!u;){l=!1,r.forEach(m=>{m.seen=0}),i.gturn=Math.PI,i.mood("normal"),we("action");let M=Math.max(.9,se(1.5,4.4)-o*.12),E=["Un\u2026","Deux\u2026","Trois\u2026"];for(let m=0;m<3&&!u;m++)if(L.panel(`<div class="cry">${E[m]}</div>`,"mid haut"),ee[m%2?"tac":"tic"](),i.talk=.3,await j.sleep(M/3*se(.6,1.4),!1),u)return;if(u||o>1&&Math.random()<.22&&(i.gturn=Math.PI*.62,ee.woosh(),await j.sleep(.5,!1),u||(i.gturn=Math.PI,await j.sleep(se(.3,.9),!1),u)))break;c=.42,l=j.t,i.gturn=0,i.mood("choc"),we(null),ee.stab(),L.panel('<div class="cry rouge">Raclette !</div>',"mid haut"),i.look(0,-.4);let R=se(1.5,3.1),w=j.t;for(;j.t-w<R&&!u;)i.look(Math.sin((j.t-w)*3)*1,-.6),await j.sleep(.08,!1);o++}})(),await x,we(null),U.updaters.delete(p),i.gturn=0,L.clear();for(let M of r)if(!M.fin){let E=Math.round(300*Wt((Di-M.c.pos.z)/(Di-bs),0,1));N.give(M.p,E),E&&L.tag(M.p,{txt:"+"+E,st:"up"})}N.wait(e),ee.tada();let v=[...r].sort((M,E)=>(N.stat[E.p.id]?.grille||0)-(N.stat[M.p.id]?.grille||0))[0];await ge(h[0]?`${h[0].p.name} arrive en premier ! ${N.stat[v.p.id]?.grille>1?`Et ${v.p.name} s\u2019est fait griller ${N.stat[v.p.id].grille} fois.`:""}`:"Personne n\u2019est arriv\xE9. Vous \xEAtes trop lourds, c\u2019est la raclette.",{mood:"content",hold:1}),t.visible=!1,U.sets.table.visible=!0,i.turnSpeed=0,i.go("centre"),U.chars.forEach(M=>{M.free=!1,M.lockHead=!0,M.wantYaw=0,M.root.visible=!0,M.pos.y=0}),L.tagsMode("pied"),N.line({walk:!1}),U.view("centre"),U.cut()}};var rf=["La pire chose \xE0 entendre pendant une raclette : \xAB ___ \xBB","Le vrai pr\xE9nom de {j}, c\u2019est ___","Si {j} \xE9tait un fromage, ce serait ___","Le slogan de la nouvelle appli de {j} : \xAB ___ \xBB","Dans le frigo de {j}, on a retrouv\xE9 ___","Le pire cadeau de No\xEBl possible : ___","Ce que le P\xE8re No\xEBl pense vraiment de {j} : \xAB ___ \xBB","La police a arr\xEAt\xE9 {j} parce que ___","Le nouvel ingr\xE9dient interdit dans la raclette : ___","{j} a \xE9t\xE9 vir\xE9 de la salle de sport parce que ___","Le titre de l\u2019autobiographie de {j} : \xAB ___ \xBB","La derni\xE8re recherche internet de {j} : \xAB ___ \xBB","Le super-pouvoir le plus nul du monde : ___","Une nouvelle \xE9preuve olympique o\xF9 {j} aurait l\u2019or : ___","Ce que ton chien raconte sur toi : \xAB ___ \xBB","La pire phrase pour commencer un expos\xE9 : \xAB ___ \xBB","L\u2019excuse de {j} pour arriver en retard : \xAB ___ \xBB","Le mot de passe de {j}, c\u2019est s\xFBrement ___","Le prochain film Netflix sur {j} s\u2019appelle \xAB ___ \xBB","Un message vocal de {j} dure 8 minutes. Il parle de ___","La chose la plus louche \xE0 dire dans un ascenseur : \xAB ___ \xBB","Le nom du groupe de musique de {j} : ___","Un prof \xE9crit sur le bulletin de {j} : \xAB ___ \xBB","Le pire parfum de chips jamais invent\xE9 : ___","En 2050, {j} sera connu pour ___","Le pire nom pour un restaurant de raclette : ___","Le vrai secret de la muscu de {j} : ___","La pire chose \xE0 crier dans une biblioth\xE8que : \xAB ___ \xBB","{j} ouvre une cha\xEEne YouTube sur ___","Si les patates pouvaient parler, elles diraient \xAB ___ \xBB","La r\xE8gle num\xE9ro un chez {j} : ___","La vraie raison pour laquelle les dinosaures ont disparu : ___","Ce que {j} crie quand il perd \xE0 un jeu vid\xE9o : \xAB ___ \xBB","Le pire conseil de s\xE9duction : \xAB ___ \xBB","Le tatouage que {j} regrettera : ___","La notification la plus stressante du monde : \xAB ___ \xBB","Pour survivre \xE0 une apocalypse zombie, {j} emporte seulement ___","Un extraterrestre rencontre {j} et repart en disant \xAB ___ \xBB","Le pire endroit pour perdre son t\xE9l\xE9phone : ___","Le plat signature de {j} : ___","On sait que {j} ment quand ___","La nouvelle loi vot\xE9e par {j} pr\xE9sident : ___","Le pire nom pour un chat : ___","Ce qu\u2019il ne faut jamais dire \xE0 sa m\xE8re un 24 d\xE9cembre : \xAB ___ \xBB","La fonction cach\xE9e de l\u2019appareil \xE0 raclette : ___","Le pire compliment du monde : \xAB ___ \xBB","{j} a mis une \xE9toile \xE0 ce restaurant. Son avis : \xAB ___ \xBB","Le GPS de {j} finit toujours par dire \xAB ___ \xBB","Le nouveau m\xE9tier de {j} : testeur de ___","La chanson pr\xE9f\xE9r\xE9e de {j} parle de ___","Une raison acceptable de quitter une raclette avant la fin : ___","La bio de {j} sur une appli de rencontre pour pingouins : \xAB ___ \xBB","Le premier truc que {j} ferait en \xE9tant invisible : ___","Le pire th\xE8me pour un anniversaire : ___","La phobie secr\xE8te de {j} : ___","Le message d\u2019erreur que {j} afficherait s\u2019il \xE9tait un ordinateur : \xAB ___ \xBB"],af=["Demain, les journaux titreront : \xAB Raclette historique : ___ \xBB","Le mot de la fin de cette raclette : \xAB ___ \xBB","La nouvelle devise de ce groupe d\u2019amis : \xAB ___ \xBB","Ce groupe d\u2019amis serait banni d\u2019un camping pour ___","Si on lan\xE7ait une entreprise tous ensemble, elle vendrait ___","Notre groupe a sa statue. En dessous, il est \xE9crit \xAB ___ \xBB","La r\xE8gle num\xE9ro un de notre prochain voyage : ___","L\u2019avis laiss\xE9 par les voisins sur cette soir\xE9e : \xAB ___ \xBB","Le film sur notre bande s\u2019appellerait \xAB ___ \xBB","Dans 30 ans, on se retrouvera et on dira \xAB ___ \xBB"],of=["mangerait le plus de raclette sans s\u2019arr\xEAter ?","finirait la derni\xE8re tranche sans rien dire ?","survivrait le moins longtemps sur une \xEEle d\xE9serte ?","r\xE9pond \xAB j\u2019arrive \xBB alors qu\u2019il est encore sous la douche ?","laisserait un vocal de dix minutes ?","pourrait devenir c\xE9l\xE8bre par accident ?","se perdrait dans un centre commercial ?","pleure devant un dessin anim\xE9 ?","ferait le pire coloc ?","serait le meilleur espion ?","a le plus de chances de devenir millionnaire ?","d\xE9penserait son premier salaire en une journ\xE9e ?","parlerait \xE0 un cambrioleur pour devenir son ami ?","laisse le plus souvent les gens en \xAB vu \xBB ?","mentirait le mieux \xE0 un d\xE9tecteur de mensonges ?","chante faux avec le plus de confiance ?","aurait besoin d\u2019un tuto pour cuire des p\xE2tes ?","s\u2019endormirait pendant un film d\u2019action ?","trouverait une excuse g\xE9niale \xE0 8 h du matin ?","tomberait en premier dans un film d\u2019horreur ?","gagnerait une \xE9mission de survie ?","adopterait un animal bizarre ?","demanderait \xAB c\u2019est quoi les r\xE8gles ? \xBB \xE0 la fin du jeu ?","triche l\xE0, maintenant, tout de suite ?","ferait le meilleur pr\xE9sident ?","renverse toujours quelque chose \xE0 table ?","dirait \xAB le dernier et j\u2019arr\xEAte \xBB dix fois de suite ?","pourrait se battre contre une oie et perdre ?","garderait un secret le moins longtemps ?","\xE9crirait un avis d\u2019une \xE9toile pour un sandwich ?","pourrait vendre du sable dans le d\xE9sert ?","rate son bus tous les jours ?","se prendrait une porte vitr\xE9e ?","a l\u2019algorithme le plus louche ?","gagnerait un concours de sieste ?","dirait oui \xE0 une id\xE9e stupide sans r\xE9fl\xE9chir ?","partirait au bout du monde sur un coup de t\xEAte ?","est le vrai chef de cette bande ?"],Tl=[{id:"d1",q:"Le truc le plus d\xE9bile que tu as fait cette ann\xE9e ?",t:"Le truc le plus d\xE9bile fait cette ann\xE9e",ph:"Assume"},{id:"d2",q:"Un aliment que tu d\xE9testes alors que tout le monde adore ?",t:"Un aliment d\xE9test\xE9 en secret",ph:"M\xEAme la raclette ?"},{id:"d3",q:"Ton talent inutile ?",t:"Un talent parfaitement inutile",ph:"Imiter une mouette\u2026"},{id:"d4",q:"La chanson que tu \xE9coutes en cachette ?",t:"La chanson \xE9cout\xE9e en cachette",ph:"Titre ou artiste"},{id:"d5",q:"Ta plus grosse honte en public (version racontable) ?",t:"Une grosse honte en public",ph:"Version racontable"},{id:"d6",q:"Le m\xE9tier que tu voulais faire \xE0 6 ans ?",t:"Le m\xE9tier r\xEAv\xE9 \xE0 6 ans",ph:"Astronaute, dinosaure\u2026"},{id:"d7",q:"Un truc que tu fais quand personne ne regarde ?",t:"Un truc fait quand personne ne regarde",ph:"Racontable, hein"},{id:"d8",q:"Le pire achat de ta vie ?",t:"Le pire achat d\u2019une vie",ph:"Et \xE7a co\xFBtait combien ?"},{id:"d9",q:"Ta peur la plus ridicule ?",t:"Une peur ridicule",ph:"Les pigeons ?"},{id:"d10",q:"Le mensonge que tu sors le plus souvent ?",t:"Le mensonge le plus utilis\xE9",ph:"\xAB J\u2019ai pas vu ton message \xBB"},{id:"d11",q:"Ta combinaison alimentaire la plus bizarre ?",t:"Une combinaison alimentaire bizarre",ph:"Chips + chocolat\u2026"},{id:"d12",q:"Si tu gagnais 10 000 \u20AC ce soir, premi\xE8re d\xE9pense ?",t:"Premi\xE8re d\xE9pense avec 10 000 \u20AC",ph:"Sois honn\xEAte"}],lf=[{c:"un animal",w:["une girafe","un poulpe","un h\xE9risson","un pingouin","un escargot","une chauve-souris","un crabe","un \xE9l\xE9phant"]},{c:"quelque chose qui se mange",w:["une raclette","un hamburger","des sushis","une b\xFBche de No\xEBl","un kebab","une glace","des spaghettis","une pizza"]},{c:"un m\xE9tier",w:["un pompier","un dentiste","un astronaute","un magicien","un coiffeur","un pirate","un DJ","un facteur"]},{c:"un lieu",w:["une plage","un volcan","une f\xEAte foraine","une salle de sport","une station de ski","un h\xF4pital","un cin\xE9ma","le m\xE9tro"]},{c:"un objet de la maison",w:["un aspirateur","des toilettes","un grille-pain","un s\xE8che-cheveux","une machine \xE0 laver","un parapluie","une \xE9chelle","un r\xE9veil"]},{c:"un moyen de transport",w:["une trottinette","un sous-marin","un h\xE9licopt\xE8re","un tra\xEEneau","une montgolfi\xE8re","un tracteur","un scooter","une fus\xE9e"]},{c:"un truc de No\xEBl",w:["un bonhomme de neige","le P\xE8re No\xEBl","un sapin","un renne","une chemin\xE9e","des chaussettes accroch\xE9es","un lutin","un cadeau rat\xE9"]},{c:"un sport",w:["la boxe","le surf","le ski","la muscu","le foot","le basket","l\u2019escalade","le ping-pong"]},{c:"une cr\xE9ature",w:["un fant\xF4me","une sir\xE8ne","un dragon","un zombie","un vampire","une licorne","un robot","un extraterrestre"]},{c:"une gal\xE8re",w:["rater son bus","marcher dans un truc louche","se faire attaquer par un pigeon","renverser son verre","\xEAtre coinc\xE9 dans un ascenseur","avoir 1 % de batterie","glisser sur le verglas","oublier ses cl\xE9s"]}],cf=["Bonsoir la table ! Je suis Jean-Raclette, seize kilos de fromage et z\xE9ro patience.","Bienvenue dans Raclette Royale. Je suis Jean-Raclette, et je sens que vous allez me d\xE9cevoir."];var uf=["{j} est interdit de buffet \xE0 volont\xE9 depuis ___","Le nom de code de {j} chez les espions : ___","La vraie raison du retard des trains : ___","On a retrouv\xE9 {j} endormi dans ___","La cascade rat\xE9e de {j} impliquait un v\xE9lo et ___","Le premier mot de {j} b\xE9b\xE9 : \xAB ___ \xBB","La pire chose \xE0 trouver dans son po\xEAlon : ___","Le parfum sign\xE9 {j} sent ___","Ce que {j} chuchote \xE0 son fromage : \xAB ___ \xBB","La pire r\xE9ponse \xE0 \xAB je t\u2019aime \xBB : \xAB ___ \xBB","La nouvelle mati\xE8re au lyc\xE9e, enseign\xE9e par {j} : ___","Le discours de {j} aux Oscars commence par \xAB ___ \xBB","Le pire super-h\xE9ros : Captain ___","Pour impressionner la table, {j} a essay\xE9 de ___","Le chauffeur de bus a craqu\xE9 quand {j} a dit \xAB ___ \xBB","La pire id\xE9e de cadeau pour la Saint-Valentin : ___","L\u2019animal totem de {j} : ___","Le prochain d\xE9fi TikTok de {j} : ___","Le vrai contenu du sac de {j} : ___","Une clause bizarre dans le contrat de coloc de {j} : ___","Le pire endroit o\xF9 faire une sieste : ___","La th\xE9orie de {j} sur les pyramides : ___","Le coach de {j} lui a dit \xAB ___ \xBB, et il a pleur\xE9","Le nouveau sport de combat invent\xE9 par {j} : ___","Les martiens refusent d\u2019atterrir en France \xE0 cause de ___","L\u2019appli qui manque vraiment au monde : ___","La pire phrase \xE0 dire \xE0 son dentiste : \xAB ___ \xBB","Le menu du restaurant de {j} : entr\xE9e, plat, ___","La seule chose qui fait peur \xE0 {j} : ___","Un titre de film d\u2019horreur au rayon fromage : \xAB ___ \xBB","La statue de {j} sera faite en ___","Le v\u0153u g\xE2ch\xE9 de {j} avec un g\xE9nie : ___","La consigne de s\xE9curit\xE9 ignor\xE9e par {j} : \xAB ___ \xBB","Le P\xE8re No\xEBl a mis {j} sur la liste noire pour ___","Le plus gros mensonge sur le CV de {j} : ___","Le pire moment pour \xE9clater de rire : ___","La nouvelle \xE9moji inspir\xE9e de {j} : ___","Le SMS que {j} a envoy\xE9 \xE0 la mauvaise personne : \xAB ___ \xBB","La r\xE8gle que {j} a invent\xE9e pour gagner : ___","L\u2019armoire de {j} contient 40 exemplaires de ___","Pour devenir ami avec {j}, il suffit de ___","La pire pub pour du jambon : \xAB ___ \xBB","Le coup de g\xE9nie de {j} pendant le contr\xF4le : ___","Le seul record du monde de {j} : ___","Un indice que {j} est en fait un robot : ___"],hf=["Le nom de notre groupe WhatsApp devrait \xEAtre \xAB ___ \xBB","La pire d\xE9cision prise par cette bande : ___","Si on \xE9tait coinc\xE9s ici trois jours, le premier drame serait ___","Notre blason : un cornichon, une \xE9p\xE9e et ___","La punition du perdant de cette partie : ___","Le prochain truc qu\u2019on fera tous ensemble : ___","Ce que les voisins croient qu\u2019on fait en ce moment : ___","L\u2019odeur officielle de cette pi\xE8ce : ___","La phrase interdite dans ce groupe : \xAB ___ \xBB","Le mus\xE9e de notre amiti\xE9 expose ___"],df=["relirait un message dix fois avant de l\u2019envoyer ?","oublierait son propre anniversaire ?","gagnerait contre un ours, au bluff ?","mange un truc tomb\xE9 par terre apr\xE8s dix secondes ?","dit \xAB on se capte bient\xF4t \xBB et dispara\xEEt six mois ?","finirait dans un m\xE8me ?","prendrait le contr\xF4le du groupe en cas d\u2019apocalypse ?","parle tout seul en jouant ?","a le t\xE9l\xE9phone le plus fissur\xE9 ?","ach\xE8terait une b\xEAtise \xE0 3 h du matin ?","ferait semblant de conna\xEEtre un film ?","pleurerait \xE0 un mariage ?","demande \xAB tu dors ? \xBB en pleine nuit ?","tient le moins longtemps sans son t\xE9l\xE9phone ?","est capable de rire \xE0 un moment horrible ?","laisserait 1 % de lait dans la bouteille ?","gagnerait un proc\xE8s sans avocat ?","a d\xE9j\xE0 fait semblant d\u2019\xEAtre malade ?","mettrait de l\u2019ananas partout ?","serait le meilleur prof ?","courrait apr\xE8s un bus d\xE9j\xE0 parti ?","se ferait arnaquer par un faux prince ?","raconte la m\xEAme histoire tous les mois ?","finirait la soir\xE9e \xE0 d\xE9battre d\u2019un truc inutile ?","dit \xAB 5 minutes \xBB et prend une heure ?","pourrait vivre dans une salle de sport ?","a la pire playlist ?","ferait un discours sans qu\u2019on lui demande ?","garderait un T-shirt trou\xE9 dix ans ?","gagnerait au bras de fer ?","se perdrait avec un GPS ?","ferait un scandale pour une frite ?","accepterait un duel de danse ?","a le rire le plus reconnaissable ?","cacherait des r\xE9serves de nourriture dans sa chambre ?"],oa=[{id:"e1",q:"Le plat que tu rates \xE0 chaque fois ?",t:"Un plat toujours rat\xE9",ph:"Les p\xE2tes, \xE7a compte"},{id:"e2",q:"Le jeu o\xF9 tu es tr\xE8s mauvais mais tu insistes ?",t:"Un jeu o\xF9 l\u2019on insiste malgr\xE9 tout",ph:"Sois honn\xEAte"},{id:"e3",q:"Ton excuse pr\xE9f\xE9r\xE9e pour ne pas sortir ?",t:"L\u2019excuse pour ne pas sortir",ph:"\xAB Je suis fatigu\xE9 \xBB"},{id:"e4",q:"Un objet que tu gardes sans raison ?",t:"Un objet gard\xE9 sans raison",ph:"Un vieux ticket\u2026"},{id:"e5",q:"Le personnage de dessin anim\xE9 qui te ressemble ?",t:"Un personnage qui me ressemble",ph:"Dessin anim\xE9 ou anime"},{id:"e6",q:"Ton plus grand exploit totalement inutile ?",t:"Un exploit totalement inutile",ph:"47 nuggets d\u2019affil\xE9e"},{id:"e7",q:"Le truc le plus bizarre que tu as mang\xE9 ?",t:"Le truc le plus bizarre jamais mang\xE9",ph:"Volontairement ou pas"},{id:"e8",q:"La phrase que tu dis beaucoup trop ?",t:"Une phrase dite beaucoup trop souvent",ph:"Ton tic de langage"},{id:"e9",q:"O\xF9 tu partirais demain si c\u2019\xE9tait gratuit ?",t:"Un d\xE9part demain, gratuit",ph:"Un pays, une ville"},{id:"e10",q:"Ton pire rat\xE9 au sport ?",t:"Un gros rat\xE9 au sport",ph:"Le tapis de course\u2026"},{id:"e11",q:"Le surnom que tu d\xE9testes ?",t:"Un surnom d\xE9test\xE9",ph:"On ne le dira \xE0 personne"},{id:"e12",q:"Le truc que tu regardes sans l\u2019avouer ?",t:"Un programme regard\xE9 sans l\u2019avouer",ph:"S\xE9rie, \xE9mission, cha\xEEne"}],ff=[{c:"un truc \xE0 la f\xEAte foraine",w:["une grande roue","des autos tamponneuses","une barbe \xE0 papa","un train fant\xF4me","un trampoline","une p\xEAche aux canards","un clown","des montagnes russes"]},{c:"un v\xEAtement",w:["une doudoune","un cale\xE7on","des claquettes-chaussettes","un costard","un bonnet","une \xE9charpe","des lunettes de soleil","un jogging"]},{c:"un truc du lyc\xE9e",w:["la cantine","un prof \xE9nerv\xE9","un casier","une photocopieuse","un contr\xF4le surprise","un sac \xE0 dos trop lourd","le CDI","un tableau"]},{c:"un truc de la nature",w:["une cascade","un cactus","un champignon","une temp\xEAte","un arc-en-ciel","une toile d\u2019araign\xE9e","une montagne","un nid"]},{c:"un truc de film",w:["une course-poursuite","une explosion","un duel au sabre","un braquage","un baiser sous la pluie","un requin","un vaisseau spatial","une momie"]},{c:"un instrument",w:["une batterie","un violon","une guitare \xE9lectrique","un accord\xE9on","une trompette","un piano","un triangle","une cornemuse"]},{c:"une action",w:["faire des pompes","\xE9ternuer","dormir debout","p\xEAcher","faire la vaisselle","courir apr\xE8s un chien","soulever une barre","se brosser les dents"]},{c:"un b\xE2timent",w:["la tour Eiffel","un igloo","un ch\xE2teau fort","une pyramide","un phare","un moulin","une station-service","un stade"]}],pf=["Cinq saucissons secs sur six assiettes","La raclette rend riche en cornichons","Trois patates tristes trottent tr\xE8s t\xF4t","Un fromage fond, faut faire vite","Papa pique la peau du poulet","Le chat du chef chipe mon jambon","Dix doigts gras glissent sur la dalle","Je jure que je partage le fromage","Vingt voisins volent du vieux gruy\xE8re","Quatre cr\xEApes craquent dans la cuisine"],mf=["ont d\xE9j\xE0 fait semblant d\u2019avoir lu un livre ?","ont d\xE9j\xE0 pleur\xE9 devant un film cette ann\xE9e ?","ont d\xE9j\xE0 dit \xAB je suis en route \xBB depuis leur lit ?","chantent sous la douche ?","ont d\xE9j\xE0 parl\xE9 \xE0 un animal comme \xE0 un humain ?","ont plus de 5 000 photos dans leur t\xE9l\xE9phone ?","ont d\xE9j\xE0 mang\xE9 le repas de quelqu\u2019un d\u2019autre dans un frigo ?","ont peur des araign\xE9es ?","ont d\xE9j\xE0 rat\xE9 leur arr\xEAt en dormant ?","ont une mauvaise note qu\u2019ils n\u2019ont jamais avou\xE9e ?","ont d\xE9j\xE0 fait semblant de ne pas voir quelqu\u2019un dans la rue ?","dorment avec des chaussettes ?","ont d\xE9j\xE0 cass\xE9 un truc sans le dire ?","mettent le ketchup sur les p\xE2tes ?","ont d\xE9j\xE0 souri \xE0 quelqu\u2019un qui saluait une autre personne ?","ont d\xE9j\xE0 trich\xE9 \xE0 un jeu de soci\xE9t\xE9 ?","savent cuisiner un vrai plat ?","ont d\xE9j\xE0 dormi plus de 14 heures ?","croient aux extraterrestres ?","ont d\xE9j\xE0 cherch\xE9 leur t\xE9l\xE9phone en l\u2019ayant dans la main ?","ont menti pendant cette partie ?","reprendraient de la raclette maintenant ?","ont d\xE9j\xE0 \xE9cout\xE9 la m\xEAme chanson dix fois de suite ?","ont d\xE9j\xE0 pouss\xE9 une porte marqu\xE9e \xAB tirez \xBB cette semaine ?","ont d\xE9j\xE0 ri \xE0 une blague sans la comprendre ?","pr\xE9f\xE8rent l\u2019hiver \xE0 l\u2019\xE9t\xE9 ?","ont un compte secondaire ?"],gf=["Un fromage","Un animal de la ferme","Un truc rouge","Une marque de baskets","Un sport avec un ballon","Un truc dans une salle de bains","Un super-h\xE9ros","Un rappeur fran\xE7ais","Un pays chaud","Un truc qui pue","Une garniture de pizza","Un footballeur","Un truc qu\u2019on perd tout le temps","Un m\xE9tier dangereux","Une bonne excuse","Un manga ou un anime","Un truc qu\u2019on trouve \xE0 la plage","Un pr\xE9nom de grand-p\xE8re","Un fruit","Un truc froid","Un jeu vid\xE9o","Une mati\xE8re au lyc\xE9e","Un truc qui fait du bruit la nuit","Une couleur de voiture","Un l\xE9gume","Un truc qu\u2019on dit au t\xE9l\xE9phone","Un plat de cantine","Un muscle","Une ville d\u2019Europe","Un dessert"],_f=["un chat","un v\xE9lo","une maison","une voiture","un bonhomme de neige","un \xE9l\xE9phant","un visage qui rit","un poulet","un avion","une raclette","un dinosaure","un cheval","un ch\xE2teau","une main","un sapin de No\xEBl","un robot","un requin","un hamburger"],xf=[{q:"L\u2019animal national de l\u2019\xC9cosse est ___",r:"la licorne"},{q:"Le wombat est c\xE9l\xE8bre parce que ses crottes ont la forme de ___",r:"cubes"},{q:"En 1932, l\u2019arm\xE9e australienne a perdu une \xAB guerre \xBB contre ___",r:"des \xE9meus"},{q:"Nils Olav, grad\xE9 de la garde royale norv\xE9gienne, est en r\xE9alit\xE9 ___",r:"un manchot"},{q:"Le premier article scann\xE9 avec un code-barres, en 1974, \xE9tait un paquet de ___",r:"chewing-gums"},{q:"Les loutres de mer dorment en se tenant par ___",r:"la patte"},{q:"En Suisse, la loi interdit de poss\xE9der un seul ___, car il s\u2019ennuierait",r:"cochon d\u2019Inde"},{q:"Avant les jeux vid\xE9o, Nintendo fabriquait ___",r:"des cartes \xE0 jouer"},{q:"En nombre d\u2019exemplaires, Lego est le plus gros fabricant mondial de ___",r:"pneus"},{q:"Quand la Joconde a \xE9t\xE9 vol\xE9e en 1911, la police a interrog\xE9 ___",r:"Picasso"},{q:"Vers 1830, aux \xC9tats-Unis, le ketchup \xE9tait vendu comme ___",r:"un m\xE9dicament"},{q:"Une pieuvre poss\xE8de trois ___",r:"c\u0153urs"},{q:"\xC0 Talkeetna, en Alaska, le maire honoraire a longtemps \xE9t\xE9 ___",r:"un chat"},{q:"La Finlande organise un championnat du monde de lancer de ___",r:"t\xE9l\xE9phone portable"},{q:"Chaque ann\xE9e \xE0 Gloucester, en Angleterre, des gens d\xE9valent une colline en poursuivant ___",r:"un fromage"},{q:"Le papier bulle a \xE9t\xE9 invent\xE9 pour servir de ___",r:"papier peint"},{q:"La toute premi\xE8re webcam surveillait ___",r:"une cafeti\xE8re"},{q:"En 1947, des ing\xE9nieurs ont trouv\xE9 dans un ordinateur en panne ___",r:"un papillon de nuit"},{q:"L\u2019hymne national espagnol n\u2019a pas de ___",r:"paroles officielles"},{q:"En 1996, un \xE9tudiant am\xE9ricain a attaqu\xE9 Pepsi en justice pour obtenir ___",r:"un avion de chasse"},{q:"Le roi Charles VI de France \xE9tait persuad\xE9 d\u2019\xEAtre en ___",r:"verre"},{q:"En 1518, \xE0 Strasbourg, des centaines de personnes n\u2019arrivaient plus \xE0 arr\xEAter de ___",r:"danser"},{q:"Au XVIIIe si\xE8cle, de riches Anglais louaient ___ pour frimer en soir\xE9e",r:"un ananas"},{q:"Sur Mars, le coucher de soleil est ___",r:"bleu"},{q:"Au Japon, un repas de No\xEBl tr\xE8s populaire est ___",r:"du poulet KFC"},{q:"Au Danemark, au Nouvel An, on jette ___ sur la porte de ses amis",r:"de la vaisselle"},{q:"En Colombie, au Nouvel An, on fait le tour du quartier avec ___ pour voyager toute l\u2019ann\xE9e",r:"une valise vide"},{q:"La p\xE2te \xE0 modeler Play-Doh servait au d\xE9part \xE0 nettoyer ___",r:"le papier peint"}];var yu={id:"qui",name:"Qui de nous ?",short:"Votez pour la bonne personne",min:3,curses:["envers","brume","savon"],rules:"Une question, vingt secondes, un nom. Si tu votes comme la majorit\xE9, tu gagnes. Et si tu votes pour toi et que tu es \xE9lu, \xE7a rapporte double.",async run(n){U.meule.go("cote"),U.view("question"),N.line({state:"think"});for(let e of wn("qui",df,5,of)){let t=n();if(t.length<3)return;we("pense"),L.panel(`<div class="q"><h2 class="big">Qui de nous <span>${Pe(e)}</span></h2><p class="hint" id="n">Votez sur vos t\xE9l\xE9phones</p></div>`,"side"),L.fit(L.$(".big"),5.2,2.4),t.forEach(h=>{L.tag(h),U.chars.get(h.id).set("think")}),ge(`Qui de nous ${e}`,{mood:Oe(["normal","louche"])});let i=await N.ask(t,h=>({s:"choice",title:`Qui de nous ${e}`,cols:2,opts:t.map(d=>({v:d.id,label:d.name+(d===h?" (toi)":""),c:d.color}))}),{time:20,minimum:2.5,onAns:h=>{L.tag(h,{st:"ok"}),U.chars.get(h.id).set("hand")}}),s=new Map(t.map(h=>[h.id,[]]));for(let[h,d]of i)s.has(d)&&s.get(d).push(N.P(h));let r=[...s].map(([h,d])=>({p:N.P(h),v:d.filter(Boolean)})).filter(h=>h.p&&h.v.length).sort((h,d)=>d.v.length-h.v.length);if(!r.length){await ge("Personne n\u2019a vot\xE9. Bravo le courage.",{mood:"triste"});continue}let a=r[0].v.length,o=r.filter(h=>h.v.length===a);we("tension"),t.forEach(h=>{L.tag(h),U.chars.get(h.id).set("idle")}),L.panel(`<div class="q small"><h3>Qui de nous ${Pe(e)}</h3></div><div class="votes">${r.slice(0,4).map(h=>`<div class="vr" data-id="${h.p.id}">${Pt(h.p)}<b>${Pe(h.p.name)}</b><span class="vv">${h.v.map(d=>Pt(d,"mini")).join("")}</span></div>`).join("")}</div>`,"side");let l=L.$$(".vr");for(let h of l)h.style.visibility="hidden";ee.roul(),await j.sleep(.6);for(let h=l.length-1;h>=0;h--)l[h].style.visibility="",l[h].classList.add("in"),ee.pop(),await j.sleep(h?.45:.2);o.forEach(h=>{L.$(`[data-id="${h.p.id}"]`).classList.add("win"),U.chars.get(h.p.id).set("cheer")}),ee.tada(),U.burst(U.chars.get(o[0].p.id).pos.x,2.5,2.5,40);for(let[h,d]of i){let _=N.P(h);_&&o.some(g=>g.p.id===d)&&(N.give(_,d===h?240:120),L.tag(_,{txt:d===h?"+240":"+120",st:"up"}),d===h&&N.st(_,"lucide"))}for(let h of o)N.st(h.p,"elu");N.log.push({t:"elu",q:e,id:o[0].p.id,n:a});let c=o[0].p,u=t.length;await ge(o.length>1?`\xC9galit\xE9 ! ${Qt(o.slice(0,3).map(h=>h.p.name))}. Battez-vous.`:a===u?`${c.name}, \xE0 l\u2019unanimit\xE9. M\xEAme toi tu as vot\xE9 pour toi.`:Oe([`${c.name}, ${a} voix. Personne n\u2019est surpris.`,`${c.name} ! Le peuple a parl\xE9.`,`C\u2019est ${c.name}. On savait tous.`,`${c.name}, avec ${a} voix. Tu veux dire un mot ? Non.`]),{mood:"content"})}}};var yi=6.2,jt=2.2,es=12,Ss=Math.PI*2,vi;function Ox(){if(vi)return vi;let n=new at;U.s.add(n);let e=(a,o)=>new bt({color:a,...o});vi={g:n,w:[],arms:[]};let t=e("#D9812B"),i=e("#F7C948");for(let a=0;a<es;a++){let o=a/es*Ss,l=new Ot(yi,yi,1.1,8,1,!1,o,Ss/es),c=e(a%2?"#FFD564":"#FFCB45"),u=new at,h=new Ne(l,[t,c,i]);h.receiveShadow=!0,h.castShadow=!0,h.position.y=jt-.55,u.add(h);for(let d of[0,Ss/es]){let _=new Ne(new Zn(yi-.04,1.09),e("#F2BC36",{side:ln}));_.position.set(Math.sin(o+d)*yi/2,jt-.55,Math.cos(o+d)*yi/2),_.rotation.y=o+d-Math.PI/2,u.add(_)}n.add(u),vi.w.push({g:u,mat:c,base:c.color.clone(),a:o,up:!0,t:0})}let s=new Ne(new Ot(10.5,10,.5,48),e("#26262c"));s.position.y=.1,s.receiveShadow=!0,n.add(s),vi.hot=new Ne(new zr(0,10,48),new Ht({color:"#FF6A1F",transparent:!0,opacity:.55})),vi.hot.rotation.x=-Math.PI/2,vi.hot.position.y=.37,n.add(vi.hot);for(let a of[0,1]){let o=new at;o.position.y=jt+.42;let l=new yn(.3,yi-1.5,6,14,20),c=l.attributes.position;for(let h=0;h<c.count;h++){let d=c.getY(h),_=1+.1*Math.sin(d*6+Math.atan2(c.getZ(h),c.getX(h))*3);c.setXYZ(h,c.getX(h)*_,d,c.getZ(h)*_)}l.computeVertexNormals(),l.rotateX(Math.PI/2),l.translate(0,0,(yi-1.5)/2+.8);let u=new Ne(l,e("#5F8F2B"));u.castShadow=!0,o.add(u),n.add(o),vi.arms.push({p:o,a:a*Math.PI,w:0})}let r=new Ne(new vt(.75,18,14),e("#E3B768"));return r.position.y=jt+.3,r.castShadow=!0,n.add(r),vi}var Mu=(n,e)=>Math.floor((Math.atan2(n,e)+Ss)%Ss/Ss*es)%es,bu={id:"arene",name:"La meule qui fond",short:"Reste dessus. Pousse les autres.",min:2,action:!0,curses:["miroir","savon","envers"],rules:"Vous \xEAtes sur une meule qui fond. Les parts tombent dans le po\xEAlon une par une. Joystick pour courir, SAUT pour \xE9viter les cornichons g\xE9ants, et CHARGE pour pousser les copains. Le dernier debout gagne.",async run(n){let e=Ox();U.view("large");let t=[U.sets.table];t.forEach(i=>{i.visible=!1}),e.g.visible=!0,U.meule.go("haut"),L.tagsMode("tete");try{for(let i=0;i<3;i++){let s=n();if(s.length<2)return;e.w.forEach(v=>{v.up=!0,v.t=0,v.g.visible=!0,v.g.position.y=0,v.g.rotation.set(0,0,0),v.mat.color.copy(v.base)}),e.arms[0].w=.75,e.arms[1].w=0,e.arms[0].a=0,e.arms[1].a=Math.PI,e.arms[1].p.visible=!1,e.arms[0].p.visible=!0,U.cam([0,13.2,14.6],[0,1.7,.6],38,3);let r=0,a=s.map((v,M)=>{let E=M/s.length*Ss+.2,R=U.chars.get(v.id);return R.free=!0,R.floor=jt,R.goal=null,R.pos.set(Math.sin(E)*4.1,jt,Math.cos(E)*4.1),R.wantYaw=R.yaw=E+Math.PI,R.set("idle"),R.root.visible=!0,v.ev=[],v.in={},L.tag(v),{p:v,c:R,vx:0,vz:0,vy:0,cd:0,dash:0,stun:0,alive:!0,ai:0,hit:null,hitT:-9}});U.chars.forEach((v,M)=>{s.some(E=>E.id===M)||(v.root.visible=!1)});let o={s:"pad",kind:"stick",b1:"SAUT",b2:"CHARGE",title:"Reste sur le fromage"};N.uiAll(o,s),we("action"),L.panel(`<div class="cry">Manche ${i+1} sur 3</div>`,"mid"),ee.ding(),await j.sleep(1.1,!1);for(let v of["3","2","1"])L.panel(`<div class="cry num">${v}</div>`,"mid"),ee.tic(),await j.sleep(.65,!1);L.panel('<div class="cry">Poussez !</div>',"mid"),ee.tada(),setTimeout(()=>L.clear(),700);let l=j.t,c=[],u=7,h=a.length,d,_=new Promise(v=>{d=v}),g=v=>{v.alive=!1,h--,c.push(v),ee.splat(),ee.fonte(),U.burst(v.c.pos.x,.8,v.c.pos.z,26,5),U.shake=.8,v.c.root.visible=!1,L.tags.get(v.p.id).hide=!0,N.st(v.p,"plouf"),c.length===1&&N.st(v.p,"premier"),v.hit&&j.t-v.hitT<3&&v.hit!==v.p&&(N.give(v.hit,60),N.st(v.hit,"ko"),L.bulle(v.hit.id,`+60 ${v.p.name} dans le po\xEAlon`,1.8),v.p.bot||N.log.push({t:"ko",id:v.hit.id,v:v.p.id})),N.ui(v.p,{s:"pad",kind:"tap",b1:"POUSSE LES CORNICHONS",title:"Tu as fondu. Venge-toi : tapote pour les acc\xE9l\xE9rer !"}),v.p.ev=[]},x=v=>{let M=j.t-l,E=M>0;if(e.hot.material.opacity=.45+Math.sin(j.t*5)*.12,M>u){let w=e.w.filter(m=>m.up&&!m.t);if(w.length>3){let m=Oe(w);if(m.t=j.t,ee.tac(),M>26&&w.length>5){let y=Oe(w.filter(T=>T!==m));y.t=j.t}}u=M+Math.max(2.6,5-M*.05)}for(let w of e.w)if(w.t){let m=j.t-w.t;if(w.up){let y=Math.sin(m*14)>0;w.mat.color.set(y?"#FF7A2B":"#FFE08A"),w.g.position.y=Math.sin(m*40)*.03,m>2.3&&(w.up=!1,w.vy=0,ee.fonte(),U.shake=.5)}else w.g.visible&&(w.vy+=14*v,w.g.position.y-=w.vy*v,w.g.position.y<-4&&(w.g.visible=!1))}M>14&&!e.arms[1].p.visible&&(e.arms[1].p.visible=!0,e.arms[1].w=-.55,e.arms[1].a=e.arms[0].a+Math.PI),r=Math.max(0,r-v*.25);let R=1+M*.018+r;for(let w of e.arms)w.p.visible&&(w.a+=w.w*R*v*1.35,w.p.rotation.y=w.a);for(let w of a){let m=w.p,y=w.c;if(!w.alive){r=Math.min(.9,r+m.ev.length*.035),m.ev.length=0,m.bot&&Math.random()<v&&(r+=.02);continue}m.bot&&Bx(w,a,e,v),m.on||m.bot||(m.in={});let T=m.in.x||0,S=m.in.y||0,b=Math.hypot(T,S);b>1&&(T/=b,S/=b),w.cd-=v,w.dash-=v,w.stun-=v;let I=y.pos.y<=jt+.001&&e.w[Mu(y.pos.x,y.pos.z)].up&&Math.hypot(y.pos.x,y.pos.z)<yi+.1;for(;m.ev.length;){let O=m.ev.shift();if(O===1&&I&&w.vy<=0&&(w.vy=6.7,ee.boing()),O===2&&w.cd<=0){w.cd=1.5,w.dash=.24;let V=b>.2?Math.atan2(T,S):y.wantYaw;w.vx=Math.sin(V)*11,w.vz=Math.cos(V)*11,y.wantYaw=V,ee.woosh()}}if(w.stun<=0&&w.dash<=0){let O=I?34:14;w.vx+=T*O*v,w.vz+=S*O*v;let V=Math.hypot(w.vx,w.vz),z=4.7;if(V>z){let Y=Math.max(z/V,1-6*v);w.vx*=Y,w.vz*=Y}b<.15&&I&&(w.vx*=1-Math.min(1,9*v),w.vz*=1-Math.min(1,9*v))}else w.vx*=1-1.6*v,w.vz*=1-1.6*v;y.pos.x+=w.vx*v,y.pos.z+=w.vz*v;let P=Math.hypot(y.pos.x,y.pos.z);P<1.05&&y.pos.y<jt+1&&(y.pos.x*=1.05/(P||.01),y.pos.z*=1.05/(P||.01)),w.vy-=17*v,y.pos.y+=w.vy*v;let F=P<yi+.1&&e.w[Mu(y.pos.x,y.pos.z)].up;if(F&&y.pos.y<=jt&&y.pos.y>jt-.7&&(y.pos.y=jt,w.vy<-3&&(y.cur.sq=.75),w.vy=0),y.floor=F?jt:-9,!F&&y.pos.y<jt-.5&&!w.cry&&(w.cry=1,ee.chute()),y.pos.y<.5){g(w);continue}y.pos.y>=jt&&(w.cry=0),b>.15&&w.dash<=0&&(y.wantYaw=Math.atan2(T,S)),y.set(y.pos.y<jt-.3||w.stun>0?"fall":w.dash>0?"dash":y.pos.y>jt+.1?"cheer":b>.15?"run":"idle");for(let O of e.arms){if(!O.p.visible||y.pos.y>jt+.62||w.stun>.2||P<1||P>yi+.3)continue;let V=Math.atan2(y.pos.x,y.pos.z),z=V-O.a;if(z=Math.atan2(Math.sin(z),Math.cos(z)),Math.abs(z)*P<.62){let Y=Math.sign(O.w),$=Math.cos(V)*Y,ie=-Math.sin(V)*Y;w.vx=$*7+y.pos.x/P*4.2,w.vz=ie*7+y.pos.z/P*4.2,w.vy=4.6,w.stun=.55,w.hit=w.hit&&j.t-w.hitT<1?w.hit:null,ee.choc(),N.st(m,"cornichon"),m.bot||N.buzz(m,60)}}}for(let w=0;w<a.length;w++)for(let m=w+1;m<a.length;m++){let y=a[w],T=a[m];if(!y.alive||!T.alive)continue;let S=T.c.pos.x-y.c.pos.x,b=T.c.pos.z-y.c.pos.z,I=Math.hypot(S,b)||.01;if(I<.86&&Math.abs(y.c.pos.y-T.c.pos.y)<1.2){let P=S/I,F=b/I,O=(.86-I)/2;y.c.pos.x-=P*O,y.c.pos.z-=F*O,T.c.pos.x+=P*O,T.c.pos.z+=F*O;for(let[V,z,Y]of[[y,T,1],[T,y,-1]])V.dash>0&&!(z.stun>.25)&&(z.vx=P*Y*9.5,z.vz=F*Y*9.5,z.vy=2.6,z.stun=.45,z.hit=V.p,z.hitT=j.t,V.dash=0,V.vx*=.2,V.vz*=.2,ee.choc(),U.shake=Math.max(U.shake,.45),z.p.bot||N.buzz(z.p,90))}}(h<=1||M>80)&&d()};U.updaters.add(x),await _,U.updaters.delete(x),N.uiAll({s:"wait",title:"Regarde la t\xE9l\xE9",react:!0},s);let f=a.filter(v=>v.alive),p=[...f,...c.reverse()];p.forEach((v,M)=>{let E=v.alive?350:Math.round(300*(1-M/p.length));E>0&&N.give(v.p,E),v.g=E}),f.forEach(v=>{v.c.set("cheer"),v.c.wantYaw=0,N.st(v.p,"survie")}),we(null),ee.tada(),f[0]&&(U.cam([f[0].c.pos.x*.8,jt+3.2,f[0].c.pos.z+6.5],[f[0].c.pos.x,jt+1.2,f[0].c.pos.z],38,3),U.confetti(80,f[0].c.pos.x,6,f[0].c.pos.z,3)),L.panel(`<div class="cry">${f.length===1?f[0].p.name.replace(/</g,"")+" !":f.length?"Survivants !":"Tous fondus !"}</div>`,"mid haut"),await ge(f.length===1?Oe([`${f[0].p.name} reste debout. Les autres sont gratin\xE9s.`,`Victoire de ${f[0].p.name} ! \xC7a croustille en bas.`]):"Personne ne l\xE2che. Partage des points.",{mood:"content"}),await j.sleep(.6),L.clear()}}finally{e.g.visible=!1,t.forEach(i=>{i.visible=!0}),U.chars.forEach(i=>{i.free=!1,i.floor=0,i.pos.y=0,i.root.visible=!0});for(let i of L.tags.values())i.hide=!1;L.tagsMode("pied"),N.line({walk:!1}),U.view("centre"),U.cut()}}};function Bx(n,e,t,i){let s=n.c,r=n.p;n.ai-=i;let a=Mu(s.pos.x,s.pos.z),o=!t.w[a].up||t.w[a].t;if(n.ai<=0||o&&!n.flee){n.ai=se(.35,.9),n.flee=o;let x=(t.w.filter(p=>p.up&&!p.t).sort((p,v)=>vf(p,s)-vf(v,s))[0]||t.w[0]).a+Math.PI/es,f=se(2.6,4.4);if(n.tx=Math.sin(x)*f,n.tz=Math.cos(x)*f,!o&&Math.random()<.45){let p=Oe(e.filter(v=>v!==n&&v.alive));p&&(n.tx=p.c.pos.x,n.tz=p.c.pos.z,Math.hypot(n.tx-s.pos.x,n.tz-s.pos.z)<2.2&&r.ev.push(2))}}let l=n.tx-s.pos.x,c=n.tz-s.pos.z,u=Math.hypot(l,c);r.in=u>.3?{x:l/u,y:c/u}:{};let h=Math.atan2(s.pos.x,s.pos.z),d=Math.hypot(s.pos.x,s.pos.z);for(let _ of t.arms)if(_.p.visible){let g=(h-_.a)*Math.sign(_.w);g=Math.atan2(Math.sin(g),Math.cos(g)),g>0&&g*d<1.25&&Math.random()<i*9&&r.ev.push(1)}}var vf=(n,e)=>{let t=n.a+Math.PI/es;return Math.hypot(Math.sin(t)*3.6-e.pos.x,Math.cos(t)*3.6-e.pos.z)};var yf=(n,e,t=[])=>n.replace(/\{j\}/g,()=>{let i=e.filter(s=>!t.includes(s));return Oe(i.length?i:e).name}),zx=["(\xE9tait occup\xE9 \xE0 manger)","(a renvers\xE9 son po\xEAlon)","(cherche encore)","(plus de batterie, plus d\u2019id\xE9e)"],Su={id:"vannes",name:"Duel de vannes",short:"Compl\xE8te la phrase, fais rire la table",min:4,curses:["envers","brume","clavier"],rules:"Tu re\xE7ois un d\xE9but de phrase, et quelqu\u2019un d\u2019autre re\xE7oit le m\xEAme. \xC9crivez la meilleure b\xEAtise. Ensuite la table vote. Sois dr\xF4le, ou sois battu.",async run(n){let e=_t(n());if(e.length<4)return;U.meule.go("cote"),U.view("question"),N.line({state:"write"});let t=wn("vannes",uf,e.length,rf),i=e.length<8,s=[];if(i)for(let g=0;g<e.length;g++)s.push([e[g],e[(g+1)%e.length]]);else for(let g=0;g<e.length;g+=2)s.push(g+1<e.length?[e[g],e[g+1]]:[e[g],e[0]]);let r=s.map(g=>({a:g,q:yf(t.pop(),e,g),r:[]})),a=new Map(e.map(g=>[g.id,r.filter(x=>x.a.includes(g))]));we("pense"),L.panel('<div class="q"><h2 class="big">\xC9crivez votre meilleure b\xEAtise</h2><p class="hint">Les r\xE9ponses des autres arrivent d\xE8s que tout le monde a fini</p></div>',"side"),L.fit(L.$(".big"),5,3);let o=await N.ask(e,g=>({s:"text",items:a.get(g.id).map(x=>({q:x.q,ph:"Ta r\xE9ponse"})),max:70}),{time:45+30*a.get(e[0].id).length,onAns:g=>{L.tag(g,{st:"ok"}),U.chars.get(g.id)&&U.chars.get(g.id).set("dance")}});for(let g of e)a.get(g.id).forEach((x,f)=>{let p=o.get(g.id);x.r[x.a.indexOf(g)]=String(p&&p[f]||"").trim().slice(0,90)});U.meule.go("haut");for(let g of r){let x=n();N.line(),x.forEach(T=>L.tag(T)),g.a.forEach(T=>U.chars.get(T.id)&&U.chars.get(T.id).set("scared")),we("lobby"),L.panel(`<h2 class="vq">${Pe(g.q)}</h2><div class="duel"><div class="rep" id="r0"><p></p><div class="vv"></div></div><div class="rep" id="r1"><p></p><div class="vv"></div></div></div>`,"full"),L.fit(L.$(".vq"),3.6,2),await ge(g.q.replace(/_+/g,"\u2026"));let f=Math.random()<.5?[0,1]:[1,0];for(let T of[0,1]){let S=L.$("#r"+T);S.querySelector("p").textContent=g.r[f[T]]||Oe(zx),S.classList.add("in"),L.fit(S.querySelector("p"),3.4,1.6),ee.choc(),await j.sleep(g.r[f[T]]?1.7:.9)}let p=x.filter(T=>!g.a.includes(T)),v=await N.ask(p,()=>({s:"choice",title:"La plus dr\xF4le ?",cols:1,opts:f.map((T,S)=>({v:S,label:g.r[T]||"\u2026"}))}),{time:15,minimum:1.5,onAns:T=>L.tag(T,{st:"ok"})}),M=[[],[]];for(let[T,S]of v)M[S]&&M[S].push(N.P(T));let E=M[0].length+M[1].length;ee.roul(),await j.sleep(1);for(let T of[0,1]){let S=L.$("#r"+T),b=S.querySelector(".vv");for(let I of M[T].filter(Boolean))b.insertAdjacentHTML("beforeend",Pt(I,"mini")),ee.pop(),await j.sleep(.1)}let R=M[0].length===M[1].length?-1:M[0].length>M[1].length?0:1,w=R>=0&&!M[1-R].length&&E>1;for(let T of[0,1]){let S=g.a[f[T]],b=E&&g.r[f[T]]?Math.round(500*M[T].length/E)+(w&&T===R?200:0):0;b&&N.give(S,b),N.st(S,"rire",M[T].length);let I=L.$("#r"+T);I.insertAdjacentHTML("beforeend",`<div class="by">${Pt(S)}<b>${Pe(S.name)}</b><em>+${b}</em></div>`),T===R?I.classList.add("win"):R>=0&&I.classList.add("lose");let P=U.chars.get(S.id);P&&P.set(T===R?"cheer":R<0?"laugh":"sad"),g.r[f[T]]&&N.log.push({t:"vanne",q:g.q,r:g.r[f[T]],id:S.id,n:E?M[T].length/E:0})}ee[R<0?"boing":"bon"](),w&&(ee.tada(),U.confetti(120));let m=R>=0&&g.a[f[R]],y=R>=0&&g.a[f[1-R]];await ge(R<0?Oe(["\xC9galit\xE9. Aussi nuls l\u2019un que l\u2019autre.","\xC9galit\xE9 ! Partagez une patate."]):w?`Unanimit\xE9 ! ${m.name} \xE9crase ${y.name}.`:Oe([`${m.name} l\u2019emporte.`,`Point pour ${m.name}. ${y.name}, ressers-toi \xE0 manger.`,`Bien jou\xE9 ${m.name}.`]),{mood:R<0?"triste":"content"}),await j.sleep(.6)}if(e=n(),e.length<5)return;let l=yf(wn("finales",hf,1,af)[0],e);U.meule.go("cote"),we("action"),N.line({state:"write"}),e.forEach(g=>L.tag(g)),L.panel(`<div class="q"><h3>Derni\xE8re vanne, tout le monde sur la m\xEAme phrase</h3><h2 class="big">${Pe(l)}</h2></div>`,"side"),L.fit(L.$(".big"),4.6,2.4),ge(l.replace(/_+/g,"\u2026"));let c=await N.ask(e,()=>({s:"text",items:[{q:l,ph:"Ta r\xE9ponse"}],max:60}),{time:50,onAns:g=>L.tag(g,{st:"ok"})}),u=_t(e.filter(g=>c.get(g.id)&&String(c.get(g.id)[0]||"").trim()).map(g=>({p:g,r:String(c.get(g.id)[0]).trim().slice(0,80),v:[]})));if(u.length<2)return;U.meule.go("haut"),we("lobby"),L.panel(`<h2 class="vq">${Pe(l)}</h2><div class="mur n${u.length}">${u.map((g,x)=>`<div class="rep in" data-i="${x}"><p>${Pe(g.r)}</p><div class="vv"></div></div>`).join("")}</div>`,"full haute"),L.fit(L.$(".vq"),3,1.8),L.$$(".rep p").forEach(g=>L.fit(g,2.3,1.3)),ee.choc();let h=n();h.forEach(g=>L.tag(g)),ge("Votez pour la meilleure. Pas la v\xF4tre, bien s\xFBr.");let d=await N.ask(h,g=>({s:"choice",title:"La meilleure ?",cols:1,opts:u.map((x,f)=>({v:f,label:x.r,dis:x.p===g}))}),{time:28,minimum:3,onAns:g=>L.tag(g,{st:"ok"})});for(let[g,x]of d)u[x]&&u[x].p.id!==g&&u[x].v.push(N.P(g));ee.roul(),await j.sleep(1.3);let _=Math.max(1,...u.map(g=>g.v.length));u.forEach((g,x)=>{let f=L.$(`[data-i="${x}"]`);f.querySelector(".vv").innerHTML=g.v.filter(Boolean).map(M=>Pt(M,"mini")).join("");let p=g.v.length*130+(g.v.length===_?150:0);f.insertAdjacentHTML("beforeend",`<div class="by">${Pt(g.p)}<b>${Pe(g.p.name)}</b><em>+${p}</em></div>`),g.v.length===_&&f.classList.add("win"),N.give(g.p,p),N.st(g.p,"rire",g.v.length),N.log.push({t:"vanne",q:l,r:g.r,id:g.p.id,n:g.v.length/h.length});let v=U.chars.get(g.p.id);v&&v.set(g.v.length===_?"cheer":"idle")}),ee.tada(),U.confetti(120),await ge(`${u.filter(g=>g.v.length===_).map(g=>g.p.name).slice(0,2).join(" et ")}, comique officiel de la raclette !`,{mood:"content",hold:2.5})}};var wu={id:"fromage",name:"Le dernier fromage",short:"Partager ou voler ?",min:4,curses:["envers","brume","savon"],rules:n=>`Il reste du fromage. En secret, tu partages ou tu voles. S\u2019il y a ${n>=7?"un ou deux voleurs, ils raflent":"un seul voleur, il rafle"} tout. S\u2019il y en a plus, ils se font choper et les gentils se r\xE9galent. Avant, chacun peut jurer. On a le droit de mentir.`,async run(n){U.meule.go("cote"),U.view("question");let e=[1,1,2,3];for(let t=0;t<4;t++){let i=n(),s=i.length;if(s<3)return;let r=s>=7?2:1,a=s*60*e[t];N.line(),we("pense"),i.forEach(g=>L.tag(g)),L.panel(`<div class="pot"><h3>Manche ${t+1} sur 4</h3><div class="wheel"></div><h2 class="big">${a} points de fromage</h2><p class="hint">Est-ce que tu jures de partager ?</p></div>`,"side"),ge(t===0?"Premi\xE8re part. Qui jure de partager ?":t===3?"Derni\xE8re part, et elle est \xE9norme. Alors, on jure ?":Oe(["On remet \xE7a. Qui jure ?","Regardez-vous dans les yeux. Qui jure ?"]),{mood:"louche"});let o=await N.ask(i,()=>({s:"choice",title:"Tout le monde verra ta r\xE9ponse",cols:1,opts:[{v:1,label:"Je jure que je partage"},{v:0,label:"Je ne promets rien"}]}),{time:12,minimum:2,onAns:(g,x)=>{U.chars.get(g.id).set(x?"swear":"think"),L.bulle(g.id,x?"Je jure !":"Hmm\u2026",3)}});L.panel(`<div class="pot"><h3>Manche ${t+1} sur 4</h3><div class="wheel"></div><h2 class="big">${a} points de fromage</h2><p class="hint">Jusqu\u2019\xE0 ${r} voleur${r>1?"s":""} : ils prennent tout. Au-del\xE0 : ils se font choper.</p></div>`,"side"),i.forEach(g=>L.tag(g,{txt:o.get(g.id)===1?"a jur\xE9":null})),we("tension"),ge("Maintenant, en secret. Tu partages, ou tu voles ?",{mood:"louche"});let l=await N.ask(i,()=>({s:"choice",title:"Personne ne voit ton \xE9cran",sub:`${a} points \xE0 prendre`,cols:1,secret:!0,opts:[{v:"p",label:"Partager",c:7},{v:"v",label:"Voler",c:0}]}),{time:15,minimum:2,onAns:g=>L.tag(g,{st:"ok",txt:o.get(g.id)===1?"a jur\xE9":null})}),c=i.filter(g=>l.get(g.id)==="v"),u=i.filter(g=>!c.includes(g));i.forEach(g=>{L.tag(g),U.chars.get(g.id).set("scared")}),ee.roul(),await ge("R\xE9sultat\u2026",{mood:"choc"}),await j.sleep(.7),we(null);let h,d="content",_=c.filter(g=>o.get(g.id)===1);if(_.forEach(g=>N.st(g,"parjure")),c.forEach(g=>N.st(g,"vol")),c.length)if(c.length<=r){let g=Math.round(a/c.length);c.forEach(f=>{N.give(f,g),L.tag(f,{txt:"+"+g,st:"up"}),N.st(f,"casse")}),u.forEach(f=>{L.tag(f,{txt:"0",st:"down"})}),ee.stab(),d="choc";let x=Oe(c);h=_.length?`${Qt(_.map(f=>f.name))} ${_.length>1?"avaient jur\xE9":"avait jur\xE9"} ! Et ${_.length>1?"ils ont":"a"} tout vol\xE9. ${g} points.`:`${Qt(c.map(f=>f.name))} ${c.length>1?"raflent":"rafle"} tout. ${g} points${c.length>1?" chacun":""}.`,N.log.push({t:"vol",ids:c.map(f=>f.id),faux:_.map(f=>f.id),g})}else{let g=u.length?Math.round(a/Math.max(2,u.length)):0;c.forEach(x=>{N.give(x,-80),L.tag(x,{txt:"\u221280",st:"down"}),N.st(x,"chope")}),u.forEach(x=>{N.give(x,g),L.tag(x,{txt:"+"+g,st:"up"})}),ee.buzz(),h=`${c.length} voleurs ! Vous vous \xEAtes march\xE9 dessus. ${u.length?"Les gentils mangent tout.":"Personne ne mange. Bravo."}`}else{let g=Math.round(a/s*1.2);u.forEach(x=>{N.give(x,g),L.tag(x,{txt:"+"+g,st:"up"}),U.chars.get(x.id).set("dance")}),ee.tada(),U.confetti(120),h="Z\xE9ro voleur ! Je suis \xE9mu. Je fonds litt\xE9ralement."}c.length&&(c.forEach(g=>U.chars.get(g.id).set(c.length<=r?"cheer":"sad")),u.forEach(g=>U.chars.get(g.id).set(c.length<=r?"sad":"cheer"))),L.panel(`<div class="split"><div class="sv"><h3>${c.length?"Voleur"+(c.length>1?"s":""):"Aucun voleur"}</h3><div class="avs ${c.length>2?"m":""}">${c.map(g=>`<div class="who">${Pt(g,c.length>2?"":"xl")}<b>${Pe(g.name)}</b>${o.get(g.id)===1?"<em>avait jur\xE9</em>":""}</div>`).join("")||'<p class="hint">Incroyable</p>'}</div></div><div class="sp"><h3>Honn\xEAtes</h3><div class="avs s">${u.map(g=>Pt(g)).join("")}</div></div></div>`,"side"),await ge(h,{mood:d,hold:1.2})}}};var Mf=["#1c1c22","#E5341C","#2B5BFF","#F2A900","#3F9B3A","#F07FB0","#8C4B2A","#FFFFFF"];function Tu(n,e,t){let i=e.p;if(!(!i||i.length<2)){if(n.strokeStyle=n.fillStyle=Mf[e.c]||Mf[0],n.lineWidth=e.b*t,n.lineCap=n.lineJoin="round",n.beginPath(),i.length<4){n.arc(i[0]*t,i[1]*t,e.b*t/2,0,7),n.fill();return}n.moveTo(i[0]*t,i[1]*t);for(let s=2;s<i.length-2;s+=2)n.quadraticCurveTo(i[s]*t,i[s+1]*t,(i[s]+i[s+2])/2*t,(i[s+1]+i[s+3])/2*t);n.lineTo(i[i.length-2]*t,i[i.length-1]*t),n.stroke()}}function la(n){return!n||!Array.isArray(n.s)?{s:[]}:{s:n.s.slice(0,400).filter(e=>e&&Array.isArray(e.p)).map(e=>({c:e.c|0,b:Math.min(60,Math.max(1,+e.b||5)),p:e.p.slice(0,1600).map(t=>+t||0)}))}}function El(n,e,t=300){n.width=n.height=t;let i=n.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,t,t);for(let s of e&&e.s||[])Tu(i,s,t/300);return n}var Eu={id:"faussaire",name:"Le faussaire",short:"Un imposteur dessine au hasard",min:4,curses:["envers","pinceau","brume"],rules:n=>`Tout le monde dessine la m\xEAme chose. Sauf ${n>=8?"deux faussaires, qui ne savent":"un faussaire, qui ne sait"} pas quoi dessiner. Regardez les dessins, d\xE9battez, et votez. ${n>=8?"Les faussaires ne se connaissent pas.":""}`,async run(n){let e=wn("dessins",ff,2,lf),t=[];for(let i=0;i<2;i++){let s=n();if(s.length<4)return;let r=s.length>=8?2:1,a=e[i],o=Oe(a.w),l=s.filter(p=>!t.includes(p)),c=_t(l.length>=r?l:s).slice(0,r);t=c,U.meule.go("cote"),U.view("question"),N.line({state:"write"}),s.forEach(p=>L.tag(p)),we("pense"),L.panel('<div class="q"><h2 class="big">Dessinez ce que dit votre t\xE9l\xE9phone</h2><p class="hint">Cachez votre \xE9cran</p></div>',"side"),L.fit(L.$(".big"),5,3),ge(i?"Deuxi\xE8me tableau. Nouveau sujet, nouveaux menteurs.":"\xC0 vos doigts gras. Cachez bien votre \xE9cran.",{mood:"louche"});let u=await N.ask(s,p=>c.includes(p)?{s:"draw",title:"Tu es faussaire !",sub:`Les autres dessinent ${a.c}. Improvise.`,bad:!0}:{s:"draw",title:`Dessine : ${o}`,sub:r>1?"Deux faussaires ne connaissent pas le sujet":"Un faussaire ne conna\xEEt pas le sujet"},{time:60,onAns:p=>{L.tag(p,{st:"ok"}),U.chars.get(p.id).set("dance")}}),h=_t(s).map(p=>({p,d:la(u.get(p.id))}));h.forEach(p=>{p.d.s.length&&N.drawings.push({id:p.p.id,w:c.includes(p.p)?null:o,d:p.d})}),s=n(),U.meule.go("haut"),N.line(),we("tension"),s.forEach(p=>L.tag(p)),L.panel(`<h2 class="vq">Qui ne savait pas quoi dessiner ?</h2><div class="gal n${h.length}">${h.map((p,v)=>`<div class="toile" data-id="${p.p.id}"><canvas></canvas><b>${Pe(p.p.name)}</b><span class="vv"></span></div>`).join("")}</div>`,"full haute"),L.fit(L.$(".vq"),3,2);let d=L.$$(".toile");d.forEach(p=>p.classList.add("cache")),ge("Voici vos \u0153uvres.",{mood:"content"});for(let p=0;p<h.length;p++)El(d[p].querySelector("canvas"),h[p].d,420),d[p].classList.remove("cache"),ee.woosh(),await j.sleep(.55);await ge(Oe(["Je vois des chefs-d\u2019\u0153uvre, et je vois des mensonges. D\xE9battez.","Quelqu\u2019un a dessin\xE9 n\u2019importe quoi. D\xE9battez, puis votez."]),{mood:"louche"});let _=await N.ask(s,p=>({s:"choice",title:r>1?"Montre un des faussaires":"Qui est le faussaire ?",cols:2,opts:s.map(v=>({v:v.id,label:v.name,c:v.color,dis:v===p}))}),{time:50,minimum:6,onAns:p=>L.tag(p,{st:"ok"})}),g=new Map;for(let[p,v]of _)g.has(v)||g.set(v,[]),g.get(v).push(N.P(p));for(let[p,v]of g){let M=L.$(`[data-id="${p}"] .vv`);M&&(M.innerHTML=v.filter(Boolean).map(E=>Pt(E,"mini")).join(""))}ee.pop(),await ge(r>1?"Les deux faussaires \xE9taient\u2026":"Et le faussaire \xE9tait\u2026",{mood:"louche"}),ee.roul(),await j.sleep(1.2),we(null),ee.stab(),d.forEach(p=>{let v=c.some(M=>M.id===p.dataset.id);p.classList.add(v?"faux":"vrai")}),c.forEach(p=>{let v=U.chars.get(p.id);v&&v.set("scared")});let x=c.filter(p=>(g.get(p.id)||[]).length>=Math.max(2,Math.ceil(s.length*.3)));for(let p of s)c.some(v=>_.get(p.id)===v.id)&&(N.give(p,220),N.st(p,"flair"),L.tag(p,{txt:"+220",st:"up"}),U.chars.get(p.id).set("cheer"));for(let p of c){let v=s.length-1-(g.get(p.id)||[]).length,M=x.includes(p)?0:Math.min(600,v*70);M&&(N.give(p,M),L.tag(p,{txt:"+"+M,st:"up"}),N.st(p,"faussaire"),U.chars.get(p.id).set("cheer"))}await ge(x.length?`${Qt(c.map(p=>p.name))} ! ${x.length===c.length?"D\xE9masqu\xE9"+(c.length>1?"s":""):x[0].name+" est d\xE9masqu\xE9, mais pas l\u2019autre"}.`:`${Qt(c.map(p=>p.name))} ! ${c.length>1?"Et ils vous ont":"Et tu les as"} tous eus.`,{mood:"choc",hold:.8});let f=x.filter(p=>n().includes(p));if(f.length){let p=_t([o,..._t(a.w.filter(E=>E!==o)).slice(0,5)]);L.panel(`<div class="q"><h2 class="big">Derni\xE8re chance : c\u2019\xE9tait quoi, le sujet ?</h2><p class="hint">${Qt(f.map(E=>Pe(E.name)))} peut voler 300 points</p></div>`,"side"),U.meule.go("cote"),L.fit(L.$(".big"),4.6,2.6),we("tension"),ge("Derni\xE8re chance. Si tu trouves le sujet, tu voles trois cents points.");let v=await N.ask(f,()=>({s:"choice",title:"Quel \xE9tait le sujet ?",cols:1,opts:p.map(E=>({v:E,label:E}))}),{time:18,minimum:2}),M=f.filter(E=>v.get(E.id)===o);M.forEach(E=>{N.give(E,300),L.tag(E,{txt:"+300",st:"up"}),U.chars.get(E.id).set("dance")}),ee[M.length?"bon":"rat\xE9"](),L.panel(`<div class="q"><h3>Le sujet \xE9tait</h3><h2 class="big">${Pe(o)}</h2></div>`,"side"),L.fit(L.$(".big"),6,3),await ge(M.length?`${Qt(M.map(E=>E.name))} a trouv\xE9 : ${o}. Quelle arnaque.`:`Rat\xE9. C\u2019\xE9tait ${o}.`,{hold:1})}}}};var Ni=1600,Ui=900,lr=4,Al=Ni/lr,bf=Ui/lr,Cu={id:"fils",name:"Fils de fromage",short:"Ne touche aucun fil",min:2,action:!0,curses:["miroir","envers","savon"],rules:"Tu es une goutte de fromage fondu et tu laisses un fil derri\xE8re toi. Gauche ou droite, c\u2019est tout. Si tu touches un fil ou le bord, tu es cuit. Le dernier qui coule gagne.",async run(n){let e=L.panel('<canvas id="fils" width="1600" height="900"></canvas><canvas id="filt" width="1600" height="900"></canvas>',"plein"),t=e.querySelector("#fils"),i=t.getContext("2d"),s=e.querySelector("#filt").getContext("2d");L.tagsMode("non"),U.noRender=!0;let r=new Map,a=o=>{if(r.has(o.id))return r.get(o.id);let l=null;return o.av&&(l=new Image,l.src=o.av),r.set(o.id,l),l};try{for(let o=0;o<3;o++){let l=n();if(l.length<2)return;let c=new Uint16Array(Al*bf),u=new Float32Array(Al*bf);Gx(i),s.clearRect(0,0,Ni,Ui);let h=_t(l).map((R,w)=>{let m=w/l.length*6.283,y=270;return R.in={},a(R),{p:R,i:w+1,x:Ni/2+Math.cos(m)*y*1.9,y:Ui/2+Math.sin(m)*y,a:m+1.75+se(-.25,.25),alive:!0,li:kx(zt[R.color].c),gap:se(1,2.5),hist:[]}});N.uiAll({s:"pad",kind:"turn",title:"Tourne"},l),we("action"),Au(s,h,a,!0);let d=document.createElement("div");d.className="cry",e.append(d),d.textContent=`Manche ${o+1} sur 3`,ee.ding(),await j.sleep(1.4,!1);for(let R of["3","2","1"])d.textContent=R,ee.tic(),await j.sleep(.6,!1);d.remove(),ee.tada();let _=h.length,g,x=j.t,f=new Promise(R=>{g=R}),p=[],v=R=>{let w=Math.max(1,Math.ceil(R/.016)),m=R/w;for(let y=0;y<w;y++){let T=j.t-x,S=132+Math.min(95,T*2.1);xi(1+Math.min(.25,T*.004));for(let b of h){if(!b.alive)continue;b.p.bot&&Vx(b,c,u,m);let I=Wt(b.p.in.x||0,-1,1);b.a+=(Math.abs(I)>.25?Math.sign(I):0)*2.75*m;let P=b.x,F=b.y;b.x+=Math.cos(b.a)*S*m,b.y+=Math.sin(b.a)*S*m,b.gap-=m;let O=b.gap<0;if(b.gap<-.26&&(b.gap=se(1.4,3)),Sf(c,u,b,b.x+Math.cos(b.a)*9,b.y+Math.sin(b.a)*9)||b.x<10||b.y<10||b.x>Ni-10||b.y>Ui-10){b.alive=!1,_--,p.push(b),ee.splat();let V=zt[b.p.color].c;i.fillStyle=V;for(let z=0;z<9;z++){let Y=se(6.3),$=se(4,38);i.beginPath(),i.arc(b.x+Math.cos(Y)*$,b.y+Math.sin(Y)*$,se(3,10),0,7),i.fill()}h.forEach(z=>{z.alive&&N.give(z.p,28)}),b.p.bot||N.buzz(b.p,160),N.ui(b.p,{s:"wait",title:"Tu es cuit",sub:"Regarde les autres se d\xE9battre"}),_<=1&&g();continue}if(!O){i.lineCap="round",i.strokeStyle=zt[b.p.color].c,i.lineWidth=12,i.beginPath(),i.moveTo(P,F),i.lineTo(b.x,b.y),i.stroke(),i.strokeStyle=b.li,i.lineWidth=3,i.beginPath(),i.moveTo(P-2,F-2),i.lineTo(b.x-2,b.y-2),i.stroke();for(let V=-4;V<=4;V+=4){let z=(b.x+Math.cos(b.a+1.57)*V)/lr|0,Y=(b.y+Math.sin(b.a+1.57)*V)/lr|0,$=Y*Al+z;$>=0&&$<c.length&&(c[$]=b.i,u[$]=j.t)}}}}Au(s,h,a),j.t-x>90&&g()};U.updaters.add(v),await f,U.updaters.delete(v),we(null);let M=h.filter(R=>R.alive);M.forEach(R=>{N.give(R.p,160),N.st(R.p,"fil")}),ee.tada(),Au(s,h,a);let E=document.createElement("div");E.className="cry",E.textContent=M[0]?M[0].p.name+" !":"Match nul",e.append(E),N.wait(l),await ge(M[0]?Oe([`${M[0].p.name} file droit vers la victoire.`,`${M[0].p.name} ! Du grand art filant.`,`Et c\u2019est ${M[0].p.name}. Les autres font des grumeaux.`]):"Tous cuits en m\xEAme temps. Magnifique.",{mood:"content",hold:.8}),E.remove()}}finally{U.noRender=!1,L.clear(),L.tagsMode("pied")}}},kx=n=>{let e=parseInt(n.slice(1),16),t=i=>Math.round(i+(255-i)*.5);return`rgb(${t(e>>16)},${t(e>>8&255)},${t(e&255)})`};function Gx(n){n.fillStyle=De.creme,n.fillRect(0,0,Ni,Ui),n.fillStyle="rgba(255,140,170,.23)";for(let e=0;e<20;e+=2)n.fillRect(e*80,0,80,Ui);for(let e=0;e<12;e+=2)n.fillRect(0,e*80,Ni,80);n.strokeStyle=De.vert,n.lineWidth=16,n.strokeRect(4,4,Ni-8,Ui-8)}function Sf(n,e,t,i,s){let r=(s/lr|0)*Al+(i/lr|0),a=n[r];return a&&!(a===t.i&&j.t-e[r]<.3)}function Au(n,e,t,i){n.clearRect(0,0,Ni,Ui);for(let s of e){if(!s.alive)continue;let r=i?40:19,a=zt[s.p.color],o=t(s.p);n.save(),n.translate(s.x,s.y),(i||j.t<0)&&(n.strokeStyle=a.c,n.lineWidth=10,n.lineCap="round",n.beginPath(),n.moveTo(Math.cos(s.a)*48,Math.sin(s.a)*48),n.lineTo(Math.cos(s.a)*86,Math.sin(s.a)*86),n.stroke()),n.beginPath(),n.arc(0,0,r+4,0,7),n.fillStyle=a.c,n.fill(),n.save(),n.beginPath(),n.arc(0,0,r,0,7),n.clip(),o&&o.complete&&o.naturalWidth?n.drawImage(o,-r,-r,r*2,r*2):(n.fillStyle=De.creme,n.fill(),n.fillStyle=De.encre,n.font=`700 ${r*1.3}px "Bricolage Grotesque Variable", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(s.p.name.replace("Robot ","")[0],0,2)),n.restore(),n.font=`700 ${i?30:21}px "Bricolage Grotesque Variable", sans-serif`,n.textAlign="center",n.lineWidth=6,n.strokeStyle=De.creme,n.strokeText(s.p.name,0,-r-14),n.fillStyle=De.encre,n.fillText(s.p.name,0,-r-14),n.restore()}}function Vx(n,e,t,i){if(n.th=(n.th||0)-i,n.th>0)return;n.th=se(.05,.12);let s=l=>{for(let c=14;c<230;c+=10){let u=n.x+Math.cos(n.a+l)*c,h=n.y+Math.sin(n.a+l)*c;if(u<14||h<14||u>Ni-14||h>Ui-14||Sf(e,t,n,u,h))return c}return 230},r=s(0),a=Math.min(s(-.5),s(-.9)*1.3),o=Math.min(s(.5),s(.9)*1.3);n.p.in.x=r>150&&Math.random()<.8?Math.random()<.12?Oe([-1,1]):0:a>o?-1:1}var Ru=[...oa,...Tl],Pu={id:"dossiers",name:"Les dossiers secrets",short:"Qui a \xE9crit \xE7a ?",min:4,curses:["envers","brume","savon"],rules:"J\u2019ai lu vos dossiers secrets. Tous. Je vous lis une r\xE9ponse, et vous trouvez qui l\u2019a \xE9crite. L\u2019auteur gagne des points pour chaque personne qui se trompe, alors garde ton s\xE9rieux.",async run(n){let e=n();if(e.length<4)return;U.meule.go("cote"),U.view("question"),N.line();let t=e.filter(s=>Object.keys(s.dossier).length<1);if(t.length){we("pense"),e.forEach(a=>L.tag(a,{st:t.includes(a)?"":"ok"})),L.panel(`<div class="q"><h2 class="big">Il manque des dossiers</h2><p class="hint">${t.map(a=>Pe(a.name)).join(", ")}, r\xE9pondez sur vos t\xE9l\xE9phones</p></div>`,"side"),L.fit(L.$(".big"),5,3),ge("Certains dossiers sont vides. On r\xE9pare \xE7a.",{mood:"fache"});let s=new Map(t.map(a=>[a.id,_t(Ru).slice(0,2)])),r=await N.ask(t,a=>({s:"text",items:s.get(a.id).map(o=>({q:o.q,ph:o.ph||"Dis la v\xE9rit\xE9"})),max:80}),{time:60,onAns:a=>L.tag(a,{st:"ok"})});for(let a of t){let o=r.get(a.id)||[];s.get(a.id).forEach((l,c)=>{let u=String(o[c]||"").trim();u&&(a.dossier[l.id]=u)})}}let i=_t(e).map(s=>{let r=Object.keys(s.dossier).filter(o=>Ru.some(l=>l.id===o));if(!r.length)return null;let a=Oe(r);return{p:s,q:Ru.find(o=>o.id===a),r:s.dossier[a]}}).filter(Boolean).slice(0,8);for(let s of i){if(e=n(),e.length<3)return;if(!e.includes(s.p))continue;we("pense"),N.line({state:"think"}),e.forEach(u=>L.tag(u)),L.panel(`<div class="q"><h3>${Pe(s.q.t||s.q.q)}</h3><h2 class="big quote">\xAB ${Pe(s.r)} \xBB</h2><p class="hint">Qui a \xE9crit \xE7a ?</p></div>`,"side"),L.fit(L.$(".big"),4.6,2),ge(`${s.q.t||s.q.q} \u2026 \xAB ${s.r} \xBB`,{mood:Oe(["louche","choc"])});let r=await N.ask(e,u=>({s:"choice",title:u===s.p?"C\u2019est ta r\xE9ponse ! Vote pour brouiller les pistes":"Qui a \xE9crit \xE7a ?",cols:2,opts:e.map(h=>({v:h.id,label:h.name,c:h.color,dis:u!==s.p&&h===u}))}),{time:22,minimum:2.5,onAns:u=>L.tag(u,{st:"ok"})}),a=e.filter(u=>u!==s.p&&r.get(u.id)===s.p.id),o=e.filter(u=>u!==s.p&&r.has(u.id)&&!a.includes(u));we("tension"),e.forEach(u=>{L.tag(u),U.chars.get(u.id).set("scared")}),await ge(Oe(["Et la personne derri\xE8re cette phrase, c\u2019est\u2026","L\u2019auteur de ce dossier est\u2026","Roulement de patates\u2026"]),{mood:"louche"}),ee.roul(),await j.sleep(1.2),we(null),ee.stab();let l=U.chars.get(s.p.id);e.forEach(u=>U.chars.get(u.id).set("idle")),l.set("cheer"),U.burst(l.pos.x,2.6,2.6,50),a.forEach(u=>{N.give(u,180),L.tag(u,{txt:"+180",st:"up"}),U.chars.get(u.id).set("cheer")});let c=o.length*60;N.give(s.p,c),L.tag(s.p,{txt:"+"+c,st:"up"}),N.st(s.p,"mystere",o.length),a.forEach(u=>N.st(u,"flair")),L.panel(`<div class="q"><h3>\xAB ${Pe(s.r)} \xBB</h3><div class="hero">${Pt(s.p,"xxl")}<h2>${Pe(s.p.name)}</h2></div><p class="hint">${a.length?a.length+(a.length>1?" personnes ont":" personne a")+" trouv\xE9":"Personne n\u2019a trouv\xE9"}</p></div>`,"side"),N.log.push({t:"dossier",q:s.q.t||s.q.q,r:s.r,id:s.p.id}),await ge(a.length?a.length>o.length?`${s.p.name}, \xE9videmment. On te conna\xEEt trop bien.`:`${s.p.name} ! ${o.length>1?o.length+" personnes sont tomb\xE9es":"Quelqu\u2019un est tomb\xE9"} dans le panneau.`:`${s.p.name} ! Personne ne l\u2019a vu venir.`,{mood:a.length?"content":"choc",hold:.9})}}};var ws=(n,e=1)=>n.toFixed(e).replace(".",","),ts=[],Hx=new bt({color:"#FFCB45"}),Wx=new an(1.04,1,1.04),wf=n=>{for(let e of ts)e.y+=(e.h-e.y)*Math.min(1,n*5),e.m.scale.y=Math.max(.02,e.y),e.m.position.set(e.c.pos.x,e.y/2,e.c.pos.z),e.c.floor=e.y,e.c.pos.y<e.y&&(e.c.pos.y=e.y)};async function qx(n,e){let t=e.n||3;U.meule.go("haut"),L.tagsMode("tete"),U.updaters.add(wf);try{for(let i=0;i<t;i++){let s=n();if(s.length<2)return;let r=e.o(i),a=s.length,o=Math.min(1.45,13.2/Math.max(1,a-1));ts.forEach(M=>U.s.remove(M.m)),ts=[],s.forEach((M,E)=>{let R=U.chars.get(M.id);R.free=!1,R.floor=0,R.lockHead=!0,R.root.visible=!0,R.place((E-(a-1)/2)*o,.5).set("idle").face(0),M.live=void 0,L.tag(M,{txt:"\u2026"});let w=new Ne(Wx,Hx);w.castShadow=w.receiveShadow=!0,U.s.add(w),ts.push({p:M,c:R,m:w,h:.05,y:.05})}),U.cam([0,4.6,16.8],[0,3.1,0],38),i||U.cut(),we("action"),xi(1+i*.07),L.panel(`<div class="carte mince"><h1>${Pe(e.name)}</h1><h2>${Pe(r.say||e.short)}</h2><p>Manche ${i+1} sur ${t}</p></div>`,"titre"),(r.say||i)&&ge(r.say||Oe(["On recommence, en plus dur.","Plus vite, plus fort.","Encore. Et cette fois, r\xE9veillez-vous."]),{mood:"louche"});let l=r.cap||1,c=Rt(1,1e9),u=3,h=()=>{for(let M of ts){let E=M.p.live;if(E==null)continue;let R=e.lower&&!e.prog?Math.max(.08,1-E/l):E/l;M.h=.05+3*Math.min(1.12,Math.max(0,R)),L.tag(M.p,{txt:(e.fl||e.f)(E),st:M.p.fini?"up":""})}},d=0,_=M=>{(d+=M)>.12&&(d=0,h())};U.updaters.add(_),s.forEach(M=>{M.fini=!1,U.chars.get(M.id).set("dance")});let g=await N.ask(s,M=>({s:"mg",kind:e.kind,title:e.name,sub:r.sub||e.short,seed:c,lead:u,lower:e.lower,...r.d,bot:e.bot(i)}),{time:r.t+u*.9,onAns:(M,E)=>{M.fini=!0,e.prog?M.live=100:M.live=E,U.chars.get(M.id).set("cheer")}});U.updaters.delete(_),xi(1);let x=s.map(M=>({p:M,v:typeof g.get(M.id)=="number"?g.get(M.id):e.lower?1e6:0})).sort((M,E)=>e.lower?M.v-E.v:E.v-M.v),f=0,p=260+i*60;x.forEach((M,E)=>{E&&M.v!==x[E-1].v&&(f=E);let R=e.lower?M.v>=(e.nul||9e5):M.v<=0;M.g=R?0:Math.round(p*(1-f/a*.92)+(f===0?60:0)),M.rk=f;let w=ts.find(m=>m.p===M.p);w.h=.05+3.1*(1-f/a),N.give(M.p,M.g),L.tag(M.p,{txt:R?"rat\xE9":e.f(M.v),st:f===0&&!R?"up":""}),U.chars.get(M.p.id).set(f===0&&!R?"cheer":E===x.length-1?"sad":"idle"),f===0&&!R&&N.st(M.p,"defi")}),we("lobby"),ee.tada();let v=x.filter(M=>M.rk===0&&M.g>0);v[0]&&U.burst(U.chars.get(v[0].p.id).pos.x,4.6,1,50),L.panel(`<div class="carte mince"><h1>${v.length?Pe(Qt(v.slice(0,3).map(M=>M.p.name))):"Personne"} !</h1><h2>${v.length?Pe(e.f(v[0].v)):"M\xEAme pas un point"}</h2></div>`,"titre"),await ge(v.length?e.win?e.win(v[0].p.name,e.f(v[0].v),x[x.length-1].p.name):Oe([`${v[0].p.name} gagne la manche. ${x[x.length-1].p.name}, on en parle ?`,`${v[0].p.name}, avec ${e.f(v[0].v)}. Du grand art.`,`Bravo ${v[0].p.name}. ${x[x.length-1].p.name} ferme la marche.`]):"Z\xE9ro partout. Je vais me refaire fondre.",{mood:"content",hold:1})}}finally{U.updaters.delete(wf),ts.forEach(i=>{U.s.remove(i.m),i.c.floor=0,i.c.pos.y=0}),ts=[],L.clear(),L.tagsMode("pied"),xi(1),N.line({walk:!1}),U.view("question")}}var Mn=(n,e,t,i,s)=>({id:n,kind:n,name:e,short:t,rules:i,min:2,tel:!0,curses:["envers","brume","savon"],...s,run(r){return qx(r,this)}}),cr=n=>String(Math.round(n)),$x=n=>n>=9e3?"\u2026":`${Math.round(n)} ms`,Xx=n=>n>59e3?"\u2026":`${ws(n/1e3,2)} s`,Yx=n=>`${ws(n)} %`,Iu=[Mn("tape","Gonfle la saucisse","Tape le plus vite possible","Tapez sur votre t\xE9l\xE9phone comme si votre vie en d\xE9pendait. La plus grosse saucisse gagne. Deux pouces autoris\xE9s.",{f:cr,bot:n=>Rt(45,80)+n*14,o:n=>({t:8+n*3,cap:85+n*30,sub:`${8+n*3} secondes pour taper`})}),Mn("chrono","Sept secondes pile","Arr\xEAte le chrono \xE0 7,00","Le chrono d\xE9marre, puis il dispara\xEEt. Arr\xEAtez-le \xE0 sept secondes pile, dans votre t\xEAte. Interdit de compter tout haut pour embrouiller les autres. Enfin, non, c\u2019est autoris\xE9.",{lower:!0,nul:9e3,f:n=>`\xE0 ${ws(n/1e3,2)} s`,fl:()=>"stop",bot:()=>Rt(40,1800),o:()=>({t:14,cap:1500})}),Mn("reflexe","D\xE9gaine","Tape d\xE8s que c\u2019est vert","Quand l\u2019\xE9cran devient vert, vous tapez. Avant, c\u2019est trop t\xF4t, et \xE7a co\xFBte cher. Quatre essais par manche, on garde la moyenne.",{n:2,lower:!0,nul:900,f:$x,bot:()=>Rt(230,460),o:()=>({t:24,cap:900})}),Mn("taupe","Chasse au cornichon","Tape les cornichons, pas les tomates","Les cornichons sortent, vous les tapez. Le fromage vaut trois points. La tomate vous en retire deux.",{f:cr,bot:n=>Rt(18,42),o:n=>({t:18+n*3,cap:50})}),Mn("stroop","La couleur qui ment","Touche la couleur, pas le mot","Un mot s\u2019affiche. Vous touchez la couleur dans laquelle il est \xE9crit, pas ce qu\u2019il dit. Votre cerveau va fondre avant moi.",{f:cr,bot:()=>Rt(9,24),o:n=>({t:16+n*3,cap:28})}),Mn("calcul","Calcul gras","Trouve le bon r\xE9sultat","Du calcul mental. Oui, un vingt-trois d\xE9cembre. Une bonne r\xE9ponse, un point. Une erreur, moins un.",{n:2,f:cr,bot:()=>Rt(5,14),o:n=>({t:24,cap:17})}),Mn("simon","Simon le saucisson","Retiens la suite de couleurs","Regardez les couleurs s\u2019allumer, puis refaites la m\xEAme suite. Elle s\u2019allonge \xE0 chaque fois. La plus longue m\xE9moire gagne.",{n:2,f:n=>`${n} de suite`,bot:()=>Rt(3,9),o:n=>({t:55,cap:11})}),Mn("ordre","De 1 \xE0 16","Tape les nombres dans l\u2019ordre","Seize nombres m\xE9lang\xE9s. Vous les tapez dans l\u2019ordre, le plus vite possible. Un enfant de cinq ans y arrive, donc courage.",{prog:!0,lower:!0,nul:59e3,f:Xx,fl:n=>`${Math.min(16,n)}`,bot:()=>Rt(9500,21e3),o:()=>({t:34,cap:16})}),Mn("attrape","Pluie de fromage","Attrape tout, sauf les oignons","Il pleut du fromage. Glissez votre assiette pour le rattraper. Le lard vaut double. L\u2019oignon vous fait pleurer, moins trois.",{f:cr,bot:()=>Rt(14,38),o:n=>({t:20+n*3,cap:45})}),Mn("cercle","La meule parfaite","Trace un rond parfait","Tracez un cercle parfait, au doigt, d\u2019un seul trait. Trois essais par manche, je garde le meilleur. Je suis rond, donc je suis tr\xE8s exigeant.",{n:2,f:Yx,bot:()=>se(62,95),o:()=>({t:26,cap:100})}),Mn("coupe","Moiti\xE9-moiti\xE9","Coupe en deux parts \xE9gales","Une part de fromage bizarre, un couteau. Coupez-la en deux moiti\xE9s exactement \xE9gales. Le plus pr\xE9cis gagne.",{n:2,lower:!0,nul:49,f:n=>`\xE0 ${ws(n)} %`,bot:()=>se(1,11),o:()=>({t:30,cap:16})}),Mn("empile","La tour de tranches","Empile sans d\xE9passer","Les tranches glissent, vous tapez pour les poser. Ce qui d\xE9passe tombe. La plus haute tour gagne.",{f:n=>`${n} \xE9tages`,fl:cr,bot:()=>Rt(5,19),o:n=>({t:32,cap:22})}),Mn("verre","Pile au trait","Verse et arr\xEAte-toi au trait","Maintenez pour verser le fromage, l\xE2chez pile au trait. Attention, \xE7a acc\xE9l\xE8re. Si \xE7a d\xE9borde, c\u2019est vous qui nettoyez.",{lower:!0,nul:59,f:n=>`\xE0 ${ws(n)} %`,bot:()=>se(1,14),o:()=>({t:26,cap:20})}),Mn("frappe","Dict\xE9e \xE9clair","Recopie la phrase le plus vite","Une phrase s\u2019affiche. Vous la recopiez le plus vite possible, sans faute. Les accents et les majuscules, je m\u2019en fiche.",{prog:!0,lower:!0,nul:89e3,curses:["envers","brume"],f:n=>n>89e3?"pas fini":`${ws(n/1e3)} s`,fl:n=>`${Math.round(n)} %`,bot:()=>Rt(11e3,26e3),o:()=>({t:42,cap:100,d:{txt:wn("frappe",pf)[0]}})}),Mn("suis","Colle au fromage","Garde ton doigt dessus","Le fromage bouge. Votre doigt reste dessus, co\xFBte que co\xFBte. Il va de plus en plus vite et il r\xE9tr\xE9cit.",{f:n=>`${ws(n)} s`,bot:()=>se(8,17),o:n=>({t:18+n*2,cap:20+n*2})})];var Dt=7.4,Nt=4.4,Es=(n,e)=>new bt({color:n,...e}),ua=(n,e="")=>L.panel(`<div class="cry ${e}">${Pe(n)}</div>`,"mid haut"),Tf=n=>{for(let[e,t,i,s]of[[16.4,.22,0,-5],[16.4,.22,0,5],[.22,10.2,-8.1,0],[.22,10.2,8.1,0]]){let r=new Ne(new an(e,.3,t),Es(De.tomate));r.position.set(i,.12,s),r.castShadow=!0,n.add(r)}};async function Jx(n,e,t,i){let s=new at;U.s.add(s),Tf(s);let r={grp:s,l:n,m:t,t:0,over:!1,say:ua},a,o=new Promise(f=>{a=f}),l=r.F=n.map((f,p)=>{let v=p/n.length*6.283,M=U.chars.get(f.id);return M.free=!1,M.floor=0,M.goal=null,M.spin=0,M.lockHead=!0,M.root.visible=!0,M.place(Math.cos(v)*5,Math.sin(v)*3.2+.3).set("idle").face(0),f.ev=[],f.in={},L.tag(f),{p:f,c:M,vx:0,vz:0,cd:0,dash:0,stun:0,alive:!0,pts:0,sp:1,ai:0}});U.chars.forEach((f,p)=>{n.some(v=>v.id===p)||(f.root.visible=!1)}),U.cam(e.cam||[0,14.2,11.4],[0,.3,-.05],38,3),r.end=a,r.out=(f,p)=>{f.alive&&(f.alive=!1,f.rank=l.filter(v=>v.alive).length,ee.splat(),U.burst(f.c.pos.x,1,f.c.pos.z,24,4),U.shake=Math.max(U.shake,.5),f.c.root.visible=!1,L.tags.get(f.p.id).hide=!0,N.buzz(f.p,180),N.ui(f.p,{s:"wait",title:p||"\xC9limin\xE9",sub:"Bombarde les autres en attendant",react:!0}),l.filter(v=>v.alive).length<=(e.last||1)&&setTimeout(a,300))},r.left=()=>l.filter(f=>f.alive),e.init&&e.init(r);let c=e.pad||(()=>({s:"pad",kind:"stick",b1:"CHARGE",t1:2,title:e.short}));l.forEach(f=>N.ui(f.p,c(f,r))),we("action"),L.panel(`<div class="cry">Manche ${t+1} sur ${i}</div>`,"mid"),ee.ding(),await j.sleep(1.2,!1);for(let f of["3","2","1"])L.panel(`<div class="cry num">${f}</div>`,"mid"),ee.tic(),await j.sleep(.6,!1);L.clear(),ee.tada(),e.go&&e.go(r);let u=j.t,h=e.time?e.time(r):60;e.clock!==!1&&L.timer(u+h,h);let d=f=>{r.t=j.t-u;for(let p of l){if(!p.alive)continue;let v=p.p,M=p.c;if(v.bot){p.ai-=f,p.ai<=0&&(p.ai=se(.25,.7),p.goal=e.ia?e.ia(p,r):{x:se(-Dt,Dt),z:se(-Nt,Nt)});let m=p.goal,y=m?m.x-M.pos.x:0,T=m?m.z-M.pos.z:0,S=Math.hypot(y,T);v.in=S>.25?{x:y/S,y:T/S}:{},Math.random()<f*.25&&v.ev.push(2)}v.on||v.bot||(v.in={});let E=v.in.x||0,R=v.in.y||0,w=Math.hypot(E,R);if(w>1&&(E/=w,R/=w),p.cd-=f,p.dash-=f,p.stun-=f,p.lock){v.ev.length=0,M.set("dance"),p.vx=p.vz=0;continue}for(;v.ev.length;)if(v.ev.shift()===2&&p.cd<=0&&p.stun<=0){p.cd=1.7,p.dash=.22;let m=w>.2?Math.atan2(E,R):M.wantYaw;p.vx=Math.sin(m)*11.5,p.vz=Math.cos(m)*11.5,ee.woosh()}if(p.stun<=0&&p.dash<=0){let m=5*p.sp;p.vx+=(E*m-p.vx)*Math.min(1,f*11),p.vz+=(R*m-p.vz)*Math.min(1,f*11)}else p.vx*=1-2*f,p.vz*=1-2*f;M.pos.x+=p.vx*f,M.pos.z+=p.vz*f,(M.pos.x<-Dt||M.pos.x>Dt)&&(M.pos.x=Wt(M.pos.x,-Dt,Dt),p.vx*=-.4),(M.pos.z<-Nt||M.pos.z>Nt)&&(M.pos.z=Wt(M.pos.z,-Nt,Nt),p.vz*=-.4),w>.15&&p.dash<=0&&(M.wantYaw=Math.atan2(E,R)),M.set(p.stun>0?"fall":p.dash>0?"dash":w>.15?"run":"idle")}for(let p=0;p<l.length;p++)for(let v=p+1;v<l.length;v++){let M=l[p],E=l[v];if(!M.alive||!E.alive)continue;let R=E.c.pos.x-M.c.pos.x,w=E.c.pos.z-M.c.pos.z,m=Math.hypot(R,w)||.01;if(m>.86)continue;let y=R/m,T=w/m,S=(.86-m)/(M.lock||E.lock?1:2);M.lock||(M.c.pos.x-=y*S,M.c.pos.z-=T*S),E.lock||(E.c.pos.x+=y*S,E.c.pos.z+=T*S),e.touch&&e.touch(M,E,r);for(let[b,I,P]of[[M,E,1],[E,M,-1]])b.dash>0&&!I.lock&&I.stun<=.2&&(I.vx=y*P*9,I.vz=T*P*9,I.stun=.42,I.c.jump(3),b.dash=0,b.vx*=.2,b.vz*=.2,ee.choc(),U.shake=Math.max(U.shake,.35),N.buzz(I.p,80),N.st(b.p,"bouscule"),e.hit&&e.hit(b,I,r))}e.step(f,r),r.t>h&&a()};U.updaters.add(d),await o,U.updaters.delete(d),r.over=!0,L.timer(0),we(null),ee.tada(),N.wait(n),l.forEach(f=>{f.lock=!1}),e.fin&&e.fin(r);let _=e.elim?l.slice().sort((f,p)=>p.alive-f.alive||(f.rank??0)-(p.rank??0)):l.slice().sort((f,p)=>p.pts-f.pts),g=0;_.forEach((f,p)=>{let v=_[p-1];p&&(e.elim?!(f.alive&&v.alive)&&f.rank!==v.rank:f.pts!==v.pts)&&(g=p),f.rk=g,f.g=!e.elim&&f.pts<=0?0:Math.round((280+t*50)*(1-g/l.length*.95)+(g?0:60)),N.give(f.p,f.g)});let x=_.filter(f=>f.rk===0&&f.g>0);x.forEach(f=>{f.c.root.visible=!0,f.c.set("cheer"),f.c.face(0),N.st(f.p,"defi")}),l.forEach(f=>{L.tags.get(f.p.id).hide=!f.alive,L.tag(f.p,{txt:e.score?e.score(f):"+"+f.g,st:f.rk?"":"up"}).hide=!f.alive&&f.rk>0}),x[0]&&U.burst(x[0].c.pos.x,2.2,x[0].c.pos.z,60),ua(x.length?Qt(x.slice(0,2).map(f=>f.p.name))+(x.length>2?"\u2026":"")+" !":"\xC9galit\xE9 !"),await ge(e.bravo?e.bravo(x,_,r):x.length===1?Oe([`${x[0].p.name} gagne la manche.`,`Et c\u2019est ${x[0].p.name} ! Les autres, \xE0 la plonge.`,`${x[0].p.name}, intouchable.`]):`Bravo \xE0 ${Qt(x.slice(0,3).map(f=>f.p.name))}.`,{mood:"content",hold:.9}),L.clear(),U.s.remove(s),s.traverse(f=>{f.geometry&&f.geometry.dispose()})}var Ts=(n,e,t,i,s)=>({id:n,name:e,short:t,rules:i,min:3,action:!0,curses:["miroir","envers","savon"],async run(r){let a=s.n||3;U.sets.table.visible=!1,U.meule.go("haut"),L.tagsMode("tete");try{for(let o=0;o<a;o++){let l=r();if(l.length<2)return;await Jx(l,{short:t,...s},o,a)}}finally{U.floor.material.color.set("#fff"),U.sets.table.visible=!0,U.chars.forEach(o=>{o.free=!1,o.floor=0,o.pos.y=0,o.root.visible=!0,o.root.scale.setScalar(1)});for(let o of L.tags.values())o.hide=!1;L.tagsMode("pied"),N.line({walk:!1}),U.view("centre"),U.cut()}}}),ca=(n,e,t)=>{let i=new Ne(new Bn(n,36),new Ht({color:e,transparent:!0,opacity:1,...t}));return i.rotation.x=-Math.PI/2,i},mn=(n,e,t)=>Math.hypot(n.c.pos.x-e,n.c.pos.z-t),Cl=[["ROUGE","#FF4B2B"],["BLEU","#2B5BFF"],["JAUNE","#FFC800"],["VERT","#3F9B3A"]],Rl=[Ts("chaises","Les assiettes musicales","Saute sur une assiette quand la musique s\u2019arr\xEAte","Les chaises musicales, en version raclette. Tant que la musique joue, promenez-vous. D\xE8s qu\u2019elle s\u2019arr\xEAte, des assiettes tombent. Une assiette, une personne. Les autres mangent debout, dehors.",{n:2,elim:!0,clock:!1,time:()=>200,init(n){n.ph="m",n.at=se(3,6),n.pl=[]},ia:(n,e)=>{if(e.ph==="m")return{x:se(-5,5),z:se(-3.5,3.5)};let t=e.pl.filter(i=>!i.by).sort((i,s)=>mn(n,i.x,i.z)-mn(n,s.x,s.z));return n.ai=.2,t[0]},step(n,e){let t=e.left();if(e.ph==="m"){if(e.t>e.at){e.ph="s",we(null),ee.stab(),ua("Stop !","rouge");let i=Math.max(1,t.length-Math.max(1,Math.round(t.length*.3)));for(let s=0;s<i;s++){let r,a,o=0;do r=se(-6.4,6.4),a=se(-3.5,3.6);while(o++<60&&e.pl.some(h=>Math.hypot(h.x-r,h.z-a)<1.9));let l=new at,c=new Ne(new Ot(.85,.6,.16,28),Es("#fff")),u=ca(.55,De.beurre);c.castShadow=!0,c.position.y=.08,u.position.y=.17,l.add(c,u),l.position.set(r,7+s*.3,a),e.grp.add(l),e.pl.push({x:r,z:a,g:l,by:null})}e.lim=e.t+7}}else if(e.ph==="s"){for(let i of e.pl)i.g.position.y=Math.max(0,i.g.position.y-n*26);for(let i of e.pl)if(!i.by&&i.g.position.y<.1){for(let s of t)if(!s.lock&&mn(s,i.x,i.z)<.72){i.by=s,s.lock=!0,s.c.pos.x=i.x,s.c.pos.z=i.z,ee.pop(),s.c.jump(3.4),L.tag(s.p,{st:"ok"});break}}(e.pl.every(i=>i.by)||e.t>e.lim)&&(e.ph="f",t.filter(i=>!i.lock).forEach(i=>e.out(i,"Plus d\u2019assiette")),e.nx=e.t+1.6)}else e.t>e.nx&&!e.over&&(e.pl.forEach(i=>e.grp.remove(i.g)),e.pl=[],t.forEach(i=>{i.lock=!1,L.tag(i.p)}),L.clear(),e.ph="m",e.at=e.t+se(2.5,5.5),we("action"),xi(1.1))}}),Ts("couleurs","Le sol fond","Cours sur la bonne couleur","Je crie une couleur, vous courez dessus. Tout le reste fond et dispara\xEEt. C\u2019est simple. Vous allez quand m\xEAme tomber.",{n:2,elim:!0,clock:!1,time:()=>120,init(n){n.ti=[];let e=7,t=4,i=15.6/e,s=9.6/t;for(let r=0;r<e;r++)for(let a=0;a<t;a++){let o=new Ne(new an(i-.06,.2,s-.06),Es("#fff"));o.position.set((r-(e-1)/2)*i,-.06,(a-(t-1)/2)*s),o.receiveShadow=!0,n.grp.add(o),n.ti.push({q:o,i:r,j:a})}n.w=i,n.h=s,n.mix=()=>{let r=_t(n.ti.map((a,o)=>o%4));n.ti.forEach((a,o)=>{a.k=r[o],a.q.material.color.set(Cl[a.k][1]),a.q.visible=!0,a.q.position.y=-.06})},n.mix(),U.floor.material.color.set("#5b2413"),n.ph="a",n.at=1.5,n.tour=0,n.tile=(r,a)=>n.ti.find(o=>Math.abs(o.q.position.x-r)<=i/2&&Math.abs(o.q.position.z-a)<=s/2)},ia:(n,e)=>{if(e.ph!=="b")return{x:se(-6,6),z:se(-3.5,3.5)};if(n.ai=.5,Math.random()<.12)return n.goal;let t=e.ti.filter(i=>i.k===e.k).sort((i,s)=>mn(n,i.q.position.x,i.q.position.z)-mn(n,s.q.position.x,s.q.position.z));return{x:t[0].q.position.x+se(-.4,.4),z:t[0].q.position.z+se(-.4,.4)}},step(n,e){e.ph==="a"&&e.t>e.at?(e.k=Rt(0,3),e.ph="b",e.dl=Math.max(1.35,3.4-e.tour*.32),e.at=e.t+e.dl,L.panel(`<div class="cry" style="color:${Cl[e.k][1]};-webkit-text-stroke-color:#fff">${Cl[e.k][0]}</div>`,"mid haut"),ee.ding(),e.tour<3&&ge(Cl[e.k][0].toLowerCase(),{mood:"choc"})):e.ph==="b"&&e.t>e.at?(e.ph="c",e.at=e.t+1.5,ee.fonte(),U.shake=.7,e.ti.forEach(t=>{t.k!==e.k&&(t.q.visible=!1)})):e.ph==="c"&&(e.left().forEach(t=>{let i=e.tile(t.c.pos.x,t.c.pos.z);(!i||!i.q.visible)&&e.out(t,"Tu as fondu")}),e.t>e.at&&!e.over&&(e.tour++,e.mix(),L.clear(),e.ph="a",e.at=e.t+.9,e.tour>=11&&e.end()))}}),Ts("esquive","Averse d\u2019olives","\xC9vite les ombres","Il pleut des olives g\xE9antes. Regardez les ombres au sol, et ne restez pas dessous. Il en tombe de plus en plus.",{elim:!0,time:()=>48,init(n){n.ol=[],n.nx=.5,n.gm=new vt(.62,18,14)},ia:(n,e)=>{n.ai=.15;let t=e.ol.find(i=>mn(n,i.x,i.z)<1.5&&i.y<11);return t&&Math.random()<.86?{x:n.c.pos.x+(n.c.pos.x-t.x||.3)*4,z:n.c.pos.z+(n.c.pos.z-t.z||.3)*4}:Math.random()<.1?{x:se(-5,5),z:se(-3,3)}:n.goal},step(n,e){if(e.nx-=n,e.nx<0){e.nx=Math.max(.1,.62-e.t*.013-e.m*.06);let t=Oe(e.left()),i=Math.random()<.45&&t,s=Wt(i?t.c.pos.x+se(-.8,.8):se(-Dt,Dt),-Dt,Dt),r=Wt(i?t.c.pos.z+se(-.8,.8):se(-Nt,Nt),-Nt,Nt),a=new Ne(e.gm,Es(Oe(["#4E6B1F","#2D2A3A","#6B8E23"]))),o=ca(.72,"#5a1030",{opacity:0});a.castShadow=!1,a.position.set(s,16,r),o.position.set(s,.03,r),e.grp.add(a,o),e.ol.push({m:a,s:o,x:s,z:r,y:16,v:9+e.t*.16})}e.ol=e.ol.filter(t=>{t.y-=t.v*n,t.m.position.y=t.y;let i=Wt(1-t.y/16,0,1);return t.s.material.opacity=.15+i*.55,t.s.scale.setScalar(.35+i*.75),t.y<1.5&&!t.h&&(t.h=1,e.left().forEach(s=>{mn(s,t.x,t.z)<1&&e.out(s,"\xC9crabouill\xE9 par une olive")}),ee.choc()),t.y>.4?!0:(U.burst(t.x,.4,t.z,6,3),e.grp.remove(t.m,t.s),!1)})}}),Ts("peinture","Repeins la nappe","Mets ta couleur partout","Partout o\xF9 vous passez, la nappe prend votre couleur. \xC0 la fin, la plus grande surface gagne. On a le droit de repasser sur les autres, et c\u2019est m\xEAme le but.",{n:2,time:()=>32,init(n){n.cv=document.createElement("canvas"),n.cv.width=624,n.cv.height=384,n.x=n.cv.getContext("2d",{willReadFrequently:!0}),n.x.fillStyle=De.creme,n.x.fillRect(0,0,624,384),n.tx=new Jn(n.cv),n.tx.colorSpace=Bt;let e=new Ne(new Zn(15.6,9.6),new bt({map:n.tx}));e.rotation.x=-Math.PI/2,e.position.y=.02,e.receiveShadow=!0,n.grp.add(e),n.nx=.8,n.rgb=n.F.map(t=>{let i=parseInt(zt[t.p.color].c.slice(1),16);return[i>>16,i>>8&255,i&255]}),n.cnt=()=>{let t=n.x.getImageData(0,0,624,384).data,i=n.F.map(()=>0),s=0;for(let r=0;r<t.length;r+=52){s++;for(let a=0;a<n.rgb.length;a++){let o=n.rgb[a];if(Math.abs(t[r]-o[0])+Math.abs(t[r+1]-o[1])+Math.abs(t[r+2]-o[2])<12){i[a]++;break}}}n.F.forEach((r,a)=>{r.pts=Math.round(i[a]/s*1e3)/10})}},ia:(n,e)=>(n.ai=se(.4,1.1),{x:se(-Dt,Dt),z:se(-Nt,Nt)}),score:n=>`${n.pts.toFixed(1).replace(".",",")} %`,step(n,e){for(let t of e.F)e.x.fillStyle=zt[t.p.color].c,e.x.beginPath(),e.x.arc((t.c.pos.x+7.8)*40,(t.c.pos.z+4.8)*40,t.dash>0?40:25,0,7),e.x.fill();if(e.tx.needsUpdate=!0,e.nx-=n,e.nx<0){e.nx=.8,e.cnt();let t=[...e.F].sort((i,s)=>s.pts-i.pts)[0];e.F.forEach(i=>L.tag(i.p,{txt:Math.round(i.pts)+" %",st:i===t?"up":""}))}},fin(n){n.cnt()}}),Ts("patates","La r\xE9colte","Ramasse le plus de patates","Ramassez les patates. Les dor\xE9es valent cinq. Si on vous fonce dedans, vous en l\xE2chez trois. Donc foncez dans les autres.",{n:2,time:()=>35,init(n){n.pt=[],n.ge=new vt(.34,14,10),n.ge.scale(1.25,.85,1),n.add=(e,t,i)=>{let s=new Ne(n.ge,Es(i?"#FFC928":"#D9A95B"));s.castShadow=!0,s.position.set(e,i?.4:.3,t),i&&s.scale.setScalar(1.35),n.grp.add(s),n.pt.push({x:e,z:t,m:s,v:i?5:1,t:0})};for(let e=0;e<16;e++)n.add(se(-Dt,Dt),se(-Nt,Nt));n.nx=1},score:n=>`${n.pts}`,ia:(n,e)=>{n.ai=.3;let t=e.pt.slice().sort((i,s)=>mn(n,i.x,i.z)/i.v-mn(n,s.x,s.z)/s.v);return t[Rt(0,1)]||t[0]},hit(n,e,t){let i=Math.min(3,e.pts);e.pts-=i;for(let s=0;s<i;s++)t.add(Wt(e.c.pos.x+se(-1.6,1.6),-Dt,Dt),Wt(e.c.pos.z+se(-1.6,1.6),-Nt,Nt));L.tag(e.p,{txt:e.pts})},step(n,e){e.nx-=n,e.nx<0&&e.pt.length<24&&(e.nx=.34,e.add(se(-Dt,Dt),se(-Nt,Nt),Math.random()<.1)),e.pt=e.pt.filter(t=>{if(t.t+=n,t.m.rotation.y+=n*2,t.t<.3)return!0;for(let i of e.F)if(i.stun<=0&&mn(i,t.x,t.z)<.82)return i.pts+=t.v,L.tag(i.p,{txt:i.pts,st:t.v>1?"up":""}),(t.v>1?ee.sous:ee.pop)(),e.grp.remove(t.m),!1;return!0})}}),Ts("loup","Le chat-fromage","Refile le fromage qui pue","Quelqu\u2019un porte un fromage qui pue tr\xE8s fort. Pour s\u2019en d\xE9barrasser, il faut toucher quelqu\u2019un. Au bout du compte \xE0 rebours, celui qui l\u2019a explose.",{n:2,elim:!0,clock:!1,time:()=>200,init(n){n.ms=[],n.give=e=>{let t=new Ne(new Ot(.42,.42,.3,20),Es("#9BC53D"));t.castShadow=!0,n.grp.add(t),n.ms.push({m:t,f:e,cd:.6}),e.sp=1.13}},go(n){n.deal=()=>{let e=n.left(),t=e.length>=7?2:1;_t(e).slice(0,t).forEach(n.give),n.bo=n.t+se(9,13),n.d0=n.bo-n.t},n.deal()},ia:(n,e)=>{n.ai=.18;let t=e.ms.find(o=>o.f===n),i=e.left();if(t){let o=i.filter(l=>l!==n&&!e.ms.some(c=>c.f===l)).sort((l,c)=>mn(n,l.c.pos.x,l.c.pos.z)-mn(n,c.c.pos.x,c.c.pos.z))[0];return o&&{x:o.c.pos.x,z:o.c.pos.z}}let s=e.ms.map(o=>o.f).sort((o,l)=>mn(n,o.c.pos.x,o.c.pos.z)-mn(n,l.c.pos.x,l.c.pos.z))[0];if(!s||mn(n,s.c.pos.x,s.c.pos.z)>4)return n.goal||{x:0,z:0};let r=n.c.pos.x*2-s.c.pos.x,a=n.c.pos.z*2-s.c.pos.z;return Math.abs(n.c.pos.x)>Dt-.8&&(a+=se(-5,5)),Math.abs(n.c.pos.z)>Nt-.8&&(r+=se(-6,6)),{x:r,z:a}},touch(n,e,t){for(let i of t.ms)if(i.cd<=0&&(i.f===n||i.f===e)){let s=i.f===n?e:n;if(t.ms.some(r=>r.f===s)||s.im>j.t)continue;i.f.sp=1,i.f.im=j.t+1,i.f=s,s.sp=1.13,i.cd=.7,ee.boing(),N.buzz(s.p,120),L.bulle(s.p.id,"Beurk !",1);break}},step(n,e){if(!e.ms.length)return;let t=e.bo-e.t;for(let s of e.ms){s.cd-=n;let r=s.f.c;s.m.position.set(r.pos.x,r.pos.y+2.65+Math.sin(j.t*9)*.08,r.pos.z),s.m.rotation.y+=n*4,s.m.scale.setScalar(1+(t<4?Math.abs(Math.sin(j.t*14))*.35:0)),s.m.material.color.set(t<4&&Math.sin(j.t*14)>0?De.tomate:"#9BC53D")}let i=Math.ceil(t);if(i!==e.ls&&(e.ls=i,i<=5&&i>0&&(ua(String(i),"num"),ee.tic())),t<=0){L.clear(),ee.stab(),U.shake=1;let s=e.ms;e.ms=[],s.forEach(r=>{e.grp.remove(r.m),r.f.sp=1,e.out(r.f,"Le fromage a explos\xE9")}),e.left().length>1&&setTimeout(()=>{!e.over&&e.left().length>1&&e.deal()},1500/j.speed)}}}),Ts("colline","Le roi du po\xEAlon","Reste dans le rond","Un rond lumineux, une seule r\xE8gle : \xEAtre dedans. Plus on est nombreux, moins \xE7a rapporte. Le rond se d\xE9place. Chargez pour faire le m\xE9nage.",{n:2,time:()=>38,init(n){n.z={x:0,z:0,r:2},n.d=ca(1,De.fondu||"#FFC73A",{opacity:.75}),n.d.position.y=.03,n.r=new Ne(new ui(1,.06,8,40),new Ht({color:De.tomate})),n.r.rotation.x=Math.PI/2,n.r.position.y=.06,n.grp.add(n.d,n.r),n.nx=9,n.tk=0},score:n=>`${Math.round(n.pts)}`,ia:(n,e)=>(n.ai=.3,{x:e.z.x+se(-1,1),z:e.z.z+se(-1,1)}),step(n,e){e.t>e.nx&&(e.nx+=9,e.z.gx=se(-5,5),e.z.gz=se(-2.6,2.6),ee.ding()),e.z.gx!=null&&(e.z.x+=(e.z.gx-e.z.x)*Math.min(1,n*1.8),e.z.z+=(e.z.gz-e.z.z)*Math.min(1,n*1.8)),e.z.r=2.1-e.t*.017,e.d.position.x=e.r.position.x=e.z.x,e.d.position.z=e.r.position.z=e.z.z,e.d.scale.setScalar(e.z.r),e.r.scale.set(e.z.r,e.z.r,1);let t=e.F.filter(i=>mn(i,e.z.x,e.z.z)<e.z.r);t.forEach(i=>{i.pts+=n*12/t.length}),(e.tk+=n)>.3&&(e.tk=0,e.F.forEach(i=>L.tag(i.p,{txt:Math.round(i.pts),st:t.includes(i)?"up":""})))}})];Rl.push({id:"tomates",name:"Tirez sur lui",short:"Un seul court, tout le monde vise",min:4,action:!0,curses:["miroir","envers"],rules:"Une personne court sur la nappe. Toutes les autres lui tirent dessus. Sur votre t\xE9l\xE9phone, le rectangle, c\u2019est la nappe : touchez l\u2019endroit o\xF9 vous voulez que la tomate tombe. Visez l\xE0 o\xF9 il va, pas l\xE0 o\xF9 il est.",async run(n){U.sets.table.visible=!1,U.meule.go("haut"),L.tagsMode("tete");let e=new Set,t=Math.min(4,Math.max(2,Math.ceil(n().length/3)));try{for(let i=0;i<t;i++){let s=n(),r=s.filter(S=>!e.has(S.id));if(s.length<3||!r.length)return;let a=i===0?[...r].sort((S,b)=>b.score-S.score)[0]:Oe(r);e.add(a.id);let o=new at;U.s.add(o),Tf(o);let l=U.chars.get(a.id);U.chars.forEach(S=>{S.root.visible=S===l});for(let S of L.tags.values())S.hide=S.p!==a;l.free=!1,l.floor=0,l.place(0,0).set("scared").face(0),a.in={},a.ev=[],L.tag(a,{txt:"cible"}),U.cam([0,14.2,11.4],[0,.3,-.05],38,3),i||U.cut(),we("tension"),L.panel(`<div class="carte mince"><h1>${Pe(a.name)}</h1><h2>25 secondes \xE0 survivre</h2></div>`,"titre"),N.ui(a,{s:"pad",kind:"stick",b1:"PLONGE",t1:2,title:"Cours ! Tout le monde te tire dessus"});let c=s.filter(S=>S!==a);c.forEach(S=>{S.ev=[],S.aim=null,S.hits=0,N.ui(S,{s:"pad",kind:"aim",cd:1e3,title:`Vise ${a.name}`})}),await ge(i===0?`On commence par le premier du classement. ${a.name}, cours.`:Oe([`Au tour de ${a.name}. Personne ne sera triste.`,`${a.name}, c\u2019est \xE0 toi. Bonne chance, et d\xE9sol\xE9 d\u2019avance.`]),{mood:"louche",hold:.1}),L.clear(),we("action"),ee.tada();let u=0,h=[],d=0,_=0,g=0,x=0,f=0,p=0,v={x:0,z:0},M=j.t,E=new vt(.42,14,10),R,w=new Promise(S=>{R=S});L.timer(M+25,25);let m=S=>{let b=j.t-M;if(a.bot){p-=S,p<0&&(p=se(.3,.8),v={x:se(-Dt,Dt),z:se(-Nt,Nt)});let O=v.x-l.pos.x,V=v.z-l.pos.z,z=Math.hypot(O,V)||1;a.in={x:O/z,y:V/z}}let I=a.in.x||0,P=a.in.y||0,F=Math.min(1,Math.hypot(I,P));for(g-=S,x-=S,f-=S;a.ev.length;)if(a.ev.shift()===2&&x<=0){x=1.5,g=.3;let O=F>.2?Math.atan2(I,P):l.wantYaw;d=Math.sin(O)*11,_=Math.cos(O)*11,ee.woosh()}g<=0&&(d+=(I*5.4-d)*Math.min(1,S*10),_+=(P*5.4-_)*Math.min(1,S*10)),l.pos.x=Wt(l.pos.x+d*S,-Dt,Dt),l.pos.z=Wt(l.pos.z+_*S,-Nt,Nt),F>.15&&(l.wantYaw=Math.atan2(I,P)),l.set(f>.9?"fall":g>0?"dash":F>.15?"run":"scared");for(let O of c)for(O.bot&&Math.random()<S*.75&&(O.aim={x:(l.pos.x+d*.5+se(-1.6,1.6)+7.8)/15.6,y:(l.pos.z+_*.5+se(-1.6,1.6)+4.7)/9.4},O.ev.push(3));O.ev.length;)if(O.ev.shift()===3&&O.aim&&j.t>(O.nt||0)){O.nt=j.t+.8;let V=O.aim.x*15.6-7.8,z=O.aim.y*9.4-4.7,Y=ca(.85,zt[O.color].c,{opacity:.5}),$=new Ne(E,Es(De.tomate));Y.position.set(V,.03,z),$.position.set(V*.6,7.5,6),$.scale.setScalar(.5),o.add(Y,$),h.push({p:O,x:V,z,s:Y,b:$,t:0})}h=h.filter(O=>{O.t+=S/.72;let V=Math.min(1,O.t);if(O.b.position.set(O.x*(.6+.4*V),7.5*(1-V*V)+.3,6+(O.z-6)*V),O.b.scale.setScalar(.5+V*.5),O.s.scale.setScalar(.4+V*.7),V<1)return!0;o.remove(O.s,O.b),ee.splat();let z=ca(se(.45,.7),"#D9301A",{opacity:.8});return z.position.set(O.x,.02+Math.random()*.008,O.z),o.add(z),U.burst(O.x,.3,O.z,5,3),Math.hypot(l.pos.x-O.x,l.pos.z-O.z)<1.08&&f<=0&&(u++,O.p.hits++,f=1.1,l.jump(4),l.cur.sq=.6,U.shake=.6,N.st(a,"touche"),N.st(O.p,"sniper"),N.buzz(a,120),N.toast(O.p,"Touch\xE9 !"),L.bulle(a.id,`A\xEFe, ${O.p.name} !`,1),L.tag(a,{txt:`touch\xE9 ${u} fois`,st:"down"})),!1}),b>25&&R()};U.updaters.add(m),await w,U.updaters.delete(m),L.timer(0),we(null),ee.tada(),N.wait(s);let y=Math.max(0,420-u*45);N.give(a,y),c.forEach(S=>N.give(S,Math.min(280,S.hits*70)));let T=[...c].sort((S,b)=>b.hits-S.hits)[0];l.set(u<5?"cheer":"sad"),l.face(0),ua(u?`Touch\xE9 ${u} fois`:"Intouchable !"),await ge(u<3?`${a.name}, touch\xE9 ${u} fois seulement. Vous visez comme des cornichons.`:`${u} tomates dans la t\xEAte. Meilleur tireur : ${T.name}, avec ${T.hits}.`,{mood:u<3?"fache":"content",hold:.8}),L.clear(),U.s.remove(o)}}finally{U.sets.table.visible=!0,U.chars.forEach(i=>{i.free=!1,i.floor=0,i.pos.y=0,i.root.visible=!0});for(let i of L.tags.values())i.hide=!1;L.tagsMode("pied"),N.line({walk:!1}),U.view("centre"),U.cut()}}});var Fi=n=>U.chars.get(n.id)||{set(){},pos:{x:0},face(){},jump(){}},As=n=>{U.meule.go("cote"),U.view("question"),L.tagsMode("pied"),N.line({state:n||"idle"})},Cs=(n,e)=>{N.give(n,e),L.tag(n,{txt:(e>=0?"+":"\u2212")+Math.abs(e),st:e>0?"up":"down"}),Fi(n).set(e>0?"cheer":"sad")},Ef=(n,e,t="")=>(U.meule.go("haut"),L.panel(`<h2 class="vq">${Pe(e)}</h2><div class="gal n${n.length} ${t}">${n.map((i,s)=>`<div class="toile cache" data-id="${i.p.id}" data-i="${s}"><canvas></canvas><b>${t?s+1:Pe(i.p.name)}</b><span class="vv"></span></div>`).join("")}</div>`,"full haute"),L.fit(L.$(".vq"),3,2),L.$$(".toile")),Af=async(n,e)=>{for(let t=0;t<e.length;t++)El(n[t].querySelector("canvas"),e[t].d,420),n[t].classList.remove("cache"),ee.woosh(),await j.sleep(.5)},Rs=(n,e,t,i,s,r,a)=>({id:n,name:e,short:t,rules:i,min:s,groupe:!0,curses:["envers","brume","savon"],run:r,...a}),Lu=[Rs("gonfle","Avant que \xE7a p\xE8te","Encaisse avant l\u2019explosion","Je gonfle. Plus je gonfle, plus il y a de points \xE0 prendre. Appuyez pour encaisser, quand vous voulez. Mais si j\u2019explose avant, vous n\u2019avez rien. Et je peux exploser tr\xE8s t\xF4t.",3,async n=>{let e=U.meule;for(let t=0;t<4;t++){let i=n();if(i.length<2)return;L.clear(),e.go("centre"),U.view("question"),N.line({state:"scared"}),i.forEach(x=>{L.tag(x),x.ev=[]}),we("tension"),t&&ge(Oe(["On y retourne. Je me sens l\xE9ger.","Derni\xE8re bouff\xE9e d\u2019air\u2026 ou pas.","Cette fois je tiens. Peut-\xEAtre."]),{mood:"content"}),await j.sleep(t?1.4:.6);let s=[1,1.3,1.6,2.2][t],r=Math.random()<.12?se(1.6,3):se(4,15),a=j.t,o=new Map,l,c=x=>Math.round((20+Math.pow(x,1.75)*11)*s),u=new Promise(x=>{l=x});i.forEach(x=>{x.nt=x.bot?se(2,13):0,N.ui(x,{s:"pad",kind:"tap",b1:"J\u2019ENCAISSE",t1:4,title:t===3?"Derni\xE8re manche : points doubl\xE9s":"Attends\u2026 mais pas trop"})}),L.panel('<div class="cry" id="gv">0</div>',"mid haut");let h=0;e.mood("content");let d=x=>{let f=j.t-a,p=c(f),v=Math.min(1,f/14);e.gs=1+v*.55,e.gy=3.1+v*1.1,e.b.rotation.z+=Math.sin(j.t*40)*.012*v*6,e.mood(v>.5?"choc":"content");let M=L.$("#gv");M&&(M.textContent=p),(h+=x)>Math.max(.08,.4-v*.32)&&(h=0,ee.tic());for(let E of i){let R=!1;for(;E.ev.length;)E.ev.shift()>=1&&(R=!0);E.bot&&f>E.nt&&(R=!0),R&&!o.has(E.id)&&f<r&&(o.set(E.id,p),ee.sous(),L.tag(E,{txt:"+"+p,st:"up"}),Fi(E).set("dance"),N.ui(E,{s:"wait",title:`+${p}`,sub:"Encaiss\xE9. Regarde les autres trembler.",react:!0}))}(f>=r||o.size===i.length)&&l(f>=r)};U.updaters.add(d);let _=await u;U.updaters.delete(d),we(null),i.forEach(x=>{o.has(x.id)?N.give(x,o.get(x.id)):(L.tag(x,{txt:"explos\xE9",st:"down"}),Fi(x).set("sad"),N.st(x,"explose"),N.buzz(x,250))}),_&&(ee.stab(),ee.splat(),U.shake=1.2,U.burst(0,4,-2,140,9),e.root.visible=!1),N.wait(i);let g=i.filter(x=>o.has(x.id)).sort((x,f)=>o.get(f.id)-o.get(x.id));L.panel(`<div class="cry rouge">${_?"Boum !":"Ouf !"}</div>`,"mid haut"),await j.sleep(1.1),e.gs=1,e.gy=3.1,e.y=_?12:e.y,e.s=1,e.root.visible=!0,g[0]&&N.st(g[0],"defi"),await ge(g.length?g.length===i.length?`Tout le monde a eu peur. Le plus courageux, c\u2019est ${g[0].name}.`:`${g[0].name} encaisse ${o.get(g[0].id)} points, juste avant la fin. ${i.length-g.length>1?i.length-g.length+" gourmands repartent":"Un gourmand repart"} avec rien.`:"Personne n\u2019a encaiss\xE9. Vous \xEAtes tous couverts de moi.",{mood:_?"choc":"content",hold:.8})}L.clear()}),Rs("nombre","Le plus petit, tout seul","Choisis un nombre que personne d\u2019autre ne prend","Choisissez un nombre. Le plus petit gagne, \xE0 condition d\u2019\xEAtre le seul \xE0 l\u2019avoir pris. Tout le monde veut le un. Donc personne ne gagnera avec le un. \xC0 moins que\u2026",4,async n=>{for(let e=0;e<4;e++){let t=n();if(t.length<3)return;let i=t.length>7?12:8,s=[250,300,400,550][e];As("think"),t.forEach(l=>L.tag(l)),we("pense"),L.panel(`<div class="q"><h3>Manche ${e+1} sur 4, ${s} points</h3><h2 class="big">Le plus petit nombre choisi par une seule personne</h2><p class="hint">De 1 \xE0 ${i}</p></div>`,"side"),L.fit(L.$(".big"),4.4,2.4),e&&ge(Oe(["Nouveau tour. Vous avez compris le pi\xE8ge, maintenant ?","On change de strat\xE9gie ?","Dernier tour, le plus cher."]),{mood:"louche"});let r=await N.ask(t,()=>({s:"choice",title:"Ton nombre",sub:"Le plus petit gagne, s\u2019il est unique",cols:4,opts:Array.from({length:i},(l,c)=>({v:c+1,label:String(c+1)}))}),{time:16,minimum:2,onAns:l=>L.tag(l,{st:"ok"})}),a=new Map;for(let[l,c]of r)a.has(c)||a.set(c,[]),a.get(c).push(N.P(l));let o=[...a.keys()].filter(l=>a.get(l).length===1).sort((l,c)=>l-c)[0];we("tension"),L.panel(`<div class="nbs">${Array.from({length:i},(l,c)=>`<div class="nb" data-v="${c+1}"><b>${c+1}</b><span class="vv"></span></div>`).join("")}</div>`,"side");for(let l=i;l>=1;l--){let c=L.$(`[data-v="${l}"]`),u=(a.get(l)||[]).filter(Boolean);c.querySelector(".vv").innerHTML=u.map(h=>Pt(h,"mini")).join(""),c.classList.add(u.length===1?"seul":u.length?"pris":"vide"),u.length&&(ee.pop(),await j.sleep(.4))}if(await j.sleep(.5),t.forEach(l=>L.tag(l)),o){let l=a.get(o)[0];L.$(`[data-v="${o}"]`).classList.add("win"),Cs(l,s),N.st(l,"defi"),ee.tada(),U.burst(Fi(l).pos.x,2.5,2.5,50),await ge(`${l.name}, tout seul avec le ${o}. ${s} points.`,{mood:"content",hold:.9})}else ee.rat\u00E9(),await ge("Aucun nombre unique. Vous pensez tous pareil, c\u2019est inqui\xE9tant.",{mood:"triste",hold:.9})}}),Rs("combien","Combien d\u2019entre nous ?","R\xE9ponds en secret, puis devine le total","Une question, et chacun r\xE9pond oui ou non, en secret. Je ne dirai jamais qui a dit quoi. Ensuite, devinez combien de personnes ont dit oui.",4,async n=>{for(let e of wn("combien",mf,4)){let t=n();if(t.length<3)return;As("think"),t.forEach(u=>L.tag(u)),we("pense");let i=`Combien d\u2019entre nous ${e}`;L.panel(`<div class="q"><h2 class="big">${Pe(i)}</h2><p class="hint">R\xE9pondez pour vous. Personne ne saura.</p></div>`,"side"),L.fit(L.$(".big"),4.8,2.4),ge(i,{mood:"louche"});let s=e.replace(/^ont /,"as ").replace(/^sont /,"es "),r=await N.ask(t,()=>({s:"choice",title:i,sub:"Et toi ? R\xE9ponse 100 % secr\xE8te",cols:1,opts:[{v:1,label:"Oui, moi",c:7},{v:0,label:"Non, pas moi",c:0}]}),{time:14,minimum:2,onAns:u=>L.tag(u,{st:"ok"})}),a=[...r.values()].filter(u=>u===1).length,o=r.size;if(o<2)continue;t.forEach(u=>L.tag(u)),L.panel(`<div class="q"><h2 class="big">${Pe(i)}</h2><p class="hint">Devinez combien ont dit oui, sur ${o}</p></div>`,"side"),L.fit(L.$(".big"),4.8,2.4),ge("Et maintenant, combien ont dit oui ?");let l=await N.ask(t,()=>({s:"choice",title:`Combien de oui, sur ${o} ?`,cols:4,opts:Array.from({length:o+1},(u,h)=>({v:h,label:String(h)}))}),{time:15,minimum:1.5,onAns:u=>L.tag(u,{st:"ok"})});we(null),ee.roul(),t.forEach(u=>{L.tag(u),Fi(u).set("scared")}),await j.sleep(1.4),ee.stab(),L.panel(`<div class="q"><h3>${Pe(i)}</h3><h2 class="geant">${a}<small> sur ${o}</small></h2></div>`,"side");let c=0;for(let u of t){let h=l.get(u.id);if(h==null)continue;let d=Math.abs(h-a);d?d===1?Cs(u,90):(L.tag(u,{txt:`a dit ${h}`}),Fi(u).set("idle")):(c++,Cs(u,220),N.st(u,"flair"))}c&&ee.bon(),await ge(a===0?"Z\xE9ro. Bande de menteurs.":a===o?"Tout le monde ! Au moins, vous \xEAtes honn\xEAtes.":a===1?"Un seul oui. Et cette personne transpire en ce moment.":`${a} oui. ${c?c+(c>1?" personnes avaient":" personne avait")+" trouv\xE9.":"Personne n\u2019avait trouv\xE9."}`,{mood:a===1?"louche":"content",hold:1})}}),Rs("telepathie","T\xE9l\xE9pathie","\xC9cris la m\xEAme chose que les autres","Je donne un th\xE8me, vous \xE9crivez la premi\xE8re chose qui vous vient. Plus vous \xEAtes nombreux \xE0 avoir la m\xEAme r\xE9ponse, plus vous gagnez. Ne cherchez pas \xE0 \xEAtre original.",4,async n=>{let e=n();if(e.length<3)return;let t=wn("tele",gf,4);As("write"),e.forEach(r=>L.tag(r)),we("pense"),L.panel(`<div class="q"><h2 class="big">Pensez comme les autres</h2><p class="hint">${t.map(Pe).join(", ")}</p></div>`,"side"),L.fit(L.$(".big"),5,3);let i=await N.ask(e,()=>({s:"text",items:t.map(r=>({q:r,ph:"Comme les autres"})),max:26}),{time:70,onAns:r=>{L.tag(r,{st:"ok"}),Fi(r).set("dance")}}),s=r=>cu(r).replace(/^(le|la|les|l|un|une|des|du|de la)\s+/,"").replace(/s$/,"");for(let r=0;r<t.length;r++){let a=new Map;for(let u of e){let h=String((i.get(u.id)||[])[r]||"").trim().slice(0,26),d=s(h);d&&(a.has(d)||a.set(d,{v:h,ps:[]}),a.get(d).ps.push(u))}let o=[...a.values()].sort((u,h)=>h.ps.length-u.ps.length);As(),e.forEach(u=>L.tag(u)),we("lobby"),L.panel(`<div class="q small"><h2 class="big" style="font-size:3.4rem">${Pe(t[r])}</h2></div><div class="votes">${o.slice(0,4).map(u=>`<div class="vr" style="visibility:hidden"><b>${Pe(u.v)}</b><span class="vv">${u.ps.map(h=>Pt(h,"mini")).join("")}</span></div>`).join("")}</div>`,"side"),ge(t[r]+"\u2026",{mood:"louche"}),await j.sleep(1);let l=L.$$(".vr");for(let u=l.length-1;u>=0;u--)l[u].style.visibility="",l[u].classList.add("in"),ee.pop(),await j.sleep(.6);l[0]&&o[0].ps.length>1?(l[0].classList.add("win"),ee.bon()):ee.rat\u00E9();for(let u of o)for(let h of u.ps)u.ps.length>1?(Cs(h,(u.ps.length-1)*45),N.st(h,"tele",u.ps.length-1)):L.tag(h,{txt:"tout seul"});let c=o.filter(u=>u.ps.length===1);await ge(o.length?o[0].ps.length===e.length?"Unanimit\xE9 ! Vous n\u2019avez qu\u2019un seul cerveau pour tout le monde.":o[0].ps.length>1?`\xAB ${o[0].v} \xBB, ${o[0].ps.length} fois.${c[0]?` Et ${c[0].ps[0].name} a \xE9crit \xAB ${c[0].v} \xBB. Tout seul.`:""}`:"Personne n\u2019est d\u2019accord. Vous \xEAtes s\xFBrs d\u2019\xEAtre amis ?":"Rien. Le vide.",{mood:"content",hold:1})}}),Rs("aveugle","Dessin les yeux ferm\xE9s","Ton trait est invisible","Vous allez dessiner sans rien voir. L\u2019\xE9cran reste blanc jusqu\u2019\xE0 la fin. Ensuite, on vote pour le plus r\xE9ussi. Enfin, le moins rat\xE9.",4,async n=>{for(let e of wn("aveugle",_f,2)){let t=n();if(t.length<3)return;As("write"),t.forEach(u=>L.tag(u)),we("pense"),L.panel(`<div class="q"><h3>Sans rien voir, dessinez</h3><h2 class="big">${Pe(e)}</h2></div>`,"side"),L.fit(L.$(".big"),6.4,3),ge(`Dessinez ${e}. Sans voir.`,{mood:"content"});let i=await N.ask(t,()=>({s:"draw",blind:!0,title:`Dessine ${e}`,sub:"Ton trait est invisible, continue"}),{time:32,onAns:u=>L.tag(u,{st:"ok"})}),s=_t(t).map(u=>({p:u,d:la(i.get(u.id))}));s.forEach(u=>{u.d.s.length&&N.drawings.push({id:u.p.id,w:e,d:u.d})}),N.line(),t.forEach(u=>L.tag(u)),we("lobby");let r=Ef(s,`Voici ${e}. Si, si.`,"anon");ge("Et voil\xE0 vos chefs-d\u2019\u0153uvre.",{mood:"choc"}),await Af(r,s),t=n();let a=await N.ask(t,u=>({s:"choice",title:"Le plus r\xE9ussi ?",sub:"Regarde les num\xE9ros sur la t\xE9l\xE9",cols:4,opts:s.map((h,d)=>({v:d,label:String(d+1),dis:h.p===u}))}),{time:25,minimum:3,onAns:u=>L.tag(u,{st:"ok"})});t.forEach(u=>L.tag(u));let o=s.map(()=>[]);for(let[u,h]of a)o[h]&&o[h].push(N.P(u));let l=Math.max(1,...o.map(u=>u.length));ee.roul(),await j.sleep(1),o.forEach((u,h)=>{r[h].querySelector(".vv").innerHTML=u.filter(Boolean).map(d=>Pt(d,"mini")).join(""),r[h].querySelector("b").textContent=s[h].p.name,r[h].classList.add(u.length===l?"or":"vrai"),u.length&&Cs(s[h].p,u.length*90+(u.length===l?120:0))}),ee.tada();let c=s.filter((u,h)=>o[h].length===l);c.forEach(u=>N.st(u.p,"defi")),await ge(`${Qt(c.slice(0,2).map(u=>u.p.name))}, du g\xE9nie sans rien voir. Les autres, on garde \xE7a pour le chantage.`,{mood:"content",hold:1.4})}}),Rs("portrait","Portrait-robot","Dessine un joueur, il choisit le meilleur","Tout le monde dessine la m\xEAme personne. Et c\u2019est cette personne qui choisit son portrait pr\xE9f\xE9r\xE9. Donc soyez gentils. Ou ressemblants. C\u2019est rarement les deux.",4,async n=>{let e=[];for(let t=0;t<2;t++){let i=n();if(i.length<4)return;let s=Oe(i.filter(d=>!e.includes(d)).filter(d=>!d.bot).length?i.filter(d=>!e.includes(d)&&!d.bot):i);e.push(s);let r=i.filter(d=>d!==s);As("write"),i.forEach(d=>L.tag(d,d===s?{txt:"mod\xE8le"}:{})),Fi(s).set("dance"),we("pense"),L.panel(`<div class="q"><div class="hero">${Pt(s,"xxl")}<div><h2>${Pe(s.name)}</h2><p class="hint">est votre mod\xE8le. Regardez bien sa t\xEAte.</p></div></div></div>`,"side"),ge(`Dessinez ${s.name}. ${s.name}, ne bouge plus.`,{mood:"content"}),N.ui(s,{s:"wait",title:"Tu es le mod\xE8le",sub:"Prends la pose, ils te regardent"});let a=await N.ask(r,()=>({s:"draw",title:`Dessine ${s.name}`,sub:"Il choisira son pr\xE9f\xE9r\xE9"}),{time:55,onAns:d=>L.tag(d,{st:"ok"})}),o=_t(r).map(d=>({p:d,d:la(a.get(d.id))}));o.forEach(d=>{d.d.s.length&&N.drawings.push({id:d.p.id,w:`${s.name}`,d:d.d})}),N.line(),i.forEach(d=>L.tag(d)),we("lobby");let l=Ef(o,`${s.name}, vu par ses amis`,"anon");ge(`${s.name}, voil\xE0 comment on te voit.`,{mood:"choc"}),await Af(l,o),await ge(`${s.name}, choisis ton pr\xE9f\xE9r\xE9.`,{mood:"louche"}),N.wait(r,`${s.name} choisit`);let u=(await N.ask([s],()=>({s:"choice",title:"Ton portrait pr\xE9f\xE9r\xE9 ?",sub:"Les num\xE9ros sont sur la t\xE9l\xE9",cols:4,opts:o.map((d,_)=>({v:_,label:String(_+1)}))}),{time:35,minimum:1})).get(s.id)??Rt(0,o.length-1),h=o[u];ee.roul(),await j.sleep(1),l.forEach((d,_)=>{d.querySelector("b").textContent=o[_].p.name,d.classList.add(_===u?"or":"vrai")}),Cs(h.p,500),N.st(h.p,"defi"),N.give(s,150),L.tag(s,{txt:"+150",st:"up"}),ee.tada(),U.confetti(80),await ge(`C\u2019est l\u2019\u0153uvre de ${h.p.name}. Cinq cents points. ${s.name}, tu gagnes cent cinquante points pour le courage.`,{mood:"content",hold:1.4})}}),Rs("bluff","Le gros bluff","Invente une fausse r\xE9ponse cr\xE9dible","Je vous donne un fait vrai, avec un trou. Inventez une fausse r\xE9ponse cr\xE9dible. Ensuite, trouvez la vraie au milieu des mensonges. Vous gagnez des points \xE0 chaque personne que vous pi\xE9gez.",4,async n=>{for(let e of wn("bluff",xf,3)){let t=n();if(t.length<3)return;As("write"),t.forEach(x=>L.tag(x)),we("pense"),L.panel(`<div class="q"><h3>C\u2019est vrai, mais il manque la fin</h3><h2 class="big">${Pe(e.q)}</h2></div>`,"side"),L.fit(L.$(".big"),4.4,2.2),ge(e.q.replace(/_+/g,"\u2026"),{mood:"louche"});let i=await N.ask(t,()=>({s:"text",items:[{q:e.q,ph:"Un mensonge cr\xE9dible"}],max:40}),{time:50,onAns:x=>{L.tag(x,{st:"ok"}),Fi(x).set("dance")}}),s=new Map,r=x=>cu(x).replace(/^(le|la|les|l|un|une|des|du|de la|d)\s+/,""),a=r(e.r),o=[];for(let x of t){let f=String((i.get(x.id)||[])[0]||"").trim().replace(/[.!]+$/,"").slice(0,40),p=r(f);if(p){if(p===a){o.push(x);continue}s.has(p)||s.set(p,{v:f.toLowerCase()===f?f:f[0].toLowerCase()+f.slice(1),ps:[]}),s.get(p).ps.push(x)}}let l=_t([{v:e.r,ok:!0,ps:[]},...s.values()]);o.forEach(x=>{N.give(x,250),N.toast(x,"Tu as \xE9crit la vraie r\xE9ponse : +250. Chut.")}),l.length<2&&l.push({v:"rien du tout",ps:[]}),U.meule.go("haut"),N.line(),t.forEach(x=>L.tag(x)),we("tension"),L.panel(`<h2 class="vq">${Pe(e.q)}</h2><div class="mur n${l.length} bl">${l.map((x,f)=>`<div class="rep in" data-i="${f}"><p>${Pe(x.v)}</p><div class="vv"></div></div>`).join("")}</div>`,"full haute"),L.fit(L.$(".vq"),3,1.8),L.$$(".rep p").forEach(x=>L.fit(x,2.3,1.2)),ee.choc(),t=n(),ge("Une seule est vraie. Laquelle ?",{mood:"louche"});let c=await N.ask(t,x=>({s:"choice",title:"Quelle est la vraie r\xE9ponse ?",cols:1,opts:l.map((f,p)=>({v:p,label:f.v,dis:f.ps.includes(x)}))}),{time:28,minimum:3,onAns:x=>L.tag(x,{st:"ok"})});t.forEach(x=>L.tag(x));let u=l.map(()=>[]);for(let[x,f]of c)u[f]&&u[f].push(N.P(x));ee.roul(),await j.sleep(1.1);let h=new Map;l.forEach((x,f)=>{let p=L.$(`[data-i="${f}"]`);p.querySelector(".vv").innerHTML=u[f].filter(Boolean).map(v=>Pt(v,"mini")).join(""),!x.ok&&(x.ps.length&&p.insertAdjacentHTML("beforeend",`<div class="by"><b>${Pe(Qt(x.ps.map(v=>v.name)))}</b></div>`),x.ps.forEach(v=>{u[f].length&&(h.set(v,(h.get(v)||0)+u[f].length*90),N.st(v,"mystere",u[f].length))}))}),await j.sleep(1.6);let d=l.findIndex(x=>x.ok),_=L.$(`[data-i="${d}"]`);L.$$(".rep").forEach(x=>x.classList.add(x===_?"win":"lose")),ee.tada(),u[d].filter(Boolean).forEach(x=>{h.set(x,(h.get(x)||0)+200),N.st(x,"flair")});for(let[x,f]of h)Cs(x,f);let g=l.map((x,f)=>({o:x,n:u[f].length})).filter(x=>!x.o.ok&&x.n).sort((x,f)=>f.n-x.n)[0];await ge(`La vraie r\xE9ponse, c\u2019\xE9tait ${e.r}. ${g?`${g.o.ps[0].name} a pi\xE9g\xE9 ${g.n} personne${g.n>1?"s":""} avec \xAB ${g.o.v} \xBB.`:"Et personne ne s\u2019est fait pi\xE9ger."}`,{mood:"content",hold:1.6})}},{curses:["envers","brume","clavier"]})];var Du=[vu,yu,bu,Su,Cu,Eu,wu,Pu],ur=[...Du,...Rl,...Lu,...Iu],Nu=[["Au joystick",[vu,bu,Cu,...Rl]],["En groupe",[yu,Su,wu,Eu,Pu,...Lu]],["D\xE9fis au t\xE9l\xE9phone",Iu]];var Zx=n=>new Promise(e=>{if(!n)return e(null);let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=n}),bn="Bricolage Grotesque Variable",ns="Shrikhand";function ha(n,e,t){let i=[],s="";for(let r of e.split(" ")){let a=s?s+" "+r:r;n.measureText(a).width>t&&s?(i.push(s),s=r):s=a}return s&&i.push(s),i}async function Uu(n){let i=document.createElement("canvas");i.width=1200,i.height=1700;let s=i.getContext("2d"),r=N.players.filter(b=>b.ready&&(b.on||b.bot||b.score>0)).sort((b,I)=>I.score-b.score),a=new Map;for(let b of r)a.set(b.id,await Zx(b.av));let o=(b,I,P,F)=>{s.save(),s.beginPath(),s.arc(I,P,F+F*.11,0,7),s.fillStyle=zt[b.color].c,s.fill(),s.beginPath(),s.arc(I,P,F,0,7),s.clip();let O=a.get(b.id);O?s.drawImage(O,I-F,P-F,F*2,F*2):(s.fillStyle=De.creme,s.fill(),s.fillStyle=De.encre,s.font=`800 ${F}px "${bn}"`,s.textAlign="center",s.textBaseline="middle",s.fillText(b.name[0],I,P)),s.restore(),s.textAlign="left",s.textBaseline="alphabetic"},l=(b,I,P,F,O=De.encre,V="left")=>{s.font=F,s.fillStyle=O,s.textAlign=V,s.fillText(b,I,P),s.textAlign="left"};s.fillStyle=De.roseP,s.fillRect(0,0,1200,1700),s.fillStyle=De.vert,s.fillRect(0,0,1200,210),s.fillStyle="#FFC73A",s.beginPath(),s.moveTo(0,196),s.lineTo(1200,196);let c=1200,u=[54,24,86,34,60,20,100,40,26,70,30,48];u.forEach((b,I)=>{let P=1200/u.length;s.quadraticCurveTo(c,214+b,c-P/2,214+b),s.quadraticCurveTo(c-P,214+b,c-P,216),c-=P}),s.closePath(),s.fill(),l("La Gazette de la raclette",60,128,`83px "${ns}"`,De.beurre),l(new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"}),1140,180,`600 26px "${bn}"`,"#fff","right");let h=r[0],d=r.length,_=420,g=n.find(b=>b.k==="parjure"),x=`${h.name} \xE9crase ${d>2?"toute la table":"la concurrence"}`;s.font=`100px "${ns}"`;let f=100;for(;ha(s,x,700).length>2&&f>50;)f-=6,s.font=`${f}px "${ns}"`;ha(s,x,700).forEach(b=>{l(b,60,_,`${f}px "${ns}"`),_+=f*1.02});let p=`Avec ${Math.round(h.score).toLocaleString("fr-FR")} points, ${h.name} repart avec la couronne${r[1]?`, devant ${r[1].name}${r[2]?` et ${r[2].name}`:""}`:""}.${g?` ${g.p.name}, qui avait jur\xE9 de partager, a refus\xE9 de r\xE9pondre \xE0 nos questions.`:" Les perdants accusent le fromage."}`;s.font=`500 32px "${bn}"`,ha(s,p,680).forEach(b=>{l(b,60,_,`500 32px "${bn}"`),_+=42}),o(h,950,480,170);let v=Math.max(_+40,740);l("Le classement",60,v,`50px "${ns}"`,De.vert),v+=24,r.slice(0,12).forEach((b,I)=>{let P=I%2,F=60+P*270,O=v+46+Math.floor(I/2)*74;o(b,F+26,O,24),l(`${I+1}. ${b.name}`,F+64,O-2,`800 26px "${bn}"`),l(`${Math.round(b.score).toLocaleString("fr-FR")} pts`,F+64,O+25,`500 21px "${bn}"`,De.vert)}),l("Les troph\xE9es",630,v-24,`50px "${ns}"`,De.vert);let M=v+40;n.slice(0,6).forEach(b=>{o(b.p,660,M,26),l(b.n,704,M-2,`800 27px "${bn}"`),l(`${b.p.name}, ${b.d}`,704,M+26,`500 21px "${bn}"`,De.vert),M+=74});let E=Math.max(M,v+46+Math.ceil(Math.min(12,d)/2)*74)+40,R=N.log.filter(b=>b.t==="vanne"&&b.n>0).sort((b,I)=>I.n-b.n),w=new Set,m=R.filter(b=>!w.has(b.id)&&w.add(b.id)).slice(0,2),y=E;if(m.length){l("Entendu \xE0 table",60,E,`50px "${ns}"`,De.vert);let b=E+50;for(let I of m)s.font=`500 25px "${bn}"`,ha(s,I.q.replace(/_+/g,"\u2026"),500).slice(0,2).forEach(P=>{l(P,60,b,`500 25px "${bn}"`),b+=32}),s.font=`800 33px "${bn}"`,ha(s,`\xAB ${I.r} \xBB`,500).slice(0,3).forEach(P=>{l(P,60,b+6,`800 33px "${bn}"`,De.tomate),b+=39}),l(N.P(I.id)?.name||"",60,b+6,`600 24px "${bn}"`,De.vert),b+=50;y=b}let T=[...N.drawings].sort((b,I)=>I.d.s.length-b.d.s.length).slice(0,2);T.length&&(l("L\u2019expo",630,E,`50px "${ns}"`,De.vert),T.forEach((b,I)=>{let P=630+I*262,F=240;s.fillStyle="#fff",s.fillRect(P,E+26,F,F),s.save(),s.beginPath(),s.rect(P,E+26,F,F),s.clip(),s.translate(P,E+26),b.d.s.forEach(O=>Tu(s,O,F/300)),s.restore(),l(`${b.w?b.w[0].toUpperCase()+b.w.slice(1):"Faussaire"}`,P,E+26+F+32,`800 23px "${bn}"`),l(N.P(b.id)?.name||"",P,E+26+F+60,`500 21px "${bn}"`,De.vert)}));let S=Math.min(1700,Math.max(y,T.length?E+390:0,E)+50);if(S<1700){let b=document.createElement("canvas");return b.width=1200,b.height=Math.round(S),b.getContext("2d").drawImage(i,0,0),b}return i}var It=n=>document.querySelector(n),Cf=new URLSearchParams(location.search),Fu=[...oa,...Tl],Ou={get(){try{return JSON.parse(localStorage.rr_vu||"null")||Object.fromEntries(Du.map(n=>[n.id,1]))}catch{return{}}},add(n){let e=this.get();e[n]=(e[n]||0)+1;try{localStorage.rr_vu=JSON.stringify(e)}catch{}}};function Nl(n){let e=Ou.get(),t=a=>(e[a.id]||0)+Math.random()*.9,i=Nu.map(([,a])=>[...a].sort((o,l)=>t(o)-t(l))),s=[],r=[0,1,2];for(let a=0;s.length<Math.min(n,ur.length);a++){let o=i[r[a%3]];if(o.length&&s.push(o.shift().id),a>200)break}return new Set(s)}var ct={prog:Nl(8),done:[],started:!1,url:"",stop:!1};Zt.sub=It("#sub");var Pl=performance.now();function If(n){if(!U.meule){Pl=n;return}let e=Math.min(.05,(n-Pl)/1e3);Pl=n;let t=j.tick(e);U.frame(t,e),L.frame()}(function n(){requestAnimationFrame(e=>{If(e),n()})})();setInterval(()=>{let n=performance.now();n-Pl>400&&If(n)},200);var jx=(n,e)=>({s:"lobby",qs:Fu.filter((t,i)=>n.dq.includes(i)),dos:n.dossier,prog:Nu.map(([t,i])=>({n:t,l:i.map(s=>({id:s.id,n:s.name,on:ct.prog.has(s.id),neuf:!Ou.get()[s.id]}))})),nb:ct.prog.size,tout:ur.length,n:N.here().length,min:3});function Il(){if(N.phase!=="lobby")return;for(let r of N.players){if(!r.dq){let a=new Set(r.vus||[]),o=Fu.map((l,c)=>c).filter(l=>!a.has(l));r.dq=_t(o.filter(l=>l<oa.length)).slice(0,4),r.dq.length<4&&r.dq.push(..._t(o.filter(l=>!r.dq.includes(l))).slice(0,4-r.dq.length)),r.dqi=r.dq.map(l=>Fu[l].id)}r.ready&&N.ui(r,jx(r))}let n=N.here().length,e=It("#nb");e&&(e.textContent=n<3?n?`${n} \xE0 table, il faut \xEAtre 3 minimum`:"Scanne le code pour t\u2019asseoir \xE0 table":`${n} \xE0 table`);let t=N.P(N.vip),i=It("#go");i&&(i.disabled=n<3,i.textContent="Lancer la partie");let s=It("#vip");s&&(s.textContent=t?`${t.name} peut aussi lancer depuis son t\xE9l\xE9phone`:"")}var Rf;N.onChange=()=>{clearTimeout(Rf),Rf=setTimeout(()=>{Jt.send(null,{k:"ppl",l:N.players.filter(n=>n.ready).map(n=>({id:n.id,n:n.name,c:n.color}))}),Il()},60)};N.onVip=(n,e)=>{n==="start"?Ul():n==="skip"?N.skip():n==="pause"?Ff():n==="bot"?Ms.add():n==="prog"&&ur.some(t=>t.id===e)?(ct.prog.has(e)?ct.prog.size>1&&ct.prog.delete(e):ct.prog.add(e),Il()):n==="melange"?(ct.prog=Nl(Math.max(1,Math.min(38,e|0||8))),Il()):n==="stop"&&(ct.stop=!0,N.skip(),da("La partie s\u2019arr\xEAte apr\xE8s cette \xE9preuve"))};var Ll;function Ul(){N.phase==="lobby"&&N.here().length>=3&&Ll&&Ll()}async function Kx(){N.phase="lobby",ct.stop=!1,U.view("question"),U.meule.go("salon"),U.meule.mood("content"),we("lobby"),L.tagsMode("pied"),N.line(),L.panel(`<div class="lob"><h1>Raclette<br>Royale</h1><div class="qr">${ct.qr||""}</div><p class="url">${Pe(ct.url.replace(/^https?:\/\//,"").replace(/\/$/,""))}</p><p class="code">${Jt.code||"\xB7\xB7\xB7\xB7"}</p><p id="nb"></p><button id="go" type="button" disabled>Lancer la partie</button><p class="hint" id="vip"></p></div>`,"lobby"),It("#go").onclick=Ul,Il(),await new Promise(n=>{Ll=n}),Ll=null}function Qx(n){let e=Xd(0,"M");e.addData(n),e.make();let t=e.getModuleCount(),i="";for(let s=0;s<t;s++)for(let r=0;r<t;r++)e.isDark(s,r)&&(i+=`M${r} ${s}h1v1h-1z`);return`<svg viewBox="-2 -2 ${t+4} ${t+4}" shape-rendering="crispEdges" role="img" aria-label="QR code"><path fill="#fff" d="M-2-2h${t+4}v${t+4}h-${t+4}z"/><path fill="#06251F" d="${i}"/></svg>`}var hr=async n=>{let e=It("#wipe");e.className="in",ee.woosh(),await j.sleep(.55,!1),await n(),await j.sleep(.12,!1),e.className="out",await j.sleep(.5,!1),e.className=""};async function ev(n,e,t){await hr(()=>{L.clear(),N.line({walk:!1}),U.meule.gturn=0,U.meule.go("centre"),U.view("centre"),U.cut(),L.tagsMode("non")}),we("lobby");let i=N.here().length,s=typeof n.rules=="function"?n.rules(i):n.rules;N.uiAll(r=>({s:"wait",title:n.name,sub:r.curse?`Coup bas : ${Qi[r.curse].n}`:n.short,react:!0})),U.chars.forEach(r=>r.set("dance")),ee.tada(),L.panel(`<div class="carte"><p>\xC9preuve ${e+1} sur ${t}</p><h1>${Pe(n.name)}</h1><h2>${Pe(n.short)}</h2></div>`,"titre"),await ge(/[.!?]$/.test(n.name)?n.name:n.name+".",{mood:"content",hold:.1}),L.tagsMode("pied"),await ge(s,{mood:"louche",hold:.3}),U.chars.forEach(r=>r.set("idle"))}var Lf=()=>{let n=N.players.filter(e=>e.ready&&(e.on||e.bot||e.score>0)).sort((e,t)=>t.score-e.score);return N.players.forEach(e=>{if(e.ready&&!n.includes(e)){let t=U.chars.get(e.id);t&&(t.root.visible=!1,t.pos.y=-5),L.tag(e).hide=!0}}),n},Dl=[];function Df(n,e,t){let i=new Ne(new an(1.04,1,1.04),new bt({color:t}));i.castShadow=i.receiveShadow=!0,U.s.add(i);let s={m:i,c:n,h:e,y:.01};return Dl.push(s),s}U.updaters.add(n=>{for(let e of Dl)e.y+=(e.h-e.y)*Math.min(1,n*2.6),e.m.scale.y=e.y,e.m.position.set(e.c.pos.x,e.y/2,e.c.pos.z),e.c.floor=e.y,e.c.pos.y<e.y&&(e.c.pos.y=e.y)});function Nf(){Dl.forEach(n=>{U.s.remove(n.m),n.m.geometry.dispose(),n.c.floor=0}),Dl=[]}async function tv(n){let e;await hr(()=>{L.clear(),U.meule.go("haut"),L.tagsMode("tete"),e=Lf();let o=e.length,l=Math.min(1.45,13.2/Math.max(1,o-1));e.forEach((c,u)=>{let h=U.chars.get(c.id);h.free=!1,h.root.visible=!0,h.lockHead=!0,h.place((u-(o-1)/2)*l,.5).set("idle").face(0),L.tag(c,{txt:Math.round(c.score-(c.gain||0))})}),U.cam([0,4.4,16.4],[0,2.75,0],38),U.cut()});let t=Math.max(1,e[0]?.score||1);e.forEach((o,l)=>Df(U.chars.get(o.id),.25+3.1*o.score/t,l?"#FFCB45":"#FFB01F")),ee.roul(),we("lobby"),await j.sleep(1.3),e.forEach(o=>{L.tag(o,{txt:Math.round(o.score),st:o.gain>0?"up":""})}),e.forEach((o,l)=>U.chars.get(o.id).setHat(l===0&&o.score>0?"couronne":o.color%2?"cone":"haut")),ee.ding(),e[0]&&U.chars.get(e[0].id).set("cheer");let i=e[e.length-1];e.length>2&&U.chars.get(i.id).set("sad"),N.uiAll(o=>({s:"wait",title:`${N.rank(o)}${N.rank(o)===1?"er":"e"} avec ${Math.round(o.score)} points`,sub:o.gain?`+${Math.round(o.gain)} sur cette \xE9preuve`:"Rien gagn\xE9 sur cette \xE9preuve",react:!0}));let s=e[0],r=e[1],a=s&&r?Math.round(s.score-r.score):0;await ge(r?a===0?`\xC9galit\xE9 parfaite entre ${s.name} et ${r.name}. \xC7a sent le fromage br\xFBl\xE9.`:a<120?`${s.name} est devant, mais ${r.name} lui colle au train. ${a} points d\u2019\xE9cart.`:Oe([`${s.name} m\xE8ne avec ${Math.round(s.score)} points. ${i.name}, tu es l\xE0 pour manger, c\u2019est bien aussi.`,`${s.name} prend le large. ${i.name}, on compte sur toi. Enfin, on essaie.`,`En t\xEAte, ${s.name}. En bas, ${i.name}. C\u2019est la vie.`]):"Joli.",{mood:"content",hold:1.4}),Nf()}async function nv(n){let e=N.here();if(e.length<4)return;let t=Math.min(...e.map(u=>u.gain||0)),i=Oe(e.filter(u=>(u.gain||0)===t)),s=_t(n.curses).slice(0,3);U.meule.go("cote"),U.view("question"),L.tagsMode("pied"),N.line(),we("tension"),e.forEach(u=>L.tag(u)),L.panel(`<div class="q"><h3>Coup bas</h3><h2 class="big">${Pe(i.name)} choisit une victime</h2><p class="hint">Le t\xE9l\xE9phone de la victime sera sabot\xE9 \xE0 la prochaine \xE9preuve</p></div>`,"side"),L.fit(L.$(".big"),4.8,2.4),U.chars.get(i.id).set("laugh"),ge(`${i.name}, tu as le moins marqu\xE9. Alors tu as droit \xE0 un coup bas. Choisis ta victime.`,{mood:"louche"}),N.wait(e.filter(u=>u!==i),`${i.name} pr\xE9pare un coup bas`);let r=await N.ask([i],()=>({s:"choice",title:"Qui veux-tu saboter ?",cols:2,opts:e.filter(u=>u!==i).map(u=>({v:u.id,label:u.name,c:u.color}))}),{time:18}),a=N.P(r.get(i.id))||Oe(e.filter(u=>u!==i));if(!a)return;let o=await N.ask([i],()=>({s:"choice",title:`Quel sabotage pour ${a.name} ?`,cols:1,opts:s.map(u=>({v:u,label:Qi[u].n,sub:Qi[u].d}))}),{time:15}),l=Qi[o.get(i.id)]?o.get(i.id):s[0];a.curse=l,N.st(i,"coupbas"),N.log.push({t:"coup",id:i.id,v:a.id,k:l});let c=U.chars.get(a.id);ee.stab(),c.set("scared"),L.panel(`<div class="q"><div class="hero">${Pt(a,"xxl")}<div><h2>${Pe(Qi[l].n)}</h2><p class="hint">${Pe(Qi[l].d)}</p></div></div></div>`,"side"),await ge(`${a.name}, ${i.name} t\u2019offre : ${Qi[l].n}. Bon courage.`,{mood:"choc",hold:.8})}var iv=[{k:"parjure",n:"Le Judas du jambon",d:n=>`a jur\xE9 ${n>1?n+" fois":""} et a vol\xE9 quand m\xEAme`},{k:"rire",n:"Le comique de service",d:n=>`${n} vote${n>1?"s":""} aux vannes`},{k:"grille",n:"Le grill\xE9",d:n=>`chop\xE9 ${n} fois par Jean-Raclette`},{k:"ko",n:"Le videur",d:n=>`${n} copain${n>1?"s":""} jet\xE9${n>1?"s":""} dans le po\xEAlon`},{k:"elu",n:"La star du groupe",d:n=>`\xE9lu ${n} fois par la table`},{k:"touche",n:"La cible",d:n=>`${n} projectile${n>1?"s":""} dans la t\xEAte`},{k:"lance",n:"Le lanceur fou",d:n=>`${n} projectile${n>1?"s":""} lanc\xE9${n>1?"s":""}`},{k:"cornichon",n:"L\u2019ami des cornichons",d:n=>`fauch\xE9 ${n} fois`},{k:"mystere",n:"Le myst\xE8re",d:n=>`${n} personne${n>1?"s":""} tromp\xE9e${n>1?"s":""}`},{k:"faussaire",n:"Le grand faussaire",d:()=>"personne ne l\u2019a d\xE9masqu\xE9"},{k:"pousse",n:"La main dans le dos",d:n=>`${n} poussette${n>1?"s":""}`},{k:"plouf",n:"Le gratin\xE9",d:n=>`tomb\xE9 ${n} fois dans le po\xEAlon`},{k:"sniper",n:"Le sniper",d:n=>`${n} tomate${n>1?"s":""} en pleine t\xEAte`},{k:"bouscule",n:"Le bulldozer",d:n=>`${n} bousculade${n>1?"s":""}`},{k:"tele",n:"Le t\xE9l\xE9pathe",d:n=>`${n} pens\xE9e${n>1?"s":""} en commun`},{k:"explose",n:"Le gourmand",d:n=>`explos\xE9 ${n} fois`},{k:"defi",n:"La machine",d:n=>`${n} manche${n>1?"s":""} gagn\xE9e${n>1?"s":""}`},{k:"flair",n:"Le d\xE9tective",d:n=>`${n} bonne${n>1?"s":""} intuition${n>1?"s":""}`}];function Uf(){let n=[],e=new Map;for(let t of _t(iv).sort((i,s)=>(s.k==="parjure")-(i.k==="parjure"))){let i=N.players.filter(r=>r.ready).map(r=>({p:r,x:N.stat[r.id]?.[t.k]||0})).filter(r=>r.x>0).sort((r,a)=>a.x-r.x||(e.get(r.p.id)||0)-(e.get(a.p.id)||0));if(!i.length)continue;let s=i.filter(r=>r.x===i[0].x).sort((r,a)=>(e.get(r.p.id)||0)-(e.get(a.p.id)||0))[0];(e.get(s.p.id)||0)>=2||(e.set(s.p.id,(e.get(s.p.id)||0)+1),n.push({k:t.k,n:t.n,p:s.p,d:t.d(s.x)}))}return n}async function sv(){let n=Lf(),e=Uf();if(!n.length)return;await hr(()=>{L.clear(),N.line({walk:!1}),U.meule.go("cote"),U.view("question"),U.cut(),L.tagsMode("pied"),n.forEach(o=>L.tag(o))}),N.wait(N.players,"La remise des troph\xE9es"),we("fete"),await ge("C\u2019est l\u2019heure des troph\xE9es. Ils ne valent rien, mais ils font mal.",{mood:"content"});for(let o of e.slice(0,5)){let l=U.chars.get(o.p.id);L.panel(`<div class="q"><h3>Troph\xE9e</h3><h2 class="big">${Pe(o.n)}</h2></div>`,"side"),L.fit(L.$(".big"),5,3),ee.roul(),ge(`${o.n}\u2026`,{mood:"louche"}),await j.sleep(1.9),ee.tada(),l.set("cheer"),U.burst(l.pos.x,2.6,2.6,40),L.panel(`<div class="q"><h3>${Pe(o.n)}</h3><div class="hero">${Pt(o.p,"xxl")}<h2>${Pe(o.p.name)}</h2></div><p class="hint">${Pe(o.d)}</p></div>`,"side"),await ge(`${o.p.name} ! ${o.d[0].toUpperCase()+o.d.slice(1)}.`,{mood:"content",hold:.7}),l.set("idle")}await hr(()=>{L.clear(),U.meule.go("haut"),L.tagsMode("tete"),n.slice(3).forEach((l,c)=>{let u=c%2?1:-1,h=Math.floor(c/2);U.chars.get(l.id).place(u*(4.6+h*1.35),1.4+h%2*.6).set("idle").face(-u*.4)}),n.slice(0,3).forEach((l,c)=>U.chars.get(l.id).place([0,-2.1,2.1][c],-.3).face(0)),n.forEach(l=>L.tag(l)),n.slice(0,3).forEach(l=>{L.tags.get(l.id).hide=!0,U.chars.get(l.id).root.visible=!1}),U.cam([0,4.2,15],[0,2.7,0],38),U.cut()}),we("tension");let t=async(o,l,c)=>{let u=n[o];if(!u)return;let h=U.chars.get(u.id);await ge(c,{mood:"louche",hold:.1}),ee.roul(),await j.sleep(1.1),h.root.visible=!0,L.tag(u,{txt:`${Math.round(u.score)}`}).hide=!1,Df(h,l,o?"#FFCB45":"#FFB01F"),h.set("cheer"),h.setHat(o?"haut":"couronne"),ee[o?"bon":"tada"](),U.burst(h.pos.x,l+2,0,60),await ge(`${u.name} !`,{mood:"content",hold:.5})};await t(2,1,"Troisi\xE8me place\u2026"),await t(1,1.7,"Deuxi\xE8me place\u2026"),we(null),await t(0,2.6,"Et le roi, ou la reine, de la raclette est\u2026"),we("fete"),U.party=!0,U.chars.forEach(o=>o.set("dance")),U.chars.get(n[0].id).set("cheer"),ee.bravo();for(let o=0;o<4;o++)U.confetti(90),ee.feu(),await j.sleep(1.1);N.wait(N.players,n[0].name+" gagne la Raclette Royale !");let i=await Uu(e),s=document.createElement("canvas");s.width=960,s.height=Math.round(i.height*.8),s.getContext("2d").drawImage(i,0,0,960,s.height);let r=.84,a;do a=s.toDataURL("image/jpeg",r),r-=.1;while(a.length>48e4&&r>.3);N.uiAll({s:"end",img:a}),ct.gaz=i,await j.sleep(2.5),Nf(),await hr(()=>{N.line({walk:!1}),U.chars.forEach(o=>o.set("dance")),L.tagsMode("pied"),n.forEach(o=>{L.tag(o)}),U.meule.go("cote"),U.view("question"),U.cut(),L.panel('<div class="une"></div><div class="unet"><h2>La une est sur vos t\xE9l\xE9phones</h2><p class="hint">Gardez-la en souvenir</p><button id="re" type="button">Rejouer</button></div>',"gazette"),i.className="gz",L.$(".une").append(i)}),ge("Merci la table. Vous \xE9tiez presque digestes.",{mood:"content"}),N.phase="fin",N.uiAll({s:"end",img:a}),await new Promise(o=>{It("#re").onclick=o;let l=N.onVip;N.onVip=(c,u)=>{c==="start"?o():l(c,u)},ct.restore=()=>{N.onVip=l}}),ct.restore(),U.party=!1}function Pf(){try{sessionStorage.rr_state=JSON.stringify({code:Jt.code,done:ct.done,prog:[...ct.prog],players:N.players.filter(n=>n.ready).map(n=>({id:n.id,name:n.name,color:n.color,av:n.av,score:n.score,bot:n.bot,dossier:n.dossier})),stat:N.stat,log:N.log.slice(-200)})}catch{}}function rv(){try{let n=JSON.parse(sessionStorage.rr_state||"null");if(!n||n.code!==Jt.code||!n.players.length)return;for(let e of n.players){if(N.P(e.id))continue;let t={...e,on:e.bot,ready:!0,in:{},ev:[]};N.players.push(t),U.add(t),L.tag(t)}N.stat=n.stat||{},N.log=n.log||[],n.done.length&&(ct.prog=new Set((n.prog||[]).filter(e=>!n.done.includes(e))),ct.prog.size||(ct.prog=Nl(8)),da("Partie retrouv\xE9e : les scores sont gard\xE9s"))}catch{}}async function av(){for(;;){await Kx(),ct.done=[],N.phase="jeu",j.skip(),await hr(()=>{L.clear(),U.meule.go("centre"),U.view("centre")}),N.wait(),we("lobby"),N.line(),await ge(Oe(cf),{mood:"content"});let n=N.here();await ge(`${n.length} candidats, une seule couronne. Gardez vos t\xE9l\xE9phones charg\xE9s et vos doigts propres.`,{mood:"louche"});let e=[...ct.prog].map(t=>ur.find(i=>i.id===t)).filter(Boolean);for(let t=0;t<e.length;t++){let i=e[t];if(N.here().length<i.min)continue;N.players.forEach(r=>{r.gain=0,r.ev=[],r.in={}}),xi(1);try{await ev(i,t,e.length),L.clear(),await i.run(()=>N.here())}catch(r){console.error(i.id,r),window.__err=(window.__err||"")+i.id+": "+(r.stack||r)+`
`,N.cur=null,L.timer(0),L.clear()}N.players.forEach(r=>{r.curse=null}),ct.done.push(i.id),Ou.add(i.id),Pf();let s=t===e.length-1||ct.stop;if(await tv(s),s)break;await nv(e[t+1]),Pf()}await sv();try{delete sessionStorage.rr_state}catch{}N.players.forEach(t=>{t.score=0,t.gain=0,U.chars.get(t.id)?.setHat(t.color%2?"cone":"haut")}),N.stat={},N.log=[],N.drawings=[],ct.prog=Nl(8),N.players=N.players.filter(t=>t.on||t.bot||(U.remove(t.id),L.untag(t.id),!1)),N.players.forEach(t=>{t.vus=[...t.vus||[],...t.dq||[]],t.dq=null,t.dossier={},t.back=!1})}}function da(n){let e=It("#toast");e.textContent=n,e.classList.add("on"),clearTimeout(da.t),da.t=setTimeout(()=>e.classList.remove("on"),3200)}function Ff(){if(j.paused=j.paused?0:1,It("#pause").classList.toggle("on",!!j.paused),Jt.send(null,{k:"pause",on:!!j.paused}),j.paused)try{speechSynthesis.cancel()}catch{}else N.players.forEach(n=>n.on&&N.resend(n))}function Of(){let n=It("#menu");if(n.classList.toggle("on")){let e=xu();n.innerHTML=`<div class="box"><h2>R\xE9glages</h2><label>Musique <input type="range" min="0" max="1" step=".05" value="${ys.music}" data-v="music"></label><label>Bruitages <input type="range" min="0" max="1.4" step=".05" value="${ys.sfx}" data-v="sfx"></label><label>Voix de Jean-Raclette <select id="vx"><option value="">Charabia</option>${e.map((t,i)=>`<option value="${i}" ${Zt.on&&Zt.v===t?"selected":""}>${Pe(t.name)}</option>`).join("")}</select></label><div class="lst">${N.players.filter(t=>t.ready).map(t=>`<span>${Kd(t)}<button type="button" data-k="${t.id}">Retirer</button></span>`).join("")}</div><div class="row"><button type="button" data-a="bot">Ajouter un robot</button><button type="button" data-a="full">Plein \xE9cran</button><button type="button" data-a="skip">Passer</button><button type="button" data-a="x">Fermer</button></div></div>`,n.querySelectorAll("[data-v]").forEach(t=>{t.oninput=()=>Zd(t.dataset.v,+t.value)}),n.querySelector("#vx").onchange=t=>{Zt.on=t.target.value!=="",Zt.on&&(Zt.v=e[+t.target.value]),j.sleep(0).then(()=>ge("Bonjour, moi c\u2019est Jean-Raclette."))},n.onclick=t=>{let i=t.target.dataset.k,s=t.target.dataset.a;i&&(N.kick(i),n.classList.remove("on")),s==="bot"&&Ms.add(),s==="full"&&Bf(),s==="skip"&&N.skip(),(s==="x"||t.target===n)&&n.classList.remove("on")}}}var Bf=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})};It("#cog").onclick=Of;addEventListener("keydown",n=>{if(n.target.matches&&n.target.matches("input,select"))return;let e=n.key.toLowerCase();e===" "||e==="arrowright"?(n.preventDefault(),N.skip()):e==="p"?Ff():e==="f"?Bf():e==="b"?Ms.add():e==="m"||e==="escape"?Of():e==="enter"&&Ul()});async function ov(){await Promise.all([document.fonts.load("60px Shrikhand"),document.fonts.load('800 40px "Bricolage Grotesque Variable"')]).catch(()=>{});try{U.init(It("#gl"),It("#labels"))}catch(e){throw It("#boot p").textContent="La 3D ne d\xE9marre pas. Dans les r\xE9glages du navigateur, active \xAB acc\xE9l\xE9ration mat\xE9rielle \xBB, puis relance-le. Ou essaie Edge ou Chrome.",It("#on").remove(),e}U.meule.go("centre"),U.view("centre"),nf(),Jt.start({room:async(e,t)=>{It("#off").classList.remove("on"),ct.url=await Qd(),ct.qr=Qx(ct.url+Jt.code),It("#coin").textContent=Jt.code,ct.room||(ct.room=1,rv());for(let i of e.on)N.onIn(i);N.phase==="lobby"&&It(".qr")&&(It(".qr").innerHTML=ct.qr,It(".code").textContent=Jt.code,It(".url").textContent=ct.url.replace(/^https?:\/\//,"").replace(/\/$/,""))},in:e=>N.onIn(e),out:e=>N.onOut(e),msg:(e,t)=>N.msg(e,t),off:()=>It("#off").classList.add("on"),dead:()=>da("Cette partie a \xE9t\xE9 ouverte sur un autre \xE9cran")});let n=()=>{Jd(),It("#boot").remove(),Cf.has("nofull")||document.documentElement.requestFullscreen?.().catch(()=>{});try{navigator.wakeLock?.request("screen").catch(()=>{})}catch{}av()};It("#on").onclick=n,Cf.has("auto")&&n()}Object.assign(window,{__rr:{show:N,world:U,clock:j,ui:L,net:Jt,bots:Ms,st:ct,start:Ul,GAMES:ur,gazette:Uu,trophies:Uf,music:we,voice:Zt}});ov();
