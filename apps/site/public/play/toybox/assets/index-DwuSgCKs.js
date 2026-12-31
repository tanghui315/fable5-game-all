(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yl="170",hd=0,jl=1,ud=2,dd=0,qh=1,wa=2,$n=3,vi=0,Yt=1,On=2,gi=0,Hi=1,ao=2,Ql=3,ec=4,fd=5,Oi=100,pd=101,md=102,gd=103,yd=104,_d=200,vd=201,Md=202,Sd=203,Ta=204,Ea=205,xd=206,bd=207,wd=208,Td=209,Ed=210,Ad=211,Cd=212,Rd=213,Pd=214,Aa=0,Ca=1,Ra=2,As=3,Pa=4,Fa=5,Ia=6,Da=7,Yh=0,Fd=1,Id=2,yi=0,Dd=1,Ld=2,Bd=3,$h=4,Ud=5,kd=6,Nd=7,Zh=300,Cs=301,Rs=302,La=303,Ba=304,_o=306,pr=1e3,Kn=1001,Ua=1002,pn=1003,Od=1004,wr=1005,fn=1006,Po=1007,fi=1008,ei=1009,Kh=1010,Jh=1011,mr=1012,_l=1013,Yi=1014,zn=1015,Mr=1016,vl=1017,Ml=1018,Ps=1020,jh=35902,Qh=1021,eu=1022,Pn=1023,tu=1024,nu=1025,bs=1026,Fs=1027,Sl=1028,xl=1029,iu=1030,bl=1031,wl=1033,to=33776,no=33777,io=33778,so=33779,ka=35840,Na=35841,Oa=35842,za=35843,Ga=36196,Ha=37492,Va=37496,Wa=37808,Xa=37809,qa=37810,Ya=37811,$a=37812,Za=37813,Ka=37814,Ja=37815,ja=37816,Qa=37817,el=37818,tl=37819,nl=37820,il=37821,ro=36492,sl=36494,rl=36495,su=36283,ol=36284,al=36285,ll=36286,zd=3200,Gd=3201,ru=0,Hd=1,Zn="",jt="srgb",Ls="srgb-linear",vo="linear",pt="srgb",Ji=7680,tc=519,Vd=512,Wd=513,Xd=514,ou=515,qd=516,Yd=517,$d=518,Zd=519,cl=35044,nc="300 es",Jn=2e3,lo=2001;class Bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ic=1234567;const lr=Math.PI/180,gr=180/Math.PI;function jn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function Dt(n,e,t){return Math.max(e,Math.min(t,n))}function Tl(n,e){return(n%e+e)%e}function Kd(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Jd(n,e,t){return n!==e?(t-n)/(e-n):0}function cr(n,e,t){return(1-t)*n+t*e}function jd(n,e,t,i){return cr(n,e,1-Math.exp(-t*i))}function Qd(n,e=1){return e-Math.abs(Tl(n,e*2)-e)}function ef(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function tf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function nf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function sf(n,e){return n+Math.random()*(e-n)}function rf(n){return n*(.5-Math.random())}function of(n){n!==void 0&&(ic=n);let e=ic+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function af(n){return n*lr}function lf(n){return n*gr}function cf(n){return(n&n-1)===0&&n!==0}function hf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function uf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function df(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Bn={DEG2RAD:lr,RAD2DEG:gr,generateUUID:jn,clamp:Dt,euclideanModulo:Tl,mapLinear:Kd,inverseLerp:Jd,lerp:cr,damp:jd,pingpong:Qd,smoothstep:ef,smootherstep:tf,randInt:nf,randFloat:sf,randFloatSpread:rf,seededRandom:of,degToRad:af,radToDeg:lf,isPowerOfTwo:cf,ceilPowerOfTwo:hf,floorPowerOfTwo:uf,setQuaternionFromProperEuler:df,normalize:ht,denormalize:Cn};class ye{constructor(e=0,t=0){ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qe{constructor(e,t,i,s,r,o,a,l,c){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],y=s[0],m=s[3],p=s[6],S=s[1],M=s[4],_=s[7],C=s[2],A=s[5],T=s[8];return r[0]=o*y+a*S+l*C,r[3]=o*m+a*M+l*A,r[6]=o*p+a*_+l*T,r[1]=c*y+h*S+d*C,r[4]=c*m+h*M+d*A,r[7]=c*p+h*_+d*T,r[2]=u*y+f*S+g*C,r[5]=u*m+f*M+g*A,r[8]=u*p+f*_+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=d*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Fo.makeScale(e,t)),this}rotate(e){return this.premultiply(Fo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fo=new qe;function au(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ff(){const n=co("canvas");return n.style.display="block",n}const sc={};function or(n){n in sc||(sc[n]=!0,console.warn(n))}function pf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function mf(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function gf(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const nt={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(n.r=Qn(n.r),n.g=Qn(n.g),n.b=Qn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(n.r=ws(n.r),n.g=ws(n.g),n.b=ws(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Zn?vo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const rc=[.64,.33,.3,.6,.15,.06],oc=[.2126,.7152,.0722],ac=[.3127,.329],lc=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[Ls]:{primaries:rc,whitePoint:ac,transfer:vo,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:oc,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:rc,whitePoint:ac,transfer:pt,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:oc,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}});let ji;class yf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ji===void 0&&(ji=co("canvas")),ji.width=e.width,ji.height=e.height;const i=ji.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ji}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=co("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qn(t[i]/255)*255):t[i]=Qn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _f=0;class lu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Io(s[o].image)):r.push(Io(s[o]))}else r=Io(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Io(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vf=0;class $t extends Bs{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,i=Kn,s=Kn,r=fn,o=fi,a=Pn,l=ei,c=$t.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=jn(),this.name="",this.source=new lu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pr:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case Ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pr:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case Ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Zh;$t.DEFAULT_ANISOTROPY=1;class wt{constructor(e=0,t=0,i=0,s=1){wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(f+1)/2,C=(p+1)/2,A=(h+u)/4,T=(d+y)/4,E=(g+m)/4;return M>_&&M>C?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=A/i,r=T/i):_>C?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=E/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=T/r,s=E/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-y)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mf extends Bs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new $t(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new lu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $i extends Mf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class cu extends $t{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sf extends $t{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Si{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const u=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==u||c!==f||h!==g){let m=1-a;const p=l*u+c*f+h*g+d*y,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),A=Math.atan2(C,p*S);m=Math.sin(m*A)/C,a=Math.sin(a*A)/C}const _=a*S;if(l=l*m+u*_,c=c*m+f*_,h=h*m+g*_,d=d*m+y*_,m===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Do.copy(this).projectOnVector(e),this.sub(Do)}reflect(e){return this.sub(Do.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Do=new F,hc=new Si;class Zi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tr.copy(i.boundingBox)),Tr.applyMatrix4(e.matrixWorld),this.union(Tr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vs),Er.subVectors(this.max,Vs),Qi.subVectors(e.a,Vs),es.subVectors(e.b,Vs),ts.subVectors(e.c,Vs),si.subVectors(es,Qi),ri.subVectors(ts,es),Ti.subVectors(Qi,ts);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Ti.z,Ti.y,si.z,0,-si.x,ri.z,0,-ri.x,Ti.z,0,-Ti.x,-si.y,si.x,0,-ri.y,ri.x,0,-Ti.y,Ti.x,0];return!Lo(t,Qi,es,ts,Er)||(t=[1,0,0,0,1,0,0,0,1],!Lo(t,Qi,es,ts,Er))?!1:(Ar.crossVectors(si,ri),t=[Ar.x,Ar.y,Ar.z],Lo(t,Qi,es,ts,Er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Vn=[new F,new F,new F,new F,new F,new F,new F,new F],Tn=new F,Tr=new Zi,Qi=new F,es=new F,ts=new F,si=new F,ri=new F,Ti=new F,Vs=new F,Er=new F,Ar=new F,Ei=new F;function Lo(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ei.fromArray(n,r);const a=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=e.dot(Ei),c=t.dot(Ei),h=i.dot(Ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const xf=new Zi,Ws=new F,Bo=new F;class Us{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):xf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);const t=Ws.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ws,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(Bo)),this.expandByPoint(Ws.copy(e.center).sub(Bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wn=new F,Uo=new F,Cr=new F,oi=new F,ko=new F,Rr=new F,No=new F;class El{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Uo.copy(e).add(t).multiplyScalar(.5),Cr.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(Uo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Cr),a=oi.dot(this.direction),l=-oi.dot(Cr),c=oi.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const y=1/h;d*=y,u*=y,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Uo).addScaledVector(Cr,u),f}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);const i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,i,s,r){ko.subVectors(t,e),Rr.subVectors(i,e),No.crossVectors(ko,Rr);let o=this.direction.dot(No),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;oi.subVectors(this.origin,e);const l=a*this.direction.dot(Rr.crossVectors(oi,Rr));if(l<0)return null;const c=a*this.direction.dot(ko.cross(oi));if(c<0||l+c>o)return null;const h=-a*oi.dot(No);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class it{constructor(e,t,i,s,r,o,a,l,c,h,d,u,f,g,y,m){it.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,d,u,f,g,y,m)}set(e,t,i,s,r,o,a,l,c,h,d,u,f,g,y,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),o=1/ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=o*h,f=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u+y*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u-y*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*h,f=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){const u=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bf,e,wf)}lookAt(e,t,i){const s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ai.crossVectors(i,cn),ai.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ai.crossVectors(i,cn)),ai.normalize(),Pr.crossVectors(cn,ai),s[0]=ai.x,s[4]=Pr.x,s[8]=cn.x,s[1]=ai.y,s[5]=Pr.y,s[9]=cn.y,s[2]=ai.z,s[6]=Pr.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],S=i[3],M=i[7],_=i[11],C=i[15],A=s[0],T=s[4],E=s[8],x=s[12],v=s[1],R=s[5],U=s[9],D=s[13],G=s[2],V=s[6],q=s[10],Z=s[14],W=s[3],re=s[7],ie=s[11],me=s[15];return r[0]=o*A+a*v+l*G+c*W,r[4]=o*T+a*R+l*V+c*re,r[8]=o*E+a*U+l*q+c*ie,r[12]=o*x+a*D+l*Z+c*me,r[1]=h*A+d*v+u*G+f*W,r[5]=h*T+d*R+u*V+f*re,r[9]=h*E+d*U+u*q+f*ie,r[13]=h*x+d*D+u*Z+f*me,r[2]=g*A+y*v+m*G+p*W,r[6]=g*T+y*R+m*V+p*re,r[10]=g*E+y*U+m*q+p*ie,r[14]=g*x+y*D+m*Z+p*me,r[3]=S*A+M*v+_*G+C*W,r[7]=S*T+M*R+_*V+C*re,r[11]=S*E+M*U+_*q+C*ie,r[15]=S*x+M*D+_*Z+C*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*d-s*c*d-r*a*u+i*c*u+s*a*f-i*l*f)+y*(+t*l*f-t*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+m*(+t*c*d-t*a*f-r*o*d+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-t*l*d+t*a*u+s*o*d-i*o*u+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],S=d*m*c-y*u*c+y*l*f-a*m*f-d*l*p+a*u*p,M=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,_=h*y*c-g*d*c+g*a*f-o*y*f-h*a*p+o*d*p,C=g*d*l-h*y*l-g*a*u+o*y*u+h*a*m-o*d*m,A=t*S+i*M+s*_+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=S*T,e[1]=(y*u*r-d*m*r-y*s*f+i*m*f+d*s*p-i*u*p)*T,e[2]=(a*m*r-y*l*r+y*s*c-i*m*c-a*s*p+i*l*p)*T,e[3]=(d*l*r-a*u*r-d*s*c+i*u*c+a*s*f-i*l*f)*T,e[4]=M*T,e[5]=(h*m*r-g*u*r+g*s*f-t*m*f-h*s*p+t*u*p)*T,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*T,e[7]=(o*u*r-h*l*r+h*s*c-t*u*c-o*s*f+t*l*f)*T,e[8]=_*T,e[9]=(g*d*r-h*y*r-g*i*f+t*y*f+h*i*p-t*d*p)*T,e[10]=(o*y*r-g*a*r+g*i*c-t*y*c-o*i*p+t*a*p)*T,e[11]=(h*a*r-o*d*r-h*i*c+t*d*c+o*i*f-t*a*f)*T,e[12]=C*T,e[13]=(h*y*s-g*d*s+g*i*u-t*y*u-h*i*m+t*d*m)*T,e[14]=(g*a*s-o*y*s-g*i*l+t*y*l+o*i*m-t*a*m)*T,e[15]=(o*d*s-h*a*s+h*i*l-t*d*l-o*i*u+t*a*u)*T,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,y=o*h,m=o*d,p=a*d,S=l*c,M=l*h,_=l*d,C=i.x,A=i.y,T=i.z;return s[0]=(1-(y+p))*C,s[1]=(f+_)*C,s[2]=(g-M)*C,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(u+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+M)*T,s[9]=(m-S)*T,s[10]=(1-(u+y))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=ns.set(s[0],s[1],s[2]).length();const o=ns.set(s[4],s[5],s[6]).length(),a=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],En.copy(this);const c=1/r,h=1/o,d=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=d,En.elements[9]*=d,En.elements[10]*=d,t.setFromRotationMatrix(En),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Jn){const l=this.elements,c=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s);let f,g;if(a===Jn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===lo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Jn){const l=this.elements,c=1/(t-e),h=1/(i-s),d=1/(o-r),u=(t+e)*c,f=(i+s)*h;let g,y;if(a===Jn)g=(o+r)*d,y=-2*d;else if(a===lo)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ns=new F,En=new it,bf=new F(0,0,0),wf=new F(1,1,1),ai=new F,Pr=new F,cn=new F,uc=new it,dc=new Si;class mn{constructor(e=0,t=0,i=0,s=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dc.setFromEuler(this),this.setFromQuaternion(dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Al{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Tf=0;const fc=new F,is=new Si,Xn=new it,Fr=new F,Xs=new F,Ef=new F,Af=new Si,pc=new F(1,0,0),mc=new F(0,1,0),gc=new F(0,0,1),yc={type:"added"},Cf={type:"removed"},ss={type:"childadded",child:null},Oo={type:"childremoved",child:null};class Bt extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new F,t=new mn,i=new Si,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new qe}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(pc,e)}rotateY(e){return this.rotateOnAxis(mc,e)}rotateZ(e){return this.rotateOnAxis(gc,e)}translateOnAxis(e,t){return fc.copy(e).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pc,e)}translateY(e){return this.translateOnAxis(mc,e)}translateZ(e){return this.translateOnAxis(gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fr.copy(e):Fr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Xs,Fr,this.up):Xn.lookAt(Fr,Xs,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Xn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yc),ss.child=e,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cf),Oo.child=e,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yc),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,Ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Bt.DEFAULT_UP=new F(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const An=new F,qn=new F,zo=new F,Yn=new F,rs=new F,os=new F,_c=new F,Go=new F,Ho=new F,Vo=new F,Wo=new wt,Xo=new wt,qo=new wt;class Mn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),An.subVectors(e,t),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){An.subVectors(s,t),qn.subVectors(i,t),zo.subVectors(e,t);const o=An.dot(An),a=An.dot(qn),l=An.dot(zo),c=qn.dot(qn),h=qn.dot(zo),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Wo.setScalar(0),Xo.setScalar(0),qo.setScalar(0),Wo.fromBufferAttribute(e,t),Xo.fromBufferAttribute(e,i),qo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Wo,r.x),o.addScaledVector(Xo,r.y),o.addScaledVector(qo,r.z),o}static isFrontFacing(e,t,i,s){return An.subVectors(i,t),qn.subVectors(e,t),An.cross(qn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),An.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Mn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;rs.subVectors(s,i),os.subVectors(r,i),Go.subVectors(e,i);const l=rs.dot(Go),c=os.dot(Go);if(l<=0&&c<=0)return t.copy(i);Ho.subVectors(e,s);const h=rs.dot(Ho),d=os.dot(Ho);if(h>=0&&d<=h)return t.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(rs,o);Vo.subVectors(e,r);const f=rs.dot(Vo),g=os.dot(Vo);if(g>=0&&f<=g)return t.copy(r);const y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(os,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return _c.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(_c,a);const p=1/(m+y+u);return o=y*p,a=u*p,t.copy(i).addScaledVector(rs,o).addScaledVector(os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function Yo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Pe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=Tl(e,1),t=Dt(t,0,1),i=Dt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Yo(o,r,e+1/3),this.g=Yo(o,r,e),this.b=Yo(o,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=jt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){const i=hu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return nt.fromWorkingColorSpace(Xt.copy(this),e),Math.round(Dt(Xt.r*255,0,255))*65536+Math.round(Dt(Xt.g*255,0,255))*256+Math.round(Dt(Xt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Xt.copy(this),t);const i=Xt.r,s=Xt.g,r=Xt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=jt){nt.fromWorkingColorSpace(Xt.copy(this),e);const t=Xt.r,i=Xt.g,s=Xt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(Ir);const i=cr(li.h,Ir.h,t),s=cr(li.s,Ir.s,t),r=cr(li.l,Ir.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xt=new Pe;Pe.NAMES=hu;let Rf=0;class xi extends Bs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=jn(),this.name="",this.blending=Hi,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=Ea,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(i.blending=this.blending),this.side!==vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ta&&(i.blendSrc=this.blendSrc),this.blendDst!==Ea&&(i.blendDst=this.blendDst),this.blendEquation!==Oi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qt extends xi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new F,Dr=new ye;class on{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix3(e),this.setXY(t,Dr.x,Dr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Cn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cl&&(e.usage=this.usage),e}}class uu extends on{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class du extends on{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class _t extends on{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Pf=0;const gn=new it,$o=new Bt,as=new F,hn=new Zi,qs=new Zi,Ot=new F;class Ht extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(au(e)?du:uu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,i){return gn.makeTranslation(e,t,i),this.applyMatrix4(gn),this}scale(e,t,i){return gn.makeScale(e,t,i),this.applyMatrix4(gn),this}lookAt(e){return $o.lookAt(e),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(hn.min,qs.min),hn.expandByPoint(Ot),Ot.addVectors(hn.max,qs.max),hn.expandByPoint(Ot)):(hn.expandByPoint(qs.min),hn.expandByPoint(qs.max))}hn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ot));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ot.fromBufferAttribute(a,c),l&&(as.fromBufferAttribute(e,c),Ot.add(as)),s=Math.max(s,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new F,l[E]=new F;const c=new F,h=new F,d=new F,u=new ye,f=new ye,g=new ye,y=new F,m=new F;function p(E,x,v){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,x),d.fromBufferAttribute(i,v),u.fromBufferAttribute(r,E),f.fromBufferAttribute(r,x),g.fromBufferAttribute(r,v),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[E].add(y),a[x].add(y),a[v].add(y),l[E].add(m),l[x].add(m),l[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,x=S.length;E<x;++E){const v=S[E],R=v.start,U=v.count;for(let D=R,G=R+U;D<G;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const M=new F,_=new F,C=new F,A=new F;function T(E){C.fromBufferAttribute(s,E),A.copy(C);const x=a[E];M.copy(x),M.sub(C.multiplyScalar(C.dot(x))).normalize(),_.crossVectors(A,x);const R=_.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,R)}for(let E=0,x=S.length;E<x;++E){const v=S[E],R=v.start,U=v.count;for(let D=R,G=R+U;D<G;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new on(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ht,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vc=new it,Ai=new El,Lr=new Us,Mc=new F,Br=new F,Ur=new F,kr=new F,Zo=new F,Nr=new F,Sc=new F,Or=new F;class Ze extends Bt{constructor(e=new Ht,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(Zo.fromBufferAttribute(d,e),o?Nr.addScaledVector(Zo,h):Nr.addScaledVector(Zo.sub(t),h))}t.add(Nr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lr.copy(i.boundingSphere),Lr.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(Lr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Lr,Mc)===null||Ai.origin.distanceToSquared(Mc)>(e.far-e.near)**2))&&(vc.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(vc),!(i.boundingBox!==null&&Ai.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){const m=u[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,C=M;_<C;_+=3){const A=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);s=zr(this,p,e,i,c,h,d,A,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){const S=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=zr(this,o,e,i,c,h,d,S,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){const m=u[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,C=M;_<C;_+=3){const A=_,T=_+1,E=_+2;s=zr(this,p,e,i,c,h,d,A,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){const S=m,M=m+1,_=m+2;s=zr(this,o,e,i,c,h,d,S,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Ff(n,e,t,i,s,r,o,a){let l;if(e.side===Yt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===vi,a),l===null)return null;Or.copy(a),Or.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Or);return c<t.near||c>t.far?null:{distance:c,point:Or.clone(),object:n}}function zr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Br),n.getVertexPosition(l,Ur),n.getVertexPosition(c,kr);const h=Ff(n,e,t,i,Br,Ur,kr,Sc);if(h){const d=new F;Mn.getBarycoord(Sc,Br,Ur,kr,d),s&&(h.uv=Mn.getInterpolatedAttribute(s,a,l,c,d,new ye)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,a,l,c,d,new ye)),o&&(h.normal=Mn.getInterpolatedAttribute(o,a,l,c,d,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new F,materialIndex:0};Mn.getNormal(Br,Ur,kr,u.normal),h.face=u,h.barycoord=d}return h}class ut extends Ht{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function g(y,m,p,S,M,_,C,A,T,E,x){const v=_/T,R=C/E,U=_/2,D=C/2,G=A/2,V=T+1,q=E+1;let Z=0,W=0;const re=new F;for(let ie=0;ie<q;ie++){const me=ie*R-D;for(let Fe=0;Fe<V;Fe++){const Ye=Fe*v-U;re[y]=Ye*S,re[m]=me*M,re[p]=G,c.push(re.x,re.y,re.z),re[y]=0,re[m]=0,re[p]=A>0?1:-1,h.push(re.x,re.y,re.z),d.push(Fe/T),d.push(1-ie/E),Z+=1}}for(let ie=0;ie<E;ie++)for(let me=0;me<T;me++){const Fe=u+me+V*ie,Ye=u+me+V*(ie+1),Y=u+(me+1)+V*(ie+1),ee=u+(me+1)+V*ie;l.push(Fe,Ye,ee),l.push(Ye,Y,ee),W+=6}a.addGroup(f,W,x),f+=W,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ut(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Is(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Jt(n){const e={};for(let t=0;t<n.length;t++){const i=Is(n[t]);for(const s in i)e[s]=i[s]}return e}function If(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const Df={clone:Is,merge:Jt};var Lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends xi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lf,this.fragmentShader=Bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=If(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class pu extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new F,xc=new ye,bc=new ye;class dn extends pu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,xc,bc),t.subVectors(bc,xc)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(lr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ls=-90,cs=1;class Uf extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(ls,cs,e,t);s.layers=this.layers,this.add(s);const r=new dn(ls,cs,e,t);r.layers=this.layers,this.add(r);const o=new dn(ls,cs,e,t);o.layers=this.layers,this.add(o);const a=new dn(ls,cs,e,t);a.layers=this.layers,this.add(a);const l=new dn(ls,cs,e,t);l.layers=this.layers,this.add(l);const c=new dn(ls,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class mu extends $t{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Cs,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kf extends $i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new mu(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ut(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:gi});r.uniforms.tEquirect.value=t;const o=new Ze(s,r),a=t.minFilter;return t.minFilter===fi&&(t.minFilter=fn),new Uf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const Ko=new F,Nf=new F,Of=new qe;class Bi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ko.subVectors(i,t).cross(Nf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ko),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Of.getNormalMatrix(e),s=this.coplanarPoint(Ko).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new Us,Gr=new F;class Cl{constructor(e=new Bi,t=new Bi,i=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Jn){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],y=s[10],m=s[11],p=s[12],S=s[13],M=s[14],_=s[15];if(i[0].setComponents(l-r,u-c,m-f,_-p).normalize(),i[1].setComponents(l+r,u+c,m+f,_+p).normalize(),i[2].setComponents(l+o,u+h,m+g,_+S).normalize(),i[3].setComponents(l-o,u-h,m-g,_-S).normalize(),i[4].setComponents(l-a,u-d,m-y,_-M).normalize(),t===Jn)i[5].setComponents(l+a,u+d,m+y,_+M).normalize();else if(t===lo)i[5].setComponents(a,d,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Gr.x=s.normal.x>0?e.max.x:e.min.x,Gr.y=s.normal.y>0?e.max.y:e.min.y,Gr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gu(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function zf(n){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const y=d[f];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Sn extends Ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){const S=p*u-o;for(let M=0;M<c;M++){const _=M*d-r;g.push(_,-S,0),y.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const M=S+c*p,_=S+c*(p+1),C=S+1+c*(p+1),A=S+1+c*p;f.push(M,_,A),f.push(_,C,A)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hf=`#ifdef USE_ALPHAHASH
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
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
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
#endif`,$f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hp=`#define PI 3.141592653589793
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
} // validated`,up=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dp=`vec3 transformedNormal = objectNormal;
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
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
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
}`,Rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ip=`uniform bool receiveShadow;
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
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Np=`PhysicalMaterial material;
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
#endif`,Op=`struct PhysicalMaterial {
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
}`,zp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kp=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`#ifdef USE_MORPHTARGETS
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
#endif`,i0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c0=`#ifdef USE_NORMALMAP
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
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,C0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,P0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G0=`uniform sampler2D t2D;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`#include <common>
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
}`,Y0=`#if DEPTH_PACKING == 3200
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
}`,$0=`#define DISTANCE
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
}`,Z0=`#define DISTANCE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,tm=`uniform vec3 diffuse;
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
}`,nm=`#define LAMBERT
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
}`,im=`#define LAMBERT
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
}`,sm=`#define MATCAP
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
}`,rm=`#define MATCAP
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
}`,om=`#define NORMAL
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
}`,am=`#define NORMAL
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
}`,lm=`#define PHONG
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
}`,cm=`#define PHONG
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
}`,hm=`#define STANDARD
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
}`,um=`#define STANDARD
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
}`,dm=`#define TOON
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
}`,fm=`#define TOON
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
}`,pm=`uniform float size;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,ym=`uniform vec3 color;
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
}`,_m=`uniform float rotation;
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
}`,vm=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Gf,alphahash_pars_fragment:Hf,alphamap_fragment:Vf,alphamap_pars_fragment:Wf,alphatest_fragment:Xf,alphatest_pars_fragment:qf,aomap_fragment:Yf,aomap_pars_fragment:$f,batching_pars_vertex:Zf,batching_vertex:Kf,begin_vertex:Jf,beginnormal_vertex:jf,bsdfs:Qf,iridescence_fragment:ep,bumpmap_pars_fragment:tp,clipping_planes_fragment:np,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:sp,clipping_planes_vertex:rp,color_fragment:op,color_pars_fragment:ap,color_pars_vertex:lp,color_vertex:cp,common:hp,cube_uv_reflection_fragment:up,defaultnormal_vertex:dp,displacementmap_pars_vertex:fp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:yp,colorspace_pars_fragment:_p,envmap_fragment:vp,envmap_common_pars_fragment:Mp,envmap_pars_fragment:Sp,envmap_pars_vertex:xp,envmap_physical_pars_fragment:Dp,envmap_vertex:bp,fog_vertex:wp,fog_pars_vertex:Tp,fog_fragment:Ep,fog_pars_fragment:Ap,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Rp,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Fp,lights_pars_begin:Ip,lights_toon_fragment:Lp,lights_toon_pars_fragment:Bp,lights_phong_fragment:Up,lights_phong_pars_fragment:kp,lights_physical_fragment:Np,lights_physical_pars_fragment:Op,lights_fragment_begin:zp,lights_fragment_maps:Gp,lights_fragment_end:Hp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Wp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:qp,map_fragment:Yp,map_pars_fragment:$p,map_particle_fragment:Zp,map_particle_pars_fragment:Kp,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:jp,morphinstance_vertex:Qp,morphcolor_vertex:e0,morphnormal_vertex:t0,morphtarget_pars_vertex:n0,morphtarget_vertex:i0,normal_fragment_begin:s0,normal_fragment_maps:r0,normal_pars_fragment:o0,normal_pars_vertex:a0,normal_vertex:l0,normalmap_pars_fragment:c0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:f0,opaque_fragment:p0,packing:m0,premultiplied_alpha_fragment:g0,project_vertex:y0,dithering_fragment:_0,dithering_pars_fragment:v0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:S0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:b0,shadowmap_vertex:w0,shadowmask_pars_fragment:T0,skinbase_vertex:E0,skinning_pars_vertex:A0,skinning_vertex:C0,skinnormal_vertex:R0,specularmap_fragment:P0,specularmap_pars_fragment:F0,tonemapping_fragment:I0,tonemapping_pars_fragment:D0,transmission_fragment:L0,transmission_pars_fragment:B0,uv_pars_fragment:U0,uv_pars_vertex:k0,uv_vertex:N0,worldpos_vertex:O0,background_vert:z0,background_frag:G0,backgroundCube_vert:H0,backgroundCube_frag:V0,cube_vert:W0,cube_frag:X0,depth_vert:q0,depth_frag:Y0,distanceRGBA_vert:$0,distanceRGBA_frag:Z0,equirect_vert:K0,equirect_frag:J0,linedashed_vert:j0,linedashed_frag:Q0,meshbasic_vert:em,meshbasic_frag:tm,meshlambert_vert:nm,meshlambert_frag:im,meshmatcap_vert:sm,meshmatcap_frag:rm,meshnormal_vert:om,meshnormal_frag:am,meshphong_vert:lm,meshphong_frag:cm,meshphysical_vert:hm,meshphysical_frag:um,meshtoon_vert:dm,meshtoon_frag:fm,points_vert:pm,points_frag:mm,shadow_vert:gm,shadow_frag:ym,sprite_vert:_m,sprite_frag:vm},fe={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Un={basic:{uniforms:Jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Jt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Jt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Jt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Jt([fe.points,fe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Jt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Jt([fe.common,fe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Jt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Jt([fe.sprite,fe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Jt([fe.common,fe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Jt([fe.lights,fe.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Un.physical={uniforms:Jt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Hr={r:0,b:0,g:0},Ri=new mn,Mm=new it;function Sm(n,e,t,i,s,r,o){const a=new Pe(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function y(S){let M=!1;const _=g(S);_===null?p(a,l):_&&_.isColor&&(p(_,1),M=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===_o)?(h===void 0&&(h=new Ze(new ut(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Is(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ri.copy(M.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(Ri)),h.material.toneMapped=nt.getTransfer(_.colorSpace)!==pt,(d!==_||u!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ze(new Sn(2,2),new Gn({name:"BackgroundMaterial",uniforms:Is(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=nt.getTransfer(_.colorSpace)!==pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,M){S.getRGB(Hr,fu(n)),i.buffers.color.setClear(Hr.r,Hr.g,Hr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:y,addToRenderList:m}}function xm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(v,R,U,D,G){let V=!1;const q=d(D,U,R);r!==q&&(r=q,c(r.object)),V=f(v,D,U,G),V&&g(v,D,U,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(v,R,U,D),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function d(v,R,U){const D=U.wireframe===!0;let G=i[v.id];G===void 0&&(G={},i[v.id]=G);let V=G[R.id];V===void 0&&(V={},G[R.id]=V);let q=V[D];return q===void 0&&(q=u(l()),V[D]=q),q}function u(v){const R=[],U=[],D=[];for(let G=0;G<t;G++)R[G]=0,U[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:D,object:v,attributes:{},index:null}}function f(v,R,U,D){const G=r.attributes,V=R.attributes;let q=0;const Z=U.getAttributes();for(const W in Z)if(Z[W].location>=0){const ie=G[W];let me=V[W];if(me===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(me=v.instanceColor)),ie===void 0||ie.attribute!==me||me&&ie.data!==me.data)return!0;q++}return r.attributesNum!==q||r.index!==D}function g(v,R,U,D){const G={},V=R.attributes;let q=0;const Z=U.getAttributes();for(const W in Z)if(Z[W].location>=0){let ie=V[W];ie===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor));const me={};me.attribute=ie,ie&&ie.data&&(me.data=ie.data),G[W]=me,q++}r.attributes=G,r.attributesNum=q,r.index=D}function y(){const v=r.newAttributes;for(let R=0,U=v.length;R<U;R++)v[R]=0}function m(v){p(v,0)}function p(v,R){const U=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;U[v]=1,D[v]===0&&(n.enableVertexAttribArray(v),D[v]=1),G[v]!==R&&(n.vertexAttribDivisor(v,R),G[v]=R)}function S(){const v=r.newAttributes,R=r.enabledAttributes;for(let U=0,D=R.length;U<D;U++)R[U]!==v[U]&&(n.disableVertexAttribArray(U),R[U]=0)}function M(v,R,U,D,G,V,q){q===!0?n.vertexAttribIPointer(v,R,U,G,V):n.vertexAttribPointer(v,R,U,D,G,V)}function _(v,R,U,D){y();const G=D.attributes,V=U.getAttributes(),q=R.defaultAttributeValues;for(const Z in V){const W=V[Z];if(W.location>=0){let re=G[Z];if(re===void 0&&(Z==="instanceMatrix"&&v.instanceMatrix&&(re=v.instanceMatrix),Z==="instanceColor"&&v.instanceColor&&(re=v.instanceColor)),re!==void 0){const ie=re.normalized,me=re.itemSize,Fe=e.get(re);if(Fe===void 0)continue;const Ye=Fe.buffer,Y=Fe.type,ee=Fe.bytesPerElement,Me=Y===n.INT||Y===n.UNSIGNED_INT||re.gpuType===_l;if(re.isInterleavedBufferAttribute){const le=re.data,Ue=le.stride,De=re.offset;if(le.isInstancedInterleavedBuffer){for(let He=0;He<W.locationSize;He++)p(W.location+He,le.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let He=0;He<W.locationSize;He++)m(W.location+He);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let He=0;He<W.locationSize;He++)M(W.location+He,me/W.locationSize,Y,ie,Ue*ee,(De+me/W.locationSize*He)*ee,Me)}else{if(re.isInstancedBufferAttribute){for(let le=0;le<W.locationSize;le++)p(W.location+le,re.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let le=0;le<W.locationSize;le++)m(W.location+le);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let le=0;le<W.locationSize;le++)M(W.location+le,me/W.locationSize,Y,ie,me*ee,me/W.locationSize*le*ee,Me)}}else if(q!==void 0){const ie=q[Z];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(W.location,ie);break;case 3:n.vertexAttrib3fv(W.location,ie);break;case 4:n.vertexAttrib4fv(W.location,ie);break;default:n.vertexAttrib1fv(W.location,ie)}}}}S()}function C(){E();for(const v in i){const R=i[v];for(const U in R){const D=R[U];for(const G in D)h(D[G].object),delete D[G];delete R[U]}delete i[v]}}function A(v){if(i[v.id]===void 0)return;const R=i[v.id];for(const U in R){const D=R[U];for(const G in D)h(D[G].object),delete D[G];delete R[U]}delete i[v.id]}function T(v){for(const R in i){const U=i[R];if(U[v.id]===void 0)continue;const D=U[v.id];for(const G in D)h(D[G].object),delete D[G];delete U[v.id]}}function E(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:x,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:m,disableUnusedAttributes:S}}function bm(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y]*u[y];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function wm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Pn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const E=T===Mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ei&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zn&&!E)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:C,maxSamples:A}}function Tm(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Bi,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const S=r?0:i,M=S*4;let _=p.clippingState||null;l.value=_,_=h(g,u,M,f);for(let C=0;C!==M;++C)_[C]=t[C];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){const y=d!==null?d.length:0;let m=null;if(y!==0){if(m=l.value,g!==!0||m===null){const p=f+y*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==y;++M,_+=4)o.copy(d[M]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Em(n){let e=new WeakMap;function t(o,a){return a===La?o.mapping=Cs:a===Ba&&(o.mapping=Rs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===La||a===Ba)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new kf(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Rl extends pu{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ss=4,wc=[.125,.215,.35,.446,.526,.582],zi=20,Jo=new Rl,Tc=new Pe;let jo=null,Qo=0,ea=0,ta=!1;const Ui=(1+Math.sqrt(5))/2,hs=1/Ui,Ec=[new F(-Ui,hs,0),new F(Ui,hs,0),new F(-hs,0,Ui),new F(hs,0,Ui),new F(0,Ui,-hs),new F(0,Ui,hs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class hl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jo,Qo,ea),this._renderer.xr.enabled=ta,e.scissorTest=!1,Vr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cs||e.mapping===Rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Mr,format:Pn,colorSpace:Ls,depthBuffer:!1},s=Ac(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ac(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Am(r)),this._blurMaterial=Cm(r,e,t)}return s}_compileMaterial(e){const t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,Jo)}_sceneToCubeUV(e,t,i,s){const a=new dn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Tc),h.toneMapping=yi,h.autoClear=!1;const f=new qt({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),g=new Ze(new ut,f);let y=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,y=!0):(f.color.copy(Tc),y=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const M=this._cubeSize;Vr(s,S*M,p>2?M:0,M,M),h.setRenderTarget(s),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Cs||e.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Vr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Jo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ec[(s-r-1)%Ec.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Ze(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*zi-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):zi;m>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zi}`);const p=[];let S=0;for(let T=0;T<zi;++T){const E=T/y,x=Math.exp(-E*E/2);p.push(x),T===0?S+=x:T<m&&(S+=2*x)}for(let T=0;T<p.length;T++)p[T]=p[T]/S;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;const _=this._sizeLods[s],C=3*_*(s>M-Ss?s-M+Ss:0),A=4*(this._cubeSize-_);Vr(t,C,A,3*_,2*_),l.setRenderTarget(t),l.render(d,Jo)}}function Am(n){const e=[],t=[],i=[];let s=n;const r=n-Ss+1+wc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Ss?l=wc[o-n+Ss-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,y=3,m=2,p=1,S=new Float32Array(y*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){const T=A%3*2/3-1,E=A>2?0:-1,x=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];S.set(x,y*g*A),M.set(u,m*g*A);const v=[A,A,A,A,A,A];_.set(v,p*g*A)}const C=new Ht;C.setAttribute("position",new on(S,y)),C.setAttribute("uv",new on(M,m)),C.setAttribute("faceIndex",new on(_,p)),e.push(C),s>Ss&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ac(n,e,t){const i=new $i(n,e,t);return i.texture.mapping=_o,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Cm(n,e,t){const i=new Float32Array(zi),s=new F(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Cc(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Rc(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Pl(){return`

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
	`}function Rm(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===La||l===Ba,h=l===Cs||l===Rs;if(c||h){let d=e.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new hl(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new hl(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Pm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&or("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Fm(n,e,t,i){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);for(const g in u.morphAttributes){const y=u.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)e.update(u[g],n.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const y=f[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],n.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,g=d.attributes.position;let y=0;if(f!==null){const S=f.array;y=f.version;for(let M=0,_=S.length;M<_;M+=3){const C=S[M+0],A=S[M+1],T=S[M+2];u.push(C,A,A,T,T,C)}}else if(g!==void 0){const S=g.array;y=g.version;for(let M=0,_=S.length/3-1;M<_;M+=3){const C=M+0,A=M+1,T=M+2;u.push(C,A,A,T,T,C)}}else return;const m=new(au(u)?du:uu)(u,1);m.version=y;const p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Im(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function c(u,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,u*o,g),t.update(f,i,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function d(u,f,g,y){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,y,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*y[S];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Dm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Lm(n,e,t){const i=new WeakMap,s=new wt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let v=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",v)};var f=v;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),y===!0&&(_=2),m===!0&&(_=3);let C=a.attributes.position.count*_,A=1;C>e.maxTextureSize&&(A=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const T=new Float32Array(C*A*4*d),E=new cu(T,C,A,d);E.type=zn,E.needsUpdate=!0;const x=_*4;for(let R=0;R<d;R++){const U=p[R],D=S[R],G=M[R],V=C*A*4*R;for(let q=0;q<U.count;q++){const Z=q*x;g===!0&&(s.fromBufferAttribute(U,q),T[V+Z+0]=s.x,T[V+Z+1]=s.y,T[V+Z+2]=s.z,T[V+Z+3]=0),y===!0&&(s.fromBufferAttribute(D,q),T[V+Z+4]=s.x,T[V+Z+5]=s.y,T[V+Z+6]=s.z,T[V+Z+7]=0),m===!0&&(s.fromBufferAttribute(G,q),T[V+Z+8]=s.x,T[V+Z+9]=s.y,T[V+Z+10]=s.z,T[V+Z+11]=G.itemSize===4?s.w:1)}}u={count:d,texture:E,size:new ye(C,A)},i.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const y=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Bm(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class yu extends $t{constructor(e,t,i,s,r,o,a,l,c,h=bs){if(h!==bs&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===bs&&(i=Yi),i===void 0&&h===Fs&&(i=Ps),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const _u=new $t,Pc=new yu(1,1),vu=new cu,Mu=new Sf,Su=new mu,Fc=[],Ic=[],Dc=new Float32Array(16),Lc=new Float32Array(9),Bc=new Float32Array(4);function ks(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Fc[s];if(r===void 0&&(r=new Float32Array(s),Fc[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Mo(n,e){let t=Ic[e];t===void 0&&(t=new Int32Array(e),Ic[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Um(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function km(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function Nm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function Om(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function zm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ut(t,i))return;Bc.set(i),n.uniformMatrix2fv(this.addr,!1,Bc),kt(t,i)}}function Gm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ut(t,i))return;Lc.set(i),n.uniformMatrix3fv(this.addr,!1,Lc),kt(t,i)}}function Hm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ut(t,i))return;Dc.set(i),n.uniformMatrix4fv(this.addr,!1,Dc),kt(t,i)}}function Vm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function Xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function qm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function Ym(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function $m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function Zm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function Km(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function Jm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Pc.compareFunction=ou,r=Pc):r=_u,t.setTexture2D(e||r,s)}function jm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Mu,s)}function Qm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Su,s)}function eg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vu,s)}function tg(n){switch(n){case 5126:return Um;case 35664:return km;case 35665:return Nm;case 35666:return Om;case 35674:return zm;case 35675:return Gm;case 35676:return Hm;case 5124:case 35670:return Vm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return $m;case 36295:return Zm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return eg}}function ng(n,e){n.uniform1fv(this.addr,e)}function ig(n,e){const t=ks(e,this.size,2);n.uniform2fv(this.addr,t)}function sg(n,e){const t=ks(e,this.size,3);n.uniform3fv(this.addr,t)}function rg(n,e){const t=ks(e,this.size,4);n.uniform4fv(this.addr,t)}function og(n,e){const t=ks(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ag(n,e){const t=ks(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function lg(n,e){const t=ks(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function cg(n,e){n.uniform1iv(this.addr,e)}function hg(n,e){n.uniform2iv(this.addr,e)}function ug(n,e){n.uniform3iv(this.addr,e)}function dg(n,e){n.uniform4iv(this.addr,e)}function fg(n,e){n.uniform1uiv(this.addr,e)}function pg(n,e){n.uniform2uiv(this.addr,e)}function mg(n,e){n.uniform3uiv(this.addr,e)}function gg(n,e){n.uniform4uiv(this.addr,e)}function yg(n,e,t){const i=this.cache,s=e.length,r=Mo(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||_u,r[o])}function _g(n,e,t){const i=this.cache,s=e.length,r=Mo(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mu,r[o])}function vg(n,e,t){const i=this.cache,s=e.length,r=Mo(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Su,r[o])}function Mg(n,e,t){const i=this.cache,s=e.length,r=Mo(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vu,r[o])}function Sg(n){switch(n){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return og;case 35675:return ag;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return Mg}}class xg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tg(t.type)}}class bg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sg(t.type)}}class wg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const na=/(\w+)(\])?(\[|\.)?/g;function Uc(n,e){n.seq.push(e),n.map[e.id]=e}function Tg(n,e,t){const i=n.name,s=i.length;for(na.lastIndex=0;;){const r=na.exec(i),o=na.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Uc(t,c===void 0?new xg(a,n,e):new bg(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new wg(a),Uc(t,d)),t=d}}}class oo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Tg(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function kc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Eg=37297;let Ag=0;function Cg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Nc=new qe;function Rg(n){nt._getMatrix(Nc,nt.workingColorSpace,n);const e=`mat3( ${Nc.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case vo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Oc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Cg(n.getShaderSource(e),o)}else return s}function Pg(n,e){const t=Rg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fg(n,e){let t;switch(e){case Dd:t="Linear";break;case Ld:t="Reinhard";break;case Bd:t="Cineon";break;case $h:t="ACESFilmic";break;case kd:t="AgX";break;case Nd:t="Neutral";break;case Ud:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wr=new F;function Ig(){nt.getLuminanceCoefficients(Wr);const n=Wr.x.toFixed(4),e=Wr.y.toFixed(4),t=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function Lg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Bg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ar(n){return n!==""}function zc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(n){return n.replace(Ug,Ng)}const kg=new Map;function Ng(n,e){let t=$e[e];if(t===void 0){const i=kg.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ul(t)}const Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hc(n){return n.replace(Og,zg)}function zg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Gg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===wa?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function Hg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cs:case Rs:e="ENVMAP_TYPE_CUBE";break;case _o:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Rs:e="ENVMAP_MODE_REFRACTION";break}return e}function Wg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yh:e="ENVMAP_BLENDING_MULTIPLY";break;case Fd:e="ENVMAP_BLENDING_MIX";break;case Id:e="ENVMAP_BLENDING_ADD";break}return e}function Xg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function qg(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Gg(t),c=Hg(t),h=Vg(t),d=Wg(t),u=Xg(t),f=Dg(t),g=Lg(r),y=s.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ar).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ar).join(`
`),p.length>0&&(p+=`
`)):(m=[Vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),p=[Vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?$e.tonemapping_pars_fragment:"",t.toneMapping!==yi?Fg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Pg("linearToOutputTexel",t.outputColorSpace),Ig(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ar).join(`
`)),o=ul(o),o=zc(o,t),o=Gc(o,t),a=ul(a),a=zc(a,t),a=Gc(a,t),o=Hc(o),a=Hc(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+m+o,_=S+p+a,C=kc(s,s.VERTEX_SHADER,M),A=kc(s,s.FRAGMENT_SHADER,_);s.attachShader(y,C),s.attachShader(y,A),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(R){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(y).trim(),D=s.getShaderInfoLog(C).trim(),G=s.getShaderInfoLog(A).trim();let V=!0,q=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,C,A);else{const Z=Oc(s,C,"vertex"),W=Oc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+Z+`
`+W)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||G==="")&&(q=!1);q&&(R.diagnostics={runnable:V,programLog:U,vertexShader:{log:D,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(C),s.deleteShader(A),E=new oo(s,y),x=Bg(s,y)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,Eg)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ag++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=A,this}let Yg=0;class $g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Zg(e),t.set(e,i)),i}}class Zg{constructor(e){this.id=Yg++,this.code=e,this.usedTimes=0}}function Kg(n,e,t,i,s,r,o){const a=new Al,l=new $g,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,v,R,U,D){const G=U.fog,V=D.geometry,q=x.isMeshStandardMaterial?U.environment:null,Z=(x.isMeshStandardMaterial?t:e).get(x.envMap||q),W=Z&&Z.mapping===_o?Z.image.height:null,re=g[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const ie=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,me=ie!==void 0?ie.length:0;let Fe=0;V.morphAttributes.position!==void 0&&(Fe=1),V.morphAttributes.normal!==void 0&&(Fe=2),V.morphAttributes.color!==void 0&&(Fe=3);let Ye,Y,ee,Me;if(re){const rt=Un[re];Ye=rt.vertexShader,Y=rt.fragmentShader}else Ye=x.vertexShader,Y=x.fragmentShader,l.update(x),ee=l.getVertexShaderID(x),Me=l.getFragmentShaderID(x);const le=n.getRenderTarget(),Ue=n.state.buffers.depth.getReversed(),De=D.isInstancedMesh===!0,He=D.isBatchedMesh===!0,st=!!x.map,Ge=!!x.matcap,ot=!!Z,N=!!x.aoMap,Mt=!!x.lightMap,Ve=!!x.bumpMap,Ie=!!x.normalMap,ce=!!x.displacementMap,Le=!!x.emissiveMap,he=!!x.metalnessMap,P=!!x.roughnessMap,w=x.anisotropy>0,H=x.clearcoat>0,j=x.dispersion>0,Q=x.iridescence>0,$=x.sheen>0,Re=x.transmission>0,pe=w&&!!x.anisotropyMap,xe=H&&!!x.clearcoatMap,tt=H&&!!x.clearcoatNormalMap,se=H&&!!x.clearcoatRoughnessMap,Se=Q&&!!x.iridescenceMap,Be=Q&&!!x.iridescenceThicknessMap,Oe=$&&!!x.sheenColorMap,Ee=$&&!!x.sheenRoughnessMap,je=!!x.specularMap,ze=!!x.specularColorMap,at=!!x.specularIntensityMap,k=Re&&!!x.transmissionMap,ue=Re&&!!x.thicknessMap,X=!!x.gradientMap,J=!!x.alphaMap,_e=x.alphaTest>0,ge=!!x.alphaHash,We=!!x.extensions;let dt=yi;x.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(dt=n.toneMapping);const Ft={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:Ye,fragmentShader:Y,defines:x.defines,customVertexShaderID:ee,customFragmentShaderID:Me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:He,batchingColor:He&&D._colorsTexture!==null,instancing:De,instancingColor:De&&D.instanceColor!==null,instancingMorph:De&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ls,alphaToCoverage:!!x.alphaToCoverage,map:st,matcap:Ge,envMap:ot,envMapMode:ot&&Z.mapping,envMapCubeUVHeight:W,aoMap:N,lightMap:Mt,bumpMap:Ve,normalMap:Ie,displacementMap:u&&ce,emissiveMap:Le,normalMapObjectSpace:Ie&&x.normalMapType===Hd,normalMapTangentSpace:Ie&&x.normalMapType===ru,metalnessMap:he,roughnessMap:P,anisotropy:w,anisotropyMap:pe,clearcoat:H,clearcoatMap:xe,clearcoatNormalMap:tt,clearcoatRoughnessMap:se,dispersion:j,iridescence:Q,iridescenceMap:Se,iridescenceThicknessMap:Be,sheen:$,sheenColorMap:Oe,sheenRoughnessMap:Ee,specularMap:je,specularColorMap:ze,specularIntensityMap:at,transmission:Re,transmissionMap:k,thicknessMap:ue,gradientMap:X,opaque:x.transparent===!1&&x.blending===Hi&&x.alphaToCoverage===!1,alphaMap:J,alphaTest:_e,alphaHash:ge,combine:x.combine,mapUv:st&&y(x.map.channel),aoMapUv:N&&y(x.aoMap.channel),lightMapUv:Mt&&y(x.lightMap.channel),bumpMapUv:Ve&&y(x.bumpMap.channel),normalMapUv:Ie&&y(x.normalMap.channel),displacementMapUv:ce&&y(x.displacementMap.channel),emissiveMapUv:Le&&y(x.emissiveMap.channel),metalnessMapUv:he&&y(x.metalnessMap.channel),roughnessMapUv:P&&y(x.roughnessMap.channel),anisotropyMapUv:pe&&y(x.anisotropyMap.channel),clearcoatMapUv:xe&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:tt&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&y(x.sheenRoughnessMap.channel),specularMapUv:je&&y(x.specularMap.channel),specularColorMapUv:ze&&y(x.specularColorMap.channel),specularIntensityMapUv:at&&y(x.specularIntensityMap.channel),transmissionMapUv:k&&y(x.transmissionMap.channel),thicknessMapUv:ue&&y(x.thicknessMap.channel),alphaMapUv:J&&y(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ie||w),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(st||J),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ue,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Fe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,decodeVideoTexture:st&&x.map.isVideoTexture===!0&&nt.getTransfer(x.map.colorSpace)===pt,decodeVideoTextureEmissive:Le&&x.emissiveMap.isVideoTexture===!0&&nt.getTransfer(x.emissiveMap.colorSpace)===pt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===On,flipSided:x.side===Yt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:We&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&x.extensions.multiDraw===!0||He)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function p(x){const v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)v.push(R),v.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(S(v,x),M(v,x),v.push(n.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function S(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function M(x,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),x.push(a.mask)}function _(x){const v=g[x.type];let R;if(v){const U=Un[v];R=Df.clone(U.uniforms)}else R=x.uniforms;return R}function C(x,v){let R;for(let U=0,D=h.length;U<D;U++){const G=h[U];if(G.cacheKey===v){R=G,++R.usedTimes;break}}return R===void 0&&(R=new qg(n,v,x,r),h.push(R)),R}function A(x){if(--x.usedTimes===0){const v=h.indexOf(x);h[v]=h[h.length-1],h.pop(),x.destroy()}}function T(x){l.remove(x)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:E}}function Jg(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function jg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Wc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,u,f,g,y,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),e++,p}function a(d,u,f,g,y,m){const p=o(d,u,f,g,y,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,u,f,g,y,m){const p=o(d,u,f,g,y,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||jg),i.length>1&&i.sort(u||Wc),s.length>1&&s.sort(u||Wc)}function h(){for(let d=e,u=n.length;d<u;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Qg(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Xc,n.set(i,[o])):s>=r.length?(o=new Xc,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ey(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Pe};break;case"SpotLight":t={position:new F,direction:new F,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function ty(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let ny=0;function iy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function sy(n){const e=new ey,t=ty(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const s=new F,r=new it,o=new it;function a(c){let h=0,d=0,u=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,S=0,M=0,_=0,C=0,A=0,T=0;c.sort(iy);for(let x=0,v=c.length;x<v;x++){const R=c[x],U=R.color,D=R.intensity,G=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*D,d+=U.g*D,u+=U.b*D;else if(R.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(R.sh.coefficients[q],D);T++}else if(R.isDirectionalLight){const q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,W=t.get(R);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=V,i.directionalShadowMatrix[f]=R.shadow.matrix,S++}i.directional[f]=q,f++}else if(R.isSpotLight){const q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(U).multiplyScalar(D),q.distance=G,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,i.spot[y]=q;const Z=R.shadow;if(R.map&&(i.spotLightMap[C]=R.map,C++,Z.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[y]=Z.matrix,R.castShadow){const W=t.get(R);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.spotShadow[y]=W,i.spotShadowMap[y]=V,_++}y++}else if(R.isRectAreaLight){const q=e.get(R);q.color.copy(U).multiplyScalar(D),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=q,m++}else if(R.isPointLight){const q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){const Z=R.shadow,W=t.get(R);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=R.shadow.matrix,M++}i.point[g]=q,g++}else if(R.isHemisphereLight){const q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(D),q.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[p]=q,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const E=i.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==S||E.numPointShadows!==M||E.numSpotShadows!==_||E.numSpotMaps!==C||E.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,E.directionalLength=f,E.pointLength=g,E.spotLength=y,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=S,E.numPointShadows=M,E.numSpotShadows=_,E.numSpotMaps=C,E.numLightProbes=T,i.version=ny++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const M=c[p];if(M.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const _=i.hemi[y];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function qc(n){const e=new sy(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ry(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new qc(n),e.set(s,[a])):r>=o.length?(a=new qc(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class oy extends xi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ay extends xi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cy=`uniform sampler2D shadow_pass;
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
}`;function hy(n,e,t){let i=new Cl;const s=new ye,r=new ye,o=new wt,a=new oy({depthPacking:Gd}),l=new ay,c={},h=t.maxTextureSize,d={[vi]:Yt,[Yt]:vi,[On]:On},u=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:ly,fragmentShader:cy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ht;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ze(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qh;let p=this.type;this.render=function(A,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const x=n.getRenderTarget(),v=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),U=n.state;U.setBlending(gi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=p!==$n&&this.type===$n,G=p===$n&&this.type!==$n;for(let V=0,q=A.length;V<q;V++){const Z=A[V],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const re=W.getFrameExtents();if(s.multiply(re),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,W.mapSize.y=r.y)),W.map===null||D===!0||G===!0){const me=this.type!==$n?{minFilter:pn,magFilter:pn}:{};W.map!==null&&W.map.dispose(),W.map=new $i(s.x,s.y,me),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ie=W.getViewportCount();for(let me=0;me<ie;me++){const Fe=W.getViewport(me);o.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),U.viewport(o),W.updateMatrices(Z,me),i=W.getFrustum(),_(T,E,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===$n&&S(W,E),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(x,v,R)};function S(A,T){const E=e.update(y);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new $i(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,E,u,y,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,E,f,y,null)}function M(A,T,E,x){let v=null;const R=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)v=R;else if(v=E.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const U=v.uuid,D=T.uuid;let G=c[U];G===void 0&&(G={},c[U]=G);let V=G[D];V===void 0&&(V=v.clone(),G[D]=V,T.addEventListener("dispose",C)),v=V}if(v.visible=T.visible,v.wireframe=T.wireframe,x===$n?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:d[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const U=n.properties.get(v);U.light=E}return v}function _(A,T,E,x,v){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===$n)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const D=e.update(A),G=A.material;if(Array.isArray(G)){const V=D.groups;for(let q=0,Z=V.length;q<Z;q++){const W=V[q],re=G[W.materialIndex];if(re&&re.visible){const ie=M(A,re,x,v);A.onBeforeShadow(n,A,T,E,D,ie,W),n.renderBufferDirect(E,null,D,ie,A,W),A.onAfterShadow(n,A,T,E,D,ie,W)}}}else if(G.visible){const V=M(A,G,x,v);A.onBeforeShadow(n,A,T,E,D,V,null),n.renderBufferDirect(E,null,D,V,A,null),A.onAfterShadow(n,A,T,E,D,V,null)}}const U=A.children;for(let D=0,G=U.length;D<G;D++)_(U[D],T,E,x,v)}function C(A){A.target.removeEventListener("dispose",C);for(const E in c){const x=c[E],v=A.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}const uy={[Aa]:Ca,[Ra]:Ia,[Pa]:Da,[As]:Fa,[Ca]:Aa,[Ia]:Ra,[Da]:Pa,[Fa]:As};function dy(n,e){function t(){let k=!1;const ue=new wt;let X=null;const J=new wt(0,0,0,0);return{setMask:function(_e){X!==_e&&!k&&(n.colorMask(_e,_e,_e,_e),X=_e)},setLocked:function(_e){k=_e},setClear:function(_e,ge,We,dt,Ft){Ft===!0&&(_e*=dt,ge*=dt,We*=dt),ue.set(_e,ge,We,dt),J.equals(ue)===!1&&(n.clearColor(_e,ge,We,dt),J.copy(ue))},reset:function(){k=!1,X=null,J.set(-1,0,0,0)}}}function i(){let k=!1,ue=!1,X=null,J=null,_e=null;return{setReversed:function(ge){if(ue!==ge){const We=e.get("EXT_clip_control");ue?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);const dt=_e;_e=null,this.setClear(dt)}ue=ge},getReversed:function(){return ue},setTest:function(ge){ge?le(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(ge){X!==ge&&!k&&(n.depthMask(ge),X=ge)},setFunc:function(ge){if(ue&&(ge=uy[ge]),J!==ge){switch(ge){case Aa:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Ra:n.depthFunc(n.LESS);break;case As:n.depthFunc(n.LEQUAL);break;case Pa:n.depthFunc(n.EQUAL);break;case Fa:n.depthFunc(n.GEQUAL);break;case Ia:n.depthFunc(n.GREATER);break;case Da:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=ge}},setLocked:function(ge){k=ge},setClear:function(ge){_e!==ge&&(ue&&(ge=1-ge),n.clearDepth(ge),_e=ge)},reset:function(){k=!1,X=null,J=null,_e=null,ue=!1}}}function s(){let k=!1,ue=null,X=null,J=null,_e=null,ge=null,We=null,dt=null,Ft=null;return{setTest:function(rt){k||(rt?le(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(rt){ue!==rt&&!k&&(n.stencilMask(rt),ue=rt)},setFunc:function(rt,Zt,xn){(X!==rt||J!==Zt||_e!==xn)&&(n.stencilFunc(rt,Zt,xn),X=rt,J=Zt,_e=xn)},setOp:function(rt,Zt,xn){(ge!==rt||We!==Zt||dt!==xn)&&(n.stencilOp(rt,Zt,xn),ge=rt,We=Zt,dt=xn)},setLocked:function(rt){k=rt},setClear:function(rt){Ft!==rt&&(n.clearStencil(rt),Ft=rt)},reset:function(){k=!1,ue=null,X=null,J=null,_e=null,ge=null,We=null,dt=null,Ft=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,y=!1,m=null,p=null,S=null,M=null,_=null,C=null,A=null,T=new Pe(0,0,0),E=0,x=!1,v=null,R=null,U=null,D=null,G=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Z=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=Z>=2);let re=null,ie={};const me=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),Ye=new wt().fromArray(me),Y=new wt().fromArray(Fe);function ee(k,ue,X,J){const _e=new Uint8Array(4),ge=n.createTexture();n.bindTexture(k,ge),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<X;We++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(ue+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return ge}const Me={};Me[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(n.DEPTH_TEST),o.setFunc(As),Ve(!1),Ie(jl),le(n.CULL_FACE),N(gi);function le(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function Ue(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function De(k,ue){return d[k]!==ue?(n.bindFramebuffer(k,ue),d[k]=ue,k===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ue),k===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function He(k,ue){let X=f,J=!1;if(k){X=u.get(ue),X===void 0&&(X=[],u.set(ue,X));const _e=k.textures;if(X.length!==_e.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,We=_e.length;ge<We;ge++)X[ge]=n.COLOR_ATTACHMENT0+ge;X.length=_e.length,J=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,J=!0);J&&n.drawBuffers(X)}function st(k){return g!==k?(n.useProgram(k),g=k,!0):!1}const Ge={[Oi]:n.FUNC_ADD,[pd]:n.FUNC_SUBTRACT,[md]:n.FUNC_REVERSE_SUBTRACT};Ge[gd]=n.MIN,Ge[yd]=n.MAX;const ot={[_d]:n.ZERO,[vd]:n.ONE,[Md]:n.SRC_COLOR,[Ta]:n.SRC_ALPHA,[Ed]:n.SRC_ALPHA_SATURATE,[wd]:n.DST_COLOR,[xd]:n.DST_ALPHA,[Sd]:n.ONE_MINUS_SRC_COLOR,[Ea]:n.ONE_MINUS_SRC_ALPHA,[Td]:n.ONE_MINUS_DST_COLOR,[bd]:n.ONE_MINUS_DST_ALPHA,[Ad]:n.CONSTANT_COLOR,[Cd]:n.ONE_MINUS_CONSTANT_COLOR,[Rd]:n.CONSTANT_ALPHA,[Pd]:n.ONE_MINUS_CONSTANT_ALPHA};function N(k,ue,X,J,_e,ge,We,dt,Ft,rt){if(k===gi){y===!0&&(Ue(n.BLEND),y=!1);return}if(y===!1&&(le(n.BLEND),y=!0),k!==fd){if(k!==m||rt!==x){if((p!==Oi||_!==Oi)&&(n.blendEquation(n.FUNC_ADD),p=Oi,_=Oi),rt)switch(k){case Hi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ao:n.blendFunc(n.ONE,n.ONE);break;case Ql:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ec:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Hi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ao:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ql:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ec:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,M=null,C=null,A=null,T.set(0,0,0),E=0,m=k,x=rt}return}_e=_e||ue,ge=ge||X,We=We||J,(ue!==p||_e!==_)&&(n.blendEquationSeparate(Ge[ue],Ge[_e]),p=ue,_=_e),(X!==S||J!==M||ge!==C||We!==A)&&(n.blendFuncSeparate(ot[X],ot[J],ot[ge],ot[We]),S=X,M=J,C=ge,A=We),(dt.equals(T)===!1||Ft!==E)&&(n.blendColor(dt.r,dt.g,dt.b,Ft),T.copy(dt),E=Ft),m=k,x=!1}function Mt(k,ue){k.side===On?Ue(n.CULL_FACE):le(n.CULL_FACE);let X=k.side===Yt;ue&&(X=!X),Ve(X),k.blending===Hi&&k.transparent===!1?N(gi):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const J=k.stencilWrite;a.setTest(J),J&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Le(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(k){v!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),v=k)}function Ie(k){k!==hd?(le(n.CULL_FACE),k!==R&&(k===jl?n.cullFace(n.BACK):k===ud?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),R=k}function ce(k){k!==U&&(q&&n.lineWidth(k),U=k)}function Le(k,ue,X){k?(le(n.POLYGON_OFFSET_FILL),(D!==ue||G!==X)&&(n.polygonOffset(ue,X),D=ue,G=X)):Ue(n.POLYGON_OFFSET_FILL)}function he(k){k?le(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function P(k){k===void 0&&(k=n.TEXTURE0+V-1),re!==k&&(n.activeTexture(k),re=k)}function w(k,ue,X){X===void 0&&(re===null?X=n.TEXTURE0+V-1:X=re);let J=ie[X];J===void 0&&(J={type:void 0,texture:void 0},ie[X]=J),(J.type!==k||J.texture!==ue)&&(re!==X&&(n.activeTexture(X),re=X),n.bindTexture(k,ue||Me[k]),J.type=k,J.texture=ue)}function H(){const k=ie[re];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Be(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Oe(k){Ye.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Ye.copy(k))}function Ee(k){Y.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Y.copy(k))}function je(k,ue){let X=c.get(ue);X===void 0&&(X=new WeakMap,c.set(ue,X));let J=X.get(k);J===void 0&&(J=n.getUniformBlockIndex(ue,k.name),X.set(k,J))}function ze(k,ue){const J=c.get(ue).get(k);l.get(ue)!==J&&(n.uniformBlockBinding(ue,J,k.__bindingPointIndex),l.set(ue,J))}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},re=null,ie={},d={},u=new WeakMap,f=[],g=null,y=!1,m=null,p=null,S=null,M=null,_=null,C=null,A=null,T=new Pe(0,0,0),E=0,x=!1,v=null,R=null,U=null,D=null,G=null,Ye.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Ue,bindFramebuffer:De,drawBuffers:He,useProgram:st,setBlending:N,setMaterial:Mt,setFlipSided:Ve,setCullFace:Ie,setLineWidth:ce,setPolygonOffset:Le,setScissorTest:he,activeTexture:P,bindTexture:w,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:Q,texImage2D:Se,texImage3D:Be,updateUBOMapping:je,uniformBlockBinding:ze,texStorage2D:tt,texStorage3D:se,texSubImage2D:$,texSubImage3D:Re,compressedTexSubImage2D:pe,compressedTexSubImage3D:xe,scissor:Oe,viewport:Ee,reset:at}}function Yc(n,e,t,i){const s=fy(i);switch(t){case Qh:return n*e;case tu:return n*e;case nu:return n*e*2;case Sl:return n*e/s.components*s.byteLength;case xl:return n*e/s.components*s.byteLength;case iu:return n*e*2/s.components*s.byteLength;case bl:return n*e*2/s.components*s.byteLength;case eu:return n*e*3/s.components*s.byteLength;case Pn:return n*e*4/s.components*s.byteLength;case wl:return n*e*4/s.components*s.byteLength;case to:case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case io:case so:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Na:case za:return Math.max(n,16)*Math.max(e,8)/4;case ka:case Oa:return Math.max(n,8)*Math.max(e,8)/2;case Ga:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Za:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ja:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ro:case sl:case rl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case su:case ol:return Math.ceil(n/4)*Math.ceil(e/4)*8;case al:case ll:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fy(n){switch(n){case ei:case Kh:return{byteLength:1,components:1};case mr:case Jh:case Mr:return{byteLength:2,components:1};case vl:case Ml:return{byteLength:2,components:4};case Yi:case _l:case zn:return{byteLength:4,components:1};case jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function py(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return f?new OffscreenCanvas(P,w):co("canvas")}function y(P,w,H){let j=1;const Q=he(P);if((Q.width>H||Q.height>H)&&(j=H/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const $=Math.floor(j*Q.width),Re=Math.floor(j*Q.height);d===void 0&&(d=g($,Re));const pe=w?g($,Re):d;return pe.width=$,pe.height=Re,pe.getContext("2d").drawImage(P,0,0,$,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+Re+")."),pe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,w,H,j,Q=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=w;if(w===n.RED&&(H===n.FLOAT&&($=n.R32F),H===n.HALF_FLOAT&&($=n.R16F),H===n.UNSIGNED_BYTE&&($=n.R8)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.R8UI),H===n.UNSIGNED_SHORT&&($=n.R16UI),H===n.UNSIGNED_INT&&($=n.R32UI),H===n.BYTE&&($=n.R8I),H===n.SHORT&&($=n.R16I),H===n.INT&&($=n.R32I)),w===n.RG&&(H===n.FLOAT&&($=n.RG32F),H===n.HALF_FLOAT&&($=n.RG16F),H===n.UNSIGNED_BYTE&&($=n.RG8)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RG8UI),H===n.UNSIGNED_SHORT&&($=n.RG16UI),H===n.UNSIGNED_INT&&($=n.RG32UI),H===n.BYTE&&($=n.RG8I),H===n.SHORT&&($=n.RG16I),H===n.INT&&($=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGB8UI),H===n.UNSIGNED_SHORT&&($=n.RGB16UI),H===n.UNSIGNED_INT&&($=n.RGB32UI),H===n.BYTE&&($=n.RGB8I),H===n.SHORT&&($=n.RGB16I),H===n.INT&&($=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGBA8UI),H===n.UNSIGNED_SHORT&&($=n.RGBA16UI),H===n.UNSIGNED_INT&&($=n.RGBA32UI),H===n.BYTE&&($=n.RGBA8I),H===n.SHORT&&($=n.RGBA16I),H===n.INT&&($=n.RGBA32I)),w===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),w===n.RGBA){const Re=Q?vo:nt.getTransfer(j);H===n.FLOAT&&($=n.RGBA32F),H===n.HALF_FLOAT&&($=n.RGBA16F),H===n.UNSIGNED_BYTE&&($=Re===pt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(P,w){let H;return P?w===null||w===Yi||w===Ps?H=n.DEPTH24_STENCIL8:w===zn?H=n.DEPTH32F_STENCIL8:w===mr&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Yi||w===Ps?H=n.DEPTH_COMPONENT24:w===zn?H=n.DEPTH_COMPONENT32F:w===mr&&(H=n.DEPTH_COMPONENT16),H}function C(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==pn&&P.minFilter!==fn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function A(P){const w=P.target;w.removeEventListener("dispose",A),E(w),w.isVideoTexture&&h.delete(w)}function T(P){const w=P.target;w.removeEventListener("dispose",T),v(w)}function E(P){const w=i.get(P);if(w.__webglInit===void 0)return;const H=P.source,j=u.get(H);if(j){const Q=j[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&x(P),Object.keys(j).length===0&&u.delete(H)}i.remove(P)}function x(P){const w=i.get(P);n.deleteTexture(w.__webglTexture);const H=P.source,j=u.get(H);delete j[w.__cacheKey],o.memory.textures--}function v(P){const w=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let Q=0;Q<w.__webglFramebuffer[j].length;Q++)n.deleteFramebuffer(w.__webglFramebuffer[j][Q]);else n.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)n.deleteFramebuffer(w.__webglFramebuffer[j]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const H=P.textures;for(let j=0,Q=H.length;j<Q;j++){const $=i.get(H[j]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(H[j])}i.remove(P)}let R=0;function U(){R=0}function D(){const P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function G(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function V(P,w){const H=i.get(P);if(P.isVideoTexture&&ce(P),P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){const j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,P,w);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function q(P,w){const H=i.get(P);if(P.version>0&&H.__version!==P.version){Y(H,P,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function Z(P,w){const H=i.get(P);if(P.version>0&&H.__version!==P.version){Y(H,P,w);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function W(P,w){const H=i.get(P);if(P.version>0&&H.__version!==P.version){ee(H,P,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}const re={[pr]:n.REPEAT,[Kn]:n.CLAMP_TO_EDGE,[Ua]:n.MIRRORED_REPEAT},ie={[pn]:n.NEAREST,[Od]:n.NEAREST_MIPMAP_NEAREST,[wr]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[Po]:n.LINEAR_MIPMAP_NEAREST,[fi]:n.LINEAR_MIPMAP_LINEAR},me={[Vd]:n.NEVER,[Zd]:n.ALWAYS,[Wd]:n.LESS,[ou]:n.LEQUAL,[Xd]:n.EQUAL,[$d]:n.GEQUAL,[qd]:n.GREATER,[Yd]:n.NOTEQUAL};function Fe(P,w){if(w.type===zn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===fn||w.magFilter===Po||w.magFilter===wr||w.magFilter===fi||w.minFilter===fn||w.minFilter===Po||w.minFilter===wr||w.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,re[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,re[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,re[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ie[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ie[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,me[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pn||w.minFilter!==wr&&w.minFilter!==fi||w.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ye(P,w){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",A));const j=w.source;let Q=u.get(j);Q===void 0&&(Q={},u.set(j,Q));const $=G(w);if($!==P.__cacheKey){Q[$]===void 0&&(Q[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[$].usedTimes++;const Re=Q[P.__cacheKey];Re!==void 0&&(Q[P.__cacheKey].usedTimes--,Re.usedTimes===0&&x(w)),P.__cacheKey=$,P.__webglTexture=Q[$].texture}return H}function Y(P,w,H){let j=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=n.TEXTURE_3D);const Q=Ye(P,w),$=w.source;t.bindTexture(j,P.__webglTexture,n.TEXTURE0+H);const Re=i.get($);if($.version!==Re.__version||Q===!0){t.activeTexture(n.TEXTURE0+H);const pe=nt.getPrimaries(nt.workingColorSpace),xe=w.colorSpace===Zn?null:nt.getPrimaries(w.colorSpace),tt=w.colorSpace===Zn||pe===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let se=y(w.image,!1,s.maxTextureSize);se=Le(w,se);const Se=r.convert(w.format,w.colorSpace),Be=r.convert(w.type);let Oe=M(w.internalFormat,Se,Be,w.colorSpace,w.isVideoTexture);Fe(j,w);let Ee;const je=w.mipmaps,ze=w.isVideoTexture!==!0,at=Re.__version===void 0||Q===!0,k=$.dataReady,ue=C(w,se);if(w.isDepthTexture)Oe=_(w.format===Fs,w.type),at&&(ze?t.texStorage2D(n.TEXTURE_2D,1,Oe,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Oe,se.width,se.height,0,Se,Be,null));else if(w.isDataTexture)if(je.length>0){ze&&at&&t.texStorage2D(n.TEXTURE_2D,ue,Oe,je[0].width,je[0].height);for(let X=0,J=je.length;X<J;X++)Ee=je[X],ze?k&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Ee.width,Ee.height,Se,Be,Ee.data):t.texImage2D(n.TEXTURE_2D,X,Oe,Ee.width,Ee.height,0,Se,Be,Ee.data);w.generateMipmaps=!1}else ze?(at&&t.texStorage2D(n.TEXTURE_2D,ue,Oe,se.width,se.height),k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se.width,se.height,Se,Be,se.data)):t.texImage2D(n.TEXTURE_2D,0,Oe,se.width,se.height,0,Se,Be,se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ze&&at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Oe,je[0].width,je[0].height,se.depth);for(let X=0,J=je.length;X<J;X++)if(Ee=je[X],w.format!==Pn)if(Se!==null)if(ze){if(k)if(w.layerUpdates.size>0){const _e=Yc(Ee.width,Ee.height,w.format,w.type);for(const ge of w.layerUpdates){const We=Ee.data.subarray(ge*_e/Ee.data.BYTES_PER_ELEMENT,(ge+1)*_e/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,ge,Ee.width,Ee.height,1,Se,We)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Ee.width,Ee.height,se.depth,Se,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Oe,Ee.width,Ee.height,se.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?k&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Ee.width,Ee.height,se.depth,Se,Be,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,Oe,Ee.width,Ee.height,se.depth,0,Se,Be,Ee.data)}else{ze&&at&&t.texStorage2D(n.TEXTURE_2D,ue,Oe,je[0].width,je[0].height);for(let X=0,J=je.length;X<J;X++)Ee=je[X],w.format!==Pn?Se!==null?ze?k&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,Ee.width,Ee.height,Se,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,X,Oe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?k&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Ee.width,Ee.height,Se,Be,Ee.data):t.texImage2D(n.TEXTURE_2D,X,Oe,Ee.width,Ee.height,0,Se,Be,Ee.data)}else if(w.isDataArrayTexture)if(ze){if(at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Oe,se.width,se.height,se.depth),k)if(w.layerUpdates.size>0){const X=Yc(se.width,se.height,w.format,w.type);for(const J of w.layerUpdates){const _e=se.data.subarray(J*X/se.data.BYTES_PER_ELEMENT,(J+1)*X/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,se.width,se.height,1,Se,Be,_e)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Se,Be,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,se.width,se.height,se.depth,0,Se,Be,se.data);else if(w.isData3DTexture)ze?(at&&t.texStorage3D(n.TEXTURE_3D,ue,Oe,se.width,se.height,se.depth),k&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Se,Be,se.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,se.width,se.height,se.depth,0,Se,Be,se.data);else if(w.isFramebufferTexture){if(at)if(ze)t.texStorage2D(n.TEXTURE_2D,ue,Oe,se.width,se.height);else{let X=se.width,J=se.height;for(let _e=0;_e<ue;_e++)t.texImage2D(n.TEXTURE_2D,_e,Oe,X,J,0,Se,Be,null),X>>=1,J>>=1}}else if(je.length>0){if(ze&&at){const X=he(je[0]);t.texStorage2D(n.TEXTURE_2D,ue,Oe,X.width,X.height)}for(let X=0,J=je.length;X<J;X++)Ee=je[X],ze?k&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Se,Be,Ee):t.texImage2D(n.TEXTURE_2D,X,Oe,Se,Be,Ee);w.generateMipmaps=!1}else if(ze){if(at){const X=he(se);t.texStorage2D(n.TEXTURE_2D,ue,Oe,X.width,X.height)}k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Be,se)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Se,Be,se);m(w)&&p(j),Re.__version=$.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ee(P,w,H){if(w.image.length!==6)return;const j=Ye(P,w),Q=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+H);const $=i.get(Q);if(Q.version!==$.__version||j===!0){t.activeTexture(n.TEXTURE0+H);const Re=nt.getPrimaries(nt.workingColorSpace),pe=w.colorSpace===Zn?null:nt.getPrimaries(w.colorSpace),xe=w.colorSpace===Zn||Re===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const tt=w.isCompressedTexture||w.image[0].isCompressedTexture,se=w.image[0]&&w.image[0].isDataTexture,Se=[];for(let J=0;J<6;J++)!tt&&!se?Se[J]=y(w.image[J],!0,s.maxCubemapSize):Se[J]=se?w.image[J].image:w.image[J],Se[J]=Le(w,Se[J]);const Be=Se[0],Oe=r.convert(w.format,w.colorSpace),Ee=r.convert(w.type),je=M(w.internalFormat,Oe,Ee,w.colorSpace),ze=w.isVideoTexture!==!0,at=$.__version===void 0||j===!0,k=Q.dataReady;let ue=C(w,Be);Fe(n.TEXTURE_CUBE_MAP,w);let X;if(tt){ze&&at&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,je,Be.width,Be.height);for(let J=0;J<6;J++){X=Se[J].mipmaps;for(let _e=0;_e<X.length;_e++){const ge=X[_e];w.format!==Pn?Oe!==null?ze?k&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,0,0,ge.width,ge.height,Oe,ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,je,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,0,0,ge.width,ge.height,Oe,Ee,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,je,ge.width,ge.height,0,Oe,Ee,ge.data)}}}else{if(X=w.mipmaps,ze&&at){X.length>0&&ue++;const J=he(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,je,J.width,J.height)}for(let J=0;J<6;J++)if(se){ze?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Se[J].width,Se[J].height,Oe,Ee,Se[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,Se[J].width,Se[J].height,0,Oe,Ee,Se[J].data);for(let _e=0;_e<X.length;_e++){const We=X[_e].image[J].image;ze?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,0,0,We.width,We.height,Oe,Ee,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,je,We.width,We.height,0,Oe,Ee,We.data)}}else{ze?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Oe,Ee,Se[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,Oe,Ee,Se[J]);for(let _e=0;_e<X.length;_e++){const ge=X[_e];ze?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,0,0,Oe,Ee,ge.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,je,Oe,Ee,ge.image[J])}}}m(w)&&p(n.TEXTURE_CUBE_MAP),$.__version=Q.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Me(P,w,H,j,Q,$){const Re=r.convert(H.format,H.colorSpace),pe=r.convert(H.type),xe=M(H.internalFormat,Re,pe,H.colorSpace),tt=i.get(w),se=i.get(H);if(se.__renderTarget=w,!tt.__hasExternalTextures){const Se=Math.max(1,w.width>>$),Be=Math.max(1,w.height>>$);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,$,xe,Se,Be,w.depth,0,Re,pe,null):t.texImage2D(Q,$,xe,Se,Be,0,Re,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ie(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,Q,se.__webglTexture,0,Ve(w)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,Q,se.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(P,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){const j=w.depthTexture,Q=j&&j.isDepthTexture?j.type:null,$=_(w.stencilBuffer,Q),Re=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=Ve(w);Ie(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,$,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,$,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,$,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,P)}else{const j=w.textures;for(let Q=0;Q<j.length;Q++){const $=j[Q],Re=r.convert($.format,$.colorSpace),pe=r.convert($.type),xe=M($.internalFormat,Re,pe,$.colorSpace),tt=Ve(w);H&&Ie(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,xe,w.width,w.height):Ie(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,xe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xe,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const Q=j.__webglTexture,$=Ve(w);if(w.depthTexture.format===bs)Ie(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(w.depthTexture.format===Fs)Ie(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function De(P){const w=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){const Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=j}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ue(w.__webglFramebuffer,P)}else if(H){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=n.createRenderbuffer(),le(w.__webglDepthbuffer[j],P,!1);else{const Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),le(w.__webglDepthbuffer,P,!1);else{const j=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(P,w,H){const j=i.get(P);w!==void 0&&Me(j.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&De(P)}function st(P){const w=P.texture,H=i.get(P),j=i.get(w);P.addEventListener("dispose",T);const Q=P.textures,$=P.isWebGLCubeRenderTarget===!0,Re=Q.length>1;if(Re||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=w.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[pe]=[];for(let xe=0;xe<w.mipmaps.length;xe++)H.__webglFramebuffer[pe][xe]=n.createFramebuffer()}else H.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let pe=0;pe<w.mipmaps.length;pe++)H.__webglFramebuffer[pe]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Re)for(let pe=0,xe=Q.length;pe<xe;pe++){const tt=i.get(Q[pe]);tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Ie(P)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let pe=0;pe<Q.length;pe++){const xe=Q[pe];H.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[pe]);const tt=r.convert(xe.format,xe.colorSpace),se=r.convert(xe.type),Se=M(xe.internalFormat,tt,se,xe.colorSpace,P.isXRRenderTarget===!0),Be=Ve(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Se,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,H.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),le(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,w);for(let pe=0;pe<6;pe++)if(w.mipmaps&&w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)Me(H.__webglFramebuffer[pe][xe],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe);else Me(H.__webglFramebuffer[pe],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(w)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let pe=0,xe=Q.length;pe<xe;pe++){const tt=Q[pe],se=i.get(tt);t.bindTexture(n.TEXTURE_2D,se.__webglTexture),Fe(n.TEXTURE_2D,tt),Me(H.__webglFramebuffer,P,tt,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),m(tt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,j.__webglTexture),Fe(pe,w),w.mipmaps&&w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)Me(H.__webglFramebuffer[xe],P,w,n.COLOR_ATTACHMENT0,pe,xe);else Me(H.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,pe,0);m(w)&&p(pe),t.unbindTexture()}P.depthBuffer&&De(P)}function Ge(P){const w=P.textures;for(let H=0,j=w.length;H<j;H++){const Q=w[H];if(m(Q)){const $=S(P),Re=i.get(Q).__webglTexture;t.bindTexture($,Re),p($),t.unbindTexture()}}}const ot=[],N=[];function Mt(P){if(P.samples>0){if(Ie(P)===!1){const w=P.textures,H=P.width,j=P.height;let Q=n.COLOR_BUFFER_BIT;const $=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(P),pe=w.length>1;if(pe)for(let xe=0;xe<w.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let xe=0;xe<w.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[xe]);const tt=i.get(w[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,tt,0)}n.blitFramebuffer(0,0,H,j,0,0,H,j,Q,n.NEAREST),l===!0&&(ot.length=0,N.length=0,ot.push(n.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ot.push($),N.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let xe=0;xe<w.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,Re.__webglColorRenderbuffer[xe]);const tt=i.get(w[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,tt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Ve(P){return Math.min(s.maxSamples,P.samples)}function Ie(P){const w=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ce(P){const w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Le(P,w){const H=P.colorSpace,j=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Ls&&H!==Zn&&(nt.getTransfer(H)===pt?(j!==Pn||Q!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function he(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=q,this.setTexture3D=Z,this.setTextureCube=W,this.rebindTextures=He,this.setupRenderTarget=st,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Ie}function my(n,e){function t(i,s=Zn){let r;const o=nt.getTransfer(s);if(i===ei)return n.UNSIGNED_BYTE;if(i===vl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return n.BYTE;if(i===Jh)return n.SHORT;if(i===mr)return n.UNSIGNED_SHORT;if(i===_l)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===Mr)return n.HALF_FLOAT;if(i===Qh)return n.ALPHA;if(i===eu)return n.RGB;if(i===Pn)return n.RGBA;if(i===tu)return n.LUMINANCE;if(i===nu)return n.LUMINANCE_ALPHA;if(i===bs)return n.DEPTH_COMPONENT;if(i===Fs)return n.DEPTH_STENCIL;if(i===Sl)return n.RED;if(i===xl)return n.RED_INTEGER;if(i===iu)return n.RG;if(i===bl)return n.RG_INTEGER;if(i===wl)return n.RGBA_INTEGER;if(i===to||i===no||i===io||i===so)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ka||i===Na||i===Oa||i===za)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ga||i===Ha||i===Va)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ga||i===Ha)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Va)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wa||i===Xa||i===qa||i===Ya||i===$a||i===Za||i===Ka||i===Ja||i===ja||i===Qa||i===el||i===tl||i===nl||i===il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ya)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$a)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Za)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ka)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ja)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ja)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===el)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===il)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ro||i===sl||i===rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ro)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===su||i===ol||i===al||i===ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class gy extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Gt extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yy={type:"move"};class ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const _y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vy=`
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

}`;class My{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new $t,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Gn({vertexShader:_y,fragmentShader:vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sy extends Bs{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const y=new My,m=t.getContextAttributes();let p=null,S=null;const M=[],_=[],C=new ye;let A=null;const T=new dn;T.viewport=new wt;const E=new dn;E.viewport=new wt;const x=[T,E],v=new gy;let R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=M[Y];return ee===void 0&&(ee=new ia,M[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=M[Y];return ee===void 0&&(ee=new ia,M[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=M[Y];return ee===void 0&&(ee=new ia,M[Y]=ee),ee.getHandSpace()};function D(Y){const ee=_.indexOf(Y.inputSource);if(ee===-1)return;const Me=M[ee];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,c||o),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<M.length;Y++){const ee=_[Y];ee!==null&&(_[Y]=null,M[Y].disconnect(ee))}R=null,U=null,y.reset(),e.setRenderTarget(p),f=null,u=null,d=null,s=null,S=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",G),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){const ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new $i(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,Me=null,le=null;m.depth&&(le=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?Fs:bs,Me=m.stencil?Ps:Yi);const Ue={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(Ue),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new $i(u.textureWidth,u.textureHeight,{format:Pn,type:ei,depthTexture:new yu(u.textureWidth,u.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ye.setContext(s),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function V(Y){for(let ee=0;ee<Y.removed.length;ee++){const Me=Y.removed[ee],le=_.indexOf(Me);le>=0&&(_[le]=null,M[le].disconnect(Me))}for(let ee=0;ee<Y.added.length;ee++){const Me=Y.added[ee];let le=_.indexOf(Me);if(le===-1){for(let De=0;De<M.length;De++)if(De>=_.length){_.push(Me),le=De;break}else if(_[De]===null){_[De]=Me,le=De;break}if(le===-1)break}const Ue=M[le];Ue&&Ue.connect(Me)}}const q=new F,Z=new F;function W(Y,ee,Me){q.setFromMatrixPosition(ee.matrixWorld),Z.setFromMatrixPosition(Me.matrixWorld);const le=q.distanceTo(Z),Ue=ee.projectionMatrix.elements,De=Me.projectionMatrix.elements,He=Ue[14]/(Ue[10]-1),st=Ue[14]/(Ue[10]+1),Ge=(Ue[9]+1)/Ue[5],ot=(Ue[9]-1)/Ue[5],N=(Ue[8]-1)/Ue[0],Mt=(De[8]+1)/De[0],Ve=He*N,Ie=He*Mt,ce=le/(-N+Mt),Le=ce*-N;if(ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Le),Y.translateZ(ce),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ue[10]===-1)Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const he=He+ce,P=st+ce,w=Ve-Le,H=Ie+(le-Le),j=Ge*st/P*he,Q=ot*st/P*he;Y.projectionMatrix.makePerspective(w,H,j,Q,he,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function re(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ee=Y.near,Me=Y.far;y.texture!==null&&(y.depthNear>0&&(ee=y.depthNear),y.depthFar>0&&(Me=y.depthFar)),v.near=E.near=T.near=ee,v.far=E.far=T.far=Me,(R!==v.near||U!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,U=v.far),T.layers.mask=Y.layers.mask|2,E.layers.mask=Y.layers.mask|4,v.layers.mask=T.layers.mask|E.layers.mask;const le=Y.parent,Ue=v.cameras;re(v,le);for(let De=0;De<Ue.length;De++)re(Ue[De],le);Ue.length===2?W(v,T,E):v.projectionMatrix.copy(T.projectionMatrix),ie(Y,v,le)};function ie(Y,ee,Me){Me===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=gr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let me=null;function Fe(Y,ee){if(h=ee.getViewerPose(c||o),g=ee,h!==null){const Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let le=!1;Me.length!==v.cameras.length&&(v.cameras.length=0,le=!0);for(let De=0;De<Me.length;De++){const He=Me[De];let st=null;if(f!==null)st=f.getViewport(He);else{const ot=d.getViewSubImage(u,He);st=ot.viewport,De===0&&(e.setRenderTargetTextures(S,ot.colorTexture,u.ignoreDepthValues?void 0:ot.depthStencilTexture),e.setRenderTarget(S))}let Ge=x[De];Ge===void 0&&(Ge=new dn,Ge.layers.enable(De),Ge.viewport=new wt,x[De]=Ge),Ge.matrix.fromArray(He.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(He.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(st.x,st.y,st.width,st.height),De===0&&(v.matrix.copy(Ge.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),le===!0&&v.cameras.push(Ge)}const Ue=s.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){const De=d.getDepthInformation(Me[0]);De&&De.isValid&&De.texture&&y.init(e,De,s.renderState)}}for(let Me=0;Me<M.length;Me++){const le=_[Me],Ue=M[Me];le!==null&&Ue!==void 0&&Ue.update(le,ee,c||o)}me&&me(Y,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const Ye=new gu;Ye.setAnimationLoop(Fe),this.setAnimationLoop=function(Y){me=Y},this.dispose=function(){}}}const Pi=new mn,xy=new it;function by(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,fu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),M=S.envMap,_=S.envMapRotation;M&&(m.envMap.value=M,Pi.copy(_),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),m.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(Pi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wy(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const _=M.program;i.uniformBlockBinding(S,_)}function c(S,M){let _=s[S.id];_===void 0&&(g(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",m));const C=M.program;i.updateUBOMapping(S,C);const A=e.render.frame;r[S.id]!==A&&(u(S),r[S.id]=A)}function h(S){const M=d();S.__bindingPointIndex=M;const _=n.createBuffer(),C=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const M=s[S.id],_=S.uniforms,C=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,T=_.length;A<T;A++){const E=Array.isArray(_[A])?_[A]:[_[A]];for(let x=0,v=E.length;x<v;x++){const R=E[x];if(f(R,A,x,C)===!0){const U=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let G=0;for(let V=0;V<D.length;V++){const q=D[V],Z=y(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,U+G,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,G),G+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,M,_,C){const A=S.value,T=M+"_"+_;if(C[T]===void 0)return typeof A=="number"||typeof A=="boolean"?C[T]=A:C[T]=A.clone(),!0;{const E=C[T];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return C[T]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function g(S){const M=S.uniforms;let _=0;const C=16;for(let T=0,E=M.length;T<E;T++){const x=Array.isArray(M[T])?M[T]:[M[T]];for(let v=0,R=x.length;v<R;v++){const U=x[v],D=Array.isArray(U.value)?U.value:[U.value];for(let G=0,V=D.length;G<V;G++){const q=D[G],Z=y(q),W=_%C,re=W%Z.boundary,ie=W+re;_+=re,ie!==0&&C-ie<Z.storage&&(_+=C-ie),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=Z.storage}}}const A=_%C;return A>0&&(_+=C-A),S.__size=_,S.__cache={},this}function y(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){const M=S.target;M.removeEventListener("dispose",m);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Fl{constructor(e={}){const{canvas:t=ff(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),y=new Int32Array(4);let m=null,p=null;const S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=jt,this.toneMapping=yi,this.toneMappingExposure=1;const _=this;let C=!1,A=0,T=0,E=null,x=-1,v=null;const R=new wt,U=new wt;let D=null;const G=new Pe(0);let V=0,q=t.width,Z=t.height,W=1,re=null,ie=null;const me=new wt(0,0,q,Z),Fe=new wt(0,0,q,Z);let Ye=!1;const Y=new Cl;let ee=!1,Me=!1;const le=new it,Ue=new it,De=new F,He=new wt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function ot(){return E===null?W:1}let N=i;function Mt(b,I){return t.getContext(b,I)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yl}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ge,!1),N===null){const I="webgl2";if(N=Mt(I,b),N===null)throw Mt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ve,Ie,ce,Le,he,P,w,H,j,Q,$,Re,pe,xe,tt,se,Se,Be,Oe,Ee,je,ze,at,k;function ue(){Ve=new Pm(N),Ve.init(),ze=new my(N,Ve),Ie=new wm(N,Ve,e,ze),ce=new dy(N,Ve),Ie.reverseDepthBuffer&&u&&ce.buffers.depth.setReversed(!0),Le=new Dm(N),he=new Jg,P=new py(N,Ve,ce,he,Ie,ze,Le),w=new Em(_),H=new Rm(_),j=new zf(N),at=new xm(N,j),Q=new Fm(N,j,Le,at),$=new Bm(N,Q,j,Le),Oe=new Lm(N,Ie,P),se=new Tm(he),Re=new Kg(_,w,H,Ve,Ie,at,se),pe=new by(_,he),xe=new Qg,tt=new ry(Ve),Be=new Sm(_,w,H,ce,$,f,l),Se=new hy(_,$,Ie),k=new wy(N,Le,Ie,ce),Ee=new bm(N,Ve,Le),je=new Im(N,Ve,Le),Le.programs=Re.programs,_.capabilities=Ie,_.extensions=Ve,_.properties=he,_.renderLists=xe,_.shadowMap=Se,_.state=ce,_.info=Le}ue();const X=new Sy(_,N);this.xr=X,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const b=Ve.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ve.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(q,Z,!1))},this.getSize=function(b){return b.set(q,Z)},this.setSize=function(b,I,O=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,Z=I,t.width=Math.floor(b*W),t.height=Math.floor(I*W),O===!0&&(t.style.width=b+"px",t.style.height=I+"px"),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(q*W,Z*W).floor()},this.setDrawingBufferSize=function(b,I,O){q=b,Z=I,W=O,t.width=Math.floor(b*O),t.height=Math.floor(I*O),this.setViewport(0,0,b,I)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(me)},this.setViewport=function(b,I,O,z){b.isVector4?me.set(b.x,b.y,b.z,b.w):me.set(b,I,O,z),ce.viewport(R.copy(me).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(Fe)},this.setScissor=function(b,I,O,z){b.isVector4?Fe.set(b.x,b.y,b.z,b.w):Fe.set(b,I,O,z),ce.scissor(U.copy(Fe).multiplyScalar(W).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(b){ce.setScissorTest(Ye=b)},this.setOpaqueSort=function(b){re=b},this.setTransparentSort=function(b){ie=b},this.getClearColor=function(b){return b.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(b=!0,I=!0,O=!0){let z=0;if(b){let L=!1;if(E!==null){const te=E.texture.format;L=te===wl||te===bl||te===xl}if(L){const te=E.texture.type,ne=te===ei||te===Yi||te===mr||te===Ps||te===vl||te===Ml,oe=Be.getClearColor(),de=Be.getClearAlpha(),Te=oe.r,Ae=oe.g,ae=oe.b;ne?(g[0]=Te,g[1]=Ae,g[2]=ae,g[3]=de,N.clearBufferuiv(N.COLOR,0,g)):(y[0]=Te,y[1]=Ae,y[2]=ae,y[3]=de,N.clearBufferiv(N.COLOR,0,y))}else z|=N.COLOR_BUFFER_BIT}I&&(z|=N.DEPTH_BUFFER_BIT),O&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),xe.dispose(),tt.dispose(),he.dispose(),w.dispose(),H.dispose(),$.dispose(),at.dispose(),k.dispose(),Re.dispose(),X.dispose(),X.removeEventListener("sessionstart",Os),X.removeEventListener("sessionend",Sr),bn.stop()};function J(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const b=Le.autoReset,I=Se.enabled,O=Se.autoUpdate,z=Se.needsUpdate,L=Se.type;ue(),Le.autoReset=b,Se.enabled=I,Se.autoUpdate=O,Se.needsUpdate=z,Se.type=L}function ge(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function We(b){const I=b.target;I.removeEventListener("dispose",We),dt(I)}function dt(b){Ft(b),he.remove(b)}function Ft(b){const I=he.get(b).programs;I!==void 0&&(I.forEach(function(O){Re.releaseProgram(O)}),b.isShaderMaterial&&Re.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,O,z,L,te){I===null&&(I=st);const ne=L.isMesh&&L.matrixWorld.determinant()<0,oe=To(b,I,O,z,L);ce.setMaterial(z,ne);let de=O.index,Te=1;if(z.wireframe===!0){if(de=Q.getWireframeAttribute(O),de===void 0)return;Te=2}const Ae=O.drawRange,ae=O.attributes.position;let ke=Ae.start*Te,Xe=(Ae.start+Ae.count)*Te;te!==null&&(ke=Math.max(ke,te.start*Te),Xe=Math.min(Xe,(te.start+te.count)*Te)),de!==null?(ke=Math.max(ke,0),Xe=Math.min(Xe,de.count)):ae!=null&&(ke=Math.max(ke,0),Xe=Math.min(Xe,ae.count));const lt=Xe-ke;if(lt<0||lt===1/0)return;at.setup(L,z,oe,O,de);let gt,Qe=Ee;if(de!==null&&(gt=j.get(de),Qe=je,Qe.setIndex(gt)),L.isMesh)z.wireframe===!0?(ce.setLineWidth(z.wireframeLinewidth*ot()),Qe.setMode(N.LINES)):Qe.setMode(N.TRIANGLES);else if(L.isLine){let Ce=z.linewidth;Ce===void 0&&(Ce=1),ce.setLineWidth(Ce*ot()),L.isLineSegments?Qe.setMode(N.LINES):L.isLineLoop?Qe.setMode(N.LINE_LOOP):Qe.setMode(N.LINE_STRIP)}else L.isPoints?Qe.setMode(N.POINTS):L.isSprite&&Qe.setMode(N.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Qe.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))Qe.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{const Ce=L._multiDrawStarts,xt=L._multiDrawCounts,et=L._multiDrawCount,ln=de?j.get(de).bytesPerElement:1,ii=he.get(z).currentProgram.getUniforms();for(let Vt=0;Vt<et;Vt++)ii.setValue(N,"_gl_DrawID",Vt),Qe.render(Ce[Vt]/ln,xt[Vt])}else if(L.isInstancedMesh)Qe.renderInstances(ke,lt,L.count);else if(O.isInstancedBufferGeometry){const Ce=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,xt=Math.min(O.instanceCount,Ce);Qe.renderInstances(ke,lt,xt)}else Qe.render(ke,lt)};function rt(b,I,O){b.transparent===!0&&b.side===On&&b.forceSinglePass===!1?(b.side=Yt,b.needsUpdate=!0,Fn(b,I,O),b.side=vi,b.needsUpdate=!0,Fn(b,I,O),b.side=On):Fn(b,I,O)}this.compile=function(b,I,O=null){O===null&&(O=b),p=tt.get(O),p.init(I),M.push(p),O.traverseVisible(function(L){L.isLight&&L.layers.test(I.layers)&&(p.pushLight(L),L.castShadow&&p.pushShadow(L))}),b!==O&&b.traverseVisible(function(L){L.isLight&&L.layers.test(I.layers)&&(p.pushLight(L),L.castShadow&&p.pushShadow(L))}),p.setupLights();const z=new Set;return b.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;const te=L.material;if(te)if(Array.isArray(te))for(let ne=0;ne<te.length;ne++){const oe=te[ne];rt(oe,O,L),z.add(oe)}else rt(te,O,L),z.add(te)}),M.pop(),p=null,z},this.compileAsync=function(b,I,O=null){const z=this.compile(b,I,O);return new Promise(L=>{function te(){if(z.forEach(function(ne){he.get(ne).currentProgram.isReady()&&z.delete(ne)}),z.size===0){L(b);return}setTimeout(te,10)}Ve.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Zt=null;function xn(b){Zt&&Zt(b)}function Os(){bn.stop()}function Sr(){bn.start()}const bn=new gu;bn.setAnimationLoop(xn),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(b){Zt=b,X.setAnimationLoop(b),b===null?bn.stop():bn.start()},X.addEventListener("sessionstart",Os),X.addEventListener("sessionend",Sr),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(I),I=X.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,I,E),p=tt.get(b,M.length),p.init(I),M.push(p),Ue.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Y.setFromProjectionMatrix(Ue),Me=this.localClippingEnabled,ee=se.init(this.clippingPlanes,Me),m=xe.get(b,S.length),m.init(),S.push(m),X.enabled===!0&&X.isPresenting===!0){const te=_.xr.getDepthSensingMesh();te!==null&&zs(te,I,-1/0,_.sortObjects)}zs(b,I,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(re,ie),Ge=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ge&&Be.addToRenderList(m,b),this.info.render.frame++,ee===!0&&se.beginShadows();const O=p.state.shadowsArray;Se.render(O,b,I),ee===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,L=m.transmissive;if(p.setupLights(),I.isArrayCamera){const te=I.cameras;if(L.length>0)for(let ne=0,oe=te.length;ne<oe;ne++){const de=te[ne];ti(z,L,b,de)}Ge&&Be.render(b);for(let ne=0,oe=te.length;ne<oe;ne++){const de=te[ne];Gs(m,b,de,de.viewport)}}else L.length>0&&ti(z,L,b,I),Ge&&Be.render(b),Gs(m,b,I);E!==null&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),b.isScene===!0&&b.onAfterRender(_,b,I),at.resetDefaultState(),x=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],ee===!0&&se.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function zs(b,I,O,z){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)O=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){z&&He.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ue);const ne=$.update(b),oe=b.material;oe.visible&&m.push(b,ne,oe,O,He.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){const ne=$.update(b),oe=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),He.copy(b.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),He.copy(ne.boundingSphere.center)),He.applyMatrix4(b.matrixWorld).applyMatrix4(Ue)),Array.isArray(oe)){const de=ne.groups;for(let Te=0,Ae=de.length;Te<Ae;Te++){const ae=de[Te],ke=oe[ae.materialIndex];ke&&ke.visible&&m.push(b,ne,ke,O,He.z,ae)}}else oe.visible&&m.push(b,ne,oe,O,He.z,null)}}const te=b.children;for(let ne=0,oe=te.length;ne<oe;ne++)zs(te[ne],I,O,z)}function Gs(b,I,O,z){const L=b.opaque,te=b.transmissive,ne=b.transparent;p.setupLightsView(O),ee===!0&&se.setGlobalState(_.clippingPlanes,O),z&&ce.viewport(R.copy(z)),L.length>0&&en(L,I,O),te.length>0&&en(te,I,O),ne.length>0&&en(ne,I,O),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function ti(b,I,O,z){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new $i(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Mr:ei,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const te=p.state.transmissionRenderTarget[z.id],ne=z.viewport||R;te.setSize(ne.z,ne.w);const oe=_.getRenderTarget();_.setRenderTarget(te),_.getClearColor(G),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Ge&&Be.render(O);const de=_.toneMapping;_.toneMapping=yi;const Te=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),ee===!0&&se.setGlobalState(_.clippingPlanes,z),en(b,O,z),P.updateMultisampleRenderTarget(te),P.updateRenderTargetMipmap(te),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let ae=0,ke=I.length;ae<ke;ae++){const Xe=I[ae],lt=Xe.object,gt=Xe.geometry,Qe=Xe.material,Ce=Xe.group;if(Qe.side===On&&lt.layers.test(z.layers)){const xt=Qe.side;Qe.side=Yt,Qe.needsUpdate=!0,It(lt,O,z,gt,Qe,Ce),Qe.side=xt,Qe.needsUpdate=!0,Ae=!0}}Ae===!0&&(P.updateMultisampleRenderTarget(te),P.updateRenderTargetMipmap(te))}_.setRenderTarget(oe),_.setClearColor(G,V),Te!==void 0&&(z.viewport=Te),_.toneMapping=de}function en(b,I,O){const z=I.isScene===!0?I.overrideMaterial:null;for(let L=0,te=b.length;L<te;L++){const ne=b[L],oe=ne.object,de=ne.geometry,Te=z===null?ne.material:z,Ae=ne.group;oe.layers.test(O.layers)&&It(oe,I,O,de,Te,Ae)}}function It(b,I,O,z,L,te){b.onBeforeRender(_,I,O,z,L,te),b.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),L.onBeforeRender(_,I,O,z,b,te),L.transparent===!0&&L.side===On&&L.forceSinglePass===!1?(L.side=Yt,L.needsUpdate=!0,_.renderBufferDirect(O,I,z,L,b,te),L.side=vi,L.needsUpdate=!0,_.renderBufferDirect(O,I,z,L,b,te),L.side=On):_.renderBufferDirect(O,I,z,L,b,te),b.onAfterRender(_,I,O,z,L,te)}function Fn(b,I,O){I.isScene!==!0&&(I=st);const z=he.get(b),L=p.state.lights,te=p.state.shadowsArray,ne=L.state.version,oe=Re.getParameters(b,L.state,te,I,O),de=Re.getProgramCacheKey(oe);let Te=z.programs;z.environment=b.isMeshStandardMaterial?I.environment:null,z.fog=I.fog,z.envMap=(b.isMeshStandardMaterial?H:w).get(b.envMap||z.environment),z.envMapRotation=z.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,Te===void 0&&(b.addEventListener("dispose",We),Te=new Map,z.programs=Te);let Ae=Te.get(de);if(Ae!==void 0){if(z.currentProgram===Ae&&z.lightsStateVersion===ne)return Hs(b,oe),Ae}else oe.uniforms=Re.getUniforms(b),b.onBeforeCompile(oe,_),Ae=Re.acquireProgram(oe,de),Te.set(de,Ae),z.uniforms=oe.uniforms;const ae=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ae.clippingPlanes=se.uniform),Hs(b,oe),z.needsLights=we(b),z.lightsStateVersion=ne,z.needsLights&&(ae.ambientLightColor.value=L.state.ambient,ae.lightProbe.value=L.state.probe,ae.directionalLights.value=L.state.directional,ae.directionalLightShadows.value=L.state.directionalShadow,ae.spotLights.value=L.state.spot,ae.spotLightShadows.value=L.state.spotShadow,ae.rectAreaLights.value=L.state.rectArea,ae.ltc_1.value=L.state.rectAreaLTC1,ae.ltc_2.value=L.state.rectAreaLTC2,ae.pointLights.value=L.state.point,ae.pointLightShadows.value=L.state.pointShadow,ae.hemisphereLights.value=L.state.hemi,ae.directionalShadowMap.value=L.state.directionalShadowMap,ae.directionalShadowMatrix.value=L.state.directionalShadowMatrix,ae.spotShadowMap.value=L.state.spotShadowMap,ae.spotLightMatrix.value=L.state.spotLightMatrix,ae.spotLightMap.value=L.state.spotLightMap,ae.pointShadowMap.value=L.state.pointShadowMap,ae.pointShadowMatrix.value=L.state.pointShadowMatrix),z.currentProgram=Ae,z.uniformsList=null,Ae}function ni(b){if(b.uniformsList===null){const I=b.currentProgram.getUniforms();b.uniformsList=oo.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function Hs(b,I){const O=he.get(b);O.outputColorSpace=I.outputColorSpace,O.batching=I.batching,O.batchingColor=I.batchingColor,O.instancing=I.instancing,O.instancingColor=I.instancingColor,O.instancingMorph=I.instancingMorph,O.skinning=I.skinning,O.morphTargets=I.morphTargets,O.morphNormals=I.morphNormals,O.morphColors=I.morphColors,O.morphTargetsCount=I.morphTargetsCount,O.numClippingPlanes=I.numClippingPlanes,O.numIntersection=I.numClipIntersection,O.vertexAlphas=I.vertexAlphas,O.vertexTangents=I.vertexTangents,O.toneMapping=I.toneMapping}function To(b,I,O,z,L){I.isScene!==!0&&(I=st),P.resetTextureUnits();const te=I.fog,ne=z.isMeshStandardMaterial?I.environment:null,oe=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ls,de=(z.isMeshStandardMaterial?H:w).get(z.envMap||ne),Te=z.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ae=!!O.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ae=!!O.morphAttributes.position,ke=!!O.morphAttributes.normal,Xe=!!O.morphAttributes.color;let lt=yi;z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(lt=_.toneMapping);const gt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Qe=gt!==void 0?gt.length:0,Ce=he.get(z),xt=p.state.lights;if(ee===!0&&(Me===!0||b!==v)){const tn=b===v&&z.id===x;se.setState(z,b,tn)}let et=!1;z.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==xt.state.version||Ce.outputColorSpace!==oe||L.isBatchedMesh&&Ce.batching===!1||!L.isBatchedMesh&&Ce.batching===!0||L.isBatchedMesh&&Ce.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&Ce.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&Ce.instancing===!1||!L.isInstancedMesh&&Ce.instancing===!0||L.isSkinnedMesh&&Ce.skinning===!1||!L.isSkinnedMesh&&Ce.skinning===!0||L.isInstancedMesh&&Ce.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Ce.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Ce.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Ce.instancingMorph===!1&&L.morphTexture!==null||Ce.envMap!==de||z.fog===!0&&Ce.fog!==te||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==se.numPlanes||Ce.numIntersection!==se.numIntersection)||Ce.vertexAlphas!==Te||Ce.vertexTangents!==Ae||Ce.morphTargets!==ae||Ce.morphNormals!==ke||Ce.morphColors!==Xe||Ce.toneMapping!==lt||Ce.morphTargetsCount!==Qe)&&(et=!0):(et=!0,Ce.__version=z.version);let ln=Ce.currentProgram;et===!0&&(ln=Fn(z,I,L));let ii=!1,Vt=!1,wi=!1;const yt=ln.getUniforms(),Nt=Ce.uniforms;if(ce.useProgram(ln.program)&&(ii=!0,Vt=!0,wi=!0),z.id!==x&&(x=z.id,Vt=!0),ii||v!==b){ce.buffers.depth.getReversed()?(le.copy(b.projectionMatrix),mf(le),gf(le),yt.setValue(N,"projectionMatrix",le)):yt.setValue(N,"projectionMatrix",b.projectionMatrix),yt.setValue(N,"viewMatrix",b.matrixWorldInverse);const Dn=yt.map.cameraPosition;Dn!==void 0&&Dn.setValue(N,De.setFromMatrixPosition(b.matrixWorld)),Ie.logarithmicDepthBuffer&&yt.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&yt.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,Vt=!0,wi=!0)}if(L.isSkinnedMesh){yt.setOptional(N,L,"bindMatrix"),yt.setOptional(N,L,"bindMatrixInverse");const tn=L.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),yt.setValue(N,"boneTexture",tn.boneTexture,P))}L.isBatchedMesh&&(yt.setOptional(N,L,"batchingTexture"),yt.setValue(N,"batchingTexture",L._matricesTexture,P),yt.setOptional(N,L,"batchingIdTexture"),yt.setValue(N,"batchingIdTexture",L._indirectTexture,P),yt.setOptional(N,L,"batchingColorTexture"),L._colorsTexture!==null&&yt.setValue(N,"batchingColorTexture",L._colorsTexture,P));const In=O.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&Oe.update(L,O,ln),(Vt||Ce.receiveShadow!==L.receiveShadow)&&(Ce.receiveShadow=L.receiveShadow,yt.setValue(N,"receiveShadow",L.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Nt.envMap.value=de,Nt.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&I.environment!==null&&(Nt.envMapIntensity.value=I.environmentIntensity),Vt&&(yt.setValue(N,"toneMappingExposure",_.toneMappingExposure),Ce.needsLights&&St(Nt,wi),te&&z.fog===!0&&pe.refreshFogUniforms(Nt,te),pe.refreshMaterialUniforms(Nt,z,W,Z,p.state.transmissionRenderTarget[b.id]),oo.upload(N,ni(Ce),Nt,P)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(oo.upload(N,ni(Ce),Nt,P),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&yt.setValue(N,"center",L.center),yt.setValue(N,"modelViewMatrix",L.modelViewMatrix),yt.setValue(N,"normalMatrix",L.normalMatrix),yt.setValue(N,"modelMatrix",L.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const tn=z.uniformsGroups;for(let Dn=0,wn=tn.length;Dn<wn;Dn++){const xr=tn[Dn];k.update(xr,ln),k.bind(xr,ln)}}return ln}function St(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function we(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(b,I,O){he.get(b.texture).__webglTexture=I,he.get(b.depthTexture).__webglTexture=O;const z=he.get(b);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=O===void 0,z.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,I){const O=he.get(b);O.__webglFramebuffer=I,O.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,O=0){E=b,A=I,T=O;let z=!0,L=null,te=!1,ne=!1;if(b){const de=he.get(b);if(de.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(N.FRAMEBUFFER,null),z=!1;else if(de.__webglFramebuffer===void 0)P.setupRenderTarget(b);else if(de.__hasExternalTextures)P.rebindTextures(b,he.get(b.texture).__webglTexture,he.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ae=b.depthTexture;if(de.__boundDepthTexture!==ae){if(ae!==null&&he.has(ae)&&(b.width!==ae.image.width||b.height!==ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(b)}}const Te=b.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ne=!0);const Ae=he.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ae[I])?L=Ae[I][O]:L=Ae[I],te=!0):b.samples>0&&P.useMultisampledRTT(b)===!1?L=he.get(b).__webglMultisampledFramebuffer:Array.isArray(Ae)?L=Ae[O]:L=Ae,R.copy(b.viewport),U.copy(b.scissor),D=b.scissorTest}else R.copy(me).multiplyScalar(W).floor(),U.copy(Fe).multiplyScalar(W).floor(),D=Ye;if(ce.bindFramebuffer(N.FRAMEBUFFER,L)&&z&&ce.drawBuffers(b,L),ce.viewport(R),ce.scissor(U),ce.setScissorTest(D),te){const de=he.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,de.__webglTexture,O)}else if(ne){const de=he.get(b.texture),Te=I||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,de.__webglTexture,O||0,Te)}x=-1},this.readRenderTargetPixels=function(b,I,O,z,L,te,ne){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=he.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ne!==void 0&&(oe=oe[ne]),oe){ce.bindFramebuffer(N.FRAMEBUFFER,oe);try{const de=b.texture,Te=de.format,Ae=de.type;if(!Ie.textureFormatReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-z&&O>=0&&O<=b.height-L&&N.readPixels(I,O,z,L,ze.convert(Te),ze.convert(Ae),te)}finally{const de=E!==null?he.get(E).__webglFramebuffer:null;ce.bindFramebuffer(N.FRAMEBUFFER,de)}}},this.readRenderTargetPixelsAsync=async function(b,I,O,z,L,te,ne){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=he.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ne!==void 0&&(oe=oe[ne]),oe){const de=b.texture,Te=de.format,Ae=de.type;if(!Ie.textureFormatReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=b.width-z&&O>=0&&O<=b.height-L){ce.bindFramebuffer(N.FRAMEBUFFER,oe);const ae=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ae),N.bufferData(N.PIXEL_PACK_BUFFER,te.byteLength,N.STREAM_READ),N.readPixels(I,O,z,L,ze.convert(Te),ze.convert(Ae),0);const ke=E!==null?he.get(E).__webglFramebuffer:null;ce.bindFramebuffer(N.FRAMEBUFFER,ke);const Xe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await pf(N,Xe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ae),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,te),N.deleteBuffer(ae),N.deleteSync(Xe),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,I=null,O=0){b.isTexture!==!0&&(or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,b=arguments[1]);const z=Math.pow(2,-O),L=Math.floor(b.image.width*z),te=Math.floor(b.image.height*z),ne=I!==null?I.x:0,oe=I!==null?I.y:0;P.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,O,0,0,ne,oe,L,te),ce.unbindTexture()},this.copyTextureToTexture=function(b,I,O=null,z=null,L=0){b.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,b=arguments[1],I=arguments[2],L=arguments[3]||0,O=null);let te,ne,oe,de,Te,Ae,ae,ke,Xe;const lt=b.isCompressedTexture?b.mipmaps[L]:b.image;O!==null?(te=O.max.x-O.min.x,ne=O.max.y-O.min.y,oe=O.isBox3?O.max.z-O.min.z:1,de=O.min.x,Te=O.min.y,Ae=O.isBox3?O.min.z:0):(te=lt.width,ne=lt.height,oe=lt.depth||1,de=0,Te=0,Ae=0),z!==null?(ae=z.x,ke=z.y,Xe=z.z):(ae=0,ke=0,Xe=0);const gt=ze.convert(I.format),Qe=ze.convert(I.type);let Ce;I.isData3DTexture?(P.setTexture3D(I,0),Ce=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(P.setTexture2DArray(I,0),Ce=N.TEXTURE_2D_ARRAY):(P.setTexture2D(I,0),Ce=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);const xt=N.getParameter(N.UNPACK_ROW_LENGTH),et=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ln=N.getParameter(N.UNPACK_SKIP_PIXELS),ii=N.getParameter(N.UNPACK_SKIP_ROWS),Vt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,lt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,lt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,de),N.pixelStorei(N.UNPACK_SKIP_ROWS,Te),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ae);const wi=b.isDataArrayTexture||b.isData3DTexture,yt=I.isDataArrayTexture||I.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const Nt=he.get(b),In=he.get(I),tn=he.get(Nt.__renderTarget),Dn=he.get(In.__renderTarget);ce.bindFramebuffer(N.READ_FRAMEBUFFER,tn.__webglFramebuffer),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let wn=0;wn<oe;wn++)wi&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.get(b).__webglTexture,L,Ae+wn),b.isDepthTexture?(yt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.get(I).__webglTexture,L,Xe+wn),N.blitFramebuffer(de,Te,te,ne,ae,ke,te,ne,N.DEPTH_BUFFER_BIT,N.NEAREST)):yt?N.copyTexSubImage3D(Ce,L,ae,ke,Xe+wn,de,Te,te,ne):N.copyTexSubImage2D(Ce,L,ae,ke,Xe+wn,de,Te,te,ne);ce.bindFramebuffer(N.READ_FRAMEBUFFER,null),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else yt?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Ce,L,ae,ke,Xe,te,ne,oe,gt,Qe,lt.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Ce,L,ae,ke,Xe,te,ne,oe,gt,lt.data):N.texSubImage3D(Ce,L,ae,ke,Xe,te,ne,oe,gt,Qe,lt):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,L,ae,ke,te,ne,gt,Qe,lt.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,L,ae,ke,lt.width,lt.height,gt,lt.data):N.texSubImage2D(N.TEXTURE_2D,L,ae,ke,te,ne,gt,Qe,lt);N.pixelStorei(N.UNPACK_ROW_LENGTH,xt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,et),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ln),N.pixelStorei(N.UNPACK_SKIP_ROWS,ii),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Vt),L===0&&I.generateMipmaps&&N.generateMipmap(Ce),ce.unbindTexture()},this.copyTextureToTexture3D=function(b,I,O=null,z=null,L=0){return b.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,z=arguments[1]||null,b=arguments[2],I=arguments[3],L=arguments[4]||0),or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,I,O,z,L)},this.initRenderTarget=function(b){he.get(b).__webglFramebuffer===void 0&&P.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?P.setTextureCube(b,0):b.isData3DTexture?P.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?P.setTexture2DArray(b,0):P.setTexture2D(b,0),ce.unbindTexture()},this.resetState=function(){A=0,T=0,E=null,ce.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}class So extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ty{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cl,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Kt=new F;class ho{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Cn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Cn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ho(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class xu extends xi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let us;const Ys=new F,ds=new F,fs=new F,ps=new ye,$s=new ye,bu=new it,Xr=new F,Zs=new F,qr=new F,$c=new ye,sa=new ye,Zc=new ye;class wu extends Bt{constructor(e=new xu){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new Ht;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ty(t,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new ho(i,3,0,!1)),us.setAttribute("uv",new ho(i,2,3,!1))}this.geometry=us,this.material=e,this.center=new ye(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),bu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-fs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Yr(Xr.set(-.5,-.5,0),fs,o,ds,s,r),Yr(Zs.set(.5,-.5,0),fs,o,ds,s,r),Yr(qr.set(.5,.5,0),fs,o,ds,s,r),$c.set(0,0),sa.set(1,0),Zc.set(1,1);let a=e.ray.intersectTriangle(Xr,Zs,qr,!1,Ys);if(a===null&&(Yr(Zs.set(-.5,.5,0),fs,o,ds,s,r),sa.set(0,1),a=e.ray.intersectTriangle(Xr,qr,Zs,!1,Ys),a===null))return;const l=e.ray.origin.distanceTo(Ys);l<e.near||l>e.far||t.push({distance:l,point:Ys.clone(),uv:Mn.getInterpolation(Ys,Xr,Zs,qr,$c,sa,Zc,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Yr(n,e,t,i,s,r){ps.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?($s.x=r*ps.x-s*ps.y,$s.y=s*ps.x+r*ps.y):$s.copy(ps),n.copy(e),n.x+=$s.x,n.y+=$s.y,n.applyMatrix4(bu)}class Ey extends $t{constructor(e=null,t=1,i=1,s,r,o,a,l,c=pn,h=pn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kc extends on{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ms=new it,Jc=new it,$r=[],jc=new Zi,Ay=new it,Ks=new Ze,Js=new Us;class Tu extends Ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ay)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ms),jc.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(jc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ms),Js.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(i),e.ray.intersectsSphere(Js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),Jc.multiplyMatrices(i,ms),Ks.matrixWorld=Jc,Ks.raycast(e,$r);for(let o=0,a=$r.length;o<a;o++){const l=$r[o];l.instanceId=r,l.object=this,t.push(l)}$r.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ey(new Float32Array(s*this.count),s,this.count,Sl,zn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Cy extends xi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const uo=new F,fo=new F,Qc=new it,js=new El,Zr=new Us,ra=new F,eh=new F;class Ry extends Bt{constructor(e=new Ht,t=new Cy){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)uo.fromBufferAttribute(t,s-1),fo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=uo.distanceTo(fo);e.setAttribute("lineDistance",new _t(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=r,e.ray.intersectsSphere(Zr)===!1)return;Qc.copy(s).invert(),js.copy(e.ray).applyMatrix4(Qc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){const p=h.getX(y),S=h.getX(y+1),M=Kr(this,e,js,l,p,S);M&&t.push(M)}if(this.isLineLoop){const y=h.getX(g-1),m=h.getX(f),p=Kr(this,e,js,l,y,m);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){const p=Kr(this,e,js,l,y,y+1);p&&t.push(p)}if(this.isLineLoop){const y=Kr(this,e,js,l,g-1,f);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Kr(n,e,t,i,s,r){const o=n.geometry.attributes.position;if(uo.fromBufferAttribute(o,s),fo.fromBufferAttribute(o,r),t.distanceSqToSegment(uo,fo,ra,eh)>i)return;ra.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ra);if(!(l<e.near||l>e.far))return{distance:l,point:eh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}class Eu extends $t{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ye:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new F,s=[],r=[],o=[],a=new F,l=new it;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Il extends Hn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Py extends Il{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Dl(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return n+e*r+t*o+i*a}}}const Jr=new F,oa=new Dl,aa=new Dl,la=new Dl;class Fy extends Hn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Jr.subVectors(s[0],s[1]).add(s[0]),c=Jr);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Jr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),oa.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,m),aa.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,m),la.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(oa.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),aa.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),la.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(oa.calc(l),aa.calc(l),la.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function th(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Iy(n,e){const t=1-n;return t*t*e}function Dy(n,e){return 2*(1-n)*n*e}function Ly(n,e){return n*n*e}function hr(n,e,t,i){return Iy(n,e)+Dy(n,t)+Ly(n,i)}function By(n,e){const t=1-n;return t*t*t*e}function Uy(n,e){const t=1-n;return 3*t*t*n*e}function ky(n,e){return 3*(1-n)*n*n*e}function Ny(n,e){return n*n*n*e}function ur(n,e,t,i,s){return By(n,e)+Uy(n,t)+ky(n,i)+Ny(n,s)}class Au extends Hn{constructor(e=new ye,t=new ye,i=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ye){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ur(e,s.x,r.x,o.x,a.x),ur(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Oy extends Hn{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ur(e,s.x,r.x,o.x,a.x),ur(e,s.y,r.y,o.y,a.y),ur(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cu extends Hn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zy extends Hn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ru extends Hn{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(hr(e,s.x,r.x,o.x),hr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ll extends Hn{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(hr(e,s.x,r.x,o.x),hr(e,s.y,r.y,o.y),hr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pu extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(th(a,l.x,c.x,h.x,d.x),th(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ye().fromArray(s))}return this}}var dl=Object.freeze({__proto__:null,ArcCurve:Py,CatmullRomCurve3:Fy,CubicBezierCurve:Au,CubicBezierCurve3:Oy,EllipseCurve:Il,LineCurve:Cu,LineCurve3:zy,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:Ll,SplineCurve:Pu});class Gy extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new dl[s.type]().fromJSON(s))}return this}}class Hy extends Gy{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Cu(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Ru(this.currentPoint.clone(),new ye(e,t),new ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const a=new Au(this.currentPoint.clone(),new ye(e,t),new ye(i,s),new ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Pu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){const c=new Il(e,t,i,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Bl extends Ht{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Dt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,d=new F,u=new ye,f=new F,g=new F,y=new F;let m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let S=0;S<=t;S++){const M=i+S*h*s,_=Math.sin(M),C=Math.cos(M);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*_,d.y=e[A].y,d.z=e[A].x*C,o.push(d.x,d.y,d.z),u.x=S/t,u.y=A/(e.length-1),a.push(u.x,u.y);const T=l[3*A+0]*_,E=l[3*A+1],x=l[3*A+0]*C;c.push(T,E,x)}}for(let S=0;S<t;S++)for(let M=0;M<e.length-1;M++){const _=M+S*e.length,C=_,A=_+e.length,T=_+e.length+1,E=_+1;r.push(C,A,E),r.push(T,E,A)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bl(e.points,e.segments,e.phiStart,e.phiLength)}}class an extends Bl{constructor(e=1,t=1,i=4,s=8){const r=new Hy;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new an(e.radius,e.length,e.capSegments,e.radialSegments)}}class Je extends Ht{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const y=[],m=i/2;let p=0;S(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2));function S(){const _=new F,C=new F;let A=0;const T=(t-e)/i;for(let E=0;E<=r;E++){const x=[],v=E/r,R=v*(t-e)+e;for(let U=0;U<=s;U++){const D=U/s,G=D*l+a,V=Math.sin(G),q=Math.cos(G);C.x=R*V,C.y=-v*i+m,C.z=R*q,d.push(C.x,C.y,C.z),_.set(V,T,q).normalize(),u.push(_.x,_.y,_.z),f.push(D,1-v),x.push(g++)}y.push(x)}for(let E=0;E<s;E++)for(let x=0;x<r;x++){const v=y[x][E],R=y[x+1][E],U=y[x+1][E+1],D=y[x][E+1];(e>0||x!==0)&&(h.push(v,R,D),A+=3),(t>0||x!==r-1)&&(h.push(R,U,D),A+=3)}c.addGroup(p,A,0),p+=A}function M(_){const C=g,A=new ye,T=new F;let E=0;const x=_===!0?e:t,v=_===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*v,0),u.push(0,v,0),f.push(.5,.5),g++;const R=g;for(let U=0;U<=s;U++){const G=U/s*l+a,V=Math.cos(G),q=Math.sin(G);T.x=x*q,T.y=m*v,T.z=x*V,d.push(T.x,T.y,T.z),u.push(0,v,0),A.x=V*.5+.5,A.y=q*.5*v+.5,f.push(A.x,A.y),g++}for(let U=0;U<s;U++){const D=C+U,G=R+U;_===!0?h.push(G,G+1,D):h.push(G+1,G,D),E+=3}c.addGroup(p,E,_===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Je(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class mt extends Je{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new mt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xo extends Ht{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const M=new F,_=new F,C=new F;for(let A=0;A<t.length;A+=3)f(t[A+0],M),f(t[A+1],_),f(t[A+2],C),l(M,_,C,S)}function l(S,M,_,C){const A=C+1,T=[];for(let E=0;E<=A;E++){T[E]=[];const x=S.clone().lerp(_,E/A),v=M.clone().lerp(_,E/A),R=A-E;for(let U=0;U<=R;U++)U===0&&E===A?T[E][U]=x:T[E][U]=x.clone().lerp(v,U/R)}for(let E=0;E<A;E++)for(let x=0;x<2*(A-E)-1;x++){const v=Math.floor(x/2);x%2===0?(u(T[E][v+1]),u(T[E+1][v]),u(T[E][v])):(u(T[E][v+1]),u(T[E+1][v+1]),u(T[E+1][v]))}}function c(S){const M=new F;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(S),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){const S=new F;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];const _=m(S)/2/Math.PI+.5,C=p(S)/Math.PI+.5;o.push(_,1-C)}g(),d()}function d(){for(let S=0;S<o.length;S+=6){const M=o[S+0],_=o[S+2],C=o[S+4],A=Math.max(M,_,C),T=Math.min(M,_,C);A>.9&&T<.1&&(M<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),C<.2&&(o[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function f(S,M){const _=S*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){const S=new F,M=new F,_=new F,C=new F,A=new ye,T=new ye,E=new ye;for(let x=0,v=0;x<r.length;x+=9,v+=6){S.set(r[x+0],r[x+1],r[x+2]),M.set(r[x+3],r[x+4],r[x+5]),_.set(r[x+6],r[x+7],r[x+8]),A.set(o[v+0],o[v+1]),T.set(o[v+2],o[v+3]),E.set(o[v+4],o[v+5]),C.copy(S).add(M).add(_).divideScalar(3);const R=m(C);y(A,v+0,S,R),y(T,v+2,M,R),y(E,v+4,_,R)}}function y(S,M,_,C){C<0&&S.x===1&&(o[M]=S.x-1),_.x===0&&_.z===0&&(o[M]=C/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xo(e.vertices,e.indices,e.radius,e.details)}}class Ul extends xo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ul(e.radius,e.detail)}}class Ns extends xo{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ns(e.radius,e.detail)}}class be extends Ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new F,u=new F,f=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){const S=[],M=p/i;let _=0;p===0&&o===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){const A=C/t;d.x=-e*Math.cos(s+A*r)*Math.sin(o+M*a),d.y=e*Math.cos(o+M*a),d.z=e*Math.sin(s+A*r)*Math.sin(o+M*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(A+_,1-M),S.push(c++)}h.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){const M=h[p][S+1],_=h[p][S],C=h[p+1][S],A=h[p+1][S+1];(p!==0||o>0)&&f.push(M,_,A),(p!==i-1||l<Math.PI)&&f.push(_,C,A)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new be(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Tt extends Ht{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new F,d=new F,u=new F;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const y=g/s*r,m=f/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const y=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;o.push(y,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class kl extends Ht{constructor(e=new Ll(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new F,l=new F,c=new ye;let h=new F;const d=[],u=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2));function y(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),S(),p()}function m(M){h=e.getPointAt(M/t,h);const _=o.normals[M],C=o.binormals[M];for(let A=0;A<=s;A++){const T=A/s*Math.PI*2,E=Math.sin(T),x=-Math.cos(T);l.x=x*_.x+E*C.x,l.y=x*_.y+E*C.y,l.z=x*_.z+E*C.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let _=1;_<=s;_++){const C=(s+1)*(M-1)+(_-1),A=(s+1)*M+(_-1),T=(s+1)*M+_,E=(s+1)*(M-1)+_;g.push(C,A,E),g.push(A,T,E)}}function S(){for(let M=0;M<=t;M++)for(let _=0;_<=s;_++)c.x=M/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new kl(new dl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Vy extends xi{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Pe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class _n extends xi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yr extends _n{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Fu extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Iu extends Fu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ca=new it,nh=new F,ih=new F;class Wy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cl,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;nh.setFromMatrixPosition(e.matrixWorld),t.position.copy(nh),ih.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ih),t.updateMatrixWorld(),ca.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ca),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ca)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Xy extends Wy{constructor(){super(new Rl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dr extends Fu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Xy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const sh=new it;class qy{constructor(e,t,i=0,s=1/0){this.ray=new El(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Al,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sh),this}intersectObject(e,t=!0,i=[]){return fl(e,this,i,t),i.sort(rh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)fl(e[s],this,i,t);return i.sort(rh),i}}function rh(n,e){return n.distance-e.distance}function fl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)fl(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yl);const Qs=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51],Yy=[261.63,329.63,392,493.88,587.33,783.99,1046.5],ha=[261.63,null,329.63,392,null,440,392,null,293.66,null,392,523.25,null,392,329.63,null],jr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";function $y(n){const e=globalThis;if(typeof e.btoa=="function"){let i="";for(let s=0;s<n.length;s++)i+=String.fromCharCode(n[s]);return e.btoa(i)}let t="";for(let i=0;i<n.length;i+=3){const s=n[i],r=i+1<n.length?n[i+1]:0,o=i+2<n.length?n[i+2]:0;t+=jr[s>>2],t+=jr[(s&3)<<4|r>>4],t+=i+1<n.length?jr[(r&15)<<2|o>>6]:"=",t+=i+2<n.length?jr[o&63]:"="}return t}function gs(n,e,t){const i=Math.max(1,Math.floor(n*e)),s=i*2,r=new ArrayBuffer(44+s),o=new DataView(r),a=(c,h)=>{for(let d=0;d<h.length;d++)o.setUint8(c+d,h.charCodeAt(d))};a(0,"RIFF"),o.setUint32(4,36+s,!0),a(8,"WAVE"),a(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,1,!0),o.setUint32(24,n,!0),o.setUint32(28,n*2,!0),o.setUint16(32,2,!0),o.setUint16(34,16,!0),a(36,"data"),o.setUint32(40,s,!0);for(let c=0;c<i;c++){const h=c/n,d=Math.max(-1,Math.min(1,t(h,e)));o.setInt16(44+c*2,Math.round(d*3e4),!0)}const l=new Uint8Array(r);return{uri:`data:audio/wav;base64,${$y(l)}`,bytes:l.byteLength}}function Zy(){const e=gs(11025,.085,(l,c)=>{const h=Math.exp(-l*36)*Math.min(1,l*240),d=587+120*Math.exp(-l*48),u=Math.sin(2*Math.PI*d*l)+.3*Math.sin(4*Math.PI*d*l),f=1-l/c;return u*h*f*.55}),t=gs(11025,.075,(l,c)=>{const h=Math.exp(-l*46)*Math.min(1,l*300);return(Math.sin(2*Math.PI*784*l)+.45*Math.sin(2*Math.PI*987.7*l))*h*(1-l/c)*.45}),i=gs(11025,.28,l=>{const c=[523.25,659.25,783.99,1174.66];let h=0;for(let d=0;d<c.length;d++){const u=l-d*.045;u>0&&(h+=Math.sin(2*Math.PI*c[d]*u)*Math.exp(-u*12)*Math.min(1,u*200))}return h*.26}),s=gs(11025,.095,l=>{const c=Math.exp(-l*28)*Math.min(1,l*220),h=152-58*Math.min(1,l/.08);return Math.sin(2*Math.PI*h*l)*c*.65}),r=gs(11025,.14,l=>{const c=Math.exp(-l*24)*Math.min(1,l*260);return(Math.sin(2*Math.PI*2520*l)*.4+Math.sin(2*Math.PI*3340*l)*.35+Math.sin(2*Math.PI*4120*l)*.25)*c*.45}),o=gs(11025,.56,l=>{const c=[523.25,659.25,783.99,987.77,1046.5];let h=0;for(let d=0;d<c.length;d++){const u=l-d*.075;u>0&&(h+=Math.sin(2*Math.PI*c[d]*u)*Math.exp(-u*6.5)*Math.min(1,u*160))}return h*.24}),a=e.bytes+t.bytes+i.bytes+s.bytes+r.bytes+o.bytes;return{uris:{pop:e.uri,box_hit:t.uri,box_complete:i.uri,blocked:s.uri,ice_crack:r.uri,win:o.uri},totalBytes:a}}class Ky{constructor(e={}){this.ctx=null,this.masterGain=null,this.musicGain=null,this.noiseBuffer=null,this.wavBank=null,this.fallbackTried=!1,this.muted=!1,this.disposed=!1,this.comboCount=0,this.lastPopAtMs=0,this.bgmStep=0,this.bgmTimer=null,this.lastPlayedMs=new Map,this.opts=e,this.soundEnabled=e.soundEnabled??!0,this.musicEnabled=e.musicEnabled??!0}unlock(){if(this.disposed)return;const e=this.ensureContext();e&&e.state==="suspended"&&typeof e.resume=="function"&&e.resume().catch(()=>{}),this.syncBgmTimer()}setMuted(e){this.muted=e,this.applyGainLevels(),this.syncBgmTimer()}setSoundEnabled(e){this.soundEnabled=e,this.applyGainLevels()}setMusicEnabled(e){this.musicEnabled=e,this.applyGainLevels(),this.syncBgmTimer()}isMuted(){return this.muted}isSoundEnabled(){return this.soundEnabled}isMusicEnabled(){return this.musicEnabled}playEvent(e,t){switch(e.type){case"launch_to_box":this.playPop(t??e.combo),this.playBoxHit(t??e.combo);break;case"launch_to_dock":this.playPop(t);break;case"box_complete":this.playBoxComplete();break;case"dock_auto_drain":this.playBoxHit(t);break;case"blocked":this.playBlocked();break;case"ice_crack":this.playIceCrack();break;case"mystery_reveal":this.playMysteryReveal();break;case"turner_rotate":this.playTurnerRotate();break;case"hammer_break":this.playHammerBreak();break;case"magnet_pull":this.playMagnetPull();break;case"xray_start":this.playXrayStart();break;case"revive_clear3":this.playRevive();break;case"extra_slot":case"extra_box":this.playMysteryReveal();break;case"dock_full":this.playDockFull();break;case"win":this.playWinUnbox();break}}playButtonTap(){if(!this.canPlay("btn",35))return;const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("pop",.25);return}const t=e.currentTime;this.playTone(e,this.masterGain,980,740,t,.042,.08,"sine",2400)}playPop(e){if(!this.canPlay("pop",35))return;const t=Date.now();typeof e=="number"&&e>=0?(this.comboCount=e,this.lastPopAtMs=t):t-this.lastPopAtMs<=2e3?(this.comboCount=Math.min(this.comboCount+1,Qs.length-1),this.lastPopAtMs=t):(this.comboCount=0,this.lastPopAtMs=t),this.opts.onHaptic?.("light");const i=this.ensureContext();if(!i||!this.masterGain){this.playFallback("pop",.6);return}const s=i.currentTime,r=Qs[this.comboCount%Qs.length];this.playTone(i,this.masterGain,r*1.06,r,s,.095,.24,"sine",2800),this.playTone(i,this.masterGain,r*2,r*1.98,s,.055,.08,"triangle",3200),this.playNoiseBurst(i,this.masterGain,s,.022,1600,2.2,.14)}playBoxHit(e){if(!this.canPlay("box_hit",32))return;const t=this.ensureContext();if(!t||!this.masterGain){this.playFallback("box_hit",.55);return}const i=Math.max(0,Math.min(Qs.length-1,e??this.comboCount)),s=Qs[i],r=s*1.25992,o=t.currentTime;this.playTone(t,this.masterGain,s,s,o,.072,.16,"sine",3400),this.playTone(t,this.masterGain,r,r,o+.008,.068,.14,"triangle",3800),this.playNoiseBurst(t,this.masterGain,o,.018,2900,3,.11)}playBoxComplete(){if(!this.canPlay("box_complete",70))return;this.opts.onHaptic?.("medium");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("box_complete",.7);return}const t=[0,2,5],i=t[Math.floor(Math.random()*t.length)],s=Math.pow(2,i/12),r=[523.25,659.25,783.99,987.77,1174.66],o=e.currentTime;r.forEach((a,l)=>{const c=o+l*.042,h=a*s;this.playTone(e,this.masterGain,h,h,c,.24,.15,"sine",3e3),this.playTone(e,this.masterGain,h*2,h*2,c,.09,.05,"triangle",3600)}),this.playNoiseBurst(e,this.masterGain,o+.06,.2,1800,.9,.09,4200)}playBlocked(){if(!this.canPlay("blocked",80))return;this.opts.onHaptic?.("light");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("blocked",.6);return}const t=e.currentTime;this.playTone(e,this.masterGain,152,94,t,.095,.28,"sine",360),this.playNoiseBurst(e,this.masterGain,t,.028,420,1.4,.12)}playIceCrack(){if(!this.canPlay("ice_crack",45))return;this.opts.onHaptic?.("medium");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("ice_crack",.6);return}const t=e.currentTime;for(let i=0;i<4;i++){const s=2400+Math.random()*1800;this.playTone(e,this.masterGain,s,s*.94,t+i*.026,.12,.09,"sine",5200)}this.playNoiseBurst(e,this.masterGain,t,.09,3400,2.8,.14)}playMysteryReveal(){if(!this.canPlay("mystery",55))return;this.opts.onHaptic?.("light");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("box_hit",.5);return}const t=e.currentTime;this.playNoiseBurst(e,this.masterGain,t,.018,2200,2.4,.1),this.playTone(e,this.masterGain,783.99,783.99,t+.01,.13,.14,"sine",4200),this.playTone(e,this.masterGain,1174.66,1174.66,t+.055,.15,.14,"sine",4800)}playTurnerRotate(){if(!this.canPlay("turner",45))return;const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("pop",.35);return}const t=e.currentTime;this.playTone(e,this.masterGain,660,520,t,.036,.1,"triangle",2200),this.playTone(e,this.masterGain,880,680,t+.04,.04,.09,"triangle",2600)}playHammerBreak(){if(!this.canPlay("hammer",65))return;this.opts.onHaptic?.("medium");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("ice_crack",.65);return}const t=e.currentTime;this.playTone(e,this.masterGain,220,88,t,.11,.28,"sine",640),this.playNoiseBurst(e,this.masterGain,t,.075,1900,1.8,.18),this.playTone(e,this.masterGain,1480,1220,t+.02,.1,.07,"triangle",3800)}playMagnetPull(){if(!this.canPlay("magnet",90))return;this.opts.onHaptic?.("medium");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("box_complete",.65);return}const t=e.currentTime;[523.25,659.25,783.99,1046.5].forEach((s,r)=>{this.playTone(e,this.masterGain,s*.92,s,t+r*.048,.18,.13,"sine",3400)}),this.playNoiseBurst(e,this.masterGain,t,.18,1200,1.1,.06,3600)}playXrayStart(){if(!this.canPlay("xray",90))return;this.opts.onHaptic?.("light");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("ice_crack",.5);return}const t=e.currentTime;this.playTone(e,this.masterGain,659.25,1318.51,t,.28,.11,"sine",4500),this.playTone(e,this.masterGain,987.77,1975.53,t+.04,.26,.08,"triangle",5e3)}playDockFull(){if(!this.canPlay("dock_full",160))return;this.opts.onHaptic?.("medium");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("blocked",.65);return}const t=e.currentTime;this.playTone(e,this.masterGain,293.66,261.63,t,.16,.18,"sine",900),this.playTone(e,this.masterGain,246.94,196,t+.14,.24,.18,"sine",800)}playRevive(){if(!this.canPlay("revive",120))return;this.opts.onHaptic?.("medium");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("box_complete",.65);return}const t=e.currentTime;[392,493.88,587.33,739.99,783.99].forEach((i,s)=>{this.playTone(e,this.masterGain,i,i,t+s*.05,.24,.13,"sine",3e3)})}playWinUnbox(){if(!this.canPlay("win",260))return;this.opts.onHaptic?.("heavy");const e=this.ensureContext();if(!e||!this.masterGain){this.playFallback("win",.78);return}const t=e.currentTime;Yy.forEach((i,s)=>{const r=t+s*.068;this.playTone(e,this.masterGain,i,i,r,.56,.13,"sine",3800),this.playTone(e,this.masterGain,i*2,i*2,r,.22,.04,"triangle",4600)}),this.playTone(e,this.masterGain,1046.5,1046.5,t+.42,.68,.12,"sine",4200),this.playTone(e,this.masterGain,1567.98,1567.98,t+.42,.48,.06,"sine",4800)}getFallbackWavBank(){return this.wavBank||(this.wavBank=Zy()),this.wavBank}dispose(){if(this.disposed=!0,this.stopBgmTimer(),this.lastPlayedMs.clear(),this.ctx){const e=this.ctx;this.ctx=null,this.masterGain=null,this.musicGain=null,this.noiseBuffer=null,typeof e.close=="function"&&e.close().catch(()=>{})}}canPlay(e,t){if(this.disposed||this.muted||!this.soundEnabled)return!1;const i=Date.now(),s=this.lastPlayedMs.get(e)??0;return i-s<t?!1:(this.lastPlayedMs.set(e,i),!0)}ensureContext(){if(this.ctx)return this.ctx;if(this.fallbackTried)return null;try{let e=null;if(this.opts.createAudioContext)e=this.opts.createAudioContext();else{const t=globalThis,i=t.AudioContext??t.webkitAudioContext;i&&(e=new i)}return e?(this.ctx=e,this.masterGain=e.createGain(),this.masterGain.connect(e.destination),this.musicGain=e.createGain(),this.musicGain.connect(e.destination),this.applyGainLevels(),this.noiseBuffer=this.buildNoiseBuffer(e),e):(this.fallbackTried=!0,null)}catch{return this.fallbackTried=!0,null}}applyGainLevels(){this.masterGain&&(this.masterGain.gain.value=!this.muted&&this.soundEnabled?.72:0),this.musicGain&&(this.musicGain.gain.value=!this.muted&&this.musicEnabled?.08:0)}buildNoiseBuffer(e){const t=Math.max(1,Math.floor(e.sampleRate*.25)),i=e.createBuffer(1,t,e.sampleRate),s=i.getChannelData(0);for(let r=0;r<t;r++)s[r]=Math.random()*2-1;return i}playTone(e,t,i,s,r,o,a,l,c){const h=e.createOscillator();h.type=l,h.frequency.setValueAtTime(Math.max(40,i),r),s!==i&&h.frequency.exponentialRampToValueAtTime(Math.max(40,s),r+o);const d=e.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(c,r),d.Q.setValueAtTime(1.1,r);const u=e.createGain();u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(a,r+Math.min(.008,o*.22)),u.gain.exponentialRampToValueAtTime(1e-4,r+o),h.connect(d),d.connect(u),u.connect(t),h.start(r),h.stop(r+o+.02)}playNoiseBurst(e,t,i,s,r,o,a,l){if(!this.noiseBuffer)return;const c=e.createBufferSource();c.buffer=this.noiseBuffer;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(r,i),l&&h.frequency.exponentialRampToValueAtTime(l,i+s),h.Q.setValueAtTime(o,i);const d=e.createGain();d.gain.setValueAtTime(1e-4,i),d.gain.linearRampToValueAtTime(a,i+.004),d.gain.exponentialRampToValueAtTime(1e-4,i+s),c.connect(h),h.connect(d),d.connect(t),c.start(i),c.stop(i+s+.015)}playFallback(e,t){const i=this.opts.createInnerAudioContext;if(i)try{const s=this.getFallbackWavBank(),r=i();if(!r)return;r.src=s.uris[e],r.volume=Math.max(0,Math.min(1,t)),r.play(),typeof r.destroy=="function"&&setTimeout(()=>{try{r.destroy?.()}catch{}},e==="win"?750:e==="box_complete"?420:240)}catch{}}syncBgmTimer(){const e=!this.disposed&&!this.muted&&this.musicEnabled&&this.ctx!==null;e&&!this.bgmTimer?this.bgmTimer=setInterval(()=>{if(this.disposed||this.muted||!this.musicEnabled||!this.ctx||!this.musicGain||this.ctx.state!=="running")return;const t=ha[this.bgmStep%ha.length];if(this.bgmStep=(this.bgmStep+1)%ha.length,t!==null){const i=this.ctx.currentTime;this.playTone(this.ctx,this.musicGain,t,t,i,.55,.35,"sine",1200),this.playTone(this.ctx,this.musicGain,t*2,t*2,i,.25,.08,"sine",1800)}},420):!e&&this.bgmTimer&&this.stopBgmTimer()}stopBgmTimer(){this.bgmTimer&&(clearInterval(this.bgmTimer),this.bgmTimer=null)}}const Jy="拆个潮玩 3D",un=3,jy=2,Vi=3,Qy=5,kn=6,e_=10,Ms=60,oh=90,t_=132,n_=3,pl=15,ah=10,i_=260,Du=3,s_=15e4,r_=500,o_=120,Qt=["px","nx","py","ny","pz","nz"],Mi={px:[1,0,0],nx:[-1,0,0],py:[0,1,0],ny:[0,-1,0],pz:[0,0,1],nz:[0,0,-1]},po=["tangerine","mint","butter","sky","cream","taro"],Lu=["undo","magnet","hammer","xray"],hi={ice:6,twin:13,mystery:21,turner:31},xs="theme_blindbox",a_=["theme_blindbox","theme_ceramic"],lh=2,At=[{id:"rubber_duck",series:"pets",nameZh:"奶油小黄鸭",nameEn:"Creamy Rubber Duck",rarity:"common",coreZh:"暖黄气泡哨",unlockSource:"campaign",unlockTarget:1},{id:"lucky_cat",series:"pets",nameZh:"招财胖橘猫",nameEn:"Lucky Orange Cat",rarity:"common",coreZh:"暖金招财铃铛",unlockSource:"campaign",unlockTarget:2},{id:"space_cat",series:"pets",nameZh:"星际橘猫",nameEn:"Interstellar Orange Cat",rarity:"rare",coreZh:"星环宇航帽",unlockSource:"campaign",unlockTarget:5},{id:"shiba_bot",series:"pets",nameZh:"机甲柴犬",nameEn:"Mecha Shiba",rarity:"rare",coreZh:"发光能量骨头",unlockSource:"campaign",unlockTarget:10},{id:"cloud_bunny",series:"pets",nameZh:"云朵折耳兔",nameEn:"Cloud Bunny",rarity:"rare",coreZh:"柔粉胡萝卜晶核",unlockSource:"campaign",unlockTarget:15},{id:"capy_spa",series:"pets",nameZh:"温泉水豚",nameEn:"Capybara Onsen",rarity:"rare",coreZh:"顶头橘子水晶",unlockSource:"campaign",unlockTarget:20},{id:"boba_tea",series:"food",nameZh:"珍珠奶茶杯",nameEn:"Boba Milk Tea",rarity:"common",coreZh:"微笑黑糖珍珠",unlockSource:"campaign",unlockTarget:3},{id:"matcha_cake",series:"food",nameZh:"抹茶千层",nameEn:"Matcha Crepe",rarity:"rare",coreZh:"糖霜草莓芯",unlockSource:"campaign",unlockTarget:25},{id:"taiyaki",series:"food",nameZh:"脆皮鲷鱼烧",nameEn:"Taiyaki Pastry",rarity:"rare",coreZh:"红豆流心宝石",unlockSource:"campaign",unlockTarget:30},{id:"sushi_roll",series:"food",nameZh:"锦鲤饭团",nameEn:"Koi Onigiri",rarity:"rare",coreZh:"三文鱼发光芯",unlockSource:"campaign",unlockTarget:35},{id:"pudding_cup",series:"food",nameZh:"焦糖布丁",nameEn:"Caramel Pudding",rarity:"rare",coreZh:"樱桃顶灯",unlockSource:"campaign",unlockTarget:40},{id:"donut_tower",series:"food",nameZh:"糖霜甜甜圈",nameEn:"Glazed Donut",rarity:"rare",coreZh:"彩虹糖珠星核",unlockSource:"campaign",unlockTarget:45},{id:"handheld_console",series:"retro",nameZh:"复古掌机",nameEn:"Retro Handheld",rarity:"rare",coreZh:"像素爱心芯片",unlockSource:"campaign",unlockTarget:50},{id:"mini_astronaut",series:"retro",nameZh:"迷你宇航员",nameEn:"Mini Astronaut",rarity:"rare",coreZh:"彗星玻璃瓶",unlockSource:"campaign",unlockTarget:55},{id:"vinyl_bot",series:"retro",nameZh:"磁带小电视",nameEn:"Cassette Bot",rarity:"epic",coreZh:"霓虹音轨磁芯",unlockSource:"campaign",unlockTarget:60},{id:"toy_camera",series:"retro",nameZh:"拍立得相机",nameEn:"Instant Camera",rarity:"common",coreZh:"彩虹胶片光棱",unlockSource:"daily",unlockTarget:1},{id:"gacha_capsule",series:"retro",nameZh:"扭蛋小火箭",nameEn:"Gacha Rocket",rarity:"common",coreZh:"银河推进结晶",unlockSource:"daily",unlockTarget:2},{id:"clock_owl",series:"retro",nameZh:"发条猫头鹰",nameEn:"Clockwork Owl",rarity:"rare",coreZh:"黄铜怀表机芯",unlockSource:"daily",unlockTarget:3},{id:"sakura_lighthouse",series:"diorama",nameZh:"樱花灯塔",nameEn:"Sakura Lighthouse",rarity:"rare",coreZh:"暖灯水晶棱镜",unlockSource:"daily",unlockTarget:5},{id:"spirit_fox",series:"diorama",nameZh:"几何灵狐",nameEn:"Spirit Fox",rarity:"rare",coreZh:"琥珀折光玉珠",unlockSource:"daily",unlockTarget:7},{id:"moon_lantern",series:"diorama",nameZh:"云亭纸灯",nameEn:"Moon Lantern",rarity:"rare",coreZh:"皎月萤火芯",unlockSource:"daily",unlockTarget:10},{id:"coral_whale",series:"diorama",nameZh:"珊瑚小鲸",nameEn:"Coral Whale",rarity:"rare",coreZh:"气泡音符珍珠",unlockSource:"daily",unlockTarget:14},{id:"wind_mill",series:"diorama",nameZh:"花海风车",nameEn:"Meadow Windmill",rarity:"rare",coreZh:"四叶草晶核",unlockSource:"daily",unlockTarget:18},{id:"glass_castle",series:"diorama",nameZh:"水晶积木塔",nameEn:"Prism Spire Toy",rarity:"epic",coreZh:"虹彩星辰核心",unlockSource:"daily",unlockTarget:21}],l_=At.map(n=>n.id),ua={theme_blindbox:0,theme_ceramic:600};function bo(n){let e=n>>>0;const t=()=>{e=e+1831565813>>>0;let l=Math.imul(e^e>>>15,1|e);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296};return{next:t,int:(l,c)=>{const h=Math.ceil(Math.min(l,c)),d=Math.floor(Math.max(l,c));return h>=d?h:h+Math.floor(t()*(d-h+1))},range:(l,c)=>l+t()*(c-l),pick:l=>{if(l.length===0)throw new Error("Cannot pick from an empty array.");return l[Math.floor(t()*l.length)]},shuffle:l=>{const c=l.slice();for(let h=c.length-1;h>0;h-=1){const d=Math.floor(t()*(h+1)),u=c[h];c[h]=c[d],c[d]=u}return c},chance:l=>l<=0?!1:l>=1?!0:t()<l}}function Bu(n){const e=n.trim();let t=2166136261;for(let i=0;i<e.length;i+=1)t^=e.charCodeAt(i),t=Math.imul(t,16777619)>>>0;return t^=t>>>16,t=Math.imul(t,2146121005)>>>0,t^=t>>>15,t=Math.imul(t,2221713035)>>>0,t^=t>>>16,t>>>0}function Uu(n,e){const t=Bu(n),i=bo(t^2654435769),s=Number.isFinite(e)?Math.max(1,e):300,r=Math.round((3.2+i.next()*4.4)*10)/10,o=105+i.range(0,75),a=s/o,l=100/(1+Math.exp((a-1)*3.1)),c=i.range(-2,2)*Math.min(1,s/60),h=Math.max(1,Math.min(99,Math.round(l+c))),d=Math.max(1,100-h);return{dateStr:n.trim(),seed:t,elapsedSec:Math.round(s*10)/10,passRatePct:r,beatPct:h,rankLabel:`今日前 ${d}%`}}function c_(n=new Date){const e=n.getFullYear(),t=String(n.getMonth()+1).padStart(2,"0"),i=String(n.getDate()).padStart(2,"0");return`${e}-${t}-${i}`}const da=512,fa=1023;function Lt(n,e,t){return n+da&fa|(e+da&fa)<<10|(t+da&fa)<<20}function h_(n,e,t,i){return n>=0&&e>=0&&t>=0&&n<i[0]&&e<i[1]&&t<i[2]}function Fi(n){const e=new Map;for(let t=0;t<n.length;t+=1){const i=n[t];if(!i.removed)for(let s=0;s<i.cells.length;s+=1){const r=i.cells[s];e.set(Lt(r.x,r.y,r.z),i.id)}}return e}function ku(n,e){if(e==="y")switch(n){case"nz":return"px";case"px":return"pz";case"pz":return"nx";case"nx":return"nz";default:return n}if(e==="x")switch(n){case"py":return"nz";case"nz":return"ny";case"ny":return"pz";case"pz":return"py";default:return n}switch(n){case"py":return"px";case"px":return"ny";case"ny":return"nx";case"nx":return"py";default:return n}}function Nu(n){return n==="py"||n==="ny"?"z":"y"}function u_(n){const e=new Set;for(let s=0;s<n.cells.length;s+=1){const r=n.cells[s];e.add(Lt(r.x,r.y,r.z))}const t=new Set,i=[];for(let s=0;s<n.cells.length;s+=1){const r=n.cells[s];for(let o=0;o<Qt.length;o+=1){const a=Mi[Qt[o]],l=r.x+a[0],c=r.y+a[1],h=r.z+a[2],d=Lt(l,c,h);e.has(d)||t.has(d)||(t.add(d),i.push({x:l,y:c,z:h}))}}return i}function Ou(n,e){const t=new Set;for(let s=0;s<n.cells.length;s+=1){const r=n.cells[s];t.add(Lt(r.x,r.y,r.z))}const i=new Set;for(let s=0;s<n.cells.length;s+=1){const r=n.cells[s];for(let o=0;o<Qt.length;o+=1){const a=Mi[Qt[o]],l=r.x+a[0],c=r.y+a[1],h=r.z+a[2],d=Lt(l,c,h);if(t.has(d))continue;const u=e.get(d);u!==void 0&&u!==n.id&&i.add(u)}}return Array.from(i)}function Gi(n,e,t,i,s){const[r,o,a]=Mi[e];let l=n.x+r,c=n.y+o,h=n.z+a,d=1;for(;h_(l,c,h,i);){const u=t.get(Lt(l,c,h));if(u!==void 0&&u!==s)return{blockerId:u,steps:d};l+=r,c+=o,h+=a,d+=1}return null}function Rn(n,e,t){let i=null,s=1/0;for(let r=0;r<n.cells.length;r+=1){const o=Gi(n.cells[r],n.direction,e,t,n.id);o!==null&&o.steps<s&&(s=o.steps,i=o.blockerId)}return i}function d_(n,e){const t=u_(n);let i=0;for(let s=0;s<t.length;s+=1){const r=t[s];e.has(Lt(r.x,r.y,r.z))||(i+=1)}return i}function ch(n,e,t){return n.removed?!1:Rn(n,e,t)===null?!0:d_(n,e)>=2}function f_(n,e,t,i){const s=e[0],r=e[1],o=e[2],a=s*s+r*r+o*o;if(!(a>1e-12))return null;const l=1/Math.sqrt(a),c=s*l,h=r*l,d=o*l,u=1/0,f=.5;let g=1/0,y=1/0,m=1/0,p=-1/0,S=-1/0,M=-1/0;const _=new Map;for(let Ie=0;Ie<t.length;Ie+=1){const ce=t[Ie];if(!ce.removed)for(let Le=0;Le<ce.cells.length;Le+=1){const he=ce.cells[Le];_.set(Lt(he.x,he.y,he.z),ce.id),he.x<g&&(g=he.x),he.y<y&&(y=he.y),he.z<m&&(m=he.z),he.x>p&&(p=he.x),he.y>S&&(S=he.y),he.z>M&&(M=he.z)}}if(_.size===0)return null;const C=g-f,A=y-f,T=m-f,E=p+1-f,x=S+1-f,v=M+1-f;let R=0,U=u,D=0,G=0,V=0;if(Math.abs(c)<1e-9){if(n[0]<C||n[0]>E)return null}else{const Ie=1/c;let ce=(C-n[0])*Ie,Le=(E-n[0])*Ie,he=-1;if(ce>Le){const P=ce;ce=Le,Le=P,he=1}if(ce>R&&(R=ce,D=he,G=0,V=0),Le<U&&(U=Le),R>U)return null}if(Math.abs(h)<1e-9){if(n[1]<A||n[1]>x)return null}else{const Ie=1/h;let ce=(A-n[1])*Ie,Le=(x-n[1])*Ie,he=-1;if(ce>Le){const P=ce;ce=Le,Le=P,he=1}if(ce>R&&(R=ce,D=0,G=he,V=0),Le<U&&(U=Le),R>U)return null}if(Math.abs(d)<1e-9){if(n[2]<T||n[2]>v)return null}else{const Ie=1/d;let ce=(T-n[2])*Ie,Le=(v-n[2])*Ie,he=-1;if(ce>Le){const P=ce;ce=Le,Le=P,he=1}if(ce>R&&(R=ce,D=0,G=0,V=he),Le<U&&(U=Le),R>U)return null}if(U<0)return null;const q=1e-6,Z=n[0]+c*(R+q)+f,W=n[1]+h*(R+q)+f,re=n[2]+d*(R+q)+f;let ie=Math.floor(Z),me=Math.floor(W),Fe=Math.floor(re);ie<g?ie=g:ie>p&&(ie=p),me<y?me=y:me>S&&(me=S),Fe<m?Fe=m:Fe>M&&(Fe=M);const Ye=c>1e-9?1:c<-1e-9?-1:0,Y=h>1e-9?1:h<-1e-9?-1:0,ee=d>1e-9?1:d<-1e-9?-1:0,Me=Ye!==0?Math.abs(1/c):1/0,le=Y!==0?Math.abs(1/h):1/0,Ue=ee!==0?Math.abs(1/d):1/0;let De=Ye!==0?((Ye>0?ie+1-f:ie-f)-n[0])/c:1/0,He=Y!==0?((Y>0?me+1-f:me-f)-n[1])/h:1/0,st=ee!==0?((ee>0?Fe+1-f:Fe-f)-n[2])/d:1/0;De<R&&(De=R),He<R&&(He=R),st<R&&(st=R);let Ge=R,ot=D,N=G,Mt=V;if(ot===0&&N===0&&Mt===0){const Ie=Math.abs(c),ce=Math.abs(h),Le=Math.abs(d);Ie>=ce&&Ie>=Le?ot=c>0?-1:1:ce>=Le?N=h>0?-1:1:Mt=d>0?-1:1}const Ve=p-g+2+(S-y+2)+(M-m+2)+8;for(let Ie=0;Ie<Ve;Ie+=1){if(Ge>u)return null;if(ie>=g&&ie<=p&&me>=y&&me<=S&&Fe>=m&&Fe<=M){const ce=_.get(Lt(ie,me,Fe));if(ce!==void 0)return{blockId:ce,cell:{x:ie,y:me,z:Fe},distance:Ge,hitPoint:[n[0]+c*Ge,n[1]+h*Ge,n[2]+d*Ge],faceNormal:[ot,N,Mt]}}if(De<=He&&De<=st?(Ge=De,De+=Me,ie+=Ye,ot=-Ye,N=0,Mt=0):He<=st?(Ge=He,He+=le,me+=Y,ot=0,N=-Y,Mt=0):(Ge=st,st+=Ue,Fe+=ee,ot=0,N=0,Mt=-ee),Ye>0&&ie>p||Ye<0&&ie<g||Y>0&&me>S||Y<0&&me<y||ee>0&&Fe>M||ee<0&&Fe<m)break}return null}function nn(n,e,t,i,s,r,o){const a=n-i,l=e-s,c=t-r;return Math.sqrt(a*a+l*l+c*c)-o}function bt(n,e,t,i,s,r,o,a,l){const c=(n-i)/o,h=(e-s)/a,d=(t-r)/l,u=Math.sqrt(c*c+h*h+d*d),f=Math.min(o,a,l);return(u-1)*f}function ve(n,e,t,i,s,r,o,a,l){const c=Math.abs(n-i)-o,h=Math.abs(e-s)-a,d=Math.abs(t-r)-l,u=Math.max(c,0),f=Math.max(h,0),g=Math.max(d,0);return Math.sqrt(u*u+f*f+g*g)+Math.min(Math.max(c,Math.max(h,d)),0)}function sn(n,e,t,i,s,r,o,a){const l=n-i,c=t-s,h=Math.sqrt(l*l+c*c)-a,d=Math.max(r-e,e-o),u=Math.max(h,0),f=Math.max(d,0);return Math.sqrt(u*u+f*f)+Math.min(Math.max(h,d),0)}function hh(n,e,t,i,s,r,o,a){const l=n-i,c=e-s,h=Math.sqrt(l*l+c*c)-a,d=Math.max(r-t,t-o),u=Math.max(h,0),f=Math.max(d,0);return Math.sqrt(u*u+f*f)+Math.min(Math.max(h,d),0)}function vt(n,e,t,i,s,r,o,a,l){const c=o-r,h=Math.max(0,Math.min(1,(e-r)/c)),d=a+(l-a)*h,u=n-i,f=t-s,g=Math.sqrt(u*u+f*f)-d,y=Math.max(r-e,e-o),m=Math.max(g,0),p=Math.max(y,0);return Math.sqrt(m*m+p*p)+Math.min(Math.max(g,y),0)}function p_(n,e,t,i,s,r,o,a){const l=n-i,c=e-s,h=t-r,d=Math.sqrt(l*l+c*c)-o;return Math.sqrt(d*d+h*h)-a}function m_(n,e){return Math.min(n,e)}function g_(){return{toyId:"rubber_duck",bounds:[5,3,4],coreCell:{x:2,y:1,z:2},cells:[{x:1,y:0,z:1},{x:2,y:0,z:1},{x:3,y:0,z:1},{x:2,y:0,z:2},{x:2,y:1,z:0},{x:0,y:1,z:1},{x:1,y:1,z:1},{x:2,y:1,z:1},{x:3,y:1,z:1},{x:4,y:1,z:1},{x:1,y:1,z:2},{x:3,y:1,z:2},{x:2,y:2,z:0},{x:1,y:2,z:1},{x:2,y:2,z:1},{x:3,y:2,z:1},{x:2,y:2,z:2},{x:2,y:2,z:3}]}}function y_(){return{toyId:"lucky_cat",bounds:[5,5,4],coreCell:{x:2,y:1,z:2},cells:[{x:1,y:0,z:1},{x:2,y:0,z:1},{x:3,y:0,z:1},{x:0,y:0,z:2},{x:1,y:0,z:2},{x:2,y:0,z:2},{x:3,y:0,z:2},{x:4,y:0,z:2},{x:1,y:0,z:3},{x:3,y:0,z:3},{x:2,y:1,z:0},{x:1,y:1,z:1},{x:2,y:1,z:1},{x:3,y:1,z:1},{x:0,y:1,z:2},{x:1,y:1,z:2},{x:3,y:1,z:2},{x:4,y:1,z:2},{x:1,y:2,z:1},{x:2,y:2,z:1},{x:3,y:2,z:1},{x:0,y:2,z:2},{x:1,y:2,z:2},{x:2,y:2,z:2},{x:3,y:2,z:2},{x:4,y:2,z:2},{x:2,y:2,z:3},{x:1,y:3,z:1},{x:2,y:3,z:1},{x:3,y:3,z:1},{x:1,y:3,z:2},{x:2,y:3,z:2},{x:3,y:3,z:2},{x:4,y:3,z:2},{x:1,y:4,z:2},{x:3,y:4,z:2}]}}function __(){const n=[],e=(t,i,s)=>n.push({x:t,y:i,z:s});for(let t=1;t<=3;t+=1)for(let i=1;i<=3;i+=1)e(t,0,i);e(2,1,0);for(let t=0;t<=4;t+=1)e(t,1,1);e(0,1,2),e(1,1,2),e(3,1,2),e(4,1,2),e(1,1,3),e(3,1,3);for(let t=1;t<=3;t+=1)for(let i=1;i<=3;i+=1)e(t,2,i);e(0,2,2),e(4,2,2),e(2,2,0);for(let t=1;t<=3;t+=1)for(let i=1;i<=3;i+=1)e(t,3,i);return e(0,3,2),e(4,3,2),e(2,3,0),e(2,3,4),e(2,4,1),e(1,4,2),e(2,4,2),e(3,4,2),e(2,4,3),e(2,5,2),e(2,6,2),e(3,6,2),{toyId:"boba_tea",bounds:[5,7,5],coreCell:{x:2,y:1,z:2},cells:n}}const v_={rubber_duck:{core:[0,-.1,0],refScale:1,symmetricX:!0,sdf:(n,e,t)=>{const i=bt(n,e,t,0,-.25,-.05,.72,.56,.86),s=nn(n,e,t,0,.55,.35,.48),r=ve(n,e,t,0,.48,.92,.24,.14,.32),o=bt(n,e,t,0,.22,-.92,.24,.32,.28),a=bt(n,e,t,-.68,-.15,-.05,.22,.3,.46),l=bt(n,e,t,.68,-.15,-.05,.22,.3,.46);return Math.min(i,s,r-.15,o-.1,a,l)}},lucky_cat:{core:[0,-.1,0],refScale:1.05,symmetricX:!1,sdf:(n,e,t)=>{const i=bt(n,e,t,0,-.35,0,.68,.72,.62),s=bt(n,e,t,0,.52,.05,.66,.54,.56),r=vt(n,e,t,-.44,.05,.85,1.38,.26,.06),o=vt(n,e,t,.44,.05,.85,1.38,.26,.06),a=ve(n,e,t,.78,.28,.22,.22,.44,.22),l=ve(n,e,t,0,-.58,-.78,.18,.24,.28);return Math.min(i,s,r-.18,o-.18,a-.16,l-.1)}},space_cat:{core:[0,-.05,0],refScale:1.02,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.38,0,.54,.52,.46),s=nn(n,e,t,0,.48,.02,.64),r=vt(n,e,t,-.44,0,.86,1.38,.24,.07),o=vt(n,e,t,.44,0,.86,1.38,.24,.07),a=ve(n,e,t,0,.46,.62,.36,.22,.18),l=ve(n,e,t,0,-.22,-.64,.4,.44,.24),c=ve(n,e,t,0,-.96,.08,.54,.18,.44);return Math.min(i,s,r-.18,o-.18,a-.12,l-.1,c)}},shiba_bot:{core:[0,-.05,0],refScale:1.05,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.28,0,.56,.52,.52),s=ve(n,e,t,0,-.02,0,.84,.26,.36),r=ve(n,e,t,0,.52,.08,.54,.44,.48),o=ve(n,e,t,0,.38,.72,.28,.2,.28),a=vt(n,e,t,-.38,.04,.86,1.34,.22,.05),l=vt(n,e,t,.38,.04,.86,1.34,.22,.05),c=ve(n,e,t,-.32,-.92,.04,.2,.26,.24),h=ve(n,e,t,.32,-.92,.04,.2,.26,.24),d=ve(n,e,t,0,-.18,-.74,.18,.36,.22);return Math.min(i,s-.1,r,o-.16,a-.18,l-.18,c,h,d-.12)}},cloud_bunny:{core:[0,-.1,0],refScale:1,symmetricX:!0,sdf:(n,e,t)=>{const i=bt(n,e,t,0,-.34,0,.72,.64,.64),s=bt(n,e,t,0,.46,.06,.58,.52,.52),r=bt(n,e,t,-.68,.34,0,.22,.64,.28),o=bt(n,e,t,.68,.34,0,.22,.64,.28),a=nn(n,e,t,0,-.46,-.78,.34);return Math.min(i,s,r-.16,o-.16,a-.15)}},capy_spa:{core:[0,-.1,0],refScale:1.08,symmetricX:!0,sdf:(n,e,t)=>{const i=sn(n,e,t,0,0,-.96,-.48,.92),s=bt(n,e,t,0,-.14,-.12,.72,.56,.8),r=ve(n,e,t,0,.4,.34,.44,.36,.52),o=ve(n,e,t,0,.32,.9,.3,.24,.24),a=nn(n,e,t,0,.96,.26,.26),l=nn(n,e,t,-.44,.72,.08,.18),c=nn(n,e,t,.44,.72,.08,.18);return Math.min(i,s,r,o-.1,a-.22,l-.12,c-.12)}},boba_tea:{core:[0,-.18,0],refScale:.98,symmetricX:!1,sdf:(n,e,t)=>{const i=vt(n,e,t,0,0,-.96,.36,.54,.74),s=sn(n,e,t,0,0,.32,.54,.88),r=bt(n,e,t,0,.5,0,.66,.34,.66),o=sn(n,e,t,.1,0,.56,1.38,.18),a=ve(n,e,t,.26,1.28,0,.22,.14,.16);return Math.min(i,s-.12,r,o-.2,a-.16)}},matcha_cake:{core:[0,-.1,0],refScale:1.04,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.84,0,.92,.16,.78),s=ve(n,e,t,0,-.12,0,.72,.62,.6),r=ve(n,e,t,0,.44,0,.78,.16,.66),o=nn(n,e,t,0,.72,0,.38),a=vt(n,e,t,0,0,.86,1.3,.28,.06);return Math.min(i,s,r-.08,o,a-.22)}},taiyaki:{core:[0,0,0],refScale:1,symmetricX:!1,sdf:(n,e,t)=>{const i=bt(n,e,t,0,0,.1,.42,.66,.84),s=nn(n,e,t,0,.04,.78,.38),r=ve(n,e,t,0,.72,.02,.18,.28,.44),o=ve(n,e,t,0,-.68,-.04,.18,.22,.32),a=ve(n,e,t,0,.36,-.88,.2,.34,.32),l=ve(n,e,t,0,-.34,-.88,.2,.32,.32);return Math.min(i,s,r-.14,o-.1,a-.18,l-.18)}},sushi_roll:{core:[0,-.08,0],refScale:1.04,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.46,0,.82,.38,.56),s=ve(n,e,t,0,.04,0,.64,.36,.48),r=vt(n,e,t,0,0,.24,1.02,.62,.16),o=ve(n,e,t,0,-.58,0,.88,.26,.62),a=ve(n,e,t,0,.96,.06,.34,.18,.22);return Math.min(i,s,r,o-.08,a-.18)}},pudding_cup:{core:[0,-.08,0],refScale:1.02,symmetricX:!0,sdf:(n,e,t)=>{const i=sn(n,e,t,0,0,-.92,-.72,.96),s=vt(n,e,t,0,0,-.74,.52,.78,.58),r=sn(n,e,t,0,0,.34,.62,.64),o=bt(n,e,t,0,.68,0,.36,.22,.36),a=nn(n,e,t,0,.98,0,.26),l=sn(n,e,t,.08,0,1.12,1.4,.1);return Math.min(i,s,r-.08,o,a-.2,l-.15)}},donut_tower:{core:[0,0,0],refScale:1,symmetricX:!0,sdf:(n,e,t)=>{const i=p_(n,e,t,0,0,0,.74,.34),s=ve(n,e,t,0,-1.02,0,.56,.16,.38);return Math.min(i,s)}},handheld_console:{core:[0,-.02,0],refScale:1,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,0,0,.68,.94,.38),s=ve(n,e,t,0,.34,.4,.5,.38,.16),r=ve(n,e,t,-.34,-.44,.44,.2,.2,.16),o=ve(n,e,t,.34,-.38,.44,.18,.18,.16),a=ve(n,e,t,0,.98,0,.56,.14,.28);return Math.min(i,s-.08,r-.12,o-.12,a-.08)}},mini_astronaut:{core:[0,-.08,0],refScale:1.04,symmetricX:!0,sdf:(n,e,t)=>{const i=nn(n,e,t,0,.52,.02,.6),s=ve(n,e,t,-.66,.52,0,.16,.24,.24),r=ve(n,e,t,.66,.52,0,.16,.24,.24),o=ve(n,e,t,0,-.26,0,.5,.48,.42),a=ve(n,e,t,0,-.18,-.58,.42,.48,.28),l=ve(n,e,t,0,-.14,0,.8,.22,.22),c=ve(n,e,t,-.28,-.88,.08,.22,.24,.3),h=ve(n,e,t,.28,-.88,.08,.22,.24,.3);return Math.min(i,s-.12,r-.12,o,a-.12,l-.06,c,h)}},vinyl_bot:{core:[0,.08,0],refScale:1.02,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,.18,0,.78,.6,.56),s=ve(n,e,t,.86,.18,.08,.18,.26,.22),r=ve(n,e,t,-.34,.98,0,.12,.34,.14),o=ve(n,e,t,.34,.98,0,.12,.34,.14),a=nn(n,e,t,-.46,1.24,0,.18),l=nn(n,e,t,.46,1.24,0,.18),c=ve(n,e,t,-.42,-.68,.04,.22,.3,.32),h=ve(n,e,t,.42,-.68,.04,.22,.3,.32);return Math.min(i,s-.12,r-.16,o-.16,a-.14,l-.14,c,h)}},toy_camera:{core:[0,0,-.04],refScale:1.02,symmetricX:!1,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.06,-.08,.88,.66,.46),s=hh(n,e,t,0,-.02,.24,.88,.44),r=ve(n,e,t,-.56,.72,.02,.26,.2,.26),o=ve(n,e,t,.56,.7,0,.2,.16,.22),a=ve(n,e,t,0,-.78,.36,.68,.14,.26);return Math.min(i,s-.18,r-.14,o-.12,a-.12)}},gacha_capsule:{core:[0,-.1,0],refScale:.96,symmetricX:!0,sdf:(n,e,t)=>{const i=sn(n,e,t,0,0,-.76,.44,.56),s=vt(n,e,t,0,0,.38,1.38,.56,.1),r=ve(n,e,t,-.68,-.66,0,.28,.38,.16),o=ve(n,e,t,.68,-.66,0,.28,.38,.16),a=ve(n,e,t,0,-.66,-.68,.16,.38,.28),l=hh(n,e,t,0,.08,.42,.72,.28);return Math.min(i,s-.08,r-.18,o-.18,a-.18,l-.1)}},clock_owl:{core:[0,-.05,0],refScale:1.02,symmetricX:!0,sdf:(n,e,t)=>{const i=bt(n,e,t,0,-.08,.04,.68,.78,.62),s=vt(n,e,t,-.46,.08,.56,1.08,.26,.08),r=vt(n,e,t,.46,.08,.56,1.08,.26,.08),o=ve(n,e,t,0,.26,.74,.18,.16,.24),a=bt(n,e,t,-.74,-.18,0,.2,.44,.38),l=bt(n,e,t,.74,-.18,0,.2,.44,.38),c=ve(n,e,t,0,-.06,-.74,.14,.14,.28),h=ve(n,e,t,0,-.06,-1,.36,.36,.14);return Math.min(i,s-.16,r-.16,o-.12,a-.08,l-.08,c-.14,h-.16)}},sakura_lighthouse:{core:[0,0,0],refScale:.96,symmetricX:!1,sdf:(n,e,t)=>{const i=sn(n,e,t,0,0,-1.02,-.66,.96),s=vt(n,e,t,-.1,0,-.68,.56,.56,.4),r=sn(n,e,t,-.1,0,.48,.68,.58),o=sn(n,e,t,-.1,0,.64,.98,.34),a=vt(n,e,t,-.1,0,.96,1.44,.46,.08),l=nn(n,e,t,.68,-.32,.34,.42);return Math.min(i,s,r-.1,o,a-.14,l-.12)}},spirit_fox:{core:[0,-.1,0],refScale:1,symmetricX:!0,sdf:(n,e,t)=>{const i=bt(n,e,t,0,-.36,.08,.52,.62,.56),s=bt(n,e,t,0,.42,.16,.48,.44,.48),r=ve(n,e,t,0,.3,.72,.2,.18,.32),o=vt(n,e,t,-.36,.1,.76,1.42,.22,.05),a=vt(n,e,t,.36,.1,.76,1.42,.22,.05),l=bt(n,e,t,0,-.02,-.78,.38,.74,.42);return Math.min(i,s,r-.14,o-.2,a-.2,l-.14)}},moon_lantern:{core:[0,.02,0],refScale:1,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.86,0,.74,.22,.74),s=bt(n,e,t,0,0,0,.68,.66,.68),r=ve(n,e,t,0,.64,0,.96,.18,.96),o=vt(n,e,t,0,0,.74,1.38,.68,.1),a=nn(n,e,t,0,1.44,0,.16),l=ve(n,e,t,0,-1.16,0,.16,.24,.16);return Math.min(i,s,r-.12,o-.1,a-.14,l-.1)}},coral_whale:{core:[0,-.08,.05],refScale:1,symmetricX:!0,sdf:(n,e,t)=>{const i=bt(n,e,t,0,-.18,.12,.68,.58,.92),s=ve(n,e,t,-.82,-.44,.2,.3,.16,.28),r=ve(n,e,t,.82,-.44,.2,.3,.16,.28),o=ve(n,e,t,0,.18,-.92,.22,.44,.26),a=ve(n,e,t,0,.6,-1.02,.62,.16,.24),l=ve(n,e,t,0,.74,.26,.18,.42,.18),c=ve(n,e,t,0,1.04,.26,.44,.16,.2);return Math.min(i,s-.14,r-.14,o-.14,a-.18,l-.16,c-.14)}},wind_mill:{core:[0,-.08,-.08],refScale:1.02,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.88,-.12,.84,.22,.76),s=vt(n,e,t,0,-.14,-.76,.68,.62,.44),r=vt(n,e,t,0,-.14,.64,1.18,.56,.12),o=ve(n,e,t,0,.26,.54,.16,.96,.14),a=ve(n,e,t,0,.26,.54,.96,.16,.14),l=ve(n,e,t,0,.26,.4,.24,.24,.3);return Math.min(i,s,r-.1,o-.2,a-.2,l-.16)}},glass_castle:{core:[0,-.12,0],refScale:1.04,symmetricX:!0,sdf:(n,e,t)=>{const i=ve(n,e,t,0,-.44,0,.82,.56,.7),s=vt(n,e,t,0,0,.1,1.54,.44,.08),r=sn(n,e,t,-.68,.54,-.96,.54,.24),o=sn(n,e,t,.68,.54,-.96,.54,.24),a=sn(n,e,t,-.68,-.54,-.96,.7,.24),l=sn(n,e,t,.68,-.54,-.96,.7,.24),c=vt(n,e,t,-.68,.54,.52,.96,.28,.06),h=vt(n,e,t,.68,.54,.52,.96,.28,.06),d=vt(n,e,t,-.68,-.54,.68,1.12,.28,.06),u=vt(n,e,t,.68,-.54,.68,1.12,.28,.06);return m_(Math.min(i,s-.14),Math.min(r,o,a,l,c-.12,h-.12,d-.12,u-.12))}}};function M_(n,e){const t=Math.max(6,Math.floor(e));if(n==="rubber_duck"&&t===18)return g_();if(n==="lucky_cat"&&t===36)return y_();if(n==="boba_tea"&&t===54)return __();const i=v_[n],s=Math.cbrt(t/24)*1.15*i.refScale,r=Math.max(3,Math.ceil(s*2)+1),o=-r,a=r,l={x:Math.round(i.core[0]*s),y:Math.round(i.core[1]*s),z:Math.round(i.core[2]*s)},c=Lt(l.x,l.y,l.z),h=(E,x,v)=>{const R=E/s,U=x/s,D=v/s;let G=i.sdf(R,U,D);i.symmetricX?G+=Math.abs(E)*1e-4+Math.abs(x)*1e-5+Math.abs(v)*1e-6:G+=E*1e-5+x*1e-6+v*1e-7;const V=R-i.core[0],q=U-i.core[1],Z=D-i.core[2],W=Math.sqrt(V*V+q*q+Z*Z);return G+W*.04},d=new Map,u=new Set,f=[],g=E=>{for(let x=0;x<Qt.length;x+=1){const v=Mi[Qt[x]],R=E.x+v[0],U=E.y+v[1],D=E.z+v[2];if(R<o||R>a||U<o||U>a||D<o||D>a)continue;const G=Lt(R,U,D);G===c||d.has(G)||u.has(G)||(u.add(G),f.push({x:R,y:U,z:D,key:G,score:h(R,U,D)}))}};if(n==="donut_tower"){const x={x:Math.max(1,Math.round(.74*s)),y:l.y,z:l.z},v=Lt(x.x,x.y,x.z);v!==c&&(u.add(v),f.push({x:x.x,y:x.y,z:x.z,key:v,score:h(x.x,x.y,x.z)}))}else{let E=null;for(let x=0;x<Qt.length;x+=1){const v=Mi[Qt[x]],R=l.x+v[0],U=l.y+v[1],D=l.z+v[2];if(R<o||R>a||U<o||U>a||D<o||D>a)continue;const G=Lt(R,U,D);if(G===c)continue;const V={x:R,y:U,z:D,key:G,score:h(R,U,D)};(E===null||V.score<E.score)&&(E=V)}E!==null&&(u.add(E.key),f.push(E))}if(f.length===0){const E={x:l.x+1,y:l.y,z:l.z},x=Lt(E.x,E.y,E.z);u.add(x),f.push({x:E.x,y:E.y,z:E.z,key:x,score:0})}for(;d.size<t&&f.length>0;){let E=0,x=f[0].score;for(let U=1;U<f.length;U+=1)f[U].score<x&&(x=f[U].score,E=U);const v=f[E];if(f[E]=f[f.length-1],f.pop(),d.has(v.key)||v.key===c)continue;const R={x:v.x,y:v.y,z:v.z};d.set(v.key,R),g(R)}let y=l.x,m=l.y,p=l.z,S=l.x,M=l.y,_=l.z;for(const E of d.values())E.x<y&&(y=E.x),E.y<m&&(m=E.y),E.z<p&&(p=E.z),E.x>S&&(S=E.x),E.y>M&&(M=E.y),E.z>_&&(_=E.z);const C=[];for(const E of d.values())C.push({x:E.x-y,y:E.y-m,z:E.z-p});const A={x:l.x-y,y:l.y-m,z:l.z-p},T=[S-y+1,M-m+1,_-p+1];return{toyId:n,bounds:T,coreCell:A,cells:C}}const S_={1:"rubber_duck",2:"lucky_cat",3:"boba_tea",5:"space_cat",10:"shiba_bot",15:"cloud_bunny",20:"capy_spa",25:"matcha_cake",30:"taiyaki",35:"sushi_roll",40:"pudding_cup",45:"donut_tower",50:"handheld_console",55:"mini_astronaut",60:"vinyl_bot"},x_=At.filter(n=>n.unlockSource==="campaign").map(n=>n.id),uh=At.filter(n=>n.unlockSource==="daily").map(n=>n.id);function b_(n){return Math.max(6,Math.round(n/3)*3)}function w_(n){const e=S_[n];if(e)return e;const t=At.filter(s=>s.unlockSource==="campaign"&&s.unlockTarget<=n).map(s=>s.id),i=t.length>0?t:x_;return i[(n*3+1)%i.length]}function T_(n,e,t){const i=e.shuffle(po.filter(r=>r!=="cream")),s=i.slice(0,Math.min(n,i.length));return(n>=6||s.length<n)&&s.push("cream"),s.slice(0,n)}function E_(n){const e=Math.max(1,Math.min(Ms,Math.floor(n))),t=e*2654435761^1367130551,i=bo(t);if(e===1)return{levelNumber:1,mode:"campaign",seed:t,toyId:"rubber_duck",targetUnits:18,colorCount:3,palette:["butter","tangerine","sky"],desiredIce:0,desiredTwins:0,desiredMystery:0,desiredTurners:0,difficultyTag:"easy",maxSolverDock:1,interleaveProb:.12,depthBias:.05};if(e===2)return{levelNumber:2,mode:"campaign",seed:t,toyId:"lucky_cat",targetUnits:36,colorCount:4,palette:["tangerine","butter","mint","sky"],desiredIce:0,desiredTwins:0,desiredMystery:0,desiredTurners:0,difficultyTag:"easy",maxSolverDock:2,interleaveProb:.3,depthBias:.18};if(e===3)return{levelNumber:3,mode:"campaign",seed:t,toyId:"boba_tea",targetUnits:54,colorCount:5,palette:["taro","tangerine","mint","butter","sky"],desiredIce:0,desiredTwins:0,desiredMystery:0,desiredTurners:0,difficultyTag:"medium",maxSolverDock:3,interleaveProb:.45,depthBias:.3};const s=e%5,r=Math.floor((e-1)/5),o=Math.min(93,36+r*5);let a=0,l="medium",c=3,h=.42,d=.32;s===4?(a=-9,l="easy",c=1,h=.14,d=.14):s===1?(a=-3,l=e<=11?"easy":"medium",c=3,h=.36,d=.26):s===2?(a=3,l="medium",c=3,h=.48,d=.38):s===3?(a=9,l=e>=18?"hard":"medium",c=e>=18?4:3,h=e>=18?.62:.5,d=.48):(a=6,l=e>=25?"hard":"medium",c=e>=25?4:3,h=e>=25?.58:.44,d=.42);let u=b_(Math.max(27,Math.min(99,o+a)));e===60&&(u=99,l="hard",c=4,h=.65,d=.55);const f=e===hi.ice,g=e===hi.twin,y=e===hi.mystery,m=e===hi.turner;(f||g||y||m)&&(l="medium",c=3,h=.38,d=.28);const p=e<=7?4:e<=16?5:6,S=e<hi.ice?0:f?3:Math.min(Math.floor(u*.14),3+Math.floor(r*.8)),M=e<hi.twin?0:g?3:Math.min(Math.floor(u*.12),3+Math.floor((r-2)*.7)),_=e<hi.mystery?0:y?3:Math.min(Math.floor(u*.12),3+Math.floor((r-4)*.7)),C=e<hi.turner?0:m?3:Math.min(Math.floor(u*.1),2+Math.floor((r-6)*.6));return{levelNumber:e,mode:"campaign",seed:t,toyId:w_(e),targetUnits:u,colorCount:p,palette:T_(p,i),desiredIce:Math.max(0,S),desiredTwins:Math.max(0,M),desiredMystery:Math.max(0,_),desiredTurners:Math.max(0,C),difficultyTag:l,maxSolverDock:c,interleaveProb:h,depthBias:d}}function A_(n){const e=Bu(n),t=bo(e),i=uh[e%uh.length],s=Math.floor((t_-oh)/3),r=oh+t.int(0,s)*3,o=Math.min(12,Math.max(6,Math.floor(r*.09))),a=Math.min(14,Math.max(6,Math.floor(r*.1))),l=t.int(3,6),c=t.int(2,4);return{levelNumber:0,mode:"daily",seed:e,toyId:i,targetUnits:r,colorCount:6,palette:po.slice(),desiredIce:o,desiredTwins:l,desiredMystery:a,desiredTurners:c,difficultyTag:"daily_hell",maxSolverDock:4,interleaveProb:.86,depthBias:.72}}function dh(n,e,t,i){const s=[];for(let r=0;r<Qt.length;r+=1){const o=Qt[r];Gi(n,o,e,t,i)===null&&s.push(o)}return s}function fh(n,e){let t=0;for(let i=0;i<Qt.length;i+=1){const s=Mi[Qt[i]];e.has(Lt(n.x+s[0],n.y+s[1],n.z+s[2]))||(t+=1)}return t}function C_(n,e,t,i,s){const r=new Map,o=new Map,a=new Map;for(let y=0;y<n.length;y+=1){const m=n[y],p=Lt(m.x,m.y,m.z),S=`cell_${p}`;r.set(p,m),o.set(p,S),a.set(p,S)}const l=new Map,c=new Map;for(const[y,m]of r.entries()){const p=`cell_${y}`;l.set(y,dh(m,a,e,p).length>0),c.set(y,fh(m,a))}const h=[];let d=0;const u=(e[0]-1)*.5,f=(e[1]-1)*.5,g=(e[2]-1)*.5;for(;r.size>0;){const y=[];for(const[A,T]of r.entries()){const E=`cell_${A}`,x=dh(T,o,e,E);if(x.length===0)continue;const v=(T.x-u)*(T.x-u)+(T.y-f)*(T.y-f)+(T.z-g)*(T.z-g),U=fh(T,o)*1.4+v*.3,G=(h.length<3&&(l.get(A)??!1)?20:0)+U*(1-i)-U*i*.5+s.range(0,2.2);y.push({key:A,cell:T,dirs:x,weight:G})}if(y.length===0){const A=r.entries().next().value,[T,E]=A;r.delete(T),o.delete(T),h.push({cells:[E],escapeDir:"py",isTwin:!1,peelStep:h.length,initialClear:!0,initialExposedFaces:c.get(T)??1});continue}let m=!1;if(d<t&&r.size>=2&&(r.size<=(t-d)*4||s.chance(.45))){const T=s.shuffle(y);for(let E=0;E<T.length&&!m;E+=1){const x=T[E],v=s.shuffle(Qt);for(let R=0;R<v.length&&!m;R+=1){const U=Mi[v[R]],D=Lt(x.cell.x+U[0],x.cell.y+U[1],x.cell.z+U[2]),G=r.get(D);if(!G)continue;const V=x.key,q=o.get(V),Z=o.get(D);o.set(V,"__twin__"),o.set(D,"__twin__");const W=[];for(let re=0;re<Qt.length;re+=1){const ie=Qt[re];if(Gi(x.cell,ie,o,e,"__twin__")!==null)continue;Gi(G,ie,o,e,"__twin__")===null&&W.push(ie)}if(W.length>0){const re=W.filter(Me=>Me!==v[R]&&!(v[R]==="px"&&Me==="nx"||v[R]==="nx"&&Me==="px"||v[R]==="py"&&Me==="ny"||v[R]==="ny"&&Me==="py"||v[R]==="pz"&&Me==="nz"||v[R]==="nz"&&Me==="pz")),ie=s.pick(re.length>0?re:W);r.delete(V),r.delete(D),o.delete(V),o.delete(D);const me=a.get(V),Fe=a.get(D);a.set(V,"__t_init__"),a.set(D,"__t_init__");const Ye=Gi(x.cell,ie,a,e,"__t_init__")===null&&Gi(G,ie,a,e,"__t_init__")===null;a.set(V,me),a.set(D,Fe);const Y=c.get(V)??0,ee=c.get(D)??0;h.push({cells:[x.cell,G],escapeDir:ie,isTwin:!0,peelStep:h.length,initialClear:Ye,initialExposedFaces:Math.max(Y,ee)}),d+=1,m=!0}else o.set(V,q),o.set(D,Z)}}}if(m)continue;let p=0,S=y[0].weight;for(let A=1;A<y.length;A+=1)y[A].weight>S&&(S=y[A].weight,p=A);const M=y[p];r.delete(M.key),o.delete(M.key);const _=s.pick(M.dirs),C=Gi(M.cell,_,a,e,a.get(M.key))===null;h.push({cells:[M.cell],escapeDir:_,isTwin:!1,peelStep:h.length,initialClear:C||(l.get(M.key)??!1),initialExposedFaces:c.get(M.key)??1})}return h}function R_(n,e,t,i,s){const r=n.length,o=r/un,a=e.length,l=new Map,c=Math.floor(o/a),h=o%a,d=e.slice();for(let T=0;T<d.length;T+=1)l.set(d[T],c+(T<h?1:0));const u=new Map;for(const[T,E]of l.entries())E>0&&u.set(T,E);const f=[],g=[],y=[],m=()=>{const T=[];for(const[E,x]of u.entries())x>0&&T.push(E);return T},p=()=>{const T=m();if(T.length===0)return!1;const E=new Set(g.map(U=>U.color)),x=T.filter(U=>!E.has(U)),v=x.length>0?x:T;let R;if(i<.5){const U=v.filter(D=>y.includes(D));R=U.length>0&&s.chance(.55)?s.pick(U):s.pick(v)}else R=s.pick(v);return u.set(R,(u.get(R)??1)-1),f.push(R),g.push({color:R,filled:0}),!0},S=()=>{let T=!0;for(;T;){T=!1;for(let E=g.length-1;E>=0;E-=1)g[E].filled>=un&&(g.splice(E,1),p(),T=!0);for(let E=0;E<y.length;E+=1){const x=y[E],v=g.findIndex(R=>R.color===x&&R.filled<un);if(v!==-1){y.splice(E,1),g[v].filled+=1,T=!0;break}}}},M=T=>{let x=(u.get(T)??0)*un;for(let v=0;v<g.length;v+=1)g[v].color===T&&(x+=un-g[v].filled);for(let v=0;v<y.length;v+=1)y[v]===T&&(x-=1);return x};p(),p();const _=new Array(r),C=f[0];let A=0;for(let T=0;T<r;T+=1){if(n[T].initialClear&&T<6&&A<2&&M(C)>0){const D=C;_[T]=D,A+=1;const G=g.findIndex(V=>V.color===D&&V.filled<un);G!==-1?g[G].filled+=1:y.push(D),S();continue}const E=[];for(let D=0;D<g.length;D+=1){const G=g[D].color;M(G)>0&&E.push(G)}const x=[];for(let D=0;D<d.length;D+=1){const G=d[D];!g.some(V=>V.color===G)&&M(G)>0&&x.push(G)}let v;y.length<Math.min(4,t)&&x.length>0&&(E.length===0||s.chance(i))?v=s.pick(x):E.length>0?v=s.pick(E):x.length>0?v=s.pick(x):v=d.find(D=>M(D)>0)??d[0],_[T]=v;const U=g.findIndex(D=>D.color===v&&D.filled<un);U!==-1?g[U].filled+=1:y.push(v),S()}return{colors:_,boxQueue:f}}function P_(n,e,t){if(e.length===0)return;const i=e[0],s=new Map;for(let c=0;c<n.length;c+=1){const h=n[c];for(let d=0;d<h.cells.length;d+=1)s.set(Lt(h.cells[d].x,h.cells[d].y,h.cells[d].z),h.id)}const r=n.filter(c=>c.color===i&&c.kind!=="ice"&&Rn(c,s,t)===null);if(r.length>=2)return;const o=n.filter(c=>c.color!==i&&c.kind!=="ice"&&Rn(c,s,t)===null),a=n.filter(c=>c.color===i&&(c.kind==="ice"||Rn(c,s,t)!==null));let l=2-r.length;for(let c=0;c<Math.min(o.length,a.length)&&l>0;c+=1){const h=o[c],d=a[c],u=h.color;h.color=d.color,d.color=u,l-=1}}function zu(n){const e=bo(n.seed),t=n.targetUnits+n.desiredTwins,i=M_(n.toyId,t);let s=C_(i.cells,i.bounds,n.desiredTwins,n.depthBias,e);const r=s.length%un;if(r!==0){let C=r;for(s=s.filter(A=>C>0&&!A.isTwin?(C-=1,!1):!0);s.length%un!==0&&s.length>0;)s.shift()}const o=s.map((C,A)=>({id:`b_${A}`,kind:C.isTwin?"twin":"normal",color:n.palette[0],direction:C.escapeDir,cells:C.cells,iceRemaining:0,revealed:!0,removed:!1})),a=new Map,l=new Map;for(let C=0;C<o.length;C+=1){const A=o[C];l.set(A.id,C);for(let T=0;T<A.cells.length;T+=1)a.set(Lt(A.cells[T].x,A.cells[T].y,A.cells[T].z),A.id)}const c=o.map((C,A)=>{const T=Ou(C,a);let E=0;for(let x=0;x<T.length;x+=1){const v=l.get(T[x]);v!==void 0&&v<A&&(E+=1)}return E}),{colors:h,boxQueue:d}=R_(s,n.palette,n.maxSolverDock,n.interleaveProb,e),u=new Set,f=[];if(n.desiredIce>0)for(let C=0;C<s.length;C+=1)!s[C].isTwin&&c[C]>=lh&&f.push(C);const g=new Set(e.shuffle(f).slice(0,n.desiredIce));for(const C of g)u.add(C);const y=[];if(n.desiredTurners>0)for(let C=0;C<s.length;C+=1)!s[C].isTwin&&!u.has(C)&&c[C]>=1&&y.push(C);const m=new Set(e.shuffle(y).slice(0,n.desiredTurners));for(const C of m)u.add(C);const p=[];if(n.desiredMystery>0){for(let C=0;C<s.length;C+=1){if(s[C].isTwin||u.has(C))continue;const A=o[C];Rn(A,a,i.bounds)!==null&&s[C].initialExposedFaces<=1&&p.push(C)}if(p.length<n.desiredMystery)for(let C=0;C<s.length;C+=1){if(s[C].isTwin||u.has(C)||p.includes(C))continue;Rn(o[C],a,i.bounds)!==null&&p.push(C)}if(p.length<n.desiredMystery)for(let C=Math.floor(s.length*.35);C<s.length;C+=1)s[C].isTwin||u.has(C)||p.includes(C)||p.push(C)}const S=new Set(e.shuffle(p).slice(0,n.desiredMystery)),M=s.map((C,A)=>{let T=C.isTwin?"twin":"normal",E=0,x=!0,v=C.escapeDir,R;if(g.has(A))T="ice",E=lh;else if(m.has(A)){T="turner",R=Nu(C.escapeDir);const D=(4-c[A]%4)%4;for(let G=0;G<D;G+=1)v=ku(v,R)}else S.has(A)&&(T="mystery",x=!1);return{id:`b_${A}`,kind:T,color:h[A],direction:v,cells:C.cells,iceRemaining:E,revealed:x,...R?{turnAxis:R}:{},removed:!1}});return P_(M,d,i.bounds),{id:n.mode==="daily"?`daily_${n.seed.toString(16)}`:`main_${n.levelNumber}`,levelNumber:n.levelNumber,mode:n.mode,seed:n.seed,toyId:n.toyId,bounds:i.bounds,coreCell:i.coreCell,blocks:M,boxQueue:d,difficultyTag:n.difficultyTag}}function ph(n){const e=E_(n);return zu(e)}function F_(n){const e=A_(n);return zu(e)}const I_=2,mh=2;function ys(n){return{id:n.id,kind:n.kind,color:n.color,direction:n.direction,cells:n.cells.map(e=>({x:e.x,y:e.y,z:e.z})),iceRemaining:n.iceRemaining,revealed:n.revealed,...n.turnAxis?{turnAxis:n.turnAxis}:{},removed:n.removed}}function Gu(){return{tangerine:0,mint:0,butter:0,sky:0,cream:0,taro:0}}function pa(n){const e=Gu();for(let t=0;t<po.length;t+=1){const i=po[t];e[i]=n[i]??0}return e}class gh{constructor(e){this.blueprint=e,this.blocks=e.blocks.map(ys),this.boxQueue=e.boxQueue.slice(),this.activeBoxes=[],this.dock=[],this.trayReserve=[],this.activeBoxSlots=jy,this.dockSlots=Qy,this.pendingHammerDeduct=Gu(),this.undoStack=[],this.revealedMysteryIds=new Set,this.nextBoxSerial=1,this.status="playing",this.removedUnits=this.blocks.filter(t=>t.removed).length,this.combo=0,this.comboTimerSec=0,this.elapsedSec=0,this.xrayRemainingSec=0,this.hammerMode=!1,this.revivesUsed=0,this.extraSlotUsed=!1,this.extraBoxUsed=!1;for(let t=0;t<this.blocks.length;t+=1){const i=this.blocks[t];i.kind==="mystery"&&i.revealed&&this.revealedMysteryIds.add(i.id)}this.fillActiveBoxes()}tick(e){!(e>0)||!Number.isFinite(e)||this.status==="playing"&&(this.elapsedSec+=e,this.xrayRemainingSec>0&&(this.xrayRemainingSec=Math.max(0,this.xrayRemainingSec-e)),this.comboTimerSec>0&&(this.comboTimerSec=Math.max(0,this.comboTimerSec-e),this.comboTimerSec===0&&(this.combo=0)))}setHammerMode(e){this.hammerMode=this.status==="playing"?e:!1}tapBlock(e){if(this.status!=="playing")return[];if(this.hammerMode)return this.useHammer(e);const t=this.blocks.find(a=>a.id===e);if(!t||t.removed)return[];if(t.kind==="ice"&&t.iceRemaining>0)return[{type:"blocked",blockId:t.id,blockerId:t.id}];const i=Fi(this.blocks),s=Rn(t,i,this.blueprint.bounds);if(s!==null)return[{type:"blocked",blockId:t.id,blockerId:s}];this.pushSnapshot();const r=[];t.removed=!0,this.removedUnits+=1,t.kind==="mystery"&&!t.revealed&&(t.revealed=!0,this.revealedMysteryIds.add(t.id));const o=this.activeBoxes.findIndex(a=>a.color===t.color&&a.filled<a.capacity);return o!==-1?(this.activeBoxes[o].filled+=1,this.combo+=1,this.comboTimerSec=I_,r.push({type:"launch_to_box",blockId:t.id,color:t.color,boxIndex:o,combo:this.combo})):(this.dock.push(t.color),this.combo=0,this.comboTimerSec=0,r.push({type:"launch_to_dock",blockId:t.id,color:t.color,dockIndex:this.dock.length-1})),this.applyAdjacentRemovalEffects(t,i,r),this.updateRevealedMysteries(r),this.cascadeBoxesAndDock(r),this.evaluateEndState(r),r}useHammer(e){if(this.hammerMode=!1,this.status!=="playing")return[];const t=this.blocks.find(o=>o.id===e);if(!t||t.removed)return[];this.pushSnapshot();const i=[],s=Fi(this.blocks);t.removed=!0,this.removedUnits+=1,t.kind==="mystery"&&!t.revealed&&(t.revealed=!0,this.revealedMysteryIds.add(t.id)),i.push({type:"hammer_break",blockId:t.id,color:t.color});const r=this.activeBoxes.findIndex(o=>o.color===t.color&&o.filled<o.capacity);if(r!==-1)this.activeBoxes[r].filled+=1,this.activeBoxes[r].hammerDeduct+=1;else if(this.pendingHammerDeduct[t.color]+=1,this.pendingHammerDeduct[t.color]>=un){const o=this.boxQueue.indexOf(t.color);o!==-1&&(this.boxQueue.splice(o,1),this.pendingHammerDeduct[t.color]-=un)}return this.applyAdjacentRemovalEffects(t,s,i),this.updateRevealedMysteries(i),this.cascadeBoxesAndDock(i),this.evaluateEndState(i),i}useMagnet(){if(this.status!=="playing")return[];if(this.activeBoxes.length===0)return[];const e=this.activeBoxes[0],t=e.color,i=e.filled,s=e.capacity-i;if(s<=0)return[];this.pushSnapshot();const r=[],o=[];let a=s;for(;a>0;){const d=this.dock.indexOf(t);if(d===-1)break;this.dock.splice(d,1),e.filled+=1,a-=1}for(;a>0;){const d=this.trayReserve.indexOf(t);if(d===-1)break;this.trayReserve.splice(d,1),e.filled+=1,a-=1}const l=Fi(this.blocks),c=this.blocks.filter(d=>!d.removed&&d.color===t).sort((d,u)=>{const f=d.kind==="ice"&&d.iceRemaining>0||Rn(d,l,this.blueprint.bounds)!==null?1:0;return(u.kind==="ice"&&u.iceRemaining>0||Rn(u,l,this.blueprint.bounds)!==null?1:0)-f}),h=[];for(let d=0;d<c.length&&a>0;d+=1){const u=c[d];u.removed=!0,this.removedUnits+=1,u.kind==="mystery"&&!u.revealed&&(u.revealed=!0,this.revealedMysteryIds.add(u.id)),e.filled+=1,a-=1,o.push(u.id),h.push(u)}if(e.filled===i)return this.undoStack.pop(),[];r.push({type:"magnet_pull",blockIds:o,boxIndex:0,color:t});for(let d=0;d<h.length;d+=1){const u=h[d];this.applyAdjacentRemovalEffects(u,l,r)}return this.updateRevealedMysteries(r),this.cascadeBoxesAndDock(r),this.evaluateEndState(r),r}useXray(e=pl){if(this.status!=="playing")return[];const t=Math.max(1,e);return this.xrayRemainingSec=Math.max(this.xrayRemainingSec,t),[{type:"xray_start",durationSec:t}]}useReviveClear3(){if(this.status!=="dock_full")return[];if(this.revivesUsed>=mh||this.dock.length===0)return[];const e=Math.min(n_,this.dock.length),t=this.dock.splice(0,e);for(let s=0;s<t.length;s+=1)this.trayReserve.push(t[s]);this.revivesUsed+=1,this.status="playing";const i=[{type:"revive_clear3",movedCount:e}];return this.cascadeBoxesAndDock(i),this.evaluateEndState(i),i}useExtraSlot(){return this.extraSlotUsed||this.dockSlots>=kn?[]:(this.extraSlotUsed=!0,this.dockSlots=kn,this.status==="dock_full"&&this.dock.length<this.dockSlots&&(this.status="playing"),[{type:"extra_slot",dockSlots:this.dockSlots}])}useExtraBox(){if(this.extraBoxUsed||this.activeBoxSlots>=Vi)return[];this.extraBoxUsed=!0,this.activeBoxSlots=Vi;const e=[{type:"extra_box",activeBoxSlots:this.activeBoxSlots}];return this.fillActiveBoxes(),this.cascadeBoxesAndDock(e),this.status==="dock_full"&&this.dock.length<this.dockSlots&&(this.status="playing"),this.evaluateEndState(e),e}undo(){if(this.undoStack.length===0)return!1;const e=this.undoStack.pop();return this.blocks=e.blocks.map(t=>{const i=ys(t);return i.kind==="mystery"&&this.revealedMysteryIds.has(i.id)&&(i.revealed=!0),i}),this.activeBoxes=e.activeBoxes.map(t=>({id:t.id,color:t.color,filled:t.filled,capacity:t.capacity,hammerDeduct:e.hammerDeductByBoxId[t.id]??0})),this.boxQueue=e.boxQueue.slice(),this.dock=e.dock.slice(),this.trayReserve=e.trayReserve.slice(),this.activeBoxSlots=Math.max(this.activeBoxSlots,e.activeBoxSlots),this.dockSlots=Math.max(this.dockSlots,e.dockSlots),this.pendingHammerDeduct=pa(e.pendingHammerDeduct),this.removedUnits=e.removedUnits,this.status=e.status,this.combo=e.combo,this.comboTimerSec=0,this.hammerMode=!1,this.revivesUsed=e.revivesUsed,this.extraSlotUsed=this.extraSlotUsed||e.extraSlotUsed,this.extraBoxUsed=this.extraBoxUsed||e.extraBoxUsed,this.activeBoxes.length<this.activeBoxSlots&&this.boxQueue.length>0&&this.fillActiveBoxes(),!0}getHintBlockId(){if(this.status!=="playing")return null;const e=Fi(this.blocks),t=this.blocks.filter(i=>!i.removed&&!(i.kind==="ice"&&i.iceRemaining>0)&&Rn(i,e,this.blueprint.bounds)===null);if(t.length===0)return null;for(let i=0;i<this.activeBoxes.length;i+=1){const s=this.activeBoxes[i],r=t.find(o=>o.color===s.color);if(r)return r.id}return t[0].id}isBlockExposed(e){const t=this.blocks.find(s=>s.id===e);if(!t||t.removed)return!1;const i=Fi(this.blocks);return ch(t,i,this.blueprint.bounds)}isBlockClear(e){const t=this.blocks.find(s=>s.id===e);if(!t||t.removed||t.kind==="ice"&&t.iceRemaining>0)return!1;const i=Fi(this.blocks);return Rn(t,i,this.blueprint.bounds)===null}getBlock(e){const t=this.blocks.find(i=>i.id===e);return t?ys(t):void 0}getActiveBlocks(){return this.blocks.filter(e=>!e.removed).map(ys)}getViewState(){const e=this.blocks.length,t=Math.max(0,e-this.removedUnits),i=e===0?100:Math.min(100,Math.round(this.removedUnits/e*100));return{levelId:this.blueprint.id,levelNumber:this.blueprint.levelNumber,mode:this.blueprint.mode,toyId:this.blueprint.toyId,bounds:this.blueprint.bounds,coreCell:{...this.blueprint.coreCell},difficultyTag:this.blueprint.difficultyTag,status:this.status,blocks:this.blocks.map(ys),activeBoxes:this.activeBoxes.map(s=>({id:s.id,color:s.color,filled:s.filled,capacity:s.capacity,hammerDeduct:s.hammerDeduct})),activeBoxSlots:this.activeBoxSlots,dockSlots:this.dockSlots,boxQueue:this.boxQueue.slice(),remainingBoxCount:this.boxQueue.length,dock:this.dock.slice(),trayReserve:this.trayReserve.slice(),pendingHammerDeduct:pa(this.pendingHammerDeduct),revealedMysteryIds:Array.from(this.revealedMysteryIds),undoDepth:this.undoStack.length,canUndo:this.undoStack.length>0,revivesUsed:this.revivesUsed,canRevive:this.status==="dock_full"&&this.revivesUsed<mh&&this.dock.length>0,extraSlotUsed:this.extraSlotUsed,extraBoxUsed:this.extraBoxUsed,hammerMode:this.hammerMode,xrayRemainingSec:this.xrayRemainingSec,xrayActive:this.xrayRemainingSec>0,combo:this.combo,elapsedSec:this.elapsedSec,totalUnits:e,removedUnits:this.removedUnits,remainingUnits:t,progressPct:i}}pushSnapshot(){const e={};for(let i=0;i<this.activeBoxes.length;i+=1)e[this.activeBoxes[i].id]=this.activeBoxes[i].hammerDeduct;const t={blocks:this.blocks.map(ys),activeBoxes:this.activeBoxes.map(i=>({id:i.id,color:i.color,filled:i.filled,capacity:i.capacity})),boxQueue:this.boxQueue.slice(),dock:this.dock.slice(),trayReserve:this.trayReserve.slice(),activeBoxSlots:this.activeBoxSlots,dockSlots:this.dockSlots,revealedMysteryIds:Array.from(this.revealedMysteryIds),hammerDeductByBoxId:e,pendingHammerDeduct:pa(this.pendingHammerDeduct),removedUnits:this.removedUnits,status:this.status,combo:this.combo,revivesUsed:this.revivesUsed,extraSlotUsed:this.extraSlotUsed,extraBoxUsed:this.extraBoxUsed};for(this.undoStack.push(t);this.undoStack.length>e_;)this.undoStack.shift()}createBoxFromColor(e){const t=Math.min(un,this.pendingHammerDeduct[e]??0);return this.pendingHammerDeduct[e]=Math.max(0,(this.pendingHammerDeduct[e]??0)-t),{id:`box_${this.nextBoxSerial++}`,color:e,filled:t,capacity:un,hammerDeduct:t}}popNextQueueColor(e){if(this.boxQueue.length===0)return null;const t=new Set(this.boxQueue);let i=0;if(t.size>=2){const r=this.boxQueue.findIndex(o=>!e.has(o));r!==-1&&(i=r)}else{const r=this.boxQueue.findIndex(o=>!e.has(o));r!==-1&&(i=r)}const[s]=this.boxQueue.splice(i,1);return s}fillActiveBoxes(){for(;this.activeBoxes.length<this.activeBoxSlots&&this.boxQueue.length>0;){const e=new Set(this.activeBoxes.map(s=>s.color)),t=this.popNextQueueColor(e);if(t===null)break;const i=this.createBoxFromColor(t);this.activeBoxes.push(i)}}replaceBoxAt(e){const t=new Set;for(let s=0;s<this.activeBoxes.length;s+=1)s!==e&&t.add(this.activeBoxes[s].color);const i=this.popNextQueueColor(t);i!==null?this.activeBoxes[e]=this.createBoxFromColor(i):this.activeBoxes.splice(e,1)}applyAdjacentRemovalEffects(e,t,i){const s=Ou(e,t);for(let r=0;r<s.length;r+=1){const o=this.blocks.find(a=>a.id===s[r]);if(!(!o||o.removed)){if(o.kind==="ice"&&o.iceRemaining>0)o.iceRemaining-=1,i.push({type:"ice_crack",blockId:o.id,remaining:o.iceRemaining});else if(o.kind==="turner"){const a=o.turnAxis??Nu(o.direction);o.direction=ku(o.direction,a),i.push({type:"turner_rotate",blockId:o.id,direction:o.direction})}}}}updateRevealedMysteries(e){const t=Fi(this.blocks);for(let i=0;i<this.blocks.length;i+=1){const s=this.blocks[i];s.removed||s.kind!=="mystery"||s.revealed||ch(s,t,this.blueprint.bounds)&&(s.revealed=!0,this.revealedMysteryIds.add(s.id),e.push({type:"mystery_reveal",blockId:s.id,color:s.color}))}}cascadeBoxesAndDock(e){let t=!0;for(;t;){t=!1;for(let i=0;i<this.activeBoxes.length;i+=1){const s=this.activeBoxes[i];if(s.filled>=s.capacity){e.push({type:"box_complete",boxIndex:i,color:s.color}),this.replaceBoxAt(i),t=!0;break}}if(!t){if(this.activeBoxes.length<this.activeBoxSlots&&this.boxQueue.length>0){this.fillActiveBoxes(),t=!0;continue}for(let i=0;i<this.dock.length;i+=1){const s=this.dock[i],r=this.activeBoxes.findIndex(o=>o.color===s&&o.filled<o.capacity);if(r!==-1){this.dock.splice(i,1),this.activeBoxes[r].filled+=1,e.push({type:"dock_auto_drain",dockIndex:i,boxIndex:r,color:s}),t=!0;break}}if(!t)for(let i=0;i<this.trayReserve.length;i+=1){const s=this.trayReserve[i],r=this.activeBoxes.findIndex(o=>o.color===s&&o.filled<o.capacity);if(r!==-1){this.trayReserve.splice(i,1),this.activeBoxes[r].filled+=1,e.push({type:"dock_auto_drain",dockIndex:-1,boxIndex:r,color:s}),t=!0;break}}}}}evaluateEndState(e){if(this.removedUnits>=this.blocks.length&&this.dock.length===0&&this.trayReserve.length===0){this.status="won";const i=this.blueprint.mode==="daily"?180:Math.min(200,30+this.blueprint.levelNumber*2);e.push({type:"win",toyId:this.blueprint.toyId,elapsedSec:Math.round(this.elapsedSec*10)/10,starCoinsEarned:i});return}this.dock.length>=this.dockSlots&&(this.status="dock_full",e.push({type:"dock_full"}))}}function Ln(n,e,t){return Math.max(e,Math.min(t,n))}function Qr(n,e,t){return{x:(n.x+n.w*.5)/Math.max(1,e),y:(n.y+n.h*.5)/Math.max(1,t)}}function D_(n,e,t,i){return n<i&&e>t}const ma=[{filter:"all",label:"全部"},{filter:"pets",label:"萌宠"},{filter:"food",label:"美食"},{filter:"retro",label:"复古"},{filter:"diorama",label:"奇观"}],L_=["undo","magnet","hammer","xray"];function ga(n,e){const t=Math.max(240,n.width),i=Math.max(360,n.height),s=Ln(n.safeTop||0,0,i*.2),r=Ln(n.safeBottom||0,0,i*.15),o=n.capsuleRect,a=t>i*.72,l=a?Math.min(t,Math.max(392,Math.round(i*.58))):t,c=Math.round((t-l)*.5),h=c+l,d=Math.max(320,i-s-r),u=Ln(Math.min(l/390,d/760),.72,1.14),f=Math.round(Ln(l*.042,12,20)),g=o&&o.width>0&&o.height>0,y=g?o.left:t,m=g?o.bottom:s,p=g?o.top:s+8,S=(we,b)=>{const I=h-f;return g&&D_(we-4,b+4,p,m)?Math.min(I,y-10):I},M=Math.round(32*u),_=g&&!a?Math.max(s+6,Math.round(p+(o.height-M)*.5)):Math.max(s+Math.round(12*u),g&&h>y?p:0),C=S(_,_+M),A=Math.max(150,C-(c+f)),T=Math.min(Math.round(202*u),A),E={x:c+f,y:_,w:T,h:M},x=Math.round(70*u),v={x:E.x+x+Math.round(6*u),y:_+Math.round(7*u),w:Math.max(54,T-x-Math.round(16*u)),h:Math.round(18*u)},R={x:c+f,y:_,w:Math.min(Math.round(128*u),A),h:M},U=Math.max(_+M+Math.round(8*u),g&&h>y?m+Math.round(6*u):0),D=Math.round(28*u),G=Math.round(88*u),V={x:c+f,y:U,w:G,h:D},q=Math.round(6*u),Z=Math.round(Ln((l-f*2-G-16-q*3)/4,42,56)),W=Z*4+q*3,re=Math.max(V.x+V.w+Math.round(8*u),h-f-W),ie={x:re,y:U,w:Z,h:D},me={x:re+(Z+q),y:U,w:Z,h:D},Fe={x:re+(Z+q)*2,y:U,w:Z,h:D},Ye={x:re+(Z+q)*3,y:U,w:Z,h:D},Y=Math.round(12*u),ee=U+D+Y,Me=Math.round(14*u),le=Math.round(Ln((l-f*2-Me*2)/3.42,62,86*u)),De=e.activeBoxSlots>=Vi||e.extraBoxCanUnlock||e.activeBoxes.length>=3?3:2,He=De*le+(De-1)*Me,st=Math.round(c+(l-He)*.5),Ge=[];for(let we=0;we<Vi;we++){const b=Math.min(we,De-1);Ge.push({x:st+b*(le+Me),y:ee,w:le,h:le})}const ot=Math.round(Math.min(l-f*2,184*u)),N=Math.round(28*u),Mt={x:Math.round(c+(l-ot)*.5),y:ee+le+Math.round(8*u),w:ot,h:N},Ve=Math.round(Ln(27*u,21,30)),Ie=Math.round(20*u),ce=r+Math.round(10*u),Le=Ve*2+Ie,he=i-ce-Ie-Ve,P=Math.min(l-f*2,Math.round(332*u)),w=P/4,H=c+(l-P)*.5+w*.5,j=L_.map((we,b)=>{const I=Math.round(H+b*w);return{id:we,cx:I,cy:he,radius:Ve,labelY:he+Ve+Math.round(14*u),rect:{x:I-Ve-6,y:he-Ve-4,w:(Ve+6)*2,h:Le+4}}}),Q=e.dockSlots>=kn||e.extraSlotCanUnlock?kn:5,$=Math.round(14*u),Re=Math.round(10*u),pe=Math.round(9*u),xe=Math.round(7*u),tt=l-f*2,se=Math.floor((tt-Re*2-xe*(Q-1))/Q),Se=Math.round(Ln(se,38,52*u)),Be=Q*Se+(Q-1)*xe+Re*2,Oe=Se+pe*2,Ee=Math.round(c+(l-Be)*.5),je=Math.round(he-Ve-$-Oe),ze={x:Ee,y:je,w:Be,h:Oe},at=[];for(let we=0;we<kn;we++){const b=Math.min(we,Q-1);at.push({x:Ee+Re+b*(Se+xe),y:je+pe,w:Se,h:Se})}const k=Math.round(Ln(22*u,18,26)),ue=Math.round(ze.x+ze.w-k-2),X=Math.round(ze.y-k-Math.round(10*u)),J={cx:ue,cy:X,r:k,rect:{x:ue-k,y:X-k,w:k*2,h:k*2}},_e=Math.round(30*u),ge=Math.max(150,ue-k-(ze.x+8)),We=Math.min(Math.round(238*u),ge),dt={x:Math.round(ze.x+4),y:Math.round(X-_e*.5),w:We,h:_e},Ft=Math.round(52*u),rt={x:dt.x+dt.w-Ft-4,y:dt.y+4,w:Ft,h:dt.h-8},Zt=e.sidebarAvailable&&!e.hammerAiming&&e.xrayRemainingSec<=0?{x:ze.x,y:Math.round(X-Math.round(18*u)),w:Math.round(Math.min(138*u,ge)),h:Math.round(34*u)}:null,xn=e.trayReserve.length>0?Mt.y+Mt.h+8:ee+le+10,Os=Math.round(Math.min(l-f*2,268*u)),Sr={x:Math.round(c+(l-Os)*.5),y:xn,w:Os,h:Math.round(28*u)},bn=ee+le+Math.round(12*u),zs=Math.max(bn+120,J.rect.y-6),Gs={x:c+f,y:bn,w:l-f*2,h:zs-bn};let ti=null,en=null,It=null,Fn=null,ni=null;if(e.screen==="dock_full"){const we=Math.round(Math.min(l-f*2,344*u)),b=!!(e.dockFull?.canExpandSlot??e.extraSlotCanUnlock),I=Math.round(Math.min(d-36,(b?404:344)*u)),O=Math.round(c+(l-we)*.5),z=Math.round(s+(d-I)*.5),L={x:O,y:z,w:we,h:I},te=Math.round(32*u),ne={x:O+we-te-10,y:z+10,w:te,h:te},oe=O+Math.round(22*u),de=we-Math.round(44*u),Te=Math.round(48*u),Ae=Math.round(40*u),ae=e.dockFull?.revivesLeft??Math.max(0,e.revivesMax-e.revivesUsed),ke=[];let Xe=z+I-Math.round(20*u)-Ae;ke.push({id:"dock_restart",rect:{x:oe,y:Xe,w:de,h:Ae},label:"重新开始",action:{type:"restart_level"},variant:"outline"}),b&&(Xe-=Math.round(10*u)+Ae,ke.push({id:"dock_extra_slot",rect:{x:oe,y:Xe,w:de,h:Ae},label:"看视频解锁第 6 槽",action:{type:"unlock_extra_slot"},variant:"secondary"})),Xe-=Math.round(10*u)+Te,ke.push({id:"dock_revive",rect:{x:oe,y:Xe,w:de,h:Te},label:ae>0?"看视频移走 3 格复活":"本局复活已用完",subLabel:ae>0?`剩余 ${ae}/${e.revivesMax}`:void 0,action:{type:"revive_clear3"},variant:"video",disabled:ae<=0}),ti={cardRect:L,closeBtnRect:ne,buttons:ke}}else if(e.screen==="win_unbox"){const we=Math.round(112*u),b=Math.max(s+Math.round(12*u),g&&h>y?m+4:0),I={x:c+f,y:b,w:l-f*2,h:we},O=Math.round(14*u),z=Math.round(10*u),L=Math.round(44*u),te=O*2+L*2+z,ne=i-r-Math.round(14*u)-te,oe={x:c+f,y:ne,w:l-f*2,h:te},de=oe.w-O*2,Te=Math.round(10*u),Ae=Math.round((de-Te)*.5),ae=ne+O,ke=ae+L+z;en={topBannerRect:I,windowRect:{x:c,y:I.y+I.h,w:l,h:Math.max(120,ne-(I.y+I.h))},bottomPanelRect:oe,shareBtnRect:{x:oe.x+O,y:ae,w:Ae,h:L},doubleBtnRect:{x:oe.x+O+Ae+Te,y:ae,w:Ae,h:L},collectBtnRect:{x:oe.x+O,y:ke,w:Ae,h:L},nextBtnRect:{x:oe.x+O+Ae+Te,y:ke,w:Ae,h:L}}}else if(e.screen==="showcase"){const we=Math.round(34*u),b=g&&!a?Math.max(s+6,Math.round(p+(o.height-we)*.5)):Math.max(s+Math.round(12*u),g&&h>y?p:0),I=S(b,b+we),O=we,z={x:c+f,y:b,w:O,h:O},L=z.x+O+Math.round(8*u),te=Math.max(120,Math.min(Math.round(196*u),I-L)),ne={x:L,y:b,w:te,h:we},oe=Math.max(b+we+Math.round(10*u),g&&h>y?m+Math.round(8*u):0),de=Math.round(28*u),Te=Math.round(6*u),Ae=Math.floor((l-f*2-Te*(ma.length-1))/ma.length),ae=ma.map((Ki,br)=>({filter:Ki.filter,label:Ki.label,rect:{x:c+f+br*(Ae+Te),y:oe,w:Ae,h:de}})),ke=e.showcase?.pageCount??1,Xe=Math.round(Ln(152*u,134,168)),lt=i-r-Math.round(10*u)-Xe,gt={x:c+f,y:lt,w:l-f*2,h:Xe},Qe=Math.round(26*u),Ce=Math.round(126*u),xt=ke>1?{x:Math.round(c+(l-Ce)*.5),y:lt-Math.round(6*u)-Qe,w:Ce,h:Qe}:null,et=Qe,ln=xt?{x:xt.x,y:xt.y,w:et+8,h:et}:null,ii=xt?{x:xt.x+xt.w-et-8,y:xt.y,w:et+8,h:et}:null,Vt=oe+de+Math.round(6*u),wi=xt?xt.y-Math.round(6*u):lt-Math.round(6*u),yt=Math.max(140,wi-Vt),Nt={x:c+f,y:Vt,w:l-f*2,h:yt},In=Math.min(Nt.w*.94,Nt.h*.96),tn=Math.round(Nt.x+(Nt.w-In)*.5),Dn=Math.round(Nt.y+(Nt.h-In)*.5),wn=e.showcase?.filter??"all",xr=wn==="all"?At:At.filter(Ki=>Ki.series===wn),Xl=e.showcase?.pageIndex??0,Eo=9,rd=xr.slice(Xl*Eo,Xl*Eo+Eo),Ao=3,od=3,ql=Math.floor(In/Ao),Yl=Math.floor(In/od),ad=rd.map((Ki,br)=>({toyId:Ki.id,rect:{x:tn+br%Ao*ql,y:Dn+Math.floor(br/Ao)*Yl,w:ql,h:Yl}})),$l=Math.round(60*u),ld={x:gt.x+gt.w-Math.round(12*u)-$l,y:gt.y+Math.round(12*u),w:$l,h:Math.round(26*u)},Zl=Math.round(10*u),Co=Math.floor((gt.w-Math.round(24*u)-Zl)*.5),Ro=Math.round(44*u),Kl=gt.y+gt.h-Math.round(10*u)-Ro,Jl={x:gt.x+Math.round(12*u),y:Kl,w:Co,h:Ro},cd={x:Jl.x+Co+Zl,y:Kl,w:Co,h:Ro};It={headerY:b,backBtnRect:z,titlePillRect:ne,filterRects:ae,prevPageRect:ln,nextPageRect:ii,windowRect:Nt,cardRect:gt,shareBtnRect:ld,pagerPillRect:xt,themeARect:Jl,themeBRect:cd,gridRects:ad}}else if(e.screen==="daily_intro"){const we=Math.round(Math.min(l-f*2,344*u)),b=Math.round(Math.min(d-40,396*u)),I=Math.round(c+(l-we)*.5),O=Math.round(s+(d-b)*.5),z={x:I,y:O,w:we,h:b},L=Math.round(32*u),te={x:I+we-L-10,y:O+10,w:L,h:L},ne=I+Math.round(22*u),oe=we-Math.round(44*u),de=Math.round(40*u),Te=Math.round(48*u),Ae={x:ne,y:O+b-Math.round(20*u)-de,w:oe,h:de},ae={x:ne,y:Ae.y-Math.round(10*u)-Te,w:oe,h:Te};Fn={cardRect:z,closeBtnRect:te,buttons:[{id:"daily_start",rect:ae,label:e.daily?.clearedToday?"再次挑战":"立即挑战",action:{type:"daily_start"},variant:"primary"},{id:"daily_share",rect:Ae,label:"分享求助 / 约好友",action:{type:"daily_share"},variant:"outline"}]}}else if(e.screen==="settings"){const we=Math.round(Math.min(l-f*2,348*u)),b=Math.round(Math.min(d-28,476*u)),I=Math.round(c+(l-we)*.5),O=Math.round(s+(d-b)*.5),z={x:I,y:O,w:we,h:b},L=Math.round(32*u),te={x:I+we-L-10,y:O+10,w:L,h:L},ne=e.settings,oe=I+Math.round(20*u),de=we-Math.round(40*u),Te=Math.round(38*u),Ae=Math.round(8*u);let ae=O+Math.round(62*u);const ke=Math.floor((de-Ae*2)/3),Xe=[{id:"set_sound",rect:{x:oe,y:ae,w:ke,h:Te},label:`音效 ${ne?.sound!==!1?"开":"关"}`,action:{type:"settings_toggle_sound"},variant:"chip",active:ne?.sound!==!1},{id:"set_music",rect:{x:oe+ke+Ae,y:ae,w:ke,h:Te},label:`音乐 ${ne?.music!==!1?"开":"关"}`,action:{type:"settings_toggle_music"},variant:"chip",active:ne?.music!==!1},{id:"set_haptic",rect:{x:oe+(ke+Ae)*2,y:ae,w:ke,h:Te},label:`震动 ${ne?.haptic!==!1?"开":"关"}`,action:{type:"settings_toggle_haptic"},variant:"chip",active:ne?.haptic!==!1}];ae+=Te+Math.round(28*u),[{q:"high",label:"高画质"},{q:"medium",label:"均衡"},{q:"low",label:"流畅"}].forEach((Ce,xt)=>{Xe.push({id:`set_q_${Ce.q}`,rect:{x:oe+(ke+Ae)*xt,y:ae,w:ke,h:Te},label:Ce.label,action:{type:"settings_set_quality",quality:Ce.q},variant:"chip",active:(ne?.quality??"high")===Ce.q})}),ae+=Te+Math.round(28*u);const gt=Math.floor((de-Ae)*.5),Qe=ne?.activeTheme??e.theme;Xe.push({id:"set_theme_a",rect:{x:oe,y:ae,w:gt,h:Te},label:"盲盒奶油",action:{type:"settings_theme",theme:"theme_blindbox"},variant:"chip",active:Qe==="theme_blindbox"},{id:"set_theme_b",rect:{x:oe+gt+Ae,y:ae,w:gt,h:Te},label:ne?.unlockedThemes.includes("theme_ceramic")?"木质陶瓷":"木质陶瓷(预览)",action:{type:"settings_theme",theme:"theme_ceramic"},variant:"chip",active:Qe==="theme_ceramic"}),ae+=Te+Math.round(16*u),Xe.push({id:"set_restart",rect:{x:oe,y:ae,w:de,h:Math.round(38*u)},label:"重新开始本关",action:{type:"settings_reset_level"},variant:"outline"}),ne&&ne.privacyAccepted===!1&&Xe.push({id:"set_privacy_ok",rect:{x:oe+de-Math.round(78*u),y:O+b-Math.round(50*u),w:Math.round(78*u),h:Math.round(28*u)},label:"已阅知",action:{type:"settings_accept_privacy"},variant:"primary"}),ni={cardRect:z,closeBtnRect:te,buttons:Xe}}const Hs=en?en.windowRect:It?It.windowRect:Gs,To={boxes:Ge.map(we=>Qr(we,t,i)),dockSlots:at.map(we=>Qr(we,t,i)),reserveTray:Qr(Mt,t,i),stageCenter:Qr(Hs,t,i),viewportRect:Hs},St=[];if(e.screen==="playing"){St.push({id:"nav_showcase",rect:ie,action:{type:"open_showcase"}},{id:"nav_theme",rect:me,action:{type:"toggle_theme_quick"}},{id:"nav_daily",rect:Fe,action:{type:"open_daily"}},{id:"nav_settings",rect:Ye,action:{type:"open_settings"}},{id:"rotate_90",rect:J.rect,action:{type:"rotate_90"},round:!0}),Zt&&St.push({id:"sidebar_claim",rect:Zt,action:{type:"claim_sidebar"}}),e.activeBoxSlots<Vi&&e.extraBoxCanUnlock&&St.push({id:"extra_box",rect:Ge[2],action:{type:"unlock_extra_box"}}),e.dockSlots<kn&&e.extraSlotCanUnlock&&St.push({id:"extra_slot",rect:at[kn-1],action:{type:"unlock_extra_slot"}});for(const we of j)St.push({id:`pu_${we.id}`,rect:we.rect,action:{type:"powerup",id:we.id},round:!1});e.hammerAiming&&St.push({id:"cancel_hammer",rect:rt,action:{type:"cancel_hammer"}})}else if(e.screen==="dock_full"&&ti){St.push({id:"dock_close",rect:ti.closeBtnRect,action:{type:"restart_level"},round:!0});for(const we of ti.buttons)we.disabled||St.push({id:we.id,rect:we.rect,action:we.action})}else if(e.screen==="win_unbox"&&en)St.push({id:"win_share",rect:en.shareBtnRect,action:{type:"win_share"}},{id:"win_double",rect:en.doubleBtnRect,action:{type:"win_double_coins"}},{id:"win_collect",rect:en.collectBtnRect,action:{type:"win_collect_showcase"}},{id:"win_next",rect:en.nextBtnRect,action:{type:"win_next_level"}});else if(e.screen==="showcase"&&It){St.push({id:"sc_back",rect:It.backBtnRect,action:{type:"close_modal"},round:!0});for(const we of It.filterRects)St.push({id:`sc_filter_${we.filter}`,rect:we.rect,action:{type:"showcase_filter",filter:we.filter}});for(const we of It.gridRects)St.push({id:`sc_toy_${we.toyId}`,rect:we.rect,action:{type:"showcase_select",toyId:we.toyId}});It.prevPageRect&&St.push({id:"sc_prev",rect:It.prevPageRect,action:{type:"showcase_page",delta:-1},round:!0}),It.nextPageRect&&St.push({id:"sc_next",rect:It.nextPageRect,action:{type:"showcase_page",delta:1},round:!0}),It.shareBtnRect&&St.push({id:"sc_share",rect:It.shareBtnRect,action:{type:"showcase_share"}}),St.push({id:"sc_theme_a",rect:It.themeARect,action:{type:"showcase_theme",theme:"theme_blindbox"}},{id:"sc_theme_b",rect:It.themeBRect,action:{type:"showcase_theme",theme:"theme_ceramic"}})}else if(e.screen==="daily_intro"&&Fn){St.push({id:"daily_close",rect:Fn.closeBtnRect,action:{type:"close_modal"},round:!0});for(const we of Fn.buttons)we.disabled||St.push({id:we.id,rect:we.rect,action:we.action})}else if(e.screen==="settings"&&ni){St.push({id:"set_close",rect:ni.closeBtnRect,action:{type:"close_modal"},round:!0});for(const we of ni.buttons)we.disabled||St.push({id:we.id,rect:we.rect,action:we.action})}return{width:t,height:i,scale:u,colX:c,colW:l,safeTop:s,safeBottom:r,capsuleRect:o,padX:f,levelPillRect:E,progressBarRect:v,dailyRibbonRect:R,coinPillRect:V,navShowcaseRect:ie,navThemeRect:me,navDailyRect:Fe,navSettingsRect:Ye,boxRects:Ge,reserveTrayRect:Mt,stageRect:Gs,rotate90Btn:J,sidebarBtnRect:Zt,statusBannerRect:dt,cancelHammerRect:rt,toastRect:Sr,dockTrayRect:ze,dockSlotRects:at,dockSlotCountDrawn:Q,powerUps:j,dockFullLayout:ti,winLayout:en,showcaseLayout:It,dailyLayout:Fn,settingsLayout:ni,anchors:To,hitTargets:St}}function B_(n,e,t){for(let i=n.hitTargets.length-1;i>=0;i--){const s=n.hitTargets[i],r=s.rect;if(s.round){const o=r.x+r.w*.5,a=r.y+r.h*.5,l=Math.min(r.w,r.h)*.52,c=e-o,h=t-a;if(c*c+h*h<=l*l)return s.action}else if(e>=r.x&&e<=r.x+r.w&&t>=r.y&&t<=r.y+r.h)return s.action}return null}const U_='"PingFang SC", "Hiragino Sans GB", "Helvetica Neue", "Microsoft YaHei", sans-serif',k_={theme:"theme_blindbox",isCeramic:!1,ink:"#5A4131",inkSoft:"#8E7462",pillBgTop:"#FFFDF8",pillBgBot:"#F2E5D5",pillBorder:"rgba(255, 255, 255, 0.92)",pillStrokeW:1.5,shadow:"rgba(134, 92, 58, 0.19)",progressTrack:"#EEDFCF",progressFillStart:"#FCD574",progressFillEnd:"#F58B4B",accentStart:"#FFB15C",accentEnd:"#F27D3B",accentInk:"#FFFFFF",trayTop:"#FFFBF5",trayBot:"#F1E4D5",trayBorder:"rgba(255, 255, 255, 0.9)",slotBg:"#EBDCCB",slotBorder:"rgba(182, 146, 114, 0.25)",cardBg:"rgba(255, 250, 243, 0.96)",cardBorder:"rgba(255, 255, 255, 0.95)",scrim:"rgba(72, 50, 34, 0.34)",blocks:{tangerine:{base:"#F58B4B",top:"#FFB07B",left:"#E97D3D",right:"#C96127",well:"#DF7336",rim:"#FFC499",text:"#FFFFFF"},mint:{base:"#6EC6A8",top:"#95E2C8",left:"#5EB497",right:"#429075",well:"#56A98D",rim:"#B4EEDB",text:"#FFFFFF"},butter:{base:"#F6D265",top:"#FFE999",left:"#E5BE4E",right:"#C49B2E",well:"#D8B244",rim:"#FFF2BF",text:"#5D431D"},sky:{base:"#77B9E8",top:"#A4D7FA",left:"#65A6D6",right:"#4684B4",well:"#599BC9",rim:"#C2E5FF",text:"#FFFFFF"},cream:{base:"#FAF4EA",top:"#FFFFFF",left:"#ECE3D5",right:"#CFC3B0",well:"#E0D5C5",rim:"#FFFFFF",text:"#5D493A"},taro:{base:"#A88EDB",top:"#C7B2F0",left:"#9478C9",right:"#7357A6",well:"#8669BA",rim:"#DDD0F7",text:"#FFFFFF"}}},N_={theme:"theme_ceramic",isCeramic:!0,ink:"#3F3B36",inkSoft:"#756E66",pillBgTop:"#FAF8F4",pillBgBot:"#EFEBE3",pillBorder:"#4D4740",pillStrokeW:1.2,shadow:"rgba(65, 57, 48, 0.14)",progressTrack:"#DDD7CC",progressFillStart:"#5E6870",progressFillEnd:"#4A545C",accentStart:"#C76F57",accentEnd:"#A95640",accentInk:"#FFFDF9",trayTop:"#E5CAA2",trayBot:"#D1AF80",trayBorder:"#BA9462",slotBg:"#C8A779",slotBorder:"rgba(110, 82, 46, 0.34)",cardBg:"rgba(249, 246, 240, 0.96)",cardBorder:"#554E46",scrim:"rgba(54, 49, 44, 0.32)",blocks:{tangerine:{base:"#C76F57",top:"#DB8B75",left:"#B65E47",right:"#954935",well:"#AE5943",rim:"#E2A290",text:"#FFFBF7"},mint:{base:"#7F9E8F",top:"#9CB8AA",left:"#6E8C7D",right:"#557063",well:"#688677",rim:"#B4CCC0",text:"#FAFBF9"},butter:{base:"#D9B282",top:"#E9CAA1",left:"#C79F6E",right:"#A68052",well:"#BF9766",rim:"#F2DAC0",text:"#4C3B28"},sky:{base:"#7C92A3",top:"#9AB0C0",left:"#6A8091",right:"#516575",well:"#627889",rim:"#B5C7D4",text:"#F8FAFC"},cream:{base:"#F0ECE4",top:"#FFFFFF",left:"#DED8CE",right:"#BEB7AB",well:"#D1CBC0",rim:"#FFFFFF",text:"#4A453E"},taro:{base:"#968499",top:"#B1A0B4",left:"#847287",right:"#69586C",well:"#7C6A7F",rim:"#C8BACB",text:"#FAF8FB"}}},O_={undo:"撤回",magnet:"磁铁",hammer:"小锤",xray:"透视"},Hu={common:"经典",rare:"稀有 ★",epic:"典藏 ★★"},Nl=new Map(At.map(n=>[n.id,n]));function z_(n){return n==="theme_ceramic"?N_:k_}function Ke(n,e,t,i,s,r){const o=Math.max(0,Math.min(r,i*.5,s*.5));n.beginPath(),n.moveTo(e+o,t),n.lineTo(e+i-o,t),n.arcTo(e+i,t,e+i,t+o,o),n.lineTo(e+i,t+s-o),n.arcTo(e+i,t+s,e+i-o,t+s,o),n.lineTo(e+o,t+s),n.arcTo(e,t+s,e,t+s-o,o),n.lineTo(e,t+o),n.arcTo(e,t,e+o,t,o),n.closePath()}function Ne(n,e,t="600"){n.font=`${t} ${Math.max(9,Math.round(e))}px ${U_}`}function Et(n,e,t,i,s,r,o,a,l=3){n.save(),l>0&&(n.fillStyle=t.shadow,Ke(n,e.x,e.y+l,e.w,e.h,i),n.fill());const c=n.createLinearGradient(0,e.y,0,e.y+e.h);c.addColorStop(0,s??t.pillBgTop),c.addColorStop(1,r??t.pillBgBot),n.fillStyle=c,Ke(n,e.x,e.y,e.w,e.h,i),n.fill(),n.strokeStyle=o??t.pillBorder,n.lineWidth=a??t.pillStrokeW,n.stroke(),n.restore()}function vn(n,e,t,i,s,r){const o=r.blocks[s],a=i*.48,l=a*.56,c=a*.72;n.save(),n.fillStyle=r.isCeramic?"rgba(60, 48, 36, 0.22)":"rgba(90, 56, 30, 0.20)",n.beginPath(),n.ellipse(e,t+c*.78,a*.86,a*.34,0,0,Math.PI*2),n.fill();const h=t-c*.36,d={x:e,y:h-l},u={x:e+a*.86,y:h-l*.04},f={x:e,y:h+l*.92},g={x:e-a*.86,y:h-l*.04},y={x:u.x,y:u.y+c},m={x:f.x,y:f.y+c},p={x:g.x,y:g.y+c};n.lineJoin="round",n.lineWidth=Math.max(1.2,i*.06),n.fillStyle=o.left,n.strokeStyle=o.left,n.beginPath(),n.moveTo(g.x,g.y),n.lineTo(f.x,f.y),n.lineTo(m.x,m.y),n.lineTo(p.x,p.y),n.closePath(),n.fill(),n.stroke(),n.fillStyle=o.right,n.strokeStyle=o.right,n.beginPath(),n.moveTo(f.x,f.y),n.lineTo(u.x,u.y),n.lineTo(y.x,y.y),n.lineTo(m.x,m.y),n.closePath(),n.fill(),n.stroke(),n.fillStyle=o.top,n.strokeStyle=o.top,n.beginPath(),n.moveTo(d.x,d.y),n.lineTo(u.x,u.y),n.lineTo(f.x,f.y),n.lineTo(g.x,g.y),n.closePath(),n.fill(),n.stroke(),n.strokeStyle=r.isCeramic?"rgba(255,255,255,0.28)":"rgba(255,255,255,0.62)",n.lineWidth=Math.max(.9,i*.04),n.beginPath(),n.moveTo(g.x*.35+d.x*.65,g.y*.35+d.y*.65),n.lineTo(d.x,d.y+1),n.lineTo(u.x*.35+d.x*.65,u.y*.35+d.y*.65),n.stroke(),(s==="cream"||r.isCeramic)&&(n.strokeStyle=r.isCeramic?"rgba(65, 58, 50, 0.24)":"rgba(155, 130, 108, 0.32)",n.lineWidth=.85,n.beginPath(),n.moveTo(d.x,d.y),n.lineTo(u.x,u.y),n.lineTo(y.x,y.y),n.lineTo(m.x,m.y),n.lineTo(p.x,p.y),n.lineTo(g.x,g.y),n.closePath(),n.stroke()),n.restore()}function Wi(n,e,t,i,s){n.save(),n.fillStyle=s,n.beginPath();for(let r=0;r<8;r++){const o=r%2===0?i:i*.32,a=r*Math.PI/4-Math.PI/2,l=e+Math.cos(a)*o,c=t+Math.sin(a)*o;r===0?n.moveTo(l,c):n.lineTo(l,c)}n.closePath(),n.fill(),n.restore()}function Vu(n,e,t,i){n.save();const s=n.createLinearGradient(e-i,t-i,e+i,t+i);s.addColorStop(0,"#FFE482"),s.addColorStop(1,"#F29F3D"),n.fillStyle=s,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill(),n.strokeStyle="#C97B23",n.lineWidth=Math.max(1,i*.14),n.stroke(),Wi(n,e,t,i*.56,"#FFF9E0"),n.restore()}function G_(n,e,t,i,s){n.save(),n.strokeStyle=s,n.fillStyle=s,n.lineWidth=Math.max(1.5,i*.16),n.lineCap="round",n.beginPath(),n.arc(e,t-i*.18,i*.28,Math.PI,0,!1),n.stroke(),Ke(n,e-i*.42,t-i*.18,i*.84,i*.72,i*.16),n.fill(),n.fillStyle="rgba(255,255,255,0.72)",n.beginPath(),n.arc(e,t+i*.12,i*.11,0,Math.PI*2),n.fill(),n.fillRect(e-i*.045,t+i*.14,i*.09,i*.19),n.restore()}function _r(n,e,t,i,s,r){n.save(),r&&(Ke(n,e-i*.75,t-i*.56,i*1.5,i*1.12,i*.28),n.fillStyle=r,n.fill()),n.strokeStyle=s,n.fillStyle=s,n.lineWidth=Math.max(1.2,i*.14),Ke(n,e-i*.56,t-i*.36,i*1.12,i*.72,i*.18),n.stroke(),n.beginPath(),n.moveTo(e-i*.16,t-i*.2),n.lineTo(e+i*.24,t),n.lineTo(e-i*.16,t+i*.2),n.closePath(),n.fill(),n.restore()}function H_(n,e,t,i,s){n.save(),n.strokeStyle=s,n.lineWidth=Math.max(2.2,i*.17),n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(e-i*.38,t-i*.14),n.lineTo(e+i*.08,t-i*.14),n.arc(e+i*.08,t+i*.18,i*.32,-Math.PI/2,Math.PI/2,!1),n.lineTo(e-i*.28,t+i*.5),n.stroke(),n.beginPath(),n.moveTo(e-i*.16,t-i*.38),n.lineTo(e-i*.44,t-i*.14),n.lineTo(e-i*.16,t+i*.1),n.stroke(),n.restore()}function V_(n,e,t,i,s,r){n.save(),n.translate(e,t+i*.02),n.rotate(-.32),n.lineCap="butt";const o=i*.34,a=Math.max(3.6,i*.24);r?(n.strokeStyle="#E85A50",n.lineWidth=a,n.beginPath(),n.arc(0,i*.04,o,0,Math.PI,!1),n.stroke(),n.beginPath(),n.moveTo(-o,i*.04),n.lineTo(-o,-i*.38),n.moveTo(o,i*.04),n.lineTo(o,-i*.38),n.stroke(),n.strokeStyle="#4C8DCE",n.beginPath(),n.moveTo(-o,-i*.2),n.lineTo(-o,-i*.42),n.moveTo(o,-i*.2),n.lineTo(o,-i*.42),n.stroke(),n.strokeStyle="#FFFFFF",n.lineWidth=a+.6,n.beginPath(),n.moveTo(-o,-i*.16),n.lineTo(-o,-i*.22),n.moveTo(o,-i*.16),n.lineTo(o,-i*.22),n.stroke()):(n.strokeStyle=s,n.lineWidth=Math.max(2,i*.16),n.lineCap="round",n.beginPath(),n.arc(0,i*.06,o,0,Math.PI,!1),n.moveTo(-o,i*.06),n.lineTo(-o,-i*.36),n.moveTo(o,i*.06),n.lineTo(o,-i*.36),n.stroke(),n.beginPath(),n.moveTo(-o-i*.08,-i*.14),n.lineTo(-o+i*.08,-i*.14),n.moveTo(o-i*.08,-i*.14),n.lineTo(o+i*.08,-i*.14),n.stroke()),n.restore()}function Wu(n,e,t,i,s,r){n.save(),n.translate(e,t),n.rotate(-.68),r?(n.strokeStyle=s,n.lineWidth=Math.max(1.8,i*.11),n.lineJoin="round",Ke(n,-i*.09,-i*.14,i*.18,i*.68,i*.06),n.stroke(),Ke(n,-i*.38,-i*.44,i*.76,i*.32,i*.09),n.stroke()):(n.fillStyle=s,Ke(n,-i*.09,-i*.12,i*.18,i*.68,i*.07),n.fill(),Ke(n,-i*.38,-i*.44,i*.76,i*.34,i*.1),n.fill(),n.fillStyle="rgba(255,255,255,0.42)",Ke(n,-i*.28,-i*.38,i*.56,i*.08,i*.04),n.fill()),n.restore()}function Xu(n,e,t,i,s,r){if(n.save(),n.strokeStyle=s,n.fillStyle=s,n.lineWidth=Math.max(1.8,i*.11),n.lineJoin="round",n.lineCap="round",r){const o=i*.44;n.beginPath(),n.moveTo(e,t-o),n.lineTo(e+o*.88,t-o*.46),n.lineTo(e+o*.88,t+o*.46),n.lineTo(e,t+o),n.lineTo(e-o*.88,t+o*.46),n.lineTo(e-o*.88,t-o*.46),n.closePath(),n.stroke(),n.beginPath(),n.moveTo(e,t),n.lineTo(e,t+o),n.moveTo(e,t),n.lineTo(e+o*.88,t-o*.46),n.moveTo(e,t),n.lineTo(e-o*.88,t-o*.46),n.stroke(),n.beginPath(),n.arc(e,t-o*.24,o*.18,0,Math.PI*2),n.fill()}else n.beginPath(),n.moveTo(e-i*.48,t+i*.04),n.quadraticCurveTo(e,t-i*.36,e+i*.48,t+i*.04),n.quadraticCurveTo(e,t+i*.44,e-i*.48,t+i*.04),n.closePath(),n.stroke(),n.beginPath(),n.arc(e,t+i*.04,i*.16,0,Math.PI*2),n.fill(),Wi(n,e,t-i*.42,i*.13,s),Wi(n,e-i*.28,t-i*.3,i*.08,s),Wi(n,e+i*.28,t-i*.3,i*.08,s);n.restore()}function W_(n,e,t,i,s){n.save(),n.strokeStyle=s,n.lineWidth=Math.max(2,i*.18),n.lineCap="round";const r=i*.36;n.beginPath(),n.moveTo(e-r,t-r),n.lineTo(e+r,t+r),n.moveTo(e+r,t-r),n.lineTo(e-r,t+r),n.stroke(),n.restore()}function ya(n,e,t,i,s,r=!1){n.save(),n.strokeStyle=s,n.lineWidth=Math.max(2,i*.18),n.lineCap="round",n.lineJoin="round";const o=r?-1:1;n.beginPath(),n.moveTo(e+o*i*.18,t-i*.34),n.lineTo(e-o*i*.22,t),n.lineTo(e+o*i*.18,t+i*.34),n.stroke(),n.restore()}function X_(n,e,t,i,s,r){n.save(),n.fillStyle=s,Ke(n,e-i*.42,t-i*.22,i*.84,i*.68,i*.1),n.fill(),Ke(n,e-i*.48,t-i*.38,i*.96,i*.22,i*.08),n.fill(),n.fillStyle=r,n.fillRect(e-i*.08,t-i*.38,i*.16,i*.84),n.strokeStyle=r,n.lineWidth=Math.max(1.3,i*.12),n.beginPath(),n.ellipse(e-i*.18,t-i*.46,i*.18,i*.11,-.45,0,Math.PI*2),n.stroke(),n.beginPath(),n.ellipse(e+i*.18,t-i*.46,i*.18,i*.11,.45,0,Math.PI*2),n.stroke(),n.restore()}function q_(n,e,t,i,s){n.save(),n.strokeStyle=s,n.lineWidth=Math.max(1.6,i*.12),n.lineCap="round",n.beginPath(),n.arc(e,t,i*.68,.15*Math.PI,.86*Math.PI,!1),n.stroke();const r=e+Math.cos(.15*Math.PI)*i*.68,o=t+Math.sin(.15*Math.PI)*i*.68;n.beginPath(),n.moveTo(r-i*.22,o-i*.06),n.lineTo(r,o),n.lineTo(r-i*.02,o+i*.24),n.stroke(),n.restore()}function Y_(n,e,t,i,s){n.save(),n.strokeStyle=s,n.lineWidth=1.4,Ke(n,e-i*.44,t-i*.44,i*.88,i*.88,2),n.stroke(),n.beginPath(),n.moveTo(e-i*.44,t),n.lineTo(e+i*.44,t),n.moveTo(e,t-i*.44),n.lineTo(e,t+i*.44),n.stroke(),n.restore()}function $_(n,e,t,i,s){n.save();const r=i*.42;n.beginPath(),n.arc(e,t,r,Math.PI*.5,Math.PI*1.5,!1),n.fillStyle=s?"#C76F57":"#F58B4B",n.fill(),n.beginPath(),n.arc(e,t,r,-Math.PI*.5,Math.PI*.5,!1),n.fillStyle=s?"#7F9E8F":"#6EC6A8",n.fill(),n.strokeStyle=s?"#4D4740":"#FFFFFF",n.lineWidth=1.2,n.beginPath(),n.arc(e,t,r,0,Math.PI*2),n.stroke(),n.restore()}function Z_(n,e,t,i,s){n.save(),n.strokeStyle=s,n.lineWidth=1.5;const r=i*.44,o=i*.3;n.beginPath();for(let a=0;a<6;a++){const l=a*Math.PI/3,c=e+Math.cos(l-.16)*o,h=t+Math.sin(l-.16)*o,d=e+Math.cos(l-.1)*r,u=t+Math.sin(l-.1)*r,f=e+Math.cos(l+.1)*r,g=t+Math.sin(l+.1)*r,y=e+Math.cos(l+.16)*o,m=t+Math.sin(l+.16)*o;a===0?n.moveTo(c,h):n.lineTo(c,h),n.lineTo(d,u),n.lineTo(f,g),n.lineTo(y,m)}n.closePath(),n.stroke(),n.beginPath(),n.arc(e,t,i*.14,0,Math.PI*2),n.stroke(),n.restore()}function K_(n,e,t,i,s){const r=(Math.sin(i*5.2)+1)*.5,o=Math.sin(i*5.2)*5*s;n.save();for(let c=0;c<2;c++){const h=(i*.95+c*.5)%1,d=(14+h*30)*s;n.strokeStyle=`rgba(245, 139, 75, ${(1-h)*.72})`,n.lineWidth=Math.max(1.5,3*(1-h)),n.beginPath(),n.arc(e,t,d,0,Math.PI*2),n.stroke()}n.fillStyle=`rgba(255, 210, 125, ${.32+r*.2})`,n.beginPath(),n.arc(e,t,12*s,0,Math.PI*2),n.fill();const a=e+6*s,l=t+12*s+o;n.translate(a,l),n.rotate(-.35),n.scale(s,s),n.fillStyle="rgba(110, 72, 42, 0.22)",n.beginPath(),n.ellipse(2,22,14,9,0,0,Math.PI*2),n.fill(),n.fillStyle="#FFFDF8",n.strokeStyle="#6E4C36",n.lineWidth=2,n.lineJoin="round",n.beginPath(),n.moveTo(-6,12),n.lineTo(-6,-12),n.arc(0,-12,6,Math.PI,0,!1),n.lineTo(6,2),n.quadraticCurveTo(14,2,14,10),n.quadraticCurveTo(14,22,2,24),n.quadraticCurveTo(-12,24,-14,14),n.quadraticCurveTo(-15,8,-9,6),n.closePath(),n.fill(),n.stroke(),n.restore()}function J_(n,e,t,i){const s=e.scale,r=Math.max(0,Math.min(100,Math.round(t.progressPct)));if(t.mode==="daily"){const l=e.dailyRibbonRect;n.save(),n.fillStyle="rgba(170, 72, 42, 0.22)",n.beginPath(),n.moveTo(l.x,l.y+3),n.lineTo(l.x+l.w+10,l.y+3),n.lineTo(l.x+l.w,l.y+l.h*.5+3),n.lineTo(l.x+l.w+10,l.y+l.h+3),n.lineTo(l.x,l.y+l.h+3),n.closePath(),n.fill();const c=n.createLinearGradient(l.x,l.y,l.x+l.w,l.y+l.h);c.addColorStop(0,"#F57A5C"),c.addColorStop(.6,"#F5A058"),c.addColorStop(1,"#E86E50"),n.fillStyle=c,n.beginPath(),n.moveTo(l.x+6,l.y),n.lineTo(l.x+l.w+8,l.y),n.lineTo(l.x+l.w-4,l.y+l.h*.5),n.lineTo(l.x+l.w+8,l.y+l.h),n.lineTo(l.x+6,l.y+l.h),n.arcTo(l.x,l.y+l.h,l.x,l.y+l.h-6,6),n.lineTo(l.x,l.y+6),n.arcTo(l.x,l.y,l.x+6,l.y,6),n.closePath(),n.fill(),n.strokeStyle="#FFE3A3",n.lineWidth=1.6,n.stroke(),Ne(n,15*s,"700"),n.fillStyle="#FFFFFF",n.textAlign="center",n.textBaseline="middle",n.fillText("今日限定",l.x+l.w*.46,l.y+l.h*.52),Ne(n,11.5*s,"600"),n.fillStyle=i.ink,n.textAlign="left";const h=t.dailyClearRateLabel?.trim(),d=h?h.startsWith("通关率")?h:`通关率 ${h}`:`${r}%`;n.fillText(d,l.x+l.w+14,l.y+l.h*.52),n.restore()}else{const l=e.levelPillRect,c=e.progressBarRect;if(i.isCeramic){const h=Math.round(68*s),d=l.y+l.h*.5;n.save(),Ke(n,l.x,l.y+1,h,l.h-2,7*s),n.fillStyle="rgba(250, 248, 244, 0.92)",n.fill(),n.strokeStyle=i.pillBorder,n.lineWidth=1.25,n.stroke(),Ne(n,13.5*s,"600"),n.fillStyle=i.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(`第${t.levelNumber}关`,l.x+h*.5,d+.5);const u=l.x+h+Math.round(10*s),f=Math.round(36*s),g=Math.max(46,l.w-h-Math.round(14*s)-f),y=Math.max(5,Math.round(5.5*s));Ke(n,u,d-y*.5,g,y,y*.5),n.fillStyle="#D5CFC4",n.fill(),r>0&&(Ke(n,u,d-y*.5,Math.max(y,g*r/100),y,y*.5),n.fillStyle=i.progressFillEnd,n.fill()),Ne(n,11.5*s,"600"),n.fillStyle=i.ink,n.textAlign="left",n.textBaseline="middle",n.fillText(`${r}%`,u+g+Math.round(7*s),d+.5),n.restore()}else{if(Et(n,l,i,l.h*.5),n.save(),Ke(n,c.x,c.y,c.w,c.h,c.h*.5),n.fillStyle=i.progressTrack,n.fill(),r>0){const h=Math.max(c.h,c.w*r/100),d=n.createLinearGradient(c.x,0,c.x+h,0);d.addColorStop(0,i.progressFillStart),d.addColorStop(1,i.progressFillEnd),Ke(n,c.x,c.y,Math.min(c.w,h),c.h,c.h*.5),n.fillStyle=d,n.fill()}Ne(n,14.5*s,"700"),n.fillStyle=i.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(`第${t.levelNumber}关`,l.x+(c.x-l.x)*.5+1,l.y+l.h*.52),Ne(n,11*s,"700"),n.fillStyle=r>=48?"#5D3C1E":i.ink,n.fillText(`${r}%`,c.x+c.w*.5,c.y+c.h*.54),n.restore()}}const o=e.coinPillRect;Et(n,o,i,o.h*.5,void 0,void 0,void 0,void 0,2),Vu(n,o.x+o.h*.48,o.y+o.h*.5,o.h*.31),Ne(n,12.5*s,"700"),n.fillStyle=i.ink,n.textAlign="left",n.textBaseline="middle",n.fillText(String(t.starCoins),o.x+o.h*.9,o.y+o.h*.53);const a=[{rect:e.navShowcaseRect,label:"展柜",kind:"shelf"},{rect:e.navThemeRect,label:"皮肤",kind:"theme"},{rect:e.navDailyRect,label:"今日",kind:"daily"},{rect:e.navSettingsRect,label:"设置",kind:"gear"}];for(const l of a){const c=l.rect;Et(n,c,i,c.h*.5,void 0,void 0,void 0,void 0,2);const h=c.x+Math.round(c.w*.23),d=c.y+c.h*.5,u=Math.min(11*s,c.w*.22);l.kind==="shelf"?Y_(n,h,d,u,i.inkSoft):l.kind==="theme"?$_(n,h,d,u,i.isCeramic):l.kind==="daily"?Wi(n,h,d,u*.56,t.mode==="daily"?"#F27D3B":"#E89B42"):Z_(n,h,d,u,i.inkSoft),Ne(n,Math.min(10.5*s,c.w*.21),"600"),n.fillStyle=i.ink,n.textAlign="left",n.textBaseline="middle",n.fillText(l.label,c.x+Math.round(c.w*.37),c.y+c.h*.53,c.w*.56)}}function j_(n,e,t,i,s,r,o){const a=Math.round(16*r);if(n.save(),i||!t){const S=.5+.5*Math.sin(o*2.5);n.fillStyle=s.isCeramic?"rgba(90, 82, 74, 0.08)":"rgba(130, 100, 74, 0.12)",Ke(n,e.x,e.y+4,e.w,e.h,a),n.fill();const M=n.createLinearGradient(0,e.y,0,e.y+e.h);s.isCeramic?(M.addColorStop(0,"rgba(255, 253, 249, 0.55)"),M.addColorStop(1,"rgba(228, 222, 212, 0.48)")):(M.addColorStop(0,"rgba(255, 255, 255, 0.56)"),M.addColorStop(1,"rgba(226, 220, 216, 0.44)")),n.fillStyle=M,Ke(n,e.x,e.y,e.w,e.h,a),n.fill(),n.strokeStyle=s.isCeramic?"rgba(90, 84, 76, 0.36)":"rgba(255, 255, 255, 0.85)",n.lineWidth=s.isCeramic?1.2:1.6,s.isCeramic&&n.setLineDash([4,3]),n.stroke(),n.setLineDash([]);const _=Math.round(7*r);Ke(n,e.x+_,e.y+_,e.w-_*2,e.h-_*2-10*r,Math.round(10*r)),n.fillStyle="rgba(190, 180, 170, 0.16)",n.fill(),G_(n,e.x+e.w*.5,e.y+e.h*.44,22*r,s.isCeramic?"#7F786F":"#8E8884");const C=14*r,A=e.x+e.w*.5,T=e.y+e.h-10*r;_r(n,A,T,C*.65,"#FFFFFF",`rgba(242, 134, 68, ${.72+S*.18})`),n.restore();return}const l=s.blocks[t.color];n.fillStyle=s.isCeramic?"rgba(62, 52, 42, 0.18)":"rgba(125, 82, 48, 0.22)",Ke(n,e.x,e.y+5*r,e.w,e.h,a),n.fill();const c=n.createLinearGradient(0,e.y,0,e.y+e.h);c.addColorStop(0,l.top),c.addColorStop(.55,l.base),c.addColorStop(1,l.right),n.fillStyle=c,Ke(n,e.x,e.y,e.w,e.h,a),n.fill(),n.strokeStyle=t.color==="cream"||s.isCeramic?"rgba(80, 70, 60, 0.22)":l.rim,n.lineWidth=s.isCeramic?1.2:1.6,n.stroke();const h=Math.round(7*r),d=Math.round(20*r),u={x:e.x+h,y:e.y+h,w:e.w-h*2,h:Math.max(24,e.h-h-d)},f=n.createLinearGradient(0,u.y,0,u.y+u.h);f.addColorStop(0,l.right),f.addColorStop(.35,l.well),f.addColorStop(1,l.base),n.fillStyle=f,Ke(n,u.x,u.y,u.w,u.h,Math.round(10*r)),n.fill();const g=Math.max(1,t.capacity),y=Math.max(0,Math.min(g,t.filled)),m=Math.min(u.w*.42,u.h*.66),p=u.y+u.h*.54;if(y===1?vn(n,u.x+u.w*.5,p,m,t.color,s):y===2?(vn(n,u.x+u.w*.32,p+1,m*.9,t.color,s),vn(n,u.x+u.w*.68,p+1,m*.9,t.color,s)):y>=3&&(vn(n,u.x+u.w*.5,p-m*.24,m*.78,t.color,s),vn(n,u.x+u.w*.29,p+m*.16,m*.78,t.color,s),vn(n,u.x+u.w*.71,p+m*.16,m*.78,t.color,s)),t.hammerDeduct>0){const S=e.x+e.w-11*r,M=e.y+11*r;n.fillStyle="#FFF7EA",n.beginPath(),n.arc(S,M,8.5*r,0,Math.PI*2),n.fill(),n.strokeStyle="#E06B3A",n.lineWidth=1.2,n.stroke(),n.beginPath(),n.moveTo(S-2.5*r,M-4*r),n.lineTo(S+1.5*r,M-.5*r),n.lineTo(S-1.2*r,M+1*r),n.lineTo(S+2*r,M+4.5*r),n.stroke()}Ne(n,13.5*r,"700"),n.fillStyle=l.text,n.textAlign="center",n.textBaseline="middle",n.fillText(`${y}/${g}`,e.x+e.w*.5,e.y+e.h-d*.48),n.restore()}function Q_(n,e,t,i){const r=t.activeBoxSlots>=Vi||t.extraBoxCanUnlock||t.activeBoxes.length>=3?3:2,o=t.animTimeSec??0;for(let a=0;a<r;a++){const l=t.activeBoxes[a]??null,c=a===2&&t.activeBoxSlots<Vi&&!l;j_(n,e.boxRects[a],l,c,i,e.scale,o)}if(t.trayReserve.length>0){const a=e.reserveTrayRect;Et(n,a,i,a.h*.5,"rgba(255,248,234,0.92)","rgba(246,227,204,0.92)","#E9B97E",1.2,2),Ne(n,10.5*e.scale,"700"),n.fillStyle="#9D6229",n.textAlign="left",n.textBaseline="middle",n.fillText("暂移托盘",a.x+12*e.scale,a.y+a.h*.52);const l=a.x+68*e.scale,c=20*e.scale;t.trayReserve.slice(0,5).forEach((h,d)=>{vn(n,l+d*c,a.y+a.h*.52,16*e.scale,h,i)})}}function ev(n,e,t,i){const s=e.dockTrayRect,r=e.scale,o=t.animTimeSec??0;n.save(),n.fillStyle=i.isCeramic?"rgba(60, 48, 36, 0.16)":"rgba(130, 88, 54, 0.18)",Ke(n,s.x,s.y+5*r,s.w,s.h,18*r),n.fill();const a=n.createLinearGradient(0,s.y,0,s.y+s.h);if(a.addColorStop(0,i.trayTop),a.addColorStop(1,i.trayBot),n.fillStyle=a,Ke(n,s.x,s.y,s.w,s.h,18*r),n.fill(),i.isCeramic){n.save(),Ke(n,s.x,s.y,s.w,s.h,18*r),n.clip(),n.strokeStyle="rgba(145, 108, 62, 0.16)",n.lineWidth=1;for(let h=s.y+6;h<s.y+s.h;h+=7)n.beginPath(),n.moveTo(s.x,h),n.bezierCurveTo(s.x+s.w*.3,h+1.5,s.x+s.w*.7,h-1.5,s.x+s.w,h+.5),n.stroke();n.restore()}n.strokeStyle=i.trayBorder,n.lineWidth=i.isCeramic?1.4:1.8,Ke(n,s.x,s.y,s.w,s.h,18*r),n.stroke();const l=t.dock.length===t.dockSlots-1&&t.dockSlots>=2,c=.5+.5*Math.sin(o*6);for(let h=0;h<e.dockSlotCountDrawn;h++){const d=e.dockSlotRects[h],u=h===kn-1&&t.dockSlots<kn,f=l&&h===t.dockSlots-1&&!u;if(Ke(n,d.x,d.y,d.w,d.h,Math.round(10*r)),u){n.fillStyle=i.isCeramic?"rgba(130, 105, 72, 0.22)":"rgba(220, 204, 188, 0.45)",n.fill(),n.strokeStyle=i.isCeramic?"rgba(110, 82, 46, 0.42)":"rgba(190, 160, 132, 0.65)",n.lineWidth=1.4,n.setLineDash([4,3]),n.stroke(),n.setLineDash([]);const y=d.x+d.w*.5,m=d.y+d.h*.44;n.strokeStyle=i.isCeramic?"#6A5337":"#A48264",n.lineWidth=2.2,n.lineCap="round",n.beginPath(),n.moveTo(y-7*r,m),n.lineTo(y+7*r,m),n.moveTo(y,m-7*r),n.lineTo(y,m+7*r),n.stroke(),_r(n,y,d.y+d.h*.78,7.5*r,"#FFFFFF","rgba(242,134,68,0.85)");continue}n.fillStyle=f?`rgba(255, 226, 174, ${.42+c*.28})`:i.slotBg,n.fill(),f?(n.strokeStyle=`rgba(244, 158, 56, ${.58+c*.42})`,n.lineWidth=2,n.setLineDash([5,3]),n.stroke(),n.setLineDash([])):(n.strokeStyle=i.slotBorder,n.lineWidth=1,n.stroke());const g=t.dock[h];g&&vn(n,d.x+d.w*.5,d.y+d.h*.52,d.w*.66,g,i)}n.restore()}function tv(n,e,t,i,s,r){const{cx:o,cy:a,radius:l}=e,c=!!t?.active,h=!!t?.pulse,d=!!t?.disabled,u=t?.count??0,f=t?.freeLeft??0,g=e.id==="xray"&&c,y=e.id==="magnet"&&h;if(n.save(),y||g||e.id==="hammer"&&c){const C=.5+.5*Math.sin(r*5.6),A=g?"74, 190, 224":"248, 178, 66",T=l+(6+C*6)*s,E=n.createRadialGradient(o,a,l*.72,o,a,T);E.addColorStop(0,`rgba(${A}, ${.55+C*.25})`),E.addColorStop(1,`rgba(${A}, 0)`),n.fillStyle=E,n.beginPath(),n.arc(o,a,T,0,Math.PI*2),n.fill(),n.strokeStyle=g?"#45B8DC":"#F6B244",n.lineWidth=2.4,n.beginPath(),n.arc(o,a,l+2.5*s,0,Math.PI*2),n.stroke()}n.fillStyle=i.shadow,n.beginPath(),n.arc(o,a+4*s,l,0,Math.PI*2),n.fill();const m=n.createLinearGradient(0,a-l,0,a+l);m.addColorStop(0,i.pillBgTop),m.addColorStop(1,i.pillBgBot),n.fillStyle=d?"rgba(235, 228, 220, 0.75)":m,n.beginPath(),n.arc(o,a,l,0,Math.PI*2),n.fill(),n.strokeStyle=i.isCeramic?i.pillBorder:g?"#63CBE8":y?"#F7BA55":i.pillBorder,n.lineWidth=i.isCeramic?1.35:1.8,n.stroke();const p=d?"rgba(130, 112, 98, 0.45)":g?"#2C8EB0":i.ink,S=l*1.15;e.id==="undo"?H_(n,o,a,S,p):e.id==="magnet"?V_(n,o,a,S,p,!i.isCeramic&&(h||u>0||c)):e.id==="hammer"?Wu(n,o,a,S,p,i.isCeramic):Xu(n,o,a,S,p,i.isCeramic);const M=o+l*.68,_=a-l*.64;if(n.save(),d&&(n.globalAlpha=.42),e.id==="xray"&&t?.cooldownSec&&t.cooldownSec>0)Ke(n,M-12*s,_-9*s,24*s,18*s,9*s),n.fillStyle="#3BA5C8",n.fill(),Ne(n,10*s,"700"),n.fillStyle="#FFFFFF",n.textAlign="center",n.textBaseline="middle",n.fillText(`${Math.ceil(t.cooldownSec)}s`,M,_+.5);else if(u+f>0){const C=u+f;n.fillStyle=d?"#9AA9A2":f>0?"#5EB497":"#F38B4B",n.beginPath(),n.arc(M,_,9.2*s,0,Math.PI*2),n.fill(),n.strokeStyle="#FFFFFF",n.lineWidth=1.4,n.stroke(),Ne(n,10.5*s,"700"),n.fillStyle="#FFFFFF",n.textAlign="center",n.textBaseline="middle",n.fillText(String(C),M,_+.5)}else(e.id!=="undo"||!d)&&_r(n,M,_,9.5*s,"#FFFFFF","#F28A48");n.restore(),Ne(n,12.5*s,i.isCeramic?"500":"600"),n.fillStyle=d?i.inkSoft:i.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(O_[e.id],o,e.labelY),n.restore()}function nv(n,e,t,i){const s=e.scale,r=e.rotate90Btn;n.save(),n.fillStyle=i.shadow,n.beginPath(),n.arc(r.cx,r.cy+3*s,r.r,0,Math.PI*2),n.fill();const o=n.createLinearGradient(0,r.cy-r.r,0,r.cy+r.r);if(o.addColorStop(0,i.pillBgTop),o.addColorStop(1,i.pillBgBot),n.fillStyle=o,n.beginPath(),n.arc(r.cx,r.cy,r.r,0,Math.PI*2),n.fill(),n.strokeStyle=i.pillBorder,n.lineWidth=i.pillStrokeW,n.stroke(),Ne(n,11.5*s,"700"),n.fillStyle=i.ink,n.textAlign="center",n.textBaseline="middle",n.fillText("90°",r.cx+1,r.cy-2*s),q_(n,r.cx,r.cy+1*s,r.r*.72,i.ink),n.restore(),t.hammerAiming){const a=e.statusBannerRect;Et(n,a,i,a.h*.5,"#FFF5E2","#FBE0B6","#EFA14C",1.6,2),Wu(n,a.x+16*s,a.y+a.h*.5,14*s,"#C86A28",!1),Ne(n,11.5*s,"700"),n.fillStyle="#7A4319",n.textAlign="left",n.textBaseline="middle",n.fillText("点选积木敲碎",a.x+28*s,a.y+a.h*.52);const l=e.cancelHammerRect;Ke(n,l.x,l.y,l.w,l.h,l.h*.5),n.fillStyle="#FFFFFF",n.fill(),n.strokeStyle="#DF8F48",n.lineWidth=1.2,n.stroke(),Ne(n,11*s,"700"),n.fillStyle="#C86A28",n.textAlign="center",n.textBaseline="middle",n.fillText("取消",l.x+l.w*.5,l.y+l.h*.53)}else if(t.xrayRemainingSec>0){const a=e.statusBannerRect;Et(n,a,i,a.h*.5,"#E9F8FC","#CDEEF8","#5BBEDB",1.5,2),Xu(n,a.x+18*s,a.y+a.h*.5,14*s,"#2587A8",!1),Ne(n,11.5*s,"700"),n.fillStyle="#1E6F8B",n.textAlign="left",n.textBaseline="middle",n.fillText(`X 光透视 · ${Math.ceil(t.xrayRemainingSec)}s`,a.x+32*s,a.y+a.h*.52)}else if(e.sidebarBtnRect){const a=e.sidebarBtnRect;Et(n,a,i,a.h*.5,t.sidebarClaimedToday?"#F5EEE5":"#FFF4DC",t.sidebarClaimedToday?"#E6DBD0":"#FBD999",t.sidebarClaimedToday?"#D3C2B0":"#EFA443",1.4,2),X_(n,a.x+16*s,a.y+a.h*.5,14*s,"#F57A5C","#FFE499"),Ne(n,10.5*s,"700"),n.fillStyle="#7A461C",n.textAlign="left",n.textBaseline="middle",n.fillText(t.sidebarClaimedToday?"已领磁铁":"侧边栏领磁铁",a.x+28*s,a.y+a.h*.53)}if(t.toastText){const a=e.toastRect,l=t.toastTone??"info",c=l==="warn"?"#FFF1E6":l==="success"?"#E9FBF2":"#FFFDF9",h=l==="warn"?"#FCE0CC":l==="success"?"#D3F4E4":"#F2E8DC",d=l==="warn"?"#EA9A64":l==="success"?"#6AC3A1":"#DFCFC0";Et(n,a,i,a.h*.5,c,h,d,1.3,2),Ne(n,11.5*s,"600"),n.fillStyle=l==="warn"?"#8C431C":l==="success"?"#2B6E54":i.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(t.toastText,a.x+a.w*.5,a.y+a.h*.52,a.w-18*s)}if(t.guide?.visible){let a=e.anchors.stageCenter.x*e.width,l=e.anchors.stageCenter.y*e.height;t.guide.targetNorm?(a=t.guide.targetNorm.x*e.width,l=t.guide.targetNorm.y*e.height):t.guide.targetPx&&(a=t.guide.targetPx.x,l=t.guide.targetPx.y),K_(n,a,l,t.animTimeSec??0,s)}}function pi(n,e,t,i){const s=e.rect,r=s.h*.5;if(n.save(),e.disabled){Ke(n,s.x,s.y,s.w,s.h,r),n.fillStyle="#E6DDD3",n.fill(),Ne(n,13*i,"600"),n.fillStyle="#9D8E80",n.textAlign="center",n.textBaseline="middle",n.fillText(e.label,s.x+s.w*.5,s.y+s.h*.52),n.restore();return}if(e.variant==="primary"||e.variant==="video"){n.fillStyle="rgba(182, 92, 42, 0.24)",Ke(n,s.x,s.y+4*i,s.w,s.h,r),n.fill();const o=n.createLinearGradient(0,s.y,0,s.y+s.h);o.addColorStop(0,t.accentStart),o.addColorStop(1,t.accentEnd),n.fillStyle=o,Ke(n,s.x,s.y,s.w,s.h,r),n.fill(),n.strokeStyle="rgba(255, 240, 220, 0.65)",n.lineWidth=1.4,n.stroke();const a=s.x+s.w*.5,l=s.y+(e.subLabel?s.h*.38:s.h*.52);if(Ne(n,14*i,"700"),n.fillStyle=t.accentInk,n.textAlign="center",n.textBaseline="middle",e.variant==="video"){const c=n.measureText(e.label).width;_r(n,a-c*.5-12*i,l,10*i,"#FFFFFF"),n.fillText(e.label,a+10*i,l)}else n.fillText(e.label,a,l);e.subLabel&&(Ne(n,10.5*i,"500"),n.fillStyle="rgba(255, 252, 246, 0.9)",n.fillText(e.subLabel,a,s.y+s.h*.72))}else if(e.variant==="chip"){const o=!!e.active;Et(n,s,t,12*i,o?t.accentStart:t.pillBgTop,o?t.accentEnd:t.pillBgBot,o?"rgba(255,255,255,0.6)":t.pillBorder,1.3,o?2:1),Ne(n,11.5*i,o?"700":"600"),n.fillStyle=o?t.accentInk:t.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(e.label,s.x+s.w*.5,s.y+s.h*.52)}else if(e.variant==="secondary"){Et(n,s,t,r,"#FFF7E8","#F8E3C0","#EAB165",1.4,2),Ne(n,12.5*i,"700"),n.fillStyle="#8A5121",n.textAlign="center",n.textBaseline="middle";const o=n.measureText(e.label).width;_r(n,s.x+s.w*.5-o*.5-10*i,s.y+s.h*.52,9*i,"#C86A28"),n.fillText(e.label,s.x+s.w*.5+8*i,s.y+s.h*.52)}else Et(n,s,t,r,t.pillBgTop,t.pillBgBot,t.isCeramic?t.pillBorder:"#D9C5B0",1.4,2),Ne(n,13*i,"600"),n.fillStyle=t.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(e.label,s.x+s.w*.5,s.y+s.h*.52);n.restore()}function Ol(n,e,t){const i=e.x+e.w*.5,s=e.y+e.h*.5;n.save(),n.fillStyle=t.isCeramic?"rgba(80,72,62,0.08)":"rgba(130,96,68,0.12)",n.beginPath(),n.arc(i,s,e.w*.44,0,Math.PI*2),n.fill(),W_(n,i,s,e.w*.44,t.inkSoft),n.restore()}function iv(n,e,t,i,s){const r=e.scale,o=t.cardRect;n.save(),n.fillStyle=s.scrim,n.fillRect(0,0,e.width,e.height),Et(n,o,s,24*r,s.cardBg,s.pillBgBot,s.cardBorder,1.8,8),Ol(n,t.closeBtnRect,s);const a=o.x+o.w*.5,l=o.y+52*r;n.fillStyle="rgba(248, 178, 66, 0.2)",n.beginPath(),n.arc(a,l,30*r,0,Math.PI*2),n.fill(),vn(n,a-12*r,l+6*r,20*r,"tangerine",s),vn(n,a+12*r,l+6*r,20*r,"butter",s),vn(n,a,l-8*r,20*r,"sky",s),Ne(n,20*r,"700"),n.fillStyle=s.ink,n.textAlign="center",n.textBaseline="middle",n.fillText("暂存槽已满",a,o.y+102*r);const c=Math.round(i.dockFull?.progressPct??i.progressPct);Ne(n,12.5*r,"500"),n.fillStyle=s.inkSoft,n.fillText(`已完成 ${c}% · 移走 3 块到顶部托盘即可继续`,a,o.y+128*r,o.w-32*r);const h=Math.min(6,i.dock.length),d=34*r,u=a-(h-1)*d*.5,f=o.y+168*r;for(let g=0;g<h;g++)vn(n,u+g*d,f,26*r,i.dock[g],s);for(const g of t.buttons)pi(n,g,s,r);n.restore()}function sv(n,e,t,i){const s=e.winLayout,r=t.win;if(!s||!r)return;const o=e.scale,a=Nl.get(r.toyId),l=t.animTimeSec??0;n.save();const c=s.topBannerRect,h=c.x+c.w*.5,d=Math.round(160*o),u=Math.round(28*o),f={x:h-d*.5,y:c.y+4*o,w:d,h:u},g=n.createLinearGradient(f.x,0,f.x+f.w,0);g.addColorStop(0,"#FFAE55"),g.addColorStop(1,"#F27947"),Ke(n,f.x,f.y,f.w,f.h,u*.5),n.fillStyle=g,n.fill(),n.strokeStyle="#FFF3DC",n.lineWidth=1.4,n.stroke(),Ne(n,12.5*o,"700"),n.fillStyle="#FFFFFF",n.textAlign="center",n.textBaseline="middle",n.fillText(r.mode==="daily"?"今日限定通关!":r.isNewToy?"解锁新潮玩":"拆壳完成!",h,f.y+u*.52);const y=.7+.3*Math.sin(l*4.5);Wi(n,f.x-16*o,f.y+12*o,9*o*y,"#F7BD52"),Wi(n,f.x+f.w+16*o,f.y+14*o,9*o*y,"#F7BD52"),Ne(n,24*o,"700"),n.fillStyle=i.ink,n.fillText(a?.nameZh??r.toyId,h,f.y+u+24*o);const m=(r.dailyClearRateLabel??"4.2%").trim().replace(/^通关率\s*/,""),p=r.mode==="daily"?`通关率 ${m} · 耗时 ${Math.round(r.elapsedSec)}s · 击败全服 ${r.rankPercentile??92}% 玩家`:`${Hu[a?.rarity??"common"]} · 耗时 ${Math.round(r.elapsedSec)}s · 潮玩星币 +${r.starCoinsEarned}`;Ne(n,11.5*o,"600"),n.fillStyle=i.inkSoft,n.fillText(p,h,f.y+u+52*o,c.w-12*o);const S=s.bottomPanelRect;Et(n,S,i,24*o,"rgba(255, 250, 243, 0.88)","rgba(244, 232, 218, 0.90)",i.cardBorder,1.5,5),pi(n,{rect:s.shareBtnRect,label:"分享海报",variant:"outline"},i,o),pi(n,{rect:s.doubleBtnRect,label:r.doubleCoinsClaimed?"已领双倍星币":"双倍星币",variant:r.doubleCoinsClaimed?"outline":"secondary",disabled:r.doubleCoinsClaimed},i,o),pi(n,{rect:s.collectBtnRect,label:"收入展柜",variant:"outline"},i,o),pi(n,{rect:s.nextBtnRect,label:"下一关",variant:"primary"},i,o),n.restore()}function rv(n,e,t,i){const s=e.showcaseLayout,r=t.showcase;if(!s||!r)return;const o=e.scale,a=new Set(r.unlockedToyIds),l=Nl.get(r.selectedToyId)??At[0],c=a.has(l.id);n.save(),Et(n,s.backBtnRect,i,s.backBtnRect.h*.5,void 0,void 0,void 0,void 0,2),ya(n,s.backBtnRect.x+s.backBtnRect.w*.5,s.backBtnRect.y+s.backBtnRect.h*.5,16*o,i.ink),Et(n,s.titlePillRect,i,s.titlePillRect.h*.5,void 0,void 0,void 0,void 0,2),Ne(n,14*o,"700"),n.fillStyle=i.ink,n.textAlign="left",n.textBaseline="middle",n.fillText("我的潮玩柜",s.titlePillRect.x+14*o,s.titlePillRect.y+s.titlePillRect.h*.52);const h=`${r.unlockedToyIds.length} / ${At.length}`,d=Math.round(58*o),u={x:s.titlePillRect.x+s.titlePillRect.w-d-6*o,y:s.titlePillRect.y+5*o,w:d,h:s.titlePillRect.h-10*o};Ke(n,u.x,u.y,u.w,u.h,u.h*.5),n.fillStyle=i.isCeramic?"#E5DCD1":"#FCE8D2",n.fill(),Ne(n,11.5*o,"700"),n.fillStyle=i.isCeramic?i.ink:"#D66D2E",n.textAlign="center",n.fillText(h,u.x+u.w*.5,u.y+u.h*.54);for(const p of s.filterRects){const S=r.filter===p.filter;Et(n,p.rect,i,p.rect.h*.5,S?i.accentStart:i.pillBgTop,S?i.accentEnd:i.pillBgBot,S?"rgba(255,255,255,0.65)":i.pillBorder,1.2,S?2:1),Ne(n,11.5*o,S?"700":"600"),n.fillStyle=S?i.accentInk:i.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(p.label,p.rect.x+p.rect.w*.5,p.rect.y+p.rect.h*.52)}if(s.pagerPillRect&&s.prevPageRect&&s.nextPageRect){const p=s.pagerPillRect;Et(n,p,i,p.h*.5,i.cardBg,i.pillBgBot,i.cardBorder,1.3,2),ya(n,s.prevPageRect.x+s.prevPageRect.w*.48,s.prevPageRect.y+s.prevPageRect.h*.5,11.5*o,i.ink,!1),ya(n,s.nextPageRect.x+s.nextPageRect.w*.52,s.nextPageRect.y+s.nextPageRect.h*.5,11.5*o,i.ink,!0),Ne(n,11.5*o,"700"),n.fillStyle=i.ink,n.textAlign="center",n.textBaseline="middle",n.fillText(`${(r.pageIndex??0)+1} / ${r.pageCount??1}`,p.x+p.w*.5,p.y+p.h*.53)}const f=s.cardRect;Et(n,f,i,20*o,i.cardBg,i.pillBgBot,i.cardBorder,1.5,5);const g=f.x+14*o;Ne(n,16*o,"700"),n.fillStyle=i.ink,n.textAlign="left",n.textBaseline="middle",n.fillText(l.nameZh,g,f.y+22*o);const y=c?`已收录 · 核心: ${l.coreZh}`:l.unlockSource==="campaign"?`主线第 ${l.unlockTarget} 关解锁`:`今日限定累计 ${l.unlockTarget} 次解锁`;Ne(n,11*o,"500"),n.fillStyle=c?"#4C987D":i.inkSoft,n.fillText(`${Hu[l.rarity]} · ${y}`,g,f.y+42*o,f.w-94*o),s.shareBtnRect&&pi(n,{rect:s.shareBtnRect,label:"海报",variant:"outline"},i,o*.85),n.strokeStyle=i.isCeramic?"rgba(80,72,62,0.16)":"rgba(170,136,104,0.22)",n.lineWidth=1,n.beginPath(),n.moveTo(f.x+12*o,f.y+56*o),n.lineTo(f.x+f.w-12*o,f.y+56*o),n.stroke(),Ne(n,10.5*o,"600"),n.fillStyle=i.inkSoft,n.textAlign="left",n.fillText("主题皮肤切换（即时预览）",g,f.y+72*o),Vu(n,f.x+f.w-58*o,f.y+72*o,7.2*o),Ne(n,11*o,"700"),n.fillStyle=i.ink,n.textAlign="left",n.fillText(String(r.starCoins),f.x+f.w-47*o,f.y+73*o);const m=(p,S,M,_)=>{const C=r.activeTheme===S,A=r.unlockedThemes.includes(S),T=r.themeCosts[S];Et(n,p,i,14*o,C?"#FFFDF8":"rgba(244,237,228,0.85)",C?"#FCEFD9":"rgba(232,223,212,0.85)",C?"#F28B4B":i.isCeramic?"rgba(80,72,62,0.3)":"rgba(190,165,140,0.45)",C?2.2:1.2,C?2:1),_.forEach((x,v)=>{n.fillStyle=x,n.beginPath(),n.arc(p.x+14*o+v*10*o,p.y+p.h*.5,4.2*o,0,Math.PI*2),n.fill()}),Ne(n,12*o,"700"),n.fillStyle=i.ink,n.textAlign="left",n.fillText(M,p.x+48*o,p.y+p.h*.36),Ne(n,10*o,"600"),n.fillStyle=C?"#E17232":i.inkSoft;const E=C?"使用中":A?"点击切换":`${T} 星币解锁`;n.fillText(E,p.x+48*o,p.y+p.h*.68)};m(s.themeARect,"theme_blindbox","风格 A",["#F58B4B","#6EC6A8","#F6D265"]),m(s.themeBRect,"theme_ceramic","风格 B",["#C76F57","#7F9E8F","#D9B282"]),n.restore()}function ov(n,e,t,i,s){const r=e.scale,o=t.cardRect,a=i.daily;n.save(),n.fillStyle=s.scrim,n.fillRect(0,0,e.width,e.height),Et(n,o,s,24*r,s.cardBg,s.pillBgBot,s.cardBorder,1.8,8),Ol(n,t.closeBtnRect,s);const l=o.x+o.w*.5,c=Math.round(186*r),h=Math.round(34*r),d=n.createLinearGradient(l-c*.5,0,l+c*.5,0);d.addColorStop(0,"#F57A5C"),d.addColorStop(1,"#F5A558"),Ke(n,l-c*.5,o.y+24*r,c,h,h*.5),n.fillStyle=d,n.fill(),n.strokeStyle="#FFE3A3",n.lineWidth=1.6,n.stroke(),Ne(n,14.5*r,"700"),n.fillStyle="#FFFFFF",n.textAlign="center",n.textBaseline="middle",n.fillText("今日限定 · 地狱盲盒",l,o.y+24*r+h*.52),Ne(n,12.5*r,"600"),n.fillStyle=s.inkSoft,n.fillText(a?.dateKey??i.dailyDateKey??"每日全服同题",l,o.y+76*r);const u=o.x+22*r,f=(o.w-44*r-10*r)*.5,g=56*r;[{label:"预计通关率",val:(a?.clearRateLabel??i.dailyClearRateLabel??"4.2%").trim().replace(/^通关率\s*/,""),accent:"#E06B3A"},{label:"今日状态",val:a?.clearedToday?`最佳 ${Math.round(a.bestTimeSec??0)}s`:"待挑战",accent:"#4C987D"},{label:"累计通关",val:`${a?.totalDailyClears??0} 次`,accent:s.ink},{label:"击败全服",val:a?.rankPercentile?`${a.rankPercentile}%`:"挑战揭晓",accent:"#D88D2A"}].forEach((S,M)=>{const _=M%2,C=Math.floor(M/2),A=u+_*(f+10*r),T=o.y+98*r+C*(g+10*r);Ke(n,A,T,f,g,14*r),n.fillStyle="rgba(240, 229, 214, 0.56)",n.fill(),Ne(n,10.5*r,"600"),n.fillStyle=s.inkSoft,n.fillText(S.label,A+f*.5,T+18*r),Ne(n,16*r,"700"),n.fillStyle=S.accent,n.fillText(S.val,A+f*.5,T+39*r)});const p=a?.rewardToyId?Nl.get(a.rewardToyId):null;Ne(n,11.5*r,"600"),n.fillStyle=s.inkSoft,n.fillText(p?`累计解锁限定潮玩：${p.nameZh} · 零道具数学可解`:"高密度盲盒 + 冰封混搭 · 零道具数学可解",l,o.y+236*r);for(const S of t.buttons)pi(n,S,s,r);n.restore()}function av(n,e,t,i,s){const r=e.scale,o=t.cardRect;n.save(),n.fillStyle=s.scrim,n.fillRect(0,0,e.width,e.height),Et(n,o,s,24*r,s.cardBg,s.pillBgBot,s.cardBorder,1.8,8),Ol(n,t.closeBtnRect,s),Ne(n,19*r,"700"),n.fillStyle=s.ink,n.textAlign="center",n.textBaseline="middle",n.fillText("设置与隐私",o.x+o.w*.5,o.y+32*r);const a=o.x+22*r;n.textAlign="left",Ne(n,11.5*r,"600"),n.fillStyle=s.inkSoft,n.fillText("声音与反馈",a,o.y+52*r),n.fillText("画质档位",a,o.y+118*r),n.fillText("视觉主题",a,o.y+184*r);const l={x:o.x+20*r,y:o.y+294*r,w:o.w-40*r,h:Math.max(76*r,o.h-314*r)};Ke(n,l.x,l.y,l.w,l.h,14*r),n.fillStyle="rgba(235, 226, 214, 0.55)",n.fill(),n.strokeStyle="rgba(160, 138, 116, 0.25)",n.lineWidth=1,n.stroke(),Ne(n,11.5*r,"700"),n.fillStyle=s.ink,n.textAlign="left",n.fillText("隐私保护与合规说明",l.x+12*r,l.y+18*r),Ne(n,10.5*r,"500"),n.fillStyle=s.inkSoft,["本游戏为纯免费休闲益智体验，唯一虚拟","道具为「潮玩星币」。不收集非必要个人","隐私信息；全部激励视频均由玩家自主点","击观看并实时发放奖励，无强制分享。"].forEach((h,d)=>{n.fillText(h,l.x+12*r,l.y+38*r+d*16*r,l.w-24*r)}),i.settings?.privacyAccepted!==!1&&(Ne(n,10.5*r,"600"),n.fillStyle="#4C987D",n.textAlign="right",n.fillText("已同意隐私指引",l.x+l.w-12*r,l.y+l.h-16*r));for(const h of t.buttons)pi(n,h,s,r);n.restore()}function lv(n,e,t){const i=z_(t.theme);if(n.clearRect(0,0,e.width,e.height),t.screen==="playing"||t.screen==="dock_full"||t.screen==="daily_intro"||t.screen==="settings"){J_(n,e,t,i),Q_(n,e,t,i),ev(n,e,t,i);const s=new Map(t.powerUps.map(o=>[o.id,o])),r=t.animTimeSec??0;for(const o of e.powerUps)tv(n,o,s.get(o.id),i,e.scale,r);t.screen==="playing"&&nv(n,e,t,i)}t.screen==="dock_full"&&e.dockFullLayout?iv(n,e,e.dockFullLayout,t,i):t.screen==="win_unbox"?sv(n,e,t,i):t.screen==="showcase"?rv(n,e,t,i):t.screen==="daily_intro"&&e.dailyLayout?ov(n,e,e.dailyLayout,t,i):t.screen==="settings"&&e.settingsLayout&&av(n,e,e.settingsLayout,t,i)}function yh(n,e,t){const i=n.activeBoxes.map(u=>`${u.id}:${u.color}:${u.filled}/${u.capacity}:${u.hammerDeduct}`).join(","),s=n.dock.join(","),r=n.trayReserve.join(","),o=n.powerUps.map(u=>`${u.id}:${u.count}:${u.freeLeft??0}:${u.active?1:0}:${u.pulse?1:0}:${u.disabled?1:0}:${Math.ceil(u.cooldownSec??0)}`).join(","),a=n.guide?.visible?`${n.guide.targetNorm?.x.toFixed(3)??""},${n.guide.targetNorm?.y.toFixed(3)??""}|${n.guide.targetPx?.x??""},${n.guide.targetPx?.y??""}`:"0",l=n.win?`${n.win.toyId}:${n.win.isNewToy?1:0}:${n.win.doubleCoinsClaimed?1:0}:${n.win.starCoinsEarned}:${Math.round(n.win.elapsedSec)}:${n.win.rankPercentile??""}:${n.win.dailyClearRateLabel??""}`:"",c=n.showcase?`${n.showcase.filter}:${n.showcase.selectedToyId}:${n.showcase.unlockedToyIds.length}:${n.showcase.activeTheme}:${n.showcase.unlockedThemes.join(".")}:${n.showcase.starCoins}:${n.showcase.pageIndex??0}`:"",h=n.daily?`${n.daily.dateKey}:${n.daily.clearedToday?1:0}:${n.daily.totalDailyClears}:${n.daily.bestTimeSec??""}:${n.daily.rankPercentile??""}`:"",d=n.settings?`${n.settings.sound?1:0}${n.settings.music?1:0}${n.settings.haptic?1:0}:${n.settings.quality}:${n.settings.activeTheme}:${n.settings.unlockedThemes.join(".")}:${n.settings.privacyAccepted?1:0}`:"";return[e.width,e.height,e.safeTop,e.safeBottom,e.capsuleRect.left,e.capsuleRect.top,e.capsuleRect.width,e.capsuleRect.height,t.toFixed(2),n.screen,n.theme,n.levelNumber,n.mode,n.dailyDateKey??"",n.dailyClearRateLabel??"",Math.round(n.progressPct),n.remainingUnits,n.totalUnits,n.starCoins,n.combo,n.unlockedToyCount,n.totalToyCount,n.activeBoxSlots,n.extraBoxCanUnlock?1:0,n.dockSlots,n.extraSlotCanUnlock?1:0,n.hammerAiming?1:0,Math.ceil(n.xrayRemainingSec),n.revivesUsed,n.revivesMax,n.sidebarAvailable?1:0,n.sidebarClaimedToday?1:0,n.toastText??"",n.toastTone??"",i,s,r,o,a,l,c,h,d].join("|")}function cv(n){return!!(n.guide?.visible||n.hammerAiming||n.xrayRemainingSec>0||n.screen==="win_unbox"||n.dock.length===n.dockSlots-1&&n.dockSlots>=2||n.powerUps.some(e=>e.pulse||e.active)||n.extraBoxCanUnlock&&n.activeBoxSlots<3)}class hv{constructor(e){if(this.vm=null,this.layout=null,this.lastFingerprint="",this.dirty=!1,this.animTimeSec=0,this.animAccumSec=0,this.uploadCount=0,this.disposed=!1,this.texture=null,this.hudScene=null,this.hudCamera=null,this.quadGeo=null,this.quadMat=null,this.mode=e.mode,this.safeArea=e.safeArea,this.dpr=Math.min(Math.max(1,e.pixelRatio??1),2),e.canvas)this.canvas=e.canvas;else if(e.createCanvas)this.canvas=e.createCanvas();else if(typeof document<"u")this.canvas=document.createElement("canvas");else throw new Error("HudBridge requires a canvas or createCanvas factory outside DOM");if(this.ctx=this.canvas.getContext("2d"),this.resizeCanvasBuffer(),this.mode==="texture"){this.texture=new Eu(this.canvas),this.texture.colorSpace=jt,this.texture.generateMipmaps=!1,this.texture.minFilter=fn,this.texture.magFilter=fn,this.hudScene=new So,this.hudCamera=new Rl(-1,1,1,-1,0,1),this.quadGeo=new Sn(2,2),this.quadMat=new qt({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1});const t=new Ze(this.quadGeo,this.quadMat);this.hudScene.add(t)}}resize(e,t){this.disposed||(this.safeArea=e,typeof t=="number"&&Number.isFinite(t)&&(this.dpr=Math.min(Math.max(1,t),2)),this.resizeCanvasBuffer(),this.vm&&(this.layout=ga(this.safeArea,this.vm),this.lastFingerprint=yh(this.vm,this.safeArea,this.dpr),this.markDirtyAndRepaint()))}update(e){if(this.disposed)return;const t=yh(e,this.safeArea,this.dpr);this.vm=e,(!this.layout||t!==this.lastFingerprint)&&(this.layout=ga(this.safeArea,e),this.lastFingerprint=t,this.markDirtyAndRepaint())}tick(e){if(this.disposed||!this.vm||!this.layout||!cv(this.vm))return!1;const t=Math.max(0,Math.min(e,.1));this.animTimeSec+=t,this.animAccumSec+=t;const i=this.mode==="texture"?.05:.033;return this.animAccumSec<i?!1:(this.animAccumSec=0,this.markDirtyAndRepaint(),!0)}renderOverlay(e){if(this.disposed||this.mode!=="texture"||!this.texture||!this.hudScene||!this.hudCamera)return;this.dirty&&(this.texture.needsUpdate=!0,this.dirty=!1,this.uploadCount+=1);const t=e.autoClear;e.autoClear=!1,e.render(this.hudScene,this.hudCamera),e.autoClear=t}getTexture(){return this.texture}isDirty(){return this.dirty}getUploadCount(){return this.uploadCount}getLayout(){return this.layout}getAnchors(){if(!this.layout){const e={screen:"playing",theme:"theme_blindbox",activeBoxes:[],activeBoxSlots:2,extraBoxCanUnlock:!0,dockSlots:5,extraSlotCanUnlock:!0,trayReserve:[],hammerAiming:!1,xrayRemainingSec:0,revivesUsed:0,revivesMax:2,sidebarAvailable:!1};this.layout=ga(this.safeArea,e)}return this.layout.anchors}hitTest(e,t){return this.disposed||!this.layout?null:B_(this.layout,e,t)}dispose(){this.disposed||(this.disposed=!0,this.texture?.dispose(),this.quadGeo?.dispose(),this.quadMat?.dispose(),this.texture=null,this.hudScene=null,this.hudCamera=null,this.quadGeo=null,this.quadMat=null,this.layout=null,this.vm=null)}resizeCanvasBuffer(){const e=Math.max(1,Math.round(this.safeArea.width*this.dpr)),t=Math.max(1,Math.round(this.safeArea.height*this.dpr));this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t),this.dirty&&this.texture&&(this.texture.needsUpdate=!0)}markDirtyAndRepaint(){if(!this.ctx||!this.layout||!this.vm)return;this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0);const e={...this.vm,animTimeSec:this.vm.animTimeSec??this.animTimeSec};lv(this.ctx,this.layout,e),this.dirty=!0,this.mode==="overlay"&&(this.dirty=!1)}}const uv={id:"theme_blindbox",labelZh:"治愈盲盒",bgTop:"#FFF8EE",bgMid:"#F9ECDC",bgBottom:"#F1DFCA",bgGlow:"#FFFDF8",bgSunbeamStrength:.08,useSteppedPlinth:!1,plinthColor:"#F3E7D7",plinthTrimColor:"#E5CFAF",plinthShadowColor:"#8A6240",blockColors:{tangerine:"#ED7638",mint:"#48B38F",butter:"#EDBE3F",sky:"#4E9BDA",cream:"#F2E5D2",taro:"#8E6EC9"},woodColors:[],arrowColors:{tangerine:"#FFFFFF",mint:"#FFFFFF",butter:"#FFFFFF",sky:"#FFFFFF",cream:"#7D634C",taro:"#FFFFFF"},capColors:{tangerine:"#FFF4EA",mint:"#EAFFF7",butter:"#FFF8E0",sky:"#EBF6FF",cream:"#8E755E",taro:"#F5EFFF"},arrowStyle:"raised",blockRoughness:.34,blockMetalness:.04,blockClearcoat:.32,blockClearcoatRoughness:.22,blockBumpScale:.01,woodRoughness:.45,woodBumpScale:.018,arrowRoughness:.22,arrowBumpScale:.032,iceColor:"#B5EAFF",iceEmissive:"#58C8FF",iceOpacity:.56,mysteryBodyColor:"#D6D2CE",mysteryBadgeColor:"#FFFFFF",mysteryMetalness:.22,mysteryRoughness:.36,turnerBadgeColor:"#EDAE3C",turnerMetalness:.68,turnerRoughness:.24,blockedHighlight:"#FF3D36",blockedArc:"#FF4338",hintHighlight:"#FFD04D",magnetBeamColor:"#FFDA62",xrayTint:"#BBEBFF",xrayRimColor:"#5ED4FF",xrayOpacity:.24,trailColor:"#FFCA57",coreGlowColor:"#FFD266",confettiColors:["#ED7638","#48B38F","#EDBE3F","#4E9BDA","#8E6EC9","#FF7E9D"],lighting:{keyColor:"#FFF3DC",keyIntensity:2.1,keyPosition:[6.8,11.2,8.2],fillColor:"#CBE3FF",fillIntensity:.38,fillPosition:[-8.5,5.2,5.6],rimColor:"#FFE0B8",rimIntensity:.42,rimPosition:[-2.5,7.2,-9],hemiSky:"#FFF9F0",hemiGround:"#D6B696",hemiIntensity:.58,exposure:.96,shadowOpacity:.28,shadowRadius:4},env:{topColor:"#FFF8EB",keyPanelColor:"#FFEFCE",fillPanelColor:"#D2E7FF",floorColor:"#DCC2A4",intensity:.54},shelfWoodColor:"#DFBC8E",shelfBackColor:"#CEAA7C",shelfLedColor:"#FFE8B4",shelfSelectColor:"#FF9844",pedestalRingColor:"#FFD472",pedestalGlassTint:"#F4F8FB"},dv={id:"theme_ceramic",labelZh:"极简陶瓷",bgTop:"#F5F2EC",bgMid:"#EAE4D8",bgBottom:"#DFD8CA",bgGlow:"#FFFFFF",bgSunbeamStrength:.32,useSteppedPlinth:!0,plinthColor:"#E5DFD3",plinthTrimColor:"#C5A362",plinthShadowColor:"#5B5145",blockColors:{tangerine:"#B85B43",mint:"#618272",butter:"#C99B64",sky:"#5E778B",cream:"#E4DDD1",taro:"#7E6A82"},woodColors:["butter"],arrowColors:{tangerine:"#462118",mint:"#22332B",butter:"#4A3118",sky:"#1E2D38",cream:"#4F473E",taro:"#2F2231"},capColors:{tangerine:"#582C20",mint:"#2D4138",butter:"#5A3E20",sky:"#2B3B48",cream:"#60574D",taro:"#3D2E40"},arrowStyle:"engraved",blockRoughness:.64,blockMetalness:.02,blockClearcoat:.04,blockClearcoatRoughness:.55,blockBumpScale:.022,woodRoughness:.54,woodBumpScale:.036,arrowRoughness:.76,arrowBumpScale:-.028,iceColor:"#BBD7E0",iceEmissive:"#89B2BE",iceOpacity:.52,mysteryBodyColor:"#C8C2B7",mysteryBadgeColor:"#484139",mysteryMetalness:.08,mysteryRoughness:.62,turnerBadgeColor:"#C59E59",turnerMetalness:.78,turnerRoughness:.26,blockedHighlight:"#D44234",blockedArc:"#DC4C3C",hintHighlight:"#D6A44C",magnetBeamColor:"#E3BD6D",xrayTint:"#CFE0E5",xrayRimColor:"#8FB2BC",xrayOpacity:.24,trailColor:"#E5C686",coreGlowColor:"#F1C875",confettiColors:["#B85B43","#618272","#C99B64","#5E778B","#7E6A82","#C5A362"],lighting:{keyColor:"#FFF5E2",keyIntensity:2.5,keyPosition:[10,10.5,5.2],fillColor:"#D6DEE8",fillIntensity:.3,fillPosition:[-8,5.5,5.2],rimColor:"#F0DEC4",rimIntensity:.32,rimPosition:[-4,6.2,-9],hemiSky:"#F8F5EF",hemiGround:"#BFB3A2",hemiIntensity:.46,exposure:.94,shadowOpacity:.36,shadowRadius:2.8},env:{topColor:"#F9F6F0",keyPanelColor:"#FFEFD4",fillPanelColor:"#D5DEE8",floorColor:"#CFC5B5",intensity:.42},shelfWoodColor:"#CEAD81",shelfBackColor:"#BC9B70",shelfLedColor:"#FFE2AC",shelfSelectColor:"#C8784E",pedestalRingColor:"#E2C07A",pedestalGlassTint:"#F2F0EC"};function vr(n){return n==="theme_ceramic"?dv:uv}const fv={high:{tier:"high",maxPixelRatio:2,shadowsEnabled:!0,shadowMapSize:2048,shadowType:wa,useBlobShadow:!1,useEnvMap:!0,envMapIntensity:1,roundedSegments:4,maxParticles:160,antialias:!0},medium:{tier:"medium",maxPixelRatio:1.5,shadowsEnabled:!0,shadowMapSize:1024,shadowType:wa,useBlobShadow:!1,useEnvMap:!0,envMapIntensity:.78,roundedSegments:3,maxParticles:100,antialias:!0},low:{tier:"low",maxPixelRatio:1.25,shadowsEnabled:!1,shadowMapSize:0,shadowType:dd,useBlobShadow:!0,useEnvMap:!1,envMapIntensity:.45,roundedSegments:2,maxParticles:56,antialias:!1}};function qu(n){return fv[n]}function Yu(n){if(n?.explicitTier)return n.explicitTier;try{const t=n?.renderer?.getContext();if(t){const i=t.getExtension("WEBGL_debug_renderer_info"),r=String(i?t.getParameter(i.UNMASKED_RENDERER_WEBGL)??"":t.getParameter(t.RENDERER)??"").toLowerCase();if(r.includes("mali-4")||r.includes("adreno 3")||r.includes("adreno 4")||r.includes("powervr"))return"low";if(r.includes("swiftshader")||r.includes("llvmpipe")||r.includes("mali-g5")||r.includes("adreno 5"))return"medium"}}catch{}return(Number(globalThis.devicePixelRatio)||1)>=1.5?"high":"medium"}function Ts(n,e,t){const i=qu(e),s=t??Number(globalThis.devicePixelRatio)??1,r=Math.min(Math.max(1,s||1),i.maxPixelRatio);return n.setPixelRatio(r),n.outputColorSpace=jt,n.toneMapping=$h,n.shadowMap.enabled=i.shadowsEnabled,i.shadowsEnabled&&(n.shadowMap.type=i.shadowType),i}function $u(n,e,t){if(!qu(t).useEnvMap)return null;const s=new hl(n);s.compileEquirectangularShader();const r=new So;r.background=new Pe(e.env.floorColor);const o=[],a=(d,u,f,g,y,m)=>{const p=new Sn(d,u),S=new Pe(y).multiplyScalar(m),M=new qt({color:S,side:On}),_=new Ze(p,M);_.position.set(f[0],f[1],f[2]),_.lookAt(g[0],g[1],g[2]),r.add(_),o.push(p,M)};a(14,14,[0,9.5,0],[0,0,0],e.env.topColor,1.55),a(8,7,[7.5,5.5,6.5],[0,0,0],e.env.keyPanelColor,2.3),a(7,6.5,[-8,3.8,5],[0,0,0],e.env.fillPanelColor,1.35),a(10,3.2,[0,4.8,-8.5],[0,.5,0],e.env.keyPanelColor,1.65),a(16,16,[0,-5,0],[0,0,0],e.env.floorColor,.85);const l=new be(14,16,12),c=new qt({color:new Pe(e.bgMid).multiplyScalar(.92),side:Yt});r.add(new Ze(l,c)),o.push(l,c);const h=s.fromScene(r,.025);for(const d of o)d.dispose();return s.dispose(),h}function pv(n,e){const t=globalThis.document;if(!t)throw new Error("No CanvasFactory or document.createElement available for procedural textures.");const i=t.createElement("canvas");return i.width=n,i.height=e,i}function wo(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ct(n,e,t=!1){const i=new Eu(n);return i.colorSpace=e?jt:Zn,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=fi,i.magFilter=fn,t?(i.wrapS=pr,i.wrapT=pr):(i.wrapS=Kn,i.wrapT=Kn),i.needsUpdate=!0,i}function Rt(n){const e=n.getContext("2d");if(!e)throw new Error("Failed to acquire 2D canvas context for procedural texture.");return e}function er(n,e,t,i){n.beginPath();const s=i;n.moveTo(e,t-.34*s),n.lineTo(e+.31*s,t-.01*s),n.lineTo(e+.145*s,t-.01*s),n.lineTo(e+.145*s,t+.31*s),n.lineTo(e-.145*s,t+.31*s),n.lineTo(e-.145*s,t-.01*s),n.lineTo(e-.31*s,t-.01*s),n.closePath()}function _a(n,e,t,i){const s=i;n.beginPath(),n.moveTo(e,t-.28*s),n.lineTo(e,t+.28*s),n.moveTo(e-.2*s,t-.07*s),n.lineTo(e,t-.28*s),n.lineTo(e+.2*s,t-.07*s),n.lineCap="round",n.lineJoin="round"}function mv(n){const t=n(256,256),i=n(256,256),s=Rt(t),r=Rt(i),o=wo(104729);s.fillStyle="#FFFFFF",s.fillRect(0,0,256,256);const a=s.createRadialGradient(256*.42,256*.38,256*.08,256*.5,256*.5,256*.72);a.addColorStop(0,"rgba(255,255,255,0.06)"),a.addColorStop(.7,"rgba(244,238,232,0.02)"),a.addColorStop(1,"rgba(218,205,192,0.12)"),s.fillStyle=a,s.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let l=0;l<4200;l++){const c=o()*256,h=o()*256,d=.6+o()*1.4,u=115+Math.floor(o()*30);r.fillStyle=`rgb(${u},${u},${u})`,r.fillRect(c,h,d,d);const f=.015+o()*.02;s.fillStyle=o()>.5?`rgba(255,255,255,${f})`:`rgba(180,165,150,${f})`,s.fillRect(c,h,d,d)}return[Ct(t,!0,!0),Ct(i,!1,!0)]}function gv(n){const t=n(256,256),i=n(256,256),s=Rt(t),r=Rt(i),o=wo(229913);s.fillStyle="#FBF9F6",s.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let a=0;a<60;a++){const l=o()*256,c=o()*256,h=18+o()*44,d=s.createRadialGradient(l,c,0,l,c,h),u=o()>.5;d.addColorStop(0,u?"rgba(220,210,198,0.06)":"rgba(255,255,255,0.08)"),d.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=d,s.fillRect(l-h,c-h,h*2,h*2)}for(let a=0;a<5500;a++){const l=o()*256,c=o()*256,h=.5+o()*1.2,d=102+Math.floor(o()*52);r.fillStyle=`rgb(${d},${d},${d})`,r.fillRect(l,c,h,h),o()<.08?(s.fillStyle=`rgba(92,80,68,${.12+o()*.14})`,s.beginPath(),s.arc(l,c,.5+o()*.9,0,Math.PI*2),s.fill()):o()<.25&&(s.fillStyle=`rgba(255,252,248,${.04+o()*.04})`,s.fillRect(l,c,h,h))}return[Ct(t,!0,!0),Ct(i,!1,!0)]}function yv(n){const t=n(256,256),i=n(256,256),s=Rt(t),r=Rt(i),o=wo(884121);s.fillStyle="#F7EFE4",s.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let a=0;a<256;a++){const l=Math.sin(a/256*Math.PI*10+.4)*.5+Math.sin(a/256*Math.PI*23+1.2)*.3+Math.sin(a/256*Math.PI*41)*.2,c=Math.max(0,Math.min(1,.5+l*.45)),h=Math.round(220+c*28),d=Math.round(205+c*34),u=Math.round(186+c*38);s.fillStyle=`rgba(${h},${d},${u},0.48)`,s.fillRect(0,a,256,1.5);const f=Math.round(108+c*40);r.fillStyle=`rgb(${f},${f},${f})`,r.fillRect(0,a,256,1)}for(let a=0;a<65;a++){const l=o()*256,c=2+o()*5.5,h=(1+Math.floor(o()*3))*(Math.PI*2/256),d=o()*Math.PI*2;s.strokeStyle=`rgba(148,110,72,${.08+o()*.14})`,s.lineWidth=.8+o()*1.4,r.strokeStyle=`rgba(88,88,88,${.18+o()*.22})`,r.lineWidth=.8+o()*1.1,s.beginPath(),r.beginPath();for(let u=0;u<=256;u+=8){const f=l+Math.sin(u*h+d)*c;u===0?(s.moveTo(u,f),r.moveTo(u,f)):(s.lineTo(u,f),r.lineTo(u,f))}s.stroke(),r.stroke()}for(let a=0;a<520;a++){const l=o()*256,c=o()*256,h=3+o()*8;s.fillStyle=`rgba(128,92,58,${.07+o()*.08})`,s.fillRect(l,c,h,1),r.fillStyle="rgba(72,72,72,0.22)",r.fillRect(l,c,h,1)}return[Ct(t,!0,!0),Ct(i,!1,!0)]}function _v(n){const t=n(256,256),i=n(256,256),s=Rt(t),r=Rt(i);s.clearRect(0,0,256,256),r.fillStyle="#000000",r.fillRect(0,0,256,256);const o=256*.5,a=256*.5;return s.save(),s.translate(0,6),er(s,o,a,256*.88),s.lineJoin="round",s.lineWidth=32,s.strokeStyle="rgba(54,34,16,0.34)",s.stroke(),s.fillStyle="rgba(54,34,16,0.24)",s.fill(),s.restore(),s.save(),er(s,o,a,256*.85),s.lineJoin="round",s.lineWidth=30,s.strokeStyle="rgba(64,40,18,0.18)",s.stroke(),s.restore(),s.save(),er(s,o,a,256*.84),s.lineJoin="round",s.lineWidth=26,s.strokeStyle="#FFFFFF",s.stroke(),s.fillStyle="#FFFFFF",s.fill(),s.restore(),s.save(),s.translate(0,-3),er(s,o,a,256*.68),s.lineJoin="round",s.lineWidth=10,s.strokeStyle="rgba(255,255,255,0.65)",s.stroke(),s.restore(),r.save(),r.shadowColor="#FFFFFF",r.shadowBlur=12,er(r,o,a,256*.84),r.lineJoin="round",r.lineWidth=28,r.strokeStyle="#B8B8B8",r.stroke(),r.fillStyle="#FFFFFF",r.fill(),r.restore(),[Ct(t,!0),Ct(i,!1)]}function vv(n){const t=n(256,256),i=n(256,256),s=Rt(t),r=Rt(i);s.clearRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);const o=256*.5,a=256*.5;return s.save(),s.translate(0,3),_a(s,o,a,256*.84),s.lineWidth=24,s.strokeStyle="rgba(255,255,255,0.22)",s.stroke(),s.restore(),s.save(),_a(s,o,a,256*.84),s.lineWidth=22,s.strokeStyle="#FFFFFF",s.stroke(),s.restore(),r.save(),_a(r,o,a,256*.84),r.lineWidth=26,r.strokeStyle="#D8D8D8",r.stroke(),r.restore(),[Ct(t,!0),Ct(i,!1)]}function _h(n,e){const i=n(256,256),s=Rt(i),r=256*.5,o=256*.5;return s.clearRect(0,0,256,256),s.globalAlpha=e?.62:.68,e||(s.beginPath(),s.arc(r,o+4,46,0,Math.PI*2),s.strokeStyle="rgba(58,36,16,0.22)",s.lineWidth=14,s.stroke()),s.strokeStyle="#FFFFFF",s.lineWidth=e?11:14,s.beginPath(),s.arc(r,o,44,0,Math.PI*2),s.stroke(),s.fillStyle="#FFFFFF",s.beginPath(),s.arc(r,o,e?18:22,0,Math.PI*2),s.fill(),s.globalAlpha=1,Ct(i,!0)}function Mv(n){const t=n(128,128),i=Rt(t),s=128*.5,r=128*.5;return i.clearRect(0,0,128,128),i.globalAlpha=.55,i.strokeStyle="#FFFFFF",i.lineWidth=9,i.beginPath(),i.arc(s,r,24,0,Math.PI*2),i.stroke(),i.lineCap="round",i.lineWidth=8,i.beginPath(),i.moveTo(s-10,r-10),i.lineTo(s+10,r+10),i.moveTo(s+10,r-10),i.lineTo(s-10,r+10),i.stroke(),i.globalAlpha=1,Ct(t,!0)}function Sv(n){const t=n(256,256),i=n(256,256),s=Rt(t),r=Rt(i),o=wo(314159),a=s.createLinearGradient(0,0,256,256);a.addColorStop(0,"#EAFBFF"),a.addColorStop(.5,"#C4EEFF"),a.addColorStop(1,"#99DCF7"),s.fillStyle=a,s.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256),s.strokeStyle="rgba(255,255,255,0.85)",s.lineWidth=24,s.strokeRect(12,12,232,232),s.fillStyle="rgba(255,255,255,0.28)",s.beginPath(),s.moveTo(24,0),s.lineTo(86,0),s.lineTo(0,118),s.lineTo(0,56),s.closePath(),s.fill(),s.beginPath(),s.moveTo(150,0),s.lineTo(182,0),s.lineTo(0,224),s.lineTo(0,192),s.closePath(),s.fill();const l=(c,h,d,u,f,g)=>{let y=c,m=h,p=d;s.strokeStyle="rgba(255,255,255,0.9)",s.lineWidth=g,r.strokeStyle="#E8E8E8",r.lineWidth=g+1,s.beginPath(),r.beginPath(),s.moveTo(y,m),r.moveTo(y,m);for(let S=0;S<u;S++)p+=(o()-.5)*.85,y+=Math.cos(p)*f,m+=Math.sin(p)*f,s.lineTo(y,m),r.lineTo(y,m);s.stroke(),r.stroke()};l(32,22,.72,6,22,3),l(82,74,1.35,3,18,1.8),l(232,226,-2.35,5,22,2.8),l(224,34,2.4,4,20,2),l(30,220,-.68,4,20,1.9);for(let c=0;c<65;c++){const h=o()*256,d=o()*256,u=1+o()*3.5;s.fillStyle=`rgba(255,255,255,${.3+o()*.55})`,s.beginPath(),s.arc(h,d,u,0,Math.PI*2),s.fill()}return[Ct(t,!0),Ct(i,!1)]}function xv(n){const t=n(256,256),i=n(256,256),s=Rt(t),r=Rt(i);s.clearRect(0,0,256,256),r.fillStyle="#000000",r.fillRect(0,0,256,256);const o=256*.5,a=256*.5;s.font='800 162px "PingFang SC", "Helvetica Neue", Arial, sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(72,66,62,0.22)",s.fillText("?",o,a+12),s.fillStyle="#FFFFFF",s.strokeStyle="#FFFFFF",s.lineWidth=6,s.lineJoin="round",s.strokeText("?",o,a+6),s.fillText("?",o,a+6),s.strokeStyle="rgba(255,255,255,0.45)",s.lineWidth=8;const l=24,c=28,h=[[l,l,1,1],[256-l,l,-1,1],[l,256-l,1,-1],[256-l,256-l,-1,-1]];for(const[d,u,f,g]of h)s.beginPath(),s.moveTo(d+f*c,u),s.lineTo(d,u),s.lineTo(d,u+g*c),s.stroke();return r.font=s.font,r.textAlign="center",r.textBaseline="middle",r.shadowColor="#FFFFFF",r.shadowBlur=10,r.fillStyle="#FFFFFF",r.fillText("?",o,a+6),[Ct(t,!0),Ct(i,!1)]}function bv(n){const t=n(256,256),i=n(256,256),s=Rt(t),r=Rt(i);s.clearRect(0,0,256,256),r.fillStyle="#000000",r.fillRect(0,0,256,256);const o=256*.5,a=256*.5,l=(c,h,d)=>{c.beginPath();for(let y=0;y<8;y++){const m=y/8*Math.PI*2,p=m+.16,S=m+.34,M=(y+1)/8*Math.PI*2-.08;y===0&&c.moveTo(o+Math.cos(m)*90,a+Math.sin(m)*90),c.lineTo(o+Math.cos(p)*106,a+Math.sin(p)*106),c.lineTo(o+Math.cos(S)*106,a+Math.sin(S)*106),c.lineTo(o+Math.cos(M)*90,a+Math.sin(M)*90)}c.closePath(),c.strokeStyle=d,c.lineWidth=10,c.lineJoin="round",c.stroke(),c.globalCompositeOperation="destination-out",c.beginPath(),c.arc(o,a,72,0,Math.PI*2),c.fill(),c.globalCompositeOperation="source-over"};return s.save(),l(s,"#FFFFFF","#FFFFFF"),s.restore(),s.strokeStyle="rgba(255,255,255,0.95)",s.lineWidth=9,s.lineCap="round",s.beginPath(),s.arc(o,a,80,-Math.PI*.85,-Math.PI*.58),s.stroke(),s.beginPath(),s.arc(o,a,80,Math.PI*.15,Math.PI*.42),s.stroke(),r.save(),r.shadowColor="#FFFFFF",r.shadowBlur=8,l(r,"#FFFFFF","#FFFFFF"),r.restore(),[Ct(t,!0),Ct(i,!1)]}function wv(n){const t=n(256,256),i=Rt(t);i.clearRect(0,0,256,256);const s=i.createRadialGradient(256*.5,256*.5,256*.04,256*.5,256*.5,256*.48);return s.addColorStop(0,"rgba(72, 52, 34, 0.52)"),s.addColorStop(.38,"rgba(84, 62, 42, 0.28)"),s.addColorStop(.72,"rgba(95, 72, 50, 0.08)"),s.addColorStop(1,"rgba(95, 72, 50, 0)"),i.fillStyle=s,i.fillRect(0,0,256,256),Ct(t,!1)}function Tv(n){const t=n(128,128),i=Rt(t);i.clearRect(0,0,128,128);const s=i.createRadialGradient(128*.5,128*.5,0,128*.5,128*.5,128*.5);return s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.28,"rgba(255,244,210,0.6)"),s.addColorStop(.65,"rgba(255,224,150,0.16)"),s.addColorStop(1,"rgba(255,224,150,0)"),i.fillStyle=s,i.fillRect(0,0,128,128),Ct(t,!0)}function Ev(n){const t=n(128,128),i=Rt(t);i.clearRect(0,0,128,128);const s=128*.5,r=128*.5,o=i.createRadialGradient(s,r,0,s,r,128*.42);o.addColorStop(0,"rgba(255,255,255,0.9)"),o.addColorStop(.4,"rgba(255,240,196,0.35)"),o.addColorStop(1,"rgba(255,240,196,0)"),i.fillStyle=o,i.fillRect(0,0,128,128),i.fillStyle="#FFFFFF",i.beginPath();const a=52,l=11;for(let c=0;c<8;c++){const h=c%2===0?a:l,d=c*Math.PI/4,u=s+Math.cos(d)*h,f=r+Math.sin(d)*h;c===0?i.moveTo(u,f):i.lineTo(u,f)}return i.closePath(),i.fill(),Ct(t,!0)}function Zu(n){const e=n??pv,[t,i]=mv(e),[s,r]=gv(e),[o,a]=yv(e),[l,c]=_v(e),[h,d]=vv(e),u=_h(e,!1),f=_h(e,!0),g=Mv(e),[y,m]=Sv(e),[p,S]=xv(e),[M,_]=bv(e),C=wv(e),A=Tv(e),T=Ev(e),E=[t,i,s,r,o,a,l,c,h,d,u,f,g,y,m,p,S,M,_,C,A,T];return{vinylMap:t,vinylBumpMap:i,ceramicMap:s,ceramicBumpMap:r,beechWoodMap:o,beechWoodBumpMap:a,arrowRaisedMap:l,arrowRaisedBumpMap:c,arrowEngravedMap:h,arrowEngravedBumpMap:d,capFrontRaisedMap:u,capFrontEngravedMap:f,capBackMap:g,iceFrostMap:y,iceFrostBumpMap:m,mysteryBadgeMap:p,mysteryBadgeBumpMap:S,turnerGearMap:M,turnerGearBumpMap:_,blobShadowMap:C,softGlowMap:A,sparkleStarMap:T,dispose:()=>{for(const x of E)x.dispose()}}}const tr=new F;function yn(n,e,t,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;tr.copy(e),tr[i]=0,tr.normalize();const c=.5*o/(o+a),h=1-tr.angleTo(n)/l;return Math.sign(tr[t])===1?h*c:a/(o+a)+c+c*(1-h)}class ct extends ut{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new F,l=new F,c=new F(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,g=new F,y=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),u[p+0]=yn(g,l,"z","y",r,i),u[p+1]=1-yn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),u[p+0]=1-yn(g,l,"z","y",r,i),u[p+1]=1-yn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),u[p+0]=1-yn(g,l,"x","z",r,e),u[p+1]=yn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),u[p+0]=1-yn(g,l,"x","z",r,e),u[p+1]=1-yn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),u[p+0]=1-yn(g,l,"x","y",r,e),u[p+1]=1-yn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),u[p+0]=yn(g,l,"x","y",r,e),u[p+1]=1-yn(g,l,"y","x",r,t);break}}}function Ku(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ht;let c=0;for(let h=0;h<n.length;++h){const d=n[h];let u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const d=[];for(let u=0;u<n.length;++u){const f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(const h in r){const d=vh(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][u]);const g=vh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function vh(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new on(o,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const d=l/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){const y=h.getComponent(u,g);a.setComponent(u+d,g,y)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}const Es=.92,Av=1.92,Ju=.14,ju=Es*.5+.004,Mh=.72,Sh=.42;new F;const Xi=new F,fr=new F,Nn=new F,mo=new it,mi=new F,Ds=new F,qi=new Si,xh=new F,Qu=new F(1,0,0),Cv=new F(0,1,0);function ml(n,e=new F){const t=Mi[n];return e.set(t[0],t[1],t[2])}function nr(n,e,t=1,i){const s=n.cells[0];if(n.cells.length>=2){const r=n.cells[1];mi.set((s.x+r.x)*.5,(s.y+r.y)*.5,(s.z+r.z)*.5);const o=r.x-s.x,a=r.y-s.y,l=r.z-s.z;Xi.set(o,a,l).normalize(),qi.setFromUnitVectors(Qu,Xi)}else mi.set(s.x,s.y,s.z),qi.identity();i&&mi.add(i),Ds.set(t,t,t),e.compose(mi,qi,Ds)}function Rv(n,e,t,i,s){Nn.copy(e).normalize(),fr.copy(t).normalize(),Xi.crossVectors(fr,Nn).normalize(),mo.makeBasis(Xi,fr,Nn),qi.setFromRotationMatrix(mo),mi.copy(n).addScaledVector(Nn,ju),Ds.set(i,i,1),s.compose(mi,qi,Ds)}function va(n,e,t,i){Nn.copy(e).normalize(),xh.copy(Math.abs(Nn.y)<.9?Cv:Qu),Xi.crossVectors(xh,Nn).normalize(),fr.crossVectors(Nn,Xi).normalize(),mo.makeBasis(Xi,fr,Nn),qi.setFromRotationMatrix(mo),mi.copy(n).addScaledVector(Nn,ju),Ds.set(t,t,1),i.compose(mi,qi,Ds)}const Pv=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function Fv(n,e){const t=ml(n.direction),i=n.cells.length>=2,s=n.cells[0],r=new F(s.x,s.y,s.z);let o=null;if(i){const l=n.cells[1];r.set((s.x+l.x)*.5,(s.y+l.y)*.5,(s.z+l.z)*.5),o=new F(l.x-s.x,l.y-s.y,l.z-s.z).normalize()}e&&r.add(e);const a=[];for(const l of Pv){const c=new F(l[0],l[1],l[2]),h=o!==null&&Math.abs(c.dot(o))>.8,d=r.clone().addScaledVector(c,h?.5:0),u=c.dot(t);u>.8?a.push({center:d,normal:c,size:Sh,role:"front"}):u<-.8?a.push({center:d,normal:c,size:Sh*.86,role:"back"}):a.push({center:d,normal:c,size:i&&!h?Mh*1.1:Mh,role:"side"})}return a}function bh(n){return new ct(Es,Es,Es,Math.max(2,n),Ju)}function wh(n){return new ct(Av,Es,Es,Math.max(2,n),Ju)}function Th(n){return new ct(.99,.99,.99,Math.max(2,n),.13)}function Iv(n){return new ct(1.03,1.03,1.03,Math.max(2,n),.14)}function Dv(){return new Sn(1,1)}function Lv(){const n=new ct(10.5,.42,10.5,3,.08);n.translate(0,-.46,0);const e=new ct(7.2,.34,7.2,3,.07);e.translate(0,-.14,0);const t=Ku([n,e],!1);if(n.dispose(),e.dispose(),!t)throw new Error("Failed to merge stepped plinth geometry.");return t.computeVertexNormals(),t}function ed(n){return new Gn({side:Yt,depthWrite:!1,toneMapped:!1,uniforms:{uTopColor:{value:new Pe(n.bgTop)},uMidColor:{value:new Pe(n.bgMid)},uBottomColor:{value:new Pe(n.bgBottom)},uGlowColor:{value:new Pe(n.bgGlow)},uSunbeamStrength:{value:n.bgSunbeamStrength}},vertexShader:`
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
    `})}function Bv(n){return new Gn({transparent:!0,depthWrite:!1,blending:Hi,uniforms:{uTint:{value:new Pe(n.xrayTint)},uRimColor:{value:new Pe(n.xrayRimColor)},uOpacity:{value:n.xrayOpacity}},vertexShader:`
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
    `})}function K(n,e={}){const t=!!e.ceramic;return e.transparent&&(e.opacity??1)<.7?new yr({color:n,roughness:e.roughness??.08,metalness:e.metalness??.02,transmission:0,transparent:!0,opacity:e.opacity??.34,clearcoat:1,clearcoatRoughness:.08,depthWrite:!1}):new _n({color:n,roughness:e.roughness??(t?.56:.32),metalness:e.metalness??.04,emissive:e.emissive??"#000000",emissiveIntensity:e.emissiveIntensity??0})}function B(n,e,t,i=[0,0,0],s=[0,0,0],r=[1,1,1]){const o=new Ze(e,t);return o.position.set(i[0],i[1],i[2]),o.rotation.set(s[0],s[1],s[2]),o.scale.set(r[0],r[1],r[2]),o.castShadow=!0,o.receiveShadow=!0,n.add(o),o}function bi(n,e,t,i,s,r,o,a=!0){const l=K(e,{roughness:.14,metalness:.1}),c=K("#FFFFFF",{roughness:.1,emissive:"#FFFFFF",emissiveIntensity:.3});for(const h of[-1,1])if(B(n,new be(r,12,10),l,[h*i,t,s]),B(n,new be(r*.36,8,8),c,[h*i-r*.25,t+r*.28,s+r*.78]),a){const d=K(o?"#D99B8C":"#FFA6AE",{roughness:.55,ceramic:o});B(n,new be(r*.9,10,8),d,[h*(i+.11),t-.08,s-.01],[0,0,0],[1.2,.7,.5])}}function zl(n,e){const t=e.ceramicStyle?"#E5C57B":"#FFD44C",i=e.ceramicStyle?"#C76F57":"#FF8A3D",s=K(t,{roughness:e.ceramicStyle?.52:.26,ceramic:e.ceramicStyle}),r=K(i,{roughness:.3,ceramic:e.ceramicStyle});B(n,new be(.46,20,16),s,[0,.36,-.02],[0,0,0],[1.02,.82,1.18]),B(n,new mt(.22,.36,12),s,[0,.54,-.5],[-.9,0,0]);for(const o of[-1,1])B(n,new be(.22,14,10),s,[o*.42,.38,-.02],[0,0,o*.35],[.46,.76,1.1]);B(n,new be(.35,20,16),s,[0,.86,.12]),B(n,new be(.08,10,8),s,[0,1.2,.08],[0,0,.2],[.8,1.2,.8]),B(n,new be(.16,14,10),r,[0,.79,.46],[.1,0,0],[1.28,.46,.92]),bi(n,"#2A221E",.92,.15,.42,.052,e.ceramicStyle)}function Uv(n,e){const t=K(e.ceramicStyle?"#F0ECE4":"#FFF7EA",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#C76F57":"#F69A4F",{ceramic:e.ceramicStyle}),s=K(e.ceramicStyle?"#A8523E":"#E85B48",{ceramic:e.ceramicStyle}),r=K("#F7C948",{roughness:.2,metalness:.78,emissive:"#FFD060",emissiveIntensity:e.forCore?.35:.12});B(n,new be(.42,20,16),t,[0,.38,0],[0,0,0],[1,.96,.94]),B(n,new be(.39,20,16),t,[0,.88,.02],[0,0,0],[1.1,.94,.98]),B(n,new be(.24,16,12),i,[0,1.07,.08],[0,0,0],[1.28,.62,.8]);for(const a of[-1,1]){B(n,new mt(.15,.28,10),i,[a*.28,1.24,.02],[0,0,-a*.25]),B(n,new mt(.09,.18,8),s,[a*.27,1.22,.09],[0,0,-a*.25]),B(n,new be(.12,12,10),t,[a*.2,.08,.26],[0,0,0],[1.05,.65,1.3]);for(const l of[-.04,.03])B(n,new Je(.012,.012,.2,6),i,[a*.36,.84+l,.29],[0,0,Math.PI*.5+a*l*2.5])}B(n,new an(.105,.26,8,10),i,[.44,.72,.14],[.15,0,-.35]),B(n,new be(.115,12,10),t,[.51,.9,.18]),B(n,new an(.095,.22,8,10),t,[-.3,.38,.26],[.65,0,.25]),B(n,new Tt(.28,.055,10,24),s,[0,.64,.02],[Math.PI*.5,0,0]),B(n,new be(.11,14,12),r,[0,.55,.31]);const o=K("#3B2A20",{roughness:.3});for(const a of[-1,1])B(n,new Tt(.065,.018,6,12,Math.PI),o,[a*.15,.91,.37],[0,0,0]);B(n,new be(.036,8,8),s,[0,.84,.4]),B(n,new Tt(.16,.065,8,14,Math.PI*1.2),i,[-.36,.32,-.22],[0,Math.PI*.5,.4])}function kv(n,e){const t=K(e.ceramicStyle?"#D99E6F":"#F8AA5C",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#F0ECE4":"#FFF4E3",{ceramic:e.ceramicStyle}),s=K("#D5DDE5",{roughness:.24,metalness:.68}),r=K("#FFD25A",{roughness:.2,metalness:.72,emissive:"#FFCD55",emissiveIntensity:.3});B(n,new be(.36,18,14),t,[0,.36,0],[0,0,0],[1,1.02,.92]),B(n,new be(.24,14,12),i,[0,.34,.16],[0,0,0],[.95,.95,.6]);for(const o of[-1,1])B(n,new an(.085,.16,6,10),t,[o*.17,.12,.08]),B(n,new an(.08,.2,6,10),t,[o*.36,.42,.06],[0,0,o*.5]),B(n,new mt(.12,.24,10),t,[o*.22,1.15,0],[0,0,-o*.25]);if(B(n,new be(.34,18,14),t,[0,.86,0],[0,0,0],[1.08,.94,.96]),B(n,new be(.2,14,10),i,[0,.76,.2],[0,0,0],[1,.68,.7]),bi(n,"#2A1E18",.89,.13,.3,.044,e.ceramicStyle),B(n,new be(.032,8,8),K("#E9857E"),[0,.81,.33]),B(n,new Tt(.27,.045,10,24),s,[0,.6,0],[Math.PI*.5,0,0]),B(n,new Ns(.095,0),r,[0,.5,.3],[0,0,Math.PI*.25]),B(n,new Tt(.18,.06,8,14,Math.PI*1.1),t,[.34,.36,-.18],[.2,-.5,-.4]),e.forCore)B(n,new Tt(.54,.038,8,24),r,[0,.9,0],[1.22,.25,0]);else{const o=K("#EAF7FF",{transparent:!0,opacity:.28,roughness:.06});B(n,new be(.49,24,18),o,[0,.9,0])}}function Nv(n,e){const t=K(e.ceramicStyle?"#D9B282":"#F4B860",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#F0ECE4":"#FFF4E2",{ceramic:e.ceramicStyle}),s=K("#93A5B5",{roughness:.3,metalness:.6}),r=K("#5AE8D6",{roughness:.15,emissive:"#4CE0D0",emissiveIntensity:.45});B(n,new ct(.56,.5,.46,3,.12),t,[0,.38,0]),B(n,new be(.11,12,10),r,[0,.4,.23]),B(n,new ct(.68,.56,.58,3,.16),t,[0,.9,0]),B(n,new ct(.42,.22,.24,2,.08),i,[0,.78,.25]),B(n,new ct(.5,.15,.08,2,.05),r,[0,.95,.27]);for(const o of[-1,1])B(n,new mt(.14,.28,4),t,[o*.24,1.28,0],[0,Math.PI*.25,-o*.22]),B(n,new ct(.16,.24,.2,2,.05),s,[o*.18,.12,.02]),B(n,new ct(.14,.28,.16,2,.05),s,[o*.36,.4,.04]);B(n,new be(.05,8,8),K("#2F3437"),[0,.81,.37]),B(n,new Tt(.14,.055,8,14,Math.PI*1.2),t,[0,.46,-.28],[0,Math.PI*.5,.3])}function Ov(n,e){const t=K(e.ceramicStyle?"#F0ECE4":"#FFF9F4",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#C78A86":"#FFBBC5",{ceramic:e.ceramicStyle}),s=K(e.ceramicStyle?"#C76F57":"#FF9652",{ceramic:e.ceramicStyle});B(n,new be(.4,18,14),t,[0,.36,0],[0,0,0],[1.06,.9,1]),B(n,new be(.36,18,14),t,[0,.86,.02],[0,0,0],[1.08,.94,.98]);for(const r of[-1,1])B(n,new an(.11,.42,8,12),t,[r*.34,.88,-.02],[.15,0,r*.52]),B(n,new an(.06,.3,6,10),i,[r*.36,.84,.05],[.15,0,r*.52]),B(n,new be(.11,10,8),t,[r*.2,.1,.22],[0,0,0],[1,.7,1.2]);bi(n,"#3B2D2B",.88,.14,.34,.044,e.ceramicStyle),B(n,new be(.036,8,8),i,[0,.82,.38]),B(n,new be(.15,12,10),t,[0,.24,-.38]),B(n,new mt(.11,.28,8),s,[0,.42,.34],[Math.PI,0,.3])}function zv(n,e){const t=K(e.ceramicStyle?"#A88263":"#C4956A",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#7F6049":"#9E714B",{ceramic:e.ceramicStyle}),s=K(e.ceramicStyle?"#9AB6C0":"#9ADBF5",{roughness:.15,transparent:!e.forCore,opacity:.78}),r=K(e.ceramicStyle?"#D4844A":"#FFA732",{roughness:.28,emissive:"#FFB840",emissiveIntensity:.15}),o=K("#6CB876",{roughness:.45});B(n,new Tt(.49,.09,10,24),K("#D9B996",{ceramic:e.ceramicStyle}),[0,.14,0],[Math.PI*.5,0,0]),B(n,new Je(.46,.46,.14,20),s,[0,.12,0]),B(n,new be(.39,18,14),t,[0,.4,-.02],[0,0,0],[1.02,.85,1.18]),B(n,new ct(.48,.4,.52,3,.16),t,[0,.72,.12]),B(n,new ct(.32,.26,.2,2,.09),i,[0,.68,.36]);for(const a of[-1,1])B(n,new be(.08,10,8),t,[a*.22,.9,0],[0,0,0],[.7,1,.6]),B(n,new ut(.09,.02,.02),K("#3B2A20"),[a*.14,.77,.38]);B(n,new be(.14,14,12),r,[0,1.03,.06],[0,0,0],[1.06,.9,1.06]),B(n,new be(.06,8,8),o,[.07,1.16,.06],[0,0,.6],[1.5,.45,.8])}function Gv(n,e){const t=K(e.ceramicStyle?"#F0ECE4":"#FFF8EE",{transparent:!e.forCore,opacity:.48,roughness:.12}),i=K(e.ceramicStyle?"#C79B74":"#D9AE84",{roughness:.32,ceramic:e.ceramicStyle}),s=K("#42291E",{roughness:.16,metalness:.08}),r=K(e.ceramicStyle?"#C76F57":"#F38AA0",{roughness:.32}),o=K("#FFFFFF",{roughness:.22});B(n,new Je(.37,.26,.72,22),i,[0,.44,0]),B(n,new Je(.41,.29,.84,24),t,[0,.46,0]);const a=[[-.14,.16,.22],[.04,.14,.24],[.18,.17,.16],[-.2,.28,.15],[.11,.27,.22],[-.04,.26,-.2]];for(const l of a)B(n,new be(.085,12,10),s,l);bi(n,"#FFFFFF",.44,.08,.36,.025,e.ceramicStyle,!0),B(n,new Tt(.41,.048,10,24),o,[0,.88,0],[Math.PI*.5,0,0]),B(n,new be(.39,20,14,0,Math.PI*2,0,Math.PI*.5),t,[0,.88,0]),B(n,new Je(.07,.07,.58,14),r,[.09,1.15,0],[0,0,-.2]);for(let l=0;l<3;l++)B(n,new Tt(.072,.015,6,14),o,[.05+l*.028,1+l*.14,0],[Math.PI*.5,0,-.2])}function Hv(n,e){const t=K(e.ceramicStyle?"#7F9E8F":"#85C47C",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#F0ECE4":"#FFF9F0",{ceramic:e.ceramicStyle}),s=K(e.ceramicStyle?"#C75757":"#FF5E6C",{roughness:.25}),r=K("#5AA363");for(let o=0;o<4;o++)B(n,new Je(.44,.45,.09,22),o%2===0?t:i,[0,.1+o*.13,0]);B(n,new Je(.45,.44,.12,22),i,[0,.62,0]),B(n,new be(.18,14,12),i,[0,.78,0],[0,0,0],[1.1,.75,1.1]),B(n,new mt(.17,.3,14),s,[0,.96,0],[Math.PI,0,.12]),B(n,new be(.15,12,10),s,[.01,.92,0]),B(n,new mt(.12,.08,6),r,[.03,1.07,0])}function Vv(n,e){const t=K(e.ceramicStyle?"#D9A76E":"#F2B463",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#8A4848":"#A64D58",{roughness:.35,emissive:"#D45B66",emissiveIntensity:.2});B(n,new be(.42,20,14),t,[0,.56,0],[0,0,.12],[1.18,.86,.56]),B(n,new mt(.28,.34,8),t,[-.52,.54,0],[0,0,-Math.PI*.5],[1,1,.45]),B(n,new ut(.32,.14,.12),t,[.02,.94,0],[0,0,-.08]),B(n,new Ns(.14,0),i,[.02,.56,.24]),bi(n,"#52341F",.64,.26,.2,.042,e.ceramicStyle,!1),B(n,new Je(.36,.4,.08,18),K("#EFE6D8"),[0,.06,0])}function Wv(n,e){const t=K(e.ceramicStyle?"#F0ECE4":"#FFFBF5",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#3B4A41":"#2C4236",{roughness:.72}),s=K(e.ceramicStyle?"#D47B5E":"#FF865E",{roughness:.28,emissive:"#FF865E",emissiveIntensity:.14});B(n,new ct(.76,.66,.52,4,.22),t,[0,.42,0]),B(n,new ct(.46,.36,.55,3,.06),i,[0,.26,0]),B(n,new ct(.54,.18,.4,3,.08),s,[0,.79,0],[0,0,.08]),bi(n,"#2A221E",.52,.14,.26,.04,e.ceramicStyle)}function Xv(n,e){const t=K(e.ceramicStyle?"#E8CA89":"#FFDD78",{roughness:.24,ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#8A4F2C":"#9E5322",{roughness:.16}),s=K("#FFFBF3",{roughness:.4}),r=K("#E94452",{roughness:.15,emissive:"#FF4B5C",emissiveIntensity:.22});B(n,new Je(.46,.5,.09,22),s,[0,.06,0]),B(n,new Je(.32,.42,.54,22),t,[0,.36,0]),B(n,new Je(.33,.35,.14,22),i,[0,.64,0]),B(n,new be(.14,12,10),s,[0,.78,0],[0,0,0],[1.1,.75,1.1]),B(n,new be(.125,14,12),r,[0,.94,0]),B(n,new Je(.015,.015,.2,6),K("#5A9E5A"),[.04,1.09,0],[0,0,-.35]),bi(n,"#4A2B18",.38,.12,.37,.036,e.ceramicStyle)}function qv(n,e){const t=K(e.ceramicStyle?"#D9B282":"#EAB880",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#C76F57":"#FF8FAF",{roughness:.22}),s=K(e.ceramicStyle?"#7F9E8F":"#85CFA8",{roughness:.22}),r=["#FFD45A","#77B9E8","#A88EDB","#FFFFFF"];B(n,new Tt(.36,.17,14,24),t,[0,.22,0],[Math.PI*.5,0,0]),B(n,new Tt(.36,.15,12,24),i,[0,.29,0],[Math.PI*.5,0,0]),B(n,new Tt(.28,.14,12,22),t,[0,.58,0],[Math.PI*.5,.12,0]),B(n,new Tt(.28,.125,12,22),s,[0,.64,0],[Math.PI*.5,.12,0]);for(let o=0;o<8;o++){const a=o/8*Math.PI*2,l=K(r[o%r.length]);B(n,new an(.022,.06,4,6),l,[Math.cos(a)*.36,.44,Math.sin(a)*.36],[Math.PI*.5,a,.3])}B(n,new Ns(.14,0),K("#FFE175",{emissive:"#FFCE54",emissiveIntensity:.35}),[0,.94,0])}function Yv(n,e){const t=K(e.ceramicStyle?"#E4DFD5":"#EDE8DF",{ceramic:e.ceramicStyle}),i=K("#666B6E",{roughness:.4}),s=K(e.ceramicStyle?"#8DA396":"#8FA67E",{roughness:.25,emissive:"#8FA67E",emissiveIntensity:.15}),r=K(e.ceramicStyle?"#C76F57":"#C95A63",{roughness:.32}),o=K("#3B3D40",{roughness:.5});B(n,new ct(.68,1.02,.28,3,.09),t,[0,.56,0]),B(n,new ct(.54,.4,.06,2,.04),i,[0,.77,.14]),B(n,new ut(.42,.28,.04),s,[0,.77,.16]),B(n,new ut(.18,.06,.07),o,[-.15,.36,.16]),B(n,new ut(.06,.18,.07),o,[-.15,.36,.16]),B(n,new Je(.052,.052,.07,12),r,[.18,.42,.16],[Math.PI*.5,0,0]),B(n,new Je(.052,.052,.07,12),r,[.09,.33,.16],[Math.PI*.5,0,0]);for(let a=0;a<3;a++)B(n,new ut(.02,.11,.03),o,[.12+a*.05,.16,.145],[0,0,-.5])}function $v(n,e){const t=K(e.ceramicStyle?"#F0ECE4":"#FAF8F5",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#C76F57":"#EE7B56",{ceramic:e.ceramicStyle}),s=K("#2F3944",{roughness:.08,metalness:.85}),r=K("#B5BEC6",{roughness:.3,metalness:.7});B(n,new ct(.42,.4,.22,2,.07),t,[0,.44,-.22]),B(n,new ct(.46,.42,.36,3,.12),t,[0,.4,0]),B(n,new ut(.24,.14,.06),r,[0,.44,.18]),B(n,new ut(.46,.06,.38),i,[0,.24,0]);for(const o of[-1,1])B(n,new an(.085,.2,6,10),t,[o*.3,.42,0],[0,0,o*.28]),B(n,new an(.095,.14,6,10),t,[o*.13,.14,0]),B(n,new ct(.16,.09,.22,2,.04),i,[o*.13,.05,.03]);B(n,new be(.36,22,18),t,[0,.88,0]),B(n,new be(.26,18,14),s,[0,.88,.18],[0,0,0],[1.1,.92,.72]),B(n,new Tt(.27,.042,8,22),r,[0,.62,0],[Math.PI*.5,0,0]),B(n,new Je(.015,.015,.2,6),r,[.34,1.06,0]),B(n,new be(.04,8,8),i,[.34,1.18,0])}function Zv(n,e){const t=K(e.ceramicStyle?"#7F9E8F":"#7BC5B8",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#D9B282":"#F4CA69",{ceramic:e.ceramicStyle}),s=K("#2E3A40",{roughness:.18}),r=K("#72F2E2",{emissive:"#58EAD6",emissiveIntensity:.55});B(n,new ct(.76,.6,.48,3,.12),t,[0,.64,0]),B(n,new ct(.56,.36,.06,2,.05),s,[0,.68,.23]);for(const o of[-1,1])B(n,new be(.055,10,8),r,[o*.13,.72,.27]),B(n,new Je(.02,.02,.34,6),i,[o*.18,1.06,0],[0,0,-o*.36]),B(n,new be(.045,8,8),i,[o*.24,1.22,0]),B(n,new ct(.18,.24,.22,2,.06),i,[o*.18,.14,0]);B(n,new ut(.24,.03,.04),r,[0,.59,.27]),B(n,new Je(.05,.05,.06,10),i,[.32,.44,.24],[Math.PI*.5,0,0])}function Kv(n,e){const t=K(e.ceramicStyle?"#F0ECE4":"#FAF3E7",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#C76F57":"#F28F4B",{ceramic:e.ceramicStyle}),s=K("#42484E",{roughness:.28,metalness:.72}),r=K("#66B8E8",{roughness:.08,metalness:.35,emissive:"#66B8E8",emissiveIntensity:.25});B(n,new ct(.84,.62,.42,3,.12),t,[0,.48,0]),B(n,new ct(.86,.22,.44,2,.06),i,[0,.46,0]),B(n,new Je(.22,.24,.16,20),s,[0,.48,.24],[Math.PI*.5,0,0]),B(n,new Je(.15,.15,.18,18),r,[0,.48,.26],[Math.PI*.5,0,0]),B(n,new ct(.18,.12,.08,2,.03),K("#FFE9A8",{emissive:"#FFE080",emissiveIntensity:.3}),[.24,.68,.21]),B(n,new Je(.08,.08,.1,14),i,[-.26,.82,0]),B(n,new ut(.14,.14,.05),K("#F58B4B"),[-.14,.12,.2]),B(n,new ut(.14,.14,.05),K("#6EC6A8"),[0,.12,.2]),B(n,new ut(.14,.14,.05),K("#77B9E8"),[.14,.12,.2])}function Jv(n,e){const t=K(e.ceramicStyle?"#7C92A3":"#77B9E8",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#F0ECE4":"#FFF7EA",{ceramic:e.ceramicStyle}),s=K(e.ceramicStyle?"#C76F57":"#F48466",{ceramic:e.ceramicStyle}),r=K("#FFE178",{emissive:"#FFCC4A",emissiveIntensity:.45});B(n,new an(.32,.42,10,18),i,[0,.62,0]),B(n,new be(.31,18,14,0,Math.PI*2,0,Math.PI*.45),s,[0,.86,0]),B(n,new Tt(.14,.035,8,18),t,[0,.68,.31]),B(n,new be(.11,12,10),r,[0,.68,.27]);for(let o=0;o<3;o++){const a=o/3*Math.PI*2+Math.PI/6;B(n,new mt(.14,.36,8),s,[Math.cos(a)*.32,.24,Math.sin(a)*.32],[0,-a,-Math.PI*.16])}B(n,new mt(.18,.22,12),r,[0,.12,0],[Math.PI,0,0])}function jv(n,e){const t=K(e.ceramicStyle?"#C8A565":"#D9AA66",{roughness:.32,metalness:.42}),i=K(e.ceramicStyle?"#F0ECE4":"#FAF0DF",{ceramic:e.ceramicStyle}),s=K("#E5C169",{roughness:.2,metalness:.78}),r=K("#3A2E26",{roughness:.2});B(n,new be(.42,20,16),t,[0,.56,0],[0,0,0],[.98,1.12,.88]),B(n,new be(.3,16,12),i,[0,.46,.18],[0,0,0],[.95,.95,.62]);for(const o of[-1,1])B(n,new mt(.13,.22,6),t,[o*.25,1,0],[0,0,-o*.35]),B(n,new Tt(.145,.032,8,18),s,[o*.16,.74,.3]),B(n,new be(.085,12,10),r,[o*.16,.74,.28]),B(n,new be(.03,8,8),K("#FFFFFF",{emissive:"#FFFFFF",emissiveIntensity:.4}),[o*.13,.77,.35]);B(n,new mt(.08,.18,6),s,[0,.62,.38],[Math.PI*.55,0,0]),B(n,new Tt(.12,.035,8,14),s,[0,.56,-.44],[0,Math.PI*.5,0])}function Qv(n,e){const t=K(e.ceramicStyle?"#F0ECE4":"#FFF7F4",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#C76F57":"#EA93A2",{ceramic:e.ceramicStyle}),s=K(e.ceramicStyle?"#B8624D":"#E0798C",{ceramic:e.ceramicStyle}),r=K("#D9B996",{ceramic:e.ceramicStyle}),o=K("#FFE694",{emissive:"#FFD058",emissiveIntensity:.65}),a=K(e.ceramicStyle?"#E3B0BA":"#FFBAC8",{ceramic:e.ceramicStyle});B(n,new Je(.5,.56,.14,20),a,[0,.08,0]),B(n,new Je(.28,.34,.34,18),t,[0,.3,0]),B(n,new Je(.23,.28,.3,18),i,[0,.6,0]),B(n,new Je(.27,.27,.07,18),r,[0,.78,0]),B(n,new Je(.18,.18,.24,14),o,[0,.92,0]),B(n,new mt(.28,.28,18),s,[0,1.15,0]),B(n,new be(.055,10,8),o,[0,1.3,0]);const l=[[-.36,.22,.22],[.36,.2,.18],[.22,.18,-.34]];for(const c of l)B(n,new be(.13,10,8),a,c,[0,0,0],[1.1,.7,1.1])}function eM(n,e){const t=K(e.ceramicStyle?"#C76F57":"#F28E52",{roughness:e.ceramicStyle?.58:.35,ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#F0ECE4":"#FFF7EC",{ceramic:e.ceramicStyle}),s=K("#D9B282",{ceramic:e.ceramicStyle});B(n,new Je(.22,.36,.62,6),t,[0,.34,-.02]),B(n,new mt(.26,.52,6),i,[0,.38,.16]),B(n,new Ul(.32,0),t,[0,.84,.04],[0,.3,0]),B(n,new mt(.16,.36,5),i,[0,.78,.36],[Math.PI*.5,.3,0]),B(n,new be(.045,8,8),K("#3B2E26"),[0,.78,.53]);for(const r of[-1,1])B(n,new mt(.13,.38,4),t,[r*.2,1.18,0],[0,Math.PI*.25,-r*.18]),B(n,new mt(.08,.26,4),s,[r*.2,1.16,.05],[0,Math.PI*.25,-r*.18]);B(n,new mt(.22,.62,6),t,[.34,.42,-.22],[.4,.2,-.9]),B(n,new mt(.12,.24,6),i,[.56,.56,-.32],[.4,.2,-.9])}function tM(n,e){const t=K(e.ceramicStyle?"#A8825B":"#C99A6B",{ceramic:e.ceramicStyle}),i=K("#FFF1CA",{emissive:"#FFD678",emissiveIntensity:.45,roughness:.5}),s=K(e.ceramicStyle?"#7C92A3":"#7D95B5",{ceramic:e.ceramicStyle}),r=K(e.ceramicStyle?"#C76F57":"#F27D68",{ceramic:e.ceramicStyle});B(n,new Je(.32,.38,.1,8),t,[0,.08,0]),B(n,new Je(.3,.3,.56,12),i,[0,.42,0]);for(let o=0;o<4;o++){const a=o/4*Math.PI*2+Math.PI*.25;B(n,new ut(.055,.62,.055),t,[Math.cos(a)*.31,.42,Math.sin(a)*.31])}B(n,new mt(.48,.3,6),s,[0,.86,0]),B(n,new be(.075,10,8),r,[0,1.06,0]),B(n,new Je(.04,.07,.18,8),r,[.4,.62,0])}function nM(n,e){const t=K(e.ceramicStyle?"#7C92A3":"#77B9E8",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#F0ECE4":"#FAF7F0",{ceramic:e.ceramicStyle}),s=K("#C8F0FF",{emissive:"#9CE3FF",emissiveIntensity:.3});B(n,new be(.42,20,16),t,[0,.48,.06],[0,0,0],[1,.82,1.28]),B(n,new be(.32,16,12),i,[0,.32,.1],[0,0,0],[.96,.56,1.1]),B(n,new mt(.16,.42,10),t,[0,.56,-.5],[-.9,0,0]);for(const r of[-1,1])B(n,new be(.18,12,8),t,[r*.18,.72,-.68],[.2,0,r*.4],[1.2,.25,.7]),B(n,new be(.18,12,8),t,[r*.44,.38,.1],[0,0,-r*.35],[1,.28,.6]);bi(n,"#222A32",.48,.24,.44,.045,e.ceramicStyle),B(n,new be(.08,10,8),s,[-.08,.94,.08]),B(n,new be(.065,10,8),s,[.1,.98,.06])}function iM(n,e){const t=K(e.ceramicStyle?"#F0ECE4":"#FAF3E7",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#C76F57":"#EC845E",{ceramic:e.ceramicStyle}),s=K("#D9B282",{ceramic:e.ceramicStyle}),r=K(e.ceramicStyle?"#7F9E8F":"#7BC994",{ceramic:e.ceramicStyle});B(n,new Je(.46,.5,.12,16),r,[0,.06,0]),B(n,new Je(.24,.36,.76,12),t,[0,.48,0]),B(n,new mt(.32,.32,12),i,[0,1,0]);const o=new Gt;o.position.set(0,.78,.3),o.rotation.z=Math.PI*.25;for(let a=0;a<4;a++){const l=a/4*Math.PI*2,c=new Ze(new ut(.11,.48,.035),s);c.position.set(Math.cos(l)*.28,Math.sin(l)*.28,0),c.rotation.z=l+Math.PI*.5,o.add(c)}B(o,new be(.08,10,8),i,[0,0,.03]),n.add(o)}function sM(n,e){const t=K(e.ceramicStyle?"#F0ECE4":"#FAF7FF",{ceramic:e.ceramicStyle}),i=K(e.ceramicStyle?"#968499":"#B596EB",{roughness:.22,emissive:"#A88EDB",emissiveIntensity:.18}),s=K("#A2ECFF",{roughness:.08,transparent:!e.forCore,opacity:.75,emissive:"#7FE0FF",emissiveIntensity:.38}),r=K("#FFD260",{roughness:.18,metalness:.78,emissive:"#FFC942",emissiveIntensity:.25});B(n,new Je(.5,.54,.14,16),t,[0,.08,0]),B(n,new Je(.2,.26,.68,8),s,[0,.48,0]),B(n,new mt(.26,.42,8),i,[0,1,0]),B(n,new Ns(.11,0),r,[0,1.28,0]);for(let o=0;o<3;o++){const a=o/3*Math.PI*2;B(n,new Je(.12,.14,.42,8),t,[Math.cos(a)*.34,.32,Math.sin(a)*.34]),B(n,new mt(.15,.24,8),i,[Math.cos(a)*.34,.65,Math.sin(a)*.34])}B(n,new Tt(.46,.028,8,24),r,[0,.68,0],[1.2,.25,0])}const td={rubber_duck:zl,lucky_cat:Uv,space_cat:kv,shiba_bot:Nv,cloud_bunny:Ov,capy_spa:zv,boba_tea:Gv,matcha_cake:Hv,taiyaki:Vv,sushi_roll:Wv,pudding_cup:Xv,donut_tower:qv,handheld_console:Yv,mini_astronaut:$v,vinyl_bot:Zv,toy_camera:Kv,gacha_capsule:Jv,clock_owl:jv,sakura_lighthouse:Qv,spirit_fox:eM,moon_lantern:tM,coral_whale:nM,wind_mill:iM,glass_castle:sM};function Eh(n,e="theme_blindbox"){const t=new Gt;return t.name=`toy_${n}`,(td[n]??zl)(t,{ceramicStyle:e==="theme_ceramic",forCore:!1}),t}function rM(n,e){const t=new Gt;(td[n]??zl)(t,{ceramicStyle:e==="theme_ceramic",forCore:!0}),t.updateMatrixWorld(!0);const s=[];t.traverse(g=>{if(g instanceof Ze){let y=g.geometry.clone();if(y.index){const _=y.toNonIndexed();y.dispose(),y=_}y.applyMatrix4(g.matrixWorld);const m=y.getAttribute("position");if(!m){y.dispose();return}y.getAttribute("uv")&&y.deleteAttribute("uv"),y.getAttribute("normal")||y.computeVertexNormals();const p=g.material,S=p.color?p.color.clone():new Pe("#FFD678"),M=new Float32Array(m.count*3);for(let _=0;_<m.count;_++)M[_*3]=S.r,M[_*3+1]=S.g,M[_*3+2]=S.b;y.setAttribute("color",new on(M,3)),s.push(y)}}),t.traverse(g=>{g instanceof Ze&&(g.geometry.dispose(),Array.isArray(g.material)?g.material.forEach(y=>y.dispose()):g.material.dispose())});const r=Ku(s,!1);for(const g of s)g.dispose();if(!r)throw new Error(`Failed to merge hidden core geometry for toy ${n}`);r.computeBoundingBox();const o=r.boundingBox,a=new F,l=new F;o.getCenter(a),o.getSize(l),r.translate(-a.x,-a.y,-a.z);const h=1.38/Math.max(l.x,l.y,l.z,.01);r.scale(h,h,h);const d=vr(e),u=new _n({vertexColors:!0,roughness:d.id==="theme_ceramic"?.36:.24,metalness:.14,emissive:new Pe(d.coreGlowColor),emissiveIntensity:.28}),f=new Ze(r,u);return f.name=`core_${n}`,f.castShadow=!0,f.receiveShadow=!0,f}function Ah(n,e){const t=new Gt,i=new yr({color:e.id==="theme_ceramic"?"#E4DDD2":"#EFE8DF",roughness:.42,metalness:.02,transparent:!0,opacity:.68,clearcoat:.3,clearcoatRoughness:.35});B(t,new be(.32,16,12),i,[0,.44,0],[0,0,0],[.95,1,.85]),B(t,new be(.34,16,12),i,[0,.9,0],[0,0,0],[1.08,.92,.88]);for(const o of[-1,1])B(t,new mt(.13,.24,10),i,[o*.23,1.18,0],[0,0,-o*.22]),B(t,new an(.085,.14,6,8),i,[o*.16,.14,0]),B(t,new an(.075,.2,6,8),i,[o*.34,.48,0],[0,0,o*.52]);const s=new qt({map:n,color:"#FFFFFF",transparent:!0,opacity:.94,depthWrite:!1}),r=new Ze(new Sn(.46,.46),s);return r.position.set(0,.72,.34),t.add(r),t}function ki(n){n.traverse(e=>{if(e instanceof Ze||e instanceof wu||e instanceof Ry){e.geometry?.dispose();const t=e.material;if(Array.isArray(t))for(const i of t)i.dispose();else t&&t.dispose()}})}const _s=220,Ma=80,Ii=1100,Ch=300,Rh=200,Ph=200,Di=.44,ir=.34,Fh=-.78,Ih=1.18,ft=new it,Li=new Si,oM=new F,ui=new F,zt=new Pe,sr=new F,Dh=new F;new it().makeScale(0,0,0);function Lh(n){const e=1-Math.max(0,Math.min(1,n));return 1-e*e*e}function aM(n){const e=Math.max(0,Math.min(1,n)),t=1.70158;return 1+(t+1)*Math.pow(e-1,3)+t*Math.pow(e-1,2)}class lM{constructor(e){this.envRT=null,this.floorGroup=new Gt,this.floorMesh=null,this.plinthTrimMesh=null,this.puzzlePivot=new Gt,this.voxelRoot=new Gt,this.coreGroup=new Gt,this.coreMesh=null,this.bounds=[5,5,5],this.gridCenter=new F(2,2,2),this.coreCell={x:2,y:2,z:2},this.toyId="rubber_duck",this.blocks=new Map,this.blockOrder=[],this.flyingBlocks=[],this.particles=[],this.blockerHighlight=null,this.beamArcs=[],this.hintBlockId=null,this.hammerTargetBlockId=null,this.xrayActive=!1,this.xrayLocalTimer=0,this.won=!1,this.winElapsed=0,this.elapsedTime=0,this.lastDrawCalls=0,this.yaw=Di,this.pitch=ir,this.targetYaw=Di,this.targetPitch=ir,this.yawVel=0,this.pitchVel=0,this.radius=10.5,this.targetRadius=10.5,this.fittedRadius=10.5,this.minRadius=5.5,this.maxRadius=22,this.targetOffset=new F(0,0,0),this.raycaster=new qy,this.disposed=!1,this.width=Math.max(1,e.width),this.height=Math.max(1,e.height),this.dpr=e.devicePixelRatio??(Number(globalThis.devicePixelRatio)||1),this.themeId=e.themeId??"theme_blindbox",this.theme=vr(this.themeId),this.anchorResolver=e.anchorResolver??{},e.renderer?(this.renderer=e.renderer,this.ownsRenderer=!1):(this.renderer=new Fl({canvas:e.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.ownsRenderer=!0),this.qualityTier=Yu({renderer:this.renderer,explicitTier:e.quality}),this.quality=Ts(this.renderer,this.qualityTier,this.dpr),this.renderer.setSize(this.width,this.height,!1),this.renderer.toneMappingExposure=this.theme.lighting.exposure,this.scene=new So,this.camera=new dn(38,this.width/this.height,.2,120),this.textures=Zu(e.canvasFactory),this.rebuildEnvironment(),this.backdropMat=ed(this.theme);const t=new be(52,24,16);this.backdropMesh=new Ze(t,this.backdropMat),this.backdropMesh.renderOrder=-10,this.scene.add(this.backdropMesh),this.hemiLight=new Iu(this.theme.lighting.hemiSky,this.theme.lighting.hemiGround,this.theme.lighting.hemiIntensity),this.scene.add(this.hemiLight),this.keyLight=new dr(this.theme.lighting.keyColor,this.theme.lighting.keyIntensity),this.keyLight.position.set(...this.theme.lighting.keyPosition),this.keyLight.castShadow=this.quality.shadowsEnabled,this.quality.shadowsEnabled&&this.configureKeyLightShadow(),this.scene.add(this.keyLight),this.fillLight=new dr(this.theme.lighting.fillColor,this.theme.lighting.fillIntensity),this.fillLight.position.set(...this.theme.lighting.fillPosition),this.scene.add(this.fillLight),this.rimLight=new dr(this.theme.lighting.rimColor,this.theme.lighting.rimIntensity),this.rimLight.position.set(...this.theme.lighting.rimPosition),this.scene.add(this.rimLight),this.cubeGeo=bh(this.quality.roundedSegments),this.twinGeo=wh(this.quality.roundedSegments),this.iceGeo=Th(Math.max(2,this.quality.roundedSegments-1)),this.highlightGeo=Iv(2),this.quadGeo=Dv(),this.particleGeo=new ut(.16,.16,.045),this.arcGeo=new Ht,this.cubeMat=new yr({color:"#FFFFFF",map:this.textures.vinylMap,bumpMap:this.textures.vinylBumpMap,bumpScale:this.theme.blockBumpScale,roughness:this.theme.blockRoughness,metalness:this.theme.blockMetalness,clearcoat:this.theme.blockClearcoat,clearcoatRoughness:this.theme.blockClearcoatRoughness,envMapIntensity:this.quality.envMapIntensity*this.theme.env.intensity}),this.woodMat=new _n({color:"#FFFFFF",map:this.textures.beechWoodMap,bumpMap:this.textures.beechWoodBumpMap,bumpScale:this.theme.woodBumpScale,roughness:this.theme.woodRoughness,metalness:.02,envMapIntensity:this.quality.envMapIntensity*.55}),this.twinMat=this.cubeMat.clone(),this.sideArrowMat=new _n({color:"#FFFFFF",map:this.textures.arrowRaisedMap,bumpMap:this.textures.arrowRaisedBumpMap,bumpScale:this.theme.arrowBumpScale,transparent:!0,alphaTest:.06,roughness:this.theme.arrowRoughness,metalness:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.capFrontMat=new _n({color:"#FFFFFF",map:this.textures.capFrontRaisedMap,transparent:!0,alphaTest:.06,roughness:this.theme.arrowRoughness,metalness:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.iceMat=new yr({color:this.theme.iceColor,map:this.textures.iceFrostMap,bumpMap:this.textures.iceFrostBumpMap,bumpScale:.025,emissive:new Pe(this.theme.iceEmissive),emissiveIntensity:.22,roughness:.14,metalness:.05,transparent:!0,opacity:this.theme.iceOpacity,clearcoat:.9,clearcoatRoughness:.1,depthWrite:!1}),this.mysteryBadgeMat=new _n({color:this.theme.mysteryBadgeColor,map:this.textures.mysteryBadgeMap,bumpMap:this.textures.mysteryBadgeBumpMap,bumpScale:.02,transparent:!0,alphaTest:.08,roughness:.3,metalness:.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),this.turnerGearMat=new _n({color:this.theme.turnerBadgeColor,map:this.textures.turnerGearMap,bumpMap:this.textures.turnerGearBumpMap,bumpScale:.02,transparent:!0,alphaTest:.08,roughness:this.theme.turnerRoughness,metalness:this.theme.turnerMetalness,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),this.highlightMat=new qt({color:"#FFFFFF",transparent:!0,opacity:.62,depthWrite:!1,depthTest:!0}),this.xrayMat=Bv(this.theme),this.particleMat=new qt({color:"#FFFFFF",transparent:!0,opacity:.95}),this.arcMat=new qt({color:this.theme.blockedArc,transparent:!0,opacity:.96,depthWrite:!1,depthTest:!1}),this.cubeMesh=this.makeInstanced(this.cubeGeo,this.cubeMat,_s,!0,!0),this.woodCubeMesh=this.makeInstanced(this.cubeGeo,this.woodMat,_s,!0,!0),this.twinMesh=this.makeInstanced(this.twinGeo,this.twinMat,Ma,!0,!0),this.sideArrowMesh=this.makeInstanced(this.quadGeo,this.sideArrowMat,Ii,!1,!1),this.capFrontMesh=this.makeInstanced(this.quadGeo,this.capFrontMat,Ch,!1,!1),this.iceShellMesh=this.makeInstanced(this.iceGeo,this.iceMat,Rh,!1,!1),this.mysteryBadgeMesh=this.makeInstanced(this.quadGeo,this.mysteryBadgeMat,Ii,!1,!1),this.turnerGearMesh=this.makeInstanced(this.quadGeo,this.turnerGearMat,Ii,!1,!1),this.highlightMesh=this.makeInstanced(this.highlightGeo,this.highlightMat,8,!1,!1),this.particleMesh=this.makeInstanced(this.particleGeo,this.particleMat,Ph,!1,!1),this.sideArrowMesh.renderOrder=2,this.capFrontMesh.renderOrder=2,this.mysteryBadgeMesh.renderOrder=3,this.turnerGearMesh.renderOrder=3,this.iceShellMesh.renderOrder=4,this.highlightMesh.renderOrder=8,this.particleMesh.renderOrder=7,this.arcMesh=new Ze(this.arcGeo,this.arcMat),this.arcMesh.visible=!1,this.arcMesh.renderOrder=9;const i=new xu({map:this.textures.softGlowMap,color:this.theme.coreGlowColor,transparent:!0,opacity:.55,blending:ao,depthWrite:!1});this.coreHalo=new wu(i),this.coreHalo.scale.set(2.4,2.4,1),this.coreHalo.renderOrder=1,this.coreGroup.add(this.coreHalo),this.voxelRoot.add(this.cubeMesh,this.woodCubeMesh,this.twinMesh,this.sideArrowMesh,this.capFrontMesh,this.iceShellMesh,this.mysteryBadgeMesh,this.turnerGearMesh,this.highlightMesh,this.particleMesh,this.arcMesh,this.coreGroup),this.puzzlePivot.add(this.voxelRoot),this.scene.add(this.floorGroup),this.scene.add(this.puzzlePivot),this.rebuildFloor(),this.applyThemeMaterials(),this.rebuildCoreMesh(this.toyId),this.updateCameraFit(),this.updateCameraTransform()}makeInstanced(e,t,i,s,r){const o=new Tu(e,t,i);o.count=0,o.castShadow=s,o.receiveShadow=r,o.frustumCulled=!1;const a=new Pe("#FFFFFF");for(let l=0;l<Math.min(8,i);l++)o.setColorAt(l,a);return o}configureKeyLightShadow(){const e=this.quality.shadowMapSize||1024;this.keyLight.shadow.mapSize.set(e,e);const t=this.keyLight.shadow.camera,i=Math.max(7.5,Math.max(this.bounds[0],this.bounds[1],this.bounds[2])*1.4);t.left=-i,t.right=i,t.top=i,t.bottom=-i,t.near=1,t.far=36,t.updateProjectionMatrix(),this.keyLight.shadow.bias=-8e-4,this.keyLight.shadow.normalBias=.03,this.keyLight.shadow.radius=this.theme.lighting.shadowRadius}rebuildEnvironment(){this.envRT&&(this.envRT.dispose(),this.envRT=null),this.envRT=$u(this.renderer,this.theme,this.qualityTier),this.scene.environment=this.envRT?this.envRT.texture:null}rebuildFloor(){this.floorMesh&&(this.floorGroup.remove(this.floorMesh),this.floorMesh.geometry.dispose(),this.floorMesh.material.dispose(),this.floorMesh=null),this.plinthTrimMesh&&(this.floorGroup.remove(this.plinthTrimMesh),this.plinthTrimMesh.geometry.dispose(),this.plinthTrimMesh.material.dispose(),this.plinthTrimMesh=null);const e=Math.max(this.bounds[0],this.bounds[2],4),t=-this.bounds[1]*.5-.14;if(this.quality.useBlobShadow){const i=new Sn(e*1.95,e*1.95),s=new qt({map:this.textures.blobShadowMap,transparent:!0,opacity:this.theme.id==="theme_ceramic"?.65:.52,depthWrite:!1});this.floorMesh=new Ze(i,s),this.floorMesh.rotation.x=-Math.PI*.5,this.floorMesh.position.y=t,this.floorGroup.add(this.floorMesh);return}if(this.theme.useSteppedPlinth){const i=Lv(),s=Math.max(.8,e/5.2);i.scale(s,1,s);const r=new _n({color:this.theme.plinthColor,map:this.textures.ceramicMap,bumpMap:this.textures.ceramicBumpMap,bumpScale:.008,roughness:.78,metalness:.02});this.floorMesh=new Ze(i,r),this.floorMesh.receiveShadow=!0,this.floorMesh.position.y=t+.14,this.floorGroup.add(this.floorMesh)}else{const i=new Sn(34,34),s=new Vy({color:new Pe(this.theme.plinthShadowColor),opacity:this.theme.lighting.shadowOpacity});this.floorMesh=new Ze(i,s),this.floorMesh.rotation.x=-Math.PI*.5,this.floorMesh.position.y=t-.16,this.floorMesh.receiveShadow=!0,this.floorGroup.add(this.floorMesh)}}applyThemeMaterials(){const e=this.theme;this.renderer.toneMappingExposure=e.lighting.exposure,this.backdropMat.uniforms.uTopColor.value.set(e.bgTop),this.backdropMat.uniforms.uMidColor.value.set(e.bgMid),this.backdropMat.uniforms.uBottomColor.value.set(e.bgBottom),this.backdropMat.uniforms.uGlowColor.value.set(e.bgGlow),this.backdropMat.uniforms.uSunbeamStrength.value=e.bgSunbeamStrength,this.hemiLight.color.set(e.lighting.hemiSky),this.hemiLight.groundColor.set(e.lighting.hemiGround),this.hemiLight.intensity=e.lighting.hemiIntensity,this.keyLight.color.set(e.lighting.keyColor),this.keyLight.intensity=e.lighting.keyIntensity,this.keyLight.position.set(...e.lighting.keyPosition),this.keyLight.shadow.radius=e.lighting.shadowRadius,this.fillLight.color.set(e.lighting.fillColor),this.fillLight.intensity=e.lighting.fillIntensity,this.fillLight.position.set(...e.lighting.fillPosition),this.rimLight.color.set(e.lighting.rimColor),this.rimLight.intensity=e.lighting.rimIntensity,this.rimLight.position.set(...e.lighting.rimPosition);const t=e.id==="theme_ceramic";this.cubeMat.map=t?this.textures.ceramicMap:this.textures.vinylMap,this.cubeMat.bumpMap=t?this.textures.ceramicBumpMap:this.textures.vinylBumpMap,this.cubeMat.bumpScale=e.blockBumpScale,this.cubeMat.roughness=e.blockRoughness,this.cubeMat.metalness=e.blockMetalness,this.cubeMat.clearcoat=e.blockClearcoat,this.cubeMat.clearcoatRoughness=e.blockClearcoatRoughness,this.cubeMat.envMapIntensity=this.quality.envMapIntensity*e.env.intensity,this.cubeMat.needsUpdate=!0,this.twinMat.map=this.cubeMat.map,this.twinMat.bumpMap=this.cubeMat.bumpMap,this.twinMat.bumpScale=e.blockBumpScale,this.twinMat.roughness=e.blockRoughness,this.twinMat.metalness=e.blockMetalness,this.twinMat.clearcoat=e.blockClearcoat,this.twinMat.clearcoatRoughness=e.blockClearcoatRoughness,this.twinMat.envMapIntensity=this.cubeMat.envMapIntensity,this.twinMat.needsUpdate=!0,this.woodMat.roughness=e.woodRoughness,this.woodMat.bumpScale=e.woodBumpScale,this.woodMat.needsUpdate=!0,this.sideArrowMat.map=t?this.textures.arrowEngravedMap:this.textures.arrowRaisedMap,this.sideArrowMat.bumpMap=t?this.textures.arrowEngravedBumpMap:this.textures.arrowRaisedBumpMap,this.sideArrowMat.bumpScale=e.arrowBumpScale,this.sideArrowMat.roughness=e.arrowRoughness,this.sideArrowMat.needsUpdate=!0,this.capFrontMat.map=t?this.textures.capFrontEngravedMap:this.textures.capFrontRaisedMap,this.capFrontMat.roughness=e.arrowRoughness,this.capFrontMat.needsUpdate=!0,this.iceMat.color.set(e.iceColor),this.iceMat.emissive.set(e.iceEmissive),this.iceMat.opacity=e.iceOpacity,this.iceMat.needsUpdate=!0,this.mysteryBadgeMat.color.set(e.mysteryBadgeColor),this.turnerGearMat.color.set(e.turnerBadgeColor),this.turnerGearMat.metalness=e.turnerMetalness,this.turnerGearMat.roughness=e.turnerRoughness,this.xrayMat.uniforms.uTint.value.set(e.xrayTint),this.xrayMat.uniforms.uRimColor.value.set(e.xrayRimColor),this.xrayMat.uniforms.uOpacity.value=e.xrayOpacity,this.coreHalo.material.color.set(e.coreGlowColor)}rebuildCoreMesh(e){this.coreMesh&&(this.coreGroup.remove(this.coreMesh),this.coreMesh.geometry.dispose(),this.coreMesh.material.dispose(),this.coreMesh=null);const t=rM(e,this.themeId);this.coreMesh=t,this.coreGroup.add(t),this.coreGroup.position.set(this.coreCell.x,this.coreCell.y,this.coreCell.z)}updateCameraFit(){const e=this.width/Math.max(1,this.height),t=Math.max(this.bounds[0],this.bounds[2]),i=this.bounds[1],s=Bn.degToRad(this.camera.fov),r=Math.tan(s*.5),o=r*e,a=(this.bounds[0]*Math.abs(Math.cos(Di))+this.bounds[2]*Math.abs(Math.sin(Di)))*.5+.16,l=(i*.94+t*.34)*.5+.16,c=t*.45,h=e<.85?.48:e<1.15?.52:.58,d=e<.85?.84:.56,u=l/(r*h),f=a/(o*d);this.fittedRadius=Math.max(6.2,Math.max(u,f)+c*.45),this.minRadius=Math.max(4,this.fittedRadius*.56),this.maxRadius=Math.max(18,this.fittedRadius*1.9),this.targetOffset.set(0,e<.85?-.18:0,0)}updateCameraTransform(){const e=Math.cos(this.pitch),t=this.targetOffset.x+this.radius*e*Math.sin(this.yaw),i=this.targetOffset.y+this.radius*Math.sin(this.pitch),s=this.targetOffset.z+this.radius*e*Math.cos(this.yaw);this.camera.position.set(t,i,s),this.camera.lookAt(this.targetOffset),this.camera.updateMatrixWorld()}syncXrayMaterials(e){const t=e?this.xrayMat:this.cubeMat,i=e?this.xrayMat:this.woodMat,s=e?this.xrayMat:this.twinMat;this.cubeMesh.material!==t&&(this.cubeMesh.material=t,this.cubeMesh.castShadow=!e),this.woodCubeMesh.material!==i&&(this.woodCubeMesh.material=i,this.woodCubeMesh.castShadow=!e),this.twinMesh.material!==s&&(this.twinMesh.material=s,this.twinMesh.castShadow=!e),this.sideArrowMat.opacity=e?.42:1,this.capFrontMat.opacity=e?.36:1,this.iceMat.opacity=e?this.theme.iceOpacity*.52:this.theme.iceOpacity}setAnchorResolver(e){this.anchorResolver=e}loadLevel(e,t){t?.themeId&&t.themeId!==this.themeId&&this.setTheme(t.themeId),this.bounds=[e.bounds[0],e.bounds[1],e.bounds[2]],this.gridCenter.set((this.bounds[0]-1)*.5,(this.bounds[1]-1)*.5,(this.bounds[2]-1)*.5),this.coreCell=e.coreCell,this.toyId=At.some(i=>i.id===e.toyId)?e.toyId:"rubber_duck",this.voxelRoot.position.set(-this.gridCenter.x,-this.gridCenter.y,-this.gridCenter.z),this.puzzlePivot.position.set(0,0,0),this.voxelRoot.updateMatrixWorld(!0),this.blocks.clear(),this.blockOrder=[];for(const i of e.blocks)this.blocks.set(i.id,{id:i.id,kind:i.kind,color:i.color,direction:i.direction,cells:i.cells,iceRemaining:i.iceRemaining,revealed:i.revealed,removed:i.removed,bumpTimer:0,bumpDuration:.24,revealSpinTimer:0,turnSpinTimer:0,turnPrevAngle:0,icePulseTimer:0}),this.blockOrder.push(i.id);this.flyingBlocks=[],this.particles=[],this.blockerHighlight=null,this.beamArcs=[],this.hintBlockId=null,this.hammerTargetBlockId=null,this.xrayActive=!1,this.xrayLocalTimer=0,this.won=!1,this.winElapsed=0,this.syncXrayMaterials(!1),this.quality.shadowsEnabled&&this.configureKeyLightShadow(),this.rebuildFloor(),this.rebuildCoreMesh(this.toyId),this.updateCameraFit(),this.targetYaw=Di,this.targetPitch=ir,this.yaw=Di,this.pitch=ir,this.radius=this.fittedRadius,this.targetRadius=this.fittedRadius,this.yawVel=0,this.pitchVel=0,this.updateCameraTransform(),this.rebuildInstances(0)}syncBlocks(e,t){const i=new Set;for(const s of e){i.add(s.id);const r=this.blocks.get(s.id);r?(!r.revealed&&s.revealed&&(r.revealSpinTimer=.42),r.direction!==s.direction&&(r.turnSpinTimer=.28),r.iceRemaining>s.iceRemaining&&(r.icePulseTimer=.26),r.kind=s.kind,r.color=s.color,r.direction=s.direction,r.cells=s.cells,r.iceRemaining=s.iceRemaining,r.revealed=s.revealed,r.removed=s.removed):(this.blocks.set(s.id,{id:s.id,kind:s.kind,color:s.color,direction:s.direction,cells:s.cells,iceRemaining:s.iceRemaining,revealed:s.revealed,removed:s.removed,bumpTimer:0,bumpDuration:.24,revealSpinTimer:0,turnSpinTimer:0,turnPrevAngle:0,icePulseTimer:0}),this.blockOrder.push(s.id))}t?.xrayActive!==void 0&&(this.xrayActive=t.xrayActive,this.syncXrayMaterials(this.xrayActive||this.xrayLocalTimer>0)),t?.hintBlockId!==void 0&&(this.hintBlockId=t.hintBlockId),t?.hammerTargetBlockId!==void 0&&(this.hammerTargetBlockId=t.hammerTargetBlockId),i.size!==this.blockOrder.length&&(this.blockOrder=e.map(s=>s.id))}setTheme(e){e!==this.themeId&&(this.themeId=e,this.theme=vr(e),this.applyThemeMaterials(),this.rebuildEnvironment(),this.rebuildFloor(),this.rebuildCoreMesh(this.toyId))}setQuality(e){if(e===this.qualityTier)return;this.qualityTier=e,this.quality=Ts(this.renderer,e,this.dpr),this.keyLight.castShadow=this.quality.shadowsEnabled,this.quality.shadowsEnabled&&this.configureKeyLightShadow();const t=bh(this.quality.roundedSegments),i=wh(this.quality.roundedSegments),s=Th(Math.max(2,this.quality.roundedSegments-1));this.cubeMesh.geometry=t,this.woodCubeMesh.geometry=t,this.twinMesh.geometry=i,this.iceShellMesh.geometry=s,this.cubeGeo.dispose(),this.twinGeo.dispose(),this.iceGeo.dispose(),this.cubeGeo=t,this.twinGeo=i,this.iceGeo=s,this.cubeMat.envMapIntensity=this.quality.envMapIntensity*this.theme.env.intensity,this.twinMat.envMapIntensity=this.cubeMat.envMapIntensity,this.woodMat.envMapIntensity=this.quality.envMapIntensity*.55,this.rebuildEnvironment(),this.rebuildFloor()}setXrayActive(e){this.xrayActive=e,e||(this.xrayLocalTimer=0),this.syncXrayMaterials(e)}setHintBlock(e){this.hintBlockId=e}setHammerTargetBlock(e){this.hammerTargetBlockId=e}orbitBy(e,t){this.targetYaw-=e*.0082,this.targetPitch=Bn.clamp(this.targetPitch+t*.0082,Fh,Ih),this.yawVel=-e*.0082*14,this.pitchVel=t*.0082*10}zoomBy(e){!Number.isFinite(e)||e<=0||(this.targetRadius=Bn.clamp(this.targetRadius/e,this.minRadius,this.maxRadius))}rotateStep90(e=1){const t=Math.PI*.5,i=Math.round(this.targetYaw/t)*t+e*t;this.targetYaw=i,this.yawVel=0,this.pitchVel=0}resetCamera(){this.targetYaw=Di,this.targetPitch=ir,this.targetRadius=this.fittedRadius,this.yawVel=0,this.pitchVel=0}resize(e,t,i){this.width=Math.max(1,e),this.height=Math.max(1,t),i!==void 0&&(this.dpr=i),Ts(this.renderer,this.qualityTier,this.dpr),this.renderer.setSize(this.width,this.height,!1),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix();const s=this.fittedRadius;this.updateCameraFit();const r=s>0?this.targetRadius/s:1;this.targetRadius=Bn.clamp(this.fittedRadius*r,this.minRadius,this.maxRadius),this.updateCameraTransform()}screenToLocalRay(e,t){this.camera.updateMatrixWorld(),this.voxelRoot.updateMatrixWorld(!0);const i=new ye(e*2-1,-(t*2-1));this.raycaster.setFromCamera(i,this.camera);const s=this.raycaster.ray.origin.clone(),r=s.clone().add(this.raycaster.ray.direction),o=this.voxelRoot.worldToLocal(s),l=this.voxelRoot.worldToLocal(r).sub(o).normalize();return{origin:[o.x,o.y,o.z],direction:[l.x,l.y,l.z]}}getBlockScreenPoint(e){const t=this.blocks.get(e);if(!t)return null;const i=this.getBlockCenterLocal(t);return this.localPointToScreen(i)}getCoreScreenPoint(){return this.localPointToScreen(new F(this.coreCell.x,this.coreCell.y,this.coreCell.z))}getDrawCallCount(){return this.lastDrawCalls}playEvents(e){for(const t of e)this.playEvent(t)}playEvent(e){switch(e.type){case"launch_to_box":{const t=this.blocks.get(e.blockId);t&&this.spawnFlyingBlock(t,"box",this.anchorResolver.getBoxAnchor?.(e.boxIndex)??{x:.5,y:.14},0);break}case"launch_to_dock":{const t=this.blocks.get(e.blockId);t&&this.spawnFlyingBlock(t,"dock",this.anchorResolver.getDockAnchor?.(e.dockIndex)??{x:.5,y:.8},0);break}case"magnet_pull":{const t=this.anchorResolver.getBoxAnchor?.(e.boxIndex)??{x:.5,y:.14},i=this.screenAnchorToLocal(t,this.radius*.85);e.blockIds.forEach((s,r)=>{const o=this.blocks.get(s);if(o){const a=this.getBlockCenterLocal(o);this.beamArcs.push({fromLocal:a.clone(),toLocal:i.clone(),timer:0,duration:.55,color:new Pe(this.theme.magnetBeamColor),height:1.6}),this.spawnFlyingBlock(o,"magnet",t,r*.065)}});break}case"blocked":{const t=this.blocks.get(e.blockId);t&&(t.bumpTimer=t.bumpDuration),this.blockerHighlight={blockId:e.blockId,blockerId:e.blockerId,timer:0,duration:1.15};const i=this.blocks.get(e.blockId),s=this.blocks.get(e.blockerId);i&&s&&this.beamArcs.push({fromLocal:this.getBlockCenterLocal(i),toLocal:this.getBlockCenterLocal(s),timer:0,duration:1.15,color:new Pe(this.theme.blockedArc),height:1.65});break}case"ice_crack":{const t=this.blocks.get(e.blockId);t&&(t.icePulseTimer=.28,this.spawnBurst(this.getBlockCenterLocal(t),"#B8EEFF",e.remaining===0?18:9,"shard"));break}case"mystery_reveal":{const t=this.blocks.get(e.blockId);t&&(t.revealSpinTimer=.45,this.spawnBurst(this.getBlockCenterLocal(t),this.theme.coreGlowColor,12,"sparkle"));break}case"turner_rotate":{const t=this.blocks.get(e.blockId);t&&(t.turnSpinTimer=.28,this.spawnBurst(this.getBlockCenterLocal(t),this.theme.turnerBadgeColor,6,"sparkle"));break}case"hammer_break":{const t=this.blocks.get(e.blockId);t&&(this.spawnBurst(this.getBlockCenterLocal(t),this.theme.blockColors[e.color],22,"shard"),this.spawnBurst(this.getBlockCenterLocal(t),"#FFFFFF",8,"sparkle"));break}case"box_complete":{const t=this.anchorResolver.getBoxAnchor?.(e.boxIndex)??{x:.5,y:.14},i=this.screenAnchorToLocal(t,this.radius*.85);this.spawnBurst(i,this.theme.blockColors[e.color],16,"confetti"),this.spawnBurst(i,"#FFF3BE",8,"sparkle");break}case"xray_start":{this.xrayLocalTimer=e.durationSec,this.syncXrayMaterials(!0);break}case"win":{this.won=!0,this.winElapsed=0;const t=new F(this.coreCell.x,this.coreCell.y,this.coreCell.z);for(let i=0;i<4;i++)this.spawnBurst(t.clone().add(new F((i-1.5)*.55,.3,0)),this.theme.confettiColors[i%this.theme.confettiColors.length],18,"confetti");this.spawnBurst(t,this.theme.coreGlowColor,22,"sparkle");break}}}render(e){if(this.disposed)return;const t=Math.min(Math.max(e,0),.05);if(this.elapsedTime+=t,Math.abs(this.yawVel)>.001||Math.abs(this.pitchVel)>.001){this.targetYaw+=this.yawVel*t*.08,this.targetPitch=Bn.clamp(this.targetPitch+this.pitchVel*t*.08,Fh,Ih);const s=Math.exp(-9.5*t);this.yawVel*=s,this.pitchVel*=s}const i=1-Math.exp(-10.5*t);if(this.yaw+=(this.targetYaw-this.yaw)*i,this.pitch+=(this.targetPitch-this.pitch)*i,this.radius+=(this.targetRadius-this.radius)*i,this.updateCameraTransform(),this.xrayLocalTimer>0&&(this.xrayLocalTimer=Math.max(0,this.xrayLocalTimer-t),this.xrayLocalTimer===0&&!this.xrayActive&&this.syncXrayMaterials(!1)),this.won){this.winElapsed+=t;const s=aM(Math.min(1,this.winElapsed/.65));this.coreGroup.scale.setScalar(1+.55*s),this.coreGroup.rotation.y+=t*1.15,this.coreGroup.position.set(this.coreCell.x,this.coreCell.y+Math.sin(this.elapsedTime*2.2)*.14+s*.3,this.coreCell.z),this.coreHalo.material.opacity=.72+Math.sin(this.elapsedTime*3.8)*.15,this.coreHalo.scale.setScalar(3.2+Math.sin(this.elapsedTime*3.2)*.25)}else{const s=this.xrayActive||this.xrayLocalTimer>0?1.38:1;this.coreGroup.scale.setScalar(1+Math.sin(this.elapsedTime*2.5)*.03),this.coreGroup.rotation.y=Math.sin(this.elapsedTime*.9)*.22,this.coreGroup.position.set(this.coreCell.x,this.coreCell.y+Math.sin(this.elapsedTime*2)*.04,this.coreCell.z),this.coreHalo.material.opacity=(.42+Math.sin(this.elapsedTime*2.8)*.12)*s,this.coreHalo.scale.setScalar(2.3*s),this.coreMesh&&(this.coreMesh.material.emissiveIntensity=.26*(s>1?1.85:1))}this.stepAnimations(t),this.rebuildInstances(t),this.renderer.render(this.scene,this.camera),this.lastDrawCalls=this.renderer.info.render.calls}dispose(){this.disposed||(this.disposed=!0,this.cubeGeo.dispose(),this.twinGeo.dispose(),this.iceGeo.dispose(),this.highlightGeo.dispose(),this.quadGeo.dispose(),this.particleGeo.dispose(),this.arcGeo.dispose(),this.cubeMat.dispose(),this.woodMat.dispose(),this.twinMat.dispose(),this.sideArrowMat.dispose(),this.capFrontMat.dispose(),this.iceMat.dispose(),this.mysteryBadgeMat.dispose(),this.turnerGearMat.dispose(),this.highlightMat.dispose(),this.xrayMat.dispose(),this.particleMat.dispose(),this.arcMat.dispose(),this.backdropMat.dispose(),this.backdropMesh.geometry.dispose(),this.coreHalo.material.dispose(),ki(this.floorGroup),this.coreMesh&&(this.coreMesh.geometry.dispose(),this.coreMesh.material.dispose()),this.textures.dispose(),this.envRT&&(this.envRT.dispose(),this.envRT=null),this.ownsRenderer&&this.renderer.dispose())}getBlockCenterLocal(e){const t=e.cells[0];if(e.cells.length>=2){const i=e.cells[1];return new F((t.x+i.x)*.5,(t.y+i.y)*.5,(t.z+i.z)*.5)}return new F(t.x,t.y,t.z)}localPointToScreen(e){this.voxelRoot.updateMatrixWorld(!0);const t=e.clone();this.voxelRoot.localToWorld(t),t.project(this.camera);const i=t.x*.5+.5,s=-t.y*.5+.5;return{nx:i,ny:s,x:i*this.width,y:s*this.height,visible:t.z>=-1&&t.z<=1}}screenAnchorToLocal(e,t){this.camera.updateMatrixWorld(),this.voxelRoot.updateMatrixWorld(!0);const i=new ye(e.x*2-1,-(e.y*2-1));this.raycaster.setFromCamera(i,this.camera);const s=this.raycaster.ray.origin.clone().addScaledVector(this.raycaster.ray.direction,t);return this.voxelRoot.worldToLocal(s)}spawnFlyingBlock(e,t,i,s){const r=this.getBlockCenterLocal(e),o=this.screenAnchorToLocal(i,this.radius*.85);this.flyingBlocks.push({block:{id:e.id,kind:e.kind,color:e.color,direction:e.direction,cells:e.cells,revealed:!0},startLocal:r,endAnchor:i,endLocalFallback:o,elapsed:0,delay:s,duration:t==="box"?.5:t==="magnet"?.58:.42,arcHeight:t==="box"?2.4:t==="magnet"?2.8:1.7,spinAxis:new F(Math.random()-.5,1,Math.random()-.5).normalize(),kind:t,trailAccum:0})}spawnBurst(e,t,i,s){const r=this.quality.maxParticles,o=new Pe(t);for(let a=0;a<i;a++){this.particles.length>=r&&this.particles.shift();const l=Math.random()*Math.PI*2,c=s==="confetti"?.35+Math.random()*.9:(Math.random()-.25)*1.4,h=s==="sparkle"?1.4+Math.random()*2.2:2.6+Math.random()*3.8,d=s==="confetti"?new Pe(this.theme.confettiColors[a%this.theme.confettiColors.length]):o.clone();this.particles.push({pos:e.clone(),vel:new F(Math.cos(l)*h,Math.abs(c)*h+1.2,Math.sin(l)*h),rot:new mn(Math.random()*6,Math.random()*6,Math.random()*6),rotVel:new F((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12),life:0,maxLife:s==="confetti"?.95+Math.random()*.55:.45+Math.random()*.35,scale:s==="confetti"?1.05+Math.random()*.5:s==="shard"?.8+Math.random()*.65:.65+Math.random()*.45,color:d,gravity:s==="sparkle"?-1.4:-8.5,shape:s})}}stepAnimations(e){for(const s of this.blocks.values())s.bumpTimer>0&&(s.bumpTimer=Math.max(0,s.bumpTimer-e)),s.revealSpinTimer>0&&(s.revealSpinTimer=Math.max(0,s.revealSpinTimer-e)),s.turnSpinTimer>0&&(s.turnSpinTimer=Math.max(0,s.turnSpinTimer-e)),s.icePulseTimer>0&&(s.icePulseTimer=Math.max(0,s.icePulseTimer-e));const t=[];for(const s of this.flyingBlocks){if(s.elapsed+=e,s.elapsed<s.delay){t.push(s);continue}const r=(s.elapsed-s.delay)/s.duration;if(r>=1){const o=s.endAnchor?this.screenAnchorToLocal(s.endAnchor,this.radius*.85):s.endLocalFallback;this.spawnBurst(o,this.theme.trailColor,s.kind==="dock"?4:7,"sparkle");continue}if(s.trailAccum+=e,s.trailAccum>=.036&&this.particles.length<this.quality.maxParticles){s.trailAccum=0;const o=this.sampleFlightPos(s,Lh(r));this.particles.push({pos:o,vel:new F((Math.random()-.5)*.4,.25+Math.random()*.3,(Math.random()-.5)*.4),rot:new mn(0,0,Math.random()*Math.PI),rotVel:new F(0,0,5),life:0,maxLife:.32,scale:.55,color:new Pe(s.kind==="magnet"?this.theme.magnetBeamColor:this.theme.trailColor),gravity:0,shape:"sparkle"})}t.push(s)}this.flyingBlocks=t;const i=[];for(const s of this.particles)s.life+=e,!(s.life>=s.maxLife)&&(s.vel.y+=s.gravity*e,s.pos.addScaledVector(s.vel,e),s.rot.x+=s.rotVel.x*e,s.rot.y+=s.rotVel.y*e,s.rot.z+=s.rotVel.z*e,i.push(s));this.particles=i,this.blockerHighlight&&(this.blockerHighlight.timer+=e,this.blockerHighlight.timer>=this.blockerHighlight.duration&&(this.blockerHighlight=null)),this.beamArcs=this.beamArcs.filter(s=>(s.timer+=e,s.timer<s.duration))}sampleFlightPos(e,t){const i=e.endAnchor?this.screenAnchorToLocal(e.endAnchor,this.radius*.85):e.endLocalFallback,s=e.startLocal.clone().lerp(i,.5);s.y+=e.arcHeight;const r=s.clone().sub(this.gridCenter);r.y=0,r.lengthSq()>.001&&s.addScaledVector(r.normalize(),.75);const o=1-t;return new F(o*o*e.startLocal.x+2*o*t*s.x+t*t*i.x,o*o*e.startLocal.y+2*o*t*s.y+t*t*i.y,o*o*e.startLocal.z+2*o*t*s.z+t*t*i.z)}rebuildInstances(e){let t=0,i=0,s=0,r=0,o=0,a=0,l=0,c=0,h=0;const d=y=>this.theme.woodColors.includes(y),u=(y,m,p)=>{const S=Fv(y,p),M=y.kind==="mystery"&&!y.revealed;for(const _ of S){if(M){l<Ii&&(va(_.center,_.normal,_.size*1.12,ft),this.mysteryBadgeMesh.setMatrixAt(l,ft),l++);continue}_.role==="side"?(r<Ii&&(ml(y.direction,sr),Rv(_.center,_.normal,sr,_.size,ft),this.sideArrowMesh.setMatrixAt(r,ft),zt.set(this.theme.arrowColors[m]),this.sideArrowMesh.setColorAt(r,zt),r++),y.kind==="turner"&&c<Ii&&(va(_.center,_.normal,_.size*1.15,ft),this.turnerGearMesh.setMatrixAt(c,ft),c++)):_.role==="front"&&o<Ch&&(va(_.center,_.normal,_.size,ft),this.capFrontMesh.setMatrixAt(o,ft),zt.set(this.theme.capColors[m]),this.capFrontMesh.setColorAt(o,zt),o++)}};for(const y of this.blockOrder){const m=this.blocks.get(y);if(!m||m.removed)continue;let p=1;const S=oM.set(0,0,0);if(m.bumpTimer>0){const _=1-m.bumpTimer/m.bumpDuration,C=Math.sin(_*Math.PI*2.5)*Math.exp(-_*3)*.28;ml(m.direction,sr),S.addScaledVector(sr,C),p*=1-Math.abs(C)*.14}if(m.revealSpinTimer>0){const _=1-m.revealSpinTimer/.45;p*=1+Math.sin(_*Math.PI)*.14}if(this.hintBlockId===m.id){const _=.5+.5*Math.sin(this.elapsedTime*5.2);p*=1+_*.04,h<8&&(nr(m,ft,1.03+_*.03,S),this.highlightMesh.setMatrixAt(h,ft),zt.set(this.theme.hintHighlight),this.highlightMesh.setColorAt(h,zt),h++)}if(this.hammerTargetBlockId===m.id&&h<8&&(nr(m,ft,1.05,S),this.highlightMesh.setMatrixAt(h,ft),zt.set(this.theme.blockedHighlight),this.highlightMesh.setColorAt(h,zt),h++),this.blockerHighlight&&this.blockerHighlight.blockerId===m.id&&h<8){const _=.5+.5*Math.sin(this.blockerHighlight.timer*20);nr(m,ft,1.07+_*.05,S),this.highlightMesh.setMatrixAt(h,ft),zt.set(this.theme.blockedHighlight),this.highlightMesh.setColorAt(h,zt),h++}const M=m.kind==="mystery"&&!m.revealed;if(zt.set(M?this.theme.mysteryBodyColor:this.theme.blockColors[m.color]),nr(m,ft,p,S),m.cells.length>=2?s<Ma&&(this.twinMesh.setMatrixAt(s,ft),this.twinMesh.setColorAt(s,zt),s++):!M&&d(m.color)?i<_s&&(this.woodCubeMesh.setMatrixAt(i,ft),this.woodCubeMesh.setColorAt(i,zt),i++):t<_s&&(this.cubeMesh.setMatrixAt(t,ft),this.cubeMesh.setColorAt(t,zt),t++),u(m,m.color,S),m.iceRemaining>0&&a<Rh){const _=m.icePulseTimer>0?1.05+Math.sin(m.icePulseTimer*28)*.04:m.iceRemaining===1?.99:1.015;nr(m,ft,_,S),this.iceShellMesh.setMatrixAt(a,ft),a++}}for(const y of this.flyingBlocks){if(y.elapsed<y.delay)continue;const m=Math.min(1,(y.elapsed-y.delay)/y.duration),p=Lh(m),S=this.sampleFlightPos(y,p),M=m<.14?1+m/.14*.1:Bn.lerp(1.1,.42,(m-.14)/.86),_=p*Math.PI*1.45;if(Li.setFromAxisAngle(y.spinAxis,_),ui.setScalar(M),ft.compose(S,Li,ui),zt.set(this.theme.blockColors[y.block.color]),y.block.cells.length>=2?s<Ma&&(this.twinMesh.setMatrixAt(s,ft),this.twinMesh.setColorAt(s,zt),s++):d(y.block.color)?i<_s&&(this.woodCubeMesh.setMatrixAt(i,ft),this.woodCubeMesh.setColorAt(i,zt),i++):t<_s&&(this.cubeMesh.setMatrixAt(t,ft),this.cubeMesh.setColorAt(t,zt),t++),r<Ii){Dh.set(0,0,1).applyQuaternion(Li),sr.set(0,1,0).applyQuaternion(Li);const C=S.clone().addScaledVector(Dh,.465*M);ui.set(Bh(M),Bh(M),1),ft.compose(C,Li,ui),this.sideArrowMesh.setMatrixAt(r,ft),this.sideArrowMesh.setColorAt(r,new Pe(this.theme.arrowColors[y.block.color])),r++}}let f=0;for(const y of this.particles){if(f>=Ph)break;const m=1-y.life/y.maxLife,p=y.scale*Math.max(.05,m);Li.setFromEuler(y.rot),y.shape==="confetti"?ui.set(p*1.4,p*.72,p*.35):y.shape==="shard"?ui.set(p,p,p*1.8):ui.set(p*.85,p*.85,p*.85),ft.compose(y.pos,Li,ui),this.particleMesh.setMatrixAt(f,ft),this.particleMesh.setColorAt(f,y.color),f++}const g=this.blockerHighlight!==null;if(this.highlightMat.depthTest=!g,this.highlightMat.opacity=g?.68:.36,this.beamArcs.length>0){const y=this.beamArcs[this.beamArcs.length-1],m=y.fromLocal.clone().lerp(y.toLocal,.5);m.y+=y.height;const p=new Ll(y.fromLocal,m,y.toLocal),S=new kl(p,20,.105,8,!1);this.arcMesh.geometry.dispose(),this.arcMesh.geometry=S,this.arcGeo=S,this.arcMat.color.copy(y.color);const M=1-y.timer/y.duration;this.arcMat.opacity=Math.max(0,Math.min(.98,M*1.45)),this.arcMesh.visible=!0}else this.arcMesh.visible=!1;this.commitInstanced(this.cubeMesh,t),this.commitInstanced(this.woodCubeMesh,i),this.commitInstanced(this.twinMesh,s),this.commitInstanced(this.sideArrowMesh,r),this.commitInstanced(this.capFrontMesh,o),this.commitInstanced(this.iceShellMesh,a),this.commitInstanced(this.mysteryBadgeMesh,l),this.commitInstanced(this.turnerGearMesh,c),this.commitInstanced(this.highlightMesh,h),this.commitInstanced(this.particleMesh,f)}commitInstanced(e,t){e.count=t,e.visible=t>0,t>0&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0))}}function Bh(n){return .68*n}const Sa=9,xa=90,Uh=new it,kh=new Si,Nh=new F;class cM{constructor(e){this.envRT=null,this.shelfGroup=new Gt,this.shelfToysGroup=new Gt,this.pedestalGroup=new Gt,this.heroGroup=new Gt,this.unlocked=new Set,this.focusedToyId="space_cat",this.activeSeries="all",this.page=0,this.mode="unbox",this.elapsedTime=0,this.lastDrawCalls=0,this.particles=[],this.yaw=0,this.pitch=.14,this.targetYaw=0,this.targetPitch=.14,this.radius=12,this.targetRadius=12,this.lookY=1.35,this.targetLookY=1.35,this.heroSpin=0,this.disposed=!1,this.width=Math.max(1,e.width),this.height=Math.max(1,e.height),this.dpr=e.devicePixelRatio??(Number(globalThis.devicePixelRatio)||1),this.themeId=e.themeId??"theme_blindbox",this.theme=vr(this.themeId),e.renderer?(this.renderer=e.renderer,this.ownsRenderer=!1):(this.renderer=new Fl({canvas:e.canvas,antialias:!0,alpha:!1,preserveDrawingBuffer:!0}),this.ownsRenderer=!0),this.qualityTier=Yu({renderer:this.renderer,explicitTier:e.quality}),this.quality=Ts(this.renderer,this.qualityTier,this.dpr),this.renderer.setSize(this.width,this.height,!1),this.renderer.toneMappingExposure=this.theme.lighting.exposure,this.scene=new So,this.camera=new dn(38,this.width/this.height,.2,80),this.textures=Zu(e.canvasFactory),this.rebuildEnvironment(),this.backdropMat=ed(this.theme),this.backdropMesh=new Ze(new be(40,20,14),this.backdropMat),this.backdropMesh.renderOrder=-10,this.scene.add(this.backdropMesh),this.hemiLight=new Iu(this.theme.lighting.hemiSky,this.theme.lighting.hemiGround,.66),this.scene.add(this.hemiLight),this.keyLight=new dr("#FFF4DF",1.85),this.keyLight.position.set(4.5,8.5,7.5),this.quality.shadowsEnabled&&(this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.keyLight.shadow.camera.left=-5,this.keyLight.shadow.camera.right=5,this.keyLight.shadow.camera.top=5,this.keyLight.shadow.camera.bottom=-5,this.keyLight.shadow.bias=-.001),this.scene.add(this.keyLight),this.fillLight=new dr("#D2E4FA",.36),this.fillLight.position.set(-6,4,5),this.scene.add(this.fillLight),this.particleGeo=new ut(.11,.11,.03),this.particleMat=new qt({color:"#FFFFFF",transparent:!0,opacity:.95}),this.particleMesh=new Tu(this.particleGeo,this.particleMat,xa),this.particleMesh.count=0,this.particleMesh.frustumCulled=!1,this.scene.add(this.shelfGroup),this.shelfGroup.add(this.shelfToysGroup),this.scene.add(this.pedestalGroup),this.pedestalGroup.add(this.heroGroup),this.scene.add(this.particleMesh),this.rebuildCabinet(),this.rebuildPedestal(),this.rebuildShelfToys(),this.rebuildHeroToy(),this.updateModeFraming(!0)}rebuildEnvironment(){this.envRT&&(this.envRT.dispose(),this.envRT=null),this.envRT=$u(this.renderer,this.theme,this.qualityTier),this.scene.environment=this.envRT?this.envRT.texture:null}rebuildCabinet(){this.shelfGroup.remove(this.shelfToysGroup),ki(this.shelfGroup),this.shelfGroup.clear(),this.shelfGroup.add(this.shelfToysGroup);const e=new _n({color:this.theme.shelfWoodColor,map:this.textures.beechWoodMap,bumpMap:this.textures.beechWoodBumpMap,bumpScale:.02,roughness:.56,metalness:.02}),t=new _n({color:this.theme.shelfBackColor,map:this.textures.beechWoodMap,roughness:.68,metalness:.02}),i=new qt({color:this.theme.shelfLedColor}),s=new _n({color:"#C2C7CC",metalness:.8,roughness:.25}),r=4.35,o=4.35,a=1.02,l=.14,c=new Ze(new ut(r,o,.08),t);c.position.set(0,0,-a*.5),c.receiveShadow=!0,this.shelfGroup.add(c);for(let u=0;u<=3;u++){const f=-o*.5+u/3*o,g=new Ze(new ct(r+l,l,a,2,.025),e);g.position.set(0,f,0),g.castShadow=!0,g.receiveShadow=!0,this.shelfGroup.add(g);const y=-r*.5+u/3*r,m=new Ze(new ct(l,o+l,a,2,.025),e);m.position.set(y,0,0),m.castShadow=!0,m.receiveShadow=!0,this.shelfGroup.add(m)}const h=r/3-.24,d=o/3;for(let u=0;u<3;u++){const f=o*.5-u*d-l*.58;for(let g=0;g<3;g++){const y=-r*.5+(g+.5)*(r/3),m=new Ze(new ut(h,.045,.08),i);m.position.set(y,f,.2),this.shelfGroup.add(m)}}for(const u of[-1,1])for(const f of[-1,1]){const g=new Ze(new ut(.16,.09,.04),s);g.position.set(u*(r*.5-.14),f*(o*.5-.16),a*.5+.01),this.shelfGroup.add(g)}this.shelfGroup.position.set(0,1.35,-1.35)}rebuildPedestal(){this.pedestalGroup.remove(this.heroGroup),ki(this.pedestalGroup),this.pedestalGroup.clear(),this.pedestalGroup.add(this.heroGroup);const e=new yr({color:this.theme.pedestalGlassTint,roughness:.08,metalness:.02,transparent:!0,opacity:.58,clearcoat:1,clearcoatRoughness:.05}),t=new Ze(new Je(1.48,1.56,.22,48),e);t.position.y=-.11,t.receiveShadow=!0,this.pedestalGroup.add(t);const i=new qt({map:this.textures.blobShadowMap,transparent:!0,opacity:.44,depthWrite:!1}),s=new Ze(new Sn(3.8,3.8),i);s.rotation.x=-Math.PI*.5,s.position.y=-.23,this.pedestalGroup.add(s);const r=new qt({color:this.theme.pedestalRingColor,transparent:!0,opacity:.92});for(const l of[1.26,.98,.72]){const c=new Ze(new Tt(l,l===1.26?.026:.015,10,48),r);c.rotation.x=Math.PI*.5,c.position.y=.01,this.pedestalGroup.add(c)}const o=new qt({map:this.textures.softGlowMap,color:this.theme.pedestalRingColor,transparent:!0,opacity:.42,blending:ao,depthWrite:!1}),a=new Ze(new Sn(2.8,2.8),o);a.rotation.x=-Math.PI*.5,a.position.y=.015,this.pedestalGroup.add(a),this.pedestalGroup.position.set(0,-1.78,1.35),this.heroGroup.position.set(0,.04,0)}getFilteredToys(){return this.activeSeries==="all"?At.map(e=>e.id):At.filter(e=>e.series===this.activeSeries).map(e=>e.id)}rebuildShelfToys(){ki(this.shelfToysGroup),this.shelfToysGroup.clear();const e=this.getFilteredToys(),t=this.page*Sa,i=e.slice(t,t+Sa),s=4.35,r=4.35,o=s/3,a=r/3;i.forEach((l,c)=>{const h=Math.floor(c/3),d=c%3,u=-s*.5+(d+.5)*o,f=r*.5-(h+1)*a+.07,g=this.unlocked.has(l),y=g?Eh(l,this.themeId):Ah(this.textures.mysteryBadgeMap,this.theme);if(y.scale.setScalar(g?.72:.68),y.position.set(u,f,.02),l===this.focusedToyId){y.rotation.y=.25;const m=new qt({color:this.theme.shelfSelectColor,transparent:!0,opacity:.92}),p=o-.16,S=a-.16,M=.048,_=.44,C=f+(a-.14)*.5,A=new Gt;A.userData.isSelectFrame=!0;const T=new Ze(new ut(p,M,M),m);T.position.set(u,C+S*.5-M*.5,_);const E=new Ze(new ut(p,M,M),m);E.position.set(u,C-S*.5+M*.5,_);const x=new Ze(new ut(M,S,M),m);x.position.set(u-p*.5+M*.5,C,_);const v=new Ze(new ut(M,S,M),m);v.position.set(u+p*.5-M*.5,C,_),A.add(T,E,x,v),this.shelfToysGroup.add(A)}this.shelfToysGroup.add(y)})}rebuildHeroToy(){if(ki(this.heroGroup),this.heroGroup.clear(),!this.focusedToyId){this.pedestalGroup.visible=this.mode==="unbox";return}const t=this.unlocked.has(this.focusedToyId)||this.mode==="unbox"?Eh(this.focusedToyId,this.themeId):Ah(this.textures.mysteryBadgeMap,this.theme);t.scale.setScalar(1.18),this.heroGroup.add(t),this.pedestalGroup.visible=this.mode==="unbox"}updateModeFraming(e){const t=this.width/Math.max(1,this.height),i=Bn.degToRad(this.camera.fov),s=Math.tan(i*.5),r=s*t,o=2.28,a=2.28;if(this.mode==="unbox"){const l=o/(r*(t<.85?.82:.54)),c=3.25/(s*(t<.85?.64:.62));this.targetYaw=0,this.targetPitch=.1,this.targetRadius=Math.max(l,c)+.35,this.targetLookY=t<.85?-.15:0}else{const l=t<.85?.88:.56,c=t<.85?.54:.56,h=o/(r*l),d=a/(s*c),u=Math.max(h,d);this.targetYaw=0,this.targetPitch=.03,this.targetRadius=u+.45;const f=u*s;this.targetLookY=1.35-f*(t<.85?.13:.14)}e&&(this.yaw=this.targetYaw,this.pitch=this.targetPitch,this.radius=this.targetRadius,this.lookY=this.targetLookY)}loadCollection(e,t){this.unlocked=new Set(e),t!==void 0&&(this.focusedToyId=t),this.rebuildShelfToys(),this.rebuildHeroToy()}setMode(e){this.mode!==e&&(this.mode=e,this.pedestalGroup.visible=e==="unbox",this.updateModeFraming(!1),e==="unbox"&&this.playUnboxBurst())}setFocusedToy(e){this.focusedToyId=e,this.rebuildHeroToy(),this.rebuildShelfToys()}setSeries(e){this.activeSeries=e,this.page=0,this.rebuildShelfToys()}setPage(e){const t=this.getPageCount();this.page=Math.max(0,Math.min(t-1,Math.floor(e))),this.rebuildShelfToys()}getPageCount(){return Math.max(1,Math.ceil(this.getFilteredToys().length/Sa))}setTheme(e){e!==this.themeId&&(this.themeId=e,this.theme=vr(e),this.backdropMat.uniforms.uTopColor.value.set(this.theme.bgTop),this.backdropMat.uniforms.uMidColor.value.set(this.theme.bgMid),this.backdropMat.uniforms.uBottomColor.value.set(this.theme.bgBottom),this.backdropMat.uniforms.uGlowColor.value.set(this.theme.bgGlow),this.backdropMat.uniforms.uSunbeamStrength.value=this.theme.bgSunbeamStrength,this.renderer.toneMappingExposure=this.theme.lighting.exposure,this.rebuildEnvironment(),this.rebuildCabinet(),this.rebuildPedestal(),this.rebuildShelfToys(),this.rebuildHeroToy())}setQuality(e){e!==this.qualityTier&&(this.qualityTier=e,this.quality=Ts(this.renderer,e,this.dpr),this.rebuildEnvironment())}playUnboxBurst(){const e=new F(0,-.75,1.35),t=this.theme.confettiColors;for(let i=0;i<42;i++){this.particles.length>=xa&&this.particles.shift();const s=Math.random()*Math.PI*2,r=1.6+Math.random()*2.8;this.particles.push({pos:e.clone().add(new F((Math.random()-.5)*.9,(Math.random()-.5)*.5,(Math.random()-.5)*.6)),vel:new F(Math.cos(s)*r,1.6+Math.random()*2.2,Math.sin(s)*r*.65),rot:new mn(Math.random()*6,Math.random()*6,Math.random()*6),rotVel:new F((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8),life:0,maxLife:1.4+Math.random()*.9,color:new Pe(t[i%t.length]),scale:.9+Math.random()*.6})}}orbitBy(e,t){this.targetYaw=Bn.clamp(this.targetYaw-e*.008,-.68,.68),this.targetPitch=Bn.clamp(this.targetPitch+t*.006,-.18,.58),this.mode==="unbox"&&(this.heroSpin-=e*.014)}zoomBy(e){!Number.isFinite(e)||e<=0||(this.targetRadius=Bn.clamp(this.targetRadius/e,4.6,12))}resetCamera(){this.updateModeFraming(!1),this.heroSpin=0}resize(e,t,i){this.width=Math.max(1,e),this.height=Math.max(1,t),i!==void 0&&(this.dpr=i),Ts(this.renderer,this.qualityTier,this.dpr),this.renderer.setSize(this.width,this.height,!1),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.updateModeFraming(!1)}render(e){if(this.disposed)return;const t=Math.min(Math.max(e,0),.05);this.elapsedTime+=t;const i=1-Math.exp(-8.5*t);this.yaw+=(this.targetYaw-this.yaw)*i,this.pitch+=(this.targetPitch-this.pitch)*i,this.radius+=(this.targetRadius-this.radius)*i,this.lookY+=(this.targetLookY-this.lookY)*i;const s=this.mode==="unbox"?-.15:-1.2,r=this.radius*Math.cos(this.pitch)*Math.sin(this.yaw),o=this.lookY+this.radius*Math.sin(this.pitch),a=s+this.radius*Math.cos(this.pitch)*Math.cos(this.yaw);this.camera.position.set(r,o,a),this.camera.lookAt(0,this.lookY,s),this.heroGroup.rotation.y=this.heroSpin+this.elapsedTime*.65,this.heroGroup.position.y=.04+Math.sin(this.elapsedTime*2.1)*.045,this.shelfToysGroup.children.forEach((h,d)=>{h.userData.isSelectFrame||(h.rotation.y=Math.sin(this.elapsedTime*.9+d*.8)*.12)});const l=[];let c=0;for(const h of this.particles)if(h.life+=t,!(h.life>=h.maxLife)&&(h.vel.y-=2.4*t,h.pos.addScaledVector(h.vel,t),h.rot.x+=h.rotVel.x*t,h.rot.y+=h.rotVel.y*t,h.rot.z+=h.rotVel.z*t,l.push(h),c<xa)){const d=h.scale*Math.max(.05,1-h.life/h.maxLife);kh.setFromEuler(h.rot),Nh.set(d*1.4,d*.72,d*.3),Uh.compose(h.pos,kh,Nh),this.particleMesh.setMatrixAt(c,Uh),this.particleMesh.setColorAt(c,h.color),c++}this.particles=l,this.particleMesh.count=c,this.particleMesh.visible=c>0,c>0&&(this.particleMesh.instanceMatrix.needsUpdate=!0,this.particleMesh.instanceColor&&(this.particleMesh.instanceColor.needsUpdate=!0)),this.renderer.render(this.scene,this.camera),this.lastDrawCalls=this.renderer.info.render.calls}getDrawCallCount(){return this.lastDrawCalls}getShelfScreenRect(){this.camera.updateMatrixWorld();const e=-2.25,t=2.25,i=1.35-2.25,s=1.35+2.25,r=-.84,o=[new F(e,i,r),new F(t,i,r),new F(e,s,r),new F(t,s,r)];let a=1,l=0,c=1,h=0;for(const d of o){d.project(this.camera);const u=d.x*.5+.5,f=-d.y*.5+.5;u<a&&(a=u),u>l&&(l=u),f<c&&(c=f),f>h&&(h=f)}return{left:a,top:c,right:l,bottom:h,width:Math.max(0,l-a),height:Math.max(0,h-c)}}capturePosterDataUrl(e="image/png",t=.92){this.render(0);const i=this.renderer.domElement;return typeof i.toDataURL=="function"?i.toDataURL(e,t):""}dispose(){this.disposed||(this.disposed=!0,ki(this.shelfGroup),ki(this.pedestalGroup),this.backdropMesh.geometry.dispose(),this.backdropMat.dispose(),this.particleGeo.dispose(),this.particleMat.dispose(),this.textures.dispose(),this.envRT&&(this.envRT.dispose(),this.envRT=null),this.ownsRenderer&&this.renderer.dispose())}}const hM=2,uM=8e3,dM=2.6,Oh=2,vs={undo:40,magnet:120,hammer:100,xray:80},fM=120;function pM(n){return At.find(e=>e.id===n)??At[0]}function zh(n){return n==="all"?At:At.filter(e=>e.series===n)}function ba(n){return`通关率 ${Uu(n,120).passRatePct.toFixed(1)}%`}function mM(n){return{width:n.width,height:n.height,safeTop:n.safeTop,safeBottom:n.safeBottom,capsuleRect:n.capsuleRect}}class gM{constructor(e){this.previewTheme=null,this.privacyAccepted=!1,this.levelMode="campaign",this.currentLevelNumber=1,this.screen="playing",this.hammerAiming=!1,this.winState=null,this.lastFinishedCampaignLevel=null,this.showcaseFilter="all",this.showcasePage=0,this.showcaseSelectedToyId=At[0].id,this.returnScreenFromModal="playing",this.sidebarAvailable=!1,this.toastTone="info",this.toastTimerSec=0,this.boxCompleteStreak=0,this.lastBoxCompleteAtMs=0,this.lastActionAtMs=Date.now(),this.paused=!1,this.disposed=!1,this.rafId=0,this.lastFrameMs=0,this.lastSyncedHudSec=-1,this.lastHudGuideKey="",this.activePointers=new Map,this.lastPinchDistance=null,this.gestureStartMultiTouch=!1,this.unbindHide=null,this.unbindShow=null,this.webCleanups=[],this.loop=l=>{if(this.disposed)return;const c=(l-this.lastFrameMs)/1e3;this.lastFrameMs=l;const h=Math.min(Math.max(c,0),.05);this.paused||this.step(h),this.rafId=requestAnimationFrame(this.loop)},this.sdk=e.sdk,this.appMode=e.mode,this.canvas=e.canvas,this.profile=this.sdk.loadProfile(),this.todayKey=c_(),this.dailyDateKey=this.todayKey,this.dailyFreeUndoLeft=this.profile.freeUndoUsedDate===this.todayKey?0:hM,this.currentLevelNumber=Math.max(1,Math.min(Ms,this.profile.currentLevel));const t=this.sdk.getRuntimeInfo(),i=mM(t),s=this.getEffectiveTheme();this.renderer=new Fl({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.audio=new Ky({createAudioContext:e.createAudioContext,createInnerAudioContext:e.createInnerAudioContext,soundEnabled:this.profile.settings.sound,musicEnabled:this.profile.settings.music,onHaptic:l=>{this.profile.settings.haptic&&this.sdk.vibrate(l)}}),this.sdk.setAudioMuteHandler(l=>{this.audio.setMuted(l),this.pushHudState()});const r=e.createCanvas?(l,c)=>e.createCanvas(l,c):void 0,o=e.createCanvas?()=>e.createCanvas():void 0;this.hudBridge=new hv({mode:this.appMode==="web"?"overlay":"texture",canvas:e.hudCanvas,safeArea:i,pixelRatio:t.pixelRatio,createCanvas:o}),this.gameScene=new lM({renderer:this.renderer,width:t.width,height:t.height,themeId:s,quality:this.profile.settings.quality,devicePixelRatio:t.pixelRatio,canvasFactory:r,anchorResolver:{getBoxAnchor:l=>this.hudBridge.getAnchors().boxes[l]??null,getDockAnchor:l=>this.hudBridge.getAnchors().dockSlots[l]??null}}),this.showcaseScene=new cM({renderer:this.renderer,width:t.width,height:t.height,themeId:s,quality:this.profile.settings.quality,devicePixelRatio:t.pixelRatio,canvasFactory:r}),this.showcaseScene.loadCollection(this.profile.unlockedToys,this.showcaseSelectedToyId);const a=ph(this.currentLevelNumber);this.sim=new gh(a),this.gameScene.loadLevel(a,{themeId:s}),this.syncSceneFromSim(),this.pushHudState(),this.unbindHide=this.sdk.onHide(()=>this.handlePause()),this.unbindShow=this.sdk.onShow(()=>this.handleResume())}async start(){await this.sdk.init(),!this.disposed&&(this.startDouyinRecorderIfNeeded(),this.sdk.checkSidebarAvailable().then(e=>{this.disposed||(this.sidebarAvailable=e,this.pushHudState())}),this.lastFrameMs=performance.now(),this.loop(this.lastFrameMs))}resize(e,t,i){if(this.disposed)return;const s=this.sdk.getRuntimeInfo(),r=Math.max(1,e??s.width),o=Math.max(1,t??s.height),a=Math.min(Math.max(1,i??s.pixelRatio),2),l={width:r,height:o,safeTop:s.safeTop,safeBottom:s.safeBottom,capsuleRect:s.platform==="web"?{top:6,bottom:38,left:r-96,right:r-10,width:86,height:32}:s.capsuleRect};this.hudBridge.resize(l,a),this.gameScene.resize(r,o,a),this.showcaseScene.resize(r,o,a),this.pushHudState()}bindWebInput(e){const t=l=>{if(l.button!==0&&l.pointerType==="mouse")return;try{e.setPointerCapture(l.pointerId)}catch{}const c=e.getBoundingClientRect();this.handlePointerDown(l.pointerId,l.clientX-c.left,l.clientY-c.top,l.timeStamp||Date.now())},i=l=>{const c=e.getBoundingClientRect();this.handlePointerMove(l.pointerId,l.clientX-c.left,l.clientY-c.top)},s=l=>{const c=e.getBoundingClientRect();this.handlePointerUp(l.pointerId,l.clientX-c.left,l.clientY-c.top,l.timeStamp||Date.now())},r=l=>{this.handlePointerCancel(l.pointerId)},o=l=>{l.preventDefault(),this.lastActionAtMs=Date.now();const c=l.deltaY<0?1.12:.89;this.getActive3DScene().zoomBy(c)},a=()=>{this.resize(window.innerWidth,window.innerHeight,window.devicePixelRatio||1)};e.addEventListener("pointerdown",t),e.addEventListener("pointermove",i),e.addEventListener("pointerup",s),e.addEventListener("pointercancel",r),e.addEventListener("wheel",o,{passive:!1}),window.addEventListener("resize",a),this.webCleanups.push(()=>{e.removeEventListener("pointerdown",t),e.removeEventListener("pointermove",i),e.removeEventListener("pointerup",s),e.removeEventListener("pointercancel",r),e.removeEventListener("wheel",o),window.removeEventListener("resize",a)})}handlePointerDown(e,t,i,s=Date.now()){if(!this.disposed)if(this.audio.unlock(),this.lastActionAtMs=Date.now(),this.activePointers.set(e,{id:e,startX:t,startY:i,lastX:t,lastY:i,startTimeMs:s,dragging:!1}),this.activePointers.size>=2){this.gestureStartMultiTouch=!0;for(const r of this.activePointers.values())r.dragging=!0;this.lastPinchDistance=this.computePinchDistance()}else this.gestureStartMultiTouch=!1,this.lastPinchDistance=null}handlePointerMove(e,t,i){if(this.disposed)return;const s=this.activePointers.get(e);if(!s)return;const r=t-s.lastX,o=i-s.lastY;if(s.lastX=t,s.lastY=i,this.lastActionAtMs=Date.now(),this.activePointers.size>=2){s.dragging=!0;const l=this.computePinchDistance();if(l!==null&&this.lastPinchDistance!==null&&this.lastPinchDistance>4){const c=l/this.lastPinchDistance;Math.abs(c-1)>.005&&this.getActive3DScene().zoomBy(c)}this.lastPinchDistance=l;return}if(this.gestureStartMultiTouch)return;const a=Math.hypot(t-s.startX,i-s.startY);!s.dragging&&a>ah&&(s.dragging=!0),s.dragging&&(this.screen==="playing"||this.screen==="showcase"||this.screen==="win_unbox")&&this.getActive3DScene().orbitBy(r,o)}handlePointerUp(e,t,i,s=Date.now()){if(this.disposed)return;const r=this.activePointers.get(e);if(this.activePointers.delete(e),this.activePointers.size<2&&(this.lastPinchDistance=null),!r)return;const o=Math.hypot(t-r.startX,i-r.startY),a=s-r.startTimeMs,l=!this.gestureStartMultiTouch&&!r.dragging&&o<=ah&&a<=i_;this.activePointers.size===0&&(this.gestureStartMultiTouch=!1),l&&(this.lastActionAtMs=Date.now(),this.handleTap(t,i))}handlePointerCancel(e){e===void 0?this.activePointers.clear():this.activePointers.delete(e),this.activePointers.size===0&&(this.gestureStartMultiTouch=!1,this.lastPinchDistance=null)}dispose(){if(!this.disposed){this.disposed=!0,cancelAnimationFrame(this.rafId),this.unbindHide?.(),this.unbindShow?.();for(const e of this.webCleanups)e();this.webCleanups=[],this.hudBridge.dispose(),this.gameScene.dispose(),this.showcaseScene.dispose(),this.audio.dispose(),this.renderer.dispose()}}handlePause(){this.paused=!0,this.audio.setMuted(!0),this.sdk.platform==="douyin"&&this.sdk.getRecorderState()==="recording"&&this.sdk.recorderStop()}handleResume(){this.paused=!1,this.lastFrameMs=performance.now(),this.audio.setMuted(!1),this.screen==="playing"&&this.sdk.platform==="douyin"&&this.startDouyinRecorderIfNeeded()}step(e){if(this.toastTimerSec>0&&(this.toastTimerSec-=e,this.toastTimerSec<=0&&(this.toastText=void 0,this.pushHudState())),this.screen==="playing"){const t=Math.ceil(this.sim.getViewState().xrayRemainingSec),i=this.sim.getViewState().xrayActive;this.sim.tick(e);const s=this.sim.getViewState(),r=Math.ceil(s.xrayRemainingSec);if(i!==s.xrayActive&&this.syncSceneFromSim(),(r!==t||Math.floor(s.elapsedSec)!==this.lastSyncedHudSec)&&(this.lastSyncedHudSec=Math.floor(s.elapsedSec),this.pushHudState()),Date.now()-this.lastActionAtMs>=uM&&!this.hammerAiming?this.gameScene.setHintBlock(this.sim.getHintBlockId()):this.levelMode==="campaign"&&this.currentLevelNumber===1&&s.removedUnits===0?this.gameScene.setHintBlock(this.sim.getHintBlockId()):this.gameScene.setHintBlock(null),this.gameScene.render(e),this.levelMode==="campaign"&&this.currentLevelNumber===1&&s.removedUnits===0){const a=this.sim.getHintBlockId(),l=a?this.gameScene.getBlockScreenPoint(a):null,c=l?.visible?`${l.nx.toFixed(2)},${l.ny.toFixed(2)}`:"none";c!==this.lastHudGuideKey&&(this.lastHudGuideKey=c,this.pushHudState())}}else this.screen==="win_unbox"||this.screen==="showcase"?this.showcaseScene.render(e):this.gameScene.render(e);this.hudBridge.tick(e),this.appMode==="minigame"&&this.hudBridge.renderOverlay(this.renderer)}handleTap(e,t){const i=this.hudBridge.hitTest(e,t);if(i){this.audio.playButtonTap(),this.handleHudAction(i);return}if(this.screen!=="playing")return;const s=this.sdk.getRuntimeInfo(),r=e/Math.max(1,s.width),o=t/Math.max(1,s.height),a=this.gameScene.screenToLocalRay(r,o),l=f_(a.origin,a.direction,this.sim.getActiveBlocks());if(l){if(this.hammerAiming){this.executeHammerOnBlock(l.blockId);return}this.executeTapBlock(l.blockId)}}interactWithBlock(e){if(this.hammerAiming){this.executeHammerOnBlock(e);return}this.executeTapBlock(e)}executeTapBlock(e){this.lastActionAtMs=Date.now();const t=this.sim.getViewState().removedUnits,i=this.sim.tapBlock(e);if(this.hammerAiming=this.sim.getViewState().hammerMode,i.length===0){this.syncSceneFromSim(),this.pushHudState();return}const s=this.sim.getViewState().removedUnits;s>t&&(this.profile.stats.totalBlocksCleared+=s-t),this.processEvents(i)}async executeHammerOnBlock(e){if(!await this.consumeOrAcquirePowerUp("hammer","hammer")){this.hammerAiming=!1,this.sim.setHammerMode(!1),this.syncSceneFromSim(),this.pushHudState();return}this.hammerAiming=!1,this.sim.setHammerMode(!1);const i=this.sim.useHammer(e);if(i.length===0){this.profile.powerUpCounts.hammer+=1,this.saveProfile(),this.syncSceneFromSim(),this.pushHudState();return}this.profile.stats.totalBlocksCleared+=1,this.processEvents(i)}processEvents(e){const t=this.sim.getViewState();this.hammerAiming=t.hammerMode;let i=!1;for(const s of e)if(this.audio.playEvent(s,t.combo),this.gameScene.playEvent(s),s.type==="box_complete"){const r=Date.now();r-this.lastBoxCompleteAtMs<=8e3?this.boxCompleteStreak+=1:this.boxCompleteStreak=1,this.lastBoxCompleteAtMs=r,this.boxCompleteStreak>=3&&(this.sdk.recorderRecordClip("triple_box"),this.boxCompleteStreak=0)}else s.type==="xray_start"?this.sdk.recorderRecordClip("xray"):s.type==="dock_full"?(this.hammerAiming=!1,this.sim.setHammerMode(!1),this.screen="dock_full"):s.type==="win"&&(i=!0,this.handleWin(s.toyId,s.elapsedSec,s.starCoinsEarned));i&&this.saveProfile(),this.syncSceneFromSim(),this.pushHudState()}handleWin(e,t,i){this.hammerAiming=!1,this.sim.setHammerMode(!1),this.profile.stats.totalClears+=1,this.profile.starCoins+=i;let s=e,r=!1,o,a;if(this.levelMode==="daily"){const l=Uu(this.dailyDateKey,t);o=l.beatPct,this.dailyRankPercentile=l.beatPct,a=`通关率 ${l.passRatePct.toFixed(1)}%`,this.profile.dailyCompletedDates.includes(this.dailyDateKey)||this.profile.dailyCompletedDates.push(this.dailyDateKey);const c=this.profile.dailyBestTimesSec[this.dailyDateKey];(c===void 0||t<c)&&(this.profile.dailyBestTimesSec[this.dailyDateKey]=Math.round(t*100)/100);const h=this.profile.dailyCompletedDates.length,d=At.find(u=>u.unlockSource==="daily"&&u.unlockTarget<=h&&!this.profile.unlockedToys.includes(u.id));d&&(s=d.id,this.profile.unlockedToys.push(d.id),r=!0)}else{this.lastFinishedCampaignLevel=this.currentLevelNumber;const l=Math.min(Ms,this.currentLevelNumber+1);l>this.profile.currentLevel&&(this.profile.currentLevel=l),this.profile.unlockedToys.includes(e)||(this.profile.unlockedToys.push(e),r=!0)}this.showcaseSelectedToyId=s,this.showcaseScene.loadCollection(this.profile.unlockedToys,s),this.showcaseScene.setMode("unbox"),this.showcaseScene.playUnboxBurst(),this.winState={toyId:s,isNewToy:r,mode:this.levelMode,elapsedSec:t,starCoinsEarned:i,doubleCoinsClaimed:!1,rankPercentile:o,dailyClearRateLabel:a,canShareHighlight:this.sdk.platform==="douyin"},this.screen="win_unbox",this.sdk.recorderRecordClip("win_unbox"),this.sdk.platform==="douyin"&&this.sdk.getRecorderState()==="recording"&&this.sdk.recorderStop()}handleHudAction(e){switch(e.type){case"powerup":this.handlePowerUpButton(e.id);break;case"cancel_hammer":this.hammerAiming=!1,this.sim.setHammerMode(!1),this.syncSceneFromSim(),this.pushHudState();break;case"rotate_90":this.gameScene.rotateStep90(1);break;case"reset_view":this.getActive3DScene().resetCamera();break;case"unlock_extra_box":this.handleUnlockExtraBox();break;case"unlock_extra_slot":this.handleUnlockExtraSlot();break;case"open_showcase":this.openShowcase();break;case"open_daily":this.returnScreenFromModal=(this.screen==="playing","playing"),this.screen="daily_intro",this.pushHudState();break;case"open_settings":this.returnScreenFromModal=(this.screen==="playing","playing"),this.screen="settings",this.pushHudState();break;case"toggle_theme_quick":this.selectTheme(this.getEffectiveTheme()==="theme_blindbox"?"theme_ceramic":"theme_blindbox");break;case"claim_sidebar":this.handleClaimSidebar();break;case"close_modal":this.screen=this.returnScreenFromModal==="showcase"?"playing":this.returnScreenFromModal,this.pushHudState();break;case"restart_level":this.startCurrentLevel();break;case"revive_clear3":this.handleReviveClear3();break;case"win_share":this.handleSharePoster("unbox");break;case"win_double_coins":this.handleDoubleCoins();break;case"win_collect_showcase":this.openShowcase(this.winState?.toyId);break;case"win_next_level":this.handleNextLevel();break;case"showcase_filter":this.showcaseFilter=e.filter,this.showcasePage=0,this.showcaseScene.setSeries(e.filter),this.showcaseScene.setPage(0);{const t=zh(e.filter);t.length>0&&!t.some(i=>i.id===this.showcaseSelectedToyId)&&(this.showcaseSelectedToyId=t[0].id,this.showcaseScene.setFocusedToy(t[0].id))}this.pushHudState();break;case"showcase_select":this.showcaseSelectedToyId=e.toyId,this.showcaseScene.setFocusedToy(e.toyId),this.pushHudState();break;case"showcase_page":{const t=this.showcaseScene.getPageCount();this.showcasePage=Math.max(0,Math.min(t-1,this.showcasePage+e.delta)),this.showcaseScene.setPage(this.showcasePage),this.pushHudState();break}case"showcase_theme":this.selectTheme(e.theme);break;case"showcase_share":this.handleSharePoster("showcase");break;case"daily_start":this.startDailyLevel(this.dailyDateKey);break;case"daily_share":this.handleShareDaily();break;case"settings_toggle_sound":this.profile.settings.sound=!this.profile.settings.sound,this.audio.setSoundEnabled(this.profile.settings.sound),this.saveProfile(),this.pushHudState();break;case"settings_toggle_music":this.profile.settings.music=!this.profile.settings.music,this.audio.setMusicEnabled(this.profile.settings.music),this.saveProfile(),this.pushHudState();break;case"settings_toggle_haptic":this.profile.settings.haptic=!this.profile.settings.haptic,this.saveProfile(),this.pushHudState();break;case"settings_set_quality":this.setQuality(e.quality);break;case"settings_theme":this.selectTheme(e.theme);break;case"settings_accept_privacy":this.privacyAccepted=!0,this.showToast("已确认隐私保护指引","success"),this.pushHudState();break;case"settings_reset_level":this.startCurrentLevel();break;case"level_step":{const t=Math.max(1,Math.min(Ms,this.currentLevelNumber+e.delta));this.startCampaignLevel(t);break}}}async handlePowerUpButton(e){if(this.screen==="playing"){if(e==="undo"){if(!this.sim.getViewState().canUndo){this.showToast("当前没有可撤回的步骤","info");return}if(this.dailyFreeUndoLeft>0){this.dailyFreeUndoLeft-=1,this.dailyFreeUndoLeft===0&&(this.profile.freeUndoUsedDate=this.todayKey),this.sim.undo(),this.saveProfile(),this.syncSceneFromSim(),this.showToast("已免费撤回上一步","info");return}if(this.profile.powerUpCounts.undo>0){this.profile.powerUpCounts.undo-=1,this.sim.undo(),this.saveProfile(),this.syncSceneFromSim(),this.showToast("已撤回上一步","info");return}const t=vs.undo;if(this.profile.starCoins>=t){this.profile.starCoins-=t,this.sim.undo(),this.saveProfile(),this.syncSceneFromSim(),this.showToast(`消耗 ${t} 星币撤回`,"info");return}this.showToast(`免费撤回已用完，需 ${t} 潮玩星币`,"warn");return}if(e==="hammer"){this.hammerAiming=!this.hammerAiming,this.sim.setHammerMode(this.hammerAiming),this.syncSceneFromSim(),this.showToast(this.hammerAiming?"点击任意积木敲碎并抵扣色盒":"已取消小锤瞄准","info");return}if(e==="magnet"){if(!await this.consumeOrAcquirePowerUp("magnet","magnet"))return;const i=this.sim.useMagnet();if(i.length===0){this.profile.powerUpCounts.magnet+=1,this.saveProfile(),this.showToast("当前顶盒暂无需吸取的积木","info");return}this.processEvents(i);return}if(e==="xray"){if(this.sim.getViewState().xrayActive){this.showToast("X 光透视已开启","info");return}if(!await this.consumeOrAcquirePowerUp("xray","xray"))return;const i=this.sim.useXray(pl);this.processEvents(i),this.showToast(`X 光透视开启 ${pl} 秒`,"success")}}}async consumeOrAcquirePowerUp(e,t){if(this.profile.powerUpCounts[e]>0)return this.profile.powerUpCounts[e]-=1,this.saveProfile(),!0;const i=await this.sdk.showRewardedAd(t);if(i.completed)return this.profile.stats.totalAdsWatched+=1,this.saveProfile(),!0;const s=vs[e];return i.reason==="unavailable"&&this.profile.starCoins>=s?(this.profile.starCoins-=s,this.saveProfile(),this.showToast(`消耗 ${s} 潮玩星币使用道具`,"info"),!0):(i.reason==="dismissed"?this.showToast("完整观看视频才可领取道具","warn"):this.showToast(`广告位暂未开通，可通过赚取 ${s} 星币使用`,"warn"),!1)}async handleUnlockExtraBox(){if(this.sim.getViewState().extraBoxUsed)return;const e=await this.sdk.showRewardedAd("extra_box");if(!e.completed){this.showToast(e.reason==="unavailable"?"视频广告位筹备中，可先用现有盒槽通关":"未完成观看，未解锁第 3 回收盒","warn");return}this.profile.stats.totalAdsWatched+=1,this.saveProfile();const t=this.sim.useExtraBox();this.processEvents(t),this.showToast("已解锁本关第 3 回收盒","success")}async handleUnlockExtraSlot(){if(this.sim.getViewState().extraSlotUsed)return;const e=await this.sdk.showRewardedAd("extra_slot");if(!e.completed){this.showToast(e.reason==="unavailable"?"视频广告位筹备中，可先规划现有 5 格":"未完成观看，未扩容第 6 暂存槽","warn");return}this.profile.stats.totalAdsWatched+=1,this.saveProfile();const t=this.sim.useExtraSlot();this.processEvents(t),this.showToast("已扩容本关第 6 暂存槽","success")}async handleReviveClear3(){const e=this.sim.getViewState();if(!e.canRevive&&e.status==="dock_full"){this.showToast("本局复活次数已用完，请重新开始","warn");return}const t=await this.sdk.showRewardedAd("revive_clear3");if(!t.completed){this.showToast(t.reason==="unavailable"?"视频广告位筹备中，请点击重新开始":"未完成观看，暂未复活","warn");return}if(this.profile.stats.totalAdsWatched+=1,this.saveProfile(),e.status==="dock_full"){const i=this.sim.useReviveClear3();this.screen="playing",this.processEvents(i),this.showToast("已移走 3 块至临时托盘","success")}else this.screen="playing",this.pushHudState()}async handleDoubleCoins(){if(!this.winState||this.winState.doubleCoinsClaimed)return;const e=await this.sdk.showRewardedAd("double_coins");if(!e.completed){this.showToast(e.reason==="unavailable"?"视频广告位筹备中，基础星币已发放":"未完成观看，未领取翻倍","warn");return}this.profile.stats.totalAdsWatched+=1,this.profile.starCoins+=this.winState.starCoinsEarned,this.winState={...this.winState,starCoinsEarned:this.winState.starCoinsEarned*2,doubleCoinsClaimed:!0},this.saveProfile(),this.showToast("潮玩星币已翻倍发放","success"),this.pushHudState()}async handleNextLevel(){const e=this.lastFinishedCampaignLevel;if(this.lastFinishedCampaignLevel=null,this.levelMode==="campaign"&&e!==null&&await this.sdk.showInterstitialAd(e),this.levelMode==="daily"){this.startCampaignLevel(this.currentLevelNumber);return}const t=this.currentLevelNumber<Ms?this.currentLevelNumber+1:1;this.startCampaignLevel(t)}async handleClaimSidebar(){if(!this.sidebarAvailable)return;if(this.profile.sidebarClaimedDate===this.todayKey){this.showToast("今日侧边栏磁铁已领取","info");return}if(!await this.sdk.navigateToSidebar()){this.showToast("暂无法打开侧边栏，请稍后再试","warn");return}this.profile.powerUpCounts.magnet+=1,this.profile.sidebarClaimedDate=this.todayKey,this.saveProfile(),this.showToast("侧边栏复访礼：强力磁铁 +1","success"),this.pushHudState()}async handleSharePoster(e){const t=pM(this.showcaseSelectedToyId),i=e==="unbox"?`我在《${Jy}》拆出了「${t.nameZh}」，你能拆到第几关？`:`我的潮玩柜已收集 ${this.profile.unlockedToys.length}/${At.length} 款，来看看「${t.nameZh}」`;let s=!1;if(this.sdk.platform==="douyin"&&e==="unbox"&&(s=await this.sdk.recorderShare(i)),s||(s=await this.sdk.share({title:i})),s)this.profile.stats.totalShares+=1,this.saveProfile(),this.showToast("已拉起分享","success");else{const r=this.showcaseScene.capturePosterDataUrl("image/png",.9);this.showToast(r.length>0?"已生成高清海报预览，可截图分享":"当前预览环境暂不支持直接分享","info")}}async handleShareDaily(){const e=`今日限定盲盒（${this.dailyDateKey}）${ba(this.dailyDateKey)}，来试试！`;await this.sdk.share({title:e,query:`daily=${this.dailyDateKey}`})?(this.profile.stats.totalShares+=1,this.saveProfile(),this.showToast("已分享今日挑战卡片","success")):this.showToast("当前预览环境已复制挑战信息","info")}startCampaignLevel(e){this.levelMode="campaign",this.currentLevelNumber=Math.max(1,Math.min(Ms,Math.floor(e)));const t=ph(this.currentLevelNumber);this.loadBlueprint(t)}startDailyLevel(e){this.levelMode="daily",this.dailyDateKey=e;const t=F_(e);this.loadBlueprint(t)}startCurrentLevel(){this.levelMode==="daily"?this.startDailyLevel(this.dailyDateKey):this.startCampaignLevel(this.currentLevelNumber)}loadBlueprint(e){this.profile.stats.totalRuns+=1,this.saveProfile(),this.hammerAiming=!1,this.toastText=void 0,this.toastTimerSec=0,this.winState=null,this.boxCompleteStreak=0,this.lastActionAtMs=Date.now(),this.lastSyncedHudSec=-1,this.lastHudGuideKey="",this.sim=new gh(e),this.screen="playing",this.gameScene.loadLevel(e,{themeId:this.getEffectiveTheme()}),this.syncSceneFromSim(),this.startDouyinRecorderIfNeeded(),this.pushHudState()}openShowcase(e){this.returnScreenFromModal="playing",this.screen="showcase",e?this.showcaseSelectedToyId=e:this.profile.unlockedToys.length>0&&!this.profile.unlockedToys.includes(this.showcaseSelectedToyId)&&(this.showcaseSelectedToyId=this.profile.unlockedToys[this.profile.unlockedToys.length-1]),this.showcaseFilter="all",this.showcasePage=0,this.showcaseScene.setSeries("all"),this.showcaseScene.setPage(0),this.showcaseScene.loadCollection(this.profile.unlockedToys,this.showcaseSelectedToyId),this.showcaseScene.setMode("shelf"),this.pushHudState()}selectTheme(e){if(this.profile.unlockedThemes.includes(e)){this.previewTheme=null,this.profile.activeTheme=e,this.saveProfile(),this.applyTheme(e),this.showToast(e==="theme_ceramic"?"已切换至极简木质陶瓷":"已切换至治愈盲盒风","success"),this.pushHudState();return}const t=ua[e];if(this.profile.starCoins>=t){this.profile.starCoins-=t,this.profile.unlockedThemes.push(e),this.profile.activeTheme=e,this.previewTheme=null,this.saveProfile(),this.applyTheme(e),this.showToast(`已消耗 ${t} 星币永久解锁并切换`,"success"),this.pushHudState();return}this.previewTheme=e,this.applyTheme(e),this.showToast(`已开启免费预览（集满 ${t} 潮玩星币永久解锁）`,"info"),this.pushHudState()}setQuality(e){this.profile.settings.quality=e,this.saveProfile(),this.gameScene.setQuality(e),this.showcaseScene.setQuality(e),this.showToast(`画质已切换为 ${e.toUpperCase()}`,"info"),this.pushHudState()}applyTheme(e){this.gameScene.setTheme(e),this.showcaseScene.setTheme(e)}getEffectiveTheme(){return this.previewTheme??this.profile.activeTheme}getActive3DScene(){return this.screen==="win_unbox"||this.screen==="showcase"?this.showcaseScene:this.gameScene}syncSceneFromSim(){const e=this.sim.getViewState();this.gameScene.syncBlocks(e.blocks,{xrayActive:e.xrayActive,hintBlockId:this.levelMode==="campaign"&&this.currentLevelNumber===1&&e.removedUnits===0?this.sim.getHintBlockId():null,hammerTargetBlockId:null})}buildHudViewModel(){const e=this.sim.getViewState(),t=this.getEffectiveTheme(),i=e.activeBoxes.map(h=>({id:h.id,color:h.color,filled:h.filled,capacity:h.capacity,hammerDeduct:h.hammerDeduct})),s=Lu.map(h=>{const d=this.profile.powerUpCounts[h]??0;return h==="undo"?{id:h,count:d,freeLeft:this.dailyFreeUndoLeft,coinCost:vs.undo,disabled:!e.canUndo}:h==="magnet"?{id:h,count:d,coinCost:vs.magnet,pulse:e.dock.length>=e.dockSlots-1&&e.status==="playing",disabled:e.status!=="playing"||e.activeBoxes.length===0}:h==="hammer"?{id:h,count:d,coinCost:vs.hammer,active:this.hammerAiming,disabled:e.status!=="playing"||e.remainingUnits===0}:{id:h,count:d,coinCost:vs.xray,active:e.xrayActive,cooldownSec:e.xrayActive?Math.ceil(e.xrayRemainingSec):0,disabled:e.status!=="playing"}}),r=this.screen==="playing"&&this.levelMode==="campaign"&&this.currentLevelNumber===1&&e.removedUnits===0,o=r?this.sim.getHintBlockId():null,a=o?this.gameScene.getBlockScreenPoint(o):null,l=zh(this.showcaseFilter),c=Math.max(1,Math.ceil(l.length/9));return{screen:this.screen,theme:t,levelNumber:this.levelMode==="daily"?this.currentLevelNumber:e.levelNumber,mode:this.levelMode,dailyDateKey:this.dailyDateKey,dailyClearRateLabel:ba(this.dailyDateKey),progressPct:e.progressPct,remainingUnits:e.remainingUnits,totalUnits:e.totalUnits,starCoins:this.profile.starCoins,combo:e.combo,activeBoxes:i,activeBoxSlots:e.activeBoxSlots,extraBoxCanUnlock:!e.extraBoxUsed&&e.activeBoxSlots<3,dock:e.dock,dockSlots:e.dockSlots,extraSlotCanUnlock:!e.extraSlotUsed&&e.dockSlots<6,trayReserve:e.trayReserve,powerUps:s,hammerAiming:this.hammerAiming,xrayRemainingSec:e.xrayRemainingSec,revivesUsed:e.revivesUsed,revivesMax:Oh,sidebarAvailable:this.sidebarAvailable,sidebarClaimedToday:this.profile.sidebarClaimedDate===this.todayKey,unlockedToyCount:this.profile.unlockedToys.length,totalToyCount:At.length,guide:r?{visible:!0,targetNorm:a?.visible?{x:a.nx,y:a.ny}:{x:.5,y:.45}}:{visible:!1},toastText:this.toastText,toastTone:this.toastTone,dockFull:this.screen==="dock_full"?{revivesLeft:Math.max(0,Oh-e.revivesUsed),canExpandSlot:!e.extraSlotUsed&&e.dockSlots<6,progressPct:e.progressPct,starCoins:this.profile.starCoins}:void 0,win:this.winState??void 0,showcase:this.screen==="showcase"?{filter:this.showcaseFilter,unlockedToyIds:this.profile.unlockedToys,selectedToyId:this.showcaseSelectedToyId,activeTheme:t,unlockedThemes:this.profile.unlockedThemes,themeCosts:ua,starCoins:this.profile.starCoins,pageIndex:this.showcasePage,pageCount:c}:void 0,daily:this.screen==="daily_intro"?{dateKey:this.dailyDateKey,clearRateLabel:ba(this.dailyDateKey),clearedToday:this.profile.dailyCompletedDates.includes(this.dailyDateKey),bestTimeSec:this.profile.dailyBestTimesSec[this.dailyDateKey],totalDailyClears:this.profile.dailyCompletedDates.length,rankPercentile:this.dailyRankPercentile,rewardToyId:At.find(h=>h.unlockSource==="daily"&&!this.profile.unlockedToys.includes(h.id))?.id,rewardCoins:fM}:void 0,settings:this.screen==="settings"?{sound:this.profile.settings.sound,music:this.profile.settings.music,haptic:this.profile.settings.haptic,quality:this.profile.settings.quality,activeTheme:t,unlockedThemes:this.profile.unlockedThemes,themeCosts:ua,privacyAccepted:this.privacyAccepted}:void 0,platform:this.sdk.platform,muted:this.audio.isMuted()}}pushHudState(){this.hudBridge.update(this.buildHudViewModel())}showToast(e,t="info"){this.toastText=e,this.toastTone=t,this.toastTimerSec=dM,this.pushHudState()}startDouyinRecorderIfNeeded(){this.sdk.platform==="douyin"&&this.sdk.getRecorderState()!=="recording"&&this.sdk.recorderStart()}computePinchDistance(){const e=Array.from(this.activePointers.values());return e.length<2?null:Math.hypot(e[0].lastX-e[1].lastX,e[0].lastY-e[1].lastY)}saveProfile(){this.sdk.saveProfile(this.profile)}}const go="toybox_unjam_3d_profile_v1",Gl=2,yM=["high","medium","low"],_M=new Set(l_),Gh=new Set(a_),Hl=/^\d{4}-\d{2}-\d{2}$/,yo={undo:2,magnet:1,hammer:1,xray:1};function _i(){return{version:Gl,currentLevel:1,starCoins:0,unlockedToys:[],activeTheme:xs,unlockedThemes:[xs],dailyCompletedDates:[],dailyBestTimesSec:{},powerUpCounts:{...yo},freeUndoUsedDate:null,sidebarClaimedDate:null,settings:{sound:!0,music:!0,haptic:!0,quality:"high"},stats:{totalRuns:0,totalClears:0,totalBlocksCleared:0,totalAdsWatched:0,totalShares:0}}}function Ni(n,e){return typeof n!="number"||!Number.isFinite(n)?e:Math.max(0,Math.floor(n))}function vM(n,e){return typeof n!="number"||!Number.isFinite(n)?e:Math.max(1,Math.floor(n))}function Hh(n,e){if(!Array.isArray(n))return[];const t=new Set,i=[];for(const s of n)typeof s=="string"&&e.has(s)&&!t.has(s)&&(t.add(s),i.push(s));return i}function MM(n){if(!Array.isArray(n))return[];const e=new Set,t=[];for(const i of n)typeof i=="string"&&Hl.test(i)&&!e.has(i)&&(e.add(i),t.push(i));return t}function Vh(n){return typeof n!="string"?null:Hl.test(n)?n:null}function SM(n){const e=n&&typeof n=="object"&&!Array.isArray(n)?n:{},t={...yo};for(const i of Lu)t[i]=Ni(e[i],yo[i]);return t}function xM(n){if(!n||typeof n!="object"||Array.isArray(n))return{};const e={};for(const[t,i]of Object.entries(n))Hl.test(t)&&typeof i=="number"&&Number.isFinite(i)&&i>0&&(e[t]=Math.round(i*100)/100);return e}function Wh(n){const e=_i();if(!n||typeof n!="object"||Array.isArray(n))return e;const t=n,i=Hh(t.unlockedThemes,Gh);i.includes(xs)||i.unshift(xs);const s=typeof t.activeTheme=="string"&&Gh.has(t.activeTheme)?t.activeTheme:xs,r=i.includes(s)?s:xs,o=t.settings&&typeof t.settings=="object"&&!Array.isArray(t.settings)?t.settings:{},a=o.quality,l=typeof a=="string"&&yM.includes(a)?a:e.settings.quality,c=t.stats&&typeof t.stats=="object"&&!Array.isArray(t.stats)?t.stats:{};return{version:Gl,currentLevel:vM(t.currentLevel,e.currentLevel),starCoins:Ni(t.starCoins,e.starCoins),unlockedToys:Hh(t.unlockedToys,_M),activeTheme:r,unlockedThemes:i,dailyCompletedDates:MM(t.dailyCompletedDates),dailyBestTimesSec:xM(t.dailyBestTimesSec),powerUpCounts:SM(t.powerUpCounts),freeUndoUsedDate:Vh(t.freeUndoUsedDate),sidebarClaimedDate:Vh(t.sidebarClaimedDate),settings:{sound:typeof o.sound=="boolean"?o.sound:e.settings.sound,music:typeof o.music=="boolean"?o.music:e.settings.music,haptic:typeof o.haptic=="boolean"?o.haptic:e.settings.haptic,quality:l},stats:{totalRuns:Ni(c.totalRuns,0),totalClears:Ni(c.totalClears,0),totalBlocksCleared:Ni(c.totalBlocksCleared,0),totalAdsWatched:Ni(c.totalAdsWatched,0),totalShares:Ni(c.totalShares,0)}}}function gl(n){if(!n||typeof n!="string")return _i();try{const e=JSON.parse(n);if(!e||typeof e!="object"||Array.isArray(e))return _i();const t=e;return(typeof t.version=="number"?t.version:1)<2?Wh({...t,version:Gl,powerUpCounts:t.powerUpCounts??{...yo},freeUndoUsedDate:t.freeUndoUsedDate??null,sidebarClaimedDate:t.sidebarClaimedDate??null}):Wh(t)}catch{return _i()}}const di=globalThis;function nd(n){const e=di.tt,t=di.wx;return n==="douyin"&&e?{platform:"douyin",runtime:e}:n==="wechat"&&t?{platform:"wechat",runtime:t}:e&&typeof e.createCanvas=="function"?{platform:"douyin",runtime:e}:t&&typeof t.createCanvas=="function"?{platform:"wechat",runtime:t}:{platform:n??"web",runtime:void 0}}function rn(){}function rr(n){return{tagName:n.toUpperCase(),style:{},className:"",addEventListener:rn,removeEventListener:rn,setAttribute:rn,appendChild:rn,removeChild:rn,getBoundingClientRect:()=>({top:0,left:0,right:0,bottom:0,width:0,height:0})}}let eo=null;function bM(n){if(eo)return eo;const{platform:e,runtime:t}=nd(n),i=t?.getWindowInfo?.()??t?.getSystemInfoSync?.(),s=Math.max(1,Number(i?.windowWidth)||390),r=Math.max(1,Number(i?.windowHeight)||844),o=Math.min(Math.max(1,Number(i?.pixelRatio)||1),2),a=i?.safeArea,l=Math.max(0,Number(a?.top)||0),c=Math.max(0,r-(Number(a?.bottom)||r));let h={top:l+6,bottom:l+38,left:s-96,right:s-10,width:86,height:32};try{const f=t?.getMenuButtonBoundingClientRect?.();f&&f.width>0&&f.height>0&&(h=f)}catch{}let d;t?.createCanvas?(d=t.createCanvas(),d.width=Math.round(s*o),d.height=Math.round(r*o),d.style=d.style??{},d.addEventListener=d.addEventListener??rn,d.removeEventListener=d.removeEventListener??rn,d.setAttribute=d.setAttribute??rn,d.getBoundingClientRect=()=>({top:0,left:0,right:s,bottom:r,width:s,height:r})):d=rr("canvas"),typeof di.document>"u"&&(di.document={body:rr("body"),documentElement:rr("html"),createElement:f=>{if(f.toLowerCase()==="canvas"&&t?.createCanvas){const g=t.createCanvas();return g.style=g.style??{},g.addEventListener=g.addEventListener??rn,g.removeEventListener=g.removeEventListener??rn,g}return f.toLowerCase()==="img"&&t?.createImage?t.createImage():rr(f)},createElementNS:(f,g)=>rr(g),addEventListener:rn,removeEventListener:rn,hidden:!1}),typeof di.window>"u"&&(di.window=di);const u=di.window;return u.innerWidth=u.innerWidth??s,u.innerHeight=u.innerHeight??r,u.devicePixelRatio=u.devicePixelRatio??o,u.addEventListener=u.addEventListener??rn,u.removeEventListener=u.removeEventListener??rn,eo={platform:e,mainCanvas:d,width:s,height:r,pixelRatio:o,safeTop:l,safeBottom:c,capsuleRect:h,hasNativeRuntime:!!t},eo}function wM(n,e,t){return n<Du?!1:e===null?!0:t-e>=s_}class TM{constructor(){this.state="idle",this.lastStopAtMs=null}getState(){return this.state}canStart(e){return this.state==="recording"?!1:this.lastStopAtMs===null?!0:e-this.lastStopAtMs>=r_}markStarted(e){return this.canStart(e)?(this.state="recording",!0):!1}markStopped(e){return this.state!=="recording"?!1:(this.state="stopped",this.lastStopAtMs=e,!0)}}class id{constructor(){this.lastAdShownAtMs=null,this.audioMuteHandler=null,this.recorderGuard=new TM}async init(){}setAudioMuteHandler(e){this.audioMuteHandler=e}canShowInterstitial(e,t=Date.now()){return wM(e,this.lastAdShownAtMs,t)}async showInterstitialAd(e,t=Date.now()){return e<Du?{completed:!1,reason:"level_locked"}:this.canShowInterstitial(e,t)?this.runInterstitialImpl(t):{completed:!1,reason:"cooldown"}}async runInterstitialImpl(e){return{completed:!1,reason:"unavailable"}}async showRewardedAd(e,t=Date.now()){return this.runRewardedImpl(e,t)}async runRewardedImpl(e,t){return{completed:!1,reason:"unavailable"}}onHide(e){return()=>{}}onShow(e){return()=>{}}getRecorderState(){return this.recorderGuard.getState()}recorderStart(e=Date.now()){return!1}recorderStop(e=Date.now()){return!1}recorderRecordClip(e){}async recorderShare(e){return!1}async checkSidebarAvailable(){return!1}async navigateToSidebar(){return!1}withAdAudioMute(e){return this.audioMuteHandler?.(!0),e().finally(()=>{this.audioMuteHandler?.(!1)})}}class EM extends id{constructor(){super(...arguments),this.platform="web"}getRuntimeInfo(){const e=globalThis.window,t=Math.max(1,e?.innerWidth??390),i=Math.max(1,e?.innerHeight??844),s=Math.min(Math.max(1,e?.devicePixelRatio??1),2);return{platform:"web",mainCanvas:globalThis.document?.getElementById("gl-canvas")??{width:Math.round(t*s),height:Math.round(i*s)},width:t,height:i,pixelRatio:s,safeTop:0,safeBottom:0,capsuleRect:{top:6,bottom:38,left:t-96,right:t-10,width:86,height:32},hasNativeRuntime:!1}}loadProfile(){try{const e=globalThis.window?.localStorage;return e?gl(e.getItem(go)):_i()}catch{return _i()}}saveProfile(e){try{globalThis.window?.localStorage?.setItem(go,JSON.stringify(e))}catch{}}async runInterstitialImpl(e){return this.lastAdShownAtMs=e,{completed:!0}}async runRewardedImpl(e,t){return this.withAdAudioMute(async()=>(this.lastAdShownAtMs=t,{completed:!0}))}onHide(e){const t=globalThis.document;if(!t?.addEventListener)return()=>{};const i=()=>{t.hidden&&e()};return t.addEventListener("visibilitychange",i),()=>t.removeEventListener("visibilitychange",i)}onShow(e){const t=globalThis.document;if(!t?.addEventListener)return()=>{};const i=()=>{t.hidden||e()};return t.addEventListener("visibilitychange",i),()=>t.removeEventListener("visibilitychange",i)}async share(e){return!1}vibrate(e){}}class Xh extends id{constructor(e,t){super(),this.lastVideoPath=null,this.recorderBound=!1,this.platform=e,this.runtime=t}getRuntimeInfo(){return bM(this.platform)}loadProfile(){try{const e=this.runtime?.getStorageSync?.(go);return typeof e=="string"?gl(e):e&&typeof e=="object"?gl(JSON.stringify(e)):_i()}catch{return _i()}}saveProfile(e){try{this.runtime?.setStorageSync?.(go,JSON.stringify(e))}catch{}}async runInterstitialImpl(e){return this.runtime?.createInterstitialAd?{completed:!1,reason:"unavailable"}:{completed:!1,reason:"unavailable"}}async runRewardedImpl(e,t){return this.runtime?.createRewardedVideoAd?{completed:!1,reason:"unavailable"}:{completed:!1,reason:"unavailable"}}onHide(e){const t=this.runtime;return t?.onHide?(t.onHide(e),()=>{t.offHide?.(e)}):()=>{}}onShow(e){const t=this.runtime;return t?.onShow?(t.onShow(e),()=>{t.offShow?.(e)}):()=>{}}async share(e){if(!this.runtime?.shareAppMessage)return!1;try{return this.runtime.shareAppMessage(e),!0}catch{return!1}}vibrate(e){try{this.runtime?.vibrateShort?.({type:e})}catch{}}ensureRecorderBound(){if(this.recorderBound||this.platform!=="douyin")return;const e=this.runtime?.getGameRecorderManager?.();e&&(this.recorderBound=!0,e.onStop?.(t=>{this.lastVideoPath=t?.videoPath??null}))}recorderStart(e=Date.now()){if(this.platform!=="douyin"||!this.recorderGuard.markStarted(e))return!1;this.ensureRecorderBound();try{return this.runtime?.getGameRecorderManager?.().start?.({duration:o_}),!0}catch{return this.recorderGuard.markStopped(e),!1}}recorderStop(e=Date.now()){if(this.platform!=="douyin"||!this.recorderGuard.markStopped(e))return!1;try{return this.runtime?.getGameRecorderManager?.().stop?.(),!0}catch{return!1}}recorderRecordClip(e){if(this.platform==="douyin"&&this.recorderGuard.getState()==="recording")try{this.runtime?.getGameRecorderManager?.().recordClip?.({timeRange:[2,2]})}catch{}}async recorderShare(e){return this.platform!=="douyin"||!this.lastVideoPath?!1:this.share({title:e})}async checkSidebarAvailable(){return this.platform!=="douyin"||!this.runtime?.checkScene?!1:new Promise(e=>{this.runtime.checkScene({scene:"sidebar",success:t=>e(!!t?.isExist),fail:()=>e(!1)})})}async navigateToSidebar(){return this.platform!=="douyin"||!this.runtime?.navigateToScene?!1:new Promise(e=>{this.runtime.navigateToScene({scene:"sidebar",success:()=>e(!0),fail:()=>e(!1)})})}}function AM(n){const{platform:e,runtime:t}=nd(n);return e==="wechat"?new Xh("wechat",t):e==="douyin"?new Xh("douyin",t):new EM}const sd=document.getElementById("gl-canvas"),Vl=document.getElementById("hud-canvas");if(!sd||!Vl)throw new Error("Missing canvas elements (#gl-canvas / #hud-canvas)");const CM=AM("web"),Wl=new gM({sdk:CM,mode:"web",canvas:sd,hudCanvas:Vl});Wl.bindWebInput(Vl);window.addEventListener("beforeunload",()=>{Wl.dispose()});Wl.start();
