(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Kf=0,zh=1,Jf=2;var Ns=1,$f=2,vr=3,Mi=0,Tn=1,ke=2,hi=0,Ar=1,kh=2,Hh=3,Gh=4,pl=5;var Us=100,jf=101,Qf=102,td=103,ed=104,ml=200,Ra=201,nd=202,id=203,Ca=204,yr=205,sd=206,rd=207,ad=208,od=209,ld=210,cd=211,hd=212,ud=213,fd=214,Do=0,Lo=1,No=2,ar=3,Uo=4,Fo=5,or=6,Bo=7,gl=0,dd=1,pd=2,Si=0,Vh=1,Wh=2,Xh=3,qh=4,Yh=5,Zh=6,Kh=7,Th="attached",md="detached",Jh=300,qi=301,ds=302,Pa=303,Ia=304,lr=1e3,xi=1001,Oo=1002,Ee=1003,xl=1004;var $h=1005;var Be=1006,gd=1007;var Fs=1008;var Ln=1009,jh=1010,Qh=1011,Mr=1012,_l=1013,Gn=1014,Nn=1015,Rn=1016,vl=1017,Al=1018,Bs=1020,tu=35902,eu=35899,nu=1021,iu=1022,Kn=1023,vi=1026,bi=1027,yl=1028,Ml=1029,ps=1030,Sl=1031;var bl=1033,Da=33776,La=33777,Na=33778,Ua=33779,wl=35840,El=35841,Tl=35842,Rl=35843,Cl=36196,Pl=37492,Il=37496,Dl=37488,Ll=37489,Fa=37490,Nl=37491,Ul=37808,Fl=37809,Bl=37810,Ol=37811,zl=37812,kl=37813,Hl=37814,Gl=37815,Vl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Zl=37821,Kl=36492,Jl=36494,$l=36495,jl=36283,Ql=36284,Ba=36285,tc=36286;var Kr=2300,zo=2301,Po=2302,Rh=2303,Ch=2400,Ph=2401,Ih=2402;var xd=3200;var Oa=0,_d=1,Yi="",Sn="srgb",Es="srgb-linear",Jr="linear",ye="srgb";var Io=7680;var vd=519,Ad=512,yd=513,Md=514,su=515,Sd=516,bd=517,ru=518,au=519,ou=35044,lu=35048;var cu="300 es",Zn=2e3,cr=2001;function vm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Am={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Am.Float16Array=Float16Array);function ym(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){let i=$r("canvas");return i.style.display="block",i}var lf={},hr=null;function jr(...i){let t="THREE."+i.shift();hr?hr("log",t,...i):console.log(t,...i)}function Ed(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=Ed(i);let t="THREE."+i.shift();if(hr)hr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Vt(...i){i=Ed(i);let t="THREE."+i.shift();if(hr)hr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _i(...i){let t=i.join(" ");t in lf||(lf[t]=!0,Bt(...i))}function Td(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rd={[Do]:Do,[No]:or,[Uo]:Uo,[ar]:Fo,[Lo]:Lo,[or]:No,[Bo]:Bo,[Fo]:ar},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jc=Math.PI/180,ko=180/Math.PI;function Zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Mm(i,t){return(i%t+t)%t}function Qc(i,t,e){return(1-e)*i+e*t}function ec(i){return Math.pow(2,Math.floor(Math.log2(i)))}function nc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Pd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var lt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],m=r[a+2],_=r[a+3];if(f!==_||c!==u||l!==p||h!==m){let g=c*u+l*p+h*m+f*_;g<0&&(u=-u,p=-p,m=-m,_=-_,g=-g);let d=1-o;if(g<.9995){let x=Math.acos(g),y=Math.sin(x);d=Math.sin(d*x)/y,o=Math.sin(o*x)/y,c=c*d+u*o,l=l*d+p*o,h=h*d+m*o,f=f*d+_*o}else{c=c*d+u*o,l=l*d+p*o,h=h*d+m*o,f=f*d+_*o;let x=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=x,l*=x,h*=x,f*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*f+c*p-l*u,t[e+1]=c*m+h*u+l*f-o*p,t[e+2]=l*m+h*p+o*u-c*f,t[e+3]=h*m-o*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),p=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*p*m,this._y=l*p*f-u*h*m,this._z=l*h*m+u*p*f,this._w=l*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+l*p*m,this._y=l*p*f-u*h*m,this._z=l*h*m-u*p*f,this._w=l*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-l*p*m,this._y=l*p*f+u*h*m,this._z=l*h*m+u*p*f,this._w=l*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-l*p*m,this._y=l*p*f+u*h*m,this._z=l*h*m-u*p*f,this._w=l*h*f+u*p*m;break;case"YZX":this._x=u*h*f+l*p*m,this._y=l*p*f+u*h*m,this._z=l*h*m-u*p*f,this._w=l*h*f-u*p*m;break;case"XZY":this._x=u*h*f-l*p*m,this._y=l*p*f-u*h*m,this._z=l*h*m+u*p*f,this._w=l*h*f+u*p*m;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return th.copy(this).projectOnVector(t),this.sub(th)}reflect(t){return this.sub(th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new B,cf=new sn,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],_=s[0],g=s[3],d=s[6],x=s[1],y=s[4],M=s[7],T=s[2],S=s[5],v=s[8];return r[0]=a*_+o*x+c*T,r[3]=a*g+o*y+c*S,r[6]=a*d+o*M+c*v,r[1]=l*_+h*x+f*T,r[4]=l*g+h*y+f*S,r[7]=l*d+h*M+f*v,r[2]=u*_+p*x+m*T,r[5]=u*g+p*y+m*S,r[8]=u*d+p*M+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,p=l*r-a*c,m=e*f+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eh.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eh.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},eh=new Kt,hf=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sm(){let i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:t,whitePoint:n,transfer:Jr,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}var le=Sm();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,Ho=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ws===void 0&&(Ws=$r("canvas")),Ws.width=t.width,Ws.height=t.height;let s=Ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bm=0,ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nh(s[a].image)):r.push(nh(s[a]))}else r=nh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var wm=0,ih=new B,bn=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=Be,a=Fs,o=Kn,c=Ln,l=i.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Zi(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lr:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lr:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Jh;bn.DEFAULT_ANISOTROPY=1;var re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],m=c[9],_=c[2],g=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,M=(p+1)/2,T=(d+1)/2,S=(h+u)/4,v=(f+_)/4,b=(m+g)/4;return y>M&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=v/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(f-_)/x,this.z=(u-h)/x,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Go=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Go{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ut=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,f,u,p,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,p,m,_,g)}set(t,e,n,s,r,a,o,c,l,h,f,u,p,m,_,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=m,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),a=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,m=o*h,_=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+m*l,e[5]=u-_*l,e[9]=-o*c,e[2]=_-u*l,e[6]=m+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,p=c*f,m=l*h,_=l*f;e[0]=u+_*o,e[4]=m*o-p,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=_+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,p=c*f,m=l*h,_=l*f;e[0]=u-_*o,e[4]=-a*f,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,p=a*f,m=o*h,_=o*f;e[0]=c*h,e[4]=m*l-p,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=p*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=_-u*f,e[8]=m*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*f+m,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*c,p=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=a*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Em,t,Tm)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),is.crossVectors(n,Bn),is.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),is.crossVectors(n,Bn)),is.normalize(),to.crossVectors(Bn,is),s[0]=is.x,s[4]=to.x,s[8]=Bn.x,s[1]=is.y,s[5]=to.y,s[9]=Bn.y,s[2]=is.z,s[6]=to.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],_=n[6],g=n[10],d=n[14],x=n[3],y=n[7],M=n[11],T=n[15],S=s[0],v=s[4],b=s[8],R=s[12],C=s[1],L=s[5],F=s[9],N=s[13],k=s[2],X=s[6],$=s[10],q=s[14],Z=s[3],W=s[7],j=s[11],ut=s[15];return r[0]=a*S+o*C+c*k+l*Z,r[4]=a*v+o*L+c*X+l*W,r[8]=a*b+o*F+c*$+l*j,r[12]=a*R+o*N+c*q+l*ut,r[1]=h*S+f*C+u*k+p*Z,r[5]=h*v+f*L+u*X+p*W,r[9]=h*b+f*F+u*$+p*j,r[13]=h*R+f*N+u*q+p*ut,r[2]=m*S+_*C+g*k+d*Z,r[6]=m*v+_*L+g*X+d*W,r[10]=m*b+_*F+g*$+d*j,r[14]=m*R+_*N+g*q+d*ut,r[3]=x*S+y*C+M*k+T*Z,r[7]=x*v+y*L+M*X+T*W,r[11]=x*b+y*F+M*$+T*j,r[15]=x*R+y*N+M*q+T*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],_=t[7],g=t[11],d=t[15],x=c*p-l*u,y=o*p-l*f,M=o*u-c*f,T=a*p-l*h,S=a*u-c*h,v=a*f-o*h;return e*(_*x-g*y+d*M)-n*(m*x-g*T+d*S)+s*(m*y-_*T+d*v)-r*(m*M-_*S+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],_=t[13],g=t[14],d=t[15],x=e*o-n*a,y=e*c-s*a,M=e*l-r*a,T=n*c-s*o,S=n*l-r*o,v=s*l-r*c,b=h*_-f*m,R=h*g-u*m,C=h*d-p*m,L=f*g-u*_,F=f*d-p*_,N=u*d-p*g,k=x*N-y*F+M*L+T*C-S*R+v*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/k;return t[0]=(o*N-c*F+l*L)*X,t[1]=(s*F-n*N-r*L)*X,t[2]=(_*v-g*S+d*T)*X,t[3]=(u*S-f*v-p*T)*X,t[4]=(c*C-a*N-l*R)*X,t[5]=(e*N-s*C+r*R)*X,t[6]=(g*M-m*v-d*y)*X,t[7]=(h*v-u*M+p*y)*X,t[8]=(a*F-o*C+l*b)*X,t[9]=(n*C-e*F-r*b)*X,t[10]=(m*S-_*M+d*x)*X,t[11]=(f*M-h*S-p*x)*X,t[12]=(o*R-a*L-c*b)*X,t[13]=(e*L-n*R+s*b)*X,t[14]=(_*y-m*T-g*x)*X,t[15]=(h*T-f*y+u*x)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,p=r*h,m=r*f,_=a*h,g=a*f,d=o*f,x=c*l,y=c*h,M=c*f,T=n.x,S=n.y,v=n.z;return s[0]=(1-(_+d))*T,s[1]=(p+M)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(p-M)*S,s[5]=(1-(u+d))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(m+y)*v,s[9]=(g-x)*v,s[10]=(1-(u+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),c=Xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let l=1/a,h=1/o,f=1/c;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,e.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Zn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),m,_;if(c)m=r/(a-r),_=a*r/(a-r);else if(o===Zn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===cr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Zn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),m,_;if(c)m=1/(a-r),_=a/(a-r);else if(o===Zn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===cr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xs=new B,si=new Ut,Em=new B(0,0,0),Tm=new B(1,1,1),is=new B,to=new B,Bn=new B,ff=new Ut,df=new sn,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ff,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return df.setFromEuler(this),this.setFromQuaternion(df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rm=0,pf=new B,qs=new sn,Ui=new Ut,eo=new B,Or=new B,Cm=new B,Pm=new sn,mf=new B(1,0,0),gf=new B(0,1,0),xf=new B(0,0,1),_f={type:"added"},Im={type:"removed"},Ys={type:"childadded",child:null},sh={type:"childremoved",child:null},rh=!0,ah=!0,En=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new wn,n=new sn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Kt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=rh,this.matrixWorldAutoUpdate=ah,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(mf,t)}rotateY(t){return this.rotateOnAxis(gf,t)}rotateZ(t){return this.rotateOnAxis(xf,t)}translateOnAxis(t,e){return pf.copy(t).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mf,t)}translateY(t){return this.translateOnAxis(gf,t)}translateZ(t){return this.translateOnAxis(xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?eo.copy(t):eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Or,eo,this.up):Ui.lookAt(eo,Or,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Ui),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_f),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Im),sh.child=t,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_f),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,Cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Pm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah=t}};En.DEFAULT_UP=new B(0,1,0);var xn=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dm={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),d=this._getHandJoint(l,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},ys={h:0,s:0,l:0};function oh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Mm(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=oh(a,r,t+1/3),this.g=oh(a,r,t),this.b=oh(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=Id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return le.workingToColorSpace(gn.copy(this),t),Math.round(ne(gn.r*255,0,255))*65536+Math.round(ne(gn.g*255,0,255))*256+Math.round(ne(gn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Sn){le.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(ys),ri.s===0&&(ri.h=ys.h),ys.s===0&&(ys.h=ri.h);let n=Qc(ri.h,ys.h,e),s=Qc(ri.s,ys.s,e),r=Qc(ri.l,ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new ft;ft.NAMES=Id;var Ts=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new B,Fi=new B,lh=new B,Bi=new B,Zs=new B,Ks=new B,vf=new B,ch=new B,hh=new B,uh=new B,fh=new re,dh=new re,ph=new re,ea=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Fi.subVectors(n,e),lh.subVectors(t,e);let a=ai.dot(ai),o=ai.dot(Fi),c=ai.dot(lh),l=Fi.dot(Fi),h=Fi.dot(lh),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(a,Bi.y),c.addScaledVector(o,Bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return fh.setScalar(0),dh.setScalar(0),ph.setScalar(0),fh.fromBufferAttribute(t,e),dh.fromBufferAttribute(t,n),ph.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fh,r.x),a.addScaledVector(dh,r.y),a.addScaledVector(ph,r.z),a}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Fi.subVectors(t,e),ai.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ai.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Zs.subVectors(s,n),Ks.subVectors(r,n),ch.subVectors(t,n);let c=Zs.dot(ch),l=Ks.dot(ch);if(c<=0&&l<=0)return e.copy(n);hh.subVectors(t,s);let h=Zs.dot(hh),f=Ks.dot(hh);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Zs,a);uh.subVectors(t,r);let p=Zs.dot(uh),m=Ks.dot(uh);if(m>=0&&p<=m)return e.copy(r);let _=p*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Ks,o);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return vf.subVectors(r,s),o=(f-h)/(f-h+(p-m)),e.copy(s).addScaledVector(vf,o);let d=1/(g+_+u);return a=_*d,o=u*d,e.copy(n).addScaledVector(Zs,a).addScaledVector(Ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zr),io.subVectors(this.max,zr),Js.subVectors(t.a,zr),$s.subVectors(t.b,zr),js.subVectors(t.c,zr),!mh(Lm,Js,$s,js,io)))return!1;ss.subVectors($s,Js),rs.subVectors(js,$s),Ms.subVectors(Js,js);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ms.z,Ms.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ms.z,0,-Ms.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ms.y,Ms.x,0];return mh(e,Js,$s,js,io)?(so.crossVectors(ss,rs),e=[so.x,so.y,so.z],mh(e,Js,$s,js,io)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new B,new B,new B,new B,new B,new B,new B,new B],oi=new B,no=new li,Js=new B,$s=new B,js=new B,ss=new B,rs=new B,Ms=new B,zr=new B,io=new B,so=new B,Ss=new B,Lm=[1,0,0,0,1,0,0,0,1];function mh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),c=t.dot(Ss),l=e.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ze=new B,ro=new lt,Nm=0,hn=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ou,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?nc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pd(t,this.array)}};var Rs=class extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var na=class extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var zt=class extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Um=new li,kr=new B,gh=new B,yi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Um.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(gh)),this.expandByPoint(kr.copy(t.center).sub(gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fm=0,Yn=new Ut,xh=new En,Qs=new B,On=new li,Hr=new li,mi=new B,ao=new B,oo=new B,Me=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vm(t)?na:Rs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return xh.lookAt(t),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,On.min),oo.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(oo)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(ao.addVectors(On.min,Hr.min),oo.addVectors(On.max,Hr.max),On.expandByPoint(ao),On.expandByPoint(oo)):(On.expandByPoint(Hr.min),On.expandByPoint(Hr.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)mi.fromBufferAttribute(o,l),c&&(Qs.fromBufferAttribute(t,l),mi.add(Qs)),s=Math.max(s,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new B,c[R]=new B;let h=new B,f=new B,u=new B,p=new lt,m=new lt,_=new lt,g=new B,d=new B;function x(R,C,L){l[R]=l[C]=l[L]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,L),p.fromBufferAttribute(r,R),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,L),f.sub(h),u.sub(h),m.sub(p),_.sub(p);let F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(F),d.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(F),o[R].add(g),o[C].add(g),o[L].add(g),c[R].add(d),c[C].add(d),c[L].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,C=y.length;R<C;++R){let L=y[R],F=L.start,N=L.count;for(let k=F,X=Math.min(t.count,F+N);k<X;k+=3)x(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new B,T=new B,S=new B,v=new B;function b(R){S.fromBufferAttribute(s,R),v.copy(S);let C=o[R];M.copy(C),M.sub(S.multiplyScalar(S.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,C);let F=T.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,F)}for(let R=0,C=n.count;R<C;++R)l[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,h=new B,f=new B;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),p=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let d=0;d<h;d++)u[m++]=l[p++]}return new hn(u,h,f)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=t(u,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ou,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Af(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Af(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Af(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new B,os=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?nc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pd(t,this.data.array)}},_h=new B,Bm=new B,Om=new Kt,zn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_h.subVectors(n,e).cross(Bm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(_h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Om.getNormalMatrix(t),s=this.coplanarPoint(_h).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zm=0,Hi=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Ar,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=yr,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var zi=new B,vh=new B,lo=new B,co=new B,ia=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vh.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),co.copy(this.origin).sub(vh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lo),o=co.dot(this.direction),c=-co.dot(lo),l=co.lengthSq(),h=Math.abs(1-a*a),f,u,p,m;if(h>0)if(f=a*c-o,u=a*o-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,p=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vh).addScaledVector(lo,u),p}intersectSphere(t,e){if(t.radius<0)return null;zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,m=e.x-a.x,_=e.y-a.y,g=e.z-a.z,d=n.x-a.x,x=n.y-a.y,y=n.z-a.z,M=Math.abs(c),T=Math.abs(l),S=Math.abs(h),v,b,R,C,L,F,N,k,X,$,q,Z;if(M>=T&&M>=S?(R=c,F=f,X=m,Z=d,c>=0?(v=l,b=h,C=u,L=p,N=_,k=g,$=x,q=y):(v=h,b=l,C=p,L=u,N=g,k=_,$=y,q=x)):T>=S?(R=l,F=u,X=_,Z=x,l>=0?(v=h,b=c,C=p,L=f,N=g,k=m,$=y,q=d):(v=c,b=h,C=f,L=p,N=m,k=g,$=d,q=y)):(R=h,F=p,X=g,Z=y,h>=0?(v=c,b=l,C=f,L=u,N=m,k=_,$=d,q=x):(v=l,b=c,C=u,L=f,N=_,k=m,$=x,q=d)),R===0)return null;let W=v/R,j=b/R,ut=1/R,xt=C-W*F,Wt=L-j*F,tt=N-W*X,vt=k-j*X,Et=$-W*Z,Ot=q-j*Z,St=Et*vt-Ot*tt,jt=xt*Ot-Wt*Et,qe=tt*Wt-vt*xt;if(s){if(St<0||jt<0||qe<0)return null}else if((St<0||jt<0||qe<0)&&(St>0||jt>0||qe>0))return null;let kt=St+jt+qe;if(kt===0)return null;let Se=ut*(St*F+jt*X+qe*Z);return(kt>0?Se<0:Se>0)?null:this.at(Se/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xo=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yf=new Ut,bs=new ia,ho=new yi,Mf=new B,uo=new B,fo=new B,po=new B,Sf=new B,bf=new B,wf=new B,mo=new lt,go=new lt,xo=new lt,Ah=new re,_o=new re,Ef=new B,vo=new B,ce=class extends En{constructor(t=new Me,e=new Xo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){_o.setScalar(0);for(let l=0,h=a.length;l<h;l++){let f=c[l];f!==0&&(Ah.fromBufferAttribute(a[l],e),o?_o.addScaledVector(Ah,f):_o.addScaledVector(Ah.sub(n),f))}n.add(_o)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(ho.containsPoint(bs.origin)===!1&&(bs.intersectSphere(ho,Mf)===null||bs.origin.distanceToSquared(Mf)>(t.far-t.near)**2))&&(yf.copy(r).invert(),bs.copy(t.ray).applyMatrix4(yf),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=x,T=y;M<T;M+=3){let S=o.getX(M),v=o.getX(M+1),b=o.getX(M+2);s=Ao(this,d,t,n,l,h,f,S,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){let x=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);s=Ao(this,a,t,n,l,h,f,x,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),y=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let M=x,T=y;M<T;M+=3){let S=M,v=M+1,b=M+2;s=Ao(this,d,t,n,l,h,f,S,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){let x=g,y=g+1,M=g+2;s=Ao(this,a,t,n,l,h,f,x,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function km(i,t,e,n,s,r,a,o){let c;if(t.side===Tn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Mi,o),c===null)return null;vo.copy(o),vo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(vo);return l<e.near||l>e.far?null:{distance:l,point:vo.clone(),object:i}}function Ao(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,uo),i.getVertexAttribute("position",c,fo),i.getVertexAttribute("position",l,po);let h=km(i,t,e,n,uo,fo,po,Ef);if(h){let f=new B;ea.getBarycoord(Ef,uo,fo,po,f),s&&(i.getVertexAttribute("uv",o,mo),i.getVertexAttribute("uv",c,go),i.getVertexAttribute("uv",l,xo),h.uv=new lt().addScaledVector(mo,f.x).addScaledVector(go,f.y).addScaledVector(xo,f.z)),r&&(i.getVertexAttribute("uv1",o,mo),i.getVertexAttribute("uv1",c,go),i.getVertexAttribute("uv1",l,xo),h.uv1=new lt().addScaledVector(mo,f.x).addScaledVector(go,f.y).addScaledVector(xo,f.z)),a&&(i.getVertexAttribute("normal",o,Sf),i.getVertexAttribute("normal",c,bf),i.getVertexAttribute("normal",l,wf),h.normal=new B().addScaledVector(Sf,f.x).addScaledVector(bf,f.y).addScaledVector(wf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new B,materialIndex:0};ea.getNormal(uo,fo,po,u.normal),h.face=u,h.barycoord=f}return h}var Gr=new re,Tf=new re,Rf=new re,Cf=new re,Vr=new re,yo=new B,yh=new yi,Pf=new Ut,Mh=new ia,sa=class extends ce{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Th,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,yo),this.boundingBox.expandByPoint(yo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,yo),this.boundingSphere.expandByPoint(yo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yh.copy(this.boundingSphere),yh.applyMatrix4(s),t.ray.intersectsSphere(yh)!==!1&&(Pf.copy(s).invert(),Mh.copy(t.ray).applyMatrix4(Pf),!(this.boundingBox!==null&&Mh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Mh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Vr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Vr),n.x=Vr.x,n.y=Vr.y,n.z=Vr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===md?this.bindMatrixInverse.copy(this.bindMatrix).invert():Bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Tf.fromBufferAttribute(s.attributes.skinIndex,t),Rf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Gr.copy(e),e.set(0,0,0,0)):(Gr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Gr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Rf.getComponent(r);if(a!==0){let o=Tf.getComponent(r);Cf.copy(Gr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Cf,a)}}return e.isVector4&&(e.w=Gr.w),e.applyMatrix4(this.bindMatrixInverse)}},dr=class extends En{constructor(){super(),this.isBone=!0,this.type="Bone"}},Gi=class extends bn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ee,h=Ee,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},If=new Ut,Hm=new Ut,ra=class i{constructor(t=[],e=[]){this.uuid=Zi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Bt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ut;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Hm;If.multiplyMatrices(o,e[r]),If.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Gi(e,t,t,Kn,Nn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Bt("Skeleton: No bone found with UUID:",r),a=new dr),this.bones.push(a),this.boneInverses.push(new Ut().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},ls=class extends hn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new Ut,Df=new Ut,Mo=[],Lf=new li,Gm=new Ut,Wr=new ce,Xr=new yi,Cs=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),Lf.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(Lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),Xr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Df.multiplyMatrices(n,tr),Wr.matrixWorld=Df,Wr.raycast(t,Mo);for(let a=0,o=Mo.length;a<o;a++){let c=Mo[a];c.instanceId=r,c.object=this,e.push(c)}Mo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gi(new Float32Array(s*this.count),s,this.count,yl,Nn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new yi,Vm=new lt(.5,.5),So=new B,cs=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],p=r[7],m=r[8],_=r[9],g=r[10],d=r[11],x=r[12],y=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-a,p-h,d-m,T-x).normalize(),s[1].setComponents(l+a,p+h,d+m,T+x).normalize(),s[2].setComponents(l+o,p+f,d+_,T+y).normalize(),s[3].setComponents(l-o,p-f,d-_,T-y).normalize(),n)s[4].setComponents(c,u,g,M).normalize(),s[5].setComponents(l-c,p-u,d-g,T-M).normalize();else if(s[4].setComponents(l-c,p-u,d-g,T-M).normalize(),e===Zn)s[5].setComponents(l+c,p+u,d+g,T+M).normalize();else if(e===cr)s[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=Vm.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(So.x=s.normal.x>0?t.max.x:t.min.x,So.y=s.normal.y>0?t.max.y:t.min.y,So.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nf=new Ut,qo=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cs),n[s].setFromProjectionMatrix(Nf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var aa=class extends bn{constructor(t=[],e=qi,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oa=class extends bn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class extends bn{constructor(t,e,n=Gn,s,r,a,o=Ee,c=Ee,l,h=vi,f=1){if(h!==vi&&h!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},la=class extends ci{constructor(t,e=Gn,n=qi,s,r,a=Ee,o=Ee,c,l=vi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ca=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pe=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(f,2));function m(_,g,d,x,y,M,T,S,v,b,R){let C=M/v,L=T/b,F=M/2,N=T/2,k=S/2,X=v+1,$=b+1,q=0,Z=0,W=new B;for(let j=0;j<$;j++){let ut=j*L-N;for(let xt=0;xt<X;xt++){let Wt=xt*C-F;W[_]=Wt*x,W[g]=ut*y,W[d]=k,l.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[d]=S>0?1:-1,h.push(W.x,W.y,W.z),f.push(xt/v),f.push(1-j/b),q+=1}}for(let j=0;j<b;j++)for(let ut=0;ut<v;ut++){let xt=u+ut+X*j,Wt=u+ut+X*(j+1),tt=u+(ut+1)+X*(j+1),vt=u+(ut+1)+X*j;c.push(xt,Wt,vt),c.push(Wt,tt,vt),Z+=6}o.addGroup(p,Z,R),p+=Z,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Vi=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new B,h=new lt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(o,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xe=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],m=0,_=[],g=n/2,d=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(p,2));function x(){let M=new B,T=new B,S=0,v=(e-t)/n;for(let b=0;b<=r;b++){let R=[],C=b/r,L=C*(e-t)+t;for(let F=0;F<=s;F++){let N=F/s,k=N*c+o,X=Math.sin(k),$=Math.cos(k);T.x=L*X,T.y=-C*n+g,T.z=L*$,f.push(T.x,T.y,T.z),M.set(X,v,$).normalize(),u.push(M.x,M.y,M.z),p.push(N,1-C),R.push(m++)}_.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let C=_[R][b],L=_[R+1][b],F=_[R+1][b+1],N=_[R][b+1];(t>0||R!==0)&&(h.push(C,L,N),S+=3),(e>0||R!==r-1)&&(h.push(L,F,N),S+=3)}l.addGroup(d,S,0),d+=S}function y(M){let T=m,S=new lt,v=new B,b=0,R=M===!0?t:e,C=M===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,g*C,0),u.push(0,C,0),p.push(.5,.5),m++;let L=m;for(let F=0;F<=s;F++){let k=F/s*c+o,X=Math.cos(k),$=Math.sin(k);v.x=R*$,v.y=g*C,v.z=R*X,f.push(v.x,v.y,v.z),u.push(0,C,0),S.x=X*.5+.5,S.y=$*.5*C+.5,p.push(S.x,S.y),m++}for(let F=0;F<s;F++){let N=T+F,k=L+F;M===!0?h.push(k,k+1,N):h.push(k+1,k,N),b+=3}l.addGroup(d,b,M===!0?1:2),d+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},We=class i extends Xe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yo=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let y=new B,M=new B,T=new B;for(let S=0;S<e.length;S+=3)p(e[S+0],y),p(e[S+1],M),p(e[S+2],T),c(y,M,T,x)}function c(x,y,M,T){let S=T+1,v=[];for(let b=0;b<=S;b++){v[b]=[];let R=x.clone().lerp(M,b/S),C=y.clone().lerp(M,b/S),L=S-b;for(let F=0;F<=L;F++)F===0&&b===S?v[b][F]=R:v[b][F]=R.clone().lerp(C,F/L)}for(let b=0;b<S;b++)for(let R=0;R<2*(S-b)-1;R++){let C=Math.floor(R/2);R%2===0?(u(v[b][C+1]),u(v[b+1][C]),u(v[b][C])):(u(v[b][C+1]),u(v[b+1][C+1]),u(v[b+1][C]))}}function l(x){let y=new B;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let x=new B;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let M=g(x)/2/Math.PI+.5,T=d(x)/Math.PI+.5;a.push(M,1-T)}m(),f()}function f(){for(let x=0;x<a.length;x+=6){let y=a[x+0],M=a[x+2],T=a[x+4],S=Math.max(y,M,T),v=Math.min(y,M,T);S>.9&&v<.1&&(y<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function p(x,y){let M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function m(){let x=new B,y=new B,M=new B,T=new B,S=new lt,v=new lt,b=new lt;for(let R=0,C=0;R<r.length;R+=9,C+=6){x.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),S.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),T.copy(x).add(y).add(M).divideScalar(3);let L=g(T);_(S,C+0,x,L),_(v,C+2,y,L),_(b,C+4,M,L)}}function _(x,y,M,T){T<0&&x.x===1&&(a[y]=x.x-1),M.x===0&&M.z===0&&(a[y]=T/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new lt:new B);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],a=[],o=new B,c=new Ut;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ne(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ne(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zo=class extends pr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hu(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Uf=new B,Ff=new B,Sh=new hu,bh=new hu,wh=new hu,Ko=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ff.subVectors(s[0],s[1]).add(s[0]),l=Ff);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Uf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Uf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Sh.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,m,_,g),bh.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,m,_,g),wh.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Sh.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),bh.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),wh.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Sh.calc(c),bh.calc(c),wh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Wm(i,t){let e=1-i;return e*e*t}function Xm(i,t){return 2*(1-i)*i*t}function qm(i,t){return i*i*t}function Yr(i,t,e,n){return Wm(i,t)+Xm(i,e)+qm(i,n)}function Ym(i,t){let e=1-i;return e*e*e*t}function Zm(i,t){let e=1-i;return 3*e*e*i*t}function Km(i,t){return 3*(1-i)*i*i*t}function Jm(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return Ym(i,t)+Zm(i,e)+Km(i,n)+Jm(i,s)}var ha=class extends kn{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends kn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y),Zr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends kn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends kn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends kn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Yr(t,s.x,r.x,a.x),Yr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends kn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Yr(t,s.x,r.x,a.x),Yr(t,s.y,r.y,a.y),Yr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Bf(o,c.x,l.x,h.x,f.x),Bf(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},Of=Object.freeze({__proto__:null,ArcCurve:Zo,CatmullRomCurve3:Ko,CubicBezierCurve:ha,CubicBezierCurve3:Jo,EllipseCurve:pr,LineCurve:ua,LineCurve3:$o,QuadraticBezierCurve:fa,QuadraticBezierCurve3:jo,SplineCurve:da}),Qo=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Of[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Of[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},pa=class extends Qo{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ua(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fa(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ha(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new da(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new pr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mr=class extends pa{constructor(t){super(t),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new pa().fromJSON(s))}return this}};function $m(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Dd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=n0(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,f=c;for(let u=e;u<s;u+=e){let p=i[u],m=i[u+1];p<o&&(o=p),m<c&&(c=m),p>h&&(h=p),m>f&&(f=m)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return ma(r,a,e,o,c,l,0),a}function Dd(i,t,e,n,s){let r;if(s===d0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=zf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=zf(a/n|0,i[a],i[a+1],r);return r&&gr(r,r.next)&&(xa(r),r=r.next),r}function Ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ma(i,t,e,n,s,r,a){if(!i)return;!a&&r&&o0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Qm(i,n,s,r):jm(i)){t.push(c.i,i.i,l.i),xa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=t0(Ps(i),t),ma(i,t,e,n,s,r,2)):a===2&&e0(i,t,e,n,s,r):ma(Ps(i),t,e,n,s,r,1);break}}}function jm(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),p=Math.max(o,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=p&&qr(s,o,r,c,a,l,m.x,m.y)&&Oe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Qm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(o,c,l),m=Math.min(h,f,u),_=Math.max(o,c,l),g=Math.max(h,f,u),d=Dh(p,m,t,e,n),x=Dh(_,g,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=d&&M&&M.z<=x;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&qr(o,h,c,f,l,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&qr(o,h,c,f,l,u,M.x,M.y)&&Oe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&qr(o,h,c,f,l,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&qr(o,h,c,f,l,u,M.x,M.y)&&Oe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function t0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!gr(n,s)&&Nd(n,e,e.next,s)&&ga(n,s)&&ga(s,n)&&(t.push(n.i,e.i,s.i),xa(e),xa(e.next),e=i=s),e=e.next}while(e!==i);return Ps(e)}function e0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&h0(a,o)){let c=Ud(a,o);a=Ps(a,a.next),c=Ps(c,c.next),ma(a,t,e,n,s,r,0),ma(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function n0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Dd(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(c0(l))}s.sort(i0);for(let r=0;r<s.length;r++)e=s0(s[r],e);return e}function i0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function s0(i,t){let e=r0(i,t);if(!e)return t;let n=Ud(e,i);return Ps(n,n.next),Ps(e,e.next)}function r0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(gr(i,e))return e;do{if(gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ld(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ga(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&a0(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function a0(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function o0(i,t,e,n){let s=i;do s.z===0&&(s.z=Dh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,l0(s)}function l0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Dh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function c0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ld(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function qr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ld(i,t,e,n,s,r,a,o)}function h0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!u0(i,t)&&(ga(i,t)&&ga(t,i)&&f0(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||gr(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gr(i,t){return i.x===t.x&&i.y===t.y}function Nd(i,t,e,n){let s=wo(Oe(i,t,e)),r=wo(Oe(i,t,n)),a=wo(Oe(e,n,i)),o=wo(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&bo(i,e,t)||r===0&&bo(i,n,t)||a===0&&bo(e,i,n)||o===0&&bo(e,t,n))}function bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wo(i){return i>0?1:i<0?-1:0}function u0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ga(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function f0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ud(i,t){let e=Lh(i.i,i.x,i.y),n=Lh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zf(i,t,e,n){let s=Lh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function d0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Nh=class{static triangulate(t,e,n=2){return $m(t,e,n)}},rr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];kf(t),Hf(n,t);let a=t.length;e.forEach(kf);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Hf(n,e[c]);let o=Nh.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function kf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var _a=class i extends Yo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Wi=class i extends Me{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,f=new B,u=new lt,p=new B,m=new B,_=new B,g=0,d=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,p.x=d*1,p.y=-g,p.z=d*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,p.x=d*1,p.y=-g,p.z=d*0,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(m)}for(let x=0;x<=e;x++){let y=n+x*h*s,M=Math.sin(y),T=Math.cos(y);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*M,f.y=t[S].y,f.z=t[S].x*T,a.push(f.x,f.y,f.z),u.x=x/e,u.y=S/(t.length-1),o.push(u.x,u.y);let v=c[3*S+0]*M,b=c[3*S+1],R=c[3*S+0]*T;l.push(v,b,R)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let M=y+x*t.length,T=M,S=M+t.length,v=M+t.length+1,b=M+1;r.push(T,S,b),r.push(v,b,S)}this.setIndex(r),this.setAttribute("position",new zt(a,3)),this.setAttribute("uv",new zt(o,2)),this.setAttribute("normal",new zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var rn=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,p=[],m=[],_=[],g=[];for(let d=0;d<h;d++){let x=d*u-a;for(let y=0;y<l;y++){let M=y*f-r;m.push(M,-x,0),_.push(0,0,1),g.push(y/o),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<o;x++){let y=x+l*d,M=x+l*(d+1),T=x+1+l*(d+1),S=x+1+l*d;p.push(y,M,S),p.push(M,T,S)}this.setIndex(p),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var va=class i extends Me{constructor(t=new mr([new lt(0,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(a,2));function l(h){let f=s.length/3,u=h.extractPoints(e),p=u.shape,m=u.holes;rr.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,d=m.length;g<d;g++){let x=m[g];rr.isClockWise(x)===!0&&(m[g]=x.reverse())}let _=rr.triangulateShape(p,m);for(let g=0,d=m.length;g<d;g++){let x=m[g];p=p.concat(x)}for(let g=0,d=p.length;g<d;g++){let x=p[g];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let g=0,d=_.length;g<d;g++){let x=_[g],y=x[0]+f,M=x[1]+f,T=x[2]+f;n.push(y,M,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return p0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function p0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ge=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new B,u=new B,p=[],m=[],_=[],g=[];for(let d=0;d<=n;d++){let x=[],y=d/n,M=a+y*o,T=t*Math.cos(M),S=Math.sqrt(t*t-T*T),v=0;d===0&&a===0?v=.5/e:d===n&&c===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let R=b/e,C=s+R*r;f.x=-S*Math.cos(C),f.y=T,f.z=S*Math.sin(C),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(R+v,1-y),x.push(l++)}h.push(x)}for(let d=0;d<n;d++)for(let x=0;x<e;x++){let y=h[d][x+1],M=h[d][x],T=h[d+1][x],S=h[d+1][x+1];(d!==0||a>0)&&p.push(y,M,S),(d!==n-1||c<Math.PI)&&p.push(M,T,S)}this.setIndex(p),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xi=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new B,p=new B,m=new B;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let d=0;d<=s;d++){let x=d/s*r;p.x=(t+e*Math.cos(g))*Math.cos(x),p.y=(t+e*Math.cos(g))*Math.sin(x),p.z=e*Math.sin(g),l.push(p.x,p.y,p.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),m.subVectors(p,u).normalize(),h.push(m.x,m.y,m.z),f.push(d/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let d=(s+1)*_+g-1,x=(s+1)*(_-1)+g-1,y=(s+1)*(_-1)+g,M=(s+1)*_+g;c.push(d,x,M),c.push(x,y,M)}this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Gf(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Gf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function Gf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function m0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Fd={clone:Os,merge:_n},g0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g0,this.fragmentShader=x0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=m0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tl=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Aa=class extends Hi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ft(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ya=class extends Hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},el=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nl=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},il=class extends hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,o=2*e-n;break;case Ih:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ph:a=t,c=2*n-e;break;case Ih:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,d=-u*g+2*u*_-u*m,x=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,y=(-1-p)*g+(1.5+p)*_+.5*m,M=p*g-p*_;for(let T=0;T!==o;++T)r[T]=d*a[h+T]+x*a[l+T]+y*a[c+T]+M*a[f+T];return r}},sl=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},rl=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},al=class extends hs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),_=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*_+a[c+g]*m;return r}let u=o*2,p=t-1;for(let m=0;m!==o;++m){let _=a[l+m],g=a[c+m],d=p*u+m*2,x=f[d],y=f[d+1],M=t*u+m*2,T=h[M],S=h[M+1],v=v0(n,e,x,T,s);r[m]=Bd(v,_,y,S,g)}return r}};function Bd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function _0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function v0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Bd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=_0(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Eo(t.settings)&&(n.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case zo:e=this.InterpolantFactoryMethodLinear;break;case Po:e=this.InterpolantFactoryMethodSmooth;break;case Rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Eo(this.settings)&&(Vf(this.settings.inTangents,t),Vf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Eo(this.settings)&&(Wf(this.settings.inTangents,t),Wf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Vt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Vt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ym(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Vt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Po,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[u+m]||_!==e[p+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=zo;var us=class extends Hn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Kr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="color";var ll=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="number";var cl=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)sn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ma=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Hn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Kr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="vector";var ul=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],m=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Od=new ul,fl=class{constructor(t){this.manager=t!==void 0?t:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=class extends En{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sa=class extends xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Eh=new Ut,Xf=new B,qf=new B,ba=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xf),qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===cr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},To=new B,Ro=new sn,gi=new B,Is=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(To,Ro,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ro,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(To,Ro,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ro,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new B,Yf=new lt,Zf=new lt,Dn=class extends Is{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Yf,Zf),e.subVectors(Zf,Yf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Uh=class extends ba{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}},Ds=class extends xr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ls=class extends Is{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fh=class extends ba{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wa=class extends xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ea=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ta=class extends Wo{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var nr=-90,ir=1,_r=class extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new Dn(nr,ir,t,e);r.layers=this.layers,this.add(r);let a=new Dn(nr,ir,t,e);a.layers=this.layers,this.add(a);let o=new Dn(nr,ir,t,e);o.layers=this.layers,this.add(o);let c=new Dn(nr,ir,t,e);c.layers=this.layers,this.add(c);let l=new Dn(nr,ir,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},dl=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fu="\\[\\]\\.:\\/",A0=new RegExp("["+fu+"]","g"),du="[^"+fu+"]",y0="[^"+fu.replace("\\.","")+"]",M0=/((?:WC+[\/:])*)/.source.replace("WC",du),S0=/(WCOD+)?/.source.replace("WCOD",y0),b0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),w0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),E0=new RegExp("^"+M0+S0+b0+w0+"$"),T0=["material","materials","bones","map"],Co=["__proto__","constructor","prototype"],Bh=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A0,"")}static parseTrackName(t){let e=E0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);T0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Co.includes(n)||Co.includes(e.objectIndex)||Co.includes(s)||Co.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Bh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k1=new Float32Array(1);var Oh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function pu(i,t,e,n){let s=R0(n);switch(e){case nu:return i*t;case yl:return i*t/s.components*s.byteLength;case Ml:return i*t/s.components*s.byteLength;case ps:return i*t*2/s.components*s.byteLength;case Sl:return i*t*2/s.components*s.byteLength;case iu:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case bl:return i*t*4/s.components*s.byteLength;case Da:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:case Rl:return Math.max(i,16)*Math.max(t,8)/4;case wl:case Tl:return Math.max(i,8)*Math.max(t,8)/2;case Cl:case Pl:case Dl:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Il:case Fa:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Kl:case Jl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ba:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function R0(i){switch(i){case Ln:case jh:return{byteLength:1,components:1};case Mr:case Qh:case Rn:return{byteLength:2,components:1};case vl:case Al:return{byteLength:2,components:4};case Gn:case _l:case Nn:return{byteLength:4,components:1};case tu:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ap(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function P0(i){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,f),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let _=u[p],g=u[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,u[p]=g)}u.length=p+1;for(let m=0,_=u.length;m<_;m++){let g=u[m];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,L0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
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
#endif`,k0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tg=`#define PI 3.141592653589793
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
} // validated`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mg=`#ifdef USE_ANISOTROPY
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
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
#endif`,Rg=`uniform sampler2D dfgLUT;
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
}`,Cg=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qg=`#ifdef USE_NORMALMAP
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
#endif`,tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mx=`float getShadowMask() {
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
}`,gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,_x=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ix=`uniform sampler2D t2D;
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`uniform float backgroundBlurriness;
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`#include <common>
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
}`,Bx=`#if DEPTH_PACKING == 3200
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
}`,Ox=`#define DISTANCE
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
}`,zx=`#define DISTANCE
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`uniform float scale;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#define LAMBERT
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
}`,Yx=`#define LAMBERT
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
}`,Zx=`#define MATCAP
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
}`,Kx=`#define MATCAP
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
}`,Jx=`#define NORMAL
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
}`,$x=`#define NORMAL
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
}`,jx=`#define PHONG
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
}`,Qx=`#define PHONG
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
}`,t_=`#define STANDARD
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
}`,e_=`#define STANDARD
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
}`,n_=`#define TOON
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
}`,i_=`#define TOON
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
}`,s_=`uniform float size;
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
}`,r_=`uniform vec3 diffuse;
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
}`,a_=`#include <common>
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
}`,o_=`uniform vec3 color;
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
}`,l_=`uniform float rotation;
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
}`,c_=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:I0,alphahash_pars_fragment:D0,alphamap_fragment:L0,alphamap_pars_fragment:N0,alphatest_fragment:U0,alphatest_pars_fragment:F0,aomap_fragment:B0,aomap_pars_fragment:O0,batching_pars_vertex:z0,batching_vertex:k0,begin_vertex:H0,beginnormal_vertex:G0,bsdfs:V0,iridescence_fragment:W0,bumpmap_pars_fragment:X0,clipping_planes_fragment:q0,clipping_planes_pars_fragment:Y0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:K0,color_fragment:J0,color_pars_fragment:$0,color_pars_vertex:j0,color_vertex:Q0,common:tg,defaultnormal_vertex:eg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:ag,colorspace_pars_fragment:og,envmap_fragment:lg,envmap_common_pars_fragment:cg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Mg,envmap_vertex:fg,fog_vertex:dg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:_g,lights_lambert_fragment:vg,lights_lambert_pars_fragment:Ag,lights_pars_begin:yg,lights_toon_fragment:Sg,lights_toon_pars_fragment:bg,lights_phong_fragment:wg,lights_phong_pars_fragment:Eg,lights_physical_fragment:Tg,lights_physical_pars_fragment:Rg,lights_fragment_begin:Cg,lights_fragment_maps:Pg,lights_fragment_end:Ig,lightprobes_pars_fragment:Dg,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Fg,map_fragment:Bg,map_pars_fragment:Og,map_particle_fragment:zg,map_particle_pars_fragment:kg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Vg,morphcolor_vertex:Wg,morphnormal_vertex:Xg,morphtarget_pars_vertex:qg,morphtarget_vertex:Yg,normal_fragment_begin:Zg,normal_fragment_maps:Kg,normal_pars_fragment:Jg,normal_pars_vertex:$g,normal_vertex:jg,normalmap_pars_fragment:Qg,clearcoat_normal_fragment_begin:tx,clearcoat_normal_fragment_maps:ex,clearcoat_pars_fragment:nx,iridescence_pars_fragment:ix,opaque_fragment:sx,packing:rx,premultiplied_alpha_fragment:ax,project_vertex:ox,dithering_fragment:lx,dithering_pars_fragment:cx,roughnessmap_fragment:hx,roughnessmap_pars_fragment:ux,shadowmap_pars_fragment:fx,shadowmap_pars_vertex:dx,shadowmap_vertex:px,shadowmask_pars_fragment:mx,skinbase_vertex:gx,skinning_pars_vertex:xx,skinning_vertex:_x,skinnormal_vertex:vx,specularmap_fragment:Ax,specularmap_pars_fragment:yx,tonemapping_fragment:Mx,tonemapping_pars_fragment:Sx,transmission_fragment:bx,transmission_pars_fragment:wx,uv_pars_fragment:Ex,uv_pars_vertex:Tx,uv_vertex:Rx,worldpos_vertex:Cx,background_vert:Px,background_frag:Ix,backgroundCube_vert:Dx,backgroundCube_frag:Lx,cube_vert:Nx,cube_frag:Ux,depth_vert:Fx,depth_frag:Bx,distance_vert:Ox,distance_frag:zx,equirect_vert:kx,equirect_frag:Hx,linedashed_vert:Gx,linedashed_frag:Vx,meshbasic_vert:Wx,meshbasic_frag:Xx,meshlambert_vert:qx,meshlambert_frag:Yx,meshmatcap_vert:Zx,meshmatcap_frag:Kx,meshnormal_vert:Jx,meshnormal_frag:$x,meshphong_vert:jx,meshphong_frag:Qx,meshphysical_vert:t_,meshphysical_frag:e_,meshtoon_vert:n_,meshtoon_frag:i_,points_vert:s_,points_frag:r_,shadow_vert:a_,shadow_frag:o_,sprite_vert:l_,sprite_frag:c_},Ha=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:hi});r.uniforms.tEquirect.value=e;let a=new ce(s,r),o=e.minFilter;return e.minFilter===Fs&&(e.minFilter=Be),new _r(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},rc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new _r(1,10,null),this._boxMesh=new ce(new Pe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===qi||t.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ac(i,t,e){return new Ha(i,{minFilter:Fs,generateMipmaps:t,type:Rn,colorSpace:Es,depthBuffer:e})}function br(i,t,e){return new ze({name:i,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:Tn,blending:hi,depthTest:!1,depthWrite:!1})}function zd(i){return br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kd(i){return br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var h_=256,Hd=256,u_=512,xu=class{constructor(t){this._cubeMapGenerator=new rc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ec(6/r),16),h_),o=Math.min(2*a,Hd),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ac(a,!1,!1),n.texture.minFilter=Be);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=f_());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===qi||t.mapping===ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ec(s),Hd),u_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function f_(){return br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Mt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Ei={basic:{uniforms:_n([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:_n([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:_n([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:_n([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:_n([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new ft(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:_n([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:_n([Mt.points,Mt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:_n([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:_n([Mt.common,Mt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:_n([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:_n([Mt.sprite,Mt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:_n([Mt.common,Mt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:_n([Mt.lights,Mt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Ei.physical={uniforms:_n([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var ic={r:0,b:0,g:0},d_=new Ut,op=new Kt;op.set(-1,0,0,0,1,0,0,0,1);function p_(i,t,e,n,s,r){let a=new ft(0),o=s===!0?0:1,c,l,h=null,f=0,u=null,p=new WeakMap,m=null;function _(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let v=S.mapping;(v===qi||v===ds||v===Pa||v===Ia)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(T):S=t.get(S)}return S}function g(T){let S=T.background,v=p.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(T,v));let b=T.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==b){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new xu(i)),v.renderTarget=m.fromTexture(S,b,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function d(T){let S=!1,v=_(T);v===null?y(a,o):v&&v.isColor&&(y(v,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,S){let v=_(S);v&&v.isCubeTexture?(l===void 0&&(l=new ce(new Pe(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Os(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d_.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(op),l.material.toneMapped=le.getTransfer(v.colorSpace)!==ye,(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ce(new rn(2,2),new ze({name:"BackgroundMaterial",uniforms:Os(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=le.getTransfer(v.colorSpace)!==ye,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function y(T,S){T.getRGB(ic,uu(i)),e.buffers.color.setClear(ic.r,ic.g,ic.b,S,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:d,addToRenderList:x,dispose:M}}function m_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,F,N,k,X){let $=!1,q=f(L,k,N,F);r!==q&&(r=q,l(r.object)),$=p(L,k,N,X),$&&m(L,k,N,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(L,F,N,k),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,F,N,k){let X=k.wireframe===!0,$=n[F.id];$===void 0&&($={},n[F.id]=$);let q=L.isInstancedMesh===!0?L.id:0,Z=$[q];Z===void 0&&(Z={},$[q]=Z);let W=Z[N.id];W===void 0&&(W={},Z[N.id]=W);let j=W[X];return j===void 0&&(j=u(c()),W[X]=j),j}function u(L){let F=[],N=[],k=[];for(let X=0;X<e;X++)F[X]=0,N[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:k,object:L,attributes:{},index:null}}function p(L,F,N,k){let X=r.attributes,$=F.attributes,q=0,Z=N.getAttributes();for(let W in Z)if(Z[W].location>=0){let ut=X[W],xt=$[W];if(xt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(xt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(xt=L.instanceColor)),ut===void 0||ut.attribute!==xt||xt&&ut.data!==xt.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function m(L,F,N,k){let X={},$=F.attributes,q=0,Z=N.getAttributes();for(let W in Z)if(Z[W].location>=0){let ut=$[W];ut===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ut=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ut=L.instanceColor));let xt={};xt.attribute=ut,ut&&ut.data&&(xt.data=ut.data),X[W]=xt,q++}r.attributes=X,r.attributesNum=q,r.index=k}function _(){let L=r.newAttributes;for(let F=0,N=L.length;F<N;F++)L[F]=0}function g(L){d(L,0)}function d(L,F){let N=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;N[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),X[L]!==F&&(i.vertexAttribDivisor(L,F),X[L]=F)}function x(){let L=r.newAttributes,F=r.enabledAttributes;for(let N=0,k=F.length;N<k;N++)F[N]!==L[N]&&(i.disableVertexAttribArray(N),F[N]=0)}function y(L,F,N,k,X,$,q){q===!0?i.vertexAttribIPointer(L,F,N,X,$):i.vertexAttribPointer(L,F,N,k,X,$)}function M(L,F,N,k){_();let X=k.attributes,$=N.getAttributes(),q=F.defaultAttributeValues;for(let Z in $){let W=$[Z];if(W.location>=0){let j=X[Z];if(j===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let ut=j.normalized,xt=j.itemSize,Wt=t.get(j);if(Wt===void 0)continue;let tt=Wt.buffer,vt=Wt.type,Et=Wt.bytesPerElement,Ot=vt===i.INT||vt===i.UNSIGNED_INT||j.gpuType===_l;if(j.isInterleavedBufferAttribute){let St=j.data,jt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,qe=j.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let kt=0;kt<W.locationSize;kt++)d(W.location+kt,St.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let kt=0;kt<W.locationSize;kt++)g(W.location+kt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let kt=0;kt<W.locationSize;kt++)y(W.location+kt,xt/W.locationSize,vt,ut,jt*Et,(qe+xt/W.locationSize*kt)*Et,Ot)}else{if(j.isInstancedBufferAttribute){for(let St=0;St<W.locationSize;St++)d(W.location+St,j.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let St=0;St<W.locationSize;St++)g(W.location+St);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let St=0;St<W.locationSize;St++)y(W.location+St,xt/W.locationSize,vt,ut,xt*Et,xt/W.locationSize*St*Et,Ot)}}else if(q!==void 0){let ut=q[Z];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(W.location,ut);break;case 3:i.vertexAttrib3fv(W.location,ut);break;case 4:i.vertexAttrib4fv(W.location,ut);break;default:i.vertexAttrib1fv(W.location,ut)}}}}x()}function T(){R();for(let L in n){let F=n[L];for(let N in F){let k=F[N];for(let X in k){let $=k[X];for(let q in $)h($[q].object),delete $[q];delete k[X]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let N in F){let k=F[N];for(let X in k){let $=k[X];for(let q in $)h($[q].object),delete $[q];delete k[X]}}delete n[L.id]}function v(L){for(let F in n){let N=n[F];for(let k in N){let X=N[k];if(X[L.id]===void 0)continue;let $=X[L.id];for(let q in $)h($[q].object),delete $[q];delete X[L.id]}}}function b(L){for(let F in n){let N=n[F],k=L.isInstancedMesh===!0?L.id:0,X=N[k];if(X!==void 0){for(let $ in X){let q=X[$];for(let Z in q)h(q[Z].object),delete q[Z];delete X[$]}delete N[k],Object.keys(N).length===0&&delete n[F]}}}function R(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function g_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function x_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Kn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ln&&v!==Nn&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Bt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:S}}function __(i){let t=this,e=null,n=0,s=!1,r=!1,a=new zn,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let x=r?0:n,y=x*4,M=d.clippingState||null;c.value=M,M=h(m,u,y,p);for(let T=0;T!==y;++T)M[T]=e[T];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,m){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let d=p+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,M=p;y!==_;++y,M+=4)a.copy(f[y]).applyMatrix4(x,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Gd=256,v_=3,A_=20,lp=256,cp=16,y_=3,M_=new B,S_=new ft,oc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=M_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(S_));let g=new _r(n,s,h);return g.position.copy(o),g.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gd,ec(t))}_fromTexture(t,e){t.mapping===qi||t.mapping===ds?this._setSize(t.image.length===0?Gd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ac(t,!1,!1),n=Math.log2(t)-v_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ac(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=b_(),this._integrationMaterial=w_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-y_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(lp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=E_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function b_(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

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
	`)}function w_(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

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
	`)}function E_(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${A_}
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
	`)}function T_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Pa||p===Ia)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new Ha(m.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===Pa||p===Ia,_=p===qi||p===ds;if(m||_){let g=e.get(u),d=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new oc(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return m&&x&&x.height>0||_&&x&&c(x)?(n===null&&(n=new oc(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===Pa?u.mapping=qi:p===Ia&&(u.mapping=ds),u}function c(u){let p=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&p++;return p===m}function l(u){let p=u.target;p.removeEventListener("dispose",l);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function R_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function C_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function f(m){let _=m.index,g=m.attributes.position,d=0;if(g===void 0)return;let x=_!==null?_.count:g.count-1,y=g.count>=65535?na:Rs,M=new y(Math.ceil(x/3)*6,1),T=M.array;if(_!==null){let v=_.array;d=_.version;for(let b=0,R=0;b<x;b+=3){let C=v[b+0],L=v[b+1],F=v[b+2];T[R++]=C,T[R++]=L,T[R++]=L,T[R++]=F,T[R++]=F,T[R++]=C}}else{d=g.version;for(let v=0,b=0;v<x;v+=3){let R=v+0,C=v+1,L=v+2;T[b++]=R,T[b++]=C,T[b++]=C,T[b++]=L,T[b++]=L,T[b++]=R}}M.version=d;let S=r.get(m);S&&t.remove(S),r.set(m,M)}function u(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let _=s[m].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function P_(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let _=0;for(let g=0;g<p;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function I_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function D_(i,t,e){let n=new WeakMap,s=new re;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let M=o.attributes.position.count*y,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*T*4*f),v=new Qr(S,M,T,f);v.type=Nn,v.needsUpdate=!0;let b=y*4;for(let C=0;C<f;C++){let L=g[C],F=d[C],N=x[C],k=M*T*4*C;for(let X=0;X<L.count;X++){let $=X*b;p===!0&&(s.fromBufferAttribute(L,X),S[k+$+0]=s.x,S[k+$+1]=s.y,S[k+$+2]=s.z,S[k+$+3]=0),m===!0&&(s.fromBufferAttribute(F,X),S[k+$+4]=s.x,S[k+$+5]=s.y,S[k+$+6]=s.z,S[k+$+7]=0),_===!0&&(s.fromBufferAttribute(N,X),S[k+$+8]=s.x,S[k+$+9]=s.y,S[k+$+10]=s.z,S[k+$+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new lt(M,T)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function L_(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var N_={[Vh]:"LINEAR_TONE_MAPPING",[Wh]:"REINHARD_TONE_MAPPING",[Xh]:"CINEON_TONE_MAPPING",[qh]:"ACES_FILMIC_TONE_MAPPING",[Zh]:"AGX_TONE_MAPPING",[Kh]:"NEUTRAL_TONE_MAPPING",[Yh]:"CUSTOM_TONE_MAPPING"};function U_(i,t,e,n,s,r){let a=new un(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Me;h.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new zt([0,2,0,0,2,0],2));let f=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ce(h,f),p=new Ls(-1,1,1,-1,0,1),m=null,_=null,g=!1,d,x=null,y=[],M=!1,T=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),c!==null&&c.setSize(S,v);for(let b=0;b<y.length;b++){let R=y[b];R.setSize&&R.setSize(S,v)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let v=a.width,b=a.height;y.length>0&&o===null&&(o=new un(v,b,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),c=new un(v,b,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&y.some(C=>C.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&l===null&&(l=new ci(v,b),r===!0&&(l.format=bi,l.type=Bs)),a.dispose(),a.depthTexture=R?l:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let C=0;C<y.length;C++){let L=y[C];L.setSize&&L.setSize(v,b),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(S,v){if(g||S.toneMapping===Si&&y.length===0)return!1;if(x=v,v!==null){let b=v.width,R=v.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return M===!1&&S.setRenderTarget(a),d=S.toneMapping,S.toneMapping=Si,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=d,g=!0;let v=performance.now(),b=(v-T)/1e3;T=v;let R=a,C=o;for(let L=0;L<y.length;L++){let F=y[L];F.enabled!==!1&&(F.render(S,C,R,b),F.needsSwap!==!1&&(R=C,C=C===o?c:o))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,f.defines={},le.getTransfer(m)===ye&&(f.defines.SRGB_TRANSFER="");let L=N_[_];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(x),S.render(u,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var hp=new bn,up=new ci(1,1),fp=new la(1),dp=new Qr,pp=new Vo,mp=new aa,Vd=[],Wd=[],Xd=new Float32Array(16),qd=new Float32Array(9),Yd=new Float32Array(4);function wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vd[s];if(r===void 0&&(r=new Float32Array(s),Vd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function cc(i,t){let e=Wd[t];e===void 0&&(e=new Int32Array(t),Wd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function k_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Yd.set(n),i.uniformMatrix2fv(this.addr,!1,Yd),Qe(e,n)}}function H_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;qd.set(n),i.uniformMatrix3fv(this.addr,!1,qd),Qe(e,n)}}function G_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Xd.set(n),i.uniformMatrix4fv(this.addr,!1,Xd),Qe(e,n)}}function V_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function Y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function hc(i){return i.version===0&&(i.compareFunction=au,i.needsUpdate=!0),i}function $_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hc(up):r=hp,e.setTexture2D(t||r,s)}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pp,s)}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hc(fp):r=mp,e.setTextureCube(t||r,s)}function tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dp,s)}function ev(i){switch(i){case 5126:return F_;case 35664:return B_;case 35665:return O_;case 35666:return z_;case 35674:return k_;case 35675:return H_;case 35676:return G_;case 5124:case 35670:return V_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return Z_;case 36295:return K_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return tv}}function nv(i,t){i.uniform1fv(this.addr,t)}function iv(i,t){let e=wr(t,this.size,2);i.uniform2fv(this.addr,e)}function sv(i,t){let e=wr(t,this.size,3);i.uniform3fv(this.addr,e)}function rv(i,t){let e=wr(t,this.size,4);i.uniform4fv(this.addr,e)}function av(i,t){let e=wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ov(i,t){let e=wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lv(i,t){let e=wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cv(i,t){i.uniform1iv(this.addr,t)}function hv(i,t){i.uniform2iv(this.addr,t)}function uv(i,t){i.uniform3iv(this.addr,t)}function fv(i,t){i.uniform4iv(this.addr,t)}function dv(i,t){i.uniform1uiv(this.addr,t)}function pv(i,t){i.uniform2uiv(this.addr,t)}function mv(i,t){i.uniform3uiv(this.addr,t)}function gv(i,t){i.uniform4uiv(this.addr,t)}function xv(i,t,e){let n=this.cache,s=t.length,r=cc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=hc(up):a=hp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function _v(i,t,e){let n=this.cache,s=t.length,r=cc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pp,r[a])}function vv(i,t,e){let n=this.cache,s=t.length,r=cc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=hc(fp):a=mp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Av(i,t,e){let n=this.cache,s=t.length,r=cc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dp,r[a])}function yv(i){switch(i){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return av;case 35675:return ov;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return fv;case 5125:return dv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return Av}}var _u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ev(e.type)}},vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yv(e.type)}},Au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},mu=/(\w+)(\])?(\[|\.)?/g;function Zd(i,t){i.seq.push(t),i.map[t.id]=t}function Mv(i,t,e){let n=i.name,s=n.length;for(mu.lastIndex=0;;){let r=mu.exec(n),a=mu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Zd(e,l===void 0?new _u(o,i,t):new vu(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Au(o),Zd(e,f)),e=f}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Mv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Kd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Sv=37297,bv=0;function wv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Jd=new Kt;function Ev(i){le._getMatrix(Jd,le.workingColorSpace,i);let t=`mat3( ${Jd.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Jr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $d(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+wv(i.getShaderSource(t),o)}else return r}function Tv(i,t){let e=Ev(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rv={[Vh]:"Linear",[Wh]:"Reinhard",[Xh]:"Cineon",[qh]:"ACESFilmic",[Zh]:"AgX",[Kh]:"Neutral",[Yh]:"Custom"};function Cv(i,t){let e=Rv[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sc=new B;function Pv(){le.getLuminanceCoefficients(sc);let i=sc.x.toFixed(4),t=sc.y.toFixed(4),e=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function Dv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ka(i){return i!==""}function jd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(i){return i.replace(Nv,Uv)}function Uv(i,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yu(e)}var Fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tp(i){return i.replace(Fv,Bv)}function Bv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ep(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ov={[Ns]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function zv(i){return Ov[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kv={[ds]:"ENVMAP_MODE_REFRACTION"};function Hv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":kv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gv={[gl]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[pd]:"ENVMAP_BLENDING_ADD"};function Vv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gv[i.combine]||"ENVMAP_BLENDING_NONE"}function Wv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=zv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Hv(e),f=Vv(e),u=Iv(e),p=Dv(r),m=s.createProgram(),_,g,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ka).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ka).join(`
`),g.length>0&&(g+=`
`)):(_=[ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),g=[ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?ee.tonemapping_pars_fragment:"",e.toneMapping!==Si?Cv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Tv("linearToOutputTexel",e.outputColorSpace),Pv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),a=yu(a),a=jd(a,e),a=Qd(a,e),o=yu(o),o=jd(o,e),o=Qd(o,e),a=tp(a),o=tp(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=d+_+a,y=d+g+o,M=Kd(s,s.VERTEX_SHADER,x),T=Kd(s,s.FRAGMENT_SHADER,y);s.attachShader(m,M),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(T)||"",k=L.trim(),X=F.trim(),$=N.trim(),q=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let W=$d(s,M,"vertex"),j=$d(s,T,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+W+`
`+j)}else k!==""?Bt("WebGLProgram: Program Info Log:",k):(X===""||$==="")&&(Z=!1);Z&&(C.diagnostics={runnable:q,programLog:k,vertexShader:{log:X,prefix:_},fragmentShader:{log:$,prefix:g}})}s.deleteShader(M),s.deleteShader(T),v=new Sr(s,m),b=Lv(s,m)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,Sv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var Xv=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Su(t),e.set(t,n)),n}},Su=class{constructor(t){this.id=Xv++,this.code=t,this.usedTimes=0}};function qv(i){return i===ps||i===Fa||i===Ba}function Yv(i,t,e,n,s,r){let a=new ta,o=new Mu,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,b,R,C,L,F){let N=C.fog,k=L.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,q=t.get(v.envMap||X,$),Z=u[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&Bt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let j=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ut=j!==void 0?j.length:0,xt=0;k.morphAttributes.position!==void 0&&(xt=1),k.morphAttributes.normal!==void 0&&(xt=2),k.morphAttributes.color!==void 0&&(xt=3);let Wt,tt,vt,Et;if(Z){let yt=Ei[Z];Wt=yt.vertexShader,tt=yt.fragmentShader}else{Wt=v.vertexShader,tt=v.fragmentShader;let yt=o.getVertexShaderStage(v),te=o.getFragmentShaderStage(v);o.update(v,yt,te),vt=yt.id,Et=te.id}let Ot=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),jt=L.isInstancedMesh===!0,qe=L.isBatchedMesh===!0,kt=!!v.map,Se=!!v.matcap,Le=!!q,ae=Le&&q.isPMREMTexture===!0,ln=!!v.aoMap,Ge=!!v.lightMap,Vn=!!v.bumpMap&&v.wireframe===!1,Ne=!!v.normalMap,ei=!!v.displacementMap,cn=!!v.emissiveMap,Fn=!!v.metalnessMap,Wn=!!v.roughnessMap,Xn=v.anisotropy>0,O=v.clearcoat>0,qn=v.diffuseRoughness>0,Ue=v.dispersion>0,Fe=v.retroreflectivity>0,dt=v.iridescence>0,Je=v.sheen>0,Ht=v.transmission>0,Jt=Xn&&!!v.anisotropyMap,P=O&&!!v.clearcoatMap,w=O&&!!v.clearcoatNormalMap,H=O&&!!v.clearcoatRoughnessMap,st=qn&&!!v.diffuseRoughnessMap,it=dt&&!!v.iridescenceMap,ct=dt&&!!v.iridescenceThicknessMap,pt=Je&&!!v.sheenColorMap,et=Je&&!!v.sheenRoughnessMap,nt=!!v.specularMap,ht=!!v.specularColorMap,Tt=!!v.specularIntensityMap,D=Ht&&!!v.transmissionMap,K=Ht&&!!v.thicknessMap,rt=!!v.gradientMap,ot=!!v.alphaMap,_t=v.alphaTest>0,At=!!v.alphaHash,Gt=!!v.extensions,at=Si;v.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(at=i.toneMapping);let Qt=ae?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Lt={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:Wt,fragmentShader:tt,defines:v.defines,customVertexShaderID:vt,customFragmentShaderID:Et,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:qe,batchingColor:qe&&L._colorsTexture!==null,instancing:jt,instancingColor:jt&&L.instanceColor!==null,instancingMorph:jt&&L.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:kt,matcap:Se,envMap:Le,envMapMode:Le&&q.mapping,envMapPMREM:ae,envMapMaxLod:ae?Qt.length-1:null,envMapSize:ae?Qt[0].width:null,aoMap:ln,lightMap:Ge,bumpMap:Vn,normalMap:Ne,displacementMap:ei,emissiveMap:cn,normalMapObjectSpace:Ne&&v.normalMapType===_d,normalMapTangentSpace:Ne&&v.normalMapType===Oa,packedNormalMap:Ne&&v.normalMapType===Oa&&qv(v.normalMap.format),metalnessMap:Fn,roughnessMap:Wn,anisotropy:Xn,anisotropyMap:Jt,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:qn,diffuseRoughnessMap:st,dispersion:Ue,retroreflection:Fe,iridescence:dt,iridescenceMap:it,iridescenceThicknessMap:ct,sheen:Je,sheenColorMap:pt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:ht,specularIntensityMap:Tt,transmission:Ht,transmissionMap:D,thicknessMap:K,gradientMap:rt,opaque:v.transparent===!1&&v.blending===Ar&&v.alphaToCoverage===!1,alphaMap:ot,alphaTest:_t,alphaHash:At,combine:v.combine,mapUv:kt&&p(v.map.channel),aoMapUv:ln&&p(v.aoMap.channel),lightMapUv:Ge&&p(v.lightMap.channel),bumpMapUv:Vn&&p(v.bumpMap.channel),normalMapUv:Ne&&p(v.normalMap.channel),displacementMapUv:ei&&p(v.displacementMap.channel),emissiveMapUv:cn&&p(v.emissiveMap.channel),metalnessMapUv:Fn&&p(v.metalnessMap.channel),roughnessMapUv:Wn&&p(v.roughnessMap.channel),anisotropyMapUv:Jt&&p(v.anisotropyMap.channel),clearcoatMapUv:P&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(v.sheenRoughnessMap.channel),specularMapUv:nt&&p(v.specularMap.channel),specularColorMapUv:ht&&p(v.specularColorMap.channel),specularIntensityMapUv:Tt&&p(v.specularIntensityMap.channel),transmissionMapUv:D&&p(v.transmissionMap.channel),thicknessMapUv:K&&p(v.thicknessMap.channel),alphaMapUv:ot&&p(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ne||Xn),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(kt||ot),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&Ne===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:St,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:xt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:kt&&v.map.isVideoTexture===!0&&le.getTransfer(v.map.colorSpace)===ye,decodeVideoTextureEmissive:cn&&v.emissiveMap.isVideoTexture===!0&&le.getTransfer(v.emissiveMap.colorSpace)===ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ke,flipSided:v.side===Tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Gt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&v.extensions.multiDraw===!0||qe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Lt.vertexUv1s=c.has(1),Lt.vertexUv2s=c.has(2),Lt.vertexUv3s=c.has(3),c.clear(),Lt}function _(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)b.push(R),b.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(b,v),d(b,v)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function d(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let b=u[v.type],R;if(b){let C=Ei[b];R=Fd.clone(C.uniforms)}else R=v.uniforms;return R}function y(v,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new Wv(i,b,v,s),l.push(R),h.set(b,R)),R}function M(v){if(--v.usedTimes===0){let b=l.indexOf(v);l[b]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:S}}function Zv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Kv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function np(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ip(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,m,_,g,d){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:p,material:m,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:d},i[t]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=m,x.materialVariant=a(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=g,x.group=d),t++,x}function c(u,p,m,_,g,d,x){x.reversedDepth===!0&&(g=-g);let y=o(u,p,m,_,g,d);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function l(u,p,m,_,g,d){let x=o(u,p,m,_,g,d);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,p){e.length>1&&e.sort(u||Kv),n.length>1&&n.sort(p||np),s.length>1&&s.sort(p||np)}function f(){for(let u=t,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Jv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ip,i.set(n,[a])):s>=r.length?(a=new ip,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function $v(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new ft};break;case"SpotLight":e={position:new B,direction:new B,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function jv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Qv=0;function tA(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function eA(i){let t=new $v,e=jv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Ut,a=new Ut;function o(l){let h=0,f=0,u=0,p=0,m=0,_=0,g=0,d=0,x=0,y=0,M=0,T=0,S=0,v=0,b=0,R=0;l.sort(tA);for(let L=0,F=l.length;L<F;L++){let N=l[L],k=N.color,X=N.intensity,$=N.distance,q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ps?q=N.shadow.map.texture:q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=k.r*X,f+=k.g*X,u+=k.b*X;else if(N.isSunLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,j=e.get(N);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=q;let ut=W.getViewportCount();for(let xt=0;xt<ut;xt++)n.sunShadowMatrix[_+xt]=W.getMatrix(xt),n.sunShadowCascade[_+xt]=W._cascadeData[xt];_+=ut,m++}n.sun[p]=Z,p++}else if(N.isDirectionalLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,j=e.get(N);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=N.shadow.matrix,T++}n.directional[g]=Z,g++}else if(N.isSpotLight){let Z=t.get(N);Z.position.setFromMatrixPosition(N.matrixWorld),Z.color.copy(k).multiplyScalar(X),Z.distance=$,Z.coneCos=Math.cos(N.angle),Z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Z.decay=N.decay,n.spot[x]=Z;let W=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,W.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[x]=W.matrix,N.castShadow){let j=e.get(N);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=q,v++}x++}else if(N.isRectAreaLight){let Z=t.get(N);Z.color.copy(k).multiplyScalar(X),Z.halfWidth.set(N.width*.5,0,0),Z.halfHeight.set(0,N.height*.5,0),n.rectArea[y]=Z,y++}else if(N.isPointLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),Z.distance=N.distance,Z.decay=N.decay,N.castShadow){let W=N.shadow,j=e.get(N);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[d]=j,n.pointShadowMap[d]=q,n.pointShadowMatrix[d]=N.shadow.matrix,S++}n.point[d]=Z,d++}else if(N.isHemisphereLight){let Z=t.get(N);Z.skyColor.copy(N.color).multiplyScalar(X),Z.groundColor.copy(N.groundColor).multiplyScalar(X),n.hemi[M]=Z,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==d||C.spotLength!==x||C.rectAreaLength!==y||C.hemiLength!==M||C.numSunShadows!==m||C.numDirectionalShadows!==T||C.numPointShadows!==S||C.numSpotShadows!==v||C.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=g,n.spot.length=x,n.rectArea.length=y,n.point.length=d,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,C.sunLength=p,C.directionalLength=g,C.pointLength=d,C.spotLength=x,C.rectAreaLength=y,C.hemiLength=M,C.numSunShadows=m,C.numDirectionalShadows=T,C.numPointShadows=S,C.numSpotShadows=v,C.numSpotMaps=b,n.version=Qv++)}function c(l,h){let f=0,u=0,p=0,m=0,_=0,g=0,d=h.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let M=l[x];if(M.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(d),f++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),u++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),m++}else if(M.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),a.identity(),r.copy(M.matrixWorld),r.premultiply(d),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(d),g++}}}return{setup:o,setupView:c,state:n}}function sp(i){let t=new eA(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function nA(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new sp(i),t.set(s,[o])):r>=a.length?(o=new sp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var iA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sA=`uniform sampler2D shadow_pass;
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
}`,rA=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],aA=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],rp=new Ut,za=new B,gu=new B;function oA(i,t,e){let n=new cs,s=new lt,r=new lt,a=new re,o=new el,c=new nl,l={},h=e.maxTextureSize,f={[Mi]:Tn,[Tn]:Mi,[ke]:ke},u=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:iA,fragmentShader:sA}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Me;m.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ce(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let d=this.type;this.render=function(S,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===$f&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(hi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=d!==this.type;N&&v.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(X=>X.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,X=S.length;k<X;k++){let $=S[k],q=$.shadow;if(q===void 0){Bt("WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let Z=q.getFrameExtents();s.multiply(Z),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,q.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=W,q.map===null||N===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===vr){if($.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new un(s.x,s.y,{format:ps,type:Rn,minFilter:Be,magFilter:Be,generateMipmaps:!1}),q.map.texture.name=$.name+".shadowMap",q.map.depthTexture=new ci(s.x,s.y,Nn),q.map.depthTexture.name=$.name+".shadowMapDepth",q.map.depthTexture.format=vi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ee,q.map.depthTexture.magFilter=Ee}else $.isPointLight?(q.map=new Ha(s.x),q.map.depthTexture=new la(s.x,Gn)):(q.map=new un(s.x,s.y),q.map.depthTexture=new ci(s.x,s.y,Gn)),q.map.depthTexture.name=$.name+".shadowMap",q.map.depthTexture.format=vi,this.type===Ns?(q.map.depthTexture.compareFunction=W?ru:su,q.map.depthTexture.minFilter=Be,q.map.depthTexture.magFilter=Be):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ee,q.map.depthTexture.magFilter=Ee);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let j=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();$.isPointLight!==!0&&q.updateMatrices($,b);let ut=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let xt=0;xt<j;xt++){let Wt=q.getCamera(xt);if($.isPointLight){let tt=q.camera,vt=q.matrix,Et=$.distance||tt.far;Et!==tt.far&&(tt.far=Et,tt.updateProjectionMatrix()),za.setFromMatrixPosition($.matrixWorld),tt.position.copy(za),gu.copy(tt.position),gu.add(rA[xt]),tt.up.copy(aA[xt]),tt.lookAt(gu),tt.updateMatrixWorld(),vt.makeTranslation(-za.x,-za.y,-za.z),rp.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),q._frustum.setFromProjectionMatrix(rp,tt.coordinateSystem,tt.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,xt),i.clear();else{xt===0&&(i.setRenderTarget(q.map),i.clear());let tt=q.getViewport(xt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),F.viewport(a)}n=q.getFrustum(xt),M(v,b,Wt,$,ut,this.type)}q.isPointLightShadow!==!0&&this.type===vr&&x(q,b),q.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(R,C,L)};function x(S,v){let b=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new un(s.x,s.y,{format:ps,type:Rn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,b,u,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,b,p,_,null)}function y(S,v,b,R){let C=null,L=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)C=L;else if(C=b.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=C.uuid,N=v.uuid,k=l[F];k===void 0&&(k={},l[F]=k);let X=k[N];X===void 0&&(X=C.clone(),k[N]=X,v.addEventListener("dispose",T)),C=X}if(C.visible=v.visible,C.wireframe=v.wireframe,R===vr?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:f[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=b}return C}function M(S,v,b,R,C,L){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===vr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let k=t.update(S),X=S.material;if(Array.isArray(X)){let $=k.groups;for(let q=0,Z=$.length;q<Z;q++){let W=$[q],j=X[W.materialIndex];if(j&&j.visible){let ut=y(S,j,R,L);S.onBeforeShadow(i,S,v,b,k,ut,W),i.renderBufferDirect(b,null,k,ut,S,W),S.onAfterShadow(i,S,v,b,k,ut,W)}}}else if(X.visible){let $=y(S,X,R,L);S.onBeforeShadow(i,S,v,b,k,$,null),i.renderBufferDirect(b,null,k,$,S,null),S.onAfterShadow(i,S,v,b,k,$,null)}}let N=S.children;for(let k=0,X=N.length;k<X;k++)M(N[k],v,b,R,C,L)}function T(S){S.target.removeEventListener("dispose",T);for(let b in l){let R=l[b],C=S.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function lA(i,t){function e(){let D=!1,K=new re,rt=null,ot=new re(0,0,0,0);return{setMask:function(_t){rt!==_t&&!D&&(i.colorMask(_t,_t,_t,_t),rt=_t)},setLocked:function(_t){D=_t},setClear:function(_t,At,Gt,at,Qt){Qt===!0&&(_t*=at,At*=at,Gt*=at),K.set(_t,At,Gt,at),ot.equals(K)===!1&&(i.clearColor(_t,At,Gt,at),ot.copy(K))},reset:function(){D=!1,rt=null,ot.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,rt=null,ot=null,_t=null;return{setReversed:function(At){if(K!==At){let Gt=t.get("EXT_clip_control");At?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),K=At;let at=_t;_t=null,this.setClear(at)}},getReversed:function(){return K},setTest:function(At){At?St(i.DEPTH_TEST):jt(i.DEPTH_TEST)},setMask:function(At){rt!==At&&!D&&(i.depthMask(At),rt=At)},setFunc:function(At){if(K&&(At=Rd[At]),ot!==At){switch(At){case Do:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case or:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=At}},setLocked:function(At){D=At},setClear:function(At){_t!==At&&(_t=At,K&&(At=1-At),i.clearDepth(At))},reset:function(){D=!1,rt=null,ot=null,_t=null,K=!1}}}function s(){let D=!1,K=null,rt=null,ot=null,_t=null,At=null,Gt=null,at=null,Qt=null;return{setTest:function(Lt){D||(Lt?St(i.STENCIL_TEST):jt(i.STENCIL_TEST))},setMask:function(Lt){K!==Lt&&!D&&(i.stencilMask(Lt),K=Lt)},setFunc:function(Lt,yt,te){(rt!==Lt||ot!==yt||_t!==te)&&(i.stencilFunc(Lt,yt,te),rt=Lt,ot=yt,_t=te)},setOp:function(Lt,yt,te){(At!==Lt||Gt!==yt||at!==te)&&(i.stencilOp(Lt,yt,te),At=Lt,Gt=yt,at=te)},setLocked:function(Lt){D=Lt},setClear:function(Lt){Qt!==Lt&&(i.clearStencil(Lt),Qt=Lt)},reset:function(){D=!1,K=null,rt=null,ot=null,_t=null,At=null,Gt=null,at=null,Qt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},f={},u={},p=new WeakMap,m=[],_=null,g=!1,d=null,x=null,y=null,M=null,T=null,S=null,v=null,b=new ft(0,0,0),R=0,C=!1,L=null,F=null,N=null,k=null,X=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Z=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=Z>=2);let j=null,ut={},xt=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),tt=new re().fromArray(xt),vt=new re().fromArray(Wt);function Et(D,K,rt,ot){let _t=new Uint8Array(4),At=i.createTexture();i.bindTexture(D,At),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<rt;Gt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(K+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return At}let Ot={};Ot[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(ar),Ne(!1),ei(zh),St(i.CULL_FACE),Ge(hi);function St(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function jt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function qe(D,K){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[D]===K?!1:(i.bindFramebuffer(D,K),u[D]=K,!0)}function kt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function Se(D,K){let rt=m,ot=!1;if(D){rt=p.get(K),rt===void 0&&(rt=[],p.set(K,rt));let _t=D.textures;if(rt.length!==_t.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Gt=_t.length;At<Gt;At++)rt[At]=i.COLOR_ATTACHMENT0+At;rt.length=_t.length,ot=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ot=!0);ot&&i.drawBuffers(rt)}function Le(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let ae={[Us]:i.FUNC_ADD,[jf]:i.FUNC_SUBTRACT,[Qf]:i.FUNC_REVERSE_SUBTRACT};ae[td]=i.MIN,ae[ed]=i.MAX;let ln={[ml]:i.ZERO,[Ra]:i.ONE,[nd]:i.SRC_COLOR,[Ca]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[ad]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[yr]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(D,K,rt,ot,_t,At,Gt,at,Qt,Lt){if(D===hi){g===!0&&(jt(i.BLEND),g=!1);return}if(g===!1&&(St(i.BLEND),g=!0),D!==pl){if(D!==d||Lt!==C){if((x!==Us||T!==Us)&&(i.blendEquation(i.FUNC_ADD),x=Us,T=Us),Lt)switch(D){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFunc(i.ONE,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",D);break}else switch(D){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hh:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",D);break}y=null,M=null,S=null,v=null,b.set(0,0,0),R=0,d=D,C=Lt}return}_t=_t||K,At=At||rt,Gt=Gt||ot,(K!==x||_t!==T)&&(i.blendEquationSeparate(ae[K],ae[_t]),x=K,T=_t),(rt!==y||ot!==M||At!==S||Gt!==v)&&(i.blendFuncSeparate(ln[rt],ln[ot],ln[At],ln[Gt]),y=rt,M=ot,S=At,v=Gt),(at.equals(b)===!1||Qt!==R)&&(i.blendColor(at.r,at.g,at.b,Qt),b.copy(at),R=Qt),d=D,C=!1}function Vn(D,K){D.side===ke?jt(i.CULL_FACE):St(i.CULL_FACE);let rt=D.side===Tn;K&&(rt=!rt),Ne(rt),D.blending===Ar&&D.transparent===!1?Ge(hi):Ge(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ot=D.stencilWrite;o.setTest(ot),ot&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Fn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):jt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(D){L!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),L=D)}function ei(D){D!==Kf?(St(i.CULL_FACE),D!==F&&(D===zh?i.cullFace(i.BACK):D===Jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):jt(i.CULL_FACE),F=D}function cn(D){D!==N&&(q&&i.lineWidth(D),N=D)}function Fn(D,K,rt){D?(St(i.POLYGON_OFFSET_FILL),(k!==K||X!==rt)&&(k=K,X=rt,a.getReversed()&&(K=-K,rt=-rt),i.polygonOffset(K,rt))):jt(i.POLYGON_OFFSET_FILL)}function Wn(D){D?St(i.SCISSOR_TEST):jt(i.SCISSOR_TEST)}function Xn(D){D===void 0&&(D=i.TEXTURE0+$-1),j!==D&&(i.activeTexture(D),j=D)}function O(D,K,rt){rt===void 0&&(j===null?rt=i.TEXTURE0+$-1:rt=j);let ot=ut[rt];ot===void 0&&(ot={type:void 0,texture:void 0},ut[rt]=ot),(ot.type!==D||ot.texture!==K)&&(j!==rt&&(i.activeTexture(rt),j=rt),i.bindTexture(D,K||Ot[D]),ot.type=D,ot.texture=K)}function qn(){let D=ut[j];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ue(){try{i.compressedTexImage2D(...arguments)}catch(D){Vt("WebGLState:",D)}}function Fe(){try{i.compressedTexImage3D(...arguments)}catch(D){Vt("WebGLState:",D)}}function dt(){try{i.texSubImage2D(...arguments)}catch(D){Vt("WebGLState:",D)}}function Je(){try{i.texSubImage3D(...arguments)}catch(D){Vt("WebGLState:",D)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Vt("WebGLState:",D)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Vt("WebGLState:",D)}}function P(){try{i.texStorage2D(...arguments)}catch(D){Vt("WebGLState:",D)}}function w(){try{i.texStorage3D(...arguments)}catch(D){Vt("WebGLState:",D)}}function H(){try{i.texImage2D(...arguments)}catch(D){Vt("WebGLState:",D)}}function st(){try{i.texImage3D(...arguments)}catch(D){Vt("WebGLState:",D)}}function it(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function ct(D,K){f[D]!==K&&(i.pixelStorei(D,K),f[D]=K)}function pt(D){tt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),tt.copy(D))}function et(D){vt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),vt.copy(D))}function nt(D,K){let rt=l.get(K);rt===void 0&&(rt=new WeakMap,l.set(K,rt));let ot=rt.get(D);ot===void 0&&(ot=i.getUniformBlockIndex(K,D.name),i.uniformBlockBinding(K,ot,ot),rt.set(D,ot))}function ht(D,K,rt){let _t=l.get(K).get(D);c[_t]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,rt),c[_t]=rt)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,ut={},u={},c={},p=new WeakMap,m=[],_=null,g=!1,d=null,x=null,y=null,M=null,T=null,S=null,v=null,b=new ft(0,0,0),R=0,C=!1,L=null,F=null,N=null,k=null,X=null,tt.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:jt,bindFramebuffer:qe,getBoundFramebuffer:kt,drawBuffers:Se,useProgram:Le,setBlending:Ge,setMaterial:Vn,setFlipSided:Ne,setCullFace:ei,setLineWidth:cn,setPolygonOffset:Fn,setScissorTest:Wn,activeTexture:Xn,bindTexture:O,unbindTexture:qn,compressedTexImage2D:Ue,compressedTexImage3D:Fe,texImage2D:H,texImage3D:st,pixelStorei:ct,getParameter:it,updateUBOMapping:nt,uniformBlockBinding:ht,texStorage2D:P,texStorage3D:w,texSubImage2D:dt,texSubImage3D:Je,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Jt,scissor:pt,viewport:et,reset:Tt}}function cA(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,h=new WeakMap,f=new Set,u,p=new WeakMap,m=new Set,_=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,w){return g?new OffscreenCanvas(P,w):$r("canvas")}function x(P,w,H){let st=1,it=Jt(P);if((it.width>H||it.height>H)&&(st=H/Math.max(it.width,it.height)),st<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ct=Math.floor(st*it.width),pt=Math.floor(st*it.height);u===void 0&&(u=d(ct,pt));let et=w?d(ct,pt):u;return et.width=ct,et.height=pt,et.getContext("2d").drawImage(P,0,0,ct,pt),Bt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ct+"x"+pt+")."),et}else return"data"in P&&Bt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function y(P){return P.type===Nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,w,H,st,it,ct=!1){if(P!==null){if(i[P]!==void 0)return i[P];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pt;st&&(pt=t.get("EXT_texture_norm16"),pt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=w;if(w===i.RED&&(H===i.FLOAT&&(et=i.R32F),H===i.HALF_FLOAT&&(et=i.R16F),H===i.UNSIGNED_BYTE&&(et=i.R8),H===i.UNSIGNED_SHORT&&pt&&(et=pt.R16_EXT),H===i.SHORT&&pt&&(et=pt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.R8UI),H===i.UNSIGNED_SHORT&&(et=i.R16UI),H===i.UNSIGNED_INT&&(et=i.R32UI),H===i.BYTE&&(et=i.R8I),H===i.SHORT&&(et=i.R16I),H===i.INT&&(et=i.R32I)),w===i.RG&&(H===i.FLOAT&&(et=i.RG32F),H===i.HALF_FLOAT&&(et=i.RG16F),H===i.UNSIGNED_BYTE&&(et=i.RG8),H===i.UNSIGNED_SHORT&&pt&&(et=pt.RG16_EXT),H===i.SHORT&&pt&&(et=pt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.RG8UI),H===i.UNSIGNED_SHORT&&(et=i.RG16UI),H===i.UNSIGNED_INT&&(et=i.RG32UI),H===i.BYTE&&(et=i.RG8I),H===i.SHORT&&(et=i.RG16I),H===i.INT&&(et=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.RGB8UI),H===i.UNSIGNED_SHORT&&(et=i.RGB16UI),H===i.UNSIGNED_INT&&(et=i.RGB32UI),H===i.BYTE&&(et=i.RGB8I),H===i.SHORT&&(et=i.RGB16I),H===i.INT&&(et=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),H===i.UNSIGNED_INT&&(et=i.RGBA32UI),H===i.BYTE&&(et=i.RGBA8I),H===i.SHORT&&(et=i.RGBA16I),H===i.INT&&(et=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_SHORT&&pt&&(et=pt.RGB16_EXT),H===i.SHORT&&pt&&(et=pt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),w===i.RGBA){let nt=ct?Jr:le.getTransfer(it);H===i.FLOAT&&(et=i.RGBA32F),H===i.HALF_FLOAT&&(et=i.RGBA16F),H===i.UNSIGNED_BYTE&&(et=nt===ye?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&pt&&(et=pt.RGBA16_EXT),H===i.SHORT&&pt&&(et=pt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(P,w){let H;return P?w===null||w===Gn||w===Bs?H=i.DEPTH24_STENCIL8:w===Nn?H=i.DEPTH32F_STENCIL8:w===Mr&&(H=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gn||w===Bs?H=i.DEPTH_COMPONENT24:w===Nn?H=i.DEPTH_COMPONENT32F:w===Mr&&(H=i.DEPTH_COMPONENT16),H}function b(P,w){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ee&&P.minFilter!==Be?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function R(P){let w=new WeakRef(P);n.get(P).__ref=w,m.add(w),_.register(P,w,w)}function C(P){let w=n.get(P).__ref;w!==void 0&&(m.delete(w),_.unregister(w))}function L(P){N(P.target)}function F(P){k(P.target)}function N(P){P.removeEventListener("dispose",L),C(P),$(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function k(P){P.removeEventListener("dispose",F),C(P),Z(P)}function X(){for(let P of m){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?k(w):N(w))}m.clear(),f.clear()}function $(P){let w=n.get(P);if(w.__webglInit===void 0)return;let H=P.source,st=p.get(H);if(st){let it=st[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&q(P),Object.keys(st).length===0&&p.delete(H)}n.remove(P)}function q(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let H=P.source,st=p.get(H);delete st[w.__cacheKey],a.memory.textures--}function Z(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&N(H),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let ct=0;ct<w.__webglFramebuffer[it].length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[it][ct]);else i.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)i.deleteFramebuffer(w.__webglFramebuffer[it]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let st=P.textures;for(let it=0,ct=st.length;it<ct;it++){let pt=n.get(st[it]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(st[it])}n.remove(P)}let W=0;function j(){W=0}function ut(){return W}function xt(P){W=P}function Wt(){let P=W;return P>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,P}function tt(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function vt(P,w){let H=n.get(P);if(P.isVideoTexture&&Je(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let st=P.image;if(st===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(H,P,w);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function Et(P,w){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){Ge(H,P,w);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function Ot(P,w){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){Ge(H,P,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function St(P,w){let H=n.get(P);if(P.version>0&&H.__version!==P.version){Vn(H,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let jt={[lr]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},qe={[Ee]:i.NEAREST,[xl]:i.NEAREST_MIPMAP_NEAREST,[$h]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[gd]:i.LINEAR_MIPMAP_NEAREST,[Fs]:i.LINEAR_MIPMAP_LINEAR},kt={[Ad]:i.NEVER,[au]:i.ALWAYS,[yd]:i.LESS,[su]:i.LEQUAL,[Md]:i.EQUAL,[ru]:i.GEQUAL,[Sd]:i.GREATER,[bd]:i.NOTEQUAL};function Se(P,w){let H=w.magFilter,st=w.minFilter;if(w.type===Nn&&w.format!==vi&&w.format!==bi&&t.has("OES_texture_float_linear")===!1&&((H!==Ee||st!==Ee&&st!==xl)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ee,st=st!==Ee&&st!==Be&&w.mipmaps.length>0?xl:Ee),i.texParameteri(P,i.TEXTURE_WRAP_S,jt[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,jt[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,jt[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,qe[H]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,qe[st]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,kt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ee||w.minFilter!==$h&&w.minFilter!==Fs||w.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Le(P,w){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",L),R(w));let st=w.source,it=p.get(st);it===void 0&&(it={},p.set(st,it));let ct=tt(w);if(ct!==P.__cacheKey){it[ct]===void 0&&(it[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),it[ct].usedTimes++;let pt=it[P.__cacheKey];pt!==void 0&&(it[P.__cacheKey].usedTimes--,pt.usedTimes===0&&q(w)),P.__cacheKey=ct,P.__webglTexture=it[ct].texture}return H}function ae(P,w,H){return Math.floor(Math.floor(P/H)/w)}function ln(P,w,H,st){let ct=P.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,st,w.data);else{ct.sort((Tt,D)=>Tt.start-D.start);let pt=0;for(let Tt=1;Tt<ct.length;Tt++){let D=ct[pt],K=ct[Tt],rt=D.start+D.count,ot=ae(K.start,w.width,4),_t=ae(D.start,w.width,4);K.start<=rt+1&&ot===_t&&ae(K.start+K.count-1,w.width,4)===ot?D.count=Math.max(D.count,K.start+K.count-D.start):(++pt,ct[pt]=K)}ct.length=pt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Tt=0,D=ct.length;Tt<D;Tt++){let K=ct[Tt],rt=Math.floor(K.start/4),ot=Math.ceil(K.count/4),_t=rt%w.width,At=Math.floor(rt/w.width),Gt=ot,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,_t,At,Gt,at,H,st,w.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function Ge(P,w,H){let st=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=i.TEXTURE_3D);let it=Le(P,w),ct=w.source;e.bindTexture(st,P.__webglTexture,i.TEXTURE0+H);let pt=n.get(ct);if(ct.version!==pt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let at=le.getPrimaries(le.workingColorSpace),Qt=w.colorSpace===Yi?null:le.getPrimaries(w.colorSpace),Lt=w.colorSpace===Yi||at===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let nt=x(w.image,!1,s.maxTextureSize);nt=Ht(w,nt);let ht=r.convert(w.format,w.colorSpace),Tt=r.convert(w.type),D=S(w.internalFormat,ht,Tt,w.normalized,w.colorSpace,w.isVideoTexture);Se(st,w);let K,rt=w.mipmaps,ot=w.isVideoTexture!==!0,_t=pt.__version===void 0||it===!0,At=ct.dataReady,Gt=b(w,nt);if(w.isDepthTexture)D=v(w.format===bi,w.type),_t&&(ot?e.texStorage2D(i.TEXTURE_2D,1,D,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,D,nt.width,nt.height,0,ht,Tt,null));else if(w.isDataTexture)if(rt.length>0){ot&&_t&&e.texStorage2D(i.TEXTURE_2D,Gt,D,rt[0].width,rt[0].height);for(let at=0,Qt=rt.length;at<Qt;at++)K=rt[at],ot?At&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,ht,Tt,K.data):e.texImage2D(i.TEXTURE_2D,at,D,K.width,K.height,0,ht,Tt,K.data);w.generateMipmaps=!1}else ot?(_t&&e.texStorage2D(i.TEXTURE_2D,Gt,D,nt.width,nt.height),At&&ln(w,nt,ht,Tt)):e.texImage2D(i.TEXTURE_2D,0,D,nt.width,nt.height,0,ht,Tt,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ot&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,D,rt[0].width,rt[0].height,nt.depth);for(let at=0,Qt=rt.length;at<Qt;at++)if(K=rt[at],w.format!==Kn)if(ht!==null)if(ot){if(At)if(w.layerUpdates.size>0){let Lt=pu(K.width,K.height,w.format,w.type);for(let yt of w.layerUpdates){let te=K.data.subarray(yt*Lt/K.data.BYTES_PER_ELEMENT,(yt+1)*Lt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,yt,K.width,K.height,1,ht,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,nt.depth,ht,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,D,K.width,K.height,nt.depth,0,K.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,nt.depth,ht,Tt,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,D,K.width,K.height,nt.depth,0,ht,Tt,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ot&&_t&&e.texStorage2D(i.TEXTURE_2D,Gt,D,rt[0].width,rt[0].height);for(let at=0,Qt=rt.length;at<Qt;at++)K=rt[at],w.format!==Kn?ht!==null?ot?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,ht,K.data):e.compressedTexImage2D(i.TEXTURE_2D,at,D,K.width,K.height,0,K.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?At&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,ht,Tt,K.data):e.texImage2D(i.TEXTURE_2D,at,D,K.width,K.height,0,ht,Tt,K.data)}else if(w.isDataArrayTexture)if(ot){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,D,nt.width,nt.height,nt.depth),At)if(w.layerUpdates.size>0){let at=pu(nt.width,nt.height,w.format,w.type);for(let Qt of w.layerUpdates){let Lt=nt.data.subarray(Qt*at/nt.data.BYTES_PER_ELEMENT,(Qt+1)*at/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,nt.width,nt.height,1,ht,Tt,Lt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ht,Tt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,nt.width,nt.height,nt.depth,0,ht,Tt,nt.data);else if(w.isData3DTexture)ot?(_t&&e.texStorage3D(i.TEXTURE_3D,Gt,D,nt.width,nt.height,nt.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ht,Tt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,D,nt.width,nt.height,nt.depth,0,ht,Tt,nt.data);else if(w.isFramebufferTexture){if(_t)if(ot)e.texStorage2D(i.TEXTURE_2D,Gt,D,nt.width,nt.height);else{let at=nt.width,Qt=nt.height;for(let Lt=0;Lt<Gt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,D,at,Qt,0,ht,Tt,null),at>>=1,Qt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==at){at.appendChild(nt),f.add(w),at.onpaint=te=>{let Ye=te.changedElements;for(let ni of f)Ye.includes(ni.image)&&(ni.needsUpdate=!0)},at.requestPaint();return}let Qt;try{Qt=at.getElementImageDefaultSize(nt)}catch(te){if(te.name!=="InvalidStateError")throw te;at.requestPaint();return}let Lt=Math.ceil(Qt.width),yt=Math.ceil(Qt.height);if(Lt===0||yt===0)return;(_t||P.__width!==Lt||P.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Lt,P.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Lt,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ot&&_t){let at=Jt(rt[0]);e.texStorage2D(i.TEXTURE_2D,Gt,D,at.width,at.height)}for(let at=0,Qt=rt.length;at<Qt;at++)K=rt[at],ot?At&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ht,Tt,K):e.texImage2D(i.TEXTURE_2D,at,D,ht,Tt,K);w.generateMipmaps=!1}else if(ot){if(_t){let at=Jt(nt);e.texStorage2D(i.TEXTURE_2D,Gt,D,at.width,at.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Tt,nt)}else e.texImage2D(i.TEXTURE_2D,0,D,ht,Tt,nt);y(w)&&w.mipmapsAutoUpdate===!0&&M(st),pt.__version=ct.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Vn(P,w,H){if(w.image.length!==6)return;let st=Le(P,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);let ct=n.get(it);if(it.version!==ct.__version||st===!0){e.activeTexture(i.TEXTURE0+H);let pt=le.getPrimaries(le.workingColorSpace),et=w.colorSpace===Yi?null:le.getPrimaries(w.colorSpace),nt=w.colorSpace===Yi||pt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let ht=w.isCompressedTexture||w.image[0].isCompressedTexture,Tt=w.image[0]&&w.image[0].isDataTexture,D=[];for(let yt=0;yt<6;yt++)!ht&&!Tt?D[yt]=x(w.image[yt],!0,s.maxCubemapSize):D[yt]=Tt?w.image[yt].image:w.image[yt],D[yt]=Ht(w,D[yt]);let K=D[0],rt=r.convert(w.format,w.colorSpace),ot=r.convert(w.type),_t=S(w.internalFormat,rt,ot,w.normalized,w.colorSpace),At=w.isVideoTexture!==!0,Gt=ct.__version===void 0||st===!0,at=it.dataReady,Qt=b(w,K);Se(i.TEXTURE_CUBE_MAP,w);let Lt;if(w.isDepthTexture){if(_t=v(w.format===bi,w.type),Gt)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,K.width,K.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,_t,K.width,K.height,0,rt,ot,null)}else if(ht){At&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,_t,K.width,K.height);for(let yt=0;yt<6;yt++){Lt=D[yt].mipmaps;for(let te=0;te<Lt.length;te++){let Ye=Lt[te];w.format!==Kn?rt!==null?At?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te,0,0,Ye.width,Ye.height,rt,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te,_t,Ye.width,Ye.height,0,Ye.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te,0,0,Ye.width,Ye.height,rt,ot,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te,_t,Ye.width,Ye.height,0,rt,ot,Ye.data)}}}else{if(Lt=w.mipmaps,At&&Gt){Lt.length>0&&Qt++;let yt=Jt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,_t,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Tt){At?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,D[yt].width,D[yt].height,rt,ot,D[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,_t,D[yt].width,D[yt].height,0,rt,ot,D[yt].data);for(let te=0;te<Lt.length;te++){let ni=Lt[te].image[yt].image;At?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te+1,0,0,ni.width,ni.height,rt,ot,ni.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te+1,_t,ni.width,ni.height,0,rt,ot,ni.data)}}else{At?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,rt,ot,D[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,_t,rt,ot,D[yt]);for(let te=0;te<Lt.length;te++){let Ye=Lt[te];At?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te+1,0,0,rt,ot,Ye.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te+1,_t,rt,ot,Ye.image[yt])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ct.__version=it.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ne(P,w,H,st,it,ct){let pt=r.convert(H.format,H.colorSpace),et=r.convert(H.type),nt=S(H.internalFormat,pt,et,H.normalized,H.colorSpace),ht=n.get(w),Tt=n.get(H);if(Tt.__renderTarget=w,!ht.__hasExternalTextures){let D=Math.max(1,w.width>>ct),K=Math.max(1,w.height>>ct);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,ct,nt,D,K,w.depth,0,pt,et,null):e.texImage2D(it,ct,nt,D,K,0,pt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),dt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,it,Tt.__webglTexture,0,Fe(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,it,Tt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ei(P,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let st=w.depthTexture,it=st&&st.isDepthTexture?st.type:null,ct=v(w.stencilBuffer,it),pt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(w),ct,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(w),ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,P)}else{let st=w.textures;for(let it=0;it<st.length;it++){let ct=st[it],pt=r.convert(ct.format,ct.colorSpace),et=r.convert(ct.type),nt=S(ct.internalFormat,pt,et,ct.normalized,ct.colorSpace);dt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(w),nt,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(w),nt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,nt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function cn(P,w,H){let st=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(w.depthTexture);it.__renderTarget=w;let ct=st?w.depthTexture.image[0]:w.depthTexture.image;(!it.__webglTexture||ct.width!==w.width||ct.height!==w.height)&&(ct.width=w.width,ct.height=w.height,w.depthTexture.needsUpdate=!0),st?St(w.depthTexture,0):vt(w.depthTexture,0);let pt=it.__webglTexture,et=Fe(w),nt=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ht=w.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===vi)dt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,nt,pt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,ht,nt,pt,0);else if(w.depthTexture.format===bi)dt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,nt,pt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,ht,nt,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fn(P){let w=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let st=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",it)};st.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=st}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let st=0;st<6;st++)cn(w.__webglFramebuffer[st],P,st);else P.texture.mipmaps.length>0?cn(w.__webglFramebuffer[0],P,0):cn(w.__webglFramebuffer,P,0);else if(H){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=i.createRenderbuffer(),ei(w.__webglDepthbuffer[st],P,!1);else{let it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ei(w.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wn(P,w,H){let st=n.get(P);w!==void 0&&Ne(st.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Fn(P)}function Xn(P){let w=P.texture,H=n.get(P),st=n.get(w);P.addEventListener("dispose",F),R(P);let it=P.textures,ct=P.isWebGLCubeRenderTarget===!0,pt=it.length>1;if(pt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=w.version,a.memory.textures++),ct){H.__webglFramebuffer=[];for(let et=0;et<6;et++)if(w.mipmaps.length>0){H.__webglFramebuffer[et]=[];for(let nt=0;nt<w.mipmaps.length;nt++)H.__webglFramebuffer[et][nt]=i.createFramebuffer()}else H.__webglFramebuffer[et]=i.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let et=0;et<w.mipmaps.length;et++)H.__webglFramebuffer[et]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(pt)for(let et=0,nt=it.length;et<nt;et++){let ht=n.get(it[et]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&dt(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let et=0;et<it.length;et++){let nt=it[et];H.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[et]);let ht=r.convert(nt.format,nt.colorSpace),Tt=r.convert(nt.type),D=S(nt.internalFormat,ht,Tt,nt.normalized,nt.colorSpace,P.isXRRenderTarget===!0),K=Fe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,D,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,H.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ei(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Se(i.TEXTURE_CUBE_MAP,w);for(let et=0;et<6;et++)if(w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)Ne(H.__webglFramebuffer[et][nt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else Ne(H.__webglFramebuffer[et],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);y(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let et=0,nt=it.length;et<nt;et++){let ht=it[et],Tt=n.get(ht),D=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Tt.__webglTexture),Se(D,ht),Ne(H.__webglFramebuffer,P,ht,i.COLOR_ATTACHMENT0+et,D,0),y(ht)&&M(D)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,st.__webglTexture),Se(et,w),w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)Ne(H.__webglFramebuffer[nt],P,w,i.COLOR_ATTACHMENT0,et,nt);else Ne(H.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,et,0);y(w)?M(et):w.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Fn(P)}function O(P){let w=P.textures;for(let H=0,st=w.length;H<st;H++){let it=w[H];if(y(it)&&it.mipmapsAutoUpdate===!0){let ct=T(P),pt=n.get(it).__webglTexture;e.bindTexture(ct,pt),M(ct),e.unbindTexture()}}}let qn=[];function Ue(P){if(P.samples>0){if(dt(P)===!1){let w=P.textures,H=P.width,st=P.height,it=i.COLOR_BUFFER_BIT,ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(P),et=w.length>1;if(et)for(let ht=0;ht<w.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ht=0;ht<w.length;ht++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ht]);let Tt=n.get(w[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,H,st,0,0,H,st,it,i.NEAREST),c===!0&&(qn.length=0,qn.push(i.COLOR_ATTACHMENT0+ht),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&qn.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let ht=0;ht<w.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ht]);let Tt=n.get(w[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Fe(P){return Math.min(s.maxSamples,P.samples)}function dt(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Je(P){let w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Ht(P,w){let H=P.colorSpace,st=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Es&&H!==Yi&&(le.getTransfer(H)===ye?(st!==Kn||it!==Ln)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",H)),w}function Jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Wt,this.resetTextureUnits=j,this.getTextureUnits=ut,this.setTextureUnits=xt,this.setTexture2D=vt,this.setTexture2DArray=Et,this.setTexture3D=Ot,this.setTextureCube=St,this.rebindTextures=Wn,this.setupRenderTarget=Xn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Fn,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=dt,this.dispose=X}function hA(i,t){function e(n,s=Yi){let r,a=le.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return i.BYTE;if(n===Qh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===nu)return i.ALPHA;if(n===iu)return i.RGB;if(n===Kn)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===ps)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===Da||n===La||n===Na||n===Ua)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===El||n===Tl||n===Rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Pl||n===Il||n===Dl||n===Ll||n===Fa||n===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Pl)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fa)return r.COMPRESSED_RG11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Bl||n===Ol||n===zl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===Jl||n===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===Ql||n===Ba||n===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var uA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fA=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:uA,fragmentShader:fA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,m=null,_=typeof XRWebGLBinding<"u",g=new bu,d={},x=e.getContextAttributes(),y=null,M=null,T=[],S=[],v=new lt,b=null,R=null,C=new Dn;C.viewport=new re;let L=new Dn;L.viewport=new re;let F=[C,L],N=new dl,k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let vt=T[tt];return vt===void 0&&(vt=new fr,T[tt]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(tt){let vt=T[tt];return vt===void 0&&(vt=new fr,T[tt]=vt),vt.getGripSpace()},this.getHand=function(tt){let vt=T[tt];return vt===void 0&&(vt=new fr,T[tt]=vt),vt.getHandSpace()};function $(tt){let vt=S.indexOf(tt.inputSource);if(vt===-1)return;let Et=T[vt];Et!==void 0&&(Et.update(tt.inputSource,tt.frame,l||a),Et.dispatchEvent({type:tt.type,data:tt.inputSource}))}function q(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Z);for(let tt=0;tt<T.length;tt++){let vt=S[tt];vt!==null&&(S[tt]=null,T[tt].disconnect(vt))}k=null,X=null,g.reset();for(let tt in d)delete d[tt];if(t.setRenderTarget(y),p=null,u=null,f=null,s=null,M=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),R!==null){let tt=R.camera;tt.fov=R.fov,tt.zoom=R.zoom,tt.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ot=null,St=null;x.depth&&(St=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=x.stencil?bi:vi,Ot=x.stencil?Bs:Gn);let jt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(jt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new un(u.textureWidth,u.textureHeight,{format:Kn,type:Ln,depthTexture:new ci(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new un(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(tt){for(let vt=0;vt<tt.removed.length;vt++){let Et=tt.removed[vt],Ot=S.indexOf(Et);Ot>=0&&(S[Ot]=null,T[Ot].disconnect(Et))}for(let vt=0;vt<tt.added.length;vt++){let Et=tt.added[vt],Ot=S.indexOf(Et);if(Ot===-1){for(let jt=0;jt<T.length;jt++)if(jt>=S.length){S.push(Et),Ot=jt;break}else if(S[jt]===null){S[jt]=Et,Ot=jt;break}if(Ot===-1)break}let St=T[Ot];St&&St.connect(Et)}}function W(tt,vt){vt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(vt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let vt=tt.near,Et=tt.far;g.texture!==null&&(g.depthNear>0&&(vt=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),N.near=L.near=C.near=vt,N.far=L.far=C.far=Et,(k!==N.near||X!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,X=N.far),N.layers.mask=tt.layers.mask|6,C.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Ot=tt.parent,St=N.cameras;W(N,Ot);for(let jt=0;jt<St.length;jt++)W(St[jt],Ot);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&tt.isPerspectiveCamera&&(R={camera:tt,fov:tt.fov,zoom:tt.zoom}),j(tt,N,Ot)};function j(tt,vt,Et){Et===null?tt.matrix.copy(vt.matrixWorld):(tt.matrix.copy(Et.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(vt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(vt.projectionMatrix),tt.projectionMatrixInverse.copy(vt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=ko*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(tt){c=tt,u!==null&&(u.fixedFoveation=tt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(tt){return d[tt]};let ut=null;function xt(tt,vt){if(h=vt.getViewerPose(l||a),m=vt,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Ot=!1;Et.length!==N.cameras.length&&(N.cameras.length=0,Ot=!0);for(let kt=0;kt<Et.length;kt++){let Se=Et[kt],Le=null;if(p!==null)Le=p.getViewport(Se);else{let ln=f.getViewSubImage(u,Se);Le=ln.viewport,kt===0&&(t.setRenderTargetTextures(M,ln.colorTexture,ln.depthStencilTexture),t.setRenderTarget(M))}let ae=F[kt];ae===void 0&&(ae=new Dn,ae.layers.enable(kt),ae.viewport=new re,F[kt]=ae),ae.matrix.fromArray(Se.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Se.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Le.x,Le.y,Le.width,Le.height),kt===0&&(N.matrix.copy(ae.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ot===!0&&N.cameras.push(ae)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let kt=f.getDepthInformation(Et[0]);kt&&kt.isValid&&kt.texture&&g.init(kt,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let kt=0;kt<Et.length;kt++){let Se=Et[kt].camera;if(Se){let Le=d[Se];Le||(Le=new ca,d[Se]=Le);let ae=f.getCameraImage(Se);Le.sourceTexture=ae}}}}for(let Et=0;Et<T.length;Et++){let Ot=S[Et],St=T[Et];Ot!==null&&St!==void 0&&St.update(Ot,vt,l||a)}ut&&ut(tt,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),m=null}let Wt=new ap;Wt.setAnimationLoop(xt),this.setAnimationLoop=function(tt){ut=tt},this.dispose=function(){}}},dA=new Ut,gp=new Kt;gp.set(-1,0,0,0,1,0,0,0,1);function pA(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,uu(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,y,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,M)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),_(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?c(g,d,x,y):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Tn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Tn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=t.get(d),y=x.envMap,M=x.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(dA.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gp),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,x,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=y*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,x){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Tn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){let x=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mA(i,t,e,n){let s={},r={};function a(x,y){let M=y.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,y){let M=s[x.id];M===void 0&&(m(x),M=c(x),s[x.id]=M,x.addEventListener("dispose",g));let T=y.program;n.updateUBOMapping(x,T);let S=t.render.frame;r[x.id]!==S&&(l(x),r[x.id]=S)}function c(x){let y=i.createBuffer(),M=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(x){let y=s[x.id],M=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,v=M.length;S<v;S++){let b=M[S];if(Array.isArray(b))for(let R=0,C=b.length;R<C;R++)h(b[R],S,R,T);else h(b,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,M,T){if(u(x,y,M,T)===!0){let S=x.__offset,v=x.value;if(Array.isArray(v)){let b=0;for(let R=0;R<v.length;R++){let C=v[R],L=_(C,!0);f(C,x.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function f(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function u(x,y,M,T){let S=x.value,v=y+"_"+M;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);let b=T[v],R=!1;for(let C=0;C<S.length;C++)p(S[C],b,C)===!0&&(R=!0);return R}return p(S,T,v)}function p(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{let T=y[M];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function m(x){let y=x.uniforms,M=0,T=16;for(let v=0,b=y.length;v<b;v++){let R=Array.isArray(y[v])?y[v]:[y[v]];for(let C=0,L=R.length;C<L;C++){let F=R[C],N=Array.isArray(F.value)?F.value:[F.value],k=Array.isArray(y[v])||Array.isArray(F.value),X=M;for(let q=0,Z=N.length;q<Z;q++){let W=N[q],j=_(W,k),ut=M%T,xt=ut%j.boundary,Wt=ut+xt;M+=xt,Wt!==0&&T-Wt<j.storage&&(M+=T-Wt),q===0&&(X=M),M+=j.storage}let $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((M-X)/Float32Array.BYTES_PER_ELEMENT),F.__offset=X}}let S=M%T;return S>0&&(M+=T-S),x.__size=M,x.__cache={},this}function _(x,y){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let y=x.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:d}}var gA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function xA(){return wi===null&&(wi=new Gi(gA,16,16,ps,Rn),wi.name="DFG_LUT",wi.minFilter=Be,wi.magFilter=Be,wi.wrapS=xi,wi.wrapT=xi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var lc=class{constructor(t={}){let{canvas:e=wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ln}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=p,g=new Set([bl,Sl,Ml]),d=new Set([Ln,Gn,Mr,Bs,vl,Al]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,v=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,F=null,N=null,k=null,X=null;this._outputColorSpace=Sn;let $=0,q=0,Z=null,W=-1,j=null,ut=new re,xt=new re,Wt=null,tt=new ft(0),vt=0,Et=e.width,Ot=e.height,St=1,jt=null,qe=null,kt=new re(0,0,Et,Ot),Se=new re(0,0,Et,Ot),Le=!1,ae=new cs,ln=new qo,Ge=!1,Vn=!1,Ne=new Ut,ei=new B,cn=new re,Fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wn=!1;function Xn(){return Z===null?St:1}let O=n;function qn(E,U){return e.getContext(E,U)}let Ue,Fe,dt,Je,Ht,Jt,P,w,H,st,it,ct,pt,et,nt,ht,Tt,D,K,rt,ot,_t,At;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),O===null){let U="webgl2";if(O=qn(U,E),O===null)throw qn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(E){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Vt("WebGLRenderer: "+E.message),E}function Gt(){Ue=new R_(O),Ue.init(),ot=new hA(O,Ue),Fe=new x_(O,Ue,t,ot),dt=new lA(O,Ue),Fe.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),N=O.createFramebuffer(),k=O.createFramebuffer(),X=O.createFramebuffer(),Je=new I_(O),Ht=new Zv,Jt=new cA(O,Ue,dt,Ht,Fe,ot,Je),P=new T_(C),w=new P0(O),_t=new m_(O,w),H=new C_(O,w,Je,_t),st=new L_(O,H,w,_t,Je),D=new D_(O,Fe,Jt),nt=new __(Ht),it=new Yv(C,P,Ue,Fe,_t,nt),ct=new pA(C,Ht),pt=new Jv,et=new nA(Ue),Tt=new p_(C,P,dt,st,m,c),ht=new oA(C,st,Fe),At=new mA(O,Je,Fe,dt),K=new g_(O,Ue,Je),rt=new P_(O,Ue,Je),Je.programs=it.programs,C.capabilities=Fe,C.extensions=Ue,C.properties=Ht,C.renderLists=pt,C.shadowMap=ht,C.state=dt,C.info=Je}_!==Ln&&(R=new U_(_,e.width,e.height,o,s,r));let at=new wu(C,O);this.xr=at,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Ue.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ue.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(E){E===void 0||E===St||(St=E,this.setSize(Et,Ot,!1))},this.getSize=function(E){return E.set(Et,Ot)},this.setSize=function(E,U,Y=!0){if(at.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=E,Ot=U,e.width=Math.floor(E*St),e.height=Math.floor(U*St),Y===!0&&(e.style.width=E+"px",e.style.height=U+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(Et*St,Ot*St).floor()},this.setDrawingBufferSize=function(E,U,Y){Et=E,Ot=U,St=Y,e.width=Math.floor(E*Y),e.height=Math.floor(U*Y),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(_===Ln){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ut)},this.getViewport=function(E){return E.copy(kt)},this.setViewport=function(E,U,Y,G){E.isVector4?kt.set(E.x,E.y,E.z,E.w):kt.set(E,U,Y,G),dt.viewport(ut.copy(kt).multiplyScalar(Xn()).round())},this.getScissor=function(E){return E.copy(Se)},this.setScissor=function(E,U,Y,G){E.isVector4?Se.set(E.x,E.y,E.z,E.w):Se.set(E,U,Y,G),dt.scissor(xt.copy(Se).multiplyScalar(Xn()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(E){dt.setScissorTest(Le=E)},this.setOpaqueSort=function(E){jt=E},this.setTransparentSort=function(E){qe=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,Y=!0){let G=0;if(E){let V=!1;if(Z!==null){let mt=Z.texture.format;V=g.has(mt)}if(V){let mt=Z.texture.type,Rt=d.has(mt),gt=Tt.getClearColor(),bt=Tt.getClearAlpha(),Nt=gt.r,Xt=gt.g,oe=gt.b;Rt?(x[0]=Nt,x[1]=Xt,x[2]=oe,x[3]=bt,O.clearBufferuiv(O.COLOR,0,x)):(y[0]=Nt,y[1]=Xt,y[2]=oe,y[3]=bt,O.clearBufferiv(O.COLOR,0,y))}else G|=O.COLOR_BUFFER_BIT}U&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),R!==null&&R.dispose(),Tt.dispose(),pt.dispose(),et.dispose(),Jt.dispose(),Ht.dispose(),P.dispose(),st.dispose(),H.dispose(),_t.dispose(),At.dispose(),it.dispose(),at.dispose(),at.removeEventListener("sessionstart",$u),at.removeEventListener("sessionend",ju),_s.stop()};function Qt(E){E.preventDefault(),jr("WebGLRenderer: Context Lost."),L=!0}function Lt(){jr("WebGLRenderer: Context Restored."),L=!1;let E=Je.autoReset,U=ht.enabled,Y=ht.autoUpdate,G=ht.needsUpdate,V=ht.type;Gt(),Je.autoReset=E,ht.enabled=U,ht.autoUpdate=Y,ht.needsUpdate=G,ht.type=V}function yt(E){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function te(E){let U=E.target;U.removeEventListener("dispose",te),Ye(U)}function Ye(E){ni(E),Ht.remove(E)}function ni(E){let U=Ht.get(E).programs;U!==void 0&&(U.forEach(function(Y){it.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,Y,G,V,mt){U===null&&(U=Fn);let Rt=V.isMesh&&V.matrixWorld.determinantAffine()<0,gt=gm(E,U,Y,G,V);dt.setMaterial(G,Rt);let bt=Y.index,Nt=1;if(G.wireframe===!0){if(bt=H.getWireframeAttribute(Y),bt===void 0)return;Nt=2}let Xt=Y.drawRange,oe=Y.attributes.position,It=Xt.start*Nt,ie=(Xt.start+Xt.count)*Nt;mt!==null&&(It=Math.max(It,mt.start*Nt),ie=Math.min(ie,(mt.start+mt.count)*Nt)),bt!==null?(It=Math.max(It,0),ie=Math.min(ie,bt.count)):oe!=null&&(It=Math.max(It,0),ie=Math.min(ie,oe.count));let Ve=ie-It;if(Ve<0||Ve===1/0)return;_t.setup(V,G,gt,Y,bt);let Ce,we=K;if(bt!==null&&(Ce=w.get(bt),we=rt,we.setIndex(Ce)),V.isMesh)G.wireframe===!0?(dt.setLineWidth(G.wireframeLinewidth*Xn()),we.setMode(O.LINES)):we.setMode(O.TRIANGLES);else if(V.isLine){let dn=G.linewidth;dn===void 0&&(dn=1),dt.setLineWidth(dn*Xn()),V.isLineSegments?we.setMode(O.LINES):V.isLineLoop?we.setMode(O.LINE_LOOP):we.setMode(O.LINE_STRIP)}else V.isPoints?we.setMode(O.POINTS):V.isSprite&&we.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))we.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let dn=V._multiDrawStarts,Ct=V._multiDrawCounts,yn=V._multiDrawCount,xe=bt?w.get(bt).bytesPerElement:1,vs=Ht.get(G).currentProgram.getUniforms();for(let pn=0;pn<yn;pn++)vs.setValue(O,"_gl_DrawID",pn),we.render(dn[pn]/xe,Ct[pn])}else if(V.isInstancedMesh)we.renderInstances(It,Ve,V.count);else if(Y.isInstancedBufferGeometry){let dn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ct=Math.min(Y.instanceCount,dn);we.renderInstances(It,Ve,Ct)}else we.render(It,Ve)};function Ju(E,U,Y,G){F!==null&&E.isNodeMaterial&&F.setObject(G,E),Ge===!0&&nt.setState(E,Y,!1),E.transparent===!0&&E.side===ke&&E.forceSinglePass===!1?(E.side=Tn,E.needsUpdate=!0,Br(E,U,G),E.side=Mi,E.needsUpdate=!0,Br(E,U,G),E.side=ke):Br(E,U,G)}this.compile=function(E,U,Y=null){Y===null&&(Y=E),F!==null&&F.renderStart(E,U,Y),S=et.get(Y),S.init(U),b.push(S),Y.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),E!==Y&&E.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Vn=this.localClippingEnabled,Ge=nt.init(this.clippingPlanes,Vn),Ge===!0&&nt.setGlobalState(this.clippingPlanes,U),F!==null&&ht.render(S.state.shadowsArray,Y,U);let G=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let mt=V.material;if(mt)if(Array.isArray(mt))for(let Rt=0;Rt<mt.length;Rt++){let gt=mt[Rt];Ju(gt,Y,U,V),G.add(gt)}else Ju(mt,Y,U,V),G.add(mt)}),S=b.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(E,U,Y=null){let G=this.compile(E,U,Y);return new Promise(V=>{function mt(){if(G.forEach(function(Rt){let bt=Ht.get(Rt).currentProgram;(bt===void 0||bt.isReady())&&G.delete(Rt)}),G.size===0){V(E);return}setTimeout(mt,10)}Ue.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Jc=null;function pm(E){Jc&&Jc(E)}function $u(){_s.stop()}function ju(){_s.start()}let _s=new ap;_s.setAnimationLoop(pm),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(E){Jc=E,at.setAnimationLoop(E),E===null?_s.stop():_s.start()},at.addEventListener("sessionstart",$u),at.addEventListener("sessionend",ju),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(E,U);let Y=at.enabled===!0&&at.isPresenting===!0,G=R!==null&&(Z===null||Y)&&R.begin(C,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(U),U=at.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,U,Z),S=et.get(E,b.length),S.init(U),S.state.textureUnits=Jt.getTextureUnits(),b.push(S),Ne.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ln.setFromArrayCamera(U):ae.setFromProjectionMatrix(Ne,Zn,U.reversedDepth),Vn=this.localClippingEnabled,Ge=nt.init(this.clippingPlanes,Vn),T=pt.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Rt=C.xr.getDepthSensingMesh();Rt!==null&&$c(Rt,U,-1/0,C.sortObjects)}$c(E,U,0,C.sortObjects),T.finish(),F!==null&&F.updateLights(S.state.lightsArray),C.sortObjects===!0&&T.sort(jt,qe),Wn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Wn&&Tt.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&nt.beginShadows();let V=S.state.shadowsArray;if(ht.render(V,E,U),Ge===!0&&nt.endShadows(),(G&&R.hasRenderPass())===!1){let Rt=T.opaque,gt=T.transmissive;if(S.setupLights(),U.isArrayCamera){let bt=U.cameras;if(gt.length>0)for(let Nt=0,Xt=bt.length;Nt<Xt;Nt++){let oe=bt[Nt];tf(Rt,gt,E,oe)}Wn&&Tt.render(E);for(let Nt=0,Xt=bt.length;Nt<Xt;Nt++){let oe=bt[Nt];Qu(T,E,oe,oe.viewport)}}else gt.length>0&&tf(Rt,gt,E,U),Wn&&Tt.render(E),Qu(T,E,U)}Z!==null&&q===0&&(Jt.updateMultisampleRenderTarget(Z),Jt.updateRenderTargetMipmap(Z)),G&&R.end(C),E.isScene===!0&&E.onAfterRender(C,E,U),_t.resetDefaultState(),W=-1,j=null,b.pop(),b.length>0?(S=b[b.length-1],Jt.setTextureUnits(S.state.textureUnits),Ge===!0&&nt.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,F!==null&&F.renderEnd()};function $c(E,U,Y,G){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Rt=U.isArrayCamera?ln:ae;if(!E.frustumCulled||E.intersectsFrustum(Rt)){G&&cn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ne);let gt=st.update(E),bt=E.material;bt.visible&&T.push(E,gt,bt,Y,cn.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let Rt=U.isArrayCamera?ln:ae;if(!E.frustumCulled||E.intersectsFrustum(Rt)){let gt=st.update(E),bt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),cn.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),cn.copy(gt.boundingSphere.center)),cn.applyMatrix4(E.matrixWorld).applyMatrix4(Ne)),Array.isArray(bt)){let Nt=gt.groups;for(let Xt=0,oe=Nt.length;Xt<oe;Xt++){let It=Nt[Xt],ie=bt[It.materialIndex];ie&&ie.visible&&T.push(E,gt,ie,Y,cn.z,It,U)}}else bt.visible&&T.push(E,gt,bt,Y,cn.z,null,U)}}}let mt=E.children;for(let Rt=0,gt=mt.length;Rt<gt;Rt++)$c(mt[Rt],U,Y,G)}function Qu(E,U,Y,G){let{opaque:V,transmissive:mt,transparent:Rt}=E;S.setupLightsView(Y),Ge===!0&&nt.setGlobalState(C.clippingPlanes,Y),G&&dt.viewport(ut.copy(G)),V.length>0&&ja(V,U,Y),mt.length>0&&ja(mt,U,Y),Rt.length>0&&ja(Rt,U,Y),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function tf(E,U,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let It=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new un(1,1,{generateMipmaps:!0,type:It?Rn:Ln,minFilter:Fs,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let mt=S.state.transmissionRenderTarget[G.id],Rt=G.viewport||ut;mt.setSize(Rt.z*C.transmissionResolutionScale,Rt.w*C.transmissionResolutionScale);let gt=C.getRenderTarget(),bt=C.getActiveCubeFace(),Nt=C.getActiveMipmapLevel();C.setRenderTarget(mt),C.getClearColor(tt),vt=C.getClearAlpha(),vt<1&&C.setClearColor(16777215,.5),C.clear(),Wn&&Tt.render(Y);let Xt=C.toneMapping;C.toneMapping=Si;let oe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),Ge===!0&&nt.setGlobalState(C.clippingPlanes,G),ja(E,Y,G),Jt.updateMultisampleRenderTarget(mt),Jt.updateRenderTargetMipmap(mt),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ie=0,Ve=U.length;ie<Ve;ie++){let Ce=U[ie],{object:we,geometry:dn,material:Ct,group:yn}=Ce;if(Ct.side===ke&&we.layers.test(G.layers)){let xe=Ct.side;Ct.side=Tn,Ct.needsUpdate=!0,ef(we,Y,G,dn,Ct,yn),Ct.side=xe,Ct.needsUpdate=!0,It=!0}}It===!0&&(Jt.updateMultisampleRenderTarget(mt),Jt.updateRenderTargetMipmap(mt))}C.setRenderTarget(gt,bt,Nt),C.setClearColor(tt,vt),oe!==void 0&&(G.viewport=oe),C.toneMapping=Xt}function ja(E,U,Y){let G=U.isScene===!0?U.overrideMaterial:null;for(let V=0,mt=E.length;V<mt;V++){let Rt=E[V],{object:gt,geometry:bt,group:Nt}=Rt,Xt=Rt.material;Xt.allowOverride===!0&&G!==null&&(Xt=G),gt.layers.test(Y.layers)&&ef(gt,U,Y,bt,Xt,Nt)}}function ef(E,U,Y,G,V,mt){F!==null&&V.isNodeMaterial&&F.setObject(E,V),E.onBeforeRender(C,U,Y,G,V,mt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(C,U,Y,G,E,mt),V.transparent===!0&&V.side===ke&&V.forceSinglePass===!1?(V.side=Tn,V.needsUpdate=!0,C.renderBufferDirect(Y,U,G,V,E,mt),V.side=Mi,V.needsUpdate=!0,C.renderBufferDirect(Y,U,G,V,E,mt),V.side=ke):C.renderBufferDirect(Y,U,G,V,E,mt),E.onAfterRender(C,U,Y,G,V,mt)}function nf(E){let U=0;for(let Y of E)Y.texture!==null&&U++;return U}function Br(E,U,Y){U.isScene!==!0&&(U=Fn);let G=Ht.get(E),V=S.state.lights,mt=S.state.shadowsArray,Rt=V.state.version,gt=it.getParameters(E,V.state,mt,U,Y,S.state.lightProbeGridArray),bt=it.getProgramCacheKey(gt),Nt=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let Xt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=P.get(E.envMap||G.environment,Xt),G.envMapRotation=G.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",te),Nt=new Map,G.programs=Nt,G.programVariants=new Map);let oe=Nt.get(bt);if(oe!==void 0){if(G.currentProgram===oe&&G.lightsStateVersion===Rt)return rf(E,gt),oe}else gt.uniforms=it.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,Y,gt),E.onBeforeCompile(gt,C),oe=it.acquireProgram(gt,bt),Nt.set(bt,oe),G.uniforms=gt.uniforms;let It=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=nt.uniform),rf(E,gt),G.needsLights=_m(E),G.lightsStateVersion=Rt,G.needsLights&&(It.ambientLightColor.value=V.state.ambient,It.sunLights.value=V.state.sun,It.sunLightShadows.value=V.state.sunShadow,It.directionalLights.value=V.state.directional,It.directionalLightShadows.value=V.state.directionalShadow,It.spotLights.value=V.state.spot,It.spotLightShadows.value=V.state.spotShadow,It.rectAreaLights.value=V.state.rectArea,It.ltc_1.value=V.state.rectAreaLTC1,It.ltc_2.value=V.state.rectAreaLTC2,It.pointLights.value=V.state.point,It.pointLightShadows.value=V.state.pointShadow,It.hemisphereLights.value=V.state.hemi,It.sunShadowMatrix.value=V.state.sunShadowMatrix,It.sunShadowCascade.value=V.state.sunShadowCascade,It.directionalShadowMatrix.value=V.state.directionalShadowMatrix,It.spotLightMatrix.value=V.state.spotLightMatrix,It.spotLightMap.value=V.state.spotLightMap,It.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=nf(S.state.lightProbeGridArray),G.currentProgram=oe,G.uniformsList=null,oe}function mm(E,U,Y,G,V){let mt=Ht.get(E),Rt=mt.currentProgram.id+","+G+","+V,gt=mt.programVariants.get(Rt);return gt===void 0?(gt=Br(E,U,Y),mt.programVariants.set(Rt,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=G,mt.toneMapping=V),gt}function sf(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Sr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function rf(E,U){let Y=Ht.get(E);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function gm(E,U,Y,G,V){U.isScene!==!0&&(U=Fn),Jt.resetTextureUnits();let mt=U.fog,Rt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,gt=Z===null?C.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:le.workingColorSpace,bt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Nt=P.get(G.envMap||Rt,bt),Xt=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,oe=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),It=!!Y.morphAttributes.position,ie=!!Y.morphAttributes.normal,Ve=!!Y.morphAttributes.color,Ce=Si;G.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ce=C.toneMapping);let we=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,dn=we!==void 0?we.length:0,Ct=Ht.get(G),yn=S.state.lights;if(Ge===!0&&(Vn===!0||E!==j)){let Ie=E===j&&G.id===W;nt.setState(G,E,Ie)}let xe=!1,vs=!1;G.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==yn.state.version||V.isBatchedMesh&&Ct.batching===!1||!V.isBatchedMesh&&Ct.batching===!0||V.isBatchedMesh&&Ct.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ct.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ct.instancing===!1||!V.isInstancedMesh&&Ct.instancing===!0||V.isSkinnedMesh&&Ct.skinning===!1||!V.isSkinnedMesh&&Ct.skinning===!0||V.isInstancedMesh&&Ct.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ct.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ct.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ct.instancingMorph===!1&&V.morphTexture!==null||Ct.envMap!==Nt||G.fog===!0&&Ct.fog!==mt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==nt.numPlanes||Ct.numIntersection!==nt.numIntersection)||Ct.vertexAlphas!==Xt||Ct.vertexTangents!==oe||Ct.morphTargets!==It||Ct.morphNormals!==ie||Ct.morphColors!==Ve||Ct.morphTargetsCount!==dn||Ct.numLightProbeGrids!==nf(S.state.lightProbeGridArray)?xe=!0:(Ct.outputColorSpace!==gt||Ct.toneMapping!==Ce)&&(vs=!0):(xe=!0,Ct.__version=G.version);let pn=Ct.currentProgram;(xe===!0||vs===!0)&&(pn=vs===!0?mm(G,U,V,gt,Ce):Br(G,U,V),F&&G.isNodeMaterial&&F.onUpdateProgram(G,pn,Ct));let Qa=!1,ns=!1,As=!1,de=pn.getUniforms(),nn=Ct.uniforms;if(dt.useProgram(pn.program)&&(Qa=!0,ns=!0,As=!0),G.id!==W&&(W=G.id,ns=!0),Qa||j!==E){dt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),de.setValue(O,"projectionMatrix",E.projectionMatrix),de.setValue(O,"viewMatrix",E.matrixWorldInverse);let $e=de.map.cameraPosition;$e!==void 0&&$e.setValue(O,ei.setFromMatrixPosition(E.matrixWorld)),Fe.logarithmicDepthBuffer&&de.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&de.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,ns=!0,As=!0)}if(Ct.needsLights&&(yn.state.sunShadowMap.length>0&&de.setValue(O,"sunShadowMap",yn.state.sunShadowMap,Jt),yn.state.directionalShadowMap.length>0&&de.setValue(O,"directionalShadowMap",yn.state.directionalShadowMap,Jt),yn.state.spotShadowMap.length>0&&de.setValue(O,"spotShadowMap",yn.state.spotShadowMap,Jt),yn.state.pointShadowMap.length>0&&de.setValue(O,"pointShadowMap",yn.state.pointShadowMap,Jt)),V.isSkinnedMesh){de.setOptional(O,V,"bindMatrix"),de.setOptional(O,V,"bindMatrixInverse");let Ie=V.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),de.setValue(O,"boneTexture",Ie.boneTexture,Jt))}V.isBatchedMesh&&(de.setOptional(O,V,"batchingTexture"),de.setValue(O,"batchingTexture",V._matricesTexture,Jt),de.setOptional(O,V,"batchingIdTexture"),de.setValue(O,"batchingIdTexture",V._indirectTexture,Jt),de.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&de.setValue(O,"batchingColorTexture",V._colorsTexture,Jt));let ii=Y.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&D.update(V,Y,pn),(ns||Ct.receiveShadow!==V.receiveShadow)&&(Ct.receiveShadow=V.receiveShadow,de.setValue(O,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(nn.envMapIntensity.value=U.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=xA()),ns){if(de.setValue(O,"toneMappingExposure",C.toneMappingExposure),Ct.needsLights&&xm(nn,As),mt&&G.fog===!0&&ct.refreshFogUniforms(nn,mt),ct.refreshMaterialUniforms(nn,G,St,Ot,S.state.transmissionRenderTarget[E.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Ie=M,$e=0;for(let pi of S.state.lightProbeGridArray)pi.texture!==null&&(Ie.textures[$e]=pi.texture,Ie.min[$e]=pi.boundingBox.min,Ie.max[$e]=pi.boundingBox.max,Ie.resolution[$e]=pi.resolution,Ie.intensity[$e]=pi.intensity,$e++);for(let pi in Ie)Ie[pi].length=$e;nn.probesSH.value=Ie.textures,nn.probesMin.value=Ie.min,nn.probesMax.value=Ie.max,nn.probesResolution.value=Ie.resolution,nn.probesIntensity.value=Ie.intensity}Sr.upload(O,sf(Ct),nn,Jt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Sr.upload(O,sf(Ct),nn,Jt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&de.setValue(O,"center",V.center),de.setValue(O,"modelViewMatrix",V.modelViewMatrix),de.setValue(O,"normalMatrix",V.normalMatrix),de.setValue(O,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Ie=G.uniformsGroups;for(let $e=0,pi=Ie.length;$e<pi;$e++){let of=Ie[$e];At.update(of,pn),At.bind(of,pn)}}return pn}function xm(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function _m(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,U,Y){let G=Ht.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ht.get(E.texture).__webglTexture=U,Ht.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let Y=Ht.get(E);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,Y=0){Z=E,$=U,q=Y;let G=null,V=!1,mt=!1;if(E){let gt=Ht.get(E);if(gt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(O.FRAMEBUFFER,gt.__webglFramebuffer),ut.copy(E.viewport),xt.copy(E.scissor),Wt=E.scissorTest,dt.viewport(ut),dt.scissor(xt),dt.setScissorTest(Wt),W=-1;return}else if(gt.__webglFramebuffer===void 0)Jt.setupRenderTarget(E);else if(gt.__hasExternalTextures)Jt.rebindTextures(E,Ht.get(E.texture).__webglTexture,Ht.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Xt=E.depthTexture;if(gt.__boundDepthTexture!==Xt){if(Xt!==null&&Ht.has(Xt)&&(E.width!==Xt.image.width||E.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(E)}}let bt=E.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(mt=!0);let Nt=Ht.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?G=Nt[U][Y]:G=Nt[U],V=!0):E.samples>0&&Jt.useMultisampledRTT(E)===!1?G=Ht.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?G=Nt[Y]:G=Nt,ut.copy(E.viewport),xt.copy(E.scissor),Wt=E.scissorTest}else ut.copy(kt).multiplyScalar(St).round(),xt.copy(Se).multiplyScalar(St).round(),Wt=Le;if(Y!==0&&(G=N),dt.bindFramebuffer(O.FRAMEBUFFER,G)&&dt.drawBuffers(E,G),dt.viewport(ut),dt.scissor(xt),dt.setScissorTest(Wt),V){let gt=Ht.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,gt.__webglTexture,Y)}else if(mt){let gt=U;for(let bt=0;bt<E.textures.length;bt++){let Nt=Ht.get(E.textures[bt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+bt,Nt.__webglTexture,Y,gt)}}else if(E!==null&&Y!==0){let gt=Ht.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,gt.__webglTexture,Y)}W=-1};function af(E){let U=Ht.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=Fe.textureFormatReadable(E.format),U.__typeReadable=Fe.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,Y,G,V,mt,Rt,gt=0){if(!(E&&E.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),Array.isArray(bt)&&(bt=bt[0]),bt){let Nt=dt.getBoundFramebuffer(O.READ_FRAMEBUFFER);dt.bindFramebuffer(O.READ_FRAMEBUFFER,bt);try{let Xt=E.textures[gt],oe=Xt.format,It=Xt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+gt);let ie=af(Xt);if(ie.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-G&&Y>=0&&Y<=E.height-V&&O.readPixels(U,Y,G,V,ot.convert(oe),ot.convert(It),mt)}finally{dt.bindFramebuffer(O.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,U,Y,G,V,mt,Rt,gt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),Array.isArray(bt)&&(bt=bt[0]),bt)if(U>=0&&U<=E.width-G&&Y>=0&&Y<=E.height-V){let Nt=dt.getBoundFramebuffer(O.READ_FRAMEBUFFER);dt.bindFramebuffer(O.READ_FRAMEBUFFER,bt);let Xt=E.textures[gt],oe=Xt.format,It=Xt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+gt);let ie=af(Xt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ve),O.bufferData(O.PIXEL_PACK_BUFFER,mt.byteLength,O.STREAM_READ),O.readPixels(U,Y,G,V,ot.convert(oe),ot.convert(It),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(O.READ_FRAMEBUFFER,Nt);let Ce=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Td(O,Ce,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ve),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,mt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ve),O.deleteSync(Ce),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,Y=0){let G=Math.pow(2,-Y),V=Math.floor(E.image.width*G),mt=Math.floor(E.image.height*G),Rt=U!==null?U.x:0,gt=U!==null?U.y:0;Jt.setTexture2D(E,0),dt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Rt,gt,V,mt),dt.unbindTexture()},this.copyTextureToTexture=function(E,U,Y=null,G=null,V=0,mt=0){let Rt,gt,bt,Nt,Xt,oe,It,ie,Ve,Ce=E.isCompressedTexture?E.mipmaps[mt]:E.image;if(Y!==null)Rt=Y.max.x-Y.min.x,gt=Y.max.y-Y.min.y,bt=Y.isBox3?Y.max.z-Y.min.z:1,Nt=Y.min.x,Xt=Y.min.y,oe=Y.isBox3?Y.min.z:0;else{let de=Math.pow(2,-V);Rt=Math.floor(E.width*de),gt=Math.floor(E.height*de),E.isDataArrayTexture?bt=Ce.depth:E.isData3DTexture?bt=Math.floor(Ce.depth*de):bt=1,Nt=0,Xt=0,oe=0}G!==null?(It=G.x,ie=G.y,Ve=G.z):(It=0,ie=0,Ve=0);let we=ot.convert(U.format),dn=ot.convert(U.type),Ct;U.isData3DTexture?(Jt.setTexture3D(U,0),Ct=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Jt.setTexture2DArray(U,0),Ct=O.TEXTURE_2D_ARRAY):(Jt.setTexture2D(U,0),Ct=O.TEXTURE_2D),dt.activeTexture(O.TEXTURE0),dt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),dt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),dt.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let yn=dt.getParameter(O.UNPACK_ROW_LENGTH),xe=dt.getParameter(O.UNPACK_IMAGE_HEIGHT),vs=dt.getParameter(O.UNPACK_SKIP_PIXELS),pn=dt.getParameter(O.UNPACK_SKIP_ROWS),Qa=dt.getParameter(O.UNPACK_SKIP_IMAGES);dt.pixelStorei(O.UNPACK_ROW_LENGTH,Ce.width),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ce.height),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,Nt),dt.pixelStorei(O.UNPACK_SKIP_ROWS,Xt),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,oe);let ns=E.isDataArrayTexture||E.isData3DTexture,As=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let de=Ht.get(E),nn=Ht.get(U),ii=Ht.get(de.__renderTarget),Ie=Ht.get(nn.__renderTarget);dt.bindFramebuffer(O.READ_FRAMEBUFFER,ii.__webglFramebuffer),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let $e=0;$e<bt;$e++)ns&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(E).__webglTexture,V,oe+$e),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(U).__webglTexture,mt,Ve+$e)),O.blitFramebuffer(Nt,Xt,Nt+Rt,Xt+gt,It,ie,It+Rt,ie+gt,O.DEPTH_BUFFER_BIT,O.NEAREST);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Ht.has(E)){let de=Ht.get(E),nn=Ht.get(U);dt.bindFramebuffer(O.READ_FRAMEBUFFER,k),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,X);for(let ii=0;ii<bt;ii++)ns?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,de.__webglTexture,V,oe+ii):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,de.__webglTexture,V),As?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nn.__webglTexture,mt,Ve+ii):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nn.__webglTexture,mt),V!==0?O.blitFramebuffer(Nt,Xt,Nt+Rt,Xt+gt,It,ie,It+Rt,ie+gt,O.COLOR_BUFFER_BIT,O.NEAREST):As?O.copyTexSubImage3D(Ct,mt,It,ie,Ve+ii,Nt,Xt,Rt,gt):O.copyTexSubImage2D(Ct,mt,It,ie,Nt,Xt,Rt,gt);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else As?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Ct,mt,It,ie,Ve,Rt,gt,bt,we,dn,Ce.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ct,mt,It,ie,Ve,Ce.width,Ce.height,bt,we,Ce.data):O.texSubImage3D(Ct,mt,It,ie,Ve,Rt,gt,bt,we,dn,Ce):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,mt,It,ie,Rt,gt,we,dn,Ce.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,mt,It,ie,Ce.width,Ce.height,we,Ce.data):O.texSubImage2D(O.TEXTURE_2D,mt,It,ie,Rt,gt,we,dn,Ce);dt.pixelStorei(O.UNPACK_ROW_LENGTH,yn),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xe),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,vs),dt.pixelStorei(O.UNPACK_SKIP_ROWS,pn),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,Qa),mt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Ct),dt.unbindTexture()},this.initRenderTarget=function(E){Ht.get(E).__webglFramebuffer===void 0&&Jt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Jt.setTextureCube(E,0):E.isData3DTexture?Jt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Jt.setTexture2DArray(E,0):Jt.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){$=0,q=0,Z=null,dt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var I=(i=0,t=0,e=0)=>new B(i,t,e),$t=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ft=(i,t,e)=>i+(t-i)*e,pe=(i,t,e,n)=>Ft(i,t,1-Math.exp(-e*n)),Cn=(i,t,e)=>{let n=$t((e-i)/(t-i));return n*n*(3-2*n)},vp=i=>1-(1-i)**3;var wt=Math.PI*2,Ki=(i,t)=>{let e=(t-i)%wt;return e>Math.PI&&(e-=wt),e<-Math.PI&&(e+=wt),e};function vn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Q=(i=1,t)=>t===void 0?Math.random()*i:i+Math.random()*(t-i),Ap=new Float32Array(65536);{let i=vn(77);for(let t=0;t<65536;t++)Ap[t]=i()}var uc=(i,t)=>Ap[(t&255)<<8|i&255];function he(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return Ft(Ft(uc(e,n),uc(e+1,n),a),Ft(uc(e,n+1),uc(e+1,n+1),a),o)}var Ga=(i,t)=>he(i,t)*.55+he(i*2.1+9,t*2.1)*.3+he(i*4.3,t*4.3+5)*.15,_e=class{constructor(){this.p=[],this.n=[],this.c=[]}add(t,e,n,s){if(t=t.index?t.toNonIndexed():t.clone(),typeof e=="function"){let f=t.attributes.position,u=I();for(let p=0;p<f.count;p++)u.fromBufferAttribute(f,p),e(u),f.setXYZ(p,u.x,u.y,u.z);t.computeVertexNormals()}else e&&t.applyMatrix4(e);s&&t.computeVertexNormals();let r=t.attributes.position,a=t.attributes.normal,o=I(),c=I(),l=new ft,h=typeof n=="function"?null:new ft(n);for(let f=0;f<r.count;f++){o.fromBufferAttribute(r,f),c.fromBufferAttribute(a,f),this.p.push(o.x,o.y,o.z),this.n.push(c.x,c.y,c.z);let u=h||n(o,c,l)||l;this.c.push(u.r,u.g,u.b)}return this}build(){let t=new Me;return t.setAttribute("position",new zt(this.p,3)),t.setAttribute("normal",new zt(this.n,3)),t.setAttribute("color",new zt(this.c,3)),t}},yp=I(0,1,0),Tr=I(),xp=new sn;function be(i,t,e=1,n=e){Tr.subVectors(t,i);let s=Tr.length()||1e-4;return xp.setFromUnitVectors(yp,Tr.multiplyScalar(1/s)),new Ut().compose(i.clone(),xp.clone(),I(e,s,n))}function tn(i,t,e,n=1){Tr.subVectors(e,t);let s=Tr.length()||1e-4;i.position.copy(t),i.quaternion.setFromUnitVectors(yp,Tr.multiplyScalar(1/s)),i.scale.set(n,s,n)}var Pt=(i,t,e,n=0,s=0,r=0,a=1,o=a,c=a)=>new Ut().compose(I(i,t,e),new sn().setFromEuler(new wn(n,s,r)),I(a,o,c)),Te=(i,t,e=7)=>new Xe(t,i,1,e,1).translate(0,.5,0),Er=I(),kS=I(),_p=I();function Ji(i,t,e,n,s,r){Er.subVectors(t,i);let a=$t(Er.length(),.01,(e+n)*.999);Er.normalize();let o=(e*e-n*n+a*a)/(2*a),c=Math.sqrt(Math.max(0,e*e-o*o));return _p.copy(s).addScaledVector(Er,-s.dot(Er)).normalize(),r.copy(i).addScaledVector(Er,o).addScaledVector(_p,c)}var $i=37*Math.PI/180,Ri=I(1,0,0),Un=I(0,Math.cos($i),-Math.sin($i)),zs=I(0,-Math.sin($i),-Math.cos($i)),Mp=1,Sp=130,_A=62,fe={uTime:{value:0},tNoise:{value:null},tDepth:{value:null},tScene:{value:null},uKeep:{value:0},uTest:{value:1},uBack:{value:1},uPh:{value:0}},Ci=`
uniform float uTime,uTest,uPh,uKeep,uBack; uniform sampler2D tNoise,tScene,tDepth;
float nz(vec2 p){return texture2D(tNoise,p).r;}
float bayer(vec2 f){ivec2 p=ivec2(mod(f,4.));int i=p.x+p.y*4;
 float b[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);return (b[i]+.5)/16.;}
void depthCut(float bias){ if(uTest>.5){ if(texelFetch(tScene,ivec2(gl_FragCoord.xy),0).a>3.9) discard; // \uBE5B\uB098\uB294 \uC801\uC740 \uC5B4\uB5A4 \uC774\uD399\uD2B8\uC5D0\uB3C4 \uC548 \uBB3B\uD78C\uB2E4
 float d=texelFetch(tDepth,ivec2(gl_FragCoord.xy),0).r; if(gl_FragCoord.z>d+bias) discard;
 if(uKeep>.5&&texelFetch(tScene,ivec2(gl_FragCoord.xy),0).a>1.9) discard; } } // \uD070 \uAE30\uC220 \uB3D9\uC548 \uC774\uD399\uD2B8\uB294 \uC8FC\uC778\uACF5 \uC704\uC5D0 \uC548 \uADF8\uB9B0\uB2E4
`;function vA(){let t=new Uint8Array(65536),e={},n=(r,a,o)=>{let c=(a%o+o)%o*o+(r%o+o)%o+o*1e5;return e[c]??=Math.random()};for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=0,c=0;for(let[h,f]of[[6,.5],[13,.3],[29,.2]]){let u=a/128*h,p=r/128*h,m=u|0,_=p|0,g=u-m,d=p-_;g=g*g*(3-2*g),d=d*d*(3-2*d),o+=f*((n(m,_,h)*(1-g)+n(m+1,_,h)*g)*(1-d)+(n(m,_+1,h)*(1-g)+n(m+1,_+1,h)*g)*d),c+=f}let l=(r*128+a)*4;t[l]=t[l+1]=t[l+2]=$t((o/c-.5)*1.7+.5)*255,t[l+3]=255}let s=new Gi(t,128,128);return s.wrapS=s.wrapT=lr,s.magFilter=s.minFilter=Be,s.needsUpdate=!0,s}var AA=(()=>{let i=new Gi(new Uint8Array([70,70,128,200,255].flatMap(t=>[t,t,t,255])),5,1);return i.minFilter=i.magFilter=Ee,i.needsUpdate=!0,i})(),dc=.02,bp=`bool isBody(float a){ return a>1.||abs(a-.8)<.02||(a>.005&&a<.05); }
void groundCut(float bias){ if(uTest>.5){ float a=texelFetch(tScene,ivec2(gl_FragCoord.xy),0).a; if(a>3.9||(uKeep>.5&&a>1.9)) discard; if(isBody(a)&&gl_FragCoord.z>texelFetch(tDepth,ivec2(gl_FragCoord.xy),0).r+bias) discard; } }
`;function Pn({edge:i=1,side:t=Mi,color:e=16777215,vc:n=!0,glow:s=0,rim:r=1,sway:a=0,leaf:o=!1,lit:c=!1,back:l=!1}={}){let h=new Aa({color:e,vertexColors:n,gradientMap:AA,side:t}),f=h.userData.u={uFlash:{value:0},uEdge:{value:i},uGlow:{value:s},uRimK:{value:r},uRim:Eu,uTime:fe.uTime,uKeep:i>2?fe.uKeep:{value:0},uSway:{value:a},uTint:l?Va:{value:new ft(1,1,1)}};return c&&Object.assign(f,{uLit:{value:0},uLitH:{value:3},uLitC:{value:new ft(1.9,.72,.14)},uMark:{value:0}}),h.onBeforeCompile=u=>{Object.assign(u.uniforms,f),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFlash,uEdge,uGlow,uRimK,uKeep;uniform vec3 uRim,uTint;`+(c?"uniform float uLit,uLitH,uMark;uniform vec3 uLitC;varying float vWy;":"")).replace("#include <opaque_fragment>",`
      outgoingLight*=uTint;
      outgoingLight+=diffuseColor.rgb*uGlow*uTint;
      float rm=step(.62,1.-abs(normal.z))*step(.1,normal.y*.8-normal.x*.6);
      outgoingLight+=uRim*rm*uRimK*(diffuseColor.rgb+.12);
      outgoingLight=mix(outgoingLight,min(outgoingLight,diffuseColor.rgb*1.5+.02),uKeep);
      ${c?"{ float ht=vWy/uLitH, f=step(ht,uLit)*step(.001,uLit), l=dot(diffuseColor.rgb,vec3(.4,.45,.15)); float hot=step(1.5,uLit); outgoingLight=mix(outgoingLight,uLitC*(.42+1.5*l),min(uLit*1.25,1.)*.8*(1.-f)); outgoingLight=mix(outgoingLight,uLitC*mix(.34+1.5*sqrt(l),.3+.85*smoothstep(.0,.26,l),hot),f*.88); outgoingLight+=uLitC*1.3*f*step(uLit-.09,ht)*step(uLit,.99); }":""}
      outgoingLight=mix(outgoingLight,vec3(1.02,.99,.93),uFlash);
      #include <opaque_fragment>
      gl_FragColor.a=uEdge>2.&&uKeep<.5?uEdge-2.:uEdge;${c?"gl_FragColor.a+=uMark*4.;":""}`),c&&(u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying float vWy;`).replace("#include <project_vertex>",`#include <project_vertex>
      { vec4 wq=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;
      #endif
      vWy=(modelMatrix*wq).y; }`)),o&&(u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aNrm;uniform float uTime,uSway;`).replace("#include <defaultnormal_vertex>","vec3 transformedNormal=normalize(normalMatrix*aNrm);").replace("#include <begin_vertex>",`#include <begin_vertex>
      vec3 ip=vec3(instanceMatrix[3]); float sw=sin(uTime*1.7+ip.x*.6+ip.z*.4)+.5*sin(uTime*3.9+ip.x*2.+ip.y);
      transformed+=vec3(sw,sw*.4,0.)*uSway*(position.y+1.);`))},h.customProgramCacheKey=()=>"toon"+o+c,h}var Va={value:new ft(1,1,1)},Eu={value:new ft(1.2,.75,.45)},fc=class{constructor(t){this.canvas=t;let e=this.r=new lc({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"});e.autoClear=!1,e.setPixelRatio(1),e.shadowMap.enabled=!0,e.shadowMap.type=Ns,e.shadowMap.autoUpdate=!1,e.outputColorSpace=Es,this.scene=new Ts,this.fx=new Ts,this.cam=new Ls(-1,1,1,-1,Mp,Sp),this.cam.quaternion.setFromRotationMatrix(new Ut().makeBasis(Ri,Un,zs.clone().negate())),this.mir=this.cam.clone();let n=I(zs.x,-zs.y,zs.z),s=I(Un.x,-Un.y,Un.z),r=I().crossVectors(n,s);this.mir.quaternion.setFromRotationMatrix(new Ut().makeBasis(r,s,n.clone().negate())),fe.tNoise.value=vA();let a=(c={})=>new un(4,4,{type:Rn,minFilter:Ee,magFilter:Ee,generateMipmaps:!1,...c});this.rtS=a({depthTexture:new ci(4,4,Gn)}),this.rtF=a(),this.rtM=a({minFilter:Be,magFilter:Be}),this.b1=a({depthBuffer:!1,minFilter:Be,magFilter:Be}),this.b2=this.b1.clone(),fe.tDepth.value=this.rtS.depthTexture,fe.tScene.value=this.rtS.texture,this.mirVP={value:new Ut},this.clip=[new zn(I(0,1,0),.02)],this.q=new ce(new rn(2,2)),this.q.frustumCulled=!1,this.qs=new Ts,this.qs.add(this.q),this.qc=new Is;let o=(c,l)=>new ze({depthTest:!1,depthWrite:!1,blending:hi,uniforms:l,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;
`+c});this.mEdge=o(`uniform sampler2D tC,tD; uniform vec3 uFog;
      float D(ivec2 p){return texelFetch(tD,p,0).r*${(Sp-Mp).toFixed(1)};}
      void main(){ ivec2 p=ivec2(gl_FragCoord.xy); vec4 c=texelFetch(tC,p,0); float d=D(p); c.a-=step(3.9,c.a)*4.; float me=step(1.9,c.a); c.a-=me*2.;
        float l=D(p+ivec2(-1,0)),r=D(p+ivec2(1,0)),u=D(p+ivec2(0,1)),b=D(p+ivec2(0,-1));
        float m=max(max(l,r),max(u,b))-d;            // \uB0B4\uAC00 \uC55E\uC774\uACE0 \uC606\uC774 \uB4A4\uBA74 \uBC14\uAE65 \uC724\uACFD
        float cv=max(d*2.-l-r,d*2.-u-b);             // \uACE8
        float hi=max(l+r-d*2.,0.);
        float k=smoothstep(.45,.6,m)*c.a;
        vec3 o=c.rgb; o=mix(o,o*vec3(.10,.09,.16),k);
        o*=1.-.45*smoothstep(.12,.3,cv)*step(m,.45)*min(c.a,1.);
        gl_FragColor=vec4(o,1.-me); }`,{tC:{value:this.rtS.texture},tD:{value:this.rtS.depthTexture},uFog:{value:new ft}}),this.mBr=o("uniform sampler2D tC; void main(){ vec3 c=texture2D(tC,vUv).rgb; float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(min(c,vec3(6.))*smoothstep(.95,1.7,l),1.);}",{tC:{value:this.rtF.texture}}),this.mBl=o(`uniform sampler2D tC; uniform vec2 uD; void main(){ vec3 c=texture2D(tC,vUv).rgb*.2; 
      c+=(texture2D(tC,vUv+uD*1.4).rgb+texture2D(tC,vUv-uD*1.4).rgb)*.2; c+=(texture2D(tC,vUv+uD*3.3).rgb+texture2D(tC,vUv-uD*3.3).rgb)*.13; c+=(texture2D(tC,vUv+uD*5.6).rgb+texture2D(tC,vUv-uD*5.6).rgb)*.07; gl_FragColor=vec4(c,1.);}`,{tC:{value:null},uD:{value:new lt}}),this.fin={tC:{value:this.rtF.texture},tB:{value:this.b1.texture},uRes:{value:new lt},uFl:{value:new re(1,1,1,0)},uHurt:{value:0},uDark:{value:0},uGrey:{value:0},uCam:{value:new lt},...fe},this.mFin=o(Ci+`uniform sampler2D tC,tB; uniform vec2 uRes,uCam; uniform vec4 uFl; uniform float uHurt,uDark,uGrey;
      void main(){ vec2 px=vUv*uRes; vec4 c4=texelFetch(tC,ivec2(gl_FragCoord.xy),0); vec3 c=c4.rgb; vec3 b=texture2D(tB,vUv).rgb;
        float lit=1.-uKeep*clamp(1.-c4.a,0.,1.); // \uC8FC\uC778\uACF5\uACFC \uC608\uACE0 \uB3C4\uD2B8\uC5D0\uB294 \uBC88\uC9C4 \uBE5B\uACFC \uD654\uBA74 \uBC88\uCA4D\uC784\uC744 \uB35C \uC5B9\uB294\uB2E4
        c*=1.-uDark*.62;
        c+=b*.55*mix(.25,1.,lit);
        vec2 w=(px+uCam)/uRes.y; // \uB545\uC5D0 \uBD99\uC5B4 \uD750\uB974\uB294 \uC548\uAC1C
        float mist=smoothstep(.5,.95,nz(w*vec2(.35,.8)+vec2(uTime*.012,0.))*.6+nz(w*vec2(.9,1.7)-vec2(uTime*.02,0.))*.4);
        c=mix(c,mix(vec3(.85,.52,.38),vec3(.16,.22,.42),uPh),mist*(.05+.3*smoothstep(.62,1.,vUv.y)));
        // \uBE5B\uC904\uAE30
        float a=px.x*.8+px.y; float ray=smoothstep(.55,.9,nz(vec2((a+uCam.x)*.0016,uTime*.008)))*smoothstep(.1,1.,vUv.y);
        c+=mix(vec3(.5,.26,.1),vec3(.05,.08,.2),uPh)*ray*.34;
        vec2 q=vUv-.5; float vg=dot(q,q);
        c*=1.-vg*.75;
        c=mix(c,vec3(.7,.03,.02),uHurt*smoothstep(.12,.5,vg));
        c+=uFl.rgb*uFl.a*(.35+c*.9)*lit;
        c=c/(1.+max(max(c.r,c.g),c.b)*.16)*1.1;
        float g=dot(c,vec3(.3,.55,.15)); c=mix(c,vec3(g)*vec3(.75,.82,.95),uGrey);
        c=pow(max(c,0.),vec3(1./2.2));
        c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,1.12);
        float n=22.; c=floor(c*n+mix(.5,bayer(gl_FragCoord.xy),.55))/n; // \uC0C9 \uC218 \uC904\uC774\uAE30
        gl_FragColor=vec4(c,1.);}`,this.fin),this.resize()}resize(){let t=window.devicePixelRatio||1,e=innerWidth,n=innerHeight,s=this.S=Math.max(1,Math.ceil(n*t/360));this.dpr=t;let r=this.rows=Math.ceil(n*t/s)+2,a=this.cols=Math.ceil(e*t/s)+2,o=this.view=Math.max(14,21/(e/n));this.upp=o/(r-2),this.r.setSize(a,r,!1),this.canvas.style.width=a*s/t+"px",this.canvas.style.height=r*s/t+"px",Object.assign(this.rtS.depthTexture.image,{width:a,height:r});for(let c of[this.rtS,this.rtF,this.rtM])c.setSize(a,r);for(let c of[this.b1,this.b2])c.setSize(a>>1,r>>1);this.fin.uRes.value.set(a,r);for(let c of[this.cam,this.mir])c.left=-a*this.upp/2,c.right=-c.left,c.top=r*this.upp/2,c.bottom=-c.top,c.updateProjectionMatrix()}look(t,e,n){let s=t.dot(Ri)+e,r=t.dot(Un)+n,a=this.upp,o=Math.round(s/a),c=Math.round(r/a);this.fu=s/a-o,this.fv=r/a-c,this.fin.uCam.value.set(o,c),this.cam.position.set(0,0,0).addScaledVector(Ri,o*a).addScaledVector(Un,c*a).addScaledVector(zs,-_A),this.mir.position.set(this.cam.position.x,-this.cam.position.y,this.cam.position.z),this.cam.updateMatrixWorld(),this.mir.updateMatrixWorld(),this.mirVP.value.multiplyMatrices(this.mir.projectionMatrix,this.mir.matrixWorldInverse),this.ox=-Math.round((1+this.fu)*this.S)/this.dpr,this.oy=-Math.round((1-this.fv)*this.S)/this.dpr,this.canvas.style.transform=`translate(${this.ox}px,${this.oy}px)`}px(t){let e=this.cam.position;return[(t.dot(Ri)-e.dot(Ri))/this.upp+this.cols/2-1-this.fu,this.rows/2-(t.dot(Un)-e.dot(Un))/this.upp-1+this.fv]}floor(t,e,n){let s=this.cam.position,r=(t-this.cols/2+1+this.fu)*this.upp+s.dot(Ri),a=(this.rows/2-1+this.fv-e)*this.upp+s.dot(Un);return n.set(r,0,-a/Math.sin($i))}blit(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}render(){let t=this.r;t.shadowMap.needsUpdate=!0,t.setClearColor(0,0);let e=fe.uKeep.value,n=fe.uBack.value;fe.uKeep.value=0,fe.uBack.value=1,Va.value.setScalar(1),this.water.visible=!1;for(let c of this.noMirror)c.visible=!1;t.clippingPlanes=this.clip,t.setRenderTarget(this.rtM),t.clear(),t.render(this.scene,this.mir),t.clippingPlanes=[],fe.uTest.value=0,t.render(this.fx,this.mir),fe.uTest.value=1,fe.uKeep.value=e,fe.uBack.value=n,Va.value.setScalar(n),this.water.visible=!0;for(let c of this.noMirror)c.visible=!0;t.setRenderTarget(this.rtS),t.clear(),t.render(this.scene,this.cam),t.setRenderTarget(this.rtF),t.clear(),this.blit(this.mEdge,this.rtF),t.render(this.fx,this.cam),this.blit(this.mBr,this.b2);let s=this.mBl.uniforms.uD.value,r=this.mBl.uniforms.tC,a=this.cols>>1,o=this.rows>>1;r.value=this.b2.texture,s.set(1/a,0),this.blit(this.mBl,this.b1),r.value=this.b1.texture,s.set(0,1/o),this.blit(this.mBl,this.b2),r.value=this.b2.texture,s.set(2.2/a,0),this.blit(this.mBl,this.b1),r.value=this.b1.texture,s.set(0,2.2/o),this.blit(this.mBl,this.b2),this.fin.tB.value=this.b2.texture,this.blit(this.mFin,null)}};var $n=12.6,jn=8.2,Pi=(i,t)=>Math.hypot(i/$n,t/jn)+(he(i*.35+40,t*.35+40)-.5)*.12,ji=i=>new ft(i);function pc(i){return Pn({edge:0,leaf:!0,side:ke,rim:0,sway:.06,...i})}var yA=(()=>{let i=new _e,t=vn(3);for(let e=0;e<6;e++){let n=.16+t()*.12,s=new rn(n*1.5,n*1.5);i.add(s,Pt((t()-.5)*.62,(t()-.5)*.62,(t()-.5)*.3,-.62+(t()-.5)*.8,(t()-.5)*.8,t()*3),new ft().setScalar(.8+t()*.35))}return i.build()})();function Tu(i,t,e){let n=0;for(let u of i)n+=u[2];let s=new Cs(yA.clone(),t,n),r=new Float32Array(n*3),a=vn(9),o=new ft,c=new Ut,l=new sn,h=new wn,f=0;for(let[u,p,m,_=.72,g=0]of i)for(let d=0;d<m;d++,f++){let x=a()*wt,y=a()*2-1,M=Math.sqrt(1-y*y),T=I(Math.cos(x)*M,y,Math.sin(x)*M),S=p*(.62+.42*Math.sqrt(a())),v=(.8+a()*.7)*(p<.7?.72:1.15);c.compose(I(u.x+T.x*S,u.y+T.y*S*_,u.z+T.z*S),l.setFromEuler(h.set(0,0,a()*wt)),I(v,v,v)),s.setMatrixAt(f,c),T.y+=.35,T.normalize(),r[f*3]=T.x,r[f*3+1]=T.y,r[f*3+2]=T.z,o.set(e[$t((y*.5+.5)*.75+a()*.4+g,0,.999)*e.length|0]),s.setColorAt(f,o)}return s.geometry.setAttribute("aNrm",new ls(r,3)),s.frustumCulled=!1,s}var an=["#5a0a22","#8c1026","#bf1c2a","#e63030","#ff5136","#ff8a4a"],MA=["#5a3a16","#8a5f1e","#b88a2a","#dcb443","#f7dc7a"],SA=["#5a1e1c","#8c3420","#b94c22","#dc6c2a","#f29a45"],bA=["#10292a","#173a36","#20493d","#2f5c44","#48714a"];function Jn(i,t){let e=Pi(i,t);if(e<1)return-.5*Cn(1,.8,e);let n=Cn(1,1.1,e)*.42+(e-1)*.5+(Ga(i*.3,t*.3)-.4)*.5*Cn(1.05,1.4,e),s=Cn(-10.3-he(i*.4,7)*1.4,-12-he(i*.4,7)*1.4,t),r=Math.min(1,Math.min(Math.abs(i+.2)/1.7,Math.abs(i-9.4)/1.1))**3;return n+=s*(3.1+Ga(i*.22+3,2)*3.4)*Ft(.72,1,r),n+=Cn(13.5,17,Math.abs(i))*1.6,n}var mc=class{constructor(t){let e=this.s=t.scene;this.gfx=t,t.noMirror=[],this.fire=[],this.mats=[],this.lights(),this.terrain(),this.props(),this.plants(),this.falls(),this.float()}lights(){let t=this.s;this.sun=new wa(16777215,2),this.sun.position.set(-17,15,3.5),this.sun.castShadow=!0;let e=this.sun.shadow;e.mapSize.set(2048,1536),Object.assign(e.camera,{left:-26,right:26,top:19,bottom:-19,near:1,far:60}),e.bias=-.002,e.normalBias=.04,this.hemi=new Sa(16777215,16777215,1),t.add(this.sun,this.sun.target,this.hemi),this.pl=Array.from({length:5},()=>{let n=new Ds(16777215,0,16,1.4);return n.life=0,t.add(n),n}),this.lan=[[-6.4,1.9,-7.2],[6.4,1.9,-7.2]].map(n=>{let s=new Ds("#ff9a3c",14,9,1.5);return s.position.set(...n),t.add(s),s}),this.bossL=new Ds("#ff6a20",0,18,1.3),t.add(this.bossL)}flash(t,e,n,s){let r=this.pl[0];for(let a of this.pl)a.life<=r.life&&(r=a);return r.color.set(e),r.position.copy(t),r.p0=n,r.life=r.l0=s,r.intensity=n,r}terrain(){let t=new rn(56,38,140,95).rotateX(-Math.PI/2).translate(0,0,-3),e=t.attributes.position;for(let l=0;l<e.count;l++)e.setY(l,Jn(e.getX(l),e.getZ(l)));let n=[ji("#3c4a26"),ji("#5e6a2c"),ji("#8c8436"),ji("#b99c44")],s=ji("#4b3a2c"),r=ji("#80694a"),a=[ji("#3a444a"),ji("#56625f"),ji("#79796a")],o=new _e().add(t,l=>{},(l,h,f)=>{let u=Pi(l.x,l.z),p=$t(Ga(l.x*.8,l.z*.8)*1.5-.25,0,.999);return h.y<.72?f.copy(a[$t(Ga(l.x*.9,l.y*2.2)*1.5-.2,0,.999)*3|0]):u<1.035?f.copy(r).lerp(s,p):f.copy(n[p*4|0]).multiplyScalar(.85+he(l.x*3,l.z*3)*.3)}).build(),c=new ce(o,Pn({edge:0,rim:0}));c.receiveShadow=!0,c.castShadow=!0,this.s.add(c)}rock(t,e,n,s,r,a=.7,o=1){let c=o*13.7;t.add(new _a(1,1),l=>{let h=.72+he(l.x*1.4+c,l.y*1.4+l.z*1.1+c)*.55;l.multiplyScalar(h*r),l.y*=a,l.applyAxisAngle(I(0,1,0),c),l.x+=e,l.y+=n,l.z+=s},(l,h,f)=>h.y>.62&&he(l.x*2+c,l.z*2)>.38?f.set(he(l.x*5,l.z*5)>.5?"#71803a":"#4e6433"):f.set(h.y>.3?"#87897c":h.x<0?"#646c6a":"#454e55").multiplyScalar(.85+he(l.x*4,l.z*4+l.y)*.35),!0)}props(){let t=new _e,e=vn(21),n=new _e;for(let o=0;o<74;o++){let c=o/74*wt+e()*.06,l=1+e()*.07,h=Math.cos(c)*$n*l,f=Math.sin(c)*jn*l;if(f>5&&e()<.5||Math.abs(h)<1.8&&f<0)continue;let u=(.25+e()**2*.85)*(f>3?.6:1);this.rock(t,h,.05,f,u,.75,o+1)}for(let o=0;o<26;o++){let c=-20+o*1.6+e(),l=-10.6-e()*2.4;Math.abs(c)<2.2||this.rock(t,c,Jn(c,l)*.5+.4,l,1+e()*1.2,1+e()*.6,o+200)}for(let[o,c,l]of[[-2.3,-9.6,1.1],[2.1,-9.7,.95],[-1.6,-8.5,.5],[1.5,-8.4,.42],[.4,-8.8,.35],[8,-8.3,.8],[10.8,-7.6,.9]])this.rock(t,o,.1,c,l,.8,l*99);for(let[o,c,l,h]of[[-9.6,-3.9,1.5,.12],[9.9,-3.2,.8,-.2],[-10.6,2.6,.55,.3],[10.8,2.4,1.2,.16]]){let f=Pt(o,-.2,c,h,o,h*.6),u=(p,m,_)=>_.set(m.y>.7?"#8d8c78":he(p.x*3,p.y*4+p.z*3)>.62?"#57683a":"#6d7270").multiplyScalar(.8+he(p.x*6,p.y*6)*.4);t.add(new Xe(.5,.55,l,8,3).translate(0,l/2,0),f,u,!0),t.add(new Xe(.68,.68,.28,8),f,u,!0)}let s=(o,c,l)=>l.set(c.y>.6?"#9a9a80":he(o.x*2.2+4,o.y*1.6+o.z)>.6?"#5b6b3a":c.x<-.3?"#8a8a7a":"#596163").multiplyScalar(.82+he(o.x*5,o.y*5+o.z)*.36);for(let o of[-1,1]){t.add(new Pe(1.25,5.4,.95,3,8,2),c=>{let l=1-(c.y+2.7)*.055;c.x=c.x*l+(he(c.y*1.3+o*5,2)-.5)*.28+o*3.9-o*c.y*.05,c.z=c.z*l-8.9+(he(c.y*1.3,8+o)-.5)*.2,c.y=c.y*.66+1.6+(c.y>2.5?he(c.x*3,3)*.7:0)},s,!0);for(let[c,l,h,f]of[[-.2,2.4,.2,2.4],[0,2.62,0,1.5],[-.22,2.05,0,1.8],[.22,2.05,0,1.8],[-.18,1.3,.18,1.3]]){let u=I(o*3.88,0,-8.36),p=I(c,l,0).add(u),m=I(h,f,0).add(u);n.add(Te(.045,.045,4),be(p,m),"#5ff0d8")}}let r=null;for(let o=0;o<=14;o++){let c=o/14,l=I(Ft(-3.6,3.6,c),2.95-Math.sin(c*Math.PI)*.95,-8.35);if(r&&t.add(Te(.17+Math.sin(c*Math.PI)*.1,.17+Math.sin(c*Math.PI)*.1,6),be(r,l),o&1?"#d8bd7c":"#a98848"),o%3===1&&o<14)for(let h=0;h<3;h++)t.add(new Pe(.26,.3,.04),Pt(l.x+(h&1?.13:0),l.y-.35-h*.27,l.z+.12,0,0,.1),"#fdf6e4");r=l}this.lamp=[[-6.4,-7.5,1.25],[6.4,-7.5,1.25],[-12.3,.4,1.05],[12.5,-.2,1.05]];for(let[o,c,l]of this.lamp){let h=Math.max(Jn(o,c),0)-.1,f=(p,m,_,g)=>t.add(p,Pt(o,h+m*l,c,0,.5,0,l),g,!0),u=(p,m,_)=>_.set(m.y>.5?"#a3a18a":m.x<0?"#7e807a":"#565e60").multiplyScalar(.85+he(p.x*5,p.y*5)*.3);f(new Xe(.42,.5,.25,6),.1,0,u),f(new Xe(.17,.22,.85,6),.6,0,u),f(new Xe(.42,.26,.2,6),1.1,0,u);for(let p=0;p<6;p++){let m=p/6*wt+.5;t.add(new Pe(.08,.5,.08),Pt(o+Math.sin(m)*.3*l,h+1.42*l,c+Math.cos(m)*.3*l,0,m,0,l),"#4b5254")}n.add(new Xe(.24,.24,.42,6),Pt(o,h+1.42*l,c,0,.5,0,l),"#ffb050"),f(new We(.66,.42,6),1.86,0,u),f(new ge(.12,6,4),2.1,0,u)}let a=new ce(t.build(),Pn({edge:.85}));a.castShadow=a.receiveShadow=!0,this.s.add(a),this.em=new ce(n.build(),Pn({edge:0,rim:0,glow:3,back:!0})),this.s.add(this.em)}plants(){let t=new _e,e=[],n=[],s=[],r=vn(8),a=(m,_,g)=>g.set(_.x<-.2?"#6d4a3a":_.y>.4?"#7d5a44":"#34232a"),o=(m,_,g,d,x=0)=>{let y=Jn(m,_)-.2,M=(T,S,v,b,R)=>{let C=T.clone().addScaledVector(S,v);if(t.add(Te(b,b*.66,6),be(T,C),a),R===0){d.push([C,g*(.95+r()*.45),46*g*g+12|0]);return}let L=R===3?3:2;for(let F=0;F<L;F++){let N=r()*wt+F*wt/L,k=S.clone().add(I(Math.cos(N)*.85,.12+r()*.3,Math.sin(N)*.7)).normalize();M(C,k,v*(.62+r()*.2),b*.64,R-1)}};M(I(m,y,_),I(x,1,.08).normalize(),1.55*g,.3*g,2),d.push([I(m+x*2*g,y+3.5*g,_),1.25*g,60*g*g|0])};o(-9.3,-9.2,1.25,n,.28),o(9,-10.2,1.15,n,-.1),o(12.6,-7.6,1.3,e,-.35),o(-14,-5.4,1.2,e,.2),o(-14.8,1.5,1.15,e,.3),o(15.3,2.2,1.15,e,-.3),o(-6.6,-12.6,.95,n,.1),o(6.4,-12.8,1,n,.1),o(-13.2,-11,1.2,e,.1),o(14.5,-11.5,1.2,n);for(let m=0;m<17;m++){let _=-19+m*2.4+r()*1.4,g=-11.9-r()*3,d=Jn(_,g),x=3+r()*1.6;if(!(Math.abs(_)<1.6)){t.add(Te(.18,.1,5),be(I(_,d-.2,g),I(_,d+x,g)),a);for(let y=0;y<4;y++)s.push([I(_,d+.9+y*x*.24,g),1.35-y*.28,38-y*7,.5])}}for(let m=0;m<16;m++){let _=r()*wt,g=Math.cos(_)*$n*1.12,d=Math.sin(_)*jn*1.13;d<0&&Math.abs(g)<5||d>6||s.push([I(g,Jn(g,d)+.2,d),.5+r()*.4,22,.7,.15])}let c=new ce(t.build(),Pn({edge:.6,back:!0}));c.castShadow=!0,this.s.add(c);for(let[m,_]of[[e,SA],[n,MA],[s,bA]]){let g=Tu(m,pc({glow:.12,back:!0}),_);g.castShadow=!0,g.receiveShadow=!0,this.s.add(g)}let l=new _e,h=vn(4);for(let m=0;m<7;m++){let _=h()*wt,g=.5+h()*.5,d=.22+h()*.2,x=new Me,y=Math.cos(_),M=Math.sin(_)*.5;x.setAttribute("position",new zt([-.045,0,0,.045,0,0,y*d,g,M*d],3)),x.setAttribute("normal",new zt([0,1,0,0,1,0,0,1,0],3)),l.add(x,null,new ft().setScalar(.7+h()*.5))}let f=(m,_,g,d,x)=>{let y=new Cs(m,pc({sway:.07}),_),M=new Float32Array(_*3),T=new ft,S=new Ut,v=0,b=0;for(;v<_&&b++<_*30;){let R=(r()-.5)*38,C=-11.5+r()*22.5;if(!g(R,C,Pi(R,C)))continue;let L=x*(.7+r()*.7);S.compose(I(R,Jn(R,C)-.03,C),new sn().setFromAxisAngle(I(0,1,0),r()-.5),I(L,L,L)),y.setMatrixAt(v,S),y.setColorAt(v,T.set(d[r()*d.length|0])),M.set([-.2,.9,.3],v*3),v++}y.count=v,y.geometry.setAttribute("aNrm",new ls(M,3)),y.receiveShadow=!0,y.frustumCulled=!1,this.s.add(y)};f(l.build(),1500,(m,_,g)=>g>1.02&&g<1.6&&!(_<0&&Math.abs(m)<5&&_>-9.6)&&he(m*.5,_*.5)>.3,["#59682c","#7f8034","#a8924a","#3e5230","#c9ac5c"],.9);let u=new _e;for(let m=0;m<4;m++){let _=(m-1.5)*.16;u.add(Te(.02,.015,3),be(I(_*.4,0,0),I(_*1.6,1.1,0)),"#8a7a44"),u.add(new We(.055,.46,4),Pt(_*2.2+.06,1.22-Math.abs(_)*.7,0,0,0,-_*2.2-.35),"#e9cfa2")}f(u.build(),120,(m,_,g)=>g>1.03&&g<1.35&&_<4&&!(_<0&&Math.abs(m)<5.4)&&he(m*.4+9,_*.4)>.5,["#ffffff","#f3d6b0"],1);let p=new _e;for(let m=0;m<3;m++){let _=(m-1)*.2,g=.55+m%2*.15;p.add(Te(.018,.018,3),be(I(_,0,0),I(_,g,0)),"#4d6a30");for(let d=0;d<7;d++){let x=d/7*wt;p.add(Te(.03,.008,3),be(I(_,g,0),I(_+Math.cos(x)*.17,g+.13,Math.sin(x)*.17)),"#ff3b2e")}}f(p.build(),170,(m,_,g)=>g>1.02&&g<1.35&&(_<4||Math.abs(m)>3)&&he(m*.45+30,_*.45)>.56,["#ffffff","#ffb0a0"],1.05)}falls(){let t=(e,n,s,r,a)=>{let o=new ce(new rn(n,a,1,1),new ze({uniforms:{...fe,uL:this.fallL=this.fallL||{value:new ft(1,1,1)}},clipping:!1,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Ci+`uniform vec3 uL;varying vec2 vUv;varying vec3 vW;void main(){ if(vW.y<0.)discard; float e=nz(vec2(vW.x*.9,vW.y*.05+uTime*.12)); float s=nz(vec2(vW.x*.55,vW.y*.09+uTime*.42)); float ed=abs(vUv.x-.5)*2.; if(ed+e*.45>1.12)discard;
        float k=s+.25*(1.-vUv.y)-.2*ed; vec3 c=k>.72?vec3(1.):k>.52?vec3(.66,.86,.88):k>.36?vec3(.36,.60,.66):vec3(.16,.36,.44); c=mix(c,vec3(1.),smoothstep(.22,.0,vUv.y+s*.12)); gl_FragColor=vec4(c*uL,0.);}`}));o.position.set(e,s+a/2,r),this.s.add(o)};t(-.2,3.6,-.1,-9.95,5.6),t(9.4,1.9,-.1,-9.7,5.2),this.fallP=[[-.2,-9.2,1.6],[9.4,-8.9,.8]]}float(){let t=this.fn=260,e=vn(31),n=new _e().add(new Vi(.13,5).rotateX(-Math.PI/2),null,"#ffffff").build(),s=this.fm=new Cs(n,Pn({edge:0,rim:0,glow:.15,back:!0}),t),r=new ft;this.fd=new Float32Array(t*5),this.fh=new Float32Array(t*2);for(let a=0;a<t;a++){let o,c;do o=(e()-.5)*26,c=(e()-.5)*17;while(Pi(o,c)>.97||Math.hypot(o,c)<5&&e()<.7);this.fd.set([o,c,0,0,e()*wt],a*5),this.fh.set([o,c],a*2),s.setColorAt(a,r.set(an[2+e()*4|0]))}s.receiveShadow=!0,s.frustumCulled=!1,this.s.add(s),this.gfx.noMirror.push(s),this.fT=new Ut}push(t,e,n,s){let r=this.fd;for(let a=0;a<r.length;a+=5){let o=r[a]-t,c=r[a+1]-e,l=Math.hypot(o,c)||.1;if(l<n){let h=s*.62*(.4+this.fh[(a/5*7|0)%this.fh.length]*.05+.5*(a%7)/6)*(1-l/n)/l;r[a+2]+=o*h,r[a+3]+=c*h}}}update(t,e){let n=this.fd,s=this.fT.elements;for(let a=0,o=0;a<n.length;a+=5,o++){let c=Math.exp(-2.6*t);n[a+2]=n[a+2]*c+(this.fh[o*2]-n[a])*.22*t,n[a+3]=n[a+3]*c+(this.fh[o*2+1]-n[a+1])*.22*t,n[a]+=(n[a+2]+.05)*t,n[a+1]+=(n[a+3]+.03)*t,n[a+4]+=(n[a+2]+n[a+3])*t;let l=Math.hypot(n[a]/$n,n[a+1]/jn);l>.97&&(n[a]*=.97/l,n[a+1]*=.97/l,Math.hypot(n[a+2],n[a+3])<.1&&(n[a]=-n[a]*.8,n[a+1]=-n[a+1]*.8));let h=Math.cos(n[a+4]),f=Math.sin(n[a+4]);s[0]=h,s[2]=-f,s[8]=f,s[10]=h,s[5]=1,s[12]=n[a],s[13]=.035,s[14]=n[a+1],this.fm.setMatrixAt(o,this.fT)}this.fm.instanceMatrix.needsUpdate=!0;for(let a of this.pl)a.life>0?(a.life-=t,a.intensity=a.p0*Math.max(0,a.life/a.l0)**1.5):a.intensity=0;let r=.85+.15*Math.sin(fe.uTime.value*9)*Math.sin(fe.uTime.value*5.3);for(let a of this.lan)a.intensity=(13+e*12)*r*fe.uBack.value}};var gc=34,xc=24;function wA(){let t=document.createElement("canvas");t.width=gc*44,t.height=xc*44;let e=t.getContext("2d"),n=vn(5);e.fillStyle="#4a4a3c",e.fillRect(0,0,t.width,t.height);for(let l=0;l<5e3;l++){e.fillStyle=["#3b3d33","#5a5644","#6b6148","#2f342d"][n()*4|0];let h=2+n()*7;e.fillRect(n()*t.width,n()*t.height,h,h*.7)}e.save(),e.translate(t.width/2,t.height/2);let s=(l,h)=>{e.beginPath(),l.forEach(([f,u],p)=>p?e.lineTo(f,u):e.moveTo(f,u)),e.closePath(),e.lineWidth=5,e.strokeStyle="#1b2322",e.stroke(),e.fillStyle=`hsl(${40+n()*30},${10+n()*10}%,${h}%)`,e.fill(),e.lineWidth=2,e.strokeStyle="rgba(235,225,190,.34)",e.beginPath(),e.moveTo(...l[0]),e.lineTo(...l[1]),e.stroke()};e.save(),e.rotate(.32);let r=74;for(let l=-12;l<12;l++)for(let h=-14;h<14;h++){let f=r*(h%3,1),u=(l&1)*r*.5,p=Math.hypot(h*r+u,l*r*1.1);if(n()<.1+p/3600)continue;let m=()=>(n()-.5)*9,_=h*f+u,g=l*r*.82;s([[_+3+m(),g+3+m()],[_+f-3+m(),g+3+m()],[_+f-3+m(),g+r*.82-3+m()],[_+3+m(),g+r*.82-3+m()]],34+n()*17)}e.restore();let a=(l,h,f,u)=>{for(let p=0;p<f;p++){let m=p/f*wt,_=(p+.97)/f*wt,g=(m+_)/2;n()<.06||s([[Math.cos(m)*h,Math.sin(m)*h],[Math.cos(g)*h*1.01,Math.sin(g)*h*1.01],[Math.cos(_)*h,Math.sin(_)*h],[Math.cos(_)*l,Math.sin(_)*l],[Math.cos(m)*l,Math.sin(m)*l]],u+n()*12)}};a(196,262,26,46),a(150,192,20,34),a(58,146,11,44),a(0,54,5,52),e.strokeStyle="#a03a26",e.lineCap="round";let o=(l,h,f,u,p)=>{if(u<9)return;let m=l+Math.cos(f)*u,_=h+Math.sin(f)*u;e.lineWidth=p,e.beginPath(),e.moveTo(l,h),e.lineTo(m,_),e.stroke(),o(m,_,f-.5,u*.68,p*.75),o(m,_,f+.42,u*.66,p*.75)};for(let l=0;l<6;l++)o(Math.cos(l/6*wt)*62,Math.sin(l/6*wt)*62,l/6*wt,40,6);e.restore();for(let l=0;l<260;l++)e.fillStyle=`rgba(${40+n()*40},${80+n()*40},40,.4)`,e.beginPath(),e.ellipse(n()*t.width,n()*t.height,6+n()*34,4+n()*16,n(),0,wt),e.fill();let c=new oa(t);return c.colorSpace=Sn,c.anisotropy=2,c}var _c=class{constructor(t){this.gfx=t;let e=t.r,n={type:Rn,depthBuffer:!1,minFilter:Be,magFilter:Be};this.a=new un(300,212,n),this.b=this.a.clone(),this.drops=[],this.acc=0,this.uD={value:Array.from({length:12},()=>new re)},this.sim=new ze({depthTest:!1,depthWrite:!1,blending:hi,uniforms:{tC:{value:null},uD:this.uD},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv; uniform sampler2D tC; uniform vec4 uD[12];
      void main(){ vec2 e=vec2(1./300.,1./212.); vec4 c=texture2D(tC,vUv);
        float n=texture2D(tC,vUv+vec2(e.x,0.)).r+texture2D(tC,vUv-vec2(e.x,0.)).r+texture2D(tC,vUv+vec2(0.,e.y)).r+texture2D(tC,vUv-vec2(0.,e.y)).r;
        float h=(n*.5-c.g)*.978; h=mix(h,c.r,.06);
        vec2 w=(vUv-.5)*vec2(${gc}.,${xc}.);
        for(int i=0;i<12;i++){ vec4 d=uD[i]; if(d.w!=0.){ float q=length(w-vec2(d.x,-d.y))/d.z; h+=d.w*exp(-q*q*2.)*(1.-q*q);} }
        gl_FragColor=vec4(clamp(h,-3.,3.),c.r,0.,1.); }`});let s=this.u={tR:{value:t.rtM.texture},uMV:t.mirVP,tH:{value:this.a.texture},tF:{value:wA()},uSkyA:{value:new ft},uSkyB:{value:new ft},uMoon:{value:new ft},uMoonP:{value:new re(-5.6,2.3,1.7,1)},uDeep:{value:new ft},uSpec:{value:new ft},...fe},r=new ya({color:16777215});r.onBeforeCompile=a=>{Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;`+Ci.replace("tDepth;","tDepth,tR,tH,tF;uniform mat4 uMV;uniform vec3 uSkyA,uSkyB,uMoon,uDeep,uSpec;uniform vec4 uMoonP;")+`
        vec2 simUv(vec2 w){return w*vec2(1.,-1.)/vec2(${gc}.,${xc}.)+.5;}`).replace("#include <map_fragment>",`
        vec2 su=simUv(vW.xz); vec2 e=vec2(1./300.,1./212.);
        float hx=texture2D(tH,su+vec2(e.x,0.)).r-texture2D(tH,su-vec2(e.x,0.)).r, hz=texture2D(tH,su-vec2(0.,e.y)).r-texture2D(tH,su+vec2(0.,e.y)).r;
        vec2 wv=vec2(nz(vW.xz*.11+uTime*.021),nz(vW.zx*.12-uTime*.019))-.5; wv+=(vec2(nz(vW.xz*.31-uTime*.03),nz(vW.zx*.29+uTime*.034))-.5)*.5;
        vec2 gr=vec2(hx,hz)*1.5+wv*.42;
        vec3 fl=texture2D(tF,su+gr*.012).rgb;
        float deep=smoothstep(.35,.7,nz(vW.xz*.035+.3));
        diffuseColor.rgb=mix(fl*vec3(.42,.86,.84),uDeep,.38+.36*deep);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(normal+(viewMatrix*vec4(-gr.x*1.1,0.,-gr.y*1.1,0.)).xyz);`).replace("#include <opaque_fragment>",`
        vec4 rp=uMV*vec4(vW,1.); vec2 ru=rp.xy*.5+.5; ru+=vec2(-gr.x,gr.y)*vec2(.032,.05);
        vec4 rf=texture2D(tR,clamp(ru,.002,.998));
        vec2 sw=vW.xz+gr*2.6;
        float cl=smoothstep(.42,.78,nz(sw*vec2(.028,.05)+uTime*.004)*.65+nz(sw*vec2(.07,.12))*.35);
        vec3 sky=mix(uSkyA,uSkyB,smoothstep(-10.5,-1.5,sw.y+sw.x*.12)); sky=mix(sky,mix(uSkyA*1.25,uSkyB*1.9+.03,smoothstep(-9.,2.,sw.y)),cl*.75);
        vec2 mw=vW.xz+vec2(hx,hz)*1.3+wv*.22; float md=length((mw-uMoonP.xy)*vec2(1.,1.12)); 
        float mo=smoothstep(uMoonP.z+.06,uMoonP.z,md)*uMoonP.w; sky=mix(sky,uMoon*(.72+.5*smoothstep(.3,.6,nz(mw*.09+.2)))*(1.+.35*smoothstep(uMoonP.z-.35,uMoonP.z,md)),mo);
        sky+=uMoon*.22*uMoonP.w*exp(-max(md-uMoonP.z,0.)*.55);
        float shd=smoothstep(.0,.25,dot(reflectedLight.directDiffuse,vec3(1.))/max(dot(diffuseColor.rgb,vec3(1.)),.02)); vec3 rc=mix(.42,1.,shd)*mix(sky,rf.rgb*1.15,step(.5,rf.a));
        float fr=clamp(.40+dot(gr,vec2(.12,-.5))+.02*(-vW.z),.18,.8);
        fr=mix(fr,.8,mo); outgoingLight=mix(outgoingLight,rc,fr);
        float gl=dot(normalize(vec3(-gr.x,.62,-gr.y)),normalize(vec3(-.42,.62,-.5)));
        outgoingLight+=uSpec*(smoothstep(.985,.995,gl)*.9+smoothstep(.93,.985,gl)*.1);
        float crest=length(vec2(hx,hz)); outgoingLight+=uSpec*.55*smoothstep(.16,.4,crest);
        #include <opaque_fragment>
        gl_FragColor.a=0.;`)},this.mesh=new ce(new rn(gc,xc).rotateX(-Math.PI/2),r),this.mesh.receiveShadow=!0,t.water=this.mesh,t.scene.add(this.mesh)}drop(t,e,n,s){this.drops.length<40&&this.drops.push([t,e,n,s])}step(t){for(this.acc=Math.min(this.acc+t,.05);this.acc>1/60;){this.acc-=1/60;for(let e=0;e<12;e++){let n=this.drops.shift();n?this.uD.value[e].set(...n):this.uD.value[e].set(0,0,1,0)}this.sim.uniforms.tC.value=this.a.texture,this.gfx.blit(this.sim,this.b),[this.a,this.b]=[this.b,this.a]}this.u.tH.value=this.a.texture}};var ui={idle:{sy:-.5,sp:-.75,hx:-.42,hy:1,hz:.22,tw:.25,ln:.06,cr:.1},run:{sy:2.5,sp:-.35,hx:-.45,hy:1.02,hz:-.28,tw:-.15,ln:.42,cr:.14}},EA=(i,t)=>{let e=i[0];for(let n of i){if(t<n[0]){let s=$t((t-e[0])/(n[0]-e[0])),r=n[2]==="in"?s*s:1-(1-s)**3,a={};for(let o in n[1])a[o]=Ft(e[1][o],n[1][o],r);return a}e=n}return e[1]},TA=[[0,{sy:-1.9,sp:.25,hx:-.62,hy:1.35,hz:-.15,tw:-.75,ln:.1,cr:.15}],[.045,{sy:-2.2,sp:.3,hx:-.65,hy:1.4,hz:-.2,tw:-.9,ln:.1,cr:.2}],[.12,{sy:1.5,sp:-.12,hx:.35,hy:1.15,hz:.62,tw:.8,ln:.4,cr:.32}],[.26,{sy:2.1,sp:-.3,hx:.5,hy:1.05,hz:.35,tw:.95,ln:.35,cr:.3}],[.42,ui.idle]],RA=[[0,{sy:2.1,sp:-.3,hx:.5,hy:1.05,hz:.35,tw:.95,ln:.3,cr:.3}],[.045,{sy:2.4,sp:-.35,hx:.5,hy:1,hz:.25,tw:1.05,ln:.3,cr:.35}],[.12,{sy:-1.5,sp:.3,hx:-.55,hy:1.4,hz:.5,tw:-.7,ln:.35,cr:.2}],[.26,{sy:-2.2,sp:.5,hx:-.65,hy:1.55,hz:.1,tw:-.9,ln:.2,cr:.15}],[.42,ui.idle]],CA=[[0,{sy:-.3,sp:1.6,hx:-.2,hy:1.7,hz:.1,tw:-.3,ln:-.1,cr:.1}],[.1,{sy:0,sp:2.5,hx:-.05,hy:2,hz:-.2,tw:-.2,ln:-.35,cr:0}],[.15,{sy:0,sp:-.45,hx:0,hy:.8,hz:.8,tw:.1,ln:.85,cr:.5},"in"],[.42,{sy:0,sp:-.5,hx:0,hy:.75,hz:.78,tw:.1,ln:.85,cr:.55}],[.62,ui.idle]],PA=[[0,ui.idle],[.12,{sy:-2.6,sp:-.2,hx:-.55,hy:.85,hz:-.35,tw:-1.1,ln:.5,cr:.5}],[.26,{sy:-2.8,sp:-.25,hx:-.55,hy:.82,hz:-.4,tw:-1.25,ln:.55,cr:.58}],[.33,{sy:1.2,sp:.7,hx:.4,hy:1.6,hz:.55,tw:.8,ln:.15,cr:.1}],[.62,{sy:1.4,sp:.8,hx:.45,hy:1.65,hz:.45,tw:.85,ln:.1,cr:.1}],[.8,ui.idle]],IA=[[0,ui.idle],[.14,{sy:0,sp:1.57,hx:-.05,hy:1.95,hz:.15,tw:0,ln:-.15,cr:0}],[.52,{sy:0,sp:1.62,hx:-.05,hy:2.05,hz:.12,tw:0,ln:-.22,cr:0}],[.6,{sy:0,sp:-.6,hx:0,hy:.75,hz:.7,tw:0,ln:.7,cr:.5},"in"],[1,{sy:0,sp:-.6,hx:0,hy:.75,hz:.68,tw:0,ln:.65,cr:.5}],[1.15,ui.idle]],DA=[[0,{sy:.4,sp:.1,hx:.1,hy:1.2,hz:.6,tw:.3,ln:.3,cr:.2}],[.05,{sy:-1.5,sp:1.25,hx:-.6,hy:1.75,hz:-.05,tw:-.85,ln:-.32,cr:.16}],[.16,{sy:-1.7,sp:1.1,hx:-.62,hy:1.6,hz:-.1,tw:-.75,ln:-.24,cr:.2}],[.3,ui.idle]],LA={a1:{sy:-2.6,sp:.75,hx:-.7,hy:1.5,hz:-.3,tw:-1.25,ln:-.12,cr:.2},a2:{sy:2.95,sp:-.42,hx:.52,hy:.95,hz:.1,tw:1.4,ln:.3,cr:.42},a3:{sy:-.6,sp:1.95,hx:-.25,hy:1.85,hz:-.05,tw:-.55,ln:-.2,cr:.12},q:{sy:-2.6,sp:-.2,hx:-.55,hy:.85,hz:-.35,tw:-1.15,ln:.5,cr:.52},roll:{sy:2.6,sp:-.5,hx:-.4,hy:.8,hz:-.1,tw:-.45,ln:.75,cr:.7}},NA=.85,UA={a1:TA,a2:RA,a3:CA,q:PA,e:IA,clank:DA},vc=class{constructor(t){this.g=new xn,this.in=new xn,this.g.add(this.in),this.g.scale.setScalar(1.45),t.scene.add(this.g);let e=this.mat=Pn({edge:3.1,side:ke,rim:1.3,glow:.72});this.mats=[e];let n=(S,v=e)=>{let b=new ce(S,v);return b.castShadow=b.receiveShadow=!0,this.in.add(b),b},s="#fff6e2",r="#c9b9a0",a="#3b3a5a",o="#282640",c="#e2a983",l="#8ffbe6",h=new _e;h.add(new ge(.155,8,7),Pt(0,.1,.01,0,0,0,1,1.15,1.05),c),h.add(new ge(.17,8,6),Pt(0,.16,-.05),"#2c2230"),h.add(new Pe(.3,.1,.2),Pt(0,.015,.1),l),h.add(new We(.41,.25,14,1),Pt(0,.32,0,.06),(S,v,b)=>b.set(v.y<0?"#191724":Math.sin(Math.atan2(S.x,S.z)*14)>.1?"#6a6da6":"#4c4f80")),h.add(new ge(.06,6,4),Pt(0,.43,0),"#f3e6c8"),h.add(Te(.05,.012,5),be(I(0,.12,-.16),I(-.1,-.38,-.42)),"#2c2230"),this.head=n(h.build()),h=new _e,h.add(new Xe(.235,.17,.52,9,2),Pt(0,.27,0,0,0,0,1,1,.72),(S,v,b)=>b.set(S.z>.06&&Math.abs(S.x)<.06+(S.y-.1)*.18?a:v.x>.3?r:s)),h.add(new Xe(.185,.19,.13,9),Pt(0,.04,0,0,0,0,1,1,.8),"#9c2b22"),h.add(new Pe(.09,.11,.06),Pt(.02,.04,.15),l),h.add(new ge(.13,7,5),Pt(-.24,.49,0),s),h.add(new ge(.13,7,5),Pt(.24,.49,0),r),this.torso=n(h.build());let f=S=>new Wi(S.map(([v,b])=>new lt(v,b)),8);this.uarm=[0,1].map(S=>n(new _e().add(f([[.09,0],[.115,.5],[.12,1]]),null,S?r:s).build())),this.farm=[0,1].map(S=>n(new _e().add(f([[.105,0],[.2,.62],[.215,.68],[.06,.68],[.05,.94],[.062,1.05],[0,1.1]]),null,(v,b,R)=>R.set(v.y>.69?a:v.y>.55?"#9c2b22":S?r:s)).build())),this.thigh=[0,1].map(()=>n(new _e().add(f([[.13,0],[.19,.5],[.2,1],[0,1.05]]),null,(S,v,b)=>b.set(v.x>.2?o:a)).build())),this.shin=[0,1].map(()=>n(new _e().add(f([[.2,-.04],[.17,.3],[.085,.42],[.07,.95],[0,1]]),null,(S,v,b)=>b.set(S.y>.4?"#d8cbb4":v.x>.2?o:a)).add(new Pe(.13,.12,.26),Pt(0,.97,.06),"#3a2a22").build())),h=new _e,h.add(new Pe(.045,.34,.06),Pt(0,-.02,0),"#8c2f22"),h.add(new Xe(.1,.1,.035,8),Pt(0,.17,0),l),this.sword=n(h.build());let u=new Me,p=1.42,m=.062,_=.1;u.setAttribute("position",new zt([-m,.18,0,m,.18,0,m+_*.4,p*.55,0,-m,.18,0,m+_*.4,p*.55,0,-m+_*.5,p*.6,0,-m+_*.5,p*.6,0,m+_*.4,p*.55,0,_*1.5,p,0],3)),u.computeVertexNormals();let g=new _e().add(u,Pt(0,0,0,0,Math.PI/2),"#eafcff").add(u,Pt(0,0,0),"#bfeaf2").build();this.blade=new ce(g,this.bm=Pn({edge:dc,side:ke,glow:1.1,rim:0})),this.blade.castShadow=!0,this.sword.add(this.blade),this.cloth=[this.strip(t,9,.16,.165,"#8ffbe6","#35b7ad",[-.07,1.7,-.13]),this.strip(t,7,.13,.15,"#c9fff2","#58d3c6",[.09,1.68,-.13]),this.strip(t,5,.2,.16,s,r,[-.13,1.1,-.14],.17),this.strip(t,5,.2,.16,r,"#a8977e",[.13,1.1,-.14],.17)];let d=.3,x=(S,v)=>new ze({depthFunc:or,depthWrite:!1,side:ke,uniforms:{uKeep:fe.uKeep,uC:{value:new ft(S)},uGrow:{value:v}},vertexShader:`uniform float uGrow;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalMatrix*normal;p.xy+=normalize(n.xy+1e-5)*uGrow;p.z+=${d.toFixed(2)};gl_Position=projectionMatrix*p;}`,fragmentShader:"uniform vec3 uC;uniform float uKeep;void main(){gl_FragColor=vec4(uC,uKeep<.5?4.:6.);}"}),y=x("#04222b",.085),M=x("#7ff5e0",0),T=[];this.in.traverse(S=>S.isMesh&&T.push(S));for(let S of this.cloth)S.m.renderOrder=3;for(let S of T)S.renderOrder=3,[y,M].forEach((v,b)=>{let R=new ce(S.geometry,v);R.renderOrder=2+b*.5,R.frustumCulled=!1,S.add(R),t.noMirror.push(R)});this.pos=I(0,0,4.4),this.yaw=Math.PI,this.vel=I(),this.ph=0,this.cur={...ui.idle},this.clip=null,this.ct=0,this.roll=-1,this.tw=0,this.down=0,this.next=null,this.w=0,this._s=[],this.tip=I(),this.hand=I()}strip(t,e,n,s,r,a,o,c=0){let l=new Me,h=[];for(let _=0;_<e-1;_++){let g=_*2;h.push(g,g+1,g+2,g+1,g+3,g+2)}l.setIndex(h),l.setAttribute("position",new hn(new Float32Array(e*6),3)),l.setAttribute("normal",new hn(new Float32Array(e*6),3));let f=new ft(r),u=new ft(a),p=[];for(let _=0;_<e;_++){let g=_%2?f:f.clone().lerp(u,.6);for(let d=0;d<2;d++)p.push(g.r,g.g,g.b)}l.setAttribute("color",new zt(p,3));let m=new ce(l,this.mat);return m.frustumCulled=!1,m.castShadow=!0,t.scene.add(m),{m,n:e,len:n,w:s,grow:c,at:I(...o),p:Array.from({length:e},()=>I()),o:Array.from({length:e},()=>I()),init:!1}}play(t){this.clip=t,this.ct=0,this.w=0}update(t,e,n,s=t){let r=this.g,a=this.in;r.position.copy(this.pos),r.rotation.y=this.yaw;let o=Math.hypot(this.vel.x,this.vel.z);this.ph+=t*(o*1.55);let c=n?ui.run:ui.idle,l=this.cur;if(this.clip){this.ct+=t;let R=UA[this.clip];c=EA(R,this.ct),this.ct>R[R.length-1][0]&&(this.clip=null)}let h=LA[this.next],f=h&&!t?s:t;this.w=h?pe(this.w,t?1:Math.max(this.w,NA),30,f):0;let u=this.clip||h?60:14;for(let R in l)l[R]=pe(l[R],h?Ft(c[R],h[R],this.w):c[R],u,f);let p=n&&!this.clip?1:0;this.tw=pe(this.tw,p,12,t);let m=-l.cr*.55+Math.abs(Math.sin(this.ph))*.09*this.tw+(this.tw<.5?Math.sin(e*2.4)*.012:0);a.position.set(0,0,0),a.rotation.set(0,0,0);let _=0;if(this.roll>=0){let R=this.roll,C=vp(R)*wt*.97;_=Math.sin(Math.min(1,R*1.25)*Math.PI),a.rotation.x=C;let L=.62;a.position.set(0,L-Math.cos(C)*L+_*.06,-Math.sin(C)*L)}if(this.down>0){let R=this.down;a.rotation.x=-R*1.45,a.position.y=R*.16}let g=I(0,.93+m-_*.3,-l.ln*.12),d=I(0,Math.cos(l.ln),Math.sin(l.ln)),x=g.clone().addScaledVector(d,.52-_*.16);this.torso.position.copy(g),this.torso.rotation.set(l.ln+_*.7,0,0),this.torso.rotateY(l.tw),this.head.position.copy(x).addScaledVector(d,.06),this.head.position.z+=.03+_*.12,this.head.rotation.set(l.ln*.35+_*1.1,l.tw*.15,0);for(let R=0;R<2;R++){let C=R?1:-1,L=this.ph+(R?Math.PI:0),F=I(C*.11,0,0).add(g),N=(1-this.tw)*(.1+l.cr*.32),k=I(C*(.12+N*.6),.1+Math.max(0,Math.sin(L))*.34*this.tw,Math.cos(L)*-.46*this.tw+C*-N*1.1);_&&k.lerp(I(C*.12,.5,.35),_*.9);let X=Ji(F,k,.47,.45,I(C*.12,0,1),I());tn(this.thigh[R],F,X),tn(this.shin[R],X,k)}let y=Math.cos(l.tw),M=Math.sin(l.tw),T=R=>I(R*.25*y,0,-R*.25*M).add(x),S=I(l.hx,l.hy+m,l.hz+l.ln*.25),v=this.clip?S.clone().add(I(.14,-.06,.02)):I(.34,.98+m,.1+Math.cos(this.ph)*.34*this.tw+l.ln*.2);(this.clip==="a1"||this.clip==="a2")&&v.set(.42,1.1+m,-.2-l.tw*.1),_&&(S.lerp(I(-.2,.8,.4),_),v.lerp(I(.2,.8,.4),_));for(let[R,C,L]of[[0,-1,S],[1,1,v]]){let F=T(C),N=Ji(F,L,.33,.36,I(C*.8,-.8,-.5),I());tn(this.uarm[R],F,N),tn(this.farm[R],N,L)}let b=I(Math.sin(l.sy)*Math.cos(l.sp),Math.sin(l.sp),Math.cos(l.sy)*Math.cos(l.sp));this.sword.position.copy(S),this.sword.quaternion.setFromUnitVectors(I(0,1,0),b),r.updateMatrixWorld(!0),this.tip.set(.1,1.4,0).applyMatrix4(this.sword.matrixWorld),this.hand.setFromMatrixPosition(this.sword.matrixWorld);for(let R of this.cloth){let C=R.at.clone().add(I(0,m,l.ln*(R.at.y-.9)*.8)).multiplyScalar(.6896551724137931).applyMatrix4(a.matrixWorld),L=I(-Math.sin(this.yaw),0,-Math.cos(this.yaw));R.init||(R.p.forEach((Z,W)=>{Z.copy(C).addScaledVector(L,W*R.len*.5),Z.y-=W*R.len*.6,R.o[W].copy(Z)}),R.init=!0);let F=Math.min(t,.033);R.p[0].copy(C);for(let Z=1;Z<R.n;Z++){let W=R.p[Z],j=R.o[Z],ut=(W.x-j.x)*.9,xt=(W.y-j.y)*.9,Wt=(W.z-j.z)*.9;j.copy(W);let tt=he(e*1.6+Z*.25,R.w*40)-.35;W.x+=ut+(tt*5.5+L.x*1.4)*F*F*6,W.y+=xt-(R.grow?7.5:4.6)*F*F+Math.sin(e*7-Z*.9)*.0035,W.z+=Wt+L.z*2.4*F*F*5,W.y<.05&&(W.y=.05)}for(let Z=0;Z<3;Z++)for(let W=1;W<R.n;W++){let j=R.p[W-1],ut=R.p[W],xt=ut.x-j.x,Wt=ut.y-j.y,tt=ut.z-j.z,vt=Math.hypot(xt,Wt,tt)||1e-4,Et=R.len/vt;ut.set(j.x+xt*Et,j.y+Wt*Et,j.z+tt*Et)}let N=R.m.geometry.attributes,k=N.position.array,X=N.normal.array,$=Math.cos(this.yaw),q=-Math.sin(this.yaw);for(let Z=0;Z<R.n;Z++){let W=R.p[Z],j=R.w*(R.grow?.8+Z*R.grow:1-Z*.035)*.5,ut=Math.sin(e*5-Z*.8)*.5,xt=Z*6;k[xt]=W.x-$*j,k[xt+1]=W.y-j*ut-(R.grow?0:j),k[xt+2]=W.z-q*j,k[xt+3]=W.x+$*j,k[xt+4]=W.y+j*ut+(R.grow?0:j),k[xt+5]=W.z+q*j;for(let Wt=0;Wt<6;Wt+=3)X[xt+Wt]=L.x*.7,X[xt+Wt+1]=.7,X[xt+Wt+2]=L.z*.7}N.position.needsUpdate=N.normal.needsUpdate=!0}}};var Ru=.96,Ac=class{constructor(t){let e=this.g=new xn;e.scale.setScalar(Ru),t.scene.add(e),this.gfx=t;let n=this.mat=Pn({edge:1.1,rim:1.5,glow:.16,lit:!0});this.mats=[n];let s=(d,x=e,y=n)=>{let M=new ce(d,y);return M.castShadow=M.receiveShadow=!0,M.frustumCulled=!1,x.add(M),M},r=vn(12),a=(d,x,y)=>{let M=he(d.x*2.4+5,d.y*2+d.z*1.7);y.set(M>.66?"#a8693f":M>.42?"#7d4632":"#54302f"),x.y>.55&&y.lerp(new ft(M>.5?"#7f8a3e":"#4f6434"),.85)};this.body=new xn,e.add(this.body);let o=new _e,c=d=>1.12*Cn(-1.25,-.7,d)*(1-.22*Math.exp(-((d+.25)**2)*5))*(1+.2*Math.exp(-((d-.5)**2)*6)),l=d=>{let x=d.z,y=Math.sqrt(Math.max(0,1-x*x)),M=1.12+.16*Math.exp(-((x-.45)**2)*7)-.16*Math.exp(-((x+.25)**2)*8),T=(he(d.x*3+7,d.y*3+d.z*4)-.5)*.14;d.x*=M*.88*(1+T),d.y*=M*(1.02+T),d.y+=.42*Math.exp(-((x-.42)**2)*9)*(d.y>0?1:.1),d.z*=2.25,d.y+=3.25};o.add(new ge(1,18,14),l,a);for(let d=0;d<150;d++){let x=(r()*2-1)*.93,y=r()*wt,M=I(Math.cos(y)*Math.sqrt(1-x*x),Math.sin(y)*Math.sqrt(1-x*x),x);l(M);let T=M.y<3.2,S=T?.5+r()*.7:.3+r()*.35,v=I(M.x*.35,T?-1:-.2,-.55-r()*.4).normalize();o.add(new We(.13+r()*.1,S,4).translate(0,S*.4,0),be(M.clone().addScaledVector(v,-.12),M.clone().add(v)).multiply(Pt(0,0,0,0,r()*3,0)),(b,R,C)=>{a(b,I(0,T?0:R.y,0),C),r()<.3&&C.multiplyScalar(1.3)},!0)}for(let d=0;d<9;d++){let x=-1.4+r()*2.6,y=(r()-.5)*1.1;o.add(Te(.05,.05,5),be(I(y,4.15,x),I(y*1.05,4.55+r()*.15,x)),"#e9d6b0"),o.add(new ge(.17+r()*.1,7,4,0,wt,0,1.6),Pt(y*1.05,4.5+r()*.12,x),"#d8542c")}o.add(new Xi(.92,.17,7,18),Pt(0,3.95,1.72,-.72,0,0,.92,1.08,1),(d,x,y)=>y.set(Math.sin(Math.atan2(d.x,d.y-3.9)*12+d.z*9)>0?"#e5c98a":"#a9803f"));for(let d of[-1,-.35,.35,1])for(let x=0;x<4;x++)o.add(new Pe(.26,.28,.05),Pt(d*.72+(x&1?.13:-.02),3.35-Math.abs(d)*-.35-x*.25,2.38-Math.abs(d)*.3,0,d*.5,.08),"#fff7e6");for(let d=0;d<9;d++)o.add(new We(.16,1.2,4).translate(0,.5,0),be(I((r()-.5)*.3,3.6,-2.1),I((r()-.5)*.9,2.7+r()*.5,-2.75-r()*.3)),d%3?"#7d4632":"#f0e0ba",!0);s(o.build(),this.body),o=new _e,o.add(Te(.82,.4,9),Pt(0,-.03,0,0,0,0,1,1.05,1),a);for(let d=0;d<64;d++){let x=r()*wt,y=.1+r()*.85,M=Ft(.8,.42,y),T=Math.cos(x)*M,S=Math.sin(x)*M;o.add(new We(.12+r()*.08,.5+r()*.25,4).translate(0,.2,0),be(I(T*.85,y,S*.85),I(T*1.35,y-.32,S*1.35)),(v,b,R)=>R.set(r()<.5?"#cbb892":S>.1?"#e6d8b6":"#8a6f56"),!0)}this.neck=s(o.build()),this.head=new xn,e.add(this.head);let h=(d,x,y)=>y.set(x.y>.3?"#fff3d6":x.x<-.2?"#e2d0ab":"#b79f80").multiplyScalar(.92+he(d.x*6,d.z*5)*.16);o=new _e,o.add(new ge(.5,10,8),Pt(0,.1,.05,0,0,0,.95,.9,1.05),h),o.add(new Pe(.62,.5,1.25,4,3,5),d=>{let x=(d.z+.625)/1.25,y=Ft(1,.56,x)+.12*Math.exp(-((x-.92)**2)*40);d.x*=y,d.y=d.y*Ft(1,.66,x)-x*.16,d.z+=.78;let M=1-Math.abs(d.x)*Math.abs(d.y)*.9;d.x*=M,d.y*=M,d.y-=.02},h),o.add(new Pe(.36,.12,.95),Pt(0,-.37,.72,.1),"#8d7a62");for(let d=0;d<5;d++)for(let x of[-1,1])o.add(new Pe(.04,.13,.08),Pt(x*(.2-d*.012),-.3-d*.016,.5+d*.16),"#fffbe8");for(let d of[-1,1])o.add(new ge(.17,7,6),Pt(d*.34,.1,.42,0,0,0,.7,1,1.25),"#1b0d10"),o.add(new ge(.07,5,4),Pt(d*.12,-.13,1.4),"#2a1518"),o.add(new We(.16,.62,5).translate(0,.3,0),be(I(d*.42,.3,-.15),I(d*.98,.34,-.42)),"#5a3630"),o.add(new Pe(.07,.03,.75),Pt(d*.13,.2,.95,.2,d*-.12,0),"#b3281e"),o.add(new Pe(.05,.3,.04),Pt(d*.37,-.12,.5,0,0,d*.15),"#b3281e");o.add(new Vi(.12,8),Pt(0,.47,.42,-.75),"#b3281e");let f=this.tips=[],u=vn(44),p=(d,x,y)=>y.set(x.x<-.2?"#f0dcb0":x.y>.4?"#fff0cc":"#8c6a55"),m=(d,x,y,M,T,S)=>{let v=d,b=3;for(let R=0;R<b;R++){let C=x.clone().add(I(-S*.1*R,.3,0)).normalize(),L=v.clone().addScaledVector(C,y/b);o.add(Te(M*(1-R*.12),M*(1-(R+1)*.12),6),be(v,L),p),v=L,x=C,T>0&&R<2&&m(v,I(S*(R?.15:.95)+(u()-.5)*.3,.65+u()*.3,(R?.8:-.55)+(u()-.5)*.5).normalize(),y*(.62+u()*.12),M*.62,T-1,S)}T>0?m(v,I(S*.55,.9,-.1).normalize(),y*.55,M*.55,T-1,S):f.push(v)};for(let d of[-1,1])m(I(d*.24,.42,-.12),I(d*1.15,.5,-.12).normalize(),2.15,.21,2,d);s(o.build(),this.head),this.eye=s(new _e().add(new ge(.085,6,5),Pt(-.4,.12,.5),"#ffb52e").add(new ge(.085,6,5),Pt(.4,.12,.5),"#ffb52e").build(),this.head,Pn({edge:dc,rim:0,glow:5})),this.eye.castShadow=!1,this.lm=pc({glow:.3,edge:.8,sway:.05,lit:!0}),this.mats.push(this.lm);for(let d of this.mats)d.userData.u.uLitH.value=9;this.rise=0,this.leaf=Tu(f.map(d=>[d,.46,11,.85,.12]),this.lm,an),this.leaf.castShadow=!0,this.leafN=this.leaf.count,this.head.add(this.leaf);let _=d=>new Wi(d.map(([x,y])=>new lt(x,y)),7),g=(d,x,y)=>y.set(d.y>.72?"#33202a":x.x<-.2?"#8a5238":"#5c342f");this.up=[0,1,2,3].map(d=>s(new _e().add(_([[.3,-.05],[d>1?.5:.42,.2],[.26,.7],[.17,1]]),null,a).build())),this.lo=[0,1,2,3].map(()=>{let d=new _e().add(_([[.17,0],[.2,.08],[.1,.3],[.09,.8],[.13,.88]]),null,g).add(_([[.14,.84],[.23,1.02],[0,1.02]]),null,"#d9c7a0");for(let x=0;x<6;x++){let y=x/6*wt;d.add(new We(.07,.3,4).translate(0,.15,0),be(I(Math.cos(y)*.08,.74,Math.sin(y)*.08),I(Math.cos(y)*.22,.9,Math.sin(y)*.22)),"#cbb892",!0)}return s(d.build())}),this.hip=[I(-.62,3,1.35),I(.62,3,1.35),I(-.6,3.05,-1.5),I(.6,3.05,-1.5)],this.foot=this.hip.map(()=>({p:I(),a:I(),b:I(),t:1})),this.head.scale.setScalar(1.22),this.pos=I(0,0,-2.6),this.yaw=0,this.pitch=0,this.pv=0,this.pT=0,this.y=0,this.hy=0,this.hyT=0,this.nod=0,this.nodT=0,this.kick=0,this.kv=0,this.roll=0,this.lift=0,this.look=0,this.drop=0,this.fast=0,this.headW=I(),this.onStep=null,this.feetReset()}home(t,e){let n=this.hip[t],s=Math.sin(this.yaw),r=Math.cos(this.yaw),a=n.x*1.12*Ru,o=(n.z+(t>1?-.15:.1))*Ru;return e.set(this.pos.x+a*r+o*s,0,this.pos.z-a*s+o*r)}feetReset(){this.foot.forEach((t,e)=>{this.home(e,t.p),t.t=1})}update(t,e,n){let s=this.g;s.position.copy(this.pos),s.position.y=this.rise,this.rise<0&&this.foot.forEach((_,g)=>{this.home(g,_.p),_.p.y=this.rise,_.t=1}),s.rotation.set(0,this.yaw,0),this.pv+=((this.pT-this.pitch)*160-this.pv*17)*t,this.pitch+=this.pv*t,this.kv+=(-this.kick*260-this.kv*15)*t,this.kick+=this.kv*t,this.hy=pe(this.hy,this.hyT,9,t),this.nod=pe(this.nod,this.nodT,11,t),this.y=pe(this.y,this.drop,7,t);let r=Math.sin(e*1.7)*.045,a=this.body;a.rotation.set(-this.pitch+this.kick*.4,0,this.kick*.55+this.roll);let o=I(0,2.9,-1.4);a.position.copy(o).sub(o.clone().applyEuler(a.rotation)),a.position.y+=r+this.y+Math.abs(this.kick)*-.12,a.updateMatrix();let c=I(0,3.85,1.55).applyMatrix4(a.matrix),l=I(Math.sin(this.look)*1.1,2+this.hy,1.55-Math.max(0,this.hy)*.5-Math.abs(this.look)*.2).applyEuler(new wn(-this.pitch*.6,0,this.kick*.9)).add(c);l.y+=r*1.4,tn(this.neck,c,l),this.head.position.copy(l).add(I(0,.1,.12)),this.head.rotation.set(.32+this.nod-this.kick*.5,this.look,this.kick*.9+Math.sin(e*.9)*.03);let h=Math.hypot(n.x,n.z),f=this.fast?.13:.26,u=this.fast?1.1:.55,p=I(),m=I();for(let _=0;_<4;_++){let g=this.foot[_],d=this.foot[_^3];this.home(_,p),p.x+=n.x*f*.9,p.z+=n.z*f*.9,g.t>=1&&p.distanceTo(g.p)>u&&this.foot[_^1].t>=.55&&this.foot[_^2].t>=.55&&(g.a.copy(g.p),g.t=0),g.t<1&&(g.b.copy(p),g.t=Math.min(1,g.t+t/f),g.p.lerpVectors(g.a,g.b,Cn(0,1,g.t)),g.p.y=Math.sin(g.t*Math.PI)*(this.fast?.8:.5),g.t>=1&&(g.p.y=0,this.onStep?.(g.p,this.fast)));let x=this.hip[_].clone().applyMatrix4(a.matrix);m.copy(g.p),s.worldToLocal(m),_===0&&(s.updateMatrixWorld(),m.copy(g.p),s.worldToLocal(m)),_<2&&this.lift>0&&m.lerp(I(this.hip[_].x*1.1,1.7,1.2+(_?.5:.1)).applyMatrix4(a.matrix),this.lift);let y=Ji(x,m,1.55,1.7,I(0,.1,_<2?.9:-1),I());tn(this.up[_],x,y),tn(this.lo[_],y,m)}s.updateMatrixWorld(!0),this.headW.setFromMatrixPosition(this.head.matrixWorld)}tipW(t,e){return e.copy(this.tips[t%this.tips.length]).applyMatrix4(this.head.matrixWorld)}leaves(t){this.leaf.count=Math.round(this.leafN*t)}};var Cu=1300,Qi=14,FA=[[.4,.36,.32],[.27,.23,.2],[.52,.48,.43]],BA={},OA=i=>BA[i]??=(()=>{let t=new ft(i);return[t.r,t.g,t.b]})(),qt={chunk:0,spark:1,flame:2,puff:3,drop:4,leaf:5,drift:6},yc=class{constructor(t){this.gfx=t,this.s=t.fx,this.n=0,this.P=new Float32Array(Cu*12);let e=this.buf=new Ta(new Float32Array(Cu*Qi),Qi);e.setUsage(lu);let n=this.geo=new Ea;n.setAttribute("position",new zt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("iP",new os(e,3,0)),n.setAttribute("iV",new os(e,3,3)),n.setAttribute("iA",new os(e,4,6)),n.setAttribute("iC",new os(e,3,10));let s=new ze({uniforms:fe,side:ke,vertexShader:`attribute vec3 iP,iV,iC;attribute vec4 iA;varying vec2 vU;varying vec4 vA;varying vec3 vC;
      void main(){ vU=position.xy;vA=iA;vC=iC; vec4 c=viewMatrix*vec4(iP,1.); vec2 o=position.xy*iA.x; int t=int(iA.z+.5);
        if(t==1){ vec2 d=(viewMatrix*vec4(iV,0.)).xy; float l=length(d); d=l>.01?d/l:vec2(0.,1.); o=d*position.y*(iA.x*.6+l*.045)+vec2(-d.y,d.x)*position.x*max(iA.x*.34,.035); }
        else if(t==0||t>=5){ float a=iA.w*6.28+iA.y*(iA.w-.5)*22.; float s=sin(a),k=cos(a); o=mat2(k,s,-s,k)*o; if(t>=5)o.x*=.35+.65*abs(cos(iA.y*13.+iA.w*9.)); }
        c.xy+=o; c.z+=t==2?.35:.1; gl_Position=projectionMatrix*c; }`,fragmentShader:Ci+`varying vec2 vU;varying vec4 vA;varying vec3 vC;
      void main(){ depthCut(0.); int t=int(vA.z+.5); float L=vA.y; vec3 c=vC; float d=length(vU);
        if(t==0){ c*=vU.y>.1?1.25:.62; }
        else if(t==1){ if(abs(vU.x)>1.-abs(vU.y)*.9) discard; c*=mix(3.2,1.1,L); }
        else if(t==2){ vec2 q=vU*vec2(1.25,.9)+vec2(0.,.25); float n=nz(vU*.16+vec2(vA.w*7.,-uTime*.55+vA.w)); float v=1.05-length(q)+(n-.5)*1.7-L*1.05; if(v<0.) discard;
          float h=v*1.3+(1.-L)*.55; c=h>1.35?mix(vC,vec3(1.,.95,.7),.7)*1.5:h>1.?mix(vC,vec3(1.,.8,.35),.45)*1.25:h>.58?vC*1.02:h>.3?vC*vec3(.5,.3,.4):vC*vec3(.14,.06,.1); }
        else if(t==3){ float n=nz(vU*.2+vA.w*9.); float v=1.-d+(n-.5)*.9-L*.75; if(v<.0) discard; if(bayer(gl_FragCoord.xy)>1.5-L*1.3) discard; c*=vU.y+(n-.5)>.15?1.15:.72; }
        else if(t==4){ if(d>1.) discard; c*=d<.6?1.7:1.; }
        else { float a=atan(vU.y,vU.x); if(d>.42+.55*abs(cos(a*2.5))) discard; c*=vU.x>0.?1.2:.75; if(t==6)c*=uBack; }
        gl_FragColor=vec4(c,1.); }`});this.pm=new ce(n,s),this.pm.frustumCulled=!1,this.pm.renderOrder=5,this.s.add(this.pm),this.decals=[],this.tells=[],this.walls=[],this.arcs=[],this.bolts=[],this.blades=[],this.spikes=[];let r=(p,m,_,g,d)=>{for(let x=0;x<m;x++){let y=new ce(_,g());y.visible=!1,y.frustumCulled=!1,y.renderOrder=d,y.t=1e9,y.life=1,this.s.add(y),p.push(y)}},a=new rn(2,2).rotateX(-Math.PI/2),o="varying vec2 vU;varying vec3 vW;void main(){vU=uv*2.-1.;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",c=(p,m,_={})=>()=>new ze({uniforms:{...fe,...Object.fromEntries(Object.entries(m).map(([g,d])=>[g,{value:d.clone?d.clone():d}]))},vertexShader:_.vs||o,fragmentShader:Ci+p,transparent:!0,depthWrite:!1,side:ke,..._.m});r(this.decals,26,a,c(`varying vec2 vU;varying vec3 vW;uniform float uK,uT,uS;uniform vec3 uC;
      float cr(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 g=vec2(x,y); vec2 r=g+vec2(nz((i+g)*.173+uS),nz((i+g).yx*.217+uS*1.7))*1.3-f; float d=dot(r,r); if(d<a){b=a;a=d;}else if(d<b)b=d; } return sqrt(b)-sqrt(a); }
      void main(){ depthCut(.0005); float d=length(vU); vec3 c; float a=0.; float hot=exp(-uT*2.6);
        if(uK<.5){ if(d>1.)discard; float so=step(.1,uK); vec3 dk=mix(vec3(.02,.03,.05),vec3(.09,.06,.02),so); float e=cr(vU*4.6+uS); float w=(1.-d)*.24*(1.-uT*.12); float k=step(e,w)*step(d,.96-nz(vU+uS)*.35); a=k*clamp(4.2-uT,0.,1.); c=mix(dk,uC*3.,hot); a=max(a,(1.-smoothstep(.0,.75,d))*.55*clamp(1.-uT*.3,0.,1.)); if(k<.5)c=mix(vec3(.02,.02,.04),dk*.6,so); }
        else if(uK<1.5){ float w=(1.-vU.x*vU.x)*(.16+.05*nz(vU*.3+uS)); float y=abs(vU.y+(nz(vec2(vU.x*.4,uS))-.5)*.35); if(y>w)discard; a=clamp(3.-uT*1.1,0.,1.); c=mix(vec3(.02,.03,.05),uC*3.5,hot*(y<w*.5?1.:.45)); }
        else if(uK<2.5){ if(d>1.)discard; float an=atan(vU.y,vU.x)+uT*.9; float r1=step(abs(d-.95),.022)+step(abs(d-.80),.012)+step(abs(d-.42),.014);
          float tk=step(abs(d-.875),.05)*step(.5,fract(an*24./6.2832))*step(.35,nz(vec2(floor(an*24./6.2832)*.13,uS)));
          float q=0.; for(int i=0;i<3;i++){ float b=an*-1.7+float(i)*1.0472; vec2 n=vec2(cos(b),sin(b)); q+=step(abs(abs(dot(vU,n))-.4),.012)*step(d,.8); }
          float g=clamp(uT*7.,0.,1.); a=clamp(r1+tk+q,0.,1.)*step(d,g)*.95+ (1.-d)*.0+.16*step(d,g); c=uC*(a>.5?2.4:.9); a*=clamp((uS-uT)*6.,0.,1.); }
        else if(uK>3.5){ if(d>1.)discard; float g=clamp(uT/uS,0.,1.); a=step(d,.4+.6*g)*(.3+.35*g)*(1.-floor(d*4.)*.22); c=uC*(1.+.8*g); } // \uBE5B\uB098\uB294 \uC801\uC758 \uBC1C\uBC11\uC5D0 \uACE0\uC774\uB294 \uBE5B
        else { float R=1.-exp(-uT*4.5); float w=.10*(1.-R)+.012; float k=step(abs(d-R),w*(.6+nz(vU*.5+uS)))+step(abs(d-R*.72),w*.4); if(k<.5)discard; a=clamp(1.15-uT*2.6,0.,1.); c=uC*1.6; }
        if(a<=bayer(gl_FragCoord.xy)*.35+.02) discard; gl_FragColor=vec4(c,min(a,1.)); }`,{uK:0,uT:0,uS:0,uC:new ft}),1),r(this.tells,12,a,c(bp+`varying vec2 vU;varying vec3 vW;uniform float uK,uP,uA,uR0,uL,uV,uB,uTop;uniform vec3 uC;
      void main(){ groundCut(.0006); float d=length(vU),e,f,s; float px=.05;
        if(uK<.5){ float x=(vU.y*.5+.5); e=min(min((1.-abs(vU.x))*uA,x*uL),(1.-x)*uL); f=step(x,uP); s=step(.86,fract(x*uL*.55-uTime*2.2+abs(vU.x)*.55)); }
        else if(uK<1.5){ if(d>1.)discard; e=(1.-d)*uA; f=step(d,uP); s=step(.9,fract(d*uA*.7-uTime*1.6)); }
        else { if(d>1.||d<uR0)discard; e=min((1.-d)*uA,(d-uR0)*uA); f=step((d-uR0)/(1.-uR0),uP); s=step(.88,fract(-d*uA*.55+uTime*1.8)); }
        float ed=step(e,.13); float bl=.5+.5*sin(uTime*26.); vec3 c=mix(vec3(.75,.03,.03),vec3(1.5,.28,.05),f); float a=mix(.2,.4,f); a*=.75+.25*step(.5,bayer(gl_FragCoord.xy)); c=mix(c,vec3(1.7,.55,.28),s*.8); a=max(a,s*.5);
        c=mix(c,vec3(2.6,1.1,.5),ed); a=max(a,ed); c=mix(c,vec3(3.,2.2,1.4),step(.86,uP)*bl*.7);
        if(uV>.5){ // \uBCA8 \uC218 \uC5C6\uB294 \uAC83: \uBCF4\uB78F\uBE5B. \uB450 \uACB9 \uAE08, \uC5C7\uAC08\uB9B0 \uBE57\uAE08. \uD130\uC9C4 \uB4A4(uB 1\uC5D0\uC11C 0)\uC5D0\uB294 \uAC70\uD488\uC774 \uB053\uC73C\uBA70 \uADF8 \uBAA8\uC591 \uADF8\uB300\uB85C \uB0A8\uB294\uB2E4
          vec2 w=vW.xz; float h=step(.62,fract((w.x+w.y)*.62)), k=step(.62,fract((w.x-w.y)*.62)), n=nz(w*.11+vec2(0.,-uTime*.35)), live=step(.001,uB);
          c=mix(vec3(.13,.02,.30),vec3(.46,.08,.95),f); a=mix(.42,.62,f); float hx=max(h*k,step(abs(d-(uR0+(1.-uR0)*uP)),.05/uA*2.)*(1.-live)); c=mix(c,vec3(.95,.42,1.9),hx*.8); a=max(a,hx*.75);
          if(live>.5){ c=mix(vec3(.34,.05,.78),vec3(1.05,.5,2.1),step(.52,n)); c=mix(c,vec3(1.9,1.35,2.6),step(.68,n)); a=.8; }
          float e2=step(abs(e-.34),.055); c=mix(c,vec3(1.5,.75,2.6),max(ed,e2)); a=max(a,max(ed,e2)); }
        if(uTop>.5){ if(ed+s<.5)discard; a=1.; if(ed<.5)c=vec3(2.4,.95,.3); } // \uAE38\uC758 \uD14C\uB450\uB9AC\uC640 \uD654\uC0B4\uD45C\uB9CC \uBCF4\uB78F\uBE5B \uC704\uC5D0 \uD55C \uBC88 \uB354
        gl_FragColor=vec4(c,a); }`,{uK:0,uP:0,uA:1,uR0:0,uL:1,uV:0,uB:0,uTop:0,uC:new ft},{m:{blending:pl,blendSrc:Ca,blendDst:yr,blendSrcAlpha:Ra,blendDstAlpha:yr}}),2);for(let p of this.tells){p.geometry=new rn(2,2,40,40).rotateX(-Math.PI/2);let m=p.material.clone();m.uniforms={...p.material.uniforms,uTop:{value:1}};let _=p.top=new ce(p.geometry,m);_.frustumCulled=!1,_.renderOrder=2.5,p.add(_)}let l=new rn(1,1,90,7).translate(.5,.5,0);r(this.walls,9,l,c(`varying vec2 vU;varying float vH;uniform float uT,uS,uM,uW;uniform vec3 uA,uB,uCc;
      void main(){ depthCut(0.); float n=nz(vec2(vU.x*uW*.055+uS,vU.y*.30-uT*.55)); float m=nz(vec2(vU.x*uW*.14+uS*2.,vU.y*.12-uT*.9)); float top=1.-vU.y+(n-.5)*.85+(m-.5)*.4-uT*uT*1.25; if(top<.05)discard;
        float k=(1.-vU.y)*.35+m*.75; vec3 c=top<.2?uCc*1.5:k>.74?uCc*1.15:k>.54?uB:k>.36?uA:uA*.45; if(top<.35&&m>.56)c=uCc*1.6; gl_FragColor=vec4(c,1.); }`,{uT:0,uS:0,uM:0,uW:1,uH:1,uR:1,uLean:0,uGo:1,uA:new ft,uB:new ft,uCc:new ft},{m:{transparent:!1,depthWrite:!0},vs:`uniform sampler2D tNoise;float nz(vec2 p){return texture2D(tNoise,p).r;}varying vec2 vU;varying float vH;uniform float uT,uS,uM,uW,uH,uR,uLean,uGo; void main(){ vU=uv; float n=nz(vec2(uv.x*uW*.05+uS,.3)); 
        float env,h; vec3 p; if(uM>.5){ float a=uv.x*6.28319; h=uH*(.55+.9*n)*uv.y; float r=uR+h*uLean+sin(uv.y*3.)*.2; p=vec3(cos(a)*r,h,sin(a)*r); }
        else { float x=uv.x*uW; float g=clamp((uGo-x)*.5,0.,1.); h=uH*(.45+1.1*n)*uv.y*g*(1.-uv.x*.25); p=vec3(uLean*(.25+h*.55+uT*1.5)*g,h,x); } gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`}),3),r(this.arcs,5,new rn(1,1,40,3),c(`varying vec2 vU;uniform float uT,uS,uHv;uniform vec3 uC;
      void main(){ depthCut(.002); float u=vU.x*.5+.5,v=vU.y*.5+.5; float hd=clamp(uT/.075,0.,1.); float tl=clamp((uT-.05)/.17,0.,1.); if(u>hd||u<tl*1.02)discard;
        float n=nz(vec2(u*.35+uS,v*.5)); float w=sin(min(1.,(u-tl)/max(hd-tl,.05))*3.1416*.62+.25); float e=v-(1.-w)-tl*.5+(n-.5)*.34; if(e<0.)discard;
        vec3 c=v>.9||e>.74?vec3(1.5,1.6,1.6):e>.42?uC*1.35:e>.18?uC*.8:uC*.35; gl_FragColor=vec4(c,1.); }`,{uT:0,uS:0,uHv:0,uR0:1,uR1:2,uA0:0,uA1:1,uC:new ft},{m:{transparent:!1,depthWrite:!0},vs:"varying vec2 vU;uniform float uR0,uR1,uA0,uA1;void main(){vU=uv*2.-1.;float a=mix(uA0,uA1,uv.x),r=mix(uR0,uR1,uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(sin(a)*r,0.,cos(a)*r,1.);}"}),6);for(let p=0;p<12;p++){let _=new Me;_.setAttribute("position",new hn(new Float32Array(96),3));let g=[],d=[];for(let y=0;y<16;y++)g.push(-1,1),y<15&&d.push(y*2,y*2+1,y*2+2,y*2+1,y*2+3,y*2+2);_.setAttribute("w",new zt(g,1)),_.setIndex(d);let x=new ce(_,new ze({side:ke,uniforms:{...fe,uC:{value:new ft},uK:{value:1}},vertexShader:"attribute float w;varying float vw;void main(){vw=w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Ci+"varying float vw;uniform vec3 uC;uniform float uK;void main(){depthCut(.0);float a=abs(vw);if(a>uK)discard;gl_FragColor=vec4(a<.45*uK?vec3(4.):uC*2.2,1.);}"}));x.visible=!1,x.frustumCulled=!1,x.renderOrder=7,x.t=9,x.life=.1,x.nn=16,this.s.add(x),this.bolts.push(x)}let h=new mr;[[0,0],[.34,.9],[.27,4.6],[.95,4.75],[.95,5.05],[.16,5.05],[.13,6.3],[0,6.5]].forEach(([p,m],_)=>_?h.lineTo(p,m):h.moveTo(p,m)),[[-.13,6.3],[-.16,5.05],[-.95,5.05],[-.95,4.75],[-.27,4.6],[-.34,.9]].forEach(([p,m])=>h.lineTo(p,m));let f=new ze({side:ke,uniforms:{...fe,uK:{value:0}},vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Ci+"varying vec3 vP;uniform float uK;void main(){depthCut(0.);float n=nz(vP.xy*.13+uTime*.2);if(n<uK*1.3-.2)discard;float e=abs(vP.x);vec3 c=e<.1?vec3(4.):e<.22?vec3(1.1,2.6,3.2):vec3(.25,1.1,2.);gl_FragColor=vec4(c,1.);}"});this.sword=new ce(new va(h),f),this.sword.visible=!1,this.sword.scale.set(1.5,1.35,1.5),this.sword.renderOrder=4,this.sword.frustumCulled=!1,this.sword.t=9,this.s.add(this.sword);let u=(()=>{let p=[],m=(g,d,x)=>{let y=new Xe(.01,x,1,5,1).translate(0,.5,0).toNonIndexed(),M=d.clone().sub(g),T=M.length();y.applyMatrix4(new Ut().compose(g,new sn().setFromUnitVectors(I(0,1,0),M.normalize()),I(1,T,1))),p.push(...y.attributes.position.array)};m(I(0,-.4,0),I(.25,3.5,0),.34),m(I(.1,.9,0),I(-.95,2.5,.2),.2),m(I(.15,1.4,0),I(1.15,2.7,-.1),.18);for(let g=0;g<6;g++){let d=g/6*wt;m(I(Math.cos(d)*.3,-.3,Math.sin(d)*.3),I(Math.cos(d)*1.2,.9+g%3*.45,Math.sin(d)*1.2),.2)}let _=new Me;return _.setAttribute("position",new zt(p,3)),_.computeVertexNormals(),_})();r(this.spikes,9,u,c("varying vec3 vN,vP;uniform float uK;void main(){depthCut(0.);if(nz(vP.xy*.4)<uK)discard;float l=dot(normalize(vN),normalize(vec3(-.6,.7,.3)));vec3 c=l>.45?vec3(1.5,.42,.13):l>-.1?vec3(.62,.10,.07):vec3(.17,.05,.03);c=mix(c,vec3(2.6,1.5,.6),smoothstep(2.1,3.4,vP.y));c+=vec3(1.4,.5,.1)*uPh*step(.62,nz(vP.xy*.3+uTime*.1));gl_FragColor=vec4(c,1.);}",{uK:0},{m:{transparent:!1,depthWrite:!0},vs:"varying vec3 vN,vP;void main(){vN=normalize(mat3(modelMatrix)*normal);vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"}),3)}p(t,e,n,s,r,a,o,c,l,h,f=0,u=0,p=0){if(this.n>=Cu)return;let m=this.n++,_=m*12,g=this.P,d=m*Qi,x=this.buf.array,y=OA(h);g[_]=e,g[_+1]=n,g[_+2]=s,g[_+3]=r,g[_+4]=a,g[_+5]=o,g[_+6]=0,g[_+7]=c,g[_+8]=f,g[_+9]=u,g[_+10]=l,g[_+11]=p,x[d+8]=t,x[d+9]=Math.random(),x[d+10]=y[0],x[d+11]=y[1],x[d+12]=y[2],x[d+6]=l,x[d+7]=0,x[d]=e,x[d+1]=n,x[d+2]=s}burst(t,e,n,s,r,a,o,c,l=0,h=0,f=0,u=null,p=1){for(let m=0;m<e;m++){let _=Q(wt),g=Math.sqrt(Math.random()),d=s*Q(.35,1),x=Math.cos(_)*g*d*p,y=Math.sin(_)*g*d*p;u&&(x+=u.x*d,y+=u.z*d),this.p(t,n.x+x*.03,n.y+Q(-.1,.2),n.z+y*.03,x,r*Q(.2,1),y,a*Q(.55,1),o*Q(.6,1.2),c[Q(c.length)|0],l,h,f)}}get(t){let e=t[0];for(let n of t)if(n.visible)n.t/n.life>e.t/e.life&&(e=n);else return n;return e}decal(t,e,n,s,r,a,o=Q(wt),c=s){let l=this.get(this.decals),h=l.material.uniforms;return l.visible=!0,l.t=0,l.life=a,l.position.set(e,.035+Q(.012),n),l.rotation.set(0,o,0),l.scale.set(s,1,c),h.uK.value=t,h.uS.value=t===2||t===4?a:Q(9),h.uC.value.set(r),h.uT.value=0,l}tell(t,e,n,s,r={}){let a=this.get(this.tells),o=a.material.uniforms;return a.visible=!0,a.top.visible=t===0,a.t=0,a.life=s,a.position.set(e,.06,n),a.rotation.set(0,0,0),o.uK.value=t,o.uP.value=0,a.zone=r.zone||null,o.uV.value=r.zone?1:0,o.uB.value=0,t===0?(a.rotation.y=r.yaw+Math.PI,a.scale.set(r.w,1,r.len/2),a.position.x+=Math.sin(r.yaw)*r.len/2,a.position.z+=Math.cos(r.yaw)*r.len/2,o.uA.value=r.w,o.uL.value=r.len):(a.scale.set(r.r,1,r.r),o.uA.value=r.r,o.uR0.value=(r.r0||0)/r.r),this.drape(a),a}drape(t){let e=t.geometry.attributes.position,{x:n,z:s}=t.position,r=t.scale.x,a=t.scale.z,o=Math.cos(t.rotation.y),c=Math.sin(t.rotation.y);for(let l=0;l<e.count;l++){let h=e.getX(l)*r,f=e.getZ(l)*a;e.setY(l,Math.max(0,Jn(n+h*o+f*c,s-h*c+f*o)-.03))}e.needsUpdate=!0}ash(t,e,n){let s=this.P,r=this.buf.array;for(let a=0;a<this.n;a++){let o=a*12,c=a*Qi+10;Math.hypot(s[o]-t,s[o+2]-e)>n+3||Math.min(r[c],r[c+2])<=r[c+1]*1.25||r.set(FA[a%3],c)}}wall(t,e,n,s){let r=this.get(this.walls),a=r.material.uniforms;return r.visible=!0,r.t=0,r.life=s.life,r.position.set(e,0,n),r.rotation.set(0,s.yaw||0,0),r.o=s,a.uM.value=t?1:0,a.uW.value=s.w,a.uH.value=s.h,a.uLean.value=s.lean||0,a.uR.value=s.r0||0,a.uGo.value=0,a.uT.value=0,a.uS.value=Q(9),a.uA.value.set(s.pal[0]),a.uB.value.set(s.pal[1]),a.uCc.value.set(s.pal[2]),r}arc(t,e,n){let s=this.get(this.arcs),r=s.material.uniforms;return s.visible=!0,s.t=0,s.life=n.life||.22,s.position.copy(t),s.rotation.set(0,0,0),s.rotation.order="YXZ",s.rotation.set(n.rx||0,e,n.rz||0),r.uA0.value=n.a0,r.uA1.value=n.a1,r.uR0.value=n.r0,r.uR1.value=n.r1,r.uC.value.set(n.c),r.uS.value=Q(9),r.uT.value=0,s.vel=n.vel||null,s}bolt(t,e,n,s,r=.14,a=.5){let o=this.get(this.bolts),c=o.geometry.attributes.position,l=o.nn,h=e.clone().sub(t),f=I(),u=h.dot(Ri),p=h.dot(Un),m=Math.hypot(u,p)||1,_=-p/m,g=u/m,d=0;for(let x=0;x<l;x++){let y=x/(l-1);d=x===0||x===l-1?0:d*.45+Q(-a,a),f.copy(t).addScaledVector(h,y).addScaledVector(Ri,_*d).addScaledVector(Un,g*d);let M=n*(1-y*.45)*Q(.6,1.2);for(let T=0;T<2;T++){let S=(T?1:-1)*M;c.setXYZ(x*2+T,f.x+Ri.x*_*S,f.y+Un.y*g*S,f.z+Un.z*g*S)}}c.needsUpdate=!0,o.visible=!0,o.t=0,o.life=r,o.material.uniforms.uC.value.set(s)}spike(t,e){let n=this.get(this.spikes);n.visible=!0,n.t=0,n.life=.95,n.position.set(t,0,e),n.rotation.y=Q(-.5,.5),n.material.uniforms.uK.value=0,n.scale.set(1,.01,1)}clear(){for(let t of[this.decals,this.tells,this.walls,this.arcs,this.bolts,this.spikes])for(let e of t)e.visible=!1;this.n=0,this.sword.visible=!1}update(t){let e=fe.uKeep.value>.5;for(let a of this.tells)for(let o of[a.material,a.top.material])o.depthTest=!e,o.blendSrcAlpha=e?ml:Ra;let n=this.P,s=this.buf.array;for(let a=0;a<this.n;a++){let o=a*12,c=a*Qi;if(n[o+6]+=t,n[o+6]>=n[o+7]||n[o+1]<-.3){let u=--this.n;u!==a&&(n.copyWithin(o,u*12,u*12+12),s.copyWithin(c,u*Qi,u*Qi+Qi),a--);continue}let l=Math.exp(-n[o+9]*t);n[o+3]*=l,n[o+4]=n[o+4]*l-n[o+8]*t,n[o+5]*=l,n[o]+=n[o+3]*t,n[o+1]+=n[o+4]*t,n[o+2]+=n[o+5]*t;let h=s[c+8];n[o+1]<.06&&n[o+4]<0&&(h===0&&n[o+4]<-3?(n[o+4]*=-.35,n[o+3]*=.5,n[o+5]*=.5):h>=5?(n[o+1]=.06,n[o+4]=0,n[o+3]*=.9,n[o+5]*=.9):h===4&&(n[o+6]=n[o+7])),s[c]=n[o],s[c+1]=n[o+1],s[c+2]=n[o+2],s[c+3]=n[o+3],s[c+4]=n[o+4],s[c+5]=n[o+5];let f=n[o+6]/n[o+7];s[c+7]=f,s[c+6]=(n[o+10]+n[o+11]*f)*(h===0||h===4?1-f*.5:1)}this.geo.instanceCount=this.n,this.buf.clearUpdateRanges(),this.buf.addUpdateRange(0,this.n*Qi),this.buf.needsUpdate=!0;for(let a of this.decals)a.visible&&(a.t+=t,a.material.uniforms.uT.value=a.t,a.t>a.life&&(a.visible=!1));for(let a of this.tells)if(a.visible){let o=a.zone;if(o){a.t=o.t,a.material.uniforms.uP.value=o.fill,a.material.uniforms.uB.value=o.burst?Math.max(.01,1-(o.t-o.warn)/o.stay):0,o.out&&(a.visible=!1);continue}a.t+=t,a.material.uniforms.uP.value=Math.min(1,a.t/a.life),a.t>a.life+.03&&(a.visible=!1)}for(let a of this.walls)if(a.visible){a.t+=t;let o=a.t/a.life,c=a.material.uniforms;if(o>1){a.visible=!1;continue}c.uT.value=o,c.uGo.value=o*a.o.w*(a.o.fast||3.2),a.o.r1&&(c.uR.value=Ft(a.o.r0,a.o.r1,1-(1-o)**(a.o.ease||2))),c.uH.value=a.o.h*Math.min(1,o*9)*(1-o*.35)}for(let a of this.arcs)a.visible&&(a.t+=t,a.vel&&a.position.addScaledVector(a.vel,t),a.material.uniforms.uT.value=a.t*.22/a.life,a.t>a.life&&(a.visible=!1));for(let a of this.bolts)a.visible&&(a.t+=t,a.material.uniforms.uK.value=1-a.t/a.life*.8,a.t>a.life&&(a.visible=!1));for(let a of this.spikes)if(a.visible){a.t+=t;let o=a.t;a.scale.y=o<.07?o/.07*1.15:o<.13?1.15-(o-.07)*2.5:1,a.material.uniforms.uK.value=$t((o-.42)/.5)*.95,o>.95&&(a.visible=!1)}let r=this.sword;r.visible&&(r.t+=t,r.position.y=r.t<.08?Ft(15,-.5,(r.t/.08)**1.4):-.5,r.material.uniforms.uK.value=$t((r.t-.3)/.42),r.t>.74&&(r.visible=!1))}};/*! 글자 그림은 아래 글꼴에서 떴다. SIL Open Font License 1.1 (https://openfontlicense.org), 전문은 fonts/OFL-*.txt
Song Myung: Copyright 2018 The SongMyung Project Authors. Cinzel: Copyright 2020 The Cinzel Project Authors (https://github.com/NDISCOVER/Cinzel). Bebas Neue: Copyright (c) 2010 by Dharma Type. */var Mc={boss:[70,19,"ADAAAAABwABwAHAH4AADwADwAMA44AAHAAHA4wHBgAeYAcb/jAYHA3Bh/xiOMBwYAcGBHGA4wDjgBgYAcYDDAD4AOBgBhgcNgAHg4GAOGBg///+DYYAwYODDgAAZxgHBgwMAAcBjmAYGGAwH/wMOYDAYwDAAGBgZgYBmAMD/8AAGDAGgAwHAAAAYQAYADAcHAABgABgAMA/+AAGAAGAAgAAAAAAAAAA="],bossEn:[116,7,"AGIfjEIQjAZMAB4Pg8IzBiBgxDEMwDaBgbDMMDMwYgYMQzDsA2gYGwzDA7eGIGDEO4/AOwPB4Mw4P1hiBgxB2NwBsCwfDMMDd4YgYMRNjMARA8GwzDAzjDwGB4SYxAEQRhmPg8MQ"],win:[283,37,"AAAAAAAAAAAAAABwAAA4AAAA4AAABwAAAAAAAAAAAAAAAAAf//AA/+D//4AAA//+AAf////8AAA//4AAA///+AAD//8Af/x/+AAH4Af/gAAD///4AP////+AAD///gAAD///4AAP/4AD/Af/AADwAH/gAAH/gH+AHwH/AfAAH/Af8AAA/4f+AAD/4AA+AH/gAB4AB/wAAH/AA/ADgD/gDgAP+AD/gAAf8D/gAA/+AAeAD/4AB4AA/4AAP+AAHgBgB/wAwAP+AA/4AAP+A/4AAP/AAeAA/8AA8AAf8AAP/AADwAwA/4AIAP+AAP+AAH/AP8AAD/wAPAAf+AAcAAP+AAP/AAA4AQAf8AEAP/AAH/gAD/gH/AAB/4APAAH/gAeAAH/AAH/AAAMAIAP+ACAH/AAB/wAB/wD/gAAf+APAAD/wAPAAD/gAH/gAAGAAAH/AAAH/gAA/8AA/4B/wAAH/AHgAA/8APAAB/wAD/gAADAAAD/gAAD/gAAP+AAf8A/4AAD/wHgAAf+AHgAA/4AD/wAAAgAAB/wAAD/wAAH/gAP+Af8AAA/4DgAAP/AHgAAf8AB/4AAAAAAA/4AAB/4AAD/wAH/AP+AAAf+DwAAD/wDwAAP+AA/4AAAAAAAf8AAA/4AAA/4AD/gH/AAAH/DwAAB/4BwAAH/AA/8AAAAAAAP+AAA/8AAAf+AB/wH/AAAB/xwAAAf+B4AAD/gAf+AAAAAAAH/AAAf+AAAP/AA/4D/gAAA/54AAAP/A4AAB/wAP/AAAAAAAD/gAAP/AAAH/gAf8D/gAAAP+4AAAD/g8AAA/4AH/gAAAAAAB/wAAH/gAAD/wAP+D/gAAAD/8AAAB/4cAAAf8AD/wAAAAAAA/4AAD/wAAB/4AH/P/gAAAB/8AAAAf8eAAAP+AB/4AAAAAAAf8AAB/4AAA/8AD/j/AAAAAf8AAAAP/PAAAH/AA/8AAAAAAAP+AAA/8AAAf+AB/w/gAAAAP+AAAAD/nAAAD/gAf+AAAAAAAH/AAAf+AAAP/AA/4f4AAAAH/AAAAB//gAAB/wAP/AAABAAAD/gAAP/AAAH/gAf8P+AAAAD/gAAAAf/gAAA/4AD/wAAAgAAB/wAAD/gAAD/gAP+D/gAAAB/wAAAAP/wAAAf8AB/4AAAQAAA/4AAB/4AAD/wAH/B/4AAAA/4AAAAD/wAAAP+AA/8AAAMAAAf8AAA/8AAB/4AD/g/+AAAAf8AAAAB/4AAAH/AAP+AAAOAAAP+AAAP+AAA/4AB/wP/AAAAP+AAAAAf4AAAD/gAH/gAAHAAAH/AAAH/gAA/8AA/4H/wAAAH/AAAAAP8AAAB/wAB/wAADgAAD/gAAB/wAAf8AAf8B/4AAAD/gAAAAH8AAAA/4AA/8AADwAAB/wAAA/4AAf+AAP+A/+AAAB/wAAAAB+AAAAf8AAP+AAD4AAA/4AAAP+AAP+AAH/AP/gAAA/4AAAAA/AAAAP+AAD/gAB4AAAf8AAAD/gAP+AAD/gH/wAAAf8AAAAAPAAAAH/AAAf4AD4AAAP+AAAA/4AP+AAB/wB/8AAAP+AAAAAHgAAAH/gAAH/AD4AAAH/gAAAH/Af8AAA/4Af/AAAP/gAAAABgAAAH/4AAA///wAAAH/wAAAA///4AAA/+AD/wAAH/4AAAAAwAAAP//gAAD//gAAAf//AAAAD//gAAB//wAf/AAf//AAAAAIAAAAAAAAAAB4AAAAAAAAAAAABwAAAAAAAAAAAAAAAAAA=="],lose:[313,36,"AAAAAAAAAAAAwAAAAAYAAAAAYAAACAAABwAAABwAAAADAAAAAAAAf///gAAA////4Af///8Af///8AAADAAAA/////4D////gA////AAB////AAAD///8AB///+AB///+AAABwAAAf////8AP///wAD///+AAf8B/4AAA/4A+AAf8AfAAf8AfAAAA4AAAPgP+A+AD/gD4AA/4D/wAP+AP+AAAf8AHAAP+ADgAP+ADgAAA+AAAHAH/AHAB/wAcAAf8Af8AH/AB/wAAP+ABgAH/AAwAH/AAwAAAfAAADAD/gBgA/4AGAAP+AD/gD/gAf8AAH/AAwAD/gAIAD/gAYAAAfwAABgB/wAQAf8ADAAH/AA/4B/wAP/AAD/gAIAB/wAEAB/wAEAAAP4AAAgA/4AIAP+AAgAD/gAf+A/4AD/gAB/wAEAA/4ACAA/4ACAAAH+AAAQAf8AEAH/AAQAB/wAH/Af8AB/4AA/4ACAAf8ABAAf8ABAAAH/AAAAAP+AAAD/gAIAA/4AD/wP+AAf8AAf8AAAAP+AAAAP+AAAAAD/wAAAAH/AAAB/wAAAAf8AA/4H/AAP/AAP+AAAAH/AAAAH/AAAAAD/4AAAAD/gAAA/4AAAAP+AAf+D/gAH/gAH/ACAAD/gBAAD/gBAAAB/8AAAAB/wAAAf8AIAAH/AAP/B/wAD/wAD/gBAAB/wAgAB/wAgAAB//AAAAA/4AAAP+AEAAD/gAH/g/4AA/8AB/wAgAA/4AQAA/4AQAAA7/gAAAAf8AAAH/ACAAB/wAB/4f8AAf+AA/4AwAAf8AYAAf8AYAAA8/4AAAAP+AAAD/gDAAA/4AA/8P+AAP/AAf8A4AAP+AcAAP+AcAAAef8AAAAH/AAAB/wDgAAf8AAf+H/AAH/gAP+A8AAH/AeAAH/AeAAAOP/AAAAD/gAAA/4DwAAP+AAP/D/gAD/wAH//+AAD///AAD///AAAPD/gAAAB/wAAAf//4AAH/AAH/h/wAB/4AD///AAB///gAB///gAAHB/4AAAA/4AAAP//8AAD/gAD/w/4AA/8AB/wHgAA/4DwAA/4DwAAHgf8AAAAf8AAAH/AeAAB/wAB/4f8AAf+AA/4AwAAf8AYAAf8AYAADgP/AAAAP+AAAD/gDAAA/4AA/8P+AAP/AAf8AYAAP+AMAAP+AMAADwH/gAAAH/AAAB/wBgAAf8AAf+H/AAP/AAP+AEAAH/ACAAH/ACAAB4B/4AAAD/gAAA/4AQAAP+AAf+D/gAH/gAH/ACAAD/gBAAD/gBAAA4A/8AAAB/wAAAf8AIAAH/AAP/B/wAD/wAD/gABAB/wAAAB/wAAgA///+AAAA/4AAAP+AAEAD/gAH/g/4AB/wAB/wAAgA/4AAAA/4AAQAf///gAAAf8AAAH/AACAB/wAD/gf8AB/4AA/4AAwAf8AAAAf8AAYAeAD/wAAAP+AAAD/gADAA/4AD/wP+AA/4AAf8AAQAP+AAAAP+AAIAPAA/8AAAH/AAAB/wABAAf8AB/wH/AA/8AAP+AAYAH/AAAAH/AAMAPAAf+AAAD/gAAA/4ABgAP+AB/4D/gAf8AAH/AAcAD/gAAAD/gAOAHgAP/gAAB/wAAAf8ABwAH/AA/4B/wAf8AAD/gAeAB/wAAAB/wAPADgAD/wAAA/4AAAP+AB4AD/gA/4A/4A/4AAB/wAfAA/4AAAA/4APgDwAB/8AAAf8AAAH/AB8AB/wB/wA/8B/4AAB/4B/gA/8AAAA/8A/wD4AA/+AAAP/AAAH/gH+AB/4D/wA////wAAB////gA//AAAA////wD8AAf/gAAP/gAAH///+AB////gB///+AAAD////wB//4AAB////4P/gA//+AA//+AAP////AD///8AAA="],winKo:[112,17,"AAAAAAABwAA4AAAAAA4AOAD8AADgABwAAAABxwOcA44AAOADnAB/+Hjn/5gDBwP84P+cABgAGGMjGAMHAGDgIxwAGAAf4wMYAwcAYOADHAAYOBh/BxgBjgDg4AccAB/4GGMGGAD44MDgBhwAGAAYYw4fv//g4OAOHAAYPB/CDBgcAAGY4AwcAA/8GAYYGAADAZzgGBwAAYAD/zAYB/8DDOAwHAABgAEGYBgABwYO4GAcAAGHAAbAGAf/BATgwBwBD/8H/gAYAwAAAOAAHADwAAOAABgDB4AAwAAYAAAAA4cAGAP/gABAAAgAAAAD/w=="],loseKo:[155,18,"AAAAAAABwAA4AAAAAA4AAAcAAYAHAB+AABwAA4AAAAA44ABgcAHcDnAOOAADgA5wAf/h45wABw4AG//MAYOB/nB/zgAMAAwxgADgw/syMYAwcAYOAjHAAYAB/jAAGBgHZgYwBg4AwcAGOAAwcDD+AAcDAOzBxgBjgDg4AccAB/4GGMAA8GCdmDDAB8cGBwAw4ADAAMMYADOMGzMOH7//4ODgDhwAGDwfwgAMOQNn4YMDgAAzHAGDgAH/gwDAAwNgbMxgYAAMBnOAYHAABgAP/AAH/g2ZmAwD/4GGcBgOAADAAIMAAEGAPzYBgABwYO4GAcAAGHAAYAAAMP5ngDAP/ggJwYA4Ah/+D/wAB/4ODMAGAMAAADgABwA8AADgAABwAAGYAMAYPAAGAADAAAAAHDgADhwAEwAYA/+AAEAACAAAAAP/AAH/gABAAAAAAAAAAAAAAAAAAAAAAAAACA=="],time:[26,7,"/MQjzDGIwwxmMMMdzjDDswwybMMMkzw="],hurt:[31,7,"zGJ4f5jE2DMxibBn4xPAzMYnwZmMTYMzDxmGAA=="],hurtKo:[23,14,"AYAAAYAQEwCf9j+0zAfpmAzbMDe0YMNrxgZ9g//DABgGADAMAGAQAIA="],noHit:[41,7,"jD4GYx/mMYMxgzsYwZjBn4xg/GDNxjBmMGZjGDMYMxD4GYwY"],noHitKo:[40,14,"AAABwAYAAADAMz/gDMfzGGH8wH8YYJzAYxhA2MDPH+DYwYMYPNjDAv/8W8AGYwB+wf8DAeDABgMAAMAGAwAAwAYDAACAAg=="],bossHp:[49,7,"8Ph4eBmPbMYgIAzG9mMYGAZjfjGPDwPx7ZjBwcGYxsxkZGDMY8Ph4eBmMA=="],retry:[55,10,"/gf3/h/Hh84OKOQ5xwucHAHAc4c3ODkDgOcHTmB+BwHMDx2A5A4DsA47gcgcB3Acc4OAOA5wOOeHGHAc8HHHj+DgOPDg"],retryKo:[38,13,"AMAAADgFh/wAZ9YMAP2GWDAAxhlgwAZ4xYMMHmMeD/DNjlgGBBZtYBgDCR2AZwwIFn/8MYBYAAD/AGAAAAA="],winS:[123,16,"/wfP8A/w//8B/gH/wH+D58BgfA+HmHhg8PAPPgPgMPgIDwPAMg8EPA8B48A+DA+DAeDwAkHgjwDwPHwDwYHwQDweAEA8AeAeB4+AfGAeGAeHgAAHgHgB4PHgB4gD4gDw8AAA8A8APB48APsAPMAeHgAAHgHgB4PPAA/AB9gDw8AAA8A8APB7wAD4AH4AeHgAAHgHgB4PPAAeAA/ADw8AEA8A8APB54ADwADwAeDwAgHgDwDwPHgAeAAeADweAMA8AeAeB4+ADwABgAeB4BgHgB4HgPHwAeAAMAD4Hg4B8AHh4B4fAD4AAgB/gH8Af4AP8Afg8B/g"],loseS:[128,15,"/+Af/j/8//ACAH/+f/j/4Dw4B4YPDDwwAwBjxh4YPDg8HAeCDwQ8EAMAQ8IeCDwcPB4Hgg8EPBAHgEPCHgg8HjwOB4APADwAB4ADwB4APA48DweEDwg8IA/AA8AeEDwPPA8HjA8YPGAPwAPAHjA8DzwPB/wP+D/gCeADwB/wPA88DweMDxg8YBngA8AeMDwPPA8HhA8IPCAR8APAHhA8DzwPB4APADwAP/ADwB4APA88HgeBDwA8CCD4A8AeBDwePBwHgQ8APAhgeAPAHgQ8HDw4B4cPADw4YHgDwB4cPDj/4B//P4D/+eD+B+B//P/g"],loseKoS:[117,14,"AcAAAAwAMAAAADgADAA4BwHwAHABwAADnMAYMATBGDnAGYBGAf8MZgBhgDf8wYYfDH8wBgA/MAMMf7DmDDAYYDmAMAEfgBhgbYYwM4GDAYwB/gjMAcMDbDHg8w4YDGAMOH5gGZhb4wz//FjAwwB/w+IBhsLbGGMDBmYGGABgF/gB/hTZgwf4Y7BgwAMAAcAAcD7YGADCCYYGABjj/AD/HjcAwYAADEAwP/8MAAMAAbAEDDgAYAGAAABjgBjgBYAgf8ACAAgAAAP8AP8ACA=="],n0:[6,12,"Ofb777777bfO"],n1:[4,12,"H/MzMzMz"],n2:[5,12,"d/exnMzGP/A="],n3:[5,12,"d+cxuOOc/uA="],n4:[7,12,"HDhx482bZv/4MGA="],n5:[5,12,"//GP/mOe/uA="],n6:[5,12,"d/ePf3ve/uA="],n7:[5,12,"/8YzGMZjGYA="],n8:[6,12,"Ofbzbef7zzfO"],n9:[6,12,"OfbzzbfPDTfO"],"n:":[2,12,"AOAL"],"n%":[8,12,"5qSkrKi//RU1JSVn"],N0:[7,15,"efs+fPnz58+fPnz/ngA="],N1:[4,15,"E/8zMzMzMzA="],N2:[7,15,"efs+fOGHDDjjhgwf/4A="],N3:[7,15,"efs2cOGPHgwfPnzfngA="],N4:[8,15,"Dg4eHh4+NmZm5v//BgYG"],N5:[7,15,"/fsGDB+/Z84fPnz/ngA="],N6:[7,15,"efu+PBu/d8+fPn7/ngA="],N7:[7,15,"//w4YMOGDDhwwYcOGAA="],N8:[7,15,"efs+fPnffs+fPnz/ngA="],N9:[7,15,"efs+fPnz/34cPnz/ngA="]};var on=(i,t,...e)=>{i.fillStyle=t,i.beginPath();for(let n=0;n<e.length;n+=2)i.lineTo(e[n],e[n+1]);i.fill()},Sc=(i,t,e,n,s,r,a,o)=>{let c=[],l=[];for(let h=0;h<=40;h++){let f=h/40,u=(r+(a-r)*f)*Math.PI/180,p=o*Math.max(0,Math.sin(Math.PI*f))**.8;c.push(e+Math.cos(u)*s,n+Math.sin(u)*s),l.unshift(e+Math.cos(u)*(s-p),n+Math.sin(u)*(s-p))}on(i,t,...c,...l)},zA=[.2,-1,-.42,.06,-.06,.04,-.3,.66,.46,-.2,.08,-.16,.52,-1],kA={atk:{from:[70,14,18],to:[168,48,34],rim:"#e8b25c",pal:"030001 29090c 450e12 4b0f13 561314 5c1515 661917 6d1b17 7a211c 87241c a02d1e bc4a30 b39880 f6bc75 f5eed8 e2eaf0 8c9eb2 e0a552 1e1016",draw(i){Sc(i,"#c43e24",-.12,.12,.86,-105,40,.46),Sc(i,"#ffbe6e",-.12,.12,.83,-98,30,.27),Sc(i,"#fffae2",-.12,.12,.82,-85,15,.12),on(i,"#1e1016",-.62,.72,-.72,.62,.36,-.52,.58,-.64,.48,-.4),on(i,"#e2eaf0",-.34,.38,-.42,.3,.38,-.48,.55,-.61,.45,-.41),on(i,"#8c9eb2",-.34,.38,-.38,.34,.5,-.55,.55,-.61,.45,-.41),on(i,"#e0a552",-.52,.14,-.44,.08,-.16,.42,-.24,.48),on(i,"#7a2828",-.66,.68,-.72,.6,-.46,.34,-.38,.42)}},roll:{from:[10,40,48],to:[34,112,112],rim:"#96d6c8",pal:"010709 061e26 07272e 0a2f35 0e343a 0b383e 11393f 154549 1c5054 295f61 3a9692 5cbeb4 78cec4 c4f0e2 fffff6",draw(i){for(let[t,e,n,s]of[[-.44,-.9,-.36,.05],[0,-.98,-.2,.07],[.44,-.9,-.36,.05]])on(i,"#78cec4",e,t,n,t-s,n,t+s);for(let[t,e,n]of[[-.42,"#3a9692","#5cbeb4"],[.06,"#c4f0e2","#fffff6"]])on(i,"#081e26",t,-.6,t+.3,-.6,t+.76,0,t+.3,.6,t,.6,t+.42,0),on(i,e,t+.07,-.53,t+.28,-.53,t+.68,0,t+.28,.53,t+.07,.53,t+.47,0),on(i,n,t+.07,-.53,t+.28,-.53,t+.68,0,t+.47,0)}},q:{from:[8,24,66],to:[20,72,138],rim:"#78ceF0",pal:"02091c 061431 071944 091b46 0b2555 0e2c5e 194479 1566ac 1a6baf 2f69a0 1b6eb2 3782ba 3db3e3 42bae8 9bd0e6 c8f2fa ecfcff",draw(i){on(i,"#1a6cb0",-1,.3,-.6,.12,-.3,-.3,.1,-.62,.5,-.6,.76,-.3,.5,-.38,.3,-.26,.24,.02,.4,.3,1,.42,1,1,-1,1),on(i,"#42bae8",-.86,.4,-.46,.12,-.2,-.24,.12,-.5,.44,-.52,.2,-.34,.06,-.02,.18,.34,.6,.56,.2,.6,-.3,.5),Sc(i,"#ecfcff",.34,-.14,.52,-170,-20,.16);for(let[t,e,n]of[[.74,-.22,.09],[.6,-.06,.07],[.86,-.02,.06],[-.06,-.66,.05],[.44,-.8,.05]])i.beginPath(),i.arc(t,e,n,0,wt),i.fill();on(i,"#c8f2fa",-1,.62,-.5,.44,0,.62,.5,.72,1,.56,1,.72,.5,.86,0,.76,-.5,.6,-1,.78)}},e:{from:[48,22,70],to:[120,60,130],rim:"#ffd66e",pal:"030204 210f30 311747 371f4f 3d1c50 49225c 5a2c66 6c3676 96540c 725d52 46aad6 78d6f0 76abaa ffce46 ffd64f e8faff fffadc",draw(i){for(let[t,e]of[[1.16,"#96540c"],[1,"#ffce46"]])on(i,e,...zA.map((n,s)=>s&1?(n+.1)*t-.1:n*t));on(i,"#fffadc",.28,-1,-.22,-.04,.06,-.06,-.14,.4,.26,-.12,0,-.08,.4,-1);for(let t of[-.7,-.42,.3,.62])on(i,"#78d6f0",t-.1,.74,t*1.25,.3,t+.1,.74);on(i,"#46aad6",-.9,.7,0,.56,.9,.7,0,.92),on(i,"#e8faff",-.5,.72,0,.64,.5,.72,0,.82)}}},Ii=8,wp=[16,8,12],Ep=i=>{let t=parseInt(i.replace("#",""),16);return[t>>16,t>>8&255,t&255]},Tp=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},bc=class{constructor(t,e){let n=kA[t],s=2*e+7,r=e+3,a=Tp((2*e+1)*Ii,(2*e+1)*Ii),o=a.getContext("2d",{willReadFrequently:!0}),c=e+.5,l=n.pal.split(" ").map(Ep);this.m=r,this.c=Tp(s,s),this.g=this.c.getContext("2d"),this.out=this.g.createImageData(s,s),this.on=new Uint8ClampedArray(s*s*4),this.off=new Uint8ClampedArray(s*s*4),this.ang=new Float32Array(s*s),o.scale(c*Ii,c*Ii),o.translate(1,1);for(let u=6;u>0;u--){let p=u/6;o.fillStyle=`rgb(${n.from.map((m,_)=>m+(n.to[_]-m)*(1-p)|0)})`,o.beginPath(),o.arc(0,0,p*1.03,0,wt),o.fill()}n.draw(o);let h=o.getImageData(0,0,a.width,a.height).data,f=Ep(n.rim);for(let u=0;u<s;u++)for(let p=0;p<s;p++){let m=u*s+p,_=p-r,g=u-r,d=Math.hypot(_,g);if(this.ang[m]=(Math.atan2(_,-g)+wt)%wt/wt,d>e+3.3)continue;let x=wp,y=wp;if(d<=e-.7){let M=[0,0,0];for(let v=0;v<Ii;v++)for(let b=0;b<Ii;b++){let R=(((u-3)*Ii+v)*a.width+(p-3)*Ii+b)*4;for(let C=0;C<3;C++)M[C]+=h[R+C]/(Ii*Ii)}let T=1e9;for(let v of l){let b=(v[0]-M[0])**2+(v[1]-M[1])**2+(v[2]-M[2])**2;b<T&&(T=b,x=v)}let S=(x[0]*.299+x[1]*.587+x[2]*.114)*.36;y=[S,S,S*1.12]}else d>e+.3&&d<=e+2.3&&(x=f,y=[92,78,74]);this.on.set([...x,255],m*4),this.off.set([...y,255],m*4)}}draw(t,e,n,s,r){let a=this.out.data,o=this.m-2.7,c=this.c.width,l=$t(s);for(let h=0;h<this.ang.length;h++){let f=l>0&&(this.ang[h]<l||Math.hypot(h%c-this.m,(h/c|0)-this.m)>o),u=f?this.off:this.on,p=h*4;for(let m=0;m<3;m++)a[p+m]=r?u[p+m]+(255-u[p+m])*.28:u[p+m];a[p+3]=u[p+3]}this.g.putImageData(this.out,0,0),t.drawImage(this.c,e-this.m,n-this.m)}};var HA=["01110100011001110101110011000101110","00100011000010000100001000010001110","01110100010000100110010001000011111","11110000010000101110000010000111110","00010001100101010010111110001000010","11111100001111000001000011000101110","00110010001000011110100011000101110","11111000010001000100010000100001000","01110100011000101110100011000101110","01110100011000101111000010001001100"],Pu="#e8b25c",ks="#14090c",Rp="#fff0d6",Cp={win:{big:["#fffade","#ffb84a"],line:Pu,band:"24,8,10",btn:"#4a1414"},lose:{big:["#e8e2e2","#b03a34"],line:"#965c58",band:"6,6,12",btn:"#1e1e2a"}},Iu=2.5,GA=.34,Pp=i=>String(i).padStart(2,"0"),wc=class{constructor(t,e){this.c=t,this.again=e,this.face=e.appendChild(document.createElement("canvas")),this.g=t.getContext("2d"),this.nums=[],this.lag=1,this.cache={},this.see={},this.layer=document.createElement("canvas"),this.lg=this.layer.getContext("2d")}resize(t){this.gfx=t;let e=this.W=t.cols-2,n=this.H=t.rows-2,s=t.S/t.dpr;this.k=s,this.c.width=this.layer.width=e,this.c.height=this.layer.height=n,this.c.style.width=e*s+"px",this.c.style.height=n*s+"px",this.cache={},this.top=Math.round((n-293)/2);let r=getComputedStyle(document.getElementById("safe")),a=d=>parseFloat(r[d])||0,o=a("paddingTop"),c=a("paddingRight"),l=a("paddingBottom"),h=a("paddingLeft");this.safe={l:h,r:c,t:o,b:l};let f=innerWidth,u=innerHeight,p=u>700?1.3:1,m=f-Math.max(c,12)-58*p,_=u-Math.max(l,10)-56*p,g=(d,x)=>({x:m+Math.cos(x)*d*p,y:_+Math.sin(x)*d*p});this.btn={atk:{x:m,y:_,r:44*p},roll:{...g(92,Math.PI*1.02),r:29*p},q:{...g(95,Math.PI*1.255),r:30*p}},this.again.style.display==="block"&&this.retry(this.won)}hit(t,e){let n=null,s=1e9;for(let r in this.btn){let a=this.btn[r],o=Math.hypot(t-a.x,e-a.y)-a.r;o<11&&o<s&&(s=o,n=r)}return n}glyph(t,e,n=e,s=1){let r=t+e+n+s;if(this.cache[r])return this.cache[r];let[a,o,c]=Mc[t],l=atob(c),h=s+1,f=a+h*2,u=o+h*2+1,p=document.createElement("canvas"),m=p.getContext("2d");p.width=f,p.height=u;let _=y=>{for(let M=0;M<a*o;M++)l.charCodeAt(M>>3)>>7-(M&7)&1&&y(M%a+h,(M/a|0)+h)},g=y=>[1,3,5].map(M=>parseInt(y.slice(M,M+2),16)),d=g(e),x=g(n);return m.fillStyle=ks,_((y,M)=>m.fillRect(y-s,M-s,s*2+1,s*2+2)),_((y,M)=>{let T=M/(u-1),S=T<.45?0:T>.62?1:.5;m.fillStyle=`rgb(${d.map((v,b)=>Math.round(v+(x[b]-v)*S))})`,m.fillRect(y,M,1,1)}),this.cache[r]=p}word(t,e,n,...s){let r=this.glyph(...s);t.drawImage(r,Math.round(e-r.width/2),Math.round(n-r.height/2))}value(t,e,n,s,r,a,o,c=1){let l=[...r].map(d=>Mc[s+d][0]),h=3-c,f=l.reduce((d,x)=>d+x+h,-h),u=Mc[s+"0"][1],p=Math.round(e-f/2),m=Math.round(n-u/2)-c-1,_=[...r].map(d=>this.glyph(s+d,a,o,c)),g=l.map(d=>{let x=p;return p+=d+h,x-c-1});_.forEach((d,x)=>t.drawImage(d,g[x],m)),_.forEach((d,x)=>t.drawImage(d,c+1,0,l[x],d.height-c-2,g[x]+c+1,m,l[x],d.height-c-2))}num(t,e,n,s){this.nums.push({p:t.clone(),s:String(e),big:n,col:s,t:0,vx:(this.side=-(this.side||1))*(30+Math.random()*34)}),this.nums.length>14&&this.nums.shift()}digits(t,e,n,s,r){let a=this.g,o=t.length*6*s;e=Math.round(e-o/2),n=Math.round(n);for(let c of[0,1]){a.fillStyle=c?r:"#1a0a10";for(let l=0;l<t.length;l++){let h=HA[+t[l]];for(let f=0;f<35;f++)if(h[f]==="1"){let u=e+l*6*s+f%5*s,p=n+(f/5|0)*s;c?a.fillRect(u,p,s,s):a.fillRect(u-1,p-1,s+2,s+2)}}}}star(t,e,n,s){let r=this.g,a=s<.06?s/.06:1-.35*$t((s-.06)/.2),o=Math.round(30*n*a),c=Math.max(1,Math.round(3*n*a));for(let[l,h,f]of[["#ff8a24",o,c+1],["#fff6d0",o*.78|0,c]]){r.fillStyle=l;for(let u=0;u<=h;u++){let p=Math.round(f*(1-u/h)**1.6);r.fillRect(t-p,e-u,p*2+1,1),r.fillRect(t-p,e+u,p*2+1,1),r.fillRect(t-u,e-p,1,p*2+1),r.fillRect(t+u,e-p,1,p*2+1)}}}ending({win:t,time:e,took:n,left:s,t:r}){let a=this.g,o=this.W,c=o/2,l=Cp[t?"win":"lose"],h=o<330?"S":"",f=this.top,u=$t(r/.25),p=t?"win":"lose",m=Math.min(52,o*.27),_=this.cache["band"+p]||=this.band(l.band);if(a.globalAlpha=u,a.drawImage(_,0,f+125-96),a.globalAlpha=1,u<1)return;this.word(a,c,f+85,p+h,...l.big,h?1:2);let g=Math.min(120,o*.4),d=f+117;a.fillStyle=l.line;for(let M of[-1,1])a.fillRect(Math.round(M<0?c-g:c+8),d,Math.round(g-8),1);this.gem(c,d,4,l.line),(t||s!==null)&&this.word(a,c,f+133,t?"winKo":"loseKo"+h,Rp);let x=Math.floor(e),y=(M,T,S)=>{this.word(a,c+M,f+154,T,l.line),this.value(a,c+M,f+169,"n",S,"#ffffff","#e8e2d6")};y(-m,"time",Pp(Math.min(99,x/60|0))+":"+Pp(x%60)),!t&&s!==null?y(m,"bossHp",Math.ceil(s*100)+"%"):n?(this.word(a,c+m-13,f+154,"hurt",l.line),this.word(a,c+m+18,f+153,"hurtKo",l.line),this.value(a,c+m,f+169,"n",String(n),"#ffffff","#e8e2d6")):(this.word(a,c+m,f+154,"noHit",l.line),this.word(a,c+m,f+170,"noHitKo","#ffffff"))}steps(t){let e=this.g,n=Math.round(this.W-this.safe.r/this.k-66),s=Math.round(this.safe.t/this.k+13);for(let r=0;r<4;r++){let a=n+r*16,o=r===t,c=o?"#fff6dc":r<t?Pu:"#b8935c",l=o?"#ffd257":r<t?"#c98a34":"#2a1416",h=o?6:5;r<3?(this.gem(a,s,h+1,ks),this.gem(a,s,h,c),this.gem(a,s,h-2,l)):this.horn(a+2,s,o?1:0,c,l)}}horn(t,e,n,s,r){let a=this.g,o=["#..#...#..#","#..#...#..#","##.#...#.##",".###...###.","..##...##..","...##.##...","...#####...","....###....","....###...."];for(let[c,l]of[[ks,1],[n?"#ffd257":r==="#2a1416"?s:r,0]])a.fillStyle=c,o.forEach((h,f)=>{for(let u=0;u<11;u++)h[u]==="#"&&a.fillRect(t-5+u-l,e-5+f-l,1+l*2,1+l*2)});if(n){a.fillStyle="#fff6dc";for(let c of[-5,-2,2,5])a.fillRect(t+c,e-5,1,2)}}band(t){let e=document.createElement("canvas"),n=e.getContext("2d"),s=e.width=this.W,r=96;e.height=r*2;let a=n.createImageData(s,r*2),[o,c,l]=t.split(",").map(Number);for(let h=0;h<r*2;h++)for(let f=0;f<s;f++)a.data.set([o,c,l,205*Math.min(1,Math.min(f,s-f)/(s*.3))*Math.min(1,(r-Math.abs(h-r))/(r*.45))],(h*s+f)*4);return n.putImageData(a,0,0),e}gem(t,e,n,s){let r=this.g;t=Math.round(t),r.fillStyle=s;for(let a=-n;a<=n;a++)r.fillRect(t-n+Math.abs(a),e+a,(n-Math.abs(a))*2+1,1)}retry(t){this.won=t;let e=this.face,n=128,s=30,r=this.k,a=Cp[t?"win":"lose"],o=e.getContext("2d");e.width=n,e.height=s,e.style.width=n*r+"px",e.style.height=s*r+"px",Object.assign(this.again.style,{left:Math.round((this.W-n)/2)*r+"px",top:(this.top+190)*r-8+"px",padding:"8px 0"});for(let[c,l]of[ks,a.line,a.btn].entries())o.fillStyle=l,o.fillRect(c,c,n-c*2,s-c*2);this.word(o,40,15.5,"retry","#fff6e0","#ffd696"),this.word(o,98,16,"retryKo",Rp)}pips(t,e,n,s,{n:r,max:a,fill:o,dry:c,back:l}){for(let h=0;h<a;h++){let f=Math.PI*(1+.235*h),u=Math.round(e+Math.cos(f)*s),p=Math.round(n+Math.sin(f)*s),m=h<r,_=l>0&&h===r-1,g=m?1:h===r?o:0,d=_&&l>.6?6:5,x=_?"#ffffff":c>0?"#ff4a5e":m?"#e4fff6":"#8fb8b2",y=_&&l>.3?"#ffffff":m?"#7df0d6":"#2f8a84",M=c>0?"#5a0f1c":"#0a1a1f";for(let T=-d-1;T<=d+1;T++)for(let S=-d-1;S<=d+1;S++){let v=Math.hypot(S,T);v>d+1.3||(t.fillStyle=v>d+.3?ks:v>d-.8?x:(d-T)/(d*2)<=g?y:M,t.fillRect(u+S,p+T,1,1))}_&&(t.strokeStyle="#d8fff4",t.lineWidth=2,t.beginPath(),t.arc(u+.5,p+.5,d+2+(1-l)*9,0,wt),t.stroke())}}draw(t,e){let n=this.g,s=this.W,r=this.H,a=this.k,o=Math.round;if(n.clearRect(0,0,s,r),e.hideUi)return;if(!e.boss&&!e.end&&(this.lag=0),this.named=e.boss>0&&!e.end?(this.named||0)+t:0,!e.end&&(e.boss>0||this.lag>.01)){let l=o(Math.min(s*.4,270)),h=o((s-l)/2),f=$t((this.named-Iu)/.35),u=o(this.safe.t/a+33-26*f);this.lag=this.lag>e.boss?Math.max(e.boss,this.lag-t*.32):e.boss;let p=e.bossHit>0?(Math.random()*3|0)-1:0,m=s/2,_=e.ph>.5;f<=0&&(this.word(n,m,u-19,"boss",_?"#ffecc8":"#fff6dc",_?"#ff9a4c":"#ffc470"),this.word(n,m,u+13,"bossEn","#f0d6aa"));let g=u+p,d=(x,y,M,T)=>{n.fillStyle=T,n.fillRect(h-x,g+y[0],M+x*2,y[1])};d(2,[-3,8],l,ks),d(1,[-2,6],l,"#845c34"),d(0,[-1,4],l,"#2e0e12"),d(0,[-1,4],o(l*this.lag),"#fff0c8"),d(0,[-1,4],o(l*e.boss),"#bc261c"),d(0,[-1,2],o(l*e.boss),"#f06838"),n.fillStyle="#ffdc96",n.fillRect(h+(l>>1),g-1,1,4);for(let x of[h-5,h+l+4])this.gem(x,g,5,ks),this.gem(x,g,3,Pu)}if(!e.over)for(let[l,h,f,u]of e.bars){let p=o(l-f/2),m=o(h);n.fillStyle="#140a10",n.fillRect(p-1,m-1,f+2,5),n.fillStyle="#3a1418",n.fillRect(p,m,f,3),n.fillStyle="#d8452a",n.fillRect(p,m,Math.ceil(f*$t(u)),3),n.fillStyle="#ff8a5a",n.fillRect(p,m,Math.ceil(f*$t(u)),1)}let c=[];for(let l of[...this.nums].reverse()){l.t+=t;let[h,f]=this.gfx.px(l.p),u=l.t,p=l.big?30*(1-Math.exp(-u*6)):24*(1-Math.exp(-u*7)),m=l.big?(u<.07?4:(u<.13,3))-(l.big>1?0:1):u<.05||u<.5?2:1,_=h+l.vx*Math.min(u,.3),g=f-p;e.keep&&Math.abs(_-e.heroPx[0])<l.s.length*3*m+14&&g+7*m>e.heroPx[1]-2&&g<e.heroPx[1]+48&&(g=e.heroPx[1]-7*m-4);for(let[y,M,T]of e.glow)Math.abs(_-y)<T+l.s.length*3*m&&g+7*m>M-T&&g<M+T&&(g=M-T-7*m);let d=l.s.length*3*m+2,x=7*m+2;g-=l.lift||=0;for(let y;y=c.find(M=>Math.abs(M[0]-_)<M[2]+d&&g<M[1]+M[3]&&M[1]<g+x);)l.lift+=g+x-y[1],g=y[1]-x;c.push([_,g,d,x]),!(u>.62&&(u*30|0)&1)&&this.digits(l.s,_,g,Math.max(1,m),u<.05?"#ffffff":l.col)}if(this.nums=this.nums.filter(l=>l.t<.8),(e.over?e.end&&!e.end.win&&e.end.t>.25:e.stage>=0)&&this.steps(e.stage),e.over){e.end&&this.ending(e.end);return}for(let[l,h,f,u,p]of e.glint)this.star(o(l),o(Math.abs(l-e.heroPx[0])<22&&h>e.heroPx[1]-6&&h<e.heroPx[1]+52?Math.min(p,e.heroPx[1]-16):h),f,u);if(e.hero>0){let[l,h]=e.heroPx,f=34,u=o(l-f/2),p=o(h),m=Math.ceil(f*e.hero);this.beat=e.hero<.34?(this.beat||0)+t:0;let _=this.beat*2.5%1>.6;n.fillStyle="#0c1410",n.fillRect(u-1,p-1,f+2,6),n.fillStyle="#26382a",n.fillRect(u,p,f,4),n.fillStyle=_?"#4c8a44":"#8fe07a",n.fillRect(u,p,m,4),_||(n.fillStyle="rgba(255,255,255,.45)",n.fillRect(u,p,m,1))}if(!e.stick){let l=innerHeight>700?1.3:1,h=(Math.max(this.safe.l,12)+88*l)/a,f=(innerHeight-Math.max(this.safe.b,10)-84*l)/a;for(let[u,p,m]of[["rgba(16,10,14,.3)",53.5,2],["rgba(255,240,208,.34)",52,2],["rgba(255,240,208,.2)",20,2]])n.strokeStyle=u,n.lineWidth=m,n.beginPath(),n.arc(h,f,p/a,0,wt),n.stroke()}if(e.stick){let l=e.stick.x/a,h=e.stick.y/a,f=52/a;n.lineWidth=2,n.strokeStyle="rgba(16,10,14,.6)",n.beginPath(),n.arc(l,h,f+1.5,0,wt),n.stroke(),n.strokeStyle="rgba(255,240,208,.6)",n.beginPath(),n.arc(l,h,f,0,wt),n.stroke(),n.fillStyle="rgba(255,240,208,.85)",n.beginPath(),n.arc(l+e.stick.dx*f*.8,h+e.stick.dy*f*.8,22/a,0,wt),n.fill()}for(let l in this.btn){let h=l==="roll"?e.rolls.dry:l==="q"?e.dryQ:0,f=e.behind[l]&&!(e.press[l]>0)&&!(l==="atk"&&e.lit)&&!(e.pop[l]>0)&&!(h>0)&&!(l==="q"&&e.refill>0),u=this.see[l]??1,p=this.see[l]=f?Math.max(GA,u-t*6):e.press[l]>0||l==="atk"&&e.lit?1:Math.min(1,u+t*6);this.lg.clearRect(0,0,s,r),this.button(this.lg,l,e,h),n.globalAlpha=p,n.drawImage(this.layer,0,0),n.globalAlpha=1}}button(t,e,n,s){let{k:r}=this,a=Math.round,o=a(this.btn[e].x/r),c=this.btn[e],l=n.cd[e]||0,h=n.press[e]>0,f=a(c.y/r),u=a((c.r/r-(e==="atk"?1:.1))*(h?.9:1)),p=this.cache[e+u]||=new bc(e,u);if(s>0&&(o+=a(Math.sin(s*19)*3*s)),p.draw(t,o,f,l,h&&!(e==="roll"&&l>0)),s>0&&(t.strokeStyle="#ff4a5e",t.lineWidth=2,t.beginPath(),t.arc(o+.5,f+.5,u+1.5,0,wt),t.stroke()),l>0&&e!=="roll"&&!(e==="q"&&n.refill>0)&&this.value(t,o+1,f,"N",String(Math.ceil(n.left[e])),"#ffffff","#d6e2ec",2),e==="roll"&&this.pips(t,o,f,c.r/r+9,n.rolls),e==="q"&&n.refill>0&&(t.strokeStyle="#d8fbff",t.lineWidth=3,t.beginPath(),t.arc(o,f,u+3,-wt/4,-wt/4+wt*(1-n.refill/.55)),t.stroke()),e==="atk"&&n.lit){t.fillStyle="rgba(255,246,208,.5)",t.beginPath(),t.arc(o,f,u,0,wt),t.fill();for(let[m,_,g]of[["#ff8a24",7,3],["#fff6d0",3,4]])t.strokeStyle=m,t.lineWidth=g,t.beginPath(),t.arc(o,f,u+_,0,wt),t.stroke()}n.pop[e]>0&&(t.strokeStyle=e==="q"?"#8ff0ff":"#ffe27a",t.lineWidth=2,t.beginPath(),t.arc(o,f,u+3+(1-n.pop[e])*9,0,wt),t.stroke())}};var Ec=class{constructor(t){this.o=t,this.keys={},this.held={},this.touch={id:null,x:0,y:0,dx:0,dy:0},this.clear();let{keys:e,held:n,touch:s}=this,{again:r}=t;addEventListener("keydown",o=>{if(t.wake(),t.mode(!1),o.code==="KeyM"&&!o.repeat&&t.mute(),(o.code==="KeyR"||o.code==="Enter")&&r.style.display==="block"){o.preventDefault(),t.restart();return}let c=t.keys[o.code];c&&(o.repeat||this.press(c),c===t.hold.act&&(n.key=1),o.preventDefault()),e[o.code]=1,o.code.startsWith("Arrow")&&o.preventDefault()}),addEventListener("keyup",o=>{e[o.code]=0,o.code===t.hold.key&&(n.key=0)}),addEventListener("blur",()=>{for(let o in e)e[o]=0;for(let o in n)n[o]=0;s.id=null}),addEventListener("pointerdown",o=>{if(t.wake(),o.target===r||(o.preventDefault(),t.mode(o.pointerType==="touch"),t.over()))return;if(o.pointerType==="touch"&&o.clientX<innerWidth/2){s.id===null&&Object.assign(s,{id:o.pointerId,x:o.clientX,y:o.clientY,dx:0,dy:0});return}let c=t.hit(o.clientX,o.clientY)||(o.pointerType==="mouse"&&o.button===0?t.hold.act:null);c&&(this.press(c),c===t.hold.act&&(n[o.pointerId]=1))}),addEventListener("pointermove",o=>{if(o.pointerId!==s.id)return;let c=(o.clientX-s.x)/52,l=(o.clientY-s.y)/52,h=Math.hypot(c,l);h>1&&(s.x+=c*52*(1-1/h),s.y+=l*52*(1-1/h),c/=h,l/=h),s.dx=c,s.dy=l});let a=o=>{t.wake(),o.pointerId===s.id&&(s.id=null,s.dx=s.dy=0),n[o.pointerId]=0};addEventListener("pointerup",a),addEventListener("pointercancel",a);for(let o of["touchstart","touchmove","touchend","gesturestart","contextmenu","dblclick","selectstart"])document.addEventListener(o,c=>{c.target!==r&&c.preventDefault()},{passive:!1});r.addEventListener("click",t.restart)}clear(){this.buf={},this.down={},this.at={}}drop(t){this.buf[t]=0}press(t){let e=this.o.buffer[t]??.2;this.buf[t]=typeof e=="function"?e():e,this.down[t]=.12,this.at[t]=this.o.clock(),this.o.pressed?.(t)}letGo(){this.touch.id=null}step(t){let{buf:e,held:n,o:s}=this,r=s.hold.act;for(let a in e)e[a]-=t;Object.values(n).some(Boolean)&&e[r]<.02&&!s.over()&&(e[r]=.03)}fade(t){for(let e in this.down)this.down[e]-=t}move(){let{keys:t,touch:e}=this,n=(t.KeyD||t.ArrowRight?1:0)-(t.KeyA||t.ArrowLeft?1:0),s=(t.KeyS||t.ArrowDown?1:0)-(t.KeyW||t.ArrowUp?1:0);e.id!==null&&(n=e.dx,s=e.dy);let r=Math.hypot(n,s);if(r<.16)return null;let a=Math.min(1,r*1.25)/r;return[n*a,s*a]}};var Re,ms,Tc,Cr=!1,Rr=0,Du=0,Hs=0,Ip=!1;function Lu(){if(!Re){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Re=new i,ms=Re.createDynamicsCompressor(),ms.threshold.value=-14,ms.ratio.value=5;let t=ms.g=Re.createGain();t.gain.value=Cr?0:.8,ms.connect(t).connect(Re.destination),Tc=Re.createBuffer(1,Re.sampleRate*2,Re.sampleRate);let e=Tc.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;VA(),Rr=Re.currentTime+.3}Re.state!=="running"&&Re.resume()}var Dp=()=>(Cr=!Cr,Re&&(ms.g.gain.value=Cr?0:.8),Cr),Lp=()=>({state:Re?.state,mute:Cr,played:Nu}),Nu=0,Np=(i,t,e,n)=>{let s=Re.createGain();return s.gain.setValueAtTime(1e-4,n),s.gain.linearRampToValueAtTime(i,n+t),s.gain.exponentialRampToValueAtTime(1e-4,n+t+e),s.connect(ms),s};function ue(i,t,e,n,s=1,r="bandpass",a=.002,o=0){if(!Re)return;let c=Re.currentTime+o,l=Re.createBufferSource(),h=Re.createBiquadFilter();l.buffer=Tc,h.type=r,h.Q.value=s,h.frequency.setValueAtTime(e,c),h.frequency.exponentialRampToValueAtTime(n,c+t),l.connect(h).connect(Np(i,a,t,c)),l.start(c,Math.random()),l.stop(c+a+t+.05),Nu++}function Yt(i,t,e,n,s="sine",r=.002,a=0){if(!Re)return;let o=Re.currentTime+a,c=Re.createOscillator();c.type=s,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(n,o+t),c.connect(Np(i,r,t,o)),c.start(o),c.stop(o+r+t+.05),Nu++}function VA(){let i=Re.createBufferSource(),t=Re.createBiquadFilter(),e=Re.createGain();i.buffer=Tc,i.loop=!0,t.type="lowpass",t.frequency.value=620,e.gain.value=.05,i.connect(t).connect(e).connect(ms),i.start()}var Zt={swing:i=>{ue(.32+i*.12,.13+i*.05,900+i*100,3600-i*900,1.4),i===2&&Yt(.3,.2,160,70)},hit:i=>{ue(.9,.05,5200,1500,.7,"highpass"),Yt(.95,.16+i*.1,210-i*40,42),ue(.65,.13+i*.1,1300,240,.8),Yt(.22,.14,2300+Math.random()*300,1500,"triangle"),i>1&&(Yt(1,.42,95,28),ue(.7,.4,500,80,.7,"lowpass"))},fill:i=>{Yt(.13,i,170,520,"triangle",i*.5),ue(.1,i,500,2600,3,"bandpass",i*.6)},swell:i=>{Yt(.34,i,58,92,"sawtooth",i*.5),Yt(.3,i,87,139,"triangle",i*.6),ue(.26,i,160,420,1.2,"lowpass",i*.6)},flash:()=>{Yt(.3,.3,1980,1960,"triangle"),Yt(.16,.24,2970,2950,"sine",.002,.02)},clank:()=>{Yt(.5,.16,1240,820,"square"),Yt(.34,.3,2810,2640,"triangle"),Yt(.3,.22,1730,1610,"triangle",.002,.012),ue(.5,.06,7e3,4e3,1,"highpass"),Yt(.4,.1,190,90)},cut:()=>{ue(1,.07,8e3,2400,.6,"highpass"),Yt(1,.6,128,26),ue(.8,.5,900,70,.7,"lowpass"),[1046,1568,2093,3136].forEach((i,t)=>Yt(.3-t*.045,.75,i,i*.996,"triangle",.002,t*.028)),ue(.45,.8,2400,7e3,2,"bandpass",.02,.06)},late:()=>{Yt(.16,.14,700,260,"triangle")},dash:()=>{ue(.6,.32,2600,500,.8),Yt(.4,.24,210,80,"sawtooth")},yelp:()=>{Yt(.3,.16,760,340,"sawtooth",.004),ue(.2,.14,2400,900,1.5)},crumble:()=>{ue(.7,.32,1500,260,.8),Yt(.5,.24,150,50,"triangle"),ue(.3,.5,4200,1500,.7,"highpass",.01,.05)},spore:()=>{ue(.6,.34,380,1700,1.1),Yt(.5,.26,130,52),ue(.24,.5,3e3,5200,1,"highpass",.03,.05)},wade:()=>{ue(.16,.22,700,1500,.8,"bandpass",.06)},gust:()=>{ue(.5,1.3,300,1900,.8,"bandpass",.5),[392,523,659].forEach((i,t)=>Yt(.16,.7,i,i,"triangle",.01,.1+t*.09))},roll:()=>{ue(.35,.26,500,1800,.8),ue(.2,.3,2500,900,.6,"highpass",.02,.06)},dry:()=>{Yt(.17,.1,210,130,"triangle")},qc:()=>{Yt(.22,.26,180,620,"sawtooth",.05),ue(.3,.28,400,3e3,2,"bandpass",.1)},q:()=>{ue(1,.7,5200,260,.6),ue(.8,.9,900,120,.5,"lowpass"),Yt(.9,.5,150,34),Yt(.3,.5,1900,420,"triangle")},ec:()=>{Yt(.25,.6,90,720,"sawtooth",.2),Yt(.2,.6,135,1090,"square",.3),ue(.35,.6,300,5e3,3,"bandpass",.3)},e:()=>{ue(1,.09,7e3,3e3,.5,"highpass"),ue(1,1.5,2600,90,.4,"lowpass"),Yt(1,1,130,24),Yt(.6,.35,70,30,"square");for(let i=0;i<5;i++)ue(.4,.05,6e3,2500,1,"highpass",.001,.12+i*.07+Math.random()*.03)},tell:()=>{Yt(.25,.4,330,294,"sawtooth",.02),Yt(.22,.4,349,311,"sawtooth",.02)},roar:()=>{Yt(.55,1.3,92,54,"sawtooth",.12),Yt(.4,1.2,141,77,"sawtooth",.1),ue(.55,1.3,700,220,1.2,"bandpass",.1),Yt(.2,1,620,380,"triangle",.15)},step:i=>{Yt(i?.5:.24,.12,82,38),ue(i?.3:.13,.16,1500,500,.7)},stomp:()=>{Yt(1,.8,100,22),ue(1,.7,1800,90,.5,"lowpass"),ue(.5,.5,3e3,700,.6,"highpass")},spike:()=>{ue(.55,.16,700,3200,1),Yt(.5,.2,240,60,"triangle")},hurt:()=>{Yt(.7,.22,300,70,"square"),ue(.8,.16,1500,300,.8),Yt(.8,.3,90,35)},ready:()=>{Yt(.13,.22,880,1320,"triangle")},half:()=>{Yt(.8,2,70,33,"sawtooth",.2),ue(.9,2.2,200,2600,.7,"bandpass",.5)},win:()=>{[196,294,392,587,784].forEach((i,t)=>Yt(.24,1.8,i,i*.998,"triangle",.02,t*.14)),Yt(1,1.4,90,24)},lose:()=>{[220,207,164,110].forEach((i,t)=>Yt(.24,.9,i,i*.97,"triangle",.02,t*.22))},tap:()=>Yt(.2,.1,520,780,"triangle")};function Up(i,t){if(Ip=i,Hs=t,!Re||Re.state!=="running")return;let e=Re.currentTime;for(Rr<e-.5&&(Rr=e+.05);Rr<e+.12;){let n=Rr-e,s=Du%16;if(Ip){if([0,6,8,11,14].includes(s)||Hs&&[3,13].includes(s)){let r=s===0||s===8;Yt(r?.42:.24,.3,r?92:125,r?40:62,"sine",.002,n),ue(r?.1:.06,.06,900,300,1,"bandpass",.001,n)}s%2===1&&ue(.035,.03,6e3,5e3,2,"highpass",.001,n),s===0&&Yt(.09,2.3,Hs?73.4:65.4,Hs?73:65,"sawtooth",.4,n),s===0&&Du%32===0&&Yt(.045,2,Hs?311:294,Hs?293:292,"triangle",.5,n)}Du++,Rr+=Hs?.135:.16}}var WA={2:[.55,2.3],3:[.5,1.35,2.2,2.95]},Rc=class{constructor(t){this.o=t,this.clear()}clear(){this.stop=this.shake=this.flash=this.hflash=this.hurt=this.bar=this.hits=this.fl=0,this.flC=[1,1,1]}jolt(t){this.shake=Math.max(this.shake,t)}screen(t,e){this.fl=e,this.flC=t}hit(t,{dmg:e,at:n,dir:s,body:r=null,flip:a=!1,extra:o=null}){let{fx:c,hud:l,weight:h,cut:f,chunk:u,light:p,haptic:m}=this.o,_=h.cut[t],g=I(0,.8,-.6);this.hits++,this.stop=h.stop[t],this.jolt(h.shake[t]),this.flash=1,this.bar=.16,m(h.haptic[t]),l.num(I(n.x+Q(-.3,.3),n.y+.9,n.z),e,t>2?2:t===2?1:0,t>1?"#ffd23c":"#fff3d8"),r?.addScaledVector(s,h.push[t]);for(let d of WA[t]||[a?.6:-.6,2.3]){let x=I(Math.cos(d),0,0).addScaledVector(g,Math.sin(d)).multiplyScalar(_*Q(.8,1.25));c.bolt(n.clone().sub(x),n.clone().add(x),.12+t*.05,f[1],.085+t*.02,.02)}c.burst(qt.spark,h.sparks[t],n,11+t*3,9+t*2,.3,.34,[f[0],f[1],"#fff2c0"],16,1.5,0,s,.8),c.burst(qt.chunk,h.chunks[t],n,5+t,7+t,.75,.13+t*.02,u,19,.6,0,s,.7),o?.(),p(n.clone().add(I(0,1.6,.8)),f[1],h.light[t],.14+t*.05),Zt.hit(Math.min(t,2))}cut({dmg:t,at:e,dir:n,body:s=null,c:r,extra:a=null}){let{fx:o,hud:c,chunk:l,light:h,haptic:f}=this.o,u=I(0,.8,-.6);this.hits++,this.stop=.2,this.jolt(.85),this.flash=1,this.bar=.2,f(1),this.screen([1,.8,.45],.42),c.num(I(e.x,e.y+2.3,e.z),t,2,r[1]),s?.addScaledVector(n,.8);for(let p=0;p<9;p++){let m=p/9*6.283+Q(.35),_=p%3?Q(1.5,2.3):Q(3,3.9),g=I(Math.cos(m),0,0).addScaledVector(u,Math.sin(m));o.bolt(e.clone().addScaledVector(g,.25),e.clone().addScaledVector(g,_),p%3?.13:.24,r[1],.3,.02)}o.burst(qt.spark,46,e,17,13,.42,.42,r,14,1.2),o.burst(qt.leaf,34,e,9,8,1.7,.24,r,3,1.5),o.burst(qt.chunk,14,e,7,9,.8,.16,l,19,.6,0,n,.7),o.decal(3,e.x,e.z,5.4,r[1],.8),o.decal(0,e.x,e.z,2.7,r[2],4.2),a?.(),h(e.clone().add(I(0,1.4,.8)),r[1],150,.42),Zt.cut()}clank({at:t,dir:e,shed:n}){let{fx:s,hud:r,light:a,haptic:o}=this.o,c=e.clone().negate(),l=I(0,.8,-.6);this.stop=.07,this.jolt(.3),o(.5),n?.();for(let h of[.5,2.4]){let f=I(Math.cos(h),0,0).addScaledVector(l,Math.sin(h)).multiplyScalar(.55);s.bolt(t.clone().sub(f),t.clone().add(f),.09,"#b9c8e0",.11,.03)}s.burst(qt.spark,22,t,10,8,.32,.26,["#ffffff","#c6d4ea","#8894ac"],18,1,0,c,.7),a(t.clone().add(I(0,1.2,.8)),"#c6d4ff",14,.12),Zt.clank()}took(t,e,n){let{fx:s,hud:r,haptic:a}=this.o;this.hurt=1,this.hflash=.1,this.stop=.1,this.jolt(.7),Zt.hurt(),a(1),r.num(e.clone().add(I(0,2.2,0)),t,0,"#ff6248"),s.burst(qt.spark,14,e.clone().add(I(0,1.1,0)),9,8,.3,.3,["#fff","#ff6040","#ffb090"],14,1)}mark(t,e,n,s){let{fx:r,mark:a}=this.o;t?r.decal(0,e,n,2.3,a[0],4.2):r.decal(1,e,n,1.9,a[1],2.7,s,1.1)}step(t,e){return this.stop>0?(this.stop-=t,0):e}fade(t){this.flash=Math.max(0,this.flash-t*(this.stop>0?3:14)),this.hflash-=t}get white(){return this.flash>.3?1:0}sway(t,e){this.shake=Math.max(0,this.shake-t*(1.5+this.shake*2.6));let n=Math.min(1,this.shake)**1.3*.62;return[n*Math.sin(e*71+this.hits)*Q(.6,1),n*Math.cos(e*83+this.hits*2)*Q(.6,1)]}fadeScreen(t){return this.hurt=Math.max(0,this.hurt-t*2.4),this.fl=Math.max(0,this.fl-t*7),this.fl>.35?this.fl:this.fl*.6}};var Pr=class{constructor(){this.count={glow:0,clank:0,cut:0},this.clear()}clear(){this.on=this.dull=!1,this.t0=this.tf=this.t1=0,this.now=0,this.end=null}start(t,e,n){Object.assign(this,{on:!0,dull:!1,t0:t,tf:t+e,t1:t+e+n,now:t,end:null}),this.count.glow++}judge(t){return!this.on||t<this.t0?"plain":this.dull||t<this.tf?"clank":this.fits(t)?"cut":"plain"}fits(t){return this.on&&!this.dull&&t>=this.tf&&t<=this.t1+1e-6}clank(){this.dull||this.count.clank++,this.dull=!0}cut(){this.count.cut++,this.on=!1,this.end="cut"}step(t,e){return this.now=t,!this.on||t<this.t1||e&&t<this.t1+.6?!1:(this.on=!1,this.end="late",this.tEnd=t,!0)}get fill(){return this.on?Math.min(1,(this.now-this.t0)/(this.tf-this.t0)):0}get flash(){return this.on&&!this.dull&&this.now>=this.tf}};var Cc=class{constructor(t,e,n){let s=[],r=[],a=[],o=[],c=[];e.forEach((u,p)=>{for(let m=0;m<u.p.length/3;m++)o.push(p,0,0,0),c.push(1,0,0,0);s.push(u.p),r.push(u.n),a.push(u.c)});let l=new Me,h=(u,p)=>new zt(u.flat(),p);l.setAttribute("position",h(s,3)),l.setAttribute("normal",h(r,3)),l.setAttribute("color",h(a,3)),l.setAttribute("skinIndex",new Rs(o,4)),l.setAttribute("skinWeight",h(c,4)),this.g=new xn,this.bones=e.map(()=>new dr),this.mat=n;let f=this.mesh=new sa(l,n);f.frustumCulled=!1,f.castShadow=f.receiveShadow=!0,this.g.add(...this.bones,f),f.bind(new ra(this.bones,this.bones.map(()=>new Ut)),new Ut),t.add(this.g)}};var XA=["#2c0f1c","#4a1622","#6b2320","#8a3a1e","#b0642a","#d09a48"],qA=(i,t={})=>{let e=Pn({edge:1.1,rim:1.4,glow:.2,lit:!0,side:ke,...t});return e.userData.u.uLitH.value=i,e},YA=(()=>{let i=new Me,t=[[0,-.5],[.2,-.1],[.52,-.16],[.3,.16],[.34,.46],[.1,.34],[0,.78],[-.1,.34],[-.34,.46],[-.3,.16],[-.52,-.16],[-.2,-.1]],e=[];for(let n=0;n<t.length;n++){let s=t[(n+1)%t.length];e.push(0,.1,.1,...[t[n],s].flatMap(r=>[r[0],-Math.abs(r[0])*.25,r[1]]))}return i.setAttribute("position",new zt(e,3)),i.computeVertexNormals(),i})(),Pc=class{constructor(t,e){this.home=t,this.pair=e,this.f=t.map(()=>({p:I(),a:I(),b:I(),t:1})),this.on=null}at(t,e,n,s,r){let a=this.home[t],o=Math.sin(n),c=Math.cos(n),l=a.x*s,h=a.z*s;return r.set(e.x+l*c+h*o,e.y,e.z-l*o+h*c)}reset(t,e,n){this.f.forEach((s,r)=>{this.at(r,t,e,n,s.p),s.t=1})}step(t,e,n,s,r,a,o,c){let l=I();this.f.forEach((h,f)=>{this.at(f,e,n,s,l),l.x+=r.x*a*.9,l.z+=r.z*a*.9;let u=l.distanceTo(h.p);h.t>=1&&u>o&&(this.pair[f].every(p=>this.f[p].t>=.5)||u>o*3)&&(h.a.copy(h.p),h.t=0),h.t<1&&(h.b.copy(l),h.t=Math.min(1,h.t+t/a),h.p.lerpVectors(h.a,h.b,Cn(0,1,h.t)),h.p.y+=Math.sin(h.t*Math.PI)*c,h.t>=1&&(h.p.y=e.y,this.on?.(h.p)))})}},Ic=class{constructor(){this.k=1,this.pose={crouch:0,dash:0,stun:0,kick:0,kv:0,dead:0,look:0,slam:0,swell:0},this.headW=I()}finish(t,e,n){this.h=n,this.mat=qA(n),this.rig=new Cc(t.scene,e.map(s=>s),this.mat),this.g=this.rig.g,this.g.visible=!1,this.inv=I()}reset(t,e,n){this.k=n,this.g.scale.setScalar(n),this.mat.userData.u.uLitH.value=this.h*n,Object.assign(this.pose,{crouch:0,dash:0,stun:0,kick:0,kv:0,dead:0,look:0,slam:0,swell:0}),this.feet.reset(t,e,n),this.g.visible=!0}begin(t,e,n){let s=this.pose;s.kv+=(-s.kick*300-s.kv*15)*t,s.kick+=s.kv*t,this.g.position.copy(e),this.g.rotation.set(0,n,0),this.g.updateMatrixWorld()}foot(t){return this.g.worldToLocal(this.inv.copy(this.feet.f[t].p)).clone()}},Dc=class extends Ic{constructor(t){super();let e=vn(31),n=Array.from({length:17},()=>new _e),s=(l,h,f)=>{let u=he(l.x*5+3,l.y*4+l.z*5);f.set(u>.62?"#6d5a5c":u>.36?"#4a3a42":"#33262f"),h.y<-.3&&f.multiplyScalar(.75)},r=(l,h,f)=>f.set(h.y>.35?"#f4e6c6":h.x<-.2?"#d6c39c":"#a08a70").multiplyScalar(.9+he(l.x*9,l.z*8)*.2),a=(l,h,f,u=1)=>{for(let p=0;p<h;p++){let[m,_,g]=f(e),d=g.clone().normalize(),x=_.clone().addScaledVector(d,-_.dot(d)).normalize(),y=I().crossVectors(x,d),M=(.4+e()*.3)*u,T=new Ut().makeBasis(y,x,d).multiply(Pt(0,0,0,(e()-.75)*.7,(e()-.5)*1.1,(e()-.5)*.8,M));T.setPosition(m);let S=new ft(XA[Math.min(5,e()*e()*7|0)]);l.add(YA,T,S)}};n[0].add(new ge(1,10,8),Pt(0,0,0,0,0,0,.33,.5,.62),s);for(let l of[-1,1])for(let h=0;h<4;h++)n[0].add(new Xi(.4,.035,4,7,1.7),Pt(l*.02,-.02,-.34+h*.2,0,Math.PI/2*(l>0?0:2),(l>0,-1.15),.88,1.05,1),"#c9b28c");a(n[0],26,l=>{let h=l()*1.1-.55,f=(l()-.5)*2.1;return[I(Math.sin(f)*.34,Math.cos(f)*.47*Math.sqrt(1-h*h)+.03,h),I(Math.sin(f),Math.cos(f),0),I(Math.sin(f)*.7,-.15,-1)]},1.05),n[1].add(new ge(1,9,7),Pt(0,0,0,0,0,0,.29,.37,.44),s),a(n[1],18,l=>{let h=l()*.9-.45,f=(l()-.5)*2.1;return[I(Math.sin(f)*.3,Math.cos(f)*.36+.02,h),I(Math.sin(f),Math.cos(f),0),I(Math.sin(f)*.6,-.1,-1)]}),n[2].add(Te(.24,.2,7),null,s),a(n[2],14,l=>{let h=l(),f=l()*2.2-1.1;return[I(Math.sin(f)*.22,h,-Math.cos(f)*.25),I(Math.sin(f),0,-Math.cos(f)),I(0,1,.1)]}),n[3].add(Te(.25,.15,7),null,s),a(n[3],16,l=>{let h=l()*.8,f=l()*3-1.5;return[I(Math.sin(f)*.22,h,-Math.cos(f)*.2),I(Math.sin(f),0,-Math.cos(f)),I(Math.sin(f)*.8,-1,-.5)]},.9);let o=n[4];o.add(new ge(.29,8,6),Pt(0,.03,-.02,0,0,0,.95,.84,1.1),r),o.add(new We(.2,.86,6).rotateX(Math.PI/2),Pt(0,-.05,.56,.1,0,0,.82,.7,1),r),o.add(new Pe(.12,.05,.6),Pt(0,-.19,.42,.26),"#6b5546"),o.add(new ge(.06,5,4),Pt(0,-.06,.97),"#1a0c10");for(let l of[-1,1])o.add(new We(.13,.74,4).translate(0,.32,0),be(I(l*.15,.12,-.08),I(l*.36,.74,-.38)),"#5a4148",!0),o.add(new We(.07,.5,3).translate(0,.24,.03),be(I(l*.16,.15,-.03),I(l*.34,.64,-.28)),"#9c5a40",!0),o.add(new ge(.09,6,4),Pt(l*.15,.06,.2,0,0,0,.7,.75,1.3),"#160a0e"),o.add(new ge(.045,5,4),Pt(l*.19,.07,.25),"#ffd060"),o.add(new Pe(.03,.02,.42),Pt(l*.1,.07,.5,.2,l*-.16,0),"#7a1f22");let c=l=>new Wi(l.map(([h,f])=>new lt(h,f)),6);for(let l=0;l<4;l++){n[5+l].add(c(l>1?[[.13,-.05],[.23,.18],[.12,.7],[.075,1]]:[[.13,-.05],[.16,.2],[.085,.7],[.07,1]]),null,s),n[9+l].add(c([[.07,0],[.055,.4],[.05,.84],[.1,.93],[.09,1.02],[0,1.02]]),null,(h,f,u)=>u.set(h.y>.55?"#1d131b":"#3d2f38"));for(let h of[-1,0,1])n[9+l].add(new We(.03,.16,3).rotateX(Math.PI/2),Pt(h*.06,1,.13),"#d6c39c")}[.2,.33,.34,.24].forEach((l,h)=>{n[13+h].add(Te(l*.5,h===3?.02:[.32,.36,.22][h]*.5,6),null,"#2a141c"),a(n[13+h],22,f=>{let u=f()*.95,p=f()*wt,m=l*(.55+.4*f())*(h===3?1.05-u:1);return[I(Math.sin(p)*m,u,Math.cos(p)*m),I(Math.sin(p),.1,Math.cos(p)),I(Math.sin(p)*.5,1,Math.cos(p)*.5)]},1.05)}),this.finish(t,n,2.25),this.feet=new Pc([I(-.24,0,.72),I(.24,0,.72),I(-.24,0,-.95),I(.24,0,-.95)],[[1,2],[0,3],[3,0],[2,1]]),this.tail=[0,0,0,0]}update(t,e,n,s,r){this.begin(t,n,s);let a=this.pose,o=this.rig.bones,c=this.k,l=a.crouch,h=a.dash,f=a.stun,u=Cn(0,.5,a.dead),p=Math.hypot(r.x,r.z);this.feet.step(t,n,s,c,r,h>.5?.09:.16,(h>.5?.9:.42)*c,(h>.5?.45:.28)*c);let m=Math.sin(e*2.6+this.feet.f.length)*.03,_=l>.5?Math.sin(e*70)*.018*l:0,g=f*Math.sin(e*13)*.16,d=Math.sin(e*16)*Math.min(1,p/6)*.05*(1-l),x=Ft(1.36,.7,l)+m+d,y=Ft(1.42,.98,l)+m-d;x=Ft(x,.95,h),y=Ft(y,1.05,h),x-=f*.42,y-=f*.12,x=Ft(x,.3,u),y=Ft(y,.28,u);let M=I(_+a.kick*.5+g,x,.5+h*.28-l*.1),T=I(_-a.kick*.2+g*.4,y,-.78-h*.18+l*.16),S=a.kick*.8+g*.8+u*1.1;o[0].position.copy(M),o[0].rotation.set(Math.atan2(y-x,1.3)*.9-h*.05,a.look*.2,S),o[1].position.copy(T),o[1].rotation.set(Math.atan2(y-x,1.3)*.5+.12,0,S*.6),tn(o[2],T.clone().add(I(0,.06,.12)),M.clone().add(I(0,.1,-.25)));let v=M.clone().add(I(0,.2,.32)),b=I(Math.sin(a.look)*.5+a.kick*.9+g*1.6,Ft(x+.34,.62,l)+m*1.5,1.32+l*.02).lerp(I(0,1.06,1.72),h);b.y-=f*.35,b.lerp(I(.3,.22,1.25),u),tn(o[3],v,b.clone().add(I(0,0,-.12))),o[4].position.copy(b),o[4].rotation.set(Ft(.3,-.02,l)+h*.1+f*.5+Math.abs(a.kick)*-.4,a.look+g,a.kick*1.4+g*1.5+u*1.2);for(let L=0;L<4;L++){let F=L<2,N=L&1?1:-1,k=I(N*.2,F?-.12:-.06,F?.12:-.02).applyEuler(o[F?0:1].rotation).add(F?M:T),X=this.foot(L);X.lerp(I(N*.5+.35,.08,F?1.1:-1.2),u);let $=Ji(k,X,.8,.86,I(N*.12,.1,F?-.9:1),I());tn(o[5+L],k,$),tn(o[9+L],$,X)}let R=T.clone().add(I(0,.12,-.3)),C=Ft(Ft(-.35,1.15,l),.02,h)-f*.5-u*.4;for(let L=0;L<4;L++){let F=Math.sin(e*(2.2+l*9)-L*.8)*(.16+p*.02)*(1-h*.6),N=R.clone().add(I(Math.sin(F*(L+1)*.6)*.5,Math.sin(C+(L-1)*(.18+l*.12))*.5,-Math.cos(C+(L-1)*.2)*.5));N.y<.1&&(N.y=.1),tn(o[13+L],R,N),R=N}this.g.updateMatrixWorld(!0),this.headW.setFromMatrixPosition(o[4].matrixWorld)}},Lc=class extends Ic{constructor(t){super();let e=vn(57),n=Array.from({length:12},()=>new _e),s=(u,p,m)=>{let _=he(u.x*6+2,u.y*5+u.z*4);m.set(_>.6?"#9a8f84":_>.35?"#756a66":"#544a4e")},r=(u,p,m)=>{let _=he(u.x*3+u.y*7,u.z*7+4);m.set(_>.6?"#5f5a48":_>.38?"#423c38":"#2a2428"),p.y>.5&&_>.4&&m.set(_>.6?"#7f8a4a":"#55663a")},a=(u,p,m)=>m.set(p.y<-.25?"#4a2f3c":p.y>.7?"#efe3cc":"#c4ae98").multiplyScalar(.86+he(u.x*8,u.z*8)*.24);n[0].add(new ge(1,9,7),Pt(0,.08,0,.75,0,0,.42,.62,.38),s);for(let u=0;u<26;u++){let p=e()*wt,m=-.1-e()*.4,_=I(Math.cos(p)*.36,m,Math.sin(p)*.34);n[0].add(new We(.07+e()*.06,.6+e()*.4,4).translate(0,.25,0),be(_,_.clone().add(I(Math.cos(p)*.12,-1,Math.sin(p)*.12))),e()<.3?"#6a6240":"#3b3236",!0)}let o=n[1],c=(u,p,m,_,g,d)=>{o.add(new Xe(g,g*.92,_,7).rotateZ(Math.PI/2),Pt(u,p,m,0,d,(e()-.5)*.16),r);for(let x of[-1,1])o.add(new Vi(g*.82,7).rotateY(x*Math.PI/2),Pt(u+x*(_/2+.01)*Math.cos(d),p,m-x*(_/2)*Math.sin(d)),"#a08058")};c(0,-.1,.05,1.7,.25,.08),c(-.1,-.05,-.42,1.5,.24,-.12),c(.12,.33,-.1,1.85,.24,.02),c(-.06,.36,-.5,1.35,.2,.15),c(.05,.7,-.24,1.45,.22,-.08);for(let[u,p,m,_,g,d]of[[-.5,-.2,-.95,1.75,-.4,.09],[.45,-.3,.7,1.95,-.2,.1],[.05,-.35,-.1,1.6,-.6,.07],[-.7,0,-1.35,1.05,.1,.07],[.75,-.1,1.3,1.25,-.3,.07]])o.add(Te(d,d*.4,5),be(I(u,.5,p),I(m,_,g)),r),o.add(Te(d*.55,.015,4),be(I(Ft(u,m,.6),Ft(.5,_,.6),Ft(p,g,.6)),I(Ft(u,m,.6)+(m>0?.4:-.4),Ft(.5,_,.6)+.4,g)),r);for(let[u,p,m,_]of[[-.75,.1,.22,.36],[.7,.5,.12,.34],[-.35,.55,.16,.28],[.2,.95,.02,.36],[.85,0,.2,.26],[-.6,.75,-.1,.3],[.45,.1,.32,.24]])o.add(new ge(1,8,5,0,wt,0,1.75),Pt(u,p,m,.3,e()*3,(e()-.5)*.3,_,_*.4,_*.85),a);o.add(new Xi(.62,.05,5,12),Pt(-.38,.22,-.18,0,Math.PI/2,0,.9,1,1),"#b89a62"),o.add(new Xi(.62,.05,5,12),Pt(.42,.22,-.18,0,Math.PI/2,0,.9,1,1),"#b89a62");let l=n[2];l.add(new ge(.2,7,6),Pt(0,-.12,.02,0,0,0,.85,1.35,.9),s),l.add(new ge(1,11,6,0,wt,0,1.7),u=>{let p=Math.atan2(u.z,u.x),m=1+(he(p*2+9,3)-.5)*.5;u.y=u.y*.34+.1-Math.max(0,.3-u.y)*.55,u.x*=.56*m,u.z=u.z*.54*m+.02},a);for(let u=0;u<15;u++){let p=u/15*wt,m=Math.cos(p)*.47,_=Math.sin(p)*.45;l.add(new We(.05,.3+e()*.4,3).translate(0,.15,0),be(I(m,0,_),I(m*.95,-1,_*.95)),e()<.5?"#c4ae98":"#7a5f62",!0)}for(let u of[-1,1])l.add(new ge(.05,5,4),Pt(u*.09,-.17,.19),"#ffcf6a");for(let u of[3,4])n[u].add(Te(.12,.075,5),null,s);for(let u of[5,6]){n[u].add(Te(.075,.055,5),null,s);for(let p=0;p<3;p++)n[u].add(new We(.035,.3,3).translate(0,.12,0),be(I((p-1)*.05,.98,0),I((p-1)*.12,1.9,.2)),"#3a3034",!0)}for(let u of[7,8])n[u].add(Te(.15,.1,5),null,s);for(let u of[9,10])n[u].add(Te(.1,.07,5),null,"#4a4046"),n[u].add(new Pe(.18,.1,.34),Pt(0,.98,.08),"#2a2228");let h=n[11],f=I(0,0,0);for(let u of[I(.05,.8,.04),I(-.05,1.6,0),I(.08,2.35,.06)])h.add(Te(.065,.055,5),be(f,u),r),f=u;h.add(Te(.05,.02,4),be(f,I(.42,2.6,0)),r),h.add(Te(.05,.02,4),be(f,I(-.2,2.78,.1)),r),h.add(new ge(1,7,5,0,wt,0,1.75),Pt(.1,2.3,.1,.3,0,0,.22,.12,.2),a),this.finish(t,n,3.3),this.feet=new Pc([I(-.26,0,.05),I(.26,0,.05)],[[1],[0]])}update(t,e,n,s,r){this.begin(t,n,s);let a=this.pose,o=this.rig.bones,c=this.k,l=a.crouch,h=a.swell,f=a.stun,u=a.slam,p=Cn(0,.6,a.dead),m=Math.hypot(r.x,r.z);this.feet.step(t,n,s,c,r,.3,.4*c,.2*c);let _=Math.sin(e*1.8+n.x)*.03,g=l>.5||h>.5?Math.sin(e*64)*.02*Math.max(l,h):0,d=f*Math.sin(e*11)*.14,x=Math.sin(e*5)*Math.min(1,m)*.07,y=Ft(Ft(.98,.6,l),.3,p)+h*.16-f*.18+_*.5,M=Ft(Ft(.8,1.15,l),1.5,p)-h*.55+f*.25-u*.25,T=I(g+d*.5,y,-.12),S=I(0,Math.cos(M),Math.sin(M)),v=T.clone().addScaledVector(S,.85).add(I(a.kick*.5+x+d,0,0));o[0].position.copy(T).lerp(v,.55),o[0].rotation.set(M-.75,a.look*.3,a.kick*.7+d),o[1].position.copy(v).add(I(-x*.5,.5-p*.1,-.42)),o[1].scale.setScalar(1+h*.42),o[2].scale.set(1+h*.5,1+h*.25,1+h*.5),o[1].rotation.set((M-.8)*.55+_,0,a.kick*1.1+x*1.2+d*1.6+p*.7),o[2].position.copy(v).add(I(a.kick*.3,-.02-l*.08,.42)),o[2].rotation.set(.35+l*.25-u*.5+f*.4,a.look,a.kick*.9+d*1.6+Math.sin(e*1.3)*.05);let b=I(.62+h*.2,Ft(Ft(1.05,1.5,l),.25,p)+h*1.05-u*.75,.72+l*.1+u*.25),R=I(.7+h*.2,Ft(Ft(0,.62,l),.1,p)+h*.95-u*.5,.8+u*.3);o[11].position.copy(R),o[11].rotation.set(Ft(-.05,-.3,l)+u*.5+p*1.3,0,Ft(.02,-.18,l));for(let C=0;C<2;C++){let L=C?1:-1,F=v.clone().add(I(L*.34,-.08,.02)),N=C?b:I(-.42,v.y-.62+l*.1,.62+x),k=Ji(F,N,.55,.6,I(L*.8,-.4,-.5),I());tn(o[3+C],F,k),tn(o[5+C],k,N);let X=T.clone().add(I(L*.2,-.04,0)),$=this.foot(C),q=Ji(X,$,.52,.54,I(L*.35,0,1),I());tn(o[7+C],X,q),tn(o[9+C],q,$)}this.g.updateMatrixWorld(!0),this.headW.setFromMatrixPosition(o[2].matrixWorld)}};var ZA=.7,Wa=.4,Fp=.4,KA={fox:{hp:880,k:1.18,dmg:18,r:.5,a:-1.1,b:1.8,top:1.2,over:3.2,speed:23,rest:.95},big:{hp:2300,k:1.72,dmg:24,r:.72,a:-1.6,b:2.7,top:1.7,over:7.5,speed:25,rest:1.05},cap:{hp:600,k:1.06,dmg:18,r:.62,a:0,b:0,top:1.5,rest:.9,warn:1.1}},Bp=i=>I(Math.sin(i),0,Math.cos(i)),JA=["#dff6f2","#9fdcdc","#5fb0b8"],$A=["#efe3cc","#c4ae98","#7a5f62","#42383a"],Nc=class{constructor(t,e,n){this.C=e,this.kind=n,this.D=KA[n],this.body=n==="cap"?new Lc(t):new Dc(t),this.gleam=new Pr,this.pos=I(),this.vel=I(),this.near=I(),this.on=this.alive=!1,this.body.feet.on=s=>{this.st!=="still"&&Pi(s.x,s.z)<1&&e.splash(s.x,s.z,this.st==="dash"?.7:.35,this.st==="dash"?5:2,3)}}hide(){this.on=this.alive=!1,this.body.g.visible=!1,this.gleam.clear(),this.tellM=this.zone=null}spawn(t,e,{to:n=null,slow:s=1,yaw:r=0,slot:a=0,rise:o=!1}={}){this.on=this.alive=!0,this.hp=this.D.hp,this.pos.set(t,Math.max(0,Jn(t,e)),e),this.vel.set(0,0,0),this.yaw=r,this.to=n,this.slow=s,this.slot=a,this.rise=o?Fp:0,this.side=Math.random()<.5?1:-1,this.flash=0,this.hpT=0,this.lastG=-9+a*.01,this.dullT=0,this.zone=null,this.gleam.clear(),this.set(n?"in":"stalk"),this.body.reset(this.pos,r,this.D.k)}set(t){this.st=t,this.t=0}dist(t,e=this.near){let n=this.D,s=Bp(this.yaw),r=$t((t.x-this.pos.x)*s.x+(t.z-this.pos.z)*s.z,n.a,n.b);return e.set(this.pos.x+s.x*r,0,this.pos.z+s.z*r),Math.hypot(t.x-e.x,t.z-e.z)-n.r}hurt(t,e,n){this.hp-=t,this.hpT=1.5,this.flash=1;let s=Math.cos(this.yaw),r=Math.sin(this.yaw),a=this.body.pose;a.kv+=(e.x*s-e.z*r)*[4,4.6,8,9][n]+Q(-1,1),this.hp<=0&&this.die(e)}stagger(){this.gleam.cut(),this.dropTell(),this.set("stun")}halt(){this.gleam.clear(),this.dropTell(),this.zone=null,this.set("still")}dropTell(){this.tellM&&this.tellM.t<this.tellM.life&&(this.tellM.visible=!1),this.tellM=null}die(t){let{fx:e,world:n,water:s}=this.C,r=this.pos.clone().setY(this.D.top*.7);this.alive=!1,this.gleam.clear(),this.dropTell(),this.zone&&!this.zone.burst&&(this.zone.douse(),this.poolM.visible=!1,e.ash(this.pos.x,this.pos.z,2)),this.set("dead"),this.vel.set(t.x*5,0,t.z*5),n.push(r.x,r.z,4,7),s.drop(r.x,r.z,1,1.2),this.kind==="cap"?(Zt.crumble(),e.burst(qt.chunk,26,r,7,9,1,.22,["#5f5a48","#423c38","#a08058"],19,.5),e.burst(qt.puff,9,r,4,3,.7,.5,$A.slice(0,3),0,2,.7)):(Zt.yelp(),e.burst(qt.leaf,44*this.D.k|0,r,7,8,2,.24,an.slice(1),3,1.5)),this.C.splash(r.x,r.z,1.6,20,7)}up(t){if(!this.on)return;let{C:e,D:n,body:s,gleam:r,pos:a,vel:o}=this,c=s.pose,l=e.hero.pos;this.t+=t;let h=this.t,f=Math.atan2(l.x-a.x,l.z-a.z),u=0,p=0,m=0,_=0,g=14,d=(x,y)=>{let M=Ki(this.yaw,x);return this.yaw+=$t(M,-y*t,y*t),Math.abs(M)};if(this.st==="in"){let x=I(this.to[0]-a.x,0,this.to[1]-a.z),y=x.length()||1,M=this.kind==="cap"?5.2:9.5;x.multiplyScalar(1/y),u=x.x*M,p=x.z*M,d(Math.atan2(x.x,x.z),12),Pi(a.x,a.z)<1.02&&(e.world.push(a.x,a.z,2.6,34*t),this.wk=(this.wk||0)+M*t,this.wk>.9&&(this.wk=0,e.water.drop(a.x,a.z,.9,.9),e.splash(a.x,a.z,.9,9,5.5),Zt.wade())),(y<.5||h>4)&&this.set("stalk")}else if(this.st==="stalk")this.stalk(t,f,d,x=>{u=x.x,p=x.z});else if(this.st==="glow")g=26,m=Math.min(1,.25+r.fill*.85),d(this.cy,7),r.flash&&!this.fl&&(this.fl=!0,Zt.flash()),r.dull&&!this.dullT&&(this.dullT=1),r.step(e.now(),e.coming(this))&&this.go(f);else if(this.st==="dash"){let x=n.speed;g=60,u=this.d.x*x,p=this.d.z*x,this.gone+=x*t,c.dash=pe(c.dash,1,40,t),e.world.push(a.x,a.z,2.2,46*t),e.water.drop(a.x,a.z,.7,.7);for(let y=0;y<3;y++){let M=y&1?1:-1;e.fx.p(qt.drop,a.x+this.d.z*M*.5,.1,a.z-this.d.x*M*.5,this.d.z*M*Q(2,6),Q(3,8),-this.d.x*M*Q(2,6),.55,.11,JA[y],17)}if(Math.random()<.6&&e.fx.p(qt.leaf,a.x,1.2,a.z,Q(-2,2),Q(1,3),Q(-2,2),1.3,.2,an[1+Q(4)|0],3,1.5),!this.hit&&this.dist(l)<.3){let y=Math.sign((l.x-a.x)*this.d.z-(l.z-a.z)*this.d.x)||1;this.hit=e.hurtHero(n.dmg,I(this.d.z*y*.7+this.d.x*.6,0,-this.d.x*y*.7+this.d.z*.6).normalize())}for(let y of e.all())y.alive&&y.kind==="cap"&&y.st!=="in"&&y.dist(a.clone().addScaledVector(this.d,n.b*.5))<n.r+.15&&e.pop(y,this.d);this.gone>=this.len&&(this.set("rest"),e.splash(a.x,a.z,1.3,16,6),e.imp.jolt(.16*n.k))}else if(this.st==="swell"){if(g=26,_=.3+this.zone.fill*.7,d(f,7),Math.random()<t*26){let x=Q(wt);e.fx.p(qt.spark,a.x+Math.cos(x)*1.1,Q(.3,2.6),a.z+Math.sin(x)*1.1,0,Q(1.5,3.5),0,.5,.2,Uc[1+Q(2)|0])}this.zone.burst&&this.set("cast")}else if(this.st==="cast")c.slam=pe(c.slam,h<.4?1:0,h<.4?40:6,t),h>.7&&this.set("rest");else if(this.st==="rest")g=7,h>n.rest*.55&&d(f,4),h>n.rest&&this.set("stalk");else if(this.st==="stun")g=6,m=.35,h>1.55&&this.set("stalk"),Math.random()<t*16&&e.fx.p(qt.leaf,a.x+Q(-.6,.6),n.top+Q(.6),a.z+Q(-.4,.4),Q(-1,1),Q(1,3),Q(-1,1),1.2,.18,an[2+Q(3)|0],3,1);else if(this.st==="dead"&&(g=5,c.dead=Math.min(1,h/.42),h>.75)){this.C.fx.burst(qt.leaf,16,a.clone().setY(.4),3,4,1.4,.2,this.kind==="cap"?["#5f5a48","#7f8a4a","#c4ae98"]:an.slice(1),3,1.5),this.hide();return}if(this.st!=="dash"&&(c.dash=pe(c.dash,0,12,t)),this.st!=="cast"&&(c.slam=pe(c.slam,0,8,t)),c.swell=pe(c.swell,_,this.st==="cast"?30:12,t),c.crouch=pe(c.crouch,m,this.st==="glow"?16:12,t),c.stun=pe(c.stun,this.st==="stun"?1:0,10,t),c.look=pe(c.look,this.st==="stalk"?$t(Ki(this.yaw,f),-.9,.9):0,8,t),o.x=pe(o.x,u,g,t),o.z=pe(o.z,p,g,t),a.x+=o.x*t,a.z+=o.z*t,this.st!=="in"&&this.st!=="dead"&&this.st!=="still"){for(let y of e.all())if(y!==this&&y.alive&&y.st!=="dash"&&this.st!=="dash"&&this.st!=="glow"&&this.st!=="swell"){let M=a.x-y.pos.x,T=a.z-y.pos.z,S=Math.hypot(M,T)||.1,v=this.kind==="big"||y.kind==="big"?3.8:2.6;S<v&&(a.x+=M/S*(v-S)*4*t,a.z+=T/S*(v-S)*4*t)}let x=Math.hypot(a.x/$n,a.z/jn);x>.86&&(a.x*=.86/x,a.z*=.86/x),a.z<-4.2&&(a.z=-4.2)}a.y=Pi(a.x,a.z)>1?Math.max(0,Jn(a.x,a.z)):0,this.rise>0&&(this.rise=Math.max(0,this.rise-t),a.y-=3*(this.rise/Fp)**2),s.update(t,e.now(),a,this.yaw,o)}stalk(t,e,n,s){let{C:r,pos:a}=this,o=r.hero.pos,c=Math.hypot(o.x-a.x,o.z-a.z),l=r.visible(a),h;if(this.kind==="cap"){let f=this.slot*wt/4+.7,u=I($t(o.x+Math.cos(f)*6.6,-9,9),0,$t(o.z+Math.sin(f)*4.4,-4,4.2));l||u.set(a.x*.5,0,-1),h=u.sub(a).setY(0);let p=h.length();h.multiplyScalar(p>.5?1.7/p:0),n(e,3)}else{let f=I(o.x-a.x,0,o.z-a.z).multiplyScalar(1/(c||1)),u=(r.turn(this)?3.9:6.4)*Math.sqrt(this.D.k/1.18);Math.hypot(a.x/$n,a.z/jn)>.8&&this.t>.2&&(this.flip||0)<r.now()&&(this.side*=-1,this.flip=r.now()+.9),h=I(f.z*this.side,0,-f.x*this.side).multiplyScalar(2.7).addScaledVector(f,$t((c-u)*2.4,-3.6,5)),l||h.add(I(-a.x*.6,0,-1-a.z*.6)),n(Math.atan2(h.x+f.x*4,h.z+f.z*4),6)}s(h),this.t>.3&&l&&c<7.6&&r.may(this)&&this.glow(e)}glow(t){if(this.kind==="cap")return this.swell();let{C:e,D:n,pos:s}=this,r=ZA*this.slow,a=Wa*this.slow;this.set("glow"),this.fl=!1,this.dullT=0,this.cy=t,this.lastG=e.now(),this.gleam.start(e.now(),r,a),Zt.fill(r),this.poolM=e.fx.decal(4,s.x,s.z,2.1*Math.sqrt(n.k),"#ff9a30",r+a),e.splash(s.x,s.z,.8,8,3);{this.d=Bp(t);let o=e.hero.pos,c=3,l=I(),h=Math.hypot(o.x-s.x,o.z-s.z)+n.over;for(;c<h&&(l.copy(s).addScaledVector(this.d,c),!(Math.hypot(l.x/$n,l.z/jn)>.84));)c+=.25;this.len=c,this.tellM=e.fx.tell(0,s.x+this.d.x*n.b*.8,s.z+this.d.z*n.b*.8,r+a,{yaw:t,w:.62*n.k,len:c+n.b*.2})}}swell(){let{C:t,pos:e}=this,n=this.D.warn*this.slow;this.set("swell"),this.lastG=t.now(),Zt.swell(n),t.splash(e.x,e.z,.8,8,3),this.zone=t.spore(this,n),this.poolM=t.fx.decal(4,e.x,e.z,2.2,"#8a3cff",n)}go(t){let{C:e,D:n,pos:s}=this;this.gleam.dull||Zt.late(),e.fx.burst(qt.puff,5,s.clone().setY(n.top),2,2,.4,.34,["#8a6a58","#5a4a4c"],-1,2,.3),this.yaw=this.cy,this.set("dash"),this.gone=0,this.hit=!1,this.vel.set(this.d.x*n.speed,0,this.d.z*n.speed),Zt.dash(),e.splash(s.x,s.z,1.2,16,6)}paint(t,e){this.poolM&&this.kind!=="cap"&&(!this.gleam.on||this.gleam.dull)&&(this.poolM.visible=!1,this.poolM=null),this.flash=Math.max(0,this.flash-t*(e?3:14)),this.hpT-=t,Uu(this.body.mat.userData.u,this.gleam,this.st==="swell"?this.zone.fill:0),this.body.mat.userData.u.uFlash.value=this.flash>.3?1:0}},Uc=["#f0dcff","#b266ff","#7a2cf0","#3a1480"],Op={violet:[.78,.2,1.95],fill:[1.9,.62,.1],flash:[3.4,2.5,1.1],dull:[.42,.42,.5]};function Uu(i,t,e=0){if(e>0){i.uLit.value=.12+e*.86,i.uLitC.value.setRGB(...Op.violet),i.uMark.value=1;return}i.uLit.value=t.on?t.fill>=1?1.7:.08+t.fill*.9:0,i.uLitC.value.setRGB(...Op[t.dull?"dull":t.flash?"flash":"fill"]),i.uMark.value=t.on&&!t.dull?1:0}var jA=(i,t)=>{let e=i<3.2?i/4:.8;return t?Math.min(e,Math.max(0,(i-t-1)/2)):e},Fc=class{constructor({x:t,z:e,r:n,r0:s=0,warn:r,stay:a=.6,dmg:o,g:c={hit:!1},src:l=null,boom:h}){Object.assign(this,{x:t,z:e,r:n,r0:s,warn:r,stay:a,dmg:o,g:c,src:l,boom:h,edge:jA(n,s),t:0,burst:!1,out:!1})}inside(t){let e=Math.hypot(t.x-this.x,t.z-this.z);return e<this.r-this.edge&&(!this.r0||e>this.r0+this.edge)}step(t,e,n){return this.t+=t,this.out||this.t>=this.warn+this.stay?(this.out=!0,!1):(!this.burst&&this.t>=this.warn&&(this.burst=!0,this.boom?.(this)),this.burst&&!this.g.hit&&this.inside(e)&&(this.g.hit=n(this.dmg,this)),!0)}douse(){this.burst||(this.out=!0)}get fill(){return Math.min(1,this.t/this.warn)}};var qc=document.getElementById("again"),ve=new fc(document.getElementById("g")),An=new _c(ve),Ae=new mc(ve),Dt=new yc(ve),J=new vc(ve),z=new Ac(ve),He=new wc(document.getElementById("h"),qc);He.resize(ve);var Lr=100,Yc=12e3,Jp=["#e9fdff","#8ff0ff","#3fc3ea","#1c7fc0"],Dr=["#ffe9a0","#ffb038","#ff6a1c","#d92c12"],QA=["#f3dfb4","#c9ab78","#5d3a31","#3a2228"],Ur=["#dff6f2","#9fdcdc","#5fb0b8"],t1=["#fff0b0","#ff9a34","#d8341c"],$p=["#efe3cc","#c4ae98","#8a6a72"],Fr=["#1d6f8c","#7fd6e4","#f2ffff"],zp=["#b3260f","#ff8420","#ffe9a6"],jp=["#3a1480","#8f3cff","#ecd6ff"],kp="#6b4a2c";window.haptic=()=>{};var e1={stop:[.062,.072,.12,.12],shake:[.2,.24,.62,1],haptic:[.35,.45,.9,1],push:[.09,.11,.42,.7],cut:[.8,.95,1.9,2.6],sparks:[9,11,26,40],chunks:[7,8,20,30],light:[12,14,24,80]},se=new Rc({fx:Dt,hud:He,weight:e1,cut:Jp,chunk:QA,mark:["#5fe0ff","#5fd8ff"],light:(...i)=>Ae.flash(...i),haptic:i=>window.haptic(i)}),Ja=2,Gu=1,Hc=.45,A,Qn={stage:0,time:0,took:0};function Gc(i=Qn.stage){Qn.stage=i;for(let t of Ke)t.hide();In.gleam.clear(),A={stage:i,wave:-1,lull:.01,gt:0,gl:-9,gap:1,press:-1,refill:0,heal:0,t:0,hp:Lr,bhp:Yc,slow:1,ph:0,phT:0,dark:0,darkT:0,grey:0,inv:0,over:!1,win:!1,end:null,took:0,time:0,act:null,at:0,combo:0,comboT:0,done:!1,cd:{atk:0,roll:0,q:0,e:0},pop:{},rn:Ja,rt:0,dry:0,dryQ:0,dryAt:-9,vow:!1,late:!1,vowQ:!1,lateQ:!1,stiff:"",back:0,st:i===3?"wait":"off",bt:0,next:0,last:"",form:"",before:"",first:"",link:null,seq:0,jobs:[],trail:[],zones:[],gv:-9,gapV:1,taught:[],kvx:0,kvz:0},me.clear(),se.clear(),J.pos.set(-2.6,0,3.6),J.yaw=Math.PI*.88,J.roll=-1,J.down=0,J.clip=null,J.vel.set(0,0,0);for(let t of J.cloth)t.init=!1;z.pos.set(1.3,0,-1.7),z.yaw=-.62,z.pitch=z.pT=z.kick=z.kv=0,z.hyT=z.nodT=z.drop=z.y=z.lift=z.roll=z.look=0,z.fast=0,z.leaves(1),z.rise=0,z.feetReset(),z.g.visible=i===3,Dt.clear(),qc.style.display="none",He.nums=[],He.lag=1,ts.set(-.3,2.7,-.6),i===3&&(A.lull=0,A.wave=0)}var ts=I(-.3,2.7,-.6),ti=(i,t)=>A.jobs.push([i,t]),Gs=i=>I(Math.sin(i),0,Math.cos(i)),n1=()=>{Lu(),Zt.tap(),Qn.time=Qn.took=0,Gc(A.win?0:Qn.stage)},me=new Ec({keys:{KeyJ:"atk",Space:"roll",ShiftLeft:"roll",KeyQ:"q",KeyK:"q"},buffer:{atk:.44,q:.4,roll:()=>A.rn?Hc:.2},hold:{act:"atk",key:"KeyJ"},hit:(i,t)=>He.hit(i,t),again:qc,restart:n1,over:()=>A.over,pressed:i=>{A.over||(i==="q"&&(A.vowQ=A.cd.q<=0,A.vowQ||Hp("dryQ")),i==="roll"&&(A.vow=A.rn>0,A.vow||Hp()))},clock:()=>A.gt,wake:Lu,mute:Dp,mode:()=>{}});addEventListener("resize",()=>{ve.resize(),He.resize(ve)});addEventListener("orientationchange",()=>setTimeout(()=>{ve.resize(),He.resize(ve)},250));function Hp(i="dry"){A[i]=1,A.t-A.dryAt>.25&&(A.dryAt=A.t,Zt.dry())}function Qp(){let i=me.move();return i&&I(i[0],0,i[1])}var Oc=I();function Vc(i){let t=Gs(z.yaw),e=$t((i.x-z.pos.x)*t.x+(i.z-z.pos.z)*t.z,-1.75,2.1);return Oc.set(z.pos.x+t.x*e,0,z.pos.z+t.z*e),Math.hypot(i.x-Oc.x,i.z-Oc.z)-.85}var In={boss:!0,D:{top:2.1},pos:z.pos,near:Oc,gleam:new Pr,dist:Vc,get alive(){return A.stage===3&&A.bhp>0&&A.st!=="rise"}},Ke=[],di=()=>[...Ke,In].filter(i=>i.alive),Vu=4.6,es=5.2,i1=Math.cos(Math.PI/3),Gp=[.7,.7,1.4],s1=(i,t,e)=>(t*=Math.sin($i),(i*e.x+t*e.z)/(Math.hypot(i,t)*e.length()||1)),Ka=(i,t)=>{if(!i.gleam.on||i.boss&&A.st!=="tell_charge")return!1;let e=i.D,n=i.boss?A.cd0:i.d,s=t.x-i.pos.x,r=t.z-i.pos.z,a=s*n.x+r*n.z,o=i.boss?1.75:Math.max(.62*e.k,e.r+.3);return a>0&&a<(i.boss?A.cl+3.7:i.len+e.b+e.r+.3)&&Math.abs(s*n.z-r*n.x)<o};function Wu(i=Vu,t=null,e=!1){let n=null;for(let s of di()){let r=s.dist(J.pos),a=!e&&r>=es&&s.gleam.fits(A.press)&&Ka(s,J.pos),o=s.gleam.flash&&(r<es||a);if(!o&&r>=(s.gleam.on?Math.max(i,es):i))continue;let c=s.near.x-J.pos.x,l=s.near.z-J.pos.z,h=t?s1(c,l,t):0,f=o&&!e?0:t&&h>=i1?1:2,u=e&&f===1?-h:r;(!n||f<n.rank||f===n.rank&&u<n.k)&&(n={t:s,d:r,k:u,rank:f,off:!!t&&f===2,lane:a,near:s.near.clone()})}return n}var qu=i=>(i.dist(J.pos)<es||Ka(i,J.pos))&&(A.act==="atk"&&!A.done&&i.gleam.fits(A.press)||me.buf.atk>0&&i.gleam.fits(me.at.atk)),tm=i=>A.inv<.45&&(A.zones.some(t=>!t.g.hit&&t.t>t.warn-.45&&(t.inside(J.pos)||t.inside(i.near)))||Ke.some(t=>t!==i&&t.alive&&t.dist(J.pos)<6&&(t.st==="dash"||t.gleam.on&&t.gleam.t1<A.gt+.45))),em=i=>{let t=i.near,e=t.x-J.pos.x,n=t.z-J.pos.z,s=Math.hypot(e,n);return s>1.9&&Ke.some(r=>{if(r===i||!r.alive)return!1;let a=r.pos.x-J.pos.x,o=r.pos.z-J.pos.z,c=(a*e+o*n)/s;return c>0&&c<s+.5&&Math.abs(a*n-o*e)/s<(r.kind==="big"?2:1.4)})},r1=()=>{let i=J.pos.clone();return A.act==="roll"&&i.addScaledVector(A.rd,13.2*(.4-A.at)*.5),A.act==="atk"&&A.at<Nr[A.combo].hit&&i.addScaledVector(A.rd,A.lunge*(1-A.at/Nr[A.combo].hit)),i.x+=A.kvx/7,i.z+=A.kvz/7,xs(i,.95),i},a1=i=>{if(!i.gleam.flash||!i.gleam.fits(A.gt))return!1;let t=i.dist(J.pos);if(tm(i)||A.act==="roll"&&A.at<.28||em(i))return!1;let e=r1();return(t<es-.5||Ka(i,J.pos))&&(i.dist(e)<es-.5||Ka(i,e))},Vs=(i,t)=>{let e=I(t.x-i.x,0,t.z-i.z),n=e.length()||1;return e.multiplyScalar(1/n)};function xs(i,t){let e=Math.hypot(i.x/$n,i.z/jn);return e>t?(i.x*=t/e,i.z*=t/e,!0):!1}var Vp=["glow","swell","dash"];function nm(i,t,e,n,s){if(!i.alive||A.over)return;if(e=Math.round(e*Q(.93,1.07)),!i.boss){se.hit(t,{dmg:e,at:n,dir:s,body:Vp.includes(i.st)?null:i.pos,flip:A.combo&1,extra:()=>Dt.burst(i.kind==="cap"?qt.puff:qt.leaf,[6,7,18,26][t],n,5+t,5,i.kind==="cap"?.5:1.5,i.kind==="cap"?.22:.2,i.kind==="cap"?$p:an.slice(1),3,1.6)}),i.hurt(e,s,t),Vp.includes(i.st)||(i.pos.addScaledVector(s,[.14,.16,.28,.4][t]/i.D.k),xs(i.pos,.92));return}A.bhp=Math.max(0,A.bhp-e);let r=!["charge","half","tell_charge","tell_spear","tell_stomp"].includes(A.st);In.flash=1,se.hit(t,{dmg:e,at:n,dir:s,body:r?z.pos:null,flip:A.combo&1,extra:()=>{Dt.burst(qt.leaf,[6,7,20,34][t],z.headW.clone().lerp(n,.45),4.5+t,5,1.6,.2,an.slice(2),3.2,1.6),A.ph>.5&&Dt.burst(qt.flame,[4,5,14,18][t],n,4,5,.45,.45,Dr.slice(1),-3,2)}}),r&&xs(z.pos,.74);let a=Math.sign(s.x*Math.cos(z.yaw)-s.z*Math.sin(z.yaw))||1;z.kv+=-a*[2.2,2.6,6.5,8][t],t>1&&(z.pv+=1.6)}function o1(i,t,e){for(let s of Dt.arcs)s.visible&&s.t<.12&&s.material.uniforms.uC.value.set("#ff9a2e");i.boss?t.lerp(z.headW,.5):t.lerp(i.pos.clone().setY(t.y),.4);let n=Math.round((i.boss?640:420)*Q(.95,1.05));se.cut({dmg:n,at:t,dir:e,body:i.pos,c:t1,extra:()=>{Ae.push(t.x,t.z,7,13),An.drop(t.x,t.z,1.8,2)}}),A.keep=.5,i.boss?(i.gleam.cut(),A.bhp=Math.max(0,A.bhp-n),In.flash=1,Zc(),A.link=null,en("rest"),A.dur=1.9,z.nodT=.7,z.hyT=-1.1,z.pT=.1,z.pv+=5,z.kv+=9,Dt.burst(qt.leaf,50,z.headW,8,7,2,.24,an.slice(2),3,1.5)):(i.stagger(),i.hurt(n,e,3)),A.cd.roll=0,A.rn<Ja&&(A.rn++,A.back=1),A.cd.q=0,A.refill=.55,ti(.42,()=>{A.pop.q=1,Zt.ready()})}var Zc=()=>{for(let i of Dt.tells)i.zone||(i.visible=!1)},Yu=()=>{for(let i of A.zones)i.out=!0,Dt.ash(i.x,i.z,i.r);A.zones=[]};function Zu(i){let t=new Fc(i);return Dt.tell(t.r0?2:1,t.x,t.z,t.warn,{r:t.r,r0:t.r0,zone:t}),A.zones.push(t),t}var l1=i=>{A.zones=A.zones.filter(t=>{let e=t.step(i,J.pos,(n,s)=>Wc(n,Vs(I(s.x,0,s.z),J.pos)));if(!e)Dt.ash(t.x,t.z,t.r);else if(t.burst&&Math.random()<i*9*t.r){let n=Q(wt),s=Math.sqrt(Q(t.r0*t.r0,t.r*t.r));Dt.p(qt.puff,t.x+Math.cos(n)*s,.1,t.z+Math.sin(n)*s,0,Q(1,2.6),0,.45,.22,Uc[1+Q(3)|0],0,1,.3)}return e})};function im(i){let{a:t=-1.75,b:e=2.1,top:n,k:s=2.4}=i.D,r=Gs(i.boss?z.yaw:i.yaw),a=i.boss?80:40*s|0,o=i.boss?3.4:n*1.5;for(let c=0;c<a;c++){let l=Q(t,e),h=Q(.2,o),f=Q(wt),u=Q(3,8),p=I(i.pos.x+r.x*l,h,i.pos.z+r.z*l).addScaledVector(zs,-2.5);Dt.p(c%3?qt.chunk:qt.spark,p.x,p.y,p.z,Math.cos(f)*u,Q(2,8),Math.sin(f)*u,Q(.35,.7),Q(.16,.3),c1[c%4],15,1)}Ae.flash(I(i.pos.x,n+1,i.pos.z+1),"#ff9a30",40,.2)}var c1=["#ff9a2e","#ffc25a","#ff7a14","#ffe6a8"];function h1(i,t,e){let n=i.gleam.dull?null:()=>im(i);i.gleam.clank(),se.clank({at:t,dir:e,shed:n}),me.drop("atk"),A.act="clank",A.at=0,J.play("clank"),A.kvx=-e.x*4,A.kvz=-e.z*4}function u1(i){let t=i.gleam;!t.on||t.dull||A.gt>=t.tf||i.dist(J.pos)>=es&&!Ka(i,J.pos)||(t.clank(),im(i),Zt.clank())}function f1(i,t,e,n){for(let s of di()){if(s.dist(J.pos)>=2.1)continue;let r=s.near.clone(),a=Vs(J.pos,r);if(Math.hypot(r.x-J.pos.x,r.z-J.pos.z)>.6&&a.x*i.x+a.z*i.z<-.15)continue;let o=J.pos.clone().lerp(r,.8);o.y=s.boss?n:s.D.top;let c=s.gleam.judge(A.press);c==="cut"?o1(s,o,a):c==="clank"?h1(s,o,a):nm(s,t,e,o,a)}}function fn(i,t,e,n,s=5){let r=I(i,.1,t);Dt.burst(qt.drop,n,r,e*2.6,s,.75,.09,Ur,17,.3),An.drop(i,t,.35+e*.4,.35+e*.5)}function Wc(i,t){return A.inv>0||A.over||A.hp<=0?!1:(A.hp=Math.max(0,A.hp-i),A.took++,A.inv=.95,se.took(i,J.pos,t),A.act="hurt",A.at=0,J.clip=null,J.roll=-1,A.kvx=t.x*9,A.kvz=t.z*9,A.darkT=0,fn(J.pos.x,J.pos.z,1,18),Qn.took++,A.hp<=0&&(A.over=!0,A.time=Qn.time,A.slow=.3,ti(.35,()=>{A.slow=1,Zt.lose()}),ti(.8,()=>{rm(),d1()}),ti(1.5,sm),me.letGo(),me.drop("roll"),me.drop("q")),!0)}function d1(){Zc(),Yu(),A.trail=[];for(let i of Ke)i.alive&&i.halt();A.stage===3&&(en("still"),In.gleam.clear(),A.link=null,z.fast=0,z.nodT=z.hyT=z.pT=z.drop=z.lift=0)}var sm=()=>{He.retry(A.win),qc.style.display="block"},rm=()=>{A.end={win:A.win,time:A.time,took:Qn.took,left:A.stage===3?A.bhp/Yc:null,t:0}},Nr=[{hit:.062,fx:.03,chain:.19,end:.3,dmg:46},{hit:.062,fx:.03,chain:.2,end:.32,dmg:52},{hit:.15,fx:.1,chain:.43,end:.52,dmg:128}];function p1(i){let t=A.act,e=me.buf,n=t==="atk"?Nr[A.combo]:null;if(A.over||t==="hurt"||t==="clank"||(n||t==="q")&&!(i&&A.done))return null;let s=n?n.chain-A.at:t==="roll"?.4-A.at:t==="q"?.62-A.at:0,r=(a,o)=>e[a]>0&&o<e[a];return r("roll",Math.max(A.cd.roll,t==="roll"?s:0))?"roll":!zc()&&r("q",Math.max(A.cd.q,n?0:s))?"q":r("atk",s)?["a1","a2","a3"][A.comboT>s?(A.combo+1)%3:0]:null}var zc=()=>me.buf.roll>0&&A.rn>0,am=()=>A.vow&&me.buf.roll>0,om=()=>A.vowQ&&me.buf.q>0;function Fu(i){A.act=i,A.at=0,A.done=A.fxd=!1}function m1(i){let t=zc()&&A.cd.roll>0,e=(...d)=>d.includes(A.act)||d.includes(A.stiff),n=am()&&e("hurt")?me.buf.roll:0,s=om()&&(zc()||e("hurt","roll"))?me.buf.q:0;A.stiff=A.act,me.step(i);let r=me.buf;s&&(r.q=s),n&&(r.roll=n);for(let d in A.cd)A.cd[d]>0&&(A.cd[d]-=i,A.cd[d]<=0&&(d==="q"||d==="e")&&(A.pop[d]=1,Zt.ready()));t&&A.cd.roll<=0&&(r.roll=Math.max(r.roll,1e-6)),A.rn<Ja?(A.rt+=i,A.rt>=Gu&&(A.rt=0,A.rn++)):A.rt=0,A.inv-=i,A.comboT-=i,A.at+=i;let a=A.over?null:Qp(),o=r.atk>0&&di().some(qu);o&&(r.atk=Math.max(r.atk,.06));let c=A.act,l=c==="atk"?Nr[A.combo]:null,h=!c||l&&(A.at>l.chain||o&&A.done),f=h||c==="atk";if(!A.over){if(r.roll>0&&A.rn>0&&A.cd.roll<=0&&(f||c==="clank"||c==="q"&&A.done)){r.roll=0,A.late&&(A.late=!1,me.down.roll=0),Fu("roll"),A.rn--,A.cd.roll=A.rn?Hc:Math.max(Hc,Gu-A.rt);let d=a?a.clone().normalize():Gs(J.yaw);J.yaw=Math.atan2(d.x,d.z),A.rd=d,A.inv=Math.max(A.inv,.36),J.clip=null,Zt.roll(),fn(J.pos.x,J.pos.z,.8,14,3.5),h=!1}else if(r.q>0&&A.cd.q<=0&&f&&!zc()){r.q=0,A.lateQ&&(A.lateQ=!1,me.down.q=0),Fu("q"),A.cd.q=4.5,J.play("q");let d=Wu(13,a,!0);if(d){let x=Vs(J.pos,d.near);J.yaw=Math.atan2(x.x,x.z)}Dt.decal(3,J.pos.x,J.pos.z,2,"#8ff0ff",.6),A.darkT=.55,A.keep=1.4,Zt.qc(),h=!1}else if(r.atk>0&&h){A.press=me.at.atk,A.combo=A.comboT>0?(A.combo+1)%3:0,r.atk=0,Fu("atk");let d=Nr[A.combo];A.comboT=d.end+.34,J.play(["a1","a2","a3"][A.combo]);let x=Wu(a?Vu:13,a),y=a?a.clone().normalize():Gs(J.yaw);x&&(x.lane||x.d<(x.t.gleam.on?es:Vu))?(y=Vs(J.pos,x.near),A.air=x.off,A.leap=x.lane,A.lunge=$t(x.d-(x.t.boss?.55:x.t.kind==="big"?1.6:1.1),0,x.lane?99:x.off?Gp[A.combo]:x.t.gleam.on?4.6:[1.9,1.7,3][A.combo])):(A.air=!0,A.leap=!1,A.lunge=Gp[A.combo]),A.gone=0,J.yaw=Math.atan2(y.x,y.z),A.rd=y,Zt.swing(A.combo),h=!1}}let u=0,p=0,m=Gs(J.yaw),_=A.act;if(_==="roll"){let d=A.at/.4;J.roll=Math.min(1,d);let x=13.2*(1-d*.62);u=A.rd.x*x,p=A.rd.z*x,Math.random()<i*60&&Dt.p(qt.drop,J.pos.x+Q(-.3,.3),.1,J.pos.z+Q(-.3,.3),-u*.2,Q(2,4),-p*.2,.5,.09,Ur[1],15),d>=1&&(A.act=null,J.roll=-1)}else if(_==="atk"){let d=Nr[A.combo],x=A.combo===2;if(A.at<d.hit&&(u=A.rd.x*A.lunge/d.hit,p=A.rd.z*A.lunge/d.hit),A.leap&&g1(i,d),A.air&&di().forEach(u1),!A.fxd&&A.at>=d.fx){A.fxd=!0;let y=J.pos.clone();y.y=1.35,x?Dt.arc(y.addScaledVector(m,-.2).add(I(0,.4,0)),J.yaw,{a0:-1.7,a1:1.75,r0:1.1,r1:4.6,c:"#5fe0ff",rz:Math.PI/2-.28,life:.28}):Dt.arc(y,J.yaw,{a0:A.combo?-1.75:1.75,a1:A.combo?1.75:-1.75,r0:1.25,r1:3.5,c:"#5fd8ff",rz:A.combo?-.42:.4,rx:-.24,life:.2})}if(!A.done&&A.at>=d.hit){A.done=!0;let y=J.pos.clone().addScaledVector(m,1.5);Ae.push(y.x,y.z,3,4+A.combo*2),f1(m,A.combo,d.dmg,x?1.7:1.9),x?(y.addScaledVector(m,.7),se.mark(!0,y.x,y.z),fn(y.x,y.z,2.2,26,9),Dt.wall(1,y.x,y.z,{r0:.3,r1:2.7,h:1.5,w:12,life:.4,pal:Fr,lean:.25}),se.jolt(.3),An.drop(y.x,y.z,1.4,1.6)):(se.mark(!1,y.x+m.x*.4,y.z+m.z*.4,J.yaw+(A.combo?.35:-.35)),fn(y.x,y.z,.9,12,4.5))}A.act!=="atk"||(A.at>d.end?A.act=null:A.at>d.chain&&a&&(A.act=null,J.clip=null))}else if(_==="q"){if(A.at<.28){let d=Math.random()*wt,x=Q(1.6,3);Dt.p(qt.spark,J.pos.x+Math.cos(d)*x,Q(.2,1.6),J.pos.z+Math.sin(d)*x,-Math.cos(d)*x*6,1,-Math.sin(d)*x*6,.16,.25,Jp[1])}!A.done&&A.at>=.28&&(A.done=!0,A.darkT=0,x1(m)),(A.at>.62||A.at>.5&&a)&&(A.act=null,J.clip=null)}else _==="clank"?A.at>.15&&(A.act=null):_==="hurt"?A.at>.34&&(A.act=null):a&&(u=a.x*6.1,p=a.z*6.1,J.yaw+=Ki(J.yaw,Math.atan2(a.x,a.z))*(1-Math.exp(-22*i)));if(A.hp<=0&&(J.down=pe(J.down,1,7,i)),A.kvx*=Math.exp(-7*i),A.kvz*=Math.exp(-7*i),(_!=="atk"||!A.leap)&&J.vel.set(pe(J.vel.x,u,_?60:20,i),0,pe(J.vel.z,p,_?60:20,i)),J.pos.x+=(J.vel.x+A.kvx)*i,J.pos.z+=(J.vel.z+A.kvz)*i,xs(J.pos,.95),_!=="roll")for(let d of di()){let x=d.dist(J.pos),y=d.boss?.35:d.kind==="big"?1.6:1;if(x<y&&d.st!=="dash"){let M=Vs(d.near,J.pos);J.pos.addScaledVector(M,Math.min(y-x,9*i)),xs(J.pos,.95),!d.boss&&d.st!=="glow"&&d.st!=="swell"&&d.st!=="cast"&&d.pos.addScaledVector(M,-Math.min(y-x,12*i))}}let g=Math.hypot(J.vel.x,J.vel.z);if(A.wk=(A.wk||0)+g*i,A.wk>.85){A.wk=0,An.drop(J.pos.x,J.pos.z,.3,.42);for(let d=0;d<3;d++)Dt.p(qt.drop,J.pos.x,.08,J.pos.z,Q(-1.4,1.4)-m.x,Q(1.6,3),Q(-1.4,1.4)-m.z,.4,.07,Ur[d],14);Ae.push(J.pos.x,J.pos.z,1,.8)}}function g1(i,t){let e=A.at<t.hit?Math.min(A.lunge/t.hit,(A.lunge-A.gone)/i):0;A.gone+=e*i,J.vel.set(A.rd.x*e,0,A.rd.z*e),e&&(fn(J.pos.x,J.pos.z,.6,6,3.5),An.drop(J.pos.x,J.pos.z,.6,.6))}function x1(i){Zt.q(),se.jolt(.45),window.haptic(.6);let t=J.pos.clone().addScaledVector(i,.7),e=J.yaw,n=14;Ae.flash(t.clone().addScaledVector(i,3).setY(2.2),"#7fe4ff",110,.4);for(let a of[-1,1])Dt.wall(0,t.x,t.z,{yaw:e,w:n,h:3.9,lean:a*.75,life:.4,pal:Fr,fast:6.5}),Dt.wall(0,t.x,t.z,{yaw:e,w:n,h:1.9,lean:a*1.7,life:.34,pal:Fr,fast:6});let s=t.clone();s.y=1.9;for(let a=0;a<2;a++)Dt.arc(s.clone().addScaledVector(i,-.6-a*1.3),e,{a0:-1.45,a1:1.45,r0:.9-a*.3,r1:4-a*.7,c:"#6fe6ff",rz:Math.PI/2,life:.5,vel:i.clone().multiplyScalar(27)});Dt.arc(s.clone().setY(1),e,{a0:1.9,a1:-1.9,r0:2.6,r1:4.4,c:"#49c4f0",life:.24});for(let a=0;a<12;a++)ti(a*.018,()=>{let o=t.clone().addScaledVector(i,a*1.15);Pi(o.x,o.z)>1||(fn(o.x,o.z,1.3,9,11),Ae.push(o.x,o.z,3,6),An.drop(o.x,o.z,.8,-1.5))});Dt.decal(1,t.x+i.x*6.4,t.z+i.z*6.4,1.1,"#5fe0ff",2.8,e+Math.PI/2,1);let r=Dt.decal(1,t.x+i.x*6,t.z+i.z*6,6.6,"#5fe0ff",2.8,e-Math.PI/2,.8);r.position.y=.05;for(let a of di()){let o=a.dist(t),c=a.near.clone(),l=(c.x-t.x)*i.x+(c.z-t.z)*i.z,h=Math.abs((c.x-t.x)*i.z-(c.z-t.z)*i.x);o<13&&l>-1.5&&h<(a.boss?2.6:1.9)&&ti($t(o/30,.01,.4),()=>{a.dist(J.pos);let f=a.near.clone();f.y=a.boss?2.1:a.D.top,a.boss&&f.addScaledVector(i,-.5),nm(a,2,330,f,i),fn(f.x,f.z,2,26,12)})}}var Xu=i=>{let t=null;for(let e of Ke)e.alive&&e.st==="stalk"&&e.kind==="cap"===i&&(!t||e.lastG<t.lastG)&&(t=e);return t},$a={hero:J,turn:i=>!Ke.some(t=>t!==i&&t.gleam.on)&&Xu(i.kind==="cap")===i,fx:Dt,water:An,world:Ae,imp:se,splash:fn,hurtHero:Wc,now:()=>A.gt,all:()=>Ke,coming:qu,may:A1,visible(i){let[t,e]=ve.px(I(i.x,1,i.z)).map(a=>a*He.k),n=innerWidth,s=innerHeight,r=s>700?1.3:1;return t>40&&t<n-40&&e>30&&e<s-14&&!(e>s-200*r&&t>n-205*r)&&!(e>s-130*r&&t<190*r)},pop(i,t){fn(i.pos.x,i.pos.z,2.4,26,10),se.jolt(.5),Dt.wall(1,i.pos.x,i.pos.z,{r0:.4,r1:3,h:2,w:14,life:.4,pal:["#6a4a52","#c4ae98","#fff3dc"],lean:.3}),Dt.burst(qt.puff,16,i.pos.clone().setY(1.2),8,5,.8,.6,$p,0,2,.8),i.hurt(9999,t,3)},spore(i,t){let e=J.pos.clone();xs(e,.93);let n=lm();A.taught[A.stage]=!0;let s=Zu({x:e.x,z:e.z,r:_1,warn:t,dmg:i.D.dmg,src:i,boom:r=>{Zt.spore(),fn(e.x,e.z,r.r*.7,22,8),Dt.wall(1,e.x,e.z,{r0:r.r*.55,r1:r.r,h:1.7,w:20,life:.4,pal:jp,lean:.1}),Dt.burst(qt.puff,18,e.clone().setY(.4),r.r*2.2,5,.7,.5,Uc.slice(1),1,2,.7),Ae.push(e.x,e.z,r.r+1.5,6),Ae.flash(e.clone().setY(1.5),"#a05cff",40,.3),se.jolt(.25)}});return s.learn=n,s}},_1=3.1;for(let i of["fox","fox","cap","cap","cap","cap","big"])Ke.push(new Nc(ve,$a,i));var v1=.65,lm=()=>A.stage<2&&!A.taught[A.stage];function A1(i){if(A.over||A.lull>0||A.gt-Math.max(A.gl,A.gv)<v1)return!1;let t=A.stage===2?2:1,e=A.zones,n=lm();if(e.some(o=>o.learn))return!1;if(i.kind==="cap")return e.length>=t||A.gt-A.gv<A.gapV||i!==Xu(!0)||n&&Ke.some(o=>o.alive&&(o.gleam.on||o.st==="dash"))?!1:(A.gv=A.gt,A.gapV=A.stage===2?Q(1.1,1.9):Q(2.4,3.2),i.slow=n?1.5:1,!0);let s=Ke.filter(o=>o.gleam.on).length,r=A.gt-A.gl;if(s>=t||r<A.gap)return!1;let a=i.dist(J.pos);return a<es+2.4&&r<A.gap+3&&Ke.some(o=>o!==i&&o.alive&&o.st!=="in"&&o.dist(J.pos)<a)||r<A.gap+.8&&i!==Xu(!1)?!1:(A.gl=A.gt,A.gap=A.stage===2?Q(1.1,3.2):A.stage?Q(2,2.7):Q(1.75,2.4),!0)}var[Bu,Wp,Ou,Xp,y1,M1,S1]=Ke,qp=4.4;function b1(i){let t=null;for(let e=0;e<24;e++){let n=e/24*wt,s=J.pos.x+Math.sin(n)*qp,r=J.pos.z+Math.cos(n)*qp,a=Math.abs(Ki(J.yaw,n))+($a.visible(I(s,0,r))?0:9)+(Math.hypot(s/$n,r/jn)<.8&&r>-4?0:99);(!t||a<t.q)&&(t={q:a,a:n,x:s,z:r})}i.spawn(t.x,t.z,{yaw:t.a+Math.PI,slot:(Math.PI/2-t.a-.7)/(wt/4),rise:!0}),i.up(.001),fn(t.x,t.z,1.6,22,8),Ae.push(t.x,t.z,4,7),A.gl=A.gt-.1}var Yp=[[()=>{Bu.spawn(2.6,-.6,{slow:2,yaw:-.7}),A.gap=0,A.gl=A.gt-.1},()=>b1(Ou),()=>{Bu.spawn(-17,1,{to:[-6,-1.6],yaw:1.5}),Wp.spawn(17,0,{to:[6.4,-1],yaw:-1.5,slot:1})}],[()=>{Ou.spawn(16.5,-2,{to:[7.6,-2.4],yaw:-1.5,slot:3}),Xp.spawn(-16.5,-2,{to:[-7.2,-2],yaw:1.5,slot:2}),Bu.spawn(18.5,2,{to:[5.5,.6],yaw:-1.5,slot:0}),Wp.spawn(-19,2,{to:[-5.5,.8],yaw:1.5,slot:1})}],[()=>{Ou.spawn(16,-3,{to:[6.4,-3.2],slot:3}),Xp.spawn(-16,-3,{to:[-6.4,-3],slot:2}),y1.spawn(17,3,{to:[7,2.6],slot:0}),M1.spawn(-17,3,{to:[-6.8,2.8],slot:1}),S1.spawn(20,-1,{to:[5,-1],yaw:-1.5})}]];function w1(i){if(!(A.over||A.stage===3)){if(A.lull>0){if(A.lull-=i,A.lull<=0){if(A.gl=A.gt+.3,A.gap=.6,A.next3){let t=A.stage+1;if(A.next3=!1,Qn.stage=A.stage=t,A.wave=0,A.rn=Ja,A.rt=0,A.cd.roll=Math.min(A.cd.roll,Hc),t===3)return E1()}else A.wave++;Yp[A.stage][A.wave]()}return}if(!Ke.some(t=>t.alive)){if(A.wave<Yp[A.stage].length-1){if(A.stage===0&&A.wave===1){if(A.zones.length)return;A.heal=Lr}A.lull=.9;return}A.lull=1.9,A.next3=!0,A.slow=.35,ti(.2,()=>{A.slow=1}),ti(.45,()=>{Zt.gust(),A.heal=Lr;for(let t=0;t<70;t++)Dt.p(qt.leaf,Q(-17,-8),Q(.4,6),Q(-6,7),Q(13,24),Q(-.5,2),Q(-1.5,1.5),Q(1.1,2),.26,an[1+Q(5)|0],.8,.25);Ae.push(-9,0,14,10)})}}}function E1(){z.g.visible=!0,z.rise=-8,en("rise"),He.lag=1,Zt.gust()}var en=i=>{A.st=i,A.bt=0,A.bd=!1},Xa=(i,t,e)=>{let n=Ki(z.yaw,i);return z.yaw+=$t(n,-t*e,t*e),Math.abs(n)},gs=I(),Ya={\uBC1C\uBC1C:["stomp","stomp"],\uBC1C\uB3CC:["stomp","charge"],\uB3CC\uBC1C:["charge","stomp"],\uB3CC\uB3CC:["charge","charge"],\uB545\uBFD4:["spear"]},T1={\uBC1C\uBC1C:[3,3],\uBC1C\uB3CC:[3,3],\uB3CC\uBC1C:[2,2],\uB3CC\uB3CC:[1,1],\uB545\uBFD4:[.5,.5]},Ku={stomp:.6-.3,charge:.3,turn:7};function R1(){let i=Vc(J.pos),t=$a.visible(z.pos);if(A.phT)return C1(i,t);let e=["charge","stomp","spear"].filter(s=>s!==A.last),n=A.seq===0?"charge":A.seq===1?"stomp":A.seq===2?"spear":i<2.4&&e.includes("stomp")&&Math.random()<.6?"stomp":i>6&&e.includes("charge")&&Math.random()<.6?"charge":e[Q(e.length)|0];if(A.seq++,n!=="stomp"&&!t){if(A.last==="stomp"){A.seq=Math.max(A.seq-1,0);return}n="stomp"}A.last=n,Kc(n)}function C1(i,t){let e=A.form?Object.keys(Ya).filter(a=>a!==A.form&&Ya[a][0]!==A.last&&(t||Ya[a][0]==="stomp")):["\uBC1C\uBC1C"];if(!e.length)return;let n=e.map(a=>T1[a][i<2.4?1:0]),s=Q(n.reduce((a,o)=>a+o,0)),r=0;for(;r<e.length-1&&(s-=n[r])>0;)r++;cm(e[r])}function cm(i){A.before=A.form,A.form=i,A.first=A.last=Ya[i][0],A.link=Ya[i][1]||null,Kc(A.first)}function Zp(i){return A.link?(en("link"),A.dur=Ku[i],z.nodT=-.25,z.hyT=-1,z.pT=-.1,z.drop=-.5,!0):!1}function P1(){let i=A.link;if(A.link=null,z.drop=0,i==="charge"&&!$a.visible(z.pos)){let t=A.first==="stomp"?"\uBC1C\uBC1C":"\uB3CC\uBC1C";if(t===A.before)return hm(A.first);A.form=t,i="stomp"}A.last=i,Kc(i)}function hm(i){i==="stomp"?(en("stomp"),A.bt=Ku.stomp,z.pT=0,z.hyT=-.4):(en("rest"),A.dur=A.phT?1.25:1.6,z.nodT=.55,z.hyT=-1.2,z.pT=0)}var Ir={near:4.4,disc:5.2,in:3.5,out:8.2,warn:1.05,dmg:26},zu={r:1.7,warn:.82,dmg:16};function Kc(i){en("tell_"+i),i!=="stomp"&&Zt.tell();let t=A.phT?.85:1,e=.8*t;if(i!=="stomp"&&(In.gleam.start(A.gt,e,Wa),Zt.fill(e)),i==="charge"){A.dur=e+Wa;let n=Vs(z.pos,J.pos);A.cy=Math.atan2(n.x,n.z);let s=4,r=I();for(;s<26&&(r.copy(z.pos).addScaledVector(n,s),!(Math.hypot(r.x/$n,r.z/jn)>.82));)s+=.3;A.cl=Math.max(s,5),A.cd0=n,Dt.tell(0,z.pos.x,z.pos.z,A.dur,{yaw:A.cy,w:1.75,len:A.cl+1.4}),z.nodT=.75,z.hyT=-1.5,z.pT=-.12}if(i==="stomp"){A.dur=Ir.warn*t,A.c0=z.pos.clone();let n=Math.hypot(J.pos.x-A.c0.x,J.pos.z-A.c0.z)<Ir.near;Zt.swell(A.dur),A.zone=Zu({x:A.c0.x,z:A.c0.z,r:n?Ir.disc:Ir.out,r0:n?0:Ir.in,warn:A.dur,dmg:Ir.dmg,src:In}),z.pT=.42,z.hyT=-.3}i==="spear"&&(A.dur=e+Wa,z.hyT=-.9,z.nodT=.5,z.pT=-.2)}function I1(i){A.bt+=i,gs.set(0,0,0);let t=A.bt,e=Math.atan2(J.pos.x-z.pos.x,J.pos.z-z.pos.z);if(A.st==="off"||A.st==="still")return;if(A.bhp<=0&&A.st!=="dead")return D1();let n=In.gleam;n.flash&&!A.fl&&Zt.flash(),A.fl=n.flash;let s=n.on&&n.step(A.gt,qu(In));switch(s&&!n.dull&&Zt.late(),A.bhp<=Yc/2&&!A.phT&&A.st!=="charge"&&(A.phT=1,en("half"),n.clear(),Zc(),Yu(),z.fast=0,z.lift=0,z.drop=0,z.pT=.3,z.hyT=.2,z.nodT=-.7,Zt.half(),ti(.5,()=>{Zt.roar(),se.shake=.9,Dt.wall(1,z.pos.x,z.pos.z,{r0:1,r1:9,h:2.6,w:34,life:.8,pal:zp,lean:.2}),Ae.flash(z.pos.clone().setY(4),"#ff7a20",300,.9),Ae.push(z.pos.x,z.pos.z,12,12),An.drop(z.pos.x,z.pos.z,2,2.4);for(let r=0;r<18;r++)Dt.burst(qt.flame,4,z.tipW(r,I()),3,5,.8,.8,Dr.slice(1),-2,1.5)})),A.st){case"rise":if(z.rise=Math.min(0,-8*(1-Cn(0,1.15,t))),t<1.2){for(let r=0;r<3;r++)fn(z.pos.x+Q(-1.8,1.8),z.pos.z+Q(-1.6,1.6),.7,3,7);An.drop(z.pos.x+Q(-1,1),z.pos.z+Q(-1,1),1.2,1.4),Ae.push(z.pos.x,z.pos.z,7,20*i)}t>.1&&!A.bd&&(A.bd=!0,se.jolt(.7),Zt.stomp(),Dt.wall(1,z.pos.x,z.pos.z,{r0:1,r1:5,h:3.4,w:26,life:.7,pal:Fr,lean:.25})),t>1.25&&(z.rise=0,z.feetReset(),Zt.roar(),se.jolt(.6),en("wait"),A.bt=.9);break;case"wait":t>.5&&!A.bd&&(A.bd=!0),z.look=pe(z.look,$t(Ki(z.yaw,e),-.6,.6),5,i),t>1.5&&en("stalk");break;case"stalk":{z.look=pe(z.look,0,5,i),Xa(e,2.6,i);let r=Vc(J.pos),a=(r>2.2?3:r>.8?1:0)*(A.phT?1.25:1),o=Gs(z.yaw);gs.set(o.x*a,0,o.z*a),t>(A.phT?.5:.75)&&Math.abs(Ki(z.yaw,e))<.5&&R1();break}case"tell_charge":if(Xa(A.cy,6,i),Math.random()<i*20){let r=z.foot[Q(2)|0].p;fn(r.x,r.z,.5,4,4)}t>A.dur*.55&&!A.bd&&(A.bd=!0,gs.set(-A.cd0.x*3,0,-A.cd0.z*3)),s&&(en("charge"),A.go=0,z.fast=1,z.yaw=A.cy,se.jolt(.3),Zt.stomp(),A.hit1=!1);break;case"charge":{gs.set(A.cd0.x*25,0,A.cd0.z*25),A.go+=25*i;let a=z.pos;Ae.push(a.x,a.z,3,60*i),An.drop(a.x,a.z,.9,.9);let o=I(A.cd0.z,0,-A.cd0.x);for(let c=0;c<5;c++){let l=c&1?1:-1;Dt.p(qt.drop,a.x+o.x*l,.1,a.z+o.z*l,o.x*l*Q(3,8)-A.cd0.x*2,Q(4,11),o.z*l*Q(3,8),.7,.13,Ur[c%3],17),A.phT&&c<2&&Dt.p(qt.flame,a.x+Q(-.9,.9),Q(.1,1.6),a.z+Q(-.9,.9),-A.cd0.x*3,Q(1,3),-A.cd0.z*3,.34,Q(.3,.62),Dr[1+c%3],-2,1)}if(Math.random()<.5&&Dt.p(qt.leaf,z.headW.x,z.headW.y+1.5,z.headW.z,Q(-3,3),Q(1,4),Q(-3,3),1.5,.2,an[2+Q(4)|0],3,1.5),A.phT&&(A.tr=(A.tr||0)+25*i,A.tr>.9&&(A.tr=0,A.trail.push([a.x,a.z,2]))),!A.hit1&&Vc(J.pos)<.75&&(A.hit1=Wc(15,o.multiplyScalar(Math.sign((J.pos.x-a.x)*o.x+(J.pos.z-a.z)*o.z)||1))),A.go>=A.cl){z.fast=0;let c=a.clone().addScaledVector(A.cd0,1.6);Zt.stomp(),se.jolt(.75),Dt.wall(1,c.x,c.z,{r0:.6,r1:3.6,h:3.2,w:16,life:.5,pal:A.phT?zp:Fr,lean:.3}),fn(c.x,c.z,2.4,34,11),Dt.decal(0,c.x,c.z,2.8,"#ff8a3c",4),z.pv-=4,Zp("charge")||hm("charge")}break}case"link":Xa(e,Ku.turn,i),t>=A.dur&&P1();break;case"tell_stomp":if(z.lift=pe(z.lift,1,10,i),t>A.dur-.1&&(z.pT=-.16),A.zone.burst||t>A.dur){en("stomp"),z.lift=0,z.pv=-6,Zt.stomp(),se.jolt(1),window.haptic(.5);let r=A.c0,a=A.zone;Ae.flash(r.clone().setY(1.6),"#a05cff",160,.4),Dt.wall(1,r.x,r.z,{r0:a.r0||.8,r1:a.r,h:2.2,w:44,life:.5,pal:jp,lean:.12,ease:1.2}),Dt.decal(.2,r.x,r.z,a.r0?5:4,kp,4.5),Ae.push(r.x,r.z,10,14),An.drop(r.x,r.z,2,3),Dt.burst(qt.chunk,26,r,9,9,.9,.18,["#8d8c78","#565e60"],20,.3),Dt.burst(qt.drop,40,r,12,9,.8,.12,Ur,17,.3),Zp("stomp")}break;case"stomp":z.pT=0,z.hyT=-.4,t>.6&&(en("rest"),A.dur=A.phT?.85:1.15,z.nodT=.3);break;case"tell_spear":Xa(e,2,i),s&&(en("spear"),A.k=0,A.g={hit:!1},z.hyT=.05,z.nodT=-.6,z.pT=0,Zt.roar());break;case"spear":{let r=A.phT?8:6,a=A.phT?.3:.36;if(Xa(e,1,i),A.k<r&&t>A.k*a){A.k++;let o=J.pos.clone().addScaledVector(J.vel,A.k%3===0?.42:.12);xs(o,.93),Zu({x:o.x,z:o.z,r:zu.r,warn:zu.warn,dmg:zu.dmg,g:A.g,src:In,boom:()=>{Dt.spike(o.x,o.z),Zt.spike(),fn(o.x,o.z,1.2,14,9),Dt.burst(qt.leaf,7,o,4,7,1.5,.2,an.slice(2),4,1),A.phT&&Dt.burst(qt.flame,7,o,2,6,.6,.7,Dr.slice(1),-1,1),Dt.decal(.2,o.x,o.z,1.5,kp,3),Ae.flash(o.clone().setY(1.5),"#a05cff",34,.25),se.jolt(.22)}})}t>r*a+.55&&(en("rest"),A.dur=.8,z.hyT=0,z.nodT=.2);break}case"rest":t>A.dur&&(en("stalk"),z.nodT=z.hyT=z.pT=0);break;case"half":t>1.7&&(en("stalk"),z.nodT=z.hyT=z.pT=0);break;case"dead":{z.drop=-2.15,z.hyT=-2.1,z.nodT=.5,z.roll=pe(z.roll,.3,2,i);let r=$t(1-(t-.3)/1.6);if(z.leaves(r),r>0)for(let a=0;a<4;a++){let o=z.tipW(Q(18)|0,I());Dt.p(qt.leaf,o.x,o.y,o.z,Q(-5,5),Q(1,7),Q(-4,4),Q(1.5,3),.24,an[2+Q(4)|0],2,1.4)}break}}A.st!=="tell_stomp"&&(z.lift=pe(z.lift,0,24,i)),z.pos.x+=gs.x*i,z.pos.z+=gs.z*i,xs(z.pos,.84),z.pos.z<-3&&(z.pos.z=-3);for(let r of A.trail)r[2]-=i,Math.random()<i*11&&Dt.p(qt.flame,r[0]+Q(-.7,.7),.2,r[1]+Q(-.6,.6),0,Q(.6,2),0,.5,Q(.32,.6),Dr[1+Q(3)|0],-1.5,.5),r[2]>.2&&Math.hypot(J.pos.x-r[0],J.pos.z-r[1])<.8&&Wc(5,Vs(I(r[0],0,r[1]),J.pos));if(A.trail=A.trail.filter(r=>r[2]>0),A.ph>.4&&A.st!=="dead"){for(let r=0;r<2;r++)if(Math.random()<i*30){let a=z.tipW(Q(18)|0,I());Dt.p(qt.flame,a.x+Q(-.3,.3),a.y+Q(-.1,.3),a.z+.2,Q(-.4,.4)-gs.x*.1,Q(1,2.6),0,Q(.35,.7),Q(.3,.6),Dr[1+Q(3)|0],-1,1)}}}z.onStep=(i,t)=>{A.st!=="still"&&(fn(i.x,i.z,t?1:.6,t?8:5,4),Zt.step(t),se.jolt(t?.22:.07))};function D1(){en("dead"),A.over=A.win=!0,me.drop("roll"),me.drop("q"),A.time=Qn.time,se.stop=.22,A.slow=.22,se.shake=1.3,se.screen([1,.95,.8],.7),Zc(),Yu(),A.trail=[],A.jobs=[],z.lift=0,z.fast=0,z.pT=0,Zt.hit(2),Zt.stomp(),Dt.burst(qt.leaf,120,z.headW,10,10,2.6,.24,an.slice(2),2.5,1.5),Dt.wall(1,z.pos.x,z.pos.z,{r0:1,r1:9,h:3,w:36,life:.8,pal:Fr,lean:.2}),Ae.push(z.pos.x,z.pos.z,12,14),An.drop(z.pos.x,z.pos.z,2.4,3),ti(.18,()=>{A.slow=1,Zt.win()}),ti(.9,()=>{fn(z.pos.x,z.pos.z,3,60,8),Zt.stomp(),se.shake=.7,A.phT=-.35,rm()}),ti(1.9,sm)}var Di=(i,t)=>[new ft(i),new ft(t)],Li={sun:Di("#ffb87a","#5f86d8"),sky:Di("#a9c0d0","#4a6cb4"),gnd:Di("#6b4a3c","#1c2038"),A:Di("#ff9a62","#3d5fa8"),B:Di("#1f7a86","#12305e"),moon:Di("#ffeec8","#bcd6ff"),deep:Di("#0d4a4e","#0b2c56"),spec:Di("#ffe0b0","#9fc4ff"),rim:Di("#ffb070","#5f8cff"),fall:Di("#ffe6d0","#7f9fdc")},Ni=(i,t,e)=>i.lerpColors(t[0],t[1],$t(e));function um(){let i=A.ph,t=An.u;Ni(Ae.sun.color,Li.sun,i),Ae.sun.intensity=Ft(3.3,1.55,i),Ni(Ae.hemi.color,Li.sky,i),Ni(Ae.hemi.groundColor,Li.gnd,i),Ae.hemi.intensity=Ft(1.75,1.7,i),Ni(t.uSkyA.value,Li.A,i),Ni(t.uSkyB.value,Li.B,i),Ni(t.uMoon.value,Li.moon,i).multiplyScalar(Ft(.74,.8,i)),Ni(t.uDeep.value,Li.deep,i),Ni(t.uSpec.value,Li.spec,i),Ni(Eu.value,Li.rim,i).multiplyScalar(1.25),Ni(Ae.fallL.value,Li.fall,i),fe.uPh.value=$t(i);let e=.85+.15*Math.sin(A.t*17)*Math.sin(A.t*7.3),n=$t(i);z.lm.userData.u.uGlow.value=Ft(.34,1.5*e,n),z.lm.userData.u.uTint.value.setRGB(1+n*.5,1-n*.1,1-n*.45),Ae.bossL.position.copy(z.headW).add(I(0,1.2,1)),Ae.bossL.intensity=n*26*e*(A.st==="dead"||A.stage<3?0:1)}var fi=I(),ku=0,Za=I(),L1=7.3,qa=Math.sin($i),Bc=Math.cos($i);function N1(i){let t=He.H/2*ve.upp,e=(He.safe.t/He.k+(He.named<Iu+.4?54:17))*ve.upp,n=2.7*Bc-i*qa,s=z.tips.reduce((o,c,l)=>Math.max(o,z.tipW(l,Za).y*Bc-Za.z*qa),0)+.55,r=Math.max(L1*Bc-z.pos.z*qa,s)-t+e,a=-J.pos.z*qa+t-(He.safe.b/He.k+8)*ve.upp;return(2.7*Bc-Math.min(Math.max(n,r),Math.max(a,n)))/qa}var U1=.15,F1=.4,Hu=0,B1=()=>!A.over&&(A.zones.some(i=>!i.burst)||di().some(i=>i.gleam.on&&!i.gleam.dull)),O1=[[0,0],...Array.from({length:8},(i,t)=>[Math.cos(t*wt/8)*.85,Math.sin(t*wt/8)*.85])];function z1(){let i={},t=A.over?[]:di(),e=[],n=Dt.tells.filter(s=>s.visible&&!s.zone);for(let s of t){let{a:r=-1.75,b:a=2.1,r:o=.85}=s.D,c=Gs(s.boss?z.yaw:s.yaw),l=s.boss?3.6:s.body.h*s.D.k;for(let h=0;h<=4;h++)for(let f of[.1,l*.5,l*.95]){let u=Ft(r,a,h/4),p=ve.px(Za.set(s.pos.x+c.x*u,f,s.pos.z+c.z*u));e.push([p[0],p[1],o/ve.upp])}if(s.boss){let h=ve.px(Za.copy(z.headW).setY(z.headW.y+1.6));e.push([h[0],h[1],1.5/ve.upp])}}for(let s in He.btn){let r=He.btn[s],a=r.r/He.k,o=r.x/He.k,c=r.y/He.k;i[s]=e.some(([l,h,f])=>Math.hypot(l-o,h-c)<a+f)||(A.zones.length||n.length)&&O1.some(([l,h])=>{let f=ve.floor(o+l*a,c+h*a,Za);return A.zones.some(u=>{let p=Math.hypot(f.x-u.x,f.z-u.z);return p<u.r&&p>u.r0})||n.some(u=>{let p=Math.cos(u.rotation.y),m=Math.sin(u.rotation.y),_=f.x-u.position.x,g=f.z-u.position.z;return Math.abs(_*p-g*m)<u.scale.x&&Math.abs(_*m+g*p)<u.scale.z})})}return i}function fm(i){let t=A.done;A.t+=i,fe.uTime.value=A.t;let e=i*A.slow;e=se.step(i,e);let n=e||i*.12;if(e){let f=A.jobs;A.jobs=[];for(let u of f)u[0]-=e,u[0]<=0?u[1]():A.jobs.push(u);A.gt+=e,A.over||(Qn.time+=e),m1(e);for(let u of Ke)u.up(e);if(I1(e),l1(e),w1(e),A.heal>0&&A.hp>0){let u=Math.min(A.heal,Lr-A.hp,e*130);A.hp+=u,A.heal=u>0?A.heal-u:0}}for(A.ph=pe(A.ph,A.phT,1.9,e),J.next=p1(t),J.update(e,A.t,!A.act&&!A.over&&!!Qp(),i),z.update(e,A.t,gs),A.keep=Math.max(0,(A.keep||0)-e),fe.uKeep.value=$t(A.keep/.12),Dt.update(n),Ae.update(n,$t(A.ph)),An.step(n>.004?i:i*.3),ku+=e;ku>.09;){ku-=.09,Dt.p(qt.drift,Q(-15,13),Q(6,9),Q(-9,7),Q(.5,1.8),-.3,Q(.1,.8),6,.17,an[2+Q(4)|0],.35,.25);let f=Ae.fallP[0];Dt.p(qt.drop,f[0]+Q(-f[2],f[2]),.2,f[1]+Q(.3),Q(-.8,.8),Q(1.5,3),Q(.4,1.6),.5,.07,Ur[0],12),An.drop(f[0]+Q(-f[2],f[2]),f[1]+.8,.4,.5)}se.fade(i),In.flash=Math.max(0,(In.flash||0)-i*(se.stop>0?3:14));for(let f of z.mats)f.userData.u.uFlash.value=In.flash>.3?1:0,Uu(f.userData.u,In.gleam,A.st==="tell_stomp"?A.zone.fill:0);for(let f of Ke)f.on&&f.paint(i,se.stop>0);if(J.mat.userData.u.uFlash.value=se.hflash>0?1:A.inv>0&&A.act!=="roll"&&A.hp>0&&A.hp<Lr&&(A.t*14|0)&1?.3:0,J.bm.userData.u.uGlow.value=A.act==="q"?3.4:1.1,Hu=$t(Hu+(B1()?i:-i)/U1),fe.uBack.value=1-F1*Hu,Va.value.setScalar(fe.uBack.value),um(),A.stage===3)fi.set(Ft(J.pos.x,z.pos.x,.4),2.7,Ft(J.pos.z,z.pos.z,.42)-1.1);else{let f=0,u=0,p=0;for(let _ of Ke)if(_.alive&&_.st!=="in"){let g=_.gleam.on?3:1;f+=_.pos.x*g,u+=_.pos.z*g,p+=g}let m=p?.38:0;fi.set(Ft(J.pos.x,p?f/p:0,m),2.7,Ft(J.pos.z,p?u/p:0,m)-.9)}fi.x=$t(fi.x,-3.2,3.2),fi.z=$t(fi.z,-1.7,1.6),A.stage===3&&A.st!=="rise"&&(fi.z=N1(fi.z)),ts.x=pe(ts.x,fi.x,4,i),ts.y=fi.y,ts.z=pe(ts.z,fi.z,4,i),ve.look(ts,...se.sway(i,A.t)),A.dark=pe(A.dark,A.darkT,16,i);let s=se.fadeScreen(i);A.grey=pe(A.grey,A.hp<=0?.85:0,3,i);let r=ve.fin;r.uDark.value=A.dark,r.uHurt.value=Math.max(se.hurt*.55,A.hp>0&&A.hp<34?.22+.1*Math.sin(A.t*6):0),r.uGrey.value=A.grey,r.uFl.value.set(...se.flC,s),ve.render(),se.bar-=i,me.fade(i),am()&&!A.over&&(A.late=!0,me.down.roll=Math.max(me.down.roll,.001)),om()&&!A.over&&(A.lateQ=!0,me.down.q=Math.max(me.down.q,.001));for(let f in A.pop)A.pop[f]-=i*2.6;A.dry=Math.max(0,A.dry-i*3.6),A.dryQ=Math.max(0,A.dryQ-i*3.6),A.back=Math.max(0,A.back-i*2.2);let a=ve.px(J.pos.clone().add(I(0,3.25,0)));A.end&&(A.end.t+=i),A.refill=Math.max(0,A.refill-i);let o=[],c=[],l=[];for(let f of di()){let u=f.gleam;if(!f.boss&&f.hpT>0){let[p,m]=ve.px(f.pos.clone().setY(f.body.h*f.D.k+.5));o.push([p,m,f.D.k>1.5?44:26,f.hp/f.D.hp])}if(u.on){let p=ve.px(f.pos.clone().setY(f.D.top));l.push([...p,f.boss?62:26*f.D.k]),u.flash&&c.push([...ve.px((f.boss?z:f.body).headW),f.boss?1.5:f.D.k,u.now-u.tf,ve.px(f.pos.clone().setY(f.boss?7:f.body.h*f.D.k))[1]])}}let h=!A.over&&di().some(a1)?1:0;He.draw(i,{end:A.end,stage:A.stage,dryQ:A.dryQ,behind:z1(),bars:o,glint:c,glow:l,lit:h,refill:A.refill,boss:A.stage===3&&A.st!=="rise"?A.bhp/Yc:0,bossHit:se.bar,hero:A.hp/Lr,heroPx:a,keep:A.keep>0,ph:A.ph,stick:me.touch.id!==null?me.touch:null,cd:{q:A.refill>0?A.refill/.55:A.cd.q/4.5,roll:A.rn?0:1,atk:0},rolls:{n:A.rn,max:Ja,fill:A.rt/Gu,dry:A.dry,back:A.back},left:A.cd,press:me.down,pop:A.pop,over:A.over,hideUi:kc.hideUi}),Up(!A.over,A.phT>0?1:0)}var Xc=0,kc=window.__bs={hold:!1,tick:fm,get s(){return A},hero:J,boss:z,foes:Ke,bossT:In,run:Qn,C:$a,aim:Wu,targets:di,stage:i=>Gc(i),fx:Dt,world:Ae,water:An,gfx:ve,hud:He,cam:ts,tell:Kc,chain:cm,S:en,reset:Gc,press:i=>me.press(i),info:Lp,rec:null,whyNot:i=>em(i)||tm(i),inp:me,imp:se,touch:me.touch,held:me.held};function dm(i){requestAnimationFrame(dm);let t=(i-Xc)/1e3;Xc=i,kc.rec&&kc.rec.push([t*1e3,se.stop>0?1:0]),kc.hold||fm($t(t,.001,.05))}document.addEventListener("visibilitychange",()=>{Xc=performance.now()});Gc(0);for(let i of Ke)i.body.g.visible=!0;z.g.visible=!0;um();ve.look(ts,0,0);ve.render();for(let i of Ke)i.hide();z.g.visible=!1;requestAnimationFrame(i=>{Xc=i,requestAnimationFrame(dm)});})();
