(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tl="170",Td=0,cc=1,Ed=2,Cd=0,iu=1,Ra=2,Zn=3,Mi=0,Kt=1,Pn=2,gi=0,yi=1,po=2,hc=3,uc=4,Ad=5,Hi=100,Rd=101,Pd=102,Fd=103,Dd=104,Id=200,Ld=201,Bd=202,kd=203,Pa=204,Fa=205,Ud=206,Nd=207,Od=208,zd=209,Gd=210,Hd=211,Vd=212,Wd=213,Xd=214,Da=0,Ia=1,La=2,Ds=3,Ba=4,ka=5,Ua=6,Na=7,su=0,qd=1,Yd=2,vi=0,$d=1,Zd=2,Kd=3,ru=4,Jd=5,jd=6,Qd=7,ou=300,Is=301,Ls=302,Oa=303,za=304,wo=306,gr=1e3,Jn=1001,Ga=1002,gn=1003,ef=1004,Cr=1005,mn=1006,ko=1007,fi=1008,ni=1009,au=1010,lu=1011,yr=1012,El=1013,$i=1014,zn=1015,xr=1016,Cl=1017,Al=1018,Bs=1020,cu=35902,hu=1021,uu=1022,Dn=1023,du=1024,fu=1025,As=1026,ks=1027,Rl=1028,Pl=1029,pu=1030,Fl=1031,Dl=1033,ao=33776,lo=33777,co=33778,ho=33779,Ha=35840,Va=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,$a=37496,Za=37808,Ka=37809,Ja=37810,ja=37811,Qa=37812,el=37813,tl=37814,nl=37815,il=37816,sl=37817,rl=37818,ol=37819,al=37820,ll=37821,uo=36492,cl=36494,hl=36495,mu=36283,ul=36284,dl=36285,fl=36286,tf=3200,nf=3201,gu=0,sf=1,Kn="",en="srgb",Os="srgb-linear",To="linear",ft="srgb",ns=7680,dc=519,rf=512,of=513,af=514,yu=515,lf=516,cf=517,hf=518,uf=519,pl=35044,fc="300 es",jn=2e3,mo=2001;class zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pc=1234567;const hr=Math.PI/180,vr=180/Math.PI;function Qn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function Nt(n,e,t){return Math.max(e,Math.min(t,n))}function Il(n,e){return(n%e+e)%e}function df(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ff(n,e,t){return n!==e?(t-n)/(e-n):0}function ur(n,e,t){return(1-t)*n+t*e}function pf(n,e,t,i){return ur(n,e,1-Math.exp(-t*i))}function mf(n,e=1){return e-Math.abs(Il(n,e*2)-e)}function gf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function yf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function vf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function _f(n,e){return n+Math.random()*(e-n)}function Mf(n){return n*(.5-Math.random())}function Sf(n){n!==void 0&&(pc=n);let e=pc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xf(n){return n*hr}function bf(n){return n*vr}function wf(n){return(n&n-1)===0&&n!==0}function Tf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ef(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cf(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),h=r((e+i)/2),c=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),y=o((i-e)/2);switch(s){case"XYX":n.set(a*c,l*u,l*d,a*h);break;case"YZY":n.set(l*d,a*c,l*u,a*h);break;case"ZXZ":n.set(l*u,l*d,a*c,a*h);break;case"XZX":n.set(a*c,l*y,l*f,a*h);break;case"YXY":n.set(l*f,a*c,l*y,a*h);break;case"ZYZ":n.set(l*y,l*f,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Rn={DEG2RAD:hr,RAD2DEG:vr,generateUUID:Qn,clamp:Nt,euclideanModulo:Il,mapLinear:df,inverseLerp:ff,lerp:ur,damp:pf,pingpong:mf,smoothstep:gf,smootherstep:yf,randInt:vf,randFloat:_f,randFloatSpread:Mf,seededRandom:Sf,degToRad:xf,radToDeg:bf,isPowerOfTwo:wf,ceilPowerOfTwo:Tf,floorPowerOfTwo:Ef,setQuaternionFromProperEuler:Cf,normalize:ut,denormalize:Fn};class ye{constructor(e=0,t=0){ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(e,t,i,s,r,o,a,l,h){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h)}set(e,t,i,s,r,o,a,l,h){const c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],y=i[8],g=s[0],m=s[3],p=s[6],S=s[1],v=s[4],_=s[7],C=s[2],E=s[5],A=s[8];return r[0]=o*g+a*S+l*C,r[3]=o*m+a*v+l*E,r[6]=o*p+a*_+l*A,r[1]=h*g+c*S+u*C,r[4]=h*m+c*v+u*E,r[7]=h*p+c*_+u*A,r[2]=d*g+f*S+y*C,r[5]=d*m+f*v+y*E,r[8]=d*p+f*_+y*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return t*o*c-t*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],u=c*o-a*h,d=a*l-c*r,f=h*r-o*l,y=t*u+i*d+s*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/y;return e[0]=u*g,e[1]=(s*h-c*i)*g,e[2]=(a*i-s*o)*g,e[3]=d*g,e[4]=(c*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=f*g,e[7]=(i*l-h*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uo.makeScale(e,t)),this}rotate(e){return this.premultiply(Uo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Uo=new $e;function vu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Af(){const n=go("canvas");return n.style.display="block",n}const mc={};function lr(n){n in mc||(mc[n]=!0,console.warn(n))}function Rf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Pf(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ff(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const it={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ft&&(n.r=ei(n.r),n.g=ei(n.g),n.b=ei(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(n.r=Rs(n.r),n.g=Rs(n.g),n.b=Rs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Kn?To:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const gc=[.64,.33,.3,.6,.15,.06],yc=[.2126,.7152,.0722],vc=[.3127,.329],_c=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it.define({[Os]:{primaries:gc,whitePoint:vc,transfer:To,toXYZ:_c,fromXYZ:Mc,luminanceCoefficients:yc,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:gc,whitePoint:vc,transfer:ft,toXYZ:_c,fromXYZ:Mc,luminanceCoefficients:yc,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});let is;class Df{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{is===void 0&&(is=go("canvas")),is.width=e.width,is.height=e.height;const i=is.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=is}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=go("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ei(t[i]/255)*255):t[i]=ei(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let If=0;class _u{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(No(s[o].image)):r.push(No(s[o]))}else r=No(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function No(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Df.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lf=0;class Jt extends zs{constructor(e=Jt.DEFAULT_IMAGE,t=Jt.DEFAULT_MAPPING,i=Jn,s=Jn,r=mn,o=fi,a=Dn,l=ni,h=Jt.DEFAULT_ANISOTROPY,c=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Qn(),this.name="",this.source=new _u(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gr:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case Ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gr:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case Ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=ou;Jt.DEFAULT_ANISOTROPY=1;class wt{constructor(e=0,t=0,i=0,s=1){wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],y=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-g)<.01&&Math.abs(y-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+g)<.1&&Math.abs(y+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(h+1)/2,_=(f+1)/2,C=(p+1)/2,E=(c+d)/4,A=(u+g)/4,w=(y+m)/4;return v>_&&v>C?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=E/i,r=A/i):_>C?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=w/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=A/r,s=w/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-y)*(m-y)+(u-g)*(u-g)+(d-c)*(d-c));return Math.abs(S)<.001&&(S=1),this.x=(m-y)/S,this.y=(u-g)/S,this.z=(d-c)/S,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bf extends zs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Jt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new _u(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zi extends Bf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Mu extends Jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kf extends Jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Si{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],y=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=y,e[t+3]=g;return}if(u!==g||l!==d||h!==f||c!==y){let m=1-a;const p=l*d+h*f+c*y+u*g,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const C=Math.sqrt(v),E=Math.atan2(C,p*S);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}const _=a*S;if(l=l*m+d*_,h=h*m+f*_,c=c*m+y*_,u=u*m+g*_,m===1-a){const C=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=C,h*=C,c*=C,u*=C}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=r[o],d=r[o+1],f=r[o+2],y=r[o+3];return e[t]=a*y+c*u+l*f-h*d,e[t+1]=l*y+c*d+h*u-a*f,e[t+2]=h*y+c*f+a*d-l*u,e[t+3]=c*y-a*u-l*d-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),y=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*y,this._y=h*f*u-d*c*y,this._z=h*c*y+d*f*u,this._w=h*c*u-d*f*y;break;case"YXZ":this._x=d*c*u+h*f*y,this._y=h*f*u-d*c*y,this._z=h*c*y-d*f*u,this._w=h*c*u+d*f*y;break;case"ZXY":this._x=d*c*u-h*f*y,this._y=h*f*u+d*c*y,this._z=h*c*y+d*f*u,this._w=h*c*u-d*f*y;break;case"ZYX":this._x=d*c*u-h*f*y,this._y=h*f*u+d*c*y,this._z=h*c*y-d*f*u,this._w=h*c*u+d*f*y;break;case"YZX":this._x=d*c*u+h*f*y,this._y=h*f*u+d*c*y,this._z=h*c*y-d*f*u,this._w=h*c*u-d*f*y;break;case"XZY":this._x=d*c*u-h*f*y,this._y=h*f*u-d*c*y,this._z=h*c*y+d*f*u,this._w=h*c*u+d*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],c=t[6],u=t[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-t)*c)/h,d=Math.sin(t*c)/h;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*i),c=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*h+o*u-a*c,this.y=i+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oo.copy(this).projectOnVector(e),this.sub(Oo)}reflect(e){return this.sub(Oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oo=new F,Sc=new Si;class Ki{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ar.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ar.copy(i.boundingBox)),Ar.applyMatrix4(e.matrixWorld),this.union(Ar)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),Rr.subVectors(this.max,qs),ss.subVectors(e.a,qs),rs.subVectors(e.b,qs),os.subVectors(e.c,qs),ii.subVectors(rs,ss),si.subVectors(os,rs),Ri.subVectors(ss,os);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Ri.z,Ri.y,ii.z,0,-ii.x,si.z,0,-si.x,Ri.z,0,-Ri.x,-ii.y,ii.x,0,-si.y,si.x,0,-Ri.y,Ri.x,0];return!zo(t,ss,rs,os,Rr)||(t=[1,0,0,0,1,0,0,0,1],!zo(t,ss,rs,os,Rr))?!1:(Pr.crossVectors(ii,si),t=[Pr.x,Pr.y,Pr.z],zo(t,ss,rs,os,Rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Wn=[new F,new F,new F,new F,new F,new F,new F,new F],En=new F,Ar=new Ki,ss=new F,rs=new F,os=new F,ii=new F,si=new F,Ri=new F,qs=new F,Rr=new F,Pr=new F,Pi=new F;function zo(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Pi.fromArray(n,r);const a=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=e.dot(Pi),h=t.dot(Pi),c=i.dot(Pi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}const Uf=new Ki,Ys=new F,Go=new F;class Gs{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Uf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);const t=Ys.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ys,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(Go)),this.expandByPoint(Ys.copy(e.center).sub(Go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xn=new F,Ho=new F,Fr=new F,ri=new F,Vo=new F,Dr=new F,Wo=new F;class Ll{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ho.copy(e).add(t).multiplyScalar(.5),Fr.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(Ho);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Fr),a=ri.dot(this.direction),l=-ri.dot(Fr),h=ri.lengthSq(),c=Math.abs(1-o*o);let u,d,f,y;if(c>0)if(u=o*l-a,d=o*a-l,y=r*c,u>=0)if(d>=-y)if(d<=y){const g=1/c;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-y?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=y?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ho).addScaledVector(Fr,d),f}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);const i=Xn.dot(this.direction),s=Xn.dot(Xn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),c>=0?(r=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,i,s,r){Vo.subVectors(t,e),Dr.subVectors(i,e),Wo.crossVectors(Vo,Dr);let o=this.direction.dot(Wo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ri.subVectors(this.origin,e);const l=a*this.direction.dot(Dr.crossVectors(ri,Dr));if(l<0)return null;const h=a*this.direction.dot(Vo.cross(ri));if(h<0||l+h>o)return null;const c=-a*ri.dot(Wo);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class st{constructor(e,t,i,s,r,o,a,l,h,c,u,d,f,y,g,m){st.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h,c,u,d,f,y,g,m)}set(e,t,i,s,r,o,a,l,h,c,u,d,f,y,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=y,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),o=1/as.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*c,f=o*u,y=a*c,g=a*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=f+y*h,t[5]=d-g*h,t[9]=-a*l,t[2]=g-d*h,t[6]=y+f*h,t[10]=o*l}else if(e.order==="YXZ"){const d=l*c,f=l*u,y=h*c,g=h*u;t[0]=d+g*a,t[4]=y*a-f,t[8]=o*h,t[1]=o*u,t[5]=o*c,t[9]=-a,t[2]=f*a-y,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*c,f=l*u,y=h*c,g=h*u;t[0]=d-g*a,t[4]=-o*u,t[8]=y+f*a,t[1]=f+y*a,t[5]=o*c,t[9]=g-d*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*c,f=o*u,y=a*c,g=a*u;t[0]=l*c,t[4]=y*h-f,t[8]=d*h+g,t[1]=l*u,t[5]=g*h+d,t[9]=f*h-y,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*h,y=a*l,g=a*h;t[0]=l*c,t[4]=g-d*u,t[8]=y*u+f,t[1]=u,t[5]=o*c,t[9]=-a*c,t[2]=-h*c,t[6]=f*u+y,t[10]=d-g*u}else if(e.order==="XZY"){const d=o*l,f=o*h,y=a*l,g=a*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=d*u+g,t[5]=o*c,t[9]=f*u-y,t[2]=y*u-f,t[6]=a*c,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nf,e,Of)}lookAt(e,t,i){const s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),oi.crossVectors(i,hn),oi.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),oi.crossVectors(i,hn)),oi.normalize(),Ir.crossVectors(hn,oi),s[0]=oi.x,s[4]=Ir.x,s[8]=hn.x,s[1]=oi.y,s[5]=Ir.y,s[9]=hn.y,s[2]=oi.z,s[6]=Ir.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],y=i[2],g=i[6],m=i[10],p=i[14],S=i[3],v=i[7],_=i[11],C=i[15],E=s[0],A=s[4],w=s[8],M=s[12],x=s[1],R=s[5],L=s[9],U=s[13],H=s[2],X=s[6],W=s[10],q=s[14],V=s[3],se=s[7],ne=s[11],de=s[15];return r[0]=o*E+a*x+l*H+h*V,r[4]=o*A+a*R+l*X+h*se,r[8]=o*w+a*L+l*W+h*ne,r[12]=o*M+a*U+l*q+h*de,r[1]=c*E+u*x+d*H+f*V,r[5]=c*A+u*R+d*X+f*se,r[9]=c*w+u*L+d*W+f*ne,r[13]=c*M+u*U+d*q+f*de,r[2]=y*E+g*x+m*H+p*V,r[6]=y*A+g*R+m*X+p*se,r[10]=y*w+g*L+m*W+p*ne,r[14]=y*M+g*U+m*q+p*de,r[3]=S*E+v*x+_*H+C*V,r[7]=S*A+v*R+_*X+C*se,r[11]=S*w+v*L+_*W+C*ne,r[15]=S*M+v*U+_*q+C*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],c=e[2],u=e[6],d=e[10],f=e[14],y=e[3],g=e[7],m=e[11],p=e[15];return y*(+r*l*u-s*h*u-r*a*d+i*h*d+s*a*f-i*l*f)+g*(+t*l*f-t*h*d+r*o*d-s*o*f+s*h*c-r*l*c)+m*(+t*h*u-t*a*f-r*o*u+i*o*f+r*a*c-i*h*c)+p*(-s*a*c-t*l*u+t*a*d+s*o*u-i*o*d+i*l*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],u=e[9],d=e[10],f=e[11],y=e[12],g=e[13],m=e[14],p=e[15],S=u*m*h-g*d*h+g*l*f-a*m*f-u*l*p+a*d*p,v=y*d*h-c*m*h-y*l*f+o*m*f+c*l*p-o*d*p,_=c*g*h-y*u*h+y*a*f-o*g*f-c*a*p+o*u*p,C=y*u*l-c*g*l-y*a*d+o*g*d+c*a*m-o*u*m,E=t*S+i*v+s*_+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=S*A,e[1]=(g*d*r-u*m*r-g*s*f+i*m*f+u*s*p-i*d*p)*A,e[2]=(a*m*r-g*l*r+g*s*h-i*m*h-a*s*p+i*l*p)*A,e[3]=(u*l*r-a*d*r-u*s*h+i*d*h+a*s*f-i*l*f)*A,e[4]=v*A,e[5]=(c*m*r-y*d*r+y*s*f-t*m*f-c*s*p+t*d*p)*A,e[6]=(y*l*r-o*m*r-y*s*h+t*m*h+o*s*p-t*l*p)*A,e[7]=(o*d*r-c*l*r+c*s*h-t*d*h-o*s*f+t*l*f)*A,e[8]=_*A,e[9]=(y*u*r-c*g*r-y*i*f+t*g*f+c*i*p-t*u*p)*A,e[10]=(o*g*r-y*a*r+y*i*h-t*g*h-o*i*p+t*a*p)*A,e[11]=(c*a*r-o*u*r-c*i*h+t*u*h+o*i*f-t*a*f)*A,e[12]=C*A,e[13]=(c*g*s-y*u*s+y*i*d-t*g*d-c*i*m+t*u*m)*A,e[14]=(y*a*s-o*g*s-y*i*l+t*g*l+o*i*m-t*a*m)*A,e[15]=(o*u*s-c*a*s+c*i*l-t*u*l-o*i*d+t*a*d)*A,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,c=o+o,u=a+a,d=r*h,f=r*c,y=r*u,g=o*c,m=o*u,p=a*u,S=l*h,v=l*c,_=l*u,C=i.x,E=i.y,A=i.z;return s[0]=(1-(g+p))*C,s[1]=(f+_)*C,s[2]=(y-v)*C,s[3]=0,s[4]=(f-_)*E,s[5]=(1-(d+p))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(y+v)*A,s[9]=(m-S)*A,s[10]=(1-(d+g))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=as.set(s[0],s[1],s[2]).length();const o=as.set(s[4],s[5],s[6]).length(),a=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);const h=1/r,c=1/o,u=1/a;return Cn.elements[0]*=h,Cn.elements[1]*=h,Cn.elements[2]*=h,Cn.elements[4]*=c,Cn.elements[5]*=c,Cn.elements[6]*=c,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=jn){const l=this.elements,h=2*r/(t-e),c=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s);let f,y;if(a===jn)f=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===mo)f=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=jn){const l=this.elements,h=1/(t-e),c=1/(i-s),u=1/(o-r),d=(t+e)*h,f=(i+s)*c;let y,g;if(a===jn)y=(o+r)*u,g=-2*u;else if(a===mo)y=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const as=new F,Cn=new st,Nf=new F(0,0,0),Of=new F(1,1,1),oi=new F,Ir=new F,hn=new F,xc=new st,bc=new Si;class vn{constructor(e=0,t=0,i=0,s=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bc.setFromEuler(this),this.setFromQuaternion(bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class Bl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zf=0;const wc=new F,ls=new Si,qn=new st,Lr=new F,$s=new F,Gf=new F,Hf=new Si,Tc=new F(1,0,0),Ec=new F(0,1,0),Cc=new F(0,0,1),Ac={type:"added"},Vf={type:"removed"},cs={type:"childadded",child:null},Xo={type:"childremoved",child:null};class Ot extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new F,t=new vn,i=new Si,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new $e}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(Tc,e)}rotateY(e){return this.rotateOnAxis(Ec,e)}rotateZ(e){return this.rotateOnAxis(Cc,e)}translateOnAxis(e,t){return wc.copy(e).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tc,e)}translateY(e){return this.translateOnAxis(Ec,e)}translateZ(e){return this.translateOnAxis(Cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Lr.copy(e):Lr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt($s,Lr,this.up):qn.lookAt(Lr,$s,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(qn),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ac),cs.child=e,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vf),Xo.child=e,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ac),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,e,Gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),h=o(e.textures),c=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),y.length>0&&(i.nodes=y)}return i.object=s,i;function o(a){const l=[];for(const h in a){const c=a[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Ot.DEFAULT_UP=new F(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const An=new F,Yn=new F,qo=new F,$n=new F,hs=new F,us=new F,Rc=new F,Yo=new F,$o=new F,Zo=new F,Ko=new wt,Jo=new wt,jo=new wt;class Tn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),An.subVectors(e,t),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){An.subVectors(s,t),Yn.subVectors(i,t),qo.subVectors(e,t);const o=An.dot(An),a=An.dot(Yn),l=An.dot(qo),h=Yn.dot(Yn),c=Yn.dot(qo),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(h*l-a*c)*d,y=(o*c-a*l)*d;return r.set(1-f-y,y,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(o,$n.y),l.addScaledVector(a,$n.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ko.setScalar(0),Jo.setScalar(0),jo.setScalar(0),Ko.fromBufferAttribute(e,t),Jo.fromBufferAttribute(e,i),jo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ko,r.x),o.addScaledVector(Jo,r.y),o.addScaledVector(jo,r.z),o}static isFrontFacing(e,t,i,s){return An.subVectors(i,t),Yn.subVectors(e,t),An.cross(Yn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),An.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Tn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;hs.subVectors(s,i),us.subVectors(r,i),Yo.subVectors(e,i);const l=hs.dot(Yo),h=us.dot(Yo);if(l<=0&&h<=0)return t.copy(i);$o.subVectors(e,s);const c=hs.dot($o),u=us.dot($o);if(c>=0&&u<=c)return t.copy(s);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),t.copy(i).addScaledVector(hs,o);Zo.subVectors(e,r);const f=hs.dot(Zo),y=us.dot(Zo);if(y>=0&&f<=y)return t.copy(r);const g=f*h-l*y;if(g<=0&&h>=0&&y<=0)return a=h/(h-y),t.copy(i).addScaledVector(us,a);const m=c*y-f*u;if(m<=0&&u-c>=0&&f-y>=0)return Rc.subVectors(r,s),a=(u-c)/(u-c+(f-y)),t.copy(s).addScaledVector(Rc,a);const p=1/(m+g+d);return o=g*p,a=d*p,t.copy(i).addScaledVector(hs,o).addScaledVector(us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Br={h:0,s:0,l:0};function Qo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Re{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=Il(e,1),t=Nt(t,0,1),i=Nt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Qo(o,r,e+1/3),this.g=Qo(o,r,e),this.b=Qo(o,r,e-1/3)}return it.toWorkingColorSpace(this,s),this}setStyle(e,t=en){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){const i=Su[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return it.fromWorkingColorSpace($t.copy(this),e),Math.round(Nt($t.r*255,0,255))*65536+Math.round(Nt($t.g*255,0,255))*256+Math.round(Nt($t.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace($t.copy(this),t);const i=$t.r,s=$t.g,r=$t.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,h;const c=(a+o)/2;if(a===o)l=0,h=0;else{const u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=en){it.fromWorkingColorSpace($t.copy(this),e);const t=$t.r,i=$t.g,s=$t.b;return e!==en?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Br);const i=ur(ai.h,Br.h,t),s=ur(ai.s,Br.s,t),r=ur(ai.l,Br.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new Re;Re.NAMES=Su;let Wf=0;class xi extends zs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Qn(),this.name="",this.blending=yi,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=Fa,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pa&&(i.blendSrc=this.blendSrc),this.blendDst!==Fa&&(i.blendDst=this.blendDst),this.blendEquation!==Hi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Zt extends xi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dt=new F,kr=new ye;class an{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix3(e),this.setXY(t,kr.x,kr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Fn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pl&&(e.usage=this.usage),e}}class xu extends an{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class bu extends an{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class gt extends an{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Xf=0;const Sn=new st,ea=new Ot,ds=new F,un=new Ki,Zs=new Ki,Ht=new F;class Xt extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vu(e)?bu:xu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,i){return Sn.makeTranslation(e,t,i),this.applyMatrix4(Sn),this}scale(e,t,i){return Sn.makeScale(e,t,i),this.applyMatrix4(Sn),this}lookAt(e){return ea.lookAt(e),ea.updateMatrix(),this.applyMatrix4(ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(un.min,Zs.min),un.expandByPoint(Ht),Ht.addVectors(un.max,Zs.max),un.expandByPoint(Ht)):(un.expandByPoint(Zs.min),un.expandByPoint(Zs.max))}un.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Ht.fromBufferAttribute(a,h),l&&(ds.fromBufferAttribute(e,h),Ht.add(ds)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<i.count;w++)a[w]=new F,l[w]=new F;const h=new F,c=new F,u=new F,d=new ye,f=new ye,y=new ye,g=new F,m=new F;function p(w,M,x){h.fromBufferAttribute(i,w),c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,x),d.fromBufferAttribute(r,w),f.fromBufferAttribute(r,M),y.fromBufferAttribute(r,x),c.sub(h),u.sub(h),f.sub(d),y.sub(d);const R=1/(f.x*y.y-y.x*f.y);isFinite(R)&&(g.copy(c).multiplyScalar(y.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-y.x).multiplyScalar(R),a[w].add(g),a[M].add(g),a[x].add(g),l[w].add(m),l[M].add(m),l[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let w=0,M=S.length;w<M;++w){const x=S[w],R=x.start,L=x.count;for(let U=R,H=R+L;U<H;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const v=new F,_=new F,C=new F,E=new F;function A(w){C.fromBufferAttribute(s,w),E.copy(C);const M=a[w];v.copy(M),v.sub(C.multiplyScalar(C.dot(M))).normalize(),_.crossVectors(E,M);const R=_.dot(l[w])<0?-1:1;o.setXYZW(w,v.x,v.y,v.z,R)}for(let w=0,M=S.length;w<M;++w){const x=S[w],R=x.start,L=x.count;for(let U=R,H=R+L;U<H;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new F,r=new F,o=new F,a=new F,l=new F,h=new F,c=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){const y=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,g),h.fromBufferAttribute(i,m),a.add(c),l.add(c),h.add(c),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,l){const h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c);let f=0,y=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*c;for(let p=0;p<c;p++)d[y++]=h[f++]}return new an(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xt,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],h=e(l,i);t.setAttribute(a,h)}const r=this.morphAttributes;for(const a in r){const l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){const d=h[c],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const h=i[l];e.data.attributes[l]=h.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const f=h[u];c.push(f.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(t))}const r=e.morphAttributes;for(const h in r){const c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,c=o.length;h<c;h++){const u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pc=new st,Fi=new Ll,Ur=new Gs,Fc=new F,Nr=new F,Or=new F,zr=new F,ta=new F,Gr=new F,Dc=new F,Hr=new F;class Ke extends Ot{constructor(e=new Xt,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Gr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=a[l],u=r[l];c!==0&&(ta.fromBufferAttribute(u,e),o?Gr.addScaledVector(ta,c):Gr.addScaledVector(ta.sub(t),c))}t.add(Gr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(r),Fi.copy(e.ray).recast(e.near),!(Ur.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Ur,Fc)===null||Fi.origin.distanceToSquared(Fc)>(e.far-e.near)**2))&&(Pc.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(Pc),!(i.boundingBox!==null&&Fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,g=d.length;y<g;y++){const m=d[y],p=o[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,C=v;_<C;_+=3){const E=a.getX(_),A=a.getX(_+1),w=a.getX(_+2);s=Vr(this,p,e,i,h,c,u,E,A,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const y=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=y,p=g;m<p;m+=3){const S=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Vr(this,o,e,i,h,c,u,S,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,g=d.length;y<g;y++){const m=d[y],p=o[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,C=v;_<C;_+=3){const E=_,A=_+1,w=_+2;s=Vr(this,p,e,i,h,c,u,E,A,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const y=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=y,p=g;m<p;m+=3){const S=m,v=m+1,_=m+2;s=Vr(this,o,e,i,h,c,u,S,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function qf(n,e,t,i,s,r,o,a){let l;if(e.side===Kt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Mi,a),l===null)return null;Hr.copy(a),Hr.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Hr);return h<t.near||h>t.far?null:{distance:h,point:Hr.clone(),object:n}}function Vr(n,e,t,i,s,r,o,a,l,h){n.getVertexPosition(a,Nr),n.getVertexPosition(l,Or),n.getVertexPosition(h,zr);const c=qf(n,e,t,i,Nr,Or,zr,Dc);if(c){const u=new F;Tn.getBarycoord(Dc,Nr,Or,zr,u),s&&(c.uv=Tn.getInterpolatedAttribute(s,a,l,h,u,new ye)),r&&(c.uv1=Tn.getInterpolatedAttribute(r,a,l,h,u,new ye)),o&&(c.normal=Tn.getInterpolatedAttribute(o,a,l,h,u,new F),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:h,normal:new F,materialIndex:0};Tn.getNormal(Nr,Or,zr,d.normal),c.face=d,c.barycoord=u}return c}class dt extends Xt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],h=[],c=[],u=[];let d=0,f=0;y("z","y","x",-1,-1,i,t,e,o,r,0),y("z","y","x",1,-1,i,t,-e,o,r,1),y("x","z","y",1,1,e,i,t,s,o,2),y("x","z","y",1,-1,e,i,-t,s,o,3),y("x","y","z",1,-1,e,t,i,s,r,4),y("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2));function y(g,m,p,S,v,_,C,E,A,w,M){const x=_/A,R=C/w,L=_/2,U=C/2,H=E/2,X=A+1,W=w+1;let q=0,V=0;const se=new F;for(let ne=0;ne<W;ne++){const de=ne*R-U;for(let Ee=0;Ee<X;Ee++){const Ye=Ee*x-L;se[g]=Ye*S,se[m]=de*v,se[p]=H,h.push(se.x,se.y,se.z),se[g]=0,se[m]=0,se[p]=E>0?1:-1,c.push(se.x,se.y,se.z),u.push(Ee/A),u.push(1-ne/w),q+=1}}for(let ne=0;ne<w;ne++)for(let de=0;de<A;de++){const Ee=d+de+X*ne,Ye=d+de+X*(ne+1),$=d+(de+1)+X*(ne+1),te=d+(de+1)+X*ne;l.push(Ee,Ye,te),l.push(Ye,$,te),V+=6}a.addGroup(f,V,M),f+=V,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Us(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Qt(n){const e={};for(let t=0;t<n.length;t++){const i=Us(n[t]);for(const s in i)e[s]=i[s]}return e}function Yf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const $f={clone:Us,merge:Qt};var Zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends xi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zf,this.fragmentShader=Kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=Yf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Tu extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new F,Ic=new ye,Lc=new ye;class pn extends Tu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,Ic,Lc),t.subVectors(Lc,Ic)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const fs=-90,ps=1;class Jf extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pn(fs,ps,e,t);s.layers=this.layers,this.add(s);const r=new pn(fs,ps,e,t);r.layers=this.layers,this.add(r);const o=new pn(fs,ps,e,t);o.layers=this.layers,this.add(o);const a=new pn(fs,ps,e,t);a.layers=this.layers,this.add(a);const l=new pn(fs,ps,e,t);l.layers=this.layers,this.add(l);const h=new pn(fs,ps,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const h of t)this.remove(h);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,h,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(u,d,f),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}}class Eu extends Jt{constructor(e,t,i,s,r,o,a,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:Is,super(e,t,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jf extends Zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Eu(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dt(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:gi});r.uniforms.tEquirect.value=t;const o=new Ke(s,r),a=t.minFilter;return t.minFilter===fi&&(t.minFilter=mn),new Jf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const na=new F,Qf=new F,ep=new $e;class Ni{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=na.subVectors(i,t).cross(Qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(na),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ep.getNormalMatrix(e),s=this.coplanarPoint(na).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new Gs,Wr=new F;class kl{constructor(e=new Ni,t=new Ni,i=new Ni,s=new Ni,r=new Ni,o=new Ni){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jn){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],y=s[9],g=s[10],m=s[11],p=s[12],S=s[13],v=s[14],_=s[15];if(i[0].setComponents(l-r,d-h,m-f,_-p).normalize(),i[1].setComponents(l+r,d+h,m+f,_+p).normalize(),i[2].setComponents(l+o,d+c,m+y,_+S).normalize(),i[3].setComponents(l-o,d-c,m-y,_-S).normalize(),i[4].setComponents(l-a,d-u,m-g,_-v).normalize(),t===jn)i[5].setComponents(l+a,d+u,m+g,_+v).normalize();else if(t===mo)i[5].setComponents(a,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Wr.x=s.normal.x>0?e.max.x:e.min.x,Wr.y=s.normal.y>0?e.max.y:e.min.y,Wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Cu(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function tp(n){const e=new WeakMap;function t(a,l){const h=a.array,c=a.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,c),a.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,h){const c=l.array,u=l.updateRanges;if(n.bindBuffer(h,a),u.length===0)n.bufferSubData(h,0,c);else{u.sort((f,y)=>f.start-y.start);let d=0;for(let f=1;f<u.length;f++){const y=u[d],g=u[f];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,y=u.length;f<y;f++){const g=u[f];n.bufferSubData(h,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=e.get(a);if(h===void 0)e.set(a,t(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}class yn extends Xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,u=e/a,d=t/l,f=[],y=[],g=[],m=[];for(let p=0;p<c;p++){const S=p*d-o;for(let v=0;v<h;v++){const _=v*u-r;y.push(_,-S,0),g.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const v=S+h*p,_=S+h*(p+1),C=S+1+h*(p+1),E=S+1+h*p;f.push(v,_,E),f.push(_,C,E)}this.setIndex(f),this.setAttribute("position",new gt(y,3)),this.setAttribute("normal",new gt(g,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yn(e.width,e.height,e.widthSegments,e.heightSegments)}}var np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ip=`#ifdef USE_ALPHAHASH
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
#endif`,sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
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
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mp=`#ifdef USE_IRIDESCENCE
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
#endif`,gp=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Tp=`#define PI 3.141592653589793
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
} // validated`,Ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vp=`#ifdef USE_GRADIENTMAP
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
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,$p=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qp=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,e0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,t0=`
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,O0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,V0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nm=`uniform sampler2D t2D;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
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
}`,lm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cm=`#define DISTANCE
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
}`,hm=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`uniform float scale;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 diffuse;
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
}`,ym=`#define LAMBERT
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
}`,vm=`#define LAMBERT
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
}`,_m=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,xm=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bm=`#define PHONG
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
}`,wm=`#define PHONG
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
}`,Tm=`#define STANDARD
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
}`,Em=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,Cm=`#define TOON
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
}`,Am=`#define TOON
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
}`,Rm=`uniform float size;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Dm=`uniform vec3 color;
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
}`,Im=`uniform float rotation;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:np,alphahash_pars_fragment:ip,alphamap_fragment:sp,alphamap_pars_fragment:rp,alphatest_fragment:op,alphatest_pars_fragment:ap,aomap_fragment:lp,aomap_pars_fragment:cp,batching_pars_vertex:hp,batching_vertex:up,begin_vertex:dp,beginnormal_vertex:fp,bsdfs:pp,iridescence_fragment:mp,bumpmap_pars_fragment:gp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:Mp,color_fragment:Sp,color_pars_fragment:xp,color_pars_vertex:bp,color_vertex:wp,common:Tp,cube_uv_reflection_fragment:Ep,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Ap,displacementmap_vertex:Rp,emissivemap_fragment:Pp,emissivemap_pars_fragment:Fp,colorspace_fragment:Dp,colorspace_pars_fragment:Ip,envmap_fragment:Lp,envmap_common_pars_fragment:Bp,envmap_pars_fragment:kp,envmap_pars_vertex:Up,envmap_physical_pars_fragment:$p,envmap_vertex:Np,fog_vertex:Op,fog_pars_vertex:zp,fog_fragment:Gp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Vp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:Yp,lights_toon_fragment:Zp,lights_toon_pars_fragment:Kp,lights_phong_fragment:Jp,lights_phong_pars_fragment:jp,lights_physical_fragment:Qp,lights_physical_pars_fragment:e0,lights_fragment_begin:t0,lights_fragment_maps:n0,lights_fragment_end:i0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:a0,map_fragment:l0,map_pars_fragment:c0,map_particle_fragment:h0,map_particle_pars_fragment:u0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:f0,morphinstance_vertex:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:y0,morphtarget_vertex:v0,normal_fragment_begin:_0,normal_fragment_maps:M0,normal_pars_fragment:S0,normal_pars_vertex:x0,normal_vertex:b0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:A0,opaque_fragment:R0,packing:P0,premultiplied_alpha_fragment:F0,project_vertex:D0,dithering_fragment:I0,dithering_pars_fragment:L0,roughnessmap_fragment:B0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:U0,shadowmap_pars_vertex:N0,shadowmap_vertex:O0,shadowmask_pars_fragment:z0,skinbase_vertex:G0,skinning_pars_vertex:H0,skinning_vertex:V0,skinnormal_vertex:W0,specularmap_fragment:X0,specularmap_pars_fragment:q0,tonemapping_fragment:Y0,tonemapping_pars_fragment:$0,transmission_fragment:Z0,transmission_pars_fragment:K0,uv_pars_fragment:J0,uv_pars_vertex:j0,uv_vertex:Q0,worldpos_vertex:em,background_vert:tm,background_frag:nm,backgroundCube_vert:im,backgroundCube_frag:sm,cube_vert:rm,cube_frag:om,depth_vert:am,depth_frag:lm,distanceRGBA_vert:cm,distanceRGBA_frag:hm,equirect_vert:um,equirect_frag:dm,linedashed_vert:fm,linedashed_frag:pm,meshbasic_vert:mm,meshbasic_frag:gm,meshlambert_vert:ym,meshlambert_frag:vm,meshmatcap_vert:_m,meshmatcap_frag:Mm,meshnormal_vert:Sm,meshnormal_frag:xm,meshphong_vert:bm,meshphong_frag:wm,meshphysical_vert:Tm,meshphysical_frag:Em,meshtoon_vert:Cm,meshtoon_frag:Am,points_vert:Rm,points_frag:Pm,shadow_vert:Fm,shadow_frag:Dm,sprite_vert:Im,sprite_frag:Lm},me={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Un={basic:{uniforms:Qt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Qt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Qt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Qt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Qt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Qt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Qt([me.points,me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Qt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Qt([me.common,me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Qt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Qt([me.sprite,me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Qt([me.common,me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Qt([me.lights,me.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Un.physical={uniforms:Qt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Xr={r:0,b:0,g:0},Ii=new vn,Bm=new st;function km(n,e,t,i,s,r,o){const a=new Re(0);let l=r===!0?0:1,h,c,u=null,d=0,f=null;function y(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function g(S){let v=!1;const _=y(S);_===null?p(a,l):_&&_.isColor&&(p(_,1),v=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,v){const _=y(v);_&&(_.isCubeTexture||_.mapping===wo)?(c===void 0&&(c=new Ke(new dt(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Us(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Ii.copy(v.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(Ii)),c.material.toneMapped=it.getTransfer(_.colorSpace)!==ft,(u!==_||d!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Ke(new yn(2,2),new In({name:"BackgroundMaterial",uniforms:Us(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=it.getTransfer(_.colorSpace)!==ft,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function p(S,v){S.getRGB(Xr,wu(n)),i.buffers.color.setClear(Xr.r,Xr.g,Xr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:g,addToRenderList:m}}function Um(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(x,R,L,U,H){let X=!1;const W=u(U,L,R);r!==W&&(r=W,h(r.object)),X=f(x,U,L,H),X&&y(x,U,L,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(x,R,L,U),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function h(x){return n.bindVertexArray(x)}function c(x){return n.deleteVertexArray(x)}function u(x,R,L){const U=L.wireframe===!0;let H=i[x.id];H===void 0&&(H={},i[x.id]=H);let X=H[R.id];X===void 0&&(X={},H[R.id]=X);let W=X[U];return W===void 0&&(W=d(l()),X[U]=W),W}function d(x){const R=[],L=[],U=[];for(let H=0;H<t;H++)R[H]=0,L[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:U,object:x,attributes:{},index:null}}function f(x,R,L,U){const H=r.attributes,X=R.attributes;let W=0;const q=L.getAttributes();for(const V in q)if(q[V].location>=0){const ne=H[V];let de=X[V];if(de===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(de=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(de=x.instanceColor)),ne===void 0||ne.attribute!==de||de&&ne.data!==de.data)return!0;W++}return r.attributesNum!==W||r.index!==U}function y(x,R,L,U){const H={},X=R.attributes;let W=0;const q=L.getAttributes();for(const V in q)if(q[V].location>=0){let ne=X[V];ne===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(ne=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(ne=x.instanceColor));const de={};de.attribute=ne,ne&&ne.data&&(de.data=ne.data),H[V]=de,W++}r.attributes=H,r.attributesNum=W,r.index=U}function g(){const x=r.newAttributes;for(let R=0,L=x.length;R<L;R++)x[R]=0}function m(x){p(x,0)}function p(x,R){const L=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;L[x]=1,U[x]===0&&(n.enableVertexAttribArray(x),U[x]=1),H[x]!==R&&(n.vertexAttribDivisor(x,R),H[x]=R)}function S(){const x=r.newAttributes,R=r.enabledAttributes;for(let L=0,U=R.length;L<U;L++)R[L]!==x[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function v(x,R,L,U,H,X,W){W===!0?n.vertexAttribIPointer(x,R,L,H,X):n.vertexAttribPointer(x,R,L,U,H,X)}function _(x,R,L,U){g();const H=U.attributes,X=L.getAttributes(),W=R.defaultAttributeValues;for(const q in X){const V=X[q];if(V.location>=0){let se=H[q];if(se===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(se=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(se=x.instanceColor)),se!==void 0){const ne=se.normalized,de=se.itemSize,Ee=e.get(se);if(Ee===void 0)continue;const Ye=Ee.buffer,$=Ee.type,te=Ee.bytesPerElement,Ce=$===n.INT||$===n.UNSIGNED_INT||se.gpuType===El;if(se.isInterleavedBufferAttribute){const ue=se.data,Ae=ue.stride,Be=se.offset;if(ue.isInstancedInterleavedBuffer){for(let ke=0;ke<V.locationSize;ke++)p(V.location+ke,ue.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ke=0;ke<V.locationSize;ke++)m(V.location+ke);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let ke=0;ke<V.locationSize;ke++)v(V.location+ke,de/V.locationSize,$,ne,Ae*te,(Be+de/V.locationSize*ke)*te,Ce)}else{if(se.isInstancedBufferAttribute){for(let ue=0;ue<V.locationSize;ue++)p(V.location+ue,se.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ue=0;ue<V.locationSize;ue++)m(V.location+ue);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let ue=0;ue<V.locationSize;ue++)v(V.location+ue,de/V.locationSize,$,ne,de*te,de/V.locationSize*ue*te,Ce)}}else if(W!==void 0){const ne=W[q];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(V.location,ne);break;case 3:n.vertexAttrib3fv(V.location,ne);break;case 4:n.vertexAttrib4fv(V.location,ne);break;default:n.vertexAttrib1fv(V.location,ne)}}}}S()}function C(){w();for(const x in i){const R=i[x];for(const L in R){const U=R[L];for(const H in U)c(U[H].object),delete U[H];delete R[L]}delete i[x]}}function E(x){if(i[x.id]===void 0)return;const R=i[x.id];for(const L in R){const U=R[L];for(const H in U)c(U[H].object),delete U[H];delete R[L]}delete i[x.id]}function A(x){for(const R in i){const L=i[R];if(L[x.id]===void 0)continue;const U=L[x.id];for(const H in U)c(U[H].object),delete U[H];delete L[x.id]}}function w(){M(),o=!0,r!==s&&(r=s,h(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function Nm(n,e,t){let i;function s(h){i=h}function r(h,c){n.drawArrays(i,h,c),t.update(c,i,1)}function o(h,c,u){u!==0&&(n.drawArraysInstanced(i,h,c,u),t.update(c,i,u))}function a(h,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let f=0;for(let y=0;y<u;y++)f+=c[y];t.update(f,i,1)}function l(h,c,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let y=0;y<h.length;y++)o(h[y],c[y],d[y]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,c,0,d,0,u);let y=0;for(let g=0;g<u;g++)y+=c[g]*d[g];t.update(y,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Om(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Dn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const w=A===xr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ni&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==zn&&!w)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=y>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:y,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:C,maxSamples:E}}function zm(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Ni,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,f){const y=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||y===null||y.length===0||r&&!m)r?c(null):h();else{const S=r?0:i,v=S*4;let _=p.clippingState||null;l.value=_,_=c(y,d,v,f);for(let C=0;C!==v;++C)_[C]=t[C];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(u,d,f,y){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,y!==!0||m===null){const p=f+g*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==g;++v,_+=4)o.copy(u[v]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Gm(n){let e=new WeakMap;function t(o,a){return a===Oa?o.mapping=Is:a===za&&(o.mapping=Ls),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Oa||a===za)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const h=new jf(l.height);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Ul extends Tu{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Es=4,Bc=[.125,.215,.35,.446,.526,.582],Vi=20,ia=new Ul,kc=new Re;let sa=null,ra=0,oa=0,aa=!1;const Oi=(1+Math.sqrt(5))/2,ms=1/Oi,Uc=[new F(-Oi,ms,0),new F(Oi,ms,0),new F(-ms,0,Oi),new F(ms,0,Oi),new F(0,Oi,-ms),new F(0,Oi,ms),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class ml{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sa,ra,oa),this._renderer.xr.enabled=aa,e.scissorTest=!1,qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:xr,format:Dn,colorSpace:Os,depthBuffer:!1},s=Nc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nc(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hm(r)),this._blurMaterial=Vm(r,e,t)}return s}_compileMaterial(e){const t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,ia)}_sceneToCubeUV(e,t,i,s){const a=new pn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(kc),c.toneMapping=vi,c.autoClear=!1;const f=new Zt({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),y=new Ke(new dt,f);let g=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,g=!0):(f.color.copy(kc),g=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(h[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,h[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,h[p]));const v=this._cubeSize;qr(s,S*v,p>2?v:0,v,v),c.setRenderTarget(s),g&&c.render(y,a),c.render(e,a)}y.geometry.dispose(),y.material.dispose(),c.toneMapping=d,c.autoClear=u,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Is||e.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;qr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ia)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Uc[(s-r-1)%Uc.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new Ke(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Vi-1),g=r/y,m=isFinite(r)?1+Math.floor(c*g):Vi;m>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);const p=[];let S=0;for(let A=0;A<Vi;++A){const w=A/g,M=Math.exp(-w*w/2);p.push(M),A===0?S+=M:A<m&&(S+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=y,d.mipInt.value=v-i;const _=this._sizeLods[s],C=3*_*(s>v-Es?s-v+Es:0),E=4*(this._cubeSize-_);qr(t,C,E,3*_,2*_),l.setRenderTarget(t),l.render(u,ia)}}function Hm(n){const e=[],t=[],i=[];let s=n;const r=n-Es+1+Bc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Es?l=Bc[o-n+Es-1]:o===0&&(l=0),i.push(l);const h=1/(a-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,y=6,g=3,m=2,p=1,S=new Float32Array(g*y*f),v=new Float32Array(m*y*f),_=new Float32Array(p*y*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,w=E>2?0:-1,M=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];S.set(M,g*y*E),v.set(d,m*y*E);const x=[E,E,E,E,E,E];_.set(x,p*y*E)}const C=new Xt;C.setAttribute("position",new an(S,g)),C.setAttribute("uv",new an(v,m)),C.setAttribute("faceIndex",new an(_,p)),e.push(C),s>Es&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Nc(n,e,t){const i=new Zi(n,e,t);return i.texture.mapping=wo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Vm(n,e,t){const i=new Float32Array(Vi),s=new F(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Oc(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function zc(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Nl(){return`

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
	`}function Wm(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,h=l===Oa||l===za,c=l===Is||l===Ls;if(h||c){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ml(n)),u=h?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return h&&f&&f.height>0||c&&f&&s(f)?(t===null&&(t=new ml(n)),u=h?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){const l=a.target;l.removeEventListener("dispose",r);const h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Xm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&lr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function qm(n,e,t,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const y in d.attributes)e.remove(d.attributes[y]);for(const y in d.morphAttributes){const g=d.morphAttributes[y];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const y in d)e.update(d[y],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const y in f){const g=f[y];for(let m=0,p=g.length;m<p;m++)e.update(g[m],n.ARRAY_BUFFER)}}function h(u){const d=[],f=u.index,y=u.attributes.position;let g=0;if(f!==null){const S=f.array;g=f.version;for(let v=0,_=S.length;v<_;v+=3){const C=S[v+0],E=S[v+1],A=S[v+2];d.push(C,E,E,A,A,C)}}else if(y!==void 0){const S=y.array;g=y.version;for(let v=0,_=S.length/3-1;v<_;v+=3){const C=v+0,E=v+1,A=v+2;d.push(C,E,E,A,A,C)}}else return;const m=new(vu(d)?bu:xu)(d,1);m.version=g;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function c(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function Ym(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function h(d,f,y){y!==0&&(n.drawElementsInstanced(i,f,r,d*o,y),t.update(f,i,y))}function c(d,f,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,y);let m=0;for(let p=0;p<y;p++)m+=f[p];t.update(m,i,1)}function u(d,f,y,g){if(y===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,g,0,y);let p=0;for(let S=0;S<y;S++)p+=f[S]*g[S];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function $m(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Zm(n,e,t){const i=new WeakMap,s=new wt;function r(o,a,l){const h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let x=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const y=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;y===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let C=a.attributes.position.count*_,E=1;C>e.maxTextureSize&&(E=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const A=new Float32Array(C*E*4*u),w=new Mu(A,C,E,u);w.type=zn,w.needsUpdate=!0;const M=_*4;for(let R=0;R<u;R++){const L=p[R],U=S[R],H=v[R],X=C*E*4*R;for(let W=0;W<L.count;W++){const q=W*M;y===!0&&(s.fromBufferAttribute(L,W),A[X+q+0]=s.x,A[X+q+1]=s.y,A[X+q+2]=s.z,A[X+q+3]=0),g===!0&&(s.fromBufferAttribute(U,W),A[X+q+4]=s.x,A[X+q+5]=s.y,A[X+q+6]=s.z,A[X+q+7]=0),m===!0&&(s.fromBufferAttribute(H,W),A[X+q+8]=s.x,A[X+q+9]=s.y,A[X+q+10]=s.z,A[X+q+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new ye(C,E)},i.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let y=0;for(let m=0;m<h.length;m++)y+=h[m];const g=a.morphTargetsRelative?1:1-y;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Km(n,e,t,i){let s=new WeakMap;function r(l){const h=i.render.frame,c=l.geometry,u=e.get(l,c);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function a(l){const h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}class Au extends Jt{constructor(e,t,i,s,r,o,a,l,h,c=As){if(c!==As&&c!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===As&&(i=$i),i===void 0&&c===ks&&(i=Bs),super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:gn,this.minFilter=l!==void 0?l:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Ru=new Jt,Gc=new Au(1,1),Pu=new Mu,Fu=new kf,Du=new Eu,Hc=[],Vc=[],Wc=new Float32Array(16),Xc=new Float32Array(9),qc=new Float32Array(4);function Hs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Hc[s];if(r===void 0&&(r=new Float32Array(s),Hc[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Eo(n,e){let t=Vc[e];t===void 0&&(t=new Int32Array(e),Vc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Jm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function Qm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function eg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function tg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,i))return;qc.set(i),n.uniformMatrix2fv(this.addr,!1,qc),Gt(t,i)}}function ng(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,i))return;Xc.set(i),n.uniformMatrix3fv(this.addr,!1,Xc),Gt(t,i)}}function ig(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,i))return;Wc.set(i),n.uniformMatrix4fv(this.addr,!1,Wc),Gt(t,i)}}function sg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function rg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function og(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function ag(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function lg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function hg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function ug(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function dg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Gc.compareFunction=yu,r=Gc):r=Ru,t.setTexture2D(e||r,s)}function fg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Fu,s)}function pg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Du,s)}function mg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Pu,s)}function gg(n){switch(n){case 5126:return Jm;case 35664:return jm;case 35665:return Qm;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return sg;case 35667:case 35671:return rg;case 35668:case 35672:return og;case 35669:case 35673:return ag;case 5125:return lg;case 36294:return cg;case 36295:return hg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}function yg(n,e){n.uniform1fv(this.addr,e)}function vg(n,e){const t=Hs(e,this.size,2);n.uniform2fv(this.addr,t)}function _g(n,e){const t=Hs(e,this.size,3);n.uniform3fv(this.addr,t)}function Mg(n,e){const t=Hs(e,this.size,4);n.uniform4fv(this.addr,t)}function Sg(n,e){const t=Hs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xg(n,e){const t=Hs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function bg(n,e){const t=Hs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wg(n,e){n.uniform1iv(this.addr,e)}function Tg(n,e){n.uniform2iv(this.addr,e)}function Eg(n,e){n.uniform3iv(this.addr,e)}function Cg(n,e){n.uniform4iv(this.addr,e)}function Ag(n,e){n.uniform1uiv(this.addr,e)}function Rg(n,e){n.uniform2uiv(this.addr,e)}function Pg(n,e){n.uniform3uiv(this.addr,e)}function Fg(n,e){n.uniform4uiv(this.addr,e)}function Dg(n,e,t){const i=this.cache,s=e.length,r=Eo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ru,r[o])}function Ig(n,e,t){const i=this.cache,s=e.length,r=Eo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Fu,r[o])}function Lg(n,e,t){const i=this.cache,s=e.length,r=Eo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Du,r[o])}function Bg(n,e,t){const i=this.cache,s=e.length,r=Eo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Pu,r[o])}function kg(n){switch(n){case 5126:return yg;case 35664:return vg;case 35665:return _g;case 35666:return Mg;case 35674:return Sg;case 35675:return xg;case 35676:return bg;case 5124:case 35670:return wg;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return Cg;case 5125:return Ag;case 36294:return Rg;case 36295:return Pg;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Bg}}class Ug{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gg(t.type)}}class Ng{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kg(t.type)}}class Og{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const la=/(\w+)(\])?(\[|\.)?/g;function Yc(n,e){n.seq.push(e),n.map[e.id]=e}function zg(n,e,t){const i=n.name,s=i.length;for(la.lastIndex=0;;){const r=la.exec(i),o=la.lastIndex;let a=r[1];const l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Yc(t,h===void 0?new Ug(a,n,e):new Ng(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Og(a),Yc(t,u)),t=u}}}class fo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);zg(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function $c(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Gg=37297;let Hg=0;function Vg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Zc=new $e;function Wg(n){it._getMatrix(Zc,it.workingColorSpace,n);const e=`mat3( ${Zc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case To:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Vg(n.getShaderSource(e),o)}else return s}function Xg(n,e){const t=Wg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qg(n,e){let t;switch(e){case $d:t="Linear";break;case Zd:t="Reinhard";break;case Kd:t="Cineon";break;case ru:t="ACESFilmic";break;case jd:t="AgX";break;case Qd:t="Neutral";break;case Jd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Yr=new F;function Yg(){it.getLuminanceCoefficients(Yr);const n=Yr.x.toFixed(4),e=Yr.y.toFixed(4),t=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $g(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function Zg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Kg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function cr(n){return n!==""}function Jc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(n){return n.replace(Jg,Qg)}const jg=new Map;function Qg(n,e){let t=Ze[e];if(t===void 0){const i=jg.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return gl(t)}const ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qc(n){return n.replace(ey,ty)}function ty(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ny(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===iu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ra?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function iy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Is:case Ls:e="ENVMAP_TYPE_CUBE";break;case wo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ls:e="ENVMAP_MODE_REFRACTION";break}return e}function ry(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case su:e="ENVMAP_BLENDING_MULTIPLY";break;case qd:e="ENVMAP_BLENDING_MIX";break;case Yd:e="ENVMAP_BLENDING_ADD";break}return e}function oy(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ay(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ny(t),h=iy(t),c=sy(t),u=ry(t),d=oy(t),f=$g(t),y=Zg(r),g=s.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(cr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(cr).join(`
`),p.length>0&&(p+=`
`)):(m=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),p=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==vi?qg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Xg("linearToOutputTexel",t.outputColorSpace),Yg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cr).join(`
`)),o=gl(o),o=Jc(o,t),o=jc(o,t),a=gl(a),a=Jc(a,t),a=jc(a,t),o=Qc(o),a=Qc(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=S+m+o,_=S+p+a,C=$c(s,s.VERTEX_SHADER,v),E=$c(s,s.FRAGMENT_SHADER,_);s.attachShader(g,C),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(R){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(g).trim(),U=s.getShaderInfoLog(C).trim(),H=s.getShaderInfoLog(E).trim();let X=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,C,E);else{const q=Kc(s,C,"vertex"),V=Kc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+q+`
`+V)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||H==="")&&(W=!1);W&&(R.diagnostics={runnable:X,programLog:L,vertexShader:{log:U,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(C),s.deleteShader(E),w=new fo(s,g),M=Kg(s,g)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(g,Gg)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=E,this}let ly=0;class cy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new hy(e),t.set(e,i)),i}}class hy{constructor(e){this.id=ly++,this.code=e,this.usedTimes=0}}function uy(n,e,t,i,s,r,o){const a=new Bl,l=new cy,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return h.add(M),M===0?"uv":`uv${M}`}function m(M,x,R,L,U){const H=L.fog,X=U.geometry,W=M.isMeshStandardMaterial?L.environment:null,q=(M.isMeshStandardMaterial?t:e).get(M.envMap||W),V=q&&q.mapping===wo?q.image.height:null,se=y[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const ne=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,de=ne!==void 0?ne.length:0;let Ee=0;X.morphAttributes.position!==void 0&&(Ee=1),X.morphAttributes.normal!==void 0&&(Ee=2),X.morphAttributes.color!==void 0&&(Ee=3);let Ye,$,te,Ce;if(se){const at=Un[se];Ye=at.vertexShader,$=at.fragmentShader}else Ye=M.vertexShader,$=M.fragmentShader,l.update(M),te=l.getVertexShaderID(M),Ce=l.getFragmentShaderID(M);const ue=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Be=U.isInstancedMesh===!0,ke=U.isBatchedMesh===!0,ot=!!M.map,He=!!M.matcap,lt=!!q,O=!!M.aoMap,St=!!M.lightMap,Je=!!M.bumpMap,Le=!!M.normalMap,oe=!!M.displacementMap,Fe=!!M.emissiveMap,le=!!M.metalnessMap,P=!!M.roughnessMap,b=M.anisotropy>0,G=M.clearcoat>0,Q=M.dispersion>0,ee=M.iridescence>0,K=M.sheen>0,De=M.transmission>0,ce=b&&!!M.anisotropyMap,Te=G&&!!M.clearcoatMap,Qe=G&&!!M.clearcoatNormalMap,ie=G&&!!M.clearcoatRoughnessMap,be=ee&&!!M.iridescenceMap,ze=ee&&!!M.iridescenceThicknessMap,Ge=K&&!!M.sheenColorMap,Me=K&&!!M.sheenRoughnessMap,et=!!M.specularMap,Xe=!!M.specularColorMap,ht=!!M.specularIntensityMap,N=De&&!!M.transmissionMap,ae=De&&!!M.thicknessMap,Y=!!M.gradientMap,Z=!!M.alphaMap,ge=M.alphaTest>0,fe=!!M.alphaHash,We=!!M.extensions;let yt=vi;M.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(yt=n.toneMapping);const It={shaderID:se,shaderType:M.type,shaderName:M.name,vertexShader:Ye,fragmentShader:$,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:Ce,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ke,batchingColor:ke&&U._colorsTexture!==null,instancing:Be,instancingColor:Be&&U.instanceColor!==null,instancingMorph:Be&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Os,alphaToCoverage:!!M.alphaToCoverage,map:ot,matcap:He,envMap:lt,envMapMode:lt&&q.mapping,envMapCubeUVHeight:V,aoMap:O,lightMap:St,bumpMap:Je,normalMap:Le,displacementMap:d&&oe,emissiveMap:Fe,normalMapObjectSpace:Le&&M.normalMapType===sf,normalMapTangentSpace:Le&&M.normalMapType===gu,metalnessMap:le,roughnessMap:P,anisotropy:b,anisotropyMap:ce,clearcoat:G,clearcoatMap:Te,clearcoatNormalMap:Qe,clearcoatRoughnessMap:ie,dispersion:Q,iridescence:ee,iridescenceMap:be,iridescenceThicknessMap:ze,sheen:K,sheenColorMap:Ge,sheenRoughnessMap:Me,specularMap:et,specularColorMap:Xe,specularIntensityMap:ht,transmission:De,transmissionMap:N,thicknessMap:ae,gradientMap:Y,opaque:M.transparent===!1&&M.blending===yi&&M.alphaToCoverage===!1,alphaMap:Z,alphaTest:ge,alphaHash:fe,combine:M.combine,mapUv:ot&&g(M.map.channel),aoMapUv:O&&g(M.aoMap.channel),lightMapUv:St&&g(M.lightMap.channel),bumpMapUv:Je&&g(M.bumpMap.channel),normalMapUv:Le&&g(M.normalMap.channel),displacementMapUv:oe&&g(M.displacementMap.channel),emissiveMapUv:Fe&&g(M.emissiveMap.channel),metalnessMapUv:le&&g(M.metalnessMap.channel),roughnessMapUv:P&&g(M.roughnessMap.channel),anisotropyMapUv:ce&&g(M.anisotropyMap.channel),clearcoatMapUv:Te&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Me&&g(M.sheenRoughnessMap.channel),specularMapUv:et&&g(M.specularMap.channel),specularColorMapUv:Xe&&g(M.specularColorMap.channel),specularIntensityMapUv:ht&&g(M.specularIntensityMap.channel),transmissionMapUv:N&&g(M.transmissionMap.channel),thicknessMapUv:ae&&g(M.thicknessMap.channel),alphaMapUv:Z&&g(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Le||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(ot||Z),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ae,skinning:U.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ee,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:ot&&M.map.isVideoTexture===!0&&it.getTransfer(M.map.colorSpace)===ft,decodeVideoTextureEmissive:Fe&&M.emissiveMap.isVideoTexture===!0&&it.getTransfer(M.emissiveMap.colorSpace)===ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pn,flipSided:M.side===Kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:We&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&M.extensions.multiDraw===!0||ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return It.vertexUv1s=h.has(1),It.vertexUv2s=h.has(2),It.vertexUv3s=h.has(3),h.clear(),It}function p(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)x.push(R),x.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(S(x,M),v(x,M),x.push(n.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function S(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function v(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const x=y[M.type];let R;if(x){const L=Un[x];R=$f.clone(L.uniforms)}else R=M.uniforms;return R}function C(M,x){let R;for(let L=0,U=c.length;L<U;L++){const H=c[L];if(H.cacheKey===x){R=H,++R.usedTimes;break}}return R===void 0&&(R=new ay(n,x,M,r),c.push(R)),R}function E(M){if(--M.usedTimes===0){const x=c.indexOf(M);c[x]=c[c.length-1],c.pop(),M.destroy()}}function A(M){l.remove(M)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:w}}function dy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function fy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function th(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,y,g,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:y,renderOrder:u.renderOrder,z:g,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=y,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function a(u,d,f,y,g,m){const p=o(u,d,f,y,g,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,y,g,m){const p=o(u,d,f,y,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function h(u,d){t.length>1&&t.sort(u||fy),i.length>1&&i.sort(d||th),s.length>1&&s.sort(d||th)}function c(){for(let u=e,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function py(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new nh,n.set(i,[o])):s>=r.length?(o=new nh,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function my(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Re};break;case"SpotLight":t={position:new F,direction:new F,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function gy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let yy=0;function vy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _y(n){const e=new my,t=gy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new F);const s=new F,r=new st,o=new st;function a(h){let c=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,y=0,g=0,m=0,p=0,S=0,v=0,_=0,C=0,E=0,A=0;h.sort(vy);for(let M=0,x=h.length;M<x;M++){const R=h[M],L=R.color,U=R.intensity,H=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=L.r*U,u+=L.g*U,d+=L.b*U;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],U);A++}else if(R.isDirectionalLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const q=R.shadow,V=t.get(R);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=R.shadow.matrix,S++}i.directional[f]=W,f++}else if(R.isSpotLight){const W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(L).multiplyScalar(U),W.distance=H,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[g]=W;const q=R.shadow;if(R.map&&(i.spotLightMap[C]=R.map,C++,q.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[g]=q.matrix,R.castShadow){const V=t.get(R);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,i.spotShadow[g]=V,i.spotShadowMap[g]=X,_++}g++}else if(R.isRectAreaLight){const W=e.get(R);W.color.copy(L).multiplyScalar(U),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=W,m++}else if(R.isPointLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const q=R.shadow,V=t.get(R);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,i.pointShadow[y]=V,i.pointShadowMap[y]=X,i.pointShadowMatrix[y]=R.shadow.matrix,v++}i.point[y]=W,y++}else if(R.isHemisphereLight){const W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(U),W.groundColor.copy(R.groundColor).multiplyScalar(U),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;const w=i.hash;(w.directionalLength!==f||w.pointLength!==y||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==S||w.numPointShadows!==v||w.numSpotShadows!==_||w.numSpotMaps!==C||w.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=y,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+C-E,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,w.directionalLength=f,w.pointLength=y,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=S,w.numPointShadows=v,w.numSpotShadows=_,w.numSpotMaps=C,w.numLightProbes=A,i.version=yy++)}function l(h,c){let u=0,d=0,f=0,y=0,g=0;const m=c.matrixWorldInverse;for(let p=0,S=h.length;p<S;p++){const v=h[p];if(v.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const _=i.rectArea[y];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const _=i.hemi[g];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function ih(n){const e=new _y(n),t=[],i=[];function s(c){h.camera=c,t.length=0,i.length=0}function r(c){t.push(c)}function o(c){i.push(c)}function a(){e.setup(t)}function l(c){e.setupView(t,c)}const h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function My(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new ih(n),e.set(s,[a])):r>=o.length?(a=new ih(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class Sy extends xi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xy extends xi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const by=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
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
}`;function Ty(n,e,t){let i=new kl;const s=new ye,r=new ye,o=new wt,a=new Sy({depthPacking:nf}),l=new xy,h={},c=t.maxTextureSize,u={[Mi]:Kt,[Kt]:Mi,[Pn]:Pn},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:by,fragmentShader:wy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const y=new Xt;y.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ke(y,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iu;let p=this.type;this.render=function(E,A,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const M=n.getRenderTarget(),x=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(gi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const U=p!==Zn&&this.type===Zn,H=p===Zn&&this.type!==Zn;for(let X=0,W=E.length;X<W;X++){const q=E[X],V=q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const se=V.getFrameExtents();if(s.multiply(se),r.copy(V.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/se.x),s.x=r.x*se.x,V.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/se.y),s.y=r.y*se.y,V.mapSize.y=r.y)),V.map===null||U===!0||H===!0){const de=this.type!==Zn?{minFilter:gn,magFilter:gn}:{};V.map!==null&&V.map.dispose(),V.map=new Zi(s.x,s.y,de),V.map.texture.name=q.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const ne=V.getViewportCount();for(let de=0;de<ne;de++){const Ee=V.getViewport(de);o.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),L.viewport(o),V.updateMatrices(q,de),i=V.getFrustum(),_(A,w,V.camera,q,this.type)}V.isPointLightShadow!==!0&&this.type===Zn&&S(V,w),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,x,R)};function S(E,A){const w=e.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Zi(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,w,d,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,w,f,g,null)}function v(E,A,w,M){let x=null;const R=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)x=R;else if(x=w.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const L=x.uuid,U=A.uuid;let H=h[L];H===void 0&&(H={},h[L]=H);let X=H[U];X===void 0&&(X=x.clone(),H[U]=X,A.addEventListener("dispose",C)),x=X}if(x.visible=A.visible,x.wireframe=A.wireframe,M===Zn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,w.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const L=n.properties.get(x);L.light=w}return x}function _(E,A,w,M,x){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Zn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const U=e.update(E),H=E.material;if(Array.isArray(H)){const X=U.groups;for(let W=0,q=X.length;W<q;W++){const V=X[W],se=H[V.materialIndex];if(se&&se.visible){const ne=v(E,se,M,x);E.onBeforeShadow(n,E,A,w,U,ne,V),n.renderBufferDirect(w,null,U,ne,E,V),E.onAfterShadow(n,E,A,w,U,ne,V)}}}else if(H.visible){const X=v(E,H,M,x);E.onBeforeShadow(n,E,A,w,U,X,null),n.renderBufferDirect(w,null,U,X,E,null),E.onAfterShadow(n,E,A,w,U,X,null)}}const L=E.children;for(let U=0,H=L.length;U<H;U++)_(L[U],A,w,M,x)}function C(E){E.target.removeEventListener("dispose",C);for(const w in h){const M=h[w],x=E.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const Ey={[Da]:Ia,[La]:Ua,[Ba]:Na,[Ds]:ka,[Ia]:Da,[Ua]:La,[Na]:Ba,[ka]:Ds};function Cy(n,e){function t(){let N=!1;const ae=new wt;let Y=null;const Z=new wt(0,0,0,0);return{setMask:function(ge){Y!==ge&&!N&&(n.colorMask(ge,ge,ge,ge),Y=ge)},setLocked:function(ge){N=ge},setClear:function(ge,fe,We,yt,It){It===!0&&(ge*=yt,fe*=yt,We*=yt),ae.set(ge,fe,We,yt),Z.equals(ae)===!1&&(n.clearColor(ge,fe,We,yt),Z.copy(ae))},reset:function(){N=!1,Y=null,Z.set(-1,0,0,0)}}}function i(){let N=!1,ae=!1,Y=null,Z=null,ge=null;return{setReversed:function(fe){if(ae!==fe){const We=e.get("EXT_clip_control");ae?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);const yt=ge;ge=null,this.setClear(yt)}ae=fe},getReversed:function(){return ae},setTest:function(fe){fe?ue(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(fe){Y!==fe&&!N&&(n.depthMask(fe),Y=fe)},setFunc:function(fe){if(ae&&(fe=Ey[fe]),Z!==fe){switch(fe){case Da:n.depthFunc(n.NEVER);break;case Ia:n.depthFunc(n.ALWAYS);break;case La:n.depthFunc(n.LESS);break;case Ds:n.depthFunc(n.LEQUAL);break;case Ba:n.depthFunc(n.EQUAL);break;case ka:n.depthFunc(n.GEQUAL);break;case Ua:n.depthFunc(n.GREATER);break;case Na:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=fe}},setLocked:function(fe){N=fe},setClear:function(fe){ge!==fe&&(ae&&(fe=1-fe),n.clearDepth(fe),ge=fe)},reset:function(){N=!1,Y=null,Z=null,ge=null,ae=!1}}}function s(){let N=!1,ae=null,Y=null,Z=null,ge=null,fe=null,We=null,yt=null,It=null;return{setTest:function(at){N||(at?ue(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(at){ae!==at&&!N&&(n.stencilMask(at),ae=at)},setFunc:function(at,Vt,_n){(Y!==at||Z!==Vt||ge!==_n)&&(n.stencilFunc(at,Vt,_n),Y=at,Z=Vt,ge=_n)},setOp:function(at,Vt,_n){(fe!==at||We!==Vt||yt!==_n)&&(n.stencilOp(at,Vt,_n),fe=at,We=Vt,yt=_n)},setLocked:function(at){N=at},setClear:function(at){It!==at&&(n.clearStencil(at),It=at)},reset:function(){N=!1,ae=null,Y=null,Z=null,ge=null,fe=null,We=null,yt=null,It=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,h=new WeakMap;let c={},u={},d=new WeakMap,f=[],y=null,g=!1,m=null,p=null,S=null,v=null,_=null,C=null,E=null,A=new Re(0,0,0),w=0,M=!1,x=null,R=null,L=null,U=null,H=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,q=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=q>=2);let se=null,ne={};const de=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),Ye=new wt().fromArray(de),$=new wt().fromArray(Ee);function te(N,ae,Y,Z){const ge=new Uint8Array(4),fe=n.createTexture();n.bindTexture(N,fe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<Y;We++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(ae+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return fe}const Ce={};Ce[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(n.DEPTH_TEST),o.setFunc(Ds),Je(!1),Le(cc),ue(n.CULL_FACE),O(gi);function ue(N){c[N]!==!0&&(n.enable(N),c[N]=!0)}function Ae(N){c[N]!==!1&&(n.disable(N),c[N]=!1)}function Be(N,ae){return u[N]!==ae?(n.bindFramebuffer(N,ae),u[N]=ae,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ae),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function ke(N,ae){let Y=f,Z=!1;if(N){Y=d.get(ae),Y===void 0&&(Y=[],d.set(ae,Y));const ge=N.textures;if(Y.length!==ge.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,We=ge.length;fe<We;fe++)Y[fe]=n.COLOR_ATTACHMENT0+fe;Y.length=ge.length,Z=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,Z=!0);Z&&n.drawBuffers(Y)}function ot(N){return y!==N?(n.useProgram(N),y=N,!0):!1}const He={[Hi]:n.FUNC_ADD,[Rd]:n.FUNC_SUBTRACT,[Pd]:n.FUNC_REVERSE_SUBTRACT};He[Fd]=n.MIN,He[Dd]=n.MAX;const lt={[Id]:n.ZERO,[Ld]:n.ONE,[Bd]:n.SRC_COLOR,[Pa]:n.SRC_ALPHA,[Gd]:n.SRC_ALPHA_SATURATE,[Od]:n.DST_COLOR,[Ud]:n.DST_ALPHA,[kd]:n.ONE_MINUS_SRC_COLOR,[Fa]:n.ONE_MINUS_SRC_ALPHA,[zd]:n.ONE_MINUS_DST_COLOR,[Nd]:n.ONE_MINUS_DST_ALPHA,[Hd]:n.CONSTANT_COLOR,[Vd]:n.ONE_MINUS_CONSTANT_COLOR,[Wd]:n.CONSTANT_ALPHA,[Xd]:n.ONE_MINUS_CONSTANT_ALPHA};function O(N,ae,Y,Z,ge,fe,We,yt,It,at){if(N===gi){g===!0&&(Ae(n.BLEND),g=!1);return}if(g===!1&&(ue(n.BLEND),g=!0),N!==Ad){if(N!==m||at!==M){if((p!==Hi||_!==Hi)&&(n.blendEquation(n.FUNC_ADD),p=Hi,_=Hi),at)switch(N){case yi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case po:n.blendFunc(n.ONE,n.ONE);break;case hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case yi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case po:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,v=null,C=null,E=null,A.set(0,0,0),w=0,m=N,M=at}return}ge=ge||ae,fe=fe||Y,We=We||Z,(ae!==p||ge!==_)&&(n.blendEquationSeparate(He[ae],He[ge]),p=ae,_=ge),(Y!==S||Z!==v||fe!==C||We!==E)&&(n.blendFuncSeparate(lt[Y],lt[Z],lt[fe],lt[We]),S=Y,v=Z,C=fe,E=We),(yt.equals(A)===!1||It!==w)&&(n.blendColor(yt.r,yt.g,yt.b,It),A.copy(yt),w=It),m=N,M=!1}function St(N,ae){N.side===Pn?Ae(n.CULL_FACE):ue(n.CULL_FACE);let Y=N.side===Kt;ae&&(Y=!Y),Je(Y),N.blending===yi&&N.transparent===!1?O(gi):O(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const Z=N.stencilWrite;a.setTest(Z),Z&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Fe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function Je(N){x!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),x=N)}function Le(N){N!==Td?(ue(n.CULL_FACE),N!==R&&(N===cc?n.cullFace(n.BACK):N===Ed?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),R=N}function oe(N){N!==L&&(W&&n.lineWidth(N),L=N)}function Fe(N,ae,Y){N?(ue(n.POLYGON_OFFSET_FILL),(U!==ae||H!==Y)&&(n.polygonOffset(ae,Y),U=ae,H=Y)):Ae(n.POLYGON_OFFSET_FILL)}function le(N){N?ue(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function P(N){N===void 0&&(N=n.TEXTURE0+X-1),se!==N&&(n.activeTexture(N),se=N)}function b(N,ae,Y){Y===void 0&&(se===null?Y=n.TEXTURE0+X-1:Y=se);let Z=ne[Y];Z===void 0&&(Z={type:void 0,texture:void 0},ne[Y]=Z),(Z.type!==N||Z.texture!==ae)&&(se!==Y&&(n.activeTexture(Y),se=Y),n.bindTexture(N,ae||Ce[N]),Z.type=N,Z.texture=ae)}function G(){const N=ne[se];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function be(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ze(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ge(N){Ye.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Ye.copy(N))}function Me(N){$.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function et(N,ae){let Y=h.get(ae);Y===void 0&&(Y=new WeakMap,h.set(ae,Y));let Z=Y.get(N);Z===void 0&&(Z=n.getUniformBlockIndex(ae,N.name),Y.set(N,Z))}function Xe(N,ae){const Z=h.get(ae).get(N);l.get(ae)!==Z&&(n.uniformBlockBinding(ae,Z,N.__bindingPointIndex),l.set(ae,Z))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},se=null,ne={},u={},d=new WeakMap,f=[],y=null,g=!1,m=null,p=null,S=null,v=null,_=null,C=null,E=null,A=new Re(0,0,0),w=0,M=!1,x=null,R=null,L=null,U=null,H=null,Ye.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Ae,bindFramebuffer:Be,drawBuffers:ke,useProgram:ot,setBlending:O,setMaterial:St,setFlipSided:Je,setCullFace:Le,setLineWidth:oe,setPolygonOffset:Fe,setScissorTest:le,activeTexture:P,bindTexture:b,unbindTexture:G,compressedTexImage2D:Q,compressedTexImage3D:ee,texImage2D:be,texImage3D:ze,updateUBOMapping:et,uniformBlockBinding:Xe,texStorage2D:Qe,texStorage3D:ie,texSubImage2D:K,texSubImage3D:De,compressedTexSubImage2D:ce,compressedTexSubImage3D:Te,scissor:Ge,viewport:Me,reset:ht}}function sh(n,e,t,i){const s=Ay(i);switch(t){case hu:return n*e;case du:return n*e;case fu:return n*e*2;case Rl:return n*e/s.components*s.byteLength;case Pl:return n*e/s.components*s.byteLength;case pu:return n*e*2/s.components*s.byteLength;case Fl:return n*e*2/s.components*s.byteLength;case uu:return n*e*3/s.components*s.byteLength;case Dn:return n*e*4/s.components*s.byteLength;case Dl:return n*e*4/s.components*s.byteLength;case ao:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case co:case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Va:case Xa:return Math.max(n,16)*Math.max(e,8)/4;case Ha:case Wa:return Math.max(n,8)*Math.max(e,8)/2;case qa:case Ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ja:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case al:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uo:case cl:case hl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case mu:case ul:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dl:case fl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ay(n){switch(n){case ni:case au:return{byteLength:1,components:1};case yr:case lu:case xr:return{byteLength:2,components:1};case Cl:case Al:return{byteLength:2,components:4};case $i:case El:case zn:return{byteLength:4,components:1};case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ry(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ye,c=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(P,b){return f?new OffscreenCanvas(P,b):go("canvas")}function g(P,b,G){let Q=1;const ee=le(P);if((ee.width>G||ee.height>G)&&(Q=G/Math.max(ee.width,ee.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(Q*ee.width),De=Math.floor(Q*ee.height);u===void 0&&(u=y(K,De));const ce=b?y(K,De):u;return ce.width=K,ce.height=De,ce.getContext("2d").drawImage(P,0,0,K,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+K+"x"+De+")."),ce}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,b,G,Q,ee=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=b;if(b===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),b===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8)),b===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),b===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),b===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),b===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),b===n.RGBA){const De=ee?To:it.getTransfer(Q);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=De===ft?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(P,b){let G;return P?b===null||b===$i||b===Bs?G=n.DEPTH24_STENCIL8:b===zn?G=n.DEPTH32F_STENCIL8:b===yr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$i||b===Bs?G=n.DEPTH_COMPONENT24:b===zn?G=n.DEPTH_COMPONENT32F:b===yr&&(G=n.DEPTH_COMPONENT16),G}function C(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==gn&&P.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function E(P){const b=P.target;b.removeEventListener("dispose",E),w(b),b.isVideoTexture&&c.delete(b)}function A(P){const b=P.target;b.removeEventListener("dispose",A),x(b)}function w(P){const b=i.get(P);if(b.__webglInit===void 0)return;const G=P.source,Q=d.get(G);if(Q){const ee=Q[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(P),Object.keys(Q).length===0&&d.delete(G)}i.remove(P)}function M(P){const b=i.get(P);n.deleteTexture(b.__webglTexture);const G=P.source,Q=d.get(G);delete Q[b.__cacheKey],o.memory.textures--}function x(P){const b=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let ee=0;ee<b.__webglFramebuffer[Q].length;ee++)n.deleteFramebuffer(b.__webglFramebuffer[Q][ee]);else n.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[Q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=P.textures;for(let Q=0,ee=G.length;Q<ee;Q++){const K=i.get(G[Q]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(G[Q])}i.remove(P)}let R=0;function L(){R=0}function U(){const P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function H(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function X(P,b){const G=i.get(P);if(P.isVideoTexture&&oe(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,P,b);return}}t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function W(P,b){const G=i.get(P);if(P.version>0&&G.__version!==P.version){$(G,P,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function q(P,b){const G=i.get(P);if(P.version>0&&G.__version!==P.version){$(G,P,b);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function V(P,b){const G=i.get(P);if(P.version>0&&G.__version!==P.version){te(G,P,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}const se={[gr]:n.REPEAT,[Jn]:n.CLAMP_TO_EDGE,[Ga]:n.MIRRORED_REPEAT},ne={[gn]:n.NEAREST,[ef]:n.NEAREST_MIPMAP_NEAREST,[Cr]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[ko]:n.LINEAR_MIPMAP_NEAREST,[fi]:n.LINEAR_MIPMAP_LINEAR},de={[rf]:n.NEVER,[uf]:n.ALWAYS,[of]:n.LESS,[yu]:n.LEQUAL,[af]:n.EQUAL,[hf]:n.GEQUAL,[lf]:n.GREATER,[cf]:n.NOTEQUAL};function Ee(P,b){if(b.type===zn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===mn||b.magFilter===ko||b.magFilter===Cr||b.magFilter===fi||b.minFilter===mn||b.minFilter===ko||b.minFilter===Cr||b.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,se[b.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,se[b.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,se[b.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ne[b.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ne[b.minFilter]),b.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,de[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===gn||b.minFilter!==Cr&&b.minFilter!==fi||b.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ye(P,b){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",E));const Q=b.source;let ee=d.get(Q);ee===void 0&&(ee={},d.set(Q,ee));const K=H(b);if(K!==P.__cacheKey){ee[K]===void 0&&(ee[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ee[K].usedTimes++;const De=ee[P.__cacheKey];De!==void 0&&(ee[P.__cacheKey].usedTimes--,De.usedTimes===0&&M(b)),P.__cacheKey=K,P.__webglTexture=ee[K].texture}return G}function $(P,b,G){let Q=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=n.TEXTURE_3D);const ee=Ye(P,b),K=b.source;t.bindTexture(Q,P.__webglTexture,n.TEXTURE0+G);const De=i.get(K);if(K.version!==De.__version||ee===!0){t.activeTexture(n.TEXTURE0+G);const ce=it.getPrimaries(it.workingColorSpace),Te=b.colorSpace===Kn?null:it.getPrimaries(b.colorSpace),Qe=b.colorSpace===Kn||ce===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let ie=g(b.image,!1,s.maxTextureSize);ie=Fe(b,ie);const be=r.convert(b.format,b.colorSpace),ze=r.convert(b.type);let Ge=v(b.internalFormat,be,ze,b.colorSpace,b.isVideoTexture);Ee(Q,b);let Me;const et=b.mipmaps,Xe=b.isVideoTexture!==!0,ht=De.__version===void 0||ee===!0,N=K.dataReady,ae=C(b,ie);if(b.isDepthTexture)Ge=_(b.format===ks,b.type),ht&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,Ge,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Ge,ie.width,ie.height,0,be,ze,null));else if(b.isDataTexture)if(et.length>0){Xe&&ht&&t.texStorage2D(n.TEXTURE_2D,ae,Ge,et[0].width,et[0].height);for(let Y=0,Z=et.length;Y<Z;Y++)Me=et[Y],Xe?N&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Me.width,Me.height,be,ze,Me.data):t.texImage2D(n.TEXTURE_2D,Y,Ge,Me.width,Me.height,0,be,ze,Me.data);b.generateMipmaps=!1}else Xe?(ht&&t.texStorage2D(n.TEXTURE_2D,ae,Ge,ie.width,ie.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie.width,ie.height,be,ze,ie.data)):t.texImage2D(n.TEXTURE_2D,0,Ge,ie.width,ie.height,0,be,ze,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Xe&&ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Ge,et[0].width,et[0].height,ie.depth);for(let Y=0,Z=et.length;Y<Z;Y++)if(Me=et[Y],b.format!==Dn)if(be!==null)if(Xe){if(N)if(b.layerUpdates.size>0){const ge=sh(Me.width,Me.height,b.format,b.type);for(const fe of b.layerUpdates){const We=Me.data.subarray(fe*ge/Me.data.BYTES_PER_ELEMENT,(fe+1)*ge/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,fe,Me.width,Me.height,1,be,We)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Me.width,Me.height,ie.depth,be,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Ge,Me.width,Me.height,ie.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Me.width,Me.height,ie.depth,be,ze,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,Ge,Me.width,Me.height,ie.depth,0,be,ze,Me.data)}else{Xe&&ht&&t.texStorage2D(n.TEXTURE_2D,ae,Ge,et[0].width,et[0].height);for(let Y=0,Z=et.length;Y<Z;Y++)Me=et[Y],b.format!==Dn?be!==null?Xe?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,Me.width,Me.height,be,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,Ge,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?N&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Me.width,Me.height,be,ze,Me.data):t.texImage2D(n.TEXTURE_2D,Y,Ge,Me.width,Me.height,0,be,ze,Me.data)}else if(b.isDataArrayTexture)if(Xe){if(ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Ge,ie.width,ie.height,ie.depth),N)if(b.layerUpdates.size>0){const Y=sh(ie.width,ie.height,b.format,b.type);for(const Z of b.layerUpdates){const ge=ie.data.subarray(Z*Y/ie.data.BYTES_PER_ELEMENT,(Z+1)*Y/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,ie.width,ie.height,1,be,ze,ge)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,be,ze,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,ie.width,ie.height,ie.depth,0,be,ze,ie.data);else if(b.isData3DTexture)Xe?(ht&&t.texStorage3D(n.TEXTURE_3D,ae,Ge,ie.width,ie.height,ie.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,be,ze,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,ie.width,ie.height,ie.depth,0,be,ze,ie.data);else if(b.isFramebufferTexture){if(ht)if(Xe)t.texStorage2D(n.TEXTURE_2D,ae,Ge,ie.width,ie.height);else{let Y=ie.width,Z=ie.height;for(let ge=0;ge<ae;ge++)t.texImage2D(n.TEXTURE_2D,ge,Ge,Y,Z,0,be,ze,null),Y>>=1,Z>>=1}}else if(et.length>0){if(Xe&&ht){const Y=le(et[0]);t.texStorage2D(n.TEXTURE_2D,ae,Ge,Y.width,Y.height)}for(let Y=0,Z=et.length;Y<Z;Y++)Me=et[Y],Xe?N&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,be,ze,Me):t.texImage2D(n.TEXTURE_2D,Y,Ge,be,ze,Me);b.generateMipmaps=!1}else if(Xe){if(ht){const Y=le(ie);t.texStorage2D(n.TEXTURE_2D,ae,Ge,Y.width,Y.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,ze,ie)}else t.texImage2D(n.TEXTURE_2D,0,Ge,be,ze,ie);m(b)&&p(Q),De.__version=K.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function te(P,b,G){if(b.image.length!==6)return;const Q=Ye(P,b),ee=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);const K=i.get(ee);if(ee.version!==K.__version||Q===!0){t.activeTexture(n.TEXTURE0+G);const De=it.getPrimaries(it.workingColorSpace),ce=b.colorSpace===Kn?null:it.getPrimaries(b.colorSpace),Te=b.colorSpace===Kn||De===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const Qe=b.isCompressedTexture||b.image[0].isCompressedTexture,ie=b.image[0]&&b.image[0].isDataTexture,be=[];for(let Z=0;Z<6;Z++)!Qe&&!ie?be[Z]=g(b.image[Z],!0,s.maxCubemapSize):be[Z]=ie?b.image[Z].image:b.image[Z],be[Z]=Fe(b,be[Z]);const ze=be[0],Ge=r.convert(b.format,b.colorSpace),Me=r.convert(b.type),et=v(b.internalFormat,Ge,Me,b.colorSpace),Xe=b.isVideoTexture!==!0,ht=K.__version===void 0||Q===!0,N=ee.dataReady;let ae=C(b,ze);Ee(n.TEXTURE_CUBE_MAP,b);let Y;if(Qe){Xe&&ht&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ae,et,ze.width,ze.height);for(let Z=0;Z<6;Z++){Y=be[Z].mipmaps;for(let ge=0;ge<Y.length;ge++){const fe=Y[ge];b.format!==Dn?Ge!==null?Xe?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,0,0,fe.width,fe.height,Ge,fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,et,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,0,0,fe.width,fe.height,Ge,Me,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,et,fe.width,fe.height,0,Ge,Me,fe.data)}}}else{if(Y=b.mipmaps,Xe&&ht){Y.length>0&&ae++;const Z=le(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ae,et,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ie){Xe?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,be[Z].width,be[Z].height,Ge,Me,be[Z].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,et,be[Z].width,be[Z].height,0,Ge,Me,be[Z].data);for(let ge=0;ge<Y.length;ge++){const We=Y[ge].image[Z].image;Xe?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,0,0,We.width,We.height,Ge,Me,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,et,We.width,We.height,0,Ge,Me,We.data)}}else{Xe?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ge,Me,be[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,et,Ge,Me,be[Z]);for(let ge=0;ge<Y.length;ge++){const fe=Y[ge];Xe?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,0,0,Ge,Me,fe.image[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,et,Ge,Me,fe.image[Z])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),K.__version=ee.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Ce(P,b,G,Q,ee,K){const De=r.convert(G.format,G.colorSpace),ce=r.convert(G.type),Te=v(G.internalFormat,De,ce,G.colorSpace),Qe=i.get(b),ie=i.get(G);if(ie.__renderTarget=b,!Qe.__hasExternalTextures){const be=Math.max(1,b.width>>K),ze=Math.max(1,b.height>>K);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,K,Te,be,ze,b.depth,0,De,ce,null):t.texImage2D(ee,K,Te,be,ze,0,De,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Le(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ee,ie.__webglTexture,0,Je(b)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ee,ie.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(P,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),b.depthBuffer){const Q=b.depthTexture,ee=Q&&Q.isDepthTexture?Q.type:null,K=_(b.stencilBuffer,ee),De=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=Je(b);Le(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,K,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,K,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,K,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,P)}else{const Q=b.textures;for(let ee=0;ee<Q.length;ee++){const K=Q[ee],De=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),Te=v(K.internalFormat,De,ce,K.colorSpace),Qe=Je(b);G&&Le(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,Te,b.width,b.height):Le(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,Te,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Te,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);const ee=Q.__webglTexture,K=Je(b);if(b.depthTexture.format===As)Le(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(b.depthTexture.format===ks)Le(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Be(P){const b=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",ee)};Q.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=Q}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ae(b.__webglFramebuffer,P)}else if(G){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=n.createRenderbuffer(),ue(b.__webglDepthbuffer[Q],P,!1);else{const ee=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,K)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ue(b.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(P,b,G){const Q=i.get(P);b!==void 0&&Ce(Q.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Be(P)}function ot(P){const b=P.texture,G=i.get(P),Q=i.get(b);P.addEventListener("dispose",A);const ee=P.textures,K=P.isWebGLCubeRenderTarget===!0,De=ee.length>1;if(De||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=b.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[ce]=[];for(let Te=0;Te<b.mipmaps.length;Te++)G.__webglFramebuffer[ce][Te]=n.createFramebuffer()}else G.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let ce=0;ce<b.mipmaps.length;ce++)G.__webglFramebuffer[ce]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(De)for(let ce=0,Te=ee.length;ce<Te;ce++){const Qe=i.get(ee[ce]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Le(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ce=0;ce<ee.length;ce++){const Te=ee[ce];G.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ce]);const Qe=r.convert(Te.format,Te.colorSpace),ie=r.convert(Te.type),be=v(Te.internalFormat,Qe,ie,Te.colorSpace,P.isXRRenderTarget===!0),ze=Je(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,be,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,G.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Ee(n.TEXTURE_CUBE_MAP,b);for(let ce=0;ce<6;ce++)if(b.mipmaps&&b.mipmaps.length>0)for(let Te=0;Te<b.mipmaps.length;Te++)Ce(G.__webglFramebuffer[ce][Te],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te);else Ce(G.__webglFramebuffer[ce],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let ce=0,Te=ee.length;ce<Te;ce++){const Qe=ee[ce],ie=i.get(Qe);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture),Ee(n.TEXTURE_2D,Qe),Ce(G.__webglFramebuffer,P,Qe,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,0),m(Qe)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,Q.__webglTexture),Ee(ce,b),b.mipmaps&&b.mipmaps.length>0)for(let Te=0;Te<b.mipmaps.length;Te++)Ce(G.__webglFramebuffer[Te],P,b,n.COLOR_ATTACHMENT0,ce,Te);else Ce(G.__webglFramebuffer,P,b,n.COLOR_ATTACHMENT0,ce,0);m(b)&&p(ce),t.unbindTexture()}P.depthBuffer&&Be(P)}function He(P){const b=P.textures;for(let G=0,Q=b.length;G<Q;G++){const ee=b[G];if(m(ee)){const K=S(P),De=i.get(ee).__webglTexture;t.bindTexture(K,De),p(K),t.unbindTexture()}}}const lt=[],O=[];function St(P){if(P.samples>0){if(Le(P)===!1){const b=P.textures,G=P.width,Q=P.height;let ee=n.COLOR_BUFFER_BIT;const K=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(P),ce=b.length>1;if(ce)for(let Te=0;Te<b.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Te=0;Te<b.length;Te++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Te]);const Qe=i.get(b[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,G,Q,0,0,G,Q,ee,n.NEAREST),l===!0&&(lt.length=0,O.length=0,lt.push(n.COLOR_ATTACHMENT0+Te),P.depthBuffer&&P.resolveDepthBuffer===!1&&(lt.push(K),O.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Te=0;Te<b.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,De.__webglColorRenderbuffer[Te]);const Qe=i.get(b[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Je(P){return Math.min(s.maxSamples,P.samples)}function Le(P){const b=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function oe(P){const b=o.render.frame;c.get(P)!==b&&(c.set(P,b),P.update())}function Fe(P,b){const G=P.colorSpace,Q=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Os&&G!==Kn&&(it.getTransfer(G)===ft?(Q!==Dn||ee!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=q,this.setTextureCube=V,this.rebindTextures=ke,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Le}function Py(n,e){function t(i,s=Kn){let r;const o=it.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===Cl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Al)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===au)return n.BYTE;if(i===lu)return n.SHORT;if(i===yr)return n.UNSIGNED_SHORT;if(i===El)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===xr)return n.HALF_FLOAT;if(i===hu)return n.ALPHA;if(i===uu)return n.RGB;if(i===Dn)return n.RGBA;if(i===du)return n.LUMINANCE;if(i===fu)return n.LUMINANCE_ALPHA;if(i===As)return n.DEPTH_COMPONENT;if(i===ks)return n.DEPTH_STENCIL;if(i===Rl)return n.RED;if(i===Pl)return n.RED_INTEGER;if(i===pu)return n.RG;if(i===Fl)return n.RG_INTEGER;if(i===Dl)return n.RGBA_INTEGER;if(i===ao||i===lo||i===co||i===ho)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ha||i===Va||i===Wa||i===Xa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qa||i===Ya||i===$a)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qa||i===Ya)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$a)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Za||i===Ka||i===Ja||i===ja||i===Qa||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Za)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ka)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ja)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ja)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===el)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===il)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ol)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===al)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ll)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uo||i===cl||i===hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===uo)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mu||i===ul||i===dl||i===fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===uo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Fy extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Wt extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dy={type:"move"};class ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),p=this._getHandJoint(h,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,y=.005;h.inputState.pinching&&d>f+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=f-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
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

}`;class By{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Jt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new In({vertexShader:Iy,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ky extends zs{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,y=null;const g=new By,m=t.getContextAttributes();let p=null,S=null;const v=[],_=[],C=new ye;let E=null;const A=new pn;A.viewport=new wt;const w=new pn;w.viewport=new wt;const M=[A,w],x=new Fy;let R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let te=v[$];return te===void 0&&(te=new ca,v[$]=te),te.getTargetRaySpace()},this.getControllerGrip=function($){let te=v[$];return te===void 0&&(te=new ca,v[$]=te),te.getGripSpace()},this.getHand=function($){let te=v[$];return te===void 0&&(te=new ca,v[$]=te),te.getHandSpace()};function U($){const te=_.indexOf($.inputSource);if(te===-1)return;const Ce=v[te];Ce!==void 0&&(Ce.update($.inputSource,$.frame,h||o),Ce.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",X);for(let $=0;$<v.length;$++){const te=_[$];te!==null&&(_[$]=null,v[$].disconnect(te))}R=null,L=null,g.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",H),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){const te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Zi(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,Ce=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?ks:As,Ce=m.stencil?Bs:$i);const Ae={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ae),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Zi(d.textureWidth,d.textureHeight,{format:Dn,type:ni,depthTexture:new Au(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Ye.setContext(s),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X($){for(let te=0;te<$.removed.length;te++){const Ce=$.removed[te],ue=_.indexOf(Ce);ue>=0&&(_[ue]=null,v[ue].disconnect(Ce))}for(let te=0;te<$.added.length;te++){const Ce=$.added[te];let ue=_.indexOf(Ce);if(ue===-1){for(let Be=0;Be<v.length;Be++)if(Be>=_.length){_.push(Ce),ue=Be;break}else if(_[Be]===null){_[Be]=Ce,ue=Be;break}if(ue===-1)break}const Ae=v[ue];Ae&&Ae.connect(Ce)}}const W=new F,q=new F;function V($,te,Ce){W.setFromMatrixPosition(te.matrixWorld),q.setFromMatrixPosition(Ce.matrixWorld);const ue=W.distanceTo(q),Ae=te.projectionMatrix.elements,Be=Ce.projectionMatrix.elements,ke=Ae[14]/(Ae[10]-1),ot=Ae[14]/(Ae[10]+1),He=(Ae[9]+1)/Ae[5],lt=(Ae[9]-1)/Ae[5],O=(Ae[8]-1)/Ae[0],St=(Be[8]+1)/Be[0],Je=ke*O,Le=ke*St,oe=ue/(-O+St),Fe=oe*-O;if(te.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Fe),$.translateZ(oe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ae[10]===-1)$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const le=ke+oe,P=ot+oe,b=Je-Fe,G=Le+(ue-Fe),Q=He*ot/P*le,ee=lt*ot/P*le;$.projectionMatrix.makePerspective(b,G,Q,ee,le,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function se($,te){te===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(te.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let te=$.near,Ce=$.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),x.near=w.near=A.near=te,x.far=w.far=A.far=Ce,(R!==x.near||L!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,L=x.far),A.layers.mask=$.layers.mask|2,w.layers.mask=$.layers.mask|4,x.layers.mask=A.layers.mask|w.layers.mask;const ue=$.parent,Ae=x.cameras;se(x,ue);for(let Be=0;Be<Ae.length;Be++)se(Ae[Be],ue);Ae.length===2?V(x,A,w):x.projectionMatrix.copy(A.projectionMatrix),ne($,x,ue)};function ne($,te,Ce){Ce===null?$.matrix.copy(te.matrixWorld):($.matrix.copy(Ce.matrixWorld),$.matrix.invert(),$.matrix.multiply(te.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=vr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let de=null;function Ee($,te){if(c=te.getViewerPose(h||o),y=te,c!==null){const Ce=c.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ue=!1;Ce.length!==x.cameras.length&&(x.cameras.length=0,ue=!0);for(let Be=0;Be<Ce.length;Be++){const ke=Ce[Be];let ot=null;if(f!==null)ot=f.getViewport(ke);else{const lt=u.getViewSubImage(d,ke);ot=lt.viewport,Be===0&&(e.setRenderTargetTextures(S,lt.colorTexture,d.ignoreDepthValues?void 0:lt.depthStencilTexture),e.setRenderTarget(S))}let He=M[Be];He===void 0&&(He=new pn,He.layers.enable(Be),He.viewport=new wt,M[Be]=He),He.matrix.fromArray(ke.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(ke.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(ot.x,ot.y,ot.width,ot.height),Be===0&&(x.matrix.copy(He.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ue===!0&&x.cameras.push(He)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){const Be=u.getDepthInformation(Ce[0]);Be&&Be.isValid&&Be.texture&&g.init(e,Be,s.renderState)}}for(let Ce=0;Ce<v.length;Ce++){const ue=_[Ce],Ae=v[Ce];ue!==null&&Ae!==void 0&&Ae.update(ue,te,h||o)}de&&de($,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),y=null}const Ye=new Cu;Ye.setAnimationLoop(Ee),this.setAnimationLoop=function($){de=$},this.dispose=function(){}}}const Li=new vn,Uy=new st;function Ny(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,wu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),y(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,v):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),v=S.envMap,_=S.envMapRotation;v&&(m.envMap.value=v,Li.copy(_),Li.x*=-1,Li.y*=-1,Li.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),m.envMapRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(Li)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Oy(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){const _=v.program;i.uniformBlockBinding(S,_)}function h(S,v){let _=s[S.id];_===void 0&&(y(S),_=c(S),s[S.id]=_,S.addEventListener("dispose",m));const C=v.program;i.updateUBOMapping(S,C);const E=e.render.frame;r[S.id]!==E&&(d(S),r[S.id]=E)}function c(S){const v=u();S.__bindingPointIndex=v;const _=n.createBuffer(),C=S.__size,E=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,C,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const v=s[S.id],_=S.uniforms,C=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,A=_.length;E<A;E++){const w=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,x=w.length;M<x;M++){const R=w[M];if(f(R,E,M,C)===!0){const L=R.__offset,U=Array.isArray(R.value)?R.value:[R.value];let H=0;for(let X=0;X<U.length;X++){const W=U[X],q=g(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,L+H,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,H),H+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,v,_,C){const E=S.value,A=v+"_"+_;if(C[A]===void 0)return typeof E=="number"||typeof E=="boolean"?C[A]=E:C[A]=E.clone(),!0;{const w=C[A];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return C[A]=E,!0}else if(w.equals(E)===!1)return w.copy(E),!0}return!1}function y(S){const v=S.uniforms;let _=0;const C=16;for(let A=0,w=v.length;A<w;A++){const M=Array.isArray(v[A])?v[A]:[v[A]];for(let x=0,R=M.length;x<R;x++){const L=M[x],U=Array.isArray(L.value)?L.value:[L.value];for(let H=0,X=U.length;H<X;H++){const W=U[H],q=g(W),V=_%C,se=V%q.boundary,ne=V+se;_+=se,ne!==0&&C-ne<q.storage&&(_+=C-ne),L.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=q.storage}}}const E=_%C;return E>0&&(_+=C-E),S.__size=_,S.__cache={},this}function g(S){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){const v=S.target;v.removeEventListener("dispose",m);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:h,dispose:p}}class Ol{constructor(e={}){const{canvas:t=Af(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const y=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const S=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=vi,this.toneMappingExposure=1;const _=this;let C=!1,E=0,A=0,w=null,M=-1,x=null;const R=new wt,L=new wt;let U=null;const H=new Re(0);let X=0,W=t.width,q=t.height,V=1,se=null,ne=null;const de=new wt(0,0,W,q),Ee=new wt(0,0,W,q);let Ye=!1;const $=new kl;let te=!1,Ce=!1;const ue=new st,Ae=new st,Be=new F,ke=new wt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let He=!1;function lt(){return w===null?V:1}let O=i;function St(T,B){return t.getContext(T,B)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Tl}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",fe,!1),O===null){const B="webgl2";if(O=St(B,T),O===null)throw St(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Je,Le,oe,Fe,le,P,b,G,Q,ee,K,De,ce,Te,Qe,ie,be,ze,Ge,Me,et,Xe,ht,N;function ae(){Je=new Xm(O),Je.init(),Xe=new Py(O,Je),Le=new Om(O,Je,e,Xe),oe=new Cy(O,Je),Le.reverseDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),Fe=new $m(O),le=new dy,P=new Ry(O,Je,oe,le,Le,Xe,Fe),b=new Gm(_),G=new Wm(_),Q=new tp(O),ht=new Um(O,Q),ee=new qm(O,Q,Fe,ht),K=new Km(O,ee,Q,Fe),Ge=new Zm(O,Le,P),ie=new zm(le),De=new uy(_,b,G,Je,Le,ht,ie),ce=new Ny(_,le),Te=new py,Qe=new My(Je),ze=new km(_,b,G,oe,K,f,l),be=new Ty(_,K,Le),N=new Oy(O,Fe,Le,oe),Me=new Nm(O,Je,Fe),et=new Ym(O,Je,Fe),Fe.programs=De.programs,_.capabilities=Le,_.extensions=Je,_.properties=le,_.renderLists=Te,_.shadowMap=be,_.state=oe,_.info=Fe}ae();const Y=new ky(_,O);this.xr=Y,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=Je.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Je.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(W,q,!1))},this.getSize=function(T){return T.set(W,q)},this.setSize=function(T,B,D=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,q=B,t.width=Math.floor(T*V),t.height=Math.floor(B*V),D===!0&&(t.style.width=T+"px",t.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(W*V,q*V).floor()},this.setDrawingBufferSize=function(T,B,D){W=T,q=B,V=D,t.width=Math.floor(T*D),t.height=Math.floor(B*D),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(de)},this.setViewport=function(T,B,D,z){T.isVector4?de.set(T.x,T.y,T.z,T.w):de.set(T,B,D,z),oe.viewport(R.copy(de).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(Ee)},this.setScissor=function(T,B,D,z){T.isVector4?Ee.set(T.x,T.y,T.z,T.w):Ee.set(T,B,D,z),oe.scissor(L.copy(Ee).multiplyScalar(V).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(T){oe.setScissorTest(Ye=T)},this.setOpaqueSort=function(T){se=T},this.setTransparentSort=function(T){ne=T},this.getClearColor=function(T){return T.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(T=!0,B=!0,D=!0){let z=0;if(T){let I=!1;if(w!==null){const j=w.texture.format;I=j===Dl||j===Fl||j===Pl}if(I){const j=w.texture.type,re=j===ni||j===$i||j===yr||j===Bs||j===Cl||j===Al,he=ze.getClearColor(),_e=ze.getClearAlpha(),we=he.r,Se=he.g,pe=he.b;re?(y[0]=we,y[1]=Se,y[2]=pe,y[3]=_e,O.clearBufferuiv(O.COLOR,0,y)):(g[0]=we,g[1]=Se,g[2]=pe,g[3]=_e,O.clearBufferiv(O.COLOR,0,g))}else z|=O.COLOR_BUFFER_BIT}B&&(z|=O.DEPTH_BUFFER_BIT),D&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Te.dispose(),Qe.dispose(),le.dispose(),b.dispose(),G.dispose(),K.dispose(),ht.dispose(),N.dispose(),De.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Ws),Y.removeEventListener("sessionend",Ji),Vn.stop()};function Z(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const T=Fe.autoReset,B=be.enabled,D=be.autoUpdate,z=be.needsUpdate,I=be.type;ae(),Fe.autoReset=T,be.enabled=B,be.autoUpdate=D,be.needsUpdate=z,be.type=I}function fe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){const B=T.target;B.removeEventListener("dispose",We),yt(B)}function yt(T){It(T),le.remove(T)}function It(T){const B=le.get(T).programs;B!==void 0&&(B.forEach(function(D){De.releaseProgram(D)}),T.isShaderMaterial&&De.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,D,z,I,j){B===null&&(B=ot);const re=I.isMesh&&I.matrixWorld.determinant()<0,he=wi(T,B,D,z,I);oe.setMaterial(z,re);let _e=D.index,we=1;if(z.wireframe===!0){if(_e=ee.getWireframeAttribute(D),_e===void 0)return;we=2}const Se=D.drawRange,pe=D.attributes.position;let Ie=Se.start*we,Ue=(Se.start+Se.count)*we;j!==null&&(Ie=Math.max(Ie,j.start*we),Ue=Math.min(Ue,(j.start+j.count)*we)),_e!==null?(Ie=Math.max(Ie,0),Ue=Math.min(Ue,_e.count)):pe!=null&&(Ie=Math.max(Ie,0),Ue=Math.min(Ue,pe.count));const Ne=Ue-Ie;if(Ne<0||Ne===1/0)return;ht.setup(I,z,he,D,_e);let rt,Ve=Me;if(_e!==null&&(rt=Q.get(_e),Ve=et,Ve.setIndex(rt)),I.isMesh)z.wireframe===!0?(oe.setLineWidth(z.wireframeLinewidth*lt()),Ve.setMode(O.LINES)):Ve.setMode(O.TRIANGLES);else if(I.isLine){let Pe=z.linewidth;Pe===void 0&&(Pe=1),oe.setLineWidth(Pe*lt()),I.isLineSegments?Ve.setMode(O.LINES):I.isLineLoop?Ve.setMode(O.LINE_LOOP):Ve.setMode(O.LINE_STRIP)}else I.isPoints?Ve.setMode(O.POINTS):I.isSprite&&Ve.setMode(O.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Ve.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Je.get("WEBGL_multi_draw"))Ve.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const Pe=I._multiDrawStarts,vt=I._multiDrawCounts,tt=I._multiDrawCount,Bt=_e?Q.get(_e).bytesPerElement:1,kt=le.get(z).currentProgram.getUniforms();for(let Ut=0;Ut<tt;Ut++)kt.setValue(O,"_gl_DrawID",Ut),Ve.render(Pe[Ut]/Bt,vt[Ut])}else if(I.isInstancedMesh)Ve.renderInstances(Ie,Ne,I.count);else if(D.isInstancedBufferGeometry){const Pe=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,vt=Math.min(D.instanceCount,Pe);Ve.renderInstances(Ie,Ne,vt)}else Ve.render(Ie,Ne)};function at(T,B,D){T.transparent===!0&&T.side===Pn&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,Ln(T,B,D),T.side=Mi,T.needsUpdate=!0,Ln(T,B,D),T.side=Pn):Ln(T,B,D)}this.compile=function(T,B,D=null){D===null&&(D=T),p=Qe.get(D),p.init(B),v.push(p),D.traverseVisible(function(I){I.isLight&&I.layers.test(B.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),T!==D&&T.traverseVisible(function(I){I.isLight&&I.layers.test(B.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),p.setupLights();const z=new Set;return T.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const j=I.material;if(j)if(Array.isArray(j))for(let re=0;re<j.length;re++){const he=j[re];at(he,D,I),z.add(he)}else at(j,D,I),z.add(j)}),v.pop(),p=null,z},this.compileAsync=function(T,B,D=null){const z=this.compile(T,B,D);return new Promise(I=>{function j(){if(z.forEach(function(re){le.get(re).currentProgram.isReady()&&z.delete(re)}),z.size===0){I(T);return}setTimeout(j,10)}Je.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let Vt=null;function _n(T){Vt&&Vt(T)}function Ws(){Vn.stop()}function Ji(){Vn.start()}const Vn=new Cu;Vn.setAnimationLoop(_n),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(T){Vt=T,Y.setAnimationLoop(T),T===null?Vn.stop():Vn.start()},Y.addEventListener("sessionstart",Ws),Y.addEventListener("sessionend",Ji),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(B),B=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,B,w),p=Qe.get(T,v.length),p.init(B),v.push(p),Ae.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),$.setFromProjectionMatrix(Ae),Ce=this.localClippingEnabled,te=ie.init(this.clippingPlanes,Ce),m=Te.get(T,S.length),m.init(),S.push(m),Y.enabled===!0&&Y.isPresenting===!0){const j=_.xr.getDepthSensingMesh();j!==null&&ji(j,B,-1/0,_.sortObjects)}ji(T,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(se,ne),He=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,He&&ze.addToRenderList(m,T),this.info.render.frame++,te===!0&&ie.beginShadows();const D=p.state.shadowsArray;be.render(D,T,B),te===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,I=m.transmissive;if(p.setupLights(),B.isArrayCamera){const j=B.cameras;if(I.length>0)for(let re=0,he=j.length;re<he;re++){const _e=j[re];Qi(z,I,T,_e)}He&&ze.render(T);for(let re=0,he=j.length;re<he;re++){const _e=j[re];br(m,T,_e,_e.viewport)}}else I.length>0&&Qi(z,I,T,B),He&&ze.render(T),br(m,T,B);w!==null&&(P.updateMultisampleRenderTarget(w),P.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(_,T,B),ht.resetDefaultState(),M=-1,x=null,v.pop(),v.length>0?(p=v[v.length-1],te===!0&&ie.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ji(T,B,D,z){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)D=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){z&&ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ae);const re=K.update(T),he=T.material;he.visible&&m.push(T,re,he,D,ke.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){const re=K.update(T),he=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ke.copy(T.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),ke.copy(re.boundingSphere.center)),ke.applyMatrix4(T.matrixWorld).applyMatrix4(Ae)),Array.isArray(he)){const _e=re.groups;for(let we=0,Se=_e.length;we<Se;we++){const pe=_e[we],Ie=he[pe.materialIndex];Ie&&Ie.visible&&m.push(T,re,Ie,D,ke.z,pe)}}else he.visible&&m.push(T,re,he,D,ke.z,null)}}const j=T.children;for(let re=0,he=j.length;re<he;re++)ji(j[re],B,D,z)}function br(T,B,D,z){const I=T.opaque,j=T.transmissive,re=T.transparent;p.setupLightsView(D),te===!0&&ie.setGlobalState(_.clippingPlanes,D),z&&oe.viewport(R.copy(z)),I.length>0&&es(I,B,D),j.length>0&&es(j,B,D),re.length>0&&es(re,B,D),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Qi(T,B,D,z){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new Zi(1,1,{generateMipmaps:!0,type:Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float")?xr:ni,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const j=p.state.transmissionRenderTarget[z.id],re=z.viewport||R;j.setSize(re.z,re.w);const he=_.getRenderTarget();_.setRenderTarget(j),_.getClearColor(H),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),He&&ze.render(D);const _e=_.toneMapping;_.toneMapping=vi;const we=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),te===!0&&ie.setGlobalState(_.clippingPlanes,z),es(T,D,z),P.updateMultisampleRenderTarget(j),P.updateRenderTargetMipmap(j),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let pe=0,Ie=B.length;pe<Ie;pe++){const Ue=B[pe],Ne=Ue.object,rt=Ue.geometry,Ve=Ue.material,Pe=Ue.group;if(Ve.side===Pn&&Ne.layers.test(z.layers)){const vt=Ve.side;Ve.side=Kt,Ve.needsUpdate=!0,Xs(Ne,D,z,rt,Ve,Pe),Ve.side=vt,Ve.needsUpdate=!0,Se=!0}}Se===!0&&(P.updateMultisampleRenderTarget(j),P.updateRenderTargetMipmap(j))}_.setRenderTarget(he),_.setClearColor(H,X),we!==void 0&&(z.viewport=we),_.toneMapping=_e}function es(T,B,D){const z=B.isScene===!0?B.overrideMaterial:null;for(let I=0,j=T.length;I<j;I++){const re=T[I],he=re.object,_e=re.geometry,we=z===null?re.material:z,Se=re.group;he.layers.test(D.layers)&&Xs(he,B,D,_e,we,Se)}}function Xs(T,B,D,z,I,j){T.onBeforeRender(_,B,D,z,I,j),T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),I.onBeforeRender(_,B,D,z,T,j),I.transparent===!0&&I.side===Pn&&I.forceSinglePass===!1?(I.side=Kt,I.needsUpdate=!0,_.renderBufferDirect(D,B,z,I,T,j),I.side=Mi,I.needsUpdate=!0,_.renderBufferDirect(D,B,z,I,T,j),I.side=Pn):_.renderBufferDirect(D,B,z,I,T,j),T.onAfterRender(_,B,D,z,I,j)}function Ln(T,B,D){B.isScene!==!0&&(B=ot);const z=le.get(T),I=p.state.lights,j=p.state.shadowsArray,re=I.state.version,he=De.getParameters(T,I.state,j,B,D),_e=De.getProgramCacheKey(he);let we=z.programs;z.environment=T.isMeshStandardMaterial?B.environment:null,z.fog=B.fog,z.envMap=(T.isMeshStandardMaterial?G:b).get(T.envMap||z.environment),z.envMapRotation=z.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,we===void 0&&(T.addEventListener("dispose",We),we=new Map,z.programs=we);let Se=we.get(_e);if(Se!==void 0){if(z.currentProgram===Se&&z.lightsStateVersion===re)return Lt(T,he),Se}else he.uniforms=De.getUniforms(T),T.onBeforeCompile(he,_),Se=De.acquireProgram(he,_e),we.set(_e,Se),z.uniforms=he.uniforms;const pe=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(pe.clippingPlanes=ie.uniform),Lt(T,he),z.needsLights=wr(T),z.lightsStateVersion=re,z.needsLights&&(pe.ambientLightColor.value=I.state.ambient,pe.lightProbe.value=I.state.probe,pe.directionalLights.value=I.state.directional,pe.directionalLightShadows.value=I.state.directionalShadow,pe.spotLights.value=I.state.spot,pe.spotLightShadows.value=I.state.spotShadow,pe.rectAreaLights.value=I.state.rectArea,pe.ltc_1.value=I.state.rectAreaLTC1,pe.ltc_2.value=I.state.rectAreaLTC2,pe.pointLights.value=I.state.point,pe.pointLightShadows.value=I.state.pointShadow,pe.hemisphereLights.value=I.state.hemi,pe.directionalShadowMap.value=I.state.directionalShadowMap,pe.directionalShadowMatrix.value=I.state.directionalShadowMatrix,pe.spotShadowMap.value=I.state.spotShadowMap,pe.spotLightMatrix.value=I.state.spotLightMatrix,pe.spotLightMap.value=I.state.spotLightMap,pe.pointShadowMap.value=I.state.pointShadowMap,pe.pointShadowMatrix.value=I.state.pointShadowMatrix),z.currentProgram=Se,z.uniformsList=null,Se}function Mn(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=fo.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Lt(T,B){const D=le.get(T);D.outputColorSpace=B.outputColorSpace,D.batching=B.batching,D.batchingColor=B.batchingColor,D.instancing=B.instancing,D.instancingColor=B.instancingColor,D.instancingMorph=B.instancingMorph,D.skinning=B.skinning,D.morphTargets=B.morphTargets,D.morphNormals=B.morphNormals,D.morphColors=B.morphColors,D.morphTargetsCount=B.morphTargetsCount,D.numClippingPlanes=B.numClippingPlanes,D.numIntersection=B.numClipIntersection,D.vertexAlphas=B.vertexAlphas,D.vertexTangents=B.vertexTangents,D.toneMapping=B.toneMapping}function wi(T,B,D,z,I){B.isScene!==!0&&(B=ot),P.resetTextureUnits();const j=B.fog,re=z.isMeshStandardMaterial?B.environment:null,he=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Os,_e=(z.isMeshStandardMaterial?G:b).get(z.envMap||re),we=z.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,Se=!!D.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),pe=!!D.morphAttributes.position,Ie=!!D.morphAttributes.normal,Ue=!!D.morphAttributes.color;let Ne=vi;z.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ne=_.toneMapping);const rt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Ve=rt!==void 0?rt.length:0,Pe=le.get(z),vt=p.state.lights;if(te===!0&&(Ce===!0||T!==x)){const nn=T===x&&z.id===M;ie.setState(z,T,nn)}let tt=!1;z.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==vt.state.version||Pe.outputColorSpace!==he||I.isBatchedMesh&&Pe.batching===!1||!I.isBatchedMesh&&Pe.batching===!0||I.isBatchedMesh&&Pe.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Pe.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Pe.instancing===!1||!I.isInstancedMesh&&Pe.instancing===!0||I.isSkinnedMesh&&Pe.skinning===!1||!I.isSkinnedMesh&&Pe.skinning===!0||I.isInstancedMesh&&Pe.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Pe.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Pe.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Pe.instancingMorph===!1&&I.morphTexture!==null||Pe.envMap!==_e||z.fog===!0&&Pe.fog!==j||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ie.numPlanes||Pe.numIntersection!==ie.numIntersection)||Pe.vertexAlphas!==we||Pe.vertexTangents!==Se||Pe.morphTargets!==pe||Pe.morphNormals!==Ie||Pe.morphColors!==Ue||Pe.toneMapping!==Ne||Pe.morphTargetsCount!==Ve)&&(tt=!0):(tt=!0,Pe.__version=z.version);let Bt=Pe.currentProgram;tt===!0&&(Bt=Ln(z,B,I));let kt=!1,Ut=!1,Ei=!1;const mt=Bt.getUniforms(),cn=Pe.uniforms;if(oe.useProgram(Bt.program)&&(kt=!0,Ut=!0,Ei=!0),z.id!==M&&(M=z.id,Ut=!0),kt||x!==T){oe.buffers.depth.getReversed()?(ue.copy(T.projectionMatrix),Pf(ue),Ff(ue),mt.setValue(O,"projectionMatrix",ue)):mt.setValue(O,"projectionMatrix",T.projectionMatrix),mt.setValue(O,"viewMatrix",T.matrixWorldInverse);const qt=mt.map.cameraPosition;qt!==void 0&&qt.setValue(O,Be.setFromMatrixPosition(T.matrixWorld)),Le.logarithmicDepthBuffer&&mt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&mt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),x!==T&&(x=T,Ut=!0,Ei=!0)}if(I.isSkinnedMesh){mt.setOptional(O,I,"bindMatrix"),mt.setOptional(O,I,"bindMatrixInverse");const nn=I.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),mt.setValue(O,"boneTexture",nn.boneTexture,P))}I.isBatchedMesh&&(mt.setOptional(O,I,"batchingTexture"),mt.setValue(O,"batchingTexture",I._matricesTexture,P),mt.setOptional(O,I,"batchingIdTexture"),mt.setValue(O,"batchingIdTexture",I._indirectTexture,P),mt.setOptional(O,I,"batchingColorTexture"),I._colorsTexture!==null&&mt.setValue(O,"batchingColorTexture",I._colorsTexture,P));const Ci=D.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&Ge.update(I,D,Bt),(Ut||Pe.receiveShadow!==I.receiveShadow)&&(Pe.receiveShadow=I.receiveShadow,mt.setValue(O,"receiveShadow",I.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(cn.envMap.value=_e,cn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&B.environment!==null&&(cn.envMapIntensity.value=B.environmentIntensity),Ut&&(mt.setValue(O,"toneMappingExposure",_.toneMappingExposure),Pe.needsLights&&Ti(cn,Ei),j&&z.fog===!0&&ce.refreshFogUniforms(cn,j),ce.refreshMaterialUniforms(cn,z,V,q,p.state.transmissionRenderTarget[T.id]),fo.upload(O,Mn(Pe),cn,P)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(fo.upload(O,Mn(Pe),cn,P),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&mt.setValue(O,"center",I.center),mt.setValue(O,"modelViewMatrix",I.modelViewMatrix),mt.setValue(O,"normalMatrix",I.normalMatrix),mt.setValue(O,"modelMatrix",I.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const nn=z.uniformsGroups;for(let qt=0,Ft=nn.length;qt<Ft;qt++){const Ai=nn[qt];N.update(Ai,Bt),N.bind(Ai,Bt)}}return Bt}function Ti(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function wr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,B,D){le.get(T.texture).__webglTexture=B,le.get(T.depthTexture).__webglTexture=D;const z=le.get(T);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=D===void 0,z.__autoAllocateDepthBuffer||Je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){const D=le.get(T);D.__webglFramebuffer=B,D.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,D=0){w=T,E=B,A=D;let z=!0,I=null,j=!1,re=!1;if(T){const _e=le.get(T);if(_e.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(O.FRAMEBUFFER,null),z=!1;else if(_e.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(_e.__hasExternalTextures)P.rebindTextures(T,le.get(T.texture).__webglTexture,le.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const pe=T.depthTexture;if(_e.__boundDepthTexture!==pe){if(pe!==null&&le.has(pe)&&(T.width!==pe.image.width||T.height!==pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const we=T.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(re=!0);const Se=le.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Se[B])?I=Se[B][D]:I=Se[B],j=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?I=le.get(T).__webglMultisampledFramebuffer:Array.isArray(Se)?I=Se[D]:I=Se,R.copy(T.viewport),L.copy(T.scissor),U=T.scissorTest}else R.copy(de).multiplyScalar(V).floor(),L.copy(Ee).multiplyScalar(V).floor(),U=Ye;if(oe.bindFramebuffer(O.FRAMEBUFFER,I)&&z&&oe.drawBuffers(T,I),oe.viewport(R),oe.scissor(L),oe.setScissorTest(U),j){const _e=le.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,_e.__webglTexture,D)}else if(re){const _e=le.get(T.texture),we=B||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.__webglTexture,D||0,we)}M=-1},this.readRenderTargetPixels=function(T,B,D,z,I,j,re){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&re!==void 0&&(he=he[re]),he){oe.bindFramebuffer(O.FRAMEBUFFER,he);try{const _e=T.texture,we=_e.format,Se=_e.type;if(!Le.textureFormatReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-z&&D>=0&&D<=T.height-I&&O.readPixels(B,D,z,I,Xe.convert(we),Xe.convert(Se),j)}finally{const _e=w!==null?le.get(w).__webglFramebuffer:null;oe.bindFramebuffer(O.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(T,B,D,z,I,j,re){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&re!==void 0&&(he=he[re]),he){const _e=T.texture,we=_e.format,Se=_e.type;if(!Le.textureFormatReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-z&&D>=0&&D<=T.height-I){oe.bindFramebuffer(O.FRAMEBUFFER,he);const pe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,pe),O.bufferData(O.PIXEL_PACK_BUFFER,j.byteLength,O.STREAM_READ),O.readPixels(B,D,z,I,Xe.convert(we),Xe.convert(Se),0);const Ie=w!==null?le.get(w).__webglFramebuffer:null;oe.bindFramebuffer(O.FRAMEBUFFER,Ie);const Ue=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Rf(O,Ue,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,pe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,j),O.deleteBuffer(pe),O.deleteSync(Ue),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,D=0){T.isTexture!==!0&&(lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);const z=Math.pow(2,-D),I=Math.floor(T.image.width*z),j=Math.floor(T.image.height*z),re=B!==null?B.x:0,he=B!==null?B.y:0;P.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,D,0,0,re,he,I,j),oe.unbindTexture()},this.copyTextureToTexture=function(T,B,D=null,z=null,I=0){T.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1],B=arguments[2],I=arguments[3]||0,D=null);let j,re,he,_e,we,Se,pe,Ie,Ue;const Ne=T.isCompressedTexture?T.mipmaps[I]:T.image;D!==null?(j=D.max.x-D.min.x,re=D.max.y-D.min.y,he=D.isBox3?D.max.z-D.min.z:1,_e=D.min.x,we=D.min.y,Se=D.isBox3?D.min.z:0):(j=Ne.width,re=Ne.height,he=Ne.depth||1,_e=0,we=0,Se=0),z!==null?(pe=z.x,Ie=z.y,Ue=z.z):(pe=0,Ie=0,Ue=0);const rt=Xe.convert(B.format),Ve=Xe.convert(B.type);let Pe;B.isData3DTexture?(P.setTexture3D(B,0),Pe=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),Pe=O.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),Pe=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);const vt=O.getParameter(O.UNPACK_ROW_LENGTH),tt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Bt=O.getParameter(O.UNPACK_SKIP_PIXELS),kt=O.getParameter(O.UNPACK_SKIP_ROWS),Ut=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ne.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ne.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,_e),O.pixelStorei(O.UNPACK_SKIP_ROWS,we),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Se);const Ei=T.isDataArrayTexture||T.isData3DTexture,mt=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const cn=le.get(T),Ci=le.get(B),nn=le.get(cn.__renderTarget),qt=le.get(Ci.__renderTarget);oe.bindFramebuffer(O.READ_FRAMEBUFFER,nn.__webglFramebuffer),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Ft=0;Ft<he;Ft++)Ei&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,le.get(T).__webglTexture,I,Se+Ft),T.isDepthTexture?(mt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,le.get(B).__webglTexture,I,Ue+Ft),O.blitFramebuffer(_e,we,j,re,pe,Ie,j,re,O.DEPTH_BUFFER_BIT,O.NEAREST)):mt?O.copyTexSubImage3D(Pe,I,pe,Ie,Ue+Ft,_e,we,j,re):O.copyTexSubImage2D(Pe,I,pe,Ie,Ue+Ft,_e,we,j,re);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else mt?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Pe,I,pe,Ie,Ue,j,re,he,rt,Ve,Ne.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Pe,I,pe,Ie,Ue,j,re,he,rt,Ne.data):O.texSubImage3D(Pe,I,pe,Ie,Ue,j,re,he,rt,Ve,Ne):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,I,pe,Ie,j,re,rt,Ve,Ne.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,I,pe,Ie,Ne.width,Ne.height,rt,Ne.data):O.texSubImage2D(O.TEXTURE_2D,I,pe,Ie,j,re,rt,Ve,Ne);O.pixelStorei(O.UNPACK_ROW_LENGTH,vt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,tt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Bt),O.pixelStorei(O.UNPACK_SKIP_ROWS,kt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ut),I===0&&B.generateMipmaps&&O.generateMipmap(Pe),oe.unbindTexture()},this.copyTextureToTexture3D=function(T,B,D=null,z=null,I=0){return T.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),D=arguments[0]||null,z=arguments[1]||null,T=arguments[2],B=arguments[3],I=arguments[4]||0),lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,D,z,I)},this.initRenderTarget=function(T){le.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),oe.unbindTexture()},this.resetState=function(){E=0,A=0,w=null,oe.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}class Co extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class zy{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pl,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const jt=new F;class yo{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Fn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ut(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new yo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Iu extends xi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let gs;const Ks=new F,ys=new F,vs=new F,_s=new ye,Js=new ye,Lu=new st,$r=new F,js=new F,Zr=new F,rh=new ye,ha=new ye,oh=new ye;class Bu extends Ot{constructor(e=new Iu){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new Xt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zy(t,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new yo(i,3,0,!1)),gs.setAttribute("uv",new yo(i,2,3,!1))}this.geometry=gs,this.material=e,this.center=new ye(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),Lu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-vs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Kr($r.set(-.5,-.5,0),vs,o,ys,s,r),Kr(js.set(.5,-.5,0),vs,o,ys,s,r),Kr(Zr.set(.5,.5,0),vs,o,ys,s,r),rh.set(0,0),ha.set(1,0),oh.set(1,1);let a=e.ray.intersectTriangle($r,js,Zr,!1,Ks);if(a===null&&(Kr(js.set(-.5,.5,0),vs,o,ys,s,r),ha.set(0,1),a=e.ray.intersectTriangle($r,Zr,js,!1,Ks),a===null))return;const l=e.ray.origin.distanceTo(Ks);l<e.near||l>e.far||t.push({distance:l,point:Ks.clone(),uv:Tn.getInterpolation(Ks,$r,js,Zr,rh,ha,oh,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Kr(n,e,t,i,s,r){_s.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Js.x=r*_s.x-s*_s.y,Js.y=s*_s.x+r*_s.y):Js.copy(_s),n.copy(e),n.x+=Js.x,n.y+=Js.y,n.applyMatrix4(Lu)}class Gy extends Jt{constructor(e=null,t=1,i=1,s,r,o,a,l,h=gn,c=gn,u,d){super(null,o,a,l,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yl extends an{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ms=new st,ah=new st,Jr=[],lh=new Ki,Hy=new st,Qs=new Ke,er=new Gs;class ku extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Hy)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ms),lh.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(lh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ms),er.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(i),e.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),ah.multiplyMatrices(i,Ms),Qs.matrixWorld=ah,Qs.raycast(e,Jr);for(let o=0,a=Jr.length;o<a;o++){const l=Jr[o];l.instanceId=r,l.object=this,t.push(l)}Jr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gy(new Float32Array(s*this.count),s,this.count,Rl,zn));const r=this.morphTexture.source.data.data;let o=0;for(let h=0;h<i.length;h++)o+=i[h];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Vy extends xi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const vo=new F,_o=new F,ch=new st,tr=new Ll,jr=new Gs,ua=new F,hh=new F;class Wy extends Ot{constructor(e=new Xt,t=new Vy){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)vo.fromBufferAttribute(t,s-1),_o.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=vo.distanceTo(_o);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(s),jr.radius+=r,e.ray.intersectsSphere(jr)===!1)return;ch.copy(s).invert(),tr.copy(e.ray).applyMatrix4(ch);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),y=Math.min(c.count,o.start+o.count);for(let g=f,m=y-1;g<m;g+=h){const p=c.getX(g),S=c.getX(g+1),v=Qr(this,e,tr,l,p,S);v&&t.push(v)}if(this.isLineLoop){const g=c.getX(y-1),m=c.getX(f),p=Qr(this,e,tr,l,g,m);p&&t.push(p)}}else{const f=Math.max(0,o.start),y=Math.min(d.count,o.start+o.count);for(let g=f,m=y-1;g<m;g+=h){const p=Qr(this,e,tr,l,g,g+1);p&&t.push(p)}if(this.isLineLoop){const g=Qr(this,e,tr,l,y-1,f);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Qr(n,e,t,i,s,r){const o=n.geometry.attributes.position;if(vo.fromBufferAttribute(o,s),_o.fromBufferAttribute(o,r),t.distanceSqToSegment(vo,_o,ua,hh)>i)return;ua.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ua);if(!(l<e.near||l>e.far))return{distance:l,point:hh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}class Uu extends Jt{constructor(e,t,i,s,r,o,a,l,h){super(e,t,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const c=i[s],d=i[s+1]-c,f=(o-c)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ye:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new F,s=[],r=[],o=[],a=new F,l=new st;for(let f=0;f<=e;f++){const y=f/e;s[f]=this.getTangentAt(y,new F)}r[0]=new F,o[0]=new F;let h=Number.MAX_VALUE;const c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const y=Math.acos(Nt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,y))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Nt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],f*y)),o[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class zl extends Hn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Xy extends zl{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Gl(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let d=(o-r)/h-(a-r)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+u)+(l-a)/u;d*=c,f*=c,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return n+e*r+t*o+i*a}}}const eo=new F,da=new Gl,fa=new Gl,pa=new Gl;class qy extends Hn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(eo.subVectors(s[0],s[1]).add(s[0]),h=eo);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=eo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let y=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);g<1e-4&&(g=1),y<1e-4&&(y=g),m<1e-4&&(m=g),da.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,y,g,m),fa.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,y,g,m),pa.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,y,g,m)}else this.curveType==="catmullrom"&&(da.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),fa.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),pa.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return i.set(da.calc(l),fa.calc(l),pa.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function uh(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Yy(n,e){const t=1-n;return t*t*e}function $y(n,e){return 2*(1-n)*n*e}function Zy(n,e){return n*n*e}function dr(n,e,t,i){return Yy(n,e)+$y(n,t)+Zy(n,i)}function Ky(n,e){const t=1-n;return t*t*t*e}function Jy(n,e){const t=1-n;return 3*t*t*n*e}function jy(n,e){return 3*(1-n)*n*n*e}function Qy(n,e){return n*n*n*e}function fr(n,e,t,i,s){return Ky(n,e)+Jy(n,t)+jy(n,i)+Qy(n,s)}class Nu extends Hn{constructor(e=new ye,t=new ye,i=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ye){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fr(e,s.x,r.x,o.x,a.x),fr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ev extends Hn{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fr(e,s.x,r.x,o.x,a.x),fr(e,s.y,r.y,o.y,a.y),fr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ou extends Hn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tv extends Hn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zu extends Hn{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hl extends Hn{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y),dr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gu extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(uh(a,l.x,h.x,c.x,u.x),uh(a,l.y,h.y,c.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ye().fromArray(s))}return this}}var vl=Object.freeze({__proto__:null,ArcCurve:Xy,CatmullRomCurve3:qy,CubicBezierCurve:Nu,CubicBezierCurve3:ev,EllipseCurve:zl,LineCurve:Ou,LineCurve3:tv,QuadraticBezierCurve:zu,QuadraticBezierCurve3:Hl,SplineCurve:Gu});class nv extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vl[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let h=0;h<l.length;h++){const c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new vl[s.type]().fromJSON(s))}return this}}class iv extends nv{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Ou(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new zu(this.currentPoint.clone(),new ye(e,t),new ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const a=new Nu(this.currentPoint.clone(),new ye(e,t),new ye(i,s),new ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Gu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){const h=new zl(e,t,i,s,r,o,a,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Vl extends Xt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Nt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],h=[],c=1/t,u=new F,d=new ye,f=new F,y=new F,g=new F;let m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(y)}for(let S=0;S<=t;S++){const v=i+S*c*s,_=Math.sin(v),C=Math.cos(v);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*_,u.y=e[E].y,u.z=e[E].x*C,o.push(u.x,u.y,u.z),d.x=S/t,d.y=E/(e.length-1),a.push(d.x,d.y);const A=l[3*E+0]*_,w=l[3*E+1],M=l[3*E+0]*C;h.push(A,w,M)}}for(let S=0;S<t;S++)for(let v=0;v<e.length-1;v++){const _=v+S*e.length,C=_,E=_+e.length,A=_+e.length+1,w=_+1;r.push(C,E,w),r.push(A,w,E)}this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.points,e.segments,e.phiStart,e.phiLength)}}class ln extends Vl{constructor(e=1,t=1,i=4,s=8){const r=new iv;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new ln(e.radius,e.length,e.capSegments,e.radialSegments)}}class je extends Xt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const h=this;s=Math.floor(s),r=Math.floor(r);const c=[],u=[],d=[],f=[];let y=0;const g=[],m=i/2;let p=0;S(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function S(){const _=new F,C=new F;let E=0;const A=(t-e)/i;for(let w=0;w<=r;w++){const M=[],x=w/r,R=x*(t-e)+e;for(let L=0;L<=s;L++){const U=L/s,H=U*l+a,X=Math.sin(H),W=Math.cos(H);C.x=R*X,C.y=-x*i+m,C.z=R*W,u.push(C.x,C.y,C.z),_.set(X,A,W).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-x),M.push(y++)}g.push(M)}for(let w=0;w<s;w++)for(let M=0;M<r;M++){const x=g[M][w],R=g[M+1][w],L=g[M+1][w+1],U=g[M][w+1];(e>0||M!==0)&&(c.push(x,R,U),E+=3),(t>0||M!==r-1)&&(c.push(R,L,U),E+=3)}h.addGroup(p,E,0),p+=E}function v(_){const C=y,E=new ye,A=new F;let w=0;const M=_===!0?e:t,x=_===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),y++;const R=y;for(let L=0;L<=s;L++){const H=L/s*l+a,X=Math.cos(H),W=Math.sin(H);A.x=M*W,A.y=m*x,A.z=M*X,u.push(A.x,A.y,A.z),d.push(0,x,0),E.x=X*.5+.5,E.y=W*.5*x+.5,f.push(E.x,E.y),y++}for(let L=0;L<s;L++){const U=C+L,H=R+L;_===!0?c.push(H,H+1,U):c.push(H+1,H,U),w+=3}h.addGroup(p,w,_===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new je(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pt extends je{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new pt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ao extends Xt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),h(i),c(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const v=new F,_=new F,C=new F;for(let E=0;E<t.length;E+=3)f(t[E+0],v),f(t[E+1],_),f(t[E+2],C),l(v,_,C,S)}function l(S,v,_,C){const E=C+1,A=[];for(let w=0;w<=E;w++){A[w]=[];const M=S.clone().lerp(_,w/E),x=v.clone().lerp(_,w/E),R=E-w;for(let L=0;L<=R;L++)L===0&&w===E?A[w][L]=M:A[w][L]=M.clone().lerp(x,L/R)}for(let w=0;w<E;w++)for(let M=0;M<2*(E-w)-1;M++){const x=Math.floor(M/2);M%2===0?(d(A[w][x+1]),d(A[w+1][x]),d(A[w][x])):(d(A[w][x+1]),d(A[w+1][x+1]),d(A[w+1][x]))}}function h(S){const v=new F;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(S),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function c(){const S=new F;for(let v=0;v<r.length;v+=3){S.x=r[v+0],S.y=r[v+1],S.z=r[v+2];const _=m(S)/2/Math.PI+.5,C=p(S)/Math.PI+.5;o.push(_,1-C)}y(),u()}function u(){for(let S=0;S<o.length;S+=6){const v=o[S+0],_=o[S+2],C=o[S+4],E=Math.max(v,_,C),A=Math.min(v,_,C);E>.9&&A<.1&&(v<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),C<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,v){const _=S*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function y(){const S=new F,v=new F,_=new F,C=new F,E=new ye,A=new ye,w=new ye;for(let M=0,x=0;M<r.length;M+=9,x+=6){S.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),E.set(o[x+0],o[x+1]),A.set(o[x+2],o[x+3]),w.set(o[x+4],o[x+5]),C.copy(S).add(v).add(_).divideScalar(3);const R=m(C);g(E,x+0,S,R),g(A,x+2,v,R),g(w,x+4,_,R)}}function g(S,v,_,C){C<0&&S.x===1&&(o[v]=S.x-1),_.x===0&&_.z===0&&(o[v]=C/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.vertices,e.indices,e.radius,e.details)}}class Wl extends Ao{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Wl(e.radius,e.detail)}}class Vs extends Ao{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vs(e.radius,e.detail)}}class xe extends Xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let h=0;const c=[],u=new F,d=new F,f=[],y=[],g=[],m=[];for(let p=0;p<=i;p++){const S=[],v=p/i;let _=0;p===0&&o===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){const E=C/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+v*a),y.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(E+_,1-v),S.push(h++)}c.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){const v=c[p][S+1],_=c[p][S],C=c[p+1][S],E=c[p+1][S+1];(p!==0||o>0)&&f.push(v,_,E),(p!==i-1||l<Math.PI)&&f.push(_,C,E)}this.setIndex(f),this.setAttribute("position",new gt(y,3)),this.setAttribute("normal",new gt(g,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xe(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Et extends Xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],h=[],c=new F,u=new F,d=new F;for(let f=0;f<=i;f++)for(let y=0;y<=s;y++){const g=y/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),c.x=e*Math.cos(g),c.y=e*Math.sin(g),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(y/s),h.push(f/i)}for(let f=1;f<=i;f++)for(let y=1;y<=s;y++){const g=(s+1)*f+y-1,m=(s+1)*(f-1)+y-1,p=(s+1)*(f-1)+y,S=(s+1)*f+y;o.push(g,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Xl extends Xt{constructor(e=new Hl(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new F,l=new F,h=new ye;let c=new F;const u=[],d=[],f=[],y=[];g(),this.setIndex(y),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function g(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),S(),p()}function m(v){c=e.getPointAt(v/t,c);const _=o.normals[v],C=o.binormals[v];for(let E=0;E<=s;E++){const A=E/s*Math.PI*2,w=Math.sin(A),M=-Math.cos(A);l.x=M*_.x+w*C.x,l.y=M*_.y+w*C.y,l.z=M*_.z+w*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=s;_++){const C=(s+1)*(v-1)+(_-1),E=(s+1)*v+(_-1),A=(s+1)*v+_,w=(s+1)*(v-1)+_;y.push(C,E,w),y.push(E,A,w)}}function S(){for(let v=0;v<=t;v++)for(let _=0;_<=s;_++)h.x=v/t,h.y=_/s,f.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Xl(new vl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class sv extends xi{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Re(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class bn extends xi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gu,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _r extends bn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Hu extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Vu extends Hu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ma=new st,dh=new F,fh=new F;class rv{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kl,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(dh),fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fh),t.updateMatrixWorld(),ma.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ma),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ma)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ov extends rv{constructor(){super(new Ul(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pr extends Hu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new ov}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ph=new st;class av{constructor(e,t,i=0,s=1/0){this.ray=new Ll(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Bl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ph.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ph),this}intersectObject(e,t=!0,i=[]){return _l(e,this,i,t),i.sort(mh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)_l(e[s],this,i,t);return i.sort(mh),i}}function mh(n,e){return n.distance-e.distance}function _l(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)_l(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);const nr=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51],lv=[261.63,329.63,392,493.88,587.33,783.99,1046.5],ga=[261.63,null,329.63,392,null,440,392,null,293.66,null,392,523.25,null,392,329.63,null],to="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";function cv(n){const e=globalThis;if(typeof e.btoa=="function"){let i="";for(let s=0;s<n.length;s++)i+=String.fromCharCode(n[s]);return e.btoa(i)}let t="";for(let i=0;i<n.length;i+=3){const s=n[i],r=i+1<n.length?n[i+1]:0,o=i+2<n.length?n[i+2]:0;t+=to[s>>2],t+=to[(s&3)<<4|r>>4],t+=i+1<n.length?to[(r&15)<<2|o>>6]:"=",t+=i+2<n.length?to[o&63]:"="}return t}function Ss(n,e,t){const i=Math.max(1,Math.floor(n*e)),s=i*2,r=new ArrayBuffer(44+s),o=new DataView(r),a=(h,c)=>{for(let u=0;u<c.length;u++)o.setUint8(h+u,c.charCodeAt(u))};a(0,"RIFF"),o.setUint32(4,36+s,!0),a(8,"WAVE"),a(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,1,!0),o.setUint32(24,n,!0),o.setUint32(28,n*2,!0),o.setUint16(32,2,!0),o.setUint16(34,16,!0),a(36,"data"),o.setUint32(40,s,!0);for(let h=0;h<i;h++){const c=h/n,u=Math.max(-1,Math.min(1,t(c,e)));o.setInt16(44+h*2,Math.round(u*3e4),!0)}const l=new Uint8Array(r);return{uri:`data:audio/wav;base64,${cv(l)}`,bytes:l.byteLength}}function hv(){const e=Ss(11025,.085,(l,h)=>{const c=Math.exp(-l*36)*Math.min(1,l*240),u=587+120*Math.exp(-l*48),d=Math.sin(2*Math.PI*u*l)+.3*Math.sin(4*Math.PI*u*l),f=1-l/h;return d*c*f*.55}),t=Ss(11025,.075,(l,h)=>{const c=Math.exp(-l*46)*Math.min(1,l*300);return(Math.sin(2*Math.PI*784*l)+.45*Math.sin(2*Math.PI*987.7*l))*c*(1-l/h)*.45}),i=Ss(11025,.28,l=>{const h=[523.25,659.25,783.99,1174.66];let c=0;for(let u=0;u<h.length;u++){const d=l-u*.045;d>0&&(c+=Math.sin(2*Math.PI*h[u]*d)*Math.exp(-d*12)*Math.min(1,d*200))}return c*.26}),s=Ss(11025,.095,l=>{const h=Math.exp(-l*28)*Math.min(1,l*220),c=152-58*Math.min(1,l/.08);return Math.sin(2*Math.PI*c*l)*h*.65}),r=Ss(11025,.14,l=>{const h=Math.exp(-l*24)*Math.min(1,l*260);return(Math.sin(2*Math.PI*2520*l)*.4+Math.sin(2*Math.PI*3340*l)*.35+Math.sin(2*Math.PI*4120*l)*.25)*h*.45}),o=Ss(11025,.56,l=>{const h=[523.25,659.25,783.99,987.77,1046.5];let c=0;for(let u=0;u<h.length;u++){const d=l-u*.075;d>0&&(c+=Math.sin(2*Math.PI*h[u]*d)*Math.exp(-d*6.5)*Math.min(1,d*160))}return c*.24}),a=e.bytes+t.bytes+i.bytes+s.bytes+r.bytes+o.bytes;return{uris:{pop:e.uri,box_hit:t.uri,box_complete:i.uri,blocked:s.uri,ice_crack:r.uri,win:o.uri},totalBytes:a}}class uv{constructor(e={}){this.ctx=null,this.masterGain=null,this.musicGain=null,this.noiseBuffer=null,this.wavBank=null,this.fallbackTried=!1,this.muted=!1,this.disposed=!1,this.comboCount=0,this.lastPopAtMs=0,this.pendingBoxCompleteDelaySec=0,this.pendingChainMarkMs=0,this.bgmStep=0,this.bgmTimer=null,this.lastPlayedMs=new Map,this.opts=e,this.soundEnabled=e.soundEnabled??!0,this.musicEnabled=e.musicEnabled??!0}unlock(){if(this.disposed)return;const e=this.ensureContext();e&&e.state==="suspended"&&typeof e.resume=="function"&&e.resume().catch(()=>{}),this.syncBgmTimer()}setMuted(e){this.muted=e,this.applyGainLevels(),this.syncBgmTimer()}setSoundEnabled(e){this.soundEnabled=e,this.applyGainLevels()}setMusicEnabled(e){this.musicEnabled=e,this.applyGainLevels(),this.syncBgmTimer()}isMuted(){return this.muted}isSoundEnabled(){return this.soundEnabled}isMusicEnabled(){return this.musicEnabled}playEvent(e,t){switch(e.type){case"launch_to_box":{const i=e.chainIndex??0,s=e.chainSize??1,r=i*.062;s>=2&&(this.pendingChainMarkMs=Date.now(),this.pendingBoxCompleteDelaySec=Math.max(this.pendingBoxCompleteDelaySec,(s-1)*.062+.12));const o=typeof t=="number"?t:typeof e.combo=="number"?Math.max(0,e.combo-1):void 0;this.playPop(o,r,s>=2&&i===0?"medium":"light",i===0),this.playBoxHit(o,r);break}case"launch_to_dock":this.playPop(t);break;case"box_complete":{const s=Date.now()-this.pendingChainMarkMs<=180?this.pendingBoxCompleteDelaySec:0;this.pendingBoxCompleteDelaySec=0,this.playBoxComplete(s);break}case"dock_auto_drain":this.playBoxHit(t);break;case"blocked":this.playBlocked();break;case"ice_crack":this.playIceCrack();break;case"mystery_reveal":this.playMysteryReveal();break;case"turner_rotate":this.playTurnerRotate();break;case"hammer_break":this.playHammerBreak();break;case"magnet_pull":this.playMagnetPull();break;case"xray_start":this.playXrayStart();break;case"revive_clear3":this.playRevive();break;case"extra_slot":case"extra_box":this.playMysteryReveal();break;case"dock_full":this.playDockFull();break;case"win":this.playWinUnbox();break}}playButtonTap(){if(!this.canPlay("btn",35))return;const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("pop",.25);return}const t=e.currentTime;this.playTone(e,this.masterGain,980,740,t,.042,.08,"sine",2400)}playPop(e,t=0,i="light",s=!0){if(t<=0&&!this.canPlay("pop",35))return;const r=Date.now();typeof e=="number"&&e>=0?(this.comboCount=e,this.lastPopAtMs=r):r-this.lastPopAtMs<=2e3?(this.comboCount=Math.min(this.comboCount+1,nr.length-1),this.lastPopAtMs=r):(this.comboCount=0,this.lastPopAtMs=r),s&&this.opts.onHaptic?.(i);const o=this.ensureContext();if(!o||!this.masterGain){t<=0&&this.playFallback("pop",.6);return}const a=o.currentTime+Math.max(0,t),l=nr[this.comboCount%nr.length];this.playTone(o,this.masterGain,l*1.06,l,a,.095,.24,"sine",2800),this.playTone(o,this.masterGain,l*2,l*1.98,a,.055,t>0?.11:.08,"triangle",3400),this.playNoiseBurst(o,this.masterGain,a,.022,1600,2.2,.14)}playBoxHit(e,t=0){if(t<=0&&!this.canPlay("box_hit",32))return;const i=this.ensureContext();if(!i||!this.masterGain){t<=0&&this.playFallback("box_hit",.55);return}const s=Math.max(0,Math.min(nr.length-1,e??this.comboCount)),r=nr[s],o=r*1.25992,a=i.currentTime+Math.max(0,t);this.playTone(i,this.masterGain,r,r,a,.072,.16,"sine",3400),this.playTone(i,this.masterGain,o,o,a+.008,.068,.14,"triangle",3800),this.playNoiseBurst(i,this.masterGain,a,.018,2900,3,.11)}playBoxComplete(e=0){if(!this.canPlay("box_complete",70))return;this.opts.onHaptic?.("medium");const t=this.ensureContext();if(!t||!this.masterGain){this.playFallback("box_complete",.7);return}const i=[0,2,5],s=i[Math.floor(Math.random()*i.length)],r=Math.pow(2,s/12),o=[523.25,659.25,783.99,987.77,1174.66],a=t.currentTime+Math.max(0,e);o.forEach((l,h)=>{const c=a+h*.042,u=l*r;this.playTone(t,this.masterGain,u,u,c,.24,.15,"sine",3e3),this.playTone(t,this.masterGain,u*2,u*2,c,.09,.05,"triangle",3600)}),this.playNoiseBurst(t,this.masterGain,a+.06,.2,1800,.9,.09,4200)}playBlocked(){if(!this.canPlay("blocked",80))return;this.opts.onHaptic?.("light");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("blocked",.6);return}const t=e.currentTime;this.playTone(e,this.masterGain,152,94,t,.095,.28,"sine",360),this.playNoiseBurst(e,this.masterGain,t,.028,420,1.4,.12)}playIceCrack(){if(!this.canPlay("ice_crack",45))return;this.opts.onHaptic?.("medium");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("ice_crack",.6);return}const t=e.currentTime;for(let i=0;i<4;i++){const s=2400+Math.random()*1800;this.playTone(e,this.masterGain,s,s*.94,t+i*.026,.12,.09,"sine",5200)}this.playNoiseBurst(e,this.masterGain,t,.09,3400,2.8,.14)}playMysteryReveal(){if(!this.canPlay("mystery",55))return;this.opts.onHaptic?.("light");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("box_hit",.5);return}const t=e.currentTime;this.playNoiseBurst(e,this.masterGain,t,.018,2200,2.4,.1),this.playTone(e,this.masterGain,783.99,783.99,t+.01,.13,.14,"sine",4200),this.playTone(e,this.masterGain,1174.66,1174.66,t+.055,.15,.14,"sine",4800)}playTurnerRotate(){if(!this.canPlay("turner",45))return;const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("pop",.35);return}const t=e.currentTime;this.playTone(e,this.masterGain,660,520,t,.036,.1,"triangle",2200),this.playTone(e,this.masterGain,880,680,t+.04,.04,.09,"triangle",2600)}playHammerBreak(){if(!this.canPlay("hammer",65))return;this.opts.onHaptic?.("medium");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("ice_crack",.65);return}const t=e.currentTime;this.playTone(e,this.masterGain,220,88,t,.11,.28,"sine",640),this.playNoiseBurst(e,this.masterGain,t,.075,1900,1.8,.18),this.playTone(e,this.masterGain,1480,1220,t+.02,.1,.07,"triangle",3800)}playMagnetPull(){if(!this.canPlay("magnet",90))return;this.opts.onHaptic?.("medium");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("box_complete",.65);return}const t=e.currentTime;[523.25,659.25,783.99,1046.5].forEach((s,r)=>{this.playTone(e,this.masterGain,s*.92,s,t+r*.048,.18,.13,"sine",3400)}),this.playNoiseBurst(e,this.masterGain,t,.18,1200,1.1,.06,3600)}playXrayStart(){if(!this.canPlay("xray",90))return;this.opts.onHaptic?.("light");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("ice_crack",.5);return}const t=e.currentTime;this.playTone(e,this.masterGain,659.25,1318.51,t,.28,.11,"sine",4500),this.playTone(e,this.masterGain,987.77,1975.53,t+.04,.26,.08,"triangle",5e3)}playDockFull(){if(!this.canPlay("dock_full",160))return;this.opts.onHaptic?.("medium");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("blocked",.65);return}const t=e.currentTime;this.playTone(e,this.masterGain,293.66,261.63,t,.16,.18,"sine",900),this.playTone(e,this.masterGain,246.94,196,t+.14,.24,.18,"sine",800)}playRevive(){if(!this.canPlay("revive",120))return;this.opts.onHaptic?.("medium");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("box_complete",.65);return}const t=e.currentTime;[392,493.88,587.33,739.99,783.99].forEach((i,s)=>{this.playTone(e,this.masterGain,i,i,t+s*.05,.24,.13,"sine",3e3)})}playWinUnbox(){if(!this.canPlay("win",260))return;this.opts.onHaptic?.("heavy");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("win",.78);return}const t=e.currentTime;lv.forEach((i,s)=>{const r=t+s*.068;this.playTone(e,this.masterGain,i,i,r,.56,.13,"sine",3800),this.playTone(e,this.masterGain,i*2,i*2,r,.22,.04,"triangle",4600)}),this.playTone(e,this.masterGain,1046.5,1046.5,t+.42,.68,.12,"sine",4200),this.playTone(e,this.masterGain,1567.98,1567.98,t+.42,.48,.06,"sine",4800)}getFallbackWavBank(){return this.wavBank||(this.wavBank=hv()),this.wavBank}dispose(){if(this.disposed=!0,this.stopBgmTimer(),this.lastPlayedMs.clear(),this.ctx){const e=this.ctx;this.ctx=null,this.masterGain=null,this.musicGain=null,this.noiseBuffer=null,typeof e.close=="function"&&e.close().catch(()=>{})}}canPlay(e,t){if(this.disposed||this.muted||!this.soundEnabled)return!1;const i=Date.now(),s=this.lastPlayedMs.get(e)??0;return i-s<t?!1:(this.lastPlayedMs.set(e,i),!0)}ensureContext(){if(this.ctx)return this.ctx;if(this.fallbackTried)return null;try{let e=null;if(this.opts.createAudioContext)e=this.opts.createAudioContext();else{const t=globalThis,i=t.AudioContext??t.webkitAudioContext;i&&(e=new i)}return e?(this.ctx=e,this.masterGain=e.createGain(),this.masterGain.connect(e.destination),this.musicGain=e.createGain(),this.musicGain.connect(e.destination),this.applyGainLevels(),this.noiseBuffer=this.buildNoiseBuffer(e),e):(this.fallbackTried=!0,null)}catch{return this.fallbackTried=!0,null}}applyGainLevels(){this.masterGain&&(this.masterGain.gain.value=!this.muted&&this.soundEnabled?.72:0),this.musicGain&&(this.musicGain.gain.value=!this.muted&&this.musicEnabled?.08:0)}buildNoiseBuffer(e){const t=Math.max(1,Math.floor(e.sampleRate*.25)),i=e.createBuffer(1,t,e.sampleRate),s=i.getChannelData(0);for(let r=0;r<t;r++)s[r]=Math.random()*2-1;return i}playTone(e,t,i,s,r,o,a,l,h){const c=e.createOscillator();c.type=l,c.frequency.setValueAtTime(Math.max(40,i),r),s!==i&&c.frequency.exponentialRampToValueAtTime(Math.max(40,s),r+o);const u=e.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(h,r),u.Q.setValueAtTime(1.1,r);const d=e.createGain();d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime(a,r+Math.min(.008,o*.22)),d.gain.exponentialRampToValueAtTime(1e-4,r+o),c.connect(u),u.connect(d),d.connect(t),c.start(r),c.stop(r+o+.02)}playNoiseBurst(e,t,i,s,r,o,a,l){if(!this.noiseBuffer)return;const h=e.createBufferSource();h.buffer=this.noiseBuffer;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(r,i),l&&c.frequency.exponentialRampToValueAtTime(l,i+s),c.Q.setValueAtTime(o,i);const u=e.createGain();u.gain.setValueAtTime(1e-4,i),u.gain.linearRampToValueAtTime(a,i+.004),u.gain.exponentialRampToValueAtTime(1e-4,i+s),h.connect(c),c.connect(u),u.connect(t),h.start(i),h.stop(i+s+.015)}playFallback(e,t){const i=this.opts.createInnerAudioContext;if(i)try{const s=this.getFallbackWavBank(),r=i();if(!r)return;r.src=s.uris[e],r.volume=Math.max(0,Math.min(1,t)),r.play(),typeof r.destroy=="function"&&setTimeout(()=>{try{r.destroy?.()}catch{}},e==="win"?750:e==="box_complete"?420:240)}catch{}}syncBgmTimer(){const e=!this.disposed&&!this.muted&&this.musicEnabled&&this.ctx!==null;e&&!this.bgmTimer?this.bgmTimer=setInterval(()=>{if(this.disposed||this.muted||!this.musicEnabled||!this.ctx||!this.musicGain||this.ctx.state!=="running")return;const t=ga[this.bgmStep%ga.length];if(this.bgmStep=(this.bgmStep+1)%ga.length,t!==null){const i=this.ctx.currentTime;this.playTone(this.ctx,this.musicGain,t,t,i,.55,.35,"sine",1200),this.playTone(this.ctx,this.musicGain,t*2,t*2,i,.25,.08,"sine",1800)}},420):!e&&this.bgmTimer&&this.stopBgmTimer()}stopBgmTimer(){this.bgmTimer&&(clearInterval(this.bgmTimer),this.bgmTimer=null)}}const dn=3,dv=2,Xi=3,fv=5,Nn=6,pv=10,Ts=60,gh=90,mv=132,gv=3,Ml=15,yh=10,yv=260,Wu=3,vv=15e4,_v=500,Mv=120,tn=["px","nx","py","ny","pz","nz"],Gn={px:[1,0,0],nx:[-1,0,0],py:[0,1,0],ny:[0,-1,0],pz:[0,0,1],nz:[0,0,-1]},Mo=["tangerine","mint","butter","sky","cream","taro"],Xu=["undo","magnet","hammer","xray"],ci={ice:6,twin:13,mystery:21,turner:31},Cs="theme_blindbox",Sv=["theme_blindbox","theme_ceramic"],vh=2,At=[{id:"rubber_duck",series:"pets",nameZh:"奶油小黄鸭",nameEn:"Creamy Rubber Duck",rarity:"common",coreZh:"暖黄气泡哨",unlockSource:"campaign",unlockTarget:1},{id:"lucky_cat",series:"pets",nameZh:"招财胖橘猫",nameEn:"Lucky Orange Cat",rarity:"common",coreZh:"暖金招财铃铛",unlockSource:"campaign",unlockTarget:2},{id:"space_cat",series:"pets",nameZh:"星际橘猫",nameEn:"Interstellar Orange Cat",rarity:"rare",coreZh:"星环宇航帽",unlockSource:"campaign",unlockTarget:5},{id:"shiba_bot",series:"pets",nameZh:"机甲柴犬",nameEn:"Mecha Shiba",rarity:"rare",coreZh:"发光能量骨头",unlockSource:"campaign",unlockTarget:10},{id:"cloud_bunny",series:"pets",nameZh:"云朵折耳兔",nameEn:"Cloud Bunny",rarity:"rare",coreZh:"柔粉胡萝卜晶核",unlockSource:"campaign",unlockTarget:15},{id:"capy_spa",series:"pets",nameZh:"温泉水豚",nameEn:"Capybara Onsen",rarity:"rare",coreZh:"顶头橘子水晶",unlockSource:"campaign",unlockTarget:20},{id:"boba_tea",series:"food",nameZh:"珍珠奶茶杯",nameEn:"Boba Milk Tea",rarity:"common",coreZh:"微笑黑糖珍珠",unlockSource:"campaign",unlockTarget:3},{id:"matcha_cake",series:"food",nameZh:"抹茶千层",nameEn:"Matcha Crepe",rarity:"rare",coreZh:"糖霜草莓芯",unlockSource:"campaign",unlockTarget:25},{id:"taiyaki",series:"food",nameZh:"脆皮鲷鱼烧",nameEn:"Taiyaki Pastry",rarity:"rare",coreZh:"红豆流心宝石",unlockSource:"campaign",unlockTarget:30},{id:"sushi_roll",series:"food",nameZh:"锦鲤饭团",nameEn:"Koi Onigiri",rarity:"rare",coreZh:"三文鱼发光芯",unlockSource:"campaign",unlockTarget:35},{id:"pudding_cup",series:"food",nameZh:"焦糖布丁",nameEn:"Caramel Pudding",rarity:"rare",coreZh:"樱桃顶灯",unlockSource:"campaign",unlockTarget:40},{id:"donut_tower",series:"food",nameZh:"糖霜甜甜圈",nameEn:"Glazed Donut",rarity:"rare",coreZh:"彩虹糖珠星核",unlockSource:"campaign",unlockTarget:45},{id:"handheld_console",series:"retro",nameZh:"复古掌机",nameEn:"Retro Handheld",rarity:"rare",coreZh:"像素爱心芯片",unlockSource:"campaign",unlockTarget:50},{id:"mini_astronaut",series:"retro",nameZh:"迷你宇航员",nameEn:"Mini Astronaut",rarity:"rare",coreZh:"彗星玻璃瓶",unlockSource:"campaign",unlockTarget:55},{id:"vinyl_bot",series:"retro",nameZh:"磁带小电视",nameEn:"Cassette Bot",rarity:"epic",coreZh:"霓虹音轨磁芯",unlockSource:"campaign",unlockTarget:60},{id:"toy_camera",series:"retro",nameZh:"拍立得相机",nameEn:"Instant Camera",rarity:"common",coreZh:"彩虹胶片光棱",unlockSource:"daily",unlockTarget:1},{id:"gacha_capsule",series:"retro",nameZh:"扭蛋小火箭",nameEn:"Gacha Rocket",rarity:"common",coreZh:"银河推进结晶",unlockSource:"daily",unlockTarget:2},{id:"clock_owl",series:"retro",nameZh:"发条猫头鹰",nameEn:"Clockwork Owl",rarity:"rare",coreZh:"黄铜怀表机芯",unlockSource:"daily",unlockTarget:3},{id:"sakura_lighthouse",series:"diorama",nameZh:"樱花灯塔",nameEn:"Sakura Lighthouse",rarity:"rare",coreZh:"暖灯水晶棱镜",unlockSource:"daily",unlockTarget:5},{id:"spirit_fox",series:"diorama",nameZh:"几何灵狐",nameEn:"Spirit Fox",rarity:"rare",coreZh:"琥珀折光玉珠",unlockSource:"daily",unlockTarget:7},{id:"moon_lantern",series:"diorama",nameZh:"云亭纸灯",nameEn:"Moon Lantern",rarity:"rare",coreZh:"皎月萤火芯",unlockSource:"daily",unlockTarget:10},{id:"coral_whale",series:"diorama",nameZh:"珊瑚小鲸",nameEn:"Coral Whale",rarity:"rare",coreZh:"气泡音符珍珠",unlockSource:"daily",unlockTarget:14},{id:"wind_mill",series:"diorama",nameZh:"花海风车",nameEn:"Meadow Windmill",rarity:"rare",coreZh:"四叶草晶核",unlockSource:"daily",unlockTarget:18},{id:"glass_castle",series:"diorama",nameZh:"水晶积木塔",nameEn:"Prism Spire Toy",rarity:"epic",coreZh:"虹彩星辰核心",unlockSource:"daily",unlockTarget:21}],xv=At.map(n=>n.id),ya={theme_blindbox:0,theme_ceramic:600};function Sl(n){if(typeof n!="string")return null;const e=n.trim().toLowerCase().split(/[-_]/)[0];return e==="en"?"en":e==="zh"?"zh":null}function bv(){const e=globalThis.window?.location?.search;if(!e)return null;try{return Sl(new URLSearchParams(e).get("lang"))}catch{return null}}function wv(n,e,t){const i=t!==void 0?Sl(t):bv();if(i)return i;const s=Sl(e);return s||(n==="web"?"en":"zh")}const Tv={rubber_duck:"Bubble Whistle",lucky_cat:"Golden Bell",space_cat:"Orbit Helmet",shiba_bot:"Energy Bone",cloud_bunny:"Carrot Crystal",capy_spa:"Yuzu Gem",boba_tea:"Smiling Boba",matcha_cake:"Berry Core",taiyaki:"Ruby Filling",sushi_roll:"Salmon Glow",pudding_cup:"Cherry Lamp",donut_tower:"Sprinkle Star",handheld_console:"Pixel Heart",mini_astronaut:"Comet Vial",vinyl_bot:"Neon Tape",toy_camera:"Rainbow Film",gacha_capsule:"Galaxy Core",clock_owl:"Brass Gear",sakura_lighthouse:"Beacon Prism",spirit_fox:"Amber Orb",moon_lantern:"Firefly Core",coral_whale:"Bubble Pearl",wind_mill:"Clover Gem",glass_castle:"Starry Spire"};function Ro(n,e){return e==="zh"?n.nameZh:n.nameEn}function Ev(n,e){return e==="zh"?n.coreZh:Tv[n.id]??n.nameEn}function _h(n){return n==="zh"?"拆个潮玩 3D":"ToyBox Unjam 3D"}function ql(n,e){const t=n.toFixed(1);return e==="zh"?`通关率 ${t}%`:`Clear ${t}%`}function Yl(n){return n.trim().replace(/^(通关率|Clear)\s*/i,"")}function Cv(n,e){const t={undo:["Undo","撤回"],magnet:["Magnet","磁铁"],hammer:["Hammer","小锤"],xray:["X-Ray","透视"]};return e==="zh"?t[n][1]:t[n][0]}function qu(n,e){const t={common:["Classic","经典"],rare:["Rare ★","稀有 ★"],epic:["Epic ★★","典藏 ★★"]};return e==="zh"?t[n][1]:t[n][0]}function Av(n){return n==="zh"?[{filter:"all",label:"全部"},{filter:"pets",label:"萌宠"},{filter:"food",label:"美食"},{filter:"retro",label:"复古"},{filter:"diorama",label:"奇观"}]:[{filter:"all",label:"All"},{filter:"pets",label:"Pets"},{filter:"food",label:"Food"},{filter:"retro",label:"Retro"},{filter:"diorama",label:"Mini"}]}const Rv={dailyRibbon:"Daily",levelPill:n=>`Lv.${n}`,navShelf:"Shelf",navTheme:"Theme",navDaily:"Daily",navSettings:"Menu",reserveTray:"Reserve",hammerPrompt:"Tap a block to smash",cancel:"Cancel",xrayBanner:n=>`X-Ray · ${n}s`,sidebarClaimed:"Claimed",sidebarClaim:"Claim Magnet",dockFullTitle:"Tray Full",dockFullSubRevive:n=>`${n}% done · Move 3 blocks up to continue`,dockFullSubNoRevive:(n,e)=>`${n}% done · No revives left${e?", unlock slot 6 or restart":", restart to retry"}`,dockRestart:"Restart Level",dockExpandSlot:"Watch Ad · Slot 6",dockRevive:"Watch Ad · Clear 3",dockNoRevives:"No revives left",dockRevivesLeft:(n,e)=>`${n}/${e} left`,winBadgeDaily:"Daily Cleared!",winBadgeNew:"New Toy Unlocked",winBadgeDone:"Unboxed!",winInfoDaily:(n,e,t)=>`Clear ${n} · ${e}s · Top ${100-Math.min(99,t)}%`,winInfoCampaign:(n,e,t)=>`${n} · ${e}s · +${t} Star Coins`,winShare:"Share Poster",winDoubleClaimed:"2x Claimed",winDouble:"2x Star Coins",winShelf:"View Shelf",winBackCampaign:"Back to Levels",winNextLevel:"Next Level",shelfTitle:"Toy Shelf",shelfUnlockedHint:n=>`Owned · Core: ${n}`,shelfCampaignHint:n=>`Unlock at Lv.${n}`,shelfDailyHint:n=>`Clear ${n} Daily runs`,posterBtn:"Poster",themeSection:"Theme Skin (Live Preview)",themeInUse:"Active",themeSwitch:"Tap to use",themeUnlockCost:n=>`${n} Coins`,themeStyleA:"Style A",themeStyleB:"Style B",themeBlindbox:"Blindbox",themeCeramic:"Ceramic",themeCeramicPreview:"Ceramic (Preview)",dailyTitle:"Daily Blind Box",dailySubtitleFallback:"Same seed worldwide",dailyStatRate:"Clear Rate",dailyStatStatus:"Today",dailyBest:n=>`Best ${n}s`,dailyReady:"Ready",dailyStatClears:"Total Clears",dailyClearsVal:n=>`${n}`,dailyStatRank:"Beat Players",dailyRankPending:"Play to rank",dailyRewardToy:n=>`Daily reward: ${n} · Solver verified`,dailyRewardDefault:"Dense blind-box + ice mix · Solver verified",dailyRetry:"Play Again",dailyStart:"Start Challenge",dailyShare:"Share Challenge",settingsTitle:"Settings & Privacy",settingsAudio:"Audio & Haptics",settingsQuality:"Graphics Quality",settingsTheme:"Visual Theme",settingsLang:"Language",soundLabel:n=>`SFX ${n?"On":"Off"}`,musicLabel:n=>`BGM ${n?"On":"Off"}`,hapticLabel:n=>`Buzz ${n?"On":"Off"}`,qualityHigh:"High",qualityMedium:"Balanced",qualityLow:"Smooth",restartLevel:"Restart Current Level",privacyAckBtn:"Got it",privacyHeading:"Privacy & Fair Play",privacyLines:["Free-to-play 3D puzzle using Star Coins only.","No unnecessary personal data is collected.","All rewarded ads are optional and grant instant","in-game rewards with no forced sharing."],privacyAccepted:"Privacy accepted",calloutChain3:n=>`MEGA ×${n}!`,calloutChain2:"COMBO ×2!",calloutPack:"PACKED!",toastPrivacyOk:"Privacy notice acknowledged",toastNoUndo:"Nothing to undo yet",toastFreeUndo:"Free daily undo used",toastUndo:"Undid last move",toastUndoCoin:n=>`Undid move (-${n} Star Coins)`,toastUndoNeedCoins:n=>`No free undo left (${n} Star Coins needed)`,toastHammerOn:"Tap any block to smash & credit a box",toastHammerOff:"Hammer cancelled",toastMagnetEmpty:"No matching blocks for top boxes",toastXrayAlready:"X-Ray is already active",toastXrayStart:n=>`X-Ray active for ${n}s`,toastPowerupCoin:n=>`Used ${n} Star Coins`,toastAdDismissedPowerup:"Finish the ad to claim power-up",toastAdUnavailablePowerup:n=>`Ads unavailable — earn ${n} Star Coins to use`,toastExtraBoxUnavailable:"Ads coming soon — clear with active boxes",toastExtraBoxDismissed:"Ad skipped — box 3 stays locked",toastExtraBoxUnlocked:"Unlocked collector box 3",toastExtraSlotUnavailable:"Ads coming soon — plan with 5 slots",toastExtraSlotDismissed:"Ad skipped — slot 6 stays locked",toastExtraSlotUnlocked:"Unlocked tray slot 6",toastReviveEmpty:"No revives left — restart level",toastReviveUnavailable:"Ads coming soon — tap Restart",toastReviveDismissed:"Ad skipped — revive cancelled",toastReviveSuccess:"Moved 3 blocks to reserve tray",toastDoubleUnavailable:"Ads coming soon — base coins awarded",toastDoubleDismissed:"Ad skipped — bonus not claimed",toastDoubleSuccess:"Star Coins doubled!",toastSidebarClaimed:"Today’s sidebar magnet already claimed",toastSidebarFailed:"Sidebar unavailable right now",toastSidebarSuccess:"Sidebar bonus: Magnet +1",shareUnbox:(n,e)=>`I unboxed "${e}" in ${n}! How far can you get?`,shareShelf:(n,e,t)=>`My ${n}/${e} toy shelf — featuring "${t}"!`,shareDaily:(n,e)=>`Daily Blind Box (${n}) ${e} — beat my run!`,toastShared:"Share sheet opened",toastPosterPreview:"Poster preview ready to screenshot",toastShareUnsupported:"Direct share unavailable in preview",toastDailyShared:"Daily challenge card shared",toastDailyCopied:"Challenge info copied",toastThemeCeramic:"Switched to Ceramic theme",toastThemeBlindbox:"Switched to Blindbox theme",toastThemeUnlocked:n=>`Unlocked theme (-${n} Star Coins)`,toastThemePreview:n=>`Live preview on (${n} Star Coins to unlock)`,toastQualityChanged:n=>`Quality set to ${n}`,toastLangChanged:"Switched to English"},Pv={dailyRibbon:"今日限定",levelPill:n=>`第${n}关`,navShelf:"展柜",navTheme:"皮肤",navDaily:"今日",navSettings:"设置",reserveTray:"暂移托盘",hammerPrompt:"点选积木敲碎",cancel:"取消",xrayBanner:n=>`X 光透视 · ${n}s`,sidebarClaimed:"已领磁铁",sidebarClaim:"侧边栏领磁铁",dockFullTitle:"暂存槽已满",dockFullSubRevive:n=>`已完成 ${n}% · 移走 3 块到顶部托盘即可继续`,dockFullSubNoRevive:(n,e)=>`已完成 ${n}% · 本局复活已用完，${e?"可扩容第 6 槽或重新开始":"点击重新开始继续挑战"}`,dockRestart:"重新开始",dockExpandSlot:"看视频解锁第 6 槽",dockRevive:"看视频移走 3 格复活",dockNoRevives:"本局复活已用完",dockRevivesLeft:(n,e)=>`剩余 ${n}/${e}`,winBadgeDaily:"今日限定通关!",winBadgeNew:"解锁新潮玩",winBadgeDone:"拆壳完成!",winInfoDaily:(n,e,t)=>`通关率 ${n} · 耗时 ${e}s · 击败全服 ${t}% 玩家`,winInfoCampaign:(n,e,t)=>`${n} · 耗时 ${e}s · 潮玩星币 +${t}`,winShare:"分享海报",winDoubleClaimed:"已领双倍星币",winDouble:"双倍星币",winShelf:"收入展柜",winBackCampaign:"返回主线",winNextLevel:"下一关",shelfTitle:"我的潮玩柜",shelfUnlockedHint:n=>`已收录 · 核心: ${n}`,shelfCampaignHint:n=>`主线第 ${n} 关解锁`,shelfDailyHint:n=>`今日限定累计 ${n} 次解锁`,posterBtn:"海报",themeSection:"主题皮肤切换（即时预览）",themeInUse:"使用中",themeSwitch:"点击切换",themeUnlockCost:n=>`${n} 星币解锁`,themeStyleA:"风格 A",themeStyleB:"风格 B",themeBlindbox:"盲盒奶油",themeCeramic:"木质陶瓷",themeCeramicPreview:"木质陶瓷(预览)",dailyTitle:"今日限定 · 地狱盲盒",dailySubtitleFallback:"每日全服同题",dailyStatRate:"预计通关率",dailyStatStatus:"今日状态",dailyBest:n=>`最佳 ${n}s`,dailyReady:"待挑战",dailyStatClears:"累计通关",dailyClearsVal:n=>`${n} 次`,dailyStatRank:"击败全服",dailyRankPending:"挑战揭晓",dailyRewardToy:n=>`累计解锁限定潮玩：${n} · 零道具数学可解`,dailyRewardDefault:"高密度盲盒 + 冰封混搭 · 零道具数学可解",dailyRetry:"再次挑战",dailyStart:"立即挑战",dailyShare:"分享求助 / 约好友",settingsTitle:"设置与隐私",settingsAudio:"声音与反馈",settingsQuality:"画质档位",settingsTheme:"视觉主题",settingsLang:"界面语言",soundLabel:n=>`音效 ${n?"开":"关"}`,musicLabel:n=>`音乐 ${n?"开":"关"}`,hapticLabel:n=>`震动 ${n?"开":"关"}`,qualityHigh:"高画质",qualityMedium:"均衡",qualityLow:"流畅",restartLevel:"重新开始本关",privacyAckBtn:"已阅知",privacyHeading:"隐私保护与合规说明",privacyLines:["本游戏为纯免费休闲益智体验，唯一虚拟","道具为「潮玩星币」。不收集非必要个人","隐私信息；全部激励视频均由玩家自主点","击观看并实时发放奖励，无强制分享。"],privacyAccepted:"已同意隐私指引",calloutChain3:n=>`超爽三连 ×${n}！`,calloutChain2:"连消 ×2！",calloutPack:"完美打包！",toastPrivacyOk:"已确认隐私保护指引",toastNoUndo:"当前没有可撤回的步骤",toastFreeUndo:"已免费撤回上一步",toastUndo:"已撤回上一步",toastUndoCoin:n=>`消耗 ${n} 星币撤回`,toastUndoNeedCoins:n=>`免费撤回已用完，需 ${n} 潮玩星币`,toastHammerOn:"点击任意积木敲碎并抵扣色盒",toastHammerOff:"已取消小锤瞄准",toastMagnetEmpty:"当前顶盒暂无需吸取的积木",toastXrayAlready:"X 光透视已开启",toastXrayStart:n=>`X 光透视开启 ${n} 秒`,toastPowerupCoin:n=>`消耗 ${n} 潮玩星币使用道具`,toastAdDismissedPowerup:"完整观看视频才可领取道具",toastAdUnavailablePowerup:n=>`广告位暂未开通，可通过赚取 ${n} 星币使用`,toastExtraBoxUnavailable:"视频广告位筹备中，可先用现有盒槽通关",toastExtraBoxDismissed:"未完成观看，未解锁第 3 回收盒",toastExtraBoxUnlocked:"已解锁本关第 3 回收盒",toastExtraSlotUnavailable:"视频广告位筹备中，可先规划现有 5 格",toastExtraSlotDismissed:"未完成观看，未扩容第 6 暂存槽",toastExtraSlotUnlocked:"已扩容本关第 6 暂存槽",toastReviveEmpty:"本局复活次数已用完，请重新开始",toastReviveUnavailable:"视频广告位筹备中，请点击重新开始",toastReviveDismissed:"未完成观看，暂未复活",toastReviveSuccess:"已移走 3 块至临时托盘",toastDoubleUnavailable:"视频广告位筹备中，基础星币已发放",toastDoubleDismissed:"未完成观看，未领取翻倍",toastDoubleSuccess:"潮玩星币已翻倍发放",toastSidebarClaimed:"今日侧边栏磁铁已领取",toastSidebarFailed:"暂无法打开侧边栏，请稍后再试",toastSidebarSuccess:"侧边栏复访礼：强力磁铁 +1",shareUnbox:(n,e)=>`我在《${n}》拆出了「${e}」，你能拆到第几关？`,shareShelf:(n,e,t)=>`我的潮玩柜已收集 ${n}/${e} 款，来看看「${t}」`,shareDaily:(n,e)=>`今日限定盲盒（${n}）${e}，来试试！`,toastShared:"已拉起分享",toastPosterPreview:"已生成高清海报预览，可截图分享",toastShareUnsupported:"当前预览环境暂不支持直接分享",toastDailyShared:"已分享今日挑战卡片",toastDailyCopied:"当前预览环境已复制挑战信息",toastThemeCeramic:"已切换至极简木质陶瓷",toastThemeBlindbox:"已切换至治愈盲盒风",toastThemeUnlocked:n=>`已消耗 ${n} 星币永久解锁并切换`,toastThemePreview:n=>`已开启免费预览（集满 ${n} 潮玩星币永久解锁）`,toastQualityChanged:n=>`画质已切换为 ${n}`,toastLangChanged:"已切换为中文"};function Mt(n){return n==="zh"?Pv:Rv}function Po(n){let e=n>>>0;const t=()=>{e=e+1831565813>>>0;let l=Math.imul(e^e>>>15,1|e);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296};return{next:t,int:(l,h)=>{const c=Math.ceil(Math.min(l,h)),u=Math.floor(Math.max(l,h));return c>=u?c:c+Math.floor(t()*(u-c+1))},range:(l,h)=>l+t()*(h-l),pick:l=>{if(l.length===0)throw new Error("Cannot pick from an empty array.");return l[Math.floor(t()*l.length)]},shuffle:l=>{const h=l.slice();for(let c=h.length-1;c>0;c-=1){const u=Math.floor(t()*(c+1)),d=h[c];h[c]=h[u],h[u]=d}return h},chance:l=>l<=0?!1:l>=1?!0:t()<l}}function Yu(n){const e=n.trim();let t=2166136261;for(let i=0;i<e.length;i+=1)t^=e.charCodeAt(i),t=Math.imul(t,16777619)>>>0;return t^=t>>>16,t=Math.imul(t,2146121005)>>>0,t^=t>>>15,t=Math.imul(t,2221713035)>>>0,t^=t>>>16,t>>>0}function $u(n,e){const t=Yu(n),i=Po(t^2654435769),s=Number.isFinite(e)?Math.max(1,e):300,r=Math.round((3.2+i.next()*4.4)*10)/10,o=105+i.range(0,75),a=s/o,l=100/(1+Math.exp((a-1)*3.1)),h=i.range(-2,2)*Math.min(1,s/60),c=Math.max(1,Math.min(99,Math.round(l+h))),u=Math.max(1,100-c);return{dateStr:n.trim(),seed:t,elapsedSec:Math.round(s*10)/10,passRatePct:r,beatPct:c,rankLabel:`今日前 ${u}%`}}function Fv(n=new Date){const e=n.getFullYear(),t=String(n.getMonth()+1).padStart(2,"0"),i=String(n.getDate()).padStart(2,"0");return`${e}-${t}-${i}`}const va=512,_a=1023;function Tt(n,e,t){return n+va&_a|(e+va&_a)<<10|(t+va&_a)<<20}function Dv(n,e,t,i){return n>=0&&e>=0&&t>=0&&n<i[0]&&e<i[1]&&t<i[2]}function hi(n){const e=new Map;for(let t=0;t<n.length;t+=1){const i=n[t];if(!i.removed)for(let s=0;s<i.cells.length;s+=1){const r=i.cells[s];e.set(Tt(r.x,r.y,r.z),i.id)}}return e}function Zu(n,e){if(e==="y")switch(n){case"nz":return"px";case"px":return"pz";case"pz":return"nx";case"nx":return"nz";default:return n}if(e==="x")switch(n){case"py":return"nz";case"nz":return"ny";case"ny":return"pz";case"pz":return"py";default:return n}switch(n){case"py":return"px";case"px":return"ny";case"ny":return"nx";case"nx":return"py";default:return n}}function Ku(n){return n==="py"||n==="ny"?"z":"y"}function Iv(n){const e=new Set;for(let s=0;s<n.cells.length;s+=1){const r=n.cells[s];e.add(Tt(r.x,r.y,r.z))}const t=new Set,i=[];for(let s=0;s<n.cells.length;s+=1){const r=n.cells[s];for(let o=0;o<tn.length;o+=1){const a=Gn[tn[o]],l=r.x+a[0],h=r.y+a[1],c=r.z+a[2],u=Tt(l,h,c);e.has(u)||t.has(u)||(t.add(u),i.push({x:l,y:h,z:c}))}}return i}function xl(n,e){const t=new Set;for(let s=0;s<n.cells.length;s+=1){const r=n.cells[s];t.add(Tt(r.x,r.y,r.z))}const i=new Set;for(let s=0;s<n.cells.length;s+=1){const r=n.cells[s];for(let o=0;o<tn.length;o+=1){const a=Gn[tn[o]],l=r.x+a[0],h=r.y+a[1],c=r.z+a[2],u=Tt(l,h,c);if(t.has(u))continue;const d=e.get(u);d!==void 0&&d!==n.id&&i.add(d)}}return Array.from(i)}function Wi(n,e,t,i,s){const[r,o,a]=Gn[e];let l=n.x+r,h=n.y+o,c=n.z+a,u=1;for(;Dv(l,h,c,i);){const d=t.get(Tt(l,h,c));if(d!==void 0&&d!==s)return{blockerId:d,steps:u};l+=r,h+=o,c+=a,u+=1}return null}function fn(n,e,t){let i=null,s=1/0;for(let r=0;r<n.cells.length;r+=1){const o=Wi(n.cells[r],n.direction,e,t,n.id);o!==null&&o.steps<s&&(s=o.steps,i=o.blockerId)}return i}function Lv(n,e){const t=Iv(n);let i=0;for(let s=0;s<t.length;s+=1){const r=t[s];e.has(Tt(r.x,r.y,r.z))||(i+=1)}return i}function Mh(n,e,t){return n.removed?!1:fn(n,e,t)===null?!0:Lv(n,e)>=2}function Bv(n,e,t,i){const s=e[0],r=e[1],o=e[2],a=s*s+r*r+o*o;if(!(a>1e-12))return null;const l=1/Math.sqrt(a),h=s*l,c=r*l,u=o*l,d=1/0,f=.5;let y=1/0,g=1/0,m=1/0,p=-1/0,S=-1/0,v=-1/0;const _=new Map;for(let Le=0;Le<t.length;Le+=1){const oe=t[Le];if(!oe.removed)for(let Fe=0;Fe<oe.cells.length;Fe+=1){const le=oe.cells[Fe];_.set(Tt(le.x,le.y,le.z),oe.id),le.x<y&&(y=le.x),le.y<g&&(g=le.y),le.z<m&&(m=le.z),le.x>p&&(p=le.x),le.y>S&&(S=le.y),le.z>v&&(v=le.z)}}if(_.size===0)return null;const C=y-f,E=g-f,A=m-f,w=p+1-f,M=S+1-f,x=v+1-f;let R=0,L=d,U=0,H=0,X=0;if(Math.abs(h)<1e-9){if(n[0]<C||n[0]>w)return null}else{const Le=1/h;let oe=(C-n[0])*Le,Fe=(w-n[0])*Le,le=-1;if(oe>Fe){const P=oe;oe=Fe,Fe=P,le=1}if(oe>R&&(R=oe,U=le,H=0,X=0),Fe<L&&(L=Fe),R>L)return null}if(Math.abs(c)<1e-9){if(n[1]<E||n[1]>M)return null}else{const Le=1/c;let oe=(E-n[1])*Le,Fe=(M-n[1])*Le,le=-1;if(oe>Fe){const P=oe;oe=Fe,Fe=P,le=1}if(oe>R&&(R=oe,U=0,H=le,X=0),Fe<L&&(L=Fe),R>L)return null}if(Math.abs(u)<1e-9){if(n[2]<A||n[2]>x)return null}else{const Le=1/u;let oe=(A-n[2])*Le,Fe=(x-n[2])*Le,le=-1;if(oe>Fe){const P=oe;oe=Fe,Fe=P,le=1}if(oe>R&&(R=oe,U=0,H=0,X=le),Fe<L&&(L=Fe),R>L)return null}if(L<0)return null;const W=1e-6,q=n[0]+h*(R+W)+f,V=n[1]+c*(R+W)+f,se=n[2]+u*(R+W)+f;let ne=Math.floor(q),de=Math.floor(V),Ee=Math.floor(se);ne<y?ne=y:ne>p&&(ne=p),de<g?de=g:de>S&&(de=S),Ee<m?Ee=m:Ee>v&&(Ee=v);const Ye=h>1e-9?1:h<-1e-9?-1:0,$=c>1e-9?1:c<-1e-9?-1:0,te=u>1e-9?1:u<-1e-9?-1:0,Ce=Ye!==0?Math.abs(1/h):1/0,ue=$!==0?Math.abs(1/c):1/0,Ae=te!==0?Math.abs(1/u):1/0;let Be=Ye!==0?((Ye>0?ne+1-f:ne-f)-n[0])/h:1/0,ke=$!==0?(($>0?de+1-f:de-f)-n[1])/c:1/0,ot=te!==0?((te>0?Ee+1-f:Ee-f)-n[2])/u:1/0;Be<R&&(Be=R),ke<R&&(ke=R),ot<R&&(ot=R);let He=R,lt=U,O=H,St=X;if(lt===0&&O===0&&St===0){const Le=Math.abs(h),oe=Math.abs(c),Fe=Math.abs(u);Le>=oe&&Le>=Fe?lt=h>0?-1:1:oe>=Fe?O=c>0?-1:1:St=u>0?-1:1}const Je=p-y+2+(S-g+2)+(v-m+2)+8;for(let Le=0;Le<Je;Le+=1){if(He>d)return null;if(ne>=y&&ne<=p&&de>=g&&de<=S&&Ee>=m&&Ee<=v){const oe=_.get(Tt(ne,de,Ee));if(oe!==void 0)return{blockId:oe,cell:{x:ne,y:de,z:Ee},distance:He,hitPoint:[n[0]+h*He,n[1]+c*He,n[2]+u*He],faceNormal:[lt,O,St]}}if(Be<=ke&&Be<=ot?(He=Be,Be+=Ce,ne+=Ye,lt=-Ye,O=0,St=0):ke<=ot?(He=ke,ke+=ue,de+=$,lt=0,O=-$,St=0):(He=ot,ot+=Ae,Ee+=te,lt=0,O=0,St=-te),Ye>0&&ne>p||Ye<0&&ne<y||$>0&&de>S||$<0&&de<g||te>0&&Ee>v||te<0&&Ee<m)break}return null}function sn(n,e,t,i,s,r,o){const a=n-i,l=e-s,h=t-r;return Math.sqrt(a*a+l*l+h*h)-o}function bt(n,e,t,i,s,r,o,a,l){const h=(n-i)/o,c=(e-s)/a,u=(t-r)/l,d=Math.sqrt(h*h+c*c+u*u),f=Math.min(o,a,l);return(d-1)*f}function ve(n,e,t,i,s,r,o,a,l){const h=Math.abs(n-i)-o,c=Math.abs(e-s)-a,u=Math.abs(t-r)-l,d=Math.max(h,0),f=Math.max(c,0),y=Math.max(u,0);return Math.sqrt(d*d+f*f+y*y)+Math.min(Math.max(h,Math.max(c,u)),0)}function rn(n,e,t,i,s,r,o,a){const l=n-i,h=t-s,c=Math.sqrt(l*l+h*h)-a,u=Math.max(r-e,e-o),d=Math.max(c,0),f=Math.max(u,0);return Math.sqrt(d*d+f*f)+Math.min(Math.max(c,u),0)}function Sh(n,e,t,i,s,r,o,a){const l=n-i,h=e-s,c=Math.sqrt(l*l+h*h)-a,u=Math.max(r-t,t-o),d=Math.max(c,0),f=Math.max(u,0);return Math.sqrt(d*d+f*f)+Math.min(Math.max(c,u),0)}function _t(n,e,t,i,s,r,o,a,l){const h=o-r,c=Math.max(0,Math.min(1,(e-r)/h)),u=a+(l-a)*c,d=n-i,f=t-s,y=Math.sqrt(d*d+f*f)-u,g=Math.max(r-e,e-o),m=Math.max(y,0),p=Math.max(g,0);return Math.sqrt(m*m+p*p)+Math.min(Math.max(y,g),0)}function kv(n,e,t,i,s,r,o,a){const l=n-i,h=e-s,c=t-r,u=Math.sqrt(l*l+h*h)-o;return Math.sqrt(u*u+c*c)-a}function Uv(n,e){return Math.min(n,e)}function Nv(){return{toyId:"rubber_duck",bounds:[5,3,4],coreCell:{x:2,y:1,z:2},cells:[{x:1,y:0,z:1},{x:2,y:0,z:1},{x:3,y:0,z:1},{x:2,y:0,z:2},{x:2,y:1,z:0},{x:0,y:1,z:1},{x:1,y:1,z:1},{x:2,y:1,z:1},{x:3,y:1,z:1},{x:4,y:1,z:1},{x:1,y:1,z:2},{x:3,y:1,z:2},{x:2,y:2,z:0},{x:1,y:2,z:1},{x:2,y:2,z:1},{x:3,y:2,z:1},{x:2,y:2,z:2},{x:2,y:2,z:3}]}}function Ov(){return{toyId:"lucky_cat",bounds:[5,5,4],coreCell:{x:2,y:1,z:2},cells:[{x:1,y:0,z:1},{x:2,y:0,z:1},{x:3,y:0,z:1},{x:0,y:0,z:2},{x:1,y:0,z:2},{x:2,y:0,z:2},{x:3,y:0,z:2},{x:4,y:0,z:2},{x:1,y:0,z:3},{x:3,y:0,z:3},{x:2,y:1,z:0},{x:1,y:1,z:1},{x:2,y:1,z:1},{x:3,y:1,z:1},{x:0,y:1,z:2},{x:1,y:1,z:2},{x:3,y:1,z:2},{x:4,y:1,z:2},{x:1,y:2,z:1},{x:2,y:2,z:1},{x:3,y:2,z:1},{x:0,y:2,z:2},{x:1,y:2,z:2},{x:2,y:2,z:2},{x:3,y:2,z:2},{x:4,y:2,z:2},{x:2,y:2,z:3},{x:1,y:3,z:1},{x:2,y:3,z:1},{x:3,y:3,z:1},{x:1,y:3,z:2},{x:2,y:3,z:2},{x:3,y:3,z:2},{x:4,y:3,z:2},{x:1,y:4,z:2},{x:3,y:4,z:2}]}}function zv(){const n=[],e=(t,i,s)=>n.push({x:t,y:i,z:s});for(let t=1;t<=3;t+=1)for(let i=1;i<=3;i+=1)e(t,0,i);e(2,1,0);for(let t=0;t<=4;t+=1)e(t,1,1);e(0,1,2),e(1,1,2),e(3,1,2),e(4,1,2),e(1,1,3),e(3,1,3);for(let t=1;t<=3;t+=1)for(let i=1;i<=3;i+=1)e(t,2,i);e(0,2,2),e(4,2,2),e(2,2,0);for(let t=1;t<=3;t+=1)for(let i=1;i<=3;i+=1)e(t,3,i);return e(0,3,2),e(4,3,2),e(2,3,0),e(2,3,4),e(2,4,1),e(1,4,2),e(2,4,2),e(3,4,2),e(2,4,3),e(2,5,2),e(2,6,2),e(3,6,2),{toyId:"boba_tea",bounds:[5,7,5],coreCell:{x:2,y:1,z:2},cells:n}}const Gv={rubber_duck:{core:[0,-.1,0],refScale:1,symmetricX:!0,sdf:(n,e,t)=>{const i=bt(n,e,t,0,-.25,-.05,.72,.56,.86),s=sn(n,e,t,0,.55,.35,.48),r=ve(n,e,t,0,.48,.92,.24,.14,.32),o=bt(n,e,t,0,.22,-.92,.24,.32,.28),a=bt(n,e,t,-.68,-.15,-.05,.22,.3,.46),l=bt(n,e,t,.68,-.15,-.05,.22,.3,.46);return Math.min(i,s,r-.15,o-.1,a,l)}},lucky_cat:{core:[0,-.1,0],refScale:1.05,symmetricX:!1,sdf:(n,e,t)=>{const i=bt(n,e,t,0,-.35,0,.68,.72,.62),s=bt(n,e,t,0,.52,.05,.66,.54,.56),r=_t(n,e,t,-.44,.05,.85,1.38,.26,.06),o=_t(n,e,t,.44,.05,.85,1.38,.26,.06),a=ve(n,e,t,.78,.28,.22,.22,.44,.22),l=ve(n,e,t,0,-.58,-.78,.18,.24,.28);return Math.min(i,s,r-.18,o-.18,a-.16,l-.1)}},space_cat:{core:[0,-.05,0],refScale:1.02,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.38,0,.54,.52,.46),s=sn(n,e,t,0,.48,.02,.64),r=_t(n,e,t,-.44,0,.86,1.38,.24,.07),o=_t(n,e,t,.44,0,.86,1.38,.24,.07),a=ve(n,e,t,0,.46,.62,.36,.22,.18),l=ve(n,e,t,0,-.22,-.64,.4,.44,.24),h=ve(n,e,t,0,-.96,.08,.54,.18,.44);return Math.min(i,s,r-.18,o-.18,a-.12,l-.1,h)}},shiba_bot:{core:[0,-.05,0],refScale:1.05,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.28,0,.56,.52,.52),s=ve(n,e,t,0,-.02,0,.84,.26,.36),r=ve(n,e,t,0,.52,.08,.54,.44,.48),o=ve(n,e,t,0,.38,.72,.28,.2,.28),a=_t(n,e,t,-.38,.04,.86,1.34,.22,.05),l=_t(n,e,t,.38,.04,.86,1.34,.22,.05),h=ve(n,e,t,-.32,-.92,.04,.2,.26,.24),c=ve(n,e,t,.32,-.92,.04,.2,.26,.24),u=ve(n,e,t,0,-.18,-.74,.18,.36,.22);return Math.min(i,s-.1,r,o-.16,a-.18,l-.18,h,c,u-.12)}},cloud_bunny:{core:[0,-.1,0],refScale:1,symmetricX:!0,sdf:(n,e,t)=>{const i=bt(n,e,t,0,-.34,0,.72,.64,.64),s=bt(n,e,t,0,.46,.06,.58,.52,.52),r=bt(n,e,t,-.68,.34,0,.22,.64,.28),o=bt(n,e,t,.68,.34,0,.22,.64,.28),a=sn(n,e,t,0,-.46,-.78,.34);return Math.min(i,s,r-.16,o-.16,a-.15)}},capy_spa:{core:[0,-.1,0],refScale:1.08,symmetricX:!0,sdf:(n,e,t)=>{const i=rn(n,e,t,0,0,-.96,-.48,.92),s=bt(n,e,t,0,-.14,-.12,.72,.56,.8),r=ve(n,e,t,0,.4,.34,.44,.36,.52),o=ve(n,e,t,0,.32,.9,.3,.24,.24),a=sn(n,e,t,0,.96,.26,.26),l=sn(n,e,t,-.44,.72,.08,.18),h=sn(n,e,t,.44,.72,.08,.18);return Math.min(i,s,r,o-.1,a-.22,l-.12,h-.12)}},boba_tea:{core:[0,-.18,0],refScale:.98,symmetricX:!1,sdf:(n,e,t)=>{const i=_t(n,e,t,0,0,-.96,.36,.54,.74),s=rn(n,e,t,0,0,.32,.54,.88),r=bt(n,e,t,0,.5,0,.66,.34,.66),o=rn(n,e,t,.1,0,.56,1.38,.18),a=ve(n,e,t,.26,1.28,0,.22,.14,.16);return Math.min(i,s-.12,r,o-.2,a-.16)}},matcha_cake:{core:[0,-.1,0],refScale:1.04,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.84,0,.92,.16,.78),s=ve(n,e,t,0,-.12,0,.72,.62,.6),r=ve(n,e,t,0,.44,0,.78,.16,.66),o=sn(n,e,t,0,.72,0,.38),a=_t(n,e,t,0,0,.86,1.3,.28,.06);return Math.min(i,s,r-.08,o,a-.22)}},taiyaki:{core:[0,0,0],refScale:1,symmetricX:!1,sdf:(n,e,t)=>{const i=bt(n,e,t,0,0,.1,.42,.66,.84),s=sn(n,e,t,0,.04,.78,.38),r=ve(n,e,t,0,.72,.02,.18,.28,.44),o=ve(n,e,t,0,-.68,-.04,.18,.22,.32),a=ve(n,e,t,0,.36,-.88,.2,.34,.32),l=ve(n,e,t,0,-.34,-.88,.2,.32,.32);return Math.min(i,s,r-.14,o-.1,a-.18,l-.18)}},sushi_roll:{core:[0,-.08,0],refScale:1.04,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.46,0,.82,.38,.56),s=ve(n,e,t,0,.04,0,.64,.36,.48),r=_t(n,e,t,0,0,.24,1.02,.62,.16),o=ve(n,e,t,0,-.58,0,.88,.26,.62),a=ve(n,e,t,0,.96,.06,.34,.18,.22);return Math.min(i,s,r,o-.08,a-.18)}},pudding_cup:{core:[0,-.08,0],refScale:1.02,symmetricX:!0,sdf:(n,e,t)=>{const i=rn(n,e,t,0,0,-.92,-.72,.96),s=_t(n,e,t,0,0,-.74,.52,.78,.58),r=rn(n,e,t,0,0,.34,.62,.64),o=bt(n,e,t,0,.68,0,.36,.22,.36),a=sn(n,e,t,0,.98,0,.26),l=rn(n,e,t,.08,0,1.12,1.4,.1);return Math.min(i,s,r-.08,o,a-.2,l-.15)}},donut_tower:{core:[0,0,0],refScale:1,symmetricX:!0,sdf:(n,e,t)=>{const i=kv(n,e,t,0,0,0,.74,.34),s=ve(n,e,t,0,-1.02,0,.56,.16,.38);return Math.min(i,s)}},handheld_console:{core:[0,-.02,0],refScale:1,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,0,0,.68,.94,.38),s=ve(n,e,t,0,.34,.4,.5,.38,.16),r=ve(n,e,t,-.34,-.44,.44,.2,.2,.16),o=ve(n,e,t,.34,-.38,.44,.18,.18,.16),a=ve(n,e,t,0,.98,0,.56,.14,.28);return Math.min(i,s-.08,r-.12,o-.12,a-.08)}},mini_astronaut:{core:[0,-.08,0],refScale:1.04,symmetricX:!0,sdf:(n,e,t)=>{const i=sn(n,e,t,0,.52,.02,.6),s=ve(n,e,t,-.66,.52,0,.16,.24,.24),r=ve(n,e,t,.66,.52,0,.16,.24,.24),o=ve(n,e,t,0,-.26,0,.5,.48,.42),a=ve(n,e,t,0,-.18,-.58,.42,.48,.28),l=ve(n,e,t,0,-.14,0,.8,.22,.22),h=ve(n,e,t,-.28,-.88,.08,.22,.24,.3),c=ve(n,e,t,.28,-.88,.08,.22,.24,.3);return Math.min(i,s-.12,r-.12,o,a-.12,l-.06,h,c)}},vinyl_bot:{core:[0,.08,0],refScale:1.02,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,.18,0,.78,.6,.56),s=ve(n,e,t,.86,.18,.08,.18,.26,.22),r=ve(n,e,t,-.34,.98,0,.12,.34,.14),o=ve(n,e,t,.34,.98,0,.12,.34,.14),a=sn(n,e,t,-.46,1.24,0,.18),l=sn(n,e,t,.46,1.24,0,.18),h=ve(n,e,t,-.42,-.68,.04,.22,.3,.32),c=ve(n,e,t,.42,-.68,.04,.22,.3,.32);return Math.min(i,s-.12,r-.16,o-.16,a-.14,l-.14,h,c)}},toy_camera:{core:[0,0,-.04],refScale:1.02,symmetricX:!1,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.06,-.08,.88,.66,.46),s=Sh(n,e,t,0,-.02,.24,.88,.44),r=ve(n,e,t,-.56,.72,.02,.26,.2,.26),o=ve(n,e,t,.56,.7,0,.2,.16,.22),a=ve(n,e,t,0,-.78,.36,.68,.14,.26);return Math.min(i,s-.18,r-.14,o-.12,a-.12)}},gacha_capsule:{core:[0,-.1,0],refScale:.96,symmetricX:!0,sdf:(n,e,t)=>{const i=rn(n,e,t,0,0,-.76,.44,.56),s=_t(n,e,t,0,0,.38,1.38,.56,.1),r=ve(n,e,t,-.68,-.66,0,.28,.38,.16),o=ve(n,e,t,.68,-.66,0,.28,.38,.16),a=ve(n,e,t,0,-.66,-.68,.16,.38,.28),l=Sh(n,e,t,0,.08,.42,.72,.28);return Math.min(i,s-.08,r-.18,o-.18,a-.18,l-.1)}},clock_owl:{core:[0,-.05,0],refScale:1.02,symmetricX:!0,sdf:(n,e,t)=>{const i=bt(n,e,t,0,-.08,.04,.68,.78,.62),s=_t(n,e,t,-.46,.08,.56,1.08,.26,.08),r=_t(n,e,t,.46,.08,.56,1.08,.26,.08),o=ve(n,e,t,0,.26,.74,.18,.16,.24),a=bt(n,e,t,-.74,-.18,0,.2,.44,.38),l=bt(n,e,t,.74,-.18,0,.2,.44,.38),h=ve(n,e,t,0,-.06,-.74,.14,.14,.28),c=ve(n,e,t,0,-.06,-1,.36,.36,.14);return Math.min(i,s-.16,r-.16,o-.12,a-.08,l-.08,h-.14,c-.16)}},sakura_lighthouse:{core:[0,0,0],refScale:.96,symmetricX:!1,sdf:(n,e,t)=>{const i=rn(n,e,t,0,0,-1.02,-.66,.96),s=_t(n,e,t,-.1,0,-.68,.56,.56,.4),r=rn(n,e,t,-.1,0,.48,.68,.58),o=rn(n,e,t,-.1,0,.64,.98,.34),a=_t(n,e,t,-.1,0,.96,1.44,.46,.08),l=sn(n,e,t,.68,-.32,.34,.42);return Math.min(i,s,r-.1,o,a-.14,l-.12)}},spirit_fox:{core:[0,-.1,0],refScale:1,symmetricX:!0,sdf:(n,e,t)=>{const i=bt(n,e,t,0,-.36,.08,.52,.62,.56),s=bt(n,e,t,0,.42,.16,.48,.44,.48),r=ve(n,e,t,0,.3,.72,.2,.18,.32),o=_t(n,e,t,-.36,.1,.76,1.42,.22,.05),a=_t(n,e,t,.36,.1,.76,1.42,.22,.05),l=bt(n,e,t,0,-.02,-.78,.38,.74,.42);return Math.min(i,s,r-.14,o-.2,a-.2,l-.14)}},moon_lantern:{core:[0,.02,0],refScale:1,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.86,0,.74,.22,.74),s=bt(n,e,t,0,0,0,.68,.66,.68),r=ve(n,e,t,0,.64,0,.96,.18,.96),o=_t(n,e,t,0,0,.74,1.38,.68,.1),a=sn(n,e,t,0,1.44,0,.16),l=ve(n,e,t,0,-1.16,0,.16,.24,.16);return Math.min(i,s,r-.12,o-.1,a-.14,l-.1)}},coral_whale:{core:[0,-.08,.05],refScale:1,symmetricX:!0,sdf:(n,e,t)=>{const i=bt(n,e,t,0,-.18,.12,.68,.58,.92),s=ve(n,e,t,-.82,-.44,.2,.3,.16,.28),r=ve(n,e,t,.82,-.44,.2,.3,.16,.28),o=ve(n,e,t,0,.18,-.92,.22,.44,.26),a=ve(n,e,t,0,.6,-1.02,.62,.16,.24),l=ve(n,e,t,0,.74,.26,.18,.42,.18),h=ve(n,e,t,0,1.04,.26,.44,.16,.2);return Math.min(i,s-.14,r-.14,o-.14,a-.18,l-.16,h-.14)}},wind_mill:{core:[0,-.08,-.08],refScale:1.02,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.88,-.12,.84,.22,.76),s=_t(n,e,t,0,-.14,-.76,.68,.62,.44),r=_t(n,e,t,0,-.14,.64,1.18,.56,.12),o=ve(n,e,t,0,.26,.54,.16,.96,.14),a=ve(n,e,t,0,.26,.54,.96,.16,.14),l=ve(n,e,t,0,.26,.4,.24,.24,.3);return Math.min(i,s,r-.1,o-.2,a-.2,l-.16)}},glass_castle:{core:[0,-.12,0],refScale:1.04,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.44,0,.82,.56,.7),s=_t(n,e,t,0,0,.1,1.54,.44,.08),r=rn(n,e,t,-.68,.54,-.96,.54,.24),o=rn(n,e,t,.68,.54,-.96,.54,.24),a=rn(n,e,t,-.68,-.54,-.96,.7,.24),l=rn(n,e,t,.68,-.54,-.96,.7,.24),h=_t(n,e,t,-.68,.54,.52,.96,.28,.06),c=_t(n,e,t,.68,.54,.52,.96,.28,.06),u=_t(n,e,t,-.68,-.54,.68,1.12,.28,.06),d=_t(n,e,t,.68,-.54,.68,1.12,.28,.06);return Uv(Math.min(i,s-.14),Math.min(r,o,a,l,h-.12,c-.12,u-.12,d-.12))}}};function Hv(n,e){const t=Math.max(6,Math.floor(e));if(n==="rubber_duck"&&t===18)return Nv();if(n==="lucky_cat"&&t===36)return Ov();if(n==="boba_tea"&&t===54)return zv();const i=Gv[n],s=Math.cbrt(t/24)*1.15*i.refScale,r=Math.max(3,Math.ceil(s*2)+1),o=-r,a=r,l={x:Math.round(i.core[0]*s),y:Math.round(i.core[1]*s),z:Math.round(i.core[2]*s)},h=Tt(l.x,l.y,l.z),c=(w,M,x)=>{const R=w/s,L=M/s,U=x/s;let H=i.sdf(R,L,U);i.symmetricX?H+=Math.abs(w)*1e-4+Math.abs(M)*1e-5+Math.abs(x)*1e-6:H+=w*1e-5+M*1e-6+x*1e-7;const X=R-i.core[0],W=L-i.core[1],q=U-i.core[2],V=Math.sqrt(X*X+W*W+q*q);return H+V*.04},u=new Map,d=new Set,f=[],y=w=>{for(let M=0;M<tn.length;M+=1){const x=Gn[tn[M]],R=w.x+x[0],L=w.y+x[1],U=w.z+x[2];if(R<o||R>a||L<o||L>a||U<o||U>a)continue;const H=Tt(R,L,U);H===h||u.has(H)||d.has(H)||(d.add(H),f.push({x:R,y:L,z:U,key:H,score:c(R,L,U)}))}};if(n==="donut_tower"){const M={x:Math.max(1,Math.round(.74*s)),y:l.y,z:l.z},x=Tt(M.x,M.y,M.z);x!==h&&(d.add(x),f.push({x:M.x,y:M.y,z:M.z,key:x,score:c(M.x,M.y,M.z)}))}else{let w=null;for(let M=0;M<tn.length;M+=1){const x=Gn[tn[M]],R=l.x+x[0],L=l.y+x[1],U=l.z+x[2];if(R<o||R>a||L<o||L>a||U<o||U>a)continue;const H=Tt(R,L,U);if(H===h)continue;const X={x:R,y:L,z:U,key:H,score:c(R,L,U)};(w===null||X.score<w.score)&&(w=X)}w!==null&&(d.add(w.key),f.push(w))}if(f.length===0){const w={x:l.x+1,y:l.y,z:l.z},M=Tt(w.x,w.y,w.z);d.add(M),f.push({x:w.x,y:w.y,z:w.z,key:M,score:0})}for(;u.size<t&&f.length>0;){let w=0,M=f[0].score;for(let L=1;L<f.length;L+=1)f[L].score<M&&(M=f[L].score,w=L);const x=f[w];if(f[w]=f[f.length-1],f.pop(),u.has(x.key)||x.key===h)continue;const R={x:x.x,y:x.y,z:x.z};u.set(x.key,R),y(R)}let g=l.x,m=l.y,p=l.z,S=l.x,v=l.y,_=l.z;for(const w of u.values())w.x<g&&(g=w.x),w.y<m&&(m=w.y),w.z<p&&(p=w.z),w.x>S&&(S=w.x),w.y>v&&(v=w.y),w.z>_&&(_=w.z);const C=[];for(const w of u.values())C.push({x:w.x-g,y:w.y-m,z:w.z-p});const E={x:l.x-g,y:l.y-m,z:l.z-p},A=[S-g+1,v-m+1,_-p+1];return{toyId:n,bounds:A,coreCell:E,cells:C}}const Vv={1:"rubber_duck",2:"lucky_cat",3:"boba_tea",5:"space_cat",10:"shiba_bot",15:"cloud_bunny",20:"capy_spa",25:"matcha_cake",30:"taiyaki",35:"sushi_roll",40:"pudding_cup",45:"donut_tower",50:"handheld_console",55:"mini_astronaut",60:"vinyl_bot"},Wv=At.filter(n=>n.unlockSource==="campaign").map(n=>n.id),xh=At.filter(n=>n.unlockSource==="daily").map(n=>n.id);function Xv(n){return Math.max(6,Math.round(n/3)*3)}function qv(n){const e=Vv[n];if(e)return e;const t=At.filter(s=>s.unlockSource==="campaign"&&s.unlockTarget<=n).map(s=>s.id),i=t.length>0?t:Wv;return i[(n*3+1)%i.length]}function Yv(n,e,t){const i=e.shuffle(Mo.filter(r=>r!=="cream")),s=i.slice(0,Math.min(n,i.length));return(n>=6||s.length<n)&&s.push("cream"),s.slice(0,n)}function $v(n){const e=Math.max(1,Math.min(Ts,Math.floor(n))),t=e*2654435761^1367130551,i=Po(t);if(e===1)return{levelNumber:1,mode:"campaign",seed:t,toyId:"rubber_duck",targetUnits:18,colorCount:3,palette:["butter","tangerine","sky"],desiredIce:0,desiredTwins:0,desiredMystery:0,desiredTurners:0,difficultyTag:"easy",maxSolverDock:1,interleaveProb:.12,depthBias:.05,clusterBias:.55};if(e===2)return{levelNumber:2,mode:"campaign",seed:t,toyId:"lucky_cat",targetUnits:36,colorCount:4,palette:["tangerine","butter","mint","sky"],desiredIce:0,desiredTwins:0,desiredMystery:0,desiredTurners:0,difficultyTag:"easy",maxSolverDock:2,interleaveProb:.3,depthBias:.18,clusterBias:.55};if(e===3)return{levelNumber:3,mode:"campaign",seed:t,toyId:"boba_tea",targetUnits:54,colorCount:5,palette:["taro","tangerine","mint","butter","sky"],desiredIce:0,desiredTwins:0,desiredMystery:0,desiredTurners:0,difficultyTag:"medium",maxSolverDock:3,interleaveProb:.45,depthBias:.3,clusterBias:.42};const s=e%5,r=Math.floor((e-1)/5),o=Math.min(93,36+r*5);let a=0,l="medium",h=3,c=.42,u=.32;s===4?(a=-9,l="easy",h=1,c=.14,u=.14):s===1?(a=-3,l=e<=11?"easy":"medium",h=3,c=.36,u=.26):s===2?(a=3,l="medium",h=3,c=.48,u=.38):s===3?(a=9,l=e>=18?"hard":"medium",h=e>=18?4:3,c=e>=18?.62:.5,u=.48):(a=6,l=e>=25?"hard":"medium",h=e>=25?4:3,c=e>=25?.58:.44,u=.42);let d=Xv(Math.max(27,Math.min(99,o+a)));e===60&&(d=99,l="hard",h=4,c=.65,u=.55);const f=e===ci.ice,y=e===ci.twin,g=e===ci.mystery,m=e===ci.turner;(f||y||g||m)&&(l="medium",h=3,c=.38,u=.28);const p=e<=7?4:e<=16?5:6,S=e<ci.ice?0:f?3:Math.min(Math.floor(d*.14),3+Math.floor(r*.8)),v=e<ci.twin?0:y?3:Math.min(Math.floor(d*.12),3+Math.floor((r-2)*.7)),_=e<ci.mystery?0:g?3:Math.min(Math.floor(d*.12),3+Math.floor((r-4)*.7)),C=e<ci.turner?0:m?3:Math.min(Math.floor(d*.1),2+Math.floor((r-6)*.6));return{levelNumber:e,mode:"campaign",seed:t,toyId:qv(e),targetUnits:d,colorCount:p,palette:Yv(p,i),desiredIce:Math.max(0,S),desiredTwins:Math.max(0,v),desiredMystery:Math.max(0,_),desiredTurners:Math.max(0,C),difficultyTag:l,maxSolverDock:h,interleaveProb:c,depthBias:u,clusterBias:l==="easy"?.55:l==="medium"?.42:.28}}function Zv(n){const e=Yu(n),t=Po(e),i=xh[e%xh.length],s=Math.floor((mv-gh)/3),r=gh+t.int(0,s)*3,o=Math.min(12,Math.max(6,Math.floor(r*.09))),a=Math.min(14,Math.max(6,Math.floor(r*.1))),l=t.int(3,6),h=t.int(2,4);return{levelNumber:0,mode:"daily",seed:e,toyId:i,targetUnits:r,colorCount:6,palette:Mo.slice(),desiredIce:o,desiredTwins:l,desiredMystery:a,desiredTurners:h,difficultyTag:"daily_hell",maxSolverDock:4,interleaveProb:.86,depthBias:.72,clusterBias:.28}}function bh(n,e,t,i){const s=[];for(let r=0;r<tn.length;r+=1){const o=tn[r];Wi(n,o,e,t,i)===null&&s.push(o)}return s}function wh(n,e){let t=0;for(let i=0;i<tn.length;i+=1){const s=Gn[tn[i]];e.has(Tt(n.x+s[0],n.y+s[1],n.z+s[2]))||(t+=1)}return t}function Kv(n,e){for(let t=0;t<n.cells.length;t+=1){const i=n.cells[t];for(let s=0;s<e.cells.length;s+=1){const r=e.cells[s];if(Math.abs(i.x-r.x)+Math.abs(i.y-r.y)+Math.abs(i.z-r.z)===1)return!0}}return!1}function Jv(n,e){const t=Gn[e.escapeDir];for(let i=0;i<e.cells.length;i+=1){const s=e.cells[i];if(n.x===s.x-t[0]&&n.y===s.y-t[1]&&n.z===s.z-t[2])return!0}return!1}function jv(n,e){for(let t=0;t<e.cells.length;t+=1){const i=e.cells[t];if(Math.abs(n.x-i.x)+Math.abs(n.y-i.y)+Math.abs(n.z-i.z)===1)return!0}return!1}function Qv(n,e,t,i,s,r){const o=new Map,a=new Map,l=new Map;for(let m=0;m<n.length;m+=1){const p=n[m],S=Tt(p.x,p.y,p.z),v=`cell_${S}`;o.set(S,p),a.set(S,v),l.set(S,v)}const h=new Map,c=new Map;for(const[m,p]of o.entries()){const S=`cell_${m}`;h.set(m,bh(p,l,e,S).length>0),c.set(m,wh(p,l))}const u=[];let d=0;const f=(e[0]-1)*.5,y=(e[1]-1)*.5,g=(e[2]-1)*.5;for(;o.size>0;){const m=u.length>0?u[u.length-1]:null,p=[];for(const[w,M]of o.entries()){const x=`cell_${w}`,R=bh(M,a,e,x);if(R.length===0)continue;const L=(M.x-f)*(M.x-f)+(M.y-y)*(M.y-y)+(M.z-g)*(M.z-g),H=wh(M,a)*1.4+L*.3,X=u.length<3&&(h.get(w)??!1)?20:0;let W=0,q;m&&R.includes(m.escapeDir)&&(Jv(M,m)?(W=3.8*s,q=m.escapeDir):jv(M,m)&&(W=2.6*s,q=m.escapeDir));const V=X+W+H*(1-i)-H*i*.5+r.range(0,2.2);p.push({key:w,cell:M,dirs:R,weight:V,preferDir:q})}if(p.length===0){const w=o.entries().next().value,[M,x]=w;o.delete(M),a.delete(M),u.push({cells:[x],escapeDir:"py",isTwin:!1,peelStep:u.length,initialClear:!0,initialExposedFaces:c.get(M)??1});continue}let S=!1;if(d<t&&o.size>=2&&(o.size<=(t-d)*4||r.chance(.45))){const M=r.shuffle(p);for(let x=0;x<M.length&&!S;x+=1){const R=M[x],L=r.shuffle(tn);for(let U=0;U<L.length&&!S;U+=1){const H=Gn[L[U]],X=Tt(R.cell.x+H[0],R.cell.y+H[1],R.cell.z+H[2]),W=o.get(X);if(!W)continue;const q=R.key,V=a.get(q),se=a.get(X);a.set(q,"__twin__"),a.set(X,"__twin__");const ne=[];for(let de=0;de<tn.length;de+=1){const Ee=tn[de];if(Wi(R.cell,Ee,a,e,"__twin__")!==null)continue;Wi(W,Ee,a,e,"__twin__")===null&&ne.push(Ee)}if(ne.length>0){const de=ne.filter(Ae=>Ae!==L[U]&&!(L[U]==="px"&&Ae==="nx"||L[U]==="nx"&&Ae==="px"||L[U]==="py"&&Ae==="ny"||L[U]==="ny"&&Ae==="py"||L[U]==="pz"&&Ae==="nz"||L[U]==="nz"&&Ae==="pz")),Ee=r.pick(de.length>0?de:ne);o.delete(q),o.delete(X),a.delete(q),a.delete(X);const Ye=l.get(q),$=l.get(X);l.set(q,"__t_init__"),l.set(X,"__t_init__");const te=Wi(R.cell,Ee,l,e,"__t_init__")===null&&Wi(W,Ee,l,e,"__t_init__")===null;l.set(q,Ye),l.set(X,$);const Ce=c.get(q)??0,ue=c.get(X)??0;u.push({cells:[R.cell,W],escapeDir:Ee,isTwin:!0,peelStep:u.length,initialClear:te,initialExposedFaces:Math.max(Ce,ue)}),d+=1,S=!0}else a.set(q,V),a.set(X,se)}}}if(S)continue;let v=0,_=p[0].weight;for(let w=1;w<p.length;w+=1)p[w].weight>_&&(_=p[w].weight,v=w);const C=p[v];o.delete(C.key),a.delete(C.key);const E=C.preferDir&&r.chance(.45+s*.7)?C.preferDir:r.pick(C.dirs),A=Wi(C.cell,E,l,e,l.get(C.key))===null;u.push({cells:[C.cell],escapeDir:E,isTwin:!1,peelStep:u.length,initialClear:A||(h.get(C.key)??!1),initialExposedFaces:c.get(C.key)??1})}return u}function e_(n,e,t,i,s,r){const o=n.length,a=o/dn,l=e.length,h=new Map,c=Math.floor(a/l),u=a%l,d=e.slice();for(let w=0;w<d.length;w+=1)h.set(d[w],c+(w<u?1:0));const f=new Map;for(const[w,M]of h.entries())M>0&&f.set(w,M);const y=[],g=[],m=[],p=()=>{const w=[];for(const[M,x]of f.entries())x>0&&w.push(M);return w},S=()=>{const w=p();if(w.length===0)return!1;const M=new Set(g.map(U=>U.color)),x=w.filter(U=>!M.has(U)),R=x.length>0?x:w;let L;if(i<.5){const U=R.filter(H=>m.includes(H));L=U.length>0&&r.chance(.55)?r.pick(U):r.pick(R)}else L=r.pick(R);return f.set(L,(f.get(L)??1)-1),y.push(L),g.push({color:L,filled:0}),!0},v=()=>{let w=!0;for(;w;){w=!1;for(let M=g.length-1;M>=0;M-=1)g[M].filled>=dn&&(g.splice(M,1),S(),w=!0);for(let M=0;M<m.length;M+=1){const x=m[M],R=g.findIndex(L=>L.color===x&&L.filled<dn);if(R!==-1){m.splice(M,1),g[R].filled+=1,w=!0;break}}}},_=w=>{let x=(f.get(w)??0)*dn;for(let R=0;R<g.length;R+=1)g[R].color===w&&(x+=dn-g[R].filled);for(let R=0;R<m.length;R+=1)m[R]===w&&(x-=1);return x};S(),S();const C=new Array(o),E=y[0];let A=0;for(let w=0;w<o;w+=1){if(n[w].initialClear&&w<6&&A<2&&_(E)>0){const q=E;C[w]=q,A+=1;const V=g.findIndex(se=>se.color===q&&se.filled<dn);V!==-1?g[V].filled+=1:m.push(q),v();continue}const M=[];for(let q=0;q<g.length;q+=1){const V=g[q].color;_(V)>0&&M.push(V)}const x=[];for(let q=0;q<d.length;q+=1){const V=d[q];!g.some(se=>se.color===V)&&_(V)>0&&x.push(V)}let R;const L=w>0&&n[w].escapeDir===n[w-1].escapeDir&&Kv(n[w],n[w-1]),U=w>0?C[w-1]:void 0,H=s>=.5?.78:s>=.35?.62:.45,X=m.length<Math.min(4,t)&&x.length>0;L&&U!==void 0&&M.includes(U)&&r.chance(H)?R=U:X&&(M.length===0||r.chance(i))?R=r.pick(x):M.length>0?R=r.pick(M):x.length>0?R=r.pick(x):R=d.find(q=>_(q)>0)??d[0],C[w]=R;const W=g.findIndex(q=>q.color===R&&q.filled<dn);W!==-1?g[W].filled+=1:m.push(R),v()}return{colors:C,boxQueue:y}}function t_(n,e,t){if(e.length===0)return;const i=e[0],s=new Map;for(let h=0;h<n.length;h+=1){const c=n[h];for(let u=0;u<c.cells.length;u+=1)s.set(Tt(c.cells[u].x,c.cells[u].y,c.cells[u].z),c.id)}const r=n.filter(h=>h.color===i&&h.kind!=="ice"&&fn(h,s,t)===null);if(r.length>=2)return;const o=n.filter(h=>h.color!==i&&h.kind!=="ice"&&fn(h,s,t)===null),a=n.filter(h=>h.color===i&&(h.kind==="ice"||fn(h,s,t)!==null));let l=2-r.length;for(let h=0;h<Math.min(o.length,a.length)&&l>0;h+=1){const c=o[h],u=a[h],d=c.color;c.color=u.color,u.color=d,l-=1}}function Ju(n){const e=Po(n.seed),t=n.targetUnits+n.desiredTwins,i=Hv(n.toyId,t);let s=Qv(i.cells,i.bounds,n.desiredTwins,n.depthBias,n.clusterBias,e);const r=s.length%dn;if(r!==0){let C=r;for(s=s.filter(E=>C>0&&!E.isTwin?(C-=1,!1):!0);s.length%dn!==0&&s.length>0;)s.shift()}const o=s.map((C,E)=>({id:`b_${E}`,kind:C.isTwin?"twin":"normal",color:n.palette[0],direction:C.escapeDir,cells:C.cells,iceRemaining:0,revealed:!0,removed:!1})),a=new Map,l=new Map;for(let C=0;C<o.length;C+=1){const E=o[C];l.set(E.id,C);for(let A=0;A<E.cells.length;A+=1)a.set(Tt(E.cells[A].x,E.cells[A].y,E.cells[A].z),E.id)}const h=o.map((C,E)=>{const A=xl(C,a);let w=0;for(let M=0;M<A.length;M+=1){const x=l.get(A[M]);x!==void 0&&x<E&&(w+=1)}return w}),{colors:c,boxQueue:u}=e_(s,n.palette,n.maxSolverDock,n.interleaveProb,n.clusterBias,e),d=new Set,f=[];if(n.desiredIce>0)for(let C=0;C<s.length;C+=1)!s[C].isTwin&&h[C]>=vh&&f.push(C);const y=new Set(e.shuffle(f).slice(0,n.desiredIce));for(const C of y)d.add(C);const g=[];if(n.desiredTurners>0)for(let C=0;C<s.length;C+=1)!s[C].isTwin&&!d.has(C)&&h[C]>=1&&g.push(C);const m=new Set(e.shuffle(g).slice(0,n.desiredTurners));for(const C of m)d.add(C);const p=[];if(n.desiredMystery>0){for(let C=0;C<s.length;C+=1){if(s[C].isTwin||d.has(C))continue;const E=o[C];fn(E,a,i.bounds)!==null&&s[C].initialExposedFaces<=1&&p.push(C)}if(p.length<n.desiredMystery)for(let C=0;C<s.length;C+=1){if(s[C].isTwin||d.has(C)||p.includes(C))continue;fn(o[C],a,i.bounds)!==null&&p.push(C)}if(p.length<n.desiredMystery)for(let C=Math.floor(s.length*.35);C<s.length;C+=1)s[C].isTwin||d.has(C)||p.includes(C)||p.push(C)}const S=new Set(e.shuffle(p).slice(0,n.desiredMystery)),v=s.map((C,E)=>{let A=C.isTwin?"twin":"normal",w=0,M=!0,x=C.escapeDir,R;if(y.has(E))A="ice",w=vh;else if(m.has(E)){A="turner",R=Ku(C.escapeDir);const U=(4-h[E]%4)%4;for(let H=0;H<U;H+=1)x=Zu(x,R)}else S.has(E)&&(A="mystery",M=!1);return{id:`b_${E}`,kind:A,color:c[E],direction:x,cells:C.cells,iceRemaining:w,revealed:M,...R?{turnAxis:R}:{},removed:!1}});return t_(v,u,i.bounds),{id:n.mode==="daily"?`daily_${n.seed.toString(16)}`:`main_${n.levelNumber}`,levelNumber:n.levelNumber,mode:n.mode,seed:n.seed,toyId:n.toyId,bounds:i.bounds,coreCell:i.coreCell,blocks:v,boxQueue:u,difficultyTag:n.difficultyTag}}function Th(n){const e=$v(n);return Ju(e)}function n_(n){const e=Zv(n);return Ju(e)}const i_=2,Eh=2;function xs(n){return{id:n.id,kind:n.kind,color:n.color,direction:n.direction,cells:n.cells.map(e=>({x:e.x,y:e.y,z:e.z})),iceRemaining:n.iceRemaining,revealed:n.revealed,...n.turnAxis?{turnAxis:n.turnAxis}:{},removed:n.removed}}function ju(){return{tangerine:0,mint:0,butter:0,sky:0,cream:0,taro:0}}function Ma(n){const e=ju();for(let t=0;t<Mo.length;t+=1){const i=Mo[t];e[i]=n[i]??0}return e}class Ch{constructor(e){this.blueprint=e,this.blocks=e.blocks.map(xs),this.boxQueue=e.boxQueue.slice(),this.activeBoxes=[],this.dock=[],this.trayReserve=[],this.activeBoxSlots=dv,this.dockSlots=fv,this.pendingHammerDeduct=ju(),this.undoStack=[],this.revealedMysteryIds=new Set,this.nextBoxSerial=1,this.status="playing",this.removedUnits=this.blocks.filter(t=>t.removed).length,this.combo=0,this.comboTimerSec=0,this.elapsedSec=0,this.xrayRemainingSec=0,this.hammerMode=!1,this.revivesUsed=0,this.extraSlotUsed=!1,this.extraBoxUsed=!1;for(let t=0;t<this.blocks.length;t+=1){const i=this.blocks[t];i.kind==="mystery"&&i.revealed&&this.revealedMysteryIds.add(i.id)}this.fillActiveBoxes()}tick(e){!(e>0)||!Number.isFinite(e)||this.status==="playing"&&(this.elapsedSec+=e,this.xrayRemainingSec>0&&(this.xrayRemainingSec=Math.max(0,this.xrayRemainingSec-e)),this.comboTimerSec>0&&(this.comboTimerSec=Math.max(0,this.comboTimerSec-e),this.comboTimerSec===0&&(this.combo=0)))}setHammerMode(e){this.hammerMode=this.status==="playing"?e:!1}tapBlock(e){if(this.status!=="playing")return[];if(this.hammerMode)return this.useHammer(e);const t=this.blocks.find(a=>a.id===e);if(!t||t.removed)return[];if(t.kind==="ice"&&t.iceRemaining>0)return[{type:"blocked",blockId:t.id,blockerId:t.id}];const i=hi(this.blocks),s=fn(t,i,this.blueprint.bounds);if(s!==null)return[{type:"blocked",blockId:t.id,blockerId:s}];this.pushSnapshot();const r=[],o=this.activeBoxes.findIndex(a=>a.color===t.color&&a.filled<a.capacity);if(o!==-1){const a=this.activeBoxes[o],l=a.capacity-a.filled,h=this.computeChainForBlock(t,l,i),c=h.length,u=new Map(i);for(let d=0;d<h.length;d+=1){const f=h[d];f.removed=!0,this.removedUnits+=1,f.kind==="mystery"&&!f.revealed&&(f.revealed=!0,this.revealedMysteryIds.add(f.id)),a.filled+=1,this.combo+=1,this.comboTimerSec=i_,r.push({type:"launch_to_box",blockId:f.id,color:f.color,boxIndex:o,combo:this.combo,chainIndex:d,chainSize:c}),this.applyAdjacentRemovalEffects(f,u,r);for(let y=0;y<f.cells.length;y+=1)u.delete(Tt(f.cells[y].x,f.cells[y].y,f.cells[y].z))}}else t.removed=!0,this.removedUnits+=1,t.kind==="mystery"&&!t.revealed&&(t.revealed=!0,this.revealedMysteryIds.add(t.id)),this.dock.push(t.color),this.combo=0,this.comboTimerSec=0,r.push({type:"launch_to_dock",blockId:t.id,color:t.color,dockIndex:this.dock.length-1}),this.applyAdjacentRemovalEffects(t,i,r);return this.updateRevealedMysteries(r),this.cascadeBoxesAndDock(r),this.evaluateEndState(r),r}useHammer(e){if(this.hammerMode=!1,this.status!=="playing")return[];const t=this.blocks.find(o=>o.id===e);if(!t||t.removed)return[];this.pushSnapshot();const i=[],s=hi(this.blocks);t.removed=!0,this.removedUnits+=1,t.kind==="mystery"&&!t.revealed&&(t.revealed=!0,this.revealedMysteryIds.add(t.id)),i.push({type:"hammer_break",blockId:t.id,color:t.color});const r=this.activeBoxes.findIndex(o=>o.color===t.color&&o.filled<o.capacity);if(r!==-1)this.activeBoxes[r].filled+=1,this.activeBoxes[r].hammerDeduct+=1;else if(this.pendingHammerDeduct[t.color]+=1,this.pendingHammerDeduct[t.color]>=dn){const o=this.boxQueue.indexOf(t.color);o!==-1&&(this.boxQueue.splice(o,1),this.pendingHammerDeduct[t.color]-=dn)}return this.applyAdjacentRemovalEffects(t,s,i),this.updateRevealedMysteries(i),this.cascadeBoxesAndDock(i),this.evaluateEndState(i),i}useMagnet(){if(this.status!=="playing")return[];if(this.activeBoxes.length===0)return[];const e=this.activeBoxes[0],t=e.color,i=e.filled,s=e.capacity-i;if(s<=0)return[];this.pushSnapshot();const r=[],o=[];let a=s;for(;a>0;){const u=this.dock.indexOf(t);if(u===-1)break;this.dock.splice(u,1),e.filled+=1,a-=1}for(;a>0;){const u=this.trayReserve.indexOf(t);if(u===-1)break;this.trayReserve.splice(u,1),e.filled+=1,a-=1}const l=hi(this.blocks),h=this.blocks.filter(u=>!u.removed&&u.color===t).sort((u,d)=>{const f=u.kind==="ice"&&u.iceRemaining>0||fn(u,l,this.blueprint.bounds)!==null?1:0;return(d.kind==="ice"&&d.iceRemaining>0||fn(d,l,this.blueprint.bounds)!==null?1:0)-f}),c=[];for(let u=0;u<h.length&&a>0;u+=1){const d=h[u];d.removed=!0,this.removedUnits+=1,d.kind==="mystery"&&!d.revealed&&(d.revealed=!0,this.revealedMysteryIds.add(d.id)),e.filled+=1,a-=1,o.push(d.id),c.push(d)}if(e.filled===i)return this.undoStack.pop(),[];r.push({type:"magnet_pull",blockIds:o,boxIndex:0,color:t});for(let u=0;u<c.length;u+=1){const d=c[u];this.applyAdjacentRemovalEffects(d,l,r)}return this.updateRevealedMysteries(r),this.cascadeBoxesAndDock(r),this.evaluateEndState(r),r}useXray(e=Ml){if(this.status!=="playing")return[];const t=Math.max(1,e);return this.xrayRemainingSec=Math.max(this.xrayRemainingSec,t),[{type:"xray_start",durationSec:t}]}useReviveClear3(){if(this.status!=="dock_full")return[];if(this.revivesUsed>=Eh||this.dock.length===0)return[];const e=Math.min(gv,this.dock.length),t=this.dock.splice(0,e);for(let s=0;s<t.length;s+=1)this.trayReserve.push(t[s]);this.revivesUsed+=1,this.status="playing";const i=[{type:"revive_clear3",movedCount:e}];return this.cascadeBoxesAndDock(i),this.evaluateEndState(i),i}useExtraSlot(){return this.extraSlotUsed||this.dockSlots>=Nn?[]:(this.extraSlotUsed=!0,this.dockSlots=Nn,this.status==="dock_full"&&this.dock.length<this.dockSlots&&(this.status="playing"),[{type:"extra_slot",dockSlots:this.dockSlots}])}useExtraBox(){if(this.extraBoxUsed||this.activeBoxSlots>=Xi)return[];this.extraBoxUsed=!0,this.activeBoxSlots=Xi;const e=[{type:"extra_box",activeBoxSlots:this.activeBoxSlots}];return this.fillActiveBoxes(),this.cascadeBoxesAndDock(e),this.status==="dock_full"&&this.dock.length<this.dockSlots&&(this.status="playing"),this.evaluateEndState(e),e}undo(){if(this.undoStack.length===0)return!1;const e=this.undoStack.pop();return this.blocks=e.blocks.map(t=>{const i=xs(t);return i.kind==="mystery"&&this.revealedMysteryIds.has(i.id)&&(i.revealed=!0),i}),this.activeBoxes=e.activeBoxes.map(t=>({id:t.id,color:t.color,filled:t.filled,capacity:t.capacity,hammerDeduct:e.hammerDeductByBoxId[t.id]??0})),this.boxQueue=e.boxQueue.slice(),this.dock=e.dock.slice(),this.trayReserve=e.trayReserve.slice(),this.activeBoxSlots=Math.max(this.activeBoxSlots,e.activeBoxSlots),this.dockSlots=Math.max(this.dockSlots,e.dockSlots),this.pendingHammerDeduct=Ma(e.pendingHammerDeduct),this.removedUnits=e.removedUnits,this.status=e.status,this.combo=e.combo,this.comboTimerSec=0,this.hammerMode=!1,this.revivesUsed=e.revivesUsed,this.extraSlotUsed=this.extraSlotUsed||e.extraSlotUsed,this.extraBoxUsed=this.extraBoxUsed||e.extraBoxUsed,this.activeBoxes.length<this.activeBoxSlots&&this.boxQueue.length>0&&this.fillActiveBoxes(),!0}getHintBlockId(){if(this.status!=="playing")return null;const e=hi(this.blocks),t=this.blocks.filter(r=>!r.removed&&!(r.kind==="ice"&&r.iceRemaining>0)&&fn(r,e,this.blueprint.bounds)===null);if(t.length===0)return null;const i=r=>{let o=-1/0;for(let a=0;a<r.cells.length;a+=1){const l=r.cells[a].z+r.cells[a].y*.45;l>o&&(o=l)}return o},s=this.getChainableGroups();if(s.length>0){const r=this.activeBoxes[0]?.color,o=new Map;for(let u=0;u<this.blocks.length;u+=1)o.set(this.blocks[u].id,this.blocks[u]);let a=s[0][0],l=-1,h=-1,c=-1/0;for(let u=0;u<s.length;u+=1){const d=s[u],f=o.get(d[0]);if(!f)continue;const y=d.length,g=f.color===r?1:0,m=i(f);(y>l||y===l&&g>h||y===l&&g===h&&m>c)&&(a=f.id,l=y,h=g,c=m)}return a}for(let r=0;r<this.activeBoxes.length;r+=1){const o=this.activeBoxes[r],a=t.filter(l=>l.color===o.color);if(a.length>0)return a.sort((l,h)=>i(h)-i(l)),a[0].id}return t.sort((r,o)=>i(o)-i(r)),t[0].id}isBlockExposed(e){const t=this.blocks.find(s=>s.id===e);if(!t||t.removed)return!1;const i=hi(this.blocks);return Mh(t,i,this.blueprint.bounds)}isBlockClear(e){const t=this.blocks.find(s=>s.id===e);if(!t||t.removed||t.kind==="ice"&&t.iceRemaining>0)return!1;const i=hi(this.blocks);return fn(t,i,this.blueprint.bounds)===null}getBlock(e){const t=this.blocks.find(i=>i.id===e);return t?xs(t):void 0}getActiveBlocks(){return this.blocks.filter(e=>!e.removed).map(xs)}getChainableGroups(){if(this.status!=="playing")return[];const e=hi(this.blocks),t=[],i=new Set,s=this.blocks.filter(r=>!r.removed).sort((r,o)=>r.id<o.id?-1:r.id>o.id?1:0);for(let r=0;r<s.length;r+=1){const o=s[r];if(i.has(o.id)||o.kind==="ice"&&o.iceRemaining>0||o.kind==="mystery"&&!o.revealed)continue;const a=this.activeBoxes.find(c=>c.color===o.color&&c.filled<c.capacity);if(!a)continue;const l=a.capacity-a.filled;if(l<2||fn(o,e,this.blueprint.bounds)!==null)continue;const h=this.computeChainForBlock(o,l,e);if(h.length>=2){const c=h.map(u=>u.id);for(const u of c)i.add(u);t.push(c)}}return t}getViewState(){const e=this.blocks.length,t=Math.max(0,e-this.removedUnits),i=e===0?100:Math.min(100,Math.round(this.removedUnits/e*100));return{levelId:this.blueprint.id,levelNumber:this.blueprint.levelNumber,mode:this.blueprint.mode,toyId:this.blueprint.toyId,bounds:this.blueprint.bounds,coreCell:{...this.blueprint.coreCell},difficultyTag:this.blueprint.difficultyTag,status:this.status,blocks:this.blocks.map(xs),activeBoxes:this.activeBoxes.map(s=>({id:s.id,color:s.color,filled:s.filled,capacity:s.capacity,hammerDeduct:s.hammerDeduct})),activeBoxSlots:this.activeBoxSlots,dockSlots:this.dockSlots,boxQueue:this.boxQueue.slice(),remainingBoxCount:this.boxQueue.length,dock:this.dock.slice(),trayReserve:this.trayReserve.slice(),pendingHammerDeduct:Ma(this.pendingHammerDeduct),revealedMysteryIds:Array.from(this.revealedMysteryIds),undoDepth:this.undoStack.length,canUndo:this.undoStack.length>0,revivesUsed:this.revivesUsed,canRevive:this.status==="dock_full"&&this.revivesUsed<Eh&&this.dock.length>0,extraSlotUsed:this.extraSlotUsed,extraBoxUsed:this.extraBoxUsed,hammerMode:this.hammerMode,xrayRemainingSec:this.xrayRemainingSec,xrayActive:this.xrayRemainingSec>0,combo:this.combo,elapsedSec:this.elapsedSec,totalUnits:e,removedUnits:this.removedUnits,remainingUnits:t,progressPct:i,chainableGroups:this.getChainableGroups()}}computeChainForBlock(e,t,i){if(t<=1)return[e];const s=new Map;for(let c=0;c<this.blocks.length;c+=1)s.set(this.blocks[c].id,this.blocks[c]);const r=new Map(i),o=c=>{for(let u=0;u<c.cells.length;u+=1)r.delete(Tt(c.cells[u].x,c.cells[u].y,c.cells[u].z))},a=[e],l=new Set([e.id]);o(e);const h=Gn[e.direction];for(;a.length<t;){const c=new Set,u=new Set;for(let g=0;g<a.length;g+=1){const m=a[g];for(let S=0;S<m.cells.length;S+=1){const v=m.cells[S],_=r.get(Tt(v.x-h[0],v.y-h[1],v.z-h[2]));_&&!l.has(_)&&c.add(_)}const p=xl(m,r);for(let S=0;S<p.length;S+=1){const v=p[S];!l.has(v)&&!c.has(v)&&u.add(v)}}const d=g=>!g||g.removed||l.has(g.id)||g.kind==="ice"&&g.iceRemaining>0||g.kind==="mystery"&&!g.revealed||g.kind==="turner"||g.color!==e.color||g.direction!==e.direction?!1:fn(g,r,this.blueprint.bounds)===null,f=g=>{const m=Array.from(g).sort();for(let p=0;p<m.length;p+=1){const S=s.get(m[p]);if(d(S))return S}return null},y=f(c)??f(u);if(!y)break;a.push(y),l.add(y.id),o(y)}return a}pushSnapshot(){const e={};for(let i=0;i<this.activeBoxes.length;i+=1)e[this.activeBoxes[i].id]=this.activeBoxes[i].hammerDeduct;const t={blocks:this.blocks.map(xs),activeBoxes:this.activeBoxes.map(i=>({id:i.id,color:i.color,filled:i.filled,capacity:i.capacity})),boxQueue:this.boxQueue.slice(),dock:this.dock.slice(),trayReserve:this.trayReserve.slice(),activeBoxSlots:this.activeBoxSlots,dockSlots:this.dockSlots,revealedMysteryIds:Array.from(this.revealedMysteryIds),hammerDeductByBoxId:e,pendingHammerDeduct:Ma(this.pendingHammerDeduct),removedUnits:this.removedUnits,status:this.status,combo:this.combo,revivesUsed:this.revivesUsed,extraSlotUsed:this.extraSlotUsed,extraBoxUsed:this.extraBoxUsed};for(this.undoStack.push(t);this.undoStack.length>pv;)this.undoStack.shift()}createBoxFromColor(e){const t=Math.min(dn,this.pendingHammerDeduct[e]??0);return this.pendingHammerDeduct[e]=Math.max(0,(this.pendingHammerDeduct[e]??0)-t),{id:`box_${this.nextBoxSerial++}`,color:e,filled:t,capacity:dn,hammerDeduct:t}}popNextQueueColor(e){if(this.boxQueue.length===0)return null;const t=new Set(this.boxQueue);let i=0;if(t.size>=2){const r=this.boxQueue.findIndex(o=>!e.has(o));r!==-1&&(i=r)}else{const r=this.boxQueue.findIndex(o=>!e.has(o));r!==-1&&(i=r)}const[s]=this.boxQueue.splice(i,1);return s}fillActiveBoxes(){for(;this.activeBoxes.length<this.activeBoxSlots&&this.boxQueue.length>0;){const e=new Set(this.activeBoxes.map(s=>s.color)),t=this.popNextQueueColor(e);if(t===null)break;const i=this.createBoxFromColor(t);this.activeBoxes.push(i)}}replaceBoxAt(e){const t=new Set;for(let s=0;s<this.activeBoxes.length;s+=1)s!==e&&t.add(this.activeBoxes[s].color);const i=this.popNextQueueColor(t);i!==null?this.activeBoxes[e]=this.createBoxFromColor(i):this.activeBoxes.splice(e,1)}applyAdjacentRemovalEffects(e,t,i){const s=xl(e,t);for(let r=0;r<s.length;r+=1){const o=this.blocks.find(a=>a.id===s[r]);if(!(!o||o.removed)){if(o.kind==="ice"&&o.iceRemaining>0)o.iceRemaining-=1,i.push({type:"ice_crack",blockId:o.id,remaining:o.iceRemaining});else if(o.kind==="turner"){const a=o.turnAxis??Ku(o.direction);o.direction=Zu(o.direction,a),i.push({type:"turner_rotate",blockId:o.id,direction:o.direction})}}}}updateRevealedMysteries(e){const t=hi(this.blocks);for(let i=0;i<this.blocks.length;i+=1){const s=this.blocks[i];s.removed||s.kind!=="mystery"||s.revealed||Mh(s,t,this.blueprint.bounds)&&(s.revealed=!0,this.revealedMysteryIds.add(s.id),e.push({type:"mystery_reveal",blockId:s.id,color:s.color}))}}cascadeBoxesAndDock(e){let t=!0;for(;t;){t=!1;for(let i=0;i<this.activeBoxes.length;i+=1){const s=this.activeBoxes[i];if(s.filled>=s.capacity){e.push({type:"box_complete",boxIndex:i,color:s.color}),this.replaceBoxAt(i),t=!0;break}}if(!t){if(this.activeBoxes.length<this.activeBoxSlots&&this.boxQueue.length>0){this.fillActiveBoxes(),t=!0;continue}for(let i=0;i<this.dock.length;i+=1){const s=this.dock[i],r=this.activeBoxes.findIndex(o=>o.color===s&&o.filled<o.capacity);if(r!==-1){this.dock.splice(i,1),this.activeBoxes[r].filled+=1,e.push({type:"dock_auto_drain",dockIndex:i,boxIndex:r,color:s}),t=!0;break}}if(!t)for(let i=0;i<this.trayReserve.length;i+=1){const s=this.trayReserve[i],r=this.activeBoxes.findIndex(o=>o.color===s&&o.filled<o.capacity);if(r!==-1){this.trayReserve.splice(i,1),this.activeBoxes[r].filled+=1,e.push({type:"dock_auto_drain",dockIndex:-1,boxIndex:r,color:s}),t=!0;break}}}}}evaluateEndState(e){if(this.removedUnits>=this.blocks.length&&this.dock.length===0&&this.trayReserve.length===0){this.status="won";const i=this.blueprint.mode==="daily"?180:Math.min(200,30+this.blueprint.levelNumber*2);e.push({type:"win",toyId:this.blueprint.toyId,elapsedSec:Math.round(this.elapsedSec*10)/10,starCoinsEarned:i});return}this.dock.length>=this.dockSlots&&(this.status="dock_full",e.push({type:"dock_full"}))}}function Bn(n,e,t){return Math.max(e,Math.min(t,n))}function no(n,e,t){return{x:(n.x+n.w*.5)/Math.max(1,e),y:(n.y+n.h*.5)/Math.max(1,t)}}function s_(n,e,t,i){return n<i&&e>t}const r_=["undo","magnet","hammer","xray"];function Sa(n,e){const t=e.locale??"en",i=Mt(t),s=Av(t),r=Math.max(240,n.width),o=Math.max(360,n.height),a=Bn(n.safeTop||0,0,o*.2),l=Bn(n.safeBottom||0,0,o*.15),h=n.capsuleRect,c=r>o*.72,u=c?Math.min(r,Math.max(392,Math.round(o*.58))):r,d=Math.round((r-u)*.5),f=d+u,y=Math.max(320,o-a-l),g=Bn(Math.min(u/390,y/760),.72,1.14),m=Math.round(Bn(u*.042,12,20)),p=h&&h.width>0&&h.height>0,S=p?h.left:r,v=p?h.bottom:a,_=p?h.top:a+8,C=(D,z)=>{const I=f-m;return p&&s_(D-4,z+4,_,v)?Math.min(I,S-10):I},E=Math.round(32*g),A=p&&!c?Math.max(a+6,Math.round(_+(h.height-E)*.5)):Math.max(a+Math.round(12*g),p&&f>S?_:0),w=C(A,A+E),M=Math.max(150,w-(d+m)),x=Math.min(Math.round(202*g),M),R={x:d+m,y:A,w:x,h:E},L=Math.round(70*g),U={x:R.x+L+Math.round(6*g),y:A+Math.round(7*g),w:Math.max(54,x-L-Math.round(16*g)),h:Math.round(18*g)},H={x:d+m,y:A,w:Math.min(Math.round(128*g),M),h:E},X=Math.max(A+E+Math.round(8*g),p&&f>S?v+Math.round(6*g):0),W=Math.round(28*g),q=Math.round(88*g),V={x:d+m,y:X,w:q,h:W},se=Math.round(6*g),ne=Math.round(Bn((u-m*2-q-16-se*3)/4,42,56)),de=ne*4+se*3,Ee=Math.max(V.x+V.w+Math.round(8*g),f-m-de),Ye={x:Ee,y:X,w:ne,h:W},$={x:Ee+(ne+se),y:X,w:ne,h:W},te={x:Ee+(ne+se)*2,y:X,w:ne,h:W},Ce={x:Ee+(ne+se)*3,y:X,w:ne,h:W},ue=Math.round(12*g),Ae=X+W+ue,Be=Math.round(14*g),ke=Math.round(Bn((u-m*2-Be*2)/3.42,62,86*g)),He=e.activeBoxSlots>=Xi||e.extraBoxCanUnlock||e.activeBoxes.length>=3?3:2,lt=He*ke+(He-1)*Be,O=Math.round(d+(u-lt)*.5),St=[];for(let D=0;D<Xi;D++){const z=Math.min(D,He-1);St.push({x:O+z*(ke+Be),y:Ae,w:ke,h:ke})}const Je=Math.round(Math.min(u-m*2,184*g)),Le=Math.round(28*g),oe={x:Math.round(d+(u-Je)*.5),y:Ae+ke+Math.round(8*g),w:Je,h:Le},Fe=Math.round(Bn(27*g,21,30)),le=Math.round(20*g),P=l+Math.round(10*g),b=Fe*2+le,G=o-P-le-Fe,Q=Math.min(u-m*2,Math.round(332*g)),ee=Q/4,K=d+(u-Q)*.5+ee*.5,De=r_.map((D,z)=>{const I=Math.round(K+z*ee);return{id:D,cx:I,cy:G,radius:Fe,labelY:G+Fe+Math.round(14*g),rect:{x:I-Fe-6,y:G-Fe-4,w:(Fe+6)*2,h:b+4}}}),ce=e.dockSlots>=Nn||e.extraSlotCanUnlock?Nn:5,Te=Math.round(14*g),Qe=Math.round(10*g),ie=Math.round(9*g),be=Math.round(7*g),ze=u-m*2,Ge=Math.floor((ze-Qe*2-be*(ce-1))/ce),Me=Math.round(Bn(Ge,38,52*g)),et=ce*Me+(ce-1)*be+Qe*2,Xe=Me+ie*2,ht=Math.round(d+(u-et)*.5),N=Math.round(G-Fe-Te-Xe),ae={x:ht,y:N,w:et,h:Xe},Y=[];for(let D=0;D<Nn;D++){const z=Math.min(D,ce-1);Y.push({x:ht+Qe+z*(Me+be),y:N+ie,w:Me,h:Me})}const Z=Math.round(Bn(22*g,18,26)),ge=Math.round(ae.x+ae.w-Z-2),fe=Math.round(ae.y-Z-Math.round(10*g)),We={cx:ge,cy:fe,r:Z,rect:{x:ge-Z,y:fe-Z,w:Z*2,h:Z*2}},yt=Math.round(30*g),It=Math.max(150,ge-Z-(ae.x+8)),at=Math.min(Math.round(238*g),It),Vt={x:Math.round(ae.x+4),y:Math.round(fe-yt*.5),w:at,h:yt},_n=Math.round(52*g),Ws={x:Vt.x+Vt.w-_n-4,y:Vt.y+4,w:_n,h:Vt.h-8},Ji=e.sidebarAvailable&&!e.hammerAiming&&e.xrayRemainingSec<=0?{x:ae.x,y:Math.round(fe-Math.round(18*g)),w:Math.round(Math.min(138*g,It)),h:Math.round(34*g)}:null,Vn=e.trayReserve.length>0?oe.y+oe.h+8:Ae+ke+10,ji=Math.round(Math.min(u-m*2,268*g)),br={x:Math.round(d+(u-ji)*.5),y:Vn,w:ji,h:Math.round(28*g)},Qi=Ae+ke+Math.round(12*g),es=Math.max(Qi+120,We.rect.y-6),Xs={x:d+m,y:Qi,w:u-m*2,h:es-Qi};let Ln=null,Mn=null,Lt=null,wi=null,Ti=null;if(e.screen==="dock_full"){const D=Math.round(Math.min(u-m*2,344*g)),z=!!(e.dockFull?.canExpandSlot??e.extraSlotCanUnlock),I=Math.round(Math.min(y-36,(z?404:344)*g)),j=Math.round(d+(u-D)*.5),re=Math.round(a+(y-I)*.5),he={x:j,y:re,w:D,h:I},_e=Math.round(32*g),we={x:j+D-_e-10,y:re+10,w:_e,h:_e},Se=j+Math.round(22*g),pe=D-Math.round(44*g),Ie=Math.round(48*g),Ue=Math.round(40*g),Ne=e.dockFull?.revivesLeft??Math.max(0,e.revivesMax-e.revivesUsed),rt=[];let Ve=re+I-Math.round(20*g)-Ue;rt.push({id:"dock_restart",rect:{x:Se,y:Ve,w:pe,h:Ue},label:i.dockRestart,action:{type:"restart_level"},variant:"outline"}),z&&(Ve-=Math.round(10*g)+Ue,rt.push({id:"dock_extra_slot",rect:{x:Se,y:Ve,w:pe,h:Ue},label:i.dockExpandSlot,action:{type:"unlock_extra_slot"},variant:"secondary"})),Ve-=Math.round(10*g)+Ie,rt.push({id:"dock_revive",rect:{x:Se,y:Ve,w:pe,h:Ie},label:Ne>0?i.dockRevive:i.dockNoRevives,subLabel:Ne>0?i.dockRevivesLeft(Ne,e.revivesMax):void 0,action:{type:"revive_clear3"},variant:"video",disabled:Ne<=0}),Ln={cardRect:he,closeBtnRect:we,buttons:rt}}else if(e.screen==="win_unbox"){const D=Math.round(112*g),z=Math.max(a+Math.round(12*g),p&&f>S?v+4:0),I={x:d+m,y:z,w:u-m*2,h:D},j=Math.round(14*g),re=Math.round(10*g),he=Math.round(44*g),_e=j*2+he*2+re,we=o-l-Math.round(14*g)-_e,Se={x:d+m,y:we,w:u-m*2,h:_e},pe=Se.w-j*2,Ie=Math.round(10*g),Ue=Math.round((pe-Ie)*.5),Ne=we+j,rt=Ne+he+re;Mn={topBannerRect:I,windowRect:{x:d,y:I.y+I.h,w:u,h:Math.max(120,we-(I.y+I.h))},bottomPanelRect:Se,shareBtnRect:{x:Se.x+j,y:Ne,w:Ue,h:he},doubleBtnRect:{x:Se.x+j+Ue+Ie,y:Ne,w:Ue,h:he},collectBtnRect:{x:Se.x+j,y:rt,w:Ue,h:he},nextBtnRect:{x:Se.x+j+Ue+Ie,y:rt,w:Ue,h:he}}}else if(e.screen==="showcase"){const D=Math.round(34*g),z=p&&!c?Math.max(a+6,Math.round(_+(h.height-D)*.5)):Math.max(a+Math.round(12*g),p&&f>S?_:0),I=C(z,z+D),j=D,re={x:d+m,y:z,w:j,h:j},he=re.x+j+Math.round(8*g),_e=Math.max(120,Math.min(Math.round(196*g),I-he)),we={x:he,y:z,w:_e,h:D},Se=Math.max(z+D+Math.round(10*g),p&&f>S?v+Math.round(8*g):0),pe=Math.round(28*g),Ie=Math.round(6*g),Ue=Math.floor((u-m*2-Ie*(s.length-1))/s.length),Ne=s.map((ts,Er)=>({filter:ts.filter,label:ts.label,rect:{x:d+m+Er*(Ue+Ie),y:Se,w:Ue,h:pe}})),rt=e.showcase?.pageCount??1,Ve=Math.round(Bn(152*g,134,168)),Pe=o-l-Math.round(10*g)-Ve,vt={x:d+m,y:Pe,w:u-m*2,h:Ve},tt=Math.round(26*g),Bt=Math.round(126*g),kt=rt>1?{x:Math.round(d+(u-Bt)*.5),y:Pe-Math.round(6*g)-tt,w:Bt,h:tt}:null,Ut=tt,Ei=kt?{x:kt.x,y:kt.y,w:Ut+8,h:Ut}:null,mt=kt?{x:kt.x+kt.w-Ut-8,y:kt.y,w:Ut+8,h:Ut}:null,cn=Se+pe+Math.round(6*g),Ci=kt?kt.y-Math.round(6*g):Pe-Math.round(6*g),nn=Math.max(140,Ci-cn),qt={x:d+m,y:cn,w:u-m*2,h:nn},Ft=e.showcase?.shelfBoundsNorm,Ai=!!(Ft&&Ft.right>Ft.left+.1&&Ft.bottom>Ft.top+.1),Tr=Math.min(qt.w*.94,qt.h*.96),md=Math.round(Ai?Ft.left*r:qt.x+(qt.w-Tr)*.5),gd=Math.round(Ai?Ft.top*o:qt.y+(qt.h-Tr)*.5),yd=Ai?(Ft.right-Ft.left)*r:Tr,vd=Ai?(Ft.bottom-Ft.top)*o:Tr,tc=e.showcase?.filter??"all",_d=tc==="all"?At:At.filter(ts=>ts.series===tc),nc=e.showcase?.pageIndex??0,Do=9,Md=_d.slice(nc*Do,nc*Do+Do),Io=3,Sd=3,ic=Math.floor(yd/Io),sc=Math.floor(vd/Sd),xd=Md.map((ts,Er)=>({toyId:ts.id,rect:{x:md+Er%Io*ic,y:gd+Math.floor(Er/Io)*sc,w:ic,h:sc}})),rc=Math.round(60*g),bd={x:vt.x+vt.w-Math.round(12*g)-rc,y:vt.y+Math.round(12*g),w:rc,h:Math.round(26*g)},oc=Math.round(10*g),Lo=Math.floor((vt.w-Math.round(24*g)-oc)*.5),Bo=Math.round(44*g),ac=vt.y+vt.h-Math.round(10*g)-Bo,lc={x:vt.x+Math.round(12*g),y:ac,w:Lo,h:Bo},wd={x:lc.x+Lo+oc,y:ac,w:Lo,h:Bo};Lt={headerY:z,backBtnRect:re,titlePillRect:we,filterRects:Ne,prevPageRect:Ei,nextPageRect:mt,windowRect:qt,cardRect:vt,shareBtnRect:bd,pagerPillRect:kt,themeARect:lc,themeBRect:wd,gridRects:xd}}else if(e.screen==="daily_intro"){const D=Math.round(Math.min(u-m*2,344*g)),z=Math.round(Math.min(y-40,396*g)),I=Math.round(d+(u-D)*.5),j=Math.round(a+(y-z)*.5),re={x:I,y:j,w:D,h:z},he=Math.round(32*g),_e={x:I+D-he-10,y:j+10,w:he,h:he},we=I+Math.round(22*g),Se=D-Math.round(44*g),pe=Math.round(40*g),Ie=Math.round(48*g),Ue={x:we,y:j+z-Math.round(20*g)-pe,w:Se,h:pe},Ne={x:we,y:Ue.y-Math.round(10*g)-Ie,w:Se,h:Ie};wi={cardRect:re,closeBtnRect:_e,buttons:[{id:"daily_start",rect:Ne,label:e.daily?.clearedToday?i.dailyRetry:i.dailyStart,action:{type:"daily_start"},variant:"primary"},{id:"daily_share",rect:Ue,label:i.dailyShare,action:{type:"daily_share"},variant:"outline"}]}}else if(e.screen==="settings"){const D=Math.round(Math.min(u-m*2,348*g)),z=Math.round(Math.min(y-20,524*g)),I=Math.round(d+(u-D)*.5),j=Math.round(a+(y-z)*.5),re={x:I,y:j,w:D,h:z},he=Math.round(32*g),_e={x:I+D-he-10,y:j+10,w:he,h:he},we=e.settings,Se=I+Math.round(20*g),pe=D-Math.round(40*g),Ie=Math.round(34*g),Ue=Math.round(8*g);let Ne=j+Math.round(60*g);const rt=Math.floor((pe-Ue*2)/3),Ve=[{id:"set_sound",rect:{x:Se,y:Ne,w:rt,h:Ie},label:i.soundLabel(we?.sound!==!1),action:{type:"settings_toggle_sound"},variant:"chip",active:we?.sound!==!1},{id:"set_music",rect:{x:Se+rt+Ue,y:Ne,w:rt,h:Ie},label:i.musicLabel(we?.music!==!1),action:{type:"settings_toggle_music"},variant:"chip",active:we?.music!==!1},{id:"set_haptic",rect:{x:Se+(rt+Ue)*2,y:Ne,w:rt,h:Ie},label:i.hapticLabel(we?.haptic!==!1),action:{type:"settings_toggle_haptic"},variant:"chip",active:we?.haptic!==!1}];Ne+=Ie+Math.round(25*g),[{q:"high",label:i.qualityHigh},{q:"medium",label:i.qualityMedium},{q:"low",label:i.qualityLow}].forEach((Bt,kt)=>{Ve.push({id:`set_q_${Bt.q}`,rect:{x:Se+(rt+Ue)*kt,y:Ne,w:rt,h:Ie},label:Bt.label,action:{type:"settings_set_quality",quality:Bt.q},variant:"chip",active:(we?.quality??"high")===Bt.q})}),Ne+=Ie+Math.round(25*g);const vt=Math.floor((pe-Ue)*.5),tt=we?.activeTheme??e.theme;Ve.push({id:"set_theme_a",rect:{x:Se,y:Ne,w:vt,h:Ie},label:i.themeBlindbox,action:{type:"settings_theme",theme:"theme_blindbox"},variant:"chip",active:tt==="theme_blindbox"},{id:"set_theme_b",rect:{x:Se+vt+Ue,y:Ne,w:vt,h:Ie},label:we?.unlockedThemes.includes("theme_ceramic")?i.themeCeramic:i.themeCeramicPreview,action:{type:"settings_theme",theme:"theme_ceramic"},variant:"chip",active:tt==="theme_ceramic"}),Ne+=Ie+Math.round(25*g),Ve.push({id:"set_lang_en",rect:{x:Se,y:Ne,w:vt,h:Ie},label:"English",action:{type:"settings_set_locale",locale:"en"},variant:"chip",active:t==="en"},{id:"set_lang_zh",rect:{x:Se+vt+Ue,y:Ne,w:vt,h:Ie},label:"中文",action:{type:"settings_set_locale",locale:"zh"},variant:"chip",active:t==="zh"}),Ne+=Ie+Math.round(14*g),Ve.push({id:"set_restart",rect:{x:Se,y:Ne,w:pe,h:Ie},label:i.restartLevel,action:{type:"settings_reset_level"},variant:"outline"}),we&&we.privacyAccepted===!1&&Ve.push({id:"set_privacy_ok",rect:{x:Se+pe-Math.round(78*g),y:j+z-Math.round(46*g),w:Math.round(78*g),h:Math.round(26*g)},label:i.privacyAckBtn,action:{type:"settings_accept_privacy"},variant:"primary"}),Ti={cardRect:re,closeBtnRect:_e,buttons:Ve}}const wr=Mn?Mn.windowRect:Lt?Lt.windowRect:Xs,T={boxes:St.map(D=>no(D,r,o)),dockSlots:Y.map(D=>no(D,r,o)),reserveTray:no(oe,r,o),stageCenter:no(wr,r,o),viewportRect:wr},B=[];if(e.screen==="playing"){B.push({id:"nav_showcase",rect:Ye,action:{type:"open_showcase"}},{id:"nav_theme",rect:$,action:{type:"toggle_theme_quick"}},{id:"nav_daily",rect:te,action:{type:"open_daily"}},{id:"nav_settings",rect:Ce,action:{type:"open_settings"}},{id:"rotate_90",rect:We.rect,action:{type:"rotate_90"},round:!0}),Ji&&B.push({id:"sidebar_claim",rect:Ji,action:{type:"claim_sidebar"}}),e.activeBoxSlots<Xi&&e.extraBoxCanUnlock&&B.push({id:"extra_box",rect:St[2],action:{type:"unlock_extra_box"}}),e.dockSlots<Nn&&e.extraSlotCanUnlock&&B.push({id:"extra_slot",rect:Y[Nn-1],action:{type:"unlock_extra_slot"}});for(const D of De)B.push({id:`pu_${D.id}`,rect:D.rect,action:{type:"powerup",id:D.id},round:!1});e.hammerAiming&&B.push({id:"cancel_hammer",rect:Ws,action:{type:"cancel_hammer"}})}else if(e.screen==="dock_full"&&Ln){B.push({id:"dock_close",rect:Ln.closeBtnRect,action:{type:"restart_level"},round:!0});for(const D of Ln.buttons)D.disabled||B.push({id:D.id,rect:D.rect,action:D.action})}else if(e.screen==="win_unbox"&&Mn)B.push({id:"win_share",rect:Mn.shareBtnRect,action:{type:"win_share"}},{id:"win_double",rect:Mn.doubleBtnRect,action:{type:"win_double_coins"}},{id:"win_collect",rect:Mn.collectBtnRect,action:{type:"win_collect_showcase"}},{id:"win_next",rect:Mn.nextBtnRect,action:{type:"win_next_level"}});else if(e.screen==="showcase"&&Lt){B.push({id:"sc_back",rect:Lt.backBtnRect,action:{type:"close_modal"},round:!0});for(const D of Lt.filterRects)B.push({id:`sc_filter_${D.filter}`,rect:D.rect,action:{type:"showcase_filter",filter:D.filter}});for(const D of Lt.gridRects)B.push({id:`sc_toy_${D.toyId}`,rect:D.rect,action:{type:"showcase_select",toyId:D.toyId}});Lt.prevPageRect&&B.push({id:"sc_prev",rect:Lt.prevPageRect,action:{type:"showcase_page",delta:-1},round:!0}),Lt.nextPageRect&&B.push({id:"sc_next",rect:Lt.nextPageRect,action:{type:"showcase_page",delta:1},round:!0}),Lt.shareBtnRect&&B.push({id:"sc_share",rect:Lt.shareBtnRect,action:{type:"showcase_share"}}),B.push({id:"sc_theme_a",rect:Lt.themeARect,action:{type:"showcase_theme",theme:"theme_blindbox"}},{id:"sc_theme_b",rect:Lt.themeBRect,action:{type:"showcase_theme",theme:"theme_ceramic"}})}else if(e.screen==="daily_intro"&&wi){B.push({id:"daily_close",rect:wi.closeBtnRect,action:{type:"close_modal"},round:!0});for(const D of wi.buttons)D.disabled||B.push({id:D.id,rect:D.rect,action:D.action})}else if(e.screen==="settings"&&Ti){B.push({id:"set_close",rect:Ti.closeBtnRect,action:{type:"close_modal"},round:!0});for(const D of Ti.buttons)D.disabled||B.push({id:D.id,rect:D.rect,action:D.action})}return{width:r,height:o,scale:g,colX:d,colW:u,safeTop:a,safeBottom:l,capsuleRect:h,padX:m,levelPillRect:R,progressBarRect:U,dailyRibbonRect:H,coinPillRect:V,navShowcaseRect:Ye,navThemeRect:$,navDailyRect:te,navSettingsRect:Ce,boxRects:St,reserveTrayRect:oe,stageRect:Xs,rotate90Btn:We,sidebarBtnRect:Ji,statusBannerRect:Vt,cancelHammerRect:Ws,toastRect:br,dockTrayRect:ae,dockSlotRects:Y,dockSlotCountDrawn:ce,powerUps:De,dockFullLayout:Ln,winLayout:Mn,showcaseLayout:Lt,dailyLayout:wi,settingsLayout:Ti,anchors:T,hitTargets:B}}function o_(n,e,t){for(let i=n.hitTargets.length-1;i>=0;i--){const s=n.hitTargets[i],r=s.rect;if(s.round){const o=r.x+r.w*.5,a=r.y+r.h*.5,l=Math.min(r.w,r.h)*.52,h=e-o,c=t-a;if(h*h+c*c<=l*l)return s.action}else if(e>=r.x&&e<=r.x+r.w&&t>=r.y&&t<=r.y+r.h)return s.action}return null}const a_='"PingFang SC", "Hiragino Sans GB", "Helvetica Neue", "Microsoft YaHei", sans-serif',l_={theme:"theme_blindbox",isCeramic:!1,ink:"#5A4131",inkSoft:"#8E7462",pillBgTop:"#FFFDF8",pillBgBot:"#F2E5D5",pillBorder:"rgba(255, 255, 255, 0.92)",pillStrokeW:1.5,shadow:"rgba(134, 92, 58, 0.19)",progressTrack:"#EEDFCF",progressFillStart:"#FCD574",progressFillEnd:"#F58B4B",accentStart:"#FFB15C",accentEnd:"#F27D3B",accentInk:"#FFFFFF",trayTop:"#FFFBF5",trayBot:"#F1E4D5",trayBorder:"rgba(255, 255, 255, 0.9)",slotBg:"#EBDCCB",slotBorder:"rgba(182, 146, 114, 0.25)",cardBg:"rgba(255, 250, 243, 0.96)",cardBorder:"rgba(255, 255, 255, 0.95)",scrim:"rgba(72, 50, 34, 0.34)",blocks:{tangerine:{base:"#F58B4B",top:"#FFB07B",left:"#E97D3D",right:"#C96127",well:"#DF7336",rim:"#FFC499",text:"#FFFFFF"},mint:{base:"#6EC6A8",top:"#95E2C8",left:"#5EB497",right:"#429075",well:"#56A98D",rim:"#B4EEDB",text:"#FFFFFF"},butter:{base:"#F6D265",top:"#FFE999",left:"#E5BE4E",right:"#C49B2E",well:"#D8B244",rim:"#FFF2BF",text:"#5D431D"},sky:{base:"#77B9E8",top:"#A4D7FA",left:"#65A6D6",right:"#4684B4",well:"#599BC9",rim:"#C2E5FF",text:"#FFFFFF"},cream:{base:"#FAF4EA",top:"#FFFFFF",left:"#ECE3D5",right:"#CFC3B0",well:"#E0D5C5",rim:"#FFFFFF",text:"#5D493A"},taro:{base:"#A88EDB",top:"#C7B2F0",left:"#9478C9",right:"#7357A6",well:"#8669BA",rim:"#DDD0F7",text:"#FFFFFF"}}},c_={theme:"theme_ceramic",isCeramic:!0,ink:"#3F3B36",inkSoft:"#756E66",pillBgTop:"#FAF8F4",pillBgBot:"#EFEBE3",pillBorder:"#4D4740",pillStrokeW:1.2,shadow:"rgba(65, 57, 48, 0.14)",progressTrack:"#DDD7CC",progressFillStart:"#5E6870",progressFillEnd:"#4A545C",accentStart:"#C76F57",accentEnd:"#A95640",accentInk:"#FFFDF9",trayTop:"#E5CAA2",trayBot:"#D1AF80",trayBorder:"#BA9462",slotBg:"#C8A779",slotBorder:"rgba(110, 82, 46, 0.34)",cardBg:"rgba(249, 246, 240, 0.96)",cardBorder:"#554E46",scrim:"rgba(54, 49, 44, 0.32)",blocks:{tangerine:{base:"#C76F57",top:"#DB8B75",left:"#B65E47",right:"#954935",well:"#AE5943",rim:"#E2A290",text:"#FFFBF7"},mint:{base:"#7F9E8F",top:"#9CB8AA",left:"#6E8C7D",right:"#557063",well:"#688677",rim:"#B4CCC0",text:"#FAFBF9"},butter:{base:"#D9B282",top:"#E9CAA1",left:"#C79F6E",right:"#A68052",well:"#BF9766",rim:"#F2DAC0",text:"#4C3B28"},sky:{base:"#7C92A3",top:"#9AB0C0",left:"#6A8091",right:"#516575",well:"#627889",rim:"#B5C7D4",text:"#F8FAFC"},cream:{base:"#F0ECE4",top:"#FFFFFF",left:"#DED8CE",right:"#BEB7AB",well:"#D1CBC0",rim:"#FFFFFF",text:"#4A453E"},taro:{base:"#968499",top:"#B1A0B4",left:"#847287",right:"#69586C",well:"#7C6A7F",rim:"#C8BACB",text:"#FAF8FB"}}},$l=new Map(At.map(n=>[n.id,n]));function h_(n){return n==="theme_ceramic"?c_:l_}function qe(n,e,t,i,s,r){const o=Math.max(0,Math.min(r,i*.5,s*.5));n.beginPath(),n.moveTo(e+o,t),n.lineTo(e+i-o,t),n.arcTo(e+i,t,e+i,t+o,o),n.lineTo(e+i,t+s-o),n.arcTo(e+i,t+s,e+i-o,t+s,o),n.lineTo(e+o,t+s),n.arcTo(e,t+s,e,t+s-o,o),n.lineTo(e,t+o),n.arcTo(e,t,e+o,t,o),n.closePath()}function Oe(n,e,t="600"){n.font=`${t} ${Math.max(9,Math.round(e))}px ${a_}`}function Ct(n,e,t,i,s,r,o,a,l=3){n.save(),l>0&&(n.fillStyle=t.shadow,qe(n,e.x,e.y+l,e.w,e.h,i),n.fill());const h=n.createLinearGradient(0,e.y,0,e.y+e.h);h.addColorStop(0,s??t.pillBgTop),h.addColorStop(1,r??t.pillBgBot),n.fillStyle=h,qe(n,e.x,e.y,e.w,e.h,i),n.fill(),n.strokeStyle=o??t.pillBorder,n.lineWidth=a??t.pillStrokeW,n.stroke(),n.restore()}function wn(n,e,t,i,s,r){const o=r.blocks[s],a=i*.48,l=a*.56,h=a*.72;n.save(),n.fillStyle=r.isCeramic?"rgba(60, 48, 36, 0.22)":"rgba(90, 56, 30, 0.20)",n.beginPath(),n.ellipse(e,t+h*.78,a*.86,a*.34,0,0,Math.PI*2),n.fill();const c=t-h*.36,u={x:e,y:c-l},d={x:e+a*.86,y:c-l*.04},f={x:e,y:c+l*.92},y={x:e-a*.86,y:c-l*.04},g={x:d.x,y:d.y+h},m={x:f.x,y:f.y+h},p={x:y.x,y:y.y+h};n.lineJoin="round",n.lineWidth=Math.max(1.2,i*.06),n.fillStyle=o.left,n.strokeStyle=o.left,n.beginPath(),n.moveTo(y.x,y.y),n.lineTo(f.x,f.y),n.lineTo(m.x,m.y),n.lineTo(p.x,p.y),n.closePath(),n.fill(),n.stroke(),n.fillStyle=o.right,n.strokeStyle=o.right,n.beginPath(),n.moveTo(f.x,f.y),n.lineTo(d.x,d.y),n.lineTo(g.x,g.y),n.lineTo(m.x,m.y),n.closePath(),n.fill(),n.stroke(),n.fillStyle=o.top,n.strokeStyle=o.top,n.beginPath(),n.moveTo(u.x,u.y),n.lineTo(d.x,d.y),n.lineTo(f.x,f.y),n.lineTo(y.x,y.y),n.closePath(),n.fill(),n.stroke(),n.strokeStyle=r.isCeramic?"rgba(255,255,255,0.28)":"rgba(255,255,255,0.62)",n.lineWidth=Math.max(.9,i*.04),n.beginPath(),n.moveTo(y.x*.35+u.x*.65,y.y*.35+u.y*.65),n.lineTo(u.x,u.y+1),n.lineTo(d.x*.35+u.x*.65,d.y*.35+u.y*.65),n.stroke(),(s==="cream"||r.isCeramic)&&(n.strokeStyle=r.isCeramic?"rgba(65, 58, 50, 0.24)":"rgba(155, 130, 108, 0.32)",n.lineWidth=.85,n.beginPath(),n.moveTo(u.x,u.y),n.lineTo(d.x,d.y),n.lineTo(g.x,g.y),n.lineTo(m.x,m.y),n.lineTo(p.x,p.y),n.lineTo(y.x,y.y),n.closePath(),n.stroke()),n.restore()}function ti(n,e,t,i,s){n.save(),n.fillStyle=s,n.beginPath();for(let r=0;r<8;r++){const o=r%2===0?i:i*.32,a=r*Math.PI/4-Math.PI/2,l=e+Math.cos(a)*o,h=t+Math.sin(a)*o;r===0?n.moveTo(l,h):n.lineTo(l,h)}n.closePath(),n.fill(),n.restore()}function Qu(n,e,t,i){n.save();const s=n.createLinearGradient(e-i,t-i,e+i,t+i);s.addColorStop(0,"#FFE482"),s.addColorStop(1,"#F29F3D"),n.fillStyle=s,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill(),n.strokeStyle="#C97B23",n.lineWidth=Math.max(1,i*.14),n.stroke(),ti(n,e,t,i*.56,"#FFF9E0"),n.restore()}function u_(n,e,t,i,s){n.save(),n.strokeStyle=s,n.fillStyle=s,n.lineWidth=Math.max(1.5,i*.16),n.lineCap="round",n.beginPath(),n.arc(e,t-i*.18,i*.28,Math.PI,0,!1),n.stroke(),qe(n,e-i*.42,t-i*.18,i*.84,i*.72,i*.16),n.fill(),n.fillStyle="rgba(255,255,255,0.72)",n.beginPath(),n.arc(e,t+i*.12,i*.11,0,Math.PI*2),n.fill(),n.fillRect(e-i*.045,t+i*.14,i*.09,i*.19),n.restore()}function Mr(n,e,t,i,s,r){n.save(),r&&(qe(n,e-i*.75,t-i*.56,i*1.5,i*1.12,i*.28),n.fillStyle=r,n.fill()),n.strokeStyle=s,n.fillStyle=s,n.lineWidth=Math.max(1.2,i*.14),qe(n,e-i*.56,t-i*.36,i*1.12,i*.72,i*.18),n.stroke(),n.beginPath(),n.moveTo(e-i*.16,t-i*.2),n.lineTo(e+i*.24,t),n.lineTo(e-i*.16,t+i*.2),n.closePath(),n.fill(),n.restore()}function d_(n,e,t,i,s){n.save(),n.strokeStyle=s,n.lineWidth=Math.max(2.2,i*.17),n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(e-i*.38,t-i*.14),n.lineTo(e+i*.08,t-i*.14),n.arc(e+i*.08,t+i*.18,i*.32,-Math.PI/2,Math.PI/2,!1),n.lineTo(e-i*.28,t+i*.5),n.stroke(),n.beginPath(),n.moveTo(e-i*.16,t-i*.38),n.lineTo(e-i*.44,t-i*.14),n.lineTo(e-i*.16,t+i*.1),n.stroke(),n.restore()}function f_(n,e,t,i,s,r){n.save(),n.translate(e,t+i*.02),n.rotate(-.32),n.lineCap="butt";const o=i*.34,a=Math.max(3.6,i*.24);r?(n.strokeStyle="#E85A50",n.lineWidth=a,n.beginPath(),n.arc(0,i*.04,o,0,Math.PI,!1),n.stroke(),n.beginPath(),n.moveTo(-o,i*.04),n.lineTo(-o,-i*.38),n.moveTo(o,i*.04),n.lineTo(o,-i*.38),n.stroke(),n.strokeStyle="#4C8DCE",n.beginPath(),n.moveTo(-o,-i*.2),n.lineTo(-o,-i*.42),n.moveTo(o,-i*.2),n.lineTo(o,-i*.42),n.stroke(),n.strokeStyle="#FFFFFF",n.lineWidth=a+.6,n.beginPath(),n.moveTo(-o,-i*.16),n.lineTo(-o,-i*.22),n.moveTo(o,-i*.16),n.lineTo(o,-i*.22),n.stroke()):(n.strokeStyle=s,n.lineWidth=Math.max(2,i*.16),n.lineCap="round",n.beginPath(),n.arc(0,i*.06,o,0,Math.PI,!1),n.moveTo(-o,i*.06),n.lineTo(-o,-i*.36),n.moveTo(o,i*.06),n.lineTo(o,-i*.36),n.stroke(),n.beginPath(),n.moveTo(-o-i*.08,-i*.14),n.lineTo(-o+i*.08,-i*.14),n.moveTo(o-i*.08,-i*.14),n.lineTo(o+i*.08,-i*.14),n.stroke()),n.restore()}function ed(n,e,t,i,s,r){n.save(),n.translate(e,t),n.rotate(-.68),r?(n.strokeStyle=s,n.lineWidth=Math.max(1.8,i*.11),n.lineJoin="round",qe(n,-i*.09,-i*.14,i*.18,i*.68,i*.06),n.stroke(),qe(n,-i*.38,-i*.44,i*.76,i*.32,i*.09),n.stroke()):(n.fillStyle=s,qe(n,-i*.09,-i*.12,i*.18,i*.68,i*.07),n.fill(),qe(n,-i*.38,-i*.44,i*.76,i*.34,i*.1),n.fill(),n.fillStyle="rgba(255,255,255,0.42)",qe(n,-i*.28,-i*.38,i*.56,i*.08,i*.04),n.fill()),n.restore()}function td(n,e,t,i,s,r){if(n.save(),n.strokeStyle=s,n.fillStyle=s,n.lineWidth=Math.max(1.8,i*.11),n.lineJoin="round",n.lineCap="round",r){const o=i*.44;n.beginPath(),n.moveTo(e,t-o),n.lineTo(e+o*.88,t-o*.46),n.lineTo(e+o*.88,t+o*.46),n.lineTo(e,t+o),n.lineTo(e-o*.88,t+o*.46),n.lineTo(e-o*.88,t-o*.46),n.closePath(),n.stroke(),n.beginPath(),n.moveTo(e,t),n.lineTo(e,t+o),n.moveTo(e,t),n.lineTo(e+o*.88,t-o*.46),n.moveTo(e,t),n.lineTo(e-o*.88,t-o*.46),n.stroke(),n.beginPath(),n.arc(e,t-o*.24,o*.18,0,Math.PI*2),n.fill()}else n.beginPath(),n.moveTo(e-i*.48,t+i*.04),n.quadraticCurveTo(e,t-i*.36,e+i*.48,t+i*.04),n.quadraticCurveTo(e,t+i*.44,e-i*.48,t+i*.04),n.closePath(),n.stroke(),n.beginPath(),n.arc(e,t+i*.04,i*.16,0,Math.PI*2),n.fill(),ti(n,e,t-i*.42,i*.13,s),ti(n,e-i*.28,t-i*.3,i*.08,s),ti(n,e+i*.28,t-i*.3,i*.08,s);n.restore()}function p_(n,e,t,i,s){n.save(),n.strokeStyle=s,n.lineWidth=Math.max(2,i*.18),n.lineCap="round";const r=i*.36;n.beginPath(),n.moveTo(e-r,t-r),n.lineTo(e+r,t+r),n.moveTo(e+r,t-r),n.lineTo(e-r,t+r),n.stroke(),n.restore()}function xa(n,e,t,i,s,r=!1){n.save(),n.strokeStyle=s,n.lineWidth=Math.max(2,i*.18),n.lineCap="round",n.lineJoin="round";const o=r?-1:1;n.beginPath(),n.moveTo(e+o*i*.18,t-i*.34),n.lineTo(e-o*i*.22,t),n.lineTo(e+o*i*.18,t+i*.34),n.stroke(),n.restore()}function m_(n,e,t,i,s,r){n.save(),n.fillStyle=s,qe(n,e-i*.42,t-i*.22,i*.84,i*.68,i*.1),n.fill(),qe(n,e-i*.48,t-i*.38,i*.96,i*.22,i*.08),n.fill(),n.fillStyle=r,n.fillRect(e-i*.08,t-i*.38,i*.16,i*.84),n.strokeStyle=r,n.lineWidth=Math.max(1.3,i*.12),n.beginPath(),n.ellipse(e-i*.18,t-i*.46,i*.18,i*.11,-.45,0,Math.PI*2),n.stroke(),n.beginPath(),n.ellipse(e+i*.18,t-i*.46,i*.18,i*.11,.45,0,Math.PI*2),n.stroke(),n.restore()}function g_(n,e,t,i,s){n.save(),n.strokeStyle=s,n.lineWidth=Math.max(1.6,i*.12),n.lineCap="round",n.beginPath(),n.arc(e,t,i*.68,.15*Math.PI,.86*Math.PI,!1),n.stroke();const r=e+Math.cos(.15*Math.PI)*i*.68,o=t+Math.sin(.15*Math.PI)*i*.68;n.beginPath(),n.moveTo(r-i*.22,o-i*.06),n.lineTo(r,o),n.lineTo(r-i*.02,o+i*.24),n.stroke(),n.restore()}function y_(n,e,t,i,s){n.save(),n.strokeStyle=s,n.lineWidth=1.4,qe(n,e-i*.44,t-i*.44,i*.88,i*.88,2),n.stroke(),n.beginPath(),n.moveTo(e-i*.44,t),n.lineTo(e+i*.44,t),n.moveTo(e,t-i*.44),n.lineTo(e,t+i*.44),n.stroke(),n.restore()}function v_(n,e,t,i,s){n.save();const r=i*.42;n.beginPath(),n.arc(e,t,r,Math.PI*.5,Math.PI*1.5,!1),n.fillStyle=s?"#C76F57":"#F58B4B",n.fill(),n.beginPath(),n.arc(e,t,r,-Math.PI*.5,Math.PI*.5,!1),n.fillStyle=s?"#7F9E8F":"#6EC6A8",n.fill(),n.strokeStyle=s?"#4D4740":"#FFFFFF",n.lineWidth=1.2,n.beginPath(),n.arc(e,t,r,0,Math.PI*2),n.stroke(),n.restore()}function __(n,e,t,i,s){n.save(),n.strokeStyle=s,n.lineWidth=1.5;const r=i*.44,o=i*.3;n.beginPath();for(let a=0;a<6;a++){const l=a*Math.PI/3,h=e+Math.cos(l-.16)*o,c=t+Math.sin(l-.16)*o,u=e+Math.cos(l-.1)*r,d=t+Math.sin(l-.1)*r,f=e+Math.cos(l+.1)*r,y=t+Math.sin(l+.1)*r,g=e+Math.cos(l+.16)*o,m=t+Math.sin(l+.16)*o;a===0?n.moveTo(h,c):n.lineTo(h,c),n.lineTo(u,d),n.lineTo(f,y),n.lineTo(g,m)}n.closePath(),n.stroke(),n.beginPath(),n.arc(e,t,i*.14,0,Math.PI*2),n.stroke(),n.restore()}function M_(n,e,t,i,s){const r=(Math.sin(i*5.2)+1)*.5,o=Math.sin(i*5.2)*5*s;n.save();for(let h=0;h<2;h++){const c=(i*.95+h*.5)%1,u=(14+c*30)*s;n.strokeStyle=`rgba(245, 139, 75, ${(1-c)*.72})`,n.lineWidth=Math.max(1.5,3*(1-c)),n.beginPath(),n.arc(e,t,u,0,Math.PI*2),n.stroke()}n.fillStyle=`rgba(255, 210, 125, ${.32+r*.2})`,n.beginPath(),n.arc(e,t,12*s,0,Math.PI*2),n.fill();const a=e+6*s,l=t+12*s+o;n.translate(a,l),n.rotate(-.35),n.scale(s,s),n.fillStyle="rgba(110, 72, 42, 0.22)",n.beginPath(),n.ellipse(2,22,14,9,0,0,Math.PI*2),n.fill(),n.fillStyle="#FFFDF8",n.strokeStyle="#6E4C36",n.lineWidth=2,n.lineJoin="round",n.beginPath(),n.moveTo(-6,12),n.lineTo(-6,-12),n.arc(0,-12,6,Math.PI,0,!1),n.lineTo(6,2),n.quadraticCurveTo(14,2,14,10),n.quadraticCurveTo(14,22,2,24),n.quadraticCurveTo(-12,24,-14,14),n.quadraticCurveTo(-15,8,-9,6),n.closePath(),n.fill(),n.stroke(),n.restore()}function S_(n,e,t,i){const s=e.scale,r=Math.max(0,Math.min(100,Math.round(t.progressPct))),o=t.locale??"en",a=Mt(o);if(t.mode==="daily"){const c=e.dailyRibbonRect;n.save(),n.fillStyle="rgba(170, 72, 42, 0.22)",n.beginPath(),n.moveTo(c.x,c.y+3),n.lineTo(c.x+c.w+10,c.y+3),n.lineTo(c.x+c.w,c.y+c.h*.5+3),n.lineTo(c.x+c.w+10,c.y+c.h+3),n.lineTo(c.x,c.y+c.h+3),n.closePath(),n.fill();const u=n.createLinearGradient(c.x,c.y,c.x+c.w,c.y+c.h);u.addColorStop(0,"#F57A5C"),u.addColorStop(.6,"#F5A058"),u.addColorStop(1,"#E86E50"),n.fillStyle=u,n.beginPath(),n.moveTo(c.x+6,c.y),n.lineTo(c.x+c.w+8,c.y),n.lineTo(c.x+c.w-4,c.y+c.h*.5),n.lineTo(c.x+c.w+8,c.y+c.h),n.lineTo(c.x+6,c.y+c.h),n.arcTo(c.x,c.y+c.h,c.x,c.y+c.h-6,6),n.lineTo(c.x,c.y+6),n.arcTo(c.x,c.y,c.x+6,c.y,6),n.closePath(),n.fill(),n.strokeStyle="#FFE3A3",n.lineWidth=1.6,n.stroke(),Oe(n,15*s,"700"),n.fillStyle="#FFFFFF",n.textAlign="center",n.textBaseline="middle",n.fillText(a.dailyRibbon,c.x+c.w*.46,c.y+c.h*.52),Oe(n,11.5*s,"600"),n.fillStyle=i.ink,n.textAlign="left";const d=t.dailyClearRateLabel?.trim(),f=d?ql(Number.parseFloat(Yl(d))||0,o):`${r}%`;n.fillText(f,c.x+c.w+14,c.y+c.h*.52),n.restore()}else{const c=e.levelPillRect,u=e.progressBarRect;if(i.isCeramic){const d=Math.round(68*s),f=c.y+c.h*.5;n.save(),qe(n,c.x,c.y+1,d,c.h-2,7*s),n.fillStyle="rgba(250, 248, 244, 0.92)",n.fill(),n.strokeStyle=i.pillBorder,n.lineWidth=1.25,n.stroke(),Oe(n,13.5*s,"600"),n.fillStyle=i.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(a.levelPill(t.levelNumber),c.x+d*.5,f+.5);const y=c.x+d+Math.round(10*s),g=Math.round(36*s),m=Math.max(46,c.w-d-Math.round(14*s)-g),p=Math.max(5,Math.round(5.5*s));qe(n,y,f-p*.5,m,p,p*.5),n.fillStyle="#D5CFC4",n.fill(),r>0&&(qe(n,y,f-p*.5,Math.max(p,m*r/100),p,p*.5),n.fillStyle=i.progressFillEnd,n.fill()),Oe(n,11.5*s,"600"),n.fillStyle=i.ink,n.textAlign="left",n.textBaseline="middle",n.fillText(`${r}%`,y+m+Math.round(7*s),f+.5),n.restore()}else{if(Ct(n,c,i,c.h*.5),n.save(),qe(n,u.x,u.y,u.w,u.h,u.h*.5),n.fillStyle=i.progressTrack,n.fill(),r>0){const d=Math.max(u.h,u.w*r/100),f=n.createLinearGradient(u.x,0,u.x+d,0);f.addColorStop(0,i.progressFillStart),f.addColorStop(1,i.progressFillEnd),qe(n,u.x,u.y,Math.min(u.w,d),u.h,u.h*.5),n.fillStyle=f,n.fill()}Oe(n,14.5*s,"700"),n.fillStyle=i.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(a.levelPill(t.levelNumber),c.x+(u.x-c.x)*.5+1,c.y+c.h*.52),Oe(n,11*s,"700"),n.fillStyle=r>=48?"#5D3C1E":i.ink,n.fillText(`${r}%`,u.x+u.w*.5,u.y+u.h*.54),n.restore()}}const l=e.coinPillRect;Ct(n,l,i,l.h*.5,void 0,void 0,void 0,void 0,2),Qu(n,l.x+l.h*.48,l.y+l.h*.5,l.h*.31),Oe(n,12.5*s,"700"),n.fillStyle=i.ink,n.textAlign="left",n.textBaseline="middle",n.fillText(String(t.starCoins),l.x+l.h*.9,l.y+l.h*.53);const h=[{rect:e.navShowcaseRect,label:a.navShelf,kind:"shelf"},{rect:e.navThemeRect,label:a.navTheme,kind:"theme"},{rect:e.navDailyRect,label:a.navDaily,kind:"daily"},{rect:e.navSettingsRect,label:a.navSettings,kind:"gear"}];for(const c of h){const u=c.rect;Ct(n,u,i,u.h*.5,void 0,void 0,void 0,void 0,2);const d=u.x+Math.round(u.w*.23),f=u.y+u.h*.5,y=Math.min(11*s,u.w*.22);c.kind==="shelf"?y_(n,d,f,y,i.inkSoft):c.kind==="theme"?v_(n,d,f,y,i.isCeramic):c.kind==="daily"?ti(n,d,f,y*.56,t.mode==="daily"?"#F27D3B":"#E89B42"):__(n,d,f,y,i.inkSoft),Oe(n,Math.min(10.5*s,u.w*.21),"600"),n.fillStyle=i.ink,n.textAlign="left",n.textBaseline="middle",n.fillText(c.label,u.x+Math.round(u.w*.37),u.y+u.h*.53,u.w*.56)}}function Ah(n,e,t,i,s,r,o){const a=Math.round(16*r);if(n.save(),i||!t){const S=.5+.5*Math.sin(o*2.5);n.fillStyle=s.isCeramic?"rgba(90, 82, 74, 0.08)":"rgba(130, 100, 74, 0.12)",qe(n,e.x,e.y+4,e.w,e.h,a),n.fill();const v=n.createLinearGradient(0,e.y,0,e.y+e.h);s.isCeramic?(v.addColorStop(0,"rgba(255, 253, 249, 0.55)"),v.addColorStop(1,"rgba(228, 222, 212, 0.48)")):(v.addColorStop(0,"rgba(255, 255, 255, 0.56)"),v.addColorStop(1,"rgba(226, 220, 216, 0.44)")),n.fillStyle=v,qe(n,e.x,e.y,e.w,e.h,a),n.fill(),n.strokeStyle=s.isCeramic?"rgba(90, 84, 76, 0.36)":"rgba(255, 255, 255, 0.85)",n.lineWidth=s.isCeramic?1.2:1.6,s.isCeramic&&n.setLineDash([4,3]),n.stroke(),n.setLineDash([]);const _=Math.round(7*r);qe(n,e.x+_,e.y+_,e.w-_*2,e.h-_*2-10*r,Math.round(10*r)),n.fillStyle="rgba(190, 180, 170, 0.16)",n.fill(),u_(n,e.x+e.w*.5,e.y+e.h*.44,22*r,s.isCeramic?"#7F786F":"#8E8884");const C=14*r,E=e.x+e.w*.5,A=e.y+e.h-10*r;Mr(n,E,A,C*.65,"#FFFFFF",`rgba(242, 134, 68, ${.72+S*.18})`),n.restore();return}const l=s.blocks[t.color];n.fillStyle=s.isCeramic?"rgba(62, 52, 42, 0.18)":"rgba(125, 82, 48, 0.22)",qe(n,e.x,e.y+5*r,e.w,e.h,a),n.fill();const h=n.createLinearGradient(0,e.y,0,e.y+e.h);h.addColorStop(0,l.top),h.addColorStop(.55,l.base),h.addColorStop(1,l.right),n.fillStyle=h,qe(n,e.x,e.y,e.w,e.h,a),n.fill(),n.strokeStyle=t.color==="cream"||s.isCeramic?"rgba(80, 70, 60, 0.22)":l.rim,n.lineWidth=s.isCeramic?1.2:1.6,n.stroke();const c=Math.round(7*r),u=Math.round(20*r),d={x:e.x+c,y:e.y+c,w:e.w-c*2,h:Math.max(24,e.h-c-u)},f=n.createLinearGradient(0,d.y,0,d.y+d.h);f.addColorStop(0,l.right),f.addColorStop(.35,l.well),f.addColorStop(1,l.base),n.fillStyle=f,qe(n,d.x,d.y,d.w,d.h,Math.round(10*r)),n.fill();const y=Math.max(1,t.capacity),g=Math.max(0,Math.min(y,t.filled)),m=Math.min(d.w*.42,d.h*.66),p=d.y+d.h*.54;if(g===1?wn(n,d.x+d.w*.5,p,m,t.color,s):g===2?(wn(n,d.x+d.w*.32,p+1,m*.9,t.color,s),wn(n,d.x+d.w*.68,p+1,m*.9,t.color,s)):g>=3&&(wn(n,d.x+d.w*.5,p-m*.24,m*.78,t.color,s),wn(n,d.x+d.w*.29,p+m*.16,m*.78,t.color,s),wn(n,d.x+d.w*.71,p+m*.16,m*.78,t.color,s)),t.hammerDeduct>0){const S=e.x+e.w-11*r,v=e.y+11*r;n.fillStyle="#FFF7EA",n.beginPath(),n.arc(S,v,8.5*r,0,Math.PI*2),n.fill(),n.strokeStyle="#E06B3A",n.lineWidth=1.2,n.stroke(),n.beginPath(),n.moveTo(S-2.5*r,v-4*r),n.lineTo(S+1.5*r,v-.5*r),n.lineTo(S-1.2*r,v+1*r),n.lineTo(S+2*r,v+4.5*r),n.stroke()}Oe(n,13.5*r,"700"),n.fillStyle=l.text,n.textAlign="center",n.textBaseline="middle",n.fillText(`${g}/${y}`,e.x+e.w*.5,e.y+e.h-u*.48),n.restore()}function x_(n,e,t,i,s){const o=t.activeBoxSlots>=Xi||t.extraBoxCanUnlock||t.activeBoxes.length>=3?3:2,a=t.animTimeSec??0;for(let l=0;l<o;l++){const h=t.activeBoxes[l]??null,c=l===2&&t.activeBoxSlots<Xi&&!h,u=s?.boxBounces.find(f=>f.boxIndex===l),d=e.boxRects[l];if(u){const f=Math.min(1,u.age/u.duration),y=u.packed?.14:.085,g=1+Math.sin(f*Math.PI)*y,m=d.x+d.w*.5,p=d.y+d.h*.5;if(n.save(),n.translate(m,p),n.scale(g,g),n.translate(-m,-p),Ah(n,d,h,c,i,e.scale,a),u.packed){const S=(1-f)*.85,v=f*18*e.scale;qe(n,d.x-v,d.y-v,d.w+v*2,d.h+v*2,(16+f*8)*e.scale),n.strokeStyle=`rgba(255, 238, 178, ${S})`,n.lineWidth=(3.5*(1-f)+1)*e.scale,n.stroke()}n.restore()}else Ah(n,d,h,c,i,e.scale,a)}if(t.trayReserve.length>0){const l=e.reserveTrayRect;Ct(n,l,i,l.h*.5,"rgba(255,248,234,0.92)","rgba(246,227,204,0.92)","#E9B97E",1.2,2),Oe(n,10.5*e.scale,"700"),n.fillStyle="#9D6229",n.textAlign="left",n.textBaseline="middle";const h=Mt(t.locale??"en");n.fillText(h.reserveTray,l.x+12*e.scale,l.y+l.h*.52);const c=l.x+68*e.scale,u=20*e.scale;t.trayReserve.slice(0,5).forEach((d,f)=>{wn(n,c+f*u,l.y+l.h*.52,16*e.scale,d,i)})}}function b_(n,e,t,i){const s=e.dockTrayRect,r=e.scale,o=t.animTimeSec??0;n.save(),n.fillStyle=i.isCeramic?"rgba(60, 48, 36, 0.16)":"rgba(130, 88, 54, 0.18)",qe(n,s.x,s.y+5*r,s.w,s.h,18*r),n.fill();const a=n.createLinearGradient(0,s.y,0,s.y+s.h);if(a.addColorStop(0,i.trayTop),a.addColorStop(1,i.trayBot),n.fillStyle=a,qe(n,s.x,s.y,s.w,s.h,18*r),n.fill(),i.isCeramic){n.save(),qe(n,s.x,s.y,s.w,s.h,18*r),n.clip(),n.strokeStyle="rgba(145, 108, 62, 0.16)",n.lineWidth=1;for(let c=s.y+6;c<s.y+s.h;c+=7)n.beginPath(),n.moveTo(s.x,c),n.bezierCurveTo(s.x+s.w*.3,c+1.5,s.x+s.w*.7,c-1.5,s.x+s.w,c+.5),n.stroke();n.restore()}n.strokeStyle=i.trayBorder,n.lineWidth=i.isCeramic?1.4:1.8,qe(n,s.x,s.y,s.w,s.h,18*r),n.stroke();const l=t.dock.length===t.dockSlots-1&&t.dockSlots>=2,h=.5+.5*Math.sin(o*6);for(let c=0;c<e.dockSlotCountDrawn;c++){const u=e.dockSlotRects[c],d=c===Nn-1&&t.dockSlots<Nn,f=l&&c===t.dockSlots-1&&!d;if(qe(n,u.x,u.y,u.w,u.h,Math.round(10*r)),d){n.fillStyle=i.isCeramic?"rgba(130, 105, 72, 0.22)":"rgba(220, 204, 188, 0.45)",n.fill(),n.strokeStyle=i.isCeramic?"rgba(110, 82, 46, 0.42)":"rgba(190, 160, 132, 0.65)",n.lineWidth=1.4,n.setLineDash([4,3]),n.stroke(),n.setLineDash([]);const g=u.x+u.w*.5,m=u.y+u.h*.44;n.strokeStyle=i.isCeramic?"#6A5337":"#A48264",n.lineWidth=2.2,n.lineCap="round",n.beginPath(),n.moveTo(g-7*r,m),n.lineTo(g+7*r,m),n.moveTo(g,m-7*r),n.lineTo(g,m+7*r),n.stroke(),Mr(n,g,u.y+u.h*.78,7.5*r,"#FFFFFF","rgba(242,134,68,0.85)");continue}n.fillStyle=f?`rgba(255, 226, 174, ${.42+h*.28})`:i.slotBg,n.fill(),f?(n.strokeStyle=`rgba(244, 158, 56, ${.58+h*.42})`,n.lineWidth=2,n.setLineDash([5,3]),n.stroke(),n.setLineDash([])):(n.strokeStyle=i.slotBorder,n.lineWidth=1,n.stroke());const y=t.dock[c];y&&wn(n,u.x+u.w*.5,u.y+u.h*.52,u.w*.66,y,i)}n.restore()}function w_(n,e,t,i,s,r,o){const{cx:a,cy:l,radius:h}=e,c=!!t?.active,u=!!t?.pulse,d=!!t?.disabled,f=t?.count??0,y=t?.freeLeft??0,g=e.id==="xray"&&c,m=e.id==="magnet"&&u;if(n.save(),m||g||e.id==="hammer"&&c){const E=.5+.5*Math.sin(r*5.6),A=g?"74, 190, 224":"248, 178, 66",w=h+(6+E*6)*s,M=n.createRadialGradient(a,l,h*.72,a,l,w);M.addColorStop(0,`rgba(${A}, ${.55+E*.25})`),M.addColorStop(1,`rgba(${A}, 0)`),n.fillStyle=M,n.beginPath(),n.arc(a,l,w,0,Math.PI*2),n.fill(),n.strokeStyle=g?"#45B8DC":"#F6B244",n.lineWidth=2.4,n.beginPath(),n.arc(a,l,h+2.5*s,0,Math.PI*2),n.stroke()}n.fillStyle=i.shadow,n.beginPath(),n.arc(a,l+4*s,h,0,Math.PI*2),n.fill();const p=n.createLinearGradient(0,l-h,0,l+h);p.addColorStop(0,i.pillBgTop),p.addColorStop(1,i.pillBgBot),n.fillStyle=d?"rgba(235, 228, 220, 0.75)":p,n.beginPath(),n.arc(a,l,h,0,Math.PI*2),n.fill(),n.strokeStyle=i.isCeramic?i.pillBorder:g?"#63CBE8":m?"#F7BA55":i.pillBorder,n.lineWidth=i.isCeramic?1.35:1.8,n.stroke();const S=d?"rgba(130, 112, 98, 0.45)":g?"#2C8EB0":i.ink,v=h*1.15;e.id==="undo"?d_(n,a,l,v,S):e.id==="magnet"?f_(n,a,l,v,S,!i.isCeramic&&(u||f>0||c)):e.id==="hammer"?ed(n,a,l,v,S,i.isCeramic):td(n,a,l,v,S,i.isCeramic);const _=a+h*.68,C=l-h*.64;if(n.save(),d&&(n.globalAlpha=.42),e.id==="xray"&&t?.cooldownSec&&t.cooldownSec>0)qe(n,_-12*s,C-9*s,24*s,18*s,9*s),n.fillStyle="#3BA5C8",n.fill(),Oe(n,10*s,"700"),n.fillStyle="#FFFFFF",n.textAlign="center",n.textBaseline="middle",n.fillText(`${Math.ceil(t.cooldownSec)}s`,_,C+.5);else if(f+y>0){const E=f+y;n.fillStyle=d?"#9AA9A2":y>0?"#5EB497":"#F38B4B",n.beginPath(),n.arc(_,C,9.2*s,0,Math.PI*2),n.fill(),n.strokeStyle="#FFFFFF",n.lineWidth=1.4,n.stroke(),Oe(n,10.5*s,"700"),n.fillStyle="#FFFFFF",n.textAlign="center",n.textBaseline="middle",n.fillText(String(E),_,C+.5)}else(e.id!=="undo"||!d)&&Mr(n,_,C,9.5*s,"#FFFFFF","#F28A48");n.restore(),Oe(n,12.5*s,i.isCeramic?"500":"600"),n.fillStyle=d?i.inkSoft:i.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(Cv(e.id,o),a,e.labelY),n.restore()}function T_(n,e,t,i){const s=e.scale,r=Mt(t.locale??"en"),o=e.rotate90Btn;n.save(),n.fillStyle=i.shadow,n.beginPath(),n.arc(o.cx,o.cy+3*s,o.r,0,Math.PI*2),n.fill();const a=n.createLinearGradient(0,o.cy-o.r,0,o.cy+o.r);if(a.addColorStop(0,i.pillBgTop),a.addColorStop(1,i.pillBgBot),n.fillStyle=a,n.beginPath(),n.arc(o.cx,o.cy,o.r,0,Math.PI*2),n.fill(),n.strokeStyle=i.pillBorder,n.lineWidth=i.pillStrokeW,n.stroke(),Oe(n,11.5*s,"700"),n.fillStyle=i.ink,n.textAlign="center",n.textBaseline="middle",n.fillText("90°",o.cx+1,o.cy-2*s),g_(n,o.cx,o.cy+1*s,o.r*.72,i.ink),n.restore(),t.hammerAiming){const l=e.statusBannerRect;Ct(n,l,i,l.h*.5,"#FFF5E2","#FBE0B6","#EFA14C",1.6,2),ed(n,l.x+16*s,l.y+l.h*.5,14*s,"#C86A28",!1),Oe(n,11.5*s,"700"),n.fillStyle="#7A4319",n.textAlign="left",n.textBaseline="middle",n.fillText(r.hammerPrompt,l.x+28*s,l.y+l.h*.52,l.w-38*s);const h=e.cancelHammerRect;qe(n,h.x,h.y,h.w,h.h,h.h*.5),n.fillStyle="#FFFFFF",n.fill(),n.strokeStyle="#DF8F48",n.lineWidth=1.2,n.stroke(),Oe(n,11*s,"700"),n.fillStyle="#C86A28",n.textAlign="center",n.textBaseline="middle",n.fillText(r.cancel,h.x+h.w*.5,h.y+h.h*.53)}else if(t.xrayRemainingSec>0){const l=e.statusBannerRect;Ct(n,l,i,l.h*.5,"#E9F8FC","#CDEEF8","#5BBEDB",1.5,2),td(n,l.x+18*s,l.y+l.h*.5,14*s,"#2587A8",!1),Oe(n,11.5*s,"700"),n.fillStyle="#1E6F8B",n.textAlign="left",n.textBaseline="middle",n.fillText(r.xrayBanner(Math.ceil(t.xrayRemainingSec)),l.x+32*s,l.y+l.h*.52)}else if(e.sidebarBtnRect){const l=e.sidebarBtnRect;Ct(n,l,i,l.h*.5,t.sidebarClaimedToday?"#F5EEE5":"#FFF4DC",t.sidebarClaimedToday?"#E6DBD0":"#FBD999",t.sidebarClaimedToday?"#D3C2B0":"#EFA443",1.4,2),m_(n,l.x+16*s,l.y+l.h*.5,14*s,"#F57A5C","#FFE499"),Oe(n,10.5*s,"700"),n.fillStyle="#7A461C",n.textAlign="left",n.textBaseline="middle",n.fillText(t.sidebarClaimedToday?r.sidebarClaimed:r.sidebarClaim,l.x+28*s,l.y+l.h*.53,l.w-36*s)}if(t.toastText){const l=e.toastRect,h=t.toastTone??"info",c=h==="warn"?"#FFF1E6":h==="success"?"#E9FBF2":"#FFFDF9",u=h==="warn"?"#FCE0CC":h==="success"?"#D3F4E4":"#F2E8DC",d=h==="warn"?"#EA9A64":h==="success"?"#6AC3A1":"#DFCFC0";Ct(n,l,i,l.h*.5,c,u,d,1.3,2),Oe(n,11.5*s,"600"),n.fillStyle=h==="warn"?"#8C431C":h==="success"?"#2B6E54":i.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(t.toastText,l.x+l.w*.5,l.y+l.h*.52,l.w-18*s)}if(t.guide?.visible){let l=e.anchors.stageCenter.x*e.width,h=e.anchors.stageCenter.y*e.height;t.guide.targetNorm?(l=t.guide.targetNorm.x*e.width,h=t.guide.targetNorm.y*e.height):t.guide.targetPx&&(l=t.guide.targetPx.x,h=t.guide.targetPx.y),M_(n,l,h,t.animTimeSec??0,s)}}function pi(n,e,t,i){const s=e.rect,r=s.h*.5;if(n.save(),e.disabled){qe(n,s.x,s.y,s.w,s.h,r),n.fillStyle="#E6DDD3",n.fill(),Oe(n,13*i,"600"),n.fillStyle="#9D8E80",n.textAlign="center",n.textBaseline="middle",n.fillText(e.label,s.x+s.w*.5,s.y+s.h*.52,s.w-14*i),n.restore();return}if(e.variant==="primary"||e.variant==="video"){n.fillStyle="rgba(182, 92, 42, 0.24)",qe(n,s.x,s.y+4*i,s.w,s.h,r),n.fill();const o=n.createLinearGradient(0,s.y,0,s.y+s.h);o.addColorStop(0,t.accentStart),o.addColorStop(1,t.accentEnd),n.fillStyle=o,qe(n,s.x,s.y,s.w,s.h,r),n.fill(),n.strokeStyle="rgba(255, 240, 220, 0.65)",n.lineWidth=1.4,n.stroke();const a=s.x+s.w*.5,l=s.y+(e.subLabel?s.h*.38:s.h*.52);if(Oe(n,14*i,"700"),n.fillStyle=t.accentInk,n.textAlign="center",n.textBaseline="middle",e.variant==="video"){const h=n.measureText(e.label).width;Mr(n,a-Math.min(h,s.w-30*i)*.5-12*i,l,10*i,"#FFFFFF"),n.fillText(e.label,a+10*i,l,s.w-30*i)}else n.fillText(e.label,a,l,s.w-14*i);e.subLabel&&(Oe(n,10.5*i,"500"),n.fillStyle="rgba(255, 252, 246, 0.9)",n.fillText(e.subLabel,a,s.y+s.h*.72,s.w-14*i))}else if(e.variant==="chip"){const o=!!e.active;Ct(n,s,t,12*i,o?t.accentStart:t.pillBgTop,o?t.accentEnd:t.pillBgBot,o?"rgba(255,255,255,0.6)":t.pillBorder,1.3,o?2:1),Oe(n,11.5*i,o?"700":"600"),n.fillStyle=o?t.accentInk:t.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(e.label,s.x+s.w*.5,s.y+s.h*.52,s.w-14*i)}else if(e.variant==="secondary"){Ct(n,s,t,r,"#FFF7E8","#F8E3C0","#EAB165",1.4,2),Oe(n,12.5*i,"700"),n.fillStyle="#8A5121",n.textAlign="center",n.textBaseline="middle";const o=n.measureText(e.label).width;Mr(n,s.x+s.w*.5-Math.min(o,s.w-30*i)*.5-10*i,s.y+s.h*.52,9*i,"#C86A28"),n.fillText(e.label,s.x+s.w*.5+8*i,s.y+s.h*.52,s.w-30*i)}else Ct(n,s,t,r,t.pillBgTop,t.pillBgBot,t.isCeramic?t.pillBorder:"#D9C5B0",1.4,2),Oe(n,13*i,"600"),n.fillStyle=t.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(e.label,s.x+s.w*.5,s.y+s.h*.52,s.w-14*i);n.restore()}function Zl(n,e,t){const i=e.x+e.w*.5,s=e.y+e.h*.5;n.save(),n.fillStyle=t.isCeramic?"rgba(80,72,62,0.08)":"rgba(130,96,68,0.12)",n.beginPath(),n.arc(i,s,e.w*.44,0,Math.PI*2),n.fill(),p_(n,i,s,e.w*.44,t.inkSoft),n.restore()}function E_(n,e,t,i,s){const r=e.scale,o=t.cardRect;n.save(),n.fillStyle=s.scrim,n.fillRect(0,0,e.width,e.height),Ct(n,o,s,24*r,s.cardBg,s.pillBgBot,s.cardBorder,1.8,8),Zl(n,t.closeBtnRect,s);const a=o.x+o.w*.5,l=o.y+52*r;n.fillStyle="rgba(248, 178, 66, 0.2)",n.beginPath(),n.arc(a,l,30*r,0,Math.PI*2),n.fill(),wn(n,a-12*r,l+6*r,20*r,"tangerine",s),wn(n,a+12*r,l+6*r,20*r,"butter",s),wn(n,a,l-8*r,20*r,"sky",s),Oe(n,20*r,"700"),n.fillStyle=s.ink,n.textAlign="center",n.textBaseline="middle";const h=Mt(i.locale??"en");n.fillText(h.dockFullTitle,a,o.y+102*r);const c=Math.round(i.dockFull?.progressPct??i.progressPct),d=(i.dockFull?.revivesLeft??Math.max(0,i.revivesMax-i.revivesUsed))>0?h.dockFullSubRevive(c):h.dockFullSubNoRevive(c,!!i.dockFull?.canExpandSlot);Oe(n,12.5*r,"500"),n.fillStyle=s.inkSoft,n.fillText(d,a,o.y+128*r,o.w-32*r);const f=Math.min(6,i.dock.length),y=34*r,g=a-(f-1)*y*.5,m=o.y+168*r;for(let p=0;p<f;p++)wn(n,g+p*y,m,26*r,i.dock[p],s);for(const p of t.buttons)pi(n,p,s,r);n.restore()}function C_(n,e,t,i){const s=e.winLayout,r=t.win;if(!s||!r)return;const o=e.scale,a=$l.get(r.toyId),l=t.animTimeSec??0;n.save();const h=s.topBannerRect,c=h.x+h.w*.5,u=Math.round(160*o),d=Math.round(28*o),f={x:c-u*.5,y:h.y+4*o,w:u,h:d},y=n.createLinearGradient(f.x,0,f.x+f.w,0);y.addColorStop(0,"#FFAE55"),y.addColorStop(1,"#F27947"),qe(n,f.x,f.y,f.w,f.h,d*.5),n.fillStyle=y,n.fill(),n.strokeStyle="#FFF3DC",n.lineWidth=1.4,n.stroke(),Oe(n,12.5*o,"700"),n.fillStyle="#FFFFFF",n.textAlign="center",n.textBaseline="middle";const g=t.locale??"en",m=Mt(g);n.fillText(r.mode==="daily"?m.winBadgeDaily:r.isNewToy?m.winBadgeNew:m.winBadgeDone,c,f.y+d*.52);const p=.7+.3*Math.sin(l*4.5);ti(n,f.x-16*o,f.y+12*o,9*o*p,"#F7BD52"),ti(n,f.x+f.w+16*o,f.y+14*o,9*o*p,"#F7BD52"),Oe(n,24*o,"700"),n.fillStyle=i.ink,n.fillText(a?Ro(a,g):r.toyId,c,f.y+d+24*o);const S=Yl(r.dailyClearRateLabel??"4.2%"),v=r.mode==="daily"?m.winInfoDaily(S,Math.round(r.elapsedSec),r.rankPercentile??92):m.winInfoCampaign(qu(a?.rarity??"common",g),Math.round(r.elapsedSec),r.starCoinsEarned);Oe(n,11.5*o,"600"),n.fillStyle=i.inkSoft,n.fillText(v,c,f.y+d+52*o,h.w-12*o);const _=s.bottomPanelRect;Ct(n,_,i,24*o,"rgba(255, 250, 243, 0.88)","rgba(244, 232, 218, 0.90)",i.cardBorder,1.5,5),pi(n,{rect:s.shareBtnRect,label:m.winShare,variant:"outline"},i,o),pi(n,{rect:s.doubleBtnRect,label:r.doubleCoinsClaimed?m.winDoubleClaimed:m.winDouble,variant:r.doubleCoinsClaimed?"outline":"secondary",disabled:r.doubleCoinsClaimed},i,o),pi(n,{rect:s.collectBtnRect,label:m.winShelf,variant:"outline"},i,o),pi(n,{rect:s.nextBtnRect,label:r.mode==="daily"?m.winBackCampaign:m.winNextLevel,variant:"primary"},i,o),n.restore()}function A_(n,e,t,i){const s=e.showcaseLayout,r=t.showcase;if(!s||!r)return;const o=e.scale,a=new Set(r.unlockedToyIds),l=$l.get(r.selectedToyId)??At[0],h=a.has(l.id),c=t.locale??"en",u=Mt(c);n.save(),Ct(n,s.backBtnRect,i,s.backBtnRect.h*.5,void 0,void 0,void 0,void 0,2),xa(n,s.backBtnRect.x+s.backBtnRect.w*.5,s.backBtnRect.y+s.backBtnRect.h*.5,16*o,i.ink),Ct(n,s.titlePillRect,i,s.titlePillRect.h*.5,void 0,void 0,void 0,void 0,2),Oe(n,14*o,"700"),n.fillStyle=i.ink,n.textAlign="left",n.textBaseline="middle",n.fillText(u.shelfTitle,s.titlePillRect.x+14*o,s.titlePillRect.y+s.titlePillRect.h*.52);const d=`${r.unlockedToyIds.length} / ${At.length}`,f=Math.round(58*o),y={x:s.titlePillRect.x+s.titlePillRect.w-f-6*o,y:s.titlePillRect.y+5*o,w:f,h:s.titlePillRect.h-10*o};qe(n,y.x,y.y,y.w,y.h,y.h*.5),n.fillStyle=i.isCeramic?"#E5DCD1":"#FCE8D2",n.fill(),Oe(n,11.5*o,"700"),n.fillStyle=i.isCeramic?i.ink:"#D66D2E",n.textAlign="center",n.fillText(d,y.x+y.w*.5,y.y+y.h*.54);for(const v of s.filterRects){const _=r.filter===v.filter;Ct(n,v.rect,i,v.rect.h*.5,_?i.accentStart:i.pillBgTop,_?i.accentEnd:i.pillBgBot,_?"rgba(255,255,255,0.65)":i.pillBorder,1.2,_?2:1),Oe(n,11.5*o,_?"700":"600"),n.fillStyle=_?i.accentInk:i.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(v.label,v.rect.x+v.rect.w*.5,v.rect.y+v.rect.h*.52)}if(s.pagerPillRect&&s.prevPageRect&&s.nextPageRect){const v=s.pagerPillRect;Ct(n,v,i,v.h*.5,i.cardBg,i.pillBgBot,i.cardBorder,1.3,2),xa(n,s.prevPageRect.x+s.prevPageRect.w*.48,s.prevPageRect.y+s.prevPageRect.h*.5,11.5*o,i.ink,!1),xa(n,s.nextPageRect.x+s.nextPageRect.w*.52,s.nextPageRect.y+s.nextPageRect.h*.5,11.5*o,i.ink,!0),Oe(n,11.5*o,"700"),n.fillStyle=i.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(`${(r.pageIndex??0)+1} / ${r.pageCount??1}`,v.x+v.w*.5,v.y+v.h*.53)}const g=s.cardRect;Ct(n,g,i,20*o,i.cardBg,i.pillBgBot,i.cardBorder,1.5,5);const m=g.x+14*o;Oe(n,16*o,"700"),n.fillStyle=i.ink,n.textAlign="left",n.textBaseline="middle",n.fillText(Ro(l,c),m,g.y+22*o,g.w-94*o);const p=h?u.shelfUnlockedHint(Ev(l,c)):l.unlockSource==="campaign"?u.shelfCampaignHint(l.unlockTarget):u.shelfDailyHint(l.unlockTarget);Oe(n,11*o,"500"),n.fillStyle=h?"#4C987D":i.inkSoft,n.fillText(`${qu(l.rarity,c)} · ${p}`,m,g.y+42*o,g.w-94*o),s.shareBtnRect&&pi(n,{rect:s.shareBtnRect,label:u.posterBtn,variant:"outline"},i,o*.85),n.strokeStyle=i.isCeramic?"rgba(80,72,62,0.16)":"rgba(170,136,104,0.22)",n.lineWidth=1,n.beginPath(),n.moveTo(g.x+12*o,g.y+56*o),n.lineTo(g.x+g.w-12*o,g.y+56*o),n.stroke(),Oe(n,10.5*o,"600"),n.fillStyle=i.inkSoft,n.textAlign="left",n.fillText(u.themeSection,m,g.y+72*o,g.w-110*o),Qu(n,g.x+g.w-58*o,g.y+72*o,7.2*o),Oe(n,11*o,"700"),n.fillStyle=i.ink,n.textAlign="left",n.fillText(String(r.starCoins),g.x+g.w-47*o,g.y+73*o);const S=(v,_,C,E)=>{const A=r.activeTheme===_,w=r.unlockedThemes.includes(_),M=r.themeCosts[_];Ct(n,v,i,14*o,A?"#FFFDF8":"rgba(244,237,228,0.85)",A?"#FCEFD9":"rgba(232,223,212,0.85)",A?"#F28B4B":i.isCeramic?"rgba(80,72,62,0.3)":"rgba(190,165,140,0.45)",A?2.2:1.2,A?2:1),E.forEach((R,L)=>{n.fillStyle=R,n.beginPath(),n.arc(v.x+14*o+L*10*o,v.y+v.h*.5,4.2*o,0,Math.PI*2),n.fill()}),Oe(n,12*o,"700"),n.fillStyle=i.ink,n.textAlign="left",n.fillText(C,v.x+48*o,v.y+v.h*.36),Oe(n,10*o,"600"),n.fillStyle=A?"#E17232":i.inkSoft;const x=A?u.themeInUse:w?u.themeSwitch:u.themeUnlockCost(M);n.fillText(x,v.x+48*o,v.y+v.h*.68,v.w-56*o)};S(s.themeARect,"theme_blindbox",u.themeStyleA,["#F58B4B","#6EC6A8","#F6D265"]),S(s.themeBRect,"theme_ceramic",u.themeStyleB,["#C76F57","#7F9E8F","#D9B282"]),n.restore()}function R_(n,e,t,i,s){const r=e.scale,o=t.cardRect,a=i.daily;n.save(),n.fillStyle=s.scrim,n.fillRect(0,0,e.width,e.height),Ct(n,o,s,24*r,s.cardBg,s.pillBgBot,s.cardBorder,1.8,8),Zl(n,t.closeBtnRect,s);const l=o.x+o.w*.5,h=Math.round(186*r),c=Math.round(34*r),u=n.createLinearGradient(l-h*.5,0,l+h*.5,0);u.addColorStop(0,"#F57A5C"),u.addColorStop(1,"#F5A558"),qe(n,l-h*.5,o.y+24*r,h,c,c*.5),n.fillStyle=u,n.fill(),n.strokeStyle="#FFE3A3",n.lineWidth=1.6,n.stroke(),Oe(n,14.5*r,"700"),n.fillStyle="#FFFFFF",n.textAlign="center",n.textBaseline="middle";const d=i.locale??"en",f=Mt(d);n.fillText(f.dailyTitle,l,o.y+24*r+c*.52),Oe(n,12.5*r,"600"),n.fillStyle=s.inkSoft,n.fillText(a?.dateKey??i.dailyDateKey??f.dailySubtitleFallback,l,o.y+76*r);const y=o.x+22*r,g=(o.w-44*r-10*r)*.5,m=56*r,p=Yl(a?.clearRateLabel??i.dailyClearRateLabel??"4.2%");[{label:f.dailyStatRate,val:p,accent:"#E06B3A"},{label:f.dailyStatStatus,val:a?.clearedToday?f.dailyBest(Math.round(a.bestTimeSec??0)):f.dailyReady,accent:"#4C987D"},{label:f.dailyStatClears,val:f.dailyClearsVal(a?.totalDailyClears??0),accent:s.ink},{label:f.dailyStatRank,val:a?.rankPercentile?`${a.rankPercentile}%`:f.dailyRankPending,accent:"#D88D2A"}].forEach((_,C)=>{const E=C%2,A=Math.floor(C/2),w=y+E*(g+10*r),M=o.y+98*r+A*(m+10*r);qe(n,w,M,g,m,14*r),n.fillStyle="rgba(240, 229, 214, 0.56)",n.fill(),Oe(n,10.5*r,"600"),n.fillStyle=s.inkSoft,n.fillText(_.label,w+g*.5,M+18*r),Oe(n,16*r,"700"),n.fillStyle=_.accent,n.fillText(_.val,w+g*.5,M+39*r)});const v=a?.rewardToyId?$l.get(a.rewardToyId):null;Oe(n,11.5*r,"600"),n.fillStyle=s.inkSoft,n.fillText(v?f.dailyRewardToy(Ro(v,d)):f.dailyRewardDefault,l,o.y+236*r,o.w-32*r);for(const _ of t.buttons)pi(n,_,s,r);n.restore()}function P_(n,e,t,i,s){const r=e.scale,o=t.cardRect;n.save(),n.fillStyle=s.scrim,n.fillRect(0,0,e.width,e.height),Ct(n,o,s,24*r,s.cardBg,s.pillBgBot,s.cardBorder,1.8,8),Zl(n,t.closeBtnRect,s);const a=i.locale??"en",l=Mt(a);Oe(n,19*r,"700"),n.fillStyle=s.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(l.settingsTitle,o.x+o.w*.5,o.y+30*r);const h=o.x+22*r;n.textAlign="left",Oe(n,11.5*r,"600"),n.fillStyle=s.inkSoft,n.fillText(l.settingsAudio,h,o.y+50*r),n.fillText(l.settingsQuality,h,o.y+109*r),n.fillText(l.settingsTheme,h,o.y+168*r),n.fillText(l.settingsLang,h,o.y+227*r);const c={x:o.x+20*r,y:o.y+331*r,w:o.w-40*r,h:Math.max(92*r,o.h-351*r)};qe(n,c.x,c.y,c.w,c.h,14*r),n.fillStyle="rgba(235, 226, 214, 0.55)",n.fill(),n.strokeStyle="rgba(160, 138, 116, 0.25)",n.lineWidth=1,n.stroke(),Oe(n,11.5*r,"700"),n.fillStyle=s.ink,n.textAlign="left",n.fillText(l.privacyHeading,c.x+12*r,c.y+18*r),Oe(n,10.5*r,"500"),n.fillStyle=s.inkSoft,l.privacyLines.forEach((u,d)=>{n.fillText(u,c.x+12*r,c.y+38*r+d*15*r,c.w-24*r)}),i.settings?.privacyAccepted!==!1&&(Oe(n,10.5*r,"600"),n.fillStyle="#4C987D",n.textAlign="right",n.fillText(l.privacyAccepted,c.x+c.w-12*r,c.y+c.h-15*r));for(const u of t.buttons)pi(n,u,s,r);n.restore()}function F_(n,e,t,i){if(!i||i.callouts.length===0)return;const s=e.scale;for(const r of i.callouts){const o=Math.min(1,r.age/r.duration),a=Math.min(1,o/.22),l=1.70158,h=1+(l+1)*Math.pow(a-1,3)+l*Math.pow(a-1,2),c=o<.72?1:Math.max(0,1-(o-.72)/.28),u=o*44*s,d=r.nx*e.width,f=r.ny*e.height-u,y=r.tone==="chain3",g=r.tone==="pack",m=y?"#FF8B3D":g?"#55B994":"#FFB94A",p=y?"#F2564A":g?"#3A9A78":"#F28B3B";n.save(),n.globalAlpha=c,n.translate(d,f),n.scale(Math.max(.2,h),Math.max(.2,h)),Oe(n,(y?18:15.5)*s,"700");const v=n.measureText(r.text).width+38*s,_=(y?38:33)*s;n.fillStyle=y?"rgba(242, 92, 60, 0.28)":"rgba(130, 82, 34, 0.22)",qe(n,-v*.5,-_*.5+3*s,v,_,_*.5),n.fill();const C=n.createLinearGradient(0,-_*.5,0,_*.5);C.addColorStop(0,m),C.addColorStop(1,p),n.fillStyle=C,qe(n,-v*.5,-_*.5,v,_,_*.5),n.fill(),n.strokeStyle=t.isCeramic?"#FFFDF8":"rgba(255, 255, 255, 0.94)",n.lineWidth=2*s,n.stroke(),ti(n,-v*.5+12*s,-2*s,6.5*s,"#FFF5B8"),ti(n,v*.5-12*s,2*s,5.5*s,"#FFF5B8"),n.fillStyle="#FFFFFF",n.textAlign="center",n.textBaseline="middle",n.fillText(r.text,0,1*s),n.restore()}}function D_(n,e,t,i){const s=h_(t.theme);if(n.clearRect(0,0,e.width,e.height),t.screen==="playing"||t.screen==="dock_full"||t.screen==="daily_intro"||t.screen==="settings"){S_(n,e,t,s),x_(n,e,t,s,i),b_(n,e,t,s);const r=new Map(t.powerUps.map(a=>[a.id,a])),o=t.animTimeSec??0;for(const a of e.powerUps)w_(n,a,r.get(a.id),s,e.scale,o,t.locale??"en");t.screen==="playing"&&(T_(n,e,t,s),F_(n,e,s,i))}t.screen==="dock_full"&&e.dockFullLayout?E_(n,e,e.dockFullLayout,t,s):t.screen==="win_unbox"?C_(n,e,t,s):t.screen==="showcase"?A_(n,e,t,s):t.screen==="daily_intro"&&e.dailyLayout?R_(n,e,e.dailyLayout,t,s):t.screen==="settings"&&e.settingsLayout&&P_(n,e,e.settingsLayout,t,s)}function Rh(n,e,t){const i=n.activeBoxes.map(d=>`${d.id}:${d.color}:${d.filled}/${d.capacity}:${d.hammerDeduct}`).join(","),s=n.dock.join(","),r=n.trayReserve.join(","),o=n.powerUps.map(d=>`${d.id}:${d.count}:${d.freeLeft??0}:${d.active?1:0}:${d.pulse?1:0}:${d.disabled?1:0}:${Math.ceil(d.cooldownSec??0)}`).join(","),a=n.guide?.visible?`${n.guide.targetNorm?.x.toFixed(3)??""},${n.guide.targetNorm?.y.toFixed(3)??""}|${n.guide.targetPx?.x??""},${n.guide.targetPx?.y??""}`:"0",l=n.win?`${n.win.toyId}:${n.win.isNewToy?1:0}:${n.win.doubleCoinsClaimed?1:0}:${n.win.starCoinsEarned}:${Math.round(n.win.elapsedSec)}:${n.win.rankPercentile??""}:${n.win.dailyClearRateLabel??""}`:"",h=n.showcase?`${n.showcase.filter}:${n.showcase.selectedToyId}:${n.showcase.unlockedToyIds.length}:${n.showcase.activeTheme}:${n.showcase.unlockedThemes.join(".")}:${n.showcase.starCoins}:${n.showcase.pageIndex??0}`:"",c=n.daily?`${n.daily.dateKey}:${n.daily.clearedToday?1:0}:${n.daily.totalDailyClears}:${n.daily.bestTimeSec??""}:${n.daily.rankPercentile??""}`:"",u=n.settings?`${n.settings.sound?1:0}${n.settings.music?1:0}${n.settings.haptic?1:0}:${n.settings.quality}:${n.settings.activeTheme}:${n.settings.unlockedThemes.join(".")}:${n.settings.privacyAccepted?1:0}`:"";return[e.width,e.height,e.safeTop,e.safeBottom,e.capsuleRect.left,e.capsuleRect.top,e.capsuleRect.width,e.capsuleRect.height,t.toFixed(2),n.screen,n.theme,n.levelNumber,n.mode,n.dailyDateKey??"",n.dailyClearRateLabel??"",Math.round(n.progressPct),n.remainingUnits,n.totalUnits,n.starCoins,n.combo,n.unlockedToyCount,n.totalToyCount,n.activeBoxSlots,n.extraBoxCanUnlock?1:0,n.dockSlots,n.extraSlotCanUnlock?1:0,n.hammerAiming?1:0,Math.ceil(n.xrayRemainingSec),n.revivesUsed,n.revivesMax,n.sidebarAvailable?1:0,n.sidebarClaimedToday?1:0,n.toastText??"",n.toastTone??"",i,s,r,o,a,l,h,c,u].join("|")}function I_(n){return!!(n.guide?.visible||n.hammerAiming||n.xrayRemainingSec>0||n.screen==="win_unbox"||n.dock.length===n.dockSlots-1&&n.dockSlots>=2||n.powerUps.some(e=>e.pulse||e.active)||n.extraBoxCanUnlock&&n.activeBoxSlots<3)}class L_{constructor(e){if(this.vm=null,this.layout=null,this.lastFingerprint="",this.dirty=!1,this.animTimeSec=0,this.animAccumSec=0,this.uploadCount=0,this.callouts=[],this.boxBounces=[],this.disposed=!1,this.texture=null,this.hudScene=null,this.hudCamera=null,this.quadGeo=null,this.quadMat=null,this.mode=e.mode,this.safeArea=e.safeArea,this.dpr=Math.min(Math.max(1,e.pixelRatio??1),2),e.canvas)this.canvas=e.canvas;else if(e.createCanvas)this.canvas=e.createCanvas();else if(typeof document<"u")this.canvas=document.createElement("canvas");else throw new Error("HudBridge requires a canvas or createCanvas factory outside DOM");if(this.ctx=this.canvas.getContext("2d"),this.resizeCanvasBuffer(),this.mode==="texture"){this.texture=new Uu(this.canvas),this.texture.colorSpace=en,this.texture.generateMipmaps=!1,this.texture.minFilter=mn,this.texture.magFilter=mn,this.hudScene=new Co,this.hudCamera=new Ul(-1,1,1,-1,0,1),this.quadGeo=new yn(2,2),this.quadMat=new Zt({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1});const t=new Ke(this.quadGeo,this.quadMat);this.hudScene.add(t)}}resize(e,t){this.disposed||(this.safeArea=e,typeof t=="number"&&Number.isFinite(t)&&(this.dpr=Math.min(Math.max(1,t),2)),this.resizeCanvasBuffer(),this.vm&&(this.layout=Sa(this.safeArea,this.vm),this.lastFingerprint=Rh(this.vm,this.safeArea,this.dpr),this.markDirtyAndRepaint()))}update(e){if(this.disposed)return;const t=Rh(e,this.safeArea,this.dpr);this.vm=e,(!this.layout||t!==this.lastFingerprint)&&(this.layout=Sa(this.safeArea,e),this.lastFingerprint=t,this.markDirtyAndRepaint())}pushCallout(e,t,i,s){this.disposed||(this.callouts.length>=4&&this.callouts.shift(),this.callouts.push({text:e,nx:Math.max(.16,Math.min(.84,t)),ny:Math.max(.18,Math.min(.76,i)),tone:s,age:0,duration:s==="chain3"?1.05:.88}),this.markDirtyAndRepaint())}triggerBoxPop(e,t){this.disposed||(this.boxBounces=this.boxBounces.filter(i=>i.boxIndex!==e),this.boxBounces.push({boxIndex:e,packed:t,age:0,duration:t?.36:.24}),this.markDirtyAndRepaint())}clearTransientEffects(){this.disposed||this.callouts.length===0&&this.boxBounces.length===0||(this.callouts=[],this.boxBounces=[],this.markDirtyAndRepaint())}tick(e){if(this.disposed||!this.vm||!this.layout)return!1;const t=Math.max(0,Math.min(e,.1)),i=this.callouts.length>0||this.boxBounces.length>0,s=I_(this.vm);if(!i&&!s)return!1;this.animTimeSec+=t,this.animAccumSec+=t,i&&(this.callouts=this.callouts.filter(a=>(a.age+=t,a.age<a.duration)),this.boxBounces=this.boxBounces.filter(a=>(a.age+=t,a.age<a.duration)));const r=i&&this.callouts.length===0&&this.boxBounces.length===0,o=i?this.mode==="texture"?.033:.016:this.mode==="texture"?.05:.033;return!r&&this.animAccumSec<o?!1:(this.animAccumSec=0,this.markDirtyAndRepaint(),!0)}renderOverlay(e){if(this.disposed||this.mode!=="texture"||!this.texture||!this.hudScene||!this.hudCamera)return;this.dirty&&(this.texture.needsUpdate=!0,this.dirty=!1,this.uploadCount+=1);const t=e.autoClear;e.autoClear=!1,e.render(this.hudScene,this.hudCamera),e.autoClear=t}getTexture(){return this.texture}isDirty(){return this.dirty}getUploadCount(){return this.uploadCount}getLayout(){return this.layout}getAnchors(){if(!this.layout){const e={screen:"playing",theme:"theme_blindbox",activeBoxes:[],activeBoxSlots:2,extraBoxCanUnlock:!0,dockSlots:5,extraSlotCanUnlock:!0,trayReserve:[],hammerAiming:!1,xrayRemainingSec:0,revivesUsed:0,revivesMax:2,sidebarAvailable:!1};this.layout=Sa(this.safeArea,e)}return this.layout.anchors}hitTest(e,t){return this.disposed||!this.layout?null:o_(this.layout,e,t)}dispose(){this.disposed||(this.disposed=!0,this.texture?.dispose(),this.quadGeo?.dispose(),this.quadMat?.dispose(),this.texture=null,this.hudScene=null,this.hudCamera=null,this.quadGeo=null,this.quadMat=null,this.layout=null,this.vm=null)}resizeCanvasBuffer(){const e=Math.max(1,Math.round(this.safeArea.width*this.dpr)),t=Math.max(1,Math.round(this.safeArea.height*this.dpr));this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t),this.dirty&&this.texture&&(this.texture.needsUpdate=!0)}markDirtyAndRepaint(){if(!this.ctx||!this.layout||!this.vm)return;this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0);const e={...this.vm,animTimeSec:this.vm.animTimeSec??this.animTimeSec};D_(this.ctx,this.layout,e,{callouts:this.callouts,boxBounces:this.boxBounces}),this.dirty=!0,this.mode==="overlay"&&(this.dirty=!1)}}const B_={id:"theme_blindbox",labelZh:"治愈盲盒",bgTop:"#FFF8EE",bgMid:"#F9ECDC",bgBottom:"#F1DFCA",bgGlow:"#FFFDF8",bgSunbeamStrength:.08,useSteppedPlinth:!1,plinthColor:"#F3E7D7",plinthTrimColor:"#E5CFAF",plinthShadowColor:"#8A6240",blockColors:{tangerine:"#ED7638",mint:"#48B38F",butter:"#EDBE3F",sky:"#4E9BDA",cream:"#F2E5D2",taro:"#8E6EC9"},woodColors:[],arrowColors:{tangerine:"#FFFFFF",mint:"#FFFFFF",butter:"#FFFFFF",sky:"#FFFFFF",cream:"#7D634C",taro:"#FFFFFF"},capColors:{tangerine:"#FFF4EA",mint:"#EAFFF7",butter:"#FFF8E0",sky:"#EBF6FF",cream:"#8E755E",taro:"#F5EFFF"},arrowStyle:"raised",blockRoughness:.34,blockMetalness:.04,blockClearcoat:.32,blockClearcoatRoughness:.22,blockBumpScale:.01,woodRoughness:.45,woodBumpScale:.018,arrowRoughness:.22,arrowBumpScale:.032,iceColor:"#B5EAFF",iceEmissive:"#58C8FF",iceOpacity:.56,mysteryBodyColor:"#D6D2CE",mysteryBadgeColor:"#FFFFFF",mysteryMetalness:.22,mysteryRoughness:.36,turnerBadgeColor:"#EDAE3C",turnerMetalness:.68,turnerRoughness:.24,blockedHighlight:"#FF3D36",blockedArc:"#FF4338",hintHighlight:"#FFD04D",magnetBeamColor:"#FFDA62",xrayTint:"#BBEBFF",xrayRimColor:"#5ED4FF",xrayOpacity:.24,trailColor:"#FFCA57",coreGlowColor:"#FFD266",confettiColors:["#ED7638","#48B38F","#EDBE3F","#4E9BDA","#8E6EC9","#FF7E9D"],lighting:{keyColor:"#FFF3DC",keyIntensity:2.1,keyPosition:[6.8,11.2,8.2],fillColor:"#CBE3FF",fillIntensity:.38,fillPosition:[-8.5,5.2,5.6],rimColor:"#FFE0B8",rimIntensity:.42,rimPosition:[-2.5,7.2,-9],hemiSky:"#FFF9F0",hemiGround:"#D6B696",hemiIntensity:.58,exposure:.96,shadowOpacity:.28,shadowRadius:4},env:{topColor:"#FFF8EB",keyPanelColor:"#FFEFCE",fillPanelColor:"#D2E7FF",floorColor:"#DCC2A4",intensity:.54},shelfWoodColor:"#DFBC8E",shelfBackColor:"#CEAA7C",shelfLedColor:"#FFE8B4",shelfSelectColor:"#FF9844",pedestalRingColor:"#FFD472",pedestalGlassTint:"#F4F8FB"},k_={id:"theme_ceramic",labelZh:"极简陶瓷",bgTop:"#F5F2EC",bgMid:"#EAE4D8",bgBottom:"#DFD8CA",bgGlow:"#FFFFFF",bgSunbeamStrength:.32,useSteppedPlinth:!0,plinthColor:"#E5DFD3",plinthTrimColor:"#C5A362",plinthShadowColor:"#5B5145",blockColors:{tangerine:"#B85B43",mint:"#618272",butter:"#C99B64",sky:"#5E778B",cream:"#E4DDD1",taro:"#7E6A82"},woodColors:["butter"],arrowColors:{tangerine:"#462118",mint:"#22332B",butter:"#4A3118",sky:"#1E2D38",cream:"#4F473E",taro:"#2F2231"},capColors:{tangerine:"#582C20",mint:"#2D4138",butter:"#5A3E20",sky:"#2B3B48",cream:"#60574D",taro:"#3D2E40"},arrowStyle:"engraved",blockRoughness:.64,blockMetalness:.02,blockClearcoat:.04,blockClearcoatRoughness:.55,blockBumpScale:.022,woodRoughness:.54,woodBumpScale:.036,arrowRoughness:.76,arrowBumpScale:-.028,iceColor:"#BBD7E0",iceEmissive:"#89B2BE",iceOpacity:.52,mysteryBodyColor:"#C8C2B7",mysteryBadgeColor:"#484139",mysteryMetalness:.08,mysteryRoughness:.62,turnerBadgeColor:"#C59E59",turnerMetalness:.78,turnerRoughness:.26,blockedHighlight:"#D44234",blockedArc:"#DC4C3C",hintHighlight:"#D6A44C",magnetBeamColor:"#E3BD6D",xrayTint:"#CFE0E5",xrayRimColor:"#8FB2BC",xrayOpacity:.24,trailColor:"#E5C686",coreGlowColor:"#F1C875",confettiColors:["#B85B43","#618272","#C99B64","#5E778B","#7E6A82","#C5A362"],lighting:{keyColor:"#FFF5E2",keyIntensity:2.5,keyPosition:[10,10.5,5.2],fillColor:"#D6DEE8",fillIntensity:.3,fillPosition:[-8,5.5,5.2],rimColor:"#F0DEC4",rimIntensity:.32,rimPosition:[-4,6.2,-9],hemiSky:"#F8F5EF",hemiGround:"#BFB3A2",hemiIntensity:.46,exposure:.94,shadowOpacity:.36,shadowRadius:2.8},env:{topColor:"#F9F6F0",keyPanelColor:"#FFEFD4",fillPanelColor:"#D5DEE8",floorColor:"#CFC5B5",intensity:.42},shelfWoodColor:"#CEAD81",shelfBackColor:"#BC9B70",shelfLedColor:"#FFE2AC",shelfSelectColor:"#C8784E",pedestalRingColor:"#E2C07A",pedestalGlassTint:"#F2F0EC"};function Sr(n){return n==="theme_ceramic"?k_:B_}const U_={high:{tier:"high",maxPixelRatio:2,shadowsEnabled:!0,shadowMapSize:2048,shadowType:Ra,useBlobShadow:!1,useEnvMap:!0,envMapIntensity:1,roundedSegments:4,maxParticles:160,antialias:!0},medium:{tier:"medium",maxPixelRatio:1.5,shadowsEnabled:!0,shadowMapSize:1024,shadowType:Ra,useBlobShadow:!1,useEnvMap:!0,envMapIntensity:.78,roundedSegments:3,maxParticles:100,antialias:!0},low:{tier:"low",maxPixelRatio:1.25,shadowsEnabled:!1,shadowMapSize:0,shadowType:Cd,useBlobShadow:!0,useEnvMap:!1,envMapIntensity:.45,roundedSegments:2,maxParticles:56,antialias:!1}};function nd(n){return U_[n]}function id(n){if(n?.explicitTier)return n.explicitTier;try{const t=n?.renderer?.getContext();if(t){const i=t.getExtension("WEBGL_debug_renderer_info"),r=String(i?t.getParameter(i.UNMASKED_RENDERER_WEBGL)??"":t.getParameter(t.RENDERER)??"").toLowerCase();if(r.includes("mali-4")||r.includes("adreno 3")||r.includes("adreno 4")||r.includes("powervr"))return"low";if(r.includes("swiftshader")||r.includes("llvmpipe")||r.includes("mali-g5")||r.includes("adreno 5"))return"medium"}}catch{}return(Number(globalThis.devicePixelRatio)||1)>=1.5?"high":"medium"}function Ps(n,e,t){const i=nd(e),s=t??Number(globalThis.devicePixelRatio)??1,r=Math.min(Math.max(1,s||1),i.maxPixelRatio);return n.setPixelRatio(r),n.outputColorSpace=en,n.toneMapping=ru,n.shadowMap.enabled=i.shadowsEnabled,i.shadowsEnabled&&(n.shadowMap.type=i.shadowType),i}function sd(n,e,t){if(!nd(t).useEnvMap)return null;const s=new ml(n);s.compileEquirectangularShader();const r=new Co;r.background=new Re(e.env.floorColor);const o=[],a=(u,d,f,y,g,m)=>{const p=new yn(u,d),S=new Re(g).multiplyScalar(m),v=new Zt({color:S,side:Pn}),_=new Ke(p,v);_.position.set(f[0],f[1],f[2]),_.lookAt(y[0],y[1],y[2]),r.add(_),o.push(p,v)};a(14,14,[0,9.5,0],[0,0,0],e.env.topColor,1.55),a(8,7,[7.5,5.5,6.5],[0,0,0],e.env.keyPanelColor,2.3),a(7,6.5,[-8,3.8,5],[0,0,0],e.env.fillPanelColor,1.35),a(10,3.2,[0,4.8,-8.5],[0,.5,0],e.env.keyPanelColor,1.65),a(16,16,[0,-5,0],[0,0,0],e.env.floorColor,.85);const l=new xe(14,16,12),h=new Zt({color:new Re(e.bgMid).multiplyScalar(.92),side:Kt});r.add(new Ke(l,h)),o.push(l,h);const c=s.fromScene(r,.025);for(const u of o)u.dispose();return s.dispose(),c}function N_(n,e){const t=globalThis.document;if(!t)throw new Error("No CanvasFactory or document.createElement available for procedural textures.");const i=t.createElement("canvas");return i.width=n,i.height=e,i}function Fo(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Rt(n,e,t=!1){const i=new Uu(n);return i.colorSpace=e?en:Kn,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=fi,i.magFilter=mn,t?(i.wrapS=gr,i.wrapT=gr):(i.wrapS=Jn,i.wrapT=Jn),i.needsUpdate=!0,i}function Pt(n){const e=n.getContext("2d");if(!e)throw new Error("Failed to acquire 2D canvas context for procedural texture.");return e}function ir(n,e,t,i){n.beginPath();const s=i;n.moveTo(e,t-.34*s),n.lineTo(e+.31*s,t-.01*s),n.lineTo(e+.145*s,t-.01*s),n.lineTo(e+.145*s,t+.31*s),n.lineTo(e-.145*s,t+.31*s),n.lineTo(e-.145*s,t-.01*s),n.lineTo(e-.31*s,t-.01*s),n.closePath()}function ba(n,e,t,i){const s=i;n.beginPath(),n.moveTo(e,t-.28*s),n.lineTo(e,t+.28*s),n.moveTo(e-.2*s,t-.07*s),n.lineTo(e,t-.28*s),n.lineTo(e+.2*s,t-.07*s),n.lineCap="round",n.lineJoin="round"}function O_(n){const t=n(256,256),i=n(256,256),s=Pt(t),r=Pt(i),o=Fo(104729);s.fillStyle="#FFFFFF",s.fillRect(0,0,256,256);const a=s.createRadialGradient(256*.42,256*.38,256*.08,256*.5,256*.5,256*.72);a.addColorStop(0,"rgba(255,255,255,0.06)"),a.addColorStop(.7,"rgba(244,238,232,0.02)"),a.addColorStop(1,"rgba(218,205,192,0.12)"),s.fillStyle=a,s.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let l=0;l<4200;l++){const h=o()*256,c=o()*256,u=.6+o()*1.4,d=115+Math.floor(o()*30);r.fillStyle=`rgb(${d},${d},${d})`,r.fillRect(h,c,u,u);const f=.015+o()*.02;s.fillStyle=o()>.5?`rgba(255,255,255,${f})`:`rgba(180,165,150,${f})`,s.fillRect(h,c,u,u)}return[Rt(t,!0,!0),Rt(i,!1,!0)]}function z_(n){const t=n(256,256),i=n(256,256),s=Pt(t),r=Pt(i),o=Fo(229913);s.fillStyle="#FBF9F6",s.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let a=0;a<60;a++){const l=o()*256,h=o()*256,c=18+o()*44,u=s.createRadialGradient(l,h,0,l,h,c),d=o()>.5;u.addColorStop(0,d?"rgba(220,210,198,0.06)":"rgba(255,255,255,0.08)"),u.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=u,s.fillRect(l-c,h-c,c*2,c*2)}for(let a=0;a<5500;a++){const l=o()*256,h=o()*256,c=.5+o()*1.2,u=102+Math.floor(o()*52);r.fillStyle=`rgb(${u},${u},${u})`,r.fillRect(l,h,c,c),o()<.08?(s.fillStyle=`rgba(92,80,68,${.12+o()*.14})`,s.beginPath(),s.arc(l,h,.5+o()*.9,0,Math.PI*2),s.fill()):o()<.25&&(s.fillStyle=`rgba(255,252,248,${.04+o()*.04})`,s.fillRect(l,h,c,c))}return[Rt(t,!0,!0),Rt(i,!1,!0)]}function G_(n){const t=n(256,256),i=n(256,256),s=Pt(t),r=Pt(i),o=Fo(884121);s.fillStyle="#F7EFE4",s.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let a=0;a<256;a++){const l=Math.sin(a/256*Math.PI*10+.4)*.5+Math.sin(a/256*Math.PI*23+1.2)*.3+Math.sin(a/256*Math.PI*41)*.2,h=Math.max(0,Math.min(1,.5+l*.45)),c=Math.round(220+h*28),u=Math.round(205+h*34),d=Math.round(186+h*38);s.fillStyle=`rgba(${c},${u},${d},0.48)`,s.fillRect(0,a,256,1.5);const f=Math.round(108+h*40);r.fillStyle=`rgb(${f},${f},${f})`,r.fillRect(0,a,256,1)}for(let a=0;a<65;a++){const l=o()*256,h=2+o()*5.5,c=(1+Math.floor(o()*3))*(Math.PI*2/256),u=o()*Math.PI*2;s.strokeStyle=`rgba(148,110,72,${.08+o()*.14})`,s.lineWidth=.8+o()*1.4,r.strokeStyle=`rgba(88,88,88,${.18+o()*.22})`,r.lineWidth=.8+o()*1.1,s.beginPath(),r.beginPath();for(let d=0;d<=256;d+=8){const f=l+Math.sin(d*c+u)*h;d===0?(s.moveTo(d,f),r.moveTo(d,f)):(s.lineTo(d,f),r.lineTo(d,f))}s.stroke(),r.stroke()}for(let a=0;a<520;a++){const l=o()*256,h=o()*256,c=3+o()*8;s.fillStyle=`rgba(128,92,58,${.07+o()*.08})`,s.fillRect(l,h,c,1),r.fillStyle="rgba(72,72,72,0.22)",r.fillRect(l,h,c,1)}return[Rt(t,!0,!0),Rt(i,!1,!0)]}function H_(n){const t=n(256,256),i=n(256,256),s=Pt(t),r=Pt(i);s.clearRect(0,0,256,256),r.fillStyle="#000000",r.fillRect(0,0,256,256);const o=256*.5,a=256*.5;return s.save(),s.translate(0,6),ir(s,o,a,256*.88),s.lineJoin="round",s.lineWidth=32,s.strokeStyle="rgba(54,34,16,0.34)",s.stroke(),s.fillStyle="rgba(54,34,16,0.24)",s.fill(),s.restore(),s.save(),ir(s,o,a,256*.85),s.lineJoin="round",s.lineWidth=30,s.strokeStyle="rgba(64,40,18,0.18)",s.stroke(),s.restore(),s.save(),ir(s,o,a,256*.84),s.lineJoin="round",s.lineWidth=26,s.strokeStyle="#FFFFFF",s.stroke(),s.fillStyle="#FFFFFF",s.fill(),s.restore(),s.save(),s.translate(0,-3),ir(s,o,a,256*.68),s.lineJoin="round",s.lineWidth=10,s.strokeStyle="rgba(255,255,255,0.65)",s.stroke(),s.restore(),r.save(),r.shadowColor="#FFFFFF",r.shadowBlur=12,ir(r,o,a,256*.84),r.lineJoin="round",r.lineWidth=28,r.strokeStyle="#B8B8B8",r.stroke(),r.fillStyle="#FFFFFF",r.fill(),r.restore(),[Rt(t,!0),Rt(i,!1)]}function V_(n){const t=n(256,256),i=n(256,256),s=Pt(t),r=Pt(i);s.clearRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);const o=256*.5,a=256*.5;return s.save(),s.translate(0,3),ba(s,o,a,256*.84),s.lineWidth=24,s.strokeStyle="rgba(255,255,255,0.22)",s.stroke(),s.restore(),s.save(),ba(s,o,a,256*.84),s.lineWidth=22,s.strokeStyle="#FFFFFF",s.stroke(),s.restore(),r.save(),ba(r,o,a,256*.84),r.lineWidth=26,r.strokeStyle="#D8D8D8",r.stroke(),r.restore(),[Rt(t,!0),Rt(i,!1)]}function Ph(n,e){const i=n(256,256),s=Pt(i),r=256*.5,o=256*.5;return s.clearRect(0,0,256,256),s.globalAlpha=e?.62:.68,e||(s.beginPath(),s.arc(r,o+4,46,0,Math.PI*2),s.strokeStyle="rgba(58,36,16,0.22)",s.lineWidth=14,s.stroke()),s.strokeStyle="#FFFFFF",s.lineWidth=e?11:14,s.beginPath(),s.arc(r,o,44,0,Math.PI*2),s.stroke(),s.fillStyle="#FFFFFF",s.beginPath(),s.arc(r,o,e?18:22,0,Math.PI*2),s.fill(),s.globalAlpha=1,Rt(i,!0)}function W_(n){const t=n(128,128),i=Pt(t),s=128*.5,r=128*.5;return i.clearRect(0,0,128,128),i.globalAlpha=.55,i.strokeStyle="#FFFFFF",i.lineWidth=9,i.beginPath(),i.arc(s,r,24,0,Math.PI*2),i.stroke(),i.lineCap="round",i.lineWidth=8,i.beginPath(),i.moveTo(s-10,r-10),i.lineTo(s+10,r+10),i.moveTo(s+10,r-10),i.lineTo(s-10,r+10),i.stroke(),i.globalAlpha=1,Rt(t,!0)}function X_(n){const t=n(256,256),i=n(256,256),s=Pt(t),r=Pt(i),o=Fo(314159),a=s.createLinearGradient(0,0,256,256);a.addColorStop(0,"#EAFBFF"),a.addColorStop(.5,"#C4EEFF"),a.addColorStop(1,"#99DCF7"),s.fillStyle=a,s.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256),s.strokeStyle="rgba(255,255,255,0.85)",s.lineWidth=24,s.strokeRect(12,12,232,232),s.fillStyle="rgba(255,255,255,0.28)",s.beginPath(),s.moveTo(24,0),s.lineTo(86,0),s.lineTo(0,118),s.lineTo(0,56),s.closePath(),s.fill(),s.beginPath(),s.moveTo(150,0),s.lineTo(182,0),s.lineTo(0,224),s.lineTo(0,192),s.closePath(),s.fill();const l=(h,c,u,d,f,y)=>{let g=h,m=c,p=u;s.strokeStyle="rgba(255,255,255,0.9)",s.lineWidth=y,r.strokeStyle="#E8E8E8",r.lineWidth=y+1,s.beginPath(),r.beginPath(),s.moveTo(g,m),r.moveTo(g,m);for(let S=0;S<d;S++)p+=(o()-.5)*.85,g+=Math.cos(p)*f,m+=Math.sin(p)*f,s.lineTo(g,m),r.lineTo(g,m);s.stroke(),r.stroke()};l(32,22,.72,6,22,3),l(82,74,1.35,3,18,1.8),l(232,226,-2.35,5,22,2.8),l(224,34,2.4,4,20,2),l(30,220,-.68,4,20,1.9);for(let h=0;h<65;h++){const c=o()*256,u=o()*256,d=1+o()*3.5;s.fillStyle=`rgba(255,255,255,${.3+o()*.55})`,s.beginPath(),s.arc(c,u,d,0,Math.PI*2),s.fill()}return[Rt(t,!0),Rt(i,!1)]}function q_(n){const t=n(256,256),i=n(256,256),s=Pt(t),r=Pt(i);s.clearRect(0,0,256,256),r.fillStyle="#000000",r.fillRect(0,0,256,256);const o=256*.5,a=256*.5;s.font='800 162px "PingFang SC", "Helvetica Neue", Arial, sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(72,66,62,0.22)",s.fillText("?",o,a+12),s.fillStyle="#FFFFFF",s.strokeStyle="#FFFFFF",s.lineWidth=6,s.lineJoin="round",s.strokeText("?",o,a+6),s.fillText("?",o,a+6),s.strokeStyle="rgba(255,255,255,0.45)",s.lineWidth=8;const l=24,h=28,c=[[l,l,1,1],[256-l,l,-1,1],[l,256-l,1,-1],[256-l,256-l,-1,-1]];for(const[u,d,f,y]of c)s.beginPath(),s.moveTo(u+f*h,d),s.lineTo(u,d),s.lineTo(u,d+y*h),s.stroke();return r.font=s.font,r.textAlign="center",r.textBaseline="middle",r.shadowColor="#FFFFFF",r.shadowBlur=10,r.fillStyle="#FFFFFF",r.fillText("?",o,a+6),[Rt(t,!0),Rt(i,!1)]}function Y_(n){const t=n(256,256),i=n(256,256),s=Pt(t),r=Pt(i);s.clearRect(0,0,256,256),r.fillStyle="#000000",r.fillRect(0,0,256,256);const o=256*.5,a=256*.5,l=(h,c,u)=>{h.beginPath();for(let g=0;g<8;g++){const m=g/8*Math.PI*2,p=m+.16,S=m+.34,v=(g+1)/8*Math.PI*2-.08;g===0&&h.moveTo(o+Math.cos(m)*90,a+Math.sin(m)*90),h.lineTo(o+Math.cos(p)*106,a+Math.sin(p)*106),h.lineTo(o+Math.cos(S)*106,a+Math.sin(S)*106),h.lineTo(o+Math.cos(v)*90,a+Math.sin(v)*90)}h.closePath(),h.strokeStyle=u,h.lineWidth=10,h.lineJoin="round",h.stroke(),h.globalCompositeOperation="destination-out",h.beginPath(),h.arc(o,a,72,0,Math.PI*2),h.fill(),h.globalCompositeOperation="source-over"};return s.save(),l(s,"#FFFFFF","#FFFFFF"),s.restore(),s.strokeStyle="rgba(255,255,255,0.95)",s.lineWidth=9,s.lineCap="round",s.beginPath(),s.arc(o,a,80,-Math.PI*.85,-Math.PI*.58),s.stroke(),s.beginPath(),s.arc(o,a,80,Math.PI*.15,Math.PI*.42),s.stroke(),r.save(),r.shadowColor="#FFFFFF",r.shadowBlur=8,l(r,"#FFFFFF","#FFFFFF"),r.restore(),[Rt(t,!0),Rt(i,!1)]}function $_(n){const t=n(256,256),i=Pt(t);i.clearRect(0,0,256,256);const s=i.createRadialGradient(256*.5,256*.5,256*.04,256*.5,256*.5,256*.48);return s.addColorStop(0,"rgba(72, 52, 34, 0.52)"),s.addColorStop(.38,"rgba(84, 62, 42, 0.28)"),s.addColorStop(.72,"rgba(95, 72, 50, 0.08)"),s.addColorStop(1,"rgba(95, 72, 50, 0)"),i.fillStyle=s,i.fillRect(0,0,256,256),Rt(t,!1)}function Z_(n){const t=n(128,128),i=Pt(t);i.clearRect(0,0,128,128);const s=i.createRadialGradient(128*.5,128*.5,0,128*.5,128*.5,128*.5);return s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.28,"rgba(255,244,210,0.6)"),s.addColorStop(.65,"rgba(255,224,150,0.16)"),s.addColorStop(1,"rgba(255,224,150,0)"),i.fillStyle=s,i.fillRect(0,0,128,128),Rt(t,!0)}function K_(n){const t=n(128,128),i=Pt(t);i.clearRect(0,0,128,128);const s=128*.5,r=128*.5,o=i.createRadialGradient(s,r,0,s,r,128*.42);o.addColorStop(0,"rgba(255,255,255,0.9)"),o.addColorStop(.4,"rgba(255,240,196,0.35)"),o.addColorStop(1,"rgba(255,240,196,0)"),i.fillStyle=o,i.fillRect(0,0,128,128),i.fillStyle="#FFFFFF",i.beginPath();const a=52,l=11;for(let h=0;h<8;h++){const c=h%2===0?a:l,u=h*Math.PI/4,d=s+Math.cos(u)*c,f=r+Math.sin(u)*c;h===0?i.moveTo(d,f):i.lineTo(d,f)}return i.closePath(),i.fill(),Rt(t,!0)}function rd(n){const e=n??N_,[t,i]=O_(e),[s,r]=z_(e),[o,a]=G_(e),[l,h]=H_(e),[c,u]=V_(e),d=Ph(e,!1),f=Ph(e,!0),y=W_(e),[g,m]=X_(e),[p,S]=q_(e),[v,_]=Y_(e),C=$_(e),E=Z_(e),A=K_(e),w=[t,i,s,r,o,a,l,h,c,u,d,f,y,g,m,p,S,v,_,C,E,A];return{vinylMap:t,vinylBumpMap:i,ceramicMap:s,ceramicBumpMap:r,beechWoodMap:o,beechWoodBumpMap:a,arrowRaisedMap:l,arrowRaisedBumpMap:h,arrowEngravedMap:c,arrowEngravedBumpMap:u,capFrontRaisedMap:d,capFrontEngravedMap:f,capBackMap:y,iceFrostMap:g,iceFrostBumpMap:m,mysteryBadgeMap:p,mysteryBadgeBumpMap:S,turnerGearMap:v,turnerGearBumpMap:_,blobShadowMap:C,softGlowMap:E,sparkleStarMap:A,dispose:()=>{for(const M of w)M.dispose()}}}const sr=new F;function xn(n,e,t,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;sr.copy(e),sr[i]=0,sr.normalize();const h=.5*o/(o+a),c=1-sr.angleTo(n)/l;return Math.sign(sr[t])===1?c*h:a/(o+a)+h+h*(1-c)}class ct extends dt{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new F,l=new F,h=new F(e,t,i).divideScalar(2).subScalar(r),c=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=c.length/6,y=new F,g=.5/s;for(let m=0,p=0;m<c.length;m+=3,p+=2)switch(a.fromArray(c,m),l.copy(a),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),c[m+0]=h.x*Math.sign(a.x)+l.x*r,c[m+1]=h.y*Math.sign(a.y)+l.y*r,c[m+2]=h.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:y.set(1,0,0),d[p+0]=xn(y,l,"z","y",r,i),d[p+1]=1-xn(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),d[p+0]=1-xn(y,l,"z","y",r,i),d[p+1]=1-xn(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),d[p+0]=1-xn(y,l,"x","z",r,e),d[p+1]=xn(y,l,"z","x",r,i);break;case 3:y.set(0,-1,0),d[p+0]=1-xn(y,l,"x","z",r,e),d[p+1]=1-xn(y,l,"z","x",r,i);break;case 4:y.set(0,0,1),d[p+0]=1-xn(y,l,"x","y",r,e),d[p+1]=1-xn(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),d[p+0]=xn(y,l,"x","y",r,e),d[p+1]=1-xn(y,l,"y","x",r,t);break}}}function od(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Xt;let h=0;for(let c=0;c<n.length;++c){const u=n[c];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(t){let c=0;const u=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let y=0;y<f.count;++y)u.push(f.getX(y)+c);c+=n[d].attributes.position.count}l.setIndex(u)}for(const c in r){const u=Fh(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(const c in o){const u=o[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){const f=[];for(let g=0;g<o[c].length;++g)f.push(o[c][g][d]);const y=Fh(f);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(y)}}return l}function Fh(n){let e,t,i,s=-1,r=0;for(let h=0;h<n.length;++h){const c=n[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}const o=new e(r),a=new an(o,t,i);let l=0;for(let h=0;h<n.length;++h){const c=n[h];if(c.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=c.count;d<f;d++)for(let y=0;y<t;y++){const g=c.getComponent(d,y);a.setComponent(d+u,y,g)}}else o.set(c.array,l);l+=c.count*t}return s!==void 0&&(a.gpuType=s),a}const Fs=.92,J_=1.92,ad=.14,ld=Fs*.5+.004,Dh=.72,Ih=.42;new F;const qi=new F,mr=new F,On=new F,So=new st,mi=new F,Ns=new F,Yi=new Si,Lh=new F,cd=new F(1,0,0),j_=new F(0,1,0);function bl(n,e=new F){const t=Gn[n];return e.set(t[0],t[1],t[2])}function bs(n,e,t=1,i){const s=n.cells[0];if(n.cells.length>=2){const r=n.cells[1];mi.set((s.x+r.x)*.5,(s.y+r.y)*.5,(s.z+r.z)*.5);const o=r.x-s.x,a=r.y-s.y,l=r.z-s.z;qi.set(o,a,l).normalize(),Yi.setFromUnitVectors(cd,qi)}else mi.set(s.x,s.y,s.z),Yi.identity();i&&mi.add(i),Ns.set(t,t,t),e.compose(mi,Yi,Ns)}function Q_(n,e,t,i,s){On.copy(e).normalize(),mr.copy(t).normalize(),qi.crossVectors(mr,On).normalize(),So.makeBasis(qi,mr,On),Yi.setFromRotationMatrix(So),mi.copy(n).addScaledVector(On,ld),Ns.set(i,i,1),s.compose(mi,Yi,Ns)}function wa(n,e,t,i){On.copy(e).normalize(),Lh.copy(Math.abs(On.y)<.9?j_:cd),qi.crossVectors(Lh,On).normalize(),mr.crossVectors(On,qi).normalize(),So.makeBasis(qi,mr,On),Yi.setFromRotationMatrix(So),mi.copy(n).addScaledVector(On,ld),Ns.set(t,t,1),i.compose(mi,Yi,Ns)}const eM=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function tM(n,e){const t=bl(n.direction),i=n.cells.length>=2,s=n.cells[0],r=new F(s.x,s.y,s.z);let o=null;if(i){const l=n.cells[1];r.set((s.x+l.x)*.5,(s.y+l.y)*.5,(s.z+l.z)*.5),o=new F(l.x-s.x,l.y-s.y,l.z-s.z).normalize()}e&&r.add(e);const a=[];for(const l of eM){const h=new F(l[0],l[1],l[2]),c=o!==null&&Math.abs(h.dot(o))>.8,u=r.clone().addScaledVector(h,c?.5:0),d=h.dot(t);d>.8?a.push({center:u,normal:h,size:Ih,role:"front"}):d<-.8?a.push({center:u,normal:h,size:Ih*.86,role:"back"}):a.push({center:u,normal:h,size:i&&!c?Dh*1.1:Dh,role:"side"})}return a}function Bh(n){return new ct(Fs,Fs,Fs,Math.max(2,n),ad)}function kh(n){return new ct(J_,Fs,Fs,Math.max(2,n),ad)}function Uh(n){return new ct(.99,.99,.99,Math.max(2,n),.13)}function nM(n){return new ct(1.03,1.03,1.03,Math.max(2,n),.14)}function iM(){return new yn(1,1)}function sM(){const n=new ct(10.5,.42,10.5,3,.08);n.translate(0,-.46,0);const e=new ct(7.2,.34,7.2,3,.07);e.translate(0,-.14,0);const t=od([n,e],!1);if(n.dispose(),e.dispose(),!t)throw new Error("Failed to merge stepped plinth geometry.");return t.computeVertexNormals(),t}function hd(n){return new In({side:Kt,depthWrite:!1,toneMapped:!1,uniforms:{uTopColor:{value:new Re(n.bgTop)},uMidColor:{value:new Re(n.bgMid)},uBottomColor:{value:new Re(n.bgBottom)},uGlowColor:{value:new Re(n.bgGlow)},uSunbeamStrength:{value:n.bgSunbeamStrength}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(worldPos.xyz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uBottomColor;
      uniform vec3 uGlowColor;
      uniform float uSunbeamStrength;
      varying vec3 vWorldDir;

      void main() {
        float h = clamp(vWorldDir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(uBottomColor, uMidColor, smoothstep(0.18, 0.54, h));
        col = mix(col, uTopColor, smoothstep(0.54, 0.88, h));

        // Soft studio glow behind the sculpture center
        float centerDist = length(vWorldDir.xy);
        float glow = exp(-centerDist * centerDist * 3.4);
        col = mix(col, uGlowColor, glow * 0.36);

        // Diagonal afternoon sunlight shafts (prominent in Style B ceramic gallery)
        float diag = vWorldDir.x * 0.72 + vWorldDir.y * 0.68;
        float band1 = smoothstep(0.06, 0.30, diag) * (1.0 - smoothstep(0.30, 0.56, diag));
        float band2 = smoothstep(-0.44, -0.22, diag) * (1.0 - smoothstep(-0.22, -0.02, diag));
        col = mix(col, uGlowColor, (band1 * 0.68 + band2 * 0.38) * uSunbeamStrength);

        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}function rM(n){return new In({transparent:!0,depthWrite:!1,blending:yi,uniforms:{uTint:{value:new Re(n.xrayTint)},uRimColor:{value:new Re(n.xrayRimColor)},uOpacity:{value:n.xrayOpacity}},vertexShader:`
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        #ifdef USE_INSTANCING
          vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
          mat3 nMat = mat3(modelViewMatrix) * mat3(instanceMatrix);
        #else
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          mat3 nMat = mat3(modelViewMatrix);
        #endif
        vViewPos = -mvPos.xyz;
        vNormalView = normalize(nMat * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uTint;
      uniform vec3 uRimColor;
      uniform float uOpacity;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vec3 viewDir = normalize(vViewPos);
        float fresnel = pow(1.0 - abs(dot(normalize(vNormalView), viewDir)), 2.1);
        vec3 col = mix(uTint, uRimColor, fresnel * 0.85);
        float alpha = clamp(uOpacity * 0.55 + fresnel * 0.62, 0.08, 0.86);
        gl_FragColor = vec4(col, alpha);
      }
    `})}function J(n,e={}){const t=!!e.ceramic;return e.transparent&&(e.opacity??1)<.7?new _r({color:n,roughness:e.roughness??.08,metalness:e.metalness??.02,transmission:0,transparent:!0,opacity:e.opacity??.34,clearcoat:1,clearcoatRoughness:.08,depthWrite:!1}):new bn({color:n,roughness:e.roughness??(t?.56:.32),metalness:e.metalness??.04,emissive:e.emissive??"#000000",emissiveIntensity:e.emissiveIntensity??0})}function k(n,e,t,i=[0,0,0],s=[0,0,0],r=[1,1,1]){const o=new Ke(e,t);return o.position.set(i[0],i[1],i[2]),o.rotation.set(s[0],s[1],s[2]),o.scale.set(r[0],r[1],r[2]),o.castShadow=!0,o.receiveShadow=!0,n.add(o),o}function bi(n,e,t,i,s,r,o,a=!0){const l=J(e,{roughness:.14,metalness:.1}),h=J("#FFFFFF",{roughness:.1,emissive:"#FFFFFF",emissiveIntensity:.3});for(const c of[-1,1])if(k(n,new xe(r,12,10),l,[c*i,t,s]),k(n,new xe(r*.36,8,8),h,[c*i-r*.25,t+r*.28,s+r*.78]),a){const u=J(o?"#D99B8C":"#FFA6AE",{roughness:.55,ceramic:o});k(n,new xe(r*.9,10,8),u,[c*(i+.11),t-.08,s-.01],[0,0,0],[1.2,.7,.5])}}function Kl(n,e){const t=e.ceramicStyle?"#E5C57B":"#FFD44C",i=e.ceramicStyle?"#C76F57":"#FF8A3D",s=J(t,{roughness:e.ceramicStyle?.52:.26,ceramic:e.ceramicStyle}),r=J(i,{roughness:.3,ceramic:e.ceramicStyle});k(n,new xe(.46,20,16),s,[0,.36,-.02],[0,0,0],[1.02,.82,1.18]),k(n,new pt(.22,.36,12),s,[0,.54,-.5],[-.9,0,0]);for(const o of[-1,1])k(n,new xe(.22,14,10),s,[o*.42,.38,-.02],[0,0,o*.35],[.46,.76,1.1]);k(n,new xe(.35,20,16),s,[0,.86,.12]),k(n,new xe(.08,10,8),s,[0,1.2,.08],[0,0,.2],[.8,1.2,.8]),k(n,new xe(.16,14,10),r,[0,.79,.46],[.1,0,0],[1.28,.46,.92]),bi(n,"#2A221E",.92,.15,.42,.052,e.ceramicStyle)}function oM(n,e){const t=J(e.ceramicStyle?"#F0ECE4":"#FFF7EA",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#C76F57":"#F69A4F",{ceramic:e.ceramicStyle}),s=J(e.ceramicStyle?"#A8523E":"#E85B48",{ceramic:e.ceramicStyle}),r=J("#F7C948",{roughness:.2,metalness:.78,emissive:"#FFD060",emissiveIntensity:e.forCore?.35:.12});k(n,new xe(.42,20,16),t,[0,.38,0],[0,0,0],[1,.96,.94]),k(n,new xe(.39,20,16),t,[0,.88,.02],[0,0,0],[1.1,.94,.98]),k(n,new xe(.24,16,12),i,[0,1.07,.08],[0,0,0],[1.28,.62,.8]);for(const a of[-1,1]){k(n,new pt(.15,.28,10),i,[a*.28,1.24,.02],[0,0,-a*.25]),k(n,new pt(.09,.18,8),s,[a*.27,1.22,.09],[0,0,-a*.25]),k(n,new xe(.12,12,10),t,[a*.2,.08,.26],[0,0,0],[1.05,.65,1.3]);for(const l of[-.04,.03])k(n,new je(.012,.012,.2,6),i,[a*.36,.84+l,.29],[0,0,Math.PI*.5+a*l*2.5])}k(n,new ln(.105,.26,8,10),i,[.44,.72,.14],[.15,0,-.35]),k(n,new xe(.115,12,10),t,[.51,.9,.18]),k(n,new ln(.095,.22,8,10),t,[-.3,.38,.26],[.65,0,.25]),k(n,new Et(.28,.055,10,24),s,[0,.64,.02],[Math.PI*.5,0,0]),k(n,new xe(.11,14,12),r,[0,.55,.31]);const o=J("#3B2A20",{roughness:.3});for(const a of[-1,1])k(n,new Et(.065,.018,6,12,Math.PI),o,[a*.15,.91,.37],[0,0,0]);k(n,new xe(.036,8,8),s,[0,.84,.4]),k(n,new Et(.16,.065,8,14,Math.PI*1.2),i,[-.36,.32,-.22],[0,Math.PI*.5,.4])}function aM(n,e){const t=J(e.ceramicStyle?"#D99E6F":"#F8AA5C",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#F0ECE4":"#FFF4E3",{ceramic:e.ceramicStyle}),s=J("#D5DDE5",{roughness:.24,metalness:.68}),r=J("#FFD25A",{roughness:.2,metalness:.72,emissive:"#FFCD55",emissiveIntensity:.3});k(n,new xe(.36,18,14),t,[0,.36,0],[0,0,0],[1,1.02,.92]),k(n,new xe(.24,14,12),i,[0,.34,.16],[0,0,0],[.95,.95,.6]);for(const o of[-1,1])k(n,new ln(.085,.16,6,10),t,[o*.17,.12,.08]),k(n,new ln(.08,.2,6,10),t,[o*.36,.42,.06],[0,0,o*.5]),k(n,new pt(.12,.24,10),t,[o*.22,1.15,0],[0,0,-o*.25]);if(k(n,new xe(.34,18,14),t,[0,.86,0],[0,0,0],[1.08,.94,.96]),k(n,new xe(.2,14,10),i,[0,.76,.2],[0,0,0],[1,.68,.7]),bi(n,"#2A1E18",.89,.13,.3,.044,e.ceramicStyle),k(n,new xe(.032,8,8),J("#E9857E"),[0,.81,.33]),k(n,new Et(.27,.045,10,24),s,[0,.6,0],[Math.PI*.5,0,0]),k(n,new Vs(.095,0),r,[0,.5,.3],[0,0,Math.PI*.25]),k(n,new Et(.18,.06,8,14,Math.PI*1.1),t,[.34,.36,-.18],[.2,-.5,-.4]),e.forCore)k(n,new Et(.54,.038,8,24),r,[0,.9,0],[1.22,.25,0]);else{const o=J("#EAF7FF",{transparent:!0,opacity:.28,roughness:.06});k(n,new xe(.49,24,18),o,[0,.9,0])}}function lM(n,e){const t=J(e.ceramicStyle?"#D9B282":"#F4B860",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#F0ECE4":"#FFF4E2",{ceramic:e.ceramicStyle}),s=J("#93A5B5",{roughness:.3,metalness:.6}),r=J("#5AE8D6",{roughness:.15,emissive:"#4CE0D0",emissiveIntensity:.45});k(n,new ct(.56,.5,.46,3,.12),t,[0,.38,0]),k(n,new xe(.11,12,10),r,[0,.4,.23]),k(n,new ct(.68,.56,.58,3,.16),t,[0,.9,0]),k(n,new ct(.42,.22,.24,2,.08),i,[0,.78,.25]),k(n,new ct(.5,.15,.08,2,.05),r,[0,.95,.27]);for(const o of[-1,1])k(n,new pt(.14,.28,4),t,[o*.24,1.28,0],[0,Math.PI*.25,-o*.22]),k(n,new ct(.16,.24,.2,2,.05),s,[o*.18,.12,.02]),k(n,new ct(.14,.28,.16,2,.05),s,[o*.36,.4,.04]);k(n,new xe(.05,8,8),J("#2F3437"),[0,.81,.37]),k(n,new Et(.14,.055,8,14,Math.PI*1.2),t,[0,.46,-.28],[0,Math.PI*.5,.3])}function cM(n,e){const t=J(e.ceramicStyle?"#F0ECE4":"#FFF9F4",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#C78A86":"#FFBBC5",{ceramic:e.ceramicStyle}),s=J(e.ceramicStyle?"#C76F57":"#FF9652",{ceramic:e.ceramicStyle});k(n,new xe(.4,18,14),t,[0,.36,0],[0,0,0],[1.06,.9,1]),k(n,new xe(.36,18,14),t,[0,.86,.02],[0,0,0],[1.08,.94,.98]);for(const r of[-1,1])k(n,new ln(.11,.42,8,12),t,[r*.34,.88,-.02],[.15,0,r*.52]),k(n,new ln(.06,.3,6,10),i,[r*.36,.84,.05],[.15,0,r*.52]),k(n,new xe(.11,10,8),t,[r*.2,.1,.22],[0,0,0],[1,.7,1.2]);bi(n,"#3B2D2B",.88,.14,.34,.044,e.ceramicStyle),k(n,new xe(.036,8,8),i,[0,.82,.38]),k(n,new xe(.15,12,10),t,[0,.24,-.38]),k(n,new pt(.11,.28,8),s,[0,.42,.34],[Math.PI,0,.3])}function hM(n,e){const t=J(e.ceramicStyle?"#A88263":"#C4956A",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#7F6049":"#9E714B",{ceramic:e.ceramicStyle}),s=J(e.ceramicStyle?"#9AB6C0":"#9ADBF5",{roughness:.15,transparent:!e.forCore,opacity:.78}),r=J(e.ceramicStyle?"#D4844A":"#FFA732",{roughness:.28,emissive:"#FFB840",emissiveIntensity:.15}),o=J("#6CB876",{roughness:.45});k(n,new Et(.49,.09,10,24),J("#D9B996",{ceramic:e.ceramicStyle}),[0,.14,0],[Math.PI*.5,0,0]),k(n,new je(.46,.46,.14,20),s,[0,.12,0]),k(n,new xe(.39,18,14),t,[0,.4,-.02],[0,0,0],[1.02,.85,1.18]),k(n,new ct(.48,.4,.52,3,.16),t,[0,.72,.12]),k(n,new ct(.32,.26,.2,2,.09),i,[0,.68,.36]);for(const a of[-1,1])k(n,new xe(.08,10,8),t,[a*.22,.9,0],[0,0,0],[.7,1,.6]),k(n,new dt(.09,.02,.02),J("#3B2A20"),[a*.14,.77,.38]);k(n,new xe(.14,14,12),r,[0,1.03,.06],[0,0,0],[1.06,.9,1.06]),k(n,new xe(.06,8,8),o,[.07,1.16,.06],[0,0,.6],[1.5,.45,.8])}function uM(n,e){const t=J(e.ceramicStyle?"#F0ECE4":"#FFF8EE",{transparent:!e.forCore,opacity:.48,roughness:.12}),i=J(e.ceramicStyle?"#C79B74":"#D9AE84",{roughness:.32,ceramic:e.ceramicStyle}),s=J("#42291E",{roughness:.16,metalness:.08}),r=J(e.ceramicStyle?"#C76F57":"#F38AA0",{roughness:.32}),o=J("#FFFFFF",{roughness:.22});k(n,new je(.37,.26,.72,22),i,[0,.44,0]),k(n,new je(.41,.29,.84,24),t,[0,.46,0]);const a=[[-.14,.16,.22],[.04,.14,.24],[.18,.17,.16],[-.2,.28,.15],[.11,.27,.22],[-.04,.26,-.2]];for(const l of a)k(n,new xe(.085,12,10),s,l);bi(n,"#FFFFFF",.44,.08,.36,.025,e.ceramicStyle,!0),k(n,new Et(.41,.048,10,24),o,[0,.88,0],[Math.PI*.5,0,0]),k(n,new xe(.39,20,14,0,Math.PI*2,0,Math.PI*.5),t,[0,.88,0]),k(n,new je(.07,.07,.58,14),r,[.09,1.15,0],[0,0,-.2]);for(let l=0;l<3;l++)k(n,new Et(.072,.015,6,14),o,[.05+l*.028,1+l*.14,0],[Math.PI*.5,0,-.2])}function dM(n,e){const t=J(e.ceramicStyle?"#7F9E8F":"#85C47C",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#F0ECE4":"#FFF9F0",{ceramic:e.ceramicStyle}),s=J(e.ceramicStyle?"#C75757":"#FF5E6C",{roughness:.25}),r=J("#5AA363");for(let o=0;o<4;o++)k(n,new je(.44,.45,.09,22),o%2===0?t:i,[0,.1+o*.13,0]);k(n,new je(.45,.44,.12,22),i,[0,.62,0]),k(n,new xe(.18,14,12),i,[0,.78,0],[0,0,0],[1.1,.75,1.1]),k(n,new pt(.17,.3,14),s,[0,.96,0],[Math.PI,0,.12]),k(n,new xe(.15,12,10),s,[.01,.92,0]),k(n,new pt(.12,.08,6),r,[.03,1.07,0])}function fM(n,e){const t=J(e.ceramicStyle?"#D9A76E":"#F2B463",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#8A4848":"#A64D58",{roughness:.35,emissive:"#D45B66",emissiveIntensity:.2});k(n,new xe(.42,20,14),t,[0,.56,0],[0,0,.12],[1.18,.86,.56]),k(n,new pt(.28,.34,8),t,[-.52,.54,0],[0,0,-Math.PI*.5],[1,1,.45]),k(n,new dt(.32,.14,.12),t,[.02,.94,0],[0,0,-.08]),k(n,new Vs(.14,0),i,[.02,.56,.24]),bi(n,"#52341F",.64,.26,.2,.042,e.ceramicStyle,!1),k(n,new je(.36,.4,.08,18),J("#EFE6D8"),[0,.06,0])}function pM(n,e){const t=J(e.ceramicStyle?"#F0ECE4":"#FFFBF5",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#3B4A41":"#2C4236",{roughness:.72}),s=J(e.ceramicStyle?"#D47B5E":"#FF865E",{roughness:.28,emissive:"#FF865E",emissiveIntensity:.14});k(n,new ct(.76,.66,.52,4,.22),t,[0,.42,0]),k(n,new ct(.46,.36,.55,3,.06),i,[0,.26,0]),k(n,new ct(.54,.18,.4,3,.08),s,[0,.79,0],[0,0,.08]),bi(n,"#2A221E",.52,.14,.26,.04,e.ceramicStyle)}function mM(n,e){const t=J(e.ceramicStyle?"#E8CA89":"#FFDD78",{roughness:.24,ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#8A4F2C":"#9E5322",{roughness:.16}),s=J("#FFFBF3",{roughness:.4}),r=J("#E94452",{roughness:.15,emissive:"#FF4B5C",emissiveIntensity:.22});k(n,new je(.46,.5,.09,22),s,[0,.06,0]),k(n,new je(.32,.42,.54,22),t,[0,.36,0]),k(n,new je(.33,.35,.14,22),i,[0,.64,0]),k(n,new xe(.14,12,10),s,[0,.78,0],[0,0,0],[1.1,.75,1.1]),k(n,new xe(.125,14,12),r,[0,.94,0]),k(n,new je(.015,.015,.2,6),J("#5A9E5A"),[.04,1.09,0],[0,0,-.35]),bi(n,"#4A2B18",.38,.12,.37,.036,e.ceramicStyle)}function gM(n,e){const t=J(e.ceramicStyle?"#D9B282":"#EAB880",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#C76F57":"#FF8FAF",{roughness:.22}),s=J(e.ceramicStyle?"#7F9E8F":"#85CFA8",{roughness:.22}),r=["#FFD45A","#77B9E8","#A88EDB","#FFFFFF"];k(n,new Et(.36,.17,14,24),t,[0,.22,0],[Math.PI*.5,0,0]),k(n,new Et(.36,.15,12,24),i,[0,.29,0],[Math.PI*.5,0,0]),k(n,new Et(.28,.14,12,22),t,[0,.58,0],[Math.PI*.5,.12,0]),k(n,new Et(.28,.125,12,22),s,[0,.64,0],[Math.PI*.5,.12,0]);for(let o=0;o<8;o++){const a=o/8*Math.PI*2,l=J(r[o%r.length]);k(n,new ln(.022,.06,4,6),l,[Math.cos(a)*.36,.44,Math.sin(a)*.36],[Math.PI*.5,a,.3])}k(n,new Vs(.14,0),J("#FFE175",{emissive:"#FFCE54",emissiveIntensity:.35}),[0,.94,0])}function yM(n,e){const t=J(e.ceramicStyle?"#E4DFD5":"#EDE8DF",{ceramic:e.ceramicStyle}),i=J("#666B6E",{roughness:.4}),s=J(e.ceramicStyle?"#8DA396":"#8FA67E",{roughness:.25,emissive:"#8FA67E",emissiveIntensity:.15}),r=J(e.ceramicStyle?"#C76F57":"#C95A63",{roughness:.32}),o=J("#3B3D40",{roughness:.5});k(n,new ct(.68,1.02,.28,3,.09),t,[0,.56,0]),k(n,new ct(.54,.4,.06,2,.04),i,[0,.77,.14]),k(n,new dt(.42,.28,.04),s,[0,.77,.16]),k(n,new dt(.18,.06,.07),o,[-.15,.36,.16]),k(n,new dt(.06,.18,.07),o,[-.15,.36,.16]),k(n,new je(.052,.052,.07,12),r,[.18,.42,.16],[Math.PI*.5,0,0]),k(n,new je(.052,.052,.07,12),r,[.09,.33,.16],[Math.PI*.5,0,0]);for(let a=0;a<3;a++)k(n,new dt(.02,.11,.03),o,[.12+a*.05,.16,.145],[0,0,-.5])}function vM(n,e){const t=J(e.ceramicStyle?"#F0ECE4":"#FAF8F5",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#C76F57":"#EE7B56",{ceramic:e.ceramicStyle}),s=J("#2F3944",{roughness:.08,metalness:.85}),r=J("#B5BEC6",{roughness:.3,metalness:.7});k(n,new ct(.42,.4,.22,2,.07),t,[0,.44,-.22]),k(n,new ct(.46,.42,.36,3,.12),t,[0,.4,0]),k(n,new dt(.24,.14,.06),r,[0,.44,.18]),k(n,new dt(.46,.06,.38),i,[0,.24,0]);for(const o of[-1,1])k(n,new ln(.085,.2,6,10),t,[o*.3,.42,0],[0,0,o*.28]),k(n,new ln(.095,.14,6,10),t,[o*.13,.14,0]),k(n,new ct(.16,.09,.22,2,.04),i,[o*.13,.05,.03]);k(n,new xe(.36,22,18),t,[0,.88,0]),k(n,new xe(.26,18,14),s,[0,.88,.18],[0,0,0],[1.1,.92,.72]),k(n,new Et(.27,.042,8,22),r,[0,.62,0],[Math.PI*.5,0,0]),k(n,new je(.015,.015,.2,6),r,[.34,1.06,0]),k(n,new xe(.04,8,8),i,[.34,1.18,0])}function _M(n,e){const t=J(e.ceramicStyle?"#7F9E8F":"#7BC5B8",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#D9B282":"#F4CA69",{ceramic:e.ceramicStyle}),s=J("#2E3A40",{roughness:.18}),r=J("#72F2E2",{emissive:"#58EAD6",emissiveIntensity:.55});k(n,new ct(.76,.6,.48,3,.12),t,[0,.64,0]),k(n,new ct(.56,.36,.06,2,.05),s,[0,.68,.23]);for(const o of[-1,1])k(n,new xe(.055,10,8),r,[o*.13,.72,.27]),k(n,new je(.02,.02,.34,6),i,[o*.18,1.06,0],[0,0,-o*.36]),k(n,new xe(.045,8,8),i,[o*.24,1.22,0]),k(n,new ct(.18,.24,.22,2,.06),i,[o*.18,.14,0]);k(n,new dt(.24,.03,.04),r,[0,.59,.27]),k(n,new je(.05,.05,.06,10),i,[.32,.44,.24],[Math.PI*.5,0,0])}function MM(n,e){const t=J(e.ceramicStyle?"#F0ECE4":"#FAF3E7",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#C76F57":"#F28F4B",{ceramic:e.ceramicStyle}),s=J("#42484E",{roughness:.28,metalness:.72}),r=J("#66B8E8",{roughness:.08,metalness:.35,emissive:"#66B8E8",emissiveIntensity:.25});k(n,new ct(.84,.62,.42,3,.12),t,[0,.48,0]),k(n,new ct(.86,.22,.44,2,.06),i,[0,.46,0]),k(n,new je(.22,.24,.16,20),s,[0,.48,.24],[Math.PI*.5,0,0]),k(n,new je(.15,.15,.18,18),r,[0,.48,.26],[Math.PI*.5,0,0]),k(n,new ct(.18,.12,.08,2,.03),J("#FFE9A8",{emissive:"#FFE080",emissiveIntensity:.3}),[.24,.68,.21]),k(n,new je(.08,.08,.1,14),i,[-.26,.82,0]),k(n,new dt(.14,.14,.05),J("#F58B4B"),[-.14,.12,.2]),k(n,new dt(.14,.14,.05),J("#6EC6A8"),[0,.12,.2]),k(n,new dt(.14,.14,.05),J("#77B9E8"),[.14,.12,.2])}function SM(n,e){const t=J(e.ceramicStyle?"#7C92A3":"#77B9E8",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#F0ECE4":"#FFF7EA",{ceramic:e.ceramicStyle}),s=J(e.ceramicStyle?"#C76F57":"#F48466",{ceramic:e.ceramicStyle}),r=J("#FFE178",{emissive:"#FFCC4A",emissiveIntensity:.45});k(n,new ln(.32,.42,10,18),i,[0,.62,0]),k(n,new xe(.31,18,14,0,Math.PI*2,0,Math.PI*.45),s,[0,.86,0]),k(n,new Et(.14,.035,8,18),t,[0,.68,.31]),k(n,new xe(.11,12,10),r,[0,.68,.27]);for(let o=0;o<3;o++){const a=o/3*Math.PI*2+Math.PI/6;k(n,new pt(.14,.36,8),s,[Math.cos(a)*.32,.24,Math.sin(a)*.32],[0,-a,-Math.PI*.16])}k(n,new pt(.18,.22,12),r,[0,.12,0],[Math.PI,0,0])}function xM(n,e){const t=J(e.ceramicStyle?"#C8A565":"#D9AA66",{roughness:.32,metalness:.42}),i=J(e.ceramicStyle?"#F0ECE4":"#FAF0DF",{ceramic:e.ceramicStyle}),s=J("#E5C169",{roughness:.2,metalness:.78}),r=J("#3A2E26",{roughness:.2});k(n,new xe(.42,20,16),t,[0,.56,0],[0,0,0],[.98,1.12,.88]),k(n,new xe(.3,16,12),i,[0,.46,.18],[0,0,0],[.95,.95,.62]);for(const o of[-1,1])k(n,new pt(.13,.22,6),t,[o*.25,1,0],[0,0,-o*.35]),k(n,new Et(.145,.032,8,18),s,[o*.16,.74,.3]),k(n,new xe(.085,12,10),r,[o*.16,.74,.28]),k(n,new xe(.03,8,8),J("#FFFFFF",{emissive:"#FFFFFF",emissiveIntensity:.4}),[o*.13,.77,.35]);k(n,new pt(.08,.18,6),s,[0,.62,.38],[Math.PI*.55,0,0]),k(n,new Et(.12,.035,8,14),s,[0,.56,-.44],[0,Math.PI*.5,0])}function bM(n,e){const t=J(e.ceramicStyle?"#F0ECE4":"#FFF7F4",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#C76F57":"#EA93A2",{ceramic:e.ceramicStyle}),s=J(e.ceramicStyle?"#B8624D":"#E0798C",{ceramic:e.ceramicStyle}),r=J("#D9B996",{ceramic:e.ceramicStyle}),o=J("#FFE694",{emissive:"#FFD058",emissiveIntensity:.65}),a=J(e.ceramicStyle?"#E3B0BA":"#FFBAC8",{ceramic:e.ceramicStyle});k(n,new je(.5,.56,.14,20),a,[0,.08,0]),k(n,new je(.28,.34,.34,18),t,[0,.3,0]),k(n,new je(.23,.28,.3,18),i,[0,.6,0]),k(n,new je(.27,.27,.07,18),r,[0,.78,0]),k(n,new je(.18,.18,.24,14),o,[0,.92,0]),k(n,new pt(.28,.28,18),s,[0,1.15,0]),k(n,new xe(.055,10,8),o,[0,1.3,0]);const l=[[-.36,.22,.22],[.36,.2,.18],[.22,.18,-.34]];for(const h of l)k(n,new xe(.13,10,8),a,h,[0,0,0],[1.1,.7,1.1])}function wM(n,e){const t=J(e.ceramicStyle?"#C76F57":"#F28E52",{roughness:e.ceramicStyle?.58:.35,ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#F0ECE4":"#FFF7EC",{ceramic:e.ceramicStyle}),s=J("#D9B282",{ceramic:e.ceramicStyle});k(n,new je(.22,.36,.62,6),t,[0,.34,-.02]),k(n,new pt(.26,.52,6),i,[0,.38,.16]),k(n,new Wl(.32,0),t,[0,.84,.04],[0,.3,0]),k(n,new pt(.16,.36,5),i,[0,.78,.36],[Math.PI*.5,.3,0]),k(n,new xe(.045,8,8),J("#3B2E26"),[0,.78,.53]);for(const r of[-1,1])k(n,new pt(.13,.38,4),t,[r*.2,1.18,0],[0,Math.PI*.25,-r*.18]),k(n,new pt(.08,.26,4),s,[r*.2,1.16,.05],[0,Math.PI*.25,-r*.18]);k(n,new pt(.22,.62,6),t,[.34,.42,-.22],[.4,.2,-.9]),k(n,new pt(.12,.24,6),i,[.56,.56,-.32],[.4,.2,-.9])}function TM(n,e){const t=J(e.ceramicStyle?"#A8825B":"#C99A6B",{ceramic:e.ceramicStyle}),i=J("#FFF1CA",{emissive:"#FFD678",emissiveIntensity:.45,roughness:.5}),s=J(e.ceramicStyle?"#7C92A3":"#7D95B5",{ceramic:e.ceramicStyle}),r=J(e.ceramicStyle?"#C76F57":"#F27D68",{ceramic:e.ceramicStyle});k(n,new je(.32,.38,.1,8),t,[0,.08,0]),k(n,new je(.3,.3,.56,12),i,[0,.42,0]);for(let o=0;o<4;o++){const a=o/4*Math.PI*2+Math.PI*.25;k(n,new dt(.055,.62,.055),t,[Math.cos(a)*.31,.42,Math.sin(a)*.31])}k(n,new pt(.48,.3,6),s,[0,.86,0]),k(n,new xe(.075,10,8),r,[0,1.06,0]),k(n,new je(.04,.07,.18,8),r,[.4,.62,0])}function EM(n,e){const t=J(e.ceramicStyle?"#7C92A3":"#77B9E8",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#F0ECE4":"#FAF7F0",{ceramic:e.ceramicStyle}),s=J("#C8F0FF",{emissive:"#9CE3FF",emissiveIntensity:.3});k(n,new xe(.42,20,16),t,[0,.48,.06],[0,0,0],[1,.82,1.28]),k(n,new xe(.32,16,12),i,[0,.32,.1],[0,0,0],[.96,.56,1.1]),k(n,new pt(.16,.42,10),t,[0,.56,-.5],[-.9,0,0]);for(const r of[-1,1])k(n,new xe(.18,12,8),t,[r*.18,.72,-.68],[.2,0,r*.4],[1.2,.25,.7]),k(n,new xe(.18,12,8),t,[r*.44,.38,.1],[0,0,-r*.35],[1,.28,.6]);bi(n,"#222A32",.48,.24,.44,.045,e.ceramicStyle),k(n,new xe(.08,10,8),s,[-.08,.94,.08]),k(n,new xe(.065,10,8),s,[.1,.98,.06])}function CM(n,e){const t=J(e.ceramicStyle?"#F0ECE4":"#FAF3E7",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#C76F57":"#EC845E",{ceramic:e.ceramicStyle}),s=J("#D9B282",{ceramic:e.ceramicStyle}),r=J(e.ceramicStyle?"#7F9E8F":"#7BC994",{ceramic:e.ceramicStyle});k(n,new je(.46,.5,.12,16),r,[0,.06,0]),k(n,new je(.24,.36,.76,12),t,[0,.48,0]),k(n,new pt(.32,.32,12),i,[0,1,0]);const o=new Wt;o.position.set(0,.78,.3),o.rotation.z=Math.PI*.25;for(let a=0;a<4;a++){const l=a/4*Math.PI*2,h=new Ke(new dt(.11,.48,.035),s);h.position.set(Math.cos(l)*.28,Math.sin(l)*.28,0),h.rotation.z=l+Math.PI*.5,o.add(h)}k(o,new xe(.08,10,8),i,[0,0,.03]),n.add(o)}function AM(n,e){const t=J(e.ceramicStyle?"#F0ECE4":"#FAF7FF",{ceramic:e.ceramicStyle}),i=J(e.ceramicStyle?"#968499":"#B596EB",{roughness:.22,emissive:"#A88EDB",emissiveIntensity:.18}),s=J("#A2ECFF",{roughness:.08,transparent:!e.forCore,opacity:.75,emissive:"#7FE0FF",emissiveIntensity:.38}),r=J("#FFD260",{roughness:.18,metalness:.78,emissive:"#FFC942",emissiveIntensity:.25});k(n,new je(.5,.54,.14,16),t,[0,.08,0]),k(n,new je(.2,.26,.68,8),s,[0,.48,0]),k(n,new pt(.26,.42,8),i,[0,1,0]),k(n,new Vs(.11,0),r,[0,1.28,0]);for(let o=0;o<3;o++){const a=o/3*Math.PI*2;k(n,new je(.12,.14,.42,8),t,[Math.cos(a)*.34,.32,Math.sin(a)*.34]),k(n,new pt(.15,.24,8),i,[Math.cos(a)*.34,.65,Math.sin(a)*.34])}k(n,new Et(.46,.028,8,24),r,[0,.68,0],[1.2,.25,0])}const ud={rubber_duck:Kl,lucky_cat:oM,space_cat:aM,shiba_bot:lM,cloud_bunny:cM,capy_spa:hM,boba_tea:uM,matcha_cake:dM,taiyaki:fM,sushi_roll:pM,pudding_cup:mM,donut_tower:gM,handheld_console:yM,mini_astronaut:vM,vinyl_bot:_M,toy_camera:MM,gacha_capsule:SM,clock_owl:xM,sakura_lighthouse:bM,spirit_fox:wM,moon_lantern:TM,coral_whale:EM,wind_mill:CM,glass_castle:AM};function Nh(n,e="theme_blindbox"){const t=new Wt;return t.name=`toy_${n}`,(ud[n]??Kl)(t,{ceramicStyle:e==="theme_ceramic",forCore:!1}),t}function RM(n,e){const t=new Wt;(ud[n]??Kl)(t,{ceramicStyle:e==="theme_ceramic",forCore:!0}),t.updateMatrixWorld(!0);const s=[];t.traverse(y=>{if(y instanceof Ke){let g=y.geometry.clone();if(g.index){const _=g.toNonIndexed();g.dispose(),g=_}g.applyMatrix4(y.matrixWorld);const m=g.getAttribute("position");if(!m){g.dispose();return}g.getAttribute("uv")&&g.deleteAttribute("uv"),g.getAttribute("normal")||g.computeVertexNormals();const p=y.material,S=p.color?p.color.clone():new Re("#FFD678"),v=new Float32Array(m.count*3);for(let _=0;_<m.count;_++)v[_*3]=S.r,v[_*3+1]=S.g,v[_*3+2]=S.b;g.setAttribute("color",new an(v,3)),s.push(g)}}),t.traverse(y=>{y instanceof Ke&&(y.geometry.dispose(),Array.isArray(y.material)?y.material.forEach(g=>g.dispose()):y.material.dispose())});const r=od(s,!1);for(const y of s)y.dispose();if(!r)throw new Error(`Failed to merge hidden core geometry for toy ${n}`);r.computeBoundingBox();const o=r.boundingBox,a=new F,l=new F;o.getCenter(a),o.getSize(l),r.translate(-a.x,-a.y,-a.z);const c=1.38/Math.max(l.x,l.y,l.z,.01);r.scale(c,c,c);const u=Sr(e),d=new bn({vertexColors:!0,roughness:u.id==="theme_ceramic"?.36:.24,metalness:.14,emissive:new Re(u.coreGlowColor),emissiveIntensity:.28}),f=new Ke(r,d);return f.name=`core_${n}`,f.castShadow=!0,f.receiveShadow=!0,f}function Oh(n,e){const t=new Wt,i=new _r({color:e.id==="theme_ceramic"?"#E4DDD2":"#EFE8DF",roughness:.42,metalness:.02,transparent:!0,opacity:.68,clearcoat:.3,clearcoatRoughness:.35});k(t,new xe(.32,16,12),i,[0,.44,0],[0,0,0],[.95,1,.85]),k(t,new xe(.34,16,12),i,[0,.9,0],[0,0,0],[1.08,.92,.88]);for(const o of[-1,1])k(t,new pt(.13,.24,10),i,[o*.23,1.18,0],[0,0,-o*.22]),k(t,new ln(.085,.14,6,8),i,[o*.16,.14,0]),k(t,new ln(.075,.2,6,8),i,[o*.34,.48,0],[0,0,o*.52]);const s=new Zt({map:n,color:"#FFFFFF",transparent:!0,opacity:.94,depthWrite:!1}),r=new Ke(new yn(.46,.46),s);return r.position.set(0,.72,.34),t.add(r),t}function zi(n){n.traverse(e=>{if(e instanceof Ke||e instanceof Bu||e instanceof Wy){e.geometry?.dispose();const t=e.material;if(Array.isArray(t))for(const i of t)i.dispose();else t&&t.dispose()}})}const ui=220,io=80,Bi=1100,zh=300,Gh=200,Hh=280,so=24,ro=28,PM=.062,ki=.44,rr=.34,Vh=-.78,Wh=1.18,nt=new st,Ui=new Si,FM=new F,kn=new F,xt=new Re,or=new F,Xh=new F,DM=new Re("#FFFFFF");new st().makeScale(0,0,0);function Ta(n){const e=1-Math.max(0,Math.min(1,n));return 1-e*e*e}function IM(n){const e=Math.max(0,Math.min(1,n)),t=1.70158;return 1+(t+1)*Math.pow(e-1,3)+t*Math.pow(e-1,2)}class LM{constructor(e){this.envRT=null,this.floorGroup=new Wt,this.floorMesh=null,this.plinthTrimMesh=null,this.puzzlePivot=new Wt,this.voxelRoot=new Wt,this.coreGroup=new Wt,this.coreMesh=null,this.popRingAlphas=new Float32Array(so),this.bounds=[5,5,5],this.gridCenter=new F(2,2,2),this.coreCell={x:2,y:2,z:2},this.toyId="rubber_duck",this.blocks=new Map,this.blockOrder=[],this.flyingBlocks=[],this.particles=[],this.popRings=[],this.blockerHighlight=null,this.beamArcs=[],this.hintBlockId=null,this.chainHighlightIds=new Set,this.hammerTargetBlockId=null,this.cameraPunch=0,this.xrayActive=!1,this.xrayLocalTimer=0,this.won=!1,this.winElapsed=0,this.elapsedTime=0,this.lastDrawCalls=0,this.yaw=ki,this.pitch=rr,this.targetYaw=ki,this.targetPitch=rr,this.yawVel=0,this.pitchVel=0,this.radius=10.5,this.targetRadius=10.5,this.fittedRadius=10.5,this.minRadius=5.5,this.maxRadius=22,this.targetOffset=new F(0,0,0),this.raycaster=new av,this.disposed=!1,this.width=Math.max(1,e.width),this.height=Math.max(1,e.height),this.dpr=e.devicePixelRatio??(Number(globalThis.devicePixelRatio)||1),this.themeId=e.themeId??"theme_blindbox",this.theme=Sr(this.themeId),this.anchorResolver=e.anchorResolver??{},e.renderer?(this.renderer=e.renderer,this.ownsRenderer=!1):(this.renderer=new Ol({canvas:e.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.ownsRenderer=!0),this.qualityTier=id({renderer:this.renderer,explicitTier:e.quality}),this.quality=Ps(this.renderer,this.qualityTier,this.dpr),this.renderer.setSize(this.width,this.height,!1),this.renderer.toneMappingExposure=this.theme.lighting.exposure,this.scene=new Co,this.camera=new pn(38,this.width/this.height,.2,120),this.textures=rd(e.canvasFactory),this.rebuildEnvironment(),this.backdropMat=hd(this.theme);const t=new xe(52,24,16);this.backdropMesh=new Ke(t,this.backdropMat),this.backdropMesh.renderOrder=-10,this.scene.add(this.backdropMesh),this.hemiLight=new Vu(this.theme.lighting.hemiSky,this.theme.lighting.hemiGround,this.theme.lighting.hemiIntensity),this.scene.add(this.hemiLight),this.keyLight=new pr(this.theme.lighting.keyColor,this.theme.lighting.keyIntensity),this.keyLight.position.set(...this.theme.lighting.keyPosition),this.keyLight.castShadow=this.quality.shadowsEnabled,this.quality.shadowsEnabled&&this.configureKeyLightShadow(),this.scene.add(this.keyLight),this.fillLight=new pr(this.theme.lighting.fillColor,this.theme.lighting.fillIntensity),this.fillLight.position.set(...this.theme.lighting.fillPosition),this.scene.add(this.fillLight),this.rimLight=new pr(this.theme.lighting.rimColor,this.theme.lighting.rimIntensity),this.rimLight.position.set(...this.theme.lighting.rimPosition),this.scene.add(this.rimLight),this.cubeGeo=Bh(this.quality.roundedSegments),this.twinGeo=kh(this.quality.roundedSegments),this.iceGeo=Uh(Math.max(2,this.quality.roundedSegments-1)),this.highlightGeo=nM(2),this.quadGeo=iM(),this.particleGeo=new dt(.16,.16,.045),this.popRingGeo=new yn(1.24,1.24),this.popRingGeo.setAttribute("aAlpha",new yl(this.popRingAlphas,1)),this.arcGeo=new Xt,this.cubeMat=new _r({color:"#FFFFFF",map:this.textures.vinylMap,bumpMap:this.textures.vinylBumpMap,bumpScale:this.theme.blockBumpScale,roughness:this.theme.blockRoughness,metalness:this.theme.blockMetalness,clearcoat:this.theme.blockClearcoat,clearcoatRoughness:this.theme.blockClearcoatRoughness,envMapIntensity:this.quality.envMapIntensity*this.theme.env.intensity}),this.woodMat=new bn({color:"#FFFFFF",map:this.textures.beechWoodMap,bumpMap:this.textures.beechWoodBumpMap,bumpScale:this.theme.woodBumpScale,roughness:this.theme.woodRoughness,metalness:.02,envMapIntensity:this.quality.envMapIntensity*.55}),this.twinMat=this.cubeMat.clone(),this.sideArrowMat=new bn({color:"#FFFFFF",map:this.textures.arrowRaisedMap,bumpMap:this.textures.arrowRaisedBumpMap,bumpScale:this.theme.arrowBumpScale,transparent:!0,alphaTest:.06,roughness:this.theme.arrowRoughness,metalness:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.capFrontMat=new bn({color:"#FFFFFF",map:this.textures.capFrontRaisedMap,transparent:!0,alphaTest:.06,roughness:this.theme.arrowRoughness,metalness:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.iceMat=new _r({color:this.theme.iceColor,map:this.textures.iceFrostMap,bumpMap:this.textures.iceFrostBumpMap,bumpScale:.025,emissive:new Re(this.theme.iceEmissive),emissiveIntensity:.22,roughness:.14,metalness:.05,transparent:!0,opacity:this.theme.iceOpacity,clearcoat:.9,clearcoatRoughness:.1,depthWrite:!1}),this.mysteryBadgeMat=new bn({color:this.theme.mysteryBadgeColor,map:this.textures.mysteryBadgeMap,bumpMap:this.textures.mysteryBadgeBumpMap,bumpScale:.02,transparent:!0,alphaTest:.08,roughness:.3,metalness:.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),this.turnerGearMat=new bn({color:this.theme.turnerBadgeColor,map:this.textures.turnerGearMap,bumpMap:this.textures.turnerGearBumpMap,bumpScale:.02,transparent:!0,alphaTest:.08,roughness:this.theme.turnerRoughness,metalness:this.theme.turnerMetalness,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),this.highlightMat=new Zt({color:"#FFFFFF",transparent:!0,opacity:.62,depthWrite:!1,depthTest:!0}),this.xrayMat=rM(this.theme),this.particleMat=new Zt({color:"#FFFFFF",transparent:!0,opacity:.95}),this.popRingMat=new In({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,side:Pn,blending:yi,vertexShader:`
        attribute float aAlpha;
        varying vec2 vUv;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vUv = uv;
          vAlpha = aAlpha;
          #ifdef USE_INSTANCING_COLOR
            vColor = instanceColor;
          #else
            vColor = vec3(1.0);
          #endif
          vec4 worldPos = vec4(position, 1.0);
          #ifdef USE_INSTANCING
            worldPos = instanceMatrix * worldPos;
          #endif
          gl_Position = projectionMatrix * modelViewMatrix * worldPos;
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float ring = smoothstep(0.50, 0.66, d) * (1.0 - smoothstep(0.76, 0.96, d));
          float alpha = ring * vAlpha;
          if (alpha < 0.01) discard;
          vec3 col = mix(vColor, vec3(1.0), 0.28 * smoothstep(0.60, 0.72, d));
          gl_FragColor = vec4(col, alpha);
          #include <colorspace_fragment>
        }
      `}),this.arcMat=new Zt({color:this.theme.blockedArc,transparent:!0,opacity:.96,depthWrite:!1,depthTest:!1}),this.cubeMesh=this.makeInstanced(this.cubeGeo,this.cubeMat,ui,!0,!0),this.woodCubeMesh=this.makeInstanced(this.cubeGeo,this.woodMat,ui,!0,!0),this.twinMesh=this.makeInstanced(this.twinGeo,this.twinMat,io,!0,!0),this.sideArrowMesh=this.makeInstanced(this.quadGeo,this.sideArrowMat,Bi,!1,!1),this.capFrontMesh=this.makeInstanced(this.quadGeo,this.capFrontMat,zh,!1,!1),this.iceShellMesh=this.makeInstanced(this.iceGeo,this.iceMat,Gh,!1,!1),this.mysteryBadgeMesh=this.makeInstanced(this.quadGeo,this.mysteryBadgeMat,Bi,!1,!1),this.turnerGearMesh=this.makeInstanced(this.quadGeo,this.turnerGearMat,Bi,!1,!1),this.highlightMesh=this.makeInstanced(this.highlightGeo,this.highlightMat,ro,!1,!1),this.particleMesh=this.makeInstanced(this.particleGeo,this.particleMat,Hh,!1,!1),this.popRingMesh=this.makeInstanced(this.popRingGeo,this.popRingMat,so,!1,!1),this.sideArrowMesh.renderOrder=2,this.capFrontMesh.renderOrder=2,this.mysteryBadgeMesh.renderOrder=3,this.turnerGearMesh.renderOrder=3,this.iceShellMesh.renderOrder=4,this.highlightMesh.renderOrder=8,this.popRingMesh.renderOrder=8,this.particleMesh.renderOrder=7,this.arcMesh=new Ke(this.arcGeo,this.arcMat),this.arcMesh.visible=!1,this.arcMesh.renderOrder=9;const i=new Iu({map:this.textures.softGlowMap,color:this.theme.coreGlowColor,transparent:!0,opacity:.55,blending:po,depthWrite:!1});this.coreHalo=new Bu(i),this.coreHalo.scale.set(2.4,2.4,1),this.coreHalo.renderOrder=1,this.coreGroup.add(this.coreHalo),this.voxelRoot.add(this.cubeMesh,this.woodCubeMesh,this.twinMesh,this.sideArrowMesh,this.capFrontMesh,this.iceShellMesh,this.mysteryBadgeMesh,this.turnerGearMesh,this.highlightMesh,this.particleMesh,this.popRingMesh,this.arcMesh,this.coreGroup),this.puzzlePivot.add(this.voxelRoot),this.scene.add(this.floorGroup),this.scene.add(this.puzzlePivot),this.rebuildFloor(),this.applyThemeMaterials(),this.rebuildCoreMesh(this.toyId),this.updateCameraFit(),this.updateCameraTransform()}makeInstanced(e,t,i,s,r){const o=new ku(e,t,i);o.count=0,o.castShadow=s,o.receiveShadow=r,o.frustumCulled=!1;const a=new Re("#FFFFFF");for(let l=0;l<Math.min(8,i);l++)o.setColorAt(l,a);return o}configureKeyLightShadow(){const e=this.quality.shadowMapSize||1024;this.keyLight.shadow.mapSize.set(e,e);const t=this.keyLight.shadow.camera,i=Math.max(7.5,Math.max(this.bounds[0],this.bounds[1],this.bounds[2])*1.4);t.left=-i,t.right=i,t.top=i,t.bottom=-i,t.near=1,t.far=36,t.updateProjectionMatrix(),this.keyLight.shadow.bias=-8e-4,this.keyLight.shadow.normalBias=.03,this.keyLight.shadow.radius=this.theme.lighting.shadowRadius}rebuildEnvironment(){this.envRT&&(this.envRT.dispose(),this.envRT=null),this.envRT=sd(this.renderer,this.theme,this.qualityTier),this.scene.environment=this.envRT?this.envRT.texture:null}rebuildFloor(){this.floorMesh&&(this.floorGroup.remove(this.floorMesh),this.floorMesh.geometry.dispose(),this.floorMesh.material.dispose(),this.floorMesh=null),this.plinthTrimMesh&&(this.floorGroup.remove(this.plinthTrimMesh),this.plinthTrimMesh.geometry.dispose(),this.plinthTrimMesh.material.dispose(),this.plinthTrimMesh=null);const e=Math.max(this.bounds[0],this.bounds[2],4),t=-this.bounds[1]*.5-.14;if(this.quality.useBlobShadow){const i=new yn(e*1.95,e*1.95),s=new Zt({map:this.textures.blobShadowMap,transparent:!0,opacity:this.theme.id==="theme_ceramic"?.65:.52,depthWrite:!1});this.floorMesh=new Ke(i,s),this.floorMesh.rotation.x=-Math.PI*.5,this.floorMesh.position.y=t,this.floorGroup.add(this.floorMesh);return}if(this.theme.useSteppedPlinth){const i=sM(),s=Math.max(.8,e/5.2);i.scale(s,1,s);const r=new bn({color:this.theme.plinthColor,map:this.textures.ceramicMap,bumpMap:this.textures.ceramicBumpMap,bumpScale:.008,roughness:.78,metalness:.02});this.floorMesh=new Ke(i,r),this.floorMesh.receiveShadow=!0,this.floorMesh.position.y=t+.14,this.floorGroup.add(this.floorMesh)}else{const i=new yn(34,34),s=new sv({color:new Re(this.theme.plinthShadowColor),opacity:this.theme.lighting.shadowOpacity});this.floorMesh=new Ke(i,s),this.floorMesh.rotation.x=-Math.PI*.5,this.floorMesh.position.y=t-.16,this.floorMesh.receiveShadow=!0,this.floorGroup.add(this.floorMesh)}}applyThemeMaterials(){const e=this.theme;this.renderer.toneMappingExposure=e.lighting.exposure,this.backdropMat.uniforms.uTopColor.value.set(e.bgTop),this.backdropMat.uniforms.uMidColor.value.set(e.bgMid),this.backdropMat.uniforms.uBottomColor.value.set(e.bgBottom),this.backdropMat.uniforms.uGlowColor.value.set(e.bgGlow),this.backdropMat.uniforms.uSunbeamStrength.value=e.bgSunbeamStrength,this.hemiLight.color.set(e.lighting.hemiSky),this.hemiLight.groundColor.set(e.lighting.hemiGround),this.hemiLight.intensity=e.lighting.hemiIntensity,this.keyLight.color.set(e.lighting.keyColor),this.keyLight.intensity=e.lighting.keyIntensity,this.keyLight.position.set(...e.lighting.keyPosition),this.keyLight.shadow.radius=e.lighting.shadowRadius,this.fillLight.color.set(e.lighting.fillColor),this.fillLight.intensity=e.lighting.fillIntensity,this.fillLight.position.set(...e.lighting.fillPosition),this.rimLight.color.set(e.lighting.rimColor),this.rimLight.intensity=e.lighting.rimIntensity,this.rimLight.position.set(...e.lighting.rimPosition);const t=e.id==="theme_ceramic";this.cubeMat.map=t?this.textures.ceramicMap:this.textures.vinylMap,this.cubeMat.bumpMap=t?this.textures.ceramicBumpMap:this.textures.vinylBumpMap,this.cubeMat.bumpScale=e.blockBumpScale,this.cubeMat.roughness=e.blockRoughness,this.cubeMat.metalness=e.blockMetalness,this.cubeMat.clearcoat=e.blockClearcoat,this.cubeMat.clearcoatRoughness=e.blockClearcoatRoughness,this.cubeMat.envMapIntensity=this.quality.envMapIntensity*e.env.intensity,this.cubeMat.needsUpdate=!0,this.twinMat.map=this.cubeMat.map,this.twinMat.bumpMap=this.cubeMat.bumpMap,this.twinMat.bumpScale=e.blockBumpScale,this.twinMat.roughness=e.blockRoughness,this.twinMat.metalness=e.blockMetalness,this.twinMat.clearcoat=e.blockClearcoat,this.twinMat.clearcoatRoughness=e.blockClearcoatRoughness,this.twinMat.envMapIntensity=this.cubeMat.envMapIntensity,this.twinMat.needsUpdate=!0,this.woodMat.roughness=e.woodRoughness,this.woodMat.bumpScale=e.woodBumpScale,this.woodMat.needsUpdate=!0,this.sideArrowMat.map=t?this.textures.arrowEngravedMap:this.textures.arrowRaisedMap,this.sideArrowMat.bumpMap=t?this.textures.arrowEngravedBumpMap:this.textures.arrowRaisedBumpMap,this.sideArrowMat.bumpScale=e.arrowBumpScale,this.sideArrowMat.roughness=e.arrowRoughness,this.sideArrowMat.needsUpdate=!0,this.capFrontMat.map=t?this.textures.capFrontEngravedMap:this.textures.capFrontRaisedMap,this.capFrontMat.roughness=e.arrowRoughness,this.capFrontMat.needsUpdate=!0,this.iceMat.color.set(e.iceColor),this.iceMat.emissive.set(e.iceEmissive),this.iceMat.opacity=e.iceOpacity,this.iceMat.needsUpdate=!0,this.mysteryBadgeMat.color.set(e.mysteryBadgeColor),this.turnerGearMat.color.set(e.turnerBadgeColor),this.turnerGearMat.metalness=e.turnerMetalness,this.turnerGearMat.roughness=e.turnerRoughness,this.xrayMat.uniforms.uTint.value.set(e.xrayTint),this.xrayMat.uniforms.uRimColor.value.set(e.xrayRimColor),this.xrayMat.uniforms.uOpacity.value=e.xrayOpacity,this.coreHalo.material.color.set(e.coreGlowColor)}rebuildCoreMesh(e){this.coreMesh&&(this.coreGroup.remove(this.coreMesh),this.coreMesh.geometry.dispose(),this.coreMesh.material.dispose(),this.coreMesh=null);const t=RM(e,this.themeId);this.coreMesh=t,this.coreGroup.add(t),this.coreGroup.position.set(this.coreCell.x,this.coreCell.y,this.coreCell.z)}updateCameraFit(){const e=this.width/Math.max(1,this.height),t=Math.max(this.bounds[0],this.bounds[2]),i=this.bounds[1],s=Rn.degToRad(this.camera.fov),r=Math.tan(s*.5),o=r*e,a=(this.bounds[0]*Math.abs(Math.cos(ki))+this.bounds[2]*Math.abs(Math.sin(ki)))*.5+.16,l=(i*.94+t*.34)*.5+.16,h=t*.45,c=e<.85?.48:e<1.15?.52:.58,u=e<.85?.84:.56,d=l/(r*c),f=a/(o*u);this.fittedRadius=Math.max(6.2,Math.max(d,f)+h*.45),this.minRadius=Math.max(4,this.fittedRadius*.56),this.maxRadius=Math.max(18,this.fittedRadius*1.9),this.targetOffset.set(0,e<.85?-.18:0,0)}updateCameraTransform(){const e=Math.cos(this.pitch),t=this.radius+this.cameraPunch*.34,i=this.targetOffset.x+t*e*Math.sin(this.yaw),s=this.targetOffset.y+t*Math.sin(this.pitch),r=this.targetOffset.z+t*e*Math.cos(this.yaw);this.camera.position.set(i,s,r),this.camera.lookAt(this.targetOffset),this.camera.updateMatrixWorld()}syncXrayMaterials(e){const t=e?this.xrayMat:this.cubeMat,i=e?this.xrayMat:this.woodMat,s=e?this.xrayMat:this.twinMat;this.cubeMesh.material!==t&&(this.cubeMesh.material=t,this.cubeMesh.castShadow=!e),this.woodCubeMesh.material!==i&&(this.woodCubeMesh.material=i,this.woodCubeMesh.castShadow=!e),this.twinMesh.material!==s&&(this.twinMesh.material=s,this.twinMesh.castShadow=!e),this.sideArrowMat.opacity=e?.42:1,this.capFrontMat.opacity=e?.36:1,this.iceMat.opacity=e?this.theme.iceOpacity*.52:this.theme.iceOpacity}setAnchorResolver(e){this.anchorResolver=e}loadLevel(e,t){t?.themeId&&t.themeId!==this.themeId&&this.setTheme(t.themeId),this.bounds=[e.bounds[0],e.bounds[1],e.bounds[2]],this.gridCenter.set((this.bounds[0]-1)*.5,(this.bounds[1]-1)*.5,(this.bounds[2]-1)*.5),this.coreCell=e.coreCell,this.toyId=At.some(i=>i.id===e.toyId)?e.toyId:"rubber_duck",this.voxelRoot.position.set(-this.gridCenter.x,-this.gridCenter.y,-this.gridCenter.z),this.puzzlePivot.position.set(0,0,0),this.voxelRoot.updateMatrixWorld(!0),this.blocks.clear(),this.blockOrder=[];for(const i of e.blocks)this.blocks.set(i.id,{id:i.id,kind:i.kind,color:i.color,direction:i.direction,cells:i.cells,iceRemaining:i.iceRemaining,revealed:i.revealed,removed:i.removed,bumpTimer:0,bumpDuration:.24,revealSpinTimer:0,turnSpinTimer:0,turnPrevAngle:0,icePulseTimer:0}),this.blockOrder.push(i.id);this.flyingBlocks=[],this.particles=[],this.popRings=[],this.blockerHighlight=null,this.beamArcs=[],this.hintBlockId=null,this.chainHighlightIds.clear(),this.hammerTargetBlockId=null,this.cameraPunch=0,this.xrayActive=!1,this.xrayLocalTimer=0,this.won=!1,this.winElapsed=0,this.syncXrayMaterials(!1),this.quality.shadowsEnabled&&this.configureKeyLightShadow(),this.rebuildFloor(),this.rebuildCoreMesh(this.toyId),this.updateCameraFit(),this.targetYaw=ki,this.targetPitch=rr,this.yaw=ki,this.pitch=rr,this.radius=this.fittedRadius,this.targetRadius=this.fittedRadius,this.yawVel=0,this.pitchVel=0,this.updateCameraTransform(),this.rebuildInstances(0)}syncBlocks(e,t){const i=new Set;for(const s of e){i.add(s.id);const r=this.blocks.get(s.id);r?(!r.revealed&&s.revealed&&(r.revealSpinTimer=.42),r.direction!==s.direction&&(r.turnSpinTimer=.28),r.iceRemaining>s.iceRemaining&&(r.icePulseTimer=.26),r.kind=s.kind,r.color=s.color,r.direction=s.direction,r.cells=s.cells,r.iceRemaining=s.iceRemaining,r.revealed=s.revealed,r.removed=s.removed):(this.blocks.set(s.id,{id:s.id,kind:s.kind,color:s.color,direction:s.direction,cells:s.cells,iceRemaining:s.iceRemaining,revealed:s.revealed,removed:s.removed,bumpTimer:0,bumpDuration:.24,revealSpinTimer:0,turnSpinTimer:0,turnPrevAngle:0,icePulseTimer:0}),this.blockOrder.push(s.id))}t?.xrayActive!==void 0&&(this.xrayActive=t.xrayActive,this.syncXrayMaterials(this.xrayActive||this.xrayLocalTimer>0)),t?.hintBlockId!==void 0&&(this.hintBlockId=t.hintBlockId),t?.hammerTargetBlockId!==void 0&&(this.hammerTargetBlockId=t.hammerTargetBlockId),i.size!==this.blockOrder.length&&(this.blockOrder=e.map(s=>s.id))}setTheme(e){e!==this.themeId&&(this.themeId=e,this.theme=Sr(e),this.applyThemeMaterials(),this.rebuildEnvironment(),this.rebuildFloor(),this.rebuildCoreMesh(this.toyId))}setQuality(e){if(e===this.qualityTier)return;this.qualityTier=e,this.quality=Ps(this.renderer,e,this.dpr),this.keyLight.castShadow=this.quality.shadowsEnabled,this.quality.shadowsEnabled&&this.configureKeyLightShadow();const t=Bh(this.quality.roundedSegments),i=kh(this.quality.roundedSegments),s=Uh(Math.max(2,this.quality.roundedSegments-1));this.cubeMesh.geometry=t,this.woodCubeMesh.geometry=t,this.twinMesh.geometry=i,this.iceShellMesh.geometry=s,this.cubeGeo.dispose(),this.twinGeo.dispose(),this.iceGeo.dispose(),this.cubeGeo=t,this.twinGeo=i,this.iceGeo=s,this.cubeMat.envMapIntensity=this.quality.envMapIntensity*this.theme.env.intensity,this.twinMat.envMapIntensity=this.cubeMat.envMapIntensity,this.woodMat.envMapIntensity=this.quality.envMapIntensity*.55,this.rebuildEnvironment(),this.rebuildFloor()}setXrayActive(e){this.xrayActive=e,e||(this.xrayLocalTimer=0),this.syncXrayMaterials(e)}setHintBlock(e){this.hintBlockId=e}setChainHighlightIds(e){this.chainHighlightIds.clear();for(let t=0;t<e.length;t++)this.chainHighlightIds.add(e[t])}setHammerTargetBlock(e){this.hammerTargetBlockId=e}orbitBy(e,t){this.targetYaw-=e*.0082,this.targetPitch=Rn.clamp(this.targetPitch+t*.0082,Vh,Wh),this.yawVel=-e*.0082*14,this.pitchVel=t*.0082*10}zoomBy(e){!Number.isFinite(e)||e<=0||(this.targetRadius=Rn.clamp(this.targetRadius/e,this.minRadius,this.maxRadius))}rotateStep90(e=1){const t=Math.PI*.5,i=Math.round(this.targetYaw/t)*t+e*t;this.targetYaw=i,this.yawVel=0,this.pitchVel=0}resetCamera(){this.targetYaw=ki,this.targetPitch=rr,this.targetRadius=this.fittedRadius,this.yawVel=0,this.pitchVel=0}resize(e,t,i){this.width=Math.max(1,e),this.height=Math.max(1,t),i!==void 0&&(this.dpr=i),Ps(this.renderer,this.qualityTier,this.dpr),this.renderer.setSize(this.width,this.height,!1),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix();const s=this.fittedRadius;this.updateCameraFit();const r=s>0?this.targetRadius/s:1;this.targetRadius=Rn.clamp(this.fittedRadius*r,this.minRadius,this.maxRadius),this.updateCameraTransform()}screenToLocalRay(e,t){this.camera.updateMatrixWorld(),this.voxelRoot.updateMatrixWorld(!0);const i=new ye(e*2-1,-(t*2-1));this.raycaster.setFromCamera(i,this.camera);const s=this.raycaster.ray.origin.clone(),r=s.clone().add(this.raycaster.ray.direction),o=this.voxelRoot.worldToLocal(s),l=this.voxelRoot.worldToLocal(r).sub(o).normalize();return{origin:[o.x,o.y,o.z],direction:[l.x,l.y,l.z]}}getBlockScreenPoint(e){const t=this.blocks.get(e);if(!t)return null;const i=this.getBlockCenterLocal(t);return this.localPointToScreen(i)}getCoreScreenPoint(){return this.localPointToScreen(new F(this.coreCell.x,this.coreCell.y,this.coreCell.z))}getDrawCallCount(){return this.lastDrawCalls}playEvents(e){for(const t of e)this.playEvent(t)}playEvent(e){switch(e.type){case"launch_to_box":{const t=this.blocks.get(e.blockId),i=e.chainIndex??0,s=e.chainSize??1,r=i*PM;t&&(this.spawnFlyingBlock(t,"box",this.anchorResolver.getBoxAnchor?.(e.boxIndex)??{x:.5,y:.14},r,i,s),s>=2&&i===0&&(this.cameraPunch=Math.max(this.cameraPunch,s>=3?.95:.6)));break}case"launch_to_dock":{const t=this.blocks.get(e.blockId);t&&this.spawnFlyingBlock(t,"dock",this.anchorResolver.getDockAnchor?.(e.dockIndex)??{x:.5,y:.8},0,0,1);break}case"magnet_pull":{const t=this.anchorResolver.getBoxAnchor?.(e.boxIndex)??{x:.5,y:.14},i=this.screenAnchorToLocal(t,this.radius*.85);e.blockIds.forEach((s,r)=>{const o=this.blocks.get(s);if(o){const a=this.getBlockCenterLocal(o);this.beamArcs.push({fromLocal:a.clone(),toLocal:i.clone(),timer:0,duration:.55,color:new Re(this.theme.magnetBeamColor),height:1.6}),this.spawnFlyingBlock(o,"magnet",t,r*.065,r,e.blockIds.length)}}),this.cameraPunch=Math.max(this.cameraPunch,.72);break}case"blocked":{const t=this.blocks.get(e.blockId);t&&(t.bumpTimer=t.bumpDuration),this.blockerHighlight={blockId:e.blockId,blockerId:e.blockerId,timer:0,duration:1.15};const i=this.blocks.get(e.blockId),s=this.blocks.get(e.blockerId);i&&s&&this.beamArcs.push({fromLocal:this.getBlockCenterLocal(i),toLocal:this.getBlockCenterLocal(s),timer:0,duration:1.15,color:new Re(this.theme.blockedArc),height:1.65});break}case"ice_crack":{const t=this.blocks.get(e.blockId);t&&(t.icePulseTimer=.28,this.spawnBurst(this.getBlockCenterLocal(t),"#B8EEFF",e.remaining===0?18:9,"shard"));break}case"mystery_reveal":{const t=this.blocks.get(e.blockId);t&&(t.revealSpinTimer=.45,this.spawnBurst(this.getBlockCenterLocal(t),this.theme.coreGlowColor,12,"sparkle"));break}case"turner_rotate":{const t=this.blocks.get(e.blockId);t&&(t.turnSpinTimer=.28,this.spawnBurst(this.getBlockCenterLocal(t),this.theme.turnerBadgeColor,6,"sparkle"));break}case"hammer_break":{const t=this.blocks.get(e.blockId);t&&(this.spawnBurst(this.getBlockCenterLocal(t),this.theme.blockColors[e.color],22,"shard"),this.spawnBurst(this.getBlockCenterLocal(t),"#FFFFFF",8,"sparkle"));break}case"box_complete":{const t=this.anchorResolver.getBoxAnchor?.(e.boxIndex)??{x:.5,y:.14},i=this.screenAnchorToLocal(t,this.radius*.85);this.spawnBurst(i,this.theme.blockColors[e.color],24,"confetti"),this.spawnBurst(i,"#FFF3BE",14,"sparkle"),this.spawnPopRing(i,"#FFE27A",.04,.42,.65,2.25),this.cameraPunch=Math.max(this.cameraPunch,.72);break}case"xray_start":{this.xrayLocalTimer=e.durationSec,this.syncXrayMaterials(!0);break}case"win":{this.won=!0,this.winElapsed=0;const t=new F(this.coreCell.x,this.coreCell.y,this.coreCell.z);for(let i=0;i<4;i++)this.spawnBurst(t.clone().add(new F((i-1.5)*.55,.3,0)),this.theme.confettiColors[i%this.theme.confettiColors.length],18,"confetti");this.spawnBurst(t,this.theme.coreGlowColor,22,"sparkle");break}}}render(e){if(this.disposed)return;const t=Math.min(Math.max(e,0),.05);if(this.elapsedTime+=t,Math.abs(this.yawVel)>.001||Math.abs(this.pitchVel)>.001){this.targetYaw+=this.yawVel*t*.08,this.targetPitch=Rn.clamp(this.targetPitch+this.pitchVel*t*.08,Vh,Wh);const s=Math.exp(-9.5*t);this.yawVel*=s,this.pitchVel*=s}const i=1-Math.exp(-10.5*t);if(this.yaw+=(this.targetYaw-this.yaw)*i,this.pitch+=(this.targetPitch-this.pitch)*i,this.radius+=(this.targetRadius-this.radius)*i,this.updateCameraTransform(),this.xrayLocalTimer>0&&(this.xrayLocalTimer=Math.max(0,this.xrayLocalTimer-t),this.xrayLocalTimer===0&&!this.xrayActive&&this.syncXrayMaterials(!1)),this.won){this.winElapsed+=t;const s=IM(Math.min(1,this.winElapsed/.65));this.coreGroup.scale.setScalar(1+.55*s),this.coreGroup.rotation.y+=t*1.15,this.coreGroup.position.set(this.coreCell.x,this.coreCell.y+Math.sin(this.elapsedTime*2.2)*.14+s*.3,this.coreCell.z),this.coreHalo.material.opacity=.72+Math.sin(this.elapsedTime*3.8)*.15,this.coreHalo.scale.setScalar(3.2+Math.sin(this.elapsedTime*3.2)*.25)}else{const s=this.xrayActive||this.xrayLocalTimer>0?1.38:1;this.coreGroup.scale.setScalar(1+Math.sin(this.elapsedTime*2.5)*.03),this.coreGroup.rotation.y=Math.sin(this.elapsedTime*.9)*.22,this.coreGroup.position.set(this.coreCell.x,this.coreCell.y+Math.sin(this.elapsedTime*2)*.04,this.coreCell.z),this.coreHalo.material.opacity=(.42+Math.sin(this.elapsedTime*2.8)*.12)*s,this.coreHalo.scale.setScalar(2.3*s),this.coreMesh&&(this.coreMesh.material.emissiveIntensity=.26*(s>1?1.85:1))}this.stepAnimations(t),this.rebuildInstances(t),this.renderer.render(this.scene,this.camera),this.lastDrawCalls=this.renderer.info.render.calls}dispose(){this.disposed||(this.disposed=!0,this.cubeGeo.dispose(),this.twinGeo.dispose(),this.iceGeo.dispose(),this.highlightGeo.dispose(),this.quadGeo.dispose(),this.particleGeo.dispose(),this.popRingGeo.dispose(),this.arcGeo.dispose(),this.cubeMat.dispose(),this.woodMat.dispose(),this.twinMat.dispose(),this.sideArrowMat.dispose(),this.capFrontMat.dispose(),this.iceMat.dispose(),this.mysteryBadgeMat.dispose(),this.turnerGearMat.dispose(),this.highlightMat.dispose(),this.xrayMat.dispose(),this.particleMat.dispose(),this.popRingMat.dispose(),this.arcMat.dispose(),this.backdropMat.dispose(),this.backdropMesh.geometry.dispose(),this.coreHalo.material.dispose(),zi(this.floorGroup),this.coreMesh&&(this.coreMesh.geometry.dispose(),this.coreMesh.material.dispose()),this.textures.dispose(),this.envRT&&(this.envRT.dispose(),this.envRT=null),this.ownsRenderer&&this.renderer.dispose())}getBlockCenterLocal(e){const t=e.cells[0];if(e.cells.length>=2){const i=e.cells[1];return new F((t.x+i.x)*.5,(t.y+i.y)*.5,(t.z+i.z)*.5)}return new F(t.x,t.y,t.z)}localPointToScreen(e){this.voxelRoot.updateMatrixWorld(!0);const t=e.clone();this.voxelRoot.localToWorld(t),t.project(this.camera);const i=t.x*.5+.5,s=-t.y*.5+.5;return{nx:i,ny:s,x:i*this.width,y:s*this.height,visible:t.z>=-1&&t.z<=1}}screenAnchorToLocal(e,t){this.camera.updateMatrixWorld(),this.voxelRoot.updateMatrixWorld(!0);const i=new ye(e.x*2-1,-(e.y*2-1));this.raycaster.setFromCamera(i,this.camera);const s=this.raycaster.ray.origin.clone().addScaledVector(this.raycaster.ray.direction,t);return this.voxelRoot.worldToLocal(s)}spawnFlyingBlock(e,t,i,s,r=0,o=1){const a=this.getBlockCenterLocal(e),l=this.screenAnchorToLocal(i,this.radius*.85),h={block:{id:e.id,kind:e.kind,color:e.color,direction:e.direction,cells:e.cells,revealed:!0},startLocal:a,endAnchor:i,endLocalFallback:l,elapsed:0,delay:s,duration:t==="box"?.48:t==="magnet"?.56:.4,arcHeight:t==="box"?2.4+Math.min(r*.25,.6):t==="magnet"?2.8:1.7,spinAxis:new F(Math.random()-.5,1,Math.random()-.5).normalize(),kind:t,trailAccum:0,chainIndex:r,chainSize:o,burstFired:!1};s<=.001&&this.fireLaunchBurst(h),this.flyingBlocks.push(h)}fireLaunchBurst(e){if(e.burstFired)return;e.burstFired=!0;const t=this.theme.blockColors[e.block.color],i=e.chainSize>=2,s=e.kind==="dock"?7:i?e.chainIndex>=1?15:11:9,r=e.kind==="dock"?4:i?9:5;this.spawnBurst(e.startLocal,t,s,"shard"),this.spawnBurst(e.startLocal,i?"#FFE68A":"#FFFFFF",r,"sparkle"),this.spawnPopRing(e.startLocal,t,0,.3,.52,i?1.7:1.42),i&&this.spawnPopRing(e.startLocal,"#FFE27A",.055,.34,.44,1.95)}spawnPopRing(e,t,i,s,r,o){this.popRings.length>=so&&this.popRings.shift(),this.popRings.push({pos:e.clone(),color:new Re(t),elapsed:0,delay:i,duration:s,startScale:r,endScale:o})}spawnBurst(e,t,i,s){const r=this.quality.maxParticles,o=new Re(t);for(let a=0;a<i;a++){this.particles.length>=r&&this.particles.shift();const l=Math.random()*Math.PI*2,h=s==="confetti"?.35+Math.random()*.9:(Math.random()-.25)*1.4,c=s==="sparkle"?1.4+Math.random()*2.2:2.6+Math.random()*3.8,u=s==="confetti"?new Re(this.theme.confettiColors[a%this.theme.confettiColors.length]):o.clone();this.particles.push({pos:e.clone(),vel:new F(Math.cos(l)*c,Math.abs(h)*c+1.2,Math.sin(l)*c),rot:new vn(Math.random()*6,Math.random()*6,Math.random()*6),rotVel:new F((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12),life:0,maxLife:s==="confetti"?.95+Math.random()*.55:.45+Math.random()*.35,scale:s==="confetti"?1.05+Math.random()*.5:s==="shard"?.8+Math.random()*.65:.65+Math.random()*.45,color:u,gravity:s==="sparkle"?-1.4:-8.5,shape:s})}}stepAnimations(e){for(const r of this.blocks.values())r.bumpTimer>0&&(r.bumpTimer=Math.max(0,r.bumpTimer-e)),r.revealSpinTimer>0&&(r.revealSpinTimer=Math.max(0,r.revealSpinTimer-e)),r.turnSpinTimer>0&&(r.turnSpinTimer=Math.max(0,r.turnSpinTimer-e)),r.icePulseTimer>0&&(r.icePulseTimer=Math.max(0,r.icePulseTimer-e));this.cameraPunch>.001&&(this.cameraPunch*=Math.exp(-11*e),this.cameraPunch<.002&&(this.cameraPunch=0));const t=[];for(const r of this.flyingBlocks){if(r.elapsed+=e,r.elapsed<r.delay){t.push(r);continue}r.burstFired||this.fireLaunchBurst(r);const o=(r.elapsed-r.delay)/r.duration;if(o>=1){const l=r.endAnchor?this.screenAnchorToLocal(r.endAnchor,this.radius*.85):r.endLocalFallback;this.spawnBurst(l,r.chainSize>=2?"#FFE68A":this.theme.trailColor,r.kind==="dock"?4:9,"sparkle");continue}r.trailAccum+=e;const a=r.chainSize>=2?.02:.032;if(r.trailAccum>=a&&this.particles.length<this.quality.maxParticles){r.trailAccum=0;const l=this.sampleFlightPos(r,Ta(o));this.particles.push({pos:l,vel:new F((Math.random()-.5)*.45,.25+Math.random()*.35,(Math.random()-.5)*.45),rot:new vn(0,0,Math.random()*Math.PI),rotVel:new F(0,0,5.5),life:0,maxLife:r.chainSize>=2?.38:.3,scale:r.chainSize>=2?.72:.55,color:new Re(r.kind==="magnet"?this.theme.magnetBeamColor:r.chainSize>=2?"#FFE27A":this.theme.trailColor),gravity:0,shape:"sparkle"})}t.push(r)}this.flyingBlocks=t;const i=[];for(const r of this.popRings)r.elapsed+=e,!(r.elapsed>=r.delay+r.duration)&&i.push(r);this.popRings=i;const s=[];for(const r of this.particles)r.life+=e,!(r.life>=r.maxLife)&&(r.vel.y+=r.gravity*e,r.pos.addScaledVector(r.vel,e),r.rot.x+=r.rotVel.x*e,r.rot.y+=r.rotVel.y*e,r.rot.z+=r.rotVel.z*e,s.push(r));this.particles=s,this.blockerHighlight&&(this.blockerHighlight.timer+=e,this.blockerHighlight.timer>=this.blockerHighlight.duration&&(this.blockerHighlight=null)),this.beamArcs=this.beamArcs.filter(r=>(r.timer+=e,r.timer<r.duration))}sampleFlightPos(e,t){const i=e.endAnchor?this.screenAnchorToLocal(e.endAnchor,this.radius*.85):e.endLocalFallback,s=e.startLocal.clone().lerp(i,.5);s.y+=e.arcHeight;const r=s.clone().sub(this.gridCenter);r.y=0,r.lengthSq()>.001&&s.addScaledVector(r.normalize(),.75);const o=1-t;return new F(o*o*e.startLocal.x+2*o*t*s.x+t*t*i.x,o*o*e.startLocal.y+2*o*t*s.y+t*t*i.y,o*o*e.startLocal.z+2*o*t*s.z+t*t*i.z)}rebuildInstances(e){let t=0,i=0,s=0,r=0,o=0,a=0,l=0,h=0,c=0;const u=m=>this.theme.woodColors.includes(m),d=(m,p,S,v=1)=>{const _=tM(m,S),C=v===1?null:this.getBlockCenterLocal(m);C&&S&&C.add(S);const E=m.kind==="mystery"&&!m.revealed;for(const A of _){const w=v===1||!C?A.center:A.center.clone().sub(C).multiplyScalar(v).add(C).addScaledVector(A.normal,.46*(v-1)),M=A.size*v;if(E){l<Bi&&(wa(w,A.normal,M*1.12,nt),this.mysteryBadgeMesh.setMatrixAt(l,nt),l++);continue}A.role==="side"?(r<Bi&&(bl(m.direction,or),Q_(w,A.normal,or,M,nt),this.sideArrowMesh.setMatrixAt(r,nt),xt.set(this.theme.arrowColors[p]),this.sideArrowMesh.setColorAt(r,xt),r++),m.kind==="turner"&&h<Bi&&(wa(w,A.normal,M*1.15,nt),this.turnerGearMesh.setMatrixAt(h,nt),h++)):A.role==="front"&&o<zh&&(wa(w,A.normal,M,nt),this.capFrontMesh.setMatrixAt(o,nt),xt.set(this.theme.capColors[p]),this.capFrontMesh.setColorAt(o,xt),o++)}};for(const m of this.blockOrder){const p=this.blocks.get(m);if(!p||p.removed)continue;let S=1;const v=FM.set(0,0,0);if(p.bumpTimer>0){const x=1-p.bumpTimer/p.bumpDuration,R=Math.sin(x*Math.PI*2.5)*Math.exp(-x*3)*.28;bl(p.direction,or),v.addScaledVector(or,R),S*=1-Math.abs(R)*.14}if(p.revealSpinTimer>0){const x=1-p.revealSpinTimer/.45;S*=1+Math.sin(x*Math.PI)*.14}const _=this.hintBlockId===p.id,C=_&&!this.blockerHighlight,E=this.hammerTargetBlockId===p.id,A=!_&&!E&&!this.blockerHighlight&&this.chainHighlightIds.has(p.id);let w=0;if(C){const x=.5+.5*Math.sin(this.elapsedTime*5.2);S*=1+x*.04,c<ro&&(bs(p,nt,1.03+x*.03,v),this.highlightMesh.setMatrixAt(c,nt),xt.set(this.theme.hintHighlight),this.highlightMesh.setColorAt(c,xt),c++)}else if(A){const x=.5+.5*Math.sin(this.elapsedTime*4.4);S*=1+x*.024,w=.04+x*.09}if(E&&c<ro&&(bs(p,nt,1.05,v),this.highlightMesh.setMatrixAt(c,nt),xt.set(this.theme.blockedHighlight),this.highlightMesh.setColorAt(c,xt),c++),this.blockerHighlight&&this.blockerHighlight.blockerId===p.id&&c<ro){const x=.5+.5*Math.sin(this.blockerHighlight.timer*20);bs(p,nt,1.07+x*.05,v),this.highlightMesh.setMatrixAt(c,nt),xt.set(this.theme.blockedHighlight),this.highlightMesh.setColorAt(c,xt),c++}const M=p.kind==="mystery"&&!p.revealed;if(xt.set(M?this.theme.mysteryBodyColor:this.theme.blockColors[p.color]),w>0&&!M&&xt.lerp(DM,w),bs(p,nt,S,v),p.cells.length>=2?s<io&&(this.twinMesh.setMatrixAt(s,nt),this.twinMesh.setColorAt(s,xt),s++):!M&&u(p.color)?i<ui&&(this.woodCubeMesh.setMatrixAt(i,nt),this.woodCubeMesh.setColorAt(i,xt),i++):t<ui&&(this.cubeMesh.setMatrixAt(t,nt),this.cubeMesh.setColorAt(t,xt),t++),d(p,p.color,v),p.iceRemaining>0&&a<Gh){const x=p.icePulseTimer>0?1.05+Math.sin(p.icePulseTimer*28)*.04:p.iceRemaining===1?.99:1.015;bs(p,nt,x,v),this.iceShellMesh.setMatrixAt(a,nt),a++}}for(const m of this.flyingBlocks){if(m.elapsed<m.delay){const E=m.delay>0?Math.min(1,m.elapsed/m.delay):1,A=1+Math.sin(E*Math.PI*.5)*.16;bs(m.block,nt,A),xt.set(this.theme.blockColors[m.block.color]),m.block.cells.length>=2?s<io&&(this.twinMesh.setMatrixAt(s,nt),this.twinMesh.setColorAt(s,xt),s++):u(m.block.color)?i<ui&&(this.woodCubeMesh.setMatrixAt(i,nt),this.woodCubeMesh.setColorAt(i,xt),i++):t<ui&&(this.cubeMesh.setMatrixAt(t,nt),this.cubeMesh.setColorAt(t,xt),t++),d(m.block,m.block.color,void 0,A);continue}const p=Math.min(1,(m.elapsed-m.delay)/m.duration),S=Ta(p),v=this.sampleFlightPos(m,S),_=p<.14?1+p/.14*.1:Rn.lerp(1.1,.42,(p-.14)/.86),C=S*Math.PI*1.45;if(Ui.setFromAxisAngle(m.spinAxis,C),kn.setScalar(_),nt.compose(v,Ui,kn),xt.set(this.theme.blockColors[m.block.color]),m.block.cells.length>=2?s<io&&(this.twinMesh.setMatrixAt(s,nt),this.twinMesh.setColorAt(s,xt),s++):u(m.block.color)?i<ui&&(this.woodCubeMesh.setMatrixAt(i,nt),this.woodCubeMesh.setColorAt(i,xt),i++):t<ui&&(this.cubeMesh.setMatrixAt(t,nt),this.cubeMesh.setColorAt(t,xt),t++),r<Bi){Xh.set(0,0,1).applyQuaternion(Ui),or.set(0,1,0).applyQuaternion(Ui);const E=v.clone().addScaledVector(Xh,.465*_);kn.set(qh(_),qh(_),1),nt.compose(E,Ui,kn),this.sideArrowMesh.setMatrixAt(r,nt),this.sideArrowMesh.setColorAt(r,new Re(this.theme.arrowColors[m.block.color])),r++}}let f=0;for(const m of this.particles){if(f>=Hh)break;const p=1-m.life/m.maxLife,S=m.scale*Math.max(.05,p);Ui.setFromEuler(m.rot),m.shape==="confetti"?kn.set(S*1.4,S*.72,S*.35):m.shape==="shard"?kn.set(S,S,S*1.8):kn.set(S*.85,S*.85,S*.85),nt.compose(m.pos,Ui,kn),this.particleMesh.setMatrixAt(f,nt),this.particleMesh.setColorAt(f,m.color),f++}let y=0;for(const m of this.popRings){if(y>=so)break;if(m.elapsed<m.delay)continue;const p=Math.min(1,(m.elapsed-m.delay)/m.duration),S=Ta(p),v=Rn.lerp(m.startScale,m.endScale,S);kn.set(v,v,1),nt.compose(m.pos,this.camera.quaternion,kn),this.popRingMesh.setMatrixAt(y,nt),this.popRingMesh.setColorAt(y,m.color),this.popRingAlphas[y]=(1-p)*(1-p)*.88,y++}y>0&&(this.popRingGeo.getAttribute("aAlpha").needsUpdate=!0);const g=this.blockerHighlight!==null;if(this.highlightMat.depthTest=!g,this.highlightMat.opacity=g?.68:.24,this.beamArcs.length>0){const m=this.beamArcs[this.beamArcs.length-1],p=m.fromLocal.clone().lerp(m.toLocal,.5);p.y+=m.height;const S=new Hl(m.fromLocal,p,m.toLocal),v=new Xl(S,20,.105,8,!1);this.arcMesh.geometry.dispose(),this.arcMesh.geometry=v,this.arcGeo=v,this.arcMat.color.copy(m.color);const _=1-m.timer/m.duration;this.arcMat.opacity=Math.max(0,Math.min(.98,_*1.45)),this.arcMesh.visible=!0}else this.arcMesh.visible=!1;this.commitInstanced(this.cubeMesh,t),this.commitInstanced(this.woodCubeMesh,i),this.commitInstanced(this.twinMesh,s),this.commitInstanced(this.sideArrowMesh,r),this.commitInstanced(this.capFrontMesh,o),this.commitInstanced(this.iceShellMesh,a),this.commitInstanced(this.mysteryBadgeMesh,l),this.commitInstanced(this.turnerGearMesh,h),this.commitInstanced(this.highlightMesh,c),this.commitInstanced(this.particleMesh,f),this.commitInstanced(this.popRingMesh,y)}commitInstanced(e,t){e.count=t,e.visible=t>0,t>0&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0))}}function qh(n){return .68*n}const Ea=9,Ca=90,Yh=new st,$h=new Si,Zh=new F;class BM{constructor(e){this.envRT=null,this.shelfGroup=new Wt,this.shelfToysGroup=new Wt,this.pedestalGroup=new Wt,this.heroGroup=new Wt,this.unlocked=new Set,this.focusedToyId="space_cat",this.activeSeries="all",this.page=0,this.mode="unbox",this.elapsedTime=0,this.lastDrawCalls=0,this.particles=[],this.yaw=0,this.pitch=.14,this.targetYaw=0,this.targetPitch=.14,this.radius=12,this.targetRadius=12,this.lookY=1.35,this.targetLookY=1.35,this.heroSpin=0,this.disposed=!1,this.width=Math.max(1,e.width),this.height=Math.max(1,e.height),this.dpr=e.devicePixelRatio??(Number(globalThis.devicePixelRatio)||1),this.themeId=e.themeId??"theme_blindbox",this.theme=Sr(this.themeId),e.renderer?(this.renderer=e.renderer,this.ownsRenderer=!1):(this.renderer=new Ol({canvas:e.canvas,antialias:!0,alpha:!1,preserveDrawingBuffer:!0}),this.ownsRenderer=!0),this.qualityTier=id({renderer:this.renderer,explicitTier:e.quality}),this.quality=Ps(this.renderer,this.qualityTier,this.dpr),this.renderer.setSize(this.width,this.height,!1),this.renderer.toneMappingExposure=this.theme.lighting.exposure,this.scene=new Co,this.camera=new pn(38,this.width/this.height,.2,80),this.textures=rd(e.canvasFactory),this.rebuildEnvironment(),this.backdropMat=hd(this.theme),this.backdropMesh=new Ke(new xe(40,20,14),this.backdropMat),this.backdropMesh.renderOrder=-10,this.scene.add(this.backdropMesh),this.hemiLight=new Vu(this.theme.lighting.hemiSky,this.theme.lighting.hemiGround,.66),this.scene.add(this.hemiLight),this.keyLight=new pr("#FFF4DF",1.85),this.keyLight.position.set(4.5,8.5,7.5),this.quality.shadowsEnabled&&(this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.keyLight.shadow.camera.left=-5,this.keyLight.shadow.camera.right=5,this.keyLight.shadow.camera.top=5,this.keyLight.shadow.camera.bottom=-5,this.keyLight.shadow.bias=-.001),this.scene.add(this.keyLight),this.fillLight=new pr("#D2E4FA",.36),this.fillLight.position.set(-6,4,5),this.scene.add(this.fillLight),this.particleGeo=new dt(.11,.11,.03),this.particleMat=new Zt({color:"#FFFFFF",transparent:!0,opacity:.95}),this.particleMesh=new ku(this.particleGeo,this.particleMat,Ca),this.particleMesh.count=0,this.particleMesh.frustumCulled=!1,this.scene.add(this.shelfGroup),this.shelfGroup.add(this.shelfToysGroup),this.scene.add(this.pedestalGroup),this.pedestalGroup.add(this.heroGroup),this.scene.add(this.particleMesh),this.rebuildCabinet(),this.rebuildPedestal(),this.rebuildShelfToys(),this.rebuildHeroToy(),this.updateModeFraming(!0)}rebuildEnvironment(){this.envRT&&(this.envRT.dispose(),this.envRT=null),this.envRT=sd(this.renderer,this.theme,this.qualityTier),this.scene.environment=this.envRT?this.envRT.texture:null}rebuildCabinet(){this.shelfGroup.remove(this.shelfToysGroup),zi(this.shelfGroup),this.shelfGroup.clear(),this.shelfGroup.add(this.shelfToysGroup);const e=new bn({color:this.theme.shelfWoodColor,map:this.textures.beechWoodMap,bumpMap:this.textures.beechWoodBumpMap,bumpScale:.02,roughness:.56,metalness:.02}),t=new bn({color:this.theme.shelfBackColor,map:this.textures.beechWoodMap,roughness:.68,metalness:.02}),i=new Zt({color:this.theme.shelfLedColor}),s=new bn({color:"#C2C7CC",metalness:.8,roughness:.25}),r=4.35,o=4.35,a=1.02,l=.14,h=new Ke(new dt(r,o,.08),t);h.position.set(0,0,-a*.5),h.receiveShadow=!0,this.shelfGroup.add(h);for(let d=0;d<=3;d++){const f=-o*.5+d/3*o,y=new Ke(new ct(r+l,l,a,2,.025),e);y.position.set(0,f,0),y.castShadow=!0,y.receiveShadow=!0,this.shelfGroup.add(y);const g=-r*.5+d/3*r,m=new Ke(new ct(l,o+l,a,2,.025),e);m.position.set(g,0,0),m.castShadow=!0,m.receiveShadow=!0,this.shelfGroup.add(m)}const c=r/3-.24,u=o/3;for(let d=0;d<3;d++){const f=o*.5-d*u-l*.58;for(let y=0;y<3;y++){const g=-r*.5+(y+.5)*(r/3),m=new Ke(new dt(c,.045,.08),i);m.position.set(g,f,.2),this.shelfGroup.add(m)}}for(const d of[-1,1])for(const f of[-1,1]){const y=new Ke(new dt(.16,.09,.04),s);y.position.set(d*(r*.5-.14),f*(o*.5-.16),a*.5+.01),this.shelfGroup.add(y)}this.shelfGroup.position.set(0,1.35,-1.35)}rebuildPedestal(){this.pedestalGroup.remove(this.heroGroup),zi(this.pedestalGroup),this.pedestalGroup.clear(),this.pedestalGroup.add(this.heroGroup);const e=new _r({color:this.theme.pedestalGlassTint,roughness:.08,metalness:.02,transparent:!0,opacity:.58,clearcoat:1,clearcoatRoughness:.05}),t=new Ke(new je(1.48,1.56,.22,48),e);t.position.y=-.11,t.receiveShadow=!0,this.pedestalGroup.add(t);const i=new Zt({map:this.textures.blobShadowMap,transparent:!0,opacity:.44,depthWrite:!1}),s=new Ke(new yn(3.8,3.8),i);s.rotation.x=-Math.PI*.5,s.position.y=-.23,this.pedestalGroup.add(s);const r=new Zt({color:this.theme.pedestalRingColor,transparent:!0,opacity:.92});for(const l of[1.26,.98,.72]){const h=new Ke(new Et(l,l===1.26?.026:.015,10,48),r);h.rotation.x=Math.PI*.5,h.position.y=.01,this.pedestalGroup.add(h)}const o=new Zt({map:this.textures.softGlowMap,color:this.theme.pedestalRingColor,transparent:!0,opacity:.42,blending:po,depthWrite:!1}),a=new Ke(new yn(2.8,2.8),o);a.rotation.x=-Math.PI*.5,a.position.y=.015,this.pedestalGroup.add(a),this.pedestalGroup.position.set(0,-1.78,1.35),this.heroGroup.position.set(0,.04,0)}getFilteredToys(){return this.activeSeries==="all"?At.map(e=>e.id):At.filter(e=>e.series===this.activeSeries).map(e=>e.id)}rebuildShelfToys(){zi(this.shelfToysGroup),this.shelfToysGroup.clear();const e=this.getFilteredToys(),t=this.page*Ea,i=e.slice(t,t+Ea),s=4.35,r=4.35,o=s/3,a=r/3;i.forEach((l,h)=>{const c=Math.floor(h/3),u=h%3,d=-s*.5+(u+.5)*o,f=r*.5-(c+1)*a+.07,y=this.unlocked.has(l),g=y?Nh(l,this.themeId):Oh(this.textures.mysteryBadgeMap,this.theme);if(g.scale.setScalar(y?.72:.68),g.position.set(d,f,.02),l===this.focusedToyId){g.rotation.y=.25;const m=new Zt({color:this.theme.shelfSelectColor,transparent:!0,opacity:.92}),p=o-.16,S=a-.16,v=.048,_=.44,C=f+(a-.14)*.5,E=new Wt;E.userData.isSelectFrame=!0;const A=new Ke(new dt(p,v,v),m);A.position.set(d,C+S*.5-v*.5,_);const w=new Ke(new dt(p,v,v),m);w.position.set(d,C-S*.5+v*.5,_);const M=new Ke(new dt(v,S,v),m);M.position.set(d-p*.5+v*.5,C,_);const x=new Ke(new dt(v,S,v),m);x.position.set(d+p*.5-v*.5,C,_),E.add(A,w,M,x),this.shelfToysGroup.add(E)}this.shelfToysGroup.add(g)})}rebuildHeroToy(){if(zi(this.heroGroup),this.heroGroup.clear(),!this.focusedToyId){this.pedestalGroup.visible=this.mode==="unbox";return}const t=this.unlocked.has(this.focusedToyId)||this.mode==="unbox"?Nh(this.focusedToyId,this.themeId):Oh(this.textures.mysteryBadgeMap,this.theme);t.scale.setScalar(1.18),this.heroGroup.add(t),this.pedestalGroup.visible=this.mode==="unbox"}updateModeFraming(e){const t=this.width/Math.max(1,this.height),i=Rn.degToRad(this.camera.fov),s=Math.tan(i*.5),r=s*t,o=2.28,a=2.28;if(this.mode==="unbox"){const l=o/(r*(t<.85?.82:.54)),h=3.25/(s*(t<.85?.64:.62));this.targetYaw=0,this.targetPitch=.1,this.targetRadius=Math.max(l,h)+.35,this.targetLookY=t<.85?-.15:0}else{const l=t<.85?.88:.56,h=t<.85?.54:.56,c=o/(r*l),u=a/(s*h),d=Math.max(c,u);this.targetYaw=0,this.targetPitch=.03,this.targetRadius=d+.45;const f=d*s;this.targetLookY=1.35-f*(t<.85?.13:.14)}e&&(this.yaw=this.targetYaw,this.pitch=this.targetPitch,this.radius=this.targetRadius,this.lookY=this.targetLookY)}loadCollection(e,t){this.unlocked=new Set(e),t!==void 0&&(this.focusedToyId=t),this.rebuildShelfToys(),this.rebuildHeroToy()}setMode(e,t=!1){const i=this.mode!==e;if(this.mode=e,this.pedestalGroup.visible=e==="unbox",this.updateModeFraming(t),t){const s=this.mode==="unbox"?-.15:-1.2,r=this.radius*Math.cos(this.pitch)*Math.sin(this.yaw),o=this.lookY+this.radius*Math.sin(this.pitch),a=s+this.radius*Math.cos(this.pitch)*Math.cos(this.yaw);this.camera.position.set(r,o,a),this.camera.lookAt(0,this.lookY,s),this.camera.updateMatrixWorld()}i&&e==="unbox"&&this.playUnboxBurst()}setFocusedToy(e){this.focusedToyId=e,this.rebuildHeroToy(),this.rebuildShelfToys()}setSeries(e){this.activeSeries=e,this.page=0,this.rebuildShelfToys()}setPage(e){const t=this.getPageCount();this.page=Math.max(0,Math.min(t-1,Math.floor(e))),this.rebuildShelfToys()}getPageCount(){return Math.max(1,Math.ceil(this.getFilteredToys().length/Ea))}setTheme(e){e!==this.themeId&&(this.themeId=e,this.theme=Sr(e),this.backdropMat.uniforms.uTopColor.value.set(this.theme.bgTop),this.backdropMat.uniforms.uMidColor.value.set(this.theme.bgMid),this.backdropMat.uniforms.uBottomColor.value.set(this.theme.bgBottom),this.backdropMat.uniforms.uGlowColor.value.set(this.theme.bgGlow),this.backdropMat.uniforms.uSunbeamStrength.value=this.theme.bgSunbeamStrength,this.renderer.toneMappingExposure=this.theme.lighting.exposure,this.rebuildEnvironment(),this.rebuildCabinet(),this.rebuildPedestal(),this.rebuildShelfToys(),this.rebuildHeroToy())}setQuality(e){e!==this.qualityTier&&(this.qualityTier=e,this.quality=Ps(this.renderer,e,this.dpr),this.rebuildEnvironment())}playUnboxBurst(){const e=new F(0,-.75,1.35),t=this.theme.confettiColors;for(let i=0;i<42;i++){this.particles.length>=Ca&&this.particles.shift();const s=Math.random()*Math.PI*2,r=1.6+Math.random()*2.8;this.particles.push({pos:e.clone().add(new F((Math.random()-.5)*.9,(Math.random()-.5)*.5,(Math.random()-.5)*.6)),vel:new F(Math.cos(s)*r,1.6+Math.random()*2.2,Math.sin(s)*r*.65),rot:new vn(Math.random()*6,Math.random()*6,Math.random()*6),rotVel:new F((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8),life:0,maxLife:1.4+Math.random()*.9,color:new Re(t[i%t.length]),scale:.9+Math.random()*.6})}}orbitBy(e,t){this.targetYaw=Rn.clamp(this.targetYaw-e*.008,-.68,.68),this.targetPitch=Rn.clamp(this.targetPitch+t*.006,-.18,.58),this.mode==="unbox"&&(this.heroSpin-=e*.014)}zoomBy(e){!Number.isFinite(e)||e<=0||(this.targetRadius=Rn.clamp(this.targetRadius/e,4.6,12))}resetCamera(){this.updateModeFraming(!1),this.heroSpin=0}resize(e,t,i){this.width=Math.max(1,e),this.height=Math.max(1,t),i!==void 0&&(this.dpr=i),Ps(this.renderer,this.qualityTier,this.dpr),this.renderer.setSize(this.width,this.height,!1),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.updateModeFraming(!1)}render(e){if(this.disposed)return;const t=Math.min(Math.max(e,0),.05);this.elapsedTime+=t;const i=1-Math.exp(-8.5*t);this.yaw+=(this.targetYaw-this.yaw)*i,this.pitch+=(this.targetPitch-this.pitch)*i,this.radius+=(this.targetRadius-this.radius)*i,this.lookY+=(this.targetLookY-this.lookY)*i;const s=this.mode==="unbox"?-.15:-1.2,r=this.radius*Math.cos(this.pitch)*Math.sin(this.yaw),o=this.lookY+this.radius*Math.sin(this.pitch),a=s+this.radius*Math.cos(this.pitch)*Math.cos(this.yaw);this.camera.position.set(r,o,a),this.camera.lookAt(0,this.lookY,s),this.heroGroup.rotation.y=this.heroSpin+this.elapsedTime*.65,this.heroGroup.position.y=.04+Math.sin(this.elapsedTime*2.1)*.045,this.shelfToysGroup.children.forEach((c,u)=>{c.userData.isSelectFrame||(c.rotation.y=Math.sin(this.elapsedTime*.9+u*.8)*.12)});const l=[];let h=0;for(const c of this.particles)if(c.life+=t,!(c.life>=c.maxLife)&&(c.vel.y-=2.4*t,c.pos.addScaledVector(c.vel,t),c.rot.x+=c.rotVel.x*t,c.rot.y+=c.rotVel.y*t,c.rot.z+=c.rotVel.z*t,l.push(c),h<Ca)){const u=c.scale*Math.max(.05,1-c.life/c.maxLife);$h.setFromEuler(c.rot),Zh.set(u*1.4,u*.72,u*.3),Yh.compose(c.pos,$h,Zh),this.particleMesh.setMatrixAt(h,Yh),this.particleMesh.setColorAt(h,c.color),h++}this.particles=l,this.particleMesh.count=h,this.particleMesh.visible=h>0,h>0&&(this.particleMesh.instanceMatrix.needsUpdate=!0,this.particleMesh.instanceColor&&(this.particleMesh.instanceColor.needsUpdate=!0)),this.renderer.render(this.scene,this.camera),this.lastDrawCalls=this.renderer.info.render.calls}getDrawCallCount(){return this.lastDrawCalls}getShelfScreenRect(){this.camera.updateMatrixWorld();const e=-2.25,t=2.25,i=1.35-2.25,s=1.35+2.25,r=-.84,o=[new F(e,i,r),new F(t,i,r),new F(e,s,r),new F(t,s,r)];let a=1,l=0,h=1,c=0;for(const u of o){u.project(this.camera);const d=u.x*.5+.5,f=-u.y*.5+.5;d<a&&(a=d),d>l&&(l=d),f<h&&(h=f),f>c&&(c=f)}return{left:a,top:h,right:l,bottom:c,width:Math.max(0,l-a),height:Math.max(0,c-h)}}capturePosterDataUrl(e="image/png",t=.92){this.render(0);const i=this.renderer.domElement;return typeof i.toDataURL=="function"?i.toDataURL(e,t):""}dispose(){this.disposed||(this.disposed=!0,zi(this.shelfGroup),zi(this.pedestalGroup),this.backdropMesh.geometry.dispose(),this.backdropMat.dispose(),this.particleGeo.dispose(),this.particleMat.dispose(),this.textures.dispose(),this.envRT&&(this.envRT.dispose(),this.envRT=null),this.ownsRenderer&&this.renderer.dispose())}}const kM=2,UM=8e3,NM=2.6,Kh=2,ws={undo:40,magnet:120,hammer:100,xray:80},OM=120;function zM(n){return At.find(e=>e.id===n)??At[0]}function Jh(n){return n==="all"?At:At.filter(e=>e.series===n)}function Aa(n,e){const t=$u(n,120);return ql(t.passRatePct,e)}function GM(n){return{width:n.width,height:n.height,safeTop:n.safeTop,safeBottom:n.safeBottom,capsuleRect:n.capsuleRect}}class HM{constructor(e){this.previewTheme=null,this.privacyAccepted=!1,this.levelMode="campaign",this.currentLevelNumber=1,this.screen="playing",this.hammerAiming=!1,this.winState=null,this.lastFinishedCampaignLevel=null,this.showcaseFilter="all",this.showcasePage=0,this.showcaseSelectedToyId=At[0].id,this.returnScreenFromModal="playing",this.sidebarAvailable=!1,this.toastTone="info",this.toastTimerSec=0,this.boxCompleteStreak=0,this.lastBoxCompleteAtMs=0,this.lastActionAtMs=Date.now(),this.paused=!1,this.disposed=!1,this.rafId=0,this.lastFrameMs=0,this.lastSyncedHudSec=-1,this.lastHudGuideKey="",this.activePointers=new Map,this.lastPinchDistance=null,this.gestureStartMultiTouch=!1,this.unbindHide=null,this.unbindShow=null,this.webCleanups=[],this.loop=l=>{if(this.disposed)return;const h=(l-this.lastFrameMs)/1e3;this.lastFrameMs=l;const c=Math.min(Math.max(h,0),.05);this.paused||this.step(c),this.rafId=requestAnimationFrame(this.loop)},this.sdk=e.sdk,this.appMode=e.mode,this.canvas=e.canvas,this.profile=this.sdk.loadProfile(),this.locale=wv(this.sdk.platform,this.profile.settings.locale),this.syncDocumentLocale(),this.todayKey=Fv(),this.dailyDateKey=this.todayKey,this.dailyFreeUndoLeft=this.profile.freeUndoUsedDate===this.todayKey?0:kM,this.currentLevelNumber=Math.max(1,Math.min(Ts,this.profile.currentLevel));const t=this.sdk.getRuntimeInfo();this.viewportWidth=t.width,this.viewportHeight=t.height;const i=GM(t),s=this.getEffectiveTheme();this.renderer=new Ol({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.audio=new uv({createAudioContext:e.createAudioContext,createInnerAudioContext:e.createInnerAudioContext,soundEnabled:this.profile.settings.sound,musicEnabled:this.profile.settings.music,onHaptic:l=>{this.profile.settings.haptic&&this.sdk.vibrate(l)}}),this.sdk.setAudioMuteHandler(l=>{this.audio.setMuted(l),this.pushHudState()});const r=e.createCanvas?(l,h)=>e.createCanvas(l,h):void 0,o=e.createCanvas?()=>e.createCanvas():void 0;this.hudBridge=new L_({mode:this.appMode==="web"?"overlay":"texture",canvas:e.hudCanvas,safeArea:i,pixelRatio:t.pixelRatio,createCanvas:o}),this.gameScene=new LM({renderer:this.renderer,width:t.width,height:t.height,themeId:s,quality:this.profile.settings.quality,devicePixelRatio:t.pixelRatio,canvasFactory:r,anchorResolver:{getBoxAnchor:l=>this.hudBridge.getAnchors().boxes[l]??null,getDockAnchor:l=>this.hudBridge.getAnchors().dockSlots[l]??null}}),this.showcaseScene=new BM({renderer:this.renderer,width:t.width,height:t.height,themeId:s,quality:this.profile.settings.quality,devicePixelRatio:t.pixelRatio,canvasFactory:r}),this.showcaseScene.loadCollection(this.profile.unlockedToys,this.showcaseSelectedToyId);const a=Th(this.currentLevelNumber);this.sim=new Ch(a),this.gameScene.loadLevel(a,{themeId:s}),this.syncSceneFromSim(),this.pushHudState(),this.unbindHide=this.sdk.onHide(()=>this.handlePause()),this.unbindShow=this.sdk.onShow(()=>this.handleResume())}async start(){await this.sdk.init(),!this.disposed&&(this.startDouyinRecorderIfNeeded(),this.sdk.checkSidebarAvailable().then(e=>{this.disposed||(this.sidebarAvailable=e,this.pushHudState())}),this.lastFrameMs=performance.now(),this.loop(this.lastFrameMs))}resize(e,t,i){if(this.disposed)return;const s=this.sdk.getRuntimeInfo(),r=Math.max(1,e??s.width),o=Math.max(1,t??s.height);this.viewportWidth=r,this.viewportHeight=o;const a=Math.min(Math.max(1,i??s.pixelRatio),2),l={width:r,height:o,safeTop:s.safeTop,safeBottom:s.safeBottom,capsuleRect:s.platform==="web"?{top:6,bottom:38,left:r-96,right:r-10,width:86,height:32}:s.capsuleRect};this.hudBridge.resize(l,a),this.gameScene.resize(r,o,a),this.showcaseScene.resize(r,o,a),this.pushHudState()}bindWebInput(e){const t=l=>{if(l.button!==0&&l.pointerType==="mouse")return;try{e.setPointerCapture(l.pointerId)}catch{}const h=e.getBoundingClientRect();this.handlePointerDown(l.pointerId,l.clientX-h.left,l.clientY-h.top,l.timeStamp||Date.now())},i=l=>{const h=e.getBoundingClientRect();this.handlePointerMove(l.pointerId,l.clientX-h.left,l.clientY-h.top)},s=l=>{const h=e.getBoundingClientRect();this.handlePointerUp(l.pointerId,l.clientX-h.left,l.clientY-h.top,l.timeStamp||Date.now())},r=l=>{this.handlePointerCancel(l.pointerId)},o=l=>{l.preventDefault(),this.lastActionAtMs=Date.now();const h=l.deltaY<0?1.12:.89;this.getActive3DScene().zoomBy(h)},a=()=>{this.resize(window.innerWidth,window.innerHeight,window.devicePixelRatio||1)};e.addEventListener("pointerdown",t),e.addEventListener("pointermove",i),e.addEventListener("pointerup",s),e.addEventListener("pointercancel",r),e.addEventListener("wheel",o,{passive:!1}),window.addEventListener("resize",a),this.webCleanups.push(()=>{e.removeEventListener("pointerdown",t),e.removeEventListener("pointermove",i),e.removeEventListener("pointerup",s),e.removeEventListener("pointercancel",r),e.removeEventListener("wheel",o),window.removeEventListener("resize",a)})}handlePointerDown(e,t,i,s=Date.now()){if(!this.disposed)if(this.audio.unlock(),this.lastActionAtMs=Date.now(),this.activePointers.set(e,{id:e,startX:t,startY:i,lastX:t,lastY:i,startTimeMs:s,dragging:!1}),this.activePointers.size>=2){this.gestureStartMultiTouch=!0;for(const r of this.activePointers.values())r.dragging=!0;this.lastPinchDistance=this.computePinchDistance()}else this.gestureStartMultiTouch=!1,this.lastPinchDistance=null}handlePointerMove(e,t,i){if(this.disposed)return;const s=this.activePointers.get(e);if(!s)return;const r=t-s.lastX,o=i-s.lastY;if(s.lastX=t,s.lastY=i,this.lastActionAtMs=Date.now(),this.activePointers.size>=2){s.dragging=!0;const l=this.computePinchDistance();if(l!==null&&this.lastPinchDistance!==null&&this.lastPinchDistance>4){const h=l/this.lastPinchDistance;Math.abs(h-1)>.005&&this.getActive3DScene().zoomBy(h)}this.lastPinchDistance=l;return}if(this.gestureStartMultiTouch)return;const a=Math.hypot(t-s.startX,i-s.startY);!s.dragging&&a>yh&&(s.dragging=!0),s.dragging&&(this.screen==="playing"||this.screen==="showcase"||this.screen==="win_unbox")&&this.getActive3DScene().orbitBy(r,o)}handlePointerUp(e,t,i,s=Date.now()){if(this.disposed)return;const r=this.activePointers.get(e);if(this.activePointers.delete(e),this.activePointers.size<2&&(this.lastPinchDistance=null),!r)return;const o=Math.hypot(t-r.startX,i-r.startY),a=s-r.startTimeMs,l=!this.gestureStartMultiTouch&&!r.dragging&&o<=yh&&a<=yv;this.activePointers.size===0&&(this.gestureStartMultiTouch=!1),l&&(this.lastActionAtMs=Date.now(),this.handleTap(t,i))}handlePointerCancel(e){e===void 0?this.activePointers.clear():this.activePointers.delete(e),this.activePointers.size===0&&(this.gestureStartMultiTouch=!1,this.lastPinchDistance=null)}dispose(){if(!this.disposed){this.disposed=!0,cancelAnimationFrame(this.rafId),this.unbindHide?.(),this.unbindShow?.();for(const e of this.webCleanups)e();this.webCleanups=[],this.hudBridge.dispose(),this.gameScene.dispose(),this.showcaseScene.dispose(),this.audio.dispose(),this.renderer.dispose()}}handlePause(){this.paused=!0,this.audio.setMuted(!0),this.sdk.platform==="douyin"&&this.sdk.getRecorderState()==="recording"&&this.sdk.recorderStop()}handleResume(){this.paused=!1,this.lastFrameMs=performance.now(),this.audio.setMuted(!1),this.screen==="playing"&&this.sdk.platform==="douyin"&&this.startDouyinRecorderIfNeeded()}step(e){if(this.toastTimerSec>0&&(this.toastTimerSec-=e,this.toastTimerSec<=0&&(this.toastText=void 0,this.pushHudState())),this.screen==="playing"){const t=Math.ceil(this.sim.getViewState().xrayRemainingSec),i=this.sim.getViewState().xrayActive;this.sim.tick(e);const s=this.sim.getViewState(),r=Math.ceil(s.xrayRemainingSec);if(i!==s.xrayActive&&this.syncSceneFromSim(),(r!==t||Math.floor(s.elapsedSec)!==this.lastSyncedHudSec)&&(this.lastSyncedHudSec=Math.floor(s.elapsedSec),this.pushHudState()),Date.now()-this.lastActionAtMs>=UM&&!this.hammerAiming?this.gameScene.setHintBlock(this.sim.getHintBlockId()):this.levelMode==="campaign"&&this.currentLevelNumber===1&&s.removedUnits===0?this.gameScene.setHintBlock(this.sim.getHintBlockId()):this.gameScene.setHintBlock(null),this.gameScene.render(e),this.levelMode==="campaign"&&this.currentLevelNumber===1&&s.removedUnits===0){const a=this.sim.getHintBlockId(),l=a?this.gameScene.getBlockScreenPoint(a):null,h=l?.visible?`${l.nx.toFixed(2)},${l.ny.toFixed(2)}`:"none";h!==this.lastHudGuideKey&&(this.lastHudGuideKey=h,this.pushHudState())}}else this.screen==="win_unbox"||this.screen==="showcase"?this.showcaseScene.render(e):this.gameScene.render(e);this.hudBridge.tick(e),this.appMode==="minigame"&&this.hudBridge.renderOverlay(this.renderer)}handleTap(e,t){const i=this.hudBridge.hitTest(e,t);if(i){this.audio.playButtonTap(),this.handleHudAction(i);return}if(this.screen!=="playing")return;const s=e/Math.max(1,this.viewportWidth),r=t/Math.max(1,this.viewportHeight),o=this.gameScene.screenToLocalRay(s,r),a=Bv(o.origin,o.direction,this.sim.getActiveBlocks());if(a){if(this.hammerAiming){this.executeHammerOnBlock(a.blockId);return}this.executeTapBlock(a.blockId)}}interactWithBlock(e){if(this.hammerAiming){this.executeHammerOnBlock(e);return}this.executeTapBlock(e)}executeTapBlock(e){this.lastActionAtMs=Date.now();const t=this.sim.getViewState().removedUnits,i=this.sim.tapBlock(e);if(this.hammerAiming=this.sim.getViewState().hammerMode,i.length===0){this.syncSceneFromSim(),this.pushHudState();return}const s=this.sim.getViewState().removedUnits;s>t&&(this.profile.stats.totalBlocksCleared+=s-t),this.processEvents(i)}async executeHammerOnBlock(e){if(!await this.consumeOrAcquirePowerUp("hammer","hammer")){this.hammerAiming=!1,this.sim.setHammerMode(!1),this.syncSceneFromSim(),this.pushHudState();return}this.hammerAiming=!1,this.sim.setHammerMode(!1);const i=this.sim.useHammer(e);if(i.length===0){this.profile.powerUpCounts.hammer+=1,this.saveProfile(),this.syncSceneFromSim(),this.pushHudState();return}this.profile.stats.totalBlocksCleared+=1,this.processEvents(i)}processEvents(e){const t=this.sim.getViewState();this.hammerAiming=t.hammerMode;let i=!1,s=1,r=null,o=null;for(const a of e)if(this.audio.playEvent(a),this.gameScene.playEvent(a),a.type==="launch_to_box"){const l=a.chainSize??1;if(l>s){s=l;const h=this.gameScene.getBlockScreenPoint(a.blockId);r=h?.visible?{nx:h.nx,ny:h.ny}:{nx:.5,ny:.44}}this.hudBridge.triggerBoxPop(a.boxIndex,!1)}else if(a.type==="box_complete"){o=a.boxIndex,this.hudBridge.triggerBoxPop(a.boxIndex,!0);const l=Date.now();l-this.lastBoxCompleteAtMs<=8e3?this.boxCompleteStreak+=1:this.boxCompleteStreak=1,this.lastBoxCompleteAtMs=l,this.boxCompleteStreak>=3&&(this.sdk.recorderRecordClip("triple_box"),this.boxCompleteStreak=0)}else a.type==="xray_start"?this.sdk.recorderRecordClip("xray"):a.type==="dock_full"?(this.hammerAiming=!1,this.sim.setHammerMode(!1),this.screen="dock_full"):a.type==="win"&&(i=!0,this.handleWin(a.toyId,a.elapsedSec,a.starCoinsEarned));if(s>=3&&r)this.hudBridge.pushCallout(Mt(this.locale).calloutChain3(s),r.nx,Math.max(.28,r.ny-.06),"chain3");else if(s===2&&r)this.hudBridge.pushCallout(Mt(this.locale).calloutChain2,r.nx,Math.max(.28,r.ny-.05),"chain2");else if(o!==null&&this.screen==="playing"){const a=this.hudBridge.getAnchors().boxes[o];this.hudBridge.pushCallout(Mt(this.locale).calloutPack,a?.x??.5,(a?.y??.16)+.09,"pack")}i&&this.saveProfile(),this.syncSceneFromSim(),this.pushHudState()}handleWin(e,t,i){this.hammerAiming=!1,this.sim.setHammerMode(!1),this.profile.stats.totalClears+=1,this.profile.starCoins+=i;let s=e,r=!1,o,a;if(this.levelMode==="daily"){const l=$u(this.dailyDateKey,t);o=l.beatPct,this.dailyRankPercentile=l.beatPct,a=ql(l.passRatePct,this.locale),this.profile.dailyCompletedDates.includes(this.dailyDateKey)||this.profile.dailyCompletedDates.push(this.dailyDateKey);const h=this.profile.dailyBestTimesSec[this.dailyDateKey];(h===void 0||t<h)&&(this.profile.dailyBestTimesSec[this.dailyDateKey]=Math.round(t*100)/100);const c=this.profile.dailyCompletedDates.length,u=At.find(d=>d.unlockSource==="daily"&&d.unlockTarget<=c&&!this.profile.unlockedToys.includes(d.id));u&&(s=u.id,this.profile.unlockedToys.push(u.id),r=!0)}else{this.lastFinishedCampaignLevel=this.currentLevelNumber;const l=Math.min(Ts,this.currentLevelNumber+1);l>this.profile.currentLevel&&(this.profile.currentLevel=l),this.profile.unlockedToys.includes(e)||(this.profile.unlockedToys.push(e),r=!0)}this.showcaseSelectedToyId=s,this.showcaseScene.loadCollection(this.profile.unlockedToys,s),this.showcaseScene.setMode("unbox"),this.showcaseScene.playUnboxBurst(),this.winState={toyId:s,isNewToy:r,mode:this.levelMode,elapsedSec:t,starCoinsEarned:i,doubleCoinsClaimed:!1,rankPercentile:o,dailyClearRateLabel:a,canShareHighlight:this.sdk.platform==="douyin"},this.screen="win_unbox",this.sdk.recorderRecordClip("win_unbox"),this.sdk.platform==="douyin"&&this.sdk.getRecorderState()==="recording"&&this.sdk.recorderStop()}handleHudAction(e){switch(e.type){case"powerup":this.handlePowerUpButton(e.id);break;case"cancel_hammer":this.hammerAiming=!1,this.sim.setHammerMode(!1),this.syncSceneFromSim(),this.pushHudState();break;case"rotate_90":this.gameScene.rotateStep90(1);break;case"reset_view":this.getActive3DScene().resetCamera();break;case"unlock_extra_box":this.handleUnlockExtraBox();break;case"unlock_extra_slot":this.handleUnlockExtraSlot();break;case"open_showcase":this.openShowcase();break;case"open_daily":this.returnScreenFromModal=(this.screen==="playing","playing"),this.screen="daily_intro",this.pushHudState();break;case"open_settings":this.returnScreenFromModal=(this.screen==="playing","playing"),this.screen="settings",this.pushHudState();break;case"toggle_theme_quick":this.selectTheme(this.getEffectiveTheme()==="theme_blindbox"?"theme_ceramic":"theme_blindbox");break;case"claim_sidebar":this.handleClaimSidebar();break;case"close_modal":this.returnScreenFromModal==="win_unbox"&&this.winState?(this.screen="win_unbox",this.showcaseScene.loadCollection(this.profile.unlockedToys,this.winState.toyId),this.showcaseScene.setMode("unbox",!0),this.pushHudState()):this.sim.getViewState().status==="won"?this.handleNextLevel():(this.screen="playing",this.pushHudState());break;case"restart_level":this.startCurrentLevel();break;case"revive_clear3":this.handleReviveClear3();break;case"win_share":this.handleSharePoster("unbox");break;case"win_double_coins":this.handleDoubleCoins();break;case"win_collect_showcase":this.openShowcase(this.winState?.toyId);break;case"win_next_level":this.handleNextLevel();break;case"showcase_filter":this.showcaseFilter=e.filter,this.showcasePage=0,this.showcaseScene.setSeries(e.filter),this.showcaseScene.setPage(0);{const t=Jh(e.filter);t.length>0&&!t.some(i=>i.id===this.showcaseSelectedToyId)&&(this.showcaseSelectedToyId=t[0].id,this.showcaseScene.setFocusedToy(t[0].id))}this.pushHudState();break;case"showcase_select":this.showcaseSelectedToyId=e.toyId,this.showcaseScene.setFocusedToy(e.toyId),this.pushHudState();break;case"showcase_page":{const t=this.showcaseScene.getPageCount();this.showcasePage=Math.max(0,Math.min(t-1,this.showcasePage+e.delta)),this.showcaseScene.setPage(this.showcasePage),this.pushHudState();break}case"showcase_theme":this.selectTheme(e.theme);break;case"showcase_share":this.handleSharePoster("showcase");break;case"daily_start":this.startDailyLevel(this.dailyDateKey);break;case"daily_share":this.handleShareDaily();break;case"settings_toggle_sound":this.profile.settings.sound=!this.profile.settings.sound,this.audio.setSoundEnabled(this.profile.settings.sound),this.saveProfile(),this.pushHudState();break;case"settings_toggle_music":this.profile.settings.music=!this.profile.settings.music,this.audio.setMusicEnabled(this.profile.settings.music),this.saveProfile(),this.pushHudState();break;case"settings_toggle_haptic":this.profile.settings.haptic=!this.profile.settings.haptic,this.saveProfile(),this.pushHudState();break;case"settings_set_quality":this.setQuality(e.quality);break;case"settings_theme":this.selectTheme(e.theme);break;case"settings_set_locale":this.locale=e.locale,this.profile.settings.locale=e.locale,this.syncDocumentLocale(),this.saveProfile(),this.showToast(Mt(this.locale).toastLangChanged,"info");break;case"settings_accept_privacy":this.privacyAccepted=!0,this.showToast(Mt(this.locale).toastPrivacyOk,"success"),this.pushHudState();break;case"settings_reset_level":this.startCurrentLevel();break;case"level_step":{const t=Math.max(1,Math.min(Ts,this.currentLevelNumber+e.delta));this.startCampaignLevel(t);break}}}async handlePowerUpButton(e){if(this.screen!=="playing")return;const t=Mt(this.locale);if(e==="undo"){if(!this.sim.getViewState().canUndo){this.showToast(t.toastNoUndo,"info");return}if(this.dailyFreeUndoLeft>0){this.dailyFreeUndoLeft-=1,this.dailyFreeUndoLeft===0&&(this.profile.freeUndoUsedDate=this.todayKey),this.sim.undo(),this.saveProfile(),this.syncSceneFromSim(),this.showToast(t.toastFreeUndo,"info");return}if(this.profile.powerUpCounts.undo>0){this.profile.powerUpCounts.undo-=1,this.sim.undo(),this.saveProfile(),this.syncSceneFromSim(),this.showToast(t.toastUndo,"info");return}const i=ws.undo;if(this.profile.starCoins>=i){this.profile.starCoins-=i,this.sim.undo(),this.saveProfile(),this.syncSceneFromSim(),this.showToast(t.toastUndoCoin(i),"info");return}this.showToast(t.toastUndoNeedCoins(i),"warn");return}if(e==="hammer"){this.hammerAiming=!this.hammerAiming,this.sim.setHammerMode(this.hammerAiming),this.syncSceneFromSim(),this.showToast(this.hammerAiming?t.toastHammerOn:t.toastHammerOff,"info");return}if(e==="magnet"){if(!await this.consumeOrAcquirePowerUp("magnet","magnet"))return;const s=this.sim.useMagnet();if(s.length===0){this.profile.powerUpCounts.magnet+=1,this.saveProfile(),this.showToast(t.toastMagnetEmpty,"info");return}this.processEvents(s);return}if(e==="xray"){if(this.sim.getViewState().xrayActive){this.showToast(t.toastXrayAlready,"info");return}if(!await this.consumeOrAcquirePowerUp("xray","xray"))return;const s=this.sim.useXray(Ml);this.processEvents(s),this.showToast(t.toastXrayStart(Ml),"success")}}async consumeOrAcquirePowerUp(e,t){if(this.profile.powerUpCounts[e]>0)return this.profile.powerUpCounts[e]-=1,this.saveProfile(),!0;const i=await this.sdk.showRewardedAd(t);if(i.completed)return this.profile.stats.totalAdsWatched+=1,this.saveProfile(),!0;const s=Mt(this.locale),r=ws[e];return i.reason==="unavailable"&&this.profile.starCoins>=r?(this.profile.starCoins-=r,this.saveProfile(),this.showToast(s.toastPowerupCoin(r),"info"),!0):(i.reason==="dismissed"?this.showToast(s.toastAdDismissedPowerup,"warn"):this.showToast(s.toastAdUnavailablePowerup(r),"warn"),!1)}async handleUnlockExtraBox(){if(this.sim.getViewState().extraBoxUsed)return;const e=await this.sdk.showRewardedAd("extra_box"),t=Mt(this.locale);if(!e.completed){this.showToast(e.reason==="unavailable"?t.toastExtraBoxUnavailable:t.toastExtraBoxDismissed,"warn");return}this.profile.stats.totalAdsWatched+=1,this.saveProfile();const i=this.sim.useExtraBox();this.screen==="dock_full"&&this.sim.getViewState().status==="playing"&&(this.screen="playing"),this.processEvents(i),this.showToast(t.toastExtraBoxUnlocked,"success")}async handleUnlockExtraSlot(){if(this.sim.getViewState().extraSlotUsed)return;const e=Mt(this.locale),t=await this.sdk.showRewardedAd("extra_slot");if(!t.completed){this.showToast(t.reason==="unavailable"?e.toastExtraSlotUnavailable:e.toastExtraSlotDismissed,"warn");return}this.profile.stats.totalAdsWatched+=1,this.saveProfile();const i=this.sim.useExtraSlot();this.screen==="dock_full"&&this.sim.getViewState().status==="playing"&&(this.screen="playing"),this.processEvents(i),this.showToast(e.toastExtraSlotUnlocked,"success")}async handleReviveClear3(){const e=this.sim.getViewState(),t=Mt(this.locale);if(!e.canRevive&&e.status==="dock_full"){this.showToast(t.toastReviveEmpty,"warn");return}const i=await this.sdk.showRewardedAd("revive_clear3");if(!i.completed){this.showToast(i.reason==="unavailable"?t.toastReviveUnavailable:t.toastReviveDismissed,"warn");return}if(this.profile.stats.totalAdsWatched+=1,this.saveProfile(),e.status==="dock_full"){const s=this.sim.useReviveClear3();this.screen="playing",this.processEvents(s),this.showToast(t.toastReviveSuccess,"success")}else this.screen="playing",this.pushHudState()}async handleDoubleCoins(){if(!this.winState||this.winState.doubleCoinsClaimed)return;const e=Mt(this.locale),t=await this.sdk.showRewardedAd("double_coins");if(!t.completed){this.showToast(t.reason==="unavailable"?e.toastDoubleUnavailable:e.toastDoubleDismissed,"warn");return}this.profile.stats.totalAdsWatched+=1,this.profile.starCoins+=this.winState.starCoinsEarned,this.winState={...this.winState,starCoinsEarned:this.winState.starCoinsEarned*2,doubleCoinsClaimed:!0},this.saveProfile(),this.showToast(e.toastDoubleSuccess,"success"),this.pushHudState()}async handleNextLevel(){const e=this.lastFinishedCampaignLevel;if(this.lastFinishedCampaignLevel=null,this.levelMode==="campaign"&&e!==null&&await this.sdk.showInterstitialAd(e),this.levelMode==="daily"){this.startCampaignLevel(this.currentLevelNumber);return}const t=this.currentLevelNumber<Ts?this.currentLevelNumber+1:1;this.startCampaignLevel(t)}async handleClaimSidebar(){if(!this.sidebarAvailable)return;const e=Mt(this.locale);if(this.profile.sidebarClaimedDate===this.todayKey){this.showToast(e.toastSidebarClaimed,"info");return}if(!await this.sdk.navigateToSidebar()){this.showToast(e.toastSidebarFailed,"warn");return}this.profile.powerUpCounts.magnet+=1,this.profile.sidebarClaimedDate=this.todayKey,this.saveProfile(),this.showToast(e.toastSidebarSuccess,"success"),this.pushHudState()}async handleSharePoster(e){const t=zM(this.showcaseSelectedToyId),i=Mt(this.locale),s=Ro(t,this.locale),r=e==="unbox"?i.shareUnbox(_h(this.locale),s):i.shareShelf(this.profile.unlockedToys.length,At.length,s);let o=!1;if(this.sdk.platform==="douyin"&&e==="unbox"&&(o=await this.sdk.recorderShare(r)),o||(o=await this.sdk.share({title:r})),o)this.profile.stats.totalShares+=1,this.saveProfile(),this.showToast(i.toastShared,"success");else{const a=this.showcaseScene.capturePosterDataUrl("image/png",.9);this.showToast(a.length>0?i.toastPosterPreview:i.toastShareUnsupported,"info")}}async handleShareDaily(){const e=Mt(this.locale),t=e.shareDaily(this.dailyDateKey,Aa(this.dailyDateKey,this.locale));await this.sdk.share({title:t,query:`daily=${this.dailyDateKey}`})?(this.profile.stats.totalShares+=1,this.saveProfile(),this.showToast(e.toastDailyShared,"success")):this.showToast(e.toastDailyCopied,"info")}startCampaignLevel(e){this.levelMode="campaign",this.currentLevelNumber=Math.max(1,Math.min(Ts,Math.floor(e)));const t=Th(this.currentLevelNumber);this.loadBlueprint(t)}startDailyLevel(e){this.levelMode="daily",this.dailyDateKey=e;const t=n_(e);this.loadBlueprint(t)}startCurrentLevel(){this.levelMode==="daily"?this.startDailyLevel(this.dailyDateKey):this.startCampaignLevel(this.currentLevelNumber)}loadBlueprint(e){this.profile.stats.totalRuns+=1,this.saveProfile(),this.hammerAiming=!1,this.toastText=void 0,this.toastTimerSec=0,this.hudBridge.clearTransientEffects(),this.winState=null,this.boxCompleteStreak=0,this.lastActionAtMs=Date.now(),this.lastSyncedHudSec=-1,this.lastHudGuideKey="",this.sim=new Ch(e),this.screen="playing",this.gameScene.loadLevel(e,{themeId:this.getEffectiveTheme()}),this.syncSceneFromSim(),this.startDouyinRecorderIfNeeded(),this.pushHudState()}openShowcase(e){this.returnScreenFromModal=this.screen==="win_unbox"?"win_unbox":"playing",this.screen="showcase",e?this.showcaseSelectedToyId=e:this.profile.unlockedToys.length>0&&!this.profile.unlockedToys.includes(this.showcaseSelectedToyId)&&(this.showcaseSelectedToyId=this.profile.unlockedToys[this.profile.unlockedToys.length-1]),this.showcaseFilter="all",this.showcasePage=0,this.showcaseScene.setSeries("all"),this.showcaseScene.setPage(0),this.showcaseScene.loadCollection(this.profile.unlockedToys,this.showcaseSelectedToyId),this.showcaseScene.setMode("shelf",!0),this.pushHudState()}selectTheme(e){const t=Mt(this.locale);if(this.profile.unlockedThemes.includes(e)){this.previewTheme=null,this.profile.activeTheme=e,this.saveProfile(),this.applyTheme(e),this.showToast(e==="theme_ceramic"?t.toastThemeCeramic:t.toastThemeBlindbox,"success"),this.pushHudState();return}const i=ya[e];if(this.profile.starCoins>=i){this.profile.starCoins-=i,this.profile.unlockedThemes.push(e),this.profile.activeTheme=e,this.previewTheme=null,this.saveProfile(),this.applyTheme(e),this.showToast(t.toastThemeUnlocked(i),"success"),this.pushHudState();return}this.previewTheme=e,this.applyTheme(e),this.showToast(t.toastThemePreview(i),"info"),this.pushHudState()}setQuality(e){this.profile.settings.quality=e,this.saveProfile(),this.gameScene.setQuality(e),this.showcaseScene.setQuality(e),this.showToast(Mt(this.locale).toastQualityChanged(e.toUpperCase()),"info"),this.pushHudState()}syncDocumentLocale(){if(this.appMode!=="web")return;const e=globalThis.document;e&&(e.title=_h(this.locale),e.documentElement&&(e.documentElement.lang=this.locale==="zh"?"zh-CN":"en"))}applyTheme(e){this.gameScene.setTheme(e),this.showcaseScene.setTheme(e)}getEffectiveTheme(){return this.previewTheme??this.profile.activeTheme}getActive3DScene(){return this.screen==="win_unbox"||this.screen==="showcase"?this.showcaseScene:this.gameScene}syncSceneFromSim(){const e=this.sim.getViewState();this.gameScene.setChainHighlightIds(e.chainableGroups.flat()),this.gameScene.syncBlocks(e.blocks,{xrayActive:e.xrayActive,hintBlockId:this.levelMode==="campaign"&&this.currentLevelNumber===1&&e.removedUnits===0?this.sim.getHintBlockId():null,hammerTargetBlockId:null})}buildHudViewModel(){const e=this.sim.getViewState(),t=this.getEffectiveTheme(),i=e.activeBoxes.map(c=>({id:c.id,color:c.color,filled:c.filled,capacity:c.capacity,hammerDeduct:c.hammerDeduct})),s=Xu.map(c=>{const u=this.profile.powerUpCounts[c]??0;return c==="undo"?{id:c,count:u,freeLeft:this.dailyFreeUndoLeft,coinCost:ws.undo,disabled:!e.canUndo}:c==="magnet"?{id:c,count:u,coinCost:ws.magnet,pulse:e.dock.length>=e.dockSlots-1&&e.status==="playing",disabled:e.status!=="playing"||e.activeBoxes.length===0}:c==="hammer"?{id:c,count:u,coinCost:ws.hammer,active:this.hammerAiming,disabled:e.status!=="playing"||e.remainingUnits===0}:{id:c,count:u,coinCost:ws.xray,active:e.xrayActive,cooldownSec:e.xrayActive?Math.ceil(e.xrayRemainingSec):0,disabled:e.status!=="playing"}}),r=this.screen==="playing"&&this.levelMode==="campaign"&&this.currentLevelNumber===1&&e.removedUnits===0,o=r?this.sim.getHintBlockId():null,a=o?this.gameScene.getBlockScreenPoint(o):null,l=Jh(this.showcaseFilter),h=Math.max(1,Math.ceil(l.length/9));return{screen:this.screen,locale:this.locale,theme:t,levelNumber:this.levelMode==="daily"?this.currentLevelNumber:e.levelNumber,mode:this.levelMode,dailyDateKey:this.dailyDateKey,dailyClearRateLabel:Aa(this.dailyDateKey,this.locale),progressPct:e.progressPct,remainingUnits:e.remainingUnits,totalUnits:e.totalUnits,starCoins:this.profile.starCoins,combo:e.combo,activeBoxes:i,activeBoxSlots:e.activeBoxSlots,extraBoxCanUnlock:!e.extraBoxUsed&&e.activeBoxSlots<3,dock:e.dock,dockSlots:e.dockSlots,extraSlotCanUnlock:!e.extraSlotUsed&&e.dockSlots<6,trayReserve:e.trayReserve,powerUps:s,hammerAiming:this.hammerAiming,xrayRemainingSec:e.xrayRemainingSec,revivesUsed:e.revivesUsed,revivesMax:Kh,sidebarAvailable:this.sidebarAvailable,sidebarClaimedToday:this.profile.sidebarClaimedDate===this.todayKey,unlockedToyCount:this.profile.unlockedToys.length,totalToyCount:At.length,guide:r?{visible:!0,targetNorm:a?.visible?{x:a.nx,y:a.ny}:{x:.5,y:.45}}:{visible:!1},toastText:this.toastText,toastTone:this.toastTone,dockFull:this.screen==="dock_full"?{revivesLeft:Math.max(0,Kh-e.revivesUsed),canExpandSlot:!e.extraSlotUsed&&e.dockSlots<6,progressPct:e.progressPct,starCoins:this.profile.starCoins}:void 0,win:this.winState??void 0,showcase:this.screen==="showcase"?{filter:this.showcaseFilter,unlockedToyIds:this.profile.unlockedToys,selectedToyId:this.showcaseSelectedToyId,activeTheme:t,unlockedThemes:this.profile.unlockedThemes,themeCosts:ya,starCoins:this.profile.starCoins,pageIndex:this.showcasePage,pageCount:h,shelfBoundsNorm:this.showcaseScene.getShelfScreenRect()}:void 0,daily:this.screen==="daily_intro"?{dateKey:this.dailyDateKey,clearRateLabel:Aa(this.dailyDateKey,this.locale),clearedToday:this.profile.dailyCompletedDates.includes(this.dailyDateKey),bestTimeSec:this.profile.dailyBestTimesSec[this.dailyDateKey],totalDailyClears:this.profile.dailyCompletedDates.length,rankPercentile:this.dailyRankPercentile,rewardToyId:At.find(c=>c.unlockSource==="daily"&&!this.profile.unlockedToys.includes(c.id))?.id,rewardCoins:OM}:void 0,settings:this.screen==="settings"?{sound:this.profile.settings.sound,music:this.profile.settings.music,haptic:this.profile.settings.haptic,quality:this.profile.settings.quality,activeTheme:t,unlockedThemes:this.profile.unlockedThemes,themeCosts:ya,privacyAccepted:this.privacyAccepted,locale:this.locale}:void 0,platform:this.sdk.platform,muted:this.audio.isMuted()}}pushHudState(){this.hudBridge.update(this.buildHudViewModel())}showToast(e,t="info"){this.toastText=e,this.toastTone=t,this.toastTimerSec=NM,this.pushHudState()}startDouyinRecorderIfNeeded(){this.sdk.platform==="douyin"&&this.sdk.getRecorderState()!=="recording"&&this.sdk.recorderStart()}computePinchDistance(){const e=Array.from(this.activePointers.values());return e.length<2?null:Math.hypot(e[0].lastX-e[1].lastX,e[0].lastY-e[1].lastY)}saveProfile(){this.sdk.saveProfile(this.profile)}}const xo="toybox_unjam_3d_profile_v1",Jl=2,VM=["high","medium","low"],WM=new Set(xv),jh=new Set(Sv),jl=/^\d{4}-\d{2}-\d{2}$/,bo={undo:2,magnet:1,hammer:1,xray:1};function _i(){return{version:Jl,currentLevel:1,starCoins:0,unlockedToys:[],activeTheme:Cs,unlockedThemes:[Cs],dailyCompletedDates:[],dailyBestTimesSec:{},powerUpCounts:{...bo},freeUndoUsedDate:null,sidebarClaimedDate:null,settings:{sound:!0,music:!0,haptic:!0,quality:"high"},stats:{totalRuns:0,totalClears:0,totalBlocksCleared:0,totalAdsWatched:0,totalShares:0}}}function Gi(n,e){return typeof n!="number"||!Number.isFinite(n)?e:Math.max(0,Math.floor(n))}function XM(n,e){return typeof n!="number"||!Number.isFinite(n)?e:Math.max(1,Math.floor(n))}function Qh(n,e){if(!Array.isArray(n))return[];const t=new Set,i=[];for(const s of n)typeof s=="string"&&e.has(s)&&!t.has(s)&&(t.add(s),i.push(s));return i}function qM(n){if(!Array.isArray(n))return[];const e=new Set,t=[];for(const i of n)typeof i=="string"&&jl.test(i)&&!e.has(i)&&(e.add(i),t.push(i));return t}function eu(n){return typeof n!="string"?null:jl.test(n)?n:null}function YM(n){const e=n&&typeof n=="object"&&!Array.isArray(n)?n:{},t={...bo};for(const i of Xu)t[i]=Gi(e[i],bo[i]);return t}function $M(n){if(!n||typeof n!="object"||Array.isArray(n))return{};const e={};for(const[t,i]of Object.entries(n))jl.test(t)&&typeof i=="number"&&Number.isFinite(i)&&i>0&&(e[t]=Math.round(i*100)/100);return e}function tu(n){const e=_i();if(!n||typeof n!="object"||Array.isArray(n))return e;const t=n,i=Qh(t.unlockedThemes,jh);i.includes(Cs)||i.unshift(Cs);const s=typeof t.activeTheme=="string"&&jh.has(t.activeTheme)?t.activeTheme:Cs,r=i.includes(s)?s:Cs,o=t.settings&&typeof t.settings=="object"&&!Array.isArray(t.settings)?t.settings:{},a=o.quality,l=typeof a=="string"&&VM.includes(a)?a:e.settings.quality,h=o.locale==="en"||o.locale==="zh"?o.locale:void 0,c=t.stats&&typeof t.stats=="object"&&!Array.isArray(t.stats)?t.stats:{};return{version:Jl,currentLevel:XM(t.currentLevel,e.currentLevel),starCoins:Gi(t.starCoins,e.starCoins),unlockedToys:Qh(t.unlockedToys,WM),activeTheme:r,unlockedThemes:i,dailyCompletedDates:qM(t.dailyCompletedDates),dailyBestTimesSec:$M(t.dailyBestTimesSec),powerUpCounts:YM(t.powerUpCounts),freeUndoUsedDate:eu(t.freeUndoUsedDate),sidebarClaimedDate:eu(t.sidebarClaimedDate),settings:{sound:typeof o.sound=="boolean"?o.sound:e.settings.sound,music:typeof o.music=="boolean"?o.music:e.settings.music,haptic:typeof o.haptic=="boolean"?o.haptic:e.settings.haptic,quality:l,...h?{locale:h}:{}},stats:{totalRuns:Gi(c.totalRuns,0),totalClears:Gi(c.totalClears,0),totalBlocksCleared:Gi(c.totalBlocksCleared,0),totalAdsWatched:Gi(c.totalAdsWatched,0),totalShares:Gi(c.totalShares,0)}}}function wl(n){if(!n||typeof n!="string")return _i();try{const e=JSON.parse(n);if(!e||typeof e!="object"||Array.isArray(e))return _i();const t=e;return(typeof t.version=="number"?t.version:1)<2?tu({...t,version:Jl,powerUpCounts:t.powerUpCounts??{...bo},freeUndoUsedDate:t.freeUndoUsedDate??null,sidebarClaimedDate:t.sidebarClaimedDate??null}):tu(t)}catch{return _i()}}const di=globalThis;function dd(n){const e=di.tt,t=di.wx;return n==="douyin"&&e?{platform:"douyin",runtime:e}:n==="wechat"&&t?{platform:"wechat",runtime:t}:e&&typeof e.createCanvas=="function"?{platform:"douyin",runtime:e}:t&&typeof t.createCanvas=="function"?{platform:"wechat",runtime:t}:{platform:n??"web",runtime:void 0}}function on(){}function ar(n){return{tagName:n.toUpperCase(),style:{},className:"",addEventListener:on,removeEventListener:on,setAttribute:on,appendChild:on,removeChild:on,getBoundingClientRect:()=>({top:0,left:0,right:0,bottom:0,width:0,height:0})}}let oo=null;function ZM(n){if(oo)return oo;const{platform:e,runtime:t}=dd(n),i=t?.getWindowInfo?.()??t?.getSystemInfoSync?.(),s=Math.max(1,Number(i?.windowWidth)||390),r=Math.max(1,Number(i?.windowHeight)||844),o=Math.min(Math.max(1,Number(i?.pixelRatio)||1),2),a=i?.safeArea,l=Math.max(0,Number(a?.top)||0),h=Math.max(0,r-(Number(a?.bottom)||r));let c={top:l+6,bottom:l+38,left:s-96,right:s-10,width:86,height:32};try{const f=t?.getMenuButtonBoundingClientRect?.();f&&f.width>0&&f.height>0&&(c=f)}catch{}let u;t?.createCanvas?(u=t.createCanvas(),u.width=Math.round(s*o),u.height=Math.round(r*o),u.style=u.style??{},u.addEventListener=u.addEventListener??on,u.removeEventListener=u.removeEventListener??on,u.setAttribute=u.setAttribute??on,u.getBoundingClientRect=()=>({top:0,left:0,right:s,bottom:r,width:s,height:r})):u=ar("canvas"),typeof di.document>"u"&&(di.document={body:ar("body"),documentElement:ar("html"),createElement:f=>{if(f.toLowerCase()==="canvas"&&t?.createCanvas){const y=t.createCanvas();return y.style=y.style??{},y.addEventListener=y.addEventListener??on,y.removeEventListener=y.removeEventListener??on,y}return f.toLowerCase()==="img"&&t?.createImage?t.createImage():ar(f)},createElementNS:(f,y)=>ar(y),addEventListener:on,removeEventListener:on,hidden:!1}),typeof di.window>"u"&&(di.window=di);const d=di.window;return d.innerWidth=d.innerWidth??s,d.innerHeight=d.innerHeight??r,d.devicePixelRatio=d.devicePixelRatio??o,d.addEventListener=d.addEventListener??on,d.removeEventListener=d.removeEventListener??on,oo={platform:e,mainCanvas:u,width:s,height:r,pixelRatio:o,safeTop:l,safeBottom:h,capsuleRect:c,hasNativeRuntime:!!t},oo}function KM(n,e,t){return n<Wu?!1:e===null?!0:t-e>=vv}class JM{constructor(){this.state="idle",this.lastStopAtMs=null}getState(){return this.state}canStart(e){return this.state==="recording"?!1:this.lastStopAtMs===null?!0:e-this.lastStopAtMs>=_v}markStarted(e){return this.canStart(e)?(this.state="recording",!0):!1}markStopped(e){return this.state!=="recording"?!1:(this.state="stopped",this.lastStopAtMs=e,!0)}}class fd{constructor(){this.lastAdShownAtMs=null,this.audioMuteHandler=null,this.recorderGuard=new JM}async init(){}setAudioMuteHandler(e){this.audioMuteHandler=e}canShowInterstitial(e,t=Date.now()){return KM(e,this.lastAdShownAtMs,t)}async showInterstitialAd(e,t=Date.now()){return e<Wu?{completed:!1,reason:"level_locked"}:this.canShowInterstitial(e,t)?this.runInterstitialImpl(t):{completed:!1,reason:"cooldown"}}async runInterstitialImpl(e){return{completed:!1,reason:"unavailable"}}async showRewardedAd(e,t=Date.now()){return this.runRewardedImpl(e,t)}async runRewardedImpl(e,t){return{completed:!1,reason:"unavailable"}}onHide(e){return()=>{}}onShow(e){return()=>{}}getRecorderState(){return this.recorderGuard.getState()}recorderStart(e=Date.now()){return!1}recorderStop(e=Date.now()){return!1}recorderRecordClip(e){}async recorderShare(e){return!1}async checkSidebarAvailable(){return!1}async navigateToSidebar(){return!1}withAdAudioMute(e){return this.audioMuteHandler?.(!0),e().finally(()=>{this.audioMuteHandler?.(!1)})}}class jM extends fd{constructor(){super(...arguments),this.platform="web"}getRuntimeInfo(){const e=globalThis.window,t=Math.max(1,e?.innerWidth??390),i=Math.max(1,e?.innerHeight??844),s=Math.min(Math.max(1,e?.devicePixelRatio??1),2);return{platform:"web",mainCanvas:globalThis.document?.getElementById("gl-canvas")??{width:Math.round(t*s),height:Math.round(i*s)},width:t,height:i,pixelRatio:s,safeTop:0,safeBottom:0,capsuleRect:{top:6,bottom:38,left:t-96,right:t-10,width:86,height:32},hasNativeRuntime:!1}}loadProfile(){try{const e=globalThis.window?.localStorage;return e?wl(e.getItem(xo)):_i()}catch{return _i()}}saveProfile(e){try{globalThis.window?.localStorage?.setItem(xo,JSON.stringify(e))}catch{}}async runInterstitialImpl(e){return this.lastAdShownAtMs=e,{completed:!0}}async runRewardedImpl(e,t){return this.withAdAudioMute(async()=>(this.lastAdShownAtMs=t,{completed:!0}))}onHide(e){const t=globalThis.document;if(!t?.addEventListener)return()=>{};const i=()=>{t.hidden&&e()};return t.addEventListener("visibilitychange",i),()=>t.removeEventListener("visibilitychange",i)}onShow(e){const t=globalThis.document;if(!t?.addEventListener)return()=>{};const i=()=>{t.hidden||e()};return t.addEventListener("visibilitychange",i),()=>t.removeEventListener("visibilitychange",i)}async share(e){return!1}vibrate(e){}}class nu extends fd{constructor(e,t){super(),this.lastVideoPath=null,this.recorderBound=!1,this.platform=e,this.runtime=t}getRuntimeInfo(){return ZM(this.platform)}loadProfile(){try{const e=this.runtime?.getStorageSync?.(xo);return typeof e=="string"?wl(e):e&&typeof e=="object"?wl(JSON.stringify(e)):_i()}catch{return _i()}}saveProfile(e){try{this.runtime?.setStorageSync?.(xo,JSON.stringify(e))}catch{}}async runInterstitialImpl(e){return this.runtime?.createInterstitialAd?{completed:!1,reason:"unavailable"}:{completed:!1,reason:"unavailable"}}async runRewardedImpl(e,t){return this.runtime?.createRewardedVideoAd?{completed:!1,reason:"unavailable"}:{completed:!1,reason:"unavailable"}}onHide(e){const t=this.runtime;return t?.onHide?(t.onHide(e),()=>{t.offHide?.(e)}):()=>{}}onShow(e){const t=this.runtime;return t?.onShow?(t.onShow(e),()=>{t.offShow?.(e)}):()=>{}}async share(e){if(!this.runtime?.shareAppMessage)return!1;try{return this.runtime.shareAppMessage(e),!0}catch{return!1}}vibrate(e){try{this.runtime?.vibrateShort?.({type:e})}catch{}}ensureRecorderBound(){if(this.recorderBound||this.platform!=="douyin")return;const e=this.runtime?.getGameRecorderManager?.();e&&(this.recorderBound=!0,e.onStop?.(t=>{this.lastVideoPath=t?.videoPath??null}))}recorderStart(e=Date.now()){if(this.platform!=="douyin"||!this.recorderGuard.markStarted(e))return!1;this.ensureRecorderBound();try{return this.runtime?.getGameRecorderManager?.().start?.({duration:Mv}),!0}catch{return this.recorderGuard.markStopped(e),!1}}recorderStop(e=Date.now()){if(this.platform!=="douyin"||!this.recorderGuard.markStopped(e))return!1;try{return this.runtime?.getGameRecorderManager?.().stop?.(),!0}catch{return!1}}recorderRecordClip(e){if(this.platform==="douyin"&&this.recorderGuard.getState()==="recording")try{this.runtime?.getGameRecorderManager?.().recordClip?.({timeRange:[2,2]})}catch{}}async recorderShare(e){return this.platform!=="douyin"||!this.lastVideoPath?!1:this.share({title:e})}async checkSidebarAvailable(){return this.platform!=="douyin"||!this.runtime?.checkScene?!1:new Promise(e=>{this.runtime.checkScene({scene:"sidebar",success:t=>e(!!t?.isExist),fail:()=>e(!1)})})}async navigateToSidebar(){return this.platform!=="douyin"||!this.runtime?.navigateToScene?!1:new Promise(e=>{this.runtime.navigateToScene({scene:"sidebar",success:()=>e(!0),fail:()=>e(!1)})})}}function QM(n){const{platform:e,runtime:t}=dd(n);return e==="wechat"?new nu("wechat",t):e==="douyin"?new nu("douyin",t):new jM}const pd=document.getElementById("gl-canvas"),Ql=document.getElementById("hud-canvas");if(!pd||!Ql)throw new Error("Missing canvas elements (#gl-canvas / #hud-canvas)");const eS=QM("web"),ec=new HM({sdk:eS,mode:"web",canvas:pd,hudCanvas:Ql});ec.bindWebInput(Ql);window.addEventListener("beforeunload",()=>{ec.dispose()});ec.start();
