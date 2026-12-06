(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Oh="170",J0=0,Hu=1,Q0=2,Qf=1,ep=2,es=3,hs=0,Ln=1,bn=2,os=0,qs=1,on=2,Gu=3,Vu=4,em=5,Vs=100,tm=101,nm=102,im=103,sm=104,rm=200,am=201,om=202,lm=203,Rc=204,Pc=205,cm=206,hm=207,um=208,dm=209,fm=210,pm=211,mm=212,gm=213,vm=214,Ic=0,Lc=1,kc=2,Nr=3,Dc=4,Uc=5,Nc=6,Fc=7,tp=0,xm=1,_m=2,Rs=0,np=1,ip=2,sp=3,_l=4,ym=5,rp=6,ap=7,Wu="attached",Mm="detached",op=300,Fr=301,Or=302,Oc=303,Bc=304,yl=306,Br=1e3,Es=1001,rl=1002,On=1003,lp=1004,Sa=1005,Qn=1006,$o=1007,ss=1008,us=1009,cp=1010,hp=1011,Oa=1012,Bh=1013,Ys=1014,bi=1015,Fi=1016,zh=1017,Hh=1018,zr=1020,up=35902,dp=1021,fp=1022,hi=1023,pp=1024,mp=1025,Lr=1026,Hr=1027,Gh=1028,Vh=1029,gp=1030,Wh=1031,$h=1033,Xo=33776,qo=33777,Ko=33778,jo=33779,zc=35840,Hc=35841,Gc=35842,Vc=35843,Wc=36196,$c=37492,Xc=37496,qc=37808,Kc=37809,jc=37810,Yc=37811,Zc=37812,Jc=37813,Qc=37814,eh=37815,th=37816,nh=37817,ih=37818,sh=37819,rh=37820,ah=37821,Yo=36492,oh=36494,lh=36495,vp=36283,ch=36284,hh=36285,uh=36286,Xh=2200,bm=2201,Sm=2202,Ba=2300,za=2301,Il=2302,Tr=2400,Ar=2401,al=2402,qh=2500,wm=2501,Tm=0,xp=1,dh=2,Am=3200,Em=3201,_p=0,Cm=1,As="",Qt="srgb",Bn="srgb-linear",Ml="linear",Pt="srgb",tr=7680,$u=519,Rm=512,Pm=513,Im=514,yp=515,Lm=516,km=517,Dm=518,Um=519,fh=35044,Nm=35048,Xu="300 es",rs=2e3,ol=2001;class Js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qu=1234567;const Ia=Math.PI/180,Gr=180/Math.PI;function Ti(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function pn(i,e,t){return Math.max(e,Math.min(t,i))}function Kh(i,e){return(i%e+e)%e}function Fm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Om(i,e,t){return i!==e?(t-i)/(e-i):0}function La(i,e,t){return(1-t)*i+t*e}function Bm(i,e,t,n){return La(i,e,1-Math.exp(-t*n))}function zm(i,e=1){return e-Math.abs(Kh(i,e*2)-e)}function Hm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Gm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Vm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Wm(i,e){return i+Math.random()*(e-i)}function $m(i){return i*(.5-Math.random())}function Xm(i){i!==void 0&&(qu=i);let e=qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qm(i){return i*Ia}function Km(i){return i*Gr}function jm(i){return(i&i-1)===0&&i!==0}function Ym(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jm(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function It(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Zt={DEG2RAD:Ia,RAD2DEG:Gr,generateUUID:Ti,clamp:pn,euclideanModulo:Kh,mapLinear:Fm,inverseLerp:Om,lerp:La,damp:Bm,pingpong:zm,smoothstep:Hm,smootherstep:Gm,randInt:Vm,randFloat:Wm,randFloatSpread:$m,seededRandom:Xm,degToRad:qm,radToDeg:Km,isPowerOfTwo:jm,ceilPowerOfTwo:Ym,floorPowerOfTwo:Zm,setQuaternionFromProperEuler:Jm,normalize:It,denormalize:Mi};class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class it{constructor(e,t,n,s,r,a,o,l,c){it.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],y=s[4],_=s[7],P=s[2],E=s[5],R=s[8];return r[0]=a*v+o*x+l*P,r[3]=a*m+o*y+l*E,r[6]=a*p+o*_+l*R,r[1]=c*v+h*x+u*P,r[4]=c*m+h*y+u*E,r[7]=c*p+h*_+u*R,r[2]=d*v+f*x+g*P,r[5]=d*m+f*y+g*E,r[8]=d*p+f*_+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ll.makeScale(e,t)),this}rotate(e){return this.premultiply(Ll.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ll=new it;function Mp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qm(){const i=Ha("canvas");return i.style.display="block",i}const Ku={};function wa(i){i in Ku||(Ku[i]=!0,console.warn(i))}function eg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function tg(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ng(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const pt={enabled:!0,workingColorSpace:Bn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Pt&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Pt&&(i.r=kr(i.r),i.g=kr(i.g),i.b=kr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===As?Ml:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ju=[.64,.33,.3,.6,.15,.06],Yu=[.2126,.7152,.0722],Zu=[.3127,.329],Ju=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt.define({[Bn]:{primaries:ju,whitePoint:Zu,transfer:Ml,toXYZ:Ju,fromXYZ:Qu,luminanceCoefficients:Yu,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:ju,whitePoint:Zu,transfer:Pt,toXYZ:Ju,fromXYZ:Qu,luminanceCoefficients:Yu,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}});let nr;class ig{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{nr===void 0&&(nr=Ha("canvas")),nr.width=e.width,nr.height=e.height;const n=nr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ha("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ls(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ls(t[n]/255)*255):t[n]=ls(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sg=0;class bp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kl(s[a].image)):r.push(kl(s[a]))}else r=kl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ig.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rg=0;class mn extends Js{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,n=Es,s=Es,r=Qn,a=ss,o=hi,l=us,c=mn.DEFAULT_ANISOTROPY,h=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Ti(),this.name="",this.source=new bp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==op)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Br:e.x=e.x-Math.floor(e.x);break;case Es:e.x=e.x<0?0:1;break;case rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Br:e.y=e.y-Math.floor(e.y);break;case Es:e.y=e.y<0?0:1;break;case rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=op;mn.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,n=0,s=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,P=(p+1)/2,E=(h+d)/4,R=(u+v)/4,L=(g+m)/4;return y>_&&y>P?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=R/n):_>P?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=L/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=R/r,s=L/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ag extends Js{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new bp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends ag{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Sp extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class og extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const P=Math.sqrt(y),E=Math.atan2(P,p*x);m=Math.sin(m*E)/P,o=Math.sin(o*E)/P}const _=o*x;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(e=0,t=0,n=0){A.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ed.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dl=new A,ed=new wn;class zi{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),so.subVectors(this.max,ca),ir.subVectors(e.a,ca),sr.subVectors(e.b,ca),rr.subVectors(e.c,ca),vs.subVectors(sr,ir),xs.subVectors(rr,sr),Ds.subVectors(ir,rr);let t=[0,-vs.z,vs.y,0,-xs.z,xs.y,0,-Ds.z,Ds.y,vs.z,0,-vs.x,xs.z,0,-xs.x,Ds.z,0,-Ds.x,-vs.y,vs.x,0,-xs.y,xs.x,0,-Ds.y,Ds.x,0];return!Ul(t,ir,sr,rr,so)||(t=[1,0,0,0,1,0,0,0,1],!Ul(t,ir,sr,rr,so))?!1:(ro.crossVectors(vs,xs),t=[ro.x,ro.y,ro.z],Ul(t,ir,sr,rr,so))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const qi=[new A,new A,new A,new A,new A,new A,new A,new A],mi=new A,io=new zi,ir=new A,sr=new A,rr=new A,vs=new A,xs=new A,Ds=new A,ca=new A,so=new A,ro=new A,Us=new A;function Ul(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Us.fromArray(i,r);const o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=e.dot(Us),c=t.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const lg=new zi,ha=new A,Nl=new A;class Hi{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):lg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ha.subVectors(e,this.center);const t=ha.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ha,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ha.copy(e.center).add(Nl)),this.expandByPoint(ha.copy(e.center).sub(Nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ki=new A,Fl=new A,ao=new A,_s=new A,Ol=new A,oo=new A,Bl=new A;class Ya{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fl.copy(e).add(t).multiplyScalar(.5),ao.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(Fl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ao),o=_s.dot(this.direction),l=-_s.dot(ao),c=_s.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fl).addScaledVector(ao,d),f}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);const n=Ki.dot(this.direction),s=Ki.dot(Ki)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,n,s,r){Ol.subVectors(t,e),oo.subVectors(n,e),Bl.crossVectors(Ol,oo);let a=this.direction.dot(Bl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_s.subVectors(this.origin,e);const l=o*this.direction.dot(oo.crossVectors(_s,oo));if(l<0)return null;const c=o*this.direction.dot(Ol.cross(_s));if(c<0||l+c>a)return null;const h=-o*_s.dot(Bl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,g,v,m){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cg,e,hg)}lookAt(e,t,n){const s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ys.crossVectors(n,Gn),ys.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ys.crossVectors(n,Gn)),ys.normalize(),lo.crossVectors(Gn,ys),s[0]=ys.x,s[4]=lo.x,s[8]=Gn.x,s[1]=ys.y,s[5]=lo.y,s[9]=Gn.y,s[2]=ys.z,s[6]=lo.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],y=n[7],_=n[11],P=n[15],E=s[0],R=s[4],L=s[8],S=s[12],b=s[1],k=s[5],B=s[9],z=s[13],X=s[2],Z=s[6],$=s[10],te=s[14],V=s[3],ue=s[7],Se=s[11],Ie=s[15];return r[0]=a*E+o*b+l*X+c*V,r[4]=a*R+o*k+l*Z+c*ue,r[8]=a*L+o*B+l*$+c*Se,r[12]=a*S+o*z+l*te+c*Ie,r[1]=h*E+u*b+d*X+f*V,r[5]=h*R+u*k+d*Z+f*ue,r[9]=h*L+u*B+d*$+f*Se,r[13]=h*S+u*z+d*te+f*Ie,r[2]=g*E+v*b+m*X+p*V,r[6]=g*R+v*k+m*Z+p*ue,r[10]=g*L+v*B+m*$+p*Se,r[14]=g*S+v*z+m*te+p*Ie,r[3]=x*E+y*b+_*X+P*V,r[7]=x*R+y*k+_*Z+P*ue,r[11]=x*L+y*B+_*$+P*Se,r[15]=x*S+y*z+_*te+P*Ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+v*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,y=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,_=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,P=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,E=t*x+n*y+s*_+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return e[0]=x*R,e[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*R,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*R,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*R,e[4]=y*R,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*R,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*R,e[8]=_*R,e[9]=(g*u*r-h*v*r-g*n*f+t*v*f+h*n*p-t*u*p)*R,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*p+t*o*p)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*R,e[12]=P*R,e[13]=(h*v*s-g*u*s+g*n*d-t*v*d-h*n*m+t*u*m)*R,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,x=l*c,y=l*h,_=l*u,P=n.x,E=n.y,R=n.z;return s[0]=(1-(v+p))*P,s[1]=(f+_)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(f-_)*E,s[5]=(1-(d+p))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(g+y)*R,s[9]=(m-x)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ar.set(s[0],s[1],s[2]).length();const a=ar.set(s[4],s[5],s[6]).length(),o=ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gi.copy(this);const c=1/r,h=1/a,u=1/o;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,t.setFromRotationMatrix(gi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=rs){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s);let f,g;if(o===rs)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ol)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=rs){const l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,f=(n+s)*h;let g,v;if(o===rs)g=(a+r)*u,v=-2*u;else if(o===ol)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ar=new A,gi=new We,cg=new A(0,0,0),hg=new A(1,1,1),ys=new A,lo=new A,Gn=new A,td=new We,nd=new wn;class ei{constructor(e=0,t=0,n=0,s=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nd.setFromEuler(this),this.setFromQuaternion(nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class jh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ug=0;const id=new A,or=new wn,ji=new We,co=new A,ua=new A,dg=new A,fg=new wn,sd=new A(1,0,0),rd=new A(0,1,0),ad=new A(0,0,1),od={type:"added"},pg={type:"removed"},lr={type:"childadded",child:null},zl={type:"childremoved",child:null};class zt extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new A,t=new ei,n=new wn,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new it}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(sd,e)}rotateY(e){return this.rotateOnAxis(rd,e)}rotateZ(e){return this.rotateOnAxis(ad,e)}translateOnAxis(e,t){return id.copy(e).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sd,e)}translateY(e){return this.translateOnAxis(rd,e)}translateZ(e){return this.translateOnAxis(ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?co.copy(e):co.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(ua,co,this.up):ji.lookAt(co,ua,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),or.setFromRotationMatrix(ji),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(od),lr.child=e,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pg),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(od),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,dg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}zt.DEFAULT_UP=new A(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vi=new A,Yi=new A,Hl=new A,Zi=new A,cr=new A,hr=new A,ld=new A,Gl=new A,Vl=new A,Wl=new A,$l=new bt,Xl=new bt,ql=new bt;class li{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vi.subVectors(e,t),s.cross(vi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vi.subVectors(s,t),Yi.subVectors(n,t),Hl.subVectors(e,t);const a=vi.dot(vi),o=vi.dot(Yi),l=vi.dot(Hl),c=Yi.dot(Yi),h=Yi.dot(Hl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return $l.setScalar(0),Xl.setScalar(0),ql.setScalar(0),$l.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,n),ql.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($l,r.x),a.addScaledVector(Xl,r.y),a.addScaledVector(ql,r.z),a}static isFrontFacing(e,t,n,s){return vi.subVectors(n,t),Yi.subVectors(e,t),vi.cross(Yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),vi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return li.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;cr.subVectors(s,n),hr.subVectors(r,n),Gl.subVectors(e,n);const l=cr.dot(Gl),c=hr.dot(Gl);if(l<=0&&c<=0)return t.copy(n);Vl.subVectors(e,s);const h=cr.dot(Vl),u=hr.dot(Vl);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(cr,a);Wl.subVectors(e,r);const f=cr.dot(Wl),g=hr.dot(Wl);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(hr,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return ld.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(ld,o);const p=1/(m+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(cr,a).addScaledVector(hr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class de{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=Kh(e,1),t=pn(t,0,1),n=pn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Kl(a,r,e+1/3),this.g=Kl(a,r,e),this.b=Kl(a,r,e-1/3)}return pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){const n=wp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return pt.fromWorkingColorSpace(En.copy(this),e),Math.round(pn(En.r*255,0,255))*65536+Math.round(pn(En.g*255,0,255))*256+Math.round(pn(En.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(En.copy(this),t);const n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Qt){pt.fromWorkingColorSpace(En.copy(this),e);const t=En.r,n=En.g,s=En.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(ho);const n=La(Ms.h,ho.h,t),s=La(Ms.s,ho.s,t),r=La(Ms.l,ho.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new de;de.NAMES=wp;let mg=0;class Ai extends Js{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Ti(),this.name="",this.blending=qs,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Pc,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(n.blending=this.blending),this.side!==hs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rc&&(n.blendSrc=this.blendSrc),this.blendDst!==Pc&&(n.blendDst=this.blendDst),this.blendEquation!==Vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$u&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Wt extends Ai{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=tp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new A,uo=new le;class Lt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fh&&(e.usage=this.usage),e}}class Tp extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ap extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class vt extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let gg=0;const ii=new We,jl=new zt,ur=new A,Vn=new zi,da=new zi,yn=new A;class Nt extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mp(e)?Ap:Tp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return jl.lookAt(e),jl.updateMatrix(),this.applyMatrix4(jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){const n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];da.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(Vn.min,da.min),Vn.expandByPoint(yn),yn.addVectors(Vn.max,da.max),Vn.expandByPoint(yn)):(Vn.expandByPoint(da.min),Vn.expandByPoint(da.max))}Vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yn.fromBufferAttribute(o,c),l&&(ur.fromBufferAttribute(e,c),yn.add(ur)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new A,l[L]=new A;const c=new A,h=new A,u=new A,d=new le,f=new le,g=new le,v=new A,m=new A;function p(L,S,b){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const k=1/(f.x*g.y-g.x*f.y);isFinite(k)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(k),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(k),o[L].add(v),o[S].add(v),o[b].add(v),l[L].add(m),l[S].add(m),l[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,S=x.length;L<S;++L){const b=x[L],k=b.start,B=b.count;for(let z=k,X=k+B;z<X;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const y=new A,_=new A,P=new A,E=new A;function R(L){P.fromBufferAttribute(s,L),E.copy(P);const S=o[L];y.copy(S),y.sub(P.multiplyScalar(P.dot(S))).normalize(),_.crossVectors(E,S);const k=_.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,k)}for(let L=0,S=x.length;L<S;++L){const b=x[L],k=b.start,B=b.count;for(let z=k,X=k+B;z<X;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Lt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cd=new We,Ns=new Ya,fo=new Hi,hd=new A,po=new A,mo=new A,go=new A,Yl=new A,vo=new A,ud=new A,xo=new A;class we extends zt{constructor(e=new Nt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Yl.fromBufferAttribute(u,e),a?vo.addScaledVector(Yl,h):vo.addScaledVector(Yl.sub(t),h))}t.add(vo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(fo.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(fo,hd)===null||Ns.origin.distanceToSquared(hd)>(e.far-e.near)**2))&&(cd.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(cd),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,P=y;_<P;_+=3){const E=o.getX(_),R=o.getX(_+1),L=o.getX(_+2);s=_o(this,p,e,n,c,h,u,E,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=_o(this,a,e,n,c,h,u,x,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,P=y;_<P;_+=3){const E=_,R=_+1,L=_+2;s=_o(this,p,e,n,c,h,u,E,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=m,y=m+1,_=m+2;s=_o(this,a,e,n,c,h,u,x,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function vg(i,e,t,n,s,r,a,o){let l;if(e.side===Ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===hs,o),l===null)return null;xo.copy(o),xo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(xo);return c<t.near||c>t.far?null:{distance:c,point:xo.clone(),object:i}}function _o(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,po),i.getVertexPosition(l,mo),i.getVertexPosition(c,go);const h=vg(i,e,t,n,po,mo,go,ud);if(h){const u=new A;li.getBarycoord(ud,po,mo,go,u),s&&(h.uv=li.getInterpolatedAttribute(s,o,l,c,u,new le)),r&&(h.uv1=li.getInterpolatedAttribute(r,o,l,c,u,new le)),a&&(h.normal=li.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new A,materialIndex:0};li.getNormal(po,mo,go,d.normal),h.face=d,h.barycoord=u}return h}class nt extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2));function g(v,m,p,x,y,_,P,E,R,L,S){const b=_/R,k=P/L,B=_/2,z=P/2,X=E/2,Z=R+1,$=L+1;let te=0,V=0;const ue=new A;for(let Se=0;Se<$;Se++){const Ie=Se*k-z;for(let Qe=0;Qe<Z;Qe++){const Mt=Qe*b-B;ue[v]=Mt*x,ue[m]=Ie*y,ue[p]=X,c.push(ue.x,ue.y,ue.z),ue[v]=0,ue[m]=0,ue[p]=E>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push(Qe/R),u.push(1-Se/L),te+=1}}for(let Se=0;Se<L;Se++)for(let Ie=0;Ie<R;Ie++){const Qe=d+Ie+Z*Se,Mt=d+Ie+Z*(Se+1),q=d+(Ie+1)+Z*(Se+1),oe=d+(Ie+1)+Z*Se;l.push(Qe,Mt,oe),l.push(Mt,q,oe),V+=6}o.addGroup(f,V,S),f+=V,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Un(i){const e={};for(let t=0;t<i.length;t++){const n=Vr(i[t]);for(const s in n)e[s]=n[s]}return e}function xg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ep(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const Wr={clone:Vr,merge:Un};var _g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ct extends Ai{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_g,this.fragmentShader=yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vr(e.uniforms),this.uniformsGroups=xg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Cp extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=rs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bs=new A,dd=new le,fd=new le;class Rn extends Cp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,dd,fd),t.subVectors(fd,dd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const dr=-90,fr=1;class Mg extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Rn(dr,fr,e,t);s.layers=this.layers,this.add(s);const r=new Rn(dr,fr,e,t);r.layers=this.layers,this.add(r);const a=new Rn(dr,fr,e,t);a.layers=this.layers,this.add(a);const o=new Rn(dr,fr,e,t);o.layers=this.layers,this.add(o);const l=new Rn(dr,fr,e,t);l.layers=this.layers,this.add(l);const c=new Rn(dr,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===rs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ol)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rp extends mn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Fr,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bg extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Rp(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nt(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:Vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:os});r.uniforms.tEquirect.value=t;const a=new we(s,r),o=t.minFilter;return t.minFilter===ss&&(t.minFilter=Qn),new Mg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Zl=new A,Sg=new A,wg=new it;class Ts{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Zl.subVectors(n,t).cross(Sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Zl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||wg.getNormalMatrix(e),s=this.coplanarPoint(Zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fs=new Hi,yo=new A;class Yh{constructor(e=new Ts,t=new Ts,n=new Ts,s=new Ts,r=new Ts,a=new Ts){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rs){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],x=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+a,d+h,m+g,_+x).normalize(),n[3].setComponents(l-a,d-h,m-g,_-x).normalize(),n[4].setComponents(l-o,d-u,m-v,_-y).normalize(),t===rs)n[5].setComponents(l+o,d+u,m+v,_+y).normalize();else if(t===ol)n[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){return Fs.center.set(0,0,0),Fs.radius=.7071067811865476,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(yo.x=s.normal.x>0?e.max.x:e.min.x,yo.y=s.normal.y>0?e.max.y:e.min.y,yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Pp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Tg(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class vn extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const x=p*d-a;for(let y=0;y<c;y++){const _=y*u-r;g.push(_,-x,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const y=x+c*p,_=x+c*(p+1),P=x+1+c*(p+1),E=x+1+c*p;f.push(y,_,E),f.push(_,P,E)}this.setIndex(f),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dg=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bg=`#ifdef USE_IRIDESCENCE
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
#endif`,zg=`#ifdef USE_BUMPMAP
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,Yg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",iv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sv=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,av=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fv=`#ifdef USE_GRADIENTMAP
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
}`,pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vv=`uniform bool receiveShadow;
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
#endif`,xv=`#ifdef USE_ENVMAP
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
#endif`,_v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sv=`PhysicalMaterial material;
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
#endif`,wv=`struct PhysicalMaterial {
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
}`,Tv=`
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
#endif`,Av=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uv=`#if defined( USE_POINTS_UV )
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
#endif`,Nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`#ifdef USE_MORPHTARGETS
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
#endif`,Gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kv=`#ifdef USE_NORMALMAP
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
#endif`,jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hx=`float getShadowMask() {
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
}`,ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,px=`#ifdef USE_SKINNING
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
#endif`,mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ax=`uniform sampler2D t2D;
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`#include <common>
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
}`,Lx=`#if DEPTH_PACKING == 3200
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
}`,kx=`#define DISTANCE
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
}`,Dx=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,zx=`uniform vec3 diffuse;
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
}`,Hx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define MATCAP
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
}`,Wx=`#define MATCAP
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
}`,$x=`#define NORMAL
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
}`,Xx=`#define NORMAL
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
}`,qx=`#define PHONG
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
}`,Kx=`#define PHONG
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
}`,jx=`#define STANDARD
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
}`,Yx=`#define STANDARD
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
}`,Zx=`#define TOON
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
}`,Jx=`#define TOON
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
}`,Qx=`uniform float size;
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
}`,e_=`uniform vec3 diffuse;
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
}`,t_=`#include <common>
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
}`,n_=`uniform vec3 color;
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
}`,i_=`uniform float rotation;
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
}`,s_=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Ag,alphahash_pars_fragment:Eg,alphamap_fragment:Cg,alphamap_pars_fragment:Rg,alphatest_fragment:Pg,alphatest_pars_fragment:Ig,aomap_fragment:Lg,aomap_pars_fragment:kg,batching_pars_vertex:Dg,batching_vertex:Ug,begin_vertex:Ng,beginnormal_vertex:Fg,bsdfs:Og,iridescence_fragment:Bg,bumpmap_pars_fragment:zg,clipping_planes_fragment:Hg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Wg,color_fragment:$g,color_pars_fragment:Xg,color_pars_vertex:qg,color_vertex:Kg,common:jg,cube_uv_reflection_fragment:Yg,defaultnormal_vertex:Zg,displacementmap_pars_vertex:Jg,displacementmap_vertex:Qg,emissivemap_fragment:ev,emissivemap_pars_fragment:tv,colorspace_fragment:nv,colorspace_pars_fragment:iv,envmap_fragment:sv,envmap_common_pars_fragment:rv,envmap_pars_fragment:av,envmap_pars_vertex:ov,envmap_physical_pars_fragment:xv,envmap_vertex:lv,fog_vertex:cv,fog_pars_vertex:hv,fog_fragment:uv,fog_pars_fragment:dv,gradientmap_pars_fragment:fv,lightmap_pars_fragment:pv,lights_lambert_fragment:mv,lights_lambert_pars_fragment:gv,lights_pars_begin:vv,lights_toon_fragment:_v,lights_toon_pars_fragment:yv,lights_phong_fragment:Mv,lights_phong_pars_fragment:bv,lights_physical_fragment:Sv,lights_physical_pars_fragment:wv,lights_fragment_begin:Tv,lights_fragment_maps:Av,lights_fragment_end:Ev,logdepthbuf_fragment:Cv,logdepthbuf_pars_fragment:Rv,logdepthbuf_pars_vertex:Pv,logdepthbuf_vertex:Iv,map_fragment:Lv,map_pars_fragment:kv,map_particle_fragment:Dv,map_particle_pars_fragment:Uv,metalnessmap_fragment:Nv,metalnessmap_pars_fragment:Fv,morphinstance_vertex:Ov,morphcolor_vertex:Bv,morphnormal_vertex:zv,morphtarget_pars_vertex:Hv,morphtarget_vertex:Gv,normal_fragment_begin:Vv,normal_fragment_maps:Wv,normal_pars_fragment:$v,normal_pars_vertex:Xv,normal_vertex:qv,normalmap_pars_fragment:Kv,clearcoat_normal_fragment_begin:jv,clearcoat_normal_fragment_maps:Yv,clearcoat_pars_fragment:Zv,iridescence_pars_fragment:Jv,opaque_fragment:Qv,packing:ex,premultiplied_alpha_fragment:tx,project_vertex:nx,dithering_fragment:ix,dithering_pars_fragment:sx,roughnessmap_fragment:rx,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:ox,shadowmap_pars_vertex:lx,shadowmap_vertex:cx,shadowmask_pars_fragment:hx,skinbase_vertex:ux,skinning_pars_vertex:dx,skinning_vertex:fx,skinnormal_vertex:px,specularmap_fragment:mx,specularmap_pars_fragment:gx,tonemapping_fragment:vx,tonemapping_pars_fragment:xx,transmission_fragment:_x,transmission_pars_fragment:yx,uv_pars_fragment:Mx,uv_pars_vertex:bx,uv_vertex:Sx,worldpos_vertex:wx,background_vert:Tx,background_frag:Ax,backgroundCube_vert:Ex,backgroundCube_frag:Cx,cube_vert:Rx,cube_frag:Px,depth_vert:Ix,depth_frag:Lx,distanceRGBA_vert:kx,distanceRGBA_frag:Dx,equirect_vert:Ux,equirect_frag:Nx,linedashed_vert:Fx,linedashed_frag:Ox,meshbasic_vert:Bx,meshbasic_frag:zx,meshlambert_vert:Hx,meshlambert_frag:Gx,meshmatcap_vert:Vx,meshmatcap_frag:Wx,meshnormal_vert:$x,meshnormal_frag:Xx,meshphong_vert:qx,meshphong_frag:Kx,meshphysical_vert:jx,meshphysical_frag:Yx,meshtoon_vert:Zx,meshtoon_frag:Jx,points_vert:Qx,points_frag:e_,shadow_vert:t_,shadow_frag:n_,sprite_vert:i_,sprite_frag:s_},pe={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Pi={basic:{uniforms:Un([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Un([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new de(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Un([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Un([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Un([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new de(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Un([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Un([pe.points,pe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Un([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Un([pe.common,pe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Un([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Un([pe.sprite,pe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:Un([pe.common,pe.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:Un([pe.lights,pe.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Pi.physical={uniforms:Un([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const Mo={r:0,b:0,g:0},Os=new ei,r_=new We;function a_(i,e,t,n,s,r,a){const o=new de(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function v(x){let y=!1;const _=g(x);_===null?p(o,l):_&&_.isColor&&(p(_,1),y=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,y){const _=g(y);_&&(_.isCubeTexture||_.mapping===yl)?(h===void 0&&(h=new we(new nt(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:Vr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Os.copy(y.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(Os)),h.material.toneMapped=pt.getTransfer(_.colorSpace)!==Pt,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new we(new vn(2,2),new Ct({name:"BackgroundMaterial",uniforms:Vr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=pt.getTransfer(_.colorSpace)!==Pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(Mo,Ep(i)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:m}}function o_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(b,k,B,z,X){let Z=!1;const $=u(z,B,k);r!==$&&(r=$,c(r.object)),Z=f(b,z,B,X),Z&&g(b,z,B,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,_(b,k,B,z),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,k,B){const z=B.wireframe===!0;let X=n[b.id];X===void 0&&(X={},n[b.id]=X);let Z=X[k.id];Z===void 0&&(Z={},X[k.id]=Z);let $=Z[z];return $===void 0&&($=d(l()),Z[z]=$),$}function d(b){const k=[],B=[],z=[];for(let X=0;X<t;X++)k[X]=0,B[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:z,object:b,attributes:{},index:null}}function f(b,k,B,z){const X=r.attributes,Z=k.attributes;let $=0;const te=B.getAttributes();for(const V in te)if(te[V].location>=0){const Se=X[V];let Ie=Z[V];if(Ie===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(Ie=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(Ie=b.instanceColor)),Se===void 0||Se.attribute!==Ie||Ie&&Se.data!==Ie.data)return!0;$++}return r.attributesNum!==$||r.index!==z}function g(b,k,B,z){const X={},Z=k.attributes;let $=0;const te=B.getAttributes();for(const V in te)if(te[V].location>=0){let Se=Z[V];Se===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(Se=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(Se=b.instanceColor));const Ie={};Ie.attribute=Se,Se&&Se.data&&(Ie.data=Se.data),X[V]=Ie,$++}r.attributes=X,r.attributesNum=$,r.index=z}function v(){const b=r.newAttributes;for(let k=0,B=b.length;k<B;k++)b[k]=0}function m(b){p(b,0)}function p(b,k){const B=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;B[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),X[b]!==k&&(i.vertexAttribDivisor(b,k),X[b]=k)}function x(){const b=r.newAttributes,k=r.enabledAttributes;for(let B=0,z=k.length;B<z;B++)k[B]!==b[B]&&(i.disableVertexAttribArray(B),k[B]=0)}function y(b,k,B,z,X,Z,$){$===!0?i.vertexAttribIPointer(b,k,B,X,Z):i.vertexAttribPointer(b,k,B,z,X,Z)}function _(b,k,B,z){v();const X=z.attributes,Z=B.getAttributes(),$=k.defaultAttributeValues;for(const te in Z){const V=Z[te];if(V.location>=0){let ue=X[te];if(ue===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor)),ue!==void 0){const Se=ue.normalized,Ie=ue.itemSize,Qe=e.get(ue);if(Qe===void 0)continue;const Mt=Qe.buffer,q=Qe.type,oe=Qe.bytesPerElement,Le=q===i.INT||q===i.UNSIGNED_INT||ue.gpuType===Bh;if(ue.isInterleavedBufferAttribute){const ve=ue.data,$e=ve.stride,j=ue.offset;if(ve.isInstancedInterleavedBuffer){for(let ae=0;ae<V.locationSize;ae++)p(V.location+ae,ve.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ae=0;ae<V.locationSize;ae++)m(V.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let ae=0;ae<V.locationSize;ae++)y(V.location+ae,Ie/V.locationSize,q,Se,$e*oe,(j+Ie/V.locationSize*ae)*oe,Le)}else{if(ue.isInstancedBufferAttribute){for(let ve=0;ve<V.locationSize;ve++)p(V.location+ve,ue.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ve=0;ve<V.locationSize;ve++)m(V.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let ve=0;ve<V.locationSize;ve++)y(V.location+ve,Ie/V.locationSize,q,Se,Ie*oe,Ie/V.locationSize*ve*oe,Le)}}else if($!==void 0){const Se=$[te];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(V.location,Se);break;case 3:i.vertexAttrib3fv(V.location,Se);break;case 4:i.vertexAttrib4fv(V.location,Se);break;default:i.vertexAttrib1fv(V.location,Se)}}}}x()}function P(){L();for(const b in n){const k=n[b];for(const B in k){const z=k[B];for(const X in z)h(z[X].object),delete z[X];delete k[B]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;const k=n[b.id];for(const B in k){const z=k[B];for(const X in z)h(z[X].object),delete z[X];delete k[B]}delete n[b.id]}function R(b){for(const k in n){const B=n[k];if(B[b.id]===void 0)continue;const z=B[b.id];for(const X in z)h(z[X].object),delete z[X];delete B[b.id]}}function L(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function l_(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function c_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==hi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const L=R===Fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==us&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==bi&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:P,maxSamples:E}}function h_(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Ts,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,y=x*4;let _=p.clippingState||null;l.value=_,_=h(g,d,y,f);for(let P=0;P!==y;++P)_[P]=t[P];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==v;++y,_+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function u_(i){let e=new WeakMap;function t(a,o){return o===Oc?a.mapping=Fr:o===Bc&&(a.mapping=Or),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Oc||o===Bc)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new bg(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class bl extends Cp{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Er=4,pd=[.125,.215,.35,.446,.526,.582],Ws=20,Jl=new bl,md=new de;let Ql=null,ec=0,tc=0,nc=!1;const Hs=(1+Math.sqrt(5))/2,pr=1/Hs,gd=[new A(-Hs,pr,0),new A(Hs,pr,0),new A(-pr,0,Hs),new A(pr,0,Hs),new A(0,Hs,-pr),new A(0,Hs,pr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class ph{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ql=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ql,ec,tc),this._renderer.xr.enabled=nc,e.scissorTest=!1,bo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fr||e.mapping===Or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ql=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:Fi,format:hi,colorSpace:Bn,depthBuffer:!1},s=vd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d_(r)),this._blurMaterial=f_(r,e,t)}return s}_compileMaterial(e){const t=new we(this._lodPlanes[0],e);this._renderer.compile(t,Jl)}_sceneToCubeUV(e,t,n,s){const o=new Rn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(md),h.toneMapping=Rs,h.autoClear=!1;const f=new Wt({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),g=new we(new nt,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(md),v=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const y=this._cubeSize;bo(s,x*y,p>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Fr||e.mapping===Or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new we(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;bo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Jl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=gd[(s-r-1)%gd.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new we(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ws-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ws;m>Ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ws}`);const p=[];let x=0;for(let R=0;R<Ws;++R){const L=R/v,S=Math.exp(-L*L/2);p.push(S),R===0?x+=S:R<m&&(x+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const _=this._sizeLods[s],P=3*_*(s>y-Er?s-y+Er:0),E=4*(this._cubeSize-_);bo(t,P,E,3*_,2*_),l.setRenderTarget(t),l.render(u,Jl)}}function d_(i){const e=[],t=[],n=[];let s=i;const r=i-Er+1+pd.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Er?l=pd[a-i+Er-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let E=0;E<f;E++){const R=E%3*2/3-1,L=E>2?0:-1,S=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];x.set(S,v*g*E),y.set(d,m*g*E);const b=[E,E,E,E,E,E];_.set(b,p*g*E)}const P=new Nt;P.setAttribute("position",new Lt(x,v)),P.setAttribute("uv",new Lt(y,m)),P.setAttribute("faceIndex",new Lt(_,p)),e.push(P),s>Er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vd(i,e,t){const n=new di(i,e,t);return n.texture.mapping=yl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function f_(i,e,t){const n=new Float32Array(Ws),s=new A(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zh(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function xd(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zh(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function _d(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function Zh(){return`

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
	`}function p_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Oc||l===Bc,h=l===Fr||l===Or;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ph(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new ph(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function m_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&wa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function g_(i,e,t,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)e.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let y=0,_=x.length;y<_;y+=3){const P=x[y+0],E=x[y+1],R=x[y+2];d.push(P,E,E,R,R,P)}}else if(g!==void 0){const x=g.array;v=g.version;for(let y=0,_=x.length/3-1;y<_;y+=3){const P=y+0,E=y+1,R=y+2;d.push(P,E,E,R,R,P)}}else return;const m=new(Mp(d)?Ap:Tp)(d,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function v_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function x_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function __(i,e,t){const n=new WeakMap,s=new bt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let b=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let P=o.attributes.position.count*_,E=1;P>e.maxTextureSize&&(E=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const R=new Float32Array(P*E*4*u),L=new Sp(R,P,E,u);L.type=bi,L.needsUpdate=!0;const S=_*4;for(let k=0;k<u;k++){const B=p[k],z=x[k],X=y[k],Z=P*E*4*k;for(let $=0;$<B.count;$++){const te=$*S;g===!0&&(s.fromBufferAttribute(B,$),R[Z+te+0]=s.x,R[Z+te+1]=s.y,R[Z+te+2]=s.z,R[Z+te+3]=0),v===!0&&(s.fromBufferAttribute(z,$),R[Z+te+4]=s.x,R[Z+te+5]=s.y,R[Z+te+6]=s.z,R[Z+te+7]=0),m===!0&&(s.fromBufferAttribute(X,$),R[Z+te+8]=s.x,R[Z+te+9]=s.y,R[Z+te+10]=s.z,R[Z+te+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new le(P,E)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function y_(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class Ip extends mn{constructor(e,t,n,s,r,a,o,l,c,h=Lr){if(h!==Lr&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Lr&&(n=Ys),n===void 0&&h===Hr&&(n=zr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:On,this.minFilter=l!==void 0?l:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Lp=new mn,yd=new Ip(1,1),kp=new Sp,Dp=new og,Up=new Rp,Md=[],bd=[],Sd=new Float32Array(16),wd=new Float32Array(9),Td=new Float32Array(4);function ea(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Md[s];if(r===void 0&&(r=new Float32Array(s),Md[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sl(i,e){let t=bd[e];t===void 0&&(t=new Int32Array(e),bd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function M_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function b_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function S_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function w_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function T_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Td.set(n),i.uniformMatrix2fv(this.addr,!1,Td),_n(t,n)}}function A_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;wd.set(n),i.uniformMatrix3fv(this.addr,!1,wd),_n(t,n)}}function E_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Sd.set(n),i.uniformMatrix4fv(this.addr,!1,Sd),_n(t,n)}}function C_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function R_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function P_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function I_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function L_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function k_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function D_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function U_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function N_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yd.compareFunction=yp,r=yd):r=Lp,t.setTexture2D(e||r,s)}function F_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dp,s)}function O_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Up,s)}function B_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||kp,s)}function z_(i){switch(i){case 5126:return M_;case 35664:return b_;case 35665:return S_;case 35666:return w_;case 35674:return T_;case 35675:return A_;case 35676:return E_;case 5124:case 35670:return C_;case 35667:case 35671:return R_;case 35668:case 35672:return P_;case 35669:case 35673:return I_;case 5125:return L_;case 36294:return k_;case 36295:return D_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}function H_(i,e){i.uniform1fv(this.addr,e)}function G_(i,e){const t=ea(e,this.size,2);i.uniform2fv(this.addr,t)}function V_(i,e){const t=ea(e,this.size,3);i.uniform3fv(this.addr,t)}function W_(i,e){const t=ea(e,this.size,4);i.uniform4fv(this.addr,t)}function $_(i,e){const t=ea(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function X_(i,e){const t=ea(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function q_(i,e){const t=ea(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function K_(i,e){i.uniform1iv(this.addr,e)}function j_(i,e){i.uniform2iv(this.addr,e)}function Y_(i,e){i.uniform3iv(this.addr,e)}function Z_(i,e){i.uniform4iv(this.addr,e)}function J_(i,e){i.uniform1uiv(this.addr,e)}function Q_(i,e){i.uniform2uiv(this.addr,e)}function e1(i,e){i.uniform3uiv(this.addr,e)}function t1(i,e){i.uniform4uiv(this.addr,e)}function n1(i,e,t){const n=this.cache,s=e.length,r=Sl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Lp,r[a])}function i1(i,e,t){const n=this.cache,s=e.length,r=Sl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dp,r[a])}function s1(i,e,t){const n=this.cache,s=e.length,r=Sl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Up,r[a])}function r1(i,e,t){const n=this.cache,s=e.length,r=Sl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||kp,r[a])}function a1(i){switch(i){case 5126:return H_;case 35664:return G_;case 35665:return V_;case 35666:return W_;case 35674:return $_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return K_;case 35667:case 35671:return j_;case 35668:case 35672:return Y_;case 35669:case 35673:return Z_;case 5125:return J_;case 36294:return Q_;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return r1}}class o1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z_(t.type)}}class l1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a1(t.type)}}class c1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const ic=/(\w+)(\])?(\[|\.)?/g;function Ad(i,e){i.seq.push(e),i.map[e.id]=e}function h1(i,e,t){const n=i.name,s=n.length;for(ic.lastIndex=0;;){const r=ic.exec(n),a=ic.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ad(t,c===void 0?new o1(o,i,e):new l1(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new c1(o),Ad(t,u)),t=u}}}class Zo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);h1(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Ed(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const u1=37297;let d1=0;function f1(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Cd=new it;function p1(i){pt._getMatrix(Cd,pt.workingColorSpace,i);const e=`mat3( ${Cd.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case Ml:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+f1(i.getShaderSource(e),a)}else return s}function m1(i,e){const t=p1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function g1(i,e){let t;switch(e){case np:t="Linear";break;case ip:t="Reinhard";break;case sp:t="Cineon";break;case _l:t="ACESFilmic";break;case rp:t="AgX";break;case ap:t="Neutral";break;case ym:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const So=new A;function v1(){pt.getLuminanceCoefficients(So);const i=So.x.toFixed(4),e=So.y.toFixed(4),t=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function _1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function y1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ta(i){return i!==""}function Pd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Id(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const M1=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(i){return i.replace(M1,S1)}const b1=new Map;function S1(i,e){let t=lt[e];if(t===void 0){const n=b1.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mh(t)}const w1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(i){return i.replace(w1,T1)}function T1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function A1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ep?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===es&&(e="SHADOWMAP_TYPE_VSM"),e}function E1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fr:case Or:e="ENVMAP_TYPE_CUBE";break;case yl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function C1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Or:e="ENVMAP_MODE_REFRACTION";break}return e}function R1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tp:e="ENVMAP_BLENDING_MULTIPLY";break;case xm:e="ENVMAP_BLENDING_MIX";break;case _m:e="ENVMAP_BLENDING_ADD";break}return e}function P1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function I1(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=A1(t),c=E1(t),h=C1(t),u=R1(t),d=P1(t),f=x1(t),g=_1(r),v=s.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(m=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rs?"#define TONE_MAPPING":"",t.toneMapping!==Rs?lt.tonemapping_pars_fragment:"",t.toneMapping!==Rs?g1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,m1("linearToOutputTexel",t.outputColorSpace),v1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),a=mh(a),a=Pd(a,t),a=Id(a,t),o=mh(o),o=Pd(o,t),o=Id(o,t),a=Ld(a),o=Ld(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+m+a,_=x+p+o,P=Ed(s,s.VERTEX_SHADER,y),E=Ed(s,s.FRAGMENT_SHADER,_);s.attachShader(v,P),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(k){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(P).trim(),X=s.getShaderInfoLog(E).trim();let Z=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,E);else{const te=Rd(s,P,"vertex"),V=Rd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+B+`
`+te+`
`+V)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(z===""||X==="")&&($=!1);$&&(k.diagnostics={runnable:Z,programLog:B,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(P),s.deleteShader(E),L=new Zo(s,v),S=y1(s,v)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,u1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=E,this}let L1=0;class k1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new D1(e),t.set(e,n)),n}}class D1{constructor(e){this.id=L1++,this.code=e,this.usedTimes=0}}function U1(i,e,t,n,s,r,a){const o=new jh,l=new k1,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,k,B,z){const X=B.fog,Z=z.geometry,$=S.isMeshStandardMaterial?B.environment:null,te=(S.isMeshStandardMaterial?t:e).get(S.envMap||$),V=te&&te.mapping===yl?te.image.height:null,ue=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const Se=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ie=Se!==void 0?Se.length:0;let Qe=0;Z.morphAttributes.position!==void 0&&(Qe=1),Z.morphAttributes.normal!==void 0&&(Qe=2),Z.morphAttributes.color!==void 0&&(Qe=3);let Mt,q,oe,Le;if(ue){const Rt=Pi[ue];Mt=Rt.vertexShader,q=Rt.fragmentShader}else Mt=S.vertexShader,q=S.fragmentShader,l.update(S),oe=l.getVertexShaderID(S),Le=l.getFragmentShaderID(S);const ve=i.getRenderTarget(),$e=i.state.buffers.depth.getReversed(),j=z.isInstancedMesh===!0,ae=z.isBatchedMesh===!0,Ce=!!S.map,fe=!!S.matcap,gt=!!te,D=!!S.aoMap,sn=!!S.lightMap,rt=!!S.bumpMap,at=!!S.normalMap,Pe=!!S.displacementMap,ht=!!S.emissiveMap,He=!!S.metalnessMap,C=!!S.roughnessMap,M=S.anisotropy>0,O=S.clearcoat>0,J=S.dispersion>0,ie=S.iridescence>0,K=S.sheen>0,Be=S.transmission>0,_e=M&&!!S.anisotropyMap,Te=O&&!!S.clearcoatMap,_t=O&&!!S.clearcoatNormalMap,ce=O&&!!S.clearcoatRoughnessMap,Ae=ie&&!!S.iridescenceMap,Xe=ie&&!!S.iridescenceThicknessMap,Ke=K&&!!S.sheenColorMap,Ee=K&&!!S.sheenRoughnessMap,xt=!!S.specularMap,ot=!!S.specularColorMap,Dt=!!S.specularIntensityMap,U=Be&&!!S.transmissionMap,xe=Be&&!!S.thicknessMap,W=!!S.gradientMap,ee=!!S.alphaMap,be=S.alphaTest>0,ye=!!S.alphaHash,et=!!S.extensions;let Kt=Rs;S.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Kt=i.toneMapping);const Tn={shaderID:ue,shaderType:S.type,shaderName:S.name,vertexShader:Mt,fragmentShader:q,defines:S.defines,customVertexShaderID:oe,customFragmentShaderID:Le,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ae,batchingColor:ae&&z._colorsTexture!==null,instancing:j,instancingColor:j&&z.instanceColor!==null,instancingMorph:j&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Bn,alphaToCoverage:!!S.alphaToCoverage,map:Ce,matcap:fe,envMap:gt,envMapMode:gt&&te.mapping,envMapCubeUVHeight:V,aoMap:D,lightMap:sn,bumpMap:rt,normalMap:at,displacementMap:d&&Pe,emissiveMap:ht,normalMapObjectSpace:at&&S.normalMapType===Cm,normalMapTangentSpace:at&&S.normalMapType===_p,metalnessMap:He,roughnessMap:C,anisotropy:M,anisotropyMap:_e,clearcoat:O,clearcoatMap:Te,clearcoatNormalMap:_t,clearcoatRoughnessMap:ce,dispersion:J,iridescence:ie,iridescenceMap:Ae,iridescenceThicknessMap:Xe,sheen:K,sheenColorMap:Ke,sheenRoughnessMap:Ee,specularMap:xt,specularColorMap:ot,specularIntensityMap:Dt,transmission:Be,transmissionMap:U,thicknessMap:xe,gradientMap:W,opaque:S.transparent===!1&&S.blending===qs&&S.alphaToCoverage===!1,alphaMap:ee,alphaTest:be,alphaHash:ye,combine:S.combine,mapUv:Ce&&v(S.map.channel),aoMapUv:D&&v(S.aoMap.channel),lightMapUv:sn&&v(S.lightMap.channel),bumpMapUv:rt&&v(S.bumpMap.channel),normalMapUv:at&&v(S.normalMap.channel),displacementMapUv:Pe&&v(S.displacementMap.channel),emissiveMapUv:ht&&v(S.emissiveMap.channel),metalnessMapUv:He&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:_e&&v(S.anisotropyMap.channel),clearcoatMapUv:Te&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:_t&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&v(S.sheenRoughnessMap.channel),specularMapUv:xt&&v(S.specularMap.channel),specularColorMapUv:ot&&v(S.specularColorMap.channel),specularIntensityMapUv:Dt&&v(S.specularIntensityMap.channel),transmissionMapUv:U&&v(S.transmissionMap.channel),thicknessMapUv:xe&&v(S.thicknessMap.channel),alphaMapUv:ee&&v(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(at||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(Ce||ee),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:$e,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:Qe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:Ce&&S.map.isVideoTexture===!0&&pt.getTransfer(S.map.colorSpace)===Pt,decodeVideoTextureEmissive:ht&&S.emissiveMap.isVideoTexture===!0&&pt.getTransfer(S.emissiveMap.colorSpace)===Pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===bn,flipSided:S.side===Ln,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:et&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&S.extensions.multiDraw===!0||ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Tn.vertexUv1s=c.has(1),Tn.vertexUv2s=c.has(2),Tn.vertexUv3s=c.has(3),c.clear(),Tn}function p(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const k in S.defines)b.push(k),b.push(S.defines[k]);return S.isRawShaderMaterial===!1&&(x(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function x(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const b=g[S.type];let k;if(b){const B=Pi[b];k=Wr.clone(B.uniforms)}else k=S.uniforms;return k}function P(S,b){let k;for(let B=0,z=h.length;B<z;B++){const X=h[B];if(X.cacheKey===b){k=X,++k.usedTimes;break}}return k===void 0&&(k=new I1(i,b,S,r),h.push(k)),k}function E(S){if(--S.usedTimes===0){const b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:L}}function N1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Dd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ud(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||F1),n.length>1&&n.sort(d||Dd),s.length>1&&s.sort(d||Dd)}function h(){for(let u=e,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function O1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ud,i.set(n,[a])):s>=r.length?(a=new Ud,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function B1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new de};break;case"SpotLight":t={position:new A,direction:new A,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new de,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new de,groundColor:new de};break;case"RectAreaLight":t={color:new de,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function z1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let H1=0;function G1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V1(i){const e=new B1,t=z1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const s=new A,r=new We,a=new We;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,y=0,_=0,P=0,E=0,R=0;c.sort(G1);for(let S=0,b=c.length;S<b;S++){const k=c[S],B=k.color,z=k.intensity,X=k.distance,Z=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)h+=B.r*z,u+=B.g*z,d+=B.b*z;else if(k.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(k.sh.coefficients[$],z);R++}else if(k.isDirectionalLight){const $=e.get(k);if($.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const te=k.shadow,V=t.get(k);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=k.shadow.matrix,x++}n.directional[f]=$,f++}else if(k.isSpotLight){const $=e.get(k);$.position.setFromMatrixPosition(k.matrixWorld),$.color.copy(B).multiplyScalar(z),$.distance=X,$.coneCos=Math.cos(k.angle),$.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),$.decay=k.decay,n.spot[v]=$;const te=k.shadow;if(k.map&&(n.spotLightMap[P]=k.map,P++,te.updateMatrices(k),k.castShadow&&E++),n.spotLightMatrix[v]=te.matrix,k.castShadow){const V=t.get(k);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=Z,_++}v++}else if(k.isRectAreaLight){const $=e.get(k);$.color.copy(B).multiplyScalar(z),$.halfWidth.set(k.width*.5,0,0),$.halfHeight.set(0,k.height*.5,0),n.rectArea[m]=$,m++}else if(k.isPointLight){const $=e.get(k);if($.color.copy(k.color).multiplyScalar(k.intensity),$.distance=k.distance,$.decay=k.decay,k.castShadow){const te=k.shadow,V=t.get(k);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,V.shadowCameraNear=te.camera.near,V.shadowCameraFar=te.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=k.shadow.matrix,y++}n.point[g]=$,g++}else if(k.isHemisphereLight){const $=e.get(k);$.skyColor.copy(k.color).multiplyScalar(z),$.groundColor.copy(k.groundColor).multiplyScalar(z),n.hemi[p]=$,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==x||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==P||L.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,L.directionalLength=f,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=x,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=P,L.numLightProbes=R,n.version=H1++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Nd(i){const e=new V1(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function W1(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Nd(i),e.set(s,[o])):r>=a.length?(o=new Nd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class $1 extends Ai{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Am,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class X1 extends Ai{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K1=`uniform sampler2D shadow_pass;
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
}`;function j1(i,e,t){let n=new Yh;const s=new le,r=new le,a=new bt,o=new $1({depthPacking:Em}),l=new X1,c={},h=t.maxTextureSize,u={[hs]:Ln,[Ln]:hs,[bn]:bn},d=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:q1,fragmentShader:K1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Nt;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new we(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qf;let p=this.type;this.render=function(E,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),B=i.state;B.setBlending(os),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const z=p!==es&&this.type===es,X=p===es&&this.type!==es;for(let Z=0,$=E.length;Z<$;Z++){const te=E[Z],V=te.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const ue=V.getFrameExtents();if(s.multiply(ue),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,V.mapSize.y=r.y)),V.map===null||z===!0||X===!0){const Ie=this.type!==es?{minFilter:On,magFilter:On}:{};V.map!==null&&V.map.dispose(),V.map=new di(s.x,s.y,Ie),V.map.texture.name=te.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const Se=V.getViewportCount();for(let Ie=0;Ie<Se;Ie++){const Qe=V.getViewport(Ie);a.set(r.x*Qe.x,r.y*Qe.y,r.x*Qe.z,r.y*Qe.w),B.viewport(a),V.updateMatrices(te,Ie),n=V.getFrustum(),_(R,L,V.camera,te,this.type)}V.isPointLightShadow!==!0&&this.type===es&&x(V,L),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,k)};function x(E,R){const L=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new di(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,L,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,L,f,v,null)}function y(E,R,L,S){let b=null;const k=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(k!==void 0)b=k;else if(b=L.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const B=b.uuid,z=R.uuid;let X=c[B];X===void 0&&(X={},c[B]=X);let Z=X[z];Z===void 0&&(Z=b.clone(),X[z]=Z,R.addEventListener("dispose",P)),b=Z}if(b.visible=R.visible,b.wireframe=R.wireframe,S===es?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const B=i.properties.get(b);B.light=L}return b}function _(E,R,L,S,b){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===es)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const z=e.update(E),X=E.material;if(Array.isArray(X)){const Z=z.groups;for(let $=0,te=Z.length;$<te;$++){const V=Z[$],ue=X[V.materialIndex];if(ue&&ue.visible){const Se=y(E,ue,S,b);E.onBeforeShadow(i,E,R,L,z,Se,V),i.renderBufferDirect(L,null,z,Se,E,V),E.onAfterShadow(i,E,R,L,z,Se,V)}}}else if(X.visible){const Z=y(E,X,S,b);E.onBeforeShadow(i,E,R,L,z,Z,null),i.renderBufferDirect(L,null,z,Z,E,null),E.onAfterShadow(i,E,R,L,z,Z,null)}}const B=E.children;for(let z=0,X=B.length;z<X;z++)_(B[z],R,L,S,b)}function P(E){E.target.removeEventListener("dispose",P);for(const L in c){const S=c[L],b=E.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const Y1={[Ic]:Lc,[kc]:Nc,[Dc]:Fc,[Nr]:Uc,[Lc]:Ic,[Nc]:kc,[Fc]:Dc,[Uc]:Nr};function Z1(i,e){function t(){let U=!1;const xe=new bt;let W=null;const ee=new bt(0,0,0,0);return{setMask:function(be){W!==be&&!U&&(i.colorMask(be,be,be,be),W=be)},setLocked:function(be){U=be},setClear:function(be,ye,et,Kt,Tn){Tn===!0&&(be*=Kt,ye*=Kt,et*=Kt),xe.set(be,ye,et,Kt),ee.equals(xe)===!1&&(i.clearColor(be,ye,et,Kt),ee.copy(xe))},reset:function(){U=!1,W=null,ee.set(-1,0,0,0)}}}function n(){let U=!1,xe=!1,W=null,ee=null,be=null;return{setReversed:function(ye){if(xe!==ye){const et=e.get("EXT_clip_control");xe?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);const Kt=be;be=null,this.setClear(Kt)}xe=ye},getReversed:function(){return xe},setTest:function(ye){ye?ve(i.DEPTH_TEST):$e(i.DEPTH_TEST)},setMask:function(ye){W!==ye&&!U&&(i.depthMask(ye),W=ye)},setFunc:function(ye){if(xe&&(ye=Y1[ye]),ee!==ye){switch(ye){case Ic:i.depthFunc(i.NEVER);break;case Lc:i.depthFunc(i.ALWAYS);break;case kc:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case Dc:i.depthFunc(i.EQUAL);break;case Uc:i.depthFunc(i.GEQUAL);break;case Nc:i.depthFunc(i.GREATER);break;case Fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=ye}},setLocked:function(ye){U=ye},setClear:function(ye){be!==ye&&(xe&&(ye=1-ye),i.clearDepth(ye),be=ye)},reset:function(){U=!1,W=null,ee=null,be=null,xe=!1}}}function s(){let U=!1,xe=null,W=null,ee=null,be=null,ye=null,et=null,Kt=null,Tn=null;return{setTest:function(Rt){U||(Rt?ve(i.STENCIL_TEST):$e(i.STENCIL_TEST))},setMask:function(Rt){xe!==Rt&&!U&&(i.stencilMask(Rt),xe=Rt)},setFunc:function(Rt,fi,$i){(W!==Rt||ee!==fi||be!==$i)&&(i.stencilFunc(Rt,fi,$i),W=Rt,ee=fi,be=$i)},setOp:function(Rt,fi,$i){(ye!==Rt||et!==fi||Kt!==$i)&&(i.stencilOp(Rt,fi,$i),ye=Rt,et=fi,Kt=$i)},setLocked:function(Rt){U=Rt},setClear:function(Rt){Tn!==Rt&&(i.clearStencil(Rt),Tn=Rt)},reset:function(){U=!1,xe=null,W=null,ee=null,be=null,ye=null,et=null,Kt=null,Tn=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,P=null,E=null,R=new de(0,0,0),L=0,S=!1,b=null,k=null,B=null,z=null,X=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,te=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(V)[1]),$=te>=1):V.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),$=te>=2);let ue=null,Se={};const Ie=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),Mt=new bt().fromArray(Ie),q=new bt().fromArray(Qe);function oe(U,xe,W,ee){const be=new Uint8Array(4),ye=i.createTexture();i.bindTexture(U,ye),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<W;et++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(xe+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return ye}const Le={};Le[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(Nr),rt(!1),at(Hu),ve(i.CULL_FACE),D(os);function ve(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function $e(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function j(U,xe){return u[U]!==xe?(i.bindFramebuffer(U,xe),u[U]=xe,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xe),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function ae(U,xe){let W=f,ee=!1;if(U){W=d.get(xe),W===void 0&&(W=[],d.set(xe,W));const be=U.textures;if(W.length!==be.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,et=be.length;ye<et;ye++)W[ye]=i.COLOR_ATTACHMENT0+ye;W.length=be.length,ee=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,ee=!0);ee&&i.drawBuffers(W)}function Ce(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const fe={[Vs]:i.FUNC_ADD,[tm]:i.FUNC_SUBTRACT,[nm]:i.FUNC_REVERSE_SUBTRACT};fe[im]=i.MIN,fe[sm]=i.MAX;const gt={[rm]:i.ZERO,[am]:i.ONE,[om]:i.SRC_COLOR,[Rc]:i.SRC_ALPHA,[fm]:i.SRC_ALPHA_SATURATE,[um]:i.DST_COLOR,[cm]:i.DST_ALPHA,[lm]:i.ONE_MINUS_SRC_COLOR,[Pc]:i.ONE_MINUS_SRC_ALPHA,[dm]:i.ONE_MINUS_DST_COLOR,[hm]:i.ONE_MINUS_DST_ALPHA,[pm]:i.CONSTANT_COLOR,[mm]:i.ONE_MINUS_CONSTANT_COLOR,[gm]:i.CONSTANT_ALPHA,[vm]:i.ONE_MINUS_CONSTANT_ALPHA};function D(U,xe,W,ee,be,ye,et,Kt,Tn,Rt){if(U===os){v===!0&&($e(i.BLEND),v=!1);return}if(v===!1&&(ve(i.BLEND),v=!0),U!==em){if(U!==m||Rt!==S){if((p!==Vs||_!==Vs)&&(i.blendEquation(i.FUNC_ADD),p=Vs,_=Vs),Rt)switch(U){case qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case on:i.blendFunc(i.ONE,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case on:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,y=null,P=null,E=null,R.set(0,0,0),L=0,m=U,S=Rt}return}be=be||xe,ye=ye||W,et=et||ee,(xe!==p||be!==_)&&(i.blendEquationSeparate(fe[xe],fe[be]),p=xe,_=be),(W!==x||ee!==y||ye!==P||et!==E)&&(i.blendFuncSeparate(gt[W],gt[ee],gt[ye],gt[et]),x=W,y=ee,P=ye,E=et),(Kt.equals(R)===!1||Tn!==L)&&(i.blendColor(Kt.r,Kt.g,Kt.b,Tn),R.copy(Kt),L=Tn),m=U,S=!1}function sn(U,xe){U.side===bn?$e(i.CULL_FACE):ve(i.CULL_FACE);let W=U.side===Ln;xe&&(W=!W),rt(W),U.blending===qs&&U.transparent===!1?D(os):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const ee=U.stencilWrite;o.setTest(ee),ee&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ht(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):$e(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(U){b!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),b=U)}function at(U){U!==J0?(ve(i.CULL_FACE),U!==k&&(U===Hu?i.cullFace(i.BACK):U===Q0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$e(i.CULL_FACE),k=U}function Pe(U){U!==B&&($&&i.lineWidth(U),B=U)}function ht(U,xe,W){U?(ve(i.POLYGON_OFFSET_FILL),(z!==xe||X!==W)&&(i.polygonOffset(xe,W),z=xe,X=W)):$e(i.POLYGON_OFFSET_FILL)}function He(U){U?ve(i.SCISSOR_TEST):$e(i.SCISSOR_TEST)}function C(U){U===void 0&&(U=i.TEXTURE0+Z-1),ue!==U&&(i.activeTexture(U),ue=U)}function M(U,xe,W){W===void 0&&(ue===null?W=i.TEXTURE0+Z-1:W=ue);let ee=Se[W];ee===void 0&&(ee={type:void 0,texture:void 0},Se[W]=ee),(ee.type!==U||ee.texture!==xe)&&(ue!==W&&(i.activeTexture(W),ue=W),i.bindTexture(U,xe||Le[U]),ee.type=U,ee.texture=xe)}function O(){const U=Se[ue];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Xe(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ke(U){Mt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Mt.copy(U))}function Ee(U){q.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),q.copy(U))}function xt(U,xe){let W=c.get(xe);W===void 0&&(W=new WeakMap,c.set(xe,W));let ee=W.get(U);ee===void 0&&(ee=i.getUniformBlockIndex(xe,U.name),W.set(U,ee))}function ot(U,xe){const ee=c.get(xe).get(U);l.get(xe)!==ee&&(i.uniformBlockBinding(xe,ee,U.__bindingPointIndex),l.set(xe,ee))}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ue=null,Se={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,P=null,E=null,R=new de(0,0,0),L=0,S=!1,b=null,k=null,B=null,z=null,X=null,Mt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:$e,bindFramebuffer:j,drawBuffers:ae,useProgram:Ce,setBlending:D,setMaterial:sn,setFlipSided:rt,setCullFace:at,setLineWidth:Pe,setPolygonOffset:ht,setScissorTest:He,activeTexture:C,bindTexture:M,unbindTexture:O,compressedTexImage2D:J,compressedTexImage3D:ie,texImage2D:Ae,texImage3D:Xe,updateUBOMapping:xt,uniformBlockBinding:ot,texStorage2D:_t,texStorage3D:ce,texSubImage2D:K,texSubImage3D:Be,compressedTexSubImage2D:_e,compressedTexSubImage3D:Te,scissor:Ke,viewport:Ee,reset:Dt}}function Fd(i,e,t,n){const s=J1(n);switch(t){case dp:return i*e;case pp:return i*e;case mp:return i*e*2;case Gh:return i*e/s.components*s.byteLength;case Vh:return i*e/s.components*s.byteLength;case gp:return i*e*2/s.components*s.byteLength;case Wh:return i*e*2/s.components*s.byteLength;case fp:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case $h:return i*e*4/s.components*s.byteLength;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ko:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:case Vc:return Math.max(i,16)*Math.max(e,8)/4;case zc:case Gc:return Math.max(i,8)*Math.max(e,8)/2;case Wc:case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ah:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yo:case oh:case lh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vp:case ch:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hh:case uh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function J1(i){switch(i){case us:case cp:return{byteLength:1,components:1};case Oa:case hp:case Fi:return{byteLength:2,components:1};case zh:case Hh:return{byteLength:2,components:4};case Ys:case Bh:case bi:return{byteLength:4,components:1};case up:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Q1(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return f?new OffscreenCanvas(C,M):Ha("canvas")}function v(C,M,O){let J=1;const ie=He(C);if((ie.width>O||ie.height>O)&&(J=O/Math.max(ie.width,ie.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const K=Math.floor(J*ie.width),Be=Math.floor(J*ie.height);u===void 0&&(u=g(K,Be));const _e=M?g(K,Be):u;return _e.width=K,_e.height=Be,_e.getContext("2d").drawImage(C,0,0,K,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+K+"x"+Be+")."),_e}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,M,O,J,ie=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=M;if(M===i.RED&&(O===i.FLOAT&&(K=i.R32F),O===i.HALF_FLOAT&&(K=i.R16F),O===i.UNSIGNED_BYTE&&(K=i.R8)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.R8UI),O===i.UNSIGNED_SHORT&&(K=i.R16UI),O===i.UNSIGNED_INT&&(K=i.R32UI),O===i.BYTE&&(K=i.R8I),O===i.SHORT&&(K=i.R16I),O===i.INT&&(K=i.R32I)),M===i.RG&&(O===i.FLOAT&&(K=i.RG32F),O===i.HALF_FLOAT&&(K=i.RG16F),O===i.UNSIGNED_BYTE&&(K=i.RG8)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RG8UI),O===i.UNSIGNED_SHORT&&(K=i.RG16UI),O===i.UNSIGNED_INT&&(K=i.RG32UI),O===i.BYTE&&(K=i.RG8I),O===i.SHORT&&(K=i.RG16I),O===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGB8UI),O===i.UNSIGNED_SHORT&&(K=i.RGB16UI),O===i.UNSIGNED_INT&&(K=i.RGB32UI),O===i.BYTE&&(K=i.RGB8I),O===i.SHORT&&(K=i.RGB16I),O===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),O===i.UNSIGNED_INT&&(K=i.RGBA32UI),O===i.BYTE&&(K=i.RGBA8I),O===i.SHORT&&(K=i.RGBA16I),O===i.INT&&(K=i.RGBA32I)),M===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),M===i.RGBA){const Be=ie?Ml:pt.getTransfer(J);O===i.FLOAT&&(K=i.RGBA32F),O===i.HALF_FLOAT&&(K=i.RGBA16F),O===i.UNSIGNED_BYTE&&(K=Be===Pt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(C,M){let O;return C?M===null||M===Ys||M===zr?O=i.DEPTH24_STENCIL8:M===bi?O=i.DEPTH32F_STENCIL8:M===Oa&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ys||M===zr?O=i.DEPTH_COMPONENT24:M===bi?O=i.DEPTH_COMPONENT32F:M===Oa&&(O=i.DEPTH_COMPONENT16),O}function P(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==On&&C.minFilter!==Qn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function E(C){const M=C.target;M.removeEventListener("dispose",E),L(M),M.isVideoTexture&&h.delete(M)}function R(C){const M=C.target;M.removeEventListener("dispose",R),b(M)}function L(C){const M=n.get(C);if(M.__webglInit===void 0)return;const O=C.source,J=d.get(O);if(J){const ie=J[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&S(C),Object.keys(J).length===0&&d.delete(O)}n.remove(C)}function S(C){const M=n.get(C);i.deleteTexture(M.__webglTexture);const O=C.source,J=d.get(O);delete J[M.__cacheKey],a.memory.textures--}function b(C){const M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let ie=0;ie<M.__webglFramebuffer[J].length;ie++)i.deleteFramebuffer(M.__webglFramebuffer[J][ie]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=C.textures;for(let J=0,ie=O.length;J<ie;J++){const K=n.get(O[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(O[J])}n.remove(C)}let k=0;function B(){k=0}function z(){const C=k;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),k+=1,C}function X(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function Z(C,M){const O=n.get(C);if(C.isVideoTexture&&Pe(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){const J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,C,M);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function $(C,M){const O=n.get(C);if(C.version>0&&O.__version!==C.version){q(O,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function te(C,M){const O=n.get(C);if(C.version>0&&O.__version!==C.version){q(O,C,M);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function V(C,M){const O=n.get(C);if(C.version>0&&O.__version!==C.version){oe(O,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}const ue={[Br]:i.REPEAT,[Es]:i.CLAMP_TO_EDGE,[rl]:i.MIRRORED_REPEAT},Se={[On]:i.NEAREST,[lp]:i.NEAREST_MIPMAP_NEAREST,[Sa]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[$o]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},Ie={[Rm]:i.NEVER,[Um]:i.ALWAYS,[Pm]:i.LESS,[yp]:i.LEQUAL,[Im]:i.EQUAL,[Dm]:i.GEQUAL,[Lm]:i.GREATER,[km]:i.NOTEQUAL};function Qe(C,M){if(M.type===bi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Qn||M.magFilter===$o||M.magFilter===Sa||M.magFilter===ss||M.minFilter===Qn||M.minFilter===$o||M.minFilter===Sa||M.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ue[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ue[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ue[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Se[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Se[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ie[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===On||M.minFilter!==Sa&&M.minFilter!==ss||M.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Mt(C,M){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",E));const J=M.source;let ie=d.get(J);ie===void 0&&(ie={},d.set(J,ie));const K=X(M);if(K!==C.__cacheKey){ie[K]===void 0&&(ie[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ie[K].usedTimes++;const Be=ie[C.__cacheKey];Be!==void 0&&(ie[C.__cacheKey].usedTimes--,Be.usedTimes===0&&S(M)),C.__cacheKey=K,C.__webglTexture=ie[K].texture}return O}function q(C,M,O){let J=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=i.TEXTURE_3D);const ie=Mt(C,M),K=M.source;t.bindTexture(J,C.__webglTexture,i.TEXTURE0+O);const Be=n.get(K);if(K.version!==Be.__version||ie===!0){t.activeTexture(i.TEXTURE0+O);const _e=pt.getPrimaries(pt.workingColorSpace),Te=M.colorSpace===As?null:pt.getPrimaries(M.colorSpace),_t=M.colorSpace===As||_e===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let ce=v(M.image,!1,s.maxTextureSize);ce=ht(M,ce);const Ae=r.convert(M.format,M.colorSpace),Xe=r.convert(M.type);let Ke=y(M.internalFormat,Ae,Xe,M.colorSpace,M.isVideoTexture);Qe(J,M);let Ee;const xt=M.mipmaps,ot=M.isVideoTexture!==!0,Dt=Be.__version===void 0||ie===!0,U=K.dataReady,xe=P(M,ce);if(M.isDepthTexture)Ke=_(M.format===Hr,M.type),Dt&&(ot?t.texStorage2D(i.TEXTURE_2D,1,Ke,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ke,ce.width,ce.height,0,Ae,Xe,null));else if(M.isDataTexture)if(xt.length>0){ot&&Dt&&t.texStorage2D(i.TEXTURE_2D,xe,Ke,xt[0].width,xt[0].height);for(let W=0,ee=xt.length;W<ee;W++)Ee=xt[W],ot?U&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,Ee.width,Ee.height,Ae,Xe,Ee.data):t.texImage2D(i.TEXTURE_2D,W,Ke,Ee.width,Ee.height,0,Ae,Xe,Ee.data);M.generateMipmaps=!1}else ot?(Dt&&t.texStorage2D(i.TEXTURE_2D,xe,Ke,ce.width,ce.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce.width,ce.height,Ae,Xe,ce.data)):t.texImage2D(i.TEXTURE_2D,0,Ke,ce.width,ce.height,0,Ae,Xe,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ot&&Dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Ke,xt[0].width,xt[0].height,ce.depth);for(let W=0,ee=xt.length;W<ee;W++)if(Ee=xt[W],M.format!==hi)if(Ae!==null)if(ot){if(U)if(M.layerUpdates.size>0){const be=Fd(Ee.width,Ee.height,M.format,M.type);for(const ye of M.layerUpdates){const et=Ee.data.subarray(ye*be/Ee.data.BYTES_PER_ELEMENT,(ye+1)*be/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ye,Ee.width,Ee.height,1,Ae,et)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Ee.width,Ee.height,ce.depth,Ae,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Ke,Ee.width,Ee.height,ce.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Ee.width,Ee.height,ce.depth,Ae,Xe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,Ke,Ee.width,Ee.height,ce.depth,0,Ae,Xe,Ee.data)}else{ot&&Dt&&t.texStorage2D(i.TEXTURE_2D,xe,Ke,xt[0].width,xt[0].height);for(let W=0,ee=xt.length;W<ee;W++)Ee=xt[W],M.format!==hi?Ae!==null?ot?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,Ee.width,Ee.height,Ae,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,W,Ke,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?U&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,Ee.width,Ee.height,Ae,Xe,Ee.data):t.texImage2D(i.TEXTURE_2D,W,Ke,Ee.width,Ee.height,0,Ae,Xe,Ee.data)}else if(M.isDataArrayTexture)if(ot){if(Dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Ke,ce.width,ce.height,ce.depth),U)if(M.layerUpdates.size>0){const W=Fd(ce.width,ce.height,M.format,M.type);for(const ee of M.layerUpdates){const be=ce.data.subarray(ee*W/ce.data.BYTES_PER_ELEMENT,(ee+1)*W/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,ce.width,ce.height,1,Ae,Xe,be)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ae,Xe,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ke,ce.width,ce.height,ce.depth,0,Ae,Xe,ce.data);else if(M.isData3DTexture)ot?(Dt&&t.texStorage3D(i.TEXTURE_3D,xe,Ke,ce.width,ce.height,ce.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ae,Xe,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ke,ce.width,ce.height,ce.depth,0,Ae,Xe,ce.data);else if(M.isFramebufferTexture){if(Dt)if(ot)t.texStorage2D(i.TEXTURE_2D,xe,Ke,ce.width,ce.height);else{let W=ce.width,ee=ce.height;for(let be=0;be<xe;be++)t.texImage2D(i.TEXTURE_2D,be,Ke,W,ee,0,Ae,Xe,null),W>>=1,ee>>=1}}else if(xt.length>0){if(ot&&Dt){const W=He(xt[0]);t.texStorage2D(i.TEXTURE_2D,xe,Ke,W.width,W.height)}for(let W=0,ee=xt.length;W<ee;W++)Ee=xt[W],ot?U&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,Ae,Xe,Ee):t.texImage2D(i.TEXTURE_2D,W,Ke,Ae,Xe,Ee);M.generateMipmaps=!1}else if(ot){if(Dt){const W=He(ce);t.texStorage2D(i.TEXTURE_2D,xe,Ke,W.width,W.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Xe,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ke,Ae,Xe,ce);m(M)&&p(J),Be.__version=K.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function oe(C,M,O){if(M.image.length!==6)return;const J=Mt(C,M),ie=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+O);const K=n.get(ie);if(ie.version!==K.__version||J===!0){t.activeTexture(i.TEXTURE0+O);const Be=pt.getPrimaries(pt.workingColorSpace),_e=M.colorSpace===As?null:pt.getPrimaries(M.colorSpace),Te=M.colorSpace===As||Be===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const _t=M.isCompressedTexture||M.image[0].isCompressedTexture,ce=M.image[0]&&M.image[0].isDataTexture,Ae=[];for(let ee=0;ee<6;ee++)!_t&&!ce?Ae[ee]=v(M.image[ee],!0,s.maxCubemapSize):Ae[ee]=ce?M.image[ee].image:M.image[ee],Ae[ee]=ht(M,Ae[ee]);const Xe=Ae[0],Ke=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),xt=y(M.internalFormat,Ke,Ee,M.colorSpace),ot=M.isVideoTexture!==!0,Dt=K.__version===void 0||J===!0,U=ie.dataReady;let xe=P(M,Xe);Qe(i.TEXTURE_CUBE_MAP,M);let W;if(_t){ot&&Dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,xt,Xe.width,Xe.height);for(let ee=0;ee<6;ee++){W=Ae[ee].mipmaps;for(let be=0;be<W.length;be++){const ye=W[be];M.format!==hi?Ke!==null?ot?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,0,0,ye.width,ye.height,Ke,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,xt,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,0,0,ye.width,ye.height,Ke,Ee,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,xt,ye.width,ye.height,0,Ke,Ee,ye.data)}}}else{if(W=M.mipmaps,ot&&Dt){W.length>0&&xe++;const ee=He(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,xt,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ce){ot?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ae[ee].width,Ae[ee].height,Ke,Ee,Ae[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,xt,Ae[ee].width,Ae[ee].height,0,Ke,Ee,Ae[ee].data);for(let be=0;be<W.length;be++){const et=W[be].image[ee].image;ot?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,0,0,et.width,et.height,Ke,Ee,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,xt,et.width,et.height,0,Ke,Ee,et.data)}}else{ot?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ke,Ee,Ae[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,xt,Ke,Ee,Ae[ee]);for(let be=0;be<W.length;be++){const ye=W[be];ot?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,0,0,Ke,Ee,ye.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,xt,Ke,Ee,ye.image[ee])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),K.__version=ie.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Le(C,M,O,J,ie,K){const Be=r.convert(O.format,O.colorSpace),_e=r.convert(O.type),Te=y(O.internalFormat,Be,_e,O.colorSpace),_t=n.get(M),ce=n.get(O);if(ce.__renderTarget=M,!_t.__hasExternalTextures){const Ae=Math.max(1,M.width>>K),Xe=Math.max(1,M.height>>K);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,K,Te,Ae,Xe,M.depth,0,Be,_e,null):t.texImage2D(ie,K,Te,Ae,Xe,0,Be,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),at(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ie,ce.__webglTexture,0,rt(M)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ie,ce.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(C,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){const J=M.depthTexture,ie=J&&J.isDepthTexture?J.type:null,K=_(M.stencilBuffer,ie),Be=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=rt(M);at(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,K,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,C)}else{const J=M.textures;for(let ie=0;ie<J.length;ie++){const K=J[ie],Be=r.convert(K.format,K.colorSpace),_e=r.convert(K.type),Te=y(K.internalFormat,Be,_e,K.colorSpace),_t=rt(M);O&&at(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,Te,M.width,M.height):at(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,Te,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Te,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z(M.depthTexture,0);const ie=J.__webglTexture,K=rt(M);if(M.depthTexture.format===Lr)at(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(M.depthTexture.format===Hr)at(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function j(C){const M=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const J=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){const ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",ie)};J.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=J}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");$e(M.__webglFramebuffer,C)}else if(O){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=i.createRenderbuffer(),ve(M.__webglDepthbuffer[J],C,!1);else{const ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ve(M.__webglDepthbuffer,C,!1);else{const J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(C,M,O){const J=n.get(C);M!==void 0&&Le(J.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&j(C)}function Ce(C){const M=C.texture,O=n.get(C),J=n.get(M);C.addEventListener("dispose",R);const ie=C.textures,K=C.isWebGLCubeRenderTarget===!0,Be=ie.length>1;if(Be||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=M.version,a.memory.textures++),K){O.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[_e]=[];for(let Te=0;Te<M.mipmaps.length;Te++)O.__webglFramebuffer[_e][Te]=i.createFramebuffer()}else O.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let _e=0;_e<M.mipmaps.length;_e++)O.__webglFramebuffer[_e]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Be)for(let _e=0,Te=ie.length;_e<Te;_e++){const _t=n.get(ie[_e]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&at(C)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let _e=0;_e<ie.length;_e++){const Te=ie[_e];O.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[_e]);const _t=r.convert(Te.format,Te.colorSpace),ce=r.convert(Te.type),Ae=y(Te.internalFormat,_t,ce,Te.colorSpace,C.isXRRenderTarget===!0),Xe=rt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ae,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,O.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(O.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,M);for(let _e=0;_e<6;_e++)if(M.mipmaps&&M.mipmaps.length>0)for(let Te=0;Te<M.mipmaps.length;Te++)Le(O.__webglFramebuffer[_e][Te],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Te);else Le(O.__webglFramebuffer[_e],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let _e=0,Te=ie.length;_e<Te;_e++){const _t=ie[_e],ce=n.get(_t);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture),Qe(i.TEXTURE_2D,_t),Le(O.__webglFramebuffer,C,_t,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,0),m(_t)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_e=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,J.__webglTexture),Qe(_e,M),M.mipmaps&&M.mipmaps.length>0)for(let Te=0;Te<M.mipmaps.length;Te++)Le(O.__webglFramebuffer[Te],C,M,i.COLOR_ATTACHMENT0,_e,Te);else Le(O.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,_e,0);m(M)&&p(_e),t.unbindTexture()}C.depthBuffer&&j(C)}function fe(C){const M=C.textures;for(let O=0,J=M.length;O<J;O++){const ie=M[O];if(m(ie)){const K=x(C),Be=n.get(ie).__webglTexture;t.bindTexture(K,Be),p(K),t.unbindTexture()}}}const gt=[],D=[];function sn(C){if(C.samples>0){if(at(C)===!1){const M=C.textures,O=C.width,J=C.height;let ie=i.COLOR_BUFFER_BIT;const K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(C),_e=M.length>1;if(_e)for(let Te=0;Te<M.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Te=0;Te<M.length;Te++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Te]);const _t=n.get(M[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,O,J,0,0,O,J,ie,i.NEAREST),l===!0&&(gt.length=0,D.length=0,gt.push(i.COLOR_ATTACHMENT0+Te),C.depthBuffer&&C.resolveDepthBuffer===!1&&(gt.push(K),D.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Te=0;Te<M.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Te]);const _t=n.get(M[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,_t,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function rt(C){return Math.min(s.maxSamples,C.samples)}function at(C){const M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Pe(C){const M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function ht(C,M){const O=C.colorSpace,J=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Bn&&O!==As&&(pt.getTransfer(O)===Pt?(J!==hi||ie!==us)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function He(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=B,this.setTexture2D=Z,this.setTexture2DArray=$,this.setTexture3D=te,this.setTextureCube=V,this.rebindTextures=ae,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=at}function ey(i,e){function t(n,s=As){let r;const a=pt.getTransfer(s);if(n===us)return i.UNSIGNED_BYTE;if(n===zh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===up)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cp)return i.BYTE;if(n===hp)return i.SHORT;if(n===Oa)return i.UNSIGNED_SHORT;if(n===Bh)return i.INT;if(n===Ys)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===Fi)return i.HALF_FLOAT;if(n===dp)return i.ALPHA;if(n===fp)return i.RGB;if(n===hi)return i.RGBA;if(n===pp)return i.LUMINANCE;if(n===mp)return i.LUMINANCE_ALPHA;if(n===Lr)return i.DEPTH_COMPONENT;if(n===Hr)return i.DEPTH_STENCIL;if(n===Gh)return i.RED;if(n===Vh)return i.RED_INTEGER;if(n===gp)return i.RG;if(n===Wh)return i.RG_INTEGER;if(n===$h)return i.RGBA_INTEGER;if(n===Xo||n===qo||n===Ko||n===jo)if(a===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zc||n===Hc||n===Gc||n===Vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wc||n===$c||n===Xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wc||n===$c)return a===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qc||n===Kc||n===jc||n===Yc||n===Zc||n===Jc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===ah)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===th)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ih)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ah)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===oh||n===lh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yo)return a===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vp||n===ch||n===hh||n===uh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class ty extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Sn extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ny={type:"move"};class sc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`;class ry{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new mn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ct({vertexShader:iy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new we(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ay extends Js{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new ry,m=t.getContextAttributes();let p=null,x=null;const y=[],_=[],P=new le;let E=null;const R=new Rn;R.viewport=new bt;const L=new Rn;L.viewport=new bt;const S=[R,L],b=new ty;let k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let oe=y[q];return oe===void 0&&(oe=new sc,y[q]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(q){let oe=y[q];return oe===void 0&&(oe=new sc,y[q]=oe),oe.getGripSpace()},this.getHand=function(q){let oe=y[q];return oe===void 0&&(oe=new sc,y[q]=oe),oe.getHandSpace()};function z(q){const oe=_.indexOf(q.inputSource);if(oe===-1)return;const Le=y[oe];Le!==void 0&&(Le.update(q.inputSource,q.frame,c||a),Le.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Z);for(let q=0;q<y.length;q++){const oe=_[q];oe!==null&&(_[q]=null,y[q].disconnect(oe))}k=null,B=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,x=null,Mt.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){const oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new di(f.framebufferWidth,f.framebufferHeight,{format:hi,type:us,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let oe=null,Le=null,ve=null;m.depth&&(ve=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?Hr:Lr,Le=m.stencil?zr:Ys);const $e={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer($e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new di(d.textureWidth,d.textureHeight,{format:hi,type:us,depthTexture:new Ip(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Mt.setContext(s),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(q){for(let oe=0;oe<q.removed.length;oe++){const Le=q.removed[oe],ve=_.indexOf(Le);ve>=0&&(_[ve]=null,y[ve].disconnect(Le))}for(let oe=0;oe<q.added.length;oe++){const Le=q.added[oe];let ve=_.indexOf(Le);if(ve===-1){for(let j=0;j<y.length;j++)if(j>=_.length){_.push(Le),ve=j;break}else if(_[j]===null){_[j]=Le,ve=j;break}if(ve===-1)break}const $e=y[ve];$e&&$e.connect(Le)}}const $=new A,te=new A;function V(q,oe,Le){$.setFromMatrixPosition(oe.matrixWorld),te.setFromMatrixPosition(Le.matrixWorld);const ve=$.distanceTo(te),$e=oe.projectionMatrix.elements,j=Le.projectionMatrix.elements,ae=$e[14]/($e[10]-1),Ce=$e[14]/($e[10]+1),fe=($e[9]+1)/$e[5],gt=($e[9]-1)/$e[5],D=($e[8]-1)/$e[0],sn=(j[8]+1)/j[0],rt=ae*D,at=ae*sn,Pe=ve/(-D+sn),ht=Pe*-D;if(oe.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ht),q.translateZ(Pe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),$e[10]===-1)q.projectionMatrix.copy(oe.projectionMatrix),q.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const He=ae+Pe,C=Ce+Pe,M=rt-ht,O=at+(ve-ht),J=fe*Ce/C*He,ie=gt*Ce/C*He;q.projectionMatrix.makePerspective(M,O,J,ie,He,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ue(q,oe){oe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(oe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let oe=q.near,Le=q.far;v.texture!==null&&(v.depthNear>0&&(oe=v.depthNear),v.depthFar>0&&(Le=v.depthFar)),b.near=L.near=R.near=oe,b.far=L.far=R.far=Le,(k!==b.near||B!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),k=b.near,B=b.far),R.layers.mask=q.layers.mask|2,L.layers.mask=q.layers.mask|4,b.layers.mask=R.layers.mask|L.layers.mask;const ve=q.parent,$e=b.cameras;ue(b,ve);for(let j=0;j<$e.length;j++)ue($e[j],ve);$e.length===2?V(b,R,L):b.projectionMatrix.copy(R.projectionMatrix),Se(q,b,ve)};function Se(q,oe,Le){Le===null?q.matrix.copy(oe.matrixWorld):(q.matrix.copy(Le.matrixWorld),q.matrix.invert(),q.matrix.multiply(oe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(oe.projectionMatrix),q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Gr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let Ie=null;function Qe(q,oe){if(h=oe.getViewerPose(c||a),g=oe,h!==null){const Le=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ve=!1;Le.length!==b.cameras.length&&(b.cameras.length=0,ve=!0);for(let j=0;j<Le.length;j++){const ae=Le[j];let Ce=null;if(f!==null)Ce=f.getViewport(ae);else{const gt=u.getViewSubImage(d,ae);Ce=gt.viewport,j===0&&(e.setRenderTargetTextures(x,gt.colorTexture,d.ignoreDepthValues?void 0:gt.depthStencilTexture),e.setRenderTarget(x))}let fe=S[j];fe===void 0&&(fe=new Rn,fe.layers.enable(j),fe.viewport=new bt,S[j]=fe),fe.matrix.fromArray(ae.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ae.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),j===0&&(b.matrix.copy(fe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ve===!0&&b.cameras.push(fe)}const $e=s.enabledFeatures;if($e&&$e.includes("depth-sensing")){const j=u.getDepthInformation(Le[0]);j&&j.isValid&&j.texture&&v.init(e,j,s.renderState)}}for(let Le=0;Le<y.length;Le++){const ve=_[Le],$e=y[Le];ve!==null&&$e!==void 0&&$e.update(ve,oe,c||a)}Ie&&Ie(q,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}const Mt=new Pp;Mt.setAnimationLoop(Qe),this.setAnimationLoop=function(q){Ie=q},this.dispose=function(){}}}const Bs=new ei,oy=new We;function ly(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ep(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,Bs.copy(_),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),m.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(Bs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cy(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const _=y.program;n.uniformBlockBinding(x,_)}function c(x,y){let _=s[x.id];_===void 0&&(g(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",m));const P=y.program;n.updateUBOMapping(x,P);const E=e.render.frame;r[x.id]!==E&&(d(x),r[x.id]=E)}function h(x){const y=u();x.__bindingPointIndex=y;const _=i.createBuffer(),P=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=s[x.id],_=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,R=_.length;E<R;E++){const L=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,b=L.length;S<b;S++){const k=L[S];if(f(k,E,S,P)===!0){const B=k.__offset,z=Array.isArray(k.value)?k.value:[k.value];let X=0;for(let Z=0;Z<z.length;Z++){const $=z[Z],te=v($);typeof $=="number"||typeof $=="boolean"?(k.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,B+X,k.__data)):$.isMatrix3?(k.__data[0]=$.elements[0],k.__data[1]=$.elements[1],k.__data[2]=$.elements[2],k.__data[3]=0,k.__data[4]=$.elements[3],k.__data[5]=$.elements[4],k.__data[6]=$.elements[5],k.__data[7]=0,k.__data[8]=$.elements[6],k.__data[9]=$.elements[7],k.__data[10]=$.elements[8],k.__data[11]=0):($.toArray(k.__data,X),X+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,y,_,P){const E=x.value,R=y+"_"+_;if(P[R]===void 0)return typeof E=="number"||typeof E=="boolean"?P[R]=E:P[R]=E.clone(),!0;{const L=P[R];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return P[R]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(x){const y=x.uniforms;let _=0;const P=16;for(let R=0,L=y.length;R<L;R++){const S=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,k=S.length;b<k;b++){const B=S[b],z=Array.isArray(B.value)?B.value:[B.value];for(let X=0,Z=z.length;X<Z;X++){const $=z[X],te=v($),V=_%P,ue=V%te.boundary,Se=V+ue;_+=ue,Se!==0&&P-Se<te.storage&&(_+=P-Se),B.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=te.storage}}}const E=_%P;return E>0&&(_+=P-E),x.__size=_,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Np{constructor(e={}){const{canvas:t=Qm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qt,this.toneMapping=Rs,this.toneMappingExposure=1;const _=this;let P=!1,E=0,R=0,L=null,S=-1,b=null;const k=new bt,B=new bt;let z=null;const X=new de(0);let Z=0,$=t.width,te=t.height,V=1,ue=null,Se=null;const Ie=new bt(0,0,$,te),Qe=new bt(0,0,$,te);let Mt=!1;const q=new Yh;let oe=!1,Le=!1;const ve=new We,$e=new We,j=new A,ae=new bt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function gt(){return L===null?V:1}let D=n;function sn(w,N){return t.getContext(w,N)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oh}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ye,!1),D===null){const N="webgl2";if(D=sn(N,w),D===null)throw sn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let rt,at,Pe,ht,He,C,M,O,J,ie,K,Be,_e,Te,_t,ce,Ae,Xe,Ke,Ee,xt,ot,Dt,U;function xe(){rt=new m_(D),rt.init(),ot=new ey(D,rt),at=new c_(D,rt,e,ot),Pe=new Z1(D,rt),at.reverseDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),ht=new x_(D),He=new N1,C=new Q1(D,rt,Pe,He,at,ot,ht),M=new u_(_),O=new p_(_),J=new Tg(D),Dt=new o_(D,J),ie=new g_(D,J,ht,Dt),K=new y_(D,ie,J,ht),Ke=new __(D,at,C),ce=new h_(He),Be=new U1(_,M,O,rt,at,Dt,ce),_e=new ly(_,He),Te=new O1,_t=new W1(rt),Xe=new a_(_,M,O,Pe,K,f,l),Ae=new j1(_,K,at),U=new cy(D,ht,at,Pe),Ee=new l_(D,rt,ht),xt=new v_(D,rt,ht),ht.programs=Be.programs,_.capabilities=at,_.extensions=rt,_.properties=He,_.renderLists=Te,_.shadowMap=Ae,_.state=Pe,_.info=ht}xe();const W=new ay(_,D);this.xr=W,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=rt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=rt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize($,te,!1))},this.getSize=function(w){return w.set($,te)},this.setSize=function(w,N,H=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=w,te=N,t.width=Math.floor(w*V),t.height=Math.floor(N*V),H===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set($*V,te*V).floor()},this.setDrawingBufferSize=function(w,N,H){$=w,te=N,V=H,t.width=Math.floor(w*H),t.height=Math.floor(N*H),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(k)},this.getViewport=function(w){return w.copy(Ie)},this.setViewport=function(w,N,H,G){w.isVector4?Ie.set(w.x,w.y,w.z,w.w):Ie.set(w,N,H,G),Pe.viewport(k.copy(Ie).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(Qe)},this.setScissor=function(w,N,H,G){w.isVector4?Qe.set(w.x,w.y,w.z,w.w):Qe.set(w,N,H,G),Pe.scissor(B.copy(Qe).multiplyScalar(V).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(w){Pe.setScissorTest(Mt=w)},this.setOpaqueSort=function(w){ue=w},this.setTransparentSort=function(w){Se=w},this.getClearColor=function(w){return w.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(w=!0,N=!0,H=!0){let G=0;if(w){let F=!1;if(L!==null){const he=L.texture.format;F=he===$h||he===Wh||he===Vh}if(F){const he=L.texture.type,Me=he===us||he===Ys||he===Oa||he===zr||he===zh||he===Hh,De=Xe.getClearColor(),Ue=Xe.getClearAlpha(),je=De.r,tt=De.g,Ne=De.b;Me?(g[0]=je,g[1]=tt,g[2]=Ne,g[3]=Ue,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=je,v[1]=tt,v[2]=Ne,v[3]=Ue,D.clearBufferiv(D.COLOR,0,v))}else G|=D.COLOR_BUFFER_BIT}N&&(G|=D.DEPTH_BUFFER_BIT),H&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Te.dispose(),_t.dispose(),He.dispose(),M.dispose(),O.dispose(),K.dispose(),Dt.dispose(),U.dispose(),Be.dispose(),W.dispose(),W.removeEventListener("sessionstart",ku),W.removeEventListener("sessionend",Du),ks.stop()};function ee(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=ht.autoReset,N=Ae.enabled,H=Ae.autoUpdate,G=Ae.needsUpdate,F=Ae.type;xe(),ht.autoReset=w,Ae.enabled=N,Ae.autoUpdate=H,Ae.needsUpdate=G,Ae.type=F}function ye(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function et(w){const N=w.target;N.removeEventListener("dispose",et),Kt(N)}function Kt(w){Tn(w),He.remove(w)}function Tn(w){const N=He.get(w).programs;N!==void 0&&(N.forEach(function(H){Be.releaseProgram(H)}),w.isShaderMaterial&&Be.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,H,G,F,he){N===null&&(N=Ce);const Me=F.isMesh&&F.matrixWorld.determinant()<0,De=j0(w,N,H,G,F);Pe.setMaterial(G,Me);let Ue=H.index,je=1;if(G.wireframe===!0){if(Ue=ie.getWireframeAttribute(H),Ue===void 0)return;je=2}const tt=H.drawRange,Ne=H.attributes.position;let yt=tt.start*je,Ut=(tt.start+tt.count)*je;he!==null&&(yt=Math.max(yt,he.start*je),Ut=Math.min(Ut,(he.start+he.count)*je)),Ue!==null?(yt=Math.max(yt,0),Ut=Math.min(Ut,Ue.count)):Ne!=null&&(yt=Math.max(yt,0),Ut=Math.min(Ut,Ne.count));const Ft=Ut-yt;if(Ft<0||Ft===1/0)return;Dt.setup(F,G,De,H,Ue);let zn,St=Ee;if(Ue!==null&&(zn=J.get(Ue),St=xt,St.setIndex(zn)),F.isMesh)G.wireframe===!0?(Pe.setLineWidth(G.wireframeLinewidth*gt()),St.setMode(D.LINES)):St.setMode(D.TRIANGLES);else if(F.isLine){let ze=G.linewidth;ze===void 0&&(ze=1),Pe.setLineWidth(ze*gt()),F.isLineSegments?St.setMode(D.LINES):F.isLineLoop?St.setMode(D.LINE_LOOP):St.setMode(D.LINE_STRIP)}else F.isPoints?St.setMode(D.POINTS):F.isSprite&&St.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)St.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))St.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const ze=F._multiDrawStarts,Xi=F._multiDrawCounts,wt=F._multiDrawCount,pi=Ue?J.get(Ue).bytesPerElement:1,er=He.get(G).currentProgram.getUniforms();for(let Hn=0;Hn<wt;Hn++)er.setValue(D,"_gl_DrawID",Hn),St.render(ze[Hn]/pi,Xi[Hn])}else if(F.isInstancedMesh)St.renderInstances(yt,Ft,F.count);else if(H.isInstancedBufferGeometry){const ze=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Xi=Math.min(H.instanceCount,ze);St.renderInstances(yt,Ft,Xi)}else St.render(yt,Ft)};function Rt(w,N,H){w.transparent===!0&&w.side===bn&&w.forceSinglePass===!1?(w.side=Ln,w.needsUpdate=!0,no(w,N,H),w.side=hs,w.needsUpdate=!0,no(w,N,H),w.side=bn):no(w,N,H)}this.compile=function(w,N,H=null){H===null&&(H=w),p=_t.get(H),p.init(N),y.push(p),H.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==H&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const G=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const he=F.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){const De=he[Me];Rt(De,H,F),G.add(De)}else Rt(he,H,F),G.add(he)}),y.pop(),p=null,G},this.compileAsync=function(w,N,H=null){const G=this.compile(w,N,H);return new Promise(F=>{function he(){if(G.forEach(function(Me){He.get(Me).currentProgram.isReady()&&G.delete(Me)}),G.size===0){F(w);return}setTimeout(he,10)}rt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let fi=null;function $i(w){fi&&fi(w)}function ku(){ks.stop()}function Du(){ks.start()}const ks=new Pp;ks.setAnimationLoop($i),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(w){fi=w,W.setAnimationLoop(w),w===null?ks.stop():ks.start()},W.addEventListener("sessionstart",ku),W.addEventListener("sessionend",Du),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,N,L),p=_t.get(w,y.length),p.init(N),y.push(p),$e.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix($e),Le=this.localClippingEnabled,oe=ce.init(this.clippingPlanes,Le),m=Te.get(w,x.length),m.init(),x.push(m),W.enabled===!0&&W.isPresenting===!0){const he=_.xr.getDepthSensingMesh();he!==null&&Pl(he,N,-1/0,_.sortObjects)}Pl(w,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ue,Se),fe=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,fe&&Xe.addToRenderList(m,w),this.info.render.frame++,oe===!0&&ce.beginShadows();const H=p.state.shadowsArray;Ae.render(H,w,N),oe===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){const he=N.cameras;if(F.length>0)for(let Me=0,De=he.length;Me<De;Me++){const Ue=he[Me];Nu(G,F,w,Ue)}fe&&Xe.render(w);for(let Me=0,De=he.length;Me<De;Me++){const Ue=he[Me];Uu(m,w,Ue,Ue.viewport)}}else F.length>0&&Nu(G,F,w,N),fe&&Xe.render(w),Uu(m,w,N);L!==null&&(C.updateMultisampleRenderTarget(L),C.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(_,w,N),Dt.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],oe===!0&&ce.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Pl(w,N,H,G){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){G&&ae.setFromMatrixPosition(w.matrixWorld).applyMatrix4($e);const Me=K.update(w),De=w.material;De.visible&&m.push(w,Me,De,H,ae.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){const Me=K.update(w),De=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ae.copy(w.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ae.copy(Me.boundingSphere.center)),ae.applyMatrix4(w.matrixWorld).applyMatrix4($e)),Array.isArray(De)){const Ue=Me.groups;for(let je=0,tt=Ue.length;je<tt;je++){const Ne=Ue[je],yt=De[Ne.materialIndex];yt&&yt.visible&&m.push(w,Me,yt,H,ae.z,Ne)}}else De.visible&&m.push(w,Me,De,H,ae.z,null)}}const he=w.children;for(let Me=0,De=he.length;Me<De;Me++)Pl(he[Me],N,H,G)}function Uu(w,N,H,G){const F=w.opaque,he=w.transmissive,Me=w.transparent;p.setupLightsView(H),oe===!0&&ce.setGlobalState(_.clippingPlanes,H),G&&Pe.viewport(k.copy(G)),F.length>0&&to(F,N,H),he.length>0&&to(he,N,H),Me.length>0&&to(Me,N,H),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Nu(w,N,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new di(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Fi:us,minFilter:ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));const he=p.state.transmissionRenderTarget[G.id],Me=G.viewport||k;he.setSize(Me.z,Me.w);const De=_.getRenderTarget();_.setRenderTarget(he),_.getClearColor(X),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),fe&&Xe.render(H);const Ue=_.toneMapping;_.toneMapping=Rs;const je=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),oe===!0&&ce.setGlobalState(_.clippingPlanes,G),to(w,H,G),C.updateMultisampleRenderTarget(he),C.updateRenderTargetMipmap(he),rt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Ne=0,yt=N.length;Ne<yt;Ne++){const Ut=N[Ne],Ft=Ut.object,zn=Ut.geometry,St=Ut.material,ze=Ut.group;if(St.side===bn&&Ft.layers.test(G.layers)){const Xi=St.side;St.side=Ln,St.needsUpdate=!0,Fu(Ft,H,G,zn,St,ze),St.side=Xi,St.needsUpdate=!0,tt=!0}}tt===!0&&(C.updateMultisampleRenderTarget(he),C.updateRenderTargetMipmap(he))}_.setRenderTarget(De),_.setClearColor(X,Z),je!==void 0&&(G.viewport=je),_.toneMapping=Ue}function to(w,N,H){const G=N.isScene===!0?N.overrideMaterial:null;for(let F=0,he=w.length;F<he;F++){const Me=w[F],De=Me.object,Ue=Me.geometry,je=G===null?Me.material:G,tt=Me.group;De.layers.test(H.layers)&&Fu(De,N,H,Ue,je,tt)}}function Fu(w,N,H,G,F,he){w.onBeforeRender(_,N,H,G,F,he),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(_,N,H,G,w,he),F.transparent===!0&&F.side===bn&&F.forceSinglePass===!1?(F.side=Ln,F.needsUpdate=!0,_.renderBufferDirect(H,N,G,F,w,he),F.side=hs,F.needsUpdate=!0,_.renderBufferDirect(H,N,G,F,w,he),F.side=bn):_.renderBufferDirect(H,N,G,F,w,he),w.onAfterRender(_,N,H,G,F,he)}function no(w,N,H){N.isScene!==!0&&(N=Ce);const G=He.get(w),F=p.state.lights,he=p.state.shadowsArray,Me=F.state.version,De=Be.getParameters(w,F.state,he,N,H),Ue=Be.getProgramCacheKey(De);let je=G.programs;G.environment=w.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(w.isMeshStandardMaterial?O:M).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,je===void 0&&(w.addEventListener("dispose",et),je=new Map,G.programs=je);let tt=je.get(Ue);if(tt!==void 0){if(G.currentProgram===tt&&G.lightsStateVersion===Me)return Bu(w,De),tt}else De.uniforms=Be.getUniforms(w),w.onBeforeCompile(De,_),tt=Be.acquireProgram(De,Ue),je.set(Ue,tt),G.uniforms=De.uniforms;const Ne=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ne.clippingPlanes=ce.uniform),Bu(w,De),G.needsLights=Z0(w),G.lightsStateVersion=Me,G.needsLights&&(Ne.ambientLightColor.value=F.state.ambient,Ne.lightProbe.value=F.state.probe,Ne.directionalLights.value=F.state.directional,Ne.directionalLightShadows.value=F.state.directionalShadow,Ne.spotLights.value=F.state.spot,Ne.spotLightShadows.value=F.state.spotShadow,Ne.rectAreaLights.value=F.state.rectArea,Ne.ltc_1.value=F.state.rectAreaLTC1,Ne.ltc_2.value=F.state.rectAreaLTC2,Ne.pointLights.value=F.state.point,Ne.pointLightShadows.value=F.state.pointShadow,Ne.hemisphereLights.value=F.state.hemi,Ne.directionalShadowMap.value=F.state.directionalShadowMap,Ne.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ne.spotShadowMap.value=F.state.spotShadowMap,Ne.spotLightMatrix.value=F.state.spotLightMatrix,Ne.spotLightMap.value=F.state.spotLightMap,Ne.pointShadowMap.value=F.state.pointShadowMap,Ne.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=tt,G.uniformsList=null,tt}function Ou(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=Zo.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Bu(w,N){const H=He.get(w);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function j0(w,N,H,G,F){N.isScene!==!0&&(N=Ce),C.resetTextureUnits();const he=N.fog,Me=G.isMeshStandardMaterial?N.environment:null,De=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Bn,Ue=(G.isMeshStandardMaterial?O:M).get(G.envMap||Me),je=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,tt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ne=!!H.morphAttributes.position,yt=!!H.morphAttributes.normal,Ut=!!H.morphAttributes.color;let Ft=Rs;G.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ft=_.toneMapping);const zn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,St=zn!==void 0?zn.length:0,ze=He.get(G),Xi=p.state.lights;if(oe===!0&&(Le===!0||w!==b)){const ni=w===b&&G.id===S;ce.setState(G,w,ni)}let wt=!1;G.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Xi.state.version||ze.outputColorSpace!==De||F.isBatchedMesh&&ze.batching===!1||!F.isBatchedMesh&&ze.batching===!0||F.isBatchedMesh&&ze.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&ze.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&ze.instancing===!1||!F.isInstancedMesh&&ze.instancing===!0||F.isSkinnedMesh&&ze.skinning===!1||!F.isSkinnedMesh&&ze.skinning===!0||F.isInstancedMesh&&ze.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&ze.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&ze.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&ze.instancingMorph===!1&&F.morphTexture!==null||ze.envMap!==Ue||G.fog===!0&&ze.fog!==he||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ce.numPlanes||ze.numIntersection!==ce.numIntersection)||ze.vertexAlphas!==je||ze.vertexTangents!==tt||ze.morphTargets!==Ne||ze.morphNormals!==yt||ze.morphColors!==Ut||ze.toneMapping!==Ft||ze.morphTargetsCount!==St)&&(wt=!0):(wt=!0,ze.__version=G.version);let pi=ze.currentProgram;wt===!0&&(pi=no(G,N,F));let er=!1,Hn=!1,oa=!1;const Ot=pi.getUniforms(),Ei=ze.uniforms;if(Pe.useProgram(pi.program)&&(er=!0,Hn=!0,oa=!0),G.id!==S&&(S=G.id,Hn=!0),er||b!==w){Pe.buffers.depth.getReversed()?(ve.copy(w.projectionMatrix),tg(ve),ng(ve),Ot.setValue(D,"projectionMatrix",ve)):Ot.setValue(D,"projectionMatrix",w.projectionMatrix),Ot.setValue(D,"viewMatrix",w.matrixWorldInverse);const ms=Ot.map.cameraPosition;ms!==void 0&&ms.setValue(D,j.setFromMatrixPosition(w.matrixWorld)),at.logarithmicDepthBuffer&&Ot.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ot.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Hn=!0,oa=!0)}if(F.isSkinnedMesh){Ot.setOptional(D,F,"bindMatrix"),Ot.setOptional(D,F,"bindMatrixInverse");const ni=F.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),Ot.setValue(D,"boneTexture",ni.boneTexture,C))}F.isBatchedMesh&&(Ot.setOptional(D,F,"batchingTexture"),Ot.setValue(D,"batchingTexture",F._matricesTexture,C),Ot.setOptional(D,F,"batchingIdTexture"),Ot.setValue(D,"batchingIdTexture",F._indirectTexture,C),Ot.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&Ot.setValue(D,"batchingColorTexture",F._colorsTexture,C));const la=H.morphAttributes;if((la.position!==void 0||la.normal!==void 0||la.color!==void 0)&&Ke.update(F,H,pi),(Hn||ze.receiveShadow!==F.receiveShadow)&&(ze.receiveShadow=F.receiveShadow,Ot.setValue(D,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Ei.envMap.value=Ue,Ei.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(Ei.envMapIntensity.value=N.environmentIntensity),Hn&&(Ot.setValue(D,"toneMappingExposure",_.toneMappingExposure),ze.needsLights&&Y0(Ei,oa),he&&G.fog===!0&&_e.refreshFogUniforms(Ei,he),_e.refreshMaterialUniforms(Ei,G,V,te,p.state.transmissionRenderTarget[w.id]),Zo.upload(D,Ou(ze),Ei,C)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Zo.upload(D,Ou(ze),Ei,C),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ot.setValue(D,"center",F.center),Ot.setValue(D,"modelViewMatrix",F.modelViewMatrix),Ot.setValue(D,"normalMatrix",F.normalMatrix),Ot.setValue(D,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const ni=G.uniformsGroups;for(let ms=0,gs=ni.length;ms<gs;ms++){const zu=ni[ms];U.update(zu,pi),U.bind(zu,pi)}}return pi}function Y0(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Z0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,N,H){He.get(w.texture).__webglTexture=N,He.get(w.depthTexture).__webglTexture=H;const G=He.get(w);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){const H=He.get(w);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,H=0){L=w,E=N,R=H;let G=!0,F=null,he=!1,Me=!1;if(w){const Ue=He.get(w);if(Ue.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(D.FRAMEBUFFER,null),G=!1;else if(Ue.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(Ue.__hasExternalTextures)C.rebindTextures(w,He.get(w.texture).__webglTexture,He.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ne=w.depthTexture;if(Ue.__boundDepthTexture!==Ne){if(Ne!==null&&He.has(Ne)&&(w.width!==Ne.image.width||w.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const je=w.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Me=!0);const tt=He.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(tt[N])?F=tt[N][H]:F=tt[N],he=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?F=He.get(w).__webglMultisampledFramebuffer:Array.isArray(tt)?F=tt[H]:F=tt,k.copy(w.viewport),B.copy(w.scissor),z=w.scissorTest}else k.copy(Ie).multiplyScalar(V).floor(),B.copy(Qe).multiplyScalar(V).floor(),z=Mt;if(Pe.bindFramebuffer(D.FRAMEBUFFER,F)&&G&&Pe.drawBuffers(w,F),Pe.viewport(k),Pe.scissor(B),Pe.setScissorTest(z),he){const Ue=He.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ue.__webglTexture,H)}else if(Me){const Ue=He.get(w.texture),je=N||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.__webglTexture,H||0,je)}S=-1},this.readRenderTargetPixels=function(w,N,H,G,F,he,Me){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(De=De[Me]),De){Pe.bindFramebuffer(D.FRAMEBUFFER,De);try{const Ue=w.texture,je=Ue.format,tt=Ue.type;if(!at.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-G&&H>=0&&H<=w.height-F&&D.readPixels(N,H,G,F,ot.convert(je),ot.convert(tt),he)}finally{const Ue=L!==null?He.get(L).__webglFramebuffer:null;Pe.bindFramebuffer(D.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(w,N,H,G,F,he,Me){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(De=De[Me]),De){const Ue=w.texture,je=Ue.format,tt=Ue.type;if(!at.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-G&&H>=0&&H<=w.height-F){Pe.bindFramebuffer(D.FRAMEBUFFER,De);const Ne=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ne),D.bufferData(D.PIXEL_PACK_BUFFER,he.byteLength,D.STREAM_READ),D.readPixels(N,H,G,F,ot.convert(je),ot.convert(tt),0);const yt=L!==null?He.get(L).__webglFramebuffer:null;Pe.bindFramebuffer(D.FRAMEBUFFER,yt);const Ut=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await eg(D,Ut,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ne),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,he),D.deleteBuffer(Ne),D.deleteSync(Ut),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,H=0){w.isTexture!==!0&&(wa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);const G=Math.pow(2,-H),F=Math.floor(w.image.width*G),he=Math.floor(w.image.height*G),Me=N!==null?N.x:0,De=N!==null?N.y:0;C.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,Me,De,F,he),Pe.unbindTexture()},this.copyTextureToTexture=function(w,N,H=null,G=null,F=0){w.isTexture!==!0&&(wa("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1],N=arguments[2],F=arguments[3]||0,H=null);let he,Me,De,Ue,je,tt,Ne,yt,Ut;const Ft=w.isCompressedTexture?w.mipmaps[F]:w.image;H!==null?(he=H.max.x-H.min.x,Me=H.max.y-H.min.y,De=H.isBox3?H.max.z-H.min.z:1,Ue=H.min.x,je=H.min.y,tt=H.isBox3?H.min.z:0):(he=Ft.width,Me=Ft.height,De=Ft.depth||1,Ue=0,je=0,tt=0),G!==null?(Ne=G.x,yt=G.y,Ut=G.z):(Ne=0,yt=0,Ut=0);const zn=ot.convert(N.format),St=ot.convert(N.type);let ze;N.isData3DTexture?(C.setTexture3D(N,0),ze=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(C.setTexture2DArray(N,0),ze=D.TEXTURE_2D_ARRAY):(C.setTexture2D(N,0),ze=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const Xi=D.getParameter(D.UNPACK_ROW_LENGTH),wt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),pi=D.getParameter(D.UNPACK_SKIP_PIXELS),er=D.getParameter(D.UNPACK_SKIP_ROWS),Hn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ft.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ft.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ue),D.pixelStorei(D.UNPACK_SKIP_ROWS,je),D.pixelStorei(D.UNPACK_SKIP_IMAGES,tt);const oa=w.isDataArrayTexture||w.isData3DTexture,Ot=N.isDataArrayTexture||N.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Ei=He.get(w),la=He.get(N),ni=He.get(Ei.__renderTarget),ms=He.get(la.__renderTarget);Pe.bindFramebuffer(D.READ_FRAMEBUFFER,ni.__webglFramebuffer),Pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,ms.__webglFramebuffer);for(let gs=0;gs<De;gs++)oa&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.get(w).__webglTexture,F,tt+gs),w.isDepthTexture?(Ot&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.get(N).__webglTexture,F,Ut+gs),D.blitFramebuffer(Ue,je,he,Me,Ne,yt,he,Me,D.DEPTH_BUFFER_BIT,D.NEAREST)):Ot?D.copyTexSubImage3D(ze,F,Ne,yt,Ut+gs,Ue,je,he,Me):D.copyTexSubImage2D(ze,F,Ne,yt,Ut+gs,Ue,je,he,Me);Pe.bindFramebuffer(D.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ot?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(ze,F,Ne,yt,Ut,he,Me,De,zn,St,Ft.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(ze,F,Ne,yt,Ut,he,Me,De,zn,Ft.data):D.texSubImage3D(ze,F,Ne,yt,Ut,he,Me,De,zn,St,Ft):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,F,Ne,yt,he,Me,zn,St,Ft.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,F,Ne,yt,Ft.width,Ft.height,zn,Ft.data):D.texSubImage2D(D.TEXTURE_2D,F,Ne,yt,he,Me,zn,St,Ft);D.pixelStorei(D.UNPACK_ROW_LENGTH,Xi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,wt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,pi),D.pixelStorei(D.UNPACK_SKIP_ROWS,er),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Hn),F===0&&N.generateMipmaps&&D.generateMipmap(ze),Pe.unbindTexture()},this.copyTextureToTexture3D=function(w,N,H=null,G=null,F=0){return w.isTexture!==!0&&(wa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,w=arguments[2],N=arguments[3],F=arguments[4]||0),wa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,H,G,F)},this.initRenderTarget=function(w){He.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),Pe.unbindTexture()},this.resetState=function(){E=0,R=0,L=null,Pe.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}class Jh{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new de(e),this.near=t,this.far=n}clone(){return new Jh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Qh extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Fp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fh,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const kn=new A;class Ga{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array),r=It(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ga(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gh extends Ai{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new de(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let mr;const fa=new A,gr=new A,vr=new A,xr=new le,pa=new le,Op=new We,wo=new A,ma=new A,To=new A,Od=new le,rc=new le,Bd=new le;class zd extends zt{constructor(e=new gh){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new Nt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fp(t,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Ga(n,3,0,!1)),mr.setAttribute("uv",new Ga(n,2,3,!1))}this.geometry=mr,this.material=e,this.center=new le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),Op.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-vr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Ao(wo.set(-.5,-.5,0),vr,a,gr,s,r),Ao(ma.set(.5,-.5,0),vr,a,gr,s,r),Ao(To.set(.5,.5,0),vr,a,gr,s,r),Od.set(0,0),rc.set(1,0),Bd.set(1,1);let o=e.ray.intersectTriangle(wo,ma,To,!1,fa);if(o===null&&(Ao(ma.set(-.5,.5,0),vr,a,gr,s,r),rc.set(0,1),o=e.ray.intersectTriangle(wo,To,ma,!1,fa),o===null))return;const l=e.ray.origin.distanceTo(fa);l<e.near||l>e.far||t.push({distance:l,point:fa.clone(),uv:li.getInterpolation(fa,wo,ma,To,Od,rc,Bd,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ao(i,e,t,n,s,r){xr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(pa.x=r*xr.x-s*xr.y,pa.y=s*xr.x+r*xr.y):pa.copy(xr),i.copy(e),i.x+=pa.x,i.y+=pa.y,i.applyMatrix4(Op)}const Hd=new A,Gd=new bt,Vd=new bt,hy=new A,Wd=new We,Eo=new A,ac=new Hi,$d=new We,oc=new Ya;class uy extends we{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wu,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eo),this.boundingBox.expandByPoint(Eo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eo),this.boundingSphere.expandByPoint(Eo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ac.copy(this.boundingSphere),ac.applyMatrix4(s),e.ray.intersectsSphere(ac)!==!1&&($d.copy(s).invert(),oc.copy(e.ray).applyMatrix4($d),!(this.boundingBox!==null&&oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,oc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Gd.fromBufferAttribute(s.attributes.skinIndex,e),Vd.fromBufferAttribute(s.attributes.skinWeight,e),Hd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Vd.getComponent(r);if(a!==0){const o=Gd.getComponent(r);Wd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(hy.copy(Hd).applyMatrix4(Wd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Bp extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zp extends mn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=On,h=On,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Xd=new We,dy=new We;class eu{constructor(e=[],t=[]){this.uuid=Ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:dy;Xd.multiplyMatrices(o,t[r]),Xd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new eu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new zp(t,e,e,hi,bi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Bp),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class ll extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const _r=new We,qd=new We,Co=[],Kd=new zi,fy=new We,ga=new we,va=new Hi;class Bi extends we{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ll(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fy)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),Kd.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(Kd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),va.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(n),e.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),qd.multiplyMatrices(n,_r),ga.matrixWorld=qd,ga.raycast(e,Co);for(let a=0,o=Co.length;a<o;a++){const l=Co[a];l.instanceId=r,l.object=this,t.push(l)}Co.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ll(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zp(new Float32Array(s*this.count),s,this.count,Gh,bi));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class tu extends Ai{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const cl=new A,hl=new A,jd=new We,xa=new Ya,Ro=new Hi,lc=new A,Yd=new A;class wl extends zt{constructor(e=new Nt,t=new tu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)cl.fromBufferAttribute(t,s-1),hl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=cl.distanceTo(hl);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,e.ray.intersectsSphere(Ro)===!1)return;jd.copy(s).invert(),xa.copy(e.ray).applyMatrix4(jd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),x=h.getX(v+1),y=Po(this,e,xa,l,p,x);y&&t.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=Po(this,e,xa,l,v,m);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){const p=Po(this,e,xa,l,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=Po(this,e,xa,l,g-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Po(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(cl.fromBufferAttribute(a,s),hl.fromBufferAttribute(a,r),t.distanceSqToSegment(cl,hl,lc,Yd)>n)return;lc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(lc);if(!(l<e.near||l>e.far))return{distance:l,point:Yd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Zd=new A,Jd=new A;class py extends wl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Zd.fromBufferAttribute(t,s),Jd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zd.distanceTo(Jd);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class my extends wl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Hp extends Ai{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Qd=new We,vh=new Ya,Io=new Hi,Lo=new A;class Tl extends zt{constructor(e=new Nt,t=new Hp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;Qd.copy(s).invert(),vh.copy(e.ray).applyMatrix4(Qd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);Lo.fromBufferAttribute(u,m),ef(Lo,m,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)Lo.fromBufferAttribute(u,g),ef(Lo,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ef(i,e,t,n,s,r,a){const o=vh.distanceSqToPoint(i);if(o<t){const l=new A;vh.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Za extends mn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new A,s=[],r=[],a=[],o=new A,l=new We;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(pn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(pn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class nu extends Gi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class gy extends nu{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function iu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const ko=new A,cc=new iu,hc=new iu,uc=new iu;class vy extends Gi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ko.subVectors(s[0],s[1]).add(s[0]),c=ko);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ko),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),cc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),hc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),uc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),hc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),uc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(cc.calc(l),hc.calc(l),uc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function tf(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function xy(i,e){const t=1-i;return t*t*e}function _y(i,e){return 2*(1-i)*i*e}function yy(i,e){return i*i*e}function ka(i,e,t,n){return xy(i,e)+_y(i,t)+yy(i,n)}function My(i,e){const t=1-i;return t*t*t*e}function by(i,e){const t=1-i;return 3*t*t*i*e}function Sy(i,e){return 3*(1-i)*i*i*e}function wy(i,e){return i*i*i*e}function Da(i,e,t,n,s){return My(i,e)+by(i,t)+Sy(i,n)+wy(i,s)}class Gp extends Gi{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Da(e,s.x,r.x,a.x,o.x),Da(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ty extends Gi{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Da(e,s.x,r.x,a.x,o.x),Da(e,s.y,r.y,a.y,o.y),Da(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vp extends Gi{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ay extends Gi{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wp extends Gi{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ka(e,s.x,r.x,a.x),ka(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ey extends Gi{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ka(e,s.x,r.x,a.x),ka(e,s.y,r.y,a.y),ka(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $p extends Gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(tf(o,l.x,c.x,h.x,u.x),tf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new le().fromArray(s))}return this}}var nf=Object.freeze({__proto__:null,ArcCurve:gy,CatmullRomCurve3:vy,CubicBezierCurve:Gp,CubicBezierCurve3:Ty,EllipseCurve:nu,LineCurve:Vp,LineCurve3:Ay,QuadraticBezierCurve:Wp,QuadraticBezierCurve3:Ey,SplineCurve:$p});class Cy extends Gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nf[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new nf[s.type]().fromJSON(s))}return this}}class Ry extends Cy{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Vp(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Wp(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Gp(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new $p(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new nu(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class su extends Nt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=pn(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new A,d=new le,f=new A,g=new A,v=new A;let m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=t;x++){const y=n+x*h*s,_=Math.sin(y),P=Math.cos(y);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*_,u.y=e[E].y,u.z=e[E].x*P,a.push(u.x,u.y,u.z),d.x=x/t,d.y=E/(e.length-1),o.push(d.x,d.y);const R=l[3*E+0]*_,L=l[3*E+1],S=l[3*E+0]*P;c.push(R,L,S)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){const _=y+x*e.length,P=_,E=_+e.length,R=_+e.length+1,L=_+1;r.push(P,E,L),r.push(R,L,E)}this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("uv",new vt(o,2)),this.setAttribute("normal",new vt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new su(e.points,e.segments,e.phiStart,e.phiLength)}}class ru extends su{constructor(e=1,t=1,n=4,s=8){const r=new Ry;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new ru(e.radius,e.length,e.capSegments,e.radialSegments)}}class Va extends Nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new A,h=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Je extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function x(){const _=new A,P=new A;let E=0;const R=(t-e)/n;for(let L=0;L<=r;L++){const S=[],b=L/r,k=b*(t-e)+e;for(let B=0;B<=s;B++){const z=B/s,X=z*l+o,Z=Math.sin(X),$=Math.cos(X);P.x=k*Z,P.y=-b*n+m,P.z=k*$,u.push(P.x,P.y,P.z),_.set(Z,R,$).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-b),S.push(g++)}v.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){const b=v[S][L],k=v[S+1][L],B=v[S+1][L+1],z=v[S][L+1];(e>0||S!==0)&&(h.push(b,k,z),E+=3),(t>0||S!==r-1)&&(h.push(k,B,z),E+=3)}c.addGroup(p,E,0),p+=E}function y(_){const P=g,E=new le,R=new A;let L=0;const S=_===!0?e:t,b=_===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;const k=g;for(let B=0;B<=s;B++){const X=B/s*l+o,Z=Math.cos(X),$=Math.sin(X);R.x=S*$,R.y=m*b,R.z=S*Z,u.push(R.x,R.y,R.z),d.push(0,b,0),E.x=Z*.5+.5,E.y=$*.5*b+.5,f.push(E.x,E.y),g++}for(let B=0;B<s;B++){const z=P+B,X=k+B;_===!0?h.push(X,X+1,z):h.push(X+1,X,z),L+=3}c.addGroup(p,L,_===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Je(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _i extends Je{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new _i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ja extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new A,_=new A,P=new A;for(let E=0;E<t.length;E+=3)f(t[E+0],y),f(t[E+1],_),f(t[E+2],P),l(y,_,P,x)}function l(x,y,_,P){const E=P+1,R=[];for(let L=0;L<=E;L++){R[L]=[];const S=x.clone().lerp(_,L/E),b=y.clone().lerp(_,L/E),k=E-L;for(let B=0;B<=k;B++)B===0&&L===E?R[L][B]=S:R[L][B]=S.clone().lerp(b,B/k)}for(let L=0;L<E;L++)for(let S=0;S<2*(E-L)-1;S++){const b=Math.floor(S/2);S%2===0?(d(R[L][b+1]),d(R[L+1][b]),d(R[L][b])):(d(R[L][b+1]),d(R[L+1][b+1]),d(R[L+1][b]))}}function c(x){const y=new A;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const x=new A;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const _=m(x)/2/Math.PI+.5,P=p(x)/Math.PI+.5;a.push(_,1-P)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){const y=a[x+0],_=a[x+2],P=a[x+4],E=Math.max(y,_,P),R=Math.min(y,_,P);E>.9&&R<.1&&(y<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),P<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,y){const _=x*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){const x=new A,y=new A,_=new A,P=new A,E=new le,R=new le,L=new le;for(let S=0,b=0;S<r.length;S+=9,b+=6){x.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),E.set(a[b+0],a[b+1]),R.set(a[b+2],a[b+3]),L.set(a[b+4],a[b+5]),P.copy(x).add(y).add(_).divideScalar(3);const k=m(P);v(E,b+0,x,k),v(R,b+2,y,k),v(L,b+4,_,k)}}function v(x,y,_,P){P<0&&x.x===1&&(a[y]=x.x-1),_.x===0&&_.z===0&&(a[y]=P/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.vertices,e.indices,e.radius,e.details)}}class Al extends Ja{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Al(e.radius,e.detail)}}class ta extends Ja{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ta(e.radius,e.detail)}}class au extends Ja{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new au(e.radius,e.detail)}}class Wa extends Nt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/s,f=new A,g=new le;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const x=p+m,y=x,_=x+n+1,P=x+n+2,E=x+1;o.push(y,_,E),o.push(_,P,E)}}this.setIndex(o),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class an extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new A,d=new A,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let _=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let P=0;P<=t;P++){const E=P/t;u.x=-e*Math.cos(s+E*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+E*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+_,1-y),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const y=h[p][x+1],_=h[p][x],P=h[p+1][x],E=h[p+1][x+1];(p!==0||a>0)&&f.push(y,_,E),(p!==n-1||l<Math.PI)&&f.push(_,P,E)}this.setIndex(f),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ii extends Nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new A,u=new A,d=new A;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,x=(s+1)*f+g;a.push(v,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Py extends Ct{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Et extends Ai{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_p,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vi extends Et{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function Do(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Iy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ly(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function sf(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Xp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Qa{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class ky extends Qa{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tr,endingEnd:Tr}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ar:r=e,o=2*t-n;break;case al:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ar:a=e,l=2*n-t;break;case al:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*v+.5*g,_=f*m-f*v;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+x*a[c+P]+y*a[l+P]+_*a[u+P];return r}}class qp extends Qa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}}class Dy extends Qa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Wi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ky(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ba:t=this.InterpolantFactoryMethodDiscrete;break;case za:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ba;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Iy(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=za;class na extends Wi{constructor(e,t,n){super(e,t,n)}}na.prototype.ValueTypeName="bool";na.prototype.ValueBufferType=Array;na.prototype.DefaultInterpolation=Ba;na.prototype.InterpolantFactoryMethodLinear=void 0;na.prototype.InterpolantFactoryMethodSmooth=void 0;class Kp extends Wi{}Kp.prototype.ValueTypeName="color";class $r extends Wi{}$r.prototype.ValueTypeName="number";class Uy extends Qa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Xr extends Wi{InterpolantFactoryMethodLinear(e){return new Uy(this.times,this.values,this.getValueSize(),e)}}Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;class ia extends Wi{constructor(e,t,n){super(e,t,n)}}ia.prototype.ValueTypeName="string";ia.prototype.ValueBufferType=Array;ia.prototype.DefaultInterpolation=Ba;ia.prototype.InterpolantFactoryMethodLinear=void 0;ia.prototype.InterpolantFactoryMethodSmooth=void 0;class qr extends Wi{}qr.prototype.ValueTypeName="vector";class xh{constructor(e="",t=-1,n=[],s=qh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ti(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Fy(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Wi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=Ly(l);l=sf(l,1,h),c=sf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new $r(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=s[u];d||(s[u]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,v){if(f.length!==0){const m=[],p=[];Xp(f,m,p,g),m.length!==0&&v.push(new u(d,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let x=0;x!==d[g].morphTargets.length;++x){const y=d[g];m.push(y.time),p.push(y.morphTarget===v?1:0)}s.push(new $r(".morphTargetInfluence["+v+"]",m,p))}l=f.length*a}else{const f=".bones["+t[u].name+"]";n(qr,f+".position",d,"pos",s),n(Xr,f+".quaternion",d,"rot",s),n(qr,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Ny(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $r;case"vector":case"vector2":case"vector3":case"vector4":return qr;case"color":return Kp;case"quaternion":return Xr;case"bool":case"boolean":return na;case"string":return ia}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Fy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Ny(i.type);if(i.times===void 0){const t=[],n=[];Xp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Cs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Oy{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const By=new Oy;class sa{constructor(e){this.manager=e!==void 0?e:By,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}sa.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ji={};class zy extends Error{constructor(e,t){super(e),this.response=t}}class jp extends sa{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Cs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ji[e]!==void 0){Ji[e].push({onLoad:t,onProgress:n,onError:s});return}Ji[e]=[],Ji[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Ji[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){x();function x(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{v+=_.byteLength;const P=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let E=0,R=h.length;E<R;E++){const L=h[E];L.onProgress&&L.onProgress(P)}p.enqueue(_),x()}},y=>{p.error(y)})}}});return new Response(m)}else throw new zy(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Cs.add(e,c);const h=Ji[e];delete Ji[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Ji[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ji[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Hy extends sa{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Cs.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=Ha("img");function l(){h(),Cs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class Yp extends sa{constructor(e){super(e)}load(e,t,n,s){const r=new mn,a=new Hy(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class El extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Zp extends El{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const dc=new We,rf=new A,af=new A;class ou{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yh,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(rf),af.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(af),t.updateMatrixWorld(),dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Gy extends ou{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Jp extends El{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Gy}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const of=new We,_a=new A,fc=new A;class Vy extends ou{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_a.setFromMatrixPosition(e.matrixWorld),n.position.copy(_a),fc.copy(n.position),fc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(fc),n.updateMatrixWorld(),s.makeTranslation(-_a.x,-_a.y,-_a.z),of.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of)}}class lu extends El{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Wy extends ou{constructor(){super(new bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ul extends El{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Wy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ua{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class $y extends sa{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Cs.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Cs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Cs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Cs.add(e,l),r.manager.itemStart(e)}}class Qp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=lf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function lf(){return performance.now()}class Xy{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){wn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const a=this._workIndex*r;wn.multiplyQuaternionsFlat(e,a,e,t,e,n),wn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*s}}}const cu="\\[\\]\\.:\\/",qy=new RegExp("["+cu+"]","g"),hu="[^"+cu+"]",Ky="[^"+cu.replace("\\.","")+"]",jy=/((?:WC+[\/:])*)/.source.replace("WC",hu),Yy=/(WCOD+)?/.source.replace("WCOD",Ky),Zy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),Jy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),Qy=new RegExp("^"+jy+Yy+Zy+Jy+"$"),eM=["material","materials","bones","map"];class tM{constructor(e,t,n){const s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class At{constructor(e,t,n){this.path=t,this.parsedPath=n||At.parseTrackName(t),this.node=At.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new At.Composite(e,t,n):new At(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qy,"")}static parseTrackName(e){const t=Qy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);eM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=At.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}At.Composite=tM;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class nM{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Tr,endingEnd:Tr};for(let c=0;c!==a;++c){const h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=bm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case wm:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case qh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const a=n===Sm;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Xh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=Ar,s.endingEnd=Ar):(e?s.endingStart=this.zeroSlopeAtStart?Ar:Tr:s.endingStart=al,t?s.endingEnd=this.zeroSlopeAtEnd?Ar:Tr:s.endingEnd=al)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const iM=new Float32Array(1);class sM extends Js{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const d=s[u],f=d.name;let g=h[f];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const v=t&&t._propertyBindings[u].binding.parsedPath;g=new Xy(At.create(n,f,v),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new qp(new Float32Array(2),new Float32Array(2),1,iM),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?xh.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=qh),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new nM(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?xh.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const cf=new We;class rM{constructor(e,t,n=0,s=1/0){this.ray=new Ya(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new jh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cf),this}intersectObject(e,t=!0,n=[]){return _h(e,this,n,t),n.sort(hf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)_h(e[s],this,n,t);return n.sort(hf),n}}function hf(i,e){return i.distance-e.distance}function _h(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)_h(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oh);const e0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ra{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const aM=new bl(-1,1,1,-1,0,1);class oM extends Nt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}}const lM=new oM;class uu{constructor(e){this._mesh=new we(lM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,aM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class yh extends ra{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ct?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Wr.clone(e.uniforms),this.material=new Ct({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new uu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class uf extends ra{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class cM extends ra{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class hM{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new di(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yh(e0),this.copyPass.material.blending=os,this.clock=new Qp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}uf!==void 0&&(a instanceof uf?n=!0:a instanceof cM&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class uM extends ra{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new de}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const dM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new de(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Kr extends ra{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new de(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new di(r,a,{type:Fi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new di(r,a,{type:Fi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new di(r,a,{type:Fi});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=dM;this.highPassUniforms=Wr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ct({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=e0;this.copyUniforms=Wr.clone(h.uniforms),this.blendMaterial=new Ct({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:on,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new de,this.oldClearAlpha=1,this.basic=new Wt,this.fsQuad=new uu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Kr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Kr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Ct({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Ct({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Kr.BlurDirectionX=new le(1,0);Kr.BlurDirectionY=new le(0,1);const fM={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class pM extends ra{constructor(){super();const e=fM;this.uniforms=Wr.clone(e.uniforms),this.material=new Py({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new uu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===Pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===np?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ip?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===sp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ap&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const st=new URLSearchParams(location.search).get("lang")==="en"?"en":"tr",T=(i,e)=>st==="tr"?i:e,ut={piyade:{tr:"Piyade",en:"Infantry",beats:"sok",hp:260,dmg:30,cd:1,range:1,speed:2.4,armor:2,cost:3,count:3},nisanci:{tr:"Nişancı",en:"Ranged",beats:"piyade",hp:150,dmg:26,cd:1.3,range:7,speed:2.3,armor:0,cost:3,count:2},sok:{tr:"Akıncı",en:"Shock",beats:"nisanci",hp:720,dmg:62,cd:1.3,range:1.3,speed:3.4,armor:2,cost:4,count:1},parali:{tr:"Paralı",en:"Mercenary",beats:null,hp:1250,dmg:95,cd:1.5,range:1.4,speed:2.6,armor:4,cost:5,count:1}},mM=1.5,gM=.75,vM=1.25,Di=["piyade","nisanci","sok","parali","spell"],mt={kok:{name:["Kök Klanı","Root Clan"],era:["Taş Çağı","Stone Age"],color:13666874,css:"#d08a3a",beats:"vael",trait:["Kalabalık: mangalar +1 asker","Numbers: squads +1 soldier"],vs:["Vael avcısı (+%25)","Hunts the Vael (+25%)"],units:{piyade:{name:["Mağara Savaşçısı","Cave Warrior"],model:"Caveman",right:"axe_1handed",atk:"Melee_1H_Attack_Chop"},nisanci:{name:["Balta Atıcı","Axe Thrower"],model:"OrcRaider",right:"Orc_Axe",atk:"Throw",proj:"axe"},sok:{name:["Ork Zorba","Orc Brute"],model:"OrcBrute",right:"axe_2handed",atk:"Melee_2H_Attack_Chop",idle:"Melee_2H_Idle"},parali:{name:["Kuzey Barbarı","Northern Barbarian"],from:["Demir Çağı","Iron Age"],model:"Barbarian",right:"axe_2handed",atk:"Melee_2H_Attack_Spin",idle:"Melee_2H_Idle"}}},demir:{name:["Demir Hanlık","Iron Khanate"],era:["Ortaçağ","Middle Ages"],color:12729138,css:"#c23b32",beats:"yildiz",trait:["Zırhlı: tüm birlikler +3 zırh","Armored: all units +3 armor"],vs:["Yıldız Kolordusu’nu yakın dövüşte ezer (+%25)","Crushes the Star Corps up close (+25%)"],units:{piyade:{name:["Kalkanlı Şövalye","Shield Knight"],model:"Knight",right:"sword_1handed",left:"shield_round_color",atk:"Melee_1H_Attack_Slice_Diagonal"},nisanci:{name:["Okçu","Archer"],model:"Ranger",left:"bow_withString",atk:"Ranged_Bow_Release",idle:"Ranged_Bow_Idle",proj:"arrow"},sok:{name:["Kara Şövalye","Black Knight"],model:"BlackKnight",right:"sword_1handed",atk:"Melee_1H_Attack_Chop"},parali:{name:["Gölge Ninja","Shadow Ninja"],from:["Feodal Japonya","Feudal Japan"],model:"Ninja",right:"dagger",left:"dagger",atk:"Melee_Dualwield_Attack_Slice",speedK:1.25}}},yildiz:{name:["Yıldız Kolordusu","Star Corps"],era:["Gelecek","Future"],color:3843839,css:"#3aa6ff",beats:"gunes",trait:["Ateş gücü: menzil +%30, hasar +%10","Firepower: +30% range, +10% damage"],vs:["Lazerleri bronz kalkanları deler (+%25)","Lasers pierce bronze shields (+25%)"],units:{piyade:{name:["Uzay Korucusu","Space Ranger"],model:"SpaceRanger",right:"shotgun",atk:"Ranged_2H_Shoot",idle:"Ranged_2H_Aiming",proj:"bolt",rangeOverride:3.4},nisanci:{name:["Keskin Nişancı","Marksman"],model:"Marksman",right:"Marksman_Rifle",atk:"Ranged_2H_Shoot",idle:"Ranged_2H_Aiming",proj:"bolt"},sok:{name:["Savaş Robotu","Combat Mech"],model:"CombatMech",right:"CombatMech_Minigun",atk:"Ranged_2H_Shooting",proj:"bolt",rangeOverride:3.6},parali:{name:["Buhar Devi","Steam Clanker"],from:["Sanayi Çağı","Industrial Age"],model:"Clanker",atk:"Melee_Unarmed_Attack_Punch_A",idle:"Melee_Unarmed_Idle"}}},vael:{name:["Vael Sürüsü","Vael Swarm"],era:["Uzaylı","Alien"],color:10509311,css:"#a05bff",beats:"demir",trait:["Canlı doku: can yeniler, %10 hızlı","Living tissue: regenerates, 10% faster"],vs:["Asidi Demir zırhı eritir (+%25)","Acid melts Iron armor (+25%)"],units:{piyade:{name:["Bitki Savaşçısı","Plant Warrior"],model:"PlantWarrior",right:"staff",atk:"Melee_2H_Attack_Slice",idle:"Melee_2H_Idle"},nisanci:{name:["Kırık Büyücüsü","Rift Caster"],model:"Tiefling",atk:"Ranged_Magic_Shoot",idle:"Idle_A",proj:"orb"},sok:{name:["Canavar","Monstrosity"],model:"Monstrosity",atk:"Melee_Unarmed_Attack_Punch_A",idle:"Melee_Unarmed_Idle"},parali:{name:["Buz Devi","Frost Golem"],from:["Buz Çağı","Ice Age"],model:"FrostGolem",atk:"Melee_Unarmed_Attack_Punch_A",idle:"Melee_Unarmed_Idle"}}},gunes:{name:["Güneş Hanedanı","Sun Dynasty"],era:["Antik Çağ","Antiquity"],color:3065014,css:"#2ec4b6",beats:"kok",isNew:!0,trait:["Güneş enerjisi: enerji %15 hızlı dolar","Solar power: energy refills 15% faster"],vs:["Medeniyet, ilkel klanı dize getirir (+%25)","Civilization humbles the primal clan (+25%)"],units:{piyade:{name:["Tunç Lejyoner","Bronze Legionary"],model:"Knight",right:"sword_1handed",left:"shield_round_color",atk:"Melee_1H_Attack_Stab",tint:15909498},nisanci:{name:["Güneş Kâhini","Sun Oracle"],model:"Tiefling",atk:"Ranged_Magic_Shoot",idle:"Idle_A",proj:"sun",tint:16769696},sok:{name:["Altın Muhafız","Golden Guard"],model:"BlackKnight",right:"axe_2handed",atk:"Melee_2H_Attack_Chop",idle:"Melee_2H_Idle",tint:16764778},parali:{name:["Kum Golemi","Sand Golem"],from:["Kayıp Çöl","Lost Desert"],model:"FrostGolem",atk:"Melee_Unarmed_Attack_Punch_A",idle:"Melee_Unarmed_Idle",tint:15251568}}}},Pn=Object.keys(mt),cn={barbar:{home:"kok",rar:1,css:"#d08a3a",color:13666874,...mt.kok.units.parali,wpn:["swingHeavy","chop","blunt"],ab:["Savurma: vuruşu yanındaki düşmanlara da %50 işler","Cleave: hits also deal 50% to nearby foes"],cleave:.5,k:{dmg:1}},ninja:{home:"demir",rar:1,css:"#c23b32",color:12729138,...mt.demir.units.parali,wpn:["swing","slash","metal"],ab:["Gölge adım: çok hızlı, seri saldırır; canı az","Shadow step: very fast, rapid strikes, low HP"],k:{hp:.78,cd:.55,dmg:.88,speed:1.15}},buhar:{home:"yildiz",rar:1,css:"#3aa6ff",color:3843839,...mt.yildiz.units.parali,wpn:["swingHeavy","punchMetal","blunt"],ab:["Kuşatma: kalelere 2 kat hasar, çok dayanıklı","Siege: double damage to forts, very tough"],siege:2,k:{hp:1.18,dmg:.82,speed:.92}},buz:{home:"vael",rar:1,css:"#a05bff",color:10509311,...mt.vael.units.parali,wpn:["swingHeavy","ice","ice"],ab:["Dondurma: vurduğu düşmanı ve yanındakileri 2,5 sn yavaşlatır","Frostbite: slows its target and those nearby for 2.5 s"],chill:2.5,k:{hp:1.12,dmg:1}},golem:{home:"gunes",rar:1,css:"#2ec4b6",color:3065014,...mt.gunes.units.parali,wpn:["swingHeavy","thud","blunt"],ab:["Kadim güç: verdiği hasarın %40’ı kadar iyileşir","Ancient power: heals for 40% of the damage it deals"],drain:.4,k:{hp:1.05,dmg:.95}},muhendis:{home:null,rar:2,css:"#f0b23a",color:15774266,name:["Usta Mühendis","Master Engineer"],from:["Sanayi Çağı","Industrial Age"],model:"Engineer",atk:"Throw",proj:"bomb",wpn:["throw","bomb","blunt"],rangeOverride:6.5,ab:["Bomba: 6,5 m menzil, isabet ettiği yerde alan hasarı","Bombs: 6.5 m range, area damage on impact"],splash:2.2,k:{hp:.85,dmg:1,cd:1.05}}},Cr=Object.keys(cn),dl=i=>Cr.find(e=>cn[e].home===i),t0=[null,["Nadir","Rare"],["Destansı","Epic"]],n0={kok:{tr:"Kalabalık: piyade ve nişancı mangaları +1 asker",en:"Numbers: infantry and ranged squads +1 soldier",size:1},demir:{tr:"Zırhlı: tüm birlikler +3 zırh",en:"Armored: all units +3 armor",armor:3},yildiz:{tr:"Ateş gücü: menzil +%30, hasar +%10",en:"Firepower: +30% range, +10% damage",range:1.3,dmg:1.1},vael:{tr:"Canlı doku: saniyede can yeniler, %10 hızlı",en:"Living tissue: regenerates, 10% faster",regen:.012,speed:1.1},gunes:{tr:"Güneş enerjisi: enerji %15 hızlı dolar",en:"Solar power: energy refills 15% faster",energy:1.15}},ti={kok:{home:"kok",rar:1,name:["Kaya Yağmuru","Boulder Storm"],radius:3.4,dmg:300,hits:1,delay:.9,color:13666874,kind:"boulder"},demir:{home:"demir",rar:1,name:["Ok Yağmuru","Arrow Storm"],radius:3.8,dmg:110,hits:3,delay:.7,color:16765562,kind:"arrows"},yildiz:{home:"yildiz",rar:1,name:["Yörünge Lazeri","Orbital Lance"],radius:3,dmg:340,hits:1,delay:1.1,color:7327999,kind:"laser"},vael:{home:"vael",rar:1,name:["Asit Sürüsü","Acid Swarm"],radius:3.8,dmg:80,hits:4,delay:.5,color:10354522,kind:"acid",slow:.5},gunes:{home:"gunes",rar:1,name:["Güneş Sütunu","Sun Pillar"],radius:3.5,dmg:170,hits:2,delay:.8,color:16765530,kind:"sun",blind:2.5,desc:["Gökten altın bir ışık sütunu iner: iki kez yakar, düşmanları 2,5 sn kör eder (hasarları %40 düşer).","A golden pillar of light descends: burns twice and blinds enemies for 2.5 s (40% less damage)."]},donma:{home:null,rar:1,name:["Zaman Donması","Time Freeze"],radius:3.8,dmg:260,hits:1,delay:.35,color:10479871,kind:"freeze",freeze:3.2,desc:["Alandaki düşmanları 3,2 sn dondurur: ne yürür ne vurur, aldıkları hasar %30 artar. Kuleyi de susturur.","Freezes enemies for 3.2 s: no moving, no attacking, and they take 30% more damage. Silences towers too."]},sifa:{home:null,rar:1,name:["Şifa Pınarı","Healing Spring"],radius:4.2,dmg:0,heal:200,hits:3,delay:.3,color:8257456,kind:"heal",ally:!0,desc:["Kendi askerlerini üç dalgada iyileştirir.","Heals your own troops in three waves."]},simsek:{home:null,rar:2,name:["Zincir Şimşek","Chain Lightning"],radius:7,dmg:330,hits:1,jumps:6,delay:.25,color:12101887,kind:"chain",desc:["Altı düşmana kadar sekip her birini çarpar.","Jumps between up to six enemies, striking each one."]}},Cl=4,Mh=.35,br=Object.keys(ti),Si={w:30,fortZ:21,deployZ:4,riftR:4.6},du={time:180,overtime:60,eMax:10,eStart:6,eRegen:1/2.4,eRegenOT:2/2.4,fortHP:2600,fortRange:8,fortDmg:46,fortCd:1,fortRadius:3.4,surgeFill:12,surgeTime:10,surgeDmg:1.3},xM=.08,fl=9,pl=i=>[0,60,120,220,380,600,900,1300,1800][i]??99999,i0=(i,e,t)=>e==="parali"&&t&&cn[t]?cn[t]:mt[i].units[e];function jr(i,e,t=1,n=null){var h;const s=ut[e],r=n0[i],a=i0(i,e,n),o=e==="parali"&&n&&((h=cn[n])==null?void 0:h.k)||{},l=1+(t-1)*xM;let c=a.rangeOverride??s.range;return(s.range>3||a.rangeOverride)&&(c*=r.range||1),{hp:Math.round(s.hp*l*(o.hp||1)),dmg:s.dmg*l*(r.dmg||1)*(a.dmgK||1)*(o.dmg||1),cd:s.cd*(a.cdK||1)*(o.cd||1),range:c,speed:s.speed*(r.speed||1)*(a.speedK||1)*(o.speed||1),armor:s.armor+(r.armor||0),regen:(r.regen||0)*s.hp*l*(o.hp||1),cost:s.cost,count:s.count+((e==="piyade"||e==="nisanci")&&r.size||0)}}function bh(i,e,t,n){var r,a;let s=1;return(r=ut[e])!=null&&r.beats&&ut[e].beats===n?s*=mM:(a=ut[n])!=null&&a.beats&&ut[n].beats===e&&(s*=gM),mt[i].beats===t&&(s*=vM),s}const ds=[{min:0,tr:"Taş Çağı",en:"Stone Age",c:"#b08a60",ai:1},{min:300,tr:"Tunç Çağı",en:"Bronze Age",c:"#d0884a",ai:2},{min:700,tr:"Demir Çağı",en:"Iron Age",c:"#9fb0c0",ai:3},{min:1200,tr:"Sanayi Çağı",en:"Industrial Age",c:"#e0b040",ai:4},{min:1800,tr:"Yıldız Çağı",en:"Star Age",c:"#5ac8ff",ai:6},{min:2600,tr:"Kırık Efsanesi",en:"Rift Legend",c:"#c08bff",ai:8}],_M=i=>{let e=0;return ds.forEach((t,n)=>{i>=t.min&&(e=n)}),e};function Rl(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Nt;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=df(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);const g=df(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function df(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Lt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function ff(i,e){if(e===Tm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===dh||e===xp){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===dh)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class yM extends sa{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new TM(t)}),this.register(function(t){return new AM(t)}),this.register(function(t){return new UM(t)}),this.register(function(t){return new NM(t)}),this.register(function(t){return new FM(t)}),this.register(function(t){return new CM(t)}),this.register(function(t){return new RM(t)}),this.register(function(t){return new PM(t)}),this.register(function(t){return new IM(t)}),this.register(function(t){return new wM(t)}),this.register(function(t){return new LM(t)}),this.register(function(t){return new EM(t)}),this.register(function(t){return new DM(t)}),this.register(function(t){return new kM(t)}),this.register(function(t){return new bM(t)}),this.register(function(t){return new OM(t)}),this.register(function(t){return new BM(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Ua.extractUrlBase(e);a=Ua.resolveURL(c,this.path)}else a=Ua.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new jp(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===s0){try{a[dt.KHR_BINARY_GLTF]=new zM(e)}catch(u){s&&s(u);return}r=JSON.parse(a[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new QM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case dt.KHR_MATERIALS_UNLIT:a[u]=new SM;break;case dt.KHR_DRACO_MESH_COMPRESSION:a[u]=new HM(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:a[u]=new GM;break;case dt.KHR_MESH_QUANTIZATION:a[u]=new VM;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function MM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class bM{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new de(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Bn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ul(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new lu(h),c.distance=u;break;case"spot":c=new Jp(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ts(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class SM{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Wt}extendParams(e,t,n){const s=[];e.color=new de(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Bn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Qt))}return Promise.all(s)}}class wM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class TM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(o,o)}return Promise.all(r)}}class AM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class EM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class CM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new de(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Bn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Qt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class RM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class PM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new de().setRGB(o[0],o[1],o[2],Bn),Promise.all(r)}}class IM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class LM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new de().setRGB(o[0],o[1],o[2],Bn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Qt)),Promise.all(r)}}class kM{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class DM{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class UM{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class NM{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class FM{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class OM{constructor(e){this.name=dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}}class BM{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==ri.TRIANGLES&&c.mode!==ri.TRIANGLE_STRIP&&c.mode!==ri.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const v=new We,m=new A,p=new wn,x=new A(1,1,1),y=new Bi(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&x.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,v.compose(m,p,x));for(const _ in l)if(_==="_COLOR_0"){const P=l[_];y.instanceColor=new ll(P.array,P.itemSize,P.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);zt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const s0="glTF",ya=12,pf={JSON:1313821514,BIN:5130562};class zM{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ya),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==s0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ya,r=new DataView(e,ya);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===pf.JSON){const c=new Uint8Array(e,ya+a,o);this.content=n.decode(c)}else if(l===pf.BIN){const c=ya+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class HM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=Sh[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=Sh[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Dr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(const g in f.attributes){const v=f.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(f)},o,c,Bn,d)})})}}class GM{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class VM{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}}class r0 extends Qa{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,v=g-c,m=-2*f+3*d,p=f-d,x=1-m,y=p-d+u;for(let _=0;_!==o;_++){const P=a[v+_+o],E=a[v+_+l]*h,R=a[g+_+o],L=a[g+_]*h;r[_]=x*P+y*E+m*R+p*L}return r}}const WM=new wn;class $M extends r0{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return WM.fromArray(r).normalize().toArray(r),r}}const ri={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Dr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},mf={9728:On,9729:Qn,9984:lp,9985:$o,9986:Sa,9987:ss},gf={33071:Es,33648:rl,10497:Br},pc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Sh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},XM={CUBICSPLINE:void 0,LINEAR:za,STEP:Ba},mc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function qM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hs})),i.DefaultMaterial}function zs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ts(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function KM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function jM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function YM(i){let e;const t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gc(t.attributes):e=i.indices+":"+gc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+gc(i.targets[n]);return e}function gc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function wh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ZM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const JM=new We;class QM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new MM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Yp(this.options.manager):this.textureLoader=new $y(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return zs(r,o,s),ts(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Ua.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=pc[s.type],o=Dr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Lt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=pc[s.type],c=Dr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let v,m;if(f&&f!==u){const p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let y=t.cache.get(x);y||(v=new c(o,p*f,s.count*f/h),y=new Fp(v,f/h),t.cache.add(x,y)),m=new Ga(y,l,d%f/h,g)}else o===null?v=new c(s.count*l):v=new c(o,d,s.count*l),m=new Lt(v,l,g);if(s.sparse!==void 0){const p=pc.SCALAR,x=Dr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,P=new x(a[1],y,s.sparse.count*p),E=new c(a[2],_,s.sparse.count*l);o!==null&&(m=new Lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,L=P.length;R<L;R++){const S=P[R];if(m.setX(S,E[R*l]),l>=2&&m.setY(S,E[R*l+1]),l>=3&&m.setZ(S,E[R*l+2]),l>=4&&m.setW(S,E[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=mf[d.magFilter]||Qn,h.minFilter=mf[d.minFilter]||ss,h.wrapS=gf[d.wrapS]||Br,h.wrapT=gf[d.wrapT]||Br,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==On&&h.minFilter!==Qn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){const m=new mn(v);m.needsUpdate=!0,d(m)}),t.load(Ua.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),ts(u,a),u.userData.mimeType=a.mimeType||ZM(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Hp,Ai.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new tu,Ai.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Et}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){const u=s[dt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new de(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Bn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Qt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=bn);const h=r.alphaMode||mc.OPAQUE;if(h===mc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===mc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Wt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Wt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Wt){const u=r.emissiveFactor;o.emissive=new de().setRGB(u[0],u[1],u[2],Bn)}return r.emissiveTexture!==void 0&&a!==Wt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Qt)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),ts(u,r),t.associations.set(u,{materials:e}),r.extensions&&zs(s,u,r),u})}createUniqueName(e){const t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return vf(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=YM(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=vf(new Nt,c,t),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?qM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const v=h[f],m=a[f];let p;const x=c[f];if(m.mode===ri.TRIANGLES||m.mode===ri.TRIANGLE_STRIP||m.mode===ri.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new uy(v,x):new we(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ri.TRIANGLE_STRIP?p.geometry=ff(p.geometry,xp):m.mode===ri.TRIANGLE_FAN&&(p.geometry=ff(p.geometry,dh));else if(m.mode===ri.LINES)p=new py(v,x);else if(m.mode===ri.LINE_STRIP)p=new wl(v,x);else if(m.mode===ri.LINE_LOOP)p=new my(v,x);else if(m.mode===ri.POINTS)p=new Tl(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&jM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ts(p,r),m.extensions&&zs(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&zs(s,u[0],r),u[0];const d=new Sn;r.extensions&&zs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rn(Zt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new bl(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ts(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const d=new We;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new eu(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){const f=s.channels[u],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let x=0,y=d.length;x<y;x++){const _=d[x],P=f[x],E=g[x],R=v[x],L=m[x];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const S=n._createAnimationTracks(_,P,E,R,L);if(S)for(let b=0;b<S.length;b++)p.push(S[b])}return new xh(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,JM)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Bp:c.length>1?h=new Sn:c.length===1?h=c[0]:h=new zt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ts(h,r),r.extensions&&zs(n,h,r),r.matrix!==void 0){const u=new We;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Sn;n.name&&(r.name=s.createUniqueName(n.name)),ts(r,n),n.extensions&&zs(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of s.associations)(d instanceof Ai||d instanceof mn)&&u.set(d,f);return h.traverse(d=>{const f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];Ss[r.path]===Ss.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Ss[r.path]){case Ss.weights:c=$r;break;case Ss.rotation:c=Xr;break;case Ss.position:case Ss.scale:c=qr;break;default:switch(n.itemSize){case 1:c=$r;break;case 2:case 3:default:c=qr;break}break}const h=s.interpolation!==void 0?XM[s.interpolation]:za,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+Ss[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=wh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Xr?$M:r0;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function eb(i,e,t){const n=e.attributes,s=new zi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),o.normalized){const h=wh(Dr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new A,l=new A;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const v=wh(Dr[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Hi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function vf(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Sh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return pt.workingColorSpace!==Bn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),ts(i,e),eb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?KM(i,e.targets,t):i})}function tb(i){const e=new Map,t=new Map,n=i.clone();return a0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function a0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)a0(i.children[n],e.children[n],t)}const xf="./models/",nb=new yM,ib=i=>new Promise((e,t)=>nb.load(i,e,void 0,t)),Kn={models:{},clips:{},props:{},heights:{}},o0={Engineer:1.05,OrcBrute:1.25,BlackKnight:1.2,CombatMech:1.3,Monstrosity:1.35,FrostGolem:1.4,Clanker:1.3,Barbarian:1.12};async function sb(i){const e=new Set,t=new Set;for(const r of[...Object.values(mt).flatMap(a=>Object.values(a.units)),...Object.values(cn)])e.add(r.model),r.right&&t.add(r.right),r.left&&t.add(r.left);const n=[];for(const r of["General","MovementBasic","CombatMelee","CombatRanged"])n.push(["anim",r,`anims/Rig_Medium_${r}.glb`]);for(const r of e)n.push(["model",r,`units/${r}.glb`]);for(const r of t)n.push(["prop",r,`props/${r}${r==="Orc_Axe"?".gltf.glb":".gltf"}`]);let s=0;await Promise.all(n.map(async([r,a,o])=>{const l=await ib(xf+o);if(r==="anim")for(const c of l.animations)Kn.clips[c.name]=c;else if(r==="model"){if(a==="OrcRaider"){const u=await new Yp().loadAsync(xf+"units/orc_texture.png");u.flipY=!1,u.colorSpace=Qt,l.scene.traverse(d=>{d.isMesh&&!d.material.map&&(d.material.map=u,d.material.needsUpdate=!0)})}l.scene.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!1,u.frustumCulled=!1,u.material&&(u.material.roughness=Math.max(.55,u.material.roughness??.8)))});const c=new zi().setFromObject(l.scene),h=c.max.y-c.min.y||1;Kn.models[a]=l.scene,Kn.heights[a]=2.2*(o0[a]||1)/h}else l.scene.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),Kn.props[a]=l.scene;i==null||i(++s/n.length)}));for(const r of Object.values(Kn.clips))r.tracks=r.tracks.filter(a=>!(a.name.startsWith("root.")&&a.name.endsWith(".position")))}function fu(i,e={}){const t=Kn.models[i],n=tb(t),s=Kn.heights[i];n.scale.setScalar(s);let r=null,a=null;n.traverse(c=>{c.name==="handslot.r"&&(r=c),c.name==="handslot.l"&&(a=c)}),e.right&&Kn.props[e.right]&&r&&r.add(Kn.props[e.right].clone()),e.left&&Kn.props[e.left]&&a&&a.add(Kn.props[e.left].clone());const o=[];if(n.traverse(c=>{c.isMesh&&(c.material=c.material.clone(),rb(c.material),o.push(c.material))}),e.tint){const c=new de(e.tint);for(const h of o)h.color.multiply(c).multiplyScalar(1.18),h.metalness=Math.max(h.metalness||0,.25),h.roughness=Math.min(h.roughness,.6)}const l=new sM(n);return{root:n,mixer:l,mats:o}}function rb(i){const e={value:new de(0,0,0)},t={value:0};i.userData.rim=e,i.userData.flash=t,i.onBeforeCompile=n=>{n.uniforms.uRim=e,n.uniforms.uFlash=t,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim; uniform float uFlash;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float rimF = pow(1.0 - clamp(abs(dot(normalize(vViewPosition), normal)), 0.0, 1.0), 2.4);
        totalEmissiveRadiance += uRim * rimF * 1.6 + vec3(1.0, 0.92, 0.85) * uFlash;`)}}function Jo(i,e,t=1){var n;for(const s of i)(n=s.userData.rim)==null||n.value.set(e).multiplyScalar(t)}function ab(i,e){for(const t of i)t.userData.flash&&(t.userData.flash.value=e)}const $a=i=>Kn.clips[i]||Kn.clips.Idle_A;class Xa extends we{constructor(){const e=Xa.SkyShader,t=new Ct({name:e.name,uniforms:Wr.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Ln,depthWrite:!1});super(new nt(1,1,1),t),this.isSky=!0}}Xa.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new A},up:{value:new A(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const l0=`
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
vec2 h22(vec2 p){ float n = h21(p); return vec2(n, h21(p+n+17.3)); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+vec2(1.7,9.2); a*=0.5; } return s; }
// Voronoi: x = kenara uzaklık, y = hücre kimliği
vec2 voro(vec2 p){ vec2 n=floor(p), f=fract(p); float md=8.0; vec2 mr=vec2(0), mg=vec2(0);
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 g=vec2(float(i),float(j)); vec2 o=h22(n+g)*0.75+0.125; vec2 r=g+o-f; float d=dot(r,r); if(d<md){ md=d; mr=r; mg=g; } }
  float me=8.0;
  for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++){ vec2 g=mg+vec2(float(i),float(j)); vec2 o=h22(n+g)*0.75+0.125; vec2 r=g+o-f; vec2 dd=r-mr; if(dot(dd,dd)>0.00001) me=min(me, dot(0.5*(mr+r), normalize(dd))); }
  return vec2(me, h21(n+mg)); }
`,ob=`
vec3 surf(vec3 wp, vec3 wn, vec3 base, out float h, out float rough, out float metal){
  vec3 an = abs(wn); vec2 uv = an.y > 0.7 ? wp.xz : (an.x > an.z ? wp.zy : wp.xy);
  vec3 col = base; h = 0.0; rough = 0.85; metal = 0.0;
  float g = fbm(uv*1.7);
#if KIND == 0
  vec2 b = uv / vec2(0.62, 0.3); float row = floor(b.y); b.x += mod(row, 2.0)*0.5; vec2 id = floor(b), f = fract(b);
  float e = min(min(f.x, 1.0-f.x)*0.62, min(f.y, 1.0-f.y)*0.3);
  float mortar = 1.0 - smoothstep(0.012, 0.035, e);
  float v = h21(id); col *= 0.78 + 0.32*v; col *= 0.85 + 0.3*g;
  col = mix(col, vec3(0.36,0.34,0.31)*0.8, mortar*0.85);
  h = (1.0-mortar)*0.6 + g*0.25 - mortar*0.3; rough = 0.9;
  col = mix(col, col*0.55, smoothstep(0.9, 0.0, wp.y)*0.35);
  col = mix(col, vec3(0.24,0.34,0.14), smoothstep(0.62, 0.78, fbm(uv*0.8+3.0))*0.45*step(0.3, wn.y+0.6));
#elif KIND == 1
  float pl = uv.y / 0.24; float id = floor(pl); float fy = fract(pl);
  float seam = 1.0 - smoothstep(0.0, 0.06, min(fy, 1.0-fy));
  float grain = vn(vec2(uv.x*1.2 + id*7.0, pl*12.0)); grain = 0.5 + 0.5*sin(uv.x*14.0 + grain*6.0 + id*3.0);
  col *= 0.75 + 0.35*h21(vec2(id,2.0)); col *= 0.82 + 0.25*grain; col = mix(col, col*0.4, seam);
  h = grain*0.3 - seam*0.6; rough = 0.8;
#elif KIND == 2
  float ang = atan(wn.z, wn.x); vec2 q = vec2(ang*1.2, wp.y*2.4);
  float grain = 0.5 + 0.5*sin(q.x*9.0 + vn(q*vec2(2.0,0.6))*5.0);
  col *= 0.7 + 0.35*grain; col *= 0.85 + 0.25*g; h = grain*0.5; rough = 0.92;
#elif KIND == 3
  float fib = vn(vec2(uv.x*22.0, uv.y*2.2 + vn(uv*3.0)*2.0)); float rows = fract(uv.y*2.2);
  col *= 0.65 + 0.5*fib; col *= 0.85 + 0.2*g; col = mix(col, col*0.6, smoothstep(0.75, 1.0, rows));
  h = fib*0.7 - smoothstep(0.75,1.0,rows)*0.4; rough = 1.0;
#elif KIND == 4
  vec2 pp = uv / vec2(1.1, 0.7); vec2 id = floor(pp), f = fract(pp);
  float e = min(min(f.x,1.0-f.x)*1.1, min(f.y,1.0-f.y)*0.7);
  float seam = 1.0 - smoothstep(0.008, 0.022, e);
  vec2 rv = fract(pp*vec2(1.0,1.0)) - 0.5; float rivet = 1.0 - smoothstep(0.02, 0.035, length((f - vec2(0.06,0.08))*vec2(1.1,0.7)));
  col *= 0.86 + 0.2*h21(id); col *= 0.92 + 0.12*g; col = mix(col, col*0.35, seam);
  col = mix(col, col*0.7, smoothstep(0.55,0.8,fbm(uv*3.0))*0.4);
  h = -seam*0.6 + rivet*0.6; rough = 0.42 + 0.2*g; metal = 0.75;
#elif KIND == 5
  vec2 c = voro(uv*2.2); float vein = 1.0 - smoothstep(0.0, 0.06, c.x);
  col *= 0.75 + 0.3*c.y; col = mix(col, col*1.9 + vec3(0.12,0.0,0.18), vein*0.8);
  h = smoothstep(0.0, 0.25, c.x)*0.8; rough = 0.45;
#elif KIND == 6
  vec2 t = uv / vec2(0.36, 0.26); float row = floor(t.y); t.x += mod(row,2.0)*0.5; vec2 f = fract(t);
  float sc = length(vec2((f.x-0.5)*1.1, f.y*0.9)); float edge = smoothstep(0.42, 0.55, sc);
  col *= 0.78 + 0.3*h21(floor(t)); col = mix(col, col*0.45, edge*0.8); col *= 0.85 + 0.2*g;
  h = (1.0-edge)*0.7; rough = 0.75;
#elif KIND == 7
  vec2 c = voro(uv*1.4); float m = 1.0 - smoothstep(0.02, 0.07, c.x);
  col *= 0.78 + 0.34*c.y; col *= 0.85 + 0.25*g; col = mix(col, vec3(0.25,0.24,0.21), m*0.8);
  h = smoothstep(0.0, 0.18, c.x)*0.8 + g*0.2; rough = 0.88;
#else
  float cr = 1.0 - smoothstep(0.0, 0.04, voro(uv*1.1).x);
  col *= 0.78 + 0.35*g; col = mix(col, col*0.5, cr*0.7);
  col = mix(col, vec3(0.26,0.36,0.15), smoothstep(0.55,0.85,wn.y)*smoothstep(0.45,0.7,fbm(uv*0.9+5.0))*0.8);
  h = g*0.8 - cr*0.5; rough = 0.95;
#endif
  return col;
}`;function lb(i,e,t=1){return i.defines={...i.defines||{},KIND:e},i.customProgramCacheKey=()=>"surf"+e+"_"+t,i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWP = (modelMatrix*vec4(transformed,1.0)).xyz; vWN = normalize(mat3(modelMatrix)*objectNormal);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`+l0+ob).replace("#include <color_fragment>",`#include <color_fragment>
        float sH, sR, sM; vec3 wn0 = normalize(vWN);
        diffuseColor.rgb = surf(vWP, wn0, diffuseColor.rgb, sH, sR, sM);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = sR;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = max(metalnessFactor, sM);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { float e = 0.025; float h1, h2, r_, m_; vec3 ax = abs(wn0);
          vec3 t1 = ax.y > 0.7 ? vec3(e,0,0) : (ax.x > ax.z ? vec3(0,0,e) : vec3(e,0,0));
          vec3 t2 = ax.y > 0.7 ? vec3(0,0,e) : vec3(0,e,0);
          surf(vWP + t1, wn0, vec3(0.5), h1, r_, m_); surf(vWP + t2, wn0, vec3(0.5), h2, r_, m_);
          vec3 g = (t1/e)*(h1 - sH) + (t2/e)*(h2 - sH);
          vec3 wn = normalize(wn0 - g*${(.9*t).toFixed(2)});
          normal = normalize((viewMatrix*vec4(wn,0.0)).xyz); }`)},i}const vc=new Map;function $t(i,e,t={}){const n=i+":"+e+":"+JSON.stringify(t);if(vc.has(n))return vc.get(n);const s=lb(new Et({color:e,roughness:.85,metalness:0,...t}),{stone:0,plank:1,log:2,thatch:3,metal:4,flesh:5,tile:6,block:7,rock:8}[i],t.bump??1);return vc.set(n,s),s}const yi=(i,e=2.5)=>new Et({color:1118481,emissive:i,emissiveIntensity:e,roughness:.6}),cb=`
uniform vec3 uTeamA; uniform vec3 uTeamB; uniform float uTime; uniform float uSnow;
float pathMask(vec2 p){ float w = 2.3 + 0.5*sin(p.y*0.31) + 0.4*vn(p*0.4);
  float road = 1.0 - smoothstep(w, w+1.2, abs(p.x + sin(p.y*0.12)*0.8));
  road *= step(abs(p.y), 27.0); return road; }
float plaza(vec2 p){ float a = length(p - vec2(0.0, 21.0)), b = length(p - vec2(0.0, -21.0)), c = length(p);
  float n = vn(p*0.9)*1.2; return max(max(1.0 - smoothstep(6.4+n, 7.6+n, a), 1.0 - smoothstep(6.4+n, 7.6+n, b)), 1.0 - smoothstep(5.6+n, 6.8+n, c)); }
vec3 ground(vec2 p, out float h, out float rough){
  float g = fbm(p*0.13), g2 = fbm(p*0.045 + 7.0);
  vec3 grass = mix(vec3(0.16,0.34,0.07), vec3(0.33,0.53,0.13), g);
  grass = mix(grass, vec3(0.46,0.45,0.20), smoothstep(0.5, 0.75, g2)*0.55);
  float blade = vn(p*vec2(11.0, 4.5)) * vn(p*vec2(5.0, 13.0) + 3.0);
  grass *= 0.78 + 0.5*blade; h = blade*0.35; rough = 0.95;
  float fl = h21(floor(p*2.6)); vec2 fc = fract(p*2.6) - 0.5;
  float fpat = smoothstep(0.55, 0.8, fbm(p*0.09 + 13.0));
  if (fl > 0.985 - fpat*0.05 && length(fc) < 0.17) { float k = fract(fl*97.0);
    vec3 fc3 = k < 0.25 ? vec3(1.0,0.92,0.45) : k < 0.5 ? vec3(1.0,0.5,0.72) : k < 0.72 ? vec3(0.98,0.98,0.95) : k < 0.88 ? vec3(0.62,0.55,1.0) : vec3(1.0,0.45,0.3);
    grass = mix(grass, fc3, 1.0 - smoothstep(0.08, 0.17, length(fc))); h += 0.2; }
  float arena = step(abs(p.x), 15.4) * step(abs(p.y), 26.5);
  grass = mix(grass*1.08, grass, arena);
  float pm = pathMask(p) * arena;
  vec2 pv = voro(p*3.2); float peb = smoothstep(0.05, 0.2, pv.x) * step(0.55, pv.y);
  vec3 dirt = mix(vec3(0.36,0.27,0.17), vec3(0.50,0.40,0.27), fbm(p*0.6)); dirt *= 0.85 + 0.3*vn(p*6.0);
  dirt = mix(dirt, vec3(0.55,0.52,0.47)*(0.8+0.3*pv.y), peb*0.7);
  float worn = smoothstep(0.35, 0.8, pm + (fbm(p*0.8)-0.5)*0.6);
  vec3 col = mix(grass, dirt, worn); h = mix(h, peb*0.5 + vn(p*6.0)*0.25, worn); rough = mix(rough, 0.9, worn);
  float pz = plaza(p);
  vec2 st = voro(p*0.85); float mort = 1.0 - smoothstep(0.02, 0.075, st.x);
  vec3 stone = mix(vec3(0.50,0.47,0.42), vec3(0.66,0.62,0.54), st.y) * (0.85 + 0.25*fbm(p*2.0));
  stone = mix(stone, vec3(0.22,0.30,0.12), mort*0.75); stone = mix(stone, stone*0.6, smoothstep(0.6,0.9,fbm(p*0.7+2.0))*0.4);
  float pzk = smoothstep(0.3, 0.7, pz + (vn(p*1.5)-0.5)*0.5);
  col = mix(col, stone, pzk); h = mix(h, smoothstep(0.0, 0.2, st.x)*0.9, pzk); rough = mix(rough, 0.8, pzk);
  // karlı geçit: yol ve meydanlarda çiğnenmiş kar, dışarıda kalın örtü
  if (uSnow > 0.0) { float sn = fbm(p*0.25 + 3.0);
    float cover = uSnow * clamp(1.0 - worn*0.75 - pzk*0.6 + (sn - 0.5)*0.7, 0.0, 1.0);
    vec3 snow = mix(vec3(0.66,0.72,0.84), vec3(0.88,0.91,0.97), smoothstep(0.3, 0.7, fbm(p*0.5 + 5.0))) * (0.9 + 0.12*vn(p*3.0)) - vec3(0.06,0.05,0.03)*blade;
    float sk = smoothstep(0.2, 0.6, cover);
    col = mix(col*vec3(0.85,0.88,0.95), snow, sk); rough = mix(rough, 0.6, sk); h = mix(h, vn(p*2.2)*0.3, sk*0.8); }
  // takım bölgeleri: ince renkli kenar çizgisi
  float edge = arena * (1.0 - smoothstep(0.0, 0.12, abs(abs(p.x) - 15.0)));
  col = mix(col, p.y > 0.0 ? uTeamA : uTeamB, edge*0.35);
  // takım yarılarında çok hafif renk tonu, gökte kayan bulutların gölgesi
  col *= mix(vec3(1.0), mix(vec3(1.0), p.y > 0.0 ? uTeamA : uTeamB, 0.06), arena * smoothstep(2.0, 12.0, abs(p.y)));
  col *= 0.86 + 0.14 * smoothstep(0.35, 0.65, fbm(p*0.035 + vec2(uTime*0.05, uTime*0.02)));
  return col;
}`;function hb(i){const e=new Et({color:16777215,roughness:.95});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,i),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWP = (modelMatrix*vec4(transformed,1.0)).xyz; vWN = normalize(mat3(modelMatrix)*objectNormal);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`+l0+cb).replace("#include <color_fragment>",`#include <color_fragment>
        float gH, gR; diffuseColor.rgb = ground(vWP.xz, gH, gR);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*0.8 + vec3(0.04,0.05,0.0), smoothstep(1.5, 8.0, vWP.y));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = gR;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { float e = 0.03, h1, h2, r_; ground(vWP.xz + vec2(e,0.0), h1, r_); ground(vWP.xz + vec2(0.0,e), h2, r_);
          vec3 wn = normalize(normalize(vWN) - vec3((h1-gH)/e, 0.0, (h2-gH)/e)*0.05);
          normal = normalize((viewMatrix*vec4(wn,0.0)).xyz); }`)},e}const gn={uTime:{value:0},uWind:{value:.4},uSnow:{value:0}};let Th=7;const jn=()=>(Th=Th*16807%2147483647)/2147483647,qe=(i,e)=>i+jn()*(e-i);function Uo(i,e){const t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}function xc(i,e){const t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Uo(t,n)*(1-a)+Uo(t+1,n)*a)*(1-o)+(Uo(t,n+1)*(1-a)+Uo(t+1,n+1)*a)*o}const pu=(i,e)=>xc(i,e)*.5+xc(i*2.1,e*2.1)*.3+xc(i*4.3,e*4.3)*.2;function Aa(i,e){const t=Math.max(0,Math.abs(i)-17),n=Math.max(0,Math.abs(e)-28.5),s=Math.hypot(t,n);return s<=0?0:Math.min(1,s/10)**2*(2+pu(i*.06,e*.06)*9)+s*.08}const ub={day:{sun:[.55,.62,.45],sunC:16773340,sunI:3,hemiS:12375807,hemiG:5916208,hemiI:1.05,exp:.82,fog:13097450,turb:3.5,ray:1.2,env:.35,warm:0},golden:{sun:[-.7,.32,.55],sunC:16762506,sunI:3.2,hemiS:16766640,hemiG:4861984,hemiI:.85,exp:.86,fog:15320218,turb:6,ray:2.2,env:.3,warm:1},dusk:{sun:[.6,.2,-.6],sunC:16751210,sunI:2.2,hemiS:9347288,hemiG:2760752,hemiI:.9,exp:.95,fog:9078440,turb:8,ray:3,env:.28,warm:.5},night:{sun:[-.42,.62,-.38],sunC:11058943,sunI:1.35,hemiS:5531304,hemiG:1840678,hemiI:.8,exp:.95,fog:1975876,turb:2,ray:.5,env:.22,warm:0,night:1},snow:{sun:[.45,.5,.55],sunC:16771538,sunI:2.3,hemiS:13031154,hemiG:6976136,hemiI:.9,exp:.62,fog:14476783,turb:9,ray:1.3,env:.4,warm:0,snow:1}};function db(i,e,t,n="day",s=3843839,r=16730698){const a=ub[n];Th=7;const o={flames:[],braziers:[],banners:[],sceneRef:i},l=new A(...a.sun).normalize(),c=new ph(e),h=new Qh;if(gn.uSnow.value=a.snow?1:0,a.night)i.add(_f(l)),h.add(_f(l));else{const j=new Xa;j.scale.setScalar(3e3),i.add(j);const ae=j.material.uniforms;ae.turbidity.value=a.turb,ae.rayleigh.value=a.ray,ae.mieCoefficient.value=a.snow?.012:.005,ae.mieDirectionalG.value=.82,ae.sunPosition.value.copy(l).multiplyScalar(1e3);const Ce=new Xa;Ce.scale.setScalar(3e3);for(const fe of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])Ce.material.uniforms[fe].value=ae[fe].value;Ce.material.uniforms.sunPosition.value.copy(ae.sunPosition.value),h.add(Ce)}i.environment=c.fromScene(h,0,1,4e3).texture,i.environmentIntensity=a.env;const u=new ul(a.sunC,a.sunI);u.position.copy(l).multiplyScalar(80),u.castShadow=!0;const d=t.high?4096:2048;u.shadow.mapSize.set(d,d),Object.assign(u.shadow.camera,{left:-30,right:30,top:36,bottom:-36,near:10,far:200}),u.shadow.bias=-25e-5,u.shadow.normalBias=.03,u.shadow.radius=3,i.add(u,u.target);const f=new Zp(a.hemiS,a.hemiG,a.hemiI);i.add(f),i.fog=new Jh(a.fog,70,190),e.toneMappingExposure=a.exp,o.sun=u,o.hemi=f,o.preset=a;const g={uTeamA:{value:new de(s)},uTeamB:{value:new de(r)},uTime:gn.uTime,uSnow:gn.uSnow},v=150,m=170,p=t.high?220:150,x=new vn(v,m,p,p).rotateX(-Math.PI/2),y=x.attributes.position;for(let j=0;j<y.count;j++)y.setY(j,Aa(y.getX(j),y.getZ(j)));x.computeVertexNormals();const _=new we(x,hb(g));_.receiveShadow=!0,i.add(_),o.ground=_;const P=j=>a.snow?Qo(j):j,E=P($t("stone",12759700)),R=P($t("stone",9405040));$t("plank",8017462);const L=$t("metal",5920080),S=new Et({color:16763210,metalness:.85,roughness:.3,emissive:3810304,emissiveIntensity:.5}),b=new Et({color:a.snow?15265528:5212714,roughness:.95}),k=[],B=[],z=[],X=[[],[]],Z=[[],[]],$=[],te=(j,ae,Ce,fe,gt,D)=>{ae.rotateY(Ce),ae.translate(fe,gt,D),j.push(ae)},V=(j,ae,Ce,fe)=>{const gt=ae>0?0:1,D=fe?-Math.sign(j):0,sn=fe?0:-Math.sign(ae);te(k,new nt(Ce,.9,.7),fe,j,.45,ae),te(k,new nt(Ce+.1,.16,.85),fe,j,.98,ae),te(B,new nt(Ce+.02,.18,.78),fe,j,.09,ae);const rt=Math.floor(Ce/1.15);for(let Pe=0;Pe<rt;Pe++){const ht=-Ce/2+(Pe+.5)*(Ce/rt);te(z,new nt(.62,.42,.62),fe,j+(fe?0:ht),1.27,ae+(fe?ht:0))}te(X[gt],new nt(Ce,.09,.04),fe,j+D*.37,.72,ae+sn*.37);const at=Math.max(1,Math.round(Ce/4.2));for(let Pe=0;Pe<at;Pe++){const ht=-Ce/2+(Pe+.5)*(Ce/at),He=j+(fe?0:ht)+D*.4,C=ae+(fe?ht:0)+sn*.4,M=Math.atan2(D,sn),O=new Je(.3,.3,.06,18).rotateX(Math.PI/2);te(Z[gt],O,M,He,.48,C);const J=new Ii(.31,.045,6,20);te($,J,M,He,.48,C);const ie=new _i(.08,.16,6).rotateX(Math.PI/2);te($,ie,M,He+D*.06,.48,C+sn*.06)}};for(const j of[-1,1])V(j*15.9,-13.5,25,Math.PI/2),V(j*15.9,13.5,25,Math.PI/2);for(const j of[-1,1])V(-10.2,j*27.2,11.4,0),V(10.2,j*27.2,11.4,0);const ue=(j,ae,Ce=!0)=>{const fe=new we(Rl(j),ae);return fe.castShadow=Ce,fe.receiveShadow=!0,i.add(fe),fe};ue(k,E),ue(z,E),ue(B,b,!1),ue($,S,!1);const Se=[s,r];for(const j of[0,1])ue(X[j],yi(Se[j],1.6),!1),ue(Z[j],new Et({color:Se[j],roughness:.45,metalness:.2,emissive:Se[j],emissiveIntensity:.25}),!1);const Ie=(j,ae,Ce)=>{const fe=new Sn;fe.position.set(j,0,ae);const gt=new we(new nt(1.3,2.6,1.3),R);gt.position.y=1.3,gt.castShadow=gt.receiveShadow=!0,fe.add(gt);const D=new we(new nt(1.6,.3,1.6),E);D.position.y=2.75,D.castShadow=!0,fe.add(D);const sn=new we(new Je(.62,.38,.45,12),L);sn.position.y=3.1,sn.castShadow=!0,fe.add(sn);const rt=new we(new Je(.52,.52,.06,12),yi(16734746,2.2));rt.position.y=3.32,fe.add(rt);const at=new we(new Ii(.62,.05,6,20).rotateX(Math.PI/2),S);at.position.y=3.33,fe.add(at);const Pe=new we(new nt(1.34,.14,1.34),Ce==null?S:yi(Ce?r:s,1.8));if(Pe.position.y=2.2,fe.add(Pe),o.braziers.push(new A(j,3.4,ae)),Ce!=null){const ht=tl(Ce?r:s,1,1.9);ht.position.set(0,2.45,.7*Math.sign(-j||1)),ht.rotation.y=j<0?Math.PI/2:-Math.PI/2,ht.position.set(Math.sign(-j)*.66,2.45,0),fe.add(ht),o.banners.push(ht)}return i.add(fe),fe};for(const[j,ae]of[[-15.9,-27.2],[15.9,-27.2],[-15.9,27.2],[15.9,27.2]])Ie(j,ae,null);for(const j of[-1,1])for(const ae of[9,19])Ie(-15.9,j*ae,j>0?0:1),Ie(15.9,j*ae,j>0?0:1);Ie(-15.9,0,null),Ie(15.9,0,null),o.rift=Sb(i,E,R);const Qe=[],Mt=[],q=[],oe=[];let Le=0;for(;Qe.length+Mt.length<(t.high?260:150)&&Le++<8e3;){const j=qe(-72,72),ae=qe(-82,82);if(Math.abs(j)<19.5&&Math.abs(ae)<31||Math.abs(j)<9&&Math.abs(ae)<90&&jn()<.7)continue;const Ce=Aa(j,ae);(Ce>4||pu(j*.05+3,ae*.05)>.55?Mt:Qe).push([j,Ce,ae,qe(.85,1.45),jn()*6.28])}for(let j=0;j<(t.high?160:90);j++){const ae=qe(-60,60),Ce=qe(-70,70);Math.abs(ae)<17.5&&Math.abs(Ce)<29||q.push([ae,Aa(ae,Ce),Ce,qe(.6,1.3),jn()*6.28])}for(let j=0;j<(t.high?90:55);j++){const ae=qe(-65,65),Ce=qe(-75,75);Math.abs(ae)<18&&Math.abs(Ce)<29.5||oe.push([ae,Aa(ae,Ce),Ce,qe(.5,2.6),jn()*6.28])}for(const[j,ae]of[[-12.5,-6],[12.5,6],[-12,12],[12,-12]])oe.push([j,0,ae,.55,jn()*6]);No(i,mb(),el(.05),Qe,!0),No(i,gb(),el(.035),Mt,!0),No(i,vb(),el(.08),q,!0),No(i,xb(),Qo(new Et({vertexColors:!0,roughness:.95})),oe,!1),a.snow||_b(i,t);const ve=new _i(1,1,7,3),$e=Qo(new Et({color:a.night?2765648:6123134,roughness:1,flatShading:!0}),a.snow?.15:.62);for(let j=0;j<18;j++){const ae=j/18*Math.PI*2,Ce=qe(130,170),fe=new we(ve,$e);fe.position.set(Math.cos(ae)*Ce,0,Math.sin(ae)*Ce);const gt=qe(25,55);fe.scale.set(gt*qe(1,1.8),gt*qe(.8,1.3),gt),fe.position.y=fe.scale.y*.42,fe.rotation.y=jn()*6,i.add(fe)}return o.motes=yb(i,t,n),a.night||(o.birds=bb(i)),(n==="day"||n==="golden")&&t.gfx!=="low"&&(o.leaves=Mb(i,t,n)),a.snow&&(o.snowfall=fb(i,t)),o}function _f(i){const e=new Ct({side:Ln,depthWrite:!1,fog:!1,uniforms:{uTime:gn.uTime,uMoon:{value:i.clone()}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`varying vec3 vD; uniform float uTime; uniform vec3 uMoon;
      float h3(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7)))*43758.5453); }
      void main(){ vec3 d = normalize(vD); float h = d.y;
        vec3 col = mix(vec3(0.16,0.15,0.32), vec3(0.015,0.03,0.09), smoothstep(-0.05, 0.55, h));
        col = mix(col, vec3(0.06,0.06,0.12), smoothstep(0.0, -0.25, h));
        vec3 c = floor(d*260.0); float s = h3(c); vec3 f = fract(d*260.0) - 0.5;
        float star = step(0.985, s) * smoothstep(0.32, 0.0, length(f)) * (0.55 + 0.45*sin(uTime*(1.5+s*4.0) + s*90.0));
        col += vec3(0.85,0.9,1.0) * star * smoothstep(0.0, 0.25, h) * 1.6;
        float a = sin(d.x*5.0 + uTime*0.05) * 0.5 + 0.5, band = exp(-pow((h - 0.32 - 0.08*sin(d.z*4.0 + uTime*0.08))*7.0, 2.0));
        col += mix(vec3(0.1,0.75,0.55), vec3(0.45,0.25,0.85), a) * band * 0.16 * (0.6 + 0.4*sin(d.x*17.0 + uTime*0.3));
        float md = dot(d, normalize(uMoon));
        col += vec3(0.75,0.82,1.0) * (pow(max(md, 0.0), 900.0)*0.5 + pow(max(md, 0.0), 40.0)*0.08);
        float disc = smoothstep(0.99955, 0.9997, md); vec3 mc = vec3(0.95,0.96,1.0) * (0.85 + 0.15*h3(floor(d*900.0)));
        col = mix(col, mc*1.4, disc);
        gl_FragColor = vec4(col, 1.0); }`}),t=new we(new an(2500,48,24),e);return t.renderOrder=-1,t.frustumCulled=!1,t}function Qo(i,e=.45){const t=i.onBeforeCompile,n=i.clone();return i.defines&&(n.defines={...i.defines}),n.onBeforeCompile=(s,r)=>{t&&t.call(i,s,r),s.uniforms.uSnow=gn.uSnow,s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSnow;`).replace("#include <emissivemap_fragment>",`{ float up = dot(normal, normalize((viewMatrix*vec4(0.0,1.0,0.0,0.0)).xyz));
        float sk = uSnow * smoothstep(${e.toFixed(2)}, ${(e+.3).toFixed(2)}, up);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.84,0.88,0.95), sk); roughnessFactor = mix(roughnessFactor, 0.6, sk); }
        #include <emissivemap_fragment>`)},n.customProgramCacheKey=()=>(i.customProgramCacheKey?i.customProgramCacheKey():"")+"|snow"+e,n}function fb(i,e){const t=e.high?1800:e.gfx==="low"?500:1e3,n=new Float32Array(t*3),s=new Float32Array(t);for(let l=0;l<t;l++)n.set([qe(-34,34),qe(0,22),qe(-44,44)],l*3),s[l]=jn();const r=new Nt;r.setAttribute("position",new Lt(n,3)),r.setAttribute("ph",new Lt(s,1));const a=new Ct({uniforms:{uTime:gn.uTime,uWind:gn.uWind},transparent:!0,depthWrite:!1,vertexShader:`attribute float ph; uniform float uTime, uWind; varying float vA;
      void main(){ vec3 p = position; float sp = 1.3 + ph*1.4;
        p.y = mod(p.y - uTime*sp, 22.0); p.x += sin(uTime*0.8 + ph*40.0)*0.7 + uWind*(22.0 - p.y)*0.35; p.z += cos(uTime*0.6 + ph*25.0)*0.5;
        vec4 mv = modelViewMatrix*vec4(p, 1.0); vA = (0.55 + 0.45*ph) * smoothstep(3.0, 8.0, -mv.z); gl_PointSize = min(26.0, (5.0 + ph*6.0) * 40.0 / max(1.0, -mv.z)); gl_Position = projectionMatrix*mv; }`,fragmentShader:"varying float vA; void main(){ float r = length(gl_PointCoord - 0.5)*2.0; float a = smoothstep(1.0, 0.3, r)*vA; gl_FragColor = vec4(vec3(0.97,0.98,1.0), a*0.7); }"}),o=new Tl(r,a);return o.frustumCulled=!1,o.renderOrder=4,i.add(o),o}function el(i){return Qo(pb(i),.2)}function pb(i){const e=new Et({vertexColors:!0,roughness:.85});return e.customProgramCacheKey=()=>"wind"+i,e.onBeforeCompile=t=>{Object.assign(t.uniforms,gn),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime, uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 ip = vec3(instanceMatrix[3][0], 0.0, instanceMatrix[3][2]);
        float hk = max(0.0, position.y - 0.4);
        float sw = sin(uTime*(1.4+uWind) + ip.x*0.21 + ip.z*0.17) + 0.35*sin(uTime*3.3 + ip.x);
        transformed.x += sw * uWind * hk * ${i.toFixed(3)}; transformed.z += sw * uWind * hk * ${(i*.6).toFixed(3)};`)},e}function No(i,e,t,n,s){if(!n.length)return;const r=new Bi(e,t,n.length),a=new We,o=new wn,l=new A(0,1,0),c=new de;return n.forEach(([h,u,d,f,g],v)=>{o.setFromAxisAngle(l,g),r.setMatrixAt(v,a.compose(new A(h,u-.05,d),o,new A(f,f*qe(.9,1.15),f))),s&&r.setColorAt(v,c.setHSL(qe(-.02,.04),qe(0,.15),qe(.85,1.1)))}),r.castShadow=!0,r.receiveShadow=!0,i.add(r),r}function qa(i,e,t,n,s,r=.08){i=i.index?i.toNonIndexed():i;const a=i.attributes.position,o=a.count,l=new Float32Array(o*3),c=new de(e),h=new de(t),u=new de;for(let d=0;d<o;d++){const f=Zt.clamp((a.getY(d)-n)/(s-n),0,1);u.copy(c).lerp(h,f*f*(3-2*f));const g=1+(Math.random()-.5)*r;l[d*3]=u.r*g,l[d*3+1]=u.g*g,l[d*3+2]=u.b*g}return i.setAttribute("color",new Lt(l,3)),i.attributes.uv&&i.deleteAttribute("uv"),i}function mu(i,e,t=1.6){const n=i.attributes.position,s=new A;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);const a=pu(s.x*t+10,s.z*t+s.y*1.3);s.multiplyScalar(1+(a-.5)*e),n.setXYZ(r,s.x,s.y,s.z)}return i.computeVertexNormals(),i}function mb(){const i=[qa(new Je(.16,.3,2.2,8,3).translate(0,1.1,0),3877404,6966323,0,2.2)],e=[[0,3.1,0,1.55],[.95,2.7,.35,1.05],[-.85,2.85,-.3,1.1],[.2,3.7,-.5,1],[-.3,2.55,.85,.95]];for(const[t,n,s,r]of e){const a=mu(new ta(r,2),.45,1.3);a.translate(t,n,s),i.push(qa(a,2046482,7313973,1.8,4.6,.14))}return Rl(i)}function gb(){const i=[qa(new Je(.12,.22,1.6,7).translate(0,.8,0),3877404,5914672,0,1.6)];return[[1.55,1.6,1.4],[1.25,1.5,2.3],[.95,1.35,3.1],[.62,1.2,3.85]].forEach(([e,t,n])=>{const s=new _i(e,t,11,2,!0),r=s.attributes.position;for(let a=0;a<r.count;a++){const o=r.getY(a);if(o<-t/2+.01){const l=Math.atan2(r.getZ(a),r.getX(a)),c=1+.18*Math.sin(l*11);r.setX(a,r.getX(a)*c),r.setZ(a,r.getZ(a)*c),r.setY(a,o-.12*Math.abs(Math.sin(l*5.5)))}}s.computeVertexNormals(),s.translate(0,n,0),i.push(qa(s,1058330,4156986,1,4.6,.12))}),Rl(i)}function vb(){const i=[];for(const[e,t,n,s]of[[0,.45,0,.7],[.5,.35,.2,.5],[-.45,.38,-.15,.55]]){const r=mu(new ta(s,2),.5,2);r.translate(e,t,n),i.push(qa(r,1914128,6195758,0,1.1,.15))}return Rl(i)}function xb(){const i=mu(new ta(1,2),.55,.9);i.scale(1,.62,.9);const e=i.toNonIndexed();e.computeVertexNormals();const t=e.attributes.position,n=e.attributes.normal,s=new Float32Array(t.count*3),r=new de;for(let a=0;a<t.count;a++){const o=n.getY(a),l=.82+Math.random()*.12;r.setRGB(.52*l,.5*l,.47*l),o>.55&&r.lerp(new de(4876840),(o-.55)*1.6),s.set([r.r,r.g,r.b],a*3)}return e.setAttribute("color",new Lt(s,3)),e.attributes.uv&&e.deleteAttribute("uv"),e}function tl(i,e=1.2,t=2){const n=new vn(e,t,6,8);n.translate(0,-t/2,0);const s=n.attributes.position;for(let l=0;l<s.count;l++){const c=s.getY(l);c<-t+.01&&Math.abs(s.getX(l))<.01&&s.setY(l,c-t*.18)}const r=new Et({color:i,roughness:.8,side:bn});r.onBeforeCompile=l=>{Object.assign(l.uniforms,gn),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd = -position.y; transformed.z += sin(dd*2.2 - uTime*(3.0+uWind*4.0) + position.x)*0.12*dd*(0.4+uWind);`)};const a=new we(n,r);a.castShadow=!0;const o=new we(new Je(.04,.04,e+.2,6).rotateZ(Math.PI/2),$t("metal",9075280));return a.add(o),a}function _b(i,e,t=1){const n=new Nt,s=[],r=[],a=new de(2375695),o=new de(10273358);for(let p=0;p<4;p++){const x=p/4*Math.PI+Math.random()*.5,y=(Math.random()-.5)*.3,_=(Math.random()-.5)*.3,P=.35+Math.random()*.3,E=.045,R=(Math.random()-.5)*.15,L=Math.cos(x)*E,S=Math.sin(x)*E;s.push(y-L,0,_-S,y+L,0,_+S,y+L*.5+R,P*.55,_+S*.5,y-L,0,_-S,y+L*.5+R,P*.55,_+S*.5,y-L*.5+R,P*.55,_-S*.5,y-L*.5+R,P*.55,_-S*.5,y+L*.5+R,P*.55,_+S*.5,y+R*2.2,P,_);const b=a.clone().lerp(o,.55);r.push(...a.toArray(),...a.toArray(),...b.toArray(),...a.toArray(),...b.toArray(),...b.toArray(),...b.toArray(),...b.toArray(),...o.toArray())}n.setAttribute("position",new vt(s,3)),n.setAttribute("color",new vt(r,3)),n.computeVertexNormals();const l=Math.round((e.high?42e3:16e3)*t),c=el(.4);c.side=bn;const h=new Bi(n,c,l),u=new We,d=new wn,f=new A(0,1,0),g=new de;let v=0,m=0;for(;v<l&&m++<l*5;){const p=Math.random()<.45,x=p?qe(-15,15):qe(-55,55),y=p?qe(-26,26):qe(-65,65),_=Math.abs(x)<15.2&&Math.abs(y)<26.8;if(_){const E=Math.abs(x+Math.sin(y*.12)*.8)<3.4,R=Math.hypot(x,y-21)<8.2||Math.hypot(x,y+21)<8.2||Math.hypot(x,y)<7.4;if(E||R)continue}else if(Math.abs(x)<16.6&&Math.abs(y)<28)continue;d.setFromAxisAngle(f,Math.random()*6.28);const P=_?qe(.55,.95):qe(.8,1.6);h.setMatrixAt(v,u.compose(new A(x,Aa(x,y)-.02,y),d,new A(P,P,P))),h.setColorAt(v,g.setHSL(qe(.2,.27),qe(.35,.55),qe(.75,1.05))),v++}h.count=v,h.receiveShadow=!0,i.add(h)}function yb(i,e,t){const n=Math.round((e.high?420:e.gfx==="low"?110:220)*(t==="night"?.55:t==="snow"?.3:1)),s=new Float32Array(n*3),r=new Float32Array(n),a=new Float32Array(n*3),o=t==="dusk"||t==="night"?[16773242,12124026,16765562]:t==="golden"?[16769696,16762992,16774864]:[16777215,16774320,14221232],l=new de;for(let f=0;f<n;f++){const g=f%3!==0;s.set([g?qe(-16,16):qe(-45,45),qe(.3,g?4:9),g?qe(-28,28):qe(-55,55)],f*3),r[f]=jn()*100,l.set(o[f%3]),a.set([l.r,l.g,l.b],f*3)}const c=new Nt;c.setAttribute("position",new Lt(s,3)),c.setAttribute("ph",new Lt(r,1)),c.setAttribute("color",new Lt(a,3));const h=t==="dusk"?1.5:t==="night"?1.25:t==="snow"?.6:1,u=new Ct({uniforms:{uTime:gn.uTime,uWind:gn.uWind},transparent:!0,depthWrite:!1,blending:on,vertexShader:`attribute float ph; attribute vec3 color; uniform float uTime, uWind; varying float vA; varying vec3 vC;
      void main(){ vec3 p = position; float t = uTime * 0.35 + ph;
        p.x += sin(t * 1.3) * 1.2 + uWind * mod(uTime * 0.6 + ph * 3.0, 12.0) - uWind * 6.0; p.y += sin(t * 0.9 + ph) * 0.6; p.z += cos(t * 1.1) * 1.2;
        vA = (0.45 + 0.55 * sin(uTime * 2.3 + ph * 7.0)) * ${(.55*h).toFixed(2)}; vC = color;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_PointSize = ${(26*h).toFixed(1)} * 40.0 / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying float vA; varying vec3 vC; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - r), 2.5); gl_FragColor = vec4(vC * a * vA, 1.0); }"}),d=new Tl(c,u);return d.frustumCulled=!1,d.renderOrder=3,i.add(d),d}function Mb(i,e,t){const n=e.high?70:40,s=new vn(.34,.22);s.translate(.1,0,0);const r=new Et({side:bn,roughness:.8}),a=new Bi(s,r,n),o=t==="golden"?[15245882,14181418,15910730,12077086]:[9226314,11982938,15910730,15245882],l=new de,c=[];for(let h=0;h<n;h++)c.push({x:qe(-24,24),y:qe(0,16),z:qe(-34,34),sp:qe(.7,1.3),ph:jn()*6.28,r:jn()*6.28}),a.setColorAt(h,l.set(o[h%o.length]));return a.castShadow=!1,a.frustumCulled=!1,i.add(a),{im:a,L:c,m:new We,q:new wn,e:new ei,v:new A,one:new A(1,1,1)}}function bb(i){const e=new Nt;e.setAttribute("position",new vt([0,0,.5,-1.4,0,-.3,0,0,-.2,0,0,.5,0,0,-.2,1.4,0,-.3],3)),e.computeVertexNormals();const t=new Wt({color:2763316,side:bn,fog:!0}),n=[];for(let s=0;s<7;s++){const r=new we(e.clone(),t);i.add(r),n.push({m:r,r:qe(30,60),a:jn()*6.28,h:qe(22,34),sp:qe(.08,.14)*(s%2?1:-1),ph:jn()*6,cx:qe(-20,20),cz:qe(-40,-10)})}return n}function Sb(i,e,t){const n=new Sn;i.add(n);const s=new we(new Je(3.4,3.8,.35,32),$t("block",8222056));s.position.y=.17,s.receiveShadow=s.castShadow=!0,n.add(s);const r=new we(new Wa(2.6,3.1,48).rotateX(-Math.PI/2),yi(9067775,1.6));r.position.y=.36,n.add(r);const a=[];for(let v=0;v<6;v++){const m=v/6*Math.PI*2+.26,p=2.2+v%2*.8,x=new we(wb(.7,p,.55),t);x.position.set(Math.cos(m)*4.9,p/2,Math.sin(m)*4.9),x.rotation.y=-m,x.rotation.z=(Math.random()-.5)*.12,x.castShadow=x.receiveShadow=!0,n.add(x);const y=new we(new nt(.08,p*.55,.3),yi(10517503,2));y.position.set(Math.cos(m)*4.62,p*.5,Math.sin(m)*4.62),y.rotation.y=-m,n.add(y),a.push(y)}const o=new Ct({uniforms:{uTime:gn.uTime,uA:{value:new de(6962431)},uB:{value:new de(3794687)},uPower:{value:1}},transparent:!0,depthWrite:!1,side:bn,blending:on,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uTime, uPower; uniform vec3 uA, uB;
      void main(){ vec2 p = vUv - 0.5; float r = length(p)*2.0; float a = atan(p.y, p.x);
        float sw = sin(a*3.0 + r*9.0 - uTime*3.0)*0.5 + 0.5; float sw2 = sin(a*5.0 - r*14.0 + uTime*2.0)*0.5 + 0.5;
        float m = smoothstep(1.0, 0.15, r) * (0.35 + 0.65*sw*sw2) + smoothstep(0.35, 0.0, r);
        vec3 c = mix(uA, uB, sw2) * m * 1.6 * uPower; gl_FragColor = vec4(c, m*0.9); }`}),l=new we(new Va(2.4,48),o);l.rotation.x=-Math.PI/2,l.position.y=.42,n.add(l);const c=new we(new Va(1.5,48),o);c.position.y=2.6,c.rotation.x=-Math.PI/2,n.add(c);const h=new Ct({uniforms:{uTime:gn.uTime,uC:{value:new de(10185727)}},transparent:!0,depthWrite:!1,blending:on,side:bn,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; uniform float uTime; uniform vec3 uC; void main(){ float e = sin(vUv.x*3.14159); float f = (1.0 - vUv.y); float s = 0.6 + 0.4*sin(vUv.y*20.0 - uTime*5.0); gl_FragColor = vec4(uC*e*e*f*s*0.55, 1.0); }"}),u=new we(new Je(.55,1.1,14,24,1,!0),h);u.position.y=7.4,n.add(u);const d=[];for(let v=0;v<5;v++){const m=new we(new au(.32,0),new Et({color:14207231,emissive:9067775,emissiveIntensity:1.6,roughness:.2,metalness:.3}));m.scale.y=1.8,m.castShadow=!0,n.add(m),d.push(m)}const f=new Ct({uniforms:{uK:{value:0},uC:{value:new de(3843839)}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; uniform float uK; uniform vec3 uC; void main(){ vec2 p = vUv - 0.5; float a = atan(p.x, -p.y)/6.28318 + 0.5; float on = step(a, abs(uK)); gl_FragColor = vec4(mix(vec3(0.15), uC, on), 0.25 + on*0.6); }"}),g=new we(new Wa(4.25,4.6,64).rotateX(-Math.PI/2),f);return g.position.y=.06,n.add(g),{group:n,vortex:o,beam:h,crys:d,stones:a,cap:f,rune:r}}function wb(i,e,t){const n=new nt(i,e,t,2,4,2),s=n.attributes.position;for(let r=0;r<s.count;r++){const a=s.getY(r);s.setX(r,s.getX(r)*(1-(a/e+.5)*.25)),s.setZ(r,s.getZ(r)*(1-(a/e+.5)*.25))}return n.computeVertexNormals(),n}function yf(i,e,t,n,s,r){gn.uTime.value=e;for(const l of i.birds||[]){const c=l.a+e*l.sp,h=l.m.geometry.attributes.position,u=Math.sin(e*7+l.ph)*.7;l.m.position.set(l.cx+Math.cos(c)*l.r,l.h+Math.sin(e*.5+l.ph)*2,l.cz+Math.sin(c)*l.r),l.m.rotation.y=-c+(l.sp>0?Math.PI:0),h.setY(1,u),h.setY(5,u),h.needsUpdate=!0}if(i.leaves){const l=i.leaves,c=gn.uWind.value,h=Math.min(.05,e-(l.t??e));l.t=e,l.L.forEach((u,d)=>{u.y-=h*.9*u.sp,u.x+=h*(.8+c*2.5+Math.sin(e*1.3+u.ph)*.9),u.z+=h*Math.cos(e*.9+u.ph)*.6,u.y<.05&&(u.y=qe(10,16),u.x=qe(-30,20),u.z=qe(-34,34)),l.e.set(Math.sin(e*2.4*u.sp+u.ph)*1.2,e*u.sp+u.r,Math.cos(e*1.9+u.ph)*.9),l.im.setMatrixAt(d,l.m.compose(l.v.set(u.x,u.y,u.z),l.q.setFromEuler(l.e),l.one))}),l.im.instanceMatrix.needsUpdate=!0}if(i.braziers&&i.fx&&Math.random()<.6){const l=i.braziers[Math.random()*i.braziers.length|0];i.fx.fire(l,1,.75,1.9),Math.random()<.15&&i.fx.embers(l,16752704,1,.09)}const a=i.rift,o=t<0?10185727:t===s?3843839:16730698;a.beam.uniforms.uC.value.lerp(new de(o),.05),a.vortex.uniforms.uA.value.lerp(new de(t<0?6962431:t===s?2780415:16722490),.05),a.vortex.uniforms.uPower.value=1+(r?.8:0)+Math.sin(e*3)*.1,a.cap.uniforms.uK.value=n,a.cap.uniforms.uC.value.set(n*-1>0?16730698:3843839),a.crys.forEach((l,c)=>{const h=e*.6+c/a.crys.length*Math.PI*2;l.position.set(Math.cos(h)*2.2,2.2+Math.sin(e*1.7+c)*.4,Math.sin(h)*2.2),l.rotation.y=e*2+c})}function Tb(i,e=.92,t=1,n=-.72,s=.93){const r=new A(0,0,2.2*t),a=[[-15.5,-26],[15.5,-26],[-15.5,27],[15.5,27],[0,-27.5]].map(([h,u])=>new A(h,0,u*t));a.push(new A(0,7,-24*t));const o=h=>{i.position.set(0,Math.sin(e)*h,r.z+Math.cos(e)*h*t),i.lookAt(r),i.updateMatrixWorld(),i.updateProjectionMatrix()},l=()=>a.map(h=>h.clone().project(i));let c=60;for(let h=0;h<8;h++){let u=15,d=200;for(let p=0;p<24;p++){const x=(u+d)/2;o(x),l().every(y=>Math.abs(y.x)<.97&&y.y<s&&y.y>n)?d=x:u=x}c=d,o(c);const f=l().map(p=>p.y),g=Math.max(...f),v=Math.min(...f),m=(s-g-(v-n))/2;if(Math.abs(m)<.01)break;r.z+=m*(55/Math.max(.2,g-v))*.5*t}return o(c),{target:r,dist:c}}const c0=new vn(1,1).rotateX(-Math.PI/2);function Ab(i,e,t){const n=i.preset;n.night&&Eb(i,e),n.snow&&Cb(i,e,t)}function Eb(i,e,t){let n=i.torch;if(!n){const a=new Bi(c0,new Ct({transparent:!0,depthWrite:!1,blending:on,uniforms:{uTime:gn.uTime},vertexShader:"varying vec2 vUv; varying float vF; uniform float uTime; void main(){ vUv = uv; float i = float(gl_InstanceID); vF = 0.82 + 0.12*sin(uTime*9.0 + i*3.1) + 0.06*sin(uTime*23.0 + i*1.7); gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; varying float vF; void main(){ float r = length(vUv - 0.5)*2.0; float a = pow(max(0.0, 1.0 - r), 1.6); gl_FragColor = vec4(vec3(1.0,0.62,0.25)*a*0.9*vF, 1.0); }"}),90),o=new Bi(new vn(1,1),new Ct({transparent:!0,depthWrite:!1,blending:on,uniforms:{uTime:gn.uTime},vertexShader:`varying vec2 vUv; varying float vF; uniform float uTime; void main(){ vUv = uv; float i = float(gl_InstanceID); vF = 0.8 + 0.2*sin(uTime*14.0 + i*2.3);
        vec4 c = modelViewMatrix*instanceMatrix*vec4(0.0,0.0,0.0,1.0); float s = length(instanceMatrix[0].xyz); c.xy += position.xy*s*vec2(1.0, 1.35 + 0.15*sin(uTime*11.0 + i)); gl_Position = projectionMatrix*c; }`,fragmentShader:"varying vec2 vUv; varying float vF; void main(){ vec2 p = vUv - vec2(0.5,0.38); p.y *= 0.75; float r = length(p)*2.4; float core = pow(max(0.0, 1.0 - r*1.6), 2.0); float a = pow(max(0.0, 1.0 - r), 2.0)*vF; vec3 c = mix(vec3(1.0,0.42,0.1), vec3(1.0,0.92,0.6), core); gl_FragColor = vec4(c*a, 1.0); }"}),90);for(const l of[a,o])l.frustumCulled=!1,l.count=0,l.renderOrder=3;n=i.torch={pool:a,flame:o,m:new We,q:new wn,v:new A,s:new A,MAX:90},i.sceneRef.add(a,o)}let s=0;for(const r of e){if(!r.alive||s>=n.MAX)continue;const a=r.radius>.5?1.35:1;n.pool.setMatrixAt(s,n.m.compose(n.v.set(r.pos.x,.06,r.pos.z),n.q.identity(),n.s.set(4.2*a,1,4.2*a)));const o=r.root?r.root.rotation.y:0,l=Math.cos(o)*.42*a,c=-Math.sin(o)*.42*a;n.flame.setMatrixAt(s,n.m.compose(n.v.set(r.pos.x+l,1.25*a+(r.spawnT>0?-5:0),r.pos.z+c),n.q.identity(),n.s.setScalar(.8*a))),s++}n.pool.count=n.flame.count=s,n.pool.instanceMatrix.needsUpdate=n.flame.instanceMatrix.needsUpdate=!0}function Cb(i,e,t){let n=i.prints;if(!n){const a=new Float32Array(600).fill(-99),o=c0.clone(),l=new ll(a,1);l.setUsage(Nm),o.setAttribute("aBorn",l);const c=new Bi(o,new Ct({transparent:!0,depthWrite:!1,uniforms:{uTime:gn.uTime},polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:"attribute float aBorn; varying vec2 vUv; varying float vA; uniform float uTime; void main(){ vUv = uv; float age = uTime - aBorn; vA = smoothstep(0.0, 0.15, age) * (1.0 - smoothstep(4.0, 9.0, age)); gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; varying float vA; void main(){ vec2 p = (vUv - 0.5)*2.0; p.y *= 1.0 + 0.25*step(0.0, p.y); float d = length(p); float core = 1.0 - smoothstep(0.45, 0.8, d), rim = smoothstep(0.7, 0.85, d) * (1.0 - smoothstep(0.9, 1.0, d)); float a = max(core*0.85, rim*0.5) * vA; if (a < 0.01) discard; gl_FragColor = vec4(mix(vec3(0.98,0.99,1.0), vec3(0.1,0.13,0.24), core), a); }"}),600);c.frustumCulled=!1,c.renderOrder=1,i.sceneRef.add(c);const h=new We().makeScale(0,0,0);for(let u=0;u<600;u++)c.setMatrixAt(u,h);n=i.prints={mesh:c,born:a,ab:l,i:0,MAX:600,last:new Map,m:new We,q:new wn,e:new ei,v:new A,s:new A}}let s=!1;for(const r of e){if(!r.alive||r.spawnT>0){n.last.delete(r);continue}const a=n.last.get(r);if(!a){n.last.set(r,{x:r.pos.x,z:r.pos.z,side:1});continue}const o=r.pos.x-a.x,l=r.pos.z-a.z,c=Math.hypot(o,l),h=r.radius>.5?1.5:1;if(c<.6*h)continue;const u=Math.atan2(o,l),d=-l/c,f=o/c;a.side=-a.side,a.x=r.pos.x,a.z=r.pos.z;const g=n.i;n.i=(n.i+1)%n.MAX,n.mesh.setMatrixAt(g,n.m.compose(n.v.set(r.pos.x+d*.22*h*a.side,.03,r.pos.z+f*.22*h*a.side),n.q.setFromEuler(n.e.set(0,u,0)),n.s.set(.4*h,1,.62*h))),n.born[g]=t,s=!0}if(s&&(n.mesh.instanceMatrix.needsUpdate=!0,n.ab.needsUpdate=!0),n.last.size>200)for(const r of n.last.keys())r.alive||n.last.delete(r)}function ge(i,e,t,n=0,s=0,r=0,a=0,o=!0){const l=new we(e,t);return l.position.set(n,s,r),l.rotation.y=a,l.castShadow=o,l.receiveShadow=!0,i.add(l),l}function Rb(i,e,t,n,s,r=.42,a=.5){for(let o=0;o<s;o++){const l=o/s*Math.PI*2;ge(i,new nt(r,a,.34),e,Math.cos(l)*t,n+a/2,Math.sin(l)*t,-l)}}function Pb(i,e,t,n,s,r=.85){for(let a=-t/2+.25;a<=t/2-.2;a+=r)ge(i,new nt(.42,.5,.36),e,a,s+.25,n/2),ge(i,new nt(.42,.5,.36),e,a,s+.25,-n/2);for(let a=-n/2+.25;a<=n/2-.2;a+=r)ge(i,new nt(.36,.5,.42),e,t/2,s+.25,a),ge(i,new nt(.36,.5,.42),e,-t/2,s+.25,a)}const Fo=(i,e=.25)=>{const t=i.attributes.position,n=new A;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);const r=Math.sin(n.x*3.1+n.y*2.3)*Math.sin(n.z*2.7-n.y*1.9);n.multiplyScalar(1+r*e),t.setXYZ(s,n.x,n.y,n.z)}return i.computeVertexNormals(),i};function Ib(i,e,t){const n=new Ct({uniforms:{uTime:gn.uTime,uC:{value:new de(i)}},transparent:!0,depthWrite:!1,blending:on,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uTime; uniform vec3 uC;
      void main(){ vec2 p = vUv - 0.5; float r = length(p) * 2.0, a = atan(p.y, p.x);
        float band = smoothstep(${(e/t).toFixed(3)}, ${(e/t+.04).toFixed(3)}, r) * (1.0 - smoothstep(0.96, 1.0, r));
        float runes = step(0.55, fract(a * 9.549 + uTime * 0.25)) * step(abs(r - ${((1+e/t)/2).toFixed(3)}), 0.03);
        float edge = exp(-abs(r - 0.98) * 60.0) + exp(-abs(r - ${(e/t+.02).toFixed(3)}) * 60.0);
        float pulse = 0.75 + 0.25 * sin(uTime * 2.0 - a * 2.0);
        gl_FragColor = vec4(uC * (band * 0.22 + runes * 0.9 + edge * 0.8) * pulse, 1.0); }`}),s=new we(new vn(t*2,t*2).rotateX(-Math.PI/2),n);return s.renderOrder=2,s}function h0(i,e,t,n,s){const r=new Sn;r.position.set(0,0,t),r.rotation.y=n>0?0:Math.PI;const a={group:r,fires:[],turret:null,muzzle:new A(0,6,0),parts:[]},o=$t("block",9077108);ge(r,new Je(4.3,4.7,.6,8),o,0,.3,0,Math.PI/8),ge(r,new nt(2.6,.3,1.2),o,0,.15,-4.7);const l=new Et({color:16763210,metalness:.85,roughness:.3,emissive:3810304,emissiveIntensity:.5});if(ge(r,new Je(4.72,4.72,.1,8,1,!0),l,0,.55,0,Math.PI/8,!1),s!=null){const u=Ib(s,4.9,6.1);u.position.y=.05,r.add(u),a.rune=u}const c=(u,d,f,g=1)=>{a.fires.push(new A(u,d,f)),ge(r,new Je(.18*g,.12*g,.5*g,8),$t("metal",4867136),u,d-.2*g,f)},h=new Sn;if(a.turret=h,i==="kok"){const u=$t("log",8016434),d=$t("thatch",11770456),f=new Et({color:15260864,roughness:.6}),g=$t("plank",9068608);for(let _=0;_<30;_++){const P=_/30*Math.PI*2;if(Math.abs(P-Math.PI*1.5)<.32)continue;const E=2.2+Math.random()*.7;ge(r,new Je(.22,.26,E,8),u,Math.cos(P)*4.1,.6+E/2,Math.sin(P)*4.1),ge(r,new _i(.22,.5,8),u,Math.cos(P)*4.1,.6+E+.25,Math.sin(P)*4.1)}ge(r,new Je(2.4,2.7,2.6,16),g,0,1.9,0);const v=new Et({color:14172970,roughness:.7}),m=new Et({color:15909194,roughness:.7});ge(r,new Je(2.53,2.57,.22,16,1,!0),v,0,1.6,0,0,!1),ge(r,new Je(2.47,2.5,.14,16,1,!0),m,0,2.2,0,0,!1);for(const[_,P]of[[-3.3,1.8],[3.3,1.8]])ge(r,new Je(.3,.34,3.4,8),u,_,2.3,P),[[14172970,1.4],[3054550,2.3],[15909194,3.2]].forEach(([E,R])=>ge(r,new Je(.36,.36,.3,8),new Et({color:E,roughness:.6}),_,R,P)),ge(r,new nt(1.4,.16,.2),m,_,3.7,P);const p=new _i(3.4,3.2,18,3);ge(r,p,d,0,4.8,0),ge(r,new Je(3.45,3.3,.35,18,1,!0),d,0,3.3,0);for(const _ of[-1,1])ge(r,new Ii(1.2,.13,8,16,Math.PI*.8),f,_*1.4,1.6,-4.2,0).rotation.set(0,0,_>0?.3:Math.PI-.3);for(const[_,P]of[[-2.4,-3],[2.4,-3]])ge(r,new Je(.16,.2,3,8),u,_,2.1,P),ge(r,new an(.38,12,10),f,_,3.8,P),c(_,4.4,P,.8);a.muzzle.set(0,7.6,0),ge(h,new Je(.6,.8,.6,10),u,0,0,0);const x=ge(h,new nt(.25,.25,2.6),u,0,.5,.2);x.rotation.x=-.5,ge(h,new an(.42,10,8),$t("rock",9078140),0,1.1,-.9),h.position.set(0,6.6,0);const y=tl(e,1.3,2);y.position.set(0,9.4,.2),r.add(y),ge(r,new Je(.06,.06,3,6),u,0,8.3,0)}else if(i==="demir"){const u=$t("stone",10656912),d=$t("stone",8222573),f=$t("tile",e),g=$t("plank",6965802),v=yi(16756800,2.2);ge(r,new nt(4.4,5.2,4.4),u,0,3.2,0),Pb(r,u,4.4,4.4,5.8);for(const[p,x]of[[3.2,3.2],[-3.2,3.2],[3.2,-3.2],[-3.2,-3.2]]){ge(r,new Je(1.15,1.3,5.6,16),d,p,3.4,x),Rb(r,d,1.15,6.2,8,.36);const y=ge(r,new _i(1.45,2.2,16),f,p,7.6,x);y.position.y=7.4;const _=tl(e,.7,1.1);_.position.set(p,9.7,x),r.add(_),ge(r,new Je(.04,.04,1.4,6),g,p,9.2,x),ge(r,new Ii(1.2,.07,6,24).rotateX(Math.PI/2),l,p,6.2,x,0,!1);const P=Math.atan2(p,x);for(const E of[2.6,4.6])ge(r,new nt(.26,.55,.1),v,p+Math.sin(P)*1.2,E,x+Math.cos(P)*1.2,P,!1)}for(const p of[3.2,4.8])for(const x of[-1.1,1.1])ge(r,new nt(.34,.6,.1),v,x,p,-2.22,0,!1);for(const[p,x,y,_]of[[0,3.2,4.2,.8],[0,-3.2,4.2,.8],[3.2,0,.8,4.2],[-3.2,0,.8,4.2]])ge(r,new nt(y,3.2,_),d,p,2.2,x);ge(r,new nt(1.6,2.4,.3),g,0,1.8,-3.65),ge(r,new Ii(.8,.12,6,16,Math.PI),d,0,3,-3.6,0),c(-1.3,3.4,-3.75,.7),c(1.3,3.4,-3.75,.7),a.muzzle.set(0,7.2,0),ge(h,new nt(.5,.5,2.4),g,0,.2,0);const m=ge(h,new Ii(1,.08,6,20,Math.PI),g,0,.25,-.7);m.rotation.x=Math.PI/2,ge(h,new Je(.4,.5,.5,8),d,0,-.2,0),h.position.set(0,6.6,0)}else if(i==="yildiz"){const u=$t("metal",12107976),d=$t("metal",5265503),f=yi(e,2.6);ge(r,new Je(3.4,4,2.4,6),u,0,1.8,0,Math.PI/6),ge(r,new Je(2.4,3.2,2.4,6),u,0,4.2,0,Math.PI/6);for(let v=0;v<6;v++){const m=v/6*Math.PI*2;ge(r,new nt(.16,1.6,.16),f,Math.cos(m)*3.55,1.9,Math.sin(m)*3.55,-m),ge(r,new nt(1.2,.5,1),d,Math.cos(m+.5)*3.9,.9,Math.sin(m+.5)*3.9,-m)}ge(r,new Ii(2.8,.08,6,36),f,0,3.05,0).rotation.x=Math.PI/2;const g=ge(r,new an(1.1,18,10,0,Math.PI*2,0,Math.PI/2.6),d,2.2,6.2,1.6);g.rotation.x=-.9,ge(r,new Je(.08,.08,1.4,6),u,2.2,5.6,1.6),ge(r,new Je(.05,.05,3,6),u,-1.8,7,1.2),ge(r,new an(.16,10,8),yi(16726586,3),-1.8,8.5,1.2),ge(r,new nt(1.8,1.9,.3),d,0,1.6,-3.55),ge(r,new nt(1.4,.12,.32),f,0,2.7,-3.58),a.muzzle.set(0,7,0),ge(h,new an(.9,18,12,0,Math.PI*2,0,Math.PI/2),u,0,0,0);for(const v of[-.3,.3])ge(h,new Je(.12,.14,1.8,10).rotateX(Math.PI/2),d,v,.35,-.9);ge(h,new nt(.9,.08,.1),f,0,.55,-.45),h.position.set(0,5.5,0)}else if(i==="gunes"){const u=$t("block",14201466),d=$t("block",12884578),f=new Et({color:16763210,metalness:.85,roughness:.28,emissive:3810304,emissiveIntensity:.4}),g=yi(e,.9),v=yi(e,2.2);[[7.2,1.1],[5.8,1.1],[4.4,1.1],[3,1]].forEach(([p,x],y)=>{const _=.6+y*1.1+x/2;ge(r,new nt(p,x,p),y%2?d:u,0,_,0),ge(r,new nt(p+.04,.08,p+.04),g,0,_+x/2-.05,0,0,!1)});for(let p=0;p<6;p++)ge(r,new nt(1.6,.36,.5),d,0,.75+p*.36,-3.4+p*.32);ge(r,new nt(1.2,1.6,.2),$t("plank",5913114),0,1.4,-3.62),ge(r,new nt(1.5,.2,.3),f,0,2.3,-3.62);for(const[p,x]of[[3.4,3.4],[-3.4,3.4],[3.4,-3.4],[-3.4,-3.4]])ge(r,new Je(.28,.42,4.2,4),u,p,2.7,x,Math.PI/4),ge(r,new _i(.32,.6,4),f,p,5.1,x,Math.PI/4);c(-1.9,4.9,-1.9,.8),c(1.9,4.9,-1.9,.8);const m=tl(e,.9,1.4);m.position.set(-1.6,7.4,1.6),r.add(m),ge(r,new Je(.05,.05,2,6),f,-1.6,6.5,1.6),a.muzzle.set(0,7.4,0),ge(h,new Je(.7,.9,.5,12),d,0,-.2,0),ge(h,new Je(.85,.85,.14,24).rotateX(Math.PI/2),f,0,.75,0);for(let p=0;p<10;p++){const x=p/10*Math.PI*2,y=ge(h,new _i(.12,.5,6),f,Math.cos(x)*1.1,.75+Math.sin(x)*1.1,0);y.rotation.z=x-Math.PI/2}ge(h,new an(.3,14,10),v,0,.75,-.1),h.position.set(0,5.6,0)}else{const u=$t("flesh",6961802),d=$t("flesh",3809360),f=yi(12614655,2.4),g=new Et({color:14207208,roughness:.5});ge(r,Fo(new an(3.2,28,18,0,Math.PI*2,0,Math.PI/1.9),.12),u,0,.5,0),ge(r,Fo(new an(1.8,22,14),.15),d,0,3.9,0);for(let v=0;v<7;v++){const m=v/7*Math.PI*2;ge(r,new _i(.35,3.2,10),g,Math.cos(m)*3.1,1.8,Math.sin(m)*3.1).rotation.set(Math.sin(m)*.5,0,-Math.cos(m)*.5)}for(let v=0;v<9;v++){const m=v/9*Math.PI*2+.3;ge(r,new an(.32,14,10),f,Math.cos(m)*2.75,1.4+v%3*.55,Math.sin(m)*2.75)}for(const[v,m]of[[-2.8,-2.4],[2.6,2.4],[-2.2,2.6]])ge(r,Fo(new an(1,18,12),.18),d,v,1.2,m),ge(r,new an(.25,10,8),f,v,2.1,m);a.muzzle.set(0,6.5,0),ge(h,Fo(new an(.75,16,12),.2),u,0,0,0),ge(h,new Je(.25,.4,1,10).rotateX(Math.PI/2),d,0,.1,-.7),ge(h,new an(.22,10,8),f,0,.1,-1.2),h.position.set(0,5.6,0)}return r.add(h),a.damagePts=[[-2,3.5,1.5],[2.2,4.5,-1],[.5,6,.8]].map(([u,d,f])=>new A(u,d,f)),r.updateMatrixWorld(!0),a.worldPt=u=>u.clone().applyMatrix4(r.matrixWorld),a}const Lb=`
attribute float size; attribute float alpha; attribute vec3 color;
varying vec3 vC; varying float vA; uniform float uScale;
void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = size * uScale / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }`,kb=`varying vec3 vC; varying float vA;
void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; float a = 1.0 - smoothstep(0.0, 1.0, r); a = a * a;
  float core = 1.0 - smoothstep(0.0, 0.32, r); vec3 c = vC + (vec3(1.0) - vC) * core * 0.3 * vA;
  gl_FragColor = vec4(c * (a + core * 0.35) * vA, 1.0); }`,Db=`varying vec3 vC; varying float vA;
void main(){ vec2 p = gl_PointCoord - 0.5; float r = length(p) * 2.0;
  float n = 0.82 + 0.18 * sin(p.x * 17.0 + p.y * 11.0) * sin(p.y * 13.0 - p.x * 7.0);
  float a = (1.0 - smoothstep(0.25, 1.0, r)) * n; if (a < 0.01) discard; gl_FragColor = vec4(vC * (0.85 + 0.3 * (0.5 - p.y)), a * vA); }`;class Mf{constructor(e,t,n){this.n=t,this.i=0,this.live=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.a0=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.c0=new Float32Array(t*3),this.c1=new Float32Array(t*3);const s=new Nt;s.setAttribute("position",new Lt(this.pos,3)),s.setAttribute("color",new Lt(this.col,3)),s.setAttribute("size",new Lt(this.size,1)),s.setAttribute("alpha",new Lt(this.alpha,1)),this.mat=new Ct({vertexShader:Lb,fragmentShader:n?kb:Db,uniforms:{uScale:{value:400}},transparent:!0,depthWrite:!1,blending:n?on:qs}),this.pts=new Tl(s,this.mat),this.pts.frustumCulled=!1,this.pts.renderOrder=n?6:5,e.add(this.pts);for(let r=0;r<t;r++)this.pos[r*3+1]=-999}emit(e,t,n,s,r,a,o,l,c,h,u,d,f=0,g=0){const v=this.i=(this.i+1)%this.n;this.pos[v*3]=e,this.pos[v*3+1]=t,this.pos[v*3+2]=n,this.vel[v*3]=s,this.vel[v*3+1]=r,this.vel[v*3+2]=a,this.life[v]=this.max[v]=o,this.s0[v]=l,this.s1[v]=c,this.a0[v]=h,this.grav[v]=f,this.drag[v]=g,this.c0[v*3]=u.r,this.c0[v*3+1]=u.g,this.c0[v*3+2]=u.b,this.c1[v*3]=d.r,this.c1[v*3+1]=d.g,this.c1[v*3+2]=d.b}update(e){for(let n=0;n<this.n;n++){if(this.life[n]<=0)continue;if(this.life[n]-=e,this.life[n]<=0){this.pos[n*3+1]=-999,this.alpha[n]=0;continue}const s=1-this.life[n]/this.max[n],r=Math.max(0,1-this.drag[n]*e);this.vel[n*3]*=r,this.vel[n*3+2]*=r,this.vel[n*3+1]=this.vel[n*3+1]*r-this.grav[n]*e,this.pos[n*3]+=this.vel[n*3]*e,this.pos[n*3+1]+=this.vel[n*3+1]*e,this.pos[n*3+2]+=this.vel[n*3+2]*e,this.pos[n*3+1]<.05&&this.grav[n]>0&&(this.pos[n*3+1]=.05,this.vel[n*3+1]*=-.3,this.vel[n*3]*=.6,this.vel[n*3+2]*=.6),this.size[n]=this.s0[n]+(this.s1[n]-this.s0[n])*s,this.alpha[n]=this.a0[n]*Math.min(1,(1-s)*2.2)*Math.min(1,s*12+.3);for(let a=0;a<3;a++)this.col[n*3+a]=this.c0[n*3+a]+(this.c1[n*3+a]-this.c0[n*3+a])*s}const t=this.pts.geometry.attributes;t.position.needsUpdate=t.color.needsUpdate=t.size.needsUpdate=t.alpha.needsUpdate=!0}}function Ub(i="rgba(255,255,255,1)",e="rgba(255,255,255,0)",t=128){const n=document.createElement("canvas");n.width=n.height=t;const s=n.getContext("2d"),r=s.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);r.addColorStop(0,i),r.addColorStop(.35,i.replace(/[\d.]+\)$/,"0.55)")),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(0,0,t,t);const a=new Za(n);return a.colorSpace=Qt,a}function Nb(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");for(let n=0;n<40;n++){const s=10+Math.random()*40,r=Math.random()*6.28,a=Math.random()*24,o=t.createRadialGradient(64+Math.cos(r)*a,64+Math.sin(r)*a,0,64+Math.cos(r)*a,64+Math.sin(r)*a,s);o.addColorStop(0,"rgba(20,14,10,0.22)"),o.addColorStop(1,"rgba(20,14,10,0)"),t.fillStyle=o,t.fillRect(0,0,128,128)}return new Za(e)}function Fb(i=128){const e=document.createElement("canvas");e.width=e.height=i;const t=e.getContext("2d");t.globalCompositeOperation="lighter";const n=t.createRadialGradient(i/2,i/2,0,i/2,i/2,i*.22);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,i,i);for(const[r,a]of[[.05,0],[.05,Math.PI/2],[.025,Math.PI/4],[.025,-Math.PI/4]]){t.save(),t.translate(i/2,i/2),t.rotate(a);const o=t.createLinearGradient(-i/2,0,i/2,0);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.95)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.beginPath(),t.ellipse(0,0,i/2,i*r,0,0,Math.PI*2),t.fill(),t.restore()}const s=new Za(e);return s.colorSpace=Qt,s}const Ob=`uniform vec3 uC; uniform float uO, uK; varying vec2 vUv;
void main(){ float r = length(vUv - 0.5) * 2.0; float w = mix(0.28, 0.06, uK);
  float band = 1.0 - smoothstep(0.0, w, abs(r - (1.0 - w * 0.5)));
  float fill = (1.0 - smoothstep(0.0, 1.0, r)) * 0.18 * (1.0 - uK);
  float hot = 1.0 - smoothstep(0.0, w * 0.35, abs(r - (1.0 - w * 0.5)));
  gl_FragColor = vec4((uC * (band + fill) + vec3(hot) * 0.5) * uO, 1.0); }`,Tt=i=>new de(i),Fe=(i,e)=>i+Math.random()*(e-i);class Bb{constructor(e,t){this.q=t,this.scene=e,this.add=new Mf(e,t.high?2600:1400,!0),this.norm=new Mf(e,t.high?1400:800,!1),this.rings=[],this.flashes=[],this.scorch=[],this.debris=[];const n=new vn(2,2).rotateX(-Math.PI/2);for(let h=0;h<20;h++){const u=new we(n,new Ct({uniforms:{uC:{value:new de},uO:{value:1},uK:{value:0}},transparent:!0,depthWrite:!1,blending:on,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:Ob}));u.visible=!1,u.renderOrder=4,e.add(u),this.rings.push({m:u,t:0,d:1,r:1})}const s=Ub();for(let h=0;h<24;h++){const u=new zd(new gh({map:s,transparent:!0,depthWrite:!1,blending:on,fog:!1}));u.visible=!1,u.renderOrder=7,e.add(u),this.flashes.push({s:u,t:0,d:.1,sz:1})}const r=Fb();this.stars=[];for(let h=0;h<10;h++){const u=new zd(new gh({map:r,transparent:!0,depthWrite:!1,blending:on,fog:!1}));u.visible=!1,u.renderOrder=8,e.add(u),this.stars.push({s:u,t:0,d:.2,sz:1})}this.lights=[];for(let h=0;h<(t.high?2:t.gfx==="low"?0:1);h++){const u=new lu(16752704,0,14,1.6);u.position.set(0,-50,0),e.add(u),this.lights.push({L:u,t:1,d:1,i:0})}const a=Nb(),o=new vn(1,1).rotateX(-Math.PI/2);for(let h=0;h<14;h++){const u=new we(o,new Wt({map:a,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));u.visible=!1,u.renderOrder=1,e.add(u),this.scorch.push({m:u,t:0})}const l=new Al(.16,0),c=new Et({color:7169372,roughness:.9,flatShading:!0});this.debMesh=new Bi(l,c,120),this.debMesh.castShadow=!0,this.debMesh.count=0,this.debMesh.frustumCulled=!1,e.add(this.debMesh),this.m4=new We,this.qq=new wn,this.v=new A,this.e=new ei}setScale(e,t){const s=e.domElement.height/(2*Math.tan(Zt.degToRad(t.fov)/2));this.add.mat.uniforms.uScale.value=this.norm.mat.uniforms.uScale.value=s}sparks(e,t=16765562,n=10,s=5,r=3,a=.16){const o=Tt(t),l=Tt(t).multiplyScalar(.3);for(let c=0;c<n;c++){const h=Math.random()*6.28,u=Fe(.3,1)*s;this.add.emit(e.x,e.y,e.z,Math.cos(h)*u,Fe(.4,1)*r,Math.sin(h)*u,Fe(.25,.55),a,a*.4,1,o,l,12,1.5)}}smoke(e,t=6,n=1.4,s=1.3,r=4867650,a=2.2,o=.55){const l=Tt(r),c=Tt(r).lerp(Tt(10130830),.5);for(let h=0;h<t;h++)this.norm.emit(e.x+Fe(-.4,.4),e.y+Fe(0,.4),e.z+Fe(-.4,.4),Fe(-.5,.5),s*Fe(.6,1.2),Fe(-.5,.5),a*Fe(.7,1.2),n*.5,n*Fe(1.6,2.4),o,l,c,-.15,.8)}fire(e,t=6,n=.9,s=2.2){for(let r=0;r<t;r++)this.add.emit(e.x+Fe(-.3,.3),e.y+Fe(0,.3),e.z+Fe(-.3,.3),Fe(-.3,.3),s*Fe(.6,1.2),Fe(-.3,.3),Fe(.35,.7),n,n*.25,.9,Tt(16762976),Tt(13643802),-.5,1)}dust(e,t=8,n=.8,s=2.5,r=11902072){const a=Tt(r),o=Tt(r).multiplyScalar(1.15);for(let l=0;l<t;l++){const c=Math.random()*6.28,h=Fe(.5,1)*s;this.norm.emit(e.x,e.y+.15,e.z,Math.cos(c)*h,Fe(.3,1.2),Math.sin(c)*h,Fe(.6,1.1),n*.6,n*1.8,.45,a,o,-.2,2.5)}}magic(e,t,n=14,s=2.5,r=.35){const a=Tt(t),o=Tt(t).lerp(Tt(16777215),.4);for(let l=0;l<n;l++){const c=Math.random()*6.28,h=Fe(.3,1)*s;this.add.emit(e.x,e.y,e.z,Math.cos(c)*h,Fe(.5,2.5),Math.sin(c)*h,Fe(.4,.9),r,r*.2,1,o,a,-1,2)}}trail(e,t,n=.22,s=.25,r=.8){const a=Tt(t);this.add.emit(e.x,e.y,e.z,0,0,0,s,n,n*.2,r,a,a.clone().multiplyScalar(.4))}blood(e,t=16777215,n=6){this.sparks(e,t,n,2.5,2.5,.12)}flash(e,t=16773824,n=1.6,s=.09){const r=this.flashes.find(a=>!a.s.visible)||this.flashes[0];r.s.visible=!0,r.s.position.copy(e),r.s.material.color.set(t),r.t=0,r.d=s,r.sz=n,r.s.scale.setScalar(n)}ring(e,t=16777215,n=3,s=.5,r=.9){const a=this.rings.find(o=>!o.m.visible)||this.rings[0];a.m.visible=!0,a.m.position.set(e.x,.08,e.z),a.m.material.uniforms.uC.value.set(t),a.t=0,a.d=s,a.r=n,a.o=r}scorchAt(e,t=2.5){const n=this.scorch.reduce((s,r)=>s.t>r.t?s:r);n.m.visible=!0,n.m.position.set(e.x,.04,e.z),n.m.scale.set(t*2,1,t*2),n.m.rotation.y=Math.random()*6,n.t=0,n.m.material.opacity=1}rubble(e,t=14,n=5){for(let s=0;s<t;s++){const r=Math.random()*6.28,a=Fe(.4,1)*n;this.debris.push({x:e.x,y:e.y,z:e.z,vx:Math.cos(r)*a,vy:Fe(3,8),vz:Math.sin(r)*a,r:Math.random()*6,vr:Fe(-8,8),t:0,sc:Fe(.7,2.2)})}this.debris.length>120&&this.debris.splice(0,this.debris.length-120)}impact(e,t,n){switch(t){case"metal":this.sparks(e,16773296,9,4.5,3),this.flash(e,16774352,.9,.06);break;case"blunt":this.dust(e,4,.5,1.6,13615272),this.sparks(e,16769712,4,2.5,2);break;case"ice":this.sparks(e,12577535,10,4,3,.18),this.magic(e,10477823,6,2,.25);break;case"zap":this.sparks(e,n||10475775,8,3.5,2.5),this.flash(e,n||10475775,1,.07);break;case"magic":this.magic(e,n||12946431,16,3),this.flash(e,n||12946431,1.6,.12);break;case"arrow":this.dust(e,2,.35,1,14207144),this.sparks(e,16769184,3,2,1.5,.1);break;default:this.sparks(e,16771264,5,3,2)}}streaks(e,t,n=10,s=8,r=.14){const a=Tt(t).lerp(Tt(16777215),.35),o=Tt(t).multiplyScalar(.25);for(let l=0;l<n;l++){const c=Math.random()*6.28,h=Fe(.15,.9),u=Fe(.6,1)*s;for(let d=0;d<3;d++){const f=1-d*.16;this.add.emit(e.x,e.y,e.z,Math.cos(c)*u*f,h*u*.6*f,Math.sin(c)*u*f,Fe(.16,.3),r*(1-d*.25),r*.2,1,a,o,9,3.5)}}}embers(e,t,n=10,s=.13){const r=Tt(t).lerp(Tt(16777215),.2),a=Tt(t).multiplyScalar(.4);for(let o=0;o<n;o++)this.add.emit(e.x+Fe(-.5,.5),e.y+Fe(-.2,.4),e.z+Fe(-.5,.5),Fe(-.6,.6),Fe(1.2,3),Fe(-.6,.6),Fe(.7,1.3),s,s*.3,.9,r,a,-.6,1.2)}soul(e,t){const n=Tt(t).lerp(Tt(16777215),.35),s=Tt(t).multiplyScalar(.5),r=this.q.high?9:5;for(let a=0;a<r;a++){const o=a/r*6.28;this.add.emit(e.x+Math.cos(o)*.25,e.y+Fe(-.2,.3),e.z+Math.sin(o)*.25,Math.cos(o+1.6)*.6,Fe(1.6,2.6),Math.sin(o+1.6)*.6,Fe(.9,1.3),.3,.05,.85,n,s,-.4,.6)}this.add.emit(e.x,e.y+.3,e.z,0,1.6,0,1.1,.9,.2,.7,n,s,-.2,.5)}groundWave(e,t=13351060,n=3.5,s=26){const r=Tt(t),a=Tt(t).multiplyScalar(1.1);for(let o=0;o<s;o++){const l=o/s*6.28+Fe(-.1,.1),c=n*Fe(2.2,3);this.norm.emit(e.x+Math.cos(l)*.4,.2,e.z+Math.sin(l)*.4,Math.cos(l)*c,Fe(.2,.8),Math.sin(l)*c,Fe(.5,.8),.6,1.9,.5,r,a,0,3.8)}}hit(e,t,n=1,s){if(this.impact(e,t,t==="zap"||t==="magic"?s:null),n<2)return;const r=Math.min(3,n-1),a=s??16773312,o=xi(e.x,0,e.z),l=!this.q.high;this.flash(e,a,1.5+r*1.2,.07+r*.035),this.flash(e,16777215,.7+r*.55,.05+r*.01),this.streaks(e,a,(l?4:7)+r*(l?3:6),6+r*2.5),this.ring(o,a,1.1+r*.9,.26+r*.07,.85),n>=3&&(this.ring(o,16777215,1.8+r*.9,.4,.45),this.dust(o,l?5:9,.9+r*.15,3+r),this.rubble(xi(e.x,.5,e.z),2+r,3.5+r),l||this.embers(e,a,6+r*4)),n>=4&&(this.groundWave(o,13351060,3.6,l?14:26),this.flash(xi(e.x,e.y+.5,e.z),a,4.5,.17),this.sparks(e,a,l?10:22,9,7,.2),this.scorchAt(o,1.2),this.light(e,a,10,.25,7)),n>=3&&this.star(xi(e.x,e.y+.2,e.z),a,1.6+r*.9,.16+r*.03)}star(e,t=16777215,n=2,s=.22){const r=this.stars.find(a=>!a.s.visible)||this.stars[0];r.s.visible=!0,r.s.position.copy(e),r.s.material.color.set(t),r.s.material.rotation=Math.random()*.8,r.t=0,r.d=s,r.sz=n,r.s.scale.setScalar(n*.5)}light(e,t=16752704,n=40,s=.35,r=14){if(!this.lights.length)return;const a=this.lights.reduce((o,l)=>o.L.intensity<=l.L.intensity?o:l);a.L.intensity>n*.5&&a.t<a.d||(a.L.position.set(e.x,Math.max(1.2,e.y+1),e.z),a.L.color.set(t),a.L.distance=r,a.i=n,a.L.intensity=n,a.t=0,a.d=s)}fireball(e,t=1,n=16){const s=Tt(16762992),r=Tt(16738832),a=Tt(8000004);for(let o=0;o<n;o++){const l=Math.random()*6.28,c=Math.random()*1.2,h=Fe(1.2,3.2)*t,u=Math.cos(c);this.add.emit(e.x,e.y,e.z,Math.cos(l)*h*u,Math.sin(c)*h+Fe(.5,2),Math.sin(l)*h*u,Fe(.35,.7),t*Fe(2,3),t*.7,.8,o%4?r:s,a,-1.2,3.2)}for(let o=0;o<Math.ceil(n/3);o++)this.add.emit(e.x+Fe(-.3,.3),e.y+Fe(0,.4),e.z+Fe(-.3,.3),0,Fe(.5,1.5),0,Fe(.18,.3),t*2.4,t*1,.6,s,r,0,1)}arcs(e,t,n=10,s=7){const r=Tt(t).lerp(Tt(16777215),.4),a=Tt(t).multiplyScalar(.3);for(let o=0;o<n;o++){const l=Math.random()*6.28,c=Fe(.4,1)*s,h=Fe(4,9);for(let u=0;u<4;u++){const d=1-u*.07;this.add.emit(e.x,e.y,e.z,Math.cos(l)*c*d,h*d,Math.sin(l)*c*d,Fe(.7,1.1)-u*.06,.16-u*.03,.04,1-u*.18,r,a,14,.6)}}}explosion(e,t=1,n=16752704){const s=!this.q.high,r=Math.sqrt(t),a=xi(e.x,e.y+.5,e.z);this.flash(xi(e.x,e.y+1,e.z),16773312,4.5*t,.16),this.flash(xi(e.x,e.y+.8,e.z),n,7*t,.28),this.star(xi(e.x,e.y+1.2,e.z),16774360,6*r,.28),this.light(a,n,18*t,.4,8+5*t),this.fireball(a,r*.9,Math.round((s?10:18)*t)),this.fire(xi(e.x,e.y+.3,e.z),Math.round((s?8:14)*t),1.5*t,3.5*t),this.streaks(a,n,Math.round((s?6:12)*t),9*r,.2),this.arcs(a,n,Math.round((s?4:9)*t),6*r),this.smoke(xi(e.x,e.y+.8,e.z),Math.round((s?7:12)*t),2.2*t,2.6,3880497,3.2,.55),this.dust(e,Math.round((s?8:14)*t),1.4*t,5*t),this.groundWave(e,13351060,3*r,s?14:22),this.ring(e,16777215,3.2*t,.3,.8),this.ring(e,n,5.5*t,.7,.9),this.scorchAt(e,2.4*t),this.rubble(xi(e.x,e.y+.6,e.z),Math.round(10*t),5*t)}update(e){this.add.update(e),this.norm.update(e);for(const n of this.rings)if(n.m.visible){n.t+=e;const s=n.t/n.d;if(s>=1){n.m.visible=!1;continue}const r=n.r*(.2+.8*(1-(1-s)*(1-s)));n.m.scale.set(r,1,r);const a=n.m.material.uniforms;a.uO.value=(1-s)*n.o,a.uK.value=s}for(const n of this.stars)if(n.s.visible){n.t+=e;const s=n.t/n.d;if(s>=1){n.s.visible=!1;continue}n.s.material.opacity=1-s*s,n.s.material.rotation+=e*1.5,n.s.scale.setScalar(n.sz*(.5+Math.sin(Math.min(1,s*2.5)*1.57)*.7))}for(const n of this.lights)if(n.t<n.d){n.t+=e;const s=Math.min(1,n.t/n.d);n.L.intensity=n.i*(1-s)*(1-s),s>=1&&(n.L.position.y=-50)}for(const n of this.flashes)if(n.s.visible){n.t+=e;const s=n.t/n.d;if(s>=1){n.s.visible=!1;continue}n.s.material.opacity=1-s,n.s.scale.setScalar(n.sz*(.8+s*.5))}for(const n of this.scorch)n.m.visible&&(n.t+=e,n.t>14&&(n.m.material.opacity=Math.max(0,1-(n.t-14)/4),n.t>18&&(n.m.visible=!1)));let t=0;for(const n of this.debris){if(n.t+=e,n.t>4)continue;(n.y>.12||n.vy>0)&&(n.vy-=18*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.r+=n.vr*e,n.y<.12&&(n.y=.12,n.vy*=-.3,n.vx*=.5,n.vz*=.5,n.vr*=.5));const s=n.t>3?(n.t-3)*.3:0;this.m4.compose(this.v.set(n.x,n.y-s,n.z),this.qq.setFromEuler(this.e.set(n.r,n.r*.7,0)),new A(n.sc,n.sc,n.sc)),this.debMesh.setMatrixAt(t++,this.m4)}this.debris=this.debris.filter(n=>n.t<=4),this.debMesh.count=t,this.debMesh.instanceMatrix.needsUpdate=!0}}const xi=(i,e,t)=>new A(i,e,t),Li=44100,Ze=Math.random,ct=i=>440*Math.pow(2,(i-69)/12),_c=new Map;function zb(i,e){const t=e+Math.ceil(i*10);if(_c.has(t))return _c.get(t);const n=Math.ceil(Math.ceil(i*10)/10*Li),s=new Float32Array(n);let r=0,a=0,o=0,l=0;for(let c=0;c<n;c++){const h=Math.random()*2-1;e==="brown"?(r=(r+.02*h)/1.02,s[c]=r*3.5):e==="pink"?(a=.99765*a+h*.099046,o=.963*o+h*.2965,l=.57*l+h*1.0526,s[c]=(a+o+l+h*.1848)*.22):s[c]=h}return _c.set(t,s),s}function ke(i,e,t,n="white"){const s=zb(t+.1,n),r=i.createBuffer(1,s.length,Li);r.copyToChannel(s,0);const a=i.createBufferSource();return a.buffer=r,a.start(e,Math.random()*.05),a.stop(e+t+.05),a}function Q(i,e,t,n,s,r=0){const a=i.createGain();return a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(n,e+t),r&&a.gain.setValueAtTime(n,e+t+r),a.gain.exponentialRampToValueAtTime(1e-4,e+t+r+s),a}function Ge(i,e,t,n,s,r){const a=i.createOscillator();return a.type=e,a.frequency.setValueAtTime(t,s),n&&n!==t&&a.frequency.exponentialRampToValueAtTime(n,s+r),a.start(s),a.stop(s+r+.05),a}function me(i,e,t,n=1,s,r=0,a=.1){const o=i.createBiquadFilter();return o.type=e,o.frequency.setValueAtTime(t,r),o.Q.value=n,s&&o.frequency.exponentialRampToValueAtTime(s,r+a),o}const Y=(...i)=>{for(let e=0;e<i.length-1;e++)i[e].connect(i[e+1]);return i[i.length-1]};function Wn(i,e,t,n,s,r){n.forEach((a,o)=>{const l=s[o]??s[s.length-1];Y(Ge(i,"sine",a,a,t,l+.05),Q(i,t,.002,r/(o*.5+1),l),e)})}function Hb(i,e=6){const t=i.createWaveShaper(),n=1024,s=new Float32Array(n);for(let r=0;r<n;r++){const a=r/(n-1)*2-1;s[r]=Math.tanh(a*e)/Math.tanh(e)}return t.curve=s,t}function Gb(i,e=1.6,t=3){const n=i.createConvolver(),s=Math.floor(e*Li),r=i.createBuffer(2,s,Li);for(let a=0;a<2;a++){const o=r.getChannelData(a);for(let l=0;l<s;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/s,t)}return n.buffer=r,n}function Yt(i,e,t=.3,n=1.6){const s=i.createGain();s.gain.value=t;const r=Gb(i,n);return s.connect(r),r.connect(e),s}function yr(i,e,t,n,s,r,a,o,l="white",c=.01){Y(ke(i,t,n,l),me(i,"bandpass",s,a,r,t,n),Q(i,t,c,o,n-c),e)}const bf=(i,e,t,n)=>(s,r)=>{const o=.85+Ze()*.3,l=s.createBiquadFilter();l.type="bandpass",l.Q.value=1.3,l.frequency.setValueAtTime(i*o,.005),l.frequency.exponentialRampToValueAtTime(e*o,.005+t*.4),l.frequency.exponentialRampToValueAtTime(i*1.3*o,.005+t),Y(ke(s,.005,t),l,Q(s,.005,t*.35,n,t*.65),r)};function ft(i,e,t,n,s,r,a,o=0){const l=Ge(i,"sine",n,s,t,r);o?Y(l,Hb(i,o),Q(i,t,.002,a,r),e):Y(l,Q(i,t,.002,a,r),e)}const ns={swing:{d:.4,v:4,f:bf(500,2600,.32,.55)},swingHeavy:{d:.55,v:3,f:bf(230,1300,.46,.8)},clang:{d:.9,v:4,f(i,e){const t=520+Ze()*220,n=.005;Y(ke(i,n,.05),me(i,"highpass",2500),Q(i,n,.001,.6,.04),e),Wn(i,e,n,[t,t*2.41,t*3.93,t*5.6,t*7.2],[.55,.38,.27,.18,.12],.22),ft(i,e,n,190,90,.08,.35)}},chop:{d:.4,v:4,f(i,e){const n=.9+Ze()*.25;ft(i,e,.005,150*n,55,.16,.9,3),Y(ke(i,.005,.1),me(i,"bandpass",900*n,1),Q(i,.005,.001,.7,.08),e),Y(ke(i,.005,.05),me(i,"highpass",3e3),Q(i,.005,.001,.3,.03),e),Wn(i,e,.005,[320*n,710*n],[.09,.06],.14)}},slash:{d:.3,v:4,f(i,e){Y(ke(i,.005,.12),me(i,"bandpass",4200,.8),Q(i,.005,.004,.55,.1),e),Wn(i,e,.005+.01,[3100+Ze()*400,4700,6100],[.14,.1,.07],.07),ft(i,e,.005,160,80,.06,.3)}},thud:{d:.35,v:3,f(i,e){ft(i,e,.005,115,45,.2,.9,2),Y(ke(i,.005,.12,"pink"),me(i,"lowpass",600),Q(i,.005,.002,.6,.1),e)}},punch:{d:.4,v:4,f(i,e){ft(i,e,.005,90,38,.22,1,5),Y(ke(i,.005,.08),me(i,"lowpass",900),Q(i,.005,.001,.8,.06),e),Y(ke(i,.005,.03),me(i,"bandpass",2200,1),Q(i,.005,.001,.35,.02),e)}},punchMetal:{d:.8,v:3,f(i,e){ns.punch.f(i,e),Wn(i,e,.01,[190,433,761,1120].map(t=>t*(.9+Ze()*.2)),[.6,.45,.3,.2],.2),Y(ke(i,.06,.6),me(i,"highpass",3500),Q(i,.06,.05,.22,.5),e)}},ice:{d:.6,v:3,f(i,e){ns.punch.f(i,e);for(let t=0;t<7;t++){const n=.01+Ze()*.16,s=2500+Ze()*4500;Y(Ge(i,"sine",s,s,n,.4),Q(i,n,.001,.07,.15+Ze()*.25),e)}}},bow:{d:.45,v:3,f(i,e){const n=95+Ze()*12;Y(Ge(i,"sawtooth",n,n*.96,.005,.3),me(i,"lowpass",2600,2,260,.005,.25),Q(i,.005,.001,.5,.28),e),Y(ke(i,.005,.03),me(i,"highpass",2e3),Q(i,.005,.001,.3,.02),e),yr(i,e,.005+.04,.16,1200,3200,1.5,.22)}},arrowHit:{d:.3,v:4,f(i,e){Y(ke(i,.005,.06),me(i,"bandpass",1400,2),Q(i,.005,.001,.6,.05),e),ft(i,e,.005,240,110,.08,.6),Wn(i,e,.005,[520,880],[.07,.05],.15)}},throw:{d:.5,v:3,f(i,e){const n=ke(i,.005,.42),s=me(i,"bandpass",900,1.5),r=i.createGain();r.gain.value=.5;const a=Ge(i,"sine",14,14,.005,.45),o=i.createGain();o.gain.value=.5,a.connect(o),o.connect(r.gain),Y(n,s,r,Q(i,.005,.12,.6,.3),e)}},shotgun:{d:.5,v:3,f(i,e){Y(ke(i,.005,.3),me(i,"lowpass",3200,.7,400,.005,.25),Q(i,.005,.001,.9,.26),e),ft(i,e,.005,150,45,.25,.9,3),Y(Ge(i,"square",1800,250,.005,.12),me(i,"lowpass",4e3),Q(i,.005,.001,.18,.12),e)}},laser:{d:.4,v:4,f(i,e){const n=.9+Ze()*.2;Y(Ge(i,"square",2600*n,300,.005,.18),me(i,"lowpass",5e3),Q(i,.005,.001,.22,.18),e),Y(Ge(i,"sawtooth",1300*n,150,.005,.15),Q(i,.005,.001,.14,.15),e),ft(i,e,.005,120,60,.12,.5)}},minigun:{d:.5,v:2,f(i,e){for(let t=0;t<5;t++){const n=.005+t*.058;Y(Ge(i,"square",1100,350,n,.05),me(i,"lowpass",4e3),Q(i,n,.001,.18,.05),e),Y(ke(i,n,.04),me(i,"highpass",1500),Q(i,n,.001,.25,.03),e),ft(i,e,n,110,60,.05,.35)}}},zapHit:{d:.3,v:4,f(i,e){Y(ke(i,.005,.12),me(i,"highpass",1800),Q(i,.005,.001,.45,.1),e),Y(Ge(i,"sine",900,160,.005,.12),Q(i,.005,.001,.35,.12),e)}},magic:{d:.8,v:3,f(i,e){const n=Yt(i,e,.45,1.2);for(const s of[520,780,1040,1560]){const r=Ge(i,"sine",s,s*1.6,.005,.45),a=Ge(i,"sine",9,9,.005,.5),o=i.createGain();o.gain.value=15,a.connect(o),o.connect(r.frequency);const l=Q(i,.005,.06,.08,.38);Y(r,l),l.connect(e),l.connect(n)}Y(ke(i,.005,.4),me(i,"highpass",6e3),Q(i,.005,.05,.12,.33),e)}},magicHit:{d:.7,v:3,f(i,e){Y(ke(i,.005,.4),me(i,"bandpass",700,3,200,.005,.35),Q(i,.005,.001,.9,.35),e),Y(Ge(i,"sine",420,90,.005,.35),Q(i,.005,.001,.5,.33),e),Wn(i,e,.005,[2200,3300],[.3,.25],.05)}},deathHuman:{d:.7,v:4,f(i,e){const t=.1+Ze()*.05;Y(ke(i,t,.3,"pink"),me(i,"lowpass",420),Q(i,t,.004,1,.26),e),ft(i,e,t,75,38,.2,.7),Y(ke(i,.01,.25),me(i,"bandpass",1500,1),Q(i,.01,.03,.22,.2),e);for(const n of[.14,.2,.27])Wn(i,e,t+n-.1,[2300+Ze()*300,3400],[.07,.05],.06)}},deathRobot:{d:1,v:3,f(i,e){Wn(i,e,.01,[140,310,520,890,1300],[.9,.7,.5,.35,.25],.28),Y(ke(i,.01,.35),me(i,"lowpass",2500),Q(i,.01,.001,.8,.3),e);const n=i.createOscillator();n.type="square";for(let s=0;s<16;s++)n.frequency.setValueAtTime(300+Ze()*1700,.01+s*.03);n.start(.01),n.stop(.01+.5),Y(n,me(i,"highpass",800),Q(i,.01,.001,.14,.45),e)}},deathAlien:{d:.8,v:3,f(i,e){const n=i.createBiquadFilter();n.type="bandpass",n.Q.value=7,n.frequency.setValueAtTime(300,.01),n.frequency.exponentialRampToValueAtTime(1400,.01+.12),n.frequency.exponentialRampToValueAtTime(180,.01+.5),Y(ke(i,.01,.55),n,Q(i,.01,.01,1.2,.45),e);const s=Ge(i,"sine",90,60,.01,.45),r=i.createGain(),a=Ge(i,"sine",18,18,.01,.45),o=i.createGain();o.gain.value=.5,r.gain.value=.5,a.connect(o),o.connect(r.gain),Y(s,r,Q(i,.01,.01,.6,.4),e),Y(ke(i,.01,.25),me(i,"lowpass",700),Q(i,.01,.001,.5,.2),e)}},deploy:{d:.7,v:3,f(i,e){ft(i,e,.005,120,40,.3,.9,2),Y(ke(i,.005,.45,"pink"),me(i,"lowpass",900),Q(i,.005,.01,.6,.38),e),Y(Ge(i,"sine",600,1300,.005,.3),Q(i,.005,.02,.1,.26),e)}},deployBig:{d:1.2,v:2,f(i,e){ns.deploy.f(i,e);const t=.05,n=Yt(i,e,.35);for(const s of[146.8,220]){const r=Q(i,t,.12,.12,.6,.25);Y(Ge(i,"sawtooth",s,s*.99,t,1),me(i,"lowpass",400,1,1600,t,.3),r),r.connect(e),r.connect(n)}}},boulder:{d:2.3,v:2,f(i,e){Y(Ge(i,"sine",1500,300,.01,.85),Q(i,.01,.2,.12,.65),e);const t=.9;Y(ke(i,t,1.3,"brown"),me(i,"lowpass",700),Q(i,t,.002,1.3,1.2),e),ft(i,e,t,70,28,1,1.1,3),Y(ke(i,t,.5),me(i,"bandpass",2500,1),Q(i,t,.01,.4,.45),e)}},arrows:{d:2,v:2,f(i,e){for(let t=0;t<12;t++){const n=Ze()*.55;yr(i,e,n,.25,4200,2200,3,.08)}for(let t=0;t<14;t++){const n=.7+Ze()*.9;Y(ke(i,n,.05),me(i,"bandpass",1300+Ze()*600,2),Q(i,n,.001,.35,.05),e),ft(i,e,n,220,110,.06,.3)}}},orbital:{d:2.2,v:2,f(i,e){Y(Ge(i,"sawtooth",180,2200,.01,1),me(i,"lowpass",3e3),Q(i,.01,.8,.22,.2),e);const t=1.05,n=Yt(i,e,.4,2),s=ke(i,t,.8),r=Q(i,t,.002,1.1,.7);Y(s,me(i,"lowpass",5e3,.7,300,t,.6),r,e),r.connect(n),ft(i,e,t,85,28,1,1.1,4),Wn(i,e,t,[880,1320,1760],[.5,.4,.3],.1)}},acid:{d:2,v:2,f(i,e){for(let t=0;t<28;t++){const n=Ze()*1.3,s=260+Ze()*700;Y(Ge(i,"sine",s,s*2.2,n,.06),Q(i,n,.003,.18,.05),e)}Y(ke(i,.05,1.4),me(i,"bandpass",3e3,.7),Q(i,.05,.2,.28,1.1),e)}},fortShot:{d:.7,v:3,f(i,e){ft(i,e,.005,95,34,.42,1.1,5),Y(ke(i,.005,.4),me(i,"lowpass",1800,.7,260,.005,.35),Q(i,.005,.001,.9,.35),e),Y(ke(i,.005,.05),me(i,"highpass",2500),Q(i,.005,.001,.35,.04),e)}},impactMid:{d:.45,v:3,f(i,e){ft(i,e,.004,135,52,.17,.9,4),Y(ke(i,.004,.09),me(i,"bandpass",1700+Ze()*600,.9),Q(i,.004,.001,.55,.07),e),Y(ke(i,.004,.025),me(i,"highpass",4200),Q(i,.004,.001,.4,.02),e)}},impactHeavy:{d:1.1,v:3,f(i,e){const n=Yt(i,e,.22,.9);ft(i,e,.004,92,30,.42,1.2,7),ft(i,n,.004,92,30,.3,.5),Y(ke(i,.004,.32,"brown"),me(i,"lowpass",1400,.8,300,.004,.3),Q(i,.004,.001,1,.3),e),Y(ke(i,.004,.05),me(i,"bandpass",2600,1.2),Q(i,.004,.001,.5,.04),e);for(let s=0;s<5;s++){const r=.05+Ze()*.25;Y(ke(i,r,.03),me(i,"bandpass",900+Ze()*2200,3),Q(i,r,.001,.22,.025),e)}}},impactMega:{d:2,v:2,f(i,e){const n=Yt(i,e,.38,1.8);ft(i,e,.004,70,24,.8,1.4,9),ft(i,n,.004,70,24,.6,.7),Y(ke(i,.004,.9,"brown"),me(i,"lowpass",2200,.7,180,.004,.8),Q(i,.004,.002,1.1,.8),e),Y(ke(i,.004,.7),me(i,"lowpass",3e3,.6,200,.004,.6),Q(i,.004,.002,.5,.6),n),Y(ke(i,.004,.06),me(i,"highpass",3e3),Q(i,.004,.001,.7,.05),e),Wn(i,n,.01,[110,233,377].map(s=>s*(.9+Ze()*.2)),[.9,.6,.4],.18);for(let s=0;s<8;s++){const r=.08+Ze()*.5;Y(ke(i,r,.04),me(i,"bandpass",700+Ze()*2500,3),Q(i,r,.001,.2,.03),e)}}},fortHit:{d:.6,v:3,f(i,e){Y(ke(i,.005,.35,"brown"),me(i,"lowpass",900),Q(i,.005,.001,1,.3),e);for(const n of[.03,.08,.14,.2])Y(ke(i,.005+n,.08),me(i,"bandpass",1300+Ze()*900,1.5),Q(i,.005+n,.001,.3,.06),e);ft(i,e,.005,70,45,.25,.6)}},fortDown:{d:3.6,v:1,f(i,e){const n=Yt(i,e,.5,2.5),s=Q(i,.01,.002,1.5,2.6);Y(ke(i,.01,2.8,"brown"),me(i,"lowpass",1400,.7,140,.01,2.4),s,e),s.connect(n),ft(i,e,.01,55,24,2,1.3,4);for(let r=0;r<16;r++){const a=.1+Ze()*1.8;Y(ke(i,a,.1),me(i,"bandpass",1800+Ze()*2500,2),Q(i,a,.001,.22,.08),e)}}},slowmo:{d:3,v:1,f(i,e){const t=Yt(i,e,.6,3),n=Q(i,.01,.05,.5,2.2);Y(ke(i,.01,2.4,"brown"),me(i,"lowpass",2400,1,160,.01,2),n,e),n.connect(t);const s=Q(i,.01,.02,.35,2.4);Y(Ge(i,"sine",140,38,.01,2.4),s,e);for(const r of[.55,.85,1.6,1.9])ft(i,e,r,62,40,.18,.55)}},surge:{d:3,v:1,f(i,e){const t=Yt(i,e,.6,2.5);ft(i,e,.01,52,28,1.8,1.1,2);const n=ke(i,.05,1.6),s=Q(i,.05,.9,.35,.7);Y(n,me(i,"bandpass",200,2,3200,.05,1.2),s,e),s.connect(t);for(const r of[62,66,69,74]){const a=Q(i,.3,.25,.08,1.8,.4);Y(Ge(i,"sawtooth",ct(r),ct(r),.3,2.6),me(i,"lowpass",2200),a),a.connect(e),a.connect(t)}}},freeze:{d:1.8,v:2,f(i,e){const t=Yt(i,e,.5,2);yr(i,e,.01,.5,6e3,900,2,.35);const n=.3;ft(i,e,n,160,60,.2,.6,3);for(let s=0;s<16;s++){const r=n+Ze()*.5,a=2200+Ze()*5200,o=Q(i,r,.001,.09,.25+Ze()*.5);Y(Ge(i,"sine",a,a*1.01,r,.8),o),o.connect(e),o.connect(t)}Y(ke(i,n,.9),me(i,"highpass",5500),Q(i,n,.01,.12,.8),e)}},heal:{d:2,v:2,f(i,e){const t=Yt(i,e,.55,2.2);[72,76,79,84,88].forEach((r,a)=>{const o=.02+a*.07,l=Q(i,o,.01,.13,1);Y(Ge(i,"sine",ct(r),ct(r),o,1.2),l),l.connect(e),l.connect(t)});const n=ke(i,.02,1.2),s=Q(i,.02,.4,.1,.8);Y(n,me(i,"bandpass",2e3,1,6e3,.02,1),s),s.connect(t)}},chain:{d:1.4,v:3,f(i,e){const n=Yt(i,e,.35,1.4);for(let s=0;s<7;s++){const r=.005+s*.06+Ze()*.02,a=Q(i,r,.001,.5,.09);Y(ke(i,r,.12),me(i,"bandpass",2500+Ze()*3e3,.8),a),a.connect(e),a.connect(n),Y(Ge(i,"sawtooth",70+Ze()*40,50,r,.1),me(i,"lowpass",1800),Q(i,r,.001,.25,.08),e)}ft(i,e,.005,120,40,.5,.8,4)}},bomb:{d:1.2,v:3,f(i,e){ft(i,e,.005,80,26,.7,1.2,5),Y(ke(i,.005,.8,"brown"),me(i,"lowpass",2400,.7,200,.005,.7),Q(i,.005,.001,1.1,.7),e);for(let n=0;n<6;n++){const s=.05+Ze()*.4;Y(ke(i,s,.06),me(i,"bandpass",2e3+Ze()*2500,2),Q(i,s,.001,.15,.05),e)}}},newCard:{d:2.6,v:1,f(i,e){const t=Yt(i,e,.5,2.2);yr(i,e,.01,.7,300,5e3,1.5,.25),ft(i,e,.7,70,30,.8,1,3),[60,64,67,72,76,79,84].forEach((n,s)=>{const r=.7+s*.06,a=Q(i,r,.005,.12,1.3);Y(Ge(i,"triangle",ct(n),ct(n),r,1.5),a),a.connect(e),a.connect(t)});for(let n=0;n<12;n++)Wn(i,t,.8+n*.08,[3e3+Ze()*3e3],[.3],.06)}},multi:{d:1.6,v:1,f(i,e){const t=Yt(i,e,.45,1.6);[67,71,74,79].forEach((n,s)=>{const r=s*.05,a=Q(i,r,.01,.12,.9,.1);Y(Ge(i,"sawtooth",ct(n),ct(n),r,1.1),me(i,"lowpass",3e3),a),a.connect(e),a.connect(t)}),ft(i,e,.005,90,40,.4,.8,3)}},riftGain:{d:3,v:1,f(i,e){Sf(i,e,[62,69,74,78],[700,1150])}},riftLoss:{d:3,v:1,f(i,e){Sf(i,e,[50,53,57,62],[500,900])}},coin:{d:.6,v:3,f(i,e){[0,.06,.12].forEach((t,n)=>Wn(i,e,.005+t,[2100*(1+n*.12),3150*(1+n*.12)],[.3,.22],.16))}},click:{d:.12,v:2,f(i,e){Y(Ge(i,"sine",1500,1100,.002,.05),Q(i,.002,.001,.25,.05),e),Y(Ge(i,"sine",2600,2600,.002,.03),Q(i,.002,.001,.08,.03),e)}},card:{d:.3,v:2,f(i,e){for(const t of[660,990])Y(Ge(i,"triangle",t,t*1.02,.003,.2),Q(i,.003,.002,.18,.16),e);yr(i,e,.003,.1,2e3,5e3,1,.08)}},error:{d:.35,v:1,f(i,e){for(const t of[.005,.14])Y(Ge(i,"square",180,170,t,.1),me(i,"lowpass",1200),Q(i,t,.001,.22,.1),e)}},emote:{d:.25,v:2,f(i,e){for(const[t,n]of[[.002,620],[.07,930]])Y(Ge(i,"sine",n,n*1.35,t,.08),Q(i,t,.004,.3,.07),e)}},tick:{d:.12,v:2,f(i,e){Y(Ge(i,"sine",1e3,760,.002,.05),Q(i,.002,.001,.35,.05),e),Y(ke(i,.002,.03),me(i,"bandpass",2500,2),Q(i,.002,.001,.2,.02),e)}},voHit:{d:2.8,v:1,f(i,e){const t=Yt(i,e,.55,2.4);ft(i,e,0,92,30,1.1,1,2.5);for(const[n,s]of[[55,.22],[82.4,.15],[110,.12],[164.8,.06],[220,.03]]){const r=Ge(i,"sawtooth",n,n*.985,0,2.3),a=me(i,"lowpass",1600,.8,240,.01,1.9),o=Q(i,0,.025,s,1.5,.35);Y(r,a,o),o.connect(e),o.connect(t)}yr(i,t,0,1.3,7e3,1400,.6,.22),Y(ke(i,0,.25),me(i,"highpass",3e3),Q(i,0,.002,.25,.22),e)}},horn:{d:2.4,v:1,f(i,e){const t=Yt(i,e,.45,2.2);for(const[n,s]of[[146.8,.16],[220,.12],[293.7,.05]]){const r=Ge(i,"sawtooth",n,n,.05,1.9),a=Ge(i,"sine",5,5,.05,1.9),o=i.createGain();o.gain.value=n*.006,a.connect(o),o.connect(r.frequency);const l=i.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(300,.05),l.frequency.exponentialRampToValueAtTime(1800,.4),l.frequency.exponentialRampToValueAtTime(900,1.6);const c=Q(i,.05,.18,s,.9,.8);Y(r,l,c),c.connect(e),c.connect(t)}}},victory:{d:3.2,v:1,f(i,e){const t=Yt(i,e,.4,2),n=[[0,62,.18],[.18,66,.18],[.36,69,.18],[.54,74,1.6],[.54,69,1.6],[.54,66,1.6]];for(const[s,r,a]of n)for(const o of[.997,1.003]){const l=Q(i,s+.01,.03,.07,a,a*.4);Y(Ge(i,"sawtooth",ct(r)*o,ct(r)*o,s,a*1.6),me(i,"lowpass",2400),l),l.connect(e),l.connect(t)}for(const s of[0,.36,.54,.6,.66])ft(i,e,s+.01,90,55,.4,.5,2)}},defeat:{d:3.2,v:1,f(i,e){const t=Yt(i,e,.5,2.4);[[0,57,.6],[.6,53,.6],[1.2,50,1.6]].forEach(([n,s,r])=>{const a=Q(i,n+.02,.08,.09,r,r*.3);Y(Ge(i,"sawtooth",ct(s),ct(s),n,r*1.6),me(i,"lowpass",900),a),a.connect(e),a.connect(t)}),ft(i,e,1.2,70,40,.9,.7,2)}},chest:{d:1.6,v:1,f(i,e){Y(Ge(i,"sawtooth",120,80,.01,.35),me(i,"bandpass",600,4),Q(i,.01,.05,.2,.3),e),ns.magic.f(i,e);for(let t=0;t<8;t++)Wn(i,e,.3+t*.07,[2e3+t*180,3e3+t*250],[.25,.2],.1)}},upgrade:{d:1.4,v:1,f(i,e){const t=Yt(i,e,.4);[62,66,69,74,78].forEach((n,s)=>{const r=s*.08,a=Q(i,r+.005,.005,.16,.6);Y(Ge(i,"triangle",ct(n),ct(n),r,.7),a),a.connect(e),a.connect(t)})}},bird:{d:.8,v:4,f(i,e){const t=2+Math.floor(Ze()*3),n=2600+Ze()*1400;for(let s=0;s<t;s++){const r=s*(.09+Ze()*.05),a=i.createOscillator();a.type="sine",a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(n*(1.3+Ze()*.3),r+.04),a.frequency.exponentialRampToValueAtTime(n*.9,r+.08),a.start(r),a.stop(r+.1),Y(a,Q(i,r,.005,.12,.07),e)}}}};function Sf(i,e,t,n){const s=Yt(i,e,.6,2.4),r=i.createGain();r.gain.value=1,r.connect(e),r.connect(s);for(const a of t)for(const o of[.996,1.004]){const l=Ge(i,"sawtooth",ct(a)*o,ct(a)*o,.01,2.6),c=Q(i,.01,.5,.05,1.5,.5);l.connect(c);for(const h of n){const u=me(i,"bandpass",h,5);c.connect(u),u.connect(r)}}}const Vb=96,Yn=60/Vb,Fn=Yn*4,Yr=16,yc=Fn*Yr,Wb=[[50,53,57],[46,50,53],[53,57,60],[48,52,55],[50,53,57],[46,50,53],[43,46,50],[45,49,52]],Ka=i=>Wb[Math.floor(i/2)%8],$b=[[8,0,74,1.5],[8,1.5,72,.5],[8,2,69,2],[9,0,70,1],[9,1,69,1],[9,2,67,2],[10,0,65,1.5],[10,1.5,67,.5],[10,2,69,2],[11,0,72,2],[11,2,69,2],[12,0,74,1],[12,1,76,1],[12,2,77,2],[13,0,74,2],[13,2,70,2],[14,0,70,1],[14,1,72,1],[14,2,74,2],[15,0,73,3],[15,3,69,1]];function Xb(i,e){const t=Yt(i,e,.35,2.4),n=s=>{s.connect(e),s.connect(t)};for(let s=0;s<Yr;s+=2){const r=Ka(s),a=s*Fn;for(const o of r)for(const l of[.996,1.004]){const c=Q(i,a,.8,.028,1.2,Fn*2-1.3);Y(Ge(i,"sawtooth",ct(o+12)*l,ct(o+12)*l,a,Fn*2+1.5),me(i,"lowpass",1e3,.7),c),n(c)}for(const o of[0,2,4,6]){const l=a+o*Yn,c=Q(i,l,.01,.16,.9);Y(Ge(i,"triangle",ct(r[0]-12),ct(r[0]-12),l,1),c,e)}}for(let s=0;s<Yr;s++){const r=Ka(s);[r[0]+12,r[2]+12,r[0]+24,r[1]+24,r[2]+12,r[0]+24,r[1]+12,r[2]+12].forEach((o,l)=>{const c=s*Fn+l*Yn/2,h=Q(i,c,.003,.055,.55);Y(Ge(i,"sine",ct(o),ct(o),c,.6),h),n(h);const u=Q(i,c,.003,.015,.25);Y(Ge(i,"triangle",ct(o)*2,ct(o)*2,c,.3),u,e)});for(const o of[1,3]){const l=s*Fn+o*Yn;ft(i,e,l,170,95,.14,.12),Y(ke(i,l,.1),me(i,"bandpass",320,1),Q(i,l,.001,.08,.08),e)}for(let o=0;o<8;o++){const l=s*Fn+o*Yn/2;Y(ke(i,l,.06),me(i,"highpass",7e3),Q(i,l,.004,o%2?.02:.035,.05),e)}}for(const[s,r,a,o]of $b){const l=s*Fn+r*Yn,c=o*Yn,h=Ge(i,"sine",ct(a),ct(a),l,c+.4),u=Ge(i,"sine",5.2,5.2,l,c+.4),d=i.createGain();d.gain.value=ct(a)*.004,u.connect(d),d.connect(h.frequency);const f=Q(i,l,.06,.07,.35,Math.max(0,c-.3));Y(h,f),n(f);const g=Q(i,l,.06,.012,.3,Math.max(0,c-.3));Y(Ge(i,"triangle",ct(a)*2,ct(a)*2,l,c+.4),g,e)}}function qb(i,e){const t=Yt(i,e,.3,1.8),n=s=>{s.connect(e),s.connect(t)};for(let s=0;s<Yr;s++){const r=s*Fn,a=Ka(s);for(const[o,l]of[[0,1],[1.5,.6],[2,.8],[3,.7],[3.5,.55]]){const c=r+o*Yn;ft(i,e,c,68,38,.5,.55*l,3),Y(ke(i,c,.25,"pink"),me(i,"lowpass",450),Q(i,c,.001,.35*l,.22),e)}if(s%4===3)for(let o=0;o<8;o++){const l=r+2*Yn+o*Yn/4;ft(i,e,l,120+o*12,70,.15,.18+o*.03,2)}for(let o=0;o<16;o++){const l=r+o*Yn/4,c=o%4===2?a[0]:a[0]-12,h=Q(i,l,.003,.06,.11);Y(Ge(i,"sawtooth",ct(c),ct(c),l,.15),me(i,"lowpass",1500),h,e)}if(s%2===0)for(const o of[0,1.5]){const l=r+o*Yn;for(const c of a){const h=i.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(400,l),h.frequency.exponentialRampToValueAtTime(2400,l+.06),h.frequency.exponentialRampToValueAtTime(600,l+.4);const u=Q(i,l,.01,.05,.38);Y(Ge(i,"sawtooth",ct(c+12),ct(c+12),l,.5),h,u),n(u)}}if(s%4===0){const o=Q(i,r,.002,.12,1.6);Y(ke(i,r,1.8),me(i,"highpass",5e3),o),n(o)}if(s%4===3){const o=i.createGain();o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(.09,r+Fn),Y(ke(i,r,Fn),me(i,"highpass",4e3),o,e)}}}function Kb(i,e){const t=Yt(i,e,.5,3),n=s=>{s.connect(e),s.connect(t)};for(let s=0;s<Yr;s+=2){const r=Ka(s),a=s*Fn;for(const l of r)for(const c of[.995,1.005]){const h=Q(i,a,1.4,.03,1.6,Fn*2-2);Y(Ge(i,"sawtooth",ct(l+12)*c,ct(l+12)*c,a,Fn*2+2),me(i,"lowpass",800,.7),h),n(h)}const o=Q(i,a,.02,.2,2.5);Y(Ge(i,"triangle",ct(r[0]-12),ct(r[0]-12),a,3),o,e),ft(i,e,a,62,40,1.2,.35,2)}for(let s=0;s<Yr;s++){const r=Ka(s);[0,1.5,3].forEach((a,o)=>{const l=s*Fn+a*Yn,c=[r[2]+24,r[1]+24,r[0]+24][o],h=Q(i,l,.003,.05,1.1);Y(Ge(i,"sine",ct(c),ct(c),l,1.2),h),n(h)})}}function jb(i,e){const t=ke(i,0,12.5,"pink"),n=i.createBiquadFilter();n.type="bandpass",n.Q.value=.5;const s=i.createGain();s.gain.setValueAtTime(.25,0);for(let r=0;r<=12;r++)n.frequency.linearRampToValueAtTime(350+Ze()*500,r),s.gain.linearRampToValueAtTime(.18+Ze()*.25,r);Y(t,n,s,e)}async function Ma(i,e,t=1,n=0){const s=Math.ceil((e+n)*Li),r=new OfflineAudioContext(t,s,Li),a=r.createGain();a.connect(r.destination),i(r,a);const o=await r.startRendering();if(n){const l=Math.floor(e*Li),c=Math.floor(n*Li),h=new AudioBuffer({length:l,numberOfChannels:t,sampleRate:Li});for(let u=0;u<t;u++){const d=o.getChannelData(u),f=h.getChannelData(u);f.set(d.subarray(0,l));for(let g=0;g<c&&g<l;g++)f[g]+=d[l+g]}return wf(h,.85),h}return wf(o,.9),o}function wf(i,e){let t=0;for(let s=0;s<i.numberOfChannels;s++){const r=i.getChannelData(s);for(let a=0;a<r.length;a++)t=Math.max(t,Math.abs(r[a]))}if(t<1e-4)return;const n=e/t;for(let s=0;s<i.numberOfChannels;s++){const r=i.getChannelData(s);for(let a=0;a<r.length;a++)r[a]*=n}}const Yb={impactMid:.45,impactHeavy:.7,impactMega:.95,swing:.35,swingHeavy:.45,clang:.4,chop:.45,slash:.38,thud:.4,punch:.5,punchMetal:.5,ice:.45,bow:.35,arrowHit:.3,throw:.35,shotgun:.45,laser:.32,minigun:.35,zapHit:.28,magic:.4,magicHit:.4,deathHuman:.5,deathRobot:.5,deathAlien:.5,deploy:.6,deployBig:.75,boulder:.9,arrows:.8,orbital:.9,acid:.75,fortShot:.5,fortHit:.6,fortDown:1,slowmo:.8,surge:.85,riftGain:.7,riftLoss:.6,coin:.5,click:.5,card:.5,error:.5,tick:.6,horn:.8,voHit:.85,victory:.9,defeat:.8,chest:.8,upgrade:.7,bird:.12,freeze:.8,heal:.7,chain:.85,bomb:.7,newCard:.9,multi:.7,emote:.55},Zb={impactMid:.07,impactHeavy:.1,impactMega:.16,swing:.05,clang:.06,chop:.06,punch:.06,laser:.04,minigun:.08,arrowHit:.05,zapHit:.05,deathHuman:.08,bow:.05},se={ctx:null,buf:{},ready:!1,loading:null,set:(()=>{try{return Object.assign({sfx:.9,music:.55},JSON.parse(localStorage.getItem("rl_snd")||"{}"))}catch{return{sfx:.9,music:.55}}})(),lis:{x:0,z:0,rx:1,rz:0,range:60},last:{},voices:0,mus:null,musWant:"off",intensity:0,save(){try{localStorage.setItem("rl_snd",JSON.stringify(this.set))}catch{}this.apply()},apply(){this.ctx&&(this.sfxBus.gain.value=this.set.sfx,this.musBus.gain.value=this.set.music,this.ambBus.gain.value=this.set.sfx*.6)},build(i){if(this.loading)return this.loading;const e=Object.keys(ns);let t=0;const n=e.reduce((s,r)=>s+ns[r].v,0);return this.loading=(async()=>{for(const s of e){this.buf[s]=[];for(let r=0;r<ns[s].v;r++){try{this.buf[s].push(await Ma(ns[s].f,ns[s].d))}catch(a){console.warn("ses",s,a)}i==null||i(++t/n)}}this.ready=!0,this.buf.musMenu=[await Ma(Kb,yc,2,3)],this.buf.musBase=[await Ma(Xb,yc,2,3)],this.buf.musBattle=[await Ma(qb,yc,2,3)],this.buf.wind=[await Ma(jb,12,1,.5)],this.ctx&&this.musWant!=="off"&&this.music(this.musWant,!0)})(),this.loading},unlock(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const i=window.AudioContext||window.webkitAudioContext;if(!i)return;const e=this.ctx=new i({latencyHint:"interactive"}),t=e.createDynamicsCompressor();t.threshold.value=-6,t.knee.value=6,t.ratio.value=12,t.attack.value=.003,t.release.value=.15,t.connect(e.destination),this.master=e.createGain(),this.master.gain.value=.9,this.master.connect(t),this.sfxBus=e.createGain(),this.musBus=e.createGain(),this.ambBus=e.createGain();for(const s of[this.sfxBus,this.musBus,this.ambBus])s.connect(this.master);this.apply();const n=e.createBufferSource();n.buffer=e.createBuffer(1,1,Li),n.connect(e.destination),n.start(),this.musWant!=="off"&&this.music(this.musWant,!0),document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})},listener(i,e,t,n,s){const r=this.lis;r.x=i,r.z=e,r.rx=t,r.rz=n,r.range=s},play(i,e=null,t=1,n=1){const s=this.ctx,r=this.buf[i];if(!s||!(r!=null&&r.length)||s.state!=="running"||this.set.sfx<=0)return;const a=s.currentTime,o=i;if(a-(this.last[o]||-1)<(Zb[i]??.03)||this.voices>30)return;let l=(Yb[i]??.5)*t,c=0;if(e){const f=e.x-this.lis.x,g=e.z-this.lis.z,v=Math.hypot(f,g);if(l*=Math.max(0,1-Math.max(0,v-10)/this.lis.range),l<.02)return;c=Math.max(-.8,Math.min(.8,(f*this.lis.rx+g*this.lis.rz)/22))}this.last[o]=a;const h=s.createBufferSource();h.buffer=r[Math.floor(Math.random()*r.length)],h.playbackRate.value=n*(.94+Math.random()*.12);const u=s.createGain();u.gain.value=l;const d=s.createStereoPanner();d.pan.value=c,h.connect(u),u.connect(d),d.connect(this.sfxBus),h.start(),this.voices++,h.onended=()=>{this.voices--}},music(i,e){if(i===this.musWant&&!e)return;this.musWant=i;const t=this.ctx;if(!t)return;const n=t.currentTime;if(this.mus){const l=this.mus;for(const c of l.gains)c.gain.cancelScheduledValues(n),c.gain.setTargetAtTime(1e-4,n,.5);setTimeout(()=>l.srcs.forEach(c=>{try{c.stop()}catch{}}),2500),this.mus=null}if(i==="off")return;const s=i==="menu"?["musMenu"]:["musBase","musBattle"];if(!s.every(l=>this.buf[l]))return;const r=[],a=[],o=n+.1;if(s.forEach((l,c)=>{const h=t.createBufferSource();h.buffer=this.buf[l][0],h.loop=!0;const u=t.createGain();u.gain.setValueAtTime(1e-4,n),u.gain.setTargetAtTime(c===0?.8:1e-4,o,.8),h.connect(u),u.connect(this.musBus),h.start(o),r.push(h),a.push(u)}),this.mus={kind:i,srcs:r,gains:a},i==="battle"&&this.buf.wind&&!this.windSrc){const l=t.createBufferSource();l.buffer=this.buf.wind[0],l.loop=!0;const c=t.createGain();c.gain.value=.25,l.connect(c),c.connect(this.ambBus),l.start(),this.windSrc=l}},setIntensity(i){this.intensity+=(i-this.intensity)*.05;const e=this.mus;!e||e.kind!=="battle"||!this.ctx||(e.gains[1].gain.setTargetAtTime(1e-4+this.intensity*.95,this.ctx.currentTime,.4),e.gains[0].gain.setTargetAtTime(.8-this.intensity*.25,this.ctx.currentTime,.4))},duck(i=2,e=.35){if(!this.ctx)return;const t=this.musBus.gain,n=this.ctx.currentTime;t.cancelScheduledValues(n),t.setTargetAtTime(this.set.music*e,n,.08),t.setTargetAtTime(this.set.music,n+i,.4)},stinger(i){this.music("off"),setTimeout(()=>this.play(i),250)}},Jb={start:{tr:"Savaş başladı! Ordunu sahaya sür!",en:"The battle has begun! Send in your army!",p:3,cd:999},attack:{tr:"Saldırı altındayız! Çabuk asker gönder!",en:"We are under attack! Send troops, now!",p:4,cd:22},push:{tr:"Düşman yaklaşıyor! Hattı tut!",en:"The enemy approaches! Hold the line!",p:2,cd:28},energy:{tr:"Enerjin doldu! Asker göndermen lazım!",en:"Energy is full! Deploy your troops!",p:1,cd:30},riftWin:{tr:"Kırık bizim! Gücü hisset!",en:"The Rift is ours! Feel the power!",p:3,cd:12},riftLost:{tr:"Kırık düştü! Geri al onu!",en:"We lost the Rift! Take it back!",p:3,cd:12},surge:{tr:"Çağ dalgası! Hepsini ez!",en:"Era surge! Crush them all!",p:3,cd:15},fortLow:{tr:"Kalemiz düşmek üzere! Savun!",en:"Our fort is falling! Defend it!",p:5,cd:999},enemyLow:{tr:"Düşman kalesi çöküyor! Son darbeyi vur!",en:"The enemy fort is crumbling! Finish it!",p:4,cd:999},last30:{tr:"Son otuz saniye! Her şeyini ortaya koy!",en:"Thirty seconds left! Give it everything!",p:4,cd:999},overtime:{tr:"Uzatma! İlk darbe kazandırır!",en:"Overtime! First strike wins!",p:5,cd:999},rampage:{tr:"Katliam! Durma, devam et!",en:"Rampage! Keep pushing!",p:2,cd:20},victory:{tr:"Zafer senin, komutan!",en:"Victory is yours, commander!",p:6,cd:0},defeat:{tr:"Bu sefer yenildik. Yeniden toparlan!",en:"We fell this time. Regroup!",p:6,cd:0}},Qb=5,en={on:(()=>{try{return localStorage.getItem("rl_vo")!=="0"}catch{return!0}})(),lang:"tr",last:{},lastAny:-99,busyUntil:0,curP:0,el:null,setOn(i){this.on=i;try{localStorage.setItem("rl_vo",i?"1":"0")}catch{}},reset(){this.last={},this.lastAny=-99,this.busyUntil=0},now:()=>performance.now()/1e3,say(i,e){const t=Jb[i];if(!t||!this.on)return!1;const n=this.now();if(n-(this.last[i]??-999)<t.cd||n<this.busyUntil&&t.p<=this.curP||n-this.lastAny<Qb&&t.p<4)return!1;this.last[i]=this.lastAny=n,this.curP=t.p;const s=this.lang==="en"?t.en:t.tr;return this.callout(s,t.p),se.play("voHit",null,t.p>=4?1:.75),this.busyUntil=n+2.6,!0},callout(i,e){this.el||(this.el=document.createElement("div"),this.el.id="vo",document.body.appendChild(this.el));const t=this.el;t.className="",t.offsetWidth,t.innerHTML=`<i>⚔️</i><b>${i}</b>`,t.className="show"+(e>=4?" hot":"")}},$n=new A,Oo=1.42;let Mc=null;function u0(){if(Mc)return Mc;const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,0.10)"),t.addColorStop(.62,"rgba(255,255,255,0.28)"),t.addColorStop(.78,"rgba(255,255,255,1)"),t.addColorStop(.86,"rgba(255,255,255,0.9)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Mc=new Za(i)}const Tf=[];function e2(i){return Tf[i]||(Tf[i]=new Wt({map:u0(),color:[4895999,16728128][i],transparent:!0,opacity:.95,depthWrite:!1,fog:!1,blending:on}))}const Af=[];function t2(i){return Af[i]||(Af[i]=new Wt({map:u0(),color:16763210,transparent:!0,opacity:[.35,.55,.8][i],depthWrite:!1,fog:!1,blending:on}))}const Ef=[3112447,16724016],Rr=[3843839,16730698],n2={"kok:piyade":["swing","chop","blunt"],"kok:nisanci":["throw","chop","blunt"],"kok:sok":["swingHeavy","chop","blunt"],"kok:parali":["swingHeavy","chop","blunt"],"demir:piyade":["swing","clang","metal"],"demir:nisanci":["bow","arrowHit","arrow"],"demir:sok":["swingHeavy","clang","metal"],"demir:parali":["swing","slash","metal"],"yildiz:piyade":["shotgun","zapHit","zap"],"yildiz:nisanci":["laser","zapHit","zap"],"yildiz:sok":["minigun","zapHit","zap"],"yildiz:parali":["swingHeavy","punchMetal","blunt"],"vael:piyade":["swing","thud","blunt"],"vael:nisanci":["magic","magicHit","magic"],"vael:sok":["swingHeavy","punch","blunt"],"vael:parali":["swingHeavy","ice","ice"],"gunes:piyade":["swing","clang","metal"],"gunes:nisanci":["magic","magicHit","magic"],"gunes:sok":["swingHeavy","clang","metal"],"gunes:parali":["swingHeavy","thud","blunt"]},i2={kok:"deathHuman",demir:"deathHuman",yildiz:"deathHuman",vael:"deathAlien",gunes:"deathHuman"},d0={piyade:1,nisanci:1,sok:2,parali:3},Ah={kok:16756832,demir:16773296,yildiz:9429247,vael:12946431,gunes:16765530},Cf=new Set(["CombatMech","Clanker"]),s2={kok:"boulder",demir:"arrow",yildiz:"bolt",vael:"orb",gunes:"sun"};class r2{constructor(e,t=160){const n=new vn(1,.17);n.translate(.5,0,0),this.bg=new Bi(n,new Wt({color:789012,transparent:!0,opacity:.75,depthTest:!1,fog:!1}),t),this.fg=new Bi(n,new Wt({color:16777215,depthTest:!1,fog:!1}),t);for(const s of[this.bg,this.fg])s.frustumCulled=!1,s.renderOrder=20,s.count=0,e.add(s);this.fg.setColorAt(0,new de),this.m=new We,this.s=new A,this.p=new A,this.c=new de,this.r=new A}draw(e,t){let n=0;this.r.set(1,0,0).applyQuaternion(t.quaternion);for(const[s,r,a,o,l]of e)this.p.copy(s).addScaledVector(this.r,-o/2),this.p.y+=r,this.bg.setMatrixAt(n,this.m.compose(this.p,t.quaternion,this.s.set(o+.08,1.35,1))),this.p.addScaledVector(this.r,.04),this.fg.setMatrixAt(n,this.m.compose(this.p,t.quaternion,this.s.set(Math.max(.001,o*a),1,1))),this.fg.setColorAt(n,this.c.set(l)),n++;this.bg.count=this.fg.count=n,this.bg.instanceMatrix.needsUpdate=this.fg.instanceMatrix.needsUpdate=!0,this.fg.instanceColor&&(this.fg.instanceColor.needsUpdate=!0)}}const Rf={arrow:()=>new we(new Je(.03,.03,.9,5).rotateX(Math.PI/2),new Et({color:9071168})),axe:()=>new we(new nt(.42,.08,.3),new Et({color:10132122,metalness:.6,roughness:.4})),bolt:()=>new we(new ru(.07,.7,2,8).rotateX(Math.PI/2),new Wt({color:10477823,fog:!1})),orb:()=>new we(new an(.22,14,10),new Wt({color:13802495,fog:!1})),sun:()=>{const i=new Sn;i.add(new we(new an(.2,14,10),new Wt({color:16774336,fog:!1})));const e=new we(new an(.36,14,10),new Wt({color:16761402,transparent:!0,opacity:.45,blending:on,depthWrite:!1,fog:!1}));return i.add(e),i},boulder:()=>new we(new Al(.45,1),new Et({color:9077626,roughness:.95,flatShading:!0})),bomb:()=>{const i=new Sn;i.add(new we(new an(.26,14,10),new Et({color:2763312,metalness:.5,roughness:.4})));const e=new we(new an(.09,8,6),new Wt({color:16760896,fog:!1}));return e.position.y=.3,i.add(e),i}};let a2=1;const o2=new ta(.5,0),l2=new Et({color:12577535,emissive:2779802,emissiveIntensity:.5,transparent:!0,opacity:.45,roughness:.1,metalness:.2,flatShading:!0,depthWrite:!1});class f0{constructor(e,t,n){this.scene=e,this.fx=t,this.opts=n;const s=n.rules||{};this.rules=s,this.M={...du,...s.M||{}},this.spellCost=s.spellCost||Cl,this.fids=[n.me.fid,n.foe.fid],this.levels=[n.me.levels,n.foe.levels],this.mercs=[n.me.merc||dl(n.me.fid),n.foe.merc||dl(n.foe.fid)],this.spellIds=[n.me.spell||n.me.fid,n.foe.spell||n.foe.fid],this.units=[],this.projs=[],this.spells=[],this.events=[],this.time=n.tutorial?9999:this.M.time,this.overtime=!1,this.over=null,this.elapsed=0,this.eBoost=[0,0],this.energy=[this.M.eStart,this.M.eStart],this.riftK=0,this.riftOwner=-1,this.surge=[0,0],this.surgeT=[0,0],this.strikeT=0,this.stats=[{deployed:0,kills:0,rift:0,fortDmg:0,spells:0},{deployed:0,kills:0,rift:0,fortDmg:0,spells:0}],this.heroes=[{},{}],this.bars=new r2(e),this.forts=[0,1].map(r=>{const a=r===0?Si.fortZ:-21,o=h0(this.fids[r],mt[this.fids[r]].color,a,r===0?1:-1,r===0?3843839:16730698);e.add(o.group);const l=this.M.fortHP*(r===1&&n.tutorial?.45:1);return{team:r,isFort:!0,alive:!0,pos:new A(0,0,a),hp:l,maxHp:l,cd:1,radius:this.M.fortRadius,model:o,fid:this.fids[r],smokeT:0,aimY:0}}),this.obstacles=[];for(let r=0;r<6;r++){const a=r/6*Math.PI*2+.26;this.obstacles.push({x:Math.cos(a)*4.9,z:Math.sin(a)*4.9,r:.55})}for(const[r,a]of[[-12.5,-6],[12.5,6],[-12,12],[12,-12]])this.obstacles.push({x:r,z:a,r:.55})}emit(e,t){this.events.push({type:e,data:t})}dispose(){for(const e of this.units)this.b_rm(e.obj);for(const e of this.forts)this.b_rm(e.model.group);for(const e of this.projs)this.b_rm(e.mesh);for(const e of this.spells)e.mesh&&this.b_rm(e.mesh);this.b_rm(this.bars.bg),this.b_rm(this.bars.fg),this.units=[],this.projs=[],this.spells=[]}b_rm(e){this.scene.remove(e)}side(e){return e===0?1:-1}elixir(e){this.energy[e]=Math.min(this.M.eMax,this.energy[e]+3),this.eBoost[e]=10}canDeploy(e,t){const n=t==="spell"?this.spellCost:ut[t].cost;return!this.over&&this.energy[e]>=n}clampDeploy(e,t,n,s){const r=this.side(e);if(s==="spell")return{x:Zt.clamp(t,-15,15),z:Zt.clamp(n,-26,26)};t=Zt.clamp(t,-14.2,14.2);let a=n*r;a=Zt.clamp(a,Si.deployZ,25.2),n=a*r;const o=this.forts[e].pos,l=Math.hypot(t-o.x,n-o.z);if(l<4.9){const c=4.9/Math.max(.01,l);t=o.x+(t-o.x)*c,n=o.z+(n-o.z)*c,Math.abs(n)>25.2&&(n=25.2*r)}return{x:t,z:n}}deploy(e,t,n,s){if(!this.canDeploy(e,t))return!1;const r=this.clampDeploy(e,n,s,t),a=this.fids[e];if(t==="spell")return this.energy[e]-=this.spellCost,this.castSpell(e,r.x,r.z),this.stats[e].spells++,!0;const o=jr(a,t,this.levels[e][t]||1,this.mercs[e]);this.energy[e]-=o.cost;const l=o.count;return(l===1?[[0,0]]:l===2?[[-.75,0],[.75,0]]:l===3?[[0,-.6],[-.85,.5],[.85,.5]]:[[-.75,-.6],[.75,-.6],[-.75,.7],[.75,.7]]).forEach(([h,u],d)=>this.units.push(new c2(this,e,t,r.x+h,r.z+u*this.side(e),d*.08))),this.stats[e].deployed++,this.fx.ring($n.set(r.x,0,r.z),Rr[e],t==="parali"||t==="sok"?3:2.2,.5),this.fx.dust($n.set(r.x,0,r.z),t==="parali"?16:9,.9,3),this.emit("deploy",{team:e,key:t,x:r.x,z:r.z}),!0}castSpell(e,t,n){const s=ti[this.spellIds[e]],r={team:e,x:t,z:n,S:s,t:0,hits:0,next:s.delay,fid:this.fids[e],mesh:null};this.fx.ring($n.set(t,0,n),s.ally?8257456:Rr[e],s.radius,.6,.7),s.kind==="boulder"&&(r.mesh=Rf.boulder(),r.mesh.scale.setScalar(2.4),r.mesh.castShadow=!0,this.scene.add(r.mesh)),(s.kind==="laser"||s.kind==="sun")&&(r.mesh=new we(new Je(s.kind==="sun"?1.3:.9,s.kind==="sun"?1.9:.9,40,20,1,!0),new Wt({color:s.kind==="sun"?16765530:10479871,transparent:!0,opacity:0,blending:on,depthWrite:!1,fog:!1})),r.mesh.position.set(t,20,n),this.scene.add(r.mesh)),this.spells.push(r),this.emit("spell",{team:e,kind:s.kind,x:t,z:n})}damage(e,t,n){var l,c;if(!e.alive||this.over)return;let s=t,r=1;e.isUnit&&(n!=null&&n.isUnit)&&(r=bh(n.fid,n.role,e.fid,e.role),s*=r),n&&this.surgeT[n.team]>0&&(s*=this.M.surgeDmg),(n==null?void 0:n.blindT)>0&&(s*=.6),e.freezeT>0&&(s*=1.3),e.isFort&&(n!=null&&n.isUnit)&&n.stats.range>3&&(s*=.6),e.armor&&(s=Math.max(s*.3,s-e.armor));const a=Math.min(s,e.hp);e.hp-=s,e.hitT=.12,this.lastDmg=a;const o=n!=null&&n.isUnit?(l=this.heroes[n.team])[c=n.role]||(l[c]={dmg:0,kills:0,fort:0,merc:n.merc,fid:n.fid}):null;o&&(o.dmg+=a,e.isFort&&(o.fort+=a)),e.isFort&&(this.stats[1-e.team].fortDmg+=a,n!=null&&n.isUnit&&(e.lastHitBy=n),this.emit("fortHit",e)),r>1.2&&(n==null?void 0:n.team)===0&&this.emit("counter",{x:e.pos.x,z:e.pos.z,k:r}),e.hp<=0&&(e.hp=0,e.isUnit?(n&&this.stats[n.team].kills++,o&&o.kills++,e.die()):this.fortDown(e))}fortDown(e){e.alive=!1,e.fallT=0,this.fx.explosion(e.pos.clone().setY(2),2.2),this.fx.explosion(e.pos.clone().add($n.set(2,1,1)),1.4),this.emit("fortDown",e),this.finish(1-e.team,"fort")}finish(e,t){this.over||(this.over={winner:e,why:t},this.emit("over",this.over))}fire(e,t,n,s,r){const a=this.projs.find(c=>!c.active&&c.kind===n)||(()=>{const c=Rf[n]();this.scene.add(c);const h={mesh:c,kind:n};return this.projs.push(h),h})();n==="bolt"&&a.mesh.material.color.set(e.isFort?16773280:e.team===0?10477823:16751242),n==="boulder"&&a.mesh.scale.setScalar(e.isFort?1:.8);const o=r||e.pos.clone().setY(1.3),l=o.distanceTo(t.pos);Object.assign(a,{active:!0,from:o.clone(),target:t,dmg:s,att:e,t:0,dur:Math.max(.12,l/{arrow:24,axe:16,bolt:48,orb:17,boulder:15,bomb:13}[n])}),a.mesh.visible=!0,a.mesh.position.copy(o),n==="bolt"&&this.fx.flash(o,e.team===0?10477823:16756896,.9,.06)}update(e,t){if(this.over&&(e*=.35),this.elapsed+=e,!this.over&&!this.opts.paused){this.time-=e;const r=(this.overtime||!this.opts.tutorial&&this.time<60?this.M.eRegenOT:this.M.eRegen)*e;for(const a of[0,1]){const o=this.eBoost[a]>0?2:1;this.eBoost[a]=Math.max(0,this.eBoost[a]-e),this.energy[a]=Math.min(this.M.eMax,this.energy[a]+r*o*(n0[this.fids[a]].energy||1)*(a===1&&this.opts.tutorial&&!this.opts.foeActive?0:1))}if(this.time<=0){const a=this.forts[0].hp/this.forts[0].maxHp,o=this.forts[1].hp/this.forts[1].maxHp;Math.abs(a-o)>.001?this.finish(a>o?0:1,"time"):this.overtime?this.finish(-1,"draw"):(this.overtime=!0,this.time=this.M.overtime,this.emit("overtime"))}}for(const s of this.units)s.update(e);for(const s of this.forts){if(!s.alive){s.fallT+=e,s.fallT<3&&(s.model.group.position.y=-s.fallT*1.4,s.model.group.rotation.z=s.fallT*.04,Math.random()<.4&&this.fx.smoke(s.pos.clone().setY(2+Math.random()*3),2,2.5,2,3814704,3));continue}if(s.freezeT>0){s.freezeT-=e;continue}s.cd-=e;const r=this.nearestEnemy(s,this.M.fortRange+s.radius,!0),a=s.model.turret;if(r){const l=s.model.group.worldToLocal(r.pos.clone());let h=Math.atan2(-l.x,-l.z)-a.rotation.y;if(h=Math.atan2(Math.sin(h),Math.cos(h)),a.rotation.y+=h*Math.min(1,e*6),s.cd<=0&&Math.abs(h)<.5){s.cd=this.M.fortCd;const u=s2[s.fid],d=s.model.worldPt(s.model.muzzle);this.fire(s,r,u,this.M.fortDmg*(1+((this.levels[s.team].fort||1)-1)*.06),d),this.emit("fortShot",{f:s,kind:u,pos:d})}}else a.rotation.y+=e*.25;const o=s.hp/s.maxHp;if(s.smokeT-=e,o<.66&&s.smokeT<=0){s.smokeT=o<.33?.12:.3;const l=s.model.damagePts.slice(0,o<.33?3:1);for(const c of l){const h=s.model.worldPt(c);this.fx.smoke(h,1,1.3,1.6,3025447,2.6,.5),o<.4&&this.fx.fire(h,2,.8,1.8)}}s.hitT>0&&(s.hitT-=e)}for(const s of this.forts)if(s.alive)for(const r of s.model.fires)Math.random()<.5&&this.fx.fire(s.model.worldPt(r),1,.55,1.4);this.updateProjs(e),this.updateSpells(e),this.updateRift(e),this.units=this.units.filter(s=>!s.gone);const n=[];for(const s of this.units)s.alive&&s.ready&&n.push([s.pos,s.barY,s.hp/s.maxHp,s.role==="parali"||s.role==="sok"?1.25:.85,Rr[s.team]]);for(const s of this.forts)s.alive&&n.push([s.pos,10.4,s.hp/s.maxHp,5.2,Rr[s.team]]);this.bars.draw(n,t)}nearestEnemy(e,t,n=!1){let s=null,r=t;for(const a of this.units){if(!a.alive||!a.ready||a.team===e.team)continue;const o=Math.hypot(a.pos.x-e.pos.x,a.pos.z-e.pos.z)-(e.radius||0);o<r&&(r=o,s=a)}if(!s&&!n){const a=this.forts[1-e.team];a.alive&&Math.hypot(a.pos.x-e.pos.x,a.pos.z-e.pos.z)-a.radius<t&&(s=a)}return s}updateProjs(e){var t;for(const n of this.projs){if(!n.active)continue;n.t+=e;const s=Math.min(1,n.t/n.dur),r=$n.copy(n.target.pos);r.y+=n.target.isFort?3:1.1;const a=n.mesh.position.clone();n.mesh.position.lerpVectors(n.from,r,s);const o=n.kind==="arrow"?.15:n.kind==="axe"?.12:n.kind==="boulder"||n.kind==="bomb"?.3:0;if(o&&(n.mesh.position.y+=Math.sin(s*Math.PI)*n.from.distanceTo(r)*o),n.kind==="axe"||n.kind==="boulder"||n.kind==="bomb"?(n.mesh.rotation.x+=e*14,n.kind==="bomb"&&Math.random()<.7&&this.fx.fire(n.mesh.position,1,.5,.25)):n.mesh.lookAt(n.mesh.position.clone().add(n.mesh.position.clone().sub(a))),n.kind==="bolt"?this.fx.trail(n.mesh.position,n.mesh.material.color.getHex(),.3,.16):n.kind==="orb"?this.fx.trail(n.mesh.position,12946431,.45,.3):n.kind==="sun"?(this.fx.trail(n.mesh.position,16761402,.5,.3),n.mesh.rotation.y+=e*6):n.kind==="arrow"||n.kind==="axe"?this.fx.trail(n.mesh.position,n.kind==="arrow"?16773312:16760960,.16,.18,.55):n.kind==="boulder"&&Math.random()<.5&&this.fx.smoke(n.mesh.position,1,.5,.2,9077368,.6,.35),s>=1){n.active=!1,n.mesh.visible=!1;let l=n.att.isFort?2:d0[n.att.role]||1;n.target.isUnit&&n.att.isUnit&&bh(n.att.fid,n.att.role,n.target.fid,n.target.role)>1.2&&l++,this.lastDmg=0;const c=n.target.alive;c&&this.damage(n.target,n.dmg,n.att);const h=c&&!n.target.alive,u=this.lastDmg;if(n.kind==="bomb"){const g=((t=n.att.spec)==null?void 0:t.splash)||2;for(const v of this.units)v.alive&&v!==n.target&&v.team!==n.att.team&&Math.hypot(v.pos.x-r.x,v.pos.z-r.z)<g+v.radius&&this.damage(v,n.dmg*.75,n.att);this.fx.explosion(r.clone().setY(.6),.8),this.fx.ring(r.clone().setY(.1),16756816,g,.35,.6)}const d={arrow:"arrow",axe:"blunt",bolt:"zap",orb:"magic",sun:"magic",boulder:"blunt",bomb:"blunt"}[n.kind];this.fx.hit(r,d,Math.min(4,l+(h&&l>=2?1:0)),n.kind==="bolt"?n.mesh.material.color.getHex():Ah[n.att.fid]??16769184),n.target.isUnit&&n.target.alive&&l>=3&&n.target.knock(n.from,.35*(l-2)),n.kind==="sun"&&this.fx.magic(r.clone().setY(1),16765530,8,1.2,.5),n.kind==="boulder"&&(this.fx.dust(r.clone().setY(.2),8,1,3),this.fx.ring(r,16765600,1.8,.35,.5));const f=n.att.isFort?"fortHit":(n.att.wpn||[])[1];this.emit("hit",{pos:r.clone(),snd:n.target.isFort?"fortHit":f,tier:Math.min(4,l+(h&&l>=2?1:0)),team:n.att.team,dmg:u,kill:h,kind:d})}}}updateSpells(e){for(const t of this.spells){t.t+=e;const n=t.S;if(n.kind==="boulder"&&t.mesh){const s=Math.min(1,t.t/n.delay);t.mesh.position.set(t.x,24*(1-s)+.6,t.z-10*(1-s)*this.side(t.team)),t.mesh.rotation.x+=e*5,Math.random()<.8&&this.fx.fire(t.mesh.position,2,1.2,.5)}if(n.kind==="arrows"&&t.t<n.delay+n.hits*.45)for(let s=0;s<3;s++){const r=Math.random()*6.28,a=Math.random()*n.radius;this.fx.trail($n.set(t.x+Math.cos(r)*a,6+Math.random()*6,t.z+Math.sin(r)*a),16769184,.25,.25,.6)}if(n.kind==="sun"&&t.mesh){const s=t.t/n.delay,r=n.delay+(n.hits-1)*.45;if(t.mesh.material.opacity=s<1?.12+.25*s:Math.max(0,.5-Math.max(0,t.t-r)*1.2),t.mesh.scale.set(s<1?.3+.5*s:1+.15*Math.sin(t.t*18),1,s<1?.3+.5*s:1+.15*Math.sin(t.t*18)),t.mesh.rotation.y+=e*2,Math.random()<.7){const a=Math.random()*6.28,o=Math.random()*n.radius;this.fx.magic($n.set(t.x+Math.cos(a)*o,.2,t.z+Math.sin(a)*o),16769162,1,1.6,.8)}}if(n.kind==="laser"&&t.mesh){const s=t.t/n.delay;t.mesh.material.opacity=s<1?.15+.2*Math.sin(t.t*40)*s:Math.max(0,1-(t.t-n.delay)*2.5),t.mesh.scale.set(s<1?.25:1.6-(t.t-n.delay),1,s<1?.25:1.6-(t.t-n.delay))}if(n.kind==="acid")for(let s=0;s<4;s++){const r=Math.random()*6.28,a=Math.random()*n.radius;this.fx.magic($n.set(t.x+Math.cos(r)*a,.3,t.z+Math.sin(r)*a),10354522,1,1,.5),Math.random()<.3&&this.fx.smoke($n.set(t.x+Math.cos(r)*a,.3,t.z+Math.sin(r)*a),1,1.2,.5,5933610,1.4,.35)}if(t.t>=t.next&&t.hits<n.hits){t.hits++,t.next+=n.kind==="acid"?.5:.45;const s=$n.set(t.x,.5,t.z);if(n.kind==="heal"){for(const a of this.units)if(a.alive&&a.team===t.team&&Math.hypot(a.pos.x-t.x,a.pos.z-t.z)<n.radius+a.radius){const o=Math.min(a.maxHp-a.hp,n.heal*(a.role==="parali"||a.role==="sok"?1.6:1));a.hp+=o,o>0&&this.emit("heal",{pos:a.pos.clone(),n:Math.round(o),team:t.team}),this.fx.magic(a.pos.clone().setY(1.2),8257456,6,1,.5)}this.fx.ring(s,8257456,n.radius,.5,.6);for(let a=0;a<14;a++){const o=Math.random()*6.28,l=Math.random()*n.radius;this.fx.magic($n.set(t.x+Math.cos(o)*l,.2,t.z+Math.sin(o)*l),11075528,1,1.4,.8)}this.emit("spellHit",{team:t.team,kind:n.kind,x:t.x,z:t.z,n:t.hits});continue}if(n.kind==="chain"){const a=this.units.filter(u=>u.alive&&u.team!==t.team&&Math.hypot(u.pos.x-t.x,u.pos.z-t.z)<n.radius).sort((u,d)=>Math.hypot(u.pos.x-t.x,u.pos.z-t.z)-Math.hypot(d.pos.x-t.x,d.pos.z-t.z)),o=[];let l={pos:new A(t.x,0,t.z)};for(;o.length<n.jumps&&a.length;)a.sort((u,d)=>u.pos.distanceTo(l.pos)-d.pos.distanceTo(l.pos)),l=a.shift(),o.push(l);const c=[new A(t.x,14,t.z)];o.forEach((u,d)=>{this.damage(u,n.dmg*Math.pow(.88,d),{team:t.team,fid:t.fid}),u.slowT=Math.max(u.slowT,.6),c.push(u.pos.clone().setY(1.2)),this.fx.impact(u.pos.clone().setY(1.2),"zap",13154559)});const h=this.forts[1-t.team];!o.length&&h.alive&&Math.hypot(h.pos.x-t.x,h.pos.z-t.z)<n.radius&&(this.damage(h,n.dmg*1.2*Mh*2,{team:t.team}),c.push(h.pos.clone().setY(3))),this.emit("chain",{team:t.team,pts:c,x:t.x,z:t.z}),this.emit("spellHit",{team:t.team,kind:n.kind,x:t.x,z:t.z,n:o.length});continue}for(const a of this.units)a.alive&&a.team!==t.team&&Math.hypot(a.pos.x-t.x,a.pos.z-t.z)<n.radius+a.radius&&(this.damage(a,n.dmg*(this.surgeT[t.team]>0?1.15:1),{team:t.team,fid:t.fid}),n.slow&&(a.slowT=2.5),n.blind&&(a.blindT=n.blind),n.freeze&&a.alive&&a.freeze(n.freeze));if(n.freeze){const a=this.forts[1-t.team];a.alive&&Math.hypot(a.pos.x-t.x,a.pos.z-t.z)<n.radius+a.radius+2&&(a.freezeT=n.freeze,this.fx.ring(a.pos.clone().setY(.2),13628671,a.radius+1.5,.6,.8))}const r=this.forts[1-t.team];if(r.alive&&Math.hypot(r.pos.x-t.x,r.pos.z-t.z)<n.radius+r.radius&&this.damage(r,n.dmg*Mh,{team:t.team}),n.kind==="boulder")this.fx.explosion(s,1.1,16752720),t.mesh&&(this.scene.remove(t.mesh),t.mesh=null);else if(n.kind==="sun")this.fx.explosion(s,.9,16761402),this.fx.ring(s,16769162,n.radius*1.5,.5,.7);else if(n.kind==="laser")this.fx.explosion(s,1,10479871),this.fx.ring(s,10479871,n.radius*1.6,.5);else if(n.kind==="freeze"){this.fx.ring(s,13628671,n.radius*1.3,.5,.8);for(let a=0;a<24;a++){const o=Math.random()*6.28,l=Math.random()*n.radius;this.fx.magic($n.set(t.x+Math.cos(o)*l,.2+Math.random(),t.z+Math.sin(o)*l),14678271,1,1.2,.7)}}else if(n.kind==="arrows")for(let a=0;a<10;a++){const o=Math.random()*6.28,l=Math.random()*n.radius;this.fx.impact($n.set(t.x+Math.cos(o)*l,.3,t.z+Math.sin(o)*l),"arrow")}this.emit("spellHit",{team:t.team,kind:n.kind,x:t.x,z:t.z,n:t.hits})}t.hits>=n.hits&&t.t>t.next+.6&&(t.done=!0,t.mesh&&(this.scene.remove(t.mesh),t.mesh=null))}this.spells=this.spells.filter(t=>!t.done)}updateRift(e){const t=[0,0];for(const r of this.units)r.alive&&r.ready&&r.pos.x*r.pos.x+r.pos.z*r.pos.z<Si.riftR*Si.riftR&&t[r.team]++;const n=t[0]&&!t[1]?-1:t[1]&&!t[0]?1:0;n&&(this.riftK=Zt.clamp(this.riftK+n*e/4,-1,1));const s=this.riftOwner;this.riftK<=-1?this.riftOwner=0:this.riftK>=1?this.riftOwner=1:Math.abs(this.riftK)<.05&&(this.riftOwner=-1),s!==this.riftOwner&&this.emit("rift",this.riftOwner);for(const r of[0,1])this.surgeT[r]>0?(this.surgeT[r]-=e,this.surgeT[r]<=0&&this.emit("surgeEnd",r)):this.riftOwner===r&&(this.surge[r]+=e/this.M.surgeFill,this.stats[r].rift+=e,this.surge[r]>=1&&(this.surge[r]=0,this.surgeT[r]=this.M.surgeTime,this.strikeT=.3,this.emit("surge",r)));for(const r of[0,1])if(this.surgeT[r]>0&&(this.strikeT-=e,this.strikeT<=0)){this.strikeT=1.4;let a=null,o=14;for(const l of this.units)if(l.alive&&l.team!==r){const c=Math.hypot(l.pos.x,l.pos.z);c<o&&(o=c,a=l)}a&&(this.damage(a,140,{team:r}),this.emit("strike",{from:new A(0,7,0),to:a.pos.clone().setY(1),team:r}),this.fx.impact(a.pos.clone().setY(1),"zap",r===0?10477823:16751242),this.fx.ring(a.pos,r===0?10477823:16747146,2,.35))}}}class c2{constructor(e,t,n,s,r,a=0){this.id=a2++,this.b=e,this.team=t,this.fid=e.fids[t],this.role=n,this.isUnit=!0,this.alive=!0,this.merc=n==="parali"?e.mercs[t]:null;const o=this.stats={...jr(this.fid,n,e.levels[t][n]||1,this.merc)},l=e.rules;l.hp&&(o.hp*=l.hp),l.dmg&&(o.dmg*=l.dmg),l.speed&&(o.speed*=l.speed),l.cd&&(o.cd*=l.cd),this.hp=this.maxHp=o.hp,this.armor=o.armor,this.radius=n==="sok"||n==="parali"?.7:.42,this.spec=i0(this.fid,n,this.merc),this.wpn=this.merc?this.spec.wpn:n2[`${this.fid}:${n}`];const{root:c,mixer:h,mats:u}=fu(this.spec.model,this.spec);this.mats=u,Jo(u,Ef[t],.95),this.mixer=h,this.root=c,this.obj=new Sn,this.obj.add(c);const d=new we(new vn(1,1).rotateX(-Math.PI/2),e2(t));if(d.scale.setScalar(this.radius*3.2),d.position.y=.07,d.renderOrder=2,this.obj.add(d),this.disc=d,this.lv=e.levels[t][n]||1,this.lv>=4){const g=this.lv>=8?2:this.lv>=6?1:0,v=new we(d.geometry,t2(g));this.auraS=this.radius*(4.1+g*.35),v.scale.setScalar(this.auraS),v.position.y=.06,v.renderOrder=1,this.obj.add(v),this.aura=v,this.auraK=g}e.scene.add(this.obj),this.pos=this.obj.position,this.pos.set(s,0,r),this.barY=(n==="sok"||n==="parali"?3:2.45)*Oo,this.facing=t===0?Math.PI:0,c.rotation.y=this.facing,this.cd=.3+Math.random()*.3,this.retarget=0,this.target=null,this.moveT=0,this.slowT=0,this.blindT=0,this.flashT=0,this.spawnT=.55+a,this.ready=!1;const f=g=>h.clipAction($a(g));this.act={idle:f(this.spec.idle||"Idle_A"),walk:f(n==="sok"||this.spec.speedK?"Running_A":"Walking_A"),atk:f(this.spec.atk),death:f(Math.random()<.5?"Death_A":"Death_B")};for(const g of["atk","death"])this.act[g].setLoop(Xh),this.act[g].clampWhenFinished=!0;this.cur=this.act.idle,this.cur.play(),this.atkDur=$a(this.spec.atk).duration,this.root.position.y=-2.4,this.root.scale.multiplyScalar(Oo)}play(e,t=.18){this.cur===e&&e!==this.act.atk||(e.reset(),e.enabled=!0,e.setEffectiveWeight(1),e===this.act.atk&&(e.timeScale=Math.max(1,this.atkDur/Math.max(.4,this.stats.cd*.85))),e.play(),this.cur&&this.cur!==e&&this.cur.crossFadeTo(e,t,!1),this.cur=e)}die(){this.alive=!1,this.deadT=0,this.disc.visible=!1,this.aura&&(this.aura.visible=!1),this.freezeT>0&&(this.freezeT=0,this.mixer.timeScale=1,this.ice&&(this.b.fx.impact(this.pos.clone().setY(1.2),"ice"),this.obj.remove(this.ice),this.ice=null)),this.play(this.act.death,.1);const e=this.pos.clone().setY(1);Cf.has(this.spec.model)?(this.b.fx.sparks(e,16765056,16,5,4),this.b.fx.smoke(e,3,1,1,3815994,1.5)):this.fid==="vael"?this.b.fx.magic(e,10509311,14,2.5):this.fid==="gunes"?(this.b.fx.magic(e,16765530,10,2),this.b.fx.dust(this.pos,6,.7,2)):this.b.fx.dust(this.pos,6,.7,2),this.b.fx.soul(this.pos.clone().setY(1.1),Rr[this.team]),this.b.emit("death",{pos:this.pos.clone(),snd:Cf.has(this.spec.model)?"deathRobot":i2[this.fid],team:this.team})}update(e){const t=this.b;if(this.mixer.update(e),this.flashT>0&&(this.flashT-=e,ab(this.mats,Math.max(0,this.flashT)*4)),!this.alive){this.deadT+=e,this.deadT>2.2&&(this.obj.position.y-=e*.8),this.deadT>3.6&&(this.gone=!0,t.scene.remove(this.obj));return}if(this.spawnT>0){if(this.spawnT-=e,this.root.position.y=Math.min(0,this.root.position.y+e*6),this.spawnT<=0){this.ready=!0,this.root.position.y=0;const v=this.role==="sok"||this.role==="parali";t.fx.dust(this.pos,v?10:5,v?1:.7,v?3:2),t.fx.ring(this.pos,Rr[this.team],v?2.4:1.5,.35,.7)}return}if(this.hitT>0&&(this.hitT-=e,this.flashT<=0&&(this.flashT=.12),this.hitT=0),this.freezeT>0){this.freezeT-=e,this.freezeT<=0&&(this.mixer.timeScale=1,Jo(this.mats,Ef[this.team],.95),this.ice&&(this.obj.remove(this.ice),this.ice=null));return}this.stats.regen&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+this.stats.regen*e)),this.slowT>0&&(this.slowT-=e),this.aura&&(this.auraP=(this.auraP||this.id)+e*3.2,this.aura.scale.setScalar(this.auraS*(1+.07*Math.sin(this.auraP))),this.aura.rotation.y+=e*.6,this.auraK>=1&&Math.random()<e*(this.auraK===2?2.2:1)&&t.fx.magic(this.pos.clone().setY(.3+Math.random()*1.6),16765802,1,.5,.22)),(this.kbx||this.kbz)&&(this.pos.x+=this.kbx*e,this.pos.z+=this.kbz*e,this.kbx*=Math.max(0,1-e*12),this.kbz*=Math.max(0,1-e*12),Math.abs(this.kbx)+Math.abs(this.kbz)<.05&&(this.kbx=this.kbz=0),this.pos.x=Math.max(-30/2+.5,Math.min(Si.w/2-.5,this.pos.x))),this.blindT>0&&(this.blindT-=e,Math.random()<e*4&&this.b.fx.magic(this.pos.clone().setY(2.6),16769162,1,.5,.4)),t.surgeT[this.team]>0&&Math.random()<.06&&t.fx.magic(this.pos.clone().setY(1.2),this.team===0?8374527:16747130,1,.6,.3),this.cd-=e,this.retarget-=e;const n=this.stats;if(this.pending){const v=this.pending;v.t-=e,v.t<=0&&(this.pending=null,this.strike(v.tgt,v.charge))}(this.retarget<=0||this.target&&!this.target.alive)&&(this.retarget=.3+Math.random()*.15,this.target=t.nearestEnemy(this,Math.max(n.range+3.5,6.5)));const s=t.forts[1-this.team];let r,a,o=!1;const l=this.target;l?Math.hypot(l.pos.x-this.pos.x,l.pos.z-this.pos.z)-(l.radius||.4)-this.radius>n.range?(r=l.pos.x,a=l.pos.z):(o=!0,this.faceTo(l.pos.x,l.pos.z,e),this.cd<=0&&(this.cd=n.cd*(.9+Math.random()*.2),this.play(this.act.atk,.08),this.pending={t:.24/Math.max(1,this.act.atk.timeScale),tgt:l,charge:this.role==="sok"&&this.moveT>1.2?1.5:1},this.moveT=0,this.wpn&&t.emit("swing",{pos:this.pos,snd:this.wpn[0]}))):s.alive?(r=s.pos.x*.3+this.pos.x*.7,a=s.pos.z):o=!0;let c=0,h=0;if(r!=null&&!o){const v=r-this.pos.x,m=a-this.pos.z,p=Math.hypot(v,m)||1,x=n.speed*(this.slowT>0?.5:1);c=v/p*x,h=m/p*x,this.moveT+=e}else this.moveT=0;let u=0,d=0;for(const v of t.units){if(v===this||!v.alive||!v.ready)continue;const m=this.pos.x-v.pos.x,p=this.pos.z-v.pos.z,x=m*m+p*p,y=this.radius+v.radius+.1;if(x<y*y&&x>1e-5){const _=Math.sqrt(x),P=(y-_)/_;u+=m*P*(v.team===this.team?1:1.6),d+=p*P*(v.team===this.team?1:1.6)}}for(const v of t.obstacles){const m=this.pos.x-v.x,p=this.pos.z-v.z,x=Math.hypot(m,p),y=v.r+this.radius;if(x<y+.6&&x>.001){const _=Math.max(0,y+.6-x)/x;if(u+=m*_*1.5,d+=p*_*1.5,c||h){const P=m*h-p*c>0?1:-1;u+=-p/x*P*.8*(y+.6-x),d+=m/x*P*.8*(y+.6-x)}}}for(const v of t.forts){if(v===l)continue;const m=this.pos.x-v.pos.x,p=this.pos.z-v.pos.z,x=Math.hypot(m,p),y=v.radius+.6+this.radius;x<y&&x>.001&&(u+=m/x*(y-x)*2,d+=p/x*(y-x)*2)}this.pos.x=Zt.clamp(this.pos.x+(c+u*4)*e,-14.6,14.6),this.pos.z=Zt.clamp(this.pos.z+(h+d*4)*e,-25.8,25.8);const f=Math.hypot(this.pos.x,this.pos.z);this.pos.y=f<3.4?.35:f<3.8?.35*(3.8-f)/.4:0,(c||h)&&!o?(this.faceTo(this.pos.x+c,this.pos.z+h,e),(this.cur!==this.act.atk||!this.cur.isRunning())&&this.play(this.act.walk),(this.role==="sok"||this.role==="parali")&&Math.random()<e*5&&t.fx.dust(this.pos,1,.5,.6)):(this.cur===this.act.walk||this.cur===this.act.atk&&!this.cur.isRunning())&&this.play(this.act.idle,.25)}strike(e,t){var c,h,u;const n=this.b;if(!e.alive||!this.alive)return;if(this.spec.proj){const d=this.pos.clone().setY(1.35);d.x+=Math.sin(this.facing)*.5,d.z+=Math.cos(this.facing)*.5,n.fire(this,e,this.spec.proj,this.stats.dmg*t,d);return}const s=this.spec;let r=d0[this.role]||1;t>1&&r++,e.isUnit&&bh(this.fid,this.role,e.fid,e.role)>1.2&&r++,n.lastDmg=0,n.damage(e,this.stats.dmg*t*(e.isFort&&s.siege?s.siege:1),this);const a=n.lastDmg,o=e.isUnit&&!e.alive;if(o&&r>=2&&r++,r=Math.min(4,r),s.chill&&e.isUnit)for(const d of n.units)d.alive&&d.team!==this.team&&Math.hypot(d.pos.x-e.pos.x,d.pos.z-e.pos.z)<2.2&&(d.slowT=Math.max(d.slowT,s.chill));if(s.chill&&e.isUnit&&e.alive&&n.fx.magic(e.pos.clone().setY(1),12577023,6,.8,.4),s.drain&&e.isUnit){const d=Math.min(this.maxHp-this.hp,this.stats.dmg*t*s.drain);d>0&&(this.hp+=d,n.fx.magic(this.pos.clone().setY(1.6),8257496,5,.8,.4))}if(s.cleave&&e.isUnit)for(const d of n.units)d!==e&&d.alive&&d.team!==this.team&&Math.hypot(d.pos.x-e.pos.x,d.pos.z-e.pos.z)<1.9&&n.damage(d,this.stats.dmg*s.cleave,this);const l=e.pos.clone();l.y+=e.isFort?1.5:1.1,l.x+=(this.pos.x-l.x)*(e.isFort?0:.3),l.z+=(this.pos.z-l.z)*(e.isFort?0:.3),n.fx.hit(l,((c=this.wpn)==null?void 0:c[2])||"blunt",r,Ah[this.spec.home]??Ah[this.fid]),e.isUnit&&e.alive&&r>=3&&e.knock(this.pos,.3*(r-2)),t>1&&(n.fx.ring(e.pos,16765562,1.6,.3),n.emit("charge",{pos:e.pos.clone()})),n.emit("hit",{pos:l,snd:e.isFort?"fortHit":((h=this.wpn)==null?void 0:h[1])||"punch",heavy:this.role==="parali"||this.role==="sok",tier:r,team:this.team,dmg:a,kill:o,kind:(u=this.wpn)==null?void 0:u[2]})}knock(e,t){if(this.freezeT>0)return;const n=this.pos.x-e.x,s=this.pos.z-e.z,r=Math.hypot(n,s)||1,a=t/(this.radius>.6?1.8:1);this.kbx=n/r*a*9,this.kbz=s/r*a*9}freeze(e){this.freezeT=Math.max(this.freezeT||0,e),this.mixer.timeScale=0,this.pending=null,Jo(this.mats,12578815,1.6),this.ice||(this.ice=new we(o2,l2),this.ice.scale.set(this.radius*2.4,2.6*Oo*(this.radius>.6?1.3:1),this.radius*2.4),this.ice.position.y=1.1*Oo,this.obj.add(this.ice))}faceTo(e,t,n){let r=Math.atan2(e-this.pos.x,t-this.pos.z)-this.facing;r=Math.atan2(Math.sin(r),Math.cos(r)),this.facing+=r*Math.min(1,n*10),this.root.rotation.y=this.facing}}class p0{constructor(e,t,n){this.b=e,this.team=t,this.lv=n,this.think=2.5,this.save=0,this.plan=null,this.react=Math.max(.35,1.5-n*.14),this.smart=Math.min(.95,.35+n*.08),this.spellIQ=Math.min(.9,.15+n*.1)}side(){return this.team===0?1:-1}update(e){const t=this.b;if(t.over||t.opts.paused||t.opts.tutorial&&!t.opts.foeActive||(this.think-=e,this.think>0))return;this.think=this.react*(.7+Math.random()*.6);const n=this.side(),s=t.energy[this.team],r=this.team,a=1-r,o=t.units.filter(u=>u.alive&&u.team===a),l=o.filter(u=>u.pos.z*n>-2).sort((u,d)=>d.pos.z*n-u.pos.z*n);if(s>=this.b.spellCost&&Math.random()<this.spellIQ){const u=ti[t.spellIds[r]],d=u.radius,f=u.ally?t.units.filter(m=>m.alive&&m.team===r&&m.hp<m.maxHp*.7):o;let g=null,v=0;for(const m of f){let p=0,x=0;for(const _ of f)Math.hypot(_.pos.x-m.pos.x,_.pos.z-m.pos.z)<d&&(p++,x+=_.hp);const y=p+x/900;y>v&&(v=y,g=m)}if(g&&v>=(this.lv>=5?2.6:3.2)){this.b.deploy(r,"spell",g.pos.x,g.pos.z-.8*n*-1);return}}if(l.length){const u=l[0],d={piyade:0,nisanci:0,sok:0,parali:0};for(const v of l)d[v.role]+=v.role==="parali"?2:1;const f=Object.keys(d).sort((v,m)=>d[m]-d[v])[0];let g;if(Math.random()<this.smart?g=f==="parali"?s>=5?"parali":"nisanci":Object.keys(ut).find(v=>ut[v].beats===f):g=["piyade","nisanci","sok"][Math.floor(Math.random()*3)],s>=ut[g].cost){const v=Math.max(Si.deployZ,Math.min(u.pos.z*n+(g==="nisanci"?6:3),18));this.b.deploy(r,g,u.pos.x*.8+(Math.random()-.5)*2,v*n);return}if(u.pos.z*n>12){const v=s>=3?"piyade":null;v&&this.b.deploy(r,v,u.pos.x,Math.min(19,u.pos.z*n+2)*n)}return}if(!this.plan){const u=[["parali","nisanci"],["sok","piyade"],["piyade","nisanci"],["sok","nisanci"],["parali","piyade"],["piyade","piyade","nisanci"]],d=u[Math.floor(Math.random()*u.length)];this.plan={cards:d,need:d.reduce((f,g)=>f+ut[g].cost,0),x:(Math.random()-.5)*18}}const c=this.lv<=2?Math.min(this.plan.need,4+Math.random()*3):Math.min(this.plan.need,9.5),h=t.time<60;if(s>=c||h&&s>=ut[this.plan.cards[0]].cost||s>=9.8){const u=this.plan.cards.shift();if(u&&s>=ut[u].cost){const d=u==="nisanci"?14:u==="piyade"&&this.plan.cards.length?9:11;this.b.deploy(r,u,this.plan.x+(Math.random()-.5)*2,d*n),this.think=.6}this.plan.cards.length||(this.plan=null)}}}function Bo(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Pf="rl_prof",Qi=()=>new Date().toISOString().slice(0,10),If=[{id:"win",n:2,tr:"2 maç kazan",en:"Win 2 matches",gold:120},{id:"deploy",n:25,tr:"25 kart oyna",en:"Play 25 cards",gold:80},{id:"spell",n:4,tr:"4 çağ büyüsü kullan",en:"Cast 4 era spells",gold:80},{id:"rift",n:60,tr:"Kırık’ı toplam 60 sn tut",en:"Hold the Rift for 60 s",gold:100},{id:"kills",n:40,tr:"40 düşman askeri yen",en:"Defeat 40 enemy soldiers",gold:90},{id:"fort",n:1,tr:"Bir düşman kalesini yık",en:"Destroy an enemy fort",gold:120},{id:"play",n:3,tr:"3 maç oyna",en:"Play 3 matches",gold:70}],Vt={wood:{tr:"Tahta Sandık",en:"Wooden Chest",time:60,gold:[40,70],c:"#b0834f",card:.12},silver:{tr:"Gümüş Sandık",en:"Silver Chest",time:300,gold:[90,150],c:"#c9d3e6",card:.3,elix:1},gold:{tr:"Altın Sandık",en:"Golden Chest",time:900,gold:[220,340],c:"#ffcf4a",card:.6,elix:2},rift:{tr:"Kırık Sandığı",en:"Rift Chest",time:1800,gold:[500,750],c:"#b07bff",card:1,elix:3}},ai={win:10,fort:5,draw:4,loss:2},m0=[{to:1,chest:"rift",g:400,tr:"1.",en:"1st"},{to:3,chest:"gold",g:250,tr:"2–3.",en:"2nd–3rd"},{to:10,chest:"silver",g:150,tr:"4–10.",en:"4th–10th"},{to:20,chest:"wood",g:100,tr:"11–20.",en:"11th–20th"},{to:99,chest:null,g:50,tr:"21+.",en:"21st+"}],Lf=7*864e5;function Eh(i=new Date){const e=new Date(i.getFullYear(),i.getMonth(),i.getDate());return e.setDate(e.getDate()-(e.getDay()+6)%7),e}const h2=i=>{const e=Eh(i);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},g0=i=>m0.find(e=>i<=e.to),v0=[{g:60},{g:90},{chest:"wood",g:40},{g:140},{chest:"silver",g:60},{g:200},{card:!0,g:150}];function kf(i){return i%500===0?{card:!0,g:100+i/5}:i%300===0?{chest:i>=900?"gold":"silver",g:50}:{g:60+Math.round(i/4)}}const zo=[{id:"enerji",ic:"⚡",c:"#4fd8ff",tr:"Enerji Fırtınası",en:"Energy Storm",dtr:"Enerji iki kat hızlı dolar, maça dolu enerjiyle başlarsın.",den:"Energy fills twice as fast and you start full.",rules:{M:{eRegen:2/2.4,eRegenOT:4/2.4,eStart:10}}},{id:"dev",ic:"🗿",c:"#c8a06a",tr:"Devler Savaşı",en:"Clash of Giants",dtr:"Tüm birlikler %60 daha dayanıklı, kaleler %30 daha sağlam.",den:"All units have 60% more HP, forts 30% more.",rules:{hp:1.6,M:{fortHP:3380}}},{id:"buyu",ic:"🔮",c:"#b07bff",tr:"Büyü Fırtınası",en:"Spell Storm",dtr:"Çağ büyüleri yalnızca 2 enerji.",den:"Era spells cost only 2 energy.",rules:{spellCost:2}},{id:"kirik",ic:"🌀",c:"#9b6bff",tr:"Kırık Çılgınlığı",en:"Rift Frenzy",dtr:"Çağ Dalgası çok daha hızlı dolar ve daha uzun sürer.",den:"Era Surge charges much faster and lasts longer.",rules:{M:{surgeFill:5,surgeTime:14}}},{id:"ani",ic:"⏱️",c:"#ff6a4a",tr:"Ani Ölüm",en:"Sudden Death",dtr:"90 saniyelik maçlar, kaleler zayıf. Hızlı ol!",den:"90-second matches with weak forts. Be quick!",rules:{M:{time:90,overtime:30,fortHP:1560}}},{id:"hiz",ic:"💨",c:"#7dffb0",tr:"Hız Günleri",en:"Rush Days",dtr:"Birlikler %40 daha hızlı koşar ve vurur.",den:"Units move and attack 40% faster.",rules:{speed:1.4,cd:.72}}],Na=[{w:1,g:80},{w:3,chest:"silver",g:40},{w:5,chest:"gold",g:60},{w:8,chest:"rift",card:!0,g:100}],u2=(i=new Date)=>new Date(Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate()-(i.getUTCDay()+6)%7)),d2=()=>new Date(Date.now()-864e5).toISOString().slice(0,10),Ho=["Kaan","Atlas","Zeynep","Ayaz","Mira","Volkan","Ece","Bora","Selin","Deniz","Arda","Nehir","Toprak","Lara","Efe","Yağız","IronMaw","NovaKnight","RiftHunter","StoneFist","Kızıl Yay","Gölge","TaşKafa","Yıldız Avcısı","Buzkıran","Kurt Han","Pixel Paşa","Demirbilek","Lumen","Orion","Vortex","Saga","Kara Kartal","Fırtına","Kuzgun","Tufan","Neo","Mavi Ok","Rüzgar","Ember"];function f2(){const i={};for(const e of Pn){i[e]={};for(const t of Di)i[e][t]=1;i[e].fort=1}return{v:1,name:T("Komutan","Commander")+Math.floor(100+Math.random()*900),fid:"demir",trophies:0,best:0,gold:150,levels:i,chests:[null,null,null,null],mercs:{},sel:{},spells:{},ssel:{},cardGot:0,login:{last:"",day:0},fwin:"",road:0,wins:0,losses:0,streak:0,played:0,tut:!1,quests:null,freeChest:0,ads:{},history:[],elix:2}}const re={p:null,load(){let i=null;try{i=JSON.parse(localStorage.getItem(Pf)||"null")}catch{}this.p=Object.assign(f2(),i||{});for(const e of Pn)if(!this.p.levels[e]){this.p.levels[e]={};for(const t of Di)this.p.levels[e][t]=1;this.p.levels[e].fort=1}return i&&i.road===void 0&&(this.p.road=Math.floor((this.p.best||0)/100)*100),this.daily(),this.p},save(){try{localStorage.setItem(Pf,JSON.stringify(this.p))}catch{}},league(){return _M(this.p.trophies)},daily(){const i=Qi();if(!this.p.quests||this.p.quests.day!==i){const e=Bo(Number(i.replace(/-/g,""))+17),t=If.slice(),n=[];for(;n.length<3;){const s=t.splice(Math.floor(e()*t.length),1)[0];n.push({id:s.id,n:s.n,have:0,done:!1,claimed:!1})}this.p.quests={day:i,list:n},this.save()}},questInfo(i){return If.find(e=>e.id===i.id)},bump(i,e=1){var n,s,r;const t=(n=this.p).cnt||(n.cnt={});if(t[i]=(t[i]||0)+e,i==="win"){((s=this.p).fw||(s.fw={}))[this.p.fid]=1;const a=(r=this.p).fwn||(r.fwn={});a[this.p.fid]=(a[this.p.fid]||0)+e,this.p.bestStreak=Math.max(this.p.bestStreak||0,this.p.streak||0)}for(const a of this.p.quests.list)a.id===i&&!a.claimed&&(a.have=Math.min(a.n,a.have+e),a.done=a.have>=a.n)},claimQuest(i){const e=this.p.quests.list[i];if(!e||!e.done||e.claimed)return 0;e.claimed=!0;const t=this.questInfo(e).gold;return this.p.gold+=t,this.save(),t},loginState(){const i=this.p.login||(this.p.login={last:"",day:0}),e=Qi();return i.last===e?{ready:!1,day:i.day}:{ready:!0,day:i.last===d2()?(i.day+1)%7:0}},claimLogin(){const i=this.loginState();if(!i.ready)return null;this.p.login={last:Qi(),day:i.day};const e=v0[i.day],t=this.grant(e);return t.day=i.day,this.save(),t},grant(i){const e=this.p,t={g:i.g||0,chest:null,card:null};if(i.chest){const n=e.chests.findIndex(s=>!s);n>=0?(e.chests[n]={kind:i.chest,start:0},t.chest=i.chest):t.g+=Vt[i.chest].gold[0]}return i.card&&(t.card=this.dropCard()),e.gold+=t.g,t},firstWinReady(){return this.p.fwin!==Qi()},roadNext(){const i=(Math.floor((this.p.road||0)/100)+1)*100;return{at:i,R:kf(i)}},event(){const i=u2(),e=Math.floor(i.getTime()/6048e5),t=zo[(e%zo.length+zo.length)%zo.length],n=i.toISOString().slice(0,10);return(!this.p.ev||this.p.ev.k!==n)&&(this.p.ev={k:n,w:0,n:0,got:0},this.save()),{E:t,ev:this.p.ev,ends:i.getTime()+6048e5}},eventResult(i){const{ev:e}=this.event();e.n++;const t=[];if(i)for(e.w++;e.got<Na.length&&e.w>=Na[e.got].w;)t.push({step:e.got,...this.grant(Na[e.got])}),e.got++;return this.save(),t},eventMatch(i,e,t){const n=this.p;n.played++;const s=i?30+this.league()*8:e?15:10;n.gold+=s,this.bump("play"),i&&this.bump("win"),this.bump("deploy",t.deployed),this.bump("spell",t.spells),this.bump("rift",Math.round(t.rift)),this.bump("kills",t.kills),i&&t.fortKill&&this.bump("fort");const r=this.eventResult(i&&!e);return this.save(),{gold:s,steps:r}},opponent(){const i=ds[this.league()],e=Math.max(0,this.p.trophies+Math.round((Math.random()-.5)*80)),t=Pn[Math.floor(Math.random()*Pn.length)],n=this.p.levels[this.p.fid],s=Di.reduce((c,h)=>c+n[h],0)/Di.length,r={};for(const c of[...Di,"fort"])r[c]=Math.max(1,Math.min(fl,Math.round(s+(Math.random()-.55)*1.2+this.league()*.15)));const a=Math.random()<.6||this.p.played<3?dl(t):Cr.filter(c=>c!=="muhendis"||this.league()>=1)[Math.floor(Math.random()*(this.league()>=1?5:4))],o=Math.random()<.65||this.p.played<3?t:br[Math.floor(Math.random()*br.length)],l=this.p.played<1?1:Math.max(1,Math.min(8,i.ai+(this.p.streak>=3?1:0)-(this.p.streak<=-2?1:0)));return{name:Ho[Math.floor(Math.random()*Ho.length)],fid:t,merc:a,spell:o,trophies:e,levels:r,ai:l}},result(i,e,t,n){const s=this.p;s.played++;let r=0,a=0,o=null;if(e)r=0,a=20,s.streak=0;else if(i){s.wins++,s.streak=Math.max(1,s.streak+1),r=28+Math.round(Math.max(-4,Math.min(4,(n.trophies-s.trophies)/25)))+Math.min(10,(s.streak-1)*2),a=30+this.league()*10;const d=Math.random();o=d<.04+this.league()*.01?"rift":d<.2?"gold":d<.55?"silver":"wood",s.played<=2&&(o="silver")}else s.losses++,s.streak=Math.min(-1,s.streak-1),r=-Math.min(s.trophies,18+this.league()*2),a=10;const l=this.league();s.trophies=Math.max(0,s.trophies+r),s.best=Math.max(s.best,s.trophies),s.gold+=a;let c=null;i&&s.fwin!==Qi()&&(s.fwin=Qi(),c=60+this.league()*15,s.gold+=c,a+=c,(!o||o==="wood")&&(o="silver"));let h=-1;o&&(h=s.chests.findIndex(d=>!d),h>=0&&(s.chests[h]={kind:o,start:0})),this.bump("play"),i&&this.bump("win"),this.bump("deploy",t.deployed),this.bump("spell",t.spells),this.bump("rift",Math.round(t.rift)),this.bump("kills",t.kills),i&&t.fortKill&&this.bump("fort");const u=[];for(;s.best>=(s.road||0)+100;)s.road=(s.road||0)+100,u.push({at:s.road,...this.grant(kf(s.road))});return s.history.unshift({w:i?1:e?0:-1,dt:r,foe:n.name,f:s.fid,ff:n.fid,at:Date.now()}),s.history.length=Math.min(s.history.length,10),this.save(),{dt:r,gold:a,first:c,road:u,chest:h>=0?o:null,chestFull:o&&h<0,promoted:this.league()>l,demoted:this.league()<l}},undoLoss(i){i<0&&(this.p.trophies-=i,this.save())},addGold(i){this.p.gold+=i,this.save()},chestState(i,e=Date.now()){const t=this.p.chests[i];if(!t)return null;const n=Vt[t.kind];if(!t.start)return{...t,C:n,state:this.p.chests.some(r=>r&&r.start&&e<r.start+Vt[r.kind].time*1e3)?"locked":"idle"};const s=t.start+n.time*1e3-e;return{...t,C:n,state:s<=0?"ready":"opening",left:s}},startChest(i){const e=this.chestState(i);return(e==null?void 0:e.state)==="idle"?(this.p.chests[i].start=Date.now(),this.save(),!0):!1},openChest(i,e=!1){var l;const t=this.chestState(i);if(!t||t.state!=="ready"&&!e)return 0;const[n,s]=t.C.gold,r=Math.round(n+Math.random()*(s-n));this.p.gold+=r,this.p.chests[i]=null,((l=this.p).cnt||(l.cnt={})).chest=(this.p.cnt.chest||0)+1;const a=t.C.elix||0;this.p.elix=(this.p.elix||0)+a;const o=!this.p.cardGot||Math.random()<t.C.card?this.dropCard():null;return this.save(),{g:r,card:o,elix:a}},ownsMerc(i,e=this.p.fid){return cn[i].home===e||(this.p.mercs[i]||0)>0},mercOf(i=this.p.fid){const e=this.p.sel[i];return e&&this.ownsMerc(e,i)?e:dl(i)},setMerc(i){return this.ownsMerc(i)?(this.p.sel[this.p.fid]=i,this.save(),!0):!1},ownsSpell(i,e=this.p.fid){return ti[i].home===e||(this.p.spells[i]||0)>0},spellOf(i=this.p.fid){const e=this.p.ssel[i];return e&&this.ownsSpell(e,i)?e:i},setSpell(i){return this.ownsSpell(i)?(this.p.ssel[this.p.fid]=i,this.save(),!0):!1},collected(){return Cr.filter(i=>this.p.mercs[i]).length+br.filter(i=>this.p.spells[i]).length},collectTotal(){return Cr.length+br.length},dropCard(){const i=this.p;i.cardGot=(i.cardGot||0)+1;const e=[...Cr.map(l=>({type:"merc",id:l,D:cn[l],own:i.mercs})),...br.map(l=>({type:"spell",id:l,D:ti[l],own:i.spells}))];let t=e.filter(l=>!l.own[l.id]&&l.D.home!==i.fid);t.length||(t=e.filter(l=>!l.own[l.id])),t.length||(t=e);const n=t.map(l=>l.D.rar>1?.5:1);let s=Math.random()*n.reduce((l,c)=>l+c,0),r=t[t.length-1];for(let l=0;l<t.length;l++)if(s-=n[l],s<=0){r=t[l];break}const a=!r.own[r.id];r.own[r.id]=(r.own[r.id]||0)+1;const o=a?0:40*r.D.rar;return i.gold+=o,{type:r.type,id:r.id,isNew:a,bonus:o}},freeChestReady(){return Date.now()-(this.p.freeChest||0)>4*3600*1e3},claimFree(i=1){var t;if(!this.freeChestReady())return 0;const e=(25+this.league()*8)*i;return this.p.freeChest=Date.now(),((t=this.p).cnt||(t.cnt={})).chest=(this.p.cnt.chest||0)+1,this.p.gold+=e,this.save(),e},canUp(i){const e=this.p.levels[this.p.fid][i];return e<fl&&this.p.gold>=pl(e)},upgrade(i){if(!this.canUp(i))return!1;const e=this.p.levels[this.p.fid];return this.p.gold-=pl(e[i]),e[i]++,this.save(),!0},board(){const i=Number(Qi().replace(/-/g,"")),e=Bo(991),t=Ho.map((n,s)=>{const r=Math.round(Math.pow(e(),1.6)*3200),a=Math.round((Bo(i+s)()-.4)*60);return{name:n,tr:Math.max(0,r+a),fid:Pn[s%4]}});return t.push({name:this.p.name,tr:this.p.trophies,fid:this.p.fid,me:!0}),t.sort((n,s)=>s.tr-n.tr),t.forEach((n,s)=>n.rank=s+1),t},season(){const i=h2(),e=this.p;if(!e.season||e.season.wk!==i){const t=e.season;if(t&&t.sp>0){const n=this.seasonBoard(t.wk,1,t.sp).find(s=>s.me).rank;e.seasonPrize={wk:t.wk,rank:n,sp:t.sp}}e.season={wk:i,sp:0,n:((t==null?void 0:t.n)||0)+(t?1:0)},this.save()}return e.season},seasonLeft(){return Math.max(0,Eh().getTime()+Lf-Date.now())},seasonBoard(i=this.season().wk,e=null,t=null){e==null&&(e=Math.min(1,Math.max(0,(Date.now()-Eh().getTime())/Lf)));const n=Number(i.replace(/-/g,"")),s=Bo(n),r=this.league(),a=Ho.map((o,l)=>{const c=15+Math.pow(s(),1.7)*(150+r*25),h=.8+s()*.5;return{name:o,sp:Math.floor(c*Math.pow(e,h)),fid:Pn[l%Pn.length]}});return a.push({name:this.p.name,sp:t??this.season().sp,fid:this.p.fid,me:!0}),a.sort((o,l)=>l.sp-o.sp||(o.me?-1:l.me?1:0)),a.forEach((o,l)=>o.rank=l+1),a},seasonAdd(i,e,t){const n=this.season(),s=this.seasonBoard().find(a=>a.me).rank,r=i?ai.win+(t?ai.fort:0):e?ai.draw:ai.loss;return n.sp+=r,this.save(),{gain:r,rank:this.seasonBoard().find(a=>a.me).rank,before:s,sp:n.sp}},claimSeason(){const i=this.p.seasonPrize;if(!i)return null;const e=g0(i.rank),t={...i,g:e.g,chest:null};if(this.p.gold+=e.g,e.chest){const n=this.p.chests.findIndex(s=>!s);n>=0?(this.p.chests[n]={kind:e.chest,start:0},t.chest=e.chest):(t.g+=Vt[e.chest].gold[0],this.p.gold+=Vt[e.chest].gold[0])}return this.p.seasonPrize=null,this.save(),t},adCount(i){const e=Qi(),t=this.p.ads[i];return t&&t.d===e?t.n:0},adUse(i){const e=Qi(),t=this.p.ads[i];this.p.ads[i]={d:e,n:(t&&t.d===e?t.n:0)+1},this.save()}},Sr=new Image;Sr.src="logo.png";const Go=360,bc=3e3,Df=1500,Jn={ring:[],pending:null,best:null,next:0,cv:null,cx:null,busy:0,reset(){this.ring=[],this.pending=null,this.best=null,this.next=0},capture(i,e,t){if(e<this.next||this.busy>2||!i.width)return;this.next=e+(t?200:125),this.cv||(this.cv=document.createElement("canvas"),this.cx=this.cv.getContext("2d"));const n=Math.round(Go*i.height/i.width);(this.cv.width!==Go||this.cv.height!==n)&&(this.cv.width=Go,this.cv.height=n);try{this.cx.drawImage(i,0,0,Go,n)}catch{return}const s={t:e,blob:null};this.ring.push(s),this.busy++,this.cv.toBlob(a=>{s.blob=a,this.busy--},"image/jpeg",.74);const r=this.pending?this.pending.t0-bc:e-bc-500;for(;this.ring.length&&this.ring[0].t<r;)this.ring.shift()},mark(i,e,t){const n=this.pending;if(n){i>=n.score&&(n.score=i,n.label=e),n.end=Math.min(n.t0+3200,t+Df);return}this.best&&this.best.score>i||(this.pending={score:i,label:e,t0:t,end:t+Df})},tick(i){const e=this.pending;if(!e||i<e.end)return;const t=this.ring.filter(n=>n.t>=e.t0-bc&&n.t<=e.end);t.length>=6&&(!this.best||e.score>=this.best.score)&&(this.best={...e,frames:t}),this.pending=null}};async function p2(i,{t:e,onClose:t}){const n=(await Promise.all(i.frames.filter(p=>p.blob).map(p=>createImageBitmap(p.blob).catch(()=>null)))).filter(Boolean);if(!n.length)return;const s=document.createElement("div");s.className="rpl",s.innerHTML=`<div class="rpw"><canvas></canvas><div class="rpt">${e("MAÇIN ANI","MATCH HIGHLIGHT")}</div></div>
    <div class="btns"><button class="btn gold" data-a="share">📤 ${e("Paylaş","Share")}</button><button class="btn" data-a="close">${e("Kapat","Close")}</button></div>`,document.body.appendChild(s);const r=s.querySelector("canvas"),a=r.getContext("2d"),o=n[0].width,l=n[0].height;r.width=o,r.height=l;const c=125*1.7;let h=performance.now(),u=0,d=!1;const f=n.length*c;function g(p){const x=p%f/f,y=Math.min(n.length-1,Math.floor(p%f/c)),_=1+x*.08;a.fillStyle="#000",a.fillRect(0,0,o,l),a.save(),a.translate(o/2,l*.48),a.scale(_,_),a.drawImage(n[y],-o/2,-l*.48),a.restore();const P=l*.08;a.fillStyle="#000",a.fillRect(0,0,o,P),a.fillRect(0,l-P,o,P);const E=a.createRadialGradient(o/2,l/2,l*.2,o/2,l/2,l*.75);E.addColorStop(0,"rgba(0,0,0,0)"),E.addColorStop(1,"rgba(0,0,0,.55)"),a.fillStyle=E,a.fillRect(0,0,o,l);const R=Math.min(1,p%f/400);if(a.globalAlpha=R,a.font=`900 ${Math.round(o*.1)}px Cinzel, serif`,a.textAlign="center",a.lineWidth=5,a.strokeStyle="rgba(0,0,0,.7)",a.fillStyle="#ffe08a",a.strokeText(i.label,o/2,l-P-l*.06),a.fillText(i.label,o/2,l-P-l*.06),Sr.complete&&Sr.naturalWidth){const L=o*.34,S=L*Sr.naturalHeight/Sr.naturalWidth;a.drawImage(Sr,o*.03,(P-S)/2,L,S)}a.font=`800 ${Math.round(o*.03)}px Inter, sans-serif`,a.fillStyle="rgba(255,255,255,.8)",a.fillText("ilengames.com",o/2,l-P*.38),a.globalAlpha=1}const v=p=>{d||(g(Math.max(0,p-h)),u=requestAnimationFrame(v))};u=requestAnimationFrame(v);const m=()=>{d=!0,cancelAnimationFrame(u),s.remove(),n.forEach(p=>{var x;return(x=p.close)==null?void 0:x.call(p)}),t==null||t()};s.querySelector("[data-a=close]").onclick=m,s.querySelector("[data-a=share]").onclick=async p=>{const x=p.currentTarget;x.disabled=!0;const y=x.innerHTML;x.innerHTML="⏺ "+e("Hazırlanıyor…","Preparing…");try{await m2(r,f,h,e)}catch{}x.disabled=!1,x.innerHTML=y}}async function m2(i,e,t,n){var l;const s=["video/mp4","video/webm;codecs=vp9","video/webm"],r=window.MediaRecorder&&i.captureStream?s.find(c=>{var h;return(h=MediaRecorder.isTypeSupported)==null?void 0:h.call(MediaRecorder,c)}):null;let a;if(r){const c=new MediaRecorder(i.captureStream(30),{mimeType:r,videoBitsPerSecond:25e5}),h=[];c.ondataavailable=f=>f.data.size&&h.push(f.data);const u=new Promise(f=>c.onstop=f);c.start(),await new Promise(f=>setTimeout(f,e+150)),c.stop(),await u;const d=r.startsWith("video/mp4")?"mp4":"webm";a=new File([new Blob(h,{type:r.split(";")[0]})],`riftlords-an.${d}`,{type:r.split(";")[0]})}else{const c=await new Promise(h=>i.toBlob(h,"image/jpeg",.9));a=new File([c],"riftlords-an.jpg",{type:"image/jpeg"})}if((l=navigator.canShare)!=null&&l.call(navigator,{files:[a]})){await navigator.share({files:[a],title:"Riftlords",text:n("Riftlords’ta maçın anı!","My Riftlords highlight!")});return}const o=document.createElement("a");o.href=URL.createObjectURL(a),o.download=a.name,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),4e3)}const Vo={testing:!0,android:{reward:"ca-app-pub-3940256099942544/5224354917",inter:"ca-app-pub-3940256099942544/1033173712"},ios:{reward:"ca-app-pub-3940256099942544/1712485313",inter:"ca-app-pub-3940256099942544/4411468910"},testDevices:[]},g2={double:6,shield:3,chest:4,free:3,elixir:3,gold:5,bonus:4},gu=()=>window.Capacitor,Sc=()=>{var i,e;return!!((e=(i=gu())==null?void 0:i.isNativePlatform)!=null&&e.call(i))},Uf=()=>{var i,e;return((e=(i=gu())==null?void 0:i.getPlatform)==null?void 0:e.call(i))||"web"},Wo=i=>{var e,t;return(t=(e=gu())==null?void 0:e.Plugins)==null?void 0:t[i]},Nn={on:!1,ready:!1,busy:!1,retry:0,interReady:!1,interRetry:0,async init(){const i=Wo("AdMob");if(!(!Sc()||!i||this.on||this.starting)){this.starting=!0;try{try{const e=await i.requestConsentInfo();e!=null&&e.isConsentFormAvailable&&e.status==="REQUIRED"&&await i.showConsentForm()}catch{}if(Uf()==="ios")try{const e=await i.trackingAuthorizationStatus();(e==null?void 0:e.status)==="notDetermined"&&await i.requestTrackingAuthorization()}catch{}await i.initialize({initializeForTesting:Vo.testing,testingDevices:Vo.testDevices}),this.on=!0,this.load(),this.loadInter()}catch{}finally{this.starting=!1}}},async load(){var t;const i=Wo("AdMob"),e=(t=Vo[Uf()])==null?void 0:t.reward;if(!(!i||!e||this.ready))try{await i.prepareRewardVideoAd({adId:e,isTesting:Vo.testing}),this.ready=!0,this.retry=0}catch{this.retry++,setTimeout(()=>this.load(),Math.min(300,15*this.retry)*1e3)}},async loadInter(){},interDue(){return!1},matchDone(){const i=re.p;i.adI||(i.adI={d:new Date().toDateString(),n:0,last:0,since:0}),i.adI.since++,re.save()},async maybeInter(){var t;if(this.busy||!this.interDue())return!1;const i=re.p,e=()=>{i.adI.last=Date.now(),i.adI.n++,i.adI.since=0,re.save()};if(Sc()){const n=Wo("AdMob");if(!this.on)return this.init(),!1;if(!n||!this.interReady)return this.loadInter(),!1;this.busy=!0,this.interReady=!1,(t=se.ctx)==null||t.suspend(),e();try{await n.showInterstitial()}catch{}return this.busy=!1,setTimeout(()=>{var s;return(s=se.ctx)==null?void 0:s.resume()},300),setTimeout(()=>this.loadInter(),1500),!0}return e(),this.busy=!0,await Nf(!0),this.busy=!1,!0},left(i){return Math.max(0,(g2[i]??3)-re.adCount(i))},async reward(i,e){var n;if(this.busy)return!1;if(this.left(i)<=0)return e==null||e(T("Bugünlük reklam hakkın doldu, yarın yenilenir","No more ads today, come back tomorrow"),!0),!1;let t=!1;if(Sc()){const s=Wo("AdMob");if(this.on||await this.init(),!s||!this.ready)return e==null||e(T("Reklam hazırlanıyor, birkaç saniye sonra tekrar dene","Ad is loading, try again in a few seconds"),!0),this.load(),!1;this.busy=!0,this.ready=!1,(n=se.ctx)==null||n.suspend();try{t=!!await s.showRewardVideoAd()}catch{t=!1}this.busy=!1,setTimeout(()=>{var r;return(r=se.ctx)==null?void 0:r.resume()},300),setTimeout(()=>this.load(),1500),t||e==null||e(T("Ödül için reklamın sonuna kadar izlenmesi gerekir","Watch the whole ad to get the reward"),!0)}else this.busy=!0,t=await Nf(),this.busy=!1;return t&&(re.adUse(i),re.p.lastRew=Date.now(),re.save()),t}};function Nf(i){return new Promise(e=>{const t=i?3:4,n=document.createElement("div");n.className="adov",n.innerHTML=`<div class="adbox" role="dialog"><div class="adtop"><span>${i?T("Ara reklam · test","Interstitial · test"):T("Ödüllü reklam · test","Rewarded ad · test")}</span><b id="adCnt">${t}</b></div>
      <div class="adbar"><i></i></div><div class="adart"><img src="logo.png" alt="Riftlords"></div>
      <p>${T("Uygulamada burada kısa bir ödüllü reklam oynatılır. Web sürümünde ödül doğrudan verilir.","In the app a short rewarded ad plays here. On the web the reward is granted directly.")}</p>
      ${i?`<button class="btn" id="adGo" disabled>${T("Kapat","Close")}</button>`:`<button class="btn gold" id="adGo" disabled>${T("Ödülü al","Claim reward")}</button><button class="lnk" id="adNo">${T("Vazgeç","Cancel")}</button>`}</div>`,document.body.appendChild(n);const s=n.querySelector(".adbar i");requestAnimationFrame(()=>{s.style.transition=`width ${t}s linear`,s.style.width="100%"});let r=t;const a=setInterval(()=>{r--,n.querySelector("#adCnt").textContent=Math.max(0,r),r<=0&&(clearInterval(a),n.querySelector("#adGo").disabled=!1)},1e3),o=l=>{clearInterval(a),n.remove(),e(l)};n.querySelector("#adGo").onclick=()=>o(!0),i||(n.querySelector("#adNo").onclick=()=>o(!1))})}let v2=0;const Dn=()=>"g"+ ++v2,rn=(i,e="0 0 32 32")=>`<svg class="ico" viewBox="${e}" aria-hidden="true">${i}</svg>`,tn={coin(){const i=Dn(),e=Dn();return rn(`<defs><radialGradient id="${i}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff6c2"/><stop offset=".35" stop-color="#ffd34d"/><stop offset="1" stop-color="#c47a00"/></radialGradient><linearGradient id="${e}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe58a"/><stop offset="1" stop-color="#a35f00"/></linearGradient></defs>
    <circle cx="16" cy="16" r="13" fill="url(#${e})"/><circle cx="16" cy="16" r="10.5" fill="url(#${i})"/><path d="M16 9.5l1.9 4 4.3.5-3.2 2.9.9 4.3-3.9-2.2-3.9 2.2.9-4.3-3.2-2.9 4.3-.5z" fill="#b86e00" opacity=".75"/><ellipse cx="12" cy="10.5" rx="3.5" ry="1.6" fill="#fff" opacity=".55" transform="rotate(-30 12 10.5)"/>`)},pop(){const i=Dn();return rn(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7ff"/><stop offset=".5" stop-color="#9fb0d6"/><stop offset="1" stop-color="#55648a"/></linearGradient></defs>
    <path d="M6 18c0-6.6 4.5-11 10-11s10 4.4 10 11v3H6z" fill="url(#${i})" stroke="#2c3550" stroke-width="1.2"/><path d="M15 7h2v14h-2z" fill="#e8434b"/><path d="M4 20h24l-2 4H6z" fill="#6b7aa3" stroke="#2c3550" stroke-width="1.2"/><path d="M11 21h10v3H11z" fill="#1d2338"/>`)},caravan(){const i=Dn(),e=Dn();return rn(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3d9"/><stop offset="1" stop-color="#d8b98a"/></linearGradient><linearGradient id="${e}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b37a45"/><stop offset="1" stop-color="#6b4422"/></linearGradient></defs>
    <path d="M5 17c0-6 4.5-9.5 11-9.5S27 11 27 17z" fill="url(#${i})" stroke="#7a5a33" stroke-width="1.2"/><path d="M10 9v8M16 7.5V17M22 9v8" stroke="#c9a46e" stroke-width="1"/><rect x="4" y="16.5" width="24" height="5" rx="1.5" fill="url(#${e})"/>
    <circle cx="10" cy="23.5" r="3.6" fill="#3d2a17" stroke="#d9b27a" stroke-width="1.4"/><circle cx="22" cy="23.5" r="3.6" fill="#3d2a17" stroke="#d9b27a" stroke-width="1.4"/><circle cx="10" cy="23.5" r="1" fill="#d9b27a"/><circle cx="22" cy="23.5" r="1" fill="#d9b27a"/>`)},rift(){const i=Dn();return rn(`<defs><radialGradient id="${i}"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#7ef0ff"/><stop offset=".6" stop-color="#8a5cff"/><stop offset="1" stop-color="#3a1a8a" stop-opacity="0"/></radialGradient></defs>
    <circle cx="16" cy="16" r="14" fill="url(#${i})"/><path d="M16 6c6 0 9 4 9 8.5S21 22 16.5 22 10 19 10 15.5 13 10 16 10s4.5 2 4.5 4.5S18.5 18 16.5 18" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`)},sun(){const i=Dn();return rn(`<defs><radialGradient id="${i}"><stop offset="0" stop-color="#fff7c0"/><stop offset=".6" stop-color="#ffc83a"/><stop offset="1" stop-color="#ff8a00"/></radialGradient></defs>
    <g stroke="#ffb020" stroke-width="2.4" stroke-linecap="round"><path d="M16 2.5v4M16 25.5v4M2.5 16h4M25.5 16h4M6.5 6.5l2.8 2.8M22.7 22.7l2.8 2.8M6.5 25.5l2.8-2.8M22.7 9.3l2.8-2.8"/></g><circle cx="16" cy="16" r="7.5" fill="url(#${i})"/>`)},moon(){const i=Dn();return rn(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff8d6"/><stop offset="1" stop-color="#c9b77a"/></linearGradient></defs>
    <path d="M20 4a12 12 0 1 0 8 19A10 10 0 0 1 20 4z" fill="url(#${i})"/><circle cx="14" cy="18" r="1.6" fill="#b5a265"/><circle cx="18" cy="24" r="1" fill="#b5a265"/><path d="M26 6l.8 1.8 1.8.8-1.8.8L26 11.2l-.8-1.8-1.8-.8 1.8-.8z" fill="#fff"/>`)},cloud(i=""){const e=Dn();return rn(`<defs><linearGradient id="${e}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#b9c7dd"/></linearGradient></defs>
    ${i}<path d="M9 22a6 6 0 0 1 .6-12A8 8 0 0 1 25 12.5 5 5 0 0 1 24 22z" fill="url(#${e})" stroke="#8b9bb6" stroke-width="1"/>`)},partly(){return this.cloud('<circle cx="22" cy="10" r="6" fill="#ffc83a"/>')},rain(){return this.cloud("").replace("</svg>",'<g stroke="#5fb4ff" stroke-width="2" stroke-linecap="round"><path d="M11 25l-1.5 4M17 25l-1.5 4M23 25l-1.5 4"/></g></svg>')},storm(){return this.cloud("").replace("</svg>",'<path d="M17 20l-4 6h3.5l-2 5 6-7.5h-3.6l2.3-3.5z" fill="#ffd400" stroke="#b37f00" stroke-width=".8"/></svg>')},sword(){const i=Dn();return rn(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#8fa3c2"/></linearGradient></defs>
    <path d="M25 3l4 0 0 4-13 13-4-4z" fill="url(#${i})" stroke="#40506e" stroke-width="1"/><path d="M8 17l7 7-2 2-2-1.5-4 4-2.5-2.5 4-4L7 19z" fill="#a8742f" stroke="#5a3c14" stroke-width="1"/>`)},shield(){const i=Dn();return rn(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7b6b"/><stop offset="1" stop-color="#a3201a"/></linearGradient></defs>
    <path d="M16 3l11 4v8c0 7-5 12-11 14C10 27 5 22 5 15V7z" fill="url(#${i})" stroke="#ffd27a" stroke-width="1.6"/><path d="M16 8v16M9 14h14" stroke="#ffd27a" stroke-width="2"/>`)},bow(){return rn('<path d="M9 3c10 4 14 12 10 26" fill="none" stroke="#a8742f" stroke-width="2.6" stroke-linecap="round"/><path d="M9 3l10 26" stroke="#e8e0cc" stroke-width="1"/><path d="M4 16h22" stroke="#d9d4c7" stroke-width="1.6"/><path d="M26 16l-4-2.5v5z" fill="#c9d3e6"/><path d="M4 16l2.5-2M4 16l2.5 2" stroke="#e8434b" stroke-width="1.6"/>')},bolt(){const i=Dn();return rn(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6a8"/><stop offset="1" stop-color="#ff9d00"/></linearGradient></defs><path d="M18 2L6 18h8l-3 12 15-18h-8.5z" fill="url(#${i})" stroke="#9a5b00" stroke-width="1.2" stroke-linejoin="round"/>`)},merc(){const i=Dn();return rn(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ef0ff"/><stop offset="1" stop-color="#a05bff"/></linearGradient></defs><path d="M16 2l3.5 9.5L29 13l-7.5 6.5L24 29l-8-5-8 5 2.5-9.5L3 13l9.5-1.5z" fill="url(#${i})" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/>`)},army(){return rn('<g fill="#e7ecff" stroke="#2c3550" stroke-width="1"><circle cx="9" cy="10" r="4"/><circle cx="23" cy="10" r="4"/><circle cx="16" cy="8" r="4.5"/><path d="M2 26c0-5 3-8 7-8s5 2 5 2l-2 6zM30 26c0-5-3-8-7-8s-5 2-5 2l2 6zM8 28c0-6 3.5-10 8-10s8 4 8 10z"/></g>')},help(){return rn('<circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 12.5a4 4 0 1 1 5.5 3.7c-1 .5-1.5 1.2-1.5 2.3v1" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="16" cy="23.5" r="1.6" fill="currentColor"/>')},menu(){return rn('<g stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 9h20M6 16h20M6 23h20"/></g>')},target(){return rn('<g fill="none" stroke="#ff6a5a" stroke-width="2.2"><circle cx="16" cy="16" r="11"/><circle cx="16" cy="16" r="5"/></g><circle cx="16" cy="16" r="1.8" fill="#ff6a5a"/>')},crown(){const i=Dn();return rn(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1a0"/><stop offset="1" stop-color="#e09a00"/></linearGradient></defs><path d="M4 24l-1-14 7 6 6-10 6 10 7-6-1 14z" fill="url(#${i})" stroke="#8a5a00" stroke-width="1.2" stroke-linejoin="round"/><rect x="4" y="24" width="24" height="3.5" rx="1" fill="#c98500"/>`)},castle(){const i=Dn();return rn(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9edf5"/><stop offset="1" stop-color="#8c95a8"/></linearGradient></defs><path d="M4 28V12h4v3h3v-3h4v3h2v-3h4v3h3v-3h4v16z" fill="url(#${i})" stroke="#39425a" stroke-width="1.2"/><path d="M13 28v-6a3 3 0 0 1 6 0v6z" fill="#39425a"/><path d="M16 3v7M16 3l6 2-6 2" stroke="#e8434b" stroke-width="1.6" fill="#e8434b"/>`)},tap(){return rn('<circle cx="13" cy="9" r="5" fill="none" stroke="#9fe6ff" stroke-width="1.6" opacity=".7"/><path d="M13 9v12l-3-2.5c-1-.8-2.5 0-2 1.3L11 27h11l2-8c.3-1.2-.5-2.3-1.7-2.3H17V9a2 2 0 0 0-4 0z" fill="#ffe3c8" stroke="#7a5a42" stroke-width="1.2"/>')},drag(){return rn('<path d="M4 16h24M4 16l4-4M4 16l4 4M28 16l-4-4M28 16l-4 4M16 4v24M16 4l-4 4M16 4l4 4M16 28l-4-4M16 28l4-4" fill="none" stroke="#9fe6ff" stroke-width="2" stroke-linecap="round"/>')},pinch(){return rn('<path d="M6 6l7 7M26 26l-7-7M6 6v5M6 6h5M26 26v-5M26 26h-5" fill="none" stroke="#9fe6ff" stroke-width="2.2" stroke-linecap="round"/><circle cx="16" cy="16" r="3" fill="#ffe3c8"/>')}},x2={piyade:"shield",nisanci:"bow",sok:"bolt",parali:"merc",caravan:"caravan"},vu={};function _2(i=192){const e=new Np({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setPixelRatio(1),e.setSize(i,i),e.outputColorSpace=Qt,e.toneMapping=_l,e.toneMappingExposure=1.05;const t=new Qh,n=new Rn(26,1,.1,50);t.add(new Zp(14674175,3812386,1.4));const s=new ul(16773597,2.6);s.position.set(2,3,3),t.add(s);const r=new ul(16777215,2.2);r.position.set(-2.5,2,-2.5),t.add(r);const a=document.createElement("canvas");a.width=a.height=i;const o=a.getContext("2d"),l=[];for(const[c,h]of Object.entries(mt))for(const[u,d]of Object.entries(h.units))l.push([c,u,d,h]);for(const[c,h]of Object.entries(cn))l.push(["merc",c,h,h]);for(const[c,h,u,d]of l){const{root:f,mixer:g}=fu(u.model,u);g.clipAction($a(u.idle||"Idle_A")).play(),g.update(.6),f.rotation.y=.5,t.add(f),f.updateMatrixWorld(!0);const m=2.2*(o0[u.model]||1);let p=null;f.traverse(R=>{!p&&R.isBone&&/^head/i.test(R.name)&&(p=R)});const x=new A(0,m*.72,0);p&&p.getWorldPosition(x);const y=x.y+m*.1,_=m*1.45;n.position.set(x.x+Math.sin(.15)*_,y+m*.06,x.z+_),n.lookAt(x.x,y-m*.02,x.z),r.color.set(d.color),e.render(t,n);const P=o.createRadialGradient(i*.5,i*.38,i*.05,i*.5,i*.5,i*.75);P.addColorStop(0,d.css),P.addColorStop(.55,y2(d.css,.35)),P.addColorStop(1,"#0c0818"),o.globalCompositeOperation="source-over",o.fillStyle=P,o.fillRect(0,0,i,i),o.globalAlpha=.18,o.fillStyle="#fff";for(let R=0;R<14;R++)o.beginPath(),o.arc(R*53%i,R*97%i,1+R%3,0,7),o.fill();o.globalAlpha=1,o.drawImage(e.domElement,0,0);const E=o.createLinearGradient(0,i*.65,0,i);E.addColorStop(0,"rgba(0,0,0,0)"),E.addColorStop(1,"rgba(0,0,0,.45)"),o.fillStyle=E,o.fillRect(0,0,i,i),vu[`${c}:${h}`]=a.toDataURL("image/webp",.86),t.remove(f),g.stopAllAction()}e.dispose(),e.forceContextLoss()}function y2(i,e){const t=parseInt(i.slice(1),16),n=t>>16&255,s=t>>8&255,r=t&255;return`rgb(${Math.round(n*e)},${Math.round(s*e)},${Math.round(r*e)})`}const Ks=(i,e)=>vu[`${i}:${e}`]||"",ja=i=>vu[`merc:${i}`]||"";(()=>{const i=s=>s.preventDefault();["gesturestart","gesturechange","gestureend"].forEach(s=>document.addEventListener(s,i,{passive:!1})),document.addEventListener("dblclick",i,{passive:!1});let e=0;document.addEventListener("touchend",s=>{var a,o;const r=Date.now();r-e<320&&!((o=(a=s.target).closest)!=null&&o.call(a,"input,textarea,select,button,a,label,.cd,.bst,.slot,.piece"))&&s.preventDefault(),e=r},{passive:!1}),document.addEventListener("touchmove",s=>{s.touches.length>1&&s.preventDefault()},{passive:!1});const t=window.visualViewport,n=document.querySelector("meta[name=viewport]");if(t&&n){const s=n.content;t.addEventListener("resize",()=>{t.scale>1.01&&(n.content=s+",minimum-scale=1",setTimeout(()=>{n.content=s},60),window.scrollTo(0,0))})}})();{const i=document.getElementById("splash");if(i){const e=()=>{i.classList.add("out"),setTimeout(()=>i.remove(),400)};i.addEventListener("animationend",t=>{t.target===i&&t.animationName==="spOut"&&i.remove()}),i.addEventListener("pointerdown",e,{once:!0})}}const I=i=>document.getElementById(i);let Pr=!0;try{Pr=localStorage.getItem("rl_vib")!=="0"}catch{}const Zn=i=>{var e,t,n,s,r;if(Pr)try{const a=(t=(e=window.Capacitor)==null?void 0:e.Plugins)==null?void 0:t.Haptics;a&&((s=(n=window.Capacitor).isNativePlatform)!=null&&s.call(n))?a.impact({style:(Array.isArray(i)?Math.max(...i):i)>=40?"HEAVY":"LIGHT"}):(r=navigator.vibrate)==null||r.call(navigator,i)}catch{}},nl=new URLSearchParams(location.search),Ch=matchMedia("(pointer:coarse)").matches,Oi=(()=>{try{return nl.get("q")==="low"?"low":nl.get("q")==="high"?"high":nl.get("q")==="med"?"med":localStorage.getItem("rl_gfx")||(Ch?"med":(navigator.hardwareConcurrency||4)>=4?"high":"med")}catch{return"med"}})(),xu={high:Oi==="high",gfx:Oi};document.documentElement.lang=st;for(const i of document.querySelectorAll("[data-tr]"))i.textContent=st==="tr"?i.dataset.tr:i.dataset.en;const dn=new Np({antialias:Oi==="low",powerPreference:"high-performance"});dn.setPixelRatio(Math.min(devicePixelRatio,Oi==="high"?2:Oi==="med"?1.7:1.4));dn.setSize(innerWidth,innerHeight);dn.shadowMap.enabled=!0;dn.shadowMap.type=ep;dn.toneMapping=_l;dn.outputColorSpace=Qt;I("app").appendChild(dn.domElement);const Bt=new Qh,Jt=new Rn(38,innerWidth/innerHeight,.5,4e3),M2={uniforms:{tDiffuse:{value:null},uVig:{value:.32},uSat:{value:1.2},uCon:{value:1.07},uWarm:{value:.02}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uVig, uSat, uCon, uWarm; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 col = c.rgb;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722)); col = mix(vec3(l), col, uSat);
      col = (col - 0.5) * uCon + 0.5; col.r += uWarm; col.b -= uWarm * 0.6;
      vec2 d = vUv - 0.5; col *= 1.0 - uVig * smoothstep(0.25, 0.85, dot(d, d) * 2.2);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), c.a); }`},b2={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb;
      if (any(isnan(x)) || any(isinf(x))) x = vec3(0.0);
      gl_FragColor = vec4(clamp(x, 0.0, 24.0), 1.0); }`};let In=null,Cn=null,Ui=null;const _u=nl.get("sky")||["day","golden","dusk","night","snow","day","golden"][Math.floor(Math.random()*7)],ml=_u==="snow"?.14:.42,x0=_u==="snow"?.97:.88;if(Oi!=="low"){const i=new di(innerWidth,innerHeight,{type:Fi,samples:Oi==="high"?4:2});In=new hM(dn,i),In.addPass(new uM(Bt,Jt)),In.addPass(new yh(b2));const e=Oi==="high"?1:.5;In.addPass(Ui=new Kr(new le(innerWidth*e,innerHeight*e),ml,.55,x0)),In.addPass(new pM),In.addPass(Cn=new yh(M2))}In&&document.documentElement.classList.add("post");const Ps=db(Bt,dn,xu,_u,3843839,16730698),Gt=new Bb(Bt,xu);Gt.setScale(dn,Jt);Ps.fx=Gt;let Rh=0,Ph=0,ln="loading",ne=null,yu=null,fn=null,Mr=0,Xt=0,$s=[];const Gs=new A,Ea=new A(0,0,2.2),Re=()=>re.p;function _0(){if(Jt.aspect=innerWidth/innerHeight,Jt.updateProjectionMatrix(),ln==="battle"){const i=I("hbot").getBoundingClientRect(),e=I("htop").getBoundingClientRect(),t=1-2*(i.top-4)/innerHeight,n=1-2*(e.bottom+2)/innerHeight,s=Tb(Jt,innerWidth>innerHeight*1.25?.86:.8,1,t,Math.min(.96,n-.03));document.documentElement.style.setProperty("--hb",Math.round(innerHeight-i.top)+"px"),Gs.copy(Jt.position),Ea.copy(s.target),Bt.fog.near=s.dist*1.2,Bt.fog.far=s.dist*3.2}}addEventListener("resize",()=>{dn.setSize(innerWidth,innerHeight),In==null||In.setSize(innerWidth,innerHeight),_0(),Gt.setScale(dn,Jt)});const Ye=i=>Math.round(i).toLocaleString(st==="tr"?"tr-TR":"en-US"),Ca=i=>(i=Math.max(0,Math.ceil(i)),Math.floor(i/60)+":"+String(i%60).padStart(2,"0")),Ve=i=>st==="tr"?i[0]:i[1],ps=()=>re.mercOf(),Qs=()=>re.spellOf(),Ih=i=>Ve(i==="spell"?ti[Qs()].name:i==="parali"?cn[ps()].name:mt[Re().fid].units[i].name),cs='<svg class="ico" viewBox="0 0 32 32"><defs><linearGradient id="trg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".5" stop-color="#ffc62e"/><stop offset="1" stop-color="#b86e00"/></linearGradient></defs><path d="M9 4h14v7a7 7 0 0 1-14 0z" fill="url(#trg)" stroke="#7a4a00" stroke-width="1.1"/><path d="M9 6H4c0 5 2 7 5.5 7.5M23 6h5c0 5-2 7-5.5 7.5" fill="none" stroke="#e0a020" stroke-width="2"/><path d="M14 18h4v4h-4z" fill="#c98500"/><path d="M10 22h12l1 5H9z" fill="url(#trg)" stroke="#7a4a00" stroke-width="1.1"/><path d="M13 7l1.5 3 3-.4" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7"/></svg>',fs=(i,e=!1)=>`<svg class="chest" viewBox="0 0 64 56"><defs><linearGradient id="ch${i.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${i}"/><stop offset="1" stop-color="#3a2614"/></linearGradient></defs>
  <rect x="6" y="24" width="52" height="28" rx="4" fill="url(#ch${i.slice(1)})" stroke="#24160a" stroke-width="2"/>
  <path d="M6 ${e?14:24}c0-${e?4:12} 10-18 26-18s26 6 26 18z" fill="${i}" stroke="#24160a" stroke-width="2" ${e?'transform="rotate(-18 6 24)"':""}/>
  <rect x="4" y="22" width="56" height="6" rx="2" fill="#5a3a1c" stroke="#24160a" stroke-width="1.5"/><rect x="27" y="26" width="10" height="12" rx="2" fill="#ffd35a" stroke="#7a4a00" stroke-width="1.5"/>
  <path d="M14 30v18M50 30v18" stroke="#24160a" stroke-width="2" opacity=".5"/>${e?'<circle cx="32" cy="18" r="10" fill="#fff6c0" opacity=".7"/>':""}</svg>`,y0={boulder:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#3a2414"/><path d="M14 40l6-16 14-6 14 8 4 14-12 10H24z" fill="#9a8a78" stroke="#2a1a10" stroke-width="2"/><path d="M24 30l8 6 8-8M32 36v10" stroke="#5a4a3a" stroke-width="2" fill="none"/><path d="M40 10l6 10M48 14l4 6M20 8l4 8" stroke="#ff9a40" stroke-width="3" stroke-linecap="round"/></svg>',arrows:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#3a1414"/><g stroke="#ffd27a" stroke-width="3" stroke-linecap="round"><path d="M18 8l8 40M32 6v42M46 8l-8 40"/></g><g fill="#e8e0cc"><path d="M26 48l-4-6h7zM32 50l-4-7h8zM38 48l-3-6h7z"/></g></svg>',sun:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#2a1e08"/><g stroke="#ffd25a" stroke-width="3" stroke-linecap="round"><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13 13l6 6M45 45l6 6M13 51l6-6M45 19l6-6"/></g><circle cx="32" cy="32" r="13" fill="#ffc23a" stroke="#fff1b8" stroke-width="2.4"/><circle cx="32" cy="32" r="6" fill="#2ec4b6"/></svg>',laser:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0a1a30"/><rect x="27" y="0" width="10" height="46" fill="#9fe8ff" opacity=".9"/><rect x="30" y="0" width="4" height="46" fill="#fff"/><ellipse cx="32" cy="48" rx="20" ry="7" fill="#6fd0ff" opacity=".6"/><ellipse cx="32" cy="48" rx="10" ry="4" fill="#fff"/></svg>',freeze:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0e2a44"/><g stroke="#dff6ff" stroke-width="3.2" stroke-linecap="round"><path d="M32 10v44M13 21l38 22M13 43l38-22"/></g><g stroke="#9fe0ff" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M26 13l6 6 6-6M26 51l6-6 6 6M12 29l8-2-2-8M52 35l-8 2 2 8M12 35l8 2-2 8M52 29l-8-2 2-8"/></g><circle cx="32" cy="32" r="5" fill="#fff"/></svg>',heal:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0e3424"/><path d="M32 52c-12-8-20-16-20-25a10 10 0 0 1 20-3 10 10 0 0 1 20 3c0 9-8 17-20 25z" fill="#5ae08a" stroke="#e8fff0" stroke-width="2.4"/><path d="M32 24v16M24 32h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/><g fill="#c8ffd8"><circle cx="14" cy="14" r="2"/><circle cx="50" cy="12" r="2.5"/><circle cx="54" cy="44" r="1.8"/></g></svg>',chain:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#1e1640"/><path d="M36 6L18 34h12l-6 24 22-32H34z" fill="#e8e0ff" stroke="#8a6cff" stroke-width="2" stroke-linejoin="round"/><path d="M48 40l6 4-4 2 4 6M10 18l6 3-3 3 5 4" stroke="#b8a8ff" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',acid:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#14260a"/><path d="M22 14c6 8 8 13 8 17a8 8 0 0 1-16 0c0-4 2-9 8-17zM42 20c5 7 7 11 7 14a7 7 0 0 1-14 0c0-3 2-7 7-14z" fill="#9dff5a" stroke="#3a6a10" stroke-width="2"/><ellipse cx="32" cy="50" rx="18" ry="5" fill="#7adf3a" opacity=".55"/></svg>'};function kt(i,e){const t=document.createElement("div");t.className="toast"+(e?" bad":""),t.textContent=i,I("toasts").appendChild(t),setTimeout(()=>t.classList.add("out"),2300),setTimeout(()=>t.remove(),2800)}const Ir=new A;function Zr(i,e=0){return Ir.set(i.x,(i.y||0)+e,i.z).project(Jt),[(Ir.x*.5+.5)*innerWidth,(-Ir.y*.5+.5)*innerHeight,Ir.z<1]}let wc=0;function Xn(i,e,t="",n=2.2){if(wc>18)return;const[s,r,a]=Zr(i,n);if(!a)return;const o=document.createElement("div");o.className="fl "+t,o.textContent=e,o.style.left=s+"px",o.style.top=r+"px",I("floats").appendChild(o),wc++,setTimeout(()=>{o.remove(),wc--},1100)}function js(i,e="",t=""){const n=I("banner");n.className="",n.offsetWidth,n.className="show "+e,n.innerHTML=`<b>${i}</b>${t?`<small>${t}</small>`:""}`}function Oe(i,e=!0){I(i).classList.toggle("off",!e)}async function S2(){re.load();const i=I("loadBar");let e=0,t=0;const n=()=>i.style.width=Math.round((e*.7+t*.3)*100)+"%",s=se.build(r=>{t=r,n()});await sb(r=>{e=r,n()}),_2(160),await Promise.race([s,new Promise(r=>setTimeout(r,9e3))]),I("loading").classList.add("fade"),setTimeout(()=>I("loading").remove(),600),S0(),setTimeout(U2,1400)}addEventListener("pointerdown",()=>{se.unlock()},{capture:!0});I("stage").addEventListener("pointerdown",i=>{ln==="home"&&R2(i.clientX,i.clientY)});let wi=[];const M0=[{role:"sok",x:-1.9,z:5.2},{role:"piyade",x:-.66,z:7.2},{role:"nisanci",x:.7,z:7.25},{role:"parali",x:2,z:5.1}],w2=(()=>{const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new Za(i)})(),ws=(()=>{const i=new Sn,e=new Et({color:9274488,roughness:.85,metalness:.05}),t=new Et({color:2236962,emissive:16777215,emissiveIntensity:1.6,roughness:.4}),n=new Wt({map:w2,color:16777215,transparent:!0,opacity:.32,depthWrite:!1,blending:on,fog:!1}),s=M0.map(()=>{const c=new Sn,h=new we(new Je(.95,1.05,.22,40),e);h.position.y=.11,h.receiveShadow=!0,h.castShadow=!0;const u=new we(new Je(.86,.95,.08,40),e);u.position.y=.26,u.receiveShadow=!0;const d=new we(new Ii(.97,.035,8,64).rotateX(Math.PI/2),t);d.position.y=.2;const f=new we(new vn(3.4,3.4).rotateX(-Math.PI/2),n);return f.position.y=.31,f.renderOrder=2,c.add(h,u,d,f),i.add(c),c}),r=new Jp(16773596,0,40,.62,.7,1.2);r.position.set(1.5,11,16),r.target.position.set(0,1,6.2),i.add(r,r.target);const a=new lu(16777215,0,14,1.6);a.position.set(0,3.2,3.2),i.add(a),Bt.add(i);const o=Ps.preset,l=!o.night;return{grp:i,peds:s,spot:r,rim:a,rimM:t,glowM:n,on(c){i.visible=c,r.intensity=c?l?40:34:0,a.intensity=c?l?12:9:0,l&&(Ps.sun.intensity=c?Math.min(o.sunI,1.6):o.sunI,Ps.hemi.intensity=c?Math.min(o.hemiI,.62):o.hemiI,Bt.environmentIntensity=c?o.env*.6:o.env,dn.toneMappingExposure=c&&o.snow?.58:o.exp),Cn&&(Cn.uniforms.uVig.value=c&&l?.62:.32,Cn.uniforms.uCon.value=c&&l?1.12:1.06)}}})();ws.on(!1);function T2(i){const e=i.atk||"";return e.startsWith("Ranged_Bow")?["Ranged_Bow_Draw",e]:e.startsWith("Ranged_Magic")?["Ranged_Magic_Spellcasting",e,"Ranged_Magic_Raise"]:e.startsWith("Ranged_2H")?["Ranged_2H_Reload",e,"Ranged_2H_Shooting"]:e==="Throw"?[e,"Use_Item"]:e.startsWith("Melee_Dualwield")?[e,"Melee_Dualwield_Attack_Stab","Melee_Dualwield_Attack_Chop"]:e.startsWith("Melee_2H")?[e,"Melee_2H_Attack_Spin","Melee_2H_Attack_Stab"]:e.startsWith("Melee_Unarmed")?[e,"Melee_Unarmed_Attack_Kick","Hit_A"]:[e,"Melee_1H_Attack_Slice_Horizontal","Melee_Block_Attack","Melee_1H_Attack_Jump_Chop"]}function Mu(){for(const n of wi)Bt.remove(n.root);if(wi=[],ln!=="home"){ws.on(!1);return}const i=Re().fid,e=mt[i],t=innerWidth>innerHeight*1.1?1.5:1;ws.on(!0),ws.rimM.emissive.set(e.color),ws.glowM.color.set(e.color),ws.rim.color.set(e.color),M0.forEach((n,s)=>{const r=n.role,a=r==="parali"?cn[ps()]:e.units[r],{root:o,mixer:l,mats:c}=fu(a.model,a),h=r==="parali"||r==="sok",u=n.x*t,d=n.z;ws.peds[s].position.set(u,0,d),ws.peds[s].scale.setScalar(h?1.12:.92),Jo(c,e.color,.16),o.scale.multiplyScalar(1.22),o.position.set(u,.3,d),o.rotation.y=-u*.11;const f=l.clipAction($a(a.idle||"Idle_A"));f.play(),f.time=Math.random()*2;const g={root:o,mixer:l,role:r,i:s,U:a,idle:f,ry:-u*.11,ph:Math.random()*6,cur:null,t:1.6+s*.35+Math.random()*2,moves:T2(a),mv:0,fxAt:-1,x:u,z:d,big:h,F:e};o.visible=!1,setTimeout(()=>{wi.includes(g)&&(o.visible=!0,gl(g,"Spawn_Ground",.05),W0(u,d,e.color,h?1:.85,4.5),Gt.dust(new A(u,.3,d),10,.9,2.4),Gt.ring(new A(u,.32,d),e.color,1.6,.45))},120+s*140),Bt.add(o),wi.push(g)})}function gl(i,e,t=.2){const n=A2(e);if(!n)return;i.cur&&i.cur.fadeOut(t);const s=i.mixer.clipAction(n);s.reset(),s.setLoop(Xh),s.clampWhenFinished=!0,s.setEffectiveWeight(1),s.fadeIn(t),s.play(),i.idle.fadeOut(t),i.cur=s,i.end=n.duration-.25,i.ct=0,i.fxAt=/Attack|Shoot|Release|Throw|Spellcasting|Kick|Punch|Spin/.test(e)?n.duration*(/Spellcasting/.test(e)?.3:.42):-1,i.fxDone=!1,i.name=e}const A2=i=>{const e=$a(i);return e&&e.name===i?e:null};function E2(i){const e=new A(i.x-Math.sin(i.root.rotation.y)*-.7,i.big?1.7:1.35,i.z+Math.cos(i.root.rotation.y)*.7),t=i.F.color;/Magic/.test(i.name)?(Gt.magic(e,t,18,2.2,.35),Gt.flash(e,t,1.4,.15)):/Shoot|Release/.test(i.name)?(Gt.flash(e,16773312,1.2,.07),Gt.sparks(e,16769184,8,4,1.5,.12)):/Throw|Use_Item/.test(i.name)?Gt.sparks(e,16765562,6,3,2):(Gt.sparks(e,16773312,10,4.5,2.5),Gt.flash(e,t,1,.08),/Spin|Jump/.test(i.name)&&Gt.ring(new A(i.x,.33,i.z),t,1.8,.4))}let Ff=9;function C2(i){wi.length&&(Ff-=i)<=0&&(Ff=11+Math.random()*5,wi.forEach((e,t)=>{e.root.visible&&!e.cur&&setTimeout(()=>{wi.includes(e)&&!e.cur&&(gl(e,e.moves[0]),e.t=3+Math.random()*2,Gt.ring(new A(e.x,.33,e.z),e.F.color,1.5,.5))},t*110)}));for(const e of wi)if(e.mixer.update(i),!!e.root.visible){if(e.ph+=i,e.root.rotation.y=e.ry+Math.sin(e.ph*.45)*.22,e.cur){e.ct+=i,e.fxAt>=0&&!e.fxDone&&e.ct>=e.fxAt&&(e.fxDone=!0,E2(e)),e.ct>=e.end&&(e.cur.fadeOut(.35),e.idle.reset().fadeIn(.35).play(),e.cur=null);continue}e.t-=i,e.t<=0&&(e.t=2.2+Math.random()*2.6,gl(e,Math.random()<.18?"Idle_B":e.moves[e.mv++%e.moves.length]))}}function R2(i,e){let t=null,n=1e9;for(const s of wi){const[r,a]=Zr(s.root.position,s.big?1.6:1.3),o=Math.hypot(r-i,a-e);o<n&&(n=o,t=s)}!t||n>innerWidth*.22||(gl(t,t.moves[t.mv++%t.moves.length],.12),t.t=4+Math.random()*3,Xn(t.root.position,Ve(t.U.name),"merc",t.big?3.4:2.9),se.play("card"))}function b0(){for(const e of $s)Bt.remove(e.group);$s=[],Mu();const i=Pn[(Pn.indexOf(Re().fid)+2)%Pn.length];$s.push(h0(i,mt[i].color,-21,-1,16730698));for(const e of $s)Bt.add(e.group)}function S0(){ln="home",se.music("menu"),Oe("hud",!1),Oe("res",!1),Oe("pause",!1),Oe("vs",!1),Oe("home"),b0(),nn()}function nn(){var a;const i=Re(),e=re.league(),t=ds[e],n=ds[e+1];document.body.classList.toggle("tutd",!!i.tut),I("pName").textContent=i.name,I("pAv").src=Ks(i.fid,"piyade"),I("pTro").innerHTML=cs+`<b>${Ye(i.trophies)}</b>`,I("pGold").innerHTML=tn.coin()+`<b>${Ye(i.gold)}</b>`,I("pElix").innerHTML=`⚗️<b>${i.elix||0}</b>`;const s=n?(i.trophies-t.min)/(n.min-t.min):1;I("lgCard").innerHTML=`<div class="lgb" style="--c:${t.c}">${cs}<div><small>${T("LİG","LEAGUE")}</small><b>${st==="tr"?t.tr:t.en}</b></div></div>
    <div class="lgp"><div class="pb"><i style="width:${Math.round(s*100)}%;background:${t.c}"></i></div><span>${n?`${Ye(i.trophies)} / ${Ye(n.min)} → ${st==="tr"?n.tr:n.en}`:T("En üst lig!","Top league!")}</span></div>
    <div class="lgs"><span>${T("Seri","Streak")} <b>${i.streak>0?"🔥"+i.streak:i.streak<0?i.streak:"–"}</b></span><span>${T("Rekor","Best")} <b>${Ye(i.best)}</b></span><span>${T("G/M","W/L")} <b>${i.wins}/${i.losses}</b></span></div>
    ${(()=>{const o=re.roadNext(),l=Math.max(0,Math.min(1,(i.best-(o.at-100))/100));return`<div class="road"><span>${T("Kupa yolu","Trophy road")}</span><div class="pb"><i style="width:${Math.round(l*100)}%"></i></div><b>${cs}${Ye(o.at)}</b><em>${D2(o.R)}</em></div>`})()}`,I("facs").innerHTML=Pn.map(o=>{const l=mt[o];return`<button class="fc${o===i.fid?" on":""}" data-f="${o}" style="--c:${l.css}"><img src="${Ks(o,"piyade")}" alt=""><span><i>${Ve(l.era)}</i><b>${Ve(l.name)}</b><em>${Ve(l.trait)}</em></span>${o===i.fid?"<s>✓</s>":l.isNew?`<u class="nw">${T("YENİ","NEW")}</u>`:""}</button>`}).join(""),I("facHint").textContent=T(`Savaşa ${Ve(mt[i.fid].name)} ile girersin · ${Ve(mt[i.fid].trait)}`,`You fight as ${Ve(mt[i.fid].name)} · ${Ve(mt[i.fid].trait)}`);for(const o of I("facs").children)o.onclick=()=>{se.play("click"),i.fid!==o.dataset.f&&(i.fid=o.dataset.f,re.save(),b0(),nn(),se.play("card"))};const r=i.levels[i.fid];I("deck").innerHTML=Di.map(o=>{o==="spell"||ut[o].cost;const l=r[o],c=re.canUp(o),h=l>=fl,u=o==="spell"?null:jr(i.fid,o,l,o==="parali"?ps():null),d=ti[Qs()],f=o==="spell"?d.kind==="heal"?`${T("İyileştirme","Healing")} · ${d.heal*d.hits}`:d.kind==="freeze"?`${T("Dondurur","Freezes")} · ${d.freeze} sn`:`${T("Alan büyüsü","Area spell")} · ${Math.round(d.dmg*d.hits)} ${T("hasar","dmg")}`:`${u.count}× · ${Ye(u.hp)} ${T("can","HP")} · ${Math.round(u.dmg)} ${T("hasar","dmg")}`;return`<div class="dk">${Zs(o,i.fid,l)}<div class="dki"><small>${o==="spell"?"":st==="tr"?ut[o].tr:ut[o].en}${o!=="spell"&&ut[o].beats?` › ${st==="tr"?ut[ut[o].beats].tr:ut[ut[o].beats].en}`:""}</small><span>${f}</span></div>
      <button class="up${c?" ok":""}" data-k="${o}" ${h?"disabled":""}>${h?"MAX":`↑ ${tn.coin()}${Ye(pl(l))}`}</button></div>`}).join("");for(const o of I("deck").querySelectorAll(".cd"))o.onclick=()=>{se.play("card"),w0(o.dataset.k)};for(const o of I("deck").querySelectorAll(".up"))o.onclick=()=>{re.upgrade(o.dataset.k)?(se.play("upgrade"),kt(T(`${Ih(o.dataset.k)} geliştirildi!`,`${Ih(o.dataset.k)} upgraded!`)),nn()):(se.play("error"),kt(T("Yeterli altın yok — sandık aç, görev bitir!","Not enough gold — open chests, finish quests!"),!0))};I("playSub").textContent=`${Ve(mt[i.fid].name)} · ${st==="tr"?t.tr:t.en} · 3 ${T("dakika","min")}`,(a=I("playBtn").querySelector(".fwb"))==null||a.remove(),i.tut&&re.firstWinReady()&&I("playBtn").insertAdjacentHTML("beforeend",`<em class="fwb">⭐ ${T("Günün ilk zaferi","First win of the day")}: +${60+e*15} ${tn.coin()} + ${T("sandık","chest")}</em>`),I2(),bu(),N2(),C0(),E0(),P2(),H2(),D0(),U0()}function P2(){const i=I("evCard");if(!Re().tut){i.style.display="none";return}i.style.display="";const{E:e,ev:t,ends:n}=re.event(),s=Math.max(0,n-Date.now()),r=Math.floor(s/864e5),a=Math.floor(s%864e5/36e5),o=Na.map((l,c)=>`<div class="evs${t.got>c?" got":t.w>=l.w?" ok":""}"><b>${l.w}</b><span>${l.card?"🃏":l.chest?fs(Vt[l.chest].c):tn.coin()}</span></div>`).join("<i></i>");i.style.setProperty("--c",e.c),i.innerHTML=`<div class="evh"><span class="evi">${e.ic}</span><div><small>${T("HAFTALIK ETKİNLİK","WEEKLY EVENT")} · ${r?r+T("g ","d "):""}${a}${T("s kaldı","h left")}</small><b>${st==="tr"?e.tr:e.en}</b><p>${st==="tr"?e.dtr:e.den}</p></div></div>
    <div class="evst">${o}</div><div class="evf"><span>${T("Galibiyet","Wins")}: <b>${t.w}</b> · ${T("Kupa riski yok","No trophy risk")}</span><button class="btn gold sm" id="evGo">${T("KATIL","PLAY")}</button></div>`,I("evGo").onclick=()=>aa("event")}function w0(i){const e=Re(),t=e.fid,n=mt[t],s=e.levels[t][i],r=s>=fl,a=(d,f,g)=>`<div class="ir"><span>${d}</span><b>${f}</b>${g!=null&&!r?`<em>→ ${g}</em>`:""}</div>`;let o="",l=[],c=[];if(i==="spell"){const d=ti[Qs()];o=`<p class="idesc">${d.desc?Ve(d.desc):{boulder:T("Gökten dev bir kaya düşer.","A giant boulder falls from the sky."),arrows:T("Üç dalga ok yağar.","Three volleys of arrows rain down."),laser:T("Yörüngeden tek, çok güçlü bir ışın iner.","A single, devastating beam from orbit."),acid:T("Asit bulutu dört kez yakar ve düşmanı yavaşlatır.","An acid cloud burns four times and slows enemies.")}[d.kind]}</p>`+(d.kind==="heal"?a(T("Toplam iyileştirme","Total healing"),d.heal*d.hits):d.kind==="freeze"?a(T("Donma","Freeze"),d.freeze+" sn")+a(T("Hasar","Damage"),d.dmg):a(T("Toplam hasar","Total damage"),Math.round(d.dmg*d.hits)+(d.jumps?` (${d.jumps} ${T("hedef","targets")})`:"")))+a(T("Alan","Radius"),d.radius+" m")+(d.ally?"":a(T("Kaleye","Vs fort"),"%"+Math.round(Mh*100)))+a(T("Enerji","Energy"),Cl),l=[T("Kümelenmiş düşmanlar","Clustered enemies"),T("Nişancı ve piyade grupları","Ranged and infantry groups")],c=[T("Tek başına dev birlikler","Lone giant units")]}else{const d=i==="parali"?ps():null,f=jr(t,i,s,d),g=r?null:jr(t,i,s+1,d),v=d?cn[d]:n.units[i],m=ut[i];o=`<p class="idesc">${st==="tr"?m.tr:m.en}${v.from?` · ${T("Paralı","Mercenary")}: ${Ve(v.from)}`:""}${v.ab?`<br><b class="ab">★ ${Ve(v.ab)}</b>`:""}${i==="sok"?` · ${T("Koşarak gelirse hücum ×1,5","Charges for ×1.5 when running in")}`:""}</p>`+a(T("Asker","Soldiers"),f.count)+a(T("Can","HP"),Ye(f.hp),g&&Ye(g.hp))+a(T("Hasar","Damage"),Math.round(f.dmg),g&&Math.round(g.dmg))+a(T("Saldırı hızı","Attack speed"),f.cd.toFixed(1)+" sn")+a(T("Menzil","Range"),f.range>2?f.range.toFixed(1)+" m":T("Yakın dövüş","Melee"))+a(T("Hız","Speed"),f.speed.toFixed(1))+a(T("Zırh","Armor"),f.armor)+a(T("Enerji","Energy"),f.cost),m.beats&&l.push(`${st==="tr"?ut[m.beats].tr:ut[m.beats].en} (×1,5)`);const p=Object.keys(ut).find(x=>ut[x].beats===i);p&&c.push(st==="tr"?ut[p].tr:ut[p].en),i==="parali"&&(l.push(T("Kale ve kalabalık saldırı","Forts and big pushes")),c.push(T("Nişancı yağmuru, büyüler","Massed ranged, spells")))}const h=mt[n.beats],u=Pn.find(d=>mt[d].beats===t);l.push(`${Ve(h.name)} (+%25)`),c.push(`${Ve(mt[u].name)} (+%25)`),I("askBody").innerHTML=`<div class="ci">${Zs(i,t,s,"big")}<div><h2>${Ih(i)}</h2><small style="color:${n.css}">${Ve(n.name)} · ${Ve(n.era)}</small></div></div>
    <div class="ist">${o}</div>
    <div class="isw"><div class="good"><b>${T("Güçlü","Strong vs")}</b>${l.map(d=>`<span>✔ ${d}</span>`).join("")}</div><div class="bad"><b>${T("Zayıf","Weak vs")}</b>${c.map(d=>`<span>✖ ${d}</span>`).join("")}</div></div>
    <div class="btns">${i==="parali"||i==="spell"?`<button class="btn" id="ciSwap">⇄ ${T("Değiştir","Swap")}</button>`:""}${r?"":`<button class="btn${re.canUp(i)?" gold":""}" id="ciUp">↑ ${T("Geliştir","Upgrade")} ${tn.coin()}${Ye(pl(s))}</button>`}<button class="btn" id="askClose">${T("Kapat","Close")}</button></div>`,Oe("ask"),I("askClose").onclick=()=>Oe("ask",!1),I("ciSwap")&&(I("ciSwap").onclick=()=>{se.play("click"),L2(i==="spell"?"spell":"merc")}),I("ciUp")&&(I("ciUp").onclick=()=>{re.upgrade(i)?(se.play("upgrade"),nn(),w0(i)):(se.play("error"),kt(T("Yeterli altın yok","Not enough gold"),!0))})}function Zs(i,e,t,n="",s=ps(),r=Qs()){const a=i==="spell"?ln==="battle"&&ne?ne.spellCost:Cl:ut[i].cost,o=mt[e],l=i==="parali"?cn[s]:null,c=ti[r];(l&&l.rar>1||i==="spell"&&c.rar>1)&&(n+=" epic");const h=i==="spell"?`<div class="art sp">${y0[c.kind]}</div>`:`<div class="art" style="background-image:url(${l?ja(s):Ks(e,i)})"></div>`;return`<div class="cd ${n}" data-k="${i}" style="--c:${o.css}">${h}<i class="dim"></i><span class="cost">${a}</span><span class="lv">${T("Sv","Lv")}${t}</span>
    ${i!=="spell"&&ut[i].beats?`<span class="bt">› ${st==="tr"?ut[ut[i].beats].tr:ut[ut[i].beats].en}</span>`:i==="parali"?`<span class="bt dev">${T("Dev","Giant")}</span>`:`<span class="bt sp">${T("Her yere","Anywhere")}</span>`}
    <span class="ri">${i==="spell"?tn.bolt():tn[x2[i]]()}</span><span class="nm">${Ve(i==="spell"?c.name:l?l.name:o.units[i].name)}</span></div>`}function as(i){const e=Re();return i==="merc"?Cr.map(t=>({type:i,id:t,D:cn[t],own:re.ownsMerc(t),on:ps()===t,n:e.mercs[t]||0})):br.map(t=>({type:i,id:t,D:ti[t],own:re.ownsSpell(t),on:Qs()===t,n:e.spells[t]||0}))}function Lh(i){const e=i.type==="merc"?`<i class="ma" style="background-image:url(${ja(i.id)})"></i>`:`<i class="ma sp">${y0[i.D.kind]}</i>`,t=i.D.home?mt[i.D.home].css:"#f0b23a";return`<button class="mc${i.own?"":" lock"}${i.on?" on":""}${i.D.rar>1?" epic":""}" data-t="${i.type}" data-id="${i.id}" style="--c:${t}">${e}${i.own?"":'<b class="lk">?</b>'}${i.on?`<em>${T("Destede","In deck")}</em>`:""}<span>${Ve(i.D.name)}</span></button>`}function I2(){const i=[...as("merc"),...as("spell")],e=i.filter(n=>n.own).length,t=i.length;I("coll").innerHTML=`<h4>${T("Koleksiyon","Collection")} <small>${e}/${t}</small></h4>
    <p class="cdesc">${T("Sandıklardan yeni paralılar ve büyüler çıkar. Birine dokun, destene koy.","Chests drop new mercenaries and spells. Tap one to put it in your deck.")}</p>
    <div class="crow"><small>${T("Paralılar","Mercenaries")}</small><div class="mcs">${as("merc").map(Lh).join("")}</div></div>
    <div class="crow"><small>${T("Büyüler","Spells")}</small><div class="mcs">${as("spell").map(Lh).join("")}</div></div>`;for(const n of I("coll").querySelectorAll(".mc"))n.onclick=()=>T0(n.dataset.t,n.dataset.id)}function L2(i){I("askBody").innerHTML=`<h2>${i==="merc"?T("Paralı seç","Pick a mercenary"):T("Büyü seç","Pick a spell")}</h2><div class="mcs big">${as(i).map(Lh).join("")}</div><button class="btn" id="askClose">${T("Kapat","Close")}</button>`,Oe("ask"),I("askClose").onclick=()=>Oe("ask",!1);for(const e of I("askBody").querySelectorAll(".mc"))e.onclick=()=>T0(e.dataset.t,e.dataset.id)}function T0(i,e){const t=i==="merc"?cn[e]:ti[e],n=i==="merc"?re.ownsMerc(e):re.ownsSpell(e),s=i==="merc"?ps()===e:Qs()===e,r=t.home?mt[t.home]:null,a=Re().fid;let o;if(i==="merc"){const h=jr(a,"parali",Re().levels[a].parali,e);o=`<p class="idesc"><b class="ab">★ ${Ve(t.ab)}</b></p><div class="ist">${[[T("Can","HP"),Ye(h.hp)],[T("Hasar","Damage"),Math.round(h.dmg)],[T("Saldırı hızı","Attack speed"),h.cd.toFixed(1)+" sn"],[T("Menzil","Range"),h.range>2?h.range.toFixed(1)+" m":T("Yakın dövüş","Melee")],[T("Hız","Speed"),h.speed.toFixed(1)]].map(([u,d])=>`<div class="ir"><span>${u}</span><b>${d}</b></div>`).join("")}</div>`}else o=`<p class="idesc">${t.desc?Ve(t.desc):Ve(r.name)+" "+T("büyüsü","spell")}</p>`;const l=i==="merc"?Zs("parali",a,Re().levels[a].parali,"big",e):Zs("spell",a,Re().levels[a].spell,"big",void 0,e),c=r?`${Ve(r.name)} · ${T("kendi kartı","native card")}`:T("Yalnızca sandıktan","Chest only");I("askBody").innerHTML=`<div class="ci">${l}<div><h2>${Ve(t.name)}</h2><small style="color:${r?r.css:"#f0b23a"}">${t.rar>1?`<b class="rar">${Ve(t0[2])}</b> · `:""}${t.from?Ve(t.from)+" · ":""}${c}</small></div></div>${o}
    <div class="btns">${n?s?`<button class="btn" disabled>✓ ${T("Destende","In your deck")}</button>`:`<button class="btn gold" id="ciUse">${T("Desteme koy","Put in deck")}</button>`:`<p class="muted">🔒 ${T("Henüz sende yok. Sandık açarak bulabilirsin.","Not yours yet. Find it in chests.")}</p>`}<button class="btn" id="askClose">${T("Kapat","Close")}</button></div>`,Oe("ask"),I("askClose").onclick=()=>Oe("ask",!1),I("ciUse")&&(I("ciUse").onclick=()=>{(i==="merc"?re.setMerc(e):re.setSpell(e))&&(se.play("upgrade"),kt(T(`${Ve(t.name)} destende!`,`${Ve(t.name)} is in your deck!`)),Oe("ask",!1),i==="merc"&&Mu(),nn())})}function bu(){const i=Re(),e=Date.now();let t="";for(let s=0;s<4;s++){const r=re.chestState(s,e);if(!r){t+=`<button class="cs empty"><span>${T("Boş","Empty")}</span></button>`;continue}const a=r.state==="ready"?`<b class="go">${T("AÇ!","OPEN!")}</b>`:r.state==="opening"?`<b>${Ca(r.left/1e3)}</b><em>📺 ${T("Hemen aç","Open now")}</em>`:r.state==="locked"?`<b>${Ca(r.C.time)}</b>`:`<b>${T("Açmaya başla","Unlock")}</b><em>${Ca(r.C.time)}</em>`;t+=`<button class="cs ${r.state}" data-i="${s}" style="--c:${r.C.c}">${fs(r.C.c,r.state==="ready")}<small>${st==="tr"?r.C.tr:r.C.en}</small>${a}</button>`}const n=re.freeChestReady();t+=`<button class="cs free${n?" ready":""}" id="freeChest">${fs("#7ad07a",n)}<small>${T("Ücretsiz","Free")}</small><b>${n?T("AL","CLAIM"):Ca((4*3600*1e3-(e-i.freeChest))/1e3)}</b></button>`,I("chests").innerHTML=t;for(const s of I("chests").querySelectorAll(".cs[data-i]"))s.onclick=()=>k2(+s.dataset.i);I("freeChest").onclick=()=>{if(!re.freeChestReady())return kt(T("Ücretsiz sandık birkaç saat içinde yenilenir","The free chest refills every few hours"));A0(T("Ücretsiz sandık","Free chest"),T("Normal al ya da reklam izleyip 2 katını kazan.","Claim it, or watch an ad for double."),"free",()=>{const s=re.claimFree(2);vl(s,"#7ad07a")},()=>{const s=re.claimFree(1);vl(s,"#7ad07a")})}}function k2(i){const e=re.chestState(i);if(e){if(e.state==="ready"){vl(re.openChest(i),e.C.c);return}if(e.state==="idle"){re.startChest(i),se.play("click"),kt(T("Sandık açılıyor…","Unlocking…")),bu();return}if(e.state==="opening"){A0(st==="tr"?e.C.tr:e.C.en,T("Kısa bir reklam izle, sandığı hemen aç.","Watch a short ad to open it now."),"chest",()=>vl(re.openChest(i,!0),e.C.c));return}kt(T("Önce açılan sandığın bitmesini bekle","Wait for the current chest to finish"))}}function A0(i,e,t,n,s){const r=Nn.left(t);I("askBody").innerHTML=`<h2>${i}</h2><p>${e}</p><div class="btns">${r>0?`<button class="btn gold" id="askAd">📺 ${T("Reklam izle","Watch ad")} <small>${r} ${T("hak","left")}</small></button>`:`<p class="muted">${T("Bugünlük reklam hakkın doldu.","No more ads today.")}</p>`}
    ${s?`<button class="btn" id="askFree">${T("Normal al","Claim")}</button>`:""}<button class="lnk" id="askClose">${T("Kapat","Close")}</button></div>`,Oe("ask"),I("askAd")&&(I("askAd").onclick=async()=>{Oe("ask",!1),await Nn.reward(t,kt)&&n()}),I("askFree")&&(I("askFree").onclick=()=>{Oe("ask",!1),s()}),I("askClose").onclick=()=>Oe("ask",!1)}function D2(i){return i.card?`🃏 ${T("Kart","Card")}`:i.chest?`${st==="tr"?Vt[i.chest].tr:Vt[i.chest].en}`:`+${Ye(i.g)} ${tn.coin()}`}function U2(){if(ln!=="home")return;const i=re.loginState();if(!i.ready||!Re().tut)return!1;const e=v0.map((t,n)=>`<div class="ld${n<i.day?" got":n===i.day?" now":""}"><small>${T("Gün","Day")} ${n+1}</small><span>${t.card?"🃏":t.chest?fs(Vt[t.chest].c):tn.coin()}</span><b>${t.card?T("Kart","Card"):t.chest?st==="tr"?Vt[t.chest].tr.split(" ")[0]:Vt[t.chest].en.split(" ")[0]:"+"+t.g}</b>${n<i.day?"<i>✓</i>":""}</div>`).join("");return I("askBody").innerHTML=`<div class="login"><h2>${T("Günlük ödül","Daily reward")}</h2><p>${T("Her gün gel, ödüller büyüsün. 7. gün yeni kart!","Come back daily for bigger rewards. Day 7: a new card!")}</p><div class="lgrid">${e}</div><button class="btn gold" id="lgGet">${T("Ödülü al","Claim")}</button></div>`,Oe("ask"),se.play("card"),I("lgGet").onclick=()=>{const t=re.claimLogin();if(!t){Oe("ask",!1);return}se.play("chest"),setTimeout(()=>se.play("coin"),300),Zn([15,30,15]),I("askBody").innerHTML=`<div class="pop">${t.card?'<div class="bigi">🃏</div>':fs(t.chest?Vt[t.chest].c:"#ffcf4a",!0)}<h2>+${Ye(t.g)} ${tn.coin()}</h2><p>${t.chest?T(`${Vt[t.chest].tr} yuvana eklendi.`,`${Vt[t.chest].en} added to your slots.`):t.card?T("Ve yeni bir kart!","And a new card!"):T("Yarın yine gel!","Come back tomorrow!")}</p><button class="btn gold" id="askClose">${t.card?T("Kartı aç","Reveal card"):T("Harika!","Great!")}</button></div>`,I("askClose").onclick=()=>{t.card?Su(t.card):(Oe("ask",!1),nn())},nn()},!0}function vl(i,e){if(!i)return;const t=typeof i=="number"?i:i.g,n=i.card;i.elix&&setTimeout(()=>kt(T(`+${i.elix} ⚗️ Enerji İksiri`,`+${i.elix} ⚗️ Energy Elixir`)),700),se.play("chest"),setTimeout(()=>se.play("coin"),350),I("askBody").innerHTML=`<div class="pop">${fs(e,!0)}<h2>+${Ye(t)} ${tn.coin()}</h2><p>${n?T("Sandıkta bir kart daha var…","There is a card inside…"):T("Altınla kartlarını geliştir!","Upgrade your cards with gold!")}</p><button class="btn gold" id="askClose">${n?T("Kartı aç","Reveal card"):T("Harika!","Great!")}</button></div>`,Oe("ask"),I("askClose").onclick=()=>{n?Su(n):(Oe("ask",!1),nn())},nn()}function Su(i){const e=i.type==="merc"?cn[i.id]:ti[i.id],t=Re().fid,n=i.type==="merc"?Zs("parali",t,Re().levels[t].parali,"big",i.id):Zs("spell",t,Re().levels[t].spell,"big",void 0,i.id);se.play(i.isNew?"newCard":"card"),i.isNew&&Zn([20,40,60]),I("askBody").innerHTML=`<div class="reveal${e.rar>1?" epic":""}"><div class="rays"></div><div class="flip">${n}</div>
    <h2>${i.isNew?T("YENİ KART!","NEW CARD!"):T("Kopya kart","Duplicate")}</h2><p><b>${Ve(e.name)}</b>${e.rar>1?` · <b class="rar">${Ve(t0[2])}</b>`:""}<br>${i.type==="merc"?Ve(e.ab):e.desc?Ve(e.desc):""}</p>
    ${i.isNew?"":`<p class="muted">+${i.bonus} ${T("altın","gold")}</p>`}
    <div class="btns">${i.isNew?`<button class="btn gold" id="rvUse">${T("Desteme koy","Put in deck")}</button>`:""}<button class="btn" id="askClose">${T("Tamam","OK")}</button></div></div>`,Oe("ask"),I("askClose").onclick=()=>{Oe("ask",!1),nn()},I("rvUse")&&(I("rvUse").onclick=()=>{i.type==="merc"?(re.setMerc(i.id),Mu()):re.setSpell(i.id),se.play("upgrade"),Oe("ask",!1),nn(),kt(T(`${Ve(e.name)} destende!`,`${Ve(e.name)} is in your deck!`))})}function N2(){const i=Re().quests.list;I("quests").innerHTML=`<h4>${T("Günlük görevler","Daily quests")}</h4>`+i.map((e,t)=>{const n=re.questInfo(e);return`<div class="q${e.claimed?" cl":""}"><div><span>${st==="tr"?n.tr:n.en}</span><div class="pb"><i style="width:${e.have/e.n*100}%"></i></div></div>
    ${e.claimed?'<b class="ok">✓</b>':e.done?`<button class="btn gold sm" data-i="${t}">+${n.gold}</button>`:`<b>${e.have}/${e.n}</b>`}</div>`}).join("");for(const e of I("quests").querySelectorAll("button"))e.onclick=()=>{const t=re.claimQuest(+e.dataset.i);t&&(se.play("coin"),kt(`+${t} ${T("altın","gold")}`),nn())}}function F2(i){const e=Math.floor(i/36e5),t=Math.floor(e/24);return t>=1?T(`${t}g ${e%24}s`,`${t}d ${e%24}h`):T(`${e}s ${Math.floor(i/6e4)%60}dk`,`${e}h ${Math.floor(i/6e4)%60}m`)}function Of(i){return`${i.chest?`<span class="szc" style="--c:${Vt[i.chest].c}">${fs(Vt[i.chest].c)}</span>`:""}<b>+${Ye(i.g)}</b>${tn.coin()}`}function E0(i=!1){const e=I("szCard");if(!e)return;if(!Re().tut){e.classList.add("off");return}e.classList.remove("off");const t=re.season(),n=re.seasonBoard(),s=n.find(l=>l.me),r=g0(s.rank),a=i?n:n.filter(l=>l.rank<=3||Math.abs(l.rank-s.rank)<=1),o=a.map((l,c)=>`${c&&l.rank-a[c-1].rank>1?'<div class="gap">⋯</div>':""}<div class="br${l.me?" me":""}"><b>${l.rank<=3?["🥇","🥈","🥉"][l.rank-1]:l.rank}</b><i style="background:${mt[l.fid].css}"></i><span>${l.name}</span><em>${Ye(l.sp)} SP</em></div>`).join("");if(i){I("askBody").innerHTML=`<h2>🏅 ${T("Haftalık Sezon","Weekly Season")}</h2><p class="szh">${T(`Galibiyet +${ai.win} SP, kale yıkarsan +${ai.fort} daha, beraberlik +${ai.draw}, yenilgi +${ai.loss}. Pazar gece biter; sırana göre ödül alırsın.`,`Win +${ai.win} SP, +${ai.fort} more for a fort kill, draw +${ai.draw}, loss +${ai.loss}. Ends Sunday night; rewards by rank.`)}</p>
      <div class="szp">${m0.map(l=>`<div class="${l===r?"on":""}"><small>${st==="tr"?l.tr:l.en}</small>${Of(l)}</div>`).join("")}</div>
      <div class="board full">${o}</div><button class="btn" id="askClose">${T("Kapat","Close")}</button>`,Oe("ask"),I("askClose").onclick=()=>Oe("ask",!1);return}e.innerHTML=`<h4>🏅 ${T("Haftalık Sezon","Weekly Season")} <span class="szt">⏳ ${F2(re.seasonLeft())}</span></h4>
    <div class="szme"><div class="szr">#${s.rank}</div><div class="szi"><b>${Ye(t.sp)} SP</b><small>${t.sp>0?`${T("Şu anki ödülün","Current reward")}: ${Of(r)}`:T("Bir maç oyna, ödül listesine gir!","Play a match to get on the reward list!")}</small></div><button class="lnk" id="szAll">${T("Tümü","All")} ›</button></div>
    <div class="board">${o}</div>`,I("szAll").onclick=()=>{se.play("click"),E0(!0)}}function O2(){if(ln!=="home"||!Re().tut||!I("ask").classList.contains("off")||(re.season(),!Re().seasonPrize))return;const i=re.claimSeason();i&&(se.play("chest"),setTimeout(()=>se.play("coin"),400),Zn([20,40,60]),I("askBody").innerHTML=`<div class="pop">${i.chest?fs(Vt[i.chest].c,!0):'<div class="szbig">🏅</div>'}<h2>${T("Sezon bitti!","Season over!")}</h2>
    <p>${T(`Geçen haftayı <b>${i.rank}.</b> sırada, <b>${Ye(i.sp)} SP</b> ile bitirdin.`,`You finished last week <b>#${i.rank}</b> with <b>${Ye(i.sp)} SP</b>.`)}</p>
    <div class="szwin">+${Ye(i.g)} ${tn.coin()}${i.chest?` + ${st==="tr"?Vt[i.chest].tr:Vt[i.chest].en}`:""}</div><p class="szh">${T("Yeni sezon başladı, haydi zirveye!","A new season has begun. Go for the top!")}</p>
    <button class="btn gold" id="askClose">${T("Topla","Collect")}</button></div>`,Oe("ask"),I("askClose").onclick=()=>{Oe("ask",!1),nn()})}function C0(i=!1){const e=re.board(),t=e.find(r=>r.me),n=i?e:e.filter(r=>r.rank<=3||Math.abs(r.rank-t.rank)<=1),s=n.map((r,a)=>`${a&&r.rank-n[a-1].rank>1?'<div class="gap">⋯</div>':""}<div class="br${r.me?" me":""}"><b>${r.rank}</b><i style="background:${mt[r.fid].css}"></i><span>${r.name}</span><em>${cs}${Ye(r.tr)}</em></div>`).join("");if(i){I("askBody").innerHTML=`<h2>${T("Sıralama","Leaderboard")}</h2><div class="board full">${s}</div><button class="btn" id="askClose">${T("Kapat","Close")}</button>`,Oe("ask"),I("askClose").onclick=()=>Oe("ask",!1);return}I("board").innerHTML=`<h4>${T("Sıralama","Leaderboard")} <button class="lnk" id="boardAll">${T("Tümü","All")} ›</button></h4><div class="board">${s}</div>`,I("boardAll").onclick=()=>C0(!0)}const B2=[50,120,250,500],wr=i=>i.cnt||{},z2=i=>{let e=0;for(const t of Pn){const n=i.levels[t];if(n)for(const s in n)e+=Math.max(0,n[s]-1)}return e},R0=()=>[...as("merc"),...as("spell")].filter(i=>i.own).length,P0=()=>as("merc").length+as("spell").length,Is=[{id:"win",ic:"⚔️",tr:"Zafer Yolu",en:"Path of Victory",d:["{n} maç kazan","Win {n} matches"],n:[5,25,100,300],v:i=>i.wins},{id:"kills",ic:"💀",tr:"Asker Avcısı",en:"Soldier Hunter",d:["{n} düşman askeri yen","Defeat {n} enemy troops"],n:[100,500,2e3,8e3],v:i=>wr(i).kills||0},{id:"fort",ic:"🏰",tr:"Kale Yıkıcı",en:"Fort Breaker",d:["{n} düşman kalesi yık","Destroy {n} enemy forts"],n:[1,10,40,120],v:i=>wr(i).fort||0},{id:"best",ic:"🏆",tr:"Kupa Avcısı",en:"Trophy Hunter",d:["{n} kupaya ulaş","Reach {n} trophies"],n:[300,800,1500,2500],v:i=>i.best||0},{id:"streak",ic:"🔥",tr:"Durdurulamaz",en:"Unstoppable",d:["Üst üste {n} maç kazan","Win {n} in a row"],n:[3,5,8,12],v:i=>Math.max(i.bestStreak||0,i.streak||0)},{id:"spell",ic:"✨",tr:"Büyü Ustası",en:"Spell Master",d:["{n} çağ büyüsü kullan","Cast {n} era spells"],n:[10,60,250,800],v:i=>wr(i).spell||0},{id:"deploy",ic:"🛡️",tr:"Ordu Komutanı",en:"Warlord",d:["{n} kart oyna","Play {n} cards"],n:[50,300,1500,5e3],v:i=>wr(i).deploy||0},{id:"chest",ic:"🎁",tr:"Hazine Avcısı",en:"Treasure Hunter",d:["{n} sandık aç","Open {n} chests"],n:[5,25,100,300],v:i=>wr(i).chest||0},{id:"ups",ic:"🔨",tr:"Usta Demirci",en:"Master Smith",d:["{n} kez kart geliştir","Upgrade cards {n} times"],n:[5,20,50,120],v:i=>z2(i)},{id:"coll",ic:"🎴",tr:"Koleksiyoncu",en:"Collector",d:["{n} kart topla","Collect {n} cards"],n:[3,6,10,0],v:()=>R0()},{id:"fw",ic:"🌍",tr:"Çağ Gezgini",en:"Era Wanderer",d:["{n} farklı orduyla kazan","Win with {n} different armies"],n:[2,3,4,5],v:i=>Object.keys(i.fw||{}).length}];function Jr(i){const e=Re(),t=(e.ach||(e.ach={}))[i.id]||0,n=i.n.map(o=>o||P0()),s=t>=n.length,r=s?n[n.length-1]:n[t],a=i.v(e);return{got:t,max:s,need:r,have:a,ready:!s&&a>=r,k:s?1:Math.min(1,a/r),gold:B2[Math.min(t,3)]+re.league()*10*(t+1)}}const kh=()=>Is.filter(i=>Jr(i).ready).length;function I0(i){const e=Jr(i),t=[0,1,2,3].map(n=>`<s class="${n<e.got?"on":""}">★</s>`).join("");return`<div class="ach${e.ready?" rdy":""}${e.max?" max":""}"><i>${i.ic}</i><div><b>${st==="tr"?i.tr:i.en} <em>${t}</em></b>
    <span>${e.max?T("Tamamlandı!","Completed!"):(st==="tr"?i.d[0]:i.d[1]).replace("{n}",Ye(e.need))}</span><div class="pb"><i style="width:${Math.round(e.k*100)}%"></i></div></div>
    ${e.ready?`<button class="btn gold sm" data-a="${i.id}">+${Ye(e.gold)}</button>`:e.max?'<b class="ok">✓</b>':`<small>${Ye(Math.min(e.have,e.need))}/${Ye(e.need)}</small>`}</div>`}function L0(i,e){const t=Is.find(s=>s.id===i),n=Jr(t);n.ready&&(Re().ach[i]=n.got+1,re.addGold(n.gold),Zn([20,30,40]),se.play("upgrade"),setTimeout(()=>se.play("coin"),300),I("askBody").innerHTML=`<div class="pop achpop"><div class="medal">${t.ic}</div><small>${T("BAŞARIM","ACHIEVEMENT")} · ${"★".repeat(n.got+1)}</small><h2>${st==="tr"?t.tr:t.en}</h2><p>+${Ye(n.gold)} ${tn.coin()}</p><button class="btn gold" id="askClose">${T("Harika!","Great!")}</button></div>`,Oe("ask"),I("askClose").onclick=()=>{e?k0():Oe("ask",!1),nn()})}function H2(){const i=Is.map(t=>[t,Jr(t)]).sort((t,n)=>n[1].ready-t[1].ready||t[1].max-n[1].max||n[1].k-t[1].k).slice(0,4),e=Is.reduce((t,n)=>t+Jr(n).got,0);I("achP").innerHTML=`<h4>${T("Başarımlar","Achievements")} <span class="lnk" id="achAll">★ ${e}/${Is.length*4} · ${T("Tümü","All")} ›</span></h4>${i.map(([t])=>I0(t)).join("")}`;for(const t of I("achP").querySelectorAll("[data-a]"))t.onclick=()=>L0(t.dataset.a,!1);I("achAll").onclick=()=>{se.play("click"),k0()}}function k0(){I("askBody").innerHTML=`<div class="achfull"><h2>${T("Başarımlar","Achievements")}</h2><div class="achl">${Is.map(I0).join("")}</div><button class="btn" id="askClose">${T("Kapat","Close")}</button></div>`,Oe("ask"),I("askClose").onclick=()=>{Oe("ask",!1),nn()};for(const i of I("askBody").querySelectorAll("[data-a]"))i.onclick=()=>L0(i.dataset.a,!0)}function G2(){const i=Re(),e=wr(i),t=re.league(),n=ds[t],s=i.wins+i.losses,r=s?Math.round(i.wins/s*100):0,a=i.fwn||{},o=Pn.slice().sort((d,f)=>(a[f]||0)-(a[d]||0))[0],l=Math.max(1,...Pn.map(d=>a[d]||0)),c=Is.reduce((d,f)=>d+Jr(f).got,0),h=(d,f,g)=>`<div class="pst"><i>${d}</i><b>${f}</b><small>${g}</small></div>`,u=(i.history||[]).map(d=>`<div class="ph ${d.w>0?"w":d.w<0?"l":"d"}">${d.f?`<img src="${Ks(d.f,"piyade")}" alt="">`:"<i></i>"}<b>${d.w>0?T("G","W"):d.w<0?T("M","L"):T("B","D")}</b><span>${d.foe||"?"}</span><em>${d.dt>0?"+":""}${d.dt}</em></div>`).join("");I("askBody").innerHTML=`<div class="prof">
    <div class="phd"><img src="${Ks(i.fid,"piyade")}" alt=""><div><div class="pnm"><input id="pfName" maxlength="16" value="${i.name.replace(/"/g,"&quot;")}" aria-label="${T("İsim","Name")}"><span>✏️</span></div>
      <div class="plg" style="--c:${n.c}">${cs}<b>${Ye(i.trophies)}</b> · ${st==="tr"?n.tr:n.en}</div></div></div>
    <div class="pgrid">
      ${h("⚔️",Ye(i.played),T("Maç","Matches"))}${h("🏆",Ye(i.wins),T("Galibiyet","Wins"))}${h("📈",s?r+"%":"–",T("Kazanma","Win rate"))}
      ${h("👑",Ye(i.best),T("En iyi kupa","Best trophies"))}${h("🔥",Math.max(i.bestStreak||0,i.streak||0),T("En uzun seri","Best streak"))}${h("💀",Ye(e.kills||0),T("Düşman askeri","Troops defeated"))}
      ${h("🏰",Ye(e.fort||0),T("Kale yıkımı","Forts destroyed"))}${h("🎴",`${R0()}/${P0()}`,T("Koleksiyon","Collection"))}${h("🏅",`${c}/${Is.length*4}`,T("Başarım","Achievements"))}
    </div>
    <h4>${T("Ordu bazında zaferler","Wins by army")}</h4>
    <div class="pfac">${Pn.map(d=>{const f=mt[d],g=a[d]||0;return`<div class="pfr${d===o&&g?" fav":""}" style="--c:${f.css}"><img src="${Ks(d,"piyade")}" alt=""><span>${Ve(f.name)}${d===o&&g?` <u>${T("FAVORİ","FAVOURITE")}</u>`:""}</span><div class="pb"><i style="width:${Math.round(g/l*100)}%;background:${f.css}"></i></div><b>${g}</b></div>`}).join("")}</div>
    <h4>${T("Son maçlar","Recent matches")}</h4>
    <div class="phl">${u||`<p class="muted">${T("Henüz kupa maçı yok. İlk savaşına çık!","No trophy matches yet. Go fight!")}</p>`}</div>
    <button class="btn gold" id="askClose">${T("Kapat","Close")}</button></div>`,Oe("ask"),I("askClose").onclick=()=>{Oe("ask",!1),nn()},I("pfName").onchange=d=>{const f=d.target.value.trim().slice(0,16);f?(Re().name=f,re.save(),I("pName").textContent=f,kt(T("İsim kaydedildi","Name saved"))):d.target.value=Re().name}}I("pWho").onclick=()=>{se.play("click"),G2()};function D0(){var r,a,o;const i=Re(),e=Date.now(),t=(l,c)=>{var h;return(h=document.querySelector(`#hnav [data-s="${l}"]`))==null?void 0:h.classList.toggle("dot",!!c)};let n=re.freeChestReady(),s=!1;for(let l=0;l<4;l++){const c=re.chestState(l,e);c&&(c.state==="ready"&&(n=!0),c.state==="opening"&&(s=!0))}if(!s)for(let l=0;l<4;l++)((r=re.chestState(l,e))==null?void 0:r.state)==="idle"&&(n=!0);t("chestP",n),t("deckP",Di.some(l=>re.canUp(l))),t("quests",((o=(a=i.quests)==null?void 0:a.list)==null?void 0:o.some(l=>l.done&&!l.claimed))||kh()>0),t("top",i.tut&&re.firstWinReady()),t("szCard",!!i.seasonPrize)}function U0(){const i=I("home"),e=i.scrollTop,t=innerHeight*.4;let n="top";if(e>60)for(const[s,r]of[["szCard","szCard"],["chestP","chestP"],["deckP","deckP"],["deckP","coll"],["quests","quests"],["quests","achP"]])I(r).getBoundingClientRect().top<t&&(n=s);e+i.clientHeight>=i.scrollHeight-4&&(n="quests");for(const s of I("hnav").children)s.classList.toggle("on",s.dataset.s===n)}for(const i of I("hnav").children)i.onclick=()=>{se.play("click");const e=i.dataset.s,t=I("home");if(e==="top")return t.scrollTo({top:0,behavior:"smooth"});const n=I(e),s=n.getBoundingClientRect().top+t.scrollTop-70;t.scrollTo({top:Math.max(0,s),behavior:"smooth"}),n.classList.remove("flash"),n.offsetWidth,n.classList.add("flash")};I("home").addEventListener("scroll",()=>requestAnimationFrame(U0),{passive:!0});setInterval(()=>{ln==="home"&&!I("home").classList.contains("off")&&(bu(),O2(),D0())},1e3);function N0(){const i=se.set;I("askBody").innerHTML=`<h2>${T("Ayarlar","Settings")}</h2>
    <label class="sl">${T("Efektler","Effects")}<input type="range" id="sSfx" min="0" max="1" step="0.05" value="${i.sfx}"></label>
    <label class="sl">${T("Müzik","Music")}<input type="range" id="sMus" min="0" max="1" step="0.05" value="${i.music}"></label>
    <div class="sl">${T("Komutan uyarıları","Commander alerts")}<div class="gfx"><button data-v="1" class="${en.on?"on":""}">${T("Açık","On")}</button><button data-v="0" class="${en.on?"":"on"}">${T("Kapalı","Off")}</button></div></div>
    <div class="sl">${T("Titreşim","Vibration")}<div class="gfx" id="sVib"><button data-b="1" class="${Pr?"on":""}">${T("Açık","On")}</button><button data-b="0" class="${Pr?"":"on"}">${T("Kapalı","Off")}</button></div></div>
    <label class="sl">${T("Komutan adı","Commander name")}<input type="text" id="sName" maxlength="16" value="${Re().name.replace(/"/g,"")}"></label>
    <div class="sl">${T("Grafik kalitesi","Graphics quality")}<div class="gfx">${["low","med","high"].map(e=>`<button data-g="${e}" class="${e===Oi?"on":""}">${{low:T("Düşük","Low"),med:T("Orta","Medium"),high:T("Yüksek","High")}[e]}</button>`).join("")}</div></div>
    <div class="btns"><button class="btn" id="sTut">${T("Eğitimi tekrar oyna","Replay tutorial")}</button><button class="btn gold" id="askClose">${T("Tamam","Done")}</button></div>
    <p class="muted">${T("Karakter modelleri: KayKit (CC0). Sesler ve müzik oyun içinde üretilir.","Character models: KayKit (CC0). Sound and music are generated in-game.")}</p>`,Oe("ask"),I("sSfx").oninput=e=>{i.sfx=+e.target.value,se.save(),se.play("click")},I("sMus").oninput=e=>{i.music=+e.target.value,se.save()};for(const e of I("sVib").children)e.onclick=()=>{Pr=e.dataset.b==="1";try{localStorage.setItem("rl_vib",Pr?"1":"0")}catch{}for(const t of I("sVib").children)t.classList.toggle("on",t===e);Zn(30),se.play("click")};I("sName").onchange=e=>{const t=e.target.value.trim().slice(0,16);t&&(Re().name=t,re.save(),nn())},I("sTut").onclick=()=>{Re().tut=!1,re.save(),Oe("ask",!1),aa()};for(const e of I("askBody").querySelectorAll(".gfx button[data-g]"))e.onclick=()=>{try{localStorage.setItem("rl_gfx",e.dataset.g)}catch{}e.dataset.g!==Oi&&location.reload()};for(const e of I("askBody").querySelectorAll("[data-v]"))e.onclick=()=>{en.setOn(e.dataset.v==="1");for(const t of I("askBody").querySelectorAll("[data-v]"))t.classList.toggle("on",t===e);en.on&&(en.lang=st,en.reset(),en.say("start"))};I("askClose").onclick=()=>Oe("ask",!1)}I("setBtn").onclick=N0;I("playBtn").onclick=()=>aa();I("prBtn").onclick=()=>{se.play("click"),I("askBody").innerHTML=`<div class="prsel"><h2>🎯 ${T("Antrenman","Practice")}</h2><p>${T("Kupa kaybetmezsin, ödül de yok. Yeni orduları, paralıları ve büyüleri rahatça dene.","No trophies lost, no rewards. Try new armies, mercenaries and spells freely.")}</p>
    <div class="prd">${Xs.map((i,e)=>`<button class="${e===Ni?"on":""}" data-i="${e}"><i>${i.ic}</i><b>${st==="tr"?i.tr:i.en}</b></button>`).join("")}</div>
    <div class="btns"><button class="btn" id="askClose">${T("Vazgeç","Cancel")}</button><button class="btn gold" id="prGo">⚔️ ${T("Başla","Start")}</button></div></div>`,Oe("ask"),I("askClose").onclick=()=>Oe("ask",!1);for(const i of I("askBody").querySelectorAll(".prd button"))i.onclick=()=>{Ni=+i.dataset.i,se.play("card");for(const e of i.parentNode.children)e.classList.toggle("on",e===i)};I("prGo").onclick=()=>{Oe("ask",!1);try{localStorage.setItem("rl_prd",Ni)}catch{}aa("practice")}};try{Ni=Math.min(3,+(localStorage.getItem("rl_prd")||1))}catch{}let is="ranked",Ni=1;const Xs=[{ai:1,tr:"Kolay",en:"Easy",ic:"🌱"},{ai:3,tr:"Orta",en:"Medium",ic:"⚔️"},{ai:6,tr:"Zor",en:"Hard",ic:"🔥"},{ai:8,tr:"Usta",en:"Master",ic:"👑"}];function aa(i="ranked"){se.unlock(),se.play("click");const e=!Re().tut;is=e?"ranked":i;const t={};for(const r of[...Di,"fort"])t[r]=1;if(fn=e?{name:T("Eğitmen Bora","Trainer Bora"),fid:Re().fid==="kok"?"demir":"kok",trophies:0,levels:t,ai:1}:re.opponent(),is==="event"&&(fn.ai=Math.min(8,fn.ai+1)),is==="practice"){const r=Xs[Ni];fn.ai=r.ai,fn.levels={...Re().levels[Re().fid]},fn.trophies=Re().trophies}Oe("home",!1);const n=mt[Re().fid],s=mt[fn.fid];I("vs").innerHTML=`<div class="vsc me" style="--c:#3aa6ff"><img src="${ja(ps())}"><b>${Re().name}</b><span>${Ve(n.name)}</span><em>${cs}${Ye(Re().trophies)}</em></div>
    <div class="vsx">VS</div><div class="vsc foe" style="--c:#ff4a4a"><img src="${ja(fn.merc||Object.keys(cn).find(r=>cn[r].home===fn.fid))}"><b>${fn.name}</b><span>${Ve(s.name)}</span><em>${cs}${Ye(fn.trophies)}</em></div>
    <p class="vst">${e?T("Eğitim maçı","Training match"):is==="practice"?`🎯 ${T("Antrenman","Practice")} · ${Xs[Ni].ic} ${st==="tr"?Xs[Ni].tr:Xs[Ni].en}`:is==="event"?`${re.event().E.ic} ${st==="tr"?re.event().E.tr:re.event().E.en}`:`${st==="tr"?ds[re.league()].tr:ds[re.league()].en}`}</p>`,Oe("vs"),se.play("horn",null,.6),setTimeout(()=>V2(e),2300)}function V2(i){Oe("vs",!1);for(const s of $s)Bt.remove(s.group);$s=[];for(const s of wi)Bt.remove(s.root);wi=[],Jt.clearViewOffset(),Jt.fov=38,ne==null||ne.dispose(),si.n=0,Jn.reset(),en.reset(),en.lang=st,sl.full=0,ne=new f0(Bt,Gt,{me:{fid:Re().fid,levels:Re().levels[Re().fid],merc:i?null:ps(),spell:i?null:Qs()},foe:{fid:fn.fid,levels:fn.levels,merc:fn.merc,spell:fn.spell},tutorial:i,paused:!0,foeActive:!i,rules:is==="event"?re.event().E.rules:null}),yu=new p0(ne,1,fn.ai),ln="battle",oi={used:0,cdT:0},Ri=null,document.body.classList.remove("cine"),Cn&&(Cn.uniforms.uSat.value=1.12,Cn.uniforms.uCon.value=1.06,Ui.threshold=x0,Ui.strength=ml),Ht=null,qn=null,i?lS():Iu(),W2(),Oe("hud"),_0(),se.music("battle");let e=3;js("3","cnt"),se.play("tick"),il=!0,Ls=!1;const t=ne,n=setInterval(()=>{if(ne!==t||t.over){clearInterval(n),il=!1;return}if(!Ls){if(e--,e>0){js(String(e),"cnt"),se.play("tick");return}clearInterval(n),il=!1,ne.opts.paused=!1,js(T("SAVAŞ!","FIGHT!"),"go",i?"":is==="event"?`${re.event().E.ic} ${st==="tr"?re.event().E.dtr:re.event().E.den}`:T("Kartı sürükle, mavi alana bırak","Drag a card onto the blue zone")),se.play("horn"),!i&&Re().played<3&&Pu(!0),i||setTimeout(()=>en.say("start"),450)}},800)}function W2(){const i=mt[Re().fid],e=mt[fn.fid];I("meName").textContent=Re().name,I("foeName").textContent=fn.name,I("meFac").textContent=Ve(i.name),I("foeFac").textContent=Ve(e.name),I("cards").innerHTML=Di.map(t=>Zs(t,Re().fid,Re().levels[Re().fid][t],"",ne.mercs[0],ne.spellIds[0])).join("");for(const t of I("cards").children)t.addEventListener("pointerdown",n=>j2(n,t.dataset.k));I("ticks").innerHTML="<i></i>".repeat(ne.M.eMax-1),I("timer").classList.toggle("off",!!ne.opts.tutorial),I("emoBtn").classList.toggle("off",!!ne.opts.tutorial),I("emoPan").classList.add("off"),Mn.cd=Mn.foeCd=0;for(const t of[0,1])I("emo"+t).classList.remove("on")}document.addEventListener("pointerdown",()=>{var i;return(i=I("emoPan"))==null?void 0:i.classList.add("off")});const F0=[["👍",["İyi oyun!","Good game!"]],["😂",["Hah!","Haha!"]],["😮",["Vay be!","Wow!"]],["😤",["Gel bakalım!","Bring it!"]],["🔥",["Ateş!","On fire!"]],["🙏",["Teşekkürler","Thanks"]]],Mn={cd:0,foeCd:0,tm:[0,0],mute:(()=>{try{return localStorage.getItem("rl_emute")==="1"}catch{return!1}})()};function O0(i,e){const t=I("emo"+i),[n,s]=F0[e];t.innerHTML=`<b>${n}</b>${Ve(s)}`,t.classList.remove("on"),t.offsetWidth,t.classList.add("on"),se.play("emote",null,1,i?.85:1.1),clearTimeout(Mn.tm[i]),Mn.tm[i]=setTimeout(()=>t.classList.remove("on"),2200)}function B0(){I("emoPan").innerHTML=F0.map(([i,e],t)=>`<button data-i="${t}">${i}<small>${Ve(e)}</small></button>`).join("")+`<button class="mute">${Mn.mute?"🔇":"🔈"} ${Mn.mute?T("Rakip susturuldu","Opponent muted"):T("Rakibi sustur","Mute opponent")}</button>`;for(const i of I("emoPan").querySelectorAll("[data-i]"))i.onclick=()=>$2(+i.dataset.i);I("emoPan").querySelector(".mute").onclick=()=>{Mn.mute=!Mn.mute;try{localStorage.setItem("rl_emute",Mn.mute?"1":"0")}catch{}Mn.mute&&I("emo1").classList.remove("on"),B0(),se.play("click")}}function $2(i){I("emoPan").classList.add("off"),!(!ne||Mn.cd>0)&&(Mn.cd=3,O0(0,i),Math.random()<.45&&Fa(i===0||i===5?[0,5]:i===1||i===3?[3,1,4]:[2,0],1400))}function Fa(i,e=500,t=1){!ne||ne.opts.tutorial||Mn.mute||Mn.foeCd>0||Math.random()>t||(Mn.foeCd=9,setTimeout(()=>{ne&&O0(1,i[Math.random()*i.length|0])},e))}I("emoBtn").onclick=i=>{i.stopPropagation(),se.play("click"),I("emoPan").classList.contains("off")&&B0(),I("emoPan").classList.toggle("off")};I("emoBtn").addEventListener("pointerdown",i=>i.stopPropagation());I("emoPan").addEventListener("pointerdown",i=>i.stopPropagation());let Bf=-1,Tc=0;const qt={max:2,cd:12,pack:3,packCost:120,gold:50};let oi={used:0,cdT:0};const ui=()=>Re().elix||0;function z0(){return ne&&!ne.over&&oi.used<(ne.opts.tutorial?1:qt.max)&&oi.cdT<=0}function zf(){const i=!!ne.opts.tutorial;i||(Re().elix=Math.max(0,ui()-1),re.save()),ne.elixir(0),oi.used++,oi.cdT=qt.cd,se.play("surge"),Zn([20,30,40]),I("ebar").classList.remove("boost"),I("ebar").offsetWidth,I("ebar").classList.add("boost"),kt(i?T("⚗️ Enerji İksiri: +3 enerji, 10 sn iki kat dolum! Ana ekranda daha fazlasını kazanabilirsin.","⚗️ Energy Elixir: +3 energy, double refill for 10 s! Earn more on the home screen."):T(`⚗️ Enerji İksiri: +3 enerji, 10 sn iki kat dolum! (${ui()} kaldı)`,`⚗️ Energy Elixir: +3 energy, double refill for 10 s! (${ui()} left)`)),Lu("elix")}async function X2(){if(!z0()){ne&&oi.used>=qt.max&&kt(T("Bu maçta iksir hakkın doldu (2)","Elixir limit reached for this match (2)"),!0),se.play("click");return}if(ui()>0||ne.opts.tutorial){zf();return}if(Re().gold>=qt.gold){Re().gold-=qt.gold,Re().elix=ui()+1,se.play("coin"),zf(),kt(T(`⚗️ ${qt.gold} altınla iksir alındı: +3 enerji, 10 sn iki kat dolum!`,`⚗️ Elixir bought for ${qt.gold} gold: +3 energy, double refill for 10 s!`));return}kt(T(`Altının yetmiyor (${qt.gold} gerekir). Maç sonunda ya da ana ekranda reklam izleyerek altın biriktirebilirsin.`,`Not enough gold (${qt.gold} needed). Earn gold by watching ads after a match or on the home screen.`),!0),se.play("error")}function Dh(){const i=Nn.left("elixir"),e=Re().gold>=qt.packCost;I("askBody").innerHTML=`<h2>⚗️ ${T("Enerji İksiri","Energy Elixir")}</h2><p>${T("Maçta iç: anında +3 enerji ve 10 saniye boyunca iki kat hızlı dolum. Bir maçta en fazla 2 iksir içilir.","Drink it in battle: +3 energy at once and double refill speed for 10 seconds. Up to 2 per match.")}</p>
    <p class="elh">${T("Elindeki","You have")}: <b>⚗️ ${ui()}</b></p>
    <div class="btns">${i>0?`<button class="btn gold" id="elAd">📺 ${T("Reklam izle","Watch ad")} · +1 ⚗️ <small>${i} ${T("hak","left")}</small></button>`:`<p class="muted">${T("Bugünkü reklam hakların doldu","No more ads today")}</p>`}
    <button class="btn" id="elBuy" ${e?"":"disabled"}>${qt.pack} ⚗️ · ${qt.packCost} ${tn.coin()}</button>
    <p class="muted">${T("Gümüş, Altın ve Kırık sandıklarından da iksir çıkar.","Silver, Golden and Rift chests also contain elixirs.")}</p>
    <button class="lnk" id="askClose">${T("Kapat","Close")}</button></div>`,Oe("ask"),I("askClose").onclick=()=>{Oe("ask",!1),nn()},I("elAd")&&(I("elAd").onclick=async()=>{await Nn.reward("elixir",kt)&&(Re().elix=ui()+1,re.save(),se.play("coin"),Dh(),nn())}),I("elBuy").onclick=()=>{Re().gold<qt.packCost||(Re().gold-=qt.packCost,Re().elix=ui()+qt.pack,re.save(),se.play("coin"),kt(T(`+${qt.pack} Enerji İksiri!`,`+${qt.pack} Energy Elixirs!`)),Dh(),nn())}}I("pElix").onclick=()=>{se.play("click"),Dh()};const Ac=()=>40+re.league()*10;function H0(){const i=Nn.left("gold");I("askBody").innerHTML=`<div class="pop"><div class="szbig">${tn.coin()}</div><h2>${T("Altın kazan","Earn gold")}</h2>
    <p>${T(`Altınla kart geliştirir, maçta Enerji İksiri alırsın (${qt.gold} altın). Hazinen: <b>${Ye(Re().gold)}</b>`,`Gold upgrades cards and buys Energy Elixirs in battle (${qt.gold} gold). Treasury: <b>${Ye(Re().gold)}</b>`)}</p>
    <div class="btns">${i>0?`<button class="btn gold" id="gAd">📺 ${T("Reklam izle","Watch ad")} · +${Ac()} ${tn.coin()} <small>${i} ${T("hak","left")}</small></button>`:`<p class="muted">${T("Bugünkü hakların doldu, yarın yenilenir","No more today, back tomorrow")}</p>`}
    <p class="muted">${T("Maç sonunda reklam izleyerek de altın kazanırsın: galibiyette 2 kat, yenilgide teselli altını.","You also earn gold after matches: double on a win, consolation gold on a loss.")}</p>
    <button class="lnk" id="askClose">${T("Kapat","Close")}</button></div></div>`,Oe("ask"),I("askClose").onclick=()=>{Oe("ask",!1),nn()},I("gAd")&&(I("gAd").onclick=async()=>{await Nn.reward("gold",kt)&&(re.addGold(Ac()),se.play("coin"),kt(`+${Ac()} 🪙`),H0(),nn())})}I("pGold").onclick=()=>{se.play("click"),H0()};I("elix").onclick=X2;function q2(i){const e=ne,t=e.energy[0];oi.cdT=Math.max(0,oi.cdT-i);{const u=I("elix"),d=e.eBoost[0]/10,f=!!e.opts.tutorial;u.classList.toggle("dis",!z0()),u.classList.toggle("ad",!f&&ui()<=0),u.classList.toggle("poor",!f&&ui()<=0&&Re().gold<qt.gold),I("elixC").textContent=f?oi.used?"—":T("HEDİYE","FREE"):oi.used>=qt.max?"—":ui()>0?"×"+ui():qt.gold+"🪙",I("elixR").style.setProperty("--k",oi.cdT>0?oi.cdT/qt.cd:0),I("ebar").classList.toggle("fast",d>0)}I("efill").style.width=t/ne.M.eMax*100+"%",I("enum").textContent=Math.floor(t);for(const u of I("cards").children){const d=u.dataset.k,f=d==="spell"?ne.spellCost:ut[d].cost;u.classList.toggle("no",t<f),u.style.setProperty("--p",Math.max(0,1-t/f)),u.classList.toggle("sel",Ht===d)}const n=e.forts[0],s=e.forts[1];I("meHp").style.width=n.hp/n.maxHp*100+"%",I("foeHp").style.width=s.hp/s.maxHp*100+"%",I("meHpN").textContent=Ye(n.hp),I("foeHpN").textContent=Ye(s.hp);const r=e.overtime||e.time<60;I("timer").innerHTML=`<b>${Ca(e.time)}</b>${e.overtime?`<small>${T("UZATMA","OVERTIME")}</small>`:r?`<small>×2 ${T("enerji","energy")}</small>`:""}`,I("timer").classList.toggle("hot",e.time<30&&!e.opts.tutorial);const a=Math.ceil(e.time);!e.opts.tutorial&&!e.over&&!e.opts.paused&&a!==Bf&&(Bf=a,a<=10&&a>0&&se.play("tick"),a===60&&!e.overtime&&(js(T("SON DAKİKA","FINAL MINUTE"),"warn",T("Enerji iki kat hızlı!","Energy flows twice as fast!")),se.play("horn",null,.7)));const o=e.riftOwner,l=e.surge[0],c=e.surgeT[0],h=e.surgeT[1];if(I("rift").className=o===0?"mine":o===1?"foe":"",I("rift").innerHTML=`${tn.rift()}<span>${c>0?`${T("ÇAĞ DALGASI","ERA SURGE")} ${Math.ceil(c)}s`:h>0?`${T("Düşman dalgası!","Enemy surge!")} ${Math.ceil(h)}s`:o===0?T("Kırık senin","Rift is yours"):o===1?T("Kırık düşmanda","Enemy holds the Rift"):T("Kırık’ı ele geçir","Capture the Rift")}</span><div class="pb"><i style="width:${(c>0?c/du.surgeTime:l)*100}%"></i></div>`,Tc-=i,Tc<=0){Tc=.05;const[u,d]=Zr(n.pos,9.6),[f,g]=Zr(s.pos,7.5);I("lab0").style.transform=`translate(${u}px,${d}px)`,I("lab1").style.transform=`translate(${f}px,${g}px)`}}let Ht=null,ki=null,il=!1;const Hf=new rM,K2=new Ts(new A(0,1,0),0),Gf=new A,Vf=new le,ci=new Sn;Bt.add(ci);ci.visible=!1;const wu=new we(new Wa(.9,1,64).rotateX(-Math.PI/2),new Wt({color:8376575,transparent:!0,opacity:.9,depthWrite:!1,fog:!1})),Tu=new we(new Va(1,48).rotateX(-Math.PI/2),new Wt({color:3843839,transparent:!0,opacity:.22,depthWrite:!1,fog:!1}));wu.position.y=Tu.position.y=.12;ci.add(wu,Tu);const Au=(i,e)=>new Wt({color:i,transparent:!0,opacity:e,depthWrite:!1,fog:!1}),Eu=new we(new vn(28.4,25.2-Si.deployZ).rotateX(-Math.PI/2),Au(3843839,.16));Eu.position.set(0,.09,(25.2+Si.deployZ)/2);const Cu=new we(new vn(28.4,25.2+Si.deployZ).rotateX(-Math.PI/2),Au(16724016,.1));Cu.position.set(0,.09,(-25.2+Si.deployZ)/2);const Ru=new we(new vn(28.4,.18).rotateX(-Math.PI/2),Au(10477823,.9));Ru.position.set(0,.1,Si.deployZ);for(const i of[Eu,Cu,Ru])i.visible=!1,i.renderOrder=3,Bt.add(i);function G0(i,e){return Vf.set(i/innerWidth*2-1,-(e/innerHeight)*2+1),Hf.setFromCamera(Vf,Jt),Hf.ray.intersectPlane(K2,Gf)?Gf:null}function Uh(i){return i<I("hbot").getBoundingClientRect().top-4&&i>I("htop").getBoundingClientRect().bottom}function j2(i,e){if(!ne||ne.over||ne.opts.paused)return;i.preventDefault(),se.unlock();const t=e==="spell"?ne.spellCost:ut[e].cost;if(ne.energy[0]<t){se.play("error");const n=I("cards").querySelector(`[data-k="${e}"]`);n.classList.remove("shk"),n.offsetWidth,n.classList.add("shk"),kt(T(`${t} enerji gerekli`,`Needs ${t} energy`),!0)}Ht=e,ki={id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1},se.play("card"),eo(!0)}function eo(i){const e=Ht==="spell";Eu.visible=Ru.visible=i&&!e,Cu.visible=i&&!e}function V0(i,e){if(!Ht||!Uh(e)){ci.visible=!1;return}const t=G0(i,e);if(!t){ci.visible=!1;return}const n=ne.clampDeploy(0,t.x,t.z,Ht),s=Ht==="spell"?ti[ne.spellIds[0]].radius:Ht==="parali"||Ht==="sok"?1.4:1.8;ci.position.set(n.x,0,n.z),ci.scale.setScalar(s),ci.visible=!0;const r=ne.energy[0]>=(Ht==="spell"?ne.spellCost:ut[Ht].cost);wu.material.color.set(r?Ht==="spell"?16765562:8376575:16736352),Tu.material.color.set(r?Ht==="spell"?16751168:3843839:16724016)}function Wf(i,e){const t=G0(i,e);if(!t||!Ht)return!1;if(!ne.canDeploy(0,Ht))return se.play("error"),kt(T("Enerji dolmasını bekle","Wait for energy"),!0),!1;const n=Ht,s=ne.deploy(0,n,t.x,t.z);return s&&(Ht=null,eo(!1),ci.visible=!1,Pu(!1),Lu("deploy",n),Zn(12)),s}addEventListener("pointermove",i=>{ln==="battle"&&(ki&&i.pointerId===ki.id&&Math.hypot(i.clientX-ki.x,i.clientY-ki.y)>12&&(ki.moved=!0),Ht&&V0(i.clientX,i.clientY))});addEventListener("pointerup",i=>{if(!(ln!=="battle"||!ne)){if(ki&&i.pointerId===ki.id){const e=ki;ki=null,e.moved&&Uh(i.clientY)?Wf(i.clientX,i.clientY):e.moved,!Ch&&Ht?V0(i.clientX,i.clientY):Ch&&(ci.visible=!1);return}Ht&&i.target===dn.domElement&&Uh(i.clientY)&&Wf(i.clientX,i.clientY)}});addEventListener("keydown",i=>{if(i.key==="Escape"){q0();return}if(ln!=="battle")return;const e="12345".indexOf(i.key);e>=0&&(Ht=Di[e],se.play("card"),eo(!0))});function Pu(i){I("hint").classList.toggle("off",!i)}const Ra=[],Pa=[],Y2=new Je(1,1,1,24,1,!0).translate(0,.5,0),$f="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",Z2=`varying vec2 vUv; uniform vec3 uC; uniform float uO, uT;
  void main(){ float f = pow(1.0 - vUv.y, 1.6); float band = 0.65 + 0.35*sin(vUv.y*26.0 - uT*14.0); float edge = 0.55 + 0.45*sin(vUv.x*6.2832*3.0 + uT*4.0);
    vec3 c = mix(uC, vec3(1.0), f*0.55); gl_FragColor = vec4(c * f * band * edge * uO * 1.4, 1.0); }`,J2=`varying vec2 vUv; uniform vec3 uC; uniform float uO, uT;
  void main(){ vec2 p = vUv - 0.5; float r = length(p)*2.0, a = atan(p.y, p.x);
    float ring = exp(-abs(r-0.92)*40.0) + exp(-abs(r-0.62)*50.0)*0.8;
    float runes = step(0.5, fract(a*1.91 + uT*0.6)) * step(abs(r-0.77), 0.07) * 0.9;
    float star = exp(-abs(abs(sin(a*2.5 - uT))*r*1.0 - 0.0)*1.0) * step(r, 0.6) * 0.15;
    float core = (1.0 - smoothstep(0.0, 0.6, r)) * 0.35;
    gl_FragColor = vec4((uC*(ring + runes + core + star) + vec3(ring*0.4)) * uO * step(r, 1.0), 1.0); }`,Q2=new vn(2,2).rotateX(-Math.PI/2);function W0(i,e,t,n=1.3,s=9){const r={uC:{value:new de(t)},uO:{value:1},uT:{value:0}},a=new we(Y2,new Ct({uniforms:r,vertexShader:$f,fragmentShader:Z2,transparent:!0,blending:on,depthWrite:!1,side:bn}));a.position.set(i,0,e),a.scale.set(n,s,n),Bt.add(a);const o=new we(Q2,new Ct({uniforms:r,vertexShader:$f,fragmentShader:J2,transparent:!0,blending:on,depthWrite:!1}));o.position.set(i,.09,e),o.scale.setScalar(n*1.15),o.renderOrder=3,Bt.add(o);const l=new A(i,.3,e);Gt.embers(l,t,xu.high?10:5,.16),Gt.flash(new A(i,1.2,e),t,3*n,.25),Pa.push({m:a,ru:o,u:r,t:0,r:n})}let qn=null,Ri=null;function eS(){var h;const i=(h=ne==null?void 0:ne.heroes)==null?void 0:h[0];if(!i)return"";let e=null,t=0;for(const[u,d]of Object.entries(i)){const f=d.dmg+d.fort*.5+d.kills*60;f>t&&(t=f,e=[u,d])}if(!e||t<80)return"";const[n,s]=e,r=mt[s.fid],a=s.merc?cn[s.merc]:null,o=Ve(a?a.name:r.units[n].name),l=a?ja(s.merc):Ks(s.fid,n),c=s.fort>=s.dmg*.5?T("Kale Yıkıcı","Fort Breaker"):s.kills>=5?T("Savaş Ustası","Warmaster"):T("Cephe Bekçisi","Frontline Guard");return`<div class="hero" style="--c:${a?"#ffcf5a":r.css}"><div class="hpic" style="background-image:url(${l})"></div><div class="hinf"><small>👑 ${T("MAÇIN KAHRAMANI","MATCH HERO")}</small><b>${o}</b><em>${c}</em></div>
    <div class="hnum"><span><b>${Ye(Math.round(s.dmg))}</b>${T("hasar","damage")}</span><span><b>${s.kills}</b>${T("yenilen","kills")}</span></div></div>`}function tS(i){const e=mt[i.fid],t=i.merc?cn[i.merc]:null,n=Ve(t?t.name:e.units[i.role].name);let s=I("lastBlow");s||(s=document.createElement("div"),s.id="lastBlow",document.body.appendChild(s)),s.className=i.team===0?"us":"them",s.innerHTML=`<small>${T("SON DARBE","FINAL BLOW")}</small><b>${n}</b>`,s.offsetWidth,s.classList.add("on"),setTimeout(()=>s.classList.remove("on"),1700)}const Xf=i=>i<.12?1:i<1.9?.32:Math.min(1,.32+(i-1.9)*.6);function nS(i,e){Ri={t:0,pos:i.clone(),win:e,booms:0},document.body.classList.add("cine"),se.duck(2.6,.25),se.play("slowmo")}function Ec(i,e,t){const n=[];for(let r=0;r<=10;r++){const a=r/10,o=i.clone().lerp(e,a);r&&r<10&&(o.x+=(Math.random()-.5)*1.2,o.z+=(Math.random()-.5)*1.2,o.y+=(Math.random()-.5)*.6),n.push(o)}const s=new wl(new Nt().setFromPoints(n),new tu({color:t,transparent:!0,blending:on,fog:!1,depthWrite:!1}));Bt.add(s),Ra.push({m:s,t:0})}let Nh=[0,0],Cc=0,Fh=0;const Ci={n:0,t:0},iS=[[3,["ÜÇLÜ!","TRIPLE!"]],[5,["KATLİAM!","RAMPAGE!"]],[8,["DURDURULAMAZ!","UNSTOPPABLE!"]],[12,["EFSANE!","LEGENDARY!"]]];function ba(i,e=.35,t=260){const n=document.createElement("div");n.className="sflash",n.style.background=i,n.style.opacity=e,document.body.appendChild(n),n.animate([{opacity:e},{opacity:0}],{duration:t,easing:"ease-out"}).onfinish=()=>n.remove()}const sS={arrows:"arrows",acid:"acid",laser:"orbital",sun:"orbital",boulder:"boulder",freeze:"freeze",heal:"heal",chain:"chain"};function rS(){for(const{type:i,data:e}of ne.events)switch(i){case"deploy":if(e.key!=="spell"&&ne){const t=ne.levels[e.team][e.key]||1;t>=2&&(e.team===0||t>=4)&&Xn(e,`${T("Sv.","Lv.")}${t} ${"★".repeat(Math.min(3,Math.ceil(t/3)))}`,e.team===0?"lvl":"lvl foe",3.1)}W0(e.x,e.z,e.team===0?8374527:16743018,e.key==="parali"||e.key==="sok"?1.5:1.9),se.play(e.key==="parali"||e.key==="sok"?"deployBig":"deploy",e,e.team===0?1:.8),e.key==="parali"&&(Xt=Math.max(Xt,.35),Gt.ring({x:e.x,y:.1,z:e.z},e.team===0?16765562:16743018,4.5,.6),Xn({x:e.x,z:e.z},Ve(cn[ne.mercs[e.team]].name).toUpperCase(),e.team===0?"merc":"foe",3.2)),e.team===1&&Xn({x:e.x,z:e.z},"!","foe",1.5);break;case"spell":se.play(sS[e.kind]||"boulder",e,1),e.team===1&&Xn({x:e.x,z:e.z},T("BÜYÜ!","SPELL!"),"foe",2);break;case"spellHit":e.kind==="boulder"||e.kind==="laser"?(Xt=Math.max(Xt,.6),se.play("fortHit",e,1.2,.7),ba(e.kind==="laser"?"#bfeaff":"#ffd8a0",.28),Zn(25)):e.kind==="sun"?(Xt=Math.max(Xt,.45),se.play("fortHit",e,1.1,.5),ba("#ffe7a0",.3,300),Zn(20)):e.kind==="freeze"?(Xt=Math.max(Xt,.3),ba("#cfefff",.32,380)):e.kind==="chain"&&(Xt=Math.max(Xt,.35),ba("#d8ccff",.3,200),e.n>=4&&e.team===0&&(Xn(e,`${e.n}× ${T("ZİNCİR!","CHAIN!")}`,"merc",3),Jn.mark(e.n,`${e.n}× ${T("ZİNCİR!","CHAIN!")}`,performance.now())));break;case"chain":for(let t=1;t<e.pts.length;t++){const n=e.pts[t-1],s=e.pts[t];setTimeout(()=>{Ec(n,s,14208255),Ec(n,s,9071871)},(t-1)*55)}break;case"heal":e.n>=25&&Xn(e.pos,"+"+e.n,"heal",2.6);break;case"swing":se.play(e.snd,e.pos,.7);break;case"hit":{const t=e.tier||1;e.snd&&se.play(e.snd,e.pos,t>=3?1.25:e.heavy?1.1:.8,t>=3?.9:1),t>=2&&se.play(t>=4?"impactMega":t>=3?"impactHeavy":"impactMid",e.pos,1,.95+Math.random()*.1),Xt=Math.max(Xt,[0,0,.1,.24,.42][t]),t>=3&&Ph<=0&&(Rh=t>=4?.085:.05,Ph=.3),t>=4&&Zn(e.team===0?22:12),t>=3&&e.team===0&&e.dmg>=1&&Xn(e.pos,Math.round(e.dmg)+(t>=4?"!":""),t>=4?"dmg mega":"dmg",.5);break}case"death":if(se.play(e.snd,e.pos,.8),e.team===1){Ci.n=Ci.t>0?Ci.n+1:1,Ci.t=1.6;const t=iS.find(([n])=>n===Ci.n);t&&(se.play("multi"),Zn([15,25,35]),Xn(e.pos,Ve(t[1]),"streak",3.4),Jn.mark(Ci.n,Ve(t[1]),performance.now()),Ci.n>=5&&(ba("#ffd35a",.18),Xt=Math.max(Xt,.3)),Ci.n===5&&en.say("rampage"),Ci.n===3&&Fa([2,3],900,.35))}break;case"charge":se.play("punchMetal",e.pos,1),Xn(e.pos,T("HÜCUM!","CHARGE!"),"gold");break;case"counter":Fh<=0&&(Fh=.5,Xn(e,T("ETKİLİ!","EFFECTIVE!"),"gold",2.6));break;case"fortShot":se.play("fortShot",e.pos,.9);break;case"fortHit":Nh[e.team]+=1,e.team===0&&!ne.opts.tutorial&&en.say("attack");break;case"fortDown":e.team===1&&Jn.mark(20,T("KALE YIKILDI!","FORT DESTROYED!"),performance.now()),se.play("fortDown"),Xt=1.4,qn={pos:e.pos.clone(),t:0,unit:e.lastHitBy||null},nS(e.pos,e.team===1),qn.unit&&tS(qn.unit),Zn([60,40,90]),js(e.team===1?T("KALE YIKILDI!","FORT DESTROYED!"):T("KALEN DÜŞTÜ","YOUR FORT FELL"),e.team===1?"go":"bad");break;case"rift":ne.opts.tutorial||en.say(e===0?"riftWin":e===1?"riftLost":""),e===0?(se.play("riftGain"),Xn({x:0,z:0},T("KIRIK SENİN!","RIFT TAKEN!"),"mine",5),Lu("rift")):e===1&&(Fa([4,1],800,.3),se.play("riftLoss"),Xn({x:0,z:0},T("KIRIK KAYBEDİLDİ","RIFT LOST"),"foe",5));break;case"surge":e===1&&Fa([4,3],900,.4),e===0&&en.say("surge"),e===0&&Jn.mark(2,T("ÇAĞ DALGASI!","ERA SURGE!"),performance.now()),se.play("surge"),e===0&&Zn(30),Xt=Math.max(Xt,.4),Gt.ring({x:0,y:0,z:0},e===0?8374527:16743018,14,.9),js(e===0?T("ÇAĞ DALGASI!","ERA SURGE!"):T("DÜŞMAN DALGASI!","ENEMY SURGE!"),e===0?"go":"bad",e===0?T("Askerlerin %30 güçlü, Kırık yıldırım atıyor","Your troops hit 30% harder, the Rift strikes foes"):T("Kırık’ı geri al!","Retake the Rift!"));break;case"strike":Ec(e.from,e.to,e.team===0?12577023:16756896),se.play("zapHit",e.to,1.4),se.play("laser",e.to,.6,.6);break;case"overtime":en.say("overtime"),js(T("UZATMA!","OVERTIME!"),"warn",T("İlk kale hasarı kazanır","Next fort damage decides")),se.play("horn");break;case"over":hS(e);break}ne.events.length=0}const sl={full:0};function aS(i){const e=ne;if(!e||e.opts.tutorial||e.opts.paused||e.over)return;const[t,n]=e.forts;t.alive&&t.hp/t.maxHp<.3&&en.say("fortLow"),n.alive&&n.hp/n.maxHp<.3&&en.say("enemyLow"),!e.overtime&&e.time<=30&&e.time>25&&en.say("last30"),sl.full=e.energy[0]>=e.M.eMax-.05?sl.full+i:0,sl.full>=4&&en.say("energy");let s=0;for(const r of e.units)r.team===1&&r.alive&&r.pos.z*Math.sign(t.pos.z)>4&&s++;s>=3&&en.say("push")}function oS(i){if(Cc-=i,Fh-=i,Ci.t-=i,Mn.cd-=i,Mn.foeCd-=i,!(Cc>0)){Cc=.5,aS(.5);for(const e of[0,1])if(Nh[e]){const t=ne.forts[e];se.play("fortHit",t.pos,.8),t.model.group.position.x=(Math.random()-.5)*.12,Nh[e]=0}}}const Qr=[{k:"piyade",tr:'Bu senin ordun! <b>Piyade</b> kartını sürükle ve <b class="b">mavi alana</b> bırak.',en:'This is your army! Drag the <b>Infantry</b> card onto the <b class="b">blue zone</b>.',wait:"deploy"},{tr:'Askerlerin <b>kendiliğinden yürür</b> ve <b class="r">kırmızı</b> düşmanlara <b>saldırır</b>. Kırmızı halkalılar düşman!',en:'Your soldiers <b>march on their own</b> and <b>attack</b> the <b class="r">red</b> enemies. Red rings = enemy!',time:6},{k:"nisanci",tr:"Düşman geliyor! <b>Nişancı</b> at: piyadeleri uzaktan vurur. Her kart <b>enerji</b> harcar, enerji kendiliğinden dolar.",en:"Enemies incoming! Drop <b>Ranged</b>: they shoot infantry from afar. Cards cost <b>energy</b>, which refills by itself.",wait:"deploy"},{k:"elix",tr:"Enerji mi bitti? Soldaki <b>⚗️ Enerji İksiri</b>ne dokun: anında <b>+3 enerji</b> ve 10 sn iki kat hızlı dolum! Bu ilki hediye.",en:"Low on energy? Tap the <b>⚗️ Energy Elixir</b> on the left: <b>+3 energy</b> at once and double refill for 10 s! This one is free.",wait:"elix",time:15},{tr:"Ortadaki <b>Kırık</b>’ı tut: dolunca <b>Çağ Dalgası</b> başlar, askerlerin güçlenir!",en:"Hold the <b>Rift</b> in the middle: when it fills, an <b>Era Surge</b> powers up your troops!",wait:"rift",time:16},{k:"spell",tr:"<b>Büyü kartı</b> her yere atılır. Düşman kümesinin üstüne bırak!",en:"The <b>spell card</b> can go anywhere. Drop it on a group of enemies!",wait:"spell",time:18},{tr:'<b class="r">Kırmızı kaleyi</b> yık ve kazan! Kartları karıştır: Piyade › Akıncı › Nişancı › Piyade.',en:'Destroy the <b class="r">red fort</b> to win! Mix cards: Infantry › Shock › Ranged › Infantry.',time:7}];let un=null;function lS(){un={i:-1,t:0},Ur()}function Iu(){un=null,I("tip").classList.add("off"),I("hand").classList.add("off"),I("elix").classList.remove("hl");for(const i of I("cards").children)i.classList.remove("hl")}function Ur(){if(!un)return;un.i++,un.t=0;const i=Qr[un.i];if(!i)return Iu();un.i===1&&ne&&(ne.opts.foeActive=!0,ne.energy[1]=6),un.i===2&&ne&&(ne.energy[0]=Math.max(ne.energy[0],4)),un.i===3&&ne&&(ne.energy[0]=Math.min(ne.energy[0],1)),un.i===5&&ne&&(ne.energy[0]=Math.max(ne.energy[0],5)),I("tip").innerHTML=`<span class="st">${un.i+1}/${Qr.length}</span>${st==="tr"?i.tr:i.en}`,I("tip").classList.remove("off"),se.play("click"),setTimeout(()=>{for(const e of I("cards").children)e.classList.toggle("hl",e.dataset.k===i.k);I("elix").classList.toggle("hl",i.k==="elix"),$0(i.k)},30)}function $0(i){const e=I("hand");if(!i)return e.classList.add("off");if(i==="elix"){const a=I("elix").getBoundingClientRect();e.style.left=a.left+a.width/2+"px",e.style.top=a.top+a.height*.5+"px",e.style.setProperty("--dx","0px"),e.style.setProperty("--dy","0px"),e.classList.remove("off");return}const t=I("cards").querySelector(`[data-k="${i}"]`);if(!t)return;const n=t.getBoundingClientRect(),[s,r]=Zr({x:0,z:12});e.style.left=n.left+n.width/2+"px",e.style.top=n.top+n.height*.4+"px",e.style.setProperty("--dx",s-(n.left+n.width/2)+"px"),e.style.setProperty("--dy",r-(n.top+n.height*.4)+"px"),e.classList.remove("off")}function Lu(i,e){if(!un)return;const t=Qr[un.i];t&&(t.wait==="deploy"&&i==="deploy"&&(!t.k||e===t.k)||t.wait===i||i==="deploy"&&e==="spell"&&t.wait==="spell")&&Ur()}function cS(i){if(!un)return;const e=Qr[un.i];e&&(un.t+=i,e.wait==="deploy"&&e.k&&ne.energy[0]<ut[e.k].cost&&(ne.energy[0]=Math.min(du.eMax,ne.energy[0]+i*2)),e.time&&un.t>e.time&&Ur())}function hS(i){const e=!!(ne!=null&&ne.opts.tutorial);Ht=null,eo(!1),ci.visible=!1,Pu(!1),Iu();const t=i.winner===0,n=i.winner===-1;I("emoPan").classList.add("off"),Mn.foeCd=0,Fa(t?[0,2]:n?[0]:[1,4,0],1200,.6),setTimeout(()=>{se.stinger(t?"victory":"defeat"),!n&&!e&&setTimeout(()=>en.say(t?"victory":"defeat"),700);const s=ne.stats[0];s.fortKill=i.why==="fort"&&t;const r=!Re().tut;Re().tut=!0;const a=is==="event",o=is==="practice"&&!e,l=o?{dt:0,gold:0,first:null,road:[],chest:null,chestFull:!1,promoted:!1}:a?(()=>{const m=re.eventMatch(t,n,s);return{dt:0,gold:m.gold,first:null,road:[],chest:null,chestFull:!1,promoted:!1,steps:m.steps}})():re.result(t,n,s,fn),c=n?T("BERABERE","DRAW"):t?T("ZAFER!","VICTORY!"):T("YENİLGİ","DEFEAT"),h=i.why==="fort"?t?T("Düşman kalesi yıkıldı","Enemy fort destroyed"):T("Kalen yıkıldı","Your fort was destroyed"):i.why==="surrender"?T("Teslim oldun","You surrendered"):T("Süre doldu: kalesi daha sağlam olan kazanır","Time up: the healthier fort wins"),u=l.chest?Vt[l.chest]:null,d=e||o||i.why==="surrender"&&s.deployed+s.spells<2?null:re.seasonAdd(t,n,s.fortKill);I("resBody").innerHTML=`<div class="rt ${t?"w":n?"":"l"}">${c}</div><p class="why">${h}</p>
      <div class="rgain">${o?`<div class="promo pr">🎯 ${T("Antrenman","Practice")} · ${st==="tr"?Xs[Ni].tr:Xs[Ni].en} — ${T("kupa ve ödül yok","no trophies or rewards")}</div>`:""}${a||o?"":`<div class="rtro">${cs}<b id="rTro">${l.dt>=0?"+":""}${l.dt}</b></div>`}${o?"":`<div class="rgold">${tn.coin()}<b id="rGold">+${l.gold}</b></div>`}
      ${u?`<div class="rch" style="--c:${u.c}">${fs(u.c)}<small>${st==="tr"?u.tr:u.en}</small></div>`:l.chestFull?`<div class="rch"><small>${T("Sandık yuvaları dolu!","Chest slots full!")}</small></div>`:""}</div>
      ${a?`<div class="promo ev">${re.event().E.ic} ${st==="tr"?re.event().E.tr:re.event().E.en}: <b>${re.event().ev.w}</b> ${T("galibiyet","wins")}${(()=>{const m=Na.find(p=>p.w>re.event().ev.w);return m?` · ${T("sonraki ödül","next reward")} ${m.w}`:` · ${T("tüm ödüller alındı!","all rewards claimed!")}`})()}</div>`:""}
      ${(l.steps||[]).map(m=>`<div class="promo rd">🎁 ${T("Etkinlik ödülü","Event reward")}: <b>${m.card?T("Kırık Sandığı + kart!","Rift Chest + card!"):m.chest?st==="tr"?Vt[m.chest].tr:Vt[m.chest].en:"+"+Ye(m.g)+" "+tn.coin()}</b></div>`).join("")}
      ${l.first?`<div class="promo fw">⭐ ${T("Günün ilk zaferi","First win of the day")}: <b>+${l.first}</b> ${tn.coin()}</div>`:""}
      ${l.road.map(m=>`<div class="promo rd">${cs} ${T("Kupa yolu","Trophy road")} ${Ye(m.at)}: <b>${m.card?T("Yeni kart!","New card!"):m.chest?st==="tr"?Vt[m.chest].tr:Vt[m.chest].en:"+"+Ye(m.g)+" "+tn.coin()}</b></div>`).join("")}
      ${kh()?`<div class="promo ac">🏅 ${T("Başarım ödülü hazır","Achievement reward ready")}: <b>${kh()}</b></div>`:""}
      ${l.promoted?`<div class="promo">⬆ ${T("Yeni lig","New league")}: <b>${st==="tr"?ds[re.league()].tr:ds[re.league()].en}</b></div>`:""}
      ${d?`<div class="promo sz">🏅 ${T("Sezon","Season")}: <b>+${d.gain} SP</b> · #${d.rank}${d.rank<d.before?` <span class="up">▲${d.before-d.rank}</span>`:""}</div>`:""}
      ${eS()}
      <div class="rst"><span>${T("Yenilen asker","Kills")}<b>${s.kills}</b></span><span>${T("Oynanan kart","Cards played")}<b>${s.deployed+s.spells}</b></span><span>${T("Kırık süresi","Rift time")}<b>${Math.round(s.rift)}s</b></span><span>${T("Kale hasarı","Fort damage")}<b>${Ye(s.fortDmg)}</b></span></div>
      <div class="btns" id="resBtns"></div>`;const f=I("resBtns");t&&!o&&Nn.left("double")>0&&f.insertAdjacentHTML("beforeend",`<button class="btn gold" id="adDouble">📺 ${T("Altını 2 katına çıkar","Double the gold")} <small>+${l.gold}</small></button>`);const g=20+re.league()*6;!t&&!a&&!o&&Nn.left("bonus")>0&&f.insertAdjacentHTML("beforeend",`<button class="btn gold" id="adBonus">📺 ${T("Teselli altını","Consolation gold")} <small>+${g}</small></button>`),!t&&!n&&l.dt<0&&Nn.left("shield")>0&&f.insertAdjacentHTML("beforeend",`<button class="btn gold" id="adShield">📺 ${T("Kupalarını koru","Keep your trophies")} <small>${-l.dt}</small></button>`),Jn.tick(performance.now()+1e4),Jn.best&&(f.insertAdjacentHTML("beforeend",`<button class="btn rpb" id="resRp">🎬 ${T("Maçın anını izle","Watch the highlight")} <small>${Jn.best.label}</small></button>`),I("resRp").onclick=()=>{se.play("click"),p2(Jn.best,{t:T})});const v=!r&&!a;f.insertAdjacentHTML("beforeend",`<div class="rrow">${v?`<button class="btn red" id="resRe">⚔️ ${T("Tekrar savaş","Battle again")}</button>`:""}<button class="btn" id="resGo">${T("Devam","Continue")}</button></div>`),I("adDouble")&&(I("adDouble").onclick=async()=>{await Nn.reward("double",kt)&&(re.addGold(l.gold),I("rGold").textContent="+"+l.gold*2,se.play("coin"),I("adDouble").remove())}),I("adBonus")&&(I("adBonus").onclick=async()=>{await Nn.reward("bonus",kt)&&(re.addGold(g),I("rGold").textContent="+"+(l.gold+g),se.play("coin"),I("adBonus").remove())}),I("adShield")&&(I("adShield").onclick=async()=>{await Nn.reward("shield",kt)&&(re.undoLoss(l.dt),I("rTro").textContent="±0",se.play("coin"),I("adShield").remove())}),r||Nn.matchDone(),I("resGo").onclick=async m=>{se.play("click"),m!=null&&m.re||(I("resGo").disabled=!0,await Nn.maybeInter()),Jn.reset(),Oe("res",!1),ne==null||ne.dispose(),ne=null,yu=null,r&&kt(T("Tebrikler! Artık kupa ligindesin.","Well done! You are now in the trophy league.")),S0();const p=l.road.find(x=>x.card)||(l.steps||[]).find(x=>x.card);p&&setTimeout(()=>Su(p.card),400)},I("resRe")&&(I("resRe").onclick=async()=>{I("resRe").disabled=!0,await Nn.maybeInter();const m=l.road.find(p=>p.card);I("resGo").onclick({re:1}),m||setTimeout(()=>aa(o?"practice":"ranked"),60)}),Ri=null,document.body.classList.remove("cine"),Oe("res"),Oe("hud",!1)},i.why==="fort"?3100:2600)}I("pauseBtn").onclick=()=>{!ne||ne.over||(ne.opts.paused=!0,Ls=!0,Oe("pause"),se.play("click"))};I("resumeBtn").onclick=()=>{Ls=!1,ne.opts.paused=il,Oe("pause",!1)};I("quitBtn").onclick=()=>{Ls=!1,ne.opts.paused=!1,Oe("pause",!1),ne.finish(1,"surrender")};const X0=()=>{ln==="battle"&&ne&&!ne.over&&!Ls&&I("pause").classList.contains("off")&&(ne.opts.paused=!0,Ls=!0,Oe("pause"))};document.addEventListener("visibilitychange",()=>{document.hidden&&X0()});function q0(){var i,e;return I("ask").classList.contains("off")?I("pause").classList.contains("off")?I("res").classList.contains("off")?ln==="battle"&&ne&&!ne.over?Ht?(Ht=null,eo(!1),ci.visible=!1,!0):(X0(),se.play("click"),!0):ln==="home"&&I("home").scrollTop>40?(I("home").scrollTo({top:0,behavior:"smooth"}),!0):!1:((e=I("resGo"))==null||e.click(),!0):(I("resumeBtn").click(),!0):((i=I("askClose")||I("lgGet"))==null||i.click(),!0)}var jf,Yf,Zf,Jf;try{const i=(Yf=(jf=window.Capacitor)==null?void 0:jf.Plugins)==null?void 0:Yf.App;i&&((Jf=(Zf=window.Capacitor).isNativePlatform)!=null&&Jf.call(Zf))&&i.addListener("backButton",()=>{q0()||i.exitApp()})}catch{}I("pSet").onclick=()=>N0();let Ls=!1;const uS=new Qp,si={t:0,n:0,black:0,px:new Uint8Array(4)};function dS(){const i=performance.now();if(si.n>=20||i-si.t<1500||ln==="loading")return;si.t=i,si.n++;const e=dn.getContext(),t=e.drawingBufferWidth,n=e.drawingBufferHeight;let s=0,r=0;for(let a=1;a<=3;a++)for(let o=1;o<=4;o++)e.readPixels(Math.floor(t*a/4),Math.floor(n*(.25+o*.1)),1,1,e.RGBA,e.UNSIGNED_BYTE,si.px),r++,si.px[0]+si.px[1]+si.px[2]<6&&s++;if(si.black=s>=r-1?si.black+1:0,si.black>=2){In=null,document.documentElement.classList.remove("post");try{localStorage.setItem("rl_gfx","low")}catch{}kt(T("Görüntü sorunu algılandı; grafik kalitesi Düşük’e alındı.","Display issue detected; graphics set to Low."))}}const xl=dn.getPixelRatio(),qf=Math.min(xl,1),jt={last:0,sum:0,n:0,t:0,good:0,slowAtMin:0,pr:xl};function Kf(i){jt.pr=i,dn.setPixelRatio(i),In==null||In.setPixelRatio(i),Gt.setScale(dn,Jt)}function fS(i){const e=i-jt.last;if(jt.last=i,document.hidden||ln==="loading"||e>100||e<=0||(jt.sum+=e,jt.n++,jt.t+=e,jt.t<2e3))return;const t=jt.sum/jt.n;jt.sum=jt.n=jt.t=0,t>25?(jt.good=0,jt.pr>qf+.01?Kf(Math.max(qf,+(jt.pr*.85).toFixed(2))):Ui&&Ui.enabled&&++jt.slowAtMin>=2&&(Ui.enabled=!1)):t<17.5?++jt.good>=3&&jt.pr<xl-.01&&(jt.good=0,Kf(Math.min(xl,+(jt.pr+.1).toFixed(2)))):jt.good=0}let pS=0;function K0(i=0){var t;if(requestAnimationFrame(K0),fS(i),ln==="home"&&I("home").scrollTop>innerHeight*.55&&(pS^=1))return;let e=Math.min(.05,uS.getDelta());if(Mr+=e,ln==="battle"&&ne){if(!Ls){yu.update(e),cS(e);let n=1;if(Ri){Ri.t+=e,n=Xf(Ri.t);const r=Ri;if(r.booms<4&&r.t>.35+r.booms*.38){r.booms++;const a=r.pos.clone().add(new A((Math.random()-.5)*5,1+Math.random()*3,(Math.random()-.5)*4));Gt.explosion(a,.9+Math.random()*.5,r.win?16756816:16736320),Xt=Math.max(Xt,.6)}if(Cn){const a=n<1?1:0;Cn.uniforms.uSat.value=a?.82:1.12,Cn.uniforms.uVig.value=a?.6:.32,Ui.strength=a?.7:ml}r.t>2.8&&(Ri=null,document.body.classList.remove("cine"),Cn&&(Cn.uniforms.uSat.value=1.12,Cn.uniforms.uVig.value=.32,Ui.strength=ml))}Ph-=e;const s=(Rh>0?e*.12:e)*n;Rh-=e,ne.update(s,Jt),rS(),oS(e)}if(ne){q2(e);let n=0;for(const c of ne.units)c.alive&&c.target&&n++;se.setIntensity(Math.min(1,n/10+(ne.surgeT[0]>0||ne.surgeT[1]>0?.3:0)+(ne.time<30?.3:0))),yf(Ps,Mr,ne.riftOwner,-ne.riftK,0,ne.surgeT[0]>0||ne.surgeT[1]>0),Ab(Ps,window.__fakeUnits||ne.units,Mr),Xt=Math.max(0,Xt-e*2.2);const s=Xt*Xt*.9;let r=Gs.x,a=Gs.y,o=Gs.z,l=Ea;if(qn){qn.t+=e;const c=qn.pos,h=c.z>0?1:-1,u=qn.unit,d=1.35;let f=Gs.x,g=Gs.y,v=Gs.z,m=Ea.x,p=Ea.y,x=Ea.z,y=qn.t;if(u){const _=u.pos,P=1-Math.pow(1-Math.min(1,qn.t/.35),3),E=_.z<c.z?-1:1,R=_.x+3,L=3.6,S=_.z+6.8*E,b=_.x,k=1.4,B=_.z-.8*E;qn.t<d&&(r=Zt.lerp(f,R,P),a=Zt.lerp(g,L,P),o=Zt.lerp(v,S,P),l=Ir.set(Zt.lerp(m,b,P),Zt.lerp(p,k,P),Zt.lerp(x,B,P)).clone()),f=R,g=L,v=S,m=b,p=k,x=B,y=qn.t-d}if(!u||qn.t>=d){const _=1-Math.pow(1-Math.min(1,y/1.6),3);r=Zt.lerp(f,c.x+6,_),a=Zt.lerp(g,13,_),o=Zt.lerp(v,c.z+17*(h>0?1:.9),_),l=Ir.set(Zt.lerp(m,c.x,_),Zt.lerp(p,2,_),Zt.lerp(x,c.z,_)).clone()}}Jt.position.set(r+(Math.random()-.5)*s,a+(Math.random()-.5)*s,o+(Math.random()-.5)*s),Jt.lookAt(l),un&&((t=Qr[un.i])!=null&&t.k)&&$0(Qr[un.i].k)}}else{yf(Ps,Mr,-1,0,0,!1),C2(e),Cn&&(Cn.uniforms.uSat.value=1.28,Cn.uniforms.uCon.value=1.1,Ui.threshold=.97,Ui.strength=.3);const n=Math.sin(Mr*.22)*1.1,s=innerHeight>innerWidth;Jt.fov=s?40:34,Jt.updateProjectionMatrix(),Jt.position.set(n,3.1+Math.sin(Mr*.31)*.15,s?21:19),Jt.lookAt(n*.25,1.9,5),Jt.setViewOffset(innerWidth,innerHeight,0,innerHeight*.2,innerWidth,innerHeight),Bt.fog.near=70,Bt.fog.far=190;for(const r of $s)for(const a of r.fires)Math.random()<.4&&Gt.fire(r.worldPt(a),1,.55,1.4)}for(const n of Pa){n.t+=e;const s=n.t/.75;n.u.uT.value=n.t,n.u.uO.value=Math.max(0,1-s*s),n.m.scale.x=n.m.scale.z=n.r*(1-s*.7),n.ru.scale.setScalar(n.r*(1.15+s*.5)),n.ru.rotation.y+=e*2.2,s>=1&&(Bt.remove(n.m,n.ru),n.m.material.dispose(),n.ru.material.dispose(),n.dead=!0)}for(let n=Pa.length-1;n>=0;n--)Pa[n].dead&&Pa.splice(n,1);for(const n of Ra)n.t+=e,n.m.material.opacity=Math.max(0,1-n.t/.25),n.t>.25&&(Bt.remove(n.m),n.m.geometry.dispose(),n.dead=!0);for(let n=Ra.length-1;n>=0;n--)Ra[n].dead&&Ra.splice(n,1);if(Gt.update(Ri?e*Math.max(.35,Xf(Ri.t)):e),se.listener(0,8,1,0,60),In?(In.render(),dS()):dn.render(Bt,Jt),ln==="battle"&&ne&&!ne.opts.tutorial){const n=performance.now();Jn.capture(dn.domElement,n,jt.slowAtMin>0),Jn.tick(n)}}K0();S2().catch(i=>{console.error(i),I("loadTxt").textContent="Hata: "+i.message});window.__rl={Battle:f0,Foe:p0,scene:Bt,ARE:Ps,fx:Gt,Replay:Jn,Announcer:en,get battle(){return ne},Meta:re,camera:Jt,startMatch:aa,get state(){return ln},tutNext:Ur,toScreen:Zr};
