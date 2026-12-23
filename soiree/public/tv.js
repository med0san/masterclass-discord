var Gh=0,$l=1,Vh=2;var is=1,Hh=2,zs=3,Oi=0,Qt=1,en=2,ss=0,ks=1,Yl=2,Jl=3,Zl=4,Wh=5;var rs=100,qh=101,Xh=102,$h=103,Yh=104,Jh=200,Zh=201,Kh=202,jh=203,Kl=204,jl=205,Qh=206,eu=207,tu=208,nu=209,iu=210,su=211,ru=212,au=213,ou=214,Ea=0,Ca=1,Ra=2,Is=3,Pa=4,Ia=5,La=6,Da=7,ro=0,lu=1,cu=2,ti=0,Ql=1,ec=2,tc=3,nc=4,ic=5,sc=6,rc=7;var ac=300,Si=301,Bi=302,Lr=303,Dr=304,Ls=1e3,$n=1001,Na=1002,At=1003,ao=1004;var oc=1005;var un=1006,hu=1007;var as=1008;var mn=1009,lc=1010,cc=1011,Gs=1012,oo=1013,kn=1014,Mn=1015,Gn=1016,lo=1017,co=1018,os=1020,hc=35902,uc=35899,dc=1021,fc=1022,Vn=1023,Jn=1026,ni=1027,ho=1028,uo=1029,zi=1030,fo=1031;var po=1033,Nr=33776,Ur=33777,Fr=33778,Or=33779,mo=35840,go=35841,_o=35842,xo=35843,vo=36196,yo=37492,Mo=37496,So=37488,bo=37489,Br=37490,wo=37491,To=37808,Ao=37809,Eo=37810,Co=37811,Ro=37812,Po=37813,Io=37814,Lo=37815,Do=37816,No=37817,Uo=37818,Fo=37819,Oo=37820,Bo=37821,zo=36492,ko=36494,Go=36495,Vo=36283,Ho=36284,zr=36285,Wo=36286;var ar=2300,Ua=2301,Ta=2302,kl=2303,Gl=2400,Vl=2401,Hl=2402;var uu=3200;var qo=0,du=1,bi="",Bt="srgb",or="srgb-linear",lr="linear",dt="srgb";var Aa=7680;var fu=519,pu=512,mu=513,gu=514,pc=515,_u=516,xu=517,mc=518,gc=519,vu=35044;var _c="300 es",Cn=2e3,Ds=2001;function tf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var nf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nf.Float16Array=Float16Array);function sf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function cr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yu(){let n=cr("canvas");return n.style.display="block",n}var uh={},Ns=null;function xc(...n){let e="THREE."+n.shift();Ns?Ns("log",e,...n):console.log(e,...n)}function Mu(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Oe(...n){n=Mu(n);let e="THREE."+n.shift();if(Ns)Ns("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Fe(...n){n=Mu(n);let e="THREE."+n.shift();if(Ns)Ns("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Yn(...n){let e=n.join(" ");e in uh||(uh[e]=!0,Oe(...n))}function Su(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var bu={[Ea]:Ea,[Ra]:La,[Pa]:Pa,[Is]:Ia,[Ca]:Ca,[La]:Ra,[Da]:Da,[Ia]:Is},Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ml=Math.PI/180,Fa=180/Math.PI;function kr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function rf(n,e){return(n%e+e)%e}function gl(n,e,t){return(1-t)*n+t*e}function Xo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function vc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function of(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var wc=class wc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wc.prototype.isVector2=!0;var Je=wc,Kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],_=r[a+1],m=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==_||h!==m){let g=l*d+c*_+h*m+u*y;g<0&&(d=-d,_=-_,m=-m,y=-y,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),A=Math.sin(v);p=Math.sin(p*v)/A,o=Math.sin(o*v)/A,l=l*p+d*o,c=c*p+_*o,h=h*p+m*o,u=u*p+y*o}else{l=l*p+d*o,c=c*p+_*o,h=h*p+m*o,u=u*p+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],_=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*_-c*d,e[t+1]=l*m+h*d+c*u-o*_,e[t+2]=c*m+h*_+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),_=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*_*m,this._y=c*_*u-d*h*m,this._z=c*h*m+d*_*u,this._w=c*h*u-d*_*m;break;case"YXZ":this._x=d*h*u+c*_*m,this._y=c*_*u-d*h*m,this._z=c*h*m-d*_*u,this._w=c*h*u+d*_*m;break;case"ZXY":this._x=d*h*u-c*_*m,this._y=c*_*u+d*h*m,this._z=c*h*m+d*_*u,this._w=c*h*u-d*_*m;break;case"ZYX":this._x=d*h*u-c*_*m,this._y=c*_*u+d*h*m,this._z=c*h*m-d*_*u,this._w=c*h*u+d*_*m;break;case"YZX":this._x=d*h*u+c*_*m,this._y=c*_*u+d*h*m,this._z=c*h*m-d*_*u,this._w=c*h*u-d*_*m;break;case"XZY":this._x=d*h*u-c*_*m,this._y=c*_*u-d*h*m,this._z=c*h*m+d*_*u,this._w=c*h*u+d*_*m;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let _=.5/Math.sqrt(d+1);this._w=.25/_,this._x=(h-l)*_,this._y=(r-c)*_,this._z=(a-s)*_}else if(i>o&&i>u){let _=2*Math.sqrt(1+i-o-u);this._w=(h-l)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+c)/_}else if(o>u){let _=2*Math.sqrt(1+o-i-u);this._w=(r-c)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(l+h)/_}else{let _=2*Math.sqrt(1+u-i-o);this._w=(a-s)/_,this._x=(r+c)/_,this._y=(l+h)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tc=class Tc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tc.prototype.isVector3=!0;var V=Tc,_l=new V,dh=new Kn,Ac=class Ac{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],_=i[5],m=i[8],y=s[0],g=s[3],p=s[6],v=s[1],A=s[4],C=s[7],R=s[2],S=s[5],f=s[8];return r[0]=a*y+o*v+l*R,r[3]=a*g+o*A+l*S,r[6]=a*p+o*C+l*f,r[1]=c*y+h*v+u*R,r[4]=c*g+h*A+u*S,r[7]=c*p+h*C+u*f,r[2]=d*y+_*v+m*R,r[5]=d*g+_*A+m*S,r[8]=d*p+_*C+m*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,_=c*r-a*l,m=t*u+i*d+s*_;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=_*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xl.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xl.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ac.prototype.isMatrix3=!0;var Ve=Ac,xl=new Ve,fh=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lf(){let n={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[or]:{primaries:e,whitePoint:i,transfer:lr,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),n}var st=lf();function mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gs,Oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gs===void 0&&(gs=cr("canvas")),gs.width=e.width,gs.height=e.height;let s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mi(t[i]/255)*255):t[i]=mi(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cf=0,Us=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vl(s[a].image)):r.push(vl(s[a]))}else r=vl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function vl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var hf=0,yl=new V,dn=class n extends Zn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=$n,s=$n,r=un,a=as,o=Vn,l=mn,c=n.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=kr(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=ac;dn.DEFAULT_ANISOTROPY=1;var Ec=class Ec{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],_=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+_+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,C=(_+1)/2,R=(p+1)/2,S=(h+d)/4,f=(u+y)/4,x=(m+g)/4;return A>C&&A>R?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=S/i,r=f/i):C>R?C<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),i=S/s,r=x/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=f/r,s=x/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+_+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ec.prototype.isVector4=!0;var vt=Ec,Ba=class extends Zn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Us(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Ba{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},hr=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var so=class so{constructor(e,t,i,s,r,a,o,l,c,h,u,d,_,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,_,m,y,g)}set(e,t,i,s,r,a,o,l,c,h,u,d,_,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=_,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new so().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,_=a*u,m=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=_+m*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=m+_*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,_=l*u,m=c*h,y=c*u;t[0]=d+y*o,t[4]=m*o-_,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=_*o-m,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,_=l*u,m=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=m+_*o,t[1]=_+m*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,_=a*u,m=o*h,y=o*u;t[0]=l*h,t[4]=m*c-_,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=_*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,_=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=m*u+_,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=_*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,_=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=_*u-m,t[2]=m*u-_,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uf,e,df)}lookAt(e,t,i){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ci.crossVectors(i,_n),Ci.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ci.crossVectors(i,_n)),Ci.normalize(),Kr.crossVectors(_n,Ci),s[0]=Ci.x,s[4]=Kr.x,s[8]=_n.x,s[1]=Ci.y,s[5]=Kr.y,s[9]=_n.y,s[2]=Ci.z,s[6]=Kr.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],_=i[13],m=i[2],y=i[6],g=i[10],p=i[14],v=i[3],A=i[7],C=i[11],R=i[15],S=s[0],f=s[4],x=s[8],b=s[12],w=s[1],M=s[5],L=s[9],P=s[13],N=s[2],B=s[6],G=s[10],U=s[14],Y=s[3],$=s[7],te=s[11],ye=s[15];return r[0]=a*S+o*w+l*N+c*Y,r[4]=a*f+o*M+l*B+c*$,r[8]=a*x+o*L+l*G+c*te,r[12]=a*b+o*P+l*U+c*ye,r[1]=h*S+u*w+d*N+_*Y,r[5]=h*f+u*M+d*B+_*$,r[9]=h*x+u*L+d*G+_*te,r[13]=h*b+u*P+d*U+_*ye,r[2]=m*S+y*w+g*N+p*Y,r[6]=m*f+y*M+g*B+p*$,r[10]=m*x+y*L+g*G+p*te,r[14]=m*b+y*P+g*U+p*ye,r[3]=v*S+A*w+C*N+R*Y,r[7]=v*f+A*M+C*B+R*$,r[11]=v*x+A*L+C*G+R*te,r[15]=v*b+A*P+C*U+R*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],_=e[14],m=e[3],y=e[7],g=e[11],p=e[15],v=l*_-c*d,A=o*_-c*u,C=o*d-l*u,R=a*_-c*h,S=a*d-l*h,f=a*u-o*h;return t*(y*v-g*A+p*C)-i*(m*v-g*R+p*S)+s*(m*A-y*R+p*f)-r*(m*C-y*S+g*f)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],_=e[11],m=e[12],y=e[13],g=e[14],p=e[15],v=t*o-i*a,A=t*l-s*a,C=t*c-r*a,R=i*l-s*o,S=i*c-r*o,f=s*c-r*l,x=h*y-u*m,b=h*g-d*m,w=h*p-_*m,M=u*g-d*y,L=u*p-_*y,P=d*p-_*g,N=v*P-A*L+C*M+R*w-S*b+f*x;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return e[0]=(o*P-l*L+c*M)*B,e[1]=(s*L-i*P-r*M)*B,e[2]=(y*f-g*S+p*R)*B,e[3]=(d*S-u*f-_*R)*B,e[4]=(l*w-a*P-c*b)*B,e[5]=(t*P-s*w+r*b)*B,e[6]=(g*C-m*f-p*A)*B,e[7]=(h*f-d*C+_*A)*B,e[8]=(a*L-o*w+c*x)*B,e[9]=(i*w-t*L-r*x)*B,e[10]=(m*S-y*C+p*v)*B,e[11]=(u*C-h*S-_*v)*B,e[12]=(o*b-a*M-l*x)*B,e[13]=(t*M-i*b+s*x)*B,e[14]=(y*A-m*R-g*v)*B,e[15]=(h*R-u*A+d*v)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,_=r*h,m=r*u,y=a*h,g=a*u,p=o*u,v=l*c,A=l*h,C=l*u,R=i.x,S=i.y,f=i.z;return s[0]=(1-(y+p))*R,s[1]=(_+C)*R,s[2]=(m-A)*R,s[3]=0,s[4]=(_-C)*S,s[5]=(1-(d+p))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+A)*f,s[9]=(g-v)*f,s[10]=(1-(d+y))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),l=_s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let c=1/a,h=1/o,u=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,t.setFromRotationMatrix(Nn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Cn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),_=(i+s)/(i-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Cn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ds)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Cn,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),_=-(i+s)/(i-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Cn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ds)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};so.prototype.isMatrix4=!0;var ft=so,_s=new V,Nn=new ft,uf=new V(0,0,0),df=new V(1,1,1),Ci=new V,Kr=new V,_n=new V,mh=new ft,gh=new Kn,gi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,_),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,_),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gh.setFromEuler(this),this.setFromQuaternion(gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ff=0,_h=new V,xs=new Kn,hi=new ft,jr=new V,Qs=new V,pf=new V,mf=new Kn,xh=new V(1,0,0),vh=new V(0,1,0),yh=new V(0,0,1),Mh={type:"added"},gf={type:"removed"},vs={type:"childadded",child:null},Ml={type:"childremoved",child:null},Sl=!0,bl=!0,Zt=class n extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new gi,i=new Kn,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ve}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Sl,this.matrixWorldAutoUpdate=bl,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(xh,e)}rotateY(e){return this.rotateOnAxis(vh,e)}rotateZ(e){return this.rotateOnAxis(yh,e)}translateOnAxis(e,t){return _h.copy(e).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xh,e)}translateY(e){return this.translateOnAxis(vh,e)}translateZ(e){return this.translateOnAxis(yh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jr.copy(e):jr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Qs,jr,this.up):hi.lookAt(jr,Qs,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(hi),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mh),vs.child=e,this.dispatchEvent(vs),vs.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gf),Ml.child=e,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mh),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,pf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,mf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),_=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),_.length>0&&(i.animations=_),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl=e}};Zt.DEFAULT_UP=new V(0,1,0);var ut=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_f={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),_=.02,m=.005;c.inputState.pinching&&d>_+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=_-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_f)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function wl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=rf(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=wl(a,r,e+1/3),this.g=wl(a,r,e),this.b=wl(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function i(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let i=wu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return st.workingToColorSpace(an.copy(this),e),Math.round(rt(an.r*255,0,255))*65536+Math.round(rt(an.g*255,0,255))*256+Math.round(rt(an.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Bt){st.workingToColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(Ki),Un.s===0&&(Un.h=Ki.h),Ki.s===0&&(Ki.h=Un.h);let i=gl(Un.h,Ki.h,t),s=gl(Un.s,Ki.s,t),r=gl(Un.l,Ki.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new qe;qe.NAMES=wu;var dr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fr=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new V,ui=new V,Tl=new V,di=new V,ys=new V,Ms=new V,Sh=new V,Al=new V,El=new V,Cl=new V,Rl=new vt,Pl=new vt,Il=new vt,pr=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fn.subVectors(s,t),ui.subVectors(i,t),Tl.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(ui),l=Fn.dot(Tl),c=ui.dot(ui),h=ui.dot(Tl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,_=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-_-m,m,_)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Rl.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Rl.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,i),Il.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Rl,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Il,r.z),a}static isFrontFacing(e,t,i,s){return Fn.subVectors(i,t),ui.subVectors(e,t),Fn.cross(ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Fn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,i),Ms.subVectors(r,i),Al.subVectors(e,i);let l=ys.dot(Al),c=Ms.dot(Al);if(l<=0&&c<=0)return t.copy(i);El.subVectors(e,s);let h=ys.dot(El),u=Ms.dot(El);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(ys,a);Cl.subVectors(e,r);let _=ys.dot(Cl),m=Ms.dot(Cl);if(m>=0&&_<=m)return t.copy(r);let y=_*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Ms,o);let g=h*m-_*u;if(g<=0&&u-h>=0&&_-m>=0)return Sh.subVectors(r,s),o=(u-h)/(u-h+(_-m)),t.copy(s).addScaledVector(Sh,o);let p=1/(g+y+d);return a=y*p,o=d*p,t.copy(i).addScaledVector(ys,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qr.copy(i.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(er),ea.subVectors(this.max,er),Ss.subVectors(e.a,er),bs.subVectors(e.b,er),ws.subVectors(e.c,er),!Ll(xf,Ss,bs,ws,ea)))return!1;Ri.subVectors(bs,Ss),Pi.subVectors(ws,bs),ji.subVectors(Ss,ws);let t=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-ji.z,ji.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,ji.z,0,-ji.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-ji.y,ji.x,0];return Ll(t,Ss,bs,ws,ea)?(ta.crossVectors(Ri,Pi),t=[ta.x,ta.y,ta.z],Ll(t,Ss,bs,ws,ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new V,new V,new V,new V,new V,new V,new V,new V],On=new V,Qr=new jn,Ss=new V,bs=new V,ws=new V,Ri=new V,Pi=new V,ji=new V,er=new V,ea=new V,ta=new V,Qi=new V,xf=[1,0,0,0,1,0,0,0,1];function Ll(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Qi.fromArray(n,r);let o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=e.dot(Qi),c=t.dot(Qi),h=i.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Nt=new V,na=new Je,vf=0,zn=class extends Zn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vu,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?vc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):af(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.array)}};var mr=class extends zn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var gr=class extends zn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends zn{constructor(e,t,i){super(new Float32Array(e),t,i)}},yf=new jn,tr=new V,Dl=new V,_i=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):yf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);let t=tr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(tr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(Dl)),this.expandByPoint(tr.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mf=0,En=new ft,Nl=new Zt,Ts=new V,xn=new jn,nr=new jn,qn=new V,ia=new V,sa=new V,Kt=class n extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tf(e)?gr:mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ve().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,i){return En.makeTranslation(e,t,i),this.applyMatrix4(En),this}scale(e,t,i){return En.makeScale(e,t,i),this.applyMatrix4(En),this}lookAt(e){return Nl.lookAt(e),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ia.addVectors(this.boundingBox.min,xn.min),sa.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(ia),this.boundingBox.expandByPoint(sa)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(ia.addVectors(xn.min,nr.min),sa.addVectors(xn.max,nr.max),xn.expandByPoint(ia),xn.expandByPoint(sa)):(xn.expandByPoint(nr.min),xn.expandByPoint(nr.max))}xn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)qn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(qn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qn.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(e,c),qn.add(Ts)),s=Math.max(s,i.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new zn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let b=0;b<i.count;b++)o[b]=new V,l[b]=new V;let h=new V,u=new V,d=new V,_=new Je,m=new Je,y=new Je,g=new V,p=new V;function v(b,w,M){c[b]=c[w]=c[M]=1,h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,M),_.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),y.fromBufferAttribute(r,M),u.sub(h),d.sub(h),m.sub(_),y.sub(_);let L=1/(m.x*y.y-y.x*m.y);isFinite(L)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(L),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(L),o[b].add(g),o[w].add(g),o[M].add(g),l[b].add(p),l[w].add(p),l[M].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let b=0,w=A.length;b<w;++b){let M=A[b],L=M.start,P=M.count;for(let N=L,B=Math.min(e.count,L+P);N<B;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let C=new V,R=new V,S=new V,f=new V;function x(b){S.fromBufferAttribute(s,b),f.copy(S);let w=o[b];C.copy(w),C.sub(S.multiplyScalar(S.dot(w))).normalize(),C.lengthSq()===0&&(Math.abs(f.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(f,C).normalize()),R.crossVectors(f,w);let L=R.dot(l[b])<0?-1:1;a.setXYZW(b,C.x,C.y,C.z,L)}for(let b=0,w=i.count;b<w;++b)c[b]&&x(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new zn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,_=i.count;d<_;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let d=0,_=e.count;d<_;d+=3){let m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,_=t.count;d<_;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qn.fromBufferAttribute(e,t),qn.normalize(),e.setXYZ(t,qn.x,qn.y,qn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),_=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?_=l[y]*o.data.stride+o.offset:_=l[y]*h;for(let p=0;p<h;p++)d[m++]=c[_++]}return new zn(d,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],_=e(d,i);l.push(_)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let _=c[u];h.push(_.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,_=u.length;d<_;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ul=new V,Sf=new V,bf=new Ve,Bn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ul.subVectors(i,t).cross(Sf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ul),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||bf.getNormalMatrix(e),s=this.coplanarPoint(Ul).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wf=0,xi=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=ks,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=jl,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Bn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var pi=new V,Fl=new V,ra=new V,aa=new V,_r=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Fl.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),aa.copy(this.origin).sub(Fl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ra),o=aa.dot(this.direction),l=-aa.dot(ra),c=aa.lengthSq(),h=Math.abs(1-a*a),u,d,_,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,_=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),_=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),_=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),_=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),_=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),_=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),_=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fl).addScaledVector(ra,d),_}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let i=pi.dot(this.direction),s=pi.dot(pi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,_=e.z-a.z,m=t.x-a.x,y=t.y-a.y,g=t.z-a.z,p=i.x-a.x,v=i.y-a.y,A=i.z-a.z,C=Math.abs(l),R=Math.abs(c),S=Math.abs(h),f,x,b,w,M,L,P,N,B,G,U,Y;if(C>=R&&C>=S?(b=l,L=u,B=m,Y=p,l>=0?(f=c,x=h,w=d,M=_,P=y,N=g,G=v,U=A):(f=h,x=c,w=_,M=d,P=g,N=y,G=A,U=v)):R>=S?(b=c,L=d,B=y,Y=v,c>=0?(f=h,x=l,w=_,M=u,P=g,N=m,G=A,U=p):(f=l,x=h,w=u,M=_,P=m,N=g,G=p,U=A)):(b=h,L=_,B=g,Y=A,h>=0?(f=l,x=c,w=u,M=d,P=m,N=y,G=p,U=v):(f=c,x=l,w=d,M=u,P=y,N=m,G=v,U=p)),b===0)return null;let $=f/b,te=x/b,ye=1/b,Se=w-$*L,Ge=M-te*L,Q=P-$*B,xe=N-te*B,we=G-$*Y,Ie=U-te*Y,ve=we*xe-Ie*Q,We=Se*Ie-Ge*we,Lt=Q*Ge-xe*Se;if(s){if(ve<0||We<0||Lt<0)return null}else if((ve<0||We<0||Lt<0)&&(ve>0||We>0||Lt>0))return null;let De=ve+We+Lt;if(De===0)return null;let gt=ye*(ve*L+We*B+Lt*Y);return(De>0?gt<0:gt>0)?null:this.at(gt/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bh=new ft,es=new _r,oa=new _i,wh=new V,la=new V,ca=new V,ha=new V,Th=new V,Ah=new V,Eh=new V,ua=new Je,da=new Je,fa=new Je,Ol=new vt,pa=new vt,Ch=new V,ma=new V,Xe=class extends Zt{constructor(e=new Kt,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){pa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Ol.fromBufferAttribute(a[c],t),o?pa.addScaledVector(Ol,u):pa.addScaledVector(Ol.sub(i),u))}i.add(pa)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(oa.containsPoint(es.origin)===!1&&(es.intersectSphere(oa,wh)===null||es.origin.distanceToSquared(wh)>(e.far-e.near)**2))&&(bh.copy(r).invert(),es.copy(e.ray).applyMatrix4(bh),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,_=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,_.start),A=Math.min(o.count,Math.min(g.start+g.count,_.start+_.count));for(let C=v,R=A;C<R;C+=3){let S=o.getX(C),f=o.getX(C+1),x=o.getX(C+2);s=ga(this,p,e,i,c,h,u,S,f,x),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,_.start),y=Math.min(o.count,_.start+_.count);for(let g=m,p=y;g<p;g+=3){let v=o.getX(g),A=o.getX(g+1),C=o.getX(g+2);s=ga(this,a,e,i,c,h,u,v,A,C),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,_.start),A=Math.min(l.count,Math.min(g.start+g.count,_.start+_.count));for(let C=v,R=A;C<R;C+=3){let S=C,f=C+1,x=C+2;s=ga(this,p,e,i,c,h,u,S,f,x),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,_.start),y=Math.min(l.count,_.start+_.count);for(let g=m,p=y;g<p;g+=3){let v=g,A=g+1,C=g+2;s=ga(this,a,e,i,c,h,u,v,A,C),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Tf(n,e,t,i,s,r,a,o){let l;if(e.side===Qt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Oi,o),l===null)return null;ma.copy(o),ma.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ma);return c<t.near||c>t.far?null:{distance:c,point:ma.clone(),object:n}}function ga(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,la),n.getVertexAttribute("position",l,ca),n.getVertexAttribute("position",c,ha);let h=Tf(n,e,t,i,la,ca,ha,Ch);if(h){let u=new V;pr.getBarycoord(Ch,la,ca,ha,u),s&&(n.getVertexAttribute("uv",o,ua),n.getVertexAttribute("uv",l,da),n.getVertexAttribute("uv",c,fa),h.uv=new Je().addScaledVector(ua,u.x).addScaledVector(da,u.y).addScaledVector(fa,u.z)),r&&(n.getVertexAttribute("uv1",o,ua),n.getVertexAttribute("uv1",l,da),n.getVertexAttribute("uv1",c,fa),h.uv1=new Je().addScaledVector(ua,u.x).addScaledVector(da,u.y).addScaledVector(fa,u.z)),a&&(n.getVertexAttribute("normal",o,Th),n.getVertexAttribute("normal",l,Ah),n.getVertexAttribute("normal",c,Eh),h.normal=new V().addScaledVector(Th,u.x).addScaledVector(Ah,u.y).addScaledVector(Eh,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};pr.getNormal(la,ca,ha,d.normal),h.face=d,h.barycoord=u}return h}var xr=class extends dn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=At,h=At,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends zn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},As=new ft,Rh=new ft,_a=[],Ph=new jn,Af=new ft,ir=new Xe,sr=new _i,yr=class extends Xe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Af)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,As),Ph.copy(e.boundingBox).applyMatrix4(As),this.boundingBox.union(Ph)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,As),sr.copy(e.boundingSphere).applyMatrix4(As),this.boundingSphere.union(sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(i),e.ray.intersectsSphere(sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),Rh.multiplyMatrices(i,As),ir.matrixWorld=Rh,ir.raycast(e,_a);for(let a=0,o=_a.length;a<o;a++){let l=_a[a];l.instanceId=r,l.object=this,t.push(l)}_a.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new xr(new Float32Array(s*this.count),s,this.count,ho,Mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ts=new _i,Ef=new Je(.5,.5),xa=new V,Li=class{constructor(e=new Bn,t=new Bn,i=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Cn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],_=r[7],m=r[8],y=r[9],g=r[10],p=r[11],v=r[12],A=r[13],C=r[14],R=r[15];if(s[0].setComponents(c-a,_-h,p-m,R-v).normalize(),s[1].setComponents(c+a,_+h,p+m,R+v).normalize(),s[2].setComponents(c+o,_+u,p+y,R+A).normalize(),s[3].setComponents(c-o,_-u,p-y,R-A).normalize(),i)s[4].setComponents(l,d,g,C).normalize(),s[5].setComponents(c-l,_-d,p-g,R-C).normalize();else if(s[4].setComponents(c-l,_-d,p-g,R-C).normalize(),t===Cn)s[5].setComponents(c+l,_+d,p+g,R+C).normalize();else if(t===Ds)s[5].setComponents(l,d,g,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=Ef.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ih=new ft,ka=class n{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ih.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Li),i[s].setFromProjectionMatrix(Ih,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Li),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Os=class extends xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ga=new V,Va=new V,Lh=new ft,rr=new _r,va=new _i,Bl=new V,Dh=new V,Mr=class extends Zt{constructor(e=new Kt,t=new Os){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ga.fromBufferAttribute(t,s-1),Va.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ga.distanceTo(Va);e.setAttribute("lineDistance",new ct(i,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(s),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;Lh.copy(s).invert(),rr.copy(e.ray).applyMatrix4(Lh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let _=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let y=_,g=m-1;y<g;y+=c){let p=h.getX(y),v=h.getX(y+1),A=ya(this,e,rr,l,p,v,y);A&&t.push(A)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(_),p=ya(this,e,rr,l,y,g,m-1);p&&t.push(p)}}else{let _=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let y=_,g=m-1;y<g;y+=c){let p=ya(this,e,rr,l,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=ya(this,e,rr,l,m-1,_,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ya(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Ga.fromBufferAttribute(o,s),Va.fromBufferAttribute(o,r),t.distanceSqToSegment(Ga,Va,Bl,Dh)>i)return;Bl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Bl);if(!(c<e.near||c>e.far))return{distance:c,point:Dh.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Sr=class extends dn{constructor(e=[],t=Si,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vi=class extends dn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends dn{constructor(e,t,i=kn,s,r,a,o=At,l=At,c,h=Jn,u=1){if(h!==Jn&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},br=class extends yi{constructor(e,t=kn,i=Si,s,r,a=At,o=At,l,c=Jn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wr=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rn=class n extends Kt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,_=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function m(y,g,p,v,A,C,R,S,f,x,b){let w=C/f,M=R/x,L=C/2,P=R/2,N=S/2,B=f+1,G=x+1,U=0,Y=0,$=new V;for(let te=0;te<G;te++){let ye=te*M-P;for(let Se=0;Se<B;Se++){let Ge=Se*w-L;$[y]=Ge*v,$[g]=ye*A,$[p]=N,c.push($.x,$.y,$.z),$[y]=0,$[g]=0,$[p]=S>0?1:-1,h.push($.x,$.y,$.z),u.push(Se/f),u.push(1-te/x),U+=1}}for(let te=0;te<x;te++)for(let ye=0;ye<f;ye++){let Se=d+ye+B*te,Ge=d+ye+B*(te+1),Q=d+(ye+1)+B*(te+1),xe=d+(ye+1)+B*te;l.push(Se,Ge,xe),l.push(Ge,Q,xe),Y+=6}o.addGroup(_,Y,b),_+=Y,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},fn=class n extends Kt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,_=2*u+d,m=i*2+r,y=s+1,g=new V,p=new V;for(let v=0;v<=m;v++){let A=0,C=0,R=0,S=0;if(v<=i){let b=v/i,w=b*Math.PI/2;C=-h-e*Math.cos(w),R=e*Math.sin(w),S=-e*Math.cos(w),A=b*u}else if(v<=i+r){let b=(v-i)/r;C=-h+b*t,R=e,S=0,A=u+b*d}else{let b=(v-i-r)/i,w=b*Math.PI/2;C=h+e*Math.sin(w),R=e*Math.cos(w),S=e*Math.sin(w),A=u+d+b*u}let f=Math.max(0,Math.min(1,A/_)),x=0;v===0?x=-.5/s:v===m&&(x=.5/s);for(let b=0;b<=s;b++){let w=b/s,M=w*Math.PI*2,L=Math.sin(M),P=Math.cos(M);p.x=-R*P,p.y=C,p.z=R*L,o.push(p.x,p.y,p.z),g.set(-R*P,S,R*L),g.normalize(),l.push(g.x,g.y,g.z),c.push(w+x,f)}if(v>0){let b=(v-1)*y;for(let w=0;w<s;w++){let M=b+w,L=b+w+1,P=v*y+w,N=v*y+w+1;a.push(M,L,P),a.push(L,N,P)}}}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Qn=class n extends Kt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new V,h=new Je;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let _=i+u/t*s;c.x=e*Math.cos(_),c.y=e*Math.sin(_),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zt=class n extends Kt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],_=[],m=0,y=[],g=i/2,p=0;v(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(_,2));function v(){let C=new V,R=new V,S=0,f=(t-e)/i;for(let x=0;x<=r;x++){let b=[],w=x/r,M=w*(t-e)+e;for(let L=0;L<=s;L++){let P=L/s,N=P*l+o,B=Math.sin(N),G=Math.cos(N);R.x=M*B,R.y=-w*i+g,R.z=M*G,u.push(R.x,R.y,R.z),C.set(B,f,G).normalize(),d.push(C.x,C.y,C.z),_.push(P,1-w),b.push(m++)}y.push(b)}for(let x=0;x<s;x++)for(let b=0;b<r;b++){let w=y[b][x],M=y[b+1][x],L=y[b+1][x+1],P=y[b][x+1];(e>0||b!==0)&&(h.push(w,M,P),S+=3),(t>0||b!==r-1)&&(h.push(M,L,P),S+=3)}c.addGroup(p,S,0),p+=S}function A(C){let R=m,S=new Je,f=new V,x=0,b=C===!0?e:t,w=C===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*w,0),d.push(0,w,0),_.push(.5,.5),m++;let M=m;for(let L=0;L<=s;L++){let N=L/s*l+o,B=Math.cos(N),G=Math.sin(N);f.x=b*G,f.y=g*w,f.z=b*B,u.push(f.x,f.y,f.z),d.push(0,w,0),S.x=B*.5+.5,S.y=G*.5*w+.5,_.push(S.x,S.y),m++}for(let L=0;L<s;L++){let P=R+L,N=M+L;C===!0?h.push(N,N+1,P):h.push(N+1,N,P),x+=3}c.addGroup(p,x,C===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ns=class n extends zt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mi=class n extends Kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,_=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let v=p*d-a;for(let A=0;A<c;A++){let C=A*u-r;m.push(C,-v,0),y.push(0,0,1),g.push(A/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let A=v+c*p,C=v+c*(p+1),R=v+1+c*(p+1),S=v+1+c*p;_.push(A,C,S),_.push(C,R,S)}this.setIndex(_),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Tr=class n extends Kt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,_=new V,m=new Je;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let p=r+g/i*a;_.x=u*Math.cos(p),_.y=u*Math.sin(p),l.push(_.x,_.y,_.z),c.push(0,0,1),m.x=(_.x/t+1)/2,m.y=(_.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<s;y++){let g=y*(i+1);for(let p=0;p<i;p++){let v=p+g,A=v,C=v+i+1,R=v+i+2,S=v+1;o.push(A,C,S),o.push(C,R,S)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Et=class n extends Kt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new V,d=new V,_=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){let v=[],A=p/i,C=a+A*o,R=e*Math.cos(C),S=Math.sqrt(e*e-R*R),f=0;p===0&&a===0?f=.5/t:p===i&&l===Math.PI&&(f=-.5/t);for(let x=0;x<=t;x++){let b=x/t,w=s+b*r;u.x=-S*Math.cos(w),u.y=R,u.z=S*Math.sin(w),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(b+f,1-A),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let A=h[p][v+1],C=h[p][v],R=h[p+1][v],S=h[p+1][v+1];(p!==0||a>0)&&_.push(A,C,S),(p!==i-1||l<Math.PI)&&_.push(C,R,S)}this.setIndex(_),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Di=class n extends Kt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new V,_=new V,m=new V;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let p=0;p<=s;p++){let v=p/s*r;_.x=(e+t*Math.cos(g))*Math.cos(v),_.y=(e+t*Math.cos(g))*Math.sin(v),_.z=t*Math.sin(g),c.push(_.x,_.y,_.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(_,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let p=(s+1)*y+g-1,v=(s+1)*(y-1)+g-1,A=(s+1)*(y-1)+g,C=(s+1)*y+g;l.push(p,v,C),l.push(v,A,C)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ls(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Nh(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Nh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function on(n){let e={};for(let t=0;t<n.length;t++){let i=ls(n[t]);for(let s in i)e[s]=i[s]}return e}function Nh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Cf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Tu={clone:ls,merge:on},Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Cf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ft().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ha=class extends ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var It=class extends xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=ro,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wa=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qa=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Es(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ma(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ni=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends Ni{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vl:r=e,o=2*t-i;break;case Hl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vl:a=e,l=2*i-t;break;case Hl:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,_=this._weightNext,m=(i-t)/(s-t),y=m*m,g=y*m,p=-d*g+2*d*y-d*m,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,A=(-1-_)*g+(1.5+_)*y+.5*m,C=_*g-_*y;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+v*a[c+R]+A*a[l+R]+C*a[u+R];return r}},$a=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ya=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ja=class extends Ni{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(s-t),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let d=o*2,_=e-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],p=_*d+m*2,v=u[p],A=u[p+1],C=e*d+m*2,R=h[C],S=h[C+1],f=Lf(i,t,v,R,s);r[m]=Au(f,y,A,S,g)}return r}};function Au(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function If(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Lf(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Au(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=If(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ma(e.settings)&&(i.settings={inTangents:Es(e.settings.inTangents,Array),outTangents:Es(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ar:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case Ta:t=this.InterpolantFactoryMethodSmooth;break;case kl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Oe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return kl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ma(this.settings)&&(Uh(this.settings.inTangents,e),Uh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ma(this.settings)&&(Fh(this.settings.inTangents,e),Fh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Fe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&sf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ta,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,_=u+i;for(let m=0;m!==i;++m){let y=t[u+m];if(y!==t[d+m]||y!==t[_+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let _=0;_!==i;++_)t[d+_]=t[u+_]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Fh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Ua;var Ui=class extends yn{constructor(e,t,i){super(e,t,i)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=ar;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends yn{constructor(e,t,i,s){super(e,t,i,s)}};Za.prototype.ValueTypeName="color";var Ka=class extends yn{constructor(e,t,i,s){super(e,t,i,s)}};Ka.prototype.ValueTypeName="number";var ja=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ar=class extends yn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends yn{constructor(e,t,i){super(e,t,i)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=ar;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends yn{constructor(e,t,i,s){super(e,t,i,s)}};Qa.prototype.ValueTypeName="vector";var eo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let _=c[u],m=c[u+1];if(_.global&&(_.lastIndex=0),_.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Eu=new eo,to=class{constructor(e){this.manager=e!==void 0?e:Eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};to.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cr=class extends Er{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zl=new ft,Oh=new V,Bh=new V,no=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oh),Bh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(zl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ds||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sa=new V,ba=new Kn,Xn=new V,Rr=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sa,ba,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Sa,ba,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,Xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ii=new V,zh=new Je,kh=new Je,hn=class extends Rr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ml*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,zh,kh),t.subVectors(kh,zh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ml*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Pr=class extends Rr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wl=class extends no{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Wl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cs=-90,Rs=1,Bs=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Cs,Rs,e,t);s.layers=this.layers,this.add(s);let r=new hn(Cs,Rs,e,t);r.layers=this.layers,this.add(r);let a=new hn(Cs,Rs,e,t);a.layers=this.layers,this.add(a);let o=new hn(Cs,Rs,e,t);o.layers=this.layers,this.add(o);let l=new hn(Cs,Rs,e,t);l.layers=this.layers,this.add(l);let c=new hn(Cs,Rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Cn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ds)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,_),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},io=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Mc="\\[\\]\\.:\\/",Df=new RegExp("["+Mc+"]","g"),Sc="[^"+Mc+"]",Nf="[^"+Mc.replace("\\.","")+"]",Uf=/((?:WC+[\/:])*)/.source.replace("WC",Sc),Ff=/(WCOD+)?/.source.replace("WCOD",Nf),Of=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),Bf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),zf=new RegExp("^"+Uf+Ff+Of+Bf+"$"),kf=["material","materials","bones","map"],wa=["__proto__","constructor","prototype"],ql=class{constructor(e,t,i){let s=i||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Df,"")}static parseTrackName(e){let t=zf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);kf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(wa.includes(i)||wa.includes(t.objectIndex)||wa.includes(s)||wa.includes(r)){Fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=ql;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fx=new Float32Array(1);var Cc=class Cc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Cc.prototype.isMatrix2=!0;var Xl=Cc;function bc(n,e,t,i){let s=Gf(i);switch(t){case dc:return n*e;case ho:return n*e/s.components*s.byteLength;case uo:return n*e/s.components*s.byteLength;case zi:return n*e*2/s.components*s.byteLength;case fo:return n*e*2/s.components*s.byteLength;case fc:return n*e*3/s.components*s.byteLength;case Vn:return n*e*4/s.components*s.byteLength;case po:return n*e*4/s.components*s.byteLength;case Nr:case Ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fr:case Or:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case go:case xo:return Math.max(n,16)*Math.max(e,8)/4;case mo:case _o:return Math.max(n,8)*Math.max(e,8)/2;case vo:case yo:case So:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mo:case Br:case wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Co:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Po:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Io:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Do:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case No:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Oo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zo:case ko:case Go:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vo:case Ho:return Math.ceil(n/4)*Math.ceil(e/4)*8;case zr:case Wo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gf(n){switch(n){case mn:case lc:return{byteLength:1,components:1};case Gs:case cc:case Gn:return{byteLength:2,components:1};case lo:case co:return{byteLength:2,components:4};case kn:case oo:case Mn:return{byteLength:4,components:1};case hc:case uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ju(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Hf(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,_=n.createBuffer();n.bindBuffer(c,_),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let _=0;for(let m=1;m<d.length;m++){let y=d[_],g=d[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++_,d[_]=g)}d.length=_+1;for(let m=0,y=d.length;m<y;m++){let g=d[m];n.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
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
#endif`,Xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zf=`#ifdef USE_AOMAP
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
#endif`,Kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Up=`#ifdef USE_ANISOTROPY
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
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,Gp=`uniform sampler2D dfgLUT;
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
}`,Vp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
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
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform float backgroundBlurriness;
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,Zm=`#if DEPTH_PACKING == 3200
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
}`,Km=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define LAMBERT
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
}`,og=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,dg=`#define PHONG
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
}`,fg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,_g=`uniform float size;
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
}`,xg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,Mg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Wf,alphahash_pars_fragment:qf,alphamap_fragment:Xf,alphamap_pars_fragment:$f,alphatest_fragment:Yf,alphatest_pars_fragment:Jf,aomap_fragment:Zf,aomap_pars_fragment:Kf,batching_pars_vertex:jf,batching_vertex:Qf,begin_vertex:ep,beginnormal_vertex:tp,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:sp,clipping_planes_fragment:rp,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:op,clipping_planes_vertex:lp,color_fragment:cp,color_pars_fragment:hp,color_pars_vertex:up,color_vertex:dp,common:fp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:_p,emissivemap_pars_fragment:xp,colorspace_fragment:vp,colorspace_pars_fragment:yp,envmap_fragment:Mp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:bp,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Up,envmap_vertex:Tp,fog_vertex:Ap,fog_pars_vertex:Ep,fog_fragment:Cp,fog_pars_fragment:Rp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Np,lights_toon_fragment:Fp,lights_toon_pars_fragment:Op,lights_phong_fragment:Bp,lights_phong_pars_fragment:zp,lights_physical_fragment:kp,lights_physical_pars_fragment:Gp,lights_fragment_begin:Vp,lights_fragment_maps:Hp,lights_fragment_end:Wp,lightprobes_pars_fragment:qp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:$p,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:Jp,map_fragment:Zp,map_pars_fragment:Kp,map_particle_fragment:jp,map_particle_pars_fragment:Qp,metalnessmap_fragment:em,metalnessmap_pars_fragment:tm,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:am,normal_fragment_begin:om,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:_m,packing:xm,premultiplied_alpha_fragment:vm,project_vertex:ym,dithering_fragment:Mm,dithering_pars_fragment:Sm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Am,shadowmap_vertex:Em,shadowmask_pars_fragment:Cm,skinbase_vertex:Rm,skinning_pars_vertex:Pm,skinning_vertex:Im,skinnormal_vertex:Lm,specularmap_fragment:Dm,specularmap_pars_fragment:Nm,tonemapping_fragment:Um,tonemapping_pars_fragment:Fm,transmission_fragment:Om,transmission_pars_fragment:Bm,uv_pars_fragment:zm,uv_pars_vertex:km,uv_vertex:Gm,worldpos_vertex:Vm,background_vert:Hm,background_frag:Wm,backgroundCube_vert:qm,backgroundCube_frag:Xm,cube_vert:$m,cube_frag:Ym,depth_vert:Jm,depth_frag:Zm,distance_vert:Km,distance_frag:jm,equirect_vert:Qm,equirect_frag:eg,linedashed_vert:tg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:ag,meshmatcap_vert:og,meshmatcap_frag:lg,meshnormal_vert:cg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:dg,meshphysical_vert:fg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:_g,points_frag:xg,shadow_vert:vg,shadow_frag:yg,sprite_vert:Mg,sprite_frag:Sg},Hr=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Sr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:ss});r.uniforms.tEquirect.value=t;let a=new Xe(s,r),o=t.minFilter;return t.minFilter===as&&(t.minFilter=un),new Bs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Jo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new Xe(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Si||e.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zo(n,e,t){return new Hr(n,{minFilter:as,generateMipmaps:e,type:Gn,colorSpace:or,depthBuffer:t})}function Hs(n,e,t){return new ei({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Qt,blending:ss,depthTest:!1,depthWrite:!1})}function Cu(n){return Hs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ru(n){return Hs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bg=256,Pu=256,wg=512,Ic=class{constructor(e){this._cubeMapGenerator=new Jo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Xo(6/r),16),bg),o=Math.min(2*a,Pu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Zo(a,!1,!1),i.texture.minFilter=un);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Tg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Si||e.mapping===Bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xo(s),Pu),wg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Tg(){return Hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},si={basic:{uniforms:on([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:on([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:on([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:on([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:on([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:on([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:on([_e.points,_e.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:on([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:on([_e.common,_e.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:on([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:on([_e.sprite,_e.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:on([_e.common,_e.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:on([_e.lights,_e.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};si.physical={uniforms:on([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var $o={r:0,b:0,g:0},Ag=new ft,Zu=new Ve;Zu.set(-1,0,0,0,1,0,0,0,1);function Eg(n,e,t,i,s,r){let a=new qe(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,_=new WeakMap,m=null;function y(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let f=S.mapping;(f===Si||f===Bi||f===Lr||f===Dr)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(R):S=e.get(S)}return S}function g(R){let S=R.background,f=_.get(R);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},_.set(R,f));let x=R.backgroundBlurriness;if(f.texture!==S||f.version!==S.pmremVersion||f.blurriness!==x){let b=S.image;if(!(b&&(S.isCubeTexture===!0?b.length===6&&b.includes(void 0)===!1:b.height>0)))return null;m===null&&(m=new Ic(n)),f.renderTarget=m.fromTexture(S,x,f.renderTarget),f.texture!==S&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),S.addEventListener("dispose",f.onTextureDispose),f.texture=S),f.version=S.pmremVersion,f.blurriness=x}return f.renderTarget.texture}function p(R){let S=!1,f=y(R);f===null?A(a,o):f&&f.isColor&&(A(f,1),S=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(R,S){let f=y(S);f&&f.isCubeTexture?(c===void 0&&(c=new Xe(new Rn(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:ls(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(S.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zu),c.material.toneMapped=st.getTransfer(f.colorSpace)!==dt,(h!==f||u!==f.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=f,u=f.version,d=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Xe(new Mi(2,2),new ei({name:"BackgroundMaterial",uniforms:ls(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=st.getTransfer(f.colorSpace)!==dt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||u!==f.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=f,u=f.version,d=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,S){R.getRGB($o,yc(n)),t.buffers.color.setClear($o.r,$o.g,$o.b,S,r)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),_=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),o=S,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:p,addToRenderList:v,dispose:C}}function Cg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(M,L,P,N,B){let G=!1,U=u(M,N,P,L);r!==U&&(r=U,c(r.object)),G=_(M,N,P,B),G&&m(M,N,P,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,C(M,L,P,N),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,L,P,N){let B=N.wireframe===!0,G=i[L.id];G===void 0&&(G={},i[L.id]=G);let U=M.isInstancedMesh===!0?M.id:0,Y=G[U];Y===void 0&&(Y={},G[U]=Y);let $=Y[P.id];$===void 0&&($={},Y[P.id]=$);let te=$[B];return te===void 0&&(te=d(l()),$[B]=te),te}function d(M){let L=[],P=[],N=[];for(let B=0;B<t;B++)L[B]=0,P[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:N,object:M,attributes:{},index:null}}function _(M,L,P,N){let B=r.attributes,G=L.attributes,U=0,Y=P.getAttributes();for(let $ in Y)if(Y[$].location>=0){let ye=B[$],Se=G[$];if(Se===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(Se=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(Se=M.instanceColor)),ye===void 0||ye.attribute!==Se||Se&&ye.data!==Se.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function m(M,L,P,N){let B={},G=L.attributes,U=0,Y=P.getAttributes();for(let $ in Y)if(Y[$].location>=0){let ye=G[$];ye===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(ye=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(ye=M.instanceColor));let Se={};Se.attribute=ye,ye&&ye.data&&(Se.data=ye.data),B[$]=Se,U++}r.attributes=B,r.attributesNum=U,r.index=N}function y(){let M=r.newAttributes;for(let L=0,P=M.length;L<P;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){let P=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;P[M]=1,N[M]===0&&(n.enableVertexAttribArray(M),N[M]=1),B[M]!==L&&(n.vertexAttribDivisor(M,L),B[M]=L)}function v(){let M=r.newAttributes,L=r.enabledAttributes;for(let P=0,N=L.length;P<N;P++)L[P]!==M[P]&&(n.disableVertexAttribArray(P),L[P]=0)}function A(M,L,P,N,B,G,U){U===!0?n.vertexAttribIPointer(M,L,P,B,G):n.vertexAttribPointer(M,L,P,N,B,G)}function C(M,L,P,N){y();let B=N.attributes,G=P.getAttributes(),U=L.defaultAttributeValues;for(let Y in G){let $=G[Y];if($.location>=0){let te=B[Y];if(te===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),te!==void 0){let ye=te.normalized,Se=te.itemSize,Ge=e.get(te);if(Ge===void 0)continue;let Q=Ge.buffer,xe=Ge.type,we=Ge.bytesPerElement,Ie=xe===n.INT||xe===n.UNSIGNED_INT||te.gpuType===oo;if(te.isInterleavedBufferAttribute){let ve=te.data,We=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Lt=te.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let De=0;De<$.locationSize;De++)p($.location+De,ve.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let De=0;De<$.locationSize;De++)g($.location+De);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let De=0;De<$.locationSize;De++)A($.location+De,Se/$.locationSize,xe,ye,We*we,(Lt+Se/$.locationSize*De)*we,Ie)}else{if(te.isInstancedBufferAttribute){for(let ve=0;ve<$.locationSize;ve++)p($.location+ve,te.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ve=0;ve<$.locationSize;ve++)g($.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ve=0;ve<$.locationSize;ve++)A($.location+ve,Se/$.locationSize,xe,ye,Se*we,Se/$.locationSize*ve*we,Ie)}}else if(U!==void 0){let ye=U[Y];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv($.location,ye);break;case 3:n.vertexAttrib3fv($.location,ye);break;case 4:n.vertexAttrib4fv($.location,ye);break;default:n.vertexAttrib1fv($.location,ye)}}}}v()}function R(){b();for(let M in i){let L=i[M];for(let P in L){let N=L[P];for(let B in N){let G=N[B];for(let U in G)h(G[U].object),delete G[U];delete N[B]}}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let P in L){let N=L[P];for(let B in N){let G=N[B];for(let U in G)h(G[U].object),delete G[U];delete N[B]}}delete i[M.id]}function f(M){for(let L in i){let P=i[L];for(let N in P){let B=P[N];if(B[M.id]===void 0)continue;let G=B[M.id];for(let U in G)h(G[U].object),delete G[U];delete B[M.id]}}}function x(M){for(let L in i){let P=i[L],N=M.isInstancedMesh===!0?M.id:0,B=P[N];if(B!==void 0){for(let G in B){let U=B[G];for(let Y in U)h(U[Y].object),delete U[Y];delete B[G]}delete P[N],Object.keys(P).length===0&&delete i[L]}}}function b(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function Rg(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let _=0;_<h;_++)d+=c[_];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Vn&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let x=f===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==mn&&f!==Mn&&!x&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:_,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:C,maxSamples:R,samples:S}}function Ig(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Bn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let _=u.length!==0||d||i!==0||s;return s=d,i=u.length,_},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,_){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,A=v*4,C=p.clippingState||null;l.value=C,C=h(m,d,A,_);for(let R=0;R!==A;++R)C[R]=t[R];p.clippingState=C,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,_,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=_+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,C=_;A!==y;++A,C+=4)a.copy(u[A]).applyMatrix4(v,o),a.normal.toArray(g,C),g[C+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Iu=256,Lg=3,Dg=20,Ku=256,ju=16,Ng=3,Ug=new V,Fg=new qe,Ko=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Ug}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,_=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Fg));let g=new Bs(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=_,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Iu,Xo(e))}_fromTexture(e,t){e.mapping===Si||e.mapping===Bi?this._setSize(e.image.length===0?Iu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Zo(e,!1,!1),i=Math.log2(e)-Lg;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Og(),this._integrationMaterial=Bg());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ju);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ng)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ku*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Og(){return Hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ku}u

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
	`)}function Bg(){return Hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ju}},`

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
	`)}function zg(){return Hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dg}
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
	`)}function kg(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,_=!1){return d==null?null:_?a(d):r(d)}function r(d){if(d&&d.isTexture){let _=d.mapping;if(_===Lr||_===Dr)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new Hr(m.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let _=d.mapping,m=_===Lr||_===Dr,y=_===Si||_===Bi;if(m||y){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Ko(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return m&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new Ko(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,_){return _===Lr?d.mapping=Si:_===Dr&&(d.mapping=Bi),d}function l(d){let _=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&_++;return _===m}function c(d){let _=d.target;_.removeEventListener("dispose",c);let m=e.get(_);m!==void 0&&(e.delete(_),m.dispose())}function h(d){let _=d.target;_.removeEventListener("dispose",h);let m=t.get(_);m!==void 0&&(t.delete(_),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Gg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Yn("WebGLRenderer: "+i+" extension not supported."),s}}}function Vg(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)e.update(y[g],n.ARRAY_BUFFER)}function u(m){let y=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=y!==null?y.count:g.count-1,A=g.count>=65535?gr:mr,C=new A(Math.ceil(v/3)*6,1),R=C.array;if(y!==null){let f=y.array;p=y.version;for(let x=0,b=0;x<v;x+=3){let w=f[x+0],M=f[x+1],L=f[x+2];R[b++]=w,R[b++]=M,R[b++]=M,R[b++]=L,R[b++]=L,R[b++]=w}}else{p=g.version;for(let f=0,x=0;f<v;f+=3){let b=f+0,w=f+1,M=f+2;R[x++]=b,R[x++]=w,R[x++]=w,R[x++]=M,R[x++]=M,R[x++]=b}}C.version=p;let S=r.get(m);S&&e.remove(S),r.set(m,C)}function d(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&u(m)}else u(m);return r.get(m)}function _(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:_}}function Hg(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,_){_!==0&&(n.drawElementsInstanced(i,d,r,u*a,_),t.update(d,i,_))}function h(u,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,_);let y=0;for(let g=0;g<_;g++)y+=d[g];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function qg(n,e,t){let i=new WeakMap,s=new vt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let b=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let _=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;_===!0&&(A=1),m===!0&&(A=2),y===!0&&(A=3);let C=o.attributes.position.count*A,R=1;C>e.maxTextureSize&&(R=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let S=new Float32Array(C*R*4*u),f=new hr(S,C,R,u);f.type=Mn,f.needsUpdate=!0;let x=A*4;for(let w=0;w<u;w++){let M=g[w],L=p[w],P=v[w],N=C*R*4*w;for(let B=0;B<M.count;B++){let G=B*x;_===!0&&(s.fromBufferAttribute(M,B),S[N+G+0]=s.x,S[N+G+1]=s.y,S[N+G+2]=s.z,S[N+G+3]=0),m===!0&&(s.fromBufferAttribute(L,B),S[N+G+4]=s.x,S[N+G+5]=s.y,S[N+G+6]=s.z,S[N+G+7]=0),y===!0&&(s.fromBufferAttribute(P,B),S[N+G+8]=s.x,S[N+G+9]=s.y,S[N+G+10]=s.z,S[N+G+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:f,size:new Je(C,R)},i.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let y=0;y<c.length;y++)_+=c[y];let m=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Xg(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let _=c.skeleton;r.get(_)!==h&&(_.update(),r.set(_,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var $g={[Ql]:"LINEAR_TONE_MAPPING",[ec]:"REINHARD_TONE_MAPPING",[tc]:"CINEON_TONE_MAPPING",[nc]:"ACES_FILMIC_TONE_MAPPING",[sc]:"AGX_TONE_MAPPING",[rc]:"NEUTRAL_TONE_MAPPING",[ic]:"CUSTOM_TONE_MAPPING"};function Yg(n,e,t,i,s,r){let a=new vn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Kt;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let u=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Xe(h,u),_=new Pr(-1,1,1,-1,0,1),m=null,y=null,g=!1,p,v=null,A=[],C=!1,R=performance.now();this.setSize=function(S,f){a.setSize(S,f),o!==null&&o.setSize(S,f),l!==null&&l.setSize(S,f);for(let x=0;x<A.length;x++){let b=A[x];b.setSize&&b.setSize(S,f)}},this.setEffects=function(S){A=S,C=A.length>0&&A[0].isRenderPass===!0;let f=a.width,x=a.height;A.length>0&&o===null&&(o=new vn(f,x,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(f,x,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&A.some(w=>w.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new yi(f,x),r===!0&&(c.format=ni,c.type=os)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let w=0;w<A.length;w++){let M=A[w];M.setSize&&M.setSize(f,x),b&&M.needsDepthTexture===!0&&M.setDepthTexture&&M.setDepthTexture(c)}},this.begin=function(S,f){if(g||S.toneMapping===ti&&A.length===0)return!1;if(v=f,f!==null){let x=f.width,b=f.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return C===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=ti,!0},this.hasRenderPass=function(){return C},this.end=function(S){S.toneMapping=p,g=!0;let f=performance.now(),x=(f-R)/1e3;R=f;let b=a,w=o;for(let M=0;M<A.length;M++){let L=A[M];L.enabled!==!1&&(L.render(S,w,b,x),L.needsSwap!==!1&&(b=w,w=w===o?l:o))}if(m!==S.outputColorSpace||y!==S.toneMapping){m=S.outputColorSpace,y=S.toneMapping,u.defines={},st.getTransfer(m)===dt&&(u.defines.SRGB_TRANSFER="");let M=$g[y];M&&(u.defines[M]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(v),S.render(d,_),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Qu=new dn,ed=new yi(1,1),td=new br(1),nd=new hr,id=new za,sd=new Sr,Lu=[],Du=[],Nu=new Float32Array(16),Uu=new Float32Array(9),Fu=new Float32Array(4);function Ws(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Lu[s];if(r===void 0&&(r=new Float32Array(s),Lu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qo(n,e){let t=Du[e];t===void 0&&(t=new Int32Array(e),Du[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Jg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Zg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function Kg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function Qg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;Fu.set(i),n.uniformMatrix2fv(this.addr,!1,Fu),Gt(t,i)}}function e0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;Uu.set(i),n.uniformMatrix3fv(this.addr,!1,Uu),Gt(t,i)}}function t0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;Nu.set(i),n.uniformMatrix4fv(this.addr,!1,Nu),Gt(t,i)}}function n0(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function i0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function s0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function r0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function a0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function o0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function l0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function c0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function el(n){return n.version===0&&(n.compareFunction=gc,n.needsUpdate=!0),n}function h0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=el(ed):r=Qu,t.setTexture2D(e||r,s)}function u0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||id,s)}function d0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=el(td):r=sd,t.setTextureCube(e||r,s)}function f0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||nd,s)}function p0(n){switch(n){case 5126:return Jg;case 35664:return Zg;case 35665:return Kg;case 35666:return jg;case 35674:return Qg;case 35675:return e0;case 35676:return t0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return o0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return f0}}function m0(n,e){n.uniform1fv(this.addr,e)}function g0(n,e){let t=Ws(e,this.size,2);n.uniform2fv(this.addr,t)}function _0(n,e){let t=Ws(e,this.size,3);n.uniform3fv(this.addr,t)}function x0(n,e){let t=Ws(e,this.size,4);n.uniform4fv(this.addr,t)}function v0(n,e){let t=Ws(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function y0(n,e){let t=Ws(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function M0(n,e){let t=Ws(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function S0(n,e){n.uniform1iv(this.addr,e)}function b0(n,e){n.uniform2iv(this.addr,e)}function w0(n,e){n.uniform3iv(this.addr,e)}function T0(n,e){n.uniform4iv(this.addr,e)}function A0(n,e){n.uniform1uiv(this.addr,e)}function E0(n,e){n.uniform2uiv(this.addr,e)}function C0(n,e){n.uniform3uiv(this.addr,e)}function R0(n,e){n.uniform4uiv(this.addr,e)}function P0(n,e,t){let i=this.cache,s=e.length,r=Qo(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=el(ed):a=Qu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function I0(n,e,t){let i=this.cache,s=e.length,r=Qo(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||id,r[a])}function L0(n,e,t){let i=this.cache,s=e.length,r=Qo(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=el(td):a=sd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function D0(n,e,t){let i=this.cache,s=e.length,r=Qo(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nd,r[a])}function N0(n){switch(n){case 5126:return m0;case 35664:return g0;case 35665:return _0;case 35666:return x0;case 35674:return v0;case 35675:return y0;case 35676:return M0;case 5124:case 35670:return S0;case 35667:case 35671:return b0;case 35668:case 35672:return w0;case 35669:case 35673:return T0;case 5125:return A0;case 36294:return E0;case 36295:return C0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return I0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return D0}}var Lc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=p0(t.type)}},Dc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N0(t.type)}},Nc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function Ou(n,e){n.seq.push(e),n.map[e.id]=e}function U0(n,e,t){let i=n.name,s=i.length;for(Rc.lastIndex=0;;){let r=Rc.exec(i),a=Rc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ou(t,c===void 0?new Lc(o,n,e):new Dc(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Nc(o),Ou(t,u)),t=u}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);U0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Bu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var F0=37297,O0=0;function B0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var zu=new Ve;function z0(n){st._getMatrix(zu,st.workingColorSpace,n);let e=`mat3( ${zu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case lr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ku(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+B0(n.getShaderSource(e),o)}else return r}function k0(n,e){let t=z0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var G0={[Ql]:"Linear",[ec]:"Reinhard",[tc]:"Cineon",[nc]:"ACESFilmic",[sc]:"AgX",[rc]:"Neutral",[ic]:"Custom"};function V0(n,e){let t=G0[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yo=new V;function H0(){st.getLuminanceCoefficients(Yo);let n=Yo.x.toFixed(4),e=Yo.y.toFixed(4),t=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function q0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function X0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Vr(n){return n!==""}function Gu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(n){return n.replace($0,Y0)}function Y0(n,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uc(t)}var J0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hu(n){return n.replace(J0,Z0)}function Z0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var K0={[is]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function j0(n){return K0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Q0={[Bi]:"ENVMAP_MODE_REFRACTION"};function e_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Q0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t_={[ro]:"ENVMAP_BLENDING_MULTIPLY",[lu]:"ENVMAP_BLENDING_MIX",[cu]:"ENVMAP_BLENDING_ADD"};function n_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":t_[n.combine]||"ENVMAP_BLENDING_NONE"}function i_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=j0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=e_(t),u=n_(t),d=W0(t),_=q0(r),m=s.createProgram(),y,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Vr).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Vr).join(`
`),g.length>0&&(g+=`
`)):(y=[Wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),g=[Wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ti?V0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,k0("linearToOutputTexel",t.outputColorSpace),H0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vr).join(`
`)),a=Uc(a),a=Gu(a,t),a=Vu(a,t),o=Uc(o),o=Gu(o,t),o=Vu(o,t),a=Hu(a),o=Hu(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+y+a,A=p+g+o,C=Bu(s,s.VERTEX_SHADER,v),R=Bu(s,s.FRAGMENT_SHADER,A);s.attachShader(m,C),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(w){if(n.debug.checkShaderErrors){let M=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(C)||"",P=s.getShaderInfoLog(R)||"",N=M.trim(),B=L.trim(),G=P.trim(),U=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,C,R);else{let $=ku(s,C,"vertex"),te=ku(s,R,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+$+`
`+te)}else N!==""?Oe("WebGLProgram: Program Info Log:",N):(B===""||G==="")&&(Y=!1);Y&&(w.diagnostics={runnable:U,programLog:N,vertexShader:{log:B,prefix:y},fragmentShader:{log:G,prefix:g}})}s.deleteShader(C),s.deleteShader(R),f=new Vs(s,m),x=X0(s,m)}let f;this.getUniforms=function(){return f===void 0&&S(this),f};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(m,F0)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=R,this}var s_=0,Fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Oc(e),t.set(e,i)),i}},Oc=class{constructor(e){this.id=s_++,this.code=e,this.usedTimes=0}};function r_(n){return n===zi||n===Br||n===zr}function a_(n,e,t,i,s,r){let a=new ur,o=new Fc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(f){return l.add(f),f===0?"uv":`uv${f}`}function m(f,x,b,w,M,L){let P=w.fog,N=M.geometry,B=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?w.environment:null,G=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,U=e.get(f.envMap||B,G),Y=d[f.type],$=i.precision;f.precision!==null&&($=i.getMaxPrecision(f.precision),$!==f.precision&&Oe("WebGLProgram.getParameters:",f.precision,"not supported, using",$,"instead."));let te=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ye=te!==void 0?te.length:0,Se=0;N.morphAttributes.position!==void 0&&(Se=1),N.morphAttributes.normal!==void 0&&(Se=2),N.morphAttributes.color!==void 0&&(Se=3);let Ge,Q,xe,we;if(Y){let ge=si[Y];Ge=ge.vertexShader,Q=ge.fragmentShader}else{Ge=f.vertexShader,Q=f.fragmentShader;let ge=o.getVertexShaderStage(f),Ze=o.getFragmentShaderStage(f);o.update(f,ge,Ze),xe=ge.id,we=Ze.id}let Ie=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),We=M.isInstancedMesh===!0,Lt=M.isBatchedMesh===!0,De=!!f.map,gt=!!f.matcap,St=!!U,nt=St&&U.isPMREMTexture===!0,Yt=!!f.aoMap,Ct=!!f.lightMap,bn=!!f.bumpMap&&f.wireframe===!1,bt=!!f.normalMap,In=!!f.displacementMap,Jt=!!f.emissiveMap,gn=!!f.metalnessMap,wn=!!f.roughnessMap,Tn=f.anisotropy>0,z=f.clearcoat>0,An=f.diffuseRoughness>0,wt=f.dispersion>0,Tt=f.retroreflectivity>0,ce=f.iridescence>0,Ft=f.sheen>0,Ne=f.transmission>0,He=Tn&&!!f.anisotropyMap,I=z&&!!f.clearcoatMap,T=z&&!!f.clearcoatNormalMap,W=z&&!!f.clearcoatRoughnessMap,ne=An&&!!f.diffuseRoughnessMap,ee=ce&&!!f.iridescenceMap,oe=ce&&!!f.iridescenceThicknessMap,he=Ft&&!!f.sheenColorMap,K=Ft&&!!f.sheenRoughnessMap,j=!!f.specularMap,le=!!f.specularColorMap,be=!!f.specularIntensityMap,D=Ne&&!!f.transmissionMap,Z=Ne&&!!f.thicknessMap,ie=!!f.gradientMap,ae=!!f.alphaMap,fe=f.alphaTest>0,me=!!f.alphaHash,Ue=!!f.extensions,se=ti;f.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(se=n.toneMapping);let Ye=nt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Re={shaderID:Y,shaderType:f.type,shaderName:f.name,vertexShader:Ge,fragmentShader:Q,defines:f.defines,customVertexShaderID:xe,customFragmentShaderID:we,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:$,batching:Lt,batchingColor:Lt&&M._colorsTexture!==null,instancing:We,instancingColor:We&&M.instanceColor!==null,instancingMorph:We&&M.morphTexture!==null,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:De,matcap:gt,envMap:St,envMapMode:St&&U.mapping,envMapPMREM:nt,envMapMaxLod:nt?Ye.length-1:null,envMapSize:nt?Ye[0].width:null,aoMap:Yt,lightMap:Ct,bumpMap:bn,normalMap:bt,displacementMap:In,emissiveMap:Jt,normalMapObjectSpace:bt&&f.normalMapType===du,normalMapTangentSpace:bt&&f.normalMapType===qo,packedNormalMap:bt&&f.normalMapType===qo&&r_(f.normalMap.format),metalnessMap:gn,roughnessMap:wn,anisotropy:Tn,anisotropyMap:He,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:An,diffuseRoughnessMap:ne,dispersion:wt,retroreflection:Tt,iridescence:ce,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:Ft,sheenColorMap:he,sheenRoughnessMap:K,specularMap:j,specularColorMap:le,specularIntensityMap:be,transmission:Ne,transmissionMap:D,thicknessMap:Z,gradientMap:ie,opaque:f.transparent===!1&&f.blending===ks&&f.alphaToCoverage===!1,alphaMap:ae,alphaTest:fe,alphaHash:me,combine:f.combine,mapUv:De&&_(f.map.channel),aoMapUv:Yt&&_(f.aoMap.channel),lightMapUv:Ct&&_(f.lightMap.channel),bumpMapUv:bn&&_(f.bumpMap.channel),normalMapUv:bt&&_(f.normalMap.channel),displacementMapUv:In&&_(f.displacementMap.channel),emissiveMapUv:Jt&&_(f.emissiveMap.channel),metalnessMapUv:gn&&_(f.metalnessMap.channel),roughnessMapUv:wn&&_(f.roughnessMap.channel),anisotropyMapUv:He&&_(f.anisotropyMap.channel),clearcoatMapUv:I&&_(f.clearcoatMap.channel),clearcoatNormalMapUv:T&&_(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&_(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&_(f.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&_(f.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(f.iridescenceThicknessMap.channel),sheenColorMapUv:he&&_(f.sheenColorMap.channel),sheenRoughnessMapUv:K&&_(f.sheenRoughnessMap.channel),specularMapUv:j&&_(f.specularMap.channel),specularColorMapUv:le&&_(f.specularColorMap.channel),specularIntensityMapUv:be&&_(f.specularIntensityMap.channel),transmissionMapUv:D&&_(f.transmissionMap.channel),thicknessMapUv:Z&&_(f.thicknessMap.channel),alphaMapUv:ae&&_(f.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(bt||Tn),vertexNormals:!!N.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!N.attributes.uv&&(De||ae),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||N.attributes.normal===void 0&&bt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:M.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Se,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:De&&f.map.isVideoTexture===!0&&st.getTransfer(f.map.colorSpace)===dt,decodeVideoTextureEmissive:Jt&&f.emissiveMap.isVideoTexture===!0&&st.getTransfer(f.emissiveMap.colorSpace)===dt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===en,flipSided:f.side===Qt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Ue&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&f.extensions.multiDraw===!0||Lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function y(f){let x=[];if(f.shaderID?x.push(f.shaderID):(x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID)),f.defines!==void 0)for(let b in f.defines)x.push(b),x.push(f.defines[b]);return f.isRawShaderMaterial===!1&&(g(x,f),p(x,f)),x.push(f.customProgramCacheKey),x.join()}function g(f,x){f.push(x.precision),f.push(x.outputColorSpace),f.push(x.envMapMode),f.push(x.envMapPMREM),f.push(x.envMapMaxLod),f.push(x.envMapSize),f.push(x.mapUv),f.push(x.alphaMapUv),f.push(x.lightMapUv),f.push(x.aoMapUv),f.push(x.bumpMapUv),f.push(x.normalMapUv),f.push(x.displacementMapUv),f.push(x.emissiveMapUv),f.push(x.metalnessMapUv),f.push(x.roughnessMapUv),f.push(x.anisotropyMapUv),f.push(x.clearcoatMapUv),f.push(x.clearcoatNormalMapUv),f.push(x.clearcoatRoughnessMapUv),f.push(x.diffuseRoughnessMapUv),f.push(x.iridescenceMapUv),f.push(x.iridescenceThicknessMapUv),f.push(x.sheenColorMapUv),f.push(x.sheenRoughnessMapUv),f.push(x.specularMapUv),f.push(x.specularColorMapUv),f.push(x.specularIntensityMapUv),f.push(x.transmissionMapUv),f.push(x.thicknessMapUv),f.push(x.combine),f.push(x.fogExp2),f.push(x.sizeAttenuation),f.push(x.morphTargetsCount),f.push(x.numSunLights),f.push(x.numDirLights),f.push(x.numPointLights),f.push(x.numSpotLights),f.push(x.numSpotLightMaps),f.push(x.numHemiLights),f.push(x.numRectAreaLights),f.push(x.numSunLightShadows),f.push(x.numDirLightShadows),f.push(x.numPointLightShadows),f.push(x.numSpotLightShadows),f.push(x.numSpotLightShadowsWithMaps),f.push(x.numLightProbeGrids),f.push(x.shadowMapType),f.push(x.toneMapping),f.push(x.numClippingPlanes),f.push(x.numClipIntersection),f.push(x.depthPacking)}function p(f,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function v(f){let x=d[f.type],b;if(x){let w=si[x];b=Tu.clone(w.uniforms)}else b=f.uniforms;return b}function A(f,x){let b=h.get(x);return b!==void 0?++b.usedTimes:(b=new i_(n,x,f,s),c.push(b),h.set(x,b)),b}function C(f){if(--f.usedTimes===0){let x=c.indexOf(f);c[x]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function R(f){o.remove(f)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:A,releaseProgram:C,releaseShaderCache:R,programs:c,dispose:S}}function o_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function l_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let _=0;return d.isInstancedMesh&&(_+=2),d.isSkinnedMesh&&(_+=1),_}function o(d,_,m,y,g,p){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:_,material:m,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:p},n[e]=v):(v.id=d.id,v.object=d,v.geometry=_,v.material=m,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=g,v.group=p),e++,v}function l(d,_,m,y,g,p,v){v.reversedDepth===!0&&(g=-g);let A=o(d,_,m,y,g,p);m.transmission>0?i.push(A):m.transparent===!0?s.push(A):t.push(A)}function c(d,_,m,y,g,p){let v=o(d,_,m,y,g,p);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,_){t.length>1&&t.sort(d||l_),i.length>1&&i.sort(_||qu),s.length>1&&s.sort(_||qu)}function u(){for(let d=e,_=n.length;d<_;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function c_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Xu,n.set(i,[a])):s>=r.length?(a=new Xu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function h_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new qe};break;case"SpotLight":t={position:new V,direction:new V,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function u_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var d_=0;function f_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function p_(n){let e=new h_,t=u_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new ft,a=new ft;function o(c){let h=0,u=0,d=0,_=0,m=0,y=0,g=0,p=0,v=0,A=0,C=0,R=0,S=0,f=0,x=0,b=0;c.sort(f_);for(let M=0,L=c.length;M<L;M++){let P=c[M],N=P.color,B=P.intensity,G=P.distance,U=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===zi?U=P.shadow.map.texture:U=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*B,u+=N.g*B,d+=N.b*B;else if(P.isSunLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,te=t.get(P);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[m]=te,i.sunShadowMap[m]=U;let ye=$.getViewportCount();for(let Se=0;Se<ye;Se++)i.sunShadowMatrix[y+Se]=$.getMatrix(Se),i.sunShadowCascade[y+Se]=$._cascadeData[Se];y+=ye,m++}i.sun[_]=Y,_++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,te=t.get(P);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,i.directionalShadow[g]=te,i.directionalShadowMap[g]=U,i.directionalShadowMatrix[g]=P.shadow.matrix,R++}i.directional[g]=Y,g++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(N).multiplyScalar(B),Y.distance=G,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[v]=Y;let $=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,$.updateMatrices(P),P.castShadow&&b++),i.spotLightMatrix[v]=$.matrix,P.castShadow){let te=t.get(P);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,i.spotShadow[v]=te,i.spotShadowMap[v]=U,f++}v++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(N).multiplyScalar(B),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[A]=Y,A++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let $=P.shadow,te=t.get(P);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,te.shadowCameraNear=$.camera.near,te.shadowCameraFar=$.camera.far,i.pointShadow[p]=te,i.pointShadowMap[p]=U,i.pointShadowMatrix[p]=P.shadow.matrix,S++}i.point[p]=Y,p++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(B),Y.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[C]=Y,C++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let w=i.hash;(w.sunLength!==_||w.directionalLength!==g||w.pointLength!==p||w.spotLength!==v||w.rectAreaLength!==A||w.hemiLength!==C||w.numSunShadows!==m||w.numDirectionalShadows!==R||w.numPointShadows!==S||w.numSpotShadows!==f||w.numSpotMaps!==x)&&(i.sun.length=_,i.directional.length=g,i.spot.length=v,i.rectArea.length=A,i.point.length=p,i.hemi.length=C,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+x-b,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=b,w.sunLength=_,w.directionalLength=g,w.pointLength=p,w.spotLength=v,w.rectAreaLength=A,w.hemiLength=C,w.numSunShadows=m,w.numDirectionalShadows=R,w.numPointShadows=S,w.numSpotShadows=f,w.numSpotMaps=x,i.version=d_++)}function l(c,h){let u=0,d=0,_=0,m=0,y=0,g=0,p=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let C=c[v];if(C.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(C.matrixWorld),R.direction.transformDirection(p),u++}else if(C.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),d++}else if(C.isSpotLight){let R=i.spot[m];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),m++}else if(C.isRectAreaLight){let R=i.rectArea[y];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(C.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(C.width*.5,0,0),R.halfHeight.set(0,C.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(C.isPointLight){let R=i.point[_];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(p),_++}else if(C.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(C.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function $u(n){let e=new p_(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function m_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $u(n),e.set(s,[o])):r>=a.length?(o=new $u(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,__=`uniform sampler2D shadow_pass;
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
}`,x_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],v_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Yu=new ft,Gr=new V,Pc=new V;function y_(n,e,t){let i=new Li,s=new Je,r=new Je,a=new vt,o=new Wa,l=new qa,c={},h=t.maxTextureSize,u={[Oi]:Qt,[Qt]:Oi,[en]:en},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:g_,fragmentShader:__}),_=d.clone();_.defines.HORIZONTAL_PASS=1;let m=new Kt;m.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Xe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let p=this.type;this.render=function(S,f,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Hh&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let b=n.getRenderTarget(),w=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ss),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=p!==this.type;P&&f.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=S.length;N<B;N++){let G=S[N],U=G.shadow;if(U===void 0){Oe("WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Y=U.getFrameExtents();s.multiply(Y),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,U.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=$,U.map===null||P===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===zs){if(G.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new vn(s.x,s.y,{format:zi,type:Gn,minFilter:un,magFilter:un,generateMipmaps:!1}),U.map.texture.name=G.name+".shadowMap",U.map.depthTexture=new yi(s.x,s.y,Mn),U.map.depthTexture.name=G.name+".shadowMapDepth",U.map.depthTexture.format=Jn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=At,U.map.depthTexture.magFilter=At}else G.isPointLight?(U.map=new Hr(s.x),U.map.depthTexture=new br(s.x,kn)):(U.map=new vn(s.x,s.y),U.map.depthTexture=new yi(s.x,s.y,kn)),U.map.depthTexture.name=G.name+".shadowMap",U.map.depthTexture.format=Jn,this.type===is?(U.map.depthTexture.compareFunction=$?mc:pc,U.map.depthTexture.minFilter=un,U.map.depthTexture.magFilter=un):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=At,U.map.depthTexture.magFilter=At);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let te=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();G.isPointLight!==!0&&U.updateMatrices(G,x);let ye=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:x.layers;for(let Se=0;Se<te;Se++){let Ge=U.getCamera(Se);if(G.isPointLight){let Q=U.camera,xe=U.matrix,we=G.distance||Q.far;we!==Q.far&&(Q.far=we,Q.updateProjectionMatrix()),Gr.setFromMatrixPosition(G.matrixWorld),Q.position.copy(Gr),Pc.copy(Q.position),Pc.add(x_[Se]),Q.up.copy(v_[Se]),Q.lookAt(Pc),Q.updateMatrixWorld(),xe.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Yu.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Yu,Q.coordinateSystem,Q.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,Se),n.clear();else{Se===0&&(n.setRenderTarget(U.map),n.clear());let Q=U.getViewport(Se);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),L.viewport(a)}i=U.getFrustum(Se),C(f,x,Ge,G,ye,this.type)}U.isPointLightShadow!==!0&&this.type===zs&&v(U,x),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,w,M)};function v(S,f){let x=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,_.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,_.needsUpdate=!0),S.mapPass===null?S.mapPass=new vn(s.x,s.y,{format:zi,type:Gn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(f,null,x,d,y,null),_.uniforms.shadow_pass.value=S.mapPass.texture,_.uniforms.resolution.value.set(S.map.width,S.map.height),_.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(f,null,x,_,y,null)}function A(S,f,x,b){let w=null,M=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(M!==void 0)w=M;else if(w=x.isPointLight===!0?l:o,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let L=w.uuid,P=f.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let B=N[P];B===void 0&&(B=w.clone(),N[P]=B,f.addEventListener("dispose",R)),w=B}if(w.visible=f.visible,w.wireframe=f.wireframe,b===zs?w.side=f.shadowSide!==null?f.shadowSide:f.side:w.side=f.shadowSide!==null?f.shadowSide:u[f.side],w.alphaMap=f.alphaMap,w.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,w.map=f.map,w.clipShadows=f.clipShadows,w.clippingPlanes=f.clippingPlanes,w.clipIntersection=f.clipIntersection,w.displacementMap=f.displacementMap,w.displacementScale=f.displacementScale,w.displacementBias=f.displacementBias,w.wireframeLinewidth=f.wireframeLinewidth,w.linewidth=f.linewidth,x.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=n.properties.get(w);L.light=x}return w}function C(S,f,x,b,w,M){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===zs)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);let N=e.update(S),B=S.material;if(Array.isArray(B)){let G=N.groups;for(let U=0,Y=G.length;U<Y;U++){let $=G[U],te=B[$.materialIndex];if(te&&te.visible){let ye=A(S,te,b,M);S.onBeforeShadow(n,S,f,x,N,ye,$),n.renderBufferDirect(x,null,N,ye,S,$),S.onAfterShadow(n,S,f,x,N,ye,$)}}}else if(B.visible){let G=A(S,B,b,M);S.onBeforeShadow(n,S,f,x,N,G,null),n.renderBufferDirect(x,null,N,G,S,null),S.onAfterShadow(n,S,f,x,N,G,null)}}let P=S.children;for(let N=0,B=P.length;N<B;N++)C(P[N],f,x,b,w,M)}function R(S){S.target.removeEventListener("dispose",R);for(let x in c){let b=c[x],w=S.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function M_(n,e){function t(){let D=!1,Z=new vt,ie=null,ae=new vt(0,0,0,0);return{setMask:function(fe){ie!==fe&&!D&&(n.colorMask(fe,fe,fe,fe),ie=fe)},setLocked:function(fe){D=fe},setClear:function(fe,me,Ue,se,Ye){Ye===!0&&(fe*=se,me*=se,Ue*=se),Z.set(fe,me,Ue,se),ae.equals(Z)===!1&&(n.clearColor(fe,me,Ue,se),ae.copy(Z))},reset:function(){D=!1,ie=null,ae.set(-1,0,0,0)}}}function i(){let D=!1,Z=!1,ie=null,ae=null,fe=null;return{setReversed:function(me){if(Z!==me){let Ue=e.get("EXT_clip_control");me?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Z=me;let se=fe;fe=null,this.setClear(se)}},getReversed:function(){return Z},setTest:function(me){me?ve(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(me){ie!==me&&!D&&(n.depthMask(me),ie=me)},setFunc:function(me){if(Z&&(me=bu[me]),ae!==me){switch(me){case Ea:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Ra:n.depthFunc(n.LESS);break;case Is:n.depthFunc(n.LEQUAL);break;case Pa:n.depthFunc(n.EQUAL);break;case Ia:n.depthFunc(n.GEQUAL);break;case La:n.depthFunc(n.GREATER);break;case Da:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=me}},setLocked:function(me){D=me},setClear:function(me){fe!==me&&(fe=me,Z&&(me=1-me),n.clearDepth(me))},reset:function(){D=!1,ie=null,ae=null,fe=null,Z=!1}}}function s(){let D=!1,Z=null,ie=null,ae=null,fe=null,me=null,Ue=null,se=null,Ye=null;return{setTest:function(Re){D||(Re?ve(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Re){Z!==Re&&!D&&(n.stencilMask(Re),Z=Re)},setFunc:function(Re,ge,Ze){(ie!==Re||ae!==ge||fe!==Ze)&&(n.stencilFunc(Re,ge,Ze),ie=Re,ae=ge,fe=Ze)},setOp:function(Re,ge,Ze){(me!==Re||Ue!==ge||se!==Ze)&&(n.stencilOp(Re,ge,Ze),me=Re,Ue=ge,se=Ze)},setLocked:function(Re){D=Re},setClear:function(Re){Ye!==Re&&(n.clearStencil(Re),Ye=Re)},reset:function(){D=!1,Z=null,ie=null,ae=null,fe=null,me=null,Ue=null,se=null,Ye=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},_=new WeakMap,m=[],y=null,g=!1,p=null,v=null,A=null,C=null,R=null,S=null,f=null,x=new qe(0,0,0),b=0,w=!1,M=null,L=null,P=null,N=null,B=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Y=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec($)[1]),U=Y>=1):$.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),U=Y>=2);let te=null,ye={},Se=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),Q=new vt().fromArray(Se),xe=new vt().fromArray(Ge);function we(D,Z,ie,ae){let fe=new Uint8Array(4),me=n.createTexture();n.bindTexture(D,me),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<ie;Ue++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(Z+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return me}let Ie={};Ie[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(Is),bt(!1),In($l),ve(n.CULL_FACE),Ct(ss);function ve(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function We(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Lt(D,Z){return D===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===Z&&d[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),d[n.DRAW_FRAMEBUFFER]=Z,d[n.READ_FRAMEBUFFER]=Z,!0):d[D]===Z?!1:(n.bindFramebuffer(D,Z),d[D]=Z,!0)}function De(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),d[D]||null}function gt(D,Z){let ie=m,ae=!1;if(D){ie=_.get(Z),ie===void 0&&(ie=[],_.set(Z,ie));let fe=D.textures;if(ie.length!==fe.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Ue=fe.length;me<Ue;me++)ie[me]=n.COLOR_ATTACHMENT0+me;ie.length=fe.length,ae=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ae=!0);ae&&n.drawBuffers(ie)}function St(D){return y!==D?(n.useProgram(D),y=D,!0):!1}let nt={[rs]:n.FUNC_ADD,[qh]:n.FUNC_SUBTRACT,[Xh]:n.FUNC_REVERSE_SUBTRACT};nt[$h]=n.MIN,nt[Yh]=n.MAX;let Yt={[Jh]:n.ZERO,[Zh]:n.ONE,[Kh]:n.SRC_COLOR,[Kl]:n.SRC_ALPHA,[iu]:n.SRC_ALPHA_SATURATE,[tu]:n.DST_COLOR,[Qh]:n.DST_ALPHA,[jh]:n.ONE_MINUS_SRC_COLOR,[jl]:n.ONE_MINUS_SRC_ALPHA,[nu]:n.ONE_MINUS_DST_COLOR,[eu]:n.ONE_MINUS_DST_ALPHA,[su]:n.CONSTANT_COLOR,[ru]:n.ONE_MINUS_CONSTANT_COLOR,[au]:n.CONSTANT_ALPHA,[ou]:n.ONE_MINUS_CONSTANT_ALPHA};function Ct(D,Z,ie,ae,fe,me,Ue,se,Ye,Re){if(D===ss){g===!0&&(We(n.BLEND),g=!1);return}if(g===!1&&(ve(n.BLEND),g=!0),D!==Wh){if(D!==p||Re!==w){if((v!==rs||R!==rs)&&(n.blendEquation(n.FUNC_ADD),v=rs,R=rs),Re)switch(D){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yl:n.blendFunc(n.ONE,n.ONE);break;case Jl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Fe("WebGLState: Invalid blending: ",D);break}else switch(D){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jl:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",D);break}A=null,C=null,S=null,f=null,x.set(0,0,0),b=0,p=D,w=Re}return}fe=fe||Z,me=me||ie,Ue=Ue||ae,(Z!==v||fe!==R)&&(n.blendEquationSeparate(nt[Z],nt[fe]),v=Z,R=fe),(ie!==A||ae!==C||me!==S||Ue!==f)&&(n.blendFuncSeparate(Yt[ie],Yt[ae],Yt[me],Yt[Ue]),A=ie,C=ae,S=me,f=Ue),(se.equals(x)===!1||Ye!==b)&&(n.blendColor(se.r,se.g,se.b,Ye),x.copy(se),b=Ye),p=D,w=!1}function bn(D,Z){D.side===en?We(n.CULL_FACE):ve(n.CULL_FACE);let ie=D.side===Qt;Z&&(ie=!ie),bt(ie),D.blending===ks&&D.transparent===!1?Ct(ss):Ct(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ae=D.stencilWrite;o.setTest(ae),ae&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),gn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(D){M!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),M=D)}function In(D){D!==Gh?(ve(n.CULL_FACE),D!==L&&(D===$l?n.cullFace(n.BACK):D===Vh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),L=D}function Jt(D){D!==P&&(U&&n.lineWidth(D),P=D)}function gn(D,Z,ie){D?(ve(n.POLYGON_OFFSET_FILL),(N!==Z||B!==ie)&&(N=Z,B=ie,a.getReversed()&&(Z=-Z,ie=-ie),n.polygonOffset(Z,ie))):We(n.POLYGON_OFFSET_FILL)}function wn(D){D?ve(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function Tn(D){D===void 0&&(D=n.TEXTURE0+G-1),te!==D&&(n.activeTexture(D),te=D)}function z(D,Z,ie){ie===void 0&&(te===null?ie=n.TEXTURE0+G-1:ie=te);let ae=ye[ie];ae===void 0&&(ae={type:void 0,texture:void 0},ye[ie]=ae),(ae.type!==D||ae.texture!==Z)&&(te!==ie&&(n.activeTexture(ie),te=ie),n.bindTexture(D,Z||Ie[D]),ae.type=D,ae.texture=Z)}function An(){let D=ye[te];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function wt(){try{n.compressedTexImage2D(...arguments)}catch(D){Fe("WebGLState:",D)}}function Tt(){try{n.compressedTexImage3D(...arguments)}catch(D){Fe("WebGLState:",D)}}function ce(){try{n.texSubImage2D(...arguments)}catch(D){Fe("WebGLState:",D)}}function Ft(){try{n.texSubImage3D(...arguments)}catch(D){Fe("WebGLState:",D)}}function Ne(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Fe("WebGLState:",D)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Fe("WebGLState:",D)}}function I(){try{n.texStorage2D(...arguments)}catch(D){Fe("WebGLState:",D)}}function T(){try{n.texStorage3D(...arguments)}catch(D){Fe("WebGLState:",D)}}function W(){try{n.texImage2D(...arguments)}catch(D){Fe("WebGLState:",D)}}function ne(){try{n.texImage3D(...arguments)}catch(D){Fe("WebGLState:",D)}}function ee(D){return u[D]!==void 0?u[D]:n.getParameter(D)}function oe(D,Z){u[D]!==Z&&(n.pixelStorei(D,Z),u[D]=Z)}function he(D){Q.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Q.copy(D))}function K(D){xe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),xe.copy(D))}function j(D,Z){let ie=c.get(Z);ie===void 0&&(ie=new WeakMap,c.set(Z,ie));let ae=ie.get(D);ae===void 0&&(ae=n.getUniformBlockIndex(Z,D.name),n.uniformBlockBinding(Z,ae,ae),ie.set(D,ae))}function le(D,Z,ie){let fe=c.get(Z).get(D);l[fe]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,fe,ie),l[fe]=ie)}function be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,ye={},d={},l={},_=new WeakMap,m=[],y=null,g=!1,p=null,v=null,A=null,C=null,R=null,S=null,f=null,x=new qe(0,0,0),b=0,w=!1,M=null,L=null,P=null,N=null,B=null,Q.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:We,bindFramebuffer:Lt,getBoundFramebuffer:De,drawBuffers:gt,useProgram:St,setBlending:Ct,setMaterial:bn,setFlipSided:bt,setCullFace:In,setLineWidth:Jt,setPolygonOffset:gn,setScissorTest:wn,activeTexture:Tn,bindTexture:z,unbindTexture:An,compressedTexImage2D:wt,compressedTexImage3D:Tt,texImage2D:W,texImage3D:ne,pixelStorei:oe,getParameter:ee,updateUBOMapping:j,uniformBlockBinding:le,texStorage2D:I,texStorage3D:T,texSubImage2D:ce,texSubImage3D:Ft,compressedTexSubImage2D:Ne,compressedTexSubImage3D:He,scissor:he,viewport:K,reset:be}}function S_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,h=new WeakMap,u=new Set,d,_=new WeakMap,m=new Set,y=new FinalizationRegistry(I=>m.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,T){return g?new OffscreenCanvas(I,T):cr("canvas")}function v(I,T,W){let ne=1,ee=He(I);if((ee.width>W||ee.height>W)&&(ne=W/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let oe=Math.floor(ne*ee.width),he=Math.floor(ne*ee.height);d===void 0&&(d=p(oe,he));let K=T?p(oe,he):d;return K.width=oe,K.height=he,K.getContext("2d").drawImage(I,0,0,oe,he),Oe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+he+")."),K}else return"data"in I&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function A(I){return I.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function C(I){n.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(I,T,W,ne,ee,oe=!1){if(I!==null){if(n[I]!==void 0)return n[I];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let he;ne&&(he=e.get("EXT_texture_norm16"),he||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===n.RED&&(W===n.FLOAT&&(K=n.R32F),W===n.HALF_FLOAT&&(K=n.R16F),W===n.UNSIGNED_BYTE&&(K=n.R8),W===n.UNSIGNED_SHORT&&he&&(K=he.R16_EXT),W===n.SHORT&&he&&(K=he.R16_SNORM_EXT)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.R8UI),W===n.UNSIGNED_SHORT&&(K=n.R16UI),W===n.UNSIGNED_INT&&(K=n.R32UI),W===n.BYTE&&(K=n.R8I),W===n.SHORT&&(K=n.R16I),W===n.INT&&(K=n.R32I)),T===n.RG&&(W===n.FLOAT&&(K=n.RG32F),W===n.HALF_FLOAT&&(K=n.RG16F),W===n.UNSIGNED_BYTE&&(K=n.RG8),W===n.UNSIGNED_SHORT&&he&&(K=he.RG16_EXT),W===n.SHORT&&he&&(K=he.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RG8UI),W===n.UNSIGNED_SHORT&&(K=n.RG16UI),W===n.UNSIGNED_INT&&(K=n.RG32UI),W===n.BYTE&&(K=n.RG8I),W===n.SHORT&&(K=n.RG16I),W===n.INT&&(K=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGB8UI),W===n.UNSIGNED_SHORT&&(K=n.RGB16UI),W===n.UNSIGNED_INT&&(K=n.RGB32UI),W===n.BYTE&&(K=n.RGB8I),W===n.SHORT&&(K=n.RGB16I),W===n.INT&&(K=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),W===n.UNSIGNED_INT&&(K=n.RGBA32UI),W===n.BYTE&&(K=n.RGBA8I),W===n.SHORT&&(K=n.RGBA16I),W===n.INT&&(K=n.RGBA32I)),T===n.RGB&&(W===n.UNSIGNED_SHORT&&he&&(K=he.RGB16_EXT),W===n.SHORT&&he&&(K=he.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),T===n.RGBA){let j=oe?lr:st.getTransfer(ee);W===n.FLOAT&&(K=n.RGBA32F),W===n.HALF_FLOAT&&(K=n.RGBA16F),W===n.UNSIGNED_BYTE&&(K=j===dt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&he&&(K=he.RGBA16_EXT),W===n.SHORT&&he&&(K=he.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function f(I,T){let W;return I?T===null||T===kn||T===os?W=n.DEPTH24_STENCIL8:T===Mn?W=n.DEPTH32F_STENCIL8:T===Gs&&(W=n.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===kn||T===os?W=n.DEPTH_COMPONENT24:T===Mn?W=n.DEPTH_COMPONENT32F:T===Gs&&(W=n.DEPTH_COMPONENT16),W}function x(I,T){return A(I)===!0||I.isFramebufferTexture&&I.minFilter!==At&&I.minFilter!==un?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function b(I){let T=new WeakRef(I);i.get(I).__ref=T,m.add(T),y.register(I,T,T)}function w(I){let T=i.get(I).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function M(I){P(I.target)}function L(I){N(I.target)}function P(I){I.removeEventListener("dispose",M),w(I),G(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function N(I){I.removeEventListener("dispose",L),w(I),Y(I)}function B(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):P(T))}m.clear(),u.clear()}function G(I){let T=i.get(I);if(T.__webglInit===void 0)return;let W=I.source,ne=_.get(W);if(ne){let ee=ne[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&U(I),Object.keys(ne).length===0&&_.delete(W)}i.remove(I)}function U(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let W=I.source,ne=_.get(W);delete ne[T.__cacheKey],a.memory.textures--}function Y(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&P(W),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let oe=0;oe<T.__webglFramebuffer[ee].length;oe++)n.deleteFramebuffer(T.__webglFramebuffer[ee][oe]);else n.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)n.deleteFramebuffer(T.__webglFramebuffer[ee]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ne=I.textures;for(let ee=0,oe=ne.length;ee<oe;ee++){let he=i.get(ne[ee]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(ne[ee])}i.remove(I)}let $=0;function te(){$=0}function ye(){return $}function Se(I){$=I}function Ge(){let I=$;return I>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,I}function Q(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function xe(I,T){let W=i.get(I);if(I.isVideoTexture&&Ft(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let ne=I.image;if(ne===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(W,I,T);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function we(I,T){let W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Ct(W,I,T);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function Ie(I,T){let W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Ct(W,I,T);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function ve(I,T){let W=i.get(I);if(I.version>0&&W.__version!==I.version){bn(W,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}let We={[Ls]:n.REPEAT,[$n]:n.CLAMP_TO_EDGE,[Na]:n.MIRRORED_REPEAT},Lt={[At]:n.NEAREST,[ao]:n.NEAREST_MIPMAP_NEAREST,[oc]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[hu]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},De={[pu]:n.NEVER,[gc]:n.ALWAYS,[mu]:n.LESS,[pc]:n.LEQUAL,[gu]:n.EQUAL,[mc]:n.GEQUAL,[_u]:n.GREATER,[xu]:n.NOTEQUAL};function gt(I,T){let W=T.magFilter,ne=T.minFilter;if(T.type===Mn&&T.format!==Jn&&T.format!==ni&&e.has("OES_texture_float_linear")===!1&&((W!==At||ne!==At&&ne!==ao)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=At,ne=ne!==At&&ne!==un&&T.mipmaps.length>0?ao:At),n.texParameteri(I,n.TEXTURE_WRAP_S,We[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,We[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,We[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Lt[W]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Lt[ne]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,De[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===At||T.minFilter!==oc&&T.minFilter!==as||T.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function St(I,T){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",M),b(T));let ne=T.source,ee=_.get(ne);ee===void 0&&(ee={},_.set(ne,ee));let oe=Q(T);if(oe!==I.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ee[oe].usedTimes++;let he=ee[I.__cacheKey];he!==void 0&&(ee[I.__cacheKey].usedTimes--,he.usedTimes===0&&U(T)),I.__cacheKey=oe,I.__webglTexture=ee[oe].texture}return W}function nt(I,T,W){return Math.floor(Math.floor(I/W)/T)}function Yt(I,T,W,ne){let oe=I.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,W,ne,T.data);else{oe.sort((be,D)=>be.start-D.start);let he=0;for(let be=1;be<oe.length;be++){let D=oe[he],Z=oe[be],ie=D.start+D.count,ae=nt(Z.start,T.width,4),fe=nt(D.start,T.width,4);Z.start<=ie+1&&ae===fe&&nt(Z.start+Z.count-1,T.width,4)===ae?D.count=Math.max(D.count,Z.start+Z.count-D.start):(++he,oe[he]=Z)}oe.length=he+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let be=0,D=oe.length;be<D;be++){let Z=oe[be],ie=Math.floor(Z.start/4),ae=Math.ceil(Z.count/4),fe=ie%T.width,me=Math.floor(ie/T.width),Ue=ae,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,me),t.texSubImage2D(n.TEXTURE_2D,0,fe,me,Ue,se,W,ne,T.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function Ct(I,T,W){let ne=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=n.TEXTURE_3D);let ee=St(I,T),oe=T.source;t.bindTexture(ne,I.__webglTexture,n.TEXTURE0+W);let he=i.get(oe);if(oe.version!==he.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let se=st.getPrimaries(st.workingColorSpace),Ye=T.colorSpace===bi?null:st.getPrimaries(T.colorSpace),Re=T.colorSpace===bi||se===Ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let j=v(T.image,!1,s.maxTextureSize);j=Ne(T,j);let le=r.convert(T.format,T.colorSpace),be=r.convert(T.type),D=S(T.internalFormat,le,be,T.normalized,T.colorSpace,T.isVideoTexture);gt(ne,T);let Z,ie=T.mipmaps,ae=T.isVideoTexture!==!0,fe=he.__version===void 0||ee===!0,me=oe.dataReady,Ue=x(T,j);if(T.isDepthTexture)D=f(T.format===ni,T.type),fe&&(ae?t.texStorage2D(n.TEXTURE_2D,1,D,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,D,j.width,j.height,0,le,be,null));else if(T.isDataTexture)if(ie.length>0){ae&&fe&&t.texStorage2D(n.TEXTURE_2D,Ue,D,ie[0].width,ie[0].height);for(let se=0,Ye=ie.length;se<Ye;se++)Z=ie[se],ae?me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,le,be,Z.data):t.texImage2D(n.TEXTURE_2D,se,D,Z.width,Z.height,0,le,be,Z.data);T.generateMipmaps=!1}else ae?(fe&&t.texStorage2D(n.TEXTURE_2D,Ue,D,j.width,j.height),me&&Yt(T,j,le,be)):t.texImage2D(n.TEXTURE_2D,0,D,j.width,j.height,0,le,be,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ae&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,D,ie[0].width,ie[0].height,j.depth);for(let se=0,Ye=ie.length;se<Ye;se++)if(Z=ie[se],T.format!==Vn)if(le!==null)if(ae){if(me)if(T.layerUpdates.size>0){let Re=bc(Z.width,Z.height,T.format,T.type);for(let ge of T.layerUpdates){let Ze=Z.data.subarray(ge*Re/Z.data.BYTES_PER_ELEMENT,(ge+1)*Re/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ge,Z.width,Z.height,1,le,Ze)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,le,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,D,Z.width,Z.height,j.depth,0,Z.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,le,be,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,D,Z.width,Z.height,j.depth,0,le,be,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ae&&fe&&t.texStorage2D(n.TEXTURE_2D,Ue,D,ie[0].width,ie[0].height);for(let se=0,Ye=ie.length;se<Ye;se++)Z=ie[se],T.format!==Vn?le!==null?ae?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,le,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,se,D,Z.width,Z.height,0,Z.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,le,be,Z.data):t.texImage2D(n.TEXTURE_2D,se,D,Z.width,Z.height,0,le,be,Z.data)}else if(T.isDataArrayTexture)if(ae){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,D,j.width,j.height,j.depth),me)if(T.layerUpdates.size>0){let se=bc(j.width,j.height,T.format,T.type);for(let Ye of T.layerUpdates){let Re=j.data.subarray(Ye*se/j.data.BYTES_PER_ELEMENT,(Ye+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ye,j.width,j.height,1,le,be,Re)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,le,be,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,le,be,j.data);else if(T.isData3DTexture)ae?(fe&&t.texStorage3D(n.TEXTURE_3D,Ue,D,j.width,j.height,j.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,le,be,j.data)):t.texImage3D(n.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,le,be,j.data);else if(T.isFramebufferTexture){if(fe)if(ae)t.texStorage2D(n.TEXTURE_2D,Ue,D,j.width,j.height);else{let se=j.width,Ye=j.height;for(let Re=0;Re<Ue;Re++)t.texImage2D(n.TEXTURE_2D,Re,D,se,Ye,0,le,be,null),se>>=1,Ye>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let se=n.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==se){se.appendChild(j),u.add(T),se.onpaint=Ze=>{let Dt=Ze.changedElements;for(let Ln of u)Dt.includes(Ln.image)&&(Ln.needsUpdate=!0)},se.requestPaint();return}let Ye;try{Ye=se.getElementImageDefaultSize(j)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;se.requestPaint();return}let Re=Math.ceil(Ye.width),ge=Math.ceil(Ye.height);if(Re===0||ge===0)return;(fe||I.__width!==Re||I.__height!==ge)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Re,ge,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Re,I.__height=ge),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Re,height:ge}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ae&&fe){let se=He(ie[0]);t.texStorage2D(n.TEXTURE_2D,Ue,D,se.width,se.height)}for(let se=0,Ye=ie.length;se<Ye;se++)Z=ie[se],ae?me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,le,be,Z):t.texImage2D(n.TEXTURE_2D,se,D,le,be,Z);T.generateMipmaps=!1}else if(ae){if(fe){let se=He(j);t.texStorage2D(n.TEXTURE_2D,Ue,D,se.width,se.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,be,j)}else t.texImage2D(n.TEXTURE_2D,0,D,le,be,j);A(T)&&T.mipmapsAutoUpdate===!0&&C(ne),he.__version=oe.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function bn(I,T,W){if(T.image.length!==6)return;let ne=St(I,T),ee=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+W);let oe=i.get(ee);if(ee.version!==oe.__version||ne===!0){t.activeTexture(n.TEXTURE0+W);let he=st.getPrimaries(st.workingColorSpace),K=T.colorSpace===bi?null:st.getPrimaries(T.colorSpace),j=T.colorSpace===bi||he===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let le=T.isCompressedTexture||T.image[0].isCompressedTexture,be=T.image[0]&&T.image[0].isDataTexture,D=[];for(let ge=0;ge<6;ge++)!le&&!be?D[ge]=v(T.image[ge],!0,s.maxCubemapSize):D[ge]=be?T.image[ge].image:T.image[ge],D[ge]=Ne(T,D[ge]);let Z=D[0],ie=r.convert(T.format,T.colorSpace),ae=r.convert(T.type),fe=S(T.internalFormat,ie,ae,T.normalized,T.colorSpace),me=T.isVideoTexture!==!0,Ue=oe.__version===void 0||ne===!0,se=ee.dataReady,Ye=x(T,Z);gt(n.TEXTURE_CUBE_MAP,T);let Re;if(T.isDepthTexture){if(fe=f(T.format===ni,T.type),Ue)if(me)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,Z.width,Z.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,fe,Z.width,Z.height,0,ie,ae,null)}else if(le){me&&Ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,fe,Z.width,Z.height);for(let ge=0;ge<6;ge++){Re=D[ge].mipmaps;for(let Ze=0;Ze<Re.length;Ze++){let Dt=Re[Ze];T.format!==Vn?ie!==null?me?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze,0,0,Dt.width,Dt.height,ie,Dt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze,fe,Dt.width,Dt.height,0,Dt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze,0,0,Dt.width,Dt.height,ie,ae,Dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze,fe,Dt.width,Dt.height,0,ie,ae,Dt.data)}}}else{if(Re=T.mipmaps,me&&Ue){Re.length>0&&Ye++;let ge=He(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,fe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(be){me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,D[ge].width,D[ge].height,ie,ae,D[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,fe,D[ge].width,D[ge].height,0,ie,ae,D[ge].data);for(let Ze=0;Ze<Re.length;Ze++){let Ln=Re[Ze].image[ge].image;me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze+1,0,0,Ln.width,Ln.height,ie,ae,Ln.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze+1,fe,Ln.width,Ln.height,0,ie,ae,Ln.data)}}else{me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ie,ae,D[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,fe,ie,ae,D[ge]);for(let Ze=0;Ze<Re.length;Ze++){let Dt=Re[Ze];me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze+1,0,0,ie,ae,Dt.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ze+1,fe,ie,ae,Dt.image[ge])}}}A(T)&&T.mipmapsAutoUpdate===!0&&C(n.TEXTURE_CUBE_MAP),oe.__version=ee.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function bt(I,T,W,ne,ee,oe){let he=r.convert(W.format,W.colorSpace),K=r.convert(W.type),j=S(W.internalFormat,he,K,W.normalized,W.colorSpace),le=i.get(T),be=i.get(W);if(be.__renderTarget=T,!le.__hasExternalTextures){let D=Math.max(1,T.width>>oe),Z=Math.max(1,T.height>>oe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,j,D,Z,T.depth,0,he,K,null):t.texImage2D(ee,oe,j,D,Z,0,he,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ce(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ee,be.__webglTexture,0,Tt(T)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ee,be.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function In(I,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let ne=T.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,oe=f(T.stencilBuffer,ee),he=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ce(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(T),oe,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(T),oe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,oe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,I)}else{let ne=T.textures;for(let ee=0;ee<ne.length;ee++){let oe=ne[ee],he=r.convert(oe.format,oe.colorSpace),K=r.convert(oe.type),j=S(oe.internalFormat,he,K,oe.normalized,oe.colorSpace);ce(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(T),j,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(T),j,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,j,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Jt(I,T,W){let ne=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(T.depthTexture);ee.__renderTarget=T;let oe=ne?T.depthTexture.image[0]:T.depthTexture.image;(!ee.__webglTexture||oe.width!==T.width||oe.height!==T.height)&&(oe.width=T.width,oe.height=T.height,T.depthTexture.needsUpdate=!0),ne?ve(T.depthTexture,0):xe(T.depthTexture,0);let he=ee.__webglTexture,K=Tt(T),j=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,le=T.depthTexture.format===ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Jn)ce(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,j,he,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,le,j,he,0);else if(T.depthTexture.format===ni)ce(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,j,he,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,le,j,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(I){let T=i.get(I),W=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ne=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){let ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=ne}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let ne=0;ne<6;ne++)Jt(T.__webglFramebuffer[ne],I,ne);else I.texture.mipmaps.length>0?Jt(T.__webglFramebuffer[0],I,0):Jt(T.__webglFramebuffer,I,0);else if(W){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=n.createRenderbuffer(),In(T.__webglDepthbuffer[ne],I,!1);else{let ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),In(T.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function wn(I,T,W){let ne=i.get(I);T!==void 0&&bt(ne.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&gn(I)}function Tn(I){let T=I.texture,W=i.get(I),ne=i.get(T);I.addEventListener("dispose",L),b(I);let ee=I.textures,oe=I.isWebGLCubeRenderTarget===!0,he=ee.length>1;if(he||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=T.version,a.memory.textures++),oe){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let j=0;j<T.mipmaps.length;j++)W.__webglFramebuffer[K][j]=n.createFramebuffer()}else W.__webglFramebuffer[K]=n.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)W.__webglFramebuffer[K]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(he)for(let K=0,j=ee.length;K<j;K++){let le=i.get(ee[K]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&ce(I)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let j=ee[K];W.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let le=r.convert(j.format,j.colorSpace),be=r.convert(j.type),D=S(j.internalFormat,le,be,j.normalized,j.colorSpace,I.isXRRenderTarget===!0),Z=Tt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,D,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,W.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),In(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),gt(n.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)bt(W.__webglFramebuffer[K][j],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else bt(W.__webglFramebuffer[K],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(T)?C(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(he){for(let K=0,j=ee.length;K<j;K++){let le=ee[K],be=i.get(le),D=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,be.__webglTexture),gt(D,le),bt(W.__webglFramebuffer,I,le,n.COLOR_ATTACHMENT0+K,D,0),A(le)&&C(D)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,ne.__webglTexture),gt(K,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)bt(W.__webglFramebuffer[j],I,T,n.COLOR_ATTACHMENT0,K,j);else bt(W.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,K,0);A(T)?C(K):T.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&gn(I)}function z(I){let T=I.textures;for(let W=0,ne=T.length;W<ne;W++){let ee=T[W];if(A(ee)&&ee.mipmapsAutoUpdate===!0){let oe=R(I),he=i.get(ee).__webglTexture;t.bindTexture(oe,he),C(oe),t.unbindTexture()}}}let An=[];function wt(I){if(I.samples>0){if(ce(I)===!1){let T=I.textures,W=I.width,ne=I.height,ee=n.COLOR_BUFFER_BIT,oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(I),K=T.length>1;if(K)for(let le=0;le<T.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let le=0;le<T.length;le++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);let be=i.get(T[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,be,0)}n.blitFramebuffer(0,0,W,ne,0,0,W,ne,ee,n.NEAREST),l===!0&&(An.length=0,An.push(n.COLOR_ATTACHMENT0+le),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&An.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,An))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let le=0;le<T.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);let be=i.get(T[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Tt(I){return Math.min(s.maxSamples,I.samples)}function ce(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ft(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Ne(I,T){let W=I.colorSpace,ne=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==or&&W!==bi&&(st.getTransfer(W)===dt?(ne!==Vn||ee!==mn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",W)),T}function He(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=te,this.getTextureUnits=ye,this.setTextureUnits=Se,this.setTexture2D=xe,this.setTexture2DArray=we,this.setTexture3D=Ie,this.setTextureCube=ve,this.rebindTextures=wn,this.setupRenderTarget=Tn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=ce,this.dispose=B}function b_(n,e){function t(i,s=bi){let r,a=st.getTransfer(s);if(i===mn)return n.UNSIGNED_BYTE;if(i===lo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===co)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lc)return n.BYTE;if(i===cc)return n.SHORT;if(i===Gs)return n.UNSIGNED_SHORT;if(i===oo)return n.INT;if(i===kn)return n.UNSIGNED_INT;if(i===Mn)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===dc)return n.ALPHA;if(i===fc)return n.RGB;if(i===Vn)return n.RGBA;if(i===Jn)return n.DEPTH_COMPONENT;if(i===ni)return n.DEPTH_STENCIL;if(i===ho)return n.RED;if(i===uo)return n.RED_INTEGER;if(i===zi)return n.RG;if(i===fo)return n.RG_INTEGER;if(i===po)return n.RGBA_INTEGER;if(i===Nr||i===Ur||i===Fr||i===Or)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mo||i===go||i===_o||i===xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vo||i===yo||i===Mo||i===So||i===bo||i===Br||i===wo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vo||i===yo)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===So)return r.COMPRESSED_R11_EAC;if(i===bo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Br)return r.COMPRESSED_RG11_EAC;if(i===wo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===To||i===Ao||i===Eo||i===Co||i===Ro||i===Po||i===Io||i===Lo||i===Do||i===No||i===Uo||i===Fo||i===Oo||i===Bo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===To)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ao)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Eo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Co)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ro)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Po)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Io)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Do)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===No)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zo||i===ko||i===Go)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===zo)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vo||i===Ho||i===zr||i===Wo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var w_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T_=`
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

}`,Bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ei({vertexShader:w_,fragmentShader:T_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends Zn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,_=null,m=null,y=typeof XRWebGLBinding<"u",g=new Bc,p={},v=t.getContextAttributes(),A=null,C=null,R=[],S=[],f=new Je,x=null,b=null,w=new hn;w.viewport=new vt;let M=new hn;M.viewport=new vt;let L=[w,M],P=new io,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let xe=R[Q];return xe===void 0&&(xe=new Fs,R[Q]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(Q){let xe=R[Q];return xe===void 0&&(xe=new Fs,R[Q]=xe),xe.getGripSpace()},this.getHand=function(Q){let xe=R[Q];return xe===void 0&&(xe=new Fs,R[Q]=xe),xe.getHandSpace()};function G(Q){let xe=S.indexOf(Q.inputSource);if(xe===-1)return;let we=R[xe];we!==void 0&&(we.update(Q.inputSource,Q.frame,c||a),we.dispatchEvent({type:Q.type,data:Q.inputSource}))}function U(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Y);for(let Q=0;Q<R.length;Q++){let xe=S[Q];xe!==null&&(S[Q]=null,R[Q].disconnect(xe))}N=null,B=null,g.reset();for(let Q in p)delete p[Q];if(e.setRenderTarget(A),_=null,d=null,u=null,s=null,C=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(f.width,f.height,!1),b!==null){let Q=b.camera;Q.fov=b.fov,Q.zoom=b.zoom,Q.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:_},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ie=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=v.stencil?ni:Jn,Ie=v.stencil?os:kn);let We={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),C=new vn(d.textureWidth,d.textureHeight,{format:Vn,type:mn,depthTexture:new yi(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),C=new vn(_.framebufferWidth,_.framebufferHeight,{format:Vn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(Q){for(let xe=0;xe<Q.removed.length;xe++){let we=Q.removed[xe],Ie=S.indexOf(we);Ie>=0&&(S[Ie]=null,R[Ie].disconnect(we))}for(let xe=0;xe<Q.added.length;xe++){let we=Q.added[xe],Ie=S.indexOf(we);if(Ie===-1){for(let We=0;We<R.length;We++)if(We>=S.length){S.push(we),Ie=We;break}else if(S[We]===null){S[We]=we,Ie=We;break}if(Ie===-1)break}let ve=R[Ie];ve&&ve.connect(we)}}function $(Q,xe){xe===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(xe.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let xe=Q.near,we=Q.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(we=g.depthFar)),P.near=M.near=w.near=xe,P.far=M.far=w.far=we,(N!==P.near||B!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,B=P.far),P.layers.mask=Q.layers.mask|6,w.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let Ie=Q.parent,ve=P.cameras;$(P,Ie);for(let We=0;We<ve.length;We++)$(ve[We],Ie);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),b===null&&Q.isPerspectiveCamera&&(b={camera:Q,fov:Q.fov,zoom:Q.zoom}),te(Q,P,Ie)};function te(Q,xe,we){we===null?Q.matrix.copy(xe.matrixWorld):(Q.matrix.copy(we.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(xe.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(xe.projectionMatrix),Q.projectionMatrixInverse.copy(xe.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Fa*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&_===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Q){return p[Q]};let ye=null;function Se(Q,xe){if(h=xe.getViewerPose(c||a),m=xe,h!==null){let we=h.views;_!==null&&(e.setRenderTargetFramebuffer(C,_.framebuffer),e.setRenderTarget(C));let Ie=!1;we.length!==P.cameras.length&&(P.cameras.length=0,Ie=!0);for(let De=0;De<we.length;De++){let gt=we[De],St=null;if(_!==null)St=_.getViewport(gt);else{let Yt=u.getViewSubImage(d,gt);St=Yt.viewport,De===0&&(e.setRenderTargetTextures(C,Yt.colorTexture,Yt.depthStencilTexture),e.setRenderTarget(C))}let nt=L[De];nt===void 0&&(nt=new hn,nt.layers.enable(De),nt.viewport=new vt,L[De]=nt),nt.matrix.fromArray(gt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(gt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(St.x,St.y,St.width,St.height),De===0&&(P.matrix.copy(nt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ie===!0&&P.cameras.push(nt)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let De=u.getDepthInformation(we[0]);De&&De.isValid&&De.texture&&g.init(De,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let De=0;De<we.length;De++){let gt=we[De].camera;if(gt){let St=p[gt];St||(St=new wr,p[gt]=St);let nt=u.getCameraImage(gt);St.sourceTexture=nt}}}}for(let we=0;we<R.length;we++){let Ie=S[we],ve=R[we];Ie!==null&&ve!==void 0&&ve.update(Ie,xe,c||a)}ye&&ye(Q,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),m=null}let Ge=new Ju;Ge.setAnimationLoop(Se),this.setAnimationLoop=function(Q){ye=Q},this.dispose=function(){}}},A_=new ft,rd=new Ve;rd.set(-1,0,0,0,1,0,0,0,1);function E_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,yc(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,A,C){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&_(g,p,C)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,A):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Qt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Qt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),A=v.envMap,C=v.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(A_.makeRotationFromEuler(C)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(rd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=A*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function _(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function C_(n,e,t,i){let s={},r={};function a(v,A){let C=A.program;i.uniformBlockBinding(v,C,s[v.id])}function o(v,A){let C=s[v.id];C===void 0&&(m(v),C=l(v),s[v.id]=C,v.addEventListener("dispose",g));let R=A.program;i.updateUBOMapping(v,R);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let A=n.createBuffer(),C=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,C,R),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],C=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let S=0,f=C.length;S<f;S++){let x=C[S];if(Array.isArray(x))for(let b=0,w=x.length;b<w;b++)h(x[b],S,b,R);else h(x,S,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,A,C,R){if(d(v,A,C,R)===!0){let S=v.__offset,f=v.value;if(Array.isArray(f)){let x=0;for(let b=0;b<f.length;b++){let w=f[b],M=y(w,!0);u(w,v.__data,x),x+=M.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function u(v,A,C){typeof v=="number"||typeof v=="boolean"?A[C]=v:v.isMatrix3?(A[C]=v.elements[0],A[C+1]=v.elements[1],A[C+2]=v.elements[2],A[C+3]=0,A[C+4]=v.elements[3],A[C+5]=v.elements[4],A[C+6]=v.elements[5],A[C+7]=0,A[C+8]=v.elements[6],A[C+9]=v.elements[7],A[C+10]=v.elements[8],A[C+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-C),C):v.toArray(A,C)}function d(v,A,C,R){let S=v.value,f=A+"_"+C;if(Array.isArray(S)){R[f]===void 0&&(R[f]=[]);let x=R[f],b=!1;for(let w=0;w<S.length;w++)_(S[w],x,w)===!0&&(b=!0);return b}return _(S,R,f)}function _(v,A,C){if(A[C]===void 0)return typeof v=="number"||typeof v=="boolean"?A[C]=v:ArrayBuffer.isView(v)?A[C]=v.slice():A[C]=v.clone(),!0;{let R=A[C];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return A[C]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function m(v){let A=v.uniforms,C=0,R=16;for(let f=0,x=A.length;f<x;f++){let b=Array.isArray(A[f])?A[f]:[A[f]];for(let w=0,M=b.length;w<M;w++){let L=b[w],P=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(A[f])||Array.isArray(L.value),B=C;for(let U=0,Y=P.length;U<Y;U++){let $=P[U],te=y($,N),ye=C%R,Se=ye%te.boundary,Ge=ye+Se;C+=Se,Ge!==0&&R-Ge<te.storage&&(C+=R-Ge),U===0&&(B=C),C+=te.storage}let G=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new G((C-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let S=C%R;return S>0&&(C+=R-S),v.__size=C,v.__cache={},this}function y(v,A){let C={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(C.boundary=4,C.storage=4):v.isVector2?(C.boundary=8,C.storage=8):v.isVector3||v.isColor?(C.boundary=16,C.storage=12):v.isVector4?(C.boundary=16,C.storage=16):v.isMatrix3?(C.boundary=16,C.storage=48):v.isMatrix4?(C.boundary=16,C.storage=64):v.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(C.boundary=16,C.storage=v.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function g(v){let A=v.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var R_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function P_(){return ii===null&&(ii=new xr(R_,16,16,zi,Gn),ii.name="DFG_LUT",ii.minFilter=un,ii.magFilter=un,ii.wrapS=$n,ii.wrapT=$n,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var jo=class{constructor(e={}){let{canvas:t=yu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:_=mn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=_,g=new Set([po,fo,uo]),p=new Set([mn,kn,Gs,os,lo,co]),v=new Uint32Array(4),A=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,f=[],x=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,M=!1,L=null,P=null,N=null,B=null;this._outputColorSpace=Bt;let G=0,U=0,Y=null,$=-1,te=null,ye=new vt,Se=new vt,Ge=null,Q=new qe(0),xe=0,we=t.width,Ie=t.height,ve=1,We=null,Lt=null,De=new vt(0,0,we,Ie),gt=new vt(0,0,we,Ie),St=!1,nt=new Li,Yt=new ka,Ct=!1,bn=!1,bt=new ft,In=new V,Jt=new vt,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wn=!1;function Tn(){return Y===null?ve:1}let z=i;function An(E,F){return t.getContext(E,F)}let wt,Tt,ce,Ft,Ne,He,I,T,W,ne,ee,oe,he,K,j,le,be,D,Z,ie,ae,fe,me;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ge,!1),z===null){let F="webgl2";if(z=An(F,E),z===null)throw An(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(E){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Fe("WebGLRenderer: "+E.message),E}function Ue(){wt=new Gg(z),wt.init(),ae=new b_(z,wt),Tt=new Pg(z,wt,e,ae),ce=new M_(z,wt),Tt.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),P=z.createFramebuffer(),N=z.createFramebuffer(),B=z.createFramebuffer(),Ft=new Wg(z),Ne=new o_,He=new S_(z,wt,ce,Ne,Tt,ae,Ft),I=new kg(w),T=new Hf(z),fe=new Cg(z,T),W=new Vg(z,T,Ft,fe),ne=new Xg(z,W,T,fe,Ft),D=new qg(z,Tt,He),j=new Ig(Ne),ee=new a_(w,I,wt,Tt,fe,j),oe=new E_(w,Ne),he=new c_,K=new m_(wt),be=new Eg(w,I,ce,ne,m,l),le=new y_(w,ne,Tt),me=new C_(z,Ft,Tt,ce),Z=new Rg(z,wt,Ft),ie=new Hg(z,wt,Ft),Ft.programs=ee.programs,w.capabilities=Tt,w.extensions=wt,w.properties=Ne,w.renderLists=he,w.shadowMap=le,w.state=ce,w.info=Ft}y!==mn&&(b=new Yg(y,t.width,t.height,o,s,r));let se=new zc(w,z);this.xr=se,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=wt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=wt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(E){E===void 0||E===ve||(ve=E,this.setSize(we,Ie,!1))},this.getSize=function(E){return E.set(we,Ie)},this.setSize=function(E,F,J=!0){if(se.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}we=E,Ie=F,t.width=Math.floor(E*ve),t.height=Math.floor(F*ve),J===!0&&(t.style.width=E+"px",t.style.height=F+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(we*ve,Ie*ve).floor()},this.setDrawingBufferSize=function(E,F,J){we=E,Ie=F,ve=J,t.width=Math.floor(E*J),t.height=Math.floor(F*J),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(y===mn){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ye)},this.getViewport=function(E){return E.copy(De)},this.setViewport=function(E,F,J,q){E.isVector4?De.set(E.x,E.y,E.z,E.w):De.set(E,F,J,q),ce.viewport(ye.copy(De).multiplyScalar(Tn()).round())},this.getScissor=function(E){return E.copy(gt)},this.setScissor=function(E,F,J,q){E.isVector4?gt.set(E.x,E.y,E.z,E.w):gt.set(E,F,J,q),ce.scissor(Se.copy(gt).multiplyScalar(Tn()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(E){ce.setScissorTest(St=E)},this.setOpaqueSort=function(E){We=E},this.setTransparentSort=function(E){Lt=E},this.getClearColor=function(E){return E.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,J=!0){let q=0;if(E){let X=!1;if(Y!==null){let ue=Y.texture.format;X=g.has(ue)}if(X){let ue=Y.texture.type,Te=p.has(ue),de=be.getClearColor(),Me=be.getClearAlpha(),Pe=de.r,ke=de.g,it=de.b;Te?(v[0]=Pe,v[1]=ke,v[2]=it,v[3]=Me,z.clearBufferuiv(z.COLOR,0,v)):(A[0]=Pe,A[1]=ke,A[2]=it,A[3]=Me,z.clearBufferiv(z.COLOR,0,A))}else q|=z.COLOR_BUFFER_BIT}F&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),b!==null&&b.dispose(),be.dispose(),he.dispose(),K.dispose(),He.dispose(),Ne.dispose(),I.dispose(),ne.dispose(),W.dispose(),fe.dispose(),me.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",th),se.removeEventListener("sessionend",nh),Yi.stop()};function Ye(E){E.preventDefault(),xc("WebGLRenderer: Context Lost."),M=!0}function Re(){xc("WebGLRenderer: Context Restored."),M=!1;let E=Ft.autoReset,F=le.enabled,J=le.autoUpdate,q=le.needsUpdate,X=le.type;Ue(),Ft.autoReset=E,le.enabled=F,le.autoUpdate=J,le.needsUpdate=q,le.type=X}function ge(E){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ze(E){let F=E.target;F.removeEventListener("dispose",Ze),Dt(F)}function Dt(E){Ln(E),Ne.remove(E)}function Ln(E){let F=Ne.get(E).programs;F!==void 0&&(F.forEach(function(J){ee.releaseProgram(J)}),(E.isShaderMaterial||E.isNodeMaterial)&&ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,J,q,X,ue){F===null&&(F=gn);let Te=X.isMesh&&X.matrixWorld.determinantAffine()<0,de=jd(E,F,J,q,X);ce.setMaterial(q,Te);let Me=J.index,Pe=1;if(q.wireframe===!0){if(Me=W.getWireframeAttribute(J),Me===void 0)return;Pe=2}let ke=J.drawRange,it=J.attributes.position,Ce=ke.start*Pe,je=(ke.start+ke.count)*Pe;ue!==null&&(Ce=Math.max(Ce,ue.start*Pe),je=Math.min(je,(ue.start+ue.count)*Pe)),Me!==null?(Ce=Math.max(Ce,0),je=Math.min(je,Me.count)):it!=null&&(Ce=Math.max(Ce,0),je=Math.min(je,it.count));let Rt=je-Ce;if(Rt<0||Rt===1/0)return;fe.setup(X,q,de,J,Me);let xt,_t=Z;if(Me!==null&&(xt=T.get(Me),_t=ie,_t.setIndex(xt)),X.isMesh)q.wireframe===!0?(ce.setLineWidth(q.wireframeLinewidth*Tn()),_t.setMode(z.LINES)):_t.setMode(z.TRIANGLES);else if(X.isLine){let nn=q.linewidth;nn===void 0&&(nn=1),ce.setLineWidth(nn*Tn()),X.isLineSegments?_t.setMode(z.LINES):X.isLineLoop?_t.setMode(z.LINE_LOOP):_t.setMode(z.LINE_STRIP)}else X.isPoints?_t.setMode(z.POINTS):X.isSprite&&_t.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))_t.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let nn=X._multiDrawStarts,Ae=X._multiDrawCounts,cn=X._multiDrawCount,lt=Me?T.get(Me).bytesPerElement:1,Ji=Ne.get(q).currentProgram.getUniforms();for(let sn=0;sn<cn;sn++)Ji.setValue(z,"_gl_DrawID",sn),_t.render(nn[sn]/lt,Ae[sn])}else if(X.isInstancedMesh)_t.renderInstances(Ce,Rt,X.count);else if(J.isInstancedBufferGeometry){let nn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ae=Math.min(J.instanceCount,nn);_t.renderInstances(Ce,Rt,Ae)}else _t.render(Ce,Rt)};function eh(E,F,J,q){L!==null&&E.isNodeMaterial&&L.setObject(q,E),Ct===!0&&j.setState(E,J,!1),E.transparent===!0&&E.side===en&&E.forceSinglePass===!1?(E.side=Qt,E.needsUpdate=!0,js(E,F,q),E.side=Oi,E.needsUpdate=!0,js(E,F,q),E.side=en):js(E,F,q)}this.compile=function(E,F,J=null){J===null&&(J=E),L!==null&&L.renderStart(E,F,J),S=K.get(J),S.init(F),x.push(S),J.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),E!==J&&E.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),bn=this.localClippingEnabled,Ct=j.init(this.clippingPlanes,bn),Ct===!0&&j.setGlobalState(this.clippingPlanes,F),L!==null&&le.render(S.state.shadowsArray,J,F);let q=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ue=X.material;if(ue)if(Array.isArray(ue))for(let Te=0;Te<ue.length;Te++){let de=ue[Te];eh(de,J,F,X),q.add(de)}else eh(ue,J,F,X),q.add(ue)}),S=x.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(E,F,J=null){let q=this.compile(E,F,J);return new Promise(X=>{function ue(){if(q.forEach(function(Te){let Me=Ne.get(Te).currentProgram;(Me===void 0||Me.isReady())&&q.delete(Te)}),q.size===0){X(E);return}setTimeout(ue,10)}wt.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let fl=null;function Zd(E){fl&&fl(E)}function th(){Yi.stop()}function nh(){Yi.start()}let Yi=new Ju;Yi.setAnimationLoop(Zd),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(E){fl=E,se.setAnimationLoop(E),E===null?Yi.stop():Yi.start()},se.addEventListener("sessionstart",th),se.addEventListener("sessionend",nh),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;L!==null&&L.renderStart(E,F);let J=se.enabled===!0&&se.isPresenting===!0,q=b!==null&&(Y===null||J)&&b.begin(w,Y);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,F,Y),S=K.get(E,x.length),S.init(F),S.state.textureUnits=He.getTextureUnits(),x.push(S),bt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Yt.setFromArrayCamera(F):nt.setFromProjectionMatrix(bt,Cn,F.reversedDepth),bn=this.localClippingEnabled,Ct=j.init(this.clippingPlanes,bn),R=he.get(E,f.length),R.init(),f.push(R),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Te=w.xr.getDepthSensingMesh();Te!==null&&pl(Te,F,-1/0,w.sortObjects)}pl(E,F,0,w.sortObjects),R.finish(),L!==null&&L.updateLights(S.state.lightsArray),w.sortObjects===!0&&R.sort(We,Lt),wn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,wn&&be.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&j.beginShadows();let X=S.state.shadowsArray;if(le.render(X,E,F),Ct===!0&&j.endShadows(),(q&&b.hasRenderPass())===!1){let Te=R.opaque,de=R.transmissive;if(S.setupLights(),F.isArrayCamera){let Me=F.cameras;if(de.length>0)for(let Pe=0,ke=Me.length;Pe<ke;Pe++){let it=Me[Pe];sh(Te,de,E,it)}wn&&be.render(E);for(let Pe=0,ke=Me.length;Pe<ke;Pe++){let it=Me[Pe];ih(R,E,it,it.viewport)}}else de.length>0&&sh(Te,de,E,F),wn&&be.render(E),ih(R,E,F)}Y!==null&&U===0&&(He.updateMultisampleRenderTarget(Y),He.updateRenderTargetMipmap(Y)),q&&b.end(w),E.isScene===!0&&E.onAfterRender(w,E,F),fe.resetDefaultState(),$=-1,te=null,x.pop(),x.length>0?(S=x[x.length-1],He.setTextureUnits(S.state.textureUnits),Ct===!0&&j.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,f.pop(),f.length>0?R=f[f.length-1]:R=null,L!==null&&L.renderEnd()};function pl(E,F,J,q){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Te=F.isArrayCamera?Yt:nt;if(!E.frustumCulled||E.intersectsFrustum(Te)){q&&Jt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(bt);let de=ne.update(E),Me=E.material;Me.visible&&R.push(E,de,Me,J,Jt.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Te=F.isArrayCamera?Yt:nt;if(!E.frustumCulled||E.intersectsFrustum(Te)){let de=ne.update(E),Me=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Jt.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Jt.copy(de.boundingSphere.center)),Jt.applyMatrix4(E.matrixWorld).applyMatrix4(bt)),Array.isArray(Me)){let Pe=de.groups;for(let ke=0,it=Pe.length;ke<it;ke++){let Ce=Pe[ke],je=Me[Ce.materialIndex];je&&je.visible&&R.push(E,de,je,J,Jt.z,Ce,F)}}else Me.visible&&R.push(E,de,Me,J,Jt.z,null,F)}}}let ue=E.children;for(let Te=0,de=ue.length;Te<de;Te++)pl(ue[Te],F,J,q)}function ih(E,F,J,q){let{opaque:X,transmissive:ue,transparent:Te}=E;S.setupLightsView(J),Ct===!0&&j.setGlobalState(w.clippingPlanes,J),q&&ce.viewport(ye.copy(q)),X.length>0&&Jr(X,F,J),ue.length>0&&Jr(ue,F,J),Te.length>0&&Jr(Te,F,J),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function sh(E,F,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Ce=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new vn(1,1,{generateMipmaps:!0,type:Ce?Gn:mn,minFilter:as,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ue=S.state.transmissionRenderTarget[q.id],Te=q.viewport||ye;ue.setSize(Te.z*w.transmissionResolutionScale,Te.w*w.transmissionResolutionScale);let de=w.getRenderTarget(),Me=w.getActiveCubeFace(),Pe=w.getActiveMipmapLevel();w.setRenderTarget(ue),w.getClearColor(Q),xe=w.getClearAlpha(),xe<1&&w.setClearColor(16777215,.5),w.clear(),wn&&be.render(J);let ke=w.toneMapping;w.toneMapping=ti;let it=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),Ct===!0&&j.setGlobalState(w.clippingPlanes,q),Jr(E,J,q),He.updateMultisampleRenderTarget(ue),He.updateRenderTargetMipmap(ue),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let je=0,Rt=F.length;je<Rt;je++){let xt=F[je],{object:_t,geometry:nn,material:Ae,group:cn}=xt;if(Ae.side===en&&_t.layers.test(q.layers)){let lt=Ae.side;Ae.side=Qt,Ae.needsUpdate=!0,rh(_t,J,q,nn,Ae,cn),Ae.side=lt,Ae.needsUpdate=!0,Ce=!0}}Ce===!0&&(He.updateMultisampleRenderTarget(ue),He.updateRenderTargetMipmap(ue))}w.setRenderTarget(de,Me,Pe),w.setClearColor(Q,xe),it!==void 0&&(q.viewport=it),w.toneMapping=ke}function Jr(E,F,J){let q=F.isScene===!0?F.overrideMaterial:null;for(let X=0,ue=E.length;X<ue;X++){let Te=E[X],{object:de,geometry:Me,group:Pe}=Te,ke=Te.material;ke.allowOverride===!0&&q!==null&&(ke=q),de.layers.test(J.layers)&&rh(de,F,J,Me,ke,Pe)}}function rh(E,F,J,q,X,ue){L!==null&&X.isNodeMaterial&&L.setObject(E,X),E.onBeforeRender(w,F,J,q,X,ue),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(w,F,J,q,E,ue),X.transparent===!0&&X.side===en&&X.forceSinglePass===!1?(X.side=Qt,X.needsUpdate=!0,w.renderBufferDirect(J,F,q,X,E,ue),X.side=Oi,X.needsUpdate=!0,w.renderBufferDirect(J,F,q,X,E,ue),X.side=en):w.renderBufferDirect(J,F,q,X,E,ue),E.onAfterRender(w,F,J,q,X,ue)}function ah(E){let F=0;for(let J of E)J.texture!==null&&F++;return F}function js(E,F,J){F.isScene!==!0&&(F=gn);let q=Ne.get(E),X=S.state.lights,ue=S.state.shadowsArray,Te=X.state.version,de=ee.getParameters(E,X.state,ue,F,J,S.state.lightProbeGridArray),Me=ee.getProgramCacheKey(de),Pe=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,q.fog=F.fog;let ke=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=I.get(E.envMap||q.environment,ke),q.envMapRotation=q.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Pe===void 0&&(E.addEventListener("dispose",Ze),Pe=new Map,q.programs=Pe,q.programVariants=new Map);let it=Pe.get(Me);if(it!==void 0){if(q.currentProgram===it&&q.lightsStateVersion===Te)return lh(E,de),it}else de.uniforms=ee.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,J,de),E.onBeforeCompile(de,w),it=ee.acquireProgram(de,Me),Pe.set(Me,it),q.uniforms=de.uniforms;let Ce=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ce.clippingPlanes=j.uniform),lh(E,de),q.needsLights=ef(E),q.lightsStateVersion=Te,q.needsLights&&(Ce.ambientLightColor.value=X.state.ambient,Ce.sunLights.value=X.state.sun,Ce.sunLightShadows.value=X.state.sunShadow,Ce.directionalLights.value=X.state.directional,Ce.directionalLightShadows.value=X.state.directionalShadow,Ce.spotLights.value=X.state.spot,Ce.spotLightShadows.value=X.state.spotShadow,Ce.rectAreaLights.value=X.state.rectArea,Ce.ltc_1.value=X.state.rectAreaLTC1,Ce.ltc_2.value=X.state.rectAreaLTC2,Ce.pointLights.value=X.state.point,Ce.pointLightShadows.value=X.state.pointShadow,Ce.hemisphereLights.value=X.state.hemi,Ce.sunShadowMatrix.value=X.state.sunShadowMatrix,Ce.sunShadowCascade.value=X.state.sunShadowCascade,Ce.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ce.spotLightMatrix.value=X.state.spotLightMatrix,Ce.spotLightMap.value=X.state.spotLightMap,Ce.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=ah(S.state.lightProbeGridArray),q.currentProgram=it,q.uniformsList=null,it}function Kd(E,F,J,q,X){let ue=Ne.get(E),Te=ue.currentProgram.id+","+q+","+X,de=ue.programVariants.get(Te);return de===void 0?(de=js(E,F,J),ue.programVariants.set(Te,de)):(ue.currentProgram=de,ue.uniformsList=null,ue.outputColorSpace=q,ue.toneMapping=X),de}function oh(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Vs.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function lh(E,F){let J=Ne.get(E);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function jd(E,F,J,q,X){F.isScene!==!0&&(F=gn),He.resetTextureUnits();let ue=F.fog,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?F.environment:null,de=Y===null?w.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:st.workingColorSpace,Me=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Pe=I.get(q.envMap||Te,Me),ke=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,it=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ce=!!J.morphAttributes.position,je=!!J.morphAttributes.normal,Rt=!!J.morphAttributes.color,xt=ti;q.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(xt=w.toneMapping);let _t=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,nn=_t!==void 0?_t.length:0,Ae=Ne.get(q),cn=S.state.lights;if(Ct===!0&&(bn===!0||E!==te)){let yt=E===te&&q.id===$;j.setState(q,E,yt)}let lt=!1,Ji=!1;q.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==cn.state.version||X.isBatchedMesh&&Ae.batching===!1||!X.isBatchedMesh&&Ae.batching===!0||X.isBatchedMesh&&Ae.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ae.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ae.instancing===!1||!X.isInstancedMesh&&Ae.instancing===!0||X.isSkinnedMesh&&Ae.skinning===!1||!X.isSkinnedMesh&&Ae.skinning===!0||X.isInstancedMesh&&Ae.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ae.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ae.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ae.instancingMorph===!1&&X.morphTexture!==null||Ae.envMap!==Pe||q.fog===!0&&Ae.fog!==ue||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==j.numPlanes||Ae.numIntersection!==j.numIntersection)||Ae.vertexAlphas!==ke||Ae.vertexTangents!==it||Ae.morphTargets!==Ce||Ae.morphNormals!==je||Ae.morphColors!==Rt||Ae.morphTargetsCount!==nn||Ae.numLightProbeGrids!==ah(S.state.lightProbeGridArray)?lt=!0:(Ae.outputColorSpace!==de||Ae.toneMapping!==xt)&&(Ji=!0):(lt=!0,Ae.__version=q.version);let sn=Ae.currentProgram;(lt===!0||Ji===!0)&&(sn=Ji===!0?Kd(q,F,X,de,xt):js(q,F,X),L&&q.isNodeMaterial&&L.onUpdateProgram(q,sn,Ae));let Zr=!1,Ei=!1,Zi=!1,at=sn.getUniforms(),qt=Ae.uniforms;if(ce.useProgram(sn.program)&&(Zr=!0,Ei=!0,Zi=!0),q.id!==$&&($=q.id,Ei=!0),Zr||te!==E){ce.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),at.setValue(z,"projectionMatrix",E.projectionMatrix),at.setValue(z,"viewMatrix",E.matrixWorldInverse);let Ot=at.map.cameraPosition;Ot!==void 0&&Ot.setValue(z,In.setFromMatrixPosition(E.matrixWorld)),Tt.logarithmicDepthBuffer&&at.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&at.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),te!==E&&(te=E,Ei=!0,Zi=!0)}if(Ae.needsLights&&(cn.state.sunShadowMap.length>0&&at.setValue(z,"sunShadowMap",cn.state.sunShadowMap,He),cn.state.directionalShadowMap.length>0&&at.setValue(z,"directionalShadowMap",cn.state.directionalShadowMap,He),cn.state.spotShadowMap.length>0&&at.setValue(z,"spotShadowMap",cn.state.spotShadowMap,He),cn.state.pointShadowMap.length>0&&at.setValue(z,"pointShadowMap",cn.state.pointShadowMap,He)),X.isSkinnedMesh){at.setOptional(z,X,"bindMatrix"),at.setOptional(z,X,"bindMatrixInverse");let yt=X.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),at.setValue(z,"boneTexture",yt.boneTexture,He))}X.isBatchedMesh&&(at.setOptional(z,X,"batchingTexture"),at.setValue(z,"batchingTexture",X._matricesTexture,He),at.setOptional(z,X,"batchingIdTexture"),at.setValue(z,"batchingIdTexture",X._indirectTexture,He),at.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&at.setValue(z,"batchingColorTexture",X._colorsTexture,He));let Dn=J.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&D.update(X,J,sn),(Ei||Ae.receiveShadow!==X.receiveShadow)&&(Ae.receiveShadow=X.receiveShadow,at.setValue(z,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&F.environment!==null&&(qt.envMapIntensity.value=F.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=P_()),Ei){if(at.setValue(z,"toneMappingExposure",w.toneMappingExposure),Ae.needsLights&&Qd(qt,Zi),ue&&q.fog===!0&&oe.refreshFogUniforms(qt,ue),oe.refreshMaterialUniforms(qt,q,ve,Ie,S.state.transmissionRenderTarget[E.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let yt=C,Ot=0;for(let Wn of S.state.lightProbeGridArray)Wn.texture!==null&&(yt.textures[Ot]=Wn.texture,yt.min[Ot]=Wn.boundingBox.min,yt.max[Ot]=Wn.boundingBox.max,yt.resolution[Ot]=Wn.resolution,yt.intensity[Ot]=Wn.intensity,Ot++);for(let Wn in yt)yt[Wn].length=Ot;qt.probesSH.value=yt.textures,qt.probesMin.value=yt.min,qt.probesMax.value=yt.max,qt.probesResolution.value=yt.resolution,qt.probesIntensity.value=yt.intensity}Vs.upload(z,oh(Ae),qt,He)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Vs.upload(z,oh(Ae),qt,He),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&at.setValue(z,"center",X.center),at.setValue(z,"modelViewMatrix",X.modelViewMatrix),at.setValue(z,"normalMatrix",X.normalMatrix),at.setValue(z,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let yt=q.uniformsGroups;for(let Ot=0,Wn=yt.length;Ot<Wn;Ot++){let hh=yt[Ot];me.update(hh,sn),me.bind(hh,sn)}}return sn}function Qd(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function ef(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(E,F,J){let q=Ne.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ne.get(E.texture).__webglTexture=F,Ne.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let J=Ne.get(E);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,J=0){Y=E,G=F,U=J;let q=null,X=!1,ue=!1;if(E){let de=Ne.get(E);if(de.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(z.FRAMEBUFFER,de.__webglFramebuffer),ye.copy(E.viewport),Se.copy(E.scissor),Ge=E.scissorTest,ce.viewport(ye),ce.scissor(Se),ce.setScissorTest(Ge),$=-1;return}else if(de.__webglFramebuffer===void 0)He.setupRenderTarget(E);else if(de.__hasExternalTextures)He.rebindTextures(E,Ne.get(E.texture).__webglTexture,Ne.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ke=E.depthTexture;if(de.__boundDepthTexture!==ke){if(ke!==null&&Ne.has(ke)&&(E.width!==ke.image.width||E.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(E)}}let Me=E.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ue=!0);let Pe=Ne.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pe[F])?q=Pe[F][J]:q=Pe[F],X=!0):E.samples>0&&He.useMultisampledRTT(E)===!1?q=Ne.get(E).__webglMultisampledFramebuffer:Array.isArray(Pe)?q=Pe[J]:q=Pe,ye.copy(E.viewport),Se.copy(E.scissor),Ge=E.scissorTest}else ye.copy(De).multiplyScalar(ve).round(),Se.copy(gt).multiplyScalar(ve).round(),Ge=St;if(J!==0&&(q=P),ce.bindFramebuffer(z.FRAMEBUFFER,q)&&ce.drawBuffers(E,q),ce.viewport(ye),ce.scissor(Se),ce.setScissorTest(Ge),X){let de=Ne.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,de.__webglTexture,J)}else if(ue){let de=F;for(let Me=0;Me<E.textures.length;Me++){let Pe=Ne.get(E.textures[Me]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Me,Pe.__webglTexture,J,de)}}else if(E!==null&&J!==0){let de=Ne.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,de.__webglTexture,J)}$=-1};function ch(E){let F=Ne.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Tt.textureFormatReadable(E.format),F.__typeReadable=Tt.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,J,q,X,ue,Te,de=0){if(!(E&&E.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me){let Pe=ce.getBoundFramebuffer(z.READ_FRAMEBUFFER);ce.bindFramebuffer(z.READ_FRAMEBUFFER,Me);try{let ke=E.textures[de],it=ke.format,Ce=ke.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+de);let je=ch(ke);if(je.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-q&&J>=0&&J<=E.height-X&&z.readPixels(F,J,q,X,ae.convert(it),ae.convert(Ce),ue)}finally{ce.bindFramebuffer(z.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,F,J,q,X,ue,Te,de=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me)if(F>=0&&F<=E.width-q&&J>=0&&J<=E.height-X){let Pe=ce.getBoundFramebuffer(z.READ_FRAMEBUFFER);ce.bindFramebuffer(z.READ_FRAMEBUFFER,Me);let ke=E.textures[de],it=ke.format,Ce=ke.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+de);let je=ch(ke);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Rt),z.bufferData(z.PIXEL_PACK_BUFFER,ue.byteLength,z.STREAM_READ),z.readPixels(F,J,q,X,ae.convert(it),ae.convert(Ce),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(z.READ_FRAMEBUFFER,Pe);let xt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Su(z,xt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Rt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ue),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Rt),z.deleteSync(xt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,J=0){let q=Math.pow(2,-J),X=Math.floor(E.image.width*q),ue=Math.floor(E.image.height*q),Te=F!==null?F.x:0,de=F!==null?F.y:0;He.setTexture2D(E,0),ce.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Te,de,X,ue),ce.unbindTexture()},this.copyTextureToTexture=function(E,F,J=null,q=null,X=0,ue=0){let Te,de,Me,Pe,ke,it,Ce,je,Rt,xt=E.isCompressedTexture?E.mipmaps[ue]:E.image;if(J!==null)Te=J.max.x-J.min.x,de=J.max.y-J.min.y,Me=J.isBox3?J.max.z-J.min.z:1,Pe=J.min.x,ke=J.min.y,it=J.isBox3?J.min.z:0;else{let at=Math.pow(2,-X);Te=Math.floor(E.width*at),de=Math.floor(E.height*at),E.isDataArrayTexture?Me=xt.depth:E.isData3DTexture?Me=Math.floor(xt.depth*at):Me=1,Pe=0,ke=0,it=0}q!==null?(Ce=q.x,je=q.y,Rt=q.z):(Ce=0,je=0,Rt=0);let _t=ae.convert(F.format),nn=ae.convert(F.type),Ae;F.isData3DTexture?(He.setTexture3D(F,0),Ae=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(He.setTexture2DArray(F,0),Ae=z.TEXTURE_2D_ARRAY):(He.setTexture2D(F,0),Ae=z.TEXTURE_2D),ce.activeTexture(z.TEXTURE0),ce.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),ce.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ce.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let cn=ce.getParameter(z.UNPACK_ROW_LENGTH),lt=ce.getParameter(z.UNPACK_IMAGE_HEIGHT),Ji=ce.getParameter(z.UNPACK_SKIP_PIXELS),sn=ce.getParameter(z.UNPACK_SKIP_ROWS),Zr=ce.getParameter(z.UNPACK_SKIP_IMAGES);ce.pixelStorei(z.UNPACK_ROW_LENGTH,xt.width),ce.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xt.height),ce.pixelStorei(z.UNPACK_SKIP_PIXELS,Pe),ce.pixelStorei(z.UNPACK_SKIP_ROWS,ke),ce.pixelStorei(z.UNPACK_SKIP_IMAGES,it);let Ei=E.isDataArrayTexture||E.isData3DTexture,Zi=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let at=Ne.get(E),qt=Ne.get(F),Dn=Ne.get(at.__renderTarget),yt=Ne.get(qt.__renderTarget);ce.bindFramebuffer(z.READ_FRAMEBUFFER,Dn.__webglFramebuffer),ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Ot=0;Ot<Me;Ot++)Ei&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ne.get(E).__webglTexture,X,it+Ot),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ne.get(F).__webglTexture,ue,Rt+Ot)),z.blitFramebuffer(Pe,ke,Pe+Te,ke+de,Ce,je,Ce+Te,je+de,z.DEPTH_BUFFER_BIT,z.NEAREST);ce.bindFramebuffer(z.READ_FRAMEBUFFER,null),ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Ne.has(E)){let at=Ne.get(E),qt=Ne.get(F);ce.bindFramebuffer(z.READ_FRAMEBUFFER,N),ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,B);for(let Dn=0;Dn<Me;Dn++)Ei?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,at.__webglTexture,X,it+Dn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,at.__webglTexture,X),Zi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qt.__webglTexture,ue,Rt+Dn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,qt.__webglTexture,ue),X!==0?z.blitFramebuffer(Pe,ke,Pe+Te,ke+de,Ce,je,Ce+Te,je+de,z.COLOR_BUFFER_BIT,z.NEAREST):Zi?z.copyTexSubImage3D(Ae,ue,Ce,je,Rt+Dn,Pe,ke,Te,de):z.copyTexSubImage2D(Ae,ue,Ce,je,Pe,ke,Te,de);ce.bindFramebuffer(z.READ_FRAMEBUFFER,null),ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Zi?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Ae,ue,Ce,je,Rt,Te,de,Me,_t,nn,xt.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Ae,ue,Ce,je,Rt,xt.width,xt.height,Me,_t,xt.data):z.texSubImage3D(Ae,ue,Ce,je,Rt,Te,de,Me,_t,nn,xt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ue,Ce,je,Te,de,_t,nn,xt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ue,Ce,je,xt.width,xt.height,_t,xt.data):z.texSubImage2D(z.TEXTURE_2D,ue,Ce,je,Te,de,_t,nn,xt);ce.pixelStorei(z.UNPACK_ROW_LENGTH,cn),ce.pixelStorei(z.UNPACK_IMAGE_HEIGHT,lt),ce.pixelStorei(z.UNPACK_SKIP_PIXELS,Ji),ce.pixelStorei(z.UNPACK_SKIP_ROWS,sn),ce.pixelStorei(z.UNPACK_SKIP_IMAGES,Zr),ue===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Ae),ce.unbindTexture()},this.initRenderTarget=function(E){Ne.get(E).__webglFramebuffer===void 0&&He.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?He.setTextureCube(E,0):E.isData3DTexture?He.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?He.setTexture2DArray(E,0):He.setTexture2D(E,0),ce.unbindTexture()},this.resetState=function(){G=0,U=0,Y=null,ce.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Xs=function(n,e){let s=n,r=Wr[e],a=null,o=0,l=null,c=[],h={},u=function(f,x){o=s*4+17,a=(function(b){let w=new Array(b);for(let M=0;M<b;M+=1){w[M]=new Array(b);for(let L=0;L<b;L+=1)w[M][L]=null}return w})(o),d(0,0),d(o-7,0),d(0,o-7),y(),m(),p(f,x),s>=7&&g(f),l==null&&(l=C(s,r,c)),v(l,x)},d=function(f,x){for(let b=-1;b<=7;b+=1)if(!(f+b<=-1||o<=f+b))for(let w=-1;w<=7;w+=1)x+w<=-1||o<=x+w||(0<=b&&b<=6&&(w==0||w==6)||0<=w&&w<=6&&(b==0||b==6)||2<=b&&b<=4&&2<=w&&w<=4?a[f+b][x+w]=!0:a[f+b][x+w]=!1)},_=function(){let f=0,x=0;for(let b=0;b<8;b+=1){u(!0,b);let w=Gi.getLostPoint(h);(b==0||f>w)&&(f=w,x=b)}return x},m=function(){for(let f=8;f<o-8;f+=1)a[f][6]==null&&(a[f][6]=f%2==0);for(let f=8;f<o-8;f+=1)a[6][f]==null&&(a[6][f]=f%2==0)},y=function(){let f=Gi.getPatternPosition(s);for(let x=0;x<f.length;x+=1)for(let b=0;b<f.length;b+=1){let w=f[x],M=f[b];if(a[w][M]==null)for(let L=-2;L<=2;L+=1)for(let P=-2;P<=2;P+=1)L==-2||L==2||P==-2||P==2||L==0&&P==0?a[w+L][M+P]=!0:a[w+L][M+P]=!1}},g=function(f){let x=Gi.getBCHTypeNumber(s);for(let b=0;b<18;b+=1){let w=!f&&(x>>b&1)==1;a[Math.floor(b/3)][b%3+o-8-3]=w}for(let b=0;b<18;b+=1){let w=!f&&(x>>b&1)==1;a[b%3+o-8-3][Math.floor(b/3)]=w}},p=function(f,x){let b=r<<3|x,w=Gi.getBCHTypeInfo(b);for(let M=0;M<15;M+=1){let L=!f&&(w>>M&1)==1;M<6?a[M][8]=L:M<8?a[M+1][8]=L:a[o-15+M][8]=L}for(let M=0;M<15;M+=1){let L=!f&&(w>>M&1)==1;M<8?a[8][o-M-1]=L:M<9?a[8][15-M-1+1]=L:a[8][15-M-1]=L}a[o-8][8]=!f},v=function(f,x){let b=-1,w=o-1,M=7,L=0,P=Gi.getMaskFunction(x);for(let N=o-1;N>0;N-=2)for(N==6&&(N-=1);;){for(let B=0;B<2;B+=1)if(a[w][N-B]==null){let G=!1;L<f.length&&(G=(f[L]>>>M&1)==1),P(w,N-B)&&(G=!G),a[w][N-B]=G,M-=1,M==-1&&(L+=1,M=7)}if(w+=b,w<0||o<=w){w-=b,b=-b;break}}},A=function(f,x){let b=0,w=0,M=0,L=new Array(x.length),P=new Array(x.length);for(let U=0;U<x.length;U+=1){let Y=x[U].dataCount,$=x[U].totalCount-Y;w=Math.max(w,Y),M=Math.max(M,$),L[U]=new Array(Y);for(let Ge=0;Ge<L[U].length;Ge+=1)L[U][Ge]=255&f.getBuffer()[Ge+b];b+=Y;let te=Gi.getErrorCorrectPolynomial($),Se=qr(L[U],te.getLength()-1).mod(te);P[U]=new Array(te.getLength()-1);for(let Ge=0;Ge<P[U].length;Ge+=1){let Q=Ge+Se.getLength()-P[U].length;P[U][Ge]=Q>=0?Se.getAt(Q):0}}let N=0;for(let U=0;U<x.length;U+=1)N+=x[U].totalCount;let B=new Array(N),G=0;for(let U=0;U<w;U+=1)for(let Y=0;Y<x.length;Y+=1)U<L[Y].length&&(B[G]=L[Y][U],G+=1);for(let U=0;U<M;U+=1)for(let Y=0;Y<x.length;Y+=1)U<P[Y].length&&(B[G]=P[Y][U],G+=1);return B},C=function(f,x,b){let w=ad.getRSBlocks(f,x),M=od();for(let P=0;P<b.length;P+=1){let N=b[P];M.put(N.getMode(),4),M.put(N.getLength(),Gi.getLengthInBits(N.getMode(),f)),N.write(M)}let L=0;for(let P=0;P<w.length;P+=1)L+=w[P].dataCount;if(M.getLengthInBits()>L*8)throw"code length overflow. ("+M.getLengthInBits()+">"+L*8+")";for(M.getLengthInBits()+4<=L*8&&M.put(0,4);M.getLengthInBits()%8!=0;)M.putBit(!1);for(;!(M.getLengthInBits()>=L*8||(M.put(236,8),M.getLengthInBits()>=L*8));)M.put(17,8);return A(M,w)};h.addData=function(f,x){x=x||"Byte";let b=null;switch(x){case"Numeric":b=I_(f);break;case"Alphanumeric":b=L_(f);break;case"Byte":b=D_(f);break;case"Kanji":b=N_(f);break;default:throw"mode:"+x}c.push(b),l=null},h.isDark=function(f,x){if(f<0||o<=f||x<0||o<=x)throw f+","+x;return a[f][x]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let f=1;for(;f<40;f++){let x=ad.getRSBlocks(f,r),b=od();for(let M=0;M<c.length;M++){let L=c[M];b.put(L.getMode(),4),b.put(L.getLength(),Gi.getLengthInBits(L.getMode(),f)),L.write(b)}let w=0;for(let M=0;M<x.length;M++)w+=x[M].dataCount;if(b.getLengthInBits()<=w*8)break}s=f}u(!1,_())},h.createTableTag=function(f,x){f=f||2,x=typeof x>"u"?f*4:x;let b="";b+='<table style="',b+=" border-width: 0px; border-style: none;",b+=" border-collapse: collapse;",b+=" padding: 0px; margin: "+x+"px;",b+='">',b+="<tbody>";for(let w=0;w<h.getModuleCount();w+=1){b+="<tr>";for(let M=0;M<h.getModuleCount();M+=1)b+='<td style="',b+=" border-width: 0px; border-style: none;",b+=" border-collapse: collapse;",b+=" padding: 0px; margin: 0px;",b+=" width: "+f+"px;",b+=" height: "+f+"px;",b+=" background-color: ",b+=h.isDark(w,M)?"#000000":"#ffffff",b+=";",b+='"/>';b+="</tr>"}return b+="</tbody>",b+="</table>",b},h.createSvgTag=function(f,x,b,w){let M={};typeof arguments[0]=="object"&&(M=arguments[0],f=M.cellSize,x=M.margin,b=M.alt,w=M.title),f=f||2,x=typeof x>"u"?f*4:x,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-description":null,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-title":null;let L=h.getModuleCount()*f+x*2,P,N,B,G,U="",Y;for(Y="l"+f+",0 0,"+f+" -"+f+",0 0,-"+f+"z ",U+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',U+=M.scalable?"":' width="'+L+'px" height="'+L+'px"',U+=' viewBox="0 0 '+L+" "+L+'" ',U+=' preserveAspectRatio="xMinYMin meet"',U+=w.text||b.text?' role="img" aria-labelledby="'+R([w.id,b.id].join(" ").trim())+'"':"",U+=">",U+=w.text?'<title id="'+R(w.id)+'">'+R(w.text)+"</title>":"",U+=b.text?'<description id="'+R(b.id)+'">'+R(b.text)+"</description>":"",U+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',U+='<path d="',B=0;B<h.getModuleCount();B+=1)for(G=B*f+x,P=0;P<h.getModuleCount();P+=1)h.isDark(B,P)&&(N=P*f+x,U+="M"+N+","+G+Y);return U+='" stroke="transparent" fill="black"/>',U+="</svg>",U},h.createDataURL=function(f,x){f=f||2,x=typeof x>"u"?f*4:x;let b=h.getModuleCount()*f+x*2,w=x,M=b-x;return B_(b,b,function(L,P){if(w<=L&&L<M&&w<=P&&P<M){let N=Math.floor((L-w)/f),B=Math.floor((P-w)/f);return h.isDark(B,N)?0:1}else return 1})},h.createImgTag=function(f,x,b){f=f||2,x=typeof x>"u"?f*4:x;let w=h.getModuleCount()*f+x*2,M="";return M+="<img",M+=' src="',M+=h.createDataURL(f,x),M+='"',M+=' width="',M+=w,M+='"',M+=' height="',M+=w,M+='"',b&&(M+=' alt="',M+=R(b),M+='"'),M+="/>",M};let R=function(f){let x="";for(let b=0;b<f.length;b+=1){let w=f.charAt(b);switch(w){case"<":x+="&lt;";break;case">":x+="&gt;";break;case"&":x+="&amp;";break;case'"':x+="&quot;";break;default:x+=w;break}}return x},S=function(f){f=typeof f>"u"?2:f;let b=h.getModuleCount()*1+f*2,w=f,M=b-f,L,P,N,B,G,U={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Y={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},$="";for(L=0;L<b;L+=2){for(N=Math.floor((L-w)/1),B=Math.floor((L+1-w)/1),P=0;P<b;P+=1)G="\u2588",w<=P&&P<M&&w<=L&&L<M&&h.isDark(N,Math.floor((P-w)/1))&&(G=" "),w<=P&&P<M&&w<=L+1&&L+1<M&&h.isDark(B,Math.floor((P-w)/1))?G+=" ":G+="\u2588",$+=f<1&&L+1>=M?Y[G]:U[G];$+=`
`}return b%2&&f>0?$.substring(0,$.length-b-1)+Array(b+1).join("\u2580"):$.substring(0,$.length-1)};return h.createASCII=function(f,x){if(f=f||1,f<2)return S(x);f-=1,x=typeof x>"u"?f*2:x;let b=h.getModuleCount()*f+x*2,w=x,M=b-x,L,P,N,B,G=Array(f+1).join("\u2588\u2588"),U=Array(f+1).join("  "),Y="",$="";for(L=0;L<b;L+=1){for(N=Math.floor((L-w)/f),$="",P=0;P<b;P+=1)B=1,w<=P&&P<M&&w<=L&&L<M&&h.isDark(N,Math.floor((P-w)/f))&&(B=0),$+=B?G:U;for(N=0;N<f;N+=1)Y+=$+`
`}return Y.substring(0,Y.length-1)},h.renderTo2dContext=function(f,x){x=x||2;let b=h.getModuleCount();for(let w=0;w<b;w++)for(let M=0;M<b;M++)f.fillStyle=h.isDark(w,M)?"black":"white",f.fillRect(M*x,w*x,x,x)},h};Xs.stringToBytes=function(n){let e=[];for(let t=0;t<n.length;t+=1){let i=n.charCodeAt(t);e.push(i&255)}return e};Xs.createStringToBytes=function(n,e){let t=(function(){let s=F_(n),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),d=String.fromCharCode(l<<8|c),_=h<<8|u;o[d]=_,a+=1}if(a!=e)throw a+" != "+e;return o})(),i=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=t[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var ln={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Wr={L:1,M:0,Q:3,H:2},ki={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Gi=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,t=7973,i=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return(a<<10|o)^i},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return a<<12|o},s.getPatternPosition=function(a){return n[a-1]},s.getMaskFunction=function(a){switch(a){case ki.PATTERN000:return function(o,l){return(o+l)%2==0};case ki.PATTERN001:return function(o,l){return o%2==0};case ki.PATTERN010:return function(o,l){return l%3==0};case ki.PATTERN011:return function(o,l){return(o+l)%3==0};case ki.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case ki.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case ki.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case ki.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=qr([1],0);for(let l=0;l<a;l+=1)o=o.multiply(qr([1,Vi.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case ln.MODE_NUMBER:return 10;case ln.MODE_ALPHA_NUM:return 9;case ln.MODE_8BIT_BYTE:return 8;case ln.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case ln.MODE_NUMBER:return 12;case ln.MODE_ALPHA_NUM:return 11;case ln.MODE_8BIT_BYTE:return 16;case ln.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case ln.MODE_NUMBER:return 14;case ln.MODE_ALPHA_NUM:return 13;case ln.MODE_8BIT_BYTE:return 16;case ln.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let u=0;u<o;u+=1)for(let d=0;d<o;d+=1){let _=0,m=a.isDark(u,d);for(let y=-1;y<=1;y+=1)if(!(u+y<0||o<=u+y))for(let g=-1;g<=1;g+=1)d+g<0||o<=d+g||y==0&&g==0||m==a.isDark(u+y,d+g)&&(_+=1);_>5&&(l+=3+_-5)}for(let u=0;u<o-1;u+=1)for(let d=0;d<o-1;d+=1){let _=0;a.isDark(u,d)&&(_+=1),a.isDark(u+1,d)&&(_+=1),a.isDark(u,d+1)&&(_+=1),a.isDark(u+1,d+1)&&(_+=1),(_==0||_==4)&&(l+=3)}for(let u=0;u<o;u+=1)for(let d=0;d<o-6;d+=1)a.isDark(u,d)&&!a.isDark(u,d+1)&&a.isDark(u,d+2)&&a.isDark(u,d+3)&&a.isDark(u,d+4)&&!a.isDark(u,d+5)&&a.isDark(u,d+6)&&(l+=40);for(let u=0;u<o;u+=1)for(let d=0;d<o-6;d+=1)a.isDark(d,u)&&!a.isDark(d+1,u)&&a.isDark(d+2,u)&&a.isDark(d+3,u)&&a.isDark(d+4,u)&&!a.isDark(d+5,u)&&a.isDark(d+6,u)&&(l+=40);let c=0;for(let u=0;u<o;u+=1)for(let d=0;d<o;d+=1)a.isDark(d,u)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),Vi=(function(){let n=new Array(256),e=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)e[n[i]]=i;let t={};return t.glog=function(i){if(i<1)throw"glog("+i+")";return e[i]},t.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},t})(),qr=function(n,e){if(typeof n.length>"u")throw n.length+"/"+e;let t=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+e);for(let a=0;a<n.length-s;a+=1)r[a]=n[a+s];return r})(),i={};return i.getAt=function(s){return t[s]},i.getLength=function(){return t.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let a=0;a<i.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=Vi.gexp(Vi.glog(i.getAt(a))+Vi.glog(s.getAt(o)));return qr(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=Vi.glog(i.getAt(0))-Vi.glog(s.getAt(0)),a=new Array(i.getLength());for(let o=0;o<i.getLength();o+=1)a[o]=i.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=Vi.gexp(Vi.glog(s.getAt(o))+r);return qr(a,0).mod(s)},i},ad=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},t={},i=function(s,r){switch(r){case Wr.L:return n[(s-1)*4+0];case Wr.M:return n[(s-1)*4+1];case Wr.Q:return n[(s-1)*4+2];case Wr.H:return n[(s-1)*4+3];default:return}};return t.getRSBlocks=function(s,r){let a=i(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],u=a[c*3+1],d=a[c*3+2];for(let _=0;_<h;_+=1)l.push(e(u,d))}return l},t})(),od=function(){let n=[],e=0,t={};return t.getBuffer=function(){return n},t.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},t.put=function(i,s){for(let r=0;r<s;r+=1)t.putBit((i>>>s-r-1&1)==1)},t.getLengthInBits=function(){return e},t.putBit=function(i){let s=Math.floor(e/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>e%8),e+=1},t},I_=function(n){let e=ln.MODE_NUMBER,t=n,i={};i.getMode=function(){return e},i.getLength=function(a){return t.length},i.write=function(a){let o=t,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return i},L_=function(n){let e=ln.MODE_ALPHA_NUM,t=n,i={};i.getMode=function(){return e},i.getLength=function(r){return t.length},i.write=function(r){let a=t,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},D_=function(n){let e=ln.MODE_8BIT_BYTE,t=n,i=Xs.stringToBytes(n),s={};return s.getMode=function(){return e},s.getLength=function(r){return i.length},s.write=function(r){for(let a=0;a<i.length;a+=1)r.put(i[a],8)},s},N_=function(n){let e=ln.MODE_KANJI,t=n,i=Xs.stringToBytes;(function(a,o){let l=i(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return e},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},ld=function(){let n=[],e={};return e.writeByte=function(t){n.push(t&255)},e.writeShort=function(t){e.writeByte(t),e.writeByte(t>>>8)},e.writeBytes=function(t,i,s){i=i||0,s=s||t.length;for(let r=0;r<s;r+=1)e.writeByte(t[r+i])},e.writeString=function(t){for(let i=0;i<t.length;i+=1)e.writeByte(t.charCodeAt(i))},e.toByteArray=function(){return n},e.toString=function(){let t="";t+="[";for(let i=0;i<n.length;i+=1)i>0&&(t+=","),t+=n[i];return t+="]",t},e},U_=function(){let n=0,e=0,t=0,i="",s={},r=function(o){i+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(n=n<<8|o&255,e+=8,t+=1;e>=6;)r(n>>>e-6),e-=6},s.flush=function(){if(e>0&&(r(n<<6-e),n=0,e=0),t%3!=0){let o=3-t%3;for(let l=0;l<o;l+=1)i+="="}},s.toString=function(){return i},s},F_=function(n){let e=n,t=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(t>=e.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=e.charAt(t);if(t+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;i=i<<6|a(l.charCodeAt(0)),s+=6}let o=i>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},O_=function(n,e){let t=n,i=e,s=new Array(n*e),r={};r.setPixel=function(c,h,u){s[h*t+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(t),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(t),c.writeShort(i),c.writeByte(0);let h=2,u=o(h);c.writeByte(h);let d=0;for(;u.length-d>255;)c.writeByte(255),c.writeBytes(u,d,255),d+=255;c.writeByte(u.length-d),c.writeBytes(u,d,u.length-d),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,u=0,d=0,_={};return _.write=function(m,y){if(m>>>y)throw"length over";for(;u+y>=8;)h.writeByte(255&(m<<u|d)),y-=8-u,m>>>=8-u,d=0,u=0;d=m<<u|d,u=u+y},_.flush=function(){u>0&&h.writeByte(d)},_},o=function(c){let h=1<<c,u=(1<<c)+1,d=c+1,_=l();for(let v=0;v<h;v+=1)_.add(String.fromCharCode(v));_.add(String.fromCharCode(h)),_.add(String.fromCharCode(u));let m=ld(),y=a(m);y.write(h,d);let g=0,p=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let v=String.fromCharCode(s[g]);g+=1,_.contains(p+v)?p=p+v:(y.write(_.indexOf(p),d),_.size()<4095&&(_.size()==1<<d&&(d+=1),_.add(p+v)),p=v)}return y.write(_.indexOf(p),d),y.write(u,d),y.flush(),m.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(d){if(u.contains(d))throw"dup key:"+d;c[d]=h,h+=1},u.size=function(){return h},u.indexOf=function(d){return c[d]},u.contains=function(d){return typeof c[d]<"u"},u};return r},B_=function(n,e,t){let i=O_(n,e);for(let o=0;o<e;o+=1)for(let l=0;l<n;l+=1)i.setPixel(l,o,t(l,o));let s=ld();i.write(s);let r=U_(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},cd=Xs,zM=Xs.stringToBytes;var re={t:0,speed:1,paused:0,_s:new Set,tick(n){if(this.paused)return 0;n*=this.speed,this.t+=n;for(let e of[...this._s])this.t>=e.at&&(this._s.delete(e),e.ok(!1));return n},sleep(n,e=!0){return new Promise(t=>this._s.add({at:this.t+n,ok:t,skippable:e}))},skip(){let n=0;for(let e of[...this._s])e.skippable&&(this._s.delete(e),e.ok(!0),n++);return n}},Ee=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),$s=(n,e)=>Math.floor(Ee(n,e+1)),Qe=n=>n[Math.floor(Math.random()*n.length)],Ut=n=>{n=[...n];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n},Hi=(n,e,t)=>n<e?e:n>t?t:n,z_=(n,e,t)=>n+(e-n)*t,Pn=(n,e,t,i)=>z_(n,e,1-Math.exp(-t*i));var ri=n=>n.length<2?n.join(""):n.slice(0,-1).join(", ")+" et "+n[n.length-1],et=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);var Le={vert:"#0B5D4B",vertN:"#063B31",rose:"#FFB3C7",roseP:"#FFD9E3",beurre:"#FFE08A",creme:"#FFF6E3",tomate:"#FF4B2B",encre:"#06251F"},tn=[{n:"Tomate",c:"#FF4B2B",i:"#fff"},{n:"Bleu",c:"#2B5BFF",i:"#fff"},{n:"Jaune",c:"#FFC800",i:"#231a00"},{n:"Violet",c:"#8A3FFC",i:"#fff"},{n:"Turquoise",c:"#00B8B0",i:"#00221f"},{n:"Orange",c:"#FF8A00",i:"#241200"},{n:"Fuchsia",c:"#F0349A",i:"#fff"},{n:"Pomme",c:"#7ED348",i:"#122600"},{n:"Ciel",c:"#6CCBFF",i:"#032437"},{n:"Choco",c:"#8C4B2A",i:"#fff"},{n:"Craie",c:"#F3EBDA",i:"#2a2415"},{n:"Encre",c:"#30303C",i:"#fff"}];var pt={};function hd(){return pt.body||(pt.body=new fn(.34,.34,6,16),pt.arm=new fn(.085,.34,4,8),pt.arm.translate(0,-.2,0),pt.leg=new fn(.1,.2,4,8),pt.leg.translate(0,-.16,0),pt.shoe=new Et(.14,12,8),pt.shoe.scale(1,.65,1.35),pt.shoe.translate(0,-.33,.05),pt.hand=new Et(.115,10,8),pt.hand.translate(0,-.44,0),pt.head=new zt(.54,.54,.2,40,1),pt.head.rotateX(Math.PI/2),pt.rim=new Di(.54,.06,10,40),pt.face=new Qn(.5,40),pt.cone=new ns(.24,.5,20),pt.cone.translate(0,.25,0),pt.pom=new Et(.09,10,8),pt.top=new zt(.24,.22,.38,20),pt.top.translate(0,.19,0),pt.brim=new zt(.38,.38,.04,24),pt.crown=new zt(.3,.25,.2,10,1,!0),pt.crown.translate(0,.1,0),pt.spike=new ns(.075,.2,6),pt.bow=new ns(.1,.17,8),pt.bow.rotateZ(Math.PI/2),pt.shadow=new Qn(.5,24),pt.shadow.rotateX(-Math.PI/2)),pt}var kc,Be=Math.sin,ai=Math.abs,Xr={idle(n,e){n.y=ai(Be(e*2.4))*.035,n.lz=.22+Be(e*2.4)*.06,n.rz=.22+Be(e*2.4+.6)*.06,n.tilt=Be(e*1.2)*.03,n.hz=Be(e*1.2+1)*.05},run(n,e){let t=e*13;n.lx=Be(t)*1.15,n.rx=-Be(t)*1.15,n.kl=-Be(t)*1.05,n.kr=Be(t)*1.05,n.y=ai(Be(t))*.11,n.lean=.22,n.lz=n.rz=.2,n.hz=Be(t)*.08},walk(n,e){let t=e*8;n.lx=Be(t)*.6,n.rx=-Be(t)*.6,n.kl=-Be(t)*.6,n.kr=Be(t)*.6,n.y=ai(Be(t))*.05,n.lz=n.rz=.15},freeze(n,e,t){n.lx=-1.3+t%1*.6,n.lz=.5+t*7%1,n.rx=.4,n.rz=.3+t*3%1*1.6,n.kl=-.5*(t*5%1),n.tilt=(t*11%1-.5)*.35,n.hz=(t*13%1-.5)*.3},cheer(n,e){let t=e*9;n.y=ai(Be(t*.5))*.38,n.lz=2.6+Be(t)*.3,n.rz=2.6-Be(t)*.3,n.sq=1+Be(t)*.05,n.hz=Be(t*.5)*.12,n.kl=n.kr=-ai(Be(t*.5))*.4},dance(n,e,t){let i=e*6.6+t*6;n.y=ai(Be(i))*.1,n.tilt=Be(i)*.16,n.lz=1.2+Be(i)*.9,n.rz=1.2-Be(i)*.9,n.lx=-.5,n.rx=-.5,n.hz=-Be(i)*.22,n.kl=Be(i)*.25,n.kr=-Be(i)*.25},sad(n,e){n.lean=.22,n.head=.42,n.lx=n.rx=.12,n.lz=n.rz=.06,n.y=-.03+Be(e*1.6)*.012},hand(n,e){Xr.idle(n,e),n.rz=2.85+Be(e*5)*.1},think(n,e,t){n.y=ai(Be(e*1.6+t))*.02,n.rx=-2.1,n.rz=-.35,n.lx=-.7,n.lz=-.3,n.hz=.14+Be(e*.9+t*5)*.08,n.tilt=-.03},write(n,e,t){n.lean=.12,n.head=.3,n.rx=-1.25+Be(e*17+t)*.13,n.rz=-.2+Be(e*11+t)*.12,n.lx=-1.1,n.lz=-.3},scared(n,e){n.lz=2.3+Be(e*31)*.13,n.rz=2.3+Be(e*29)*.13,n.lx=n.rx=-.4,n.tilt=Be(e*37)*.035,n.y=ai(Be(e*23))*.03,n.hz=Be(e*33)*.06},fall(n,e){let t=e*15;n.lz=1.9+Be(t)*.7,n.rz=1.9-Be(t)*.7,n.kl=Be(t)*.8,n.kr=-Be(t)*.8,n.lean=.3},point(n,e){Xr.idle(n,e),n.rx=-1.5,n.rz=.1,n.lz=.8,n.lx=.3},swear(n,e){Xr.idle(n,e),n.rz=2.3,n.rx=-.35,n.lx=-1.1,n.lz=-.65},laugh(n,e){let t=e*14;n.y=ai(Be(t))*.05,n.lean=-.14+Be(t)*.05,n.head=-.2+Be(t)*.08,n.lx=n.rx=-.8,n.lz=n.rz=-.35},hold(n,e){n.lx=n.rx=-1.45,n.lz=n.rz=-.12,n.y=ai(Be(e*12))*.04},dash(n){n.lean=.85,n.lx=n.rx=1.2,n.lz=n.rz=.3,n.kl=.6,n.kr=-.2}},tl={lx:0,lz:.2,rx:0,rz:.2,kl:0,kr:0,y:0,lean:0,tilt:0,head:0,hz:0,sq:1},nl=class{constructor(e){let t=hd(),i=new qe(tn[e.color].c);this.p=e,this.seed=(e.color*.37+.13)%1,this.state="idle",this.speed=1,this.t=this.seed*5,this.cur={...tl},this.o={...tl},this.yaw=0,this.wantYaw=0,this.pos=new V,this.goal=null,this.vy=0,this.spin=0;let s=this.mat=new It({color:i}),r=this.dark=new It({color:i.clone().multiplyScalar(.62)}),a=new It({color:Le.creme});this.root=new ut,this.lift=new ut,this.root.add(this.lift),this.in=new ut,this.lift.add(this.in);let o=(u,d,_,m=0,y=0,g=0)=>{let p=new Xe(u,d);return p.position.set(m,y,g),p.castShadow=!0,_.add(p),p};this.body=o(t.body,s,this.in,0,.82),o(t.bow,a,this.in,-.08,1.12,.3).rotation.z=Math.PI,o(t.bow,a,this.in,.08,1.12,.3);let l=(u,d,_,m,y)=>{let g=new ut;return g.position.set(u,d,0),o(_,s,g),o(m,y,g),this.in.add(g),g};this.aL=l(-.36,1.06,t.arm,t.hand,a),this.aR=l(.36,1.06,t.arm,t.hand,a),this.lL=l(-.16,.42,t.leg,t.shoe,r),this.lR=l(.16,.42,t.leg,t.shoe,r),this.neck=new ut,this.neck.position.set(0,1.2,0),this.in.add(this.neck),this.hd=new ut,this.hd.position.set(0,.52,0),this.neck.add(this.hd),o(t.head,r,this.hd),o(t.rim,s,this.hd),this.tex=null,this.fm=new jt({color:"#fff"});let c=new Xe(t.face,this.fm),h=new Xe(t.face,this.fm);c.position.z=.108,h.position.z=-.108,h.rotation.y=Math.PI,this.hd.add(c,h),this.hat=new ut,this.hat.position.set(0,.5,0),this.hat.rotation.z=(this.seed-.5)*.5,this.hd.add(this.hat),this.setHat(e.color%2?"cone":"haut"),kc||(kc=new jt({color:"#000",transparent:!0,opacity:.2,depthWrite:!1})),this.blob=new Xe(t.shadow,kc),this.blob.position.y=.015,this.root.add(this.blob),e.av?this.setAvatar(e.av):this.setAvatar(null)}setHat(e){if(this.hatKind===e)return;this.hatKind=e;let t=hd();this.hat.clear();let i=(s,r,a=0,o=0,l=0)=>{let c=new Xe(s,new It({color:r,side:en}));return c.position.set(a,o,l),c.castShadow=!0,this.hat.add(c),c};if(e==="cone")i(t.cone,Le.beurre),i(t.pom,Le.tomate,0,.52);else if(e==="haut")i(t.brim,Le.encre),i(t.top,Le.encre),i(t.top,this.mat.color).scale.set(1.06,.3,1.06);else if(e==="couronne"){i(t.crown,"#FFC928");for(let s=0;s<6;s++){let r=s/6*Math.PI*2;i(t.spike,"#FFC928",Math.cos(r)*.28,.28,Math.sin(r)*.28)}}}setAvatar(e){let t=document.createElement("canvas");t.width=t.height=256;let i=t.getContext("2d"),s=()=>{let a=new vi(t);a.colorSpace=Bt,a.anisotropy=4,this.tex&&this.tex.dispose(),this.tex=a,this.fm.map=a,this.fm.needsUpdate=!0};if(i.fillStyle=Le.creme,i.fillRect(0,0,256,256),!e){i.fillStyle=Le.encre,i.beginPath(),i.arc(92,110,15,0,7),i.arc(164,110,15,0,7),i.fill(),i.lineWidth=11,i.lineCap="round",i.strokeStyle=Le.encre,i.beginPath(),i.arc(128,138,46,.35,Math.PI-.35),i.stroke(),s();return}let r=new Image;r.onload=()=>{i.drawImage(r,0,0,256,256),s()},r.src=e}set(e,t=1){return this.state!==e&&(this.state=e,this.t=this.seed*5),this.speed=t,this}place(e,t,i=0){return this.pos.set(e,i,t),this.goal=null,this.vy=0,this}go(e,t,i=4,s="idle"){return this.goal={x:e,z:t,sp:i,end:s},this}jump(e=4){return this.pos.y<=(this.floor||0)+.01&&(this.vy=e),this}face(e){return this.wantYaw=e,this}update(e){if(this.t+=e*this.speed,this.goal){let h=this.goal,u=h.x-this.pos.x,d=h.z-this.pos.z,_=Math.hypot(u,d),m=h.sp*e;_<=m?(this.pos.x=h.x,this.pos.z=h.z,this.goal=null,this.wantYaw=0,h.end&&this.set(h.end)):(this.pos.x+=u/_*m,this.pos.z+=d/_*m,this.wantYaw=Math.atan2(u,d),this.set("run",Math.min(1.2,h.sp/4.5)))}let t=this.floor||0;this.free||(this.vy||this.pos.y>t?(this.vy-=16*e,this.pos.y+=this.vy*e,this.pos.y<=t&&(this.pos.y=t,this.vy=0,this.cur.sq=.72)):this.pos.y=t);let i=Object.assign(this.o,tl);(Xr[this.state]||Xr.idle)(i,this.t,this.seed);let s=this.cur,r=1-Math.exp(-16*e);for(let h in tl)s[h]+=(i[h]-s[h])*r;let a=this.wantYaw-this.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),this.yaw+=a*(1-Math.exp(-12*e)),this.root.position.set(this.pos.x,0,this.pos.z),this.lift.position.y=this.pos.y,this.blob.position.y=Math.min(this.pos.y,t)+.015;let o=Math.max(.3,1-(this.pos.y-t)*.25);this.blob.scale.set(o,1,o),this.blob.visible=this.pos.y>-.5;let l=this.in;l.position.y=s.y,l.rotation.set(s.lean,this.yaw+this.spin,s.tilt,"YXZ"),l.scale.set(2-s.sq,s.sq,2-s.sq),this.aL.rotation.set(s.lx,0,-s.lz),this.aR.rotation.set(s.rx,0,s.rz),this.lL.rotation.x=s.kl,this.lR.rotation.x=s.kr;let c=Math.max(-.7,Math.min(.7,Math.atan2(Be(this.yaw),Math.cos(this.yaw))));this.neck.rotation.set(s.head-s.lean*.6,this.lockHead===!1?0:c-this.yaw,s.hz)}dispose(){this.root.removeFromParent(),this.tex&&this.tex.dispose(),this.fm.dispose(),this.mat.dispose(),this.dark.dispose()}};var Sn=(n,e)=>new It({color:n,...e}),il=class{constructor(){let t=this.root=new ut,i=this.b=new ut;t.add(i);let s=(()=>{let g=document.createElement("canvas");g.width=g.height=512;let p=g.getContext("2d");p.fillStyle="#FFD257",p.fillRect(0,0,512,512);for(let A=0;A<130;A++)p.fillStyle=A%2?"rgba(255,238,170,.5)":"rgba(235,160,30,.25)",p.beginPath(),p.ellipse(Ee(512),Ee(512),Ee(5,34),Ee(3,14),Ee(3),0,7),p.fill();for(let A=0;A<9;A++){let C=Ee(6.28),R=Ee(120,225);p.fillStyle="rgba(214,138,20,.6)",p.beginPath(),p.ellipse(256+Math.cos(C)*R,256+Math.sin(C)*R,Ee(5,13),Ee(4,9),C,0,7),p.fill()}let v=new vi(g);return v.colorSpace=Bt,v})(),r=(g,p,v=0,A=0,C=0,R=i)=>{let S=new Xe(g,p);return S.position.set(v,A,C),S.castShadow=!0,R.add(S),S},a=new zt(2.6,2.6,1,56);a.rotateX(Math.PI/2),r(a,[Sn("#D9812B"),Sn("#fff",{map:s}),Sn("#E9A13B")]);let o=r(new Di(2.6,.15,10,56),Sn("#C56F22"),0,0,.46),l=Sn("#FFC73A");this.drips=[];for(let[g,p]of[[-2.35,.5],[-2.05,.95],[-1.8,.55],[-1.45,.8],[-1.2,1.15],[-.95,.5],[-.7,.75]]){let v=new fn(.17,1,4,12);v.translate(0,-.5,0);let A=r(v,l,Math.cos(g)*(2.6-.05),Math.sin(g)*(2.6-.05),.38);this.drips.push({d:A,l:p,p:Ee(6)})}let c=new It({color:"#fff"}),h=new jt({color:"#1c1206"});this.eyes=[];for(let g of[-1,1]){let p=new ut;p.position.set(g*.78,.72,.52),i.add(p);let v=r(new Et(.52,24,18),c,0,0,0,p);v.scale.z=.55;let A=r(new Et(.2,16,12),h,0,0,.27,p);A.scale.z=.35;let C=r(new Et(.06,8,6),new jt({color:"#fff"}),.07,.08,.345,p),R=r(new Et(.56,24,12,0,Math.PI*2,0,Math.PI/2),Sn("#F2B52E"),0,0,0,p);R.scale.z=.62,this.eyes.push({e:p,pu:A,gl:C,lid:R,s:g})}r(new Et(.42,18,14),Sn("#E3B768"),0,.12,.72).scale.set(1.05,.85,.9),this.st=[];for(let g of[-1,1]){let p=new fn(.25,1.15,8,16,14),v=p.attributes.position;for(let C=0;C<v.count;C++){let R=v.getY(C),S=1+.11*Math.sin(R*13+Math.atan2(v.getZ(C),v.getX(C))*3)-Math.max(0,R)*.22;v.setXYZ(C,v.getX(C)*S-g*R*R*.2,R,v.getZ(C)*S)}p.translate(0,.72,0),p.computeVertexNormals();let A=new ut;A.position.set(g*.12,-.38,.74),i.add(A),r(p,Sn("#5F8F2B"),0,0,0,A),this.st.push({j:A,s:g})}this.mouth=r(new Et(.5,20,14),new jt({color:"#5a1712"}),0,-1.12,.42),this.tongue=r(new Et(.3,14,10),Sn("#FF8FA3"),0,-1.32,.5);let d=this.hat=new ut;d.position.set(.35,2.32,0),d.rotation.z=-.16,i.add(d),r(new Et(1.15,26,14,0,Math.PI*2,0,Math.PI/2),Sn(Le.tomate),0,0,0,d).scale.set(1,1.05,.8);let m=r(new Di(1.12,.22,10,30),Sn(Le.creme),0,.02,0,d);m.rotation.x=Math.PI/2,m.scale.y=.82,r(new Et(.36,14,10),Sn(Le.creme),0,1.4,0,d);let y=r(new Qn(2.6-.05,48),Sn("#C56F22"),0,0,-.51);y.rotation.y=Math.PI,this.t=0,this.x=this.gx=0,this.y=this.gy=3.1,this.s=this.gs=1,this.z=this.gz=-4.5,this.talk=0,this.open=0,this.m="normal",this.a={up:.15,lid:.15,sq:0},this.lx=this.ly=0,this.glx=this.gly=0,this.turn=this.gturn=0,this.blink=2,this.root.position.set(0,3.1,-4.5)}mood(e){this.m=e}look(e,t){this.glx=e,this.gly=t}go(e){let t={centre:[0,3.1,-4.5,1],cote:[-6.6,4.5,-4.5,.78],haut:[0,26,-14,.9],bas:[-7.4,2.1,-3,.7],course:[0,4.2,-17,1.55],salon:[4.6,4.1,-4.5,1.1]}[e];[this.gx,this.gy,this.gz,this.gs]=t,this.where=e}update(e){this.t+=e;let t=this.t,i={normal:[.12,.12],content:[.62,.02],triste:[-.75,.45],choc:[1.15,-.35],louche:[.05,.62],fache:[-.4,.5]}[this.m]||[.12,.12];for(let a of["x","y","z","s"])this[a]=Pn(this[a],this["g"+a],4,e);this.a.up=Pn(this.a.up,i[0],9,e),this.a.lid=Pn(this.a.lid,i[1],9,e),this.lx=Pn(this.lx,this.glx,7,e),this.ly=Pn(this.ly,this.gly,7,e),this.turn=Pn(this.turn,this.gturn,this.turnSpeed||13,e);let s=this.talk>0?.35+.65*Math.abs(Math.sin(t*17)*Math.sin(t*7.3)):0;this.talk=Math.max(0,this.talk-e),this.open=Pn(this.open,this.m==="choc"?1:s,24,e),this.root.position.set(this.x,this.y+Math.sin(t*1.5)*.07,this.z),this.root.scale.setScalar(this.s),this.b.rotation.set(0,this.turn+Math.sin(t*.8)*.06,Math.sin(t*1.1)*.025+this.open*.02*Math.sin(t*11)),this.st.forEach(({j:a,s:o})=>{a.rotation.z=-o*(Math.PI/2-this.a.up-Math.sin(t*2+o)*.03-this.open*.16)}),this.blink-=e;let r=this.blink<.13?1:0;this.blink<0&&(this.blink=Ee(1.5,4.5)),this.eyes.forEach(({pu:a,gl:o,lid:l})=>{a.position.x=this.lx*.2,a.position.y=this.ly*.2,o.position.x=a.position.x+.07,o.position.y=a.position.y+.08,l.rotation.x=r?1.45:-.35+this.a.lid*1.5}),this.mouth.scale.set(.9+this.open*.1,.1+this.open*.75,.4),this.tongue.scale.set(.9,.2+this.open*.7,.5),this.tongue.visible=this.open>.2,this.drips.forEach(({d:a,l:o,p:l})=>{a.scale.y=o*(.75+.3*Math.sin(t*.6+l))})}};var Gc=(n,e,t)=>{let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new vi(i);return s.colorSpace=Bt,s.anisotropy=4,s};var k={chars:new Map,updaters:new Set,labels:null,q:1,focus:null,init(n,e){this.labels=e;let t=this.r=new jo({canvas:n,antialias:!0,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=is,t.setClearColor(Le.vertN),this.s=new fr,this.s.fog=new dr(Le.vertN,26,60),this.c=new hn(38,16/9,.1,120),this.cp=new V(0,4,15),this.cl=new V(0,2.4,0),this.gp=this.cp.clone(),this.gl=this.cl.clone(),this.gf=38,this.lam=3,this.shake=0,this.s.add(new Cr("#fff4dc","#8fb59a",2.1));let i=this.sun=new Ir("#fff0d0",2.2);i.position.set(-6,13,9),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),i.shadow.bias=-.0015,i.shadow.normalBias=.03,Object.assign(i.shadow.camera,{left:-13,right:13,top:11,bottom:-11,near:1,far:40}),this.s.add(i,i.target),this.sets={},this.table(),this.fx(),this.size(),addEventListener("resize",()=>this.size())},size(){let n=innerWidth,e=innerHeight;this.r.setPixelRatio(Math.min(devicePixelRatio||1,1.5)*this.q),this.r.setSize(n,e,!1),this.c.aspect=n/e,this.fovFix()},fovFix(){let n=innerWidth/innerHeight;this.c.fov=n<1.7?2*Math.atan(Math.tan(this.gf*Math.PI/360)*1.7778/n)*180/Math.PI:this.gf,this.c.updateProjectionMatrix()},table(){let n=this.sets.table=new ut;this.s.add(n);let e=Gc(256,256,(d,_)=>{d.fillStyle=Le.creme,d.fillRect(0,0,_,_),d.fillStyle="rgba(255,120,155,.55)",d.fillRect(0,0,_/2,_),d.fillRect(0,0,_,_/2)});e.wrapS=e.wrapT=Ls,e.repeat.set(34,34),this.napTex=e;let t=this.floor=new Xe(new Qn(48,48),new It({map:e}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,this.s.add(t);let i=new Xe(new zt(46,46,40,48,1,!0,Math.PI*.6,Math.PI*.8),new jt({side:Qt,fog:!1,map:Gc(16,256,(d,_,m)=>{let y=d.createLinearGradient(0,0,0,m);y.addColorStop(0,"#042a23"),y.addColorStop(.62,"#0B5D4B"),y.addColorStop(1,"#0d6a56"),d.fillStyle=y,d.fillRect(0,0,_,m)})}));i.position.y=14,this.s.add(i),this.bulbs=[];let s=new Et(.17,10,8),r=[];for(let d=0;d<2;d++)for(let _=0;_<=26;_++){let m=_/26,y=-19+m*38,g=9.6+d*2-Math.sin(m*Math.PI*(d?3:2))**2*1.7,p=-9-d*3;r.push([d,y,g,p]);let v=new Xe(s,new jt({color:Le.beurre,fog:!1}));v.position.set(y,g-.25,p),this.s.add(v),this.bulbs.push(v)}for(let d of[0,1]){let _=r.filter(m=>m[0]===d).map(m=>new V(m[1],m[2],m[3]));this.s.add(new Mr(new Kt().setFromPoints(_),new Os({color:"#032019",fog:!1})))}let a=(d,_)=>new It({color:d,..._}),o=(d,_,m,y,g=n)=>(d.position.set(_,m,y),d.castShadow=!0,d.receiveShadow=!0,g.add(d),d),l=(d,_,m,y="#E8C27A")=>{let g=new Et(1,18,14),p=g.attributes.position;for(let A=0;A<p.count;A++){let C=1+.09*Math.sin(p.getX(A)*5+d)*Math.cos(p.getZ(A)*4+_);p.setXYZ(A,p.getX(A)*1.3*C,p.getY(A)*.85*C,p.getZ(A)*C)}g.computeVertexNormals();let v=o(new Xe(g,a(y)),d,m*.8,_);return v.scale.setScalar(m),v.rotation.y=d*2,v};l(-10.5,-4,1.5),l(-8.3,-6.2,1.2,"#DDB368"),l(-12.6,-1.4,1.05,"#EFCD8B"),l(9,-6.6,1.1,"#EFCD8B");let c=Gc(256,256,(d,_)=>{d.fillStyle="#C93F4E",d.fillRect(0,0,_,_);for(let m=0;m<90;m++)d.fillStyle=Qe(["#F7C9CC","#FFE7E3","#E98A93"]),d.beginPath(),d.ellipse(Ee(_),Ee(_),Ee(4,13),Ee(3,9),Ee(3),0,7),d.fill()}),h=(d,_,m,y,g,p=1)=>{let v=o(new Xe(new zt(1.5,1.5,.26,32),[a("#8E2B33"),a("#fff",{map:c}),a("#fff",{map:c})]),d,_,m);v.rotation.set(y,0,g),v.scale.setScalar(p)};h(10.4,.15,-2.8,0,0),h(11.6,.42,-3.6,.1,-.12),h(12.4,1.4,-5,1.15,.3);let u=new ut;u.position.set(10.6,0,-8.6),n.add(u);for(let d=0;d<12;d++)o(new Xe(new fn(.36,1.5,4,10),a(d%3?"#6E9B34":"#587F27")),Math.cos(d*1.1)*.95,1.3+d%4*.85,Math.sin(d*1.1)*.95,u).rotation.set(Ee(-.5,.5),0,Ee(-.5,.5));o(new Xe(new zt(1.9,1.9,5.2,28,1,!0),a("#d8ffe9",{transparent:!0,opacity:.24,side:en,depthWrite:!1})),0,2.6,0,u).castShadow=!1,o(new Xe(new zt(2,2,.7,28),a(Le.tomate)),0,5.4,0,u),this.meule=new il,this.s.add(this.meule.root)},fx(){this.conf=new yr(new Mi(.16,.24),new jt({side:en}),320),this.conf.frustumCulled=!1,this.s.add(this.conf),this.cfd=Array.from({length:320},()=>({on:!1}));let e=[Le.tomate,Le.beurre,Le.rose,"#6E9B34","#fff","#2B5BFF"].map(i=>new qe(i)),t=new ft().makeScale(0,0,0);for(let i=0;i<320;i++)this.conf.setMatrixAt(i,t),this.conf.setColorAt(i,e[i%e.length]);this._d=new Zt,this._hid=t,this.tom=[],this._ci=0},confetti(n=160,e=0,t=7,i=1,s=9){for(let r=0;r<n;r++){let a=this.cfd[this._ci++%this.cfd.length];Object.assign(a,{on:!0,x:e+Ee(-s,s),y:t+Ee(0,5),z:i+Ee(-3,4),vx:Ee(-1,1),vy:Ee(-1,1),vz:Ee(-.5,.5),r:Ee(6),w:Ee(-7,7),life:6})}},burst(n,e,t,i=40,s=6){for(let r=0;r<i;r++){let a=this.cfd[this._ci++%this.cfd.length],o=Ee(6.28),l=Ee(.2,1.4);Object.assign(a,{on:!0,x:n,y:e,z:t,vx:Math.cos(o)*Math.cos(l)*s,vy:Math.sin(l)*s*1.3,vz:Math.sin(o)*Math.cos(l)*s,r:Ee(6),w:Ee(-12,12),life:3})}},lance(n,e,t,i){this._tg||(this._tg=new Et(.2,12,10)),this._cg||(this._cg=new fn(.1,.3,4,8));let s=new Xe(n==="cornichon"?this._cg:this._tg,new It({color:n==="cornichon"?"#6E9B34":Le.tomate}));this.s.add(s),this.tom.push({m:s,t:0,a:e,to:t,cb:i,kind:n})},view(n){let e={centre:[[0,3.7,14.6],[0,2.75,0],38],question:[[0,3.6,14.6],[0,2.85,0],38],joueurs:[[0,2.7,10.2],[0,1.35,1],40],hote:[[0,3.7,9.5],[0,3.6,-4],38],large:[[-3,7.5,18],[0,2.4,0],40]}[n];this.cam(...e)},cam(n,e,t=38,i=3){this.gp.set(...n),this.gl.set(...e),this.gf=t,this.lam=i,this.focus=null},cut(){this.cp.copy(this.gp),this.cl.copy(this.gl),this.c.fov=this.gf,this.fovFix()},close(n,e=4.2){this.focus=null,this.gp.set(n.pos.x+.3,1.9+n.pos.y,n.pos.z+e),this.gl.set(n.pos.x,1.45+n.pos.y,n.pos.z),this.gf=36,this.lam=5},add(n){let e=new nl(n);return this.chars.set(n.id,e),this.s.add(e.root),e},remove(n){let e=this.chars.get(n);e&&(e.dispose(),this.chars.delete(n))},row(n,{z:e=2.2,w:t=12.4,y:i=0,walk:s=!0,state:r="idle"}={}){let a=n.length,o=a>9;n.forEach((l,c)=>{let h=this.chars.get(l);if(!h)return;let u=Math.min(1.55,t/Math.max(1,a-1)),d=(c-(a-1)/2)*u,_=e+(o?c%2?-.55:.35:0);h.free=!1,h.floor=0,h.spin=0,h.root.visible=!0,h.lockHead=!0,h.pos.y=Math.max(0,h.pos.y),s?h.go(d,_,6,r):h.place(d,_).set(r).face(0)})},frame(n,e){let t=re.t,i=Math.max(1,Math.ceil(n/.034));for(let l=0;l<i;l++)for(let c of[...this.updaters])this.updaters.has(c)&&c(n/i);for(let l of this.chars.values())l.update(n);this.meule.update(n),this.bulbs.forEach((l,c)=>{let h=this.party?(c+Math.floor(t*8))%3===0:!0;l.material.color.set(h?this.party?tn[c%12].c:Le.beurre:"#7a5a1e")});let s=!1,r=this._d;this.cfd.forEach((l,c)=>{if(l.on){if(s=!0,l.life-=n,l.vy-=5*n,l.vy=Math.max(l.vy,-2.2),l.vx*=.985,l.vz*=.985,l.x+=(l.vx+Math.sin(t*3+c)*.5)*n,l.y+=l.vy*n,l.z+=l.vz*n,l.r+=l.w*n,l.life<=0||l.y<0){l.on=!1,this.conf.setMatrixAt(c,this._hid);return}r.position.set(l.x,l.y,l.z),r.rotation.set(l.r,l.r*.7,c),r.updateMatrix(),this.conf.setMatrixAt(c,r.matrix)}}),s&&(this.conf.instanceMatrix.needsUpdate=!0),this.tom=this.tom.filter(l=>{l.t+=n*1.7;let c=l.to(),h=l.t,u=l.a;return l.m.position.set(u.x+(c.x-u.x)*h,u.y+(c.y-u.y)*h+Math.sin(h*Math.PI)*2.2,u.z+(c.z-u.z)*h),l.m.rotation.x+=n*9,h<1?!0:(this.s.remove(l.m),l.m.material.dispose(),l.cb&&l.cb(),!1)});let a=this.lam;for(let l of["x","y","z"])this.cp[l]=Pn(this.cp[l],this.gp[l],a,e),this.cl[l]=Pn(this.cl[l],this.gl[l],a,e);if(Math.abs(this._f-this.gf)>.01||!this._f){this._f=this._f?Pn(this._f,this.gf,a,e):this.gf;let l=this.gf;this.gf=this._f,this.fovFix(),this.gf=l}this.shake=Math.max(0,this.shake-e*1.8);let o=this.shake*this.shake*.5;this.c.position.copy(this.cp),this.c.position.x+=Ee(-o,o),this.c.position.y+=Ee(-o,o),this.c.lookAt(this.cl),this.noRender||this.r.render(this.s,this.c),this.perf(e)},perf(n){if(this._n=(this._n||0)+1,this._a=(this._a||0)+n,this._a<3)return;let e=this._n/this._a;this._n=this._a=0,this.fps=e,!(document.hidden||this.lockQ)&&e<38&&this.q>.5&&(this.q=this.q>.8?.75:.5,this.q<=.5&&(this.sun.castShadow=!1),this.size())},project(n,e,t){let i=(this._v||(this._v=new V)).set(n,e,t).project(this.c);return{x:(i.x+1)*50,y:(1-i.y)*50,ok:i.z<1}}};var tt,cs,Xt,ot,Js,qc,us={music:.55,sfx:.9};function ud(){if(tt)return tt.resume(),tt;tt=new(window.AudioContext||window.webkitAudioContext),cs=tt.createDynamicsCompressor(),cs.threshold.value=-14,cs.ratio.value=5,cs.connect(tt.destination),Xt=tt.createGain(),Xt.gain.value=us.music,Xt.connect(cs),ot=tt.createGain(),ot.gain.value=us.sfx,ot.connect(cs),qc=tt.createBuffer(1,tt.sampleRate,tt.sampleRate);let n=qc.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;Js=tt.createConvolver();let e=tt.createBuffer(2,tt.sampleRate*1.1,tt.sampleRate);for(let i=0;i<2;i++){let s=e.getChannelData(i);for(let r=0;r<s.length;r++)s[r]=(Math.random()*2-1)*Math.pow(1-r/s.length,3.2)}Js.buffer=e;let t=tt.createGain();return t.gain.value=.22,Js.connect(t),t.connect(cs),tt}function dd(n,e){us[n]=e;let t=n==="music"?Xt:ot;t&&t.gain.setTargetAtTime(e,tt.currentTime,.05)}var Vc=0;function $c(n){tt&&(Vc=Math.max(0,Vc+(n?1:-1)),Xt.gain.setTargetAtTime(us.music*(Vc?.32:1),tt.currentTime,.09))}var k_={c:0,d:2,e:4,f:5,g:7,a:9,b:11},hs=n=>{let e=/^([a-g])(#|b)?(\d)$/.exec(n);return 440*Math.pow(2,(k_[e[1]]+(e[2]==="#"?1:e[2]==="b"?-1:0)+(e[3]-4)*12-9)/12)},fd=(n,e,t,i,s,r=0,a=.05)=>{n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(i,e+t),n.gain.exponentialRampToValueAtTime(Math.max(8e-4,r||8e-4),e+t+s),n.gain.linearRampToValueAtTime(0,e+t+s+a)};function ht(n,e,t,i,s,r,{a=.005,slide:o,det:l=0,lp:c,wet:h}={}){let u=tt.createOscillator(),d=tt.createGain();u.type=n,u.frequency.setValueAtTime(e,t),o&&u.frequency.exponentialRampToValueAtTime(Math.max(20,o),t+i),u.detune.value=l,fd(d,t,a,s,i);let _=u;if(c){let m=tt.createBiquadFilter();m.type="lowpass",m.frequency.value=c,u.connect(m),_=m}_.connect(d),d.connect(r),h&&d.connect(Js),u.start(t),u.stop(t+i+a+.1)}function oi(n,e,t,i,{type:s="bandpass",f:r=2e3,q:a=1,to:o,a:l=.002,wet:c}={}){let h=tt.createBufferSource();h.buffer=qc,h.loop=!0;let u=tt.createBiquadFilter();u.type=s,u.Q.value=a,u.frequency.setValueAtTime(r,n),o&&u.frequency.exponentialRampToValueAtTime(o,n+e);let d=tt.createGain();fd(d,n,l,t,e),h.connect(u),u.connect(d),d.connect(i),c&&d.connect(Js),h.start(n,Math.random()*.5),h.stop(n+e+l+.1)}function G_(n,e,t,i){let s=tt.createGain(),r=tt.createBiquadFilter();r.type="lowpass",r.frequency.value=2600,s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(i,e+.025),s.gain.setValueAtTime(i*.85,e+t*.8),s.gain.linearRampToValueAtTime(0,e+t);for(let[a,o]of[[-13,.5],[0,.5],[12,.5]]){let l=tt.createOscillator();l.type="sawtooth",l.frequency.value=n,l.detune.value=a;let c=tt.createGain();c.gain.value=o,l.connect(c),c.connect(r),l.start(e),l.stop(e+t+.05)}r.connect(s),s.connect(Xt),s.connect(Js)}var V_={C:["c3","g2","e4","g4","c4"],G:["g2","d3","d4","g4","b3"],F:["f2","c3","f4","a4","c4"],Am:["a2","e2","e4","a4","c4"],Dm:["d3","a2","f4","a4","d4"],E:["e2","b2","e4","g#4","b3"],Em:["e2","b2","e4","g4","b3"]},H_={lobby:{bpm:112,ch:"C C G G F C G C C C G G Dm Am G C",mel:["e5 g5 e5 c5 d5 e5 c5 -","e5 g5 c6 b5 a5 g5 e5 -","d5 g5 d5 b4 c5 d5 b4 -","d5 f5 a5 g5 f5 e5 d5 -","a5 a5 g5 a5 c6 a5 g5 f5","g5 g5 f5 g5 c6 g5 e5 c5","d5 e5 f5 g5 a5 b5 d6 b5","c6 - g5 - c5 - - -","- - - - - - - -","- - - - g4 a4 b4 -","- - - - - - - -","- - - - d5 e5 f5 -","f5 - a5 - d5 - f5 -","e5 - a5 - c5 - e5 -","d5 c5 b4 a4 g4 a4 b4 d5","c5 - - - - - - -"],kit:"polka"},pense:{bpm:92,ch:"Am Am Dm Dm Am Am E E",mel:["a4 - c5 - e5 - c5 -","b4 - a4 - - - - -","d5 - f5 - a5 - f5 -","e5 - d5 - - - - -","c5 - b4 - a4 - e4 -","a4 - - - c5 - - -","b4 - g#4 - e4 - g#4 -","b4 - - - - - - -"],kit:"tic",inst:"pizz"},action:{bpm:156,ch:"Am Am Dm E Am Am Dm E F G Am Am F G E E",mel:["a5 a5 e5 a5 b5 c6 b5 a5","e6 e6 c6 a5 b5 c6 a5 -","d6 d6 a5 d6 c6 b5 a5 f5","g#5 b5 e5 g#5 b5 d6 c6 b5","a5 a5 e5 a5 b5 c6 b5 a5","e6 e6 c6 a5 b5 c6 e6 -","f6 e6 d6 c6 b5 a5 g5 f5","e5 g#5 b5 d6 c6 b5 a5 g#5","a5 - f5 - a5 c6 a5 -","b5 - g5 - b5 d6 b5 -","c6 b5 a5 b5 c6 d6 c6 b5","a5 - e5 - a5 - - -","a5 - f5 - a5 c6 a5 -","b5 - g5 - b5 d6 b5 -","e6 d6 c6 b5 a5 g#5 f5 e5","e5 f5 g#5 a5 b5 c6 d6 e6"],kit:"galop"},tension:{bpm:74,ch:"Am Am Dm E",mel:["- - - - - - - -","- - - - e5 - - -","- - - - - - - -","- - - - g#4 - - -"],kit:"coeur",inst:"pizz"},fete:{bpm:128,ch:"C F C G C F G C",mel:["c6 c6 - g5 a5 g5 e5 g5","a5 a5 - f5 a5 c6 a5 f5","g5 g5 - e5 g5 c6 g5 e5","d5 e5 f5 a5 g5 f5 e5 d5","c6 c6 - g5 a5 g5 e5 g5","a5 c6 a5 f5 a5 c6 d6 c6","b5 b5 a5 b5 d6 b5 a5 b5","c6 - c6 - c6 - - -"],kit:"polka"}},Hc=null,sl=null,Wc=0,Ys=0,Xc=1;function rl(n){Xc=n}function $e(n){if(!tt){Hc=n;return}if(Hc===n&&sl||(Hc=n,clearInterval(sl),sl=null,!n))return;Wc=0,Xc=1,Ys=tt.currentTime+.08;let e=H_[n],t=e.mel.map(s=>s.split(" ")),i=e.ch.split(" ");sl=setInterval(()=>{if(!document.hidden)for(Ys<tt.currentTime-.5&&(Ys=tt.currentTime+.05);Ys<tt.currentTime+.18;)W_(e,t,i,Wc,Ys),Ys+=30/(e.bpm*Xc),Wc++},45)}function W_(n,e,t,i,s){let r=Math.floor(i/8),a=i%8,o=V_[t[r%t.length]],l=e[r%e.length][a],c=30/n.bpm;if(l!=="-")if(n.inst==="pizz")ht("triangle",hs(l),s,.28,.2,Xt,{wet:1});else{let h=1;for(;e[r%e.length][a+h]==="-"&&h<3;)h++;G_(hs(l),s,c*h*.92,.062)}if(n.kit==="polka"||n.kit==="galop"){if(a%2===0)ht("triangle",hs(o[a/2%2]),s,.2,.34,Xt),ht("sine",120,s,.11,.4,Xt,{slide:45});else{for(let h of o.slice(2))ht("sawtooth",hs(h),s,.07,.035,Xt,{lp:1800});oi(s,.05,.1,Xt,{type:"highpass",f:6e3})}(a===2||a===6)&&oi(s,.09,.13,Xt,{f:1800,q:.7}),n.kit==="galop"&&ht("square",1500+a%2*260,s,.018,.04,Xt)}else if(n.kit==="tic")a%2===0&&ht("square",a%4?980:1320,s,.02,.05,Xt,{wet:1}),a===0&&ht("triangle",hs(o[0]),s,.4,.26,Xt),a===4&&ht("triangle",hs(o[1]),s,.3,.18,Xt);else if(n.kit==="coeur"&&((a===0||a===1)&&ht("sine",72,s,.16,a?.3:.5,Xt,{slide:38}),a===0))for(let h of o.slice(2))ht("sawtooth",hs(h)/2,s,1.5,.02,Xt,{lp:500,a:.3})}var pe=new Proxy({pop:n=>ht("sine",420,n,.09,.35,ot,{slide:980}),clic:n=>ht("square",1500,n,.018,.1,ot),ding:n=>{ht("sine",1318,n,.5,.22,ot,{wet:1}),ht("sine",1975,n+.07,.6,.18,ot,{wet:1})},bon:n=>[523,659,784,1046].forEach((e,t)=>ht("triangle",e,n+t*.07,.25,.24,ot,{wet:1})),rat\u00E9:n=>{ht("sawtooth",196,n,.22,.2,ot,{lp:900}),ht("sawtooth",147,n+.2,.42,.2,ot,{lp:800,slide:120})},buzz:n=>ht("sawtooth",110,n,.4,.26,ot,{lp:1200}),woosh:n=>oi(n,.35,.3,ot,{f:500,to:3200,q:1.2,a:.08}),splat:n=>{oi(n,.2,.5,ot,{f:900,to:260,q:.8}),ht("sine",190,n,.14,.4,ot,{slide:60})},boing:n=>{ht("sine",180,n,.32,.4,ot,{slide:520})},choc:n=>{ht("sine",160,n,.16,.6,ot,{slide:50}),oi(n,.08,.35,ot,{f:1200,q:.6})},chute:n=>ht("sine",1250,n,.85,.22,ot,{slide:170}),tic:n=>ht("square",1150,n,.025,.13,ot),tac:n=>ht("square",830,n,.03,.15,ot),fonte:n=>{oi(n,.7,.28,ot,{f:300,to:120,q:2}),ht("sine",130,n,.6,.3,ot,{slide:42})},sous:n=>{[2093,2637,3136].forEach((e,t)=>ht("square",e,n+t*.05,.12,.06,ot,{wet:1}))},roul:n=>{for(let e=0;e<26;e++)oi(n+e*.055,.05,.08+e*.008,ot,{f:1500,q:.5})},tada:n=>{[[523,0],[523,.13],[523,.26],[698,.39],[880,.39],[1046,.39]].forEach(([e,t])=>{ht("sawtooth",e,n+t,t>=.39?.9:.11,.13,ot,{lp:3e3,wet:1})}),oi(n+.39,.9,.16,ot,{type:"highpass",f:5e3,wet:1})},stab:n=>{[220,261,311,415].forEach(e=>ht("sawtooth",e,n,.8,.1,ot,{lp:1900,wet:1})),ht("sine",60,n,.6,.5,ot)},bravo:n=>{for(let e=0;e<70;e++)oi(n+Math.random()*1.9,.03,.05+Math.random()*.09,ot,{f:900+Math.random()*1500,q:.8})},feu:n=>{ht("sine",300,n,.5,.12,ot,{slide:1500}),oi(n+.5,.7,.4,ot,{f:700,to:200,q:.5,wet:1})},babil:n=>{ht("sawtooth",130+Math.random()*90,n,.07,.12,ot,{lp:700+Math.random()*900})}},{get:(n,e)=>(t=0)=>{if(!(!tt||tt.state!=="running"||!n[e]))try{n[e](tt.currentTime+t+.005)}catch{}}});var Hn=n=>document.querySelector(n),$t=(n,e="")=>`<span class="av ${e}" style="--c:${tn[n.color].c}">${n.av?`<img src="${n.av}" alt="">`:`<b>${et(n.name[0]||"?")}</b>`}</span>`,pd=n=>`<span class="chip" style="--c:${tn[n.color].c};--i:${tn[n.color].i}">${et(n.name)}</span>`,H={tags:new Map,end:0,last:0,panel(n,e=""){let t=Hn("#panel");return t.className="on "+e,t.innerHTML=n,t},clear(){let n=Hn("#panel");n.className="",n.innerHTML=""},$:n=>Hn("#panel").querySelector(n),$$:n=>[...Hn("#panel").querySelectorAll(n)],fit(n,e,t=1.4){if(!n)return;let i=e;for(n.style.fontSize=i+"rem";i>t&&(n.scrollHeight>n.clientHeight+2||n.scrollWidth>n.clientWidth+2);)i-=.15,n.style.fontSize=i+"rem"},timer(n,e){this.end=n,this.total=e,this.last=99,Hn("#timer").classList.toggle("on",!!n)},tag(n,{txt:e=null,st:t="",hide:i=!1}={}){let s=this.tags.get(n.id);if(!s){let r=document.createElement("div");r.className="tag",r.innerHTML="<i></i><span></span><em></em>",r.style.setProperty("--c",tn[n.color].c),r.style.setProperty("--i",tn[n.color].i),Hn("#labels").append(r),s={e:r,p:n},this.tags.set(n.id,s)}return s.e.querySelector("span").textContent=n.name,s.e.querySelector("em").textContent=e??"",s.e.dataset.st=t,s.hide=i,s},untag(n){let e=this.tags.get(n);e&&(e.e.remove(),this.tags.delete(n))},tagsMode(n){this.tm=n,Hn("#labels").dataset.m=n},bulle(n,e,t=2.4){let i=k.chars.get(n);if(!i)return;let s=document.createElement("div");s.className="bulle",s.textContent=e,Hn("#labels").append(s);let r={e:s,c:i,until:re.t+t};(this.bs||(this.bs=[])).push(r)},frame(){let n=innerWidth,e=innerHeight;for(let[t,i]of this.tags){let s=k.chars.get(t),r=!s||i.hide||this.tm==="non"||!s.root.visible||s.pos.y<-.4;if(i.e.style.display=r?"none":"",r)continue;let a=this.tm==="tete"?k.project(s.pos.x,s.pos.y+2.75,s.pos.z):k.project(s.pos.x,Math.min(s.pos.y,s.floor||0)-.1,s.pos.z+.45);i.e.style.transform=`translate(${a.x*n/100}px,${a.y*e/100}px) translate(-50%,${this.tm==="tete"?"-100%":"0"})`,i.e.classList.toggle("off",!(i.p.on||i.p.bot))}if(this.bs&&(this.bs=this.bs.filter(t=>{if(re.t>t.until)return t.e.remove(),!1;let i=k.project(t.c.pos.x,t.c.pos.y+2.6,t.c.pos.z);return t.e.style.transform=`translate(${i.x*n/100}px,${i.y*e/100}px) translate(-50%,-100%)`,!0})),this.end){let t=Math.max(0,this.end-re.t),i=Math.ceil(t);i!==this.last&&(this.last=i,Hn("#timer b").textContent=i,Hn("#timer").classList.toggle("vite",i<=5),i<=5&&i>0&&(i%2?pe.tic:pe.tac)()),Hn("#timer").style.setProperty("--k",this.total?t/this.total:0)}}};var al=location.pathname.replace(/\/(tv|tele|tv\.html)\/?$/,"").replace(/\/$/,""),Vt={on:!1,code:null,key:null,h:{},base:al,start(n){this.h=n;try{let e=JSON.parse(sessionStorage.rr_room||"null");e&&(this.code=e.code,this.key=e.key)}catch{}this.open()},open(){let n=this.ws=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+al+"/ws");n.onopen=()=>{this.tries=0,n.send(JSON.stringify({t:"host",code:this.code,key:this.key}))},n.onmessage=e=>{let t=JSON.parse(e.data);if(t.t==="room"){let i=this.code!==t.code;this.on=!0,this.code=t.code,this.key=t.key;try{sessionStorage.rr_room=JSON.stringify({code:t.code,key:t.key})}catch{}this.h.room(t,i)}else t.t==="in"?this.h.in(t.id,t.back):t.t==="out"?this.h.out(t.id):t.t==="m"?this.h.msg(t.id,t.d):t.t==="fin"?(this.dead=!0,this.h.dead&&this.h.dead(t.why)):t.t==="err"&&this.h.err&&this.h.err(t.why)},n.onclose=()=>{this.on=!1,!this.dead&&(this.h.off&&this.h.off(),setTimeout(()=>this.open(),Math.min(4e3,400*2**(this.tries=(this.tries||0)+1))))}},send(n,e){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify({t:"s",to:n,d:e}))},kick(n){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify({t:"kick",id:n}))}},md=async()=>{try{if(/^(localhost|127\.)/.test(location.hostname)){let n=await(await fetch("/reseau")).json();if(n.url)return n.url+al+"/"}}catch{}return location.origin+al+"/"};var Ht={on:!0,v:null,sub:null,busy:0},gd=n=>(/^fr/i.test(n.lang)?10:0)+(/fr[-_]FR/i.test(n.lang)?3:0)+(/natural|neural|premium|enhanced/i.test(n.name)?8:0)+(/henri|remy|rémy|thomas|paul|claude/i.test(n.name)?3:0)+(/google/i.test(n.name)?4:0);function Yc(){try{return speechSynthesis.getVoices().filter(n=>/^fr/i.test(n.lang)).sort((n,e)=>gd(e)-gd(n))}catch{return[]}}function xd(){let n=()=>{Ht.v||(Ht.v=Yc()[0]||null)};n();try{speechSynthesis.onvoiceschanged=n}catch{}}var _d=0;async function ze(n,{mood:e="normal",hold:t=.35,fast:i=1}={}){let s=++_d,r=Math.max(1.3,n.length*.064/i);k.meule.mood(e),Ht.sub.textContent=n,Ht.sub.classList.add("on"),$c(!0),k.meule.talk=r;let a,o=new Promise(u=>{a=u}),l=!1,c=Ht.on&&Ht.v&&re.speed===1;if(c)try{(speechSynthesis.speaking||speechSynthesis.pending)&&speechSynthesis.cancel();let u=n.replace(/[«»*]/g,"").replace(/Jean-Raclette/g,"Jean Raclette").match(/[^.!?…]+[.!?…]*/g).map(d=>d.trim()).filter(d=>/[\p{L}\d]/u.test(d));Ht.u=u.map((d,_)=>{let m=new SpeechSynthesisUtterance(d);m.voice=Ht.v,m.lang=Ht.v.lang,m.rate=1.14*i,m.pitch=.82;let y=_===u.length-1;return m.onend=()=>{y&&(l=!0,a())},m.onerror=()=>{l=!0,a()},m}),Ht.u.forEach(d=>speechSynthesis.speak(d))}catch{l=!0,a()}else if(re.speed===1)for(let u=0;u<r;u+=.11)Math.random()<.8&&pe.babil(u);let h=c?await Promise.race([o.then(()=>!1),re.sleep(r*1.9+2)]):await re.sleep(r);if(c&&!l)try{speechSynthesis.cancel()}catch{}return k.meule.talk=0,$c(!1),h||await re.sleep(t),s===_d&&Ht.sub.classList.remove("on"),h}var vd=["Un cornichon","La patate de trop","Ma belle-m\xE8re","Du fromage sur le canap\xE9","C\u2019est la faute du chien","Trois kilos de jambon","Appeler les pompiers","Dormir dans le po\xEAlon","Un pingouin en doudoune","Je pr\xE9f\xE8re ne pas r\xE9pondre","Le wifi de la voisine","Une sieste de 14 heures","Deux raclettes par jour","Mon ex en trottinette"],q_=["Robot Patate","Robot Jambon","Robot Oignon","Robot Tomme","Robot Reblo","Robot Pain","Robot Comt\xE9","Robot Bacon","Robot Poivre"],X_=()=>({w:300,s:Array.from({length:$s(3,7)},()=>{let n=Ee(60,240),e=Ee(60,240),t=[],i=Ee(6),s=Ee(15,70);for(let r=0;r<22;r++)t.push(Math.round(n+Math.cos(i+r*.3)*s),Math.round(e+Math.sin(i+r*.33)*s));return{c:$s(0,6),b:$s(4,9),p:t}})}),ds={add(){let n=q_.find(t=>!O.players.some(i=>i.name===t));if(!n||O.players.length>=12)return;let e={id:"b"+Math.random().toString(36).slice(2,7),name:n,color:O.freeColor(),av:null,score:0,on:!0,bot:!0,ready:!0,dossier:{},in:{},ev:[]};return O.players.push(e),O.arrive(e),O.onChange&&O.onChange(),e},fillDossier(n,e){e.forEach(t=>{n.dossier[t.id]=Qe(vd)})},react(n,e){if(e.n==null||!["text","choice","draw"].includes(e.s))return;let t=e.n,i=e.s==="text"?e.items.map(()=>Qe(vd)):e.s==="draw"?X_():Qe(e.opts.filter(s=>!s.dis)).v;re.sleep(Ee(1.5,Math.min(9,Math.max(2,(e.left||12)*.6))),!1).then(()=>O.answer(n,t,i))}};var Wi={envers:{n:"Monde \xE0 l\u2019envers",d:"Son t\xE9l\xE9phone s\u2019affiche la t\xEAte en bas"},savon:{n:"Doigts gras",d:"Ses boutons glissent partout"},brume:{n:"Vapeur de fromage",d:"Son \xE9cran s\u2019embue sans arr\xEAt"},miroir:{n:"Commandes invers\xE9es",d:"Gauche devient droite, haut devient bas"},clavier:{n:"Clavier fondu",d:"Une lettre sur six se transforme"},pinceau:{n:"Gros pinceau",d:"Il dessine avec un \xE9norme pinceau"}},$_=1,O={players:[],log:[],stat:{},drawings:[],cur:null,vip:null,phase:"lobby",opts:{voice:!0},P(n){return this.players.find(e=>e.id===n)},here(){return this.players.filter(n=>(n.on||n.bot)&&n.ready)},st(n,e,t=1){var s,r;let i=(s=this.stat)[r=n.id]||(s[r]={});i[e]=(i[e]||0)+t},onIn(n){let e=this.P(n);e||(e={id:n,name:"",color:this.freeColor(),av:null,score:0,on:!0,bot:!1,ready:!1,dossier:{},in:{},ev:[]},this.players.push(e)),e.on=!0,this.elect(),e.ready?this.resend(e):Vt.send(n,{k:"who",color:e.color}),this.onChange&&this.onChange()},onOut(n){let e=this.P(n);e&&(e.on=!1,e.in={},this.elect(),e.ready||(this.players=this.players.filter(t=>t!==e)),this.check(),this.onChange&&this.onChange())},freeColor(){let n=new Set(this.players.map(e=>e.color));for(let e=0;e<12;e++)if(!n.has(e))return e;return $s(0,11)},elect(){let n=this.P(this.vip);if(!n||!n.on||!n.ready){let e=this.players.find(t=>t.on&&t.ready&&!t.bot);this.vip=e?e.id:null,e&&this.resend(e)}},msg(n,e){let t=this.P(n);if(!(!t||!e))if(e.k==="hi"){let i=!t.ready,s=String(e.name||"").replace(/\s+/g," ").trim().slice(0,12)||"Joueur",r=a=>this.players.some(o=>o!==t&&o.ready&&o.name.toLowerCase()===a.toLowerCase());if(r(s)){let a=2;for(;r(s+" "+a);)a++;s+=" "+a}if(t.name=s,typeof e.av=="string"&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(e.av)&&e.av.length<9e4&&(t.av=e.av),t.ready=!0,i)this.arrive(t);else{let a=k.chars.get(n);a&&a.setAvatar(t.av),H.tag(t)}this.elect(),this.resend(t),this.onChange&&this.onChange()}else if(e.k==="x")typeof e.x=="number"&&(t.in.x=Hi(e.x,-1,1)),typeof e.y=="number"&&(t.in.y=Hi(e.y,-1,1)),"h"in e&&(t.in.h=!!e.h),e.tap&&t.ev.push(e.tap);else if(e.k==="a")this.answer(t,e.n,e.v);else if(e.k==="dr")this.cur&&this.cur.n===e.n&&this.cur.draft.set(t.id,e.v);else if(e.k==="re")this.react(t,e.e);else if(e.k==="dos"){for(let i in e.v||{}){let s=String(e.v[i]||"").trim().slice(0,90);s?t.dossier[i]=s:delete t.dossier[i]}this.onChange&&this.onChange()}else e.k==="vip"&&n===this.vip&&this.onVip&&this.onVip(e.a,e.v)},arrive(n){let e=k.add(n);if(H.tag(n),!n.score&&this.phase!=="lobby"){let t=this.here().filter(i=>i!==n).map(i=>i.score);n.score=t.length?Math.min(...t):0}if(this.phase==="jeu"){e.place(0,2),e.root.visible=!1;return}e.pos.set(Ee(-4,4),9,2),e.set("fall"),pe.chute(),setTimeout(()=>pe.boing(),800),setTimeout(()=>{this.phase!=="jeu"&&this.line()},900)},line(n){k.row(this.players.filter(e=>e.ready).map(e=>e.id),n)},kick(n){Vt.kick(n),this.players=this.players.filter(e=>e.id!==n),k.remove(n),H.untag(n),this.elect(),this.check(),this.onChange&&this.onChange()},ui(n,e){n.ui=e,this.resend(n)},uiAll(n,e=this.players){for(let t of e)this.ui(t,typeof n=="function"?n(t):n)},resend(n){if(!n.ready)return;let e=n.ui||{s:"wait",title:"Regarde la t\xE9l\xE9"},t={k:"ui",d:{...e,left:e.end?Math.max(0,e.end-re.t):void 0},me:{n:n.name,c:n.color,s:Math.round(n.score),r:this.rank(n),vip:n.id===this.vip,cur:n.curse||null,ph:this.phase}};n.bot?ds.react(n,e):Vt.send(n.id,t)},rank(n){return 1+this.players.filter(e=>e.ready&&e.score>n.score).length},wait(n=this.players,e="Regarde la t\xE9l\xE9",t=""){for(let i of n)this.ui(i,{s:"wait",title:e,sub:t,react:!0})},ask(n,e,{time:t=30,onAns:i,early:s=!0,minimum:r=0}={}){n=n.filter(l=>this.players.includes(l));let a=++$_,o=re.t+t;return new Promise(l=>{let c=this.cur={n:a,l:n,res:new Map,draft:new Map,ok:l,onAns:i,early:s,t0:re.t,minimum:r};H.timer(o,t);for(let u of n)this.ui(u,{...e(u),n:a,end:o});let h=()=>{if(this.cur===c){if(re.t>=o)return this.flush();if(s&&c.wantEnd&&re.t>=c.t0+r)return this.close();requestAnimationFrame(h)}};requestAnimationFrame(h),this.check()})},answer(n,e,t){let i=this.cur;if(!i||i.n!==e||!i.l.includes(n)||i.res.has(n.id))return;i.res.set(n.id,t);let s={s:"wait",title:"C\u2019est envoy\xE9",sub:"Regarde la t\xE9l\xE9",react:!0};n.ui=s,n.bot||this.resend(n),pe.pop(),i.onAns&&i.onAns(n,t),this.check()},check(){let n=this.cur;n&&(n.l.every(e=>n.res.has(e.id)||!(e.on||e.bot)||!this.players.includes(e))?n.wantEnd=!0:n.wantEnd=!1)},async flush(){let n=this.cur;if(!n||n.fl)return;n.fl=!0;let e=n.l.filter(t=>!n.res.has(t.id)&&t.on&&!t.bot);if(e.length&&(Vt.send(e.map(t=>t.id),{k:"flush",n:n.n}),await re.sleep(.7,!1)),this.cur===n){for(let t of n.l)!n.res.has(t.id)&&n.draft.has(t.id)&&n.res.set(t.id,n.draft.get(t.id));this.close()}},close(){let n=this.cur;if(n){this.cur=null,H.timer(0);for(let e of n.l)e.ui&&e.ui.n===n.n&&this.ui(e,{s:"wait",title:"Regarde la t\xE9l\xE9",react:!0});n.ok(n.res)}},skip(){try{speechSynthesis.cancel()}catch{}this.cur?this.flush():re.skip()},buzz(n,e){n.on&&!n.bot&&Vt.send(n.id,{k:"buzz",ms:e})},toast(n,e){n.on&&!n.bot&&Vt.send(n.id,{k:"toast",txt:e})},give(n,e){n.score=Math.max(0,n.score+e),n.gain=(n.gain||0)+e},react(n,e){let t=performance.now();if(t-(n.lastR||0)<260)return;n.lastR=t;let i=k.chars.get(n.id);if(!(!i||this.noReact))if(e.k==="tomate"||e.k==="cornichon"){let s=this.P(e.to),r=s&&k.chars.get(s.id);if(!r||!r.root.visible)return;this.st(n,"lance"),this.st(s,"touche"),pe.woosh(),k.lance(e.k,{x:i.pos.x,y:i.pos.y+1.6,z:i.pos.z+.3},()=>({x:r.pos.x,y:r.pos.y+1.7,z:r.pos.z+.2}),()=>{pe.splat(),r.jump(2.4),r.cur.tilt=Ee(-.6,.6),r.cur.sq=.7;let a=k.project(r.pos.x,r.pos.y+1.7,r.pos.z);this.splat(a,e.k),!s.bot&&s.on&&Vt.send(s.id,{k:"hit",e:e.k,by:n.name})})}else e.k==="emo"&&/^(😂|👏|😱|❤️|💀|🔥)$/u.test(e.v)&&H.bulle(n.id,e.v,1.4)},splat(n,e){let t=document.createElement("div");t.className="splat "+e,t.style.left=n.x+"%",t.style.top=n.y+"%",t.style.setProperty("--r",Ee(360)+"deg"),document.querySelector("#labels").append(t),setTimeout(()=>t.remove(),1500)}};var wi=12,fs=-11,ol;function Y_(){if(ol)return ol;let n=new ut;k.s.add(n),ol=n;let e=i=>new It({color:i}),t=new Xe(new Rn(15.5,.3,wi-fs+7),e("#D9A566"));t.position.set(0,-.13,(wi+fs)/2),t.receiveShadow=!0,n.add(t);for(let i=0;i<9;i++){let s=new Xe(new Rn(15.5,.02,.07),e("#B9834A"));s.position.set(0,.03,wi-i*(wi-fs)/8),n.add(s)}for(let i=0;i<16;i++)for(let s=0;s<2;s++){let r=new Xe(new Rn(.97,.03,.6),e((i+s)%2?Le.vertN:Le.creme));r.position.set(-7.27+i*.97,.03,fs-s*.6),n.add(r)}return ol}var yd={id:"soleil",name:"1, 2, 3, raclette !",short:"Avance quand il ne regarde pas",min:2,action:!0,curses:["envers","savon","brume"],rules:"Reste appuy\xE9 pour courir vers moi quand je suis retourn\xE9. Quand je dis \xAB raclette \xBB, plus un geste, sinon tu recules. Et tu as deux poussettes : si tu pousses quelqu\u2019un pendant que je regarde, c\u2019est lui qui se fait choper.",async run(n){let e=n(),t=Y_();t.visible=!0,k.sets.table.visible=!1,k.meule.go("course"),k.meule.turnSpeed=13,H.tagsMode("tete");let i=k.meule,s=Math.min(1.5,13.4/Math.max(1,e.length-1)),r=e.map((A,C)=>{let R=k.chars.get(A.id);return R.free=!0,R.floor=0,R.goal=null,R.pos.set((C-(e.length-1)/2)*s,0,wi),R.wantYaw=Math.PI,R.lockHead=!1,R.set("idle"),A.ev=[],A.in={},H.tag(A),{p:A,c:R,v:0,stun:0,push:2,forced:0,fin:0,rt:Ee(.12,.42),nerve:Ee(.4,1)}});k.chars.forEach((A,C)=>{e.some(R=>R.id===C)||(A.root.visible=!1)}),k.cam([0,6.2,20.6],[0,2.4,-1],40,3),k.cut();let a=A=>({s:"pad",kind:"run",b1:"COURIR",b2:`POUSSER (${A.push})`,b2off:A.push<=0,title:"Reste appuy\xE9 pour courir"});r.forEach(A=>O.ui(A.p,a(A)));let o=!1,l=0,c=!1,h=[],u="",d=re.t,_,m=new Promise(A=>{_=A}),y=A=>{A.stun=1.5,A.v=0,A.forced=0,A.back=5.5,A.c.set("scared"),pe.buzz(),O.st(A.p,"grille"),H.bulle(A.p.id,"Grill\xE9 !",1.5),i.look(Hi(A.c.pos.x/6,-1,1),-.6),A.p.bot||O.buzz(A.p,200),A.by&&re.t-A.byT<1.2&&(H.bulle(A.by.id,"Hi hi hi",1.6),O.st(A.by,"traitre"),O.log.push({t:"pousse",id:A.by.id,v:A.p.id}))},g=A=>{let C=wi;for(let f of r){let x=f.c,b=f.p;if(f.fin){x.wantYaw=0;continue}b.bot&&(b.in.h=!o&&re.t-(f.seen||0)>f.rt||o&&re.t-o<f.rt*(Math.random()<.5?1:1.2),o?f.seen=0:f.seen=f.seen||re.t,o&&f.push&&Math.random()<A*.16&&b.ev.push(2)),f.stun-=A,f.forced-=A;let w=f.forced>0||b.in.h&&f.stun<=0&&(b.on||b.bot);for(f.v+=((w?f.forced>0?2.7:1.62:0)-f.v)*Math.min(1,A*(w?9:16));b.ev.length;)if(b.ev.shift()===2&&f.push>0&&f.stun<=0){let L=null,P=3.6;for(let N of r){if(N===f||N.fin||N.stun>0)continue;let B=Math.hypot(N.c.pos.x-x.pos.x,N.c.pos.z-x.pos.z);B<P&&(P=B,L=N)}L?(f.push--,L.forced=.75,L.by=b,L.byT=re.t,x.set("point"),f.pt=.5,pe.woosh(),pe.boing(),H.bulle(L.p.id,"H\xE9 !",1),O.st(b,"pousse"),O.ui(b,a(f))):O.toast(b,"Personne \xE0 port\xE9e")}if(f.back>0){let M=Math.min(f.back,A*9);f.back-=M,x.pos.z=Math.min(wi,x.pos.z+M),x.set("fall")}else x.pos.z-=f.v*A,f.pt-=A,f.stun>0?x.set("scared"):f.pt>0?x.set("point"):f.v>.4?x.set("run",.55+f.v/5):x.set(o?"freeze":"idle"),o&&re.t-o>l&&f.v>.42&&f.stun<=0&&y(f);if(x.wantYaw=Math.PI,C=Math.min(C,x.pos.z),x.pos.z<=fs){f.fin=h.push(f),x.pos.z=fs-1.2,x.set("cheer"),pe.bon(),k.burst(x.pos.x,1.6,x.pos.z,40);let M=Math.max(350,900-(f.fin-1)*130);O.give(b,M),H.tag(b,{txt:"+"+M,st:"up"}),O.ui(b,{s:"wait",title:"Arriv\xE9 !",sub:`+${M} points`,react:!0}),f.fin===1&&O.st(b,"sprint")}}let R=Math.max(...r.map(f=>f.c.pos.z)),S=R-C;k.gp.set(0,6+S*.16,R+8.6),k.gl.set(0,2.4,R-13),k.lam=1.6,!c&&(h.length>=Math.max(1,Math.ceil(r.length*.6))||re.t-d>125)&&(c=!0,_())};k.updaters.add(g),i.gturn=Math.PI,await re.sleep(.6,!1);let p=0;(async()=>{for(;!c;){o=!1,r.forEach(f=>{f.seen=0}),i.gturn=Math.PI,i.mood("normal"),$e("action");let A=Math.max(.9,Ee(1.5,4.4)-p*.12),C=["Un\u2026","Deux\u2026","Trois\u2026"];for(let f=0;f<3&&!c;f++)if(H.panel(`<div class="cry">${C[f]}</div>`,"mid haut"),pe[f%2?"tac":"tic"](),i.talk=.3,await re.sleep(A/3*Ee(.6,1.4),!1),c)return;if(c||p>1&&Math.random()<.22&&(i.gturn=Math.PI*.62,pe.woosh(),await re.sleep(.5,!1),c||(i.gturn=Math.PI,await re.sleep(Ee(.3,.9),!1),c)))break;l=.42,o=re.t,i.gturn=0,i.mood("choc"),$e(null),pe.stab(),H.panel('<div class="cry rouge">Raclette !</div>',"mid haut"),i.look(0,-.4);let R=Ee(1.5,3.1),S=re.t;for(;re.t-S<R&&!c;)i.look(Math.sin((re.t-S)*3)*1,-.6),await re.sleep(.08,!1);p++}})(),await m,$e(null),k.updaters.delete(g),i.gturn=0,H.clear();for(let A of r)if(!A.fin){let C=Math.round(300*Hi((wi-A.c.pos.z)/(wi-fs),0,1));O.give(A.p,C),C&&H.tag(A.p,{txt:"+"+C,st:"up"})}O.wait(e),pe.tada();let v=[...r].sort((A,C)=>(O.stat[C.p.id]?.grille||0)-(O.stat[A.p.id]?.grille||0))[0];await ze(h[0]?`${h[0].p.name} arrive en premier ! ${O.stat[v.p.id]?.grille>1?`Et ${v.p.name} s\u2019est fait griller ${O.stat[v.p.id].grille} fois.`:""}`:"Personne n\u2019est arriv\xE9. Vous \xEAtes trop lourds, c\u2019est la raclette.",{mood:"content",hold:1}),t.visible=!1,k.sets.table.visible=!0,i.turnSpeed=0,i.go("centre"),k.chars.forEach(A=>{A.free=!1,A.lockHead=!0,A.wantYaw=0,A.root.visible=!0,A.pos.y=0}),H.tagsMode("pied"),O.line({walk:!1}),k.view("centre"),k.cut()}};var Md=["La pire chose \xE0 entendre pendant une raclette : \xAB ___ \xBB","Le vrai pr\xE9nom de {j}, c\u2019est ___","Si {j} \xE9tait un fromage, ce serait ___","Le slogan de la nouvelle appli de {j} : \xAB ___ \xBB","Dans le frigo de {j}, on a retrouv\xE9 ___","Le pire cadeau de No\xEBl possible : ___","Ce que le P\xE8re No\xEBl pense vraiment de {j} : \xAB ___ \xBB","La police a arr\xEAt\xE9 {j} parce que ___","Le nouvel ingr\xE9dient interdit dans la raclette : ___","{j} a \xE9t\xE9 vir\xE9 de la salle de sport parce que ___","Le titre de l\u2019autobiographie de {j} : \xAB ___ \xBB","La derni\xE8re recherche internet de {j} : \xAB ___ \xBB","Le super-pouvoir le plus nul du monde : ___","Une nouvelle \xE9preuve olympique o\xF9 {j} aurait l\u2019or : ___","Ce que ton chien raconte sur toi : \xAB ___ \xBB","La pire phrase pour commencer un expos\xE9 : \xAB ___ \xBB","L\u2019excuse de {j} pour arriver en retard : \xAB ___ \xBB","Le mot de passe de {j}, c\u2019est s\xFBrement ___","Le prochain film Netflix sur {j} s\u2019appelle \xAB ___ \xBB","Un message vocal de {j} dure 8 minutes. Il parle de ___","La chose la plus louche \xE0 dire dans un ascenseur : \xAB ___ \xBB","Le nom du groupe de musique de {j} : ___","Un prof \xE9crit sur le bulletin de {j} : \xAB ___ \xBB","Le pire parfum de chips jamais invent\xE9 : ___","En 2050, {j} sera connu pour ___","Le pire nom pour un restaurant de raclette : ___","Le vrai secret de la muscu de {j} : ___","La pire chose \xE0 crier dans une biblioth\xE8que : \xAB ___ \xBB","{j} ouvre une cha\xEEne YouTube sur ___","Si les patates pouvaient parler, elles diraient \xAB ___ \xBB","La r\xE8gle num\xE9ro un chez {j} : ___","La vraie raison pour laquelle les dinosaures ont disparu : ___","Ce que {j} crie quand il perd \xE0 un jeu vid\xE9o : \xAB ___ \xBB","Le pire conseil de s\xE9duction : \xAB ___ \xBB","Le tatouage que {j} regrettera : ___","La notification la plus stressante du monde : \xAB ___ \xBB","Pour survivre \xE0 une apocalypse zombie, {j} emporte seulement ___","Un extraterrestre rencontre {j} et repart en disant \xAB ___ \xBB","Le pire endroit pour perdre son t\xE9l\xE9phone : ___","Le plat signature de {j} : ___","On sait que {j} ment quand ___","La nouvelle loi vot\xE9e par {j} pr\xE9sident : ___","Le pire nom pour un chat : ___","Ce qu\u2019il ne faut jamais dire \xE0 sa m\xE8re un 24 d\xE9cembre : \xAB ___ \xBB","La fonction cach\xE9e de l\u2019appareil \xE0 raclette : ___","Le pire compliment du monde : \xAB ___ \xBB","{j} a mis une \xE9toile \xE0 ce restaurant. Son avis : \xAB ___ \xBB","Le GPS de {j} finit toujours par dire \xAB ___ \xBB","Le nouveau m\xE9tier de {j} : testeur de ___","La chanson pr\xE9f\xE9r\xE9e de {j} parle de ___","Une raison acceptable de quitter une raclette avant la fin : ___","La bio de {j} sur une appli de rencontre pour pingouins : \xAB ___ \xBB","Le premier truc que {j} ferait en \xE9tant invisible : ___","Le pire th\xE8me pour un anniversaire : ___","La phobie secr\xE8te de {j} : ___","Le message d\u2019erreur que {j} afficherait s\u2019il \xE9tait un ordinateur : \xAB ___ \xBB"],Sd=["Demain, les journaux titreront : \xAB Raclette historique : ___ \xBB","Le mot de la fin de cette raclette : \xAB ___ \xBB","La nouvelle devise de ce groupe d\u2019amis : \xAB ___ \xBB","Ce groupe d\u2019amis serait banni d\u2019un camping pour ___","Si on lan\xE7ait une entreprise tous ensemble, elle vendrait ___","Notre groupe a sa statue. En dessous, il est \xE9crit \xAB ___ \xBB","La r\xE8gle num\xE9ro un de notre prochain voyage : ___","L\u2019avis laiss\xE9 par les voisins sur cette soir\xE9e : \xAB ___ \xBB","Le film sur notre bande s\u2019appellerait \xAB ___ \xBB","Dans 30 ans, on se retrouvera et on dira \xAB ___ \xBB"],bd=["mangerait le plus de raclette sans s\u2019arr\xEAter ?","finirait la derni\xE8re tranche sans rien dire ?","survivrait le moins longtemps sur une \xEEle d\xE9serte ?","r\xE9pond \xAB j\u2019arrive \xBB alors qu\u2019il est encore sous la douche ?","laisserait un vocal de dix minutes ?","pourrait devenir c\xE9l\xE8bre par accident ?","se perdrait dans un centre commercial ?","pleure devant un dessin anim\xE9 ?","ferait le pire coloc ?","serait le meilleur espion ?","a le plus de chances de devenir millionnaire ?","d\xE9penserait son premier salaire en une journ\xE9e ?","parlerait \xE0 un cambrioleur pour devenir son ami ?","laisse le plus souvent les gens en \xAB vu \xBB ?","mentirait le mieux \xE0 un d\xE9tecteur de mensonges ?","chante faux avec le plus de confiance ?","aurait besoin d\u2019un tuto pour cuire des p\xE2tes ?","s\u2019endormirait pendant un film d\u2019action ?","trouverait une excuse g\xE9niale \xE0 8 h du matin ?","tomberait en premier dans un film d\u2019horreur ?","gagnerait une \xE9mission de survie ?","adopterait un animal bizarre ?","demanderait \xAB c\u2019est quoi les r\xE8gles ? \xBB \xE0 la fin du jeu ?","triche l\xE0, maintenant, tout de suite ?","ferait le meilleur pr\xE9sident ?","renverse toujours quelque chose \xE0 table ?","dirait \xAB le dernier et j\u2019arr\xEAte \xBB dix fois de suite ?","pourrait se battre contre une oie et perdre ?","garderait un secret le moins longtemps ?","\xE9crirait un avis d\u2019une \xE9toile pour un sandwich ?","pourrait vendre du sable dans le d\xE9sert ?","rate son bus tous les jours ?","se prendrait une porte vitr\xE9e ?","a l\u2019algorithme le plus louche ?","gagnerait un concours de sieste ?","dirait oui \xE0 une id\xE9e stupide sans r\xE9fl\xE9chir ?","partirait au bout du monde sur un coup de t\xEAte ?","est le vrai chef de cette bande ?"],ps=[{id:"d1",q:"Le truc le plus d\xE9bile que tu as fait cette ann\xE9e ?",t:"Le truc le plus d\xE9bile fait cette ann\xE9e",ph:"Assume"},{id:"d2",q:"Un aliment que tu d\xE9testes alors que tout le monde adore ?",t:"Un aliment d\xE9test\xE9 en secret",ph:"M\xEAme la raclette ?"},{id:"d3",q:"Ton talent inutile ?",t:"Un talent parfaitement inutile",ph:"Imiter une mouette\u2026"},{id:"d4",q:"La chanson que tu \xE9coutes en cachette ?",t:"La chanson \xE9cout\xE9e en cachette",ph:"Titre ou artiste"},{id:"d5",q:"Ta plus grosse honte en public (version racontable) ?",t:"Une grosse honte en public",ph:"Version racontable"},{id:"d6",q:"Le m\xE9tier que tu voulais faire \xE0 6 ans ?",t:"Le m\xE9tier r\xEAv\xE9 \xE0 6 ans",ph:"Astronaute, dinosaure\u2026"},{id:"d7",q:"Un truc que tu fais quand personne ne regarde ?",t:"Un truc fait quand personne ne regarde",ph:"Racontable, hein"},{id:"d8",q:"Le pire achat de ta vie ?",t:"Le pire achat d\u2019une vie",ph:"Et \xE7a co\xFBtait combien ?"},{id:"d9",q:"Ta peur la plus ridicule ?",t:"Une peur ridicule",ph:"Les pigeons ?"},{id:"d10",q:"Le mensonge que tu sors le plus souvent ?",t:"Le mensonge le plus utilis\xE9",ph:"\xAB J\u2019ai pas vu ton message \xBB"},{id:"d11",q:"Ta combinaison alimentaire la plus bizarre ?",t:"Une combinaison alimentaire bizarre",ph:"Chips + chocolat\u2026"},{id:"d12",q:"Si tu gagnais 10 000 \u20AC ce soir, premi\xE8re d\xE9pense ?",t:"Premi\xE8re d\xE9pense avec 10 000 \u20AC",ph:"Sois honn\xEAte"}],wd=[{c:"un animal",w:["une girafe","un poulpe","un h\xE9risson","un pingouin","un escargot","une chauve-souris","un crabe","un \xE9l\xE9phant"]},{c:"quelque chose qui se mange",w:["une raclette","un hamburger","des sushis","une b\xFBche de No\xEBl","un kebab","une glace","des spaghettis","une pizza"]},{c:"un m\xE9tier",w:["un pompier","un dentiste","un astronaute","un magicien","un coiffeur","un pirate","un DJ","un facteur"]},{c:"un lieu",w:["une plage","un volcan","une f\xEAte foraine","une salle de sport","une station de ski","un h\xF4pital","un cin\xE9ma","le m\xE9tro"]},{c:"un objet de la maison",w:["un aspirateur","des toilettes","un grille-pain","un s\xE8che-cheveux","une machine \xE0 laver","un parapluie","une \xE9chelle","un r\xE9veil"]},{c:"un moyen de transport",w:["une trottinette","un sous-marin","un h\xE9licopt\xE8re","un tra\xEEneau","une montgolfi\xE8re","un tracteur","un scooter","une fus\xE9e"]},{c:"un truc de No\xEBl",w:["un bonhomme de neige","le P\xE8re No\xEBl","un sapin","un renne","une chemin\xE9e","des chaussettes accroch\xE9es","un lutin","un cadeau rat\xE9"]},{c:"un sport",w:["la boxe","le surf","le ski","la muscu","le foot","le basket","l\u2019escalade","le ping-pong"]},{c:"une cr\xE9ature",w:["un fant\xF4me","une sir\xE8ne","un dragon","un zombie","un vampire","une licorne","un robot","un extraterrestre"]},{c:"une gal\xE8re",w:["rater son bus","marcher dans un truc louche","se faire attaquer par un pigeon","renverser son verre","\xEAtre coinc\xE9 dans un ascenseur","avoir 1 % de batterie","glisser sur le verglas","oublier ses cl\xE9s"]}],Td=["Bonsoir la table ! Je suis Jean-Raclette, seize kilos de fromage et z\xE9ro patience.","Bienvenue dans Raclette Royale. Je suis Jean-Raclette, et je sens que vous allez me d\xE9cevoir."];var Ad={id:"qui",name:"Qui de nous ?",short:"Votez pour la bonne personne",min:3,curses:["envers","brume","savon"],rules:"Une question, vingt secondes, un nom. Si tu votes comme la majorit\xE9, tu gagnes. Et si tu votes pour toi et que tu es \xE9lu, \xE7a rapporte double.",async run(n){k.meule.go("cote"),k.view("question"),O.line({state:"think"});for(let e of Ut(bd).slice(0,5)){let t=n();if(t.length<3)return;$e("pense"),H.panel(`<div class="q"><h2 class="big">Qui de nous <span>${et(e)}</span></h2><p class="hint" id="n">Votez sur vos t\xE9l\xE9phones</p></div>`,"side"),H.fit(H.$(".big"),5.2,2.4),t.forEach(u=>{H.tag(u),k.chars.get(u.id).set("think")}),ze(`Qui de nous ${e}`,{mood:Qe(["normal","louche"])});let i=await O.ask(t,u=>({s:"choice",title:`Qui de nous ${e}`,cols:2,opts:t.map(d=>({v:d.id,label:d.name+(d===u?" (toi)":""),c:d.color}))}),{time:20,minimum:2.5,onAns:u=>{H.tag(u,{st:"ok"}),k.chars.get(u.id).set("hand")}}),s=new Map(t.map(u=>[u.id,[]]));for(let[u,d]of i)s.has(d)&&s.get(d).push(O.P(u));let r=[...s].map(([u,d])=>({p:O.P(u),v:d.filter(Boolean)})).filter(u=>u.p&&u.v.length).sort((u,d)=>d.v.length-u.v.length);if(!r.length){await ze("Personne n\u2019a vot\xE9. Bravo le courage.",{mood:"triste"});continue}let a=r[0].v.length,o=r.filter(u=>u.v.length===a);$e("tension"),t.forEach(u=>{H.tag(u),k.chars.get(u.id).set("idle")}),H.panel(`<div class="q small"><h3>Qui de nous ${et(e)}</h3></div><div class="votes">${r.slice(0,4).map(u=>`<div class="vr" data-id="${u.p.id}">${$t(u.p)}<b>${et(u.p.name)}</b><span class="vv">${u.v.map(d=>$t(d,"mini")).join("")}</span></div>`).join("")}</div>`,"side");let l=H.$$(".vr");for(let u of l)u.style.visibility="hidden";pe.roul(),await re.sleep(.6);for(let u=l.length-1;u>=0;u--)l[u].style.visibility="",l[u].classList.add("in"),pe.pop(),await re.sleep(u?.45:.2);o.forEach(u=>{H.$(`[data-id="${u.p.id}"]`).classList.add("win"),k.chars.get(u.p.id).set("cheer")}),pe.tada(),k.burst(k.chars.get(o[0].p.id).pos.x,2.5,2.5,40);for(let[u,d]of i){let _=O.P(u);_&&o.some(m=>m.p.id===d)&&(O.give(_,d===u?240:120),H.tag(_,{txt:d===u?"+240":"+120",st:"up"}),d===u&&O.st(_,"lucide"))}for(let u of o)O.st(u.p,"elu");O.log.push({t:"elu",q:e,id:o[0].p.id,n:a});let c=o[0].p,h=t.length;await ze(o.length>1?`\xC9galit\xE9 ! ${ri(o.slice(0,3).map(u=>u.p.name))}. Battez-vous.`:a===h?`${c.name}, \xE0 l\u2019unanimit\xE9. M\xEAme toi tu as vot\xE9 pour toi.`:Qe([`${c.name}, ${a} voix. Personne n\u2019est surpris.`,`${c.name} ! Le peuple a parl\xE9.`,`C\u2019est ${c.name}. On savait tous.`,`${c.name}, avec ${a} voix. Tu veux dire un mot ? Non.`]),{mood:"content"})}}};var ci=6.2,Wt=2.2,qi=12,ms=Math.PI*2,li;function J_(){if(li)return li;let n=new ut;k.s.add(n);let e=(a,o)=>new It({color:a,...o});li={g:n,w:[],arms:[]};let t=e("#D9812B"),i=e("#F7C948");for(let a=0;a<qi;a++){let o=a/qi*ms,l=new zt(ci,ci,1.1,8,1,!1,o,ms/qi),c=e(a%2?"#FFD564":"#FFCB45"),h=new ut,u=new Xe(l,[t,c,i]);u.receiveShadow=!0,u.castShadow=!0,u.position.y=Wt-.55,h.add(u);for(let d of[0,ms/qi]){let _=new Xe(new Mi(ci-.04,1.09),e("#F2BC36",{side:en}));_.position.set(Math.sin(o+d)*ci/2,Wt-.55,Math.cos(o+d)*ci/2),_.rotation.y=o+d-Math.PI/2,h.add(_)}n.add(h),li.w.push({g:h,mat:c,base:c.color.clone(),a:o,up:!0,t:0})}let s=new Xe(new zt(10.5,10,.5,48),e("#26262c"));s.position.y=.1,s.receiveShadow=!0,n.add(s),li.hot=new Xe(new Tr(0,10,48),new jt({color:"#FF6A1F",transparent:!0,opacity:.55})),li.hot.rotation.x=-Math.PI/2,li.hot.position.y=.37,n.add(li.hot);for(let a of[0,1]){let o=new ut;o.position.y=Wt+.42;let l=new fn(.3,ci-1.5,6,14,20),c=l.attributes.position;for(let u=0;u<c.count;u++){let d=c.getY(u),_=1+.1*Math.sin(d*6+Math.atan2(c.getZ(u),c.getX(u))*3);c.setXYZ(u,c.getX(u)*_,d,c.getZ(u)*_)}l.computeVertexNormals(),l.rotateX(Math.PI/2),l.translate(0,0,(ci-1.5)/2+.8);let h=new Xe(l,e("#5F8F2B"));h.castShadow=!0,o.add(h),n.add(o),li.arms.push({p:o,a:a*Math.PI,w:0})}let r=new Xe(new Et(.75,18,14),e("#E3B768"));return r.position.y=Wt+.3,r.castShadow=!0,n.add(r),li}var Jc=(n,e)=>Math.floor((Math.atan2(n,e)+ms)%ms/ms*qi)%qi,Cd={id:"arene",name:"La meule qui fond",short:"Reste dessus. Pousse les autres.",min:2,action:!0,curses:["miroir","savon","envers"],rules:"Vous \xEAtes sur une meule qui fond. Les parts tombent dans le po\xEAlon une par une. Joystick pour courir, SAUT pour \xE9viter les cornichons g\xE9ants, et CHARGE pour pousser les copains. Le dernier debout gagne.",async run(n){let e=J_();k.view("large");let t=[k.sets.table];t.forEach(i=>{i.visible=!1}),e.g.visible=!0,k.meule.go("haut"),H.tagsMode("tete");try{for(let i=0;i<3;i++){let s=n();if(s.length<2)return;e.w.forEach(v=>{v.up=!0,v.t=0,v.g.visible=!0,v.g.position.y=0,v.g.rotation.set(0,0,0),v.mat.color.copy(v.base)}),e.arms[0].w=.75,e.arms[1].w=0,e.arms[0].a=0,e.arms[1].a=Math.PI,e.arms[1].p.visible=!1,e.arms[0].p.visible=!0,k.cam([0,13.2,14.6],[0,1.7,.6],38,3);let r=0,a=s.map((v,A)=>{let C=A/s.length*ms+.2,R=k.chars.get(v.id);return R.free=!0,R.floor=Wt,R.goal=null,R.pos.set(Math.sin(C)*4.1,Wt,Math.cos(C)*4.1),R.wantYaw=R.yaw=C+Math.PI,R.set("idle"),R.root.visible=!0,v.ev=[],v.in={},H.tag(v),{p:v,c:R,vx:0,vz:0,vy:0,cd:0,dash:0,stun:0,alive:!0,ai:0,hit:null,hitT:-9}});k.chars.forEach((v,A)=>{s.some(C=>C.id===A)||(v.root.visible=!1)});let o={s:"pad",kind:"stick",b1:"SAUT",b2:"CHARGE",title:"Reste sur le fromage"};O.uiAll(o,s),$e("action"),H.panel(`<div class="cry">Manche ${i+1} sur 3</div>`,"mid"),pe.ding(),await re.sleep(1.1,!1);for(let v of["3","2","1"])H.panel(`<div class="cry num">${v}</div>`,"mid"),pe.tic(),await re.sleep(.65,!1);H.panel('<div class="cry">Poussez !</div>',"mid"),pe.tada(),setTimeout(()=>H.clear(),700);let l=re.t,c=[],h=7,u=a.length,d,_=new Promise(v=>{d=v}),m=v=>{v.alive=!1,u--,c.push(v),pe.splat(),pe.fonte(),k.burst(v.c.pos.x,.8,v.c.pos.z,26,5),k.shake=.8,v.c.root.visible=!1,H.tags.get(v.p.id).hide=!0,O.st(v.p,"plouf"),c.length===1&&O.st(v.p,"premier"),v.hit&&re.t-v.hitT<3&&v.hit!==v.p&&(O.give(v.hit,60),O.st(v.hit,"ko"),H.bulle(v.hit.id,`+60 ${v.p.name} dans le po\xEAlon`,1.8),v.p.bot||O.log.push({t:"ko",id:v.hit.id,v:v.p.id})),O.ui(v.p,{s:"pad",kind:"tap",b1:"POUSSE LES CORNICHONS",title:"Tu as fondu. Venge-toi : tapote pour les acc\xE9l\xE9rer !"}),v.p.ev=[]},y=v=>{let A=re.t-l,C=A>0;if(e.hot.material.opacity=.45+Math.sin(re.t*5)*.12,A>h){let S=e.w.filter(f=>f.up&&!f.t);if(S.length>3){let f=Qe(S);if(f.t=re.t,pe.tac(),A>26&&S.length>5){let x=Qe(S.filter(b=>b!==f));x.t=re.t}}h=A+Math.max(2.6,5-A*.05)}for(let S of e.w)if(S.t){let f=re.t-S.t;if(S.up){let x=Math.sin(f*14)>0;S.mat.color.set(x?"#FF7A2B":"#FFE08A"),S.g.position.y=Math.sin(f*40)*.03,f>2.3&&(S.up=!1,S.vy=0,pe.fonte(),k.shake=.5)}else S.g.visible&&(S.vy+=14*v,S.g.position.y-=S.vy*v,S.g.position.y<-4&&(S.g.visible=!1))}A>14&&!e.arms[1].p.visible&&(e.arms[1].p.visible=!0,e.arms[1].w=-.55,e.arms[1].a=e.arms[0].a+Math.PI),r=Math.max(0,r-v*.25);let R=1+A*.018+r;for(let S of e.arms)S.p.visible&&(S.a+=S.w*R*v*1.35,S.p.rotation.y=S.a);for(let S of a){let f=S.p,x=S.c;if(!S.alive){r=Math.min(.9,r+f.ev.length*.035),f.ev.length=0,f.bot&&Math.random()<v&&(r+=.02);continue}f.bot&&Z_(S,a,e,v),f.on||f.bot||(f.in={});let b=f.in.x||0,w=f.in.y||0,M=Math.hypot(b,w);M>1&&(b/=M,w/=M),S.cd-=v,S.dash-=v,S.stun-=v;let L=x.pos.y<=Wt+.001&&e.w[Jc(x.pos.x,x.pos.z)].up&&Math.hypot(x.pos.x,x.pos.z)<ci+.1;for(;f.ev.length;){let B=f.ev.shift();if(B===1&&L&&S.vy<=0&&(S.vy=6.7,pe.boing()),B===2&&S.cd<=0){S.cd=1.5,S.dash=.24;let G=M>.2?Math.atan2(b,w):x.wantYaw;S.vx=Math.sin(G)*11,S.vz=Math.cos(G)*11,x.wantYaw=G,pe.woosh()}}if(S.stun<=0&&S.dash<=0){let B=L?34:14;S.vx+=b*B*v,S.vz+=w*B*v;let G=Math.hypot(S.vx,S.vz),U=4.7;if(G>U){let Y=Math.max(U/G,1-6*v);S.vx*=Y,S.vz*=Y}M<.15&&L&&(S.vx*=1-Math.min(1,9*v),S.vz*=1-Math.min(1,9*v))}else S.vx*=1-1.6*v,S.vz*=1-1.6*v;x.pos.x+=S.vx*v,x.pos.z+=S.vz*v;let P=Math.hypot(x.pos.x,x.pos.z);P<1.05&&x.pos.y<Wt+1&&(x.pos.x*=1.05/(P||.01),x.pos.z*=1.05/(P||.01)),S.vy-=17*v,x.pos.y+=S.vy*v;let N=P<ci+.1&&e.w[Jc(x.pos.x,x.pos.z)].up;if(N&&x.pos.y<=Wt&&x.pos.y>Wt-.7&&(x.pos.y=Wt,S.vy<-3&&(x.cur.sq=.75),S.vy=0),x.floor=N?Wt:-9,!N&&x.pos.y<Wt-.5&&!S.cry&&(S.cry=1,pe.chute()),x.pos.y<.5){m(S);continue}x.pos.y>=Wt&&(S.cry=0),M>.15&&S.dash<=0&&(x.wantYaw=Math.atan2(b,w)),x.set(x.pos.y<Wt-.3||S.stun>0?"fall":S.dash>0?"dash":x.pos.y>Wt+.1?"cheer":M>.15?"run":"idle");for(let B of e.arms){if(!B.p.visible||x.pos.y>Wt+.62||S.stun>.2||P<1||P>ci+.3)continue;let G=Math.atan2(x.pos.x,x.pos.z),U=G-B.a;if(U=Math.atan2(Math.sin(U),Math.cos(U)),Math.abs(U)*P<.62){let Y=Math.sign(B.w),$=Math.cos(G)*Y,te=-Math.sin(G)*Y;S.vx=$*7+x.pos.x/P*4.2,S.vz=te*7+x.pos.z/P*4.2,S.vy=4.6,S.stun=.55,S.hit=S.hit&&re.t-S.hitT<1?S.hit:null,pe.choc(),O.st(f,"cornichon"),f.bot||O.buzz(f,60)}}}for(let S=0;S<a.length;S++)for(let f=S+1;f<a.length;f++){let x=a[S],b=a[f];if(!x.alive||!b.alive)continue;let w=b.c.pos.x-x.c.pos.x,M=b.c.pos.z-x.c.pos.z,L=Math.hypot(w,M)||.01;if(L<.86&&Math.abs(x.c.pos.y-b.c.pos.y)<1.2){let P=w/L,N=M/L,B=(.86-L)/2;x.c.pos.x-=P*B,x.c.pos.z-=N*B,b.c.pos.x+=P*B,b.c.pos.z+=N*B;for(let[G,U,Y]of[[x,b,1],[b,x,-1]])G.dash>0&&!(U.stun>.25)&&(U.vx=P*Y*9.5,U.vz=N*Y*9.5,U.vy=2.6,U.stun=.45,U.hit=G.p,U.hitT=re.t,G.dash=0,G.vx*=.2,G.vz*=.2,pe.choc(),k.shake=Math.max(k.shake,.45),U.p.bot||O.buzz(U.p,90))}}(u<=1||A>80)&&d()};k.updaters.add(y),await _,k.updaters.delete(y),O.uiAll({s:"wait",title:"Regarde la t\xE9l\xE9",react:!0},s);let g=a.filter(v=>v.alive),p=[...g,...c.reverse()];p.forEach((v,A)=>{let C=v.alive?350:Math.round(300*(1-A/p.length));C>0&&O.give(v.p,C),v.g=C}),g.forEach(v=>{v.c.set("cheer"),v.c.wantYaw=0,O.st(v.p,"survie")}),$e(null),pe.tada(),g[0]&&(k.cam([g[0].c.pos.x*.8,Wt+3.2,g[0].c.pos.z+6.5],[g[0].c.pos.x,Wt+1.2,g[0].c.pos.z],38,3),k.confetti(80,g[0].c.pos.x,6,g[0].c.pos.z,3)),H.panel(`<div class="cry">${g.length===1?g[0].p.name.replace(/</g,"")+" !":g.length?"Survivants !":"Tous fondus !"}</div>`,"mid haut"),await ze(g.length===1?Qe([`${g[0].p.name} reste debout. Les autres sont gratin\xE9s.`,`Victoire de ${g[0].p.name} ! \xC7a croustille en bas.`]):"Personne ne l\xE2che. Partage des points.",{mood:"content"}),await re.sleep(.6),H.clear()}}finally{e.g.visible=!1,t.forEach(i=>{i.visible=!0}),k.chars.forEach(i=>{i.free=!1,i.floor=0,i.pos.y=0,i.root.visible=!0});for(let i of H.tags.values())i.hide=!1;H.tagsMode("pied"),O.line({walk:!1}),k.view("centre"),k.cut()}}};function Z_(n,e,t,i){let s=n.c,r=n.p;n.ai-=i;let a=Jc(s.pos.x,s.pos.z),o=!t.w[a].up||t.w[a].t;if(n.ai<=0||o&&!n.flee){n.ai=Ee(.35,.9),n.flee=o;let y=(t.w.filter(p=>p.up&&!p.t).sort((p,v)=>Ed(p,s)-Ed(v,s))[0]||t.w[0]).a+Math.PI/qi,g=Ee(2.6,4.4);if(n.tx=Math.sin(y)*g,n.tz=Math.cos(y)*g,!o&&Math.random()<.45){let p=Qe(e.filter(v=>v!==n&&v.alive));p&&(n.tx=p.c.pos.x,n.tz=p.c.pos.z,Math.hypot(n.tx-s.pos.x,n.tz-s.pos.z)<2.2&&r.ev.push(2))}}let l=n.tx-s.pos.x,c=n.tz-s.pos.z,h=Math.hypot(l,c);r.in=h>.3?{x:l/h,y:c/h}:{};let u=Math.atan2(s.pos.x,s.pos.z),d=Math.hypot(s.pos.x,s.pos.z);for(let _ of t.arms)if(_.p.visible){let m=(u-_.a)*Math.sign(_.w);m=Math.atan2(Math.sin(m),Math.cos(m)),m>0&&m*d<1.25&&Math.random()<i*9&&r.ev.push(1)}}var Ed=(n,e)=>{let t=n.a+Math.PI/qi;return Math.hypot(Math.sin(t)*3.6-e.pos.x,Math.cos(t)*3.6-e.pos.z)};var Rd=(n,e,t=[])=>n.replace(/\{j\}/g,()=>{let i=e.filter(s=>!t.includes(s));return Qe(i.length?i:e).name}),K_=["(\xE9tait occup\xE9 \xE0 manger)","(a renvers\xE9 son po\xEAlon)","(cherche encore)","(plus de batterie, plus d\u2019id\xE9e)"],Pd={id:"vannes",name:"Duel de vannes",short:"Compl\xE8te la phrase, fais rire la table",min:4,curses:["envers","brume","clavier"],rules:"Tu re\xE7ois un d\xE9but de phrase, et quelqu\u2019un d\u2019autre re\xE7oit le m\xEAme. \xC9crivez la meilleure b\xEAtise. Ensuite la table vote. Sois dr\xF4le, ou sois battu.",async run(n){let e=Ut(n());if(e.length<4)return;k.meule.go("cote"),k.view("question"),O.line({state:"write"});let t=Ut(Md),i=e.length<8,s=[];if(i)for(let m=0;m<e.length;m++)s.push([e[m],e[(m+1)%e.length]]);else for(let m=0;m<e.length;m+=2)s.push(m+1<e.length?[e[m],e[m+1]]:[e[m],e[0]]);let r=s.map(m=>({a:m,q:Rd(t.pop(),e,m),r:[]})),a=new Map(e.map(m=>[m.id,r.filter(y=>y.a.includes(m))]));$e("pense"),H.panel('<div class="q"><h2 class="big">\xC9crivez votre meilleure b\xEAtise</h2><p class="hint">Les r\xE9ponses des autres arrivent d\xE8s que tout le monde a fini</p></div>',"side"),H.fit(H.$(".big"),5,3);let o=await O.ask(e,m=>({s:"text",items:a.get(m.id).map(y=>({q:y.q,ph:"Ta r\xE9ponse"})),max:70}),{time:45+30*a.get(e[0].id).length,onAns:m=>{H.tag(m,{st:"ok"}),k.chars.get(m.id)&&k.chars.get(m.id).set("dance")}});for(let m of e)a.get(m.id).forEach((y,g)=>{let p=o.get(m.id);y.r[y.a.indexOf(m)]=String(p&&p[g]||"").trim().slice(0,90)});k.meule.go("haut");for(let m of r){let y=n();O.line(),y.forEach(b=>H.tag(b)),m.a.forEach(b=>k.chars.get(b.id)&&k.chars.get(b.id).set("scared")),$e("lobby"),H.panel(`<h2 class="vq">${et(m.q)}</h2><div class="duel"><div class="rep" id="r0"><p></p><div class="vv"></div></div><div class="rep" id="r1"><p></p><div class="vv"></div></div></div>`,"full"),H.fit(H.$(".vq"),3.6,2),await ze(m.q.replace(/_+/g,"\u2026"));let g=Math.random()<.5?[0,1]:[1,0];for(let b of[0,1]){let w=H.$("#r"+b);w.querySelector("p").textContent=m.r[g[b]]||Qe(K_),w.classList.add("in"),H.fit(w.querySelector("p"),3.4,1.6),pe.choc(),await re.sleep(m.r[g[b]]?1.7:.9)}let p=y.filter(b=>!m.a.includes(b)),v=await O.ask(p,()=>({s:"choice",title:"La plus dr\xF4le ?",cols:1,opts:g.map((b,w)=>({v:w,label:m.r[b]||"\u2026"}))}),{time:15,minimum:1.5,onAns:b=>H.tag(b,{st:"ok"})}),A=[[],[]];for(let[b,w]of v)A[w]&&A[w].push(O.P(b));let C=A[0].length+A[1].length;pe.roul(),await re.sleep(1);for(let b of[0,1]){let w=H.$("#r"+b),M=w.querySelector(".vv");for(let L of A[b].filter(Boolean))M.insertAdjacentHTML("beforeend",$t(L,"mini")),pe.pop(),await re.sleep(.1)}let R=A[0].length===A[1].length?-1:A[0].length>A[1].length?0:1,S=R>=0&&!A[1-R].length&&C>1;for(let b of[0,1]){let w=m.a[g[b]],M=C&&m.r[g[b]]?Math.round(500*A[b].length/C)+(S&&b===R?200:0):0;M&&O.give(w,M),O.st(w,"rire",A[b].length);let L=H.$("#r"+b);L.insertAdjacentHTML("beforeend",`<div class="by">${$t(w)}<b>${et(w.name)}</b><em>+${M}</em></div>`),b===R?L.classList.add("win"):R>=0&&L.classList.add("lose");let P=k.chars.get(w.id);P&&P.set(b===R?"cheer":R<0?"laugh":"sad"),m.r[g[b]]&&O.log.push({t:"vanne",q:m.q,r:m.r[g[b]],id:w.id,n:C?A[b].length/C:0})}pe[R<0?"boing":"bon"](),S&&(pe.tada(),k.confetti(120));let f=R>=0&&m.a[g[R]],x=R>=0&&m.a[g[1-R]];await ze(R<0?Qe(["\xC9galit\xE9. Aussi nuls l\u2019un que l\u2019autre.","\xC9galit\xE9 ! Partagez une patate."]):S?`Unanimit\xE9 ! ${f.name} \xE9crase ${x.name}.`:Qe([`${f.name} l\u2019emporte.`,`Point pour ${f.name}. ${x.name}, ressers-toi \xE0 manger.`,`Bien jou\xE9 ${f.name}.`]),{mood:R<0?"triste":"content"}),await re.sleep(.6)}if(e=n(),e.length<5)return;let l=Rd(Qe(Sd),e);k.meule.go("cote"),$e("action"),O.line({state:"write"}),e.forEach(m=>H.tag(m)),H.panel(`<div class="q"><h3>Derni\xE8re vanne, tout le monde sur la m\xEAme phrase</h3><h2 class="big">${et(l)}</h2></div>`,"side"),H.fit(H.$(".big"),4.6,2.4),ze(l.replace(/_+/g,"\u2026"));let c=await O.ask(e,()=>({s:"text",items:[{q:l,ph:"Ta r\xE9ponse"}],max:60}),{time:50,onAns:m=>H.tag(m,{st:"ok"})}),h=Ut(e.filter(m=>c.get(m.id)&&String(c.get(m.id)[0]||"").trim()).map(m=>({p:m,r:String(c.get(m.id)[0]).trim().slice(0,80),v:[]})));if(h.length<2)return;k.meule.go("haut"),$e("lobby"),H.panel(`<h2 class="vq">${et(l)}</h2><div class="mur n${h.length}">${h.map((m,y)=>`<div class="rep in" data-i="${y}"><p>${et(m.r)}</p><div class="vv"></div></div>`).join("")}</div>`,"full"),H.fit(H.$(".vq"),3,1.8),H.$$(".rep p").forEach(m=>H.fit(m,2.3,1.3)),pe.choc();let u=n();u.forEach(m=>H.tag(m)),ze("Votez pour la meilleure. Pas la v\xF4tre, bien s\xFBr.");let d=await O.ask(u,m=>({s:"choice",title:"La meilleure ?",cols:1,opts:h.map((y,g)=>({v:g,label:y.r,dis:y.p===m}))}),{time:28,minimum:3,onAns:m=>H.tag(m,{st:"ok"})});for(let[m,y]of d)h[y]&&h[y].p.id!==m&&h[y].v.push(O.P(m));pe.roul(),await re.sleep(1.3);let _=Math.max(1,...h.map(m=>m.v.length));h.forEach((m,y)=>{let g=H.$(`[data-i="${y}"]`);g.querySelector(".vv").innerHTML=m.v.filter(Boolean).map(A=>$t(A,"mini")).join("");let p=m.v.length*130+(m.v.length===_?150:0);g.insertAdjacentHTML("beforeend",`<div class="by">${$t(m.p)}<b>${et(m.p.name)}</b><em>+${p}</em></div>`),m.v.length===_&&g.classList.add("win"),O.give(m.p,p),O.st(m.p,"rire",m.v.length),O.log.push({t:"vanne",q:l,r:m.r,id:m.p.id,n:m.v.length/u.length});let v=k.chars.get(m.p.id);v&&v.set(m.v.length===_?"cheer":"idle")}),pe.tada(),k.confetti(120),await ze(`${h.filter(m=>m.v.length===_).map(m=>m.p.name).slice(0,2).join(" et ")}, comique officiel de la raclette !`,{mood:"content",hold:2.5})}};var Id={id:"fromage",name:"Le dernier fromage",short:"Partager ou voler ?",min:4,curses:["envers","brume","savon"],rules:n=>`Il reste du fromage. En secret, tu partages ou tu voles. S\u2019il y a ${n>=7?"un ou deux voleurs, ils raflent":"un seul voleur, il rafle"} tout. S\u2019il y en a plus, ils se font choper et les gentils se r\xE9galent. Avant, chacun peut jurer. On a le droit de mentir.`,async run(n){k.meule.go("cote"),k.view("question");let e=[1,1,2,3];for(let t=0;t<4;t++){let i=n(),s=i.length;if(s<3)return;let r=s>=7?2:1,a=s*60*e[t];O.line(),$e("pense"),i.forEach(m=>H.tag(m)),H.panel(`<div class="pot"><h3>Manche ${t+1} sur 4</h3><div class="wheel"></div><h2 class="big">${a} points de fromage</h2><p class="hint">Est-ce que tu jures de partager ?</p></div>`,"side"),ze(t===0?"Premi\xE8re part. Qui jure de partager ?":t===3?"Derni\xE8re part, et elle est \xE9norme. Alors, on jure ?":Qe(["On remet \xE7a. Qui jure ?","Regardez-vous dans les yeux. Qui jure ?"]),{mood:"louche"});let o=await O.ask(i,()=>({s:"choice",title:"Tout le monde verra ta r\xE9ponse",cols:1,opts:[{v:1,label:"Je jure que je partage"},{v:0,label:"Je ne promets rien"}]}),{time:12,minimum:2,onAns:(m,y)=>{k.chars.get(m.id).set(y?"swear":"think"),H.bulle(m.id,y?"Je jure !":"Hmm\u2026",3)}});H.panel(`<div class="pot"><h3>Manche ${t+1} sur 4</h3><div class="wheel"></div><h2 class="big">${a} points de fromage</h2><p class="hint">Jusqu\u2019\xE0 ${r} voleur${r>1?"s":""} : ils prennent tout. Au-del\xE0 : ils se font choper.</p></div>`,"side"),i.forEach(m=>H.tag(m,{txt:o.get(m.id)===1?"a jur\xE9":null})),$e("tension"),ze("Maintenant, en secret. Tu partages, ou tu voles ?",{mood:"louche"});let l=await O.ask(i,()=>({s:"choice",title:"Personne ne voit ton \xE9cran",sub:`${a} points \xE0 prendre`,cols:1,secret:!0,opts:[{v:"p",label:"Partager",c:7},{v:"v",label:"Voler",c:0}]}),{time:15,minimum:2,onAns:m=>H.tag(m,{st:"ok",txt:o.get(m.id)===1?"a jur\xE9":null})}),c=i.filter(m=>l.get(m.id)==="v"),h=i.filter(m=>!c.includes(m));i.forEach(m=>{H.tag(m),k.chars.get(m.id).set("scared")}),pe.roul(),await ze("R\xE9sultat\u2026",{mood:"choc"}),await re.sleep(.7),$e(null);let u,d="content",_=c.filter(m=>o.get(m.id)===1);if(_.forEach(m=>O.st(m,"parjure")),c.forEach(m=>O.st(m,"vol")),c.length)if(c.length<=r){let m=Math.round(a/c.length);c.forEach(g=>{O.give(g,m),H.tag(g,{txt:"+"+m,st:"up"}),O.st(g,"casse")}),h.forEach(g=>{H.tag(g,{txt:"0",st:"down"})}),pe.stab(),d="choc";let y=Qe(c);u=_.length?`${ri(_.map(g=>g.name))} ${_.length>1?"avaient jur\xE9":"avait jur\xE9"} ! Et ${_.length>1?"ils ont":"a"} tout vol\xE9. ${m} points.`:`${ri(c.map(g=>g.name))} ${c.length>1?"raflent":"rafle"} tout. ${m} points${c.length>1?" chacun":""}.`,O.log.push({t:"vol",ids:c.map(g=>g.id),faux:_.map(g=>g.id),g:m})}else{let m=h.length?Math.round(a/Math.max(2,h.length)):0;c.forEach(y=>{O.give(y,-80),H.tag(y,{txt:"\u221280",st:"down"}),O.st(y,"chope")}),h.forEach(y=>{O.give(y,m),H.tag(y,{txt:"+"+m,st:"up"})}),pe.buzz(),u=`${c.length} voleurs ! Vous vous \xEAtes march\xE9 dessus. ${h.length?"Les gentils mangent tout.":"Personne ne mange. Bravo."}`}else{let m=Math.round(a/s*1.2);h.forEach(y=>{O.give(y,m),H.tag(y,{txt:"+"+m,st:"up"}),k.chars.get(y.id).set("dance")}),pe.tada(),k.confetti(120),u="Z\xE9ro voleur ! Je suis \xE9mu. Je fonds litt\xE9ralement."}c.length&&(c.forEach(m=>k.chars.get(m.id).set(c.length<=r?"cheer":"sad")),h.forEach(m=>k.chars.get(m.id).set(c.length<=r?"sad":"cheer"))),H.panel(`<div class="split"><div class="sv"><h3>${c.length?"Voleur"+(c.length>1?"s":""):"Aucun voleur"}</h3><div class="avs ${c.length>2?"m":""}">${c.map(m=>`<div class="who">${$t(m,c.length>2?"":"xl")}<b>${et(m.name)}</b>${o.get(m.id)===1?"<em>avait jur\xE9</em>":""}</div>`).join("")||'<p class="hint">Incroyable</p>'}</div></div><div class="sp"><h3>Honn\xEAtes</h3><div class="avs s">${h.map(m=>$t(m)).join("")}</div></div></div>`,"side"),await ze(u,{mood:d,hold:1.2})}}};var Ld=["#1c1c22","#E5341C","#2B5BFF","#F2A900","#3F9B3A","#F07FB0","#8C4B2A","#FFFFFF"];function Zc(n,e,t){let i=e.p;if(!(!i||i.length<2)){if(n.strokeStyle=n.fillStyle=Ld[e.c]||Ld[0],n.lineWidth=e.b*t,n.lineCap=n.lineJoin="round",n.beginPath(),i.length<4){n.arc(i[0]*t,i[1]*t,e.b*t/2,0,7),n.fill();return}n.moveTo(i[0]*t,i[1]*t);for(let s=2;s<i.length-2;s+=2)n.quadraticCurveTo(i[s]*t,i[s+1]*t,(i[s]+i[s+2])/2*t,(i[s+1]+i[s+3])/2*t);n.lineTo(i[i.length-2]*t,i[i.length-1]*t),n.stroke()}}function Dd(n){return!n||!Array.isArray(n.s)?{s:[]}:{s:n.s.slice(0,400).filter(e=>e&&Array.isArray(e.p)).map(e=>({c:e.c|0,b:Math.min(60,Math.max(1,+e.b||5)),p:e.p.slice(0,1600).map(t=>+t||0)}))}}function Nd(n,e,t=300){n.width=n.height=t;let i=n.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,t,t);for(let s of e&&e.s||[])Zc(i,s,t/300);return n}var Ud={id:"faussaire",name:"Le faussaire",short:"Un imposteur dessine au hasard",min:4,curses:["envers","pinceau","brume"],rules:n=>`Tout le monde dessine la m\xEAme chose. Sauf ${n>=8?"deux faussaires, qui ne savent":"un faussaire, qui ne sait"} pas quoi dessiner. Regardez les dessins, d\xE9battez, et votez. ${n>=8?"Les faussaires ne se connaissent pas.":""}`,async run(n){let e=Ut(wd),t=[];for(let i=0;i<2;i++){let s=n();if(s.length<4)return;let r=s.length>=8?2:1,a=e[i],o=Qe(a.w),l=s.filter(p=>!t.includes(p)),c=Ut(l.length>=r?l:s).slice(0,r);t=c,k.meule.go("cote"),k.view("question"),O.line({state:"write"}),s.forEach(p=>H.tag(p)),$e("pense"),H.panel('<div class="q"><h2 class="big">Dessinez ce que dit votre t\xE9l\xE9phone</h2><p class="hint">Cachez votre \xE9cran</p></div>',"side"),H.fit(H.$(".big"),5,3),ze(i?"Deuxi\xE8me tableau. Nouveau sujet, nouveaux menteurs.":"\xC0 vos doigts gras. Cachez bien votre \xE9cran.",{mood:"louche"});let h=await O.ask(s,p=>c.includes(p)?{s:"draw",title:"Tu es faussaire !",sub:`Les autres dessinent ${a.c}. Improvise.`,bad:!0}:{s:"draw",title:`Dessine : ${o}`,sub:r>1?"Deux faussaires ne connaissent pas le sujet":"Un faussaire ne conna\xEEt pas le sujet"},{time:60,onAns:p=>{H.tag(p,{st:"ok"}),k.chars.get(p.id).set("dance")}}),u=Ut(s).map(p=>({p,d:Dd(h.get(p.id))}));u.forEach(p=>{p.d.s.length&&O.drawings.push({id:p.p.id,w:c.includes(p.p)?null:o,d:p.d})}),s=n(),k.meule.go("haut"),O.line(),$e("tension"),s.forEach(p=>H.tag(p)),H.panel(`<h2 class="vq">Qui ne savait pas quoi dessiner ?</h2><div class="gal n${u.length}">${u.map((p,v)=>`<div class="toile" data-id="${p.p.id}"><canvas></canvas><b>${et(p.p.name)}</b><span class="vv"></span></div>`).join("")}</div>`,"full haute"),H.fit(H.$(".vq"),3,2);let d=H.$$(".toile");d.forEach(p=>p.classList.add("cache")),ze("Voici vos \u0153uvres.",{mood:"content"});for(let p=0;p<u.length;p++)Nd(d[p].querySelector("canvas"),u[p].d,420),d[p].classList.remove("cache"),pe.woosh(),await re.sleep(.55);await ze(Qe(["Je vois des chefs-d\u2019\u0153uvre, et je vois des mensonges. D\xE9battez.","Quelqu\u2019un a dessin\xE9 n\u2019importe quoi. D\xE9battez, puis votez."]),{mood:"louche"});let _=await O.ask(s,p=>({s:"choice",title:r>1?"Montre un des faussaires":"Qui est le faussaire ?",cols:2,opts:s.map(v=>({v:v.id,label:v.name,c:v.color,dis:v===p}))}),{time:50,minimum:6,onAns:p=>H.tag(p,{st:"ok"})}),m=new Map;for(let[p,v]of _)m.has(v)||m.set(v,[]),m.get(v).push(O.P(p));for(let[p,v]of m){let A=H.$(`[data-id="${p}"] .vv`);A&&(A.innerHTML=v.filter(Boolean).map(C=>$t(C,"mini")).join(""))}pe.pop(),await ze(r>1?"Les deux faussaires \xE9taient\u2026":"Et le faussaire \xE9tait\u2026",{mood:"louche"}),pe.roul(),await re.sleep(1.2),$e(null),pe.stab(),d.forEach(p=>{let v=c.some(A=>A.id===p.dataset.id);p.classList.add(v?"faux":"vrai")}),c.forEach(p=>{let v=k.chars.get(p.id);v&&v.set("scared")});let y=c.filter(p=>(m.get(p.id)||[]).length>=Math.max(2,Math.ceil(s.length*.3)));for(let p of s)c.some(v=>_.get(p.id)===v.id)&&(O.give(p,220),O.st(p,"flair"),H.tag(p,{txt:"+220",st:"up"}),k.chars.get(p.id).set("cheer"));for(let p of c){let v=s.length-1-(m.get(p.id)||[]).length,A=y.includes(p)?0:Math.min(600,v*70);A&&(O.give(p,A),H.tag(p,{txt:"+"+A,st:"up"}),O.st(p,"faussaire"),k.chars.get(p.id).set("cheer"))}await ze(y.length?`${ri(c.map(p=>p.name))} ! ${y.length===c.length?"D\xE9masqu\xE9"+(c.length>1?"s":""):y[0].name+" est d\xE9masqu\xE9, mais pas l\u2019autre"}.`:`${ri(c.map(p=>p.name))} ! ${c.length>1?"Et ils vous ont":"Et tu les as"} tous eus.`,{mood:"choc",hold:.8});let g=y.filter(p=>n().includes(p));if(g.length){let p=Ut([o,...Ut(a.w.filter(C=>C!==o)).slice(0,5)]);H.panel(`<div class="q"><h2 class="big">Derni\xE8re chance : c\u2019\xE9tait quoi, le sujet ?</h2><p class="hint">${ri(g.map(C=>et(C.name)))} peut voler 300 points</p></div>`,"side"),k.meule.go("cote"),H.fit(H.$(".big"),4.6,2.6),$e("tension"),ze("Derni\xE8re chance. Si tu trouves le sujet, tu voles trois cents points.");let v=await O.ask(g,()=>({s:"choice",title:"Quel \xE9tait le sujet ?",cols:1,opts:p.map(C=>({v:C,label:C}))}),{time:18,minimum:2}),A=g.filter(C=>v.get(C.id)===o);A.forEach(C=>{O.give(C,300),H.tag(C,{txt:"+300",st:"up"}),k.chars.get(C.id).set("dance")}),pe[A.length?"bon":"rat\xE9"](),H.panel(`<div class="q"><h3>Le sujet \xE9tait</h3><h2 class="big">${et(o)}</h2></div>`,"side"),H.fit(H.$(".big"),6,3),await ze(A.length?`${ri(A.map(C=>C.name))} a trouv\xE9 : ${o}. Quelle arnaque.`:`Rat\xE9. C\u2019\xE9tait ${o}.`,{hold:1})}}}};var Ti=1600,Ai=900,Zs=4,ll=Ti/Zs,Fd=Ai/Zs,Od={id:"fils",name:"Fils de fromage",short:"Ne touche aucun fil",min:2,action:!0,curses:["miroir","envers","savon"],rules:"Tu es une goutte de fromage fondu et tu laisses un fil derri\xE8re toi. Gauche ou droite, c\u2019est tout. Si tu touches un fil ou le bord, tu es cuit. Le dernier qui coule gagne.",async run(n){let e=H.panel('<canvas id="fils" width="1600" height="900"></canvas><canvas id="filt" width="1600" height="900"></canvas>',"plein"),t=e.querySelector("#fils"),i=t.getContext("2d"),s=e.querySelector("#filt").getContext("2d");H.tagsMode("non"),k.noRender=!0;let r=new Map,a=o=>{if(r.has(o.id))return r.get(o.id);let l=null;return o.av&&(l=new Image,l.src=o.av),r.set(o.id,l),l};try{for(let o=0;o<3;o++){let l=n();if(l.length<2)return;let c=new Uint16Array(ll*Fd),h=new Float32Array(ll*Fd);Q_(i),s.clearRect(0,0,Ti,Ai);let u=Ut(l).map((R,S)=>{let f=S/l.length*6.283,x=270;return R.in={},a(R),{p:R,i:S+1,x:Ti/2+Math.cos(f)*x*1.9,y:Ai/2+Math.sin(f)*x,a:f+1.75+Ee(-.25,.25),alive:!0,li:j_(tn[R.color].c),gap:Ee(1,2.5),hist:[]}});O.uiAll({s:"pad",kind:"turn",title:"Tourne"},l),$e("action"),Kc(s,u,a,!0);let d=document.createElement("div");d.className="cry",e.append(d),d.textContent=`Manche ${o+1} sur 3`,pe.ding(),await re.sleep(1.4,!1);for(let R of["3","2","1"])d.textContent=R,pe.tic(),await re.sleep(.6,!1);d.remove(),pe.tada();let _=u.length,m,y=re.t,g=new Promise(R=>{m=R}),p=[],v=R=>{let S=Math.max(1,Math.ceil(R/.016)),f=R/S;for(let x=0;x<S;x++){let b=re.t-y,w=132+Math.min(95,b*2.1);rl(1+Math.min(.25,b*.004));for(let M of u){if(!M.alive)continue;M.p.bot&&ex(M,c,h,f);let L=Hi(M.p.in.x||0,-1,1);M.a+=(Math.abs(L)>.25?Math.sign(L):0)*2.75*f;let P=M.x,N=M.y;M.x+=Math.cos(M.a)*w*f,M.y+=Math.sin(M.a)*w*f,M.gap-=f;let B=M.gap<0;if(M.gap<-.26&&(M.gap=Ee(1.4,3)),Bd(c,h,M,M.x+Math.cos(M.a)*9,M.y+Math.sin(M.a)*9)||M.x<10||M.y<10||M.x>Ti-10||M.y>Ai-10){M.alive=!1,_--,p.push(M),pe.splat();let G=tn[M.p.color].c;i.fillStyle=G;for(let U=0;U<9;U++){let Y=Ee(6.3),$=Ee(4,38);i.beginPath(),i.arc(M.x+Math.cos(Y)*$,M.y+Math.sin(Y)*$,Ee(3,10),0,7),i.fill()}u.forEach(U=>{U.alive&&O.give(U.p,28)}),M.p.bot||O.buzz(M.p,160),O.ui(M.p,{s:"wait",title:"Tu es cuit",sub:"Regarde les autres se d\xE9battre"}),_<=1&&m();continue}if(!B){i.lineCap="round",i.strokeStyle=tn[M.p.color].c,i.lineWidth=12,i.beginPath(),i.moveTo(P,N),i.lineTo(M.x,M.y),i.stroke(),i.strokeStyle=M.li,i.lineWidth=3,i.beginPath(),i.moveTo(P-2,N-2),i.lineTo(M.x-2,M.y-2),i.stroke();for(let G=-4;G<=4;G+=4){let U=(M.x+Math.cos(M.a+1.57)*G)/Zs|0,Y=(M.y+Math.sin(M.a+1.57)*G)/Zs|0,$=Y*ll+U;$>=0&&$<c.length&&(c[$]=M.i,h[$]=re.t)}}}}Kc(s,u,a),re.t-y>90&&m()};k.updaters.add(v),await g,k.updaters.delete(v),$e(null);let A=u.filter(R=>R.alive);A.forEach(R=>{O.give(R.p,160),O.st(R.p,"fil")}),pe.tada(),Kc(s,u,a);let C=document.createElement("div");C.className="cry",C.textContent=A[0]?A[0].p.name+" !":"Match nul",e.append(C),O.wait(l),await ze(A[0]?Qe([`${A[0].p.name} file droit vers la victoire.`,`${A[0].p.name} ! Du grand art filant.`,`Et c\u2019est ${A[0].p.name}. Les autres font des grumeaux.`]):"Tous cuits en m\xEAme temps. Magnifique.",{mood:"content",hold:.8}),C.remove()}}finally{k.noRender=!1,H.clear(),H.tagsMode("pied")}}},j_=n=>{let e=parseInt(n.slice(1),16),t=i=>Math.round(i+(255-i)*.5);return`rgb(${t(e>>16)},${t(e>>8&255)},${t(e&255)})`};function Q_(n){n.fillStyle=Le.creme,n.fillRect(0,0,Ti,Ai),n.fillStyle="rgba(255,140,170,.23)";for(let e=0;e<20;e+=2)n.fillRect(e*80,0,80,Ai);for(let e=0;e<12;e+=2)n.fillRect(0,e*80,Ti,80);n.strokeStyle=Le.vert,n.lineWidth=16,n.strokeRect(4,4,Ti-8,Ai-8)}function Bd(n,e,t,i,s){let r=(s/Zs|0)*ll+(i/Zs|0),a=n[r];return a&&!(a===t.i&&re.t-e[r]<.3)}function Kc(n,e,t,i){n.clearRect(0,0,Ti,Ai);for(let s of e){if(!s.alive)continue;let r=i?40:19,a=tn[s.p.color],o=t(s.p);n.save(),n.translate(s.x,s.y),(i||re.t<0)&&(n.strokeStyle=a.c,n.lineWidth=10,n.lineCap="round",n.beginPath(),n.moveTo(Math.cos(s.a)*48,Math.sin(s.a)*48),n.lineTo(Math.cos(s.a)*86,Math.sin(s.a)*86),n.stroke()),n.beginPath(),n.arc(0,0,r+4,0,7),n.fillStyle=a.c,n.fill(),n.save(),n.beginPath(),n.arc(0,0,r,0,7),n.clip(),o&&o.complete&&o.naturalWidth?n.drawImage(o,-r,-r,r*2,r*2):(n.fillStyle=Le.creme,n.fill(),n.fillStyle=Le.encre,n.font=`700 ${r*1.3}px "Bricolage Grotesque Variable", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(s.p.name.replace("Robot ","")[0],0,2)),n.restore(),n.font=`700 ${i?30:21}px "Bricolage Grotesque Variable", sans-serif`,n.textAlign="center",n.lineWidth=6,n.strokeStyle=Le.creme,n.strokeText(s.p.name,0,-r-14),n.fillStyle=Le.encre,n.fillText(s.p.name,0,-r-14),n.restore()}}function ex(n,e,t,i){if(n.th=(n.th||0)-i,n.th>0)return;n.th=Ee(.05,.12);let s=l=>{for(let c=14;c<230;c+=10){let h=n.x+Math.cos(n.a+l)*c,u=n.y+Math.sin(n.a+l)*c;if(h<14||u<14||h>Ti-14||u>Ai-14||Bd(e,t,n,h,u))return c}return 230},r=s(0),a=Math.min(s(-.5),s(-.9)*1.3),o=Math.min(s(.5),s(.9)*1.3);n.p.in.x=r>150&&Math.random()<.8?Math.random()<.12?Qe([-1,1]):0:a>o?-1:1}var zd={id:"dossiers",name:"Les dossiers secrets",short:"Qui a \xE9crit \xE7a ?",min:4,curses:["envers","brume","savon"],rules:"J\u2019ai lu vos dossiers secrets. Tous. Je vous lis une r\xE9ponse, et vous trouvez qui l\u2019a \xE9crite. L\u2019auteur gagne des points pour chaque personne qui se trompe, alors garde ton s\xE9rieux.",async run(n){let e=n();if(e.length<4)return;k.meule.go("cote"),k.view("question"),O.line();let t=e.filter(s=>Object.keys(s.dossier).length<1);if(t.length){$e("pense"),e.forEach(a=>H.tag(a,{st:t.includes(a)?"":"ok"})),H.panel(`<div class="q"><h2 class="big">Il manque des dossiers</h2><p class="hint">${t.map(a=>et(a.name)).join(", ")}, r\xE9pondez sur vos t\xE9l\xE9phones</p></div>`,"side"),H.fit(H.$(".big"),5,3),ze("Certains dossiers sont vides. On r\xE9pare \xE7a.",{mood:"fache"});let s=new Map(t.map(a=>[a.id,Ut(ps).slice(0,2)])),r=await O.ask(t,a=>({s:"text",items:s.get(a.id).map(o=>({q:o.q,ph:o.ph||"Dis la v\xE9rit\xE9"})),max:80}),{time:60,onAns:a=>H.tag(a,{st:"ok"})});for(let a of t){let o=r.get(a.id)||[];s.get(a.id).forEach((l,c)=>{let h=String(o[c]||"").trim();h&&(a.dossier[l.id]=h)})}}let i=Ut(e).map(s=>{let r=Object.keys(s.dossier).filter(o=>ps.some(l=>l.id===o));if(!r.length)return null;let a=Qe(r);return{p:s,q:ps.find(o=>o.id===a),r:s.dossier[a]}}).filter(Boolean).slice(0,8);for(let s of i){if(e=n(),e.length<3)return;if(!e.includes(s.p))continue;$e("pense"),O.line({state:"think"}),e.forEach(h=>H.tag(h)),H.panel(`<div class="q"><h3>${et(s.q.t||s.q.q)}</h3><h2 class="big quote">\xAB ${et(s.r)} \xBB</h2><p class="hint">Qui a \xE9crit \xE7a ?</p></div>`,"side"),H.fit(H.$(".big"),4.6,2),ze(`${s.q.t||s.q.q} \u2026 \xAB ${s.r} \xBB`,{mood:Qe(["louche","choc"])});let r=await O.ask(e,h=>({s:"choice",title:h===s.p?"C\u2019est ta r\xE9ponse ! Vote pour brouiller les pistes":"Qui a \xE9crit \xE7a ?",cols:2,opts:e.map(u=>({v:u.id,label:u.name,c:u.color,dis:h!==s.p&&u===h}))}),{time:22,minimum:2.5,onAns:h=>H.tag(h,{st:"ok"})}),a=e.filter(h=>h!==s.p&&r.get(h.id)===s.p.id),o=e.filter(h=>h!==s.p&&r.has(h.id)&&!a.includes(h));$e("tension"),e.forEach(h=>{H.tag(h),k.chars.get(h.id).set("scared")}),await ze(Qe(["Et la personne derri\xE8re cette phrase, c\u2019est\u2026","L\u2019auteur de ce dossier est\u2026","Roulement de patates\u2026"]),{mood:"louche"}),pe.roul(),await re.sleep(1.2),$e(null),pe.stab();let l=k.chars.get(s.p.id);e.forEach(h=>k.chars.get(h.id).set("idle")),l.set("cheer"),k.burst(l.pos.x,2.6,2.6,50),a.forEach(h=>{O.give(h,180),H.tag(h,{txt:"+180",st:"up"}),k.chars.get(h.id).set("cheer")});let c=o.length*60;O.give(s.p,c),H.tag(s.p,{txt:"+"+c,st:"up"}),O.st(s.p,"mystere",o.length),a.forEach(h=>O.st(h,"flair")),H.panel(`<div class="q"><h3>\xAB ${et(s.r)} \xBB</h3><div class="hero">${$t(s.p,"xxl")}<h2>${et(s.p.name)}</h2></div><p class="hint">${a.length?a.length+(a.length>1?" personnes ont":" personne a")+" trouv\xE9":"Personne n\u2019a trouv\xE9"}</p></div>`,"side"),O.log.push({t:"dossier",q:s.q.t||s.q.q,r:s.r,id:s.p.id}),await ze(a.length?a.length>o.length?`${s.p.name}, \xE9videmment. On te conna\xEEt trop bien.`:`${s.p.name} ! ${o.length>1?o.length+" personnes sont tomb\xE9es":"Quelqu\u2019un est tomb\xE9"} dans le panneau.`:`${s.p.name} ! Personne ne l\u2019a vu venir.`,{mood:a.length?"content":"choc",hold:.9})}}};var Xi=[yd,Ad,Cd,Pd,Od,Ud,Id,zd];var tx=n=>new Promise(e=>{if(!n)return e(null);let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=n}),pn="Bricolage Grotesque Variable",$i="Shrikhand";function $r(n,e,t){let i=[],s="";for(let r of e.split(" ")){let a=s?s+" "+r:r;n.measureText(a).width>t&&s?(i.push(s),s=r):s=a}return s&&i.push(s),i}async function jc(n){let i=document.createElement("canvas");i.width=1200,i.height=1700;let s=i.getContext("2d"),r=O.players.filter(M=>M.ready).sort((M,L)=>L.score-M.score),a=new Map;for(let M of r)a.set(M.id,await tx(M.av));let o=(M,L,P,N)=>{s.save(),s.beginPath(),s.arc(L,P,N+N*.11,0,7),s.fillStyle=tn[M.color].c,s.fill(),s.beginPath(),s.arc(L,P,N,0,7),s.clip();let B=a.get(M.id);B?s.drawImage(B,L-N,P-N,N*2,N*2):(s.fillStyle=Le.creme,s.fill(),s.fillStyle=Le.encre,s.font=`800 ${N}px "${pn}"`,s.textAlign="center",s.textBaseline="middle",s.fillText(M.name[0],L,P)),s.restore(),s.textAlign="left",s.textBaseline="alphabetic"},l=(M,L,P,N,B=Le.encre,G="left")=>{s.font=N,s.fillStyle=B,s.textAlign=G,s.fillText(M,L,P),s.textAlign="left"};s.fillStyle=Le.roseP,s.fillRect(0,0,1200,1700),s.fillStyle=Le.vert,s.fillRect(0,0,1200,210),s.fillStyle="#FFC73A",s.beginPath(),s.moveTo(0,196),s.lineTo(1200,196);let c=1200,h=[54,24,86,34,60,20,100,40,26,70,30,48];h.forEach((M,L)=>{let P=1200/h.length;s.quadraticCurveTo(c,214+M,c-P/2,214+M),s.quadraticCurveTo(c-P,214+M,c-P,216),c-=P}),s.closePath(),s.fill(),l("La Gazette de la raclette",60,128,`83px "${$i}"`,Le.beurre),l(new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"}),1140,180,`600 26px "${pn}"`,"#fff","right");let u=r[0],d=r.length,_=420,m=n.find(M=>M.k==="parjure"),y=`${u.name} \xE9crase ${d>2?"toute la table":"la concurrence"}`;s.font=`100px "${$i}"`;let g=100;for(;$r(s,y,700).length>2&&g>50;)g-=6,s.font=`${g}px "${$i}"`;$r(s,y,700).forEach(M=>{l(M,60,_,`${g}px "${$i}"`),_+=g*1.02});let p=`Avec ${Math.round(u.score).toLocaleString("fr-FR")} points, ${u.name} repart avec la couronne${r[1]?`, devant ${r[1].name}${r[2]?` et ${r[2].name}`:""}`:""}.${m?` ${m.p.name}, qui avait jur\xE9 de partager, a refus\xE9 de r\xE9pondre \xE0 nos questions.`:" Les perdants accusent le fromage."}`;s.font=`500 32px "${pn}"`,$r(s,p,680).forEach(M=>{l(M,60,_,`500 32px "${pn}"`),_+=42}),o(u,950,480,170);let v=Math.max(_+40,740);l("Le classement",60,v,`50px "${$i}"`,Le.vert),v+=24,r.slice(0,12).forEach((M,L)=>{let P=L%2,N=60+P*270,B=v+46+Math.floor(L/2)*74;o(M,N+26,B,24),l(`${L+1}. ${M.name}`,N+64,B-2,`800 26px "${pn}"`),l(`${Math.round(M.score).toLocaleString("fr-FR")} pts`,N+64,B+25,`500 21px "${pn}"`,Le.vert)}),l("Les troph\xE9es",630,v-24,`50px "${$i}"`,Le.vert);let A=v+40;n.slice(0,6).forEach(M=>{o(M.p,660,A,26),l(M.n,704,A-2,`800 27px "${pn}"`),l(`${M.p.name}, ${M.d}`,704,A+26,`500 21px "${pn}"`,Le.vert),A+=74});let C=Math.max(A,v+46+Math.ceil(Math.min(12,d)/2)*74)+40,R=O.log.filter(M=>M.t==="vanne"&&M.n>0).sort((M,L)=>L.n-M.n),S=new Set,f=R.filter(M=>!S.has(M.id)&&S.add(M.id)).slice(0,2),x=C;if(f.length){l("Entendu \xE0 table",60,C,`50px "${$i}"`,Le.vert);let M=C+50;for(let L of f)s.font=`500 25px "${pn}"`,$r(s,L.q.replace(/_+/g,"\u2026"),500).slice(0,2).forEach(P=>{l(P,60,M,`500 25px "${pn}"`),M+=32}),s.font=`800 33px "${pn}"`,$r(s,`\xAB ${L.r} \xBB`,500).slice(0,3).forEach(P=>{l(P,60,M+6,`800 33px "${pn}"`,Le.tomate),M+=39}),l(O.P(L.id)?.name||"",60,M+6,`600 24px "${pn}"`,Le.vert),M+=50;x=M}let b=[...O.drawings].sort((M,L)=>L.d.s.length-M.d.s.length).slice(0,2);b.length&&(l("L\u2019expo",630,C,`50px "${$i}"`,Le.vert),b.forEach((M,L)=>{let P=630+L*262,N=240;s.fillStyle="#fff",s.fillRect(P,C+26,N,N),s.save(),s.beginPath(),s.rect(P,C+26,N,N),s.clip(),s.translate(P,C+26),M.d.s.forEach(B=>Zc(s,B,N/300)),s.restore(),l(`${M.w?M.w[0].toUpperCase()+M.w.slice(1):"Faussaire"}`,P,C+26+N+32,`800 23px "${pn}"`),l(O.P(M.id)?.name||"",P,C+26+N+60,`500 21px "${pn}"`,Le.vert)}));let w=Math.min(1700,Math.max(x,b.length?C+390:0,C)+50);if(w<1700){let M=document.createElement("canvas");return M.width=1200,M.height=Math.round(w),M.getContext("2d").drawImage(i,0,0),M}return i}var Pt=n=>document.querySelector(n),kd=new URLSearchParams(location.search),mt={prog:new Set(Xi.map(n=>n.id)),done:[],started:!1,url:"",stop:!1};Ht.sub=Pt("#sub");var cl=performance.now();function Hd(n){if(!k.meule){cl=n;return}let e=Math.min(.05,(n-cl)/1e3);cl=n;let t=re.tick(e);k.frame(t,e),H.frame()}(function n(){requestAnimationFrame(e=>{Hd(e),n()})})();setInterval(()=>{let n=performance.now();n-cl>400&&Hd(n)},200);var nx=(n,e)=>({s:"lobby",qs:ps.filter((t,i)=>n.dq.includes(i)),dos:n.dossier,prog:Xi.map(t=>({id:t.id,n:t.name,on:mt.prog.has(t.id)})),n:O.here().length,min:3});function Qc(){if(O.phase!=="lobby")return;for(let r of O.players)r.dq||(r.dq=Ut(ps.map((a,o)=>o)).slice(0,4)),r.ready&&O.ui(r,nx(r));let n=O.here().length,e=Pt("#nb");e&&(e.textContent=n<3?n?`${n} \xE0 table, il faut \xEAtre 3 minimum`:"Scanne le code pour t\u2019asseoir \xE0 table":`${n} \xE0 table`);let t=O.P(O.vip),i=Pt("#go");i&&(i.disabled=n<3,i.textContent="Lancer la partie");let s=Pt("#vip");s&&(s.textContent=t?`${t.name} peut aussi lancer depuis son t\xE9l\xE9phone`:"")}var Gd;O.onChange=()=>{clearTimeout(Gd),Gd=setTimeout(()=>{Vt.send(null,{k:"ppl",l:O.players.filter(n=>n.ready).map(n=>({id:n.id,n:n.name,c:n.color}))}),Qc()},60)};O.onVip=(n,e)=>{n==="start"?dl():n==="skip"?O.skip():n==="pause"?$d():n==="bot"?ds.add():n==="prog"&&Xi.some(t=>t.id===e)?(mt.prog.has(e)?mt.prog.size>1&&mt.prog.delete(e):mt.prog.add(e),Qc()):n==="stop"&&(mt.stop=!0,O.skip(),Yr("La partie s\u2019arr\xEAte apr\xE8s cette \xE9preuve"))};var hl;function dl(){O.phase==="lobby"&&O.here().length>=3&&hl&&hl()}async function ix(){O.phase="lobby",mt.stop=!1,k.view("question"),k.meule.go("salon"),k.meule.mood("content"),$e("lobby"),H.tagsMode("pied"),O.line(),H.panel(`<div class="lob"><h1>Raclette<br>Royale</h1><div class="qr">${mt.qr||""}</div><p class="url">${et(mt.url.replace(/^https?:\/\//,"").replace(/\/$/,""))}</p><p class="code">${Vt.code||"\xB7\xB7\xB7\xB7"}</p><p id="nb"></p><button id="go" type="button" disabled>Lancer la partie</button><p class="hint" id="vip"></p></div>`,"lobby"),Pt("#go").onclick=dl,Qc(),await new Promise(n=>{hl=n}),hl=null}function sx(n){let e=cd(0,"M");e.addData(n),e.make();let t=e.getModuleCount(),i="";for(let s=0;s<t;s++)for(let r=0;r<t;r++)e.isDark(s,r)&&(i+=`M${r} ${s}h1v1h-1z`);return`<svg viewBox="-2 -2 ${t+4} ${t+4}" shape-rendering="crispEdges" role="img" aria-label="QR code"><path fill="#fff" d="M-2-2h${t+4}v${t+4}h-${t+4}z"/><path fill="#06251F" d="${i}"/></svg>`}var Ks=async n=>{let e=Pt("#wipe");e.className="in",pe.woosh(),await re.sleep(.55,!1),await n(),await re.sleep(.12,!1),e.className="out",await re.sleep(.5,!1),e.className=""};async function rx(n,e,t){await Ks(()=>{H.clear(),O.line({walk:!1}),k.meule.gturn=0,k.meule.go("centre"),k.view("centre"),k.cut(),H.tagsMode("non")}),$e("lobby");let i=O.here().length,s=typeof n.rules=="function"?n.rules(i):n.rules;O.uiAll(r=>({s:"wait",title:n.name,sub:r.curse?`Coup bas : ${Wi[r.curse].n}`:n.short,react:!0})),k.chars.forEach(r=>r.set("dance")),pe.tada(),H.panel(`<div class="carte"><p>\xC9preuve ${e+1} sur ${t}</p><h1>${et(n.name)}</h1><h2>${et(n.short)}</h2></div>`,"titre"),await ze(/[.!?]$/.test(n.name)?n.name:n.name+".",{mood:"content",hold:.1}),H.tagsMode("pied"),await ze(s,{mood:"louche",hold:.3}),k.chars.forEach(r=>r.set("idle"))}var ul=[];function Wd(n,e,t){let i=new Xe(new Rn(1.04,1,1.04),new It({color:t}));i.castShadow=i.receiveShadow=!0,k.s.add(i);let s={m:i,c:n,h:e,y:.01};return ul.push(s),s}k.updaters.add(n=>{for(let e of ul)e.y+=(e.h-e.y)*Math.min(1,n*2.6),e.m.scale.y=e.y,e.m.position.set(e.c.pos.x,e.y/2,e.c.pos.z),e.c.floor=e.y,e.c.pos.y<e.y&&(e.c.pos.y=e.y)});function qd(){ul.forEach(n=>{k.s.remove(n.m),n.m.geometry.dispose(),n.c.floor=0}),ul=[]}async function ax(n){let e;await Ks(()=>{H.clear(),k.meule.go("haut"),H.tagsMode("tete"),e=O.players.filter(c=>c.ready).sort((c,h)=>h.score-c.score);let o=e.length,l=Math.min(1.45,13.2/Math.max(1,o-1));e.forEach((c,h)=>{let u=k.chars.get(c.id);u.free=!1,u.root.visible=!0,u.lockHead=!0,u.place((h-(o-1)/2)*l,.5).set("idle").face(0),H.tag(c,{txt:Math.round(c.score-(c.gain||0))})}),k.cam([0,4.4,16.4],[0,2.75,0],38),k.cut()});let t=Math.max(1,e[0]?.score||1);e.forEach((o,l)=>Wd(k.chars.get(o.id),.25+3.1*o.score/t,l?"#FFCB45":"#FFB01F")),pe.roul(),$e("lobby"),await re.sleep(1.3),e.forEach(o=>{H.tag(o,{txt:Math.round(o.score),st:o.gain>0?"up":""})}),e.forEach((o,l)=>k.chars.get(o.id).setHat(l===0&&o.score>0?"couronne":o.color%2?"cone":"haut")),pe.ding(),e[0]&&k.chars.get(e[0].id).set("cheer");let i=e[e.length-1];e.length>2&&k.chars.get(i.id).set("sad"),O.uiAll(o=>({s:"wait",title:`${O.rank(o)}${O.rank(o)===1?"er":"e"} avec ${Math.round(o.score)} points`,sub:o.gain?`+${Math.round(o.gain)} sur cette \xE9preuve`:"Rien gagn\xE9 sur cette \xE9preuve",react:!0}));let s=e[0],r=e[1],a=s&&r?Math.round(s.score-r.score):0;await ze(r?a===0?`\xC9galit\xE9 parfaite entre ${s.name} et ${r.name}. \xC7a sent le fromage br\xFBl\xE9.`:a<120?`${s.name} est devant, mais ${r.name} lui colle au train. ${a} points d\u2019\xE9cart.`:Qe([`${s.name} m\xE8ne avec ${Math.round(s.score)} points. ${i.name}, tu es l\xE0 pour manger, c\u2019est bien aussi.`,`${s.name} prend le large. ${i.name}, on compte sur toi. Enfin, on essaie.`,`En t\xEAte, ${s.name}. En bas, ${i.name}. C\u2019est la vie.`]):"Joli.",{mood:"content",hold:1.4}),qd()}async function ox(n){let e=O.here();if(e.length<4)return;let t=Math.min(...e.map(h=>h.gain||0)),i=Qe(e.filter(h=>(h.gain||0)===t)),s=Ut(n.curses).slice(0,3);k.meule.go("cote"),k.view("question"),H.tagsMode("pied"),O.line(),$e("tension"),e.forEach(h=>H.tag(h)),H.panel(`<div class="q"><h3>Coup bas</h3><h2 class="big">${et(i.name)} choisit une victime</h2><p class="hint">Le t\xE9l\xE9phone de la victime sera sabot\xE9 \xE0 la prochaine \xE9preuve</p></div>`,"side"),H.fit(H.$(".big"),4.8,2.4),k.chars.get(i.id).set("laugh"),ze(`${i.name}, tu as le moins marqu\xE9. Alors tu as droit \xE0 un coup bas. Choisis ta victime.`,{mood:"louche"}),O.wait(e.filter(h=>h!==i),`${i.name} pr\xE9pare un coup bas`);let r=await O.ask([i],()=>({s:"choice",title:"Qui veux-tu saboter ?",cols:2,opts:e.filter(h=>h!==i).map(h=>({v:h.id,label:h.name,c:h.color}))}),{time:18}),a=O.P(r.get(i.id))||Qe(e.filter(h=>h!==i));if(!a)return;let o=await O.ask([i],()=>({s:"choice",title:`Quel sabotage pour ${a.name} ?`,cols:1,opts:s.map(h=>({v:h,label:Wi[h].n,sub:Wi[h].d}))}),{time:15}),l=Wi[o.get(i.id)]?o.get(i.id):s[0];a.curse=l,O.st(i,"coupbas"),O.log.push({t:"coup",id:i.id,v:a.id,k:l});let c=k.chars.get(a.id);pe.stab(),c.set("scared"),H.panel(`<div class="q"><div class="hero">${$t(a,"xxl")}<div><h2>${et(Wi[l].n)}</h2><p class="hint">${et(Wi[l].d)}</p></div></div></div>`,"side"),await ze(`${a.name}, ${i.name} t\u2019offre : ${Wi[l].n}. Bon courage.`,{mood:"choc",hold:.8})}var lx=[{k:"parjure",n:"Le Judas du jambon",d:n=>`a jur\xE9 ${n>1?n+" fois":""} et a vol\xE9 quand m\xEAme`},{k:"rire",n:"Le comique de service",d:n=>`${n} vote${n>1?"s":""} aux vannes`},{k:"grille",n:"Le grill\xE9",d:n=>`chop\xE9 ${n} fois par Jean-Raclette`},{k:"ko",n:"Le videur",d:n=>`${n} copain${n>1?"s":""} jet\xE9${n>1?"s":""} dans le po\xEAlon`},{k:"elu",n:"La star du groupe",d:n=>`\xE9lu ${n} fois par la table`},{k:"touche",n:"La cible",d:n=>`${n} projectile${n>1?"s":""} dans la t\xEAte`},{k:"lance",n:"Le lanceur fou",d:n=>`${n} projectile${n>1?"s":""} lanc\xE9${n>1?"s":""}`},{k:"cornichon",n:"L\u2019ami des cornichons",d:n=>`fauch\xE9 ${n} fois`},{k:"mystere",n:"Le myst\xE8re",d:n=>`${n} personne${n>1?"s":""} tromp\xE9e${n>1?"s":""}`},{k:"faussaire",n:"Le grand faussaire",d:()=>"personne ne l\u2019a d\xE9masqu\xE9"},{k:"pousse",n:"La main dans le dos",d:n=>`${n} poussette${n>1?"s":""}`},{k:"plouf",n:"Le gratin\xE9",d:n=>`tomb\xE9 ${n} fois dans le po\xEAlon`}];function Xd(){let n=[],e=new Map;for(let t of lx){let i=O.players.filter(r=>r.ready).map(r=>({p:r,x:O.stat[r.id]?.[t.k]||0})).filter(r=>r.x>0).sort((r,a)=>a.x-r.x||(e.get(r.p.id)||0)-(e.get(a.p.id)||0));if(!i.length)continue;let s=i.filter(r=>r.x===i[0].x).sort((r,a)=>(e.get(r.p.id)||0)-(e.get(a.p.id)||0))[0];(e.get(s.p.id)||0)>=2||(e.set(s.p.id,(e.get(s.p.id)||0)+1),n.push({k:t.k,n:t.n,p:s.p,d:t.d(s.x)}))}return n}async function cx(){let n=O.players.filter(o=>o.ready).sort((o,l)=>l.score-o.score),e=Xd();if(!n.length)return;await Ks(()=>{H.clear(),O.line({walk:!1}),k.meule.go("cote"),k.view("question"),k.cut(),H.tagsMode("pied"),n.forEach(o=>H.tag(o))}),O.wait(O.players,"La remise des troph\xE9es"),$e("fete"),await ze("C\u2019est l\u2019heure des troph\xE9es. Ils ne valent rien, mais ils font mal.",{mood:"content"});for(let o of e.slice(0,5)){let l=k.chars.get(o.p.id);H.panel(`<div class="q"><h3>Troph\xE9e</h3><h2 class="big">${et(o.n)}</h2></div>`,"side"),H.fit(H.$(".big"),5,3),pe.roul(),ze(`${o.n}\u2026`,{mood:"louche"}),await re.sleep(1.9),pe.tada(),l.set("cheer"),k.burst(l.pos.x,2.6,2.6,40),H.panel(`<div class="q"><h3>${et(o.n)}</h3><div class="hero">${$t(o.p,"xxl")}<h2>${et(o.p.name)}</h2></div><p class="hint">${et(o.d)}</p></div>`,"side"),await ze(`${o.p.name} ! ${o.d[0].toUpperCase()+o.d.slice(1)}.`,{mood:"content",hold:.7}),l.set("idle")}await Ks(()=>{H.clear(),k.meule.go("haut"),H.tagsMode("tete"),n.slice(3).forEach((l,c)=>{let h=c%2?1:-1,u=Math.floor(c/2);k.chars.get(l.id).place(h*(4.6+u*1.35),1.4+u%2*.6).set("idle").face(-h*.4)}),n.slice(0,3).forEach((l,c)=>k.chars.get(l.id).place([0,-2.1,2.1][c],-.3).face(0)),n.forEach(l=>H.tag(l)),n.slice(0,3).forEach(l=>{H.tags.get(l.id).hide=!0,k.chars.get(l.id).root.visible=!1}),k.cam([0,4.2,15],[0,2.7,0],38),k.cut()}),$e("tension");let t=async(o,l,c)=>{let h=n[o];if(!h)return;let u=k.chars.get(h.id);await ze(c,{mood:"louche",hold:.1}),pe.roul(),await re.sleep(1.1),u.root.visible=!0,H.tag(h,{txt:`${Math.round(h.score)}`}).hide=!1,Wd(u,l,o?"#FFCB45":"#FFB01F"),u.set("cheer"),u.setHat(o?"haut":"couronne"),pe[o?"bon":"tada"](),k.burst(u.pos.x,l+2,0,60),await ze(`${h.name} !`,{mood:"content",hold:.5})};await t(2,1,"Troisi\xE8me place\u2026"),await t(1,1.7,"Deuxi\xE8me place\u2026"),$e(null),await t(0,2.6,"Et le roi, ou la reine, de la raclette est\u2026"),$e("fete"),k.party=!0,k.chars.forEach(o=>o.set("dance")),k.chars.get(n[0].id).set("cheer"),pe.bravo();for(let o=0;o<4;o++)k.confetti(90),pe.feu(),await re.sleep(1.1);O.wait(O.players,n[0].name+" gagne la Raclette Royale !");let i=await jc(e),s=document.createElement("canvas");s.width=960,s.height=Math.round(i.height*.8),s.getContext("2d").drawImage(i,0,0,960,s.height);let r=.84,a;do a=s.toDataURL("image/jpeg",r),r-=.1;while(a.length>48e4&&r>.3);O.uiAll({s:"end",img:a}),mt.gaz=i,await re.sleep(2.5),qd(),await Ks(()=>{O.line({walk:!1}),k.chars.forEach(o=>o.set("dance")),H.tagsMode("pied"),n.forEach(o=>{H.tag(o)}),k.meule.go("cote"),k.view("question"),k.cut(),H.panel('<div class="une"></div><div class="unet"><h2>La une est sur vos t\xE9l\xE9phones</h2><p class="hint">Gardez-la en souvenir</p><button id="re" type="button">Rejouer</button></div>',"gazette"),i.className="gz",H.$(".une").append(i)}),ze("Merci la table. Vous \xE9tiez presque digestes.",{mood:"content"}),O.phase="fin",O.uiAll({s:"end",img:a}),await new Promise(o=>{Pt("#re").onclick=o;let l=O.onVip;O.onVip=(c,h)=>{c==="start"?o():l(c,h)},mt.restore=()=>{O.onVip=l}}),mt.restore(),k.party=!1}function Vd(){try{sessionStorage.rr_state=JSON.stringify({code:Vt.code,done:mt.done,prog:[...mt.prog],players:O.players.filter(n=>n.ready).map(n=>({id:n.id,name:n.name,color:n.color,av:n.av,score:n.score,bot:n.bot,dossier:n.dossier})),stat:O.stat,log:O.log.slice(-200)})}catch{}}function hx(){try{let n=JSON.parse(sessionStorage.rr_state||"null");if(!n||n.code!==Vt.code||!n.players.length)return;for(let e of n.players){if(O.P(e.id))continue;let t={...e,on:e.bot,ready:!0,in:{},ev:[]};O.players.push(t),k.add(t),H.tag(t)}O.stat=n.stat||{},O.log=n.log||[],n.done.length&&(n.done.forEach(e=>mt.prog.delete(e)),mt.prog.size||Xi.forEach(e=>mt.prog.add(e.id)),Yr("Partie retrouv\xE9e : les scores sont gard\xE9s"))}catch{}}async function ux(){for(;;){await ix(),mt.done=[],O.phase="jeu",re.skip(),await Ks(()=>{H.clear(),k.meule.go("centre"),k.view("centre")}),O.wait(),$e("lobby"),O.line(),await ze(Qe(Td),{mood:"content"});let n=O.here();await ze(`${n.length} candidats, une seule couronne. Gardez vos t\xE9l\xE9phones charg\xE9s et vos doigts propres.`,{mood:"louche"});let e=Xi.filter(t=>mt.prog.has(t.id));for(let t=0;t<e.length;t++){let i=e[t];if(O.here().length<i.min)continue;O.players.forEach(r=>{r.gain=0,r.ev=[],r.in={}}),rl(1);try{await rx(i,t,e.length),H.clear(),await i.run(()=>O.here())}catch(r){console.error(i.id,r),window.__err=(window.__err||"")+i.id+": "+(r.stack||r)+`
`,O.cur=null,H.timer(0),H.clear()}O.players.forEach(r=>{r.curse=null}),mt.done.push(i.id),Vd();let s=t===e.length-1||mt.stop;if(await ax(s),s)break;await ox(e[t+1]),Vd()}await cx();try{delete sessionStorage.rr_state}catch{}O.players.forEach(t=>{t.score=0,t.gain=0,k.chars.get(t.id)?.setHat(t.color%2?"cone":"haut")}),O.stat={},O.log=[],O.drawings=[],Xi.forEach(t=>mt.prog.add(t.id))}}function Yr(n){let e=Pt("#toast");e.textContent=n,e.classList.add("on"),clearTimeout(Yr.t),Yr.t=setTimeout(()=>e.classList.remove("on"),3200)}function $d(){if(re.paused=re.paused?0:1,Pt("#pause").classList.toggle("on",!!re.paused),Vt.send(null,{k:"pause",on:!!re.paused}),re.paused)try{speechSynthesis.cancel()}catch{}else O.players.forEach(n=>n.on&&O.resend(n))}function Yd(){let n=Pt("#menu");if(n.classList.toggle("on")){let e=Yc();n.innerHTML=`<div class="box"><h2>R\xE9glages</h2><label>Musique <input type="range" min="0" max="1" step=".05" value="${us.music}" data-v="music"></label><label>Bruitages <input type="range" min="0" max="1.4" step=".05" value="${us.sfx}" data-v="sfx"></label><label>Voix de Jean-Raclette <select id="vx"><option value="">Charabia</option>${e.map((t,i)=>`<option value="${i}" ${Ht.on&&Ht.v===t?"selected":""}>${et(t.name)}</option>`).join("")}</select></label><div class="lst">${O.players.filter(t=>t.ready).map(t=>`<span>${pd(t)}<button type="button" data-k="${t.id}">Retirer</button></span>`).join("")}</div><div class="row"><button type="button" data-a="bot">Ajouter un robot</button><button type="button" data-a="full">Plein \xE9cran</button><button type="button" data-a="skip">Passer</button><button type="button" data-a="x">Fermer</button></div></div>`,n.querySelectorAll("[data-v]").forEach(t=>{t.oninput=()=>dd(t.dataset.v,+t.value)}),n.querySelector("#vx").onchange=t=>{Ht.on=t.target.value!=="",Ht.on&&(Ht.v=e[+t.target.value]),re.sleep(0).then(()=>ze("Bonjour, moi c\u2019est Jean-Raclette."))},n.onclick=t=>{let i=t.target.dataset.k,s=t.target.dataset.a;i&&(O.kick(i),n.classList.remove("on")),s==="bot"&&ds.add(),s==="full"&&Jd(),s==="skip"&&O.skip(),(s==="x"||t.target===n)&&n.classList.remove("on")}}}var Jd=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})};Pt("#cog").onclick=Yd;addEventListener("keydown",n=>{if(n.target.matches&&n.target.matches("input,select"))return;let e=n.key.toLowerCase();e===" "||e==="arrowright"?(n.preventDefault(),O.skip()):e==="p"?$d():e==="f"?Jd():e==="b"?ds.add():e==="m"||e==="escape"?Yd():e==="enter"&&dl()});async function dx(){await Promise.all([document.fonts.load("60px Shrikhand"),document.fonts.load('800 40px "Bricolage Grotesque Variable"')]).catch(()=>{}),k.init(Pt("#gl"),Pt("#labels")),k.meule.go("centre"),k.view("centre"),xd(),Vt.start({room:async(e,t)=>{Pt("#off").classList.remove("on"),mt.url=await md(),mt.qr=sx(mt.url+Vt.code),Pt("#coin").textContent=Vt.code,mt.room||(mt.room=1,hx());for(let i of e.on)O.onIn(i);O.phase==="lobby"&&Pt(".qr")&&(Pt(".qr").innerHTML=mt.qr,Pt(".code").textContent=Vt.code,Pt(".url").textContent=mt.url.replace(/^https?:\/\//,"").replace(/\/$/,""))},in:e=>O.onIn(e),out:e=>O.onOut(e),msg:(e,t)=>O.msg(e,t),off:()=>Pt("#off").classList.add("on"),dead:()=>Yr("Cette partie a \xE9t\xE9 ouverte sur un autre \xE9cran")});let n=()=>{ud(),Pt("#boot").remove(),kd.has("nofull")||document.documentElement.requestFullscreen?.().catch(()=>{});try{navigator.wakeLock?.request("screen").catch(()=>{})}catch{}ux()};Pt("#on").onclick=n,kd.has("auto")&&n()}Object.assign(window,{__rr:{show:O,world:k,clock:re,ui:H,net:Vt,bots:ds,st:mt,start:dl,GAMES:Xi,gazette:jc,trophies:Xd,music:$e,voice:Ht}});dx();
