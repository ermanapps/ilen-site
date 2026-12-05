(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const eh="170",kp=0,Qh=1,Fp=2,Qf=1,ed=2,Ii=3,Oi=0,Mn=1,yn=2,ki=0,Es=1,Fn=2,eu=3,tu=4,Op=5,Ms=100,Bp=101,zp=102,Hp=103,Gp=104,Vp=200,Wp=201,Xp=202,$p=203,Zl=204,Jl=205,qp=206,Yp=207,Kp=208,jp=209,Zp=210,Jp=211,Qp=212,em=213,tm=214,Ql=0,ec=1,tc=2,ur=3,nc=4,ic=5,sc=6,rc=7,td=0,nm=1,im=2,is=0,nd=1,id=2,sd=3,Ho=4,sm=5,rd=6,ad=7,nu="attached",rm="detached",od=300,fr=301,dr=302,ac=303,oc=304,Go=306,pr=1e3,es=1001,Ro=1002,bn=1003,ld=1004,na=1005,kn=1006,_o=1007,Ni=1008,Bi=1009,cd=1010,hd=1011,va=1012,th=1013,Cs=1014,ri=1015,mi=1016,nh=1017,ih=1018,mr=1020,ud=35902,fd=1021,dd=1022,jn=1023,pd=1024,md=1025,ar=1026,gr=1027,sh=1028,rh=1029,gd=1030,ah=1031,oh=1033,xo=33776,yo=33777,Mo=33778,bo=33779,lc=35840,cc=35841,hc=35842,uc=35843,fc=36196,dc=37492,pc=37496,mc=37808,gc=37809,vc=37810,_c=37811,xc=37812,yc=37813,Mc=37814,bc=37815,Sc=37816,wc=37817,Tc=37818,Ec=37819,Ac=37820,Rc=37821,So=36492,Cc=36494,Pc=36495,vd=36283,Ic=36284,Lc=36285,Dc=36286,lh=2200,am=2201,om=2202,_a=2300,xa=2301,Qo=2302,er=2400,tr=2401,Co=2402,ch=2500,lm=2501,cm=0,_d=1,Nc=2,hm=3200,um=3201,xd=0,fm=1,Qi="",Vt="srgb",Sn="srgb-linear",Vo="linear",xt="srgb",Ns=7680,iu=519,dm=512,pm=513,mm=514,yd=515,gm=516,vm=517,_m=518,xm=519,Uc=35044,su="300 es",Ui=2e3,Po=2001;class Is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ru=1234567;const fa=Math.PI/180,vr=180/Math.PI;function oi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function hh(i,e){return(i%e+e)%e}function ym(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Mm(i,e,t){return i!==e?(t-i)/(e-i):0}function da(i,e,t){return(1-t)*i+t*e}function bm(i,e,t,n){return da(i,e,1-Math.exp(-t*n))}function Sm(i,e=1){return e-Math.abs(hh(i,e*2)-e)}function wm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Em(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Am(i,e){return i+Math.random()*(e-i)}function Rm(i){return i*(.5-Math.random())}function Cm(i){i!==void 0&&(ru=i);let e=ru+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pm(i){return i*fa}function Im(i){return i*vr}function Lm(i){return(i&i-1)===0&&i!==0}function Dm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Um(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const un={DEG2RAD:fa,RAD2DEG:vr,generateUUID:oi,clamp:Jt,euclideanModulo:hh,mapLinear:ym,inverseLerp:Mm,lerp:da,damp:bm,pingpong:Sm,smoothstep:wm,smootherstep:Tm,randInt:Em,randFloat:Am,randFloatSpread:Rm,seededRandom:Cm,degToRad:Pm,radToDeg:Im,isPowerOfTwo:Lm,ceilPowerOfTwo:Dm,floorPowerOfTwo:Nm,setQuaternionFromProperEuler:Um,normalize:yt,denormalize:si};class ie{constructor(e=0,t=0){ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,t,n,s,r,a,o,l,c){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],y=s[4],x=s[7],P=s[2],A=s[5],R=s[8];return r[0]=a*v+o*_+l*P,r[3]=a*m+o*y+l*A,r[6]=a*p+o*x+l*R,r[1]=c*v+h*_+u*P,r[4]=c*m+h*y+u*A,r[7]=c*p+h*x+u*R,r[2]=f*v+d*_+g*P,r[5]=f*m+d*y+g*A,r[8]=f*p+d*x+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(el.makeScale(e,t)),this}rotate(e){return this.premultiply(el.makeRotation(-e)),this}translate(e,t){return this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const el=new Ye;function Md(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function km(){const i=ya("canvas");return i.style.display="block",i}const au={};function ia(i){i in au||(au[i]=!0,console.warn(i))}function Fm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Om(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bm(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const nt={enabled:!0,workingColorSpace:Sn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===xt&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===xt&&(i.r=or(i.r),i.g=or(i.g),i.b=or(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qi?Vo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ou=[.64,.33,.3,.6,.15,.06],lu=[.2126,.7152,.0722],cu=[.3127,.329],hu=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[Sn]:{primaries:ou,whitePoint:cu,transfer:Vo,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:lu,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:ou,whitePoint:cu,transfer:xt,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:lu,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}});let Us;class zm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Us===void 0&&(Us=ya("canvas")),Us.width=e.width,Us.height=e.height;const n=Us.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Us}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ya("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Hm=0;class bd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tl(s[a].image)):r.push(tl(s[a]))}else r=tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gm=0;class Qt extends Is{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=es,s=es,r=kn,a=Ni,o=jn,l=Bi,c=Qt.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=oi(),this.name="",this.source=new bd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pr:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pr:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=od;Qt.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,n=0,s=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(d+1)/2,P=(p+1)/2,A=(h+f)/4,R=(u+v)/4,C=(g+m)/4;return y>x&&y>P?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=R/n):x>P?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=C/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=R/r,s=C/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vm extends Is{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Qt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new bd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zn extends Vm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Sd extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wm extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class An{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const P=Math.sqrt(y),A=Math.atan2(P,p*_);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}const x=o*_;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+v*x,m===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(e=0,t=0,n=0){T.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nl.copy(this).projectOnVector(e),this.sub(nl)}reflect(e){return this.sub(nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nl=new T,fu=new An;class vi{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(e.matrixWorld),this.union(Da)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),Na.subVectors(this.max,zr),ks.subVectors(e.a,zr),Fs.subVectors(e.b,zr),Os.subVectors(e.c,zr),Wi.subVectors(Fs,ks),Xi.subVectors(Os,Fs),hs.subVectors(ks,Os);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-hs.z,hs.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,hs.z,0,-hs.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-hs.y,hs.x,0];return!il(t,ks,Fs,Os,Na)||(t=[1,0,0,0,1,0,0,0,1],!il(t,ks,Fs,Os,Na))?!1:(Ua.crossVectors(Wi,Xi),t=[Ua.x,Ua.y,Ua.z],il(t,ks,Fs,Os,Na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const wi=[new T,new T,new T,new T,new T,new T,new T,new T],ei=new T,Da=new vi,ks=new T,Fs=new T,Os=new T,Wi=new T,Xi=new T,hs=new T,zr=new T,Na=new T,Ua=new T,us=new T;function il(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);const o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Xm=new vi,Hr=new T,sl=new T;class _i{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Xm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);const t=Hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(sl)),this.expandByPoint(Hr.copy(e.center).sub(sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ti=new T,rl=new T,ka=new T,$i=new T,al=new T,Fa=new T,ol=new T;class Ra{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rl.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(rl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ka),o=$i.dot(this.direction),l=-$i.dot(ka),c=$i.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rl).addScaledVector(ka,f),d}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);const n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,r){al.subVectors(t,e),Fa.subVectors(n,e),ol.crossVectors(al,Fa);let a=this.direction.dot(ol),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$i.subVectors(this.origin,e);const l=o*this.direction.dot(Fa.crossVectors($i,Fa));if(l<0)return null;const c=o*this.direction.dot(al.cross($i));if(c<0||l+c>a)return null;const h=-o*$i.dot(ol);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Be{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,g,v,m){Be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Be().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),a=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){const f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($m,e,qm)}lookAt(e,t,n){const s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),qi.crossVectors(n,In),qi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),qi.crossVectors(n,In)),qi.normalize(),Oa.crossVectors(In,qi),s[0]=qi.x,s[4]=Oa.x,s[8]=In.x,s[1]=qi.y,s[5]=Oa.y,s[9]=In.y,s[2]=qi.z,s[6]=Oa.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],y=n[7],x=n[11],P=n[15],A=s[0],R=s[4],C=s[8],w=s[12],b=s[1],I=s[5],z=s[9],O=s[13],$=s[2],K=s[6],q=s[10],Q=s[14],V=s[3],ce=s[7],_e=s[11],Ie=s[15];return r[0]=a*A+o*b+l*$+c*V,r[4]=a*R+o*I+l*K+c*ce,r[8]=a*C+o*z+l*q+c*_e,r[12]=a*w+o*O+l*Q+c*Ie,r[1]=h*A+u*b+f*$+d*V,r[5]=h*R+u*I+f*K+d*ce,r[9]=h*C+u*z+f*q+d*_e,r[13]=h*w+u*O+f*Q+d*Ie,r[2]=g*A+v*b+m*$+p*V,r[6]=g*R+v*I+m*K+p*ce,r[10]=g*C+v*z+m*q+p*_e,r[14]=g*w+v*O+m*Q+p*Ie,r[3]=_*A+y*b+x*$+P*V,r[7]=_*R+y*I+x*K+P*ce,r[11]=_*C+y*z+x*q+P*_e,r[15]=_*w+y*O+x*Q+P*Ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+v*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,y=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,x=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,P=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,A=t*_+n*y+s*x+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=_*R,e[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*R,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*R,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*R,e[4]=y*R,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*R,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*R,e[8]=x*R,e[9]=(g*u*r-h*v*r-g*n*d+t*v*d+h*n*p-t*u*p)*R,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*p+t*o*p)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*R,e[12]=P*R,e[13]=(h*v*s-g*u*s+g*n*f-t*v*f-h*n*m+t*u*m)*R,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,_=l*c,y=l*h,x=l*u,P=n.x,A=n.y,R=n.z;return s[0]=(1-(v+p))*P,s[1]=(d+x)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(d-x)*A,s[5]=(1-(f+p))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(g+y)*R,s[9]=(m-_)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Bs.set(s[0],s[1],s[2]).length();const a=Bs.set(s[4],s[5],s[6]).length(),o=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);const c=1/r,h=1/a,u=1/o;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Ui){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let d,g;if(o===Ui)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Po)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ui){const l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,d=(n+s)*h;let g,v;if(o===Ui)g=(a+r)*u,v=-2*u;else if(o===Po)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Bs=new T,ti=new Be,$m=new T(0,0,0),qm=new T(1,1,1),qi=new T,Oa=new T,In=new T,du=new Be,pu=new An;class ci{constructor(e=0,t=0,n=0,s=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pu.setFromEuler(this),this.setFromQuaternion(pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class uh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ym=0;const mu=new T,zs=new An,Ei=new Be,Ba=new T,Gr=new T,Km=new T,jm=new An,gu=new T(1,0,0),vu=new T(0,1,0),_u=new T(0,0,1),xu={type:"added"},Zm={type:"removed"},Hs={type:"childadded",child:null},ll={type:"childremoved",child:null};class Ct extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new T,t=new ci,n=new An,s=new T(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ye}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(gu,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(_u,e)}translateOnAxis(e,t){return mu.copy(e).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gu,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(_u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ba.copy(e):Ba.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Gr,Ba,this.up):Ei.lookAt(Ba,Gr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Ei),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zm),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,Km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Ct.DEFAULT_UP=new T(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ni=new T,Ai=new T,cl=new T,Ri=new T,Gs=new T,Vs=new T,yu=new T,hl=new T,ul=new T,fl=new T,dl=new ft,pl=new ft,ml=new ft;class Yn{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),Ai.subVectors(n,t),cl.subVectors(e,t);const a=ni.dot(ni),o=ni.dot(Ai),l=ni.dot(cl),c=Ai.dot(Ai),h=Ai.dot(cl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return dl.setScalar(0),pl.setScalar(0),ml.setScalar(0),dl.fromBufferAttribute(e,t),pl.fromBufferAttribute(e,n),ml.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(dl,r.x),a.addScaledVector(pl,r.y),a.addScaledVector(ml,r.z),a}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),Ai.subVectors(e,t),ni.cross(Ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ni.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Yn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Gs.subVectors(s,n),Vs.subVectors(r,n),hl.subVectors(e,n);const l=Gs.dot(hl),c=Vs.dot(hl);if(l<=0&&c<=0)return t.copy(n);ul.subVectors(e,s);const h=Gs.dot(ul),u=Vs.dot(ul);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Gs,a);fl.subVectors(e,r);const d=Gs.dot(fl),g=Vs.dot(fl);if(g>=0&&d<=g)return t.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Vs,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return yu.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(yu,o);const p=1/(m+v+f);return a=v*p,o=f*p,t.copy(n).addScaledVector(Gs,a).addScaledVector(Vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},za={h:0,s:0,l:0};function gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=hh(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gl(a,r,e+1/3),this.g=gl(a,r,e),this.b=gl(a,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const n=wd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return nt.fromWorkingColorSpace(hn.copy(this),e),Math.round(Jt(hn.r*255,0,255))*65536+Math.round(Jt(hn.g*255,0,255))*256+Math.round(Jt(hn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(hn.copy(this),t);const n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Vt){nt.fromWorkingColorSpace(hn.copy(this),e);const t=hn.r,n=hn.g,s=hn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(za);const n=da(Yi.h,za.h,t),s=da(Yi.s,za.s,t),r=da(Yi.l,za.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new fe;fe.NAMES=wd;let Jm=0;class li extends Is{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=oi(),this.name="",this.blending=Es,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=Jl,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zl&&(n.blendSrc=this.blendSrc),this.blendDst!==Jl&&(n.blendDst=this.blendDst),this.blendEquation!==Ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ot extends li{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xt=new T,Ha=new ie;class Bt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uc,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uc&&(e.usage=this.usage),e}}class Td extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ed extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ot extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Qm=0;const Vn=new Be,vl=new Ct,Ws=new T,Ln=new vi,Vr=new vi,sn=new T;class Ut extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Md(e)?Ed:Td)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return vl.lookAt(e),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){const n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Ln.min,Vr.min),Ln.expandByPoint(sn),sn.addVectors(Ln.max,Vr.max),Ln.expandByPoint(sn)):(Ln.expandByPoint(Vr.min),Ln.expandByPoint(Vr.max))}Ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)sn.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(e,c),sn.add(Ws)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new T,l[C]=new T;const c=new T,h=new T,u=new T,f=new ie,d=new ie,g=new ie,v=new T,m=new T;function p(C,w,b){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),o[C].add(v),o[w].add(v),o[b].add(v),l[C].add(m),l[w].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,w=_.length;C<w;++C){const b=_[C],I=b.start,z=b.count;for(let O=I,$=I+z;O<$;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const y=new T,x=new T,P=new T,A=new T;function R(C){P.fromBufferAttribute(s,C),A.copy(P);const w=o[C];y.copy(w),y.sub(P.multiplyScalar(P.dot(w))).normalize(),x.crossVectors(A,w);const I=x.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,I)}for(let C=0,w=_.length;C<w;++C){const b=_[C],I=b.start,z=b.count;for(let O=I,$=I+z;O<$;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new T,r=new T,a=new T,o=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Bt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mu=new Be,fs=new Ra,Ga=new _i,bu=new T,Va=new T,Wa=new T,Xa=new T,_l=new T,$a=new T,Su=new T,qa=new T;class Pe extends Ct{constructor(e=new Ut,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){$a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(_l.fromBufferAttribute(u,e),a?$a.addScaledVector(_l,h):$a.addScaledVector(_l.sub(t),h))}t.add($a)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(Ga.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Ga,bu)===null||fs.origin.distanceToSquared(bu)>(e.far-e.near)**2))&&(Mu.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Mu),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,P=y;x<P;x+=3){const A=o.getX(x),R=o.getX(x+1),C=o.getX(x+2);s=Ya(this,p,e,n,c,h,u,A,R,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=Ya(this,a,e,n,c,h,u,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,P=y;x<P;x+=3){const A=x,R=x+1,C=x+2;s=Ya(this,p,e,n,c,h,u,A,R,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=m,y=m+1,x=m+2;s=Ya(this,a,e,n,c,h,u,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function e0(i,e,t,n,s,r,a,o){let l;if(e.side===Mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Oi,o),l===null)return null;qa.copy(o),qa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(qa);return c<t.near||c>t.far?null:{distance:c,point:qa.clone(),object:i}}function Ya(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Va),i.getVertexPosition(l,Wa),i.getVertexPosition(c,Xa);const h=e0(i,e,t,n,Va,Wa,Xa,Su);if(h){const u=new T;Yn.getBarycoord(Su,Va,Wa,Xa,u),s&&(h.uv=Yn.getInterpolatedAttribute(s,o,l,c,u,new ie)),r&&(h.uv1=Yn.getInterpolatedAttribute(r,o,l,c,u,new ie)),a&&(h.normal=Yn.getInterpolatedAttribute(a,o,l,c,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new T,materialIndex:0};Yn.getNormal(Va,Wa,Xa,f.normal),h.face=f,h.barycoord=u}return h}class Mt extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function g(v,m,p,_,y,x,P,A,R,C,w){const b=x/R,I=P/C,z=x/2,O=P/2,$=A/2,K=R+1,q=C+1;let Q=0,V=0;const ce=new T;for(let _e=0;_e<q;_e++){const Ie=_e*I-O;for(let se=0;se<K;se++){const Ae=se*b-z;ce[v]=Ae*_,ce[m]=Ie*y,ce[p]=$,c.push(ce.x,ce.y,ce.z),ce[v]=0,ce[m]=0,ce[p]=A>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(se/R),u.push(1-_e/C),Q+=1}}for(let _e=0;_e<C;_e++)for(let Ie=0;Ie<R;Ie++){const se=f+Ie+K*_e,Ae=f+Ie+K*(_e+1),G=f+(Ie+1)+K*(_e+1),J=f+(Ie+1)+K*_e;l.push(se,Ae,J),l.push(Ae,G,J),V+=6}o.addGroup(d,V,w),d+=V,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _r(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function _n(i){const e={};for(let t=0;t<i.length;t++){const n=_r(i[t]);for(const s in n)e[s]=n[s]}return e}function t0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ad(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const xr={clone:_r,merge:_n};var n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yt extends li{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=t0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Rd extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ki=new T,wu=new ie,Tu=new ie;class fn extends Rd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Tu),t.subVectors(Tu,wu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(fa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Xs=-90,$s=1;class s0 extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(Xs,$s,e,t);s.layers=this.layers,this.add(s);const r=new fn(Xs,$s,e,t);r.layers=this.layers,this.add(r);const a=new fn(Xs,$s,e,t);a.layers=this.layers,this.add(a);const o=new fn(Xs,$s,e,t);o.layers=this.layers,this.add(o);const l=new fn(Xs,$s,e,t);l.layers=this.layers,this.add(l);const c=new fn(Xs,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Cd extends Qt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:fr,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class r0 extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Cd(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mt(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:ki});r.uniforms.tEquirect.value=t;const a=new Pe(s,r),o=t.minFilter;return t.minFilter===Ni&&(t.minFilter=kn),new s0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const xl=new T,a0=new T,o0=new Ye;class Ji{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=xl.subVectors(n,t).cross(a0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(xl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||o0.getNormalMatrix(e),s=this.coplanarPoint(xl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ds=new _i,Ka=new T;class fh{constructor(e=new Ji,t=new Ji,n=new Ji,s=new Ji,r=new Ji,a=new Ji){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ui){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],y=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-d,x-p).normalize(),n[1].setComponents(l+r,f+c,m+d,x+p).normalize(),n[2].setComponents(l+a,f+h,m+g,x+_).normalize(),n[3].setComponents(l-a,f-h,m-g,x-_).normalize(),n[4].setComponents(l-o,f-u,m-v,x-y).normalize(),t===Ui)n[5].setComponents(l+o,f+u,m+v,x+y).normalize();else if(t===Po)n[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Pd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function l0(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class zn extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const _=p*f-a;for(let y=0;y<c;y++){const x=y*u-r;g.push(x,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const y=_+c*p,x=_+c*(p+1),P=_+1+c*(p+1),A=_+1+c*p;d.push(y,x,A),d.push(x,P,A)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zn(e.width,e.height,e.widthSegments,e.heightSegments)}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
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
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v0=`#ifdef USE_BATCHING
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
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L0=`#define PI 3.141592653589793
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
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,N0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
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
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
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
#endif`,og=`struct PhysicalMaterial {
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
}`,lg=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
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
#endif`,Lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ev=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#ifdef USE_TRANSMISSION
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cv=`uniform sampler2D t2D;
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`#include <common>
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
}`,mv=`#if DEPTH_PACKING == 3200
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
}`,gv=`#define DISTANCE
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
}`,vv=`#define DISTANCE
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`uniform float scale;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,Sv=`uniform vec3 diffuse;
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
}`,wv=`#define LAMBERT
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
}`,Tv=`#define LAMBERT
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
}`,Ev=`#define MATCAP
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
}`,Av=`#define MATCAP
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define NORMAL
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
}`,Pv=`#define PHONG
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
}`,Iv=`#define PHONG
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
}`,Lv=`#define STANDARD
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
}`,Dv=`#define STANDARD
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
}`,Nv=`#define TOON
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
}`,Uv=`#define TOON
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
}`,kv=`uniform float size;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#include <common>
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
}`,Bv=`uniform vec3 color;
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
}`,zv=`uniform float rotation;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:c0,alphahash_pars_fragment:h0,alphamap_fragment:u0,alphamap_pars_fragment:f0,alphatest_fragment:d0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:v0,batching_vertex:_0,begin_vertex:x0,beginnormal_vertex:y0,bsdfs:M0,iridescence_fragment:b0,bumpmap_pars_fragment:S0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:P0,color_vertex:I0,common:L0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:N0,displacementmap_pars_vertex:U0,displacementmap_vertex:k0,emissivemap_fragment:F0,emissivemap_pars_fragment:O0,colorspace_fragment:B0,colorspace_pars_fragment:z0,envmap_fragment:H0,envmap_common_pars_fragment:G0,envmap_pars_fragment:V0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:tg,envmap_vertex:X0,fog_vertex:$0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:K0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:Z0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:Q0,lights_pars_begin:eg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:ag,lights_physical_pars_fragment:og,lights_fragment_begin:lg,lights_fragment_maps:cg,lights_fragment_end:hg,logdepthbuf_fragment:ug,logdepthbuf_pars_fragment:fg,logdepthbuf_pars_vertex:dg,logdepthbuf_vertex:pg,map_fragment:mg,map_pars_fragment:gg,map_particle_fragment:vg,map_particle_pars_fragment:_g,metalnessmap_fragment:xg,metalnessmap_pars_fragment:yg,morphinstance_vertex:Mg,morphcolor_vertex:bg,morphnormal_vertex:Sg,morphtarget_pars_vertex:wg,morphtarget_vertex:Tg,normal_fragment_begin:Eg,normal_fragment_maps:Ag,normal_pars_fragment:Rg,normal_pars_vertex:Cg,normal_vertex:Pg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Lg,clearcoat_normal_fragment_maps:Dg,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Ug,opaque_fragment:kg,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:Bg,dithering_fragment:zg,dithering_pars_fragment:Hg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Wg,shadowmap_pars_vertex:Xg,shadowmap_vertex:$g,shadowmask_pars_fragment:qg,skinbase_vertex:Yg,skinning_pars_vertex:Kg,skinning_vertex:jg,skinnormal_vertex:Zg,specularmap_fragment:Jg,specularmap_pars_fragment:Qg,tonemapping_fragment:ev,tonemapping_pars_fragment:tv,transmission_fragment:nv,transmission_pars_fragment:iv,uv_pars_fragment:sv,uv_pars_vertex:rv,uv_vertex:av,worldpos_vertex:ov,background_vert:lv,background_frag:cv,backgroundCube_vert:hv,backgroundCube_frag:uv,cube_vert:fv,cube_frag:dv,depth_vert:pv,depth_frag:mv,distanceRGBA_vert:gv,distanceRGBA_frag:vv,equirect_vert:_v,equirect_frag:xv,linedashed_vert:yv,linedashed_frag:Mv,meshbasic_vert:bv,meshbasic_frag:Sv,meshlambert_vert:wv,meshlambert_frag:Tv,meshmatcap_vert:Ev,meshmatcap_frag:Av,meshnormal_vert:Rv,meshnormal_frag:Cv,meshphong_vert:Pv,meshphong_frag:Iv,meshphysical_vert:Lv,meshphysical_frag:Dv,meshtoon_vert:Nv,meshtoon_frag:Uv,points_vert:kv,points_frag:Fv,shadow_vert:Ov,shadow_frag:Bv,sprite_vert:zv,sprite_frag:Hv},le={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ui={basic:{uniforms:_n([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:_n([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new fe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:_n([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:_n([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:_n([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new fe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:_n([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:_n([le.points,le.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:_n([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:_n([le.common,le.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:_n([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:_n([le.sprite,le.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:_n([le.common,le.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:_n([le.lights,le.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};ui.physical={uniforms:_n([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const ja={r:0,b:0,g:0},ps=new ci,Gv=new Be;function Vv(i,e,t,n,s,r,a){const o=new fe(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function v(_){let y=!1;const x=g(_);x===null?p(o,l):x&&x.isColor&&(p(x,1),y=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===Go)?(h===void 0&&(h=new Pe(new Mt(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:_r(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ps.copy(y.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(ps)),h.material.toneMapped=nt.getTransfer(x.colorSpace)!==xt,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Pe(new zn(2,2),new Yt({name:"BackgroundMaterial",uniforms:_r(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=nt.getTransfer(x.colorSpace)!==xt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(ja,Ad(i)),n.buffers.color.setClear(ja.r,ja.g,ja.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:m}}function Wv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(b,I,z,O,$){let K=!1;const q=u(O,z,I);r!==q&&(r=q,c(r.object)),K=d(b,O,z,$),K&&g(b,O,z,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,x(b,I,z,O),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,I,z){const O=z.wireframe===!0;let $=n[b.id];$===void 0&&($={},n[b.id]=$);let K=$[I.id];K===void 0&&(K={},$[I.id]=K);let q=K[O];return q===void 0&&(q=f(l()),K[O]=q),q}function f(b){const I=[],z=[],O=[];for(let $=0;$<t;$++)I[$]=0,z[$]=0,O[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:O,object:b,attributes:{},index:null}}function d(b,I,z,O){const $=r.attributes,K=I.attributes;let q=0;const Q=z.getAttributes();for(const V in Q)if(Q[V].location>=0){const _e=$[V];let Ie=K[V];if(Ie===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(Ie=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(Ie=b.instanceColor)),_e===void 0||_e.attribute!==Ie||Ie&&_e.data!==Ie.data)return!0;q++}return r.attributesNum!==q||r.index!==O}function g(b,I,z,O){const $={},K=I.attributes;let q=0;const Q=z.getAttributes();for(const V in Q)if(Q[V].location>=0){let _e=K[V];_e===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(_e=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(_e=b.instanceColor));const Ie={};Ie.attribute=_e,_e&&_e.data&&(Ie.data=_e.data),$[V]=Ie,q++}r.attributes=$,r.attributesNum=q,r.index=O}function v(){const b=r.newAttributes;for(let I=0,z=b.length;I<z;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){const z=r.newAttributes,O=r.enabledAttributes,$=r.attributeDivisors;z[b]=1,O[b]===0&&(i.enableVertexAttribArray(b),O[b]=1),$[b]!==I&&(i.vertexAttribDivisor(b,I),$[b]=I)}function _(){const b=r.newAttributes,I=r.enabledAttributes;for(let z=0,O=I.length;z<O;z++)I[z]!==b[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function y(b,I,z,O,$,K,q){q===!0?i.vertexAttribIPointer(b,I,z,$,K):i.vertexAttribPointer(b,I,z,O,$,K)}function x(b,I,z,O){v();const $=O.attributes,K=z.getAttributes(),q=I.defaultAttributeValues;for(const Q in K){const V=K[Q];if(V.location>=0){let ce=$[Q];if(ce===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor)),ce!==void 0){const _e=ce.normalized,Ie=ce.itemSize,se=e.get(ce);if(se===void 0)continue;const Ae=se.buffer,G=se.type,J=se.bytesPerElement,de=G===i.INT||G===i.UNSIGNED_INT||ce.gpuType===th;if(ce.isInterleavedBufferAttribute){const oe=ce.data,De=oe.stride,He=ce.offset;if(oe.isInstancedInterleavedBuffer){for(let Xe=0;Xe<V.locationSize;Xe++)p(V.location+Xe,oe.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Xe=0;Xe<V.locationSize;Xe++)m(V.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let Xe=0;Xe<V.locationSize;Xe++)y(V.location+Xe,Ie/V.locationSize,G,_e,De*J,(He+Ie/V.locationSize*Xe)*J,de)}else{if(ce.isInstancedBufferAttribute){for(let oe=0;oe<V.locationSize;oe++)p(V.location+oe,ce.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let oe=0;oe<V.locationSize;oe++)m(V.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let oe=0;oe<V.locationSize;oe++)y(V.location+oe,Ie/V.locationSize,G,_e,Ie*J,Ie/V.locationSize*oe*J,de)}}else if(q!==void 0){const _e=q[Q];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(V.location,_e);break;case 3:i.vertexAttrib3fv(V.location,_e);break;case 4:i.vertexAttrib4fv(V.location,_e);break;default:i.vertexAttrib1fv(V.location,_e)}}}}_()}function P(){C();for(const b in n){const I=n[b];for(const z in I){const O=I[z];for(const $ in O)h(O[$].object),delete O[$];delete I[z]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;const I=n[b.id];for(const z in I){const O=I[z];for(const $ in O)h(O[$].object),delete O[$];delete I[z]}delete n[b.id]}function R(b){for(const I in n){const z=n[I];if(z[b.id]===void 0)continue;const O=z[b.id];for(const $ in O)h(O[$].object),delete O[$];delete z[b.id]}}function C(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Xv(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $v(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==jn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const C=R===mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Bi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ri&&!C)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:P,maxSamples:A}}function qv(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Ji,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const _=r?0:n,y=_*4;let x=p.clippingState||null;l.value=x,x=h(g,f,y,d);for(let P=0;P!==y;++P)x[P]=t[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=d;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Yv(i){let e=new WeakMap;function t(a,o){return o===ac?a.mapping=fr:o===oc&&(a.mapping=dr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ac||o===oc)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new r0(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Wo extends Rd{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const nr=4,Eu=[.125,.215,.35,.446,.526,.582],bs=20,yl=new Wo,Au=new fe;let Ml=null,bl=0,Sl=0,wl=!1;const vs=(1+Math.sqrt(5))/2,qs=1/vs,Ru=[new T(-vs,qs,0),new T(vs,qs,0),new T(-qs,0,vs),new T(qs,0,vs),new T(0,vs,-qs),new T(0,vs,qs),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class kc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ml,bl,Sl),this._renderer.xr.enabled=wl,e.scissorTest=!1,Za(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fr||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:mi,format:jn,colorSpace:Sn,depthBuffer:!1},s=Cu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kv(r)),this._blurMaterial=jv(r,e,t)}return s}_compileMaterial(e){const t=new Pe(this._lodPlanes[0],e);this._renderer.compile(t,yl)}_sceneToCubeUV(e,t,n,s){const o=new fn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Au),h.toneMapping=is,h.autoClear=!1;const d=new Ot({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),g=new Pe(new Mt,d);let v=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,v=!0):(d.color.copy(Au),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const y=this._cubeSize;Za(s,_*y,p>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===fr||e.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Pe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Za(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,yl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ru[(s-r-1)%Ru.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Pe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*bs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):bs;m>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);const p=[];let _=0;for(let R=0;R<bs;++R){const C=R/v,w=Math.exp(-C*C/2);p.push(w),R===0?_+=w:R<m&&(_+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const x=this._sizeLods[s],P=3*x*(s>y-nr?s-y+nr:0),A=4*(this._cubeSize-x);Za(t,P,A,3*x,2*x),l.setRenderTarget(t),l.render(u,yl)}}function Kv(i){const e=[],t=[],n=[];let s=i;const r=i-nr+1+Eu.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-nr?l=Eu[a-i+nr-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*d),y=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let A=0;A<d;A++){const R=A%3*2/3-1,C=A>2?0:-1,w=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];_.set(w,v*g*A),y.set(f,m*g*A);const b=[A,A,A,A,A,A];x.set(b,p*g*A)}const P=new Ut;P.setAttribute("position",new Bt(_,v)),P.setAttribute("uv",new Bt(y,m)),P.setAttribute("faceIndex",new Bt(x,p)),e.push(P),s>nr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cu(i,e,t){const n=new Zn(i,e,t);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Za(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function jv(i,e,t){const n=new Float32Array(bs),s=new T(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Pu(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Iu(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function dh(){return`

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
	`}function Zv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ac||l===oc,h=l===fr||l===dr;if(c||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new kc(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new kc(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Jv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ia("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qv(i,e,t,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let y=0,x=_.length;y<x;y+=3){const P=_[y+0],A=_[y+1],R=_[y+2];f.push(P,A,A,R,R,P)}}else if(g!==void 0){const _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const P=y+0,A=y+1,R=y+2;f.push(P,A,A,R,R,P)}}else return;const m=new(Md(f)?Ed:Td)(f,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function e_(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*v[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function t_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function n_(i,e,t){const n=new WeakMap,s=new ft;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let b=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let P=o.attributes.position.count*x,A=1;P>e.maxTextureSize&&(A=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const R=new Float32Array(P*A*4*u),C=new Sd(R,P,A,u);C.type=ri,C.needsUpdate=!0;const w=x*4;for(let I=0;I<u;I++){const z=p[I],O=_[I],$=y[I],K=P*A*4*I;for(let q=0;q<z.count;q++){const Q=q*w;g===!0&&(s.fromBufferAttribute(z,q),R[K+Q+0]=s.x,R[K+Q+1]=s.y,R[K+Q+2]=s.z,R[K+Q+3]=0),v===!0&&(s.fromBufferAttribute(O,q),R[K+Q+4]=s.x,R[K+Q+5]=s.y,R[K+Q+6]=s.z,R[K+Q+7]=0),m===!0&&(s.fromBufferAttribute($,q),R[K+Q+8]=s.x,R[K+Q+9]=s.y,R[K+Q+10]=s.z,R[K+Q+11]=$.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new ie(P,A)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function i_(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class Id extends Qt{constructor(e,t,n,s,r,a,o,l,c,h=ar){if(h!==ar&&h!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ar&&(n=Cs),n===void 0&&h===gr&&(n=mr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:bn,this.minFilter=l!==void 0?l:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Ld=new Qt,Lu=new Id(1,1),Dd=new Sd,Nd=new Wm,Ud=new Cd,Du=[],Nu=[],Uu=new Float32Array(16),ku=new Float32Array(9),Fu=new Float32Array(4);function Lr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Du[s];if(r===void 0&&(r=new Float32Array(s),Du[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xo(i,e){let t=Nu[e];t===void 0&&(t=new Int32Array(e),Nu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function s_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function r_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function a_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function o_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function l_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Fu.set(n),i.uniformMatrix2fv(this.addr,!1,Fu),tn(t,n)}}function c_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;ku.set(n),i.uniformMatrix3fv(this.addr,!1,ku),tn(t,n)}}function h_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Uu.set(n),i.uniformMatrix4fv(this.addr,!1,Uu),tn(t,n)}}function u_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function f_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function d_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function p_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function m_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function g_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function v_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function __(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function x_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lu.compareFunction=yd,r=Lu):r=Ld,t.setTexture2D(e||r,s)}function y_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nd,s)}function M_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ud,s)}function b_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dd,s)}function S_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return a_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return v_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return b_}}function w_(i,e){i.uniform1fv(this.addr,e)}function T_(i,e){const t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function E_(i,e){const t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function A_(i,e){const t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function R_(i,e){const t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function C_(i,e){const t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function P_(i,e){const t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function I_(i,e){i.uniform1iv(this.addr,e)}function L_(i,e){i.uniform2iv(this.addr,e)}function D_(i,e){i.uniform3iv(this.addr,e)}function N_(i,e){i.uniform4iv(this.addr,e)}function U_(i,e){i.uniform1uiv(this.addr,e)}function k_(i,e){i.uniform2uiv(this.addr,e)}function F_(i,e){i.uniform3uiv(this.addr,e)}function O_(i,e){i.uniform4uiv(this.addr,e)}function B_(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ld,r[a])}function z_(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Nd,r[a])}function H_(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ud,r[a])}function G_(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Dd,r[a])}function V_(i){switch(i){case 5126:return w_;case 35664:return T_;case 35665:return E_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return U_;case 36294:return k_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return G_}}class W_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=S_(t.type)}}class X_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V_(t.type)}}class $_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Tl=/(\w+)(\])?(\[|\.)?/g;function Ou(i,e){i.seq.push(e),i.map[e.id]=e}function q_(i,e,t){const n=i.name,s=n.length;for(Tl.lastIndex=0;;){const r=Tl.exec(n),a=Tl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ou(t,c===void 0?new W_(o,i,e):new X_(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new $_(o),Ou(t,u)),t=u}}}class wo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);q_(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Bu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Y_=37297;let K_=0;function j_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const zu=new Ye;function Z_(i){nt._getMatrix(zu,nt.workingColorSpace,i);const e=`mat3( ${zu.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Vo:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+j_(i.getShaderSource(e),a)}else return s}function J_(i,e){const t=Z_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Q_(i,e){let t;switch(e){case nd:t="Linear";break;case id:t="Reinhard";break;case sd:t="Cineon";break;case Ho:t="ACESFilmic";break;case rd:t="AgX";break;case ad:t="Neutral";break;case sm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ja=new T;function ex(){nt.getLuminanceCoefficients(Ja);const i=Ja.x.toFixed(4),e=Ja.y.toFixed(4),t=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function nx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ix(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function sa(i){return i!==""}function Gu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fc(i){return i.replace(sx,ax)}const rx=new Map;function ax(i,e){let t=je[e];if(t===void 0){const n=rx.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Fc(t)}const ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(i){return i.replace(ox,lx)}function lx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function cx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ed?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function hx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fr:case dr:e="ENVMAP_TYPE_CUBE";break;case Go:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ux(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case dr:e="ENVMAP_MODE_REFRACTION";break}return e}function fx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case td:e="ENVMAP_BLENDING_MULTIPLY";break;case nm:e="ENVMAP_BLENDING_MIX";break;case im:e="ENVMAP_BLENDING_ADD";break}return e}function dx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function px(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=cx(t),c=hx(t),h=ux(t),u=fx(t),f=dx(t),d=tx(t),g=nx(r),v=s.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sa).join(`
`),p.length>0&&(p+=`
`)):(m=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),p=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==is?"#define TONE_MAPPING":"",t.toneMapping!==is?je.tonemapping_pars_fragment:"",t.toneMapping!==is?Q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,J_("linearToOutputTexel",t.outputColorSpace),ex(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),a=Fc(a),a=Gu(a,t),a=Vu(a,t),o=Fc(o),o=Gu(o,t),o=Vu(o,t),a=Wu(a),o=Wu(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+m+a,x=_+p+o,P=Bu(s,s.VERTEX_SHADER,y),A=Bu(s,s.FRAGMENT_SHADER,x);s.attachShader(v,P),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(I){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(P).trim(),$=s.getShaderInfoLog(A).trim();let K=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,A);else{const Q=Hu(s,P,"vertex"),V=Hu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+Q+`
`+V)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||$==="")&&(q=!1);q&&(I.diagnostics={runnable:K,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(P),s.deleteShader(A),C=new wo(s,v),w=ix(s,v)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Y_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=K_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=A,this}let mx=0;class gx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new vx(e),t.set(e,n)),n}}class vx{constructor(e){this.id=mx++,this.code=e,this.usedTimes=0}}function _x(i,e,t,n,s,r,a){const o=new uh,l=new gx,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,I,z,O){const $=z.fog,K=O.geometry,q=w.isMeshStandardMaterial?z.environment:null,Q=(w.isMeshStandardMaterial?t:e).get(w.envMap||q),V=Q&&Q.mapping===Go?Q.image.height:null,ce=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const _e=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ie=_e!==void 0?_e.length:0;let se=0;K.morphAttributes.position!==void 0&&(se=1),K.morphAttributes.normal!==void 0&&(se=2),K.morphAttributes.color!==void 0&&(se=3);let Ae,G,J,de;if(ce){const vt=ui[ce];Ae=vt.vertexShader,G=vt.fragmentShader}else Ae=w.vertexShader,G=w.fragmentShader,l.update(w),J=l.getVertexShaderID(w),de=l.getFragmentShaderID(w);const oe=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),He=O.isInstancedMesh===!0,Xe=O.isBatchedMesh===!0,It=!!w.map,lt=!!w.matcap,zt=!!Q,k=!!w.aoMap,Hn=!!w.lightMap,st=!!w.bumpMap,rt=!!w.normalMap,ke=!!w.displacementMap,Et=!!w.emissiveMap,Ne=!!w.metalnessMap,E=!!w.roughnessMap,M=w.anisotropy>0,F=w.clearcoat>0,j=w.dispersion>0,ee=w.iridescence>0,Y=w.sheen>0,Re=w.transmission>0,ue=M&&!!w.anisotropyMap,xe=F&&!!w.clearcoatMap,ct=F&&!!w.clearcoatNormalMap,re=F&&!!w.clearcoatRoughnessMap,ye=ee&&!!w.iridescenceMap,Fe=ee&&!!w.iridescenceThicknessMap,Ge=Y&&!!w.sheenColorMap,Me=Y&&!!w.sheenRoughnessMap,at=!!w.specularMap,Ke=!!w.specularColorMap,St=!!w.specularIntensityMap,D=Re&&!!w.transmissionMap,he=Re&&!!w.thicknessMap,W=!!w.gradientMap,Z=!!w.alphaMap,ge=w.alphaTest>0,pe=!!w.alphaHash,$e=!!w.extensions;let kt=is;w.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(kt=i.toneMapping);const ln={shaderID:ce,shaderType:w.type,shaderName:w.name,vertexShader:Ae,fragmentShader:G,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:de,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Xe,batchingColor:Xe&&O._colorsTexture!==null,instancing:He,instancingColor:He&&O.instanceColor!==null,instancingMorph:He&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Sn,alphaToCoverage:!!w.alphaToCoverage,map:It,matcap:lt,envMap:zt,envMapMode:zt&&Q.mapping,envMapCubeUVHeight:V,aoMap:k,lightMap:Hn,bumpMap:st,normalMap:rt,displacementMap:f&&ke,emissiveMap:Et,normalMapObjectSpace:rt&&w.normalMapType===fm,normalMapTangentSpace:rt&&w.normalMapType===xd,metalnessMap:Ne,roughnessMap:E,anisotropy:M,anisotropyMap:ue,clearcoat:F,clearcoatMap:xe,clearcoatNormalMap:ct,clearcoatRoughnessMap:re,dispersion:j,iridescence:ee,iridescenceMap:ye,iridescenceThicknessMap:Fe,sheen:Y,sheenColorMap:Ge,sheenRoughnessMap:Me,specularMap:at,specularColorMap:Ke,specularIntensityMap:St,transmission:Re,transmissionMap:D,thicknessMap:he,gradientMap:W,opaque:w.transparent===!1&&w.blending===Es&&w.alphaToCoverage===!1,alphaMap:Z,alphaTest:ge,alphaHash:pe,combine:w.combine,mapUv:It&&v(w.map.channel),aoMapUv:k&&v(w.aoMap.channel),lightMapUv:Hn&&v(w.lightMap.channel),bumpMapUv:st&&v(w.bumpMap.channel),normalMapUv:rt&&v(w.normalMap.channel),displacementMapUv:ke&&v(w.displacementMap.channel),emissiveMapUv:Et&&v(w.emissiveMap.channel),metalnessMapUv:Ne&&v(w.metalnessMap.channel),roughnessMapUv:E&&v(w.roughnessMap.channel),anisotropyMapUv:ue&&v(w.anisotropyMap.channel),clearcoatMapUv:xe&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ct&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Me&&v(w.sheenRoughnessMap.channel),specularMapUv:at&&v(w.specularMap.channel),specularColorMapUv:Ke&&v(w.specularColorMap.channel),specularIntensityMapUv:St&&v(w.specularIntensityMap.channel),transmissionMapUv:D&&v(w.transmissionMap.channel),thicknessMapUv:he&&v(w.thicknessMap.channel),alphaMapUv:Z&&v(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(rt||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(It||Z),fog:!!$,useFog:w.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:De,skinning:O.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:se,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:It&&w.map.isVideoTexture===!0&&nt.getTransfer(w.map.colorSpace)===xt,decodeVideoTextureEmissive:Et&&w.emissiveMap.isVideoTexture===!0&&nt.getTransfer(w.emissiveMap.colorSpace)===xt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===yn,flipSided:w.side===Mn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:$e&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&w.extensions.multiDraw===!0||Xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ln.vertexUv1s=c.has(1),ln.vertexUv2s=c.has(2),ln.vertexUv3s=c.has(3),c.clear(),ln}function p(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const I in w.defines)b.push(I),b.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(_(b,w),y(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){const b=g[w.type];let I;if(b){const z=ui[b];I=xr.clone(z.uniforms)}else I=w.uniforms;return I}function P(w,b){let I;for(let z=0,O=h.length;z<O;z++){const $=h[z];if($.cacheKey===b){I=$,++I.usedTimes;break}}return I===void 0&&(I=new px(i,b,w,r),h.push(I)),I}function A(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:C}}function xx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function $u(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qu(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||yx),n.length>1&&n.sort(f||$u),s.length>1&&s.sort(f||$u)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Mx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new qu,i.set(n,[a])):s>=r.length?(a=new qu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function bx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new fe};break;case"SpotLight":t={position:new T,direction:new T,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":t={color:new fe,position:new T,halfWidth:new T,halfHeight:new T};break}return i[e.id]=t,t}}}function Sx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let wx=0;function Tx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ex(i){const e=new bx,t=Sx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);const s=new T,r=new Be,a=new Be;function o(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,y=0,x=0,P=0,A=0,R=0;c.sort(Tx);for(let w=0,b=c.length;w<b;w++){const I=c[w],z=I.color,O=I.intensity,$=I.distance,K=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*O,u+=z.g*O,f+=z.b*O;else if(I.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(I.sh.coefficients[q],O);R++}else if(I.isDirectionalLight){const q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Q=I.shadow,V=t.get(I);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=I.shadow.matrix,_++}n.directional[d]=q,d++}else if(I.isSpotLight){const q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(z).multiplyScalar(O),q.distance=$,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[v]=q;const Q=I.shadow;if(I.map&&(n.spotLightMap[P]=I.map,P++,Q.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[v]=Q.matrix,I.castShadow){const V=t.get(I);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=K,x++}v++}else if(I.isRectAreaLight){const q=e.get(I);q.color.copy(z).multiplyScalar(O),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=q,m++}else if(I.isPointLight){const q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){const Q=I.shadow,V=t.get(I);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=q,g++}else if(I.isHemisphereLight){const q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(O),q.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==P||C.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=P,C.numLightProbes=R,n.version=wx++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Yu(i){const e=new Ex(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ax(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Yu(i),e.set(s,[o])):r>=a.length?(o=new Yu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Rx extends li{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cx extends li{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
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
}`;function Lx(i,e,t){let n=new fh;const s=new ie,r=new ie,a=new ft,o=new Rx({depthPacking:um}),l=new Cx,c={},h=t.maxTextureSize,u={[Oi]:Mn,[Mn]:Oi,[yn]:yn},f=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Px,fragmentShader:Ix}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ut;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Pe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qf;let p=this.type;this.render=function(A,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ki),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const O=p!==Ii&&this.type===Ii,$=p===Ii&&this.type!==Ii;for(let K=0,q=A.length;K<q;K++){const Q=A[K],V=Q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const ce=V.getFrameExtents();if(s.multiply(ce),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,V.mapSize.y=r.y)),V.map===null||O===!0||$===!0){const Ie=this.type!==Ii?{minFilter:bn,magFilter:bn}:{};V.map!==null&&V.map.dispose(),V.map=new Zn(s.x,s.y,Ie),V.map.texture.name=Q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const _e=V.getViewportCount();for(let Ie=0;Ie<_e;Ie++){const se=V.getViewport(Ie);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),z.viewport(a),V.updateMatrices(Q,Ie),n=V.getFrustum(),x(R,C,V.camera,Q,this.type)}V.isPointLightShadow!==!0&&this.type===Ii&&_(V,C),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,b,I)};function _(A,R){const C=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Zn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,C,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,C,d,v,null)}function y(A,R,C,w){let b=null;const I=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)b=I;else if(b=C.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const z=b.uuid,O=R.uuid;let $=c[z];$===void 0&&($={},c[z]=$);let K=$[O];K===void 0&&(K=b.clone(),$[O]=K,R.addEventListener("dispose",P)),b=K}if(b.visible=R.visible,b.wireframe=R.wireframe,w===Ii?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const z=i.properties.get(b);z.light=C}return b}function x(A,R,C,w,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Ii)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const O=e.update(A),$=A.material;if(Array.isArray($)){const K=O.groups;for(let q=0,Q=K.length;q<Q;q++){const V=K[q],ce=$[V.materialIndex];if(ce&&ce.visible){const _e=y(A,ce,w,b);A.onBeforeShadow(i,A,R,C,O,_e,V),i.renderBufferDirect(C,null,O,_e,A,V),A.onAfterShadow(i,A,R,C,O,_e,V)}}}else if($.visible){const K=y(A,$,w,b);A.onBeforeShadow(i,A,R,C,O,K,null),i.renderBufferDirect(C,null,O,K,A,null),A.onAfterShadow(i,A,R,C,O,K,null)}}const z=A.children;for(let O=0,$=z.length;O<$;O++)x(z[O],R,C,w,b)}function P(A){A.target.removeEventListener("dispose",P);for(const C in c){const w=c[C],b=A.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const Dx={[Ql]:ec,[tc]:sc,[nc]:rc,[ur]:ic,[ec]:Ql,[sc]:tc,[rc]:nc,[ic]:ur};function Nx(i,e){function t(){let D=!1;const he=new ft;let W=null;const Z=new ft(0,0,0,0);return{setMask:function(ge){W!==ge&&!D&&(i.colorMask(ge,ge,ge,ge),W=ge)},setLocked:function(ge){D=ge},setClear:function(ge,pe,$e,kt,ln){ln===!0&&(ge*=kt,pe*=kt,$e*=kt),he.set(ge,pe,$e,kt),Z.equals(he)===!1&&(i.clearColor(ge,pe,$e,kt),Z.copy(he))},reset:function(){D=!1,W=null,Z.set(-1,0,0,0)}}}function n(){let D=!1,he=!1,W=null,Z=null,ge=null;return{setReversed:function(pe){if(he!==pe){const $e=e.get("EXT_clip_control");he?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);const kt=ge;ge=null,this.setClear(kt)}he=pe},getReversed:function(){return he},setTest:function(pe){pe?oe(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(pe){W!==pe&&!D&&(i.depthMask(pe),W=pe)},setFunc:function(pe){if(he&&(pe=Dx[pe]),Z!==pe){switch(pe){case Ql:i.depthFunc(i.NEVER);break;case ec:i.depthFunc(i.ALWAYS);break;case tc:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case nc:i.depthFunc(i.EQUAL);break;case ic:i.depthFunc(i.GEQUAL);break;case sc:i.depthFunc(i.GREATER);break;case rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=pe}},setLocked:function(pe){D=pe},setClear:function(pe){ge!==pe&&(he&&(pe=1-pe),i.clearDepth(pe),ge=pe)},reset:function(){D=!1,W=null,Z=null,ge=null,he=!1}}}function s(){let D=!1,he=null,W=null,Z=null,ge=null,pe=null,$e=null,kt=null,ln=null;return{setTest:function(vt){D||(vt?oe(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(vt){he!==vt&&!D&&(i.stencilMask(vt),he=vt)},setFunc:function(vt,Jn,bi){(W!==vt||Z!==Jn||ge!==bi)&&(i.stencilFunc(vt,Jn,bi),W=vt,Z=Jn,ge=bi)},setOp:function(vt,Jn,bi){(pe!==vt||$e!==Jn||kt!==bi)&&(i.stencilOp(vt,Jn,bi),pe=vt,$e=Jn,kt=bi)},setLocked:function(vt){D=vt},setClear:function(vt){ln!==vt&&(i.clearStencil(vt),ln=vt)},reset:function(){D=!1,he=null,W=null,Z=null,ge=null,pe=null,$e=null,kt=null,ln=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,P=null,A=null,R=new fe(0,0,0),C=0,w=!1,b=null,I=null,z=null,O=null,$=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Q=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),q=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),q=Q>=2);let ce=null,_e={};const Ie=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),Ae=new ft().fromArray(Ie),G=new ft().fromArray(se);function J(D,he,W,Z){const ge=new Uint8Array(4),pe=i.createTexture();i.bindTexture(D,pe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<W;$e++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(he+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return pe}const de={};de[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(ur),st(!1),rt(Qh),oe(i.CULL_FACE),k(ki);function oe(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function De(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function He(D,he){return u[D]!==he?(i.bindFramebuffer(D,he),u[D]=he,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=he),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Xe(D,he){let W=d,Z=!1;if(D){W=f.get(he),W===void 0&&(W=[],f.set(he,W));const ge=D.textures;if(W.length!==ge.length||W[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,$e=ge.length;pe<$e;pe++)W[pe]=i.COLOR_ATTACHMENT0+pe;W.length=ge.length,Z=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,Z=!0);Z&&i.drawBuffers(W)}function It(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const lt={[Ms]:i.FUNC_ADD,[Bp]:i.FUNC_SUBTRACT,[zp]:i.FUNC_REVERSE_SUBTRACT};lt[Hp]=i.MIN,lt[Gp]=i.MAX;const zt={[Vp]:i.ZERO,[Wp]:i.ONE,[Xp]:i.SRC_COLOR,[Zl]:i.SRC_ALPHA,[Zp]:i.SRC_ALPHA_SATURATE,[Kp]:i.DST_COLOR,[qp]:i.DST_ALPHA,[$p]:i.ONE_MINUS_SRC_COLOR,[Jl]:i.ONE_MINUS_SRC_ALPHA,[jp]:i.ONE_MINUS_DST_COLOR,[Yp]:i.ONE_MINUS_DST_ALPHA,[Jp]:i.CONSTANT_COLOR,[Qp]:i.ONE_MINUS_CONSTANT_COLOR,[em]:i.CONSTANT_ALPHA,[tm]:i.ONE_MINUS_CONSTANT_ALPHA};function k(D,he,W,Z,ge,pe,$e,kt,ln,vt){if(D===ki){v===!0&&(De(i.BLEND),v=!1);return}if(v===!1&&(oe(i.BLEND),v=!0),D!==Op){if(D!==m||vt!==w){if((p!==Ms||x!==Ms)&&(i.blendEquation(i.FUNC_ADD),p=Ms,x=Ms),vt)switch(D){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,y=null,P=null,A=null,R.set(0,0,0),C=0,m=D,w=vt}return}ge=ge||he,pe=pe||W,$e=$e||Z,(he!==p||ge!==x)&&(i.blendEquationSeparate(lt[he],lt[ge]),p=he,x=ge),(W!==_||Z!==y||pe!==P||$e!==A)&&(i.blendFuncSeparate(zt[W],zt[Z],zt[pe],zt[$e]),_=W,y=Z,P=pe,A=$e),(kt.equals(R)===!1||ln!==C)&&(i.blendColor(kt.r,kt.g,kt.b,ln),R.copy(kt),C=ln),m=D,w=!1}function Hn(D,he){D.side===yn?De(i.CULL_FACE):oe(i.CULL_FACE);let W=D.side===Mn;he&&(W=!W),st(W),D.blending===Es&&D.transparent===!1?k(ki):k(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const Z=D.stencilWrite;o.setTest(Z),Z&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Et(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(D){b!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),b=D)}function rt(D){D!==kp?(oe(i.CULL_FACE),D!==I&&(D===Qh?i.cullFace(i.BACK):D===Fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),I=D}function ke(D){D!==z&&(q&&i.lineWidth(D),z=D)}function Et(D,he,W){D?(oe(i.POLYGON_OFFSET_FILL),(O!==he||$!==W)&&(i.polygonOffset(he,W),O=he,$=W)):De(i.POLYGON_OFFSET_FILL)}function Ne(D){D?oe(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function E(D){D===void 0&&(D=i.TEXTURE0+K-1),ce!==D&&(i.activeTexture(D),ce=D)}function M(D,he,W){W===void 0&&(ce===null?W=i.TEXTURE0+K-1:W=ce);let Z=_e[W];Z===void 0&&(Z={type:void 0,texture:void 0},_e[W]=Z),(Z.type!==D||Z.texture!==he)&&(ce!==W&&(i.activeTexture(W),ce=W),i.bindTexture(D,he||de[D]),Z.type=D,Z.texture=he)}function F(){const D=_e[ce];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ge(D){Ae.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ae.copy(D))}function Me(D){G.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),G.copy(D))}function at(D,he){let W=c.get(he);W===void 0&&(W=new WeakMap,c.set(he,W));let Z=W.get(D);Z===void 0&&(Z=i.getUniformBlockIndex(he,D.name),W.set(D,Z))}function Ke(D,he){const Z=c.get(he).get(D);l.get(he)!==Z&&(i.uniformBlockBinding(he,Z,D.__bindingPointIndex),l.set(he,Z))}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ce=null,_e={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,P=null,A=null,R=new fe(0,0,0),C=0,w=!1,b=null,I=null,z=null,O=null,$=null,Ae.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:De,bindFramebuffer:He,drawBuffers:Xe,useProgram:It,setBlending:k,setMaterial:Hn,setFlipSided:st,setCullFace:rt,setLineWidth:ke,setPolygonOffset:Et,setScissorTest:Ne,activeTexture:E,bindTexture:M,unbindTexture:F,compressedTexImage2D:j,compressedTexImage3D:ee,texImage2D:ye,texImage3D:Fe,updateUBOMapping:at,uniformBlockBinding:Ke,texStorage2D:ct,texStorage3D:re,texSubImage2D:Y,texSubImage3D:Re,compressedTexSubImage2D:ue,compressedTexSubImage3D:xe,scissor:Ge,viewport:Me,reset:St}}function Ku(i,e,t,n){const s=Ux(n);switch(t){case fd:return i*e;case pd:return i*e;case md:return i*e*2;case sh:return i*e/s.components*s.byteLength;case rh:return i*e/s.components*s.byteLength;case gd:return i*e*2/s.components*s.byteLength;case ah:return i*e*2/s.components*s.byteLength;case dd:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case oh:return i*e*4/s.components*s.byteLength;case xo:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:case uc:return Math.max(i,16)*Math.max(e,8)/4;case lc:case hc:return Math.max(i,8)*Math.max(e,8)/2;case fc:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case So:case Cc:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vd:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ux(i){switch(i){case Bi:case cd:return{byteLength:1,components:1};case va:case hd:case mi:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case Cs:case th:case ri:return{byteLength:4,components:1};case ud:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function kx(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return d?new OffscreenCanvas(E,M):ya("canvas")}function v(E,M,F){let j=1;const ee=Ne(E);if((ee.width>F||ee.height>F)&&(j=F/Math.max(ee.width,ee.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Y=Math.floor(j*ee.width),Re=Math.floor(j*ee.height);u===void 0&&(u=g(Y,Re));const ue=M?g(Y,Re):u;return ue.width=Y,ue.height=Re,ue.getContext("2d").drawImage(E,0,0,Y,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+Re+")."),ue}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,M,F,j,ee=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=M;if(M===i.RED&&(F===i.FLOAT&&(Y=i.R32F),F===i.HALF_FLOAT&&(Y=i.R16F),F===i.UNSIGNED_BYTE&&(Y=i.R8)),M===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.R8UI),F===i.UNSIGNED_SHORT&&(Y=i.R16UI),F===i.UNSIGNED_INT&&(Y=i.R32UI),F===i.BYTE&&(Y=i.R8I),F===i.SHORT&&(Y=i.R16I),F===i.INT&&(Y=i.R32I)),M===i.RG&&(F===i.FLOAT&&(Y=i.RG32F),F===i.HALF_FLOAT&&(Y=i.RG16F),F===i.UNSIGNED_BYTE&&(Y=i.RG8)),M===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RG8UI),F===i.UNSIGNED_SHORT&&(Y=i.RG16UI),F===i.UNSIGNED_INT&&(Y=i.RG32UI),F===i.BYTE&&(Y=i.RG8I),F===i.SHORT&&(Y=i.RG16I),F===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),F===i.UNSIGNED_INT&&(Y=i.RGB32UI),F===i.BYTE&&(Y=i.RGB8I),F===i.SHORT&&(Y=i.RGB16I),F===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),F===i.UNSIGNED_INT&&(Y=i.RGBA32UI),F===i.BYTE&&(Y=i.RGBA8I),F===i.SHORT&&(Y=i.RGBA16I),F===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),M===i.RGBA){const Re=ee?Vo:nt.getTransfer(j);F===i.FLOAT&&(Y=i.RGBA32F),F===i.HALF_FLOAT&&(Y=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Y=Re===xt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(E,M){let F;return E?M===null||M===Cs||M===mr?F=i.DEPTH24_STENCIL8:M===ri?F=i.DEPTH32F_STENCIL8:M===va&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Cs||M===mr?F=i.DEPTH_COMPONENT24:M===ri?F=i.DEPTH_COMPONENT32F:M===va&&(F=i.DEPTH_COMPONENT16),F}function P(E,M){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==bn&&E.minFilter!==kn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function A(E){const M=E.target;M.removeEventListener("dispose",A),C(M),M.isVideoTexture&&h.delete(M)}function R(E){const M=E.target;M.removeEventListener("dispose",R),b(M)}function C(E){const M=n.get(E);if(M.__webglInit===void 0)return;const F=E.source,j=f.get(F);if(j){const ee=j[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&w(E),Object.keys(j).length===0&&f.delete(F)}n.remove(E)}function w(E){const M=n.get(E);i.deleteTexture(M.__webglTexture);const F=E.source,j=f.get(F);delete j[M.__cacheKey],a.memory.textures--}function b(E){const M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let ee=0;ee<M.__webglFramebuffer[j].length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[j][ee]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const F=E.textures;for(let j=0,ee=F.length;j<ee;j++){const Y=n.get(F[j]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(F[j])}n.remove(E)}let I=0;function z(){I=0}function O(){const E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function $(E){const M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function K(E,M){const F=n.get(E);if(E.isVideoTexture&&ke(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){const j=E.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(F,E,M);return}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+M)}function q(E,M){const F=n.get(E);if(E.version>0&&F.__version!==E.version){G(F,E,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+M)}function Q(E,M){const F=n.get(E);if(E.version>0&&F.__version!==E.version){G(F,E,M);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+M)}function V(E,M){const F=n.get(E);if(E.version>0&&F.__version!==E.version){J(F,E,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+M)}const ce={[pr]:i.REPEAT,[es]:i.CLAMP_TO_EDGE,[Ro]:i.MIRRORED_REPEAT},_e={[bn]:i.NEAREST,[ld]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[_o]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},Ie={[dm]:i.NEVER,[xm]:i.ALWAYS,[pm]:i.LESS,[yd]:i.LEQUAL,[mm]:i.EQUAL,[_m]:i.GEQUAL,[gm]:i.GREATER,[vm]:i.NOTEQUAL};function se(E,M){if(M.type===ri&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===kn||M.magFilter===_o||M.magFilter===na||M.magFilter===Ni||M.minFilter===kn||M.minFilter===_o||M.minFilter===na||M.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ce[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ce[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ce[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,_e[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,_e[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ie[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===bn||M.minFilter!==na&&M.minFilter!==Ni||M.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ae(E,M){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",A));const j=M.source;let ee=f.get(j);ee===void 0&&(ee={},f.set(j,ee));const Y=$(M);if(Y!==E.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),ee[Y].usedTimes++;const Re=ee[E.__cacheKey];Re!==void 0&&(ee[E.__cacheKey].usedTimes--,Re.usedTimes===0&&w(M)),E.__cacheKey=Y,E.__webglTexture=ee[Y].texture}return F}function G(E,M,F){let j=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=i.TEXTURE_3D);const ee=Ae(E,M),Y=M.source;t.bindTexture(j,E.__webglTexture,i.TEXTURE0+F);const Re=n.get(Y);if(Y.version!==Re.__version||ee===!0){t.activeTexture(i.TEXTURE0+F);const ue=nt.getPrimaries(nt.workingColorSpace),xe=M.colorSpace===Qi?null:nt.getPrimaries(M.colorSpace),ct=M.colorSpace===Qi||ue===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let re=v(M.image,!1,s.maxTextureSize);re=Et(M,re);const ye=r.convert(M.format,M.colorSpace),Fe=r.convert(M.type);let Ge=y(M.internalFormat,ye,Fe,M.colorSpace,M.isVideoTexture);se(j,M);let Me;const at=M.mipmaps,Ke=M.isVideoTexture!==!0,St=Re.__version===void 0||ee===!0,D=Y.dataReady,he=P(M,re);if(M.isDepthTexture)Ge=x(M.format===gr,M.type),St&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,Ge,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Ge,re.width,re.height,0,ye,Fe,null));else if(M.isDataTexture)if(at.length>0){Ke&&St&&t.texStorage2D(i.TEXTURE_2D,he,Ge,at[0].width,at[0].height);for(let W=0,Z=at.length;W<Z;W++)Me=at[W],Ke?D&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,Me.width,Me.height,ye,Fe,Me.data):t.texImage2D(i.TEXTURE_2D,W,Ge,Me.width,Me.height,0,ye,Fe,Me.data);M.generateMipmaps=!1}else Ke?(St&&t.texStorage2D(i.TEXTURE_2D,he,Ge,re.width,re.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,ye,Fe,re.data)):t.texImage2D(i.TEXTURE_2D,0,Ge,re.width,re.height,0,ye,Fe,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ke&&St&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Ge,at[0].width,at[0].height,re.depth);for(let W=0,Z=at.length;W<Z;W++)if(Me=at[W],M.format!==jn)if(ye!==null)if(Ke){if(D)if(M.layerUpdates.size>0){const ge=Ku(Me.width,Me.height,M.format,M.type);for(const pe of M.layerUpdates){const $e=Me.data.subarray(pe*ge/Me.data.BYTES_PER_ELEMENT,(pe+1)*ge/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,pe,Me.width,Me.height,1,ye,$e)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Me.width,Me.height,re.depth,ye,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Ge,Me.width,Me.height,re.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Me.width,Me.height,re.depth,ye,Fe,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,Ge,Me.width,Me.height,re.depth,0,ye,Fe,Me.data)}else{Ke&&St&&t.texStorage2D(i.TEXTURE_2D,he,Ge,at[0].width,at[0].height);for(let W=0,Z=at.length;W<Z;W++)Me=at[W],M.format!==jn?ye!==null?Ke?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,Me.width,Me.height,ye,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,W,Ge,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?D&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,Me.width,Me.height,ye,Fe,Me.data):t.texImage2D(i.TEXTURE_2D,W,Ge,Me.width,Me.height,0,ye,Fe,Me.data)}else if(M.isDataArrayTexture)if(Ke){if(St&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Ge,re.width,re.height,re.depth),D)if(M.layerUpdates.size>0){const W=Ku(re.width,re.height,M.format,M.type);for(const Z of M.layerUpdates){const ge=re.data.subarray(Z*W/re.data.BYTES_PER_ELEMENT,(Z+1)*W/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,re.width,re.height,1,ye,Fe,ge)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,Fe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ge,re.width,re.height,re.depth,0,ye,Fe,re.data);else if(M.isData3DTexture)Ke?(St&&t.texStorage3D(i.TEXTURE_3D,he,Ge,re.width,re.height,re.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,Fe,re.data)):t.texImage3D(i.TEXTURE_3D,0,Ge,re.width,re.height,re.depth,0,ye,Fe,re.data);else if(M.isFramebufferTexture){if(St)if(Ke)t.texStorage2D(i.TEXTURE_2D,he,Ge,re.width,re.height);else{let W=re.width,Z=re.height;for(let ge=0;ge<he;ge++)t.texImage2D(i.TEXTURE_2D,ge,Ge,W,Z,0,ye,Fe,null),W>>=1,Z>>=1}}else if(at.length>0){if(Ke&&St){const W=Ne(at[0]);t.texStorage2D(i.TEXTURE_2D,he,Ge,W.width,W.height)}for(let W=0,Z=at.length;W<Z;W++)Me=at[W],Ke?D&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ye,Fe,Me):t.texImage2D(i.TEXTURE_2D,W,Ge,ye,Fe,Me);M.generateMipmaps=!1}else if(Ke){if(St){const W=Ne(re);t.texStorage2D(i.TEXTURE_2D,he,Ge,W.width,W.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Fe,re)}else t.texImage2D(i.TEXTURE_2D,0,Ge,ye,Fe,re);m(M)&&p(j),Re.__version=Y.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function J(E,M,F){if(M.image.length!==6)return;const j=Ae(E,M),ee=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);const Y=n.get(ee);if(ee.version!==Y.__version||j===!0){t.activeTexture(i.TEXTURE0+F);const Re=nt.getPrimaries(nt.workingColorSpace),ue=M.colorSpace===Qi?null:nt.getPrimaries(M.colorSpace),xe=M.colorSpace===Qi||Re===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const ct=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,ye=[];for(let Z=0;Z<6;Z++)!ct&&!re?ye[Z]=v(M.image[Z],!0,s.maxCubemapSize):ye[Z]=re?M.image[Z].image:M.image[Z],ye[Z]=Et(M,ye[Z]);const Fe=ye[0],Ge=r.convert(M.format,M.colorSpace),Me=r.convert(M.type),at=y(M.internalFormat,Ge,Me,M.colorSpace),Ke=M.isVideoTexture!==!0,St=Y.__version===void 0||j===!0,D=ee.dataReady;let he=P(M,Fe);se(i.TEXTURE_CUBE_MAP,M);let W;if(ct){Ke&&St&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,at,Fe.width,Fe.height);for(let Z=0;Z<6;Z++){W=ye[Z].mipmaps;for(let ge=0;ge<W.length;ge++){const pe=W[ge];M.format!==jn?Ge!==null?Ke?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,0,0,pe.width,pe.height,Ge,pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,at,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,0,0,pe.width,pe.height,Ge,Me,pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,at,pe.width,pe.height,0,Ge,Me,pe.data)}}}else{if(W=M.mipmaps,Ke&&St){W.length>0&&he++;const Z=Ne(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,at,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(re){Ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ye[Z].width,ye[Z].height,Ge,Me,ye[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,at,ye[Z].width,ye[Z].height,0,Ge,Me,ye[Z].data);for(let ge=0;ge<W.length;ge++){const $e=W[ge].image[Z].image;Ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,0,0,$e.width,$e.height,Ge,Me,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,at,$e.width,$e.height,0,Ge,Me,$e.data)}}else{Ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ge,Me,ye[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,at,Ge,Me,ye[Z]);for(let ge=0;ge<W.length;ge++){const pe=W[ge];Ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,0,0,Ge,Me,pe.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,at,Ge,Me,pe.image[Z])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),Y.__version=ee.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function de(E,M,F,j,ee,Y){const Re=r.convert(F.format,F.colorSpace),ue=r.convert(F.type),xe=y(F.internalFormat,Re,ue,F.colorSpace),ct=n.get(M),re=n.get(F);if(re.__renderTarget=M,!ct.__hasExternalTextures){const ye=Math.max(1,M.width>>Y),Fe=Math.max(1,M.height>>Y);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,xe,ye,Fe,M.depth,0,Re,ue,null):t.texImage2D(ee,Y,xe,ye,Fe,0,Re,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),rt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ee,re.__webglTexture,0,st(M)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ee,re.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(E,M,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){const j=M.depthTexture,ee=j&&j.isDepthTexture?j.type:null,Y=x(M.stencilBuffer,ee),Re=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=st(M);rt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,Y,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,Y,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Y,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,E)}else{const j=M.textures;for(let ee=0;ee<j.length;ee++){const Y=j[ee],Re=r.convert(Y.format,Y.colorSpace),ue=r.convert(Y.type),xe=y(Y.internalFormat,Re,ue,Y.colorSpace),ct=st(M);F&&rt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,xe,M.width,M.height):rt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,xe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,xe,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),K(M.depthTexture,0);const ee=j.__webglTexture,Y=st(M);if(M.depthTexture.format===ar)rt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(M.depthTexture.format===gr)rt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function He(E){const M=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){const j=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){const ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",ee)};j.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=j}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");De(M.__webglFramebuffer,E)}else if(F){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=i.createRenderbuffer(),oe(M.__webglDepthbuffer[j],E,!1);else{const ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),oe(M.__webglDepthbuffer,E,!1);else{const j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(E,M,F){const j=n.get(E);M!==void 0&&de(j.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&He(E)}function It(E){const M=E.texture,F=n.get(E),j=n.get(M);E.addEventListener("dispose",R);const ee=E.textures,Y=E.isWebGLCubeRenderTarget===!0,Re=ee.length>1;if(Re||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=M.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer[ue]=[];for(let xe=0;xe<M.mipmaps.length;xe++)F.__webglFramebuffer[ue][xe]=i.createFramebuffer()}else F.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)F.__webglFramebuffer[ue]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Re)for(let ue=0,xe=ee.length;ue<xe;ue++){const ct=n.get(ee[ue]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&rt(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ue=0;ue<ee.length;ue++){const xe=ee[ue];F.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ue]);const ct=r.convert(xe.format,xe.colorSpace),re=r.convert(xe.type),ye=y(xe.internalFormat,ct,re,xe.colorSpace,E.isXRRenderTarget===!0),Fe=st(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,ye,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,F.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(F.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),se(i.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)de(F.__webglFramebuffer[ue][xe],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe);else de(F.__webglFramebuffer[ue],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ue=0,xe=ee.length;ue<xe;ue++){const ct=ee[ue],re=n.get(ct);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),se(i.TEXTURE_2D,ct),de(F.__webglFramebuffer,E,ct,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),m(ct)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,j.__webglTexture),se(ue,M),M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)de(F.__webglFramebuffer[xe],E,M,i.COLOR_ATTACHMENT0,ue,xe);else de(F.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,ue,0);m(M)&&p(ue),t.unbindTexture()}E.depthBuffer&&He(E)}function lt(E){const M=E.textures;for(let F=0,j=M.length;F<j;F++){const ee=M[F];if(m(ee)){const Y=_(E),Re=n.get(ee).__webglTexture;t.bindTexture(Y,Re),p(Y),t.unbindTexture()}}}const zt=[],k=[];function Hn(E){if(E.samples>0){if(rt(E)===!1){const M=E.textures,F=E.width,j=E.height;let ee=i.COLOR_BUFFER_BIT;const Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(E),ue=M.length>1;if(ue)for(let xe=0;xe<M.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let xe=0;xe<M.length;xe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[xe]);const ct=n.get(M[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,F,j,0,0,F,j,ee,i.NEAREST),l===!0&&(zt.length=0,k.length=0,zt.push(i.COLOR_ATTACHMENT0+xe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(zt.push(Y),k.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let xe=0;xe<M.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Re.__webglColorRenderbuffer[xe]);const ct=n.get(M[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,ct,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function st(E){return Math.min(s.maxSamples,E.samples)}function rt(E){const M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ke(E){const M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Et(E,M){const F=E.colorSpace,j=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Sn&&F!==Qi&&(nt.getTransfer(F)===xt?(j!==jn||ee!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),M}function Ne(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=Xe,this.setupRenderTarget=It,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Hn,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=de,this.useMultisampledRTT=rt}function Fx(i,e){function t(n,s=Qi){let r;const a=nt.getTransfer(s);if(n===Bi)return i.UNSIGNED_BYTE;if(n===nh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ih)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ud)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cd)return i.BYTE;if(n===hd)return i.SHORT;if(n===va)return i.UNSIGNED_SHORT;if(n===th)return i.INT;if(n===Cs)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===fd)return i.ALPHA;if(n===dd)return i.RGB;if(n===jn)return i.RGBA;if(n===pd)return i.LUMINANCE;if(n===md)return i.LUMINANCE_ALPHA;if(n===ar)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===sh)return i.RED;if(n===rh)return i.RED_INTEGER;if(n===gd)return i.RG;if(n===ah)return i.RG_INTEGER;if(n===oh)return i.RGBA_INTEGER;if(n===xo||n===yo||n===Mo||n===bo)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===dc||n===pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===dc)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mc||n===gc||n===vc||n===_c||n===xc||n===yc||n===Mc||n===bc||n===Sc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_c)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===Cc||n===Pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===So)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vd||n===Ic||n===Lc||n===Dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===So)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Ox extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class pn extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bx={type:"move"};class El{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hx=`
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

}`;class Gx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Qt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Yt({vertexShader:zx,fragmentShader:Hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vx extends Is{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=new Gx,m=t.getContextAttributes();let p=null,_=null;const y=[],x=[],P=new ie;let A=null;const R=new fn;R.viewport=new ft;const C=new fn;C.viewport=new ft;const w=[R,C],b=new Ox;let I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=y[G];return J===void 0&&(J=new El,y[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=y[G];return J===void 0&&(J=new El,y[G]=J),J.getGripSpace()},this.getHand=function(G){let J=y[G];return J===void 0&&(J=new El,y[G]=J),J.getHandSpace()};function O(G){const J=x.indexOf(G.inputSource);if(J===-1)return;const de=y[J];de!==void 0&&(de.update(G.inputSource,G.frame,c||a),de.dispatchEvent({type:G.type,data:G.inputSource}))}function $(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",K);for(let G=0;G<y.length;G++){const J=x[G];J!==null&&(x[G]=null,y[G].disconnect(J))}I=null,z=null,v.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,_=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",$),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){const J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Zn(d.framebufferWidth,d.framebufferHeight,{format:jn,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,de=null,oe=null;m.depth&&(oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=m.stencil?gr:ar,de=m.stencil?mr:Cs);const De={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Zn(f.textureWidth,f.textureHeight,{format:jn,type:Bi,depthTexture:new Id(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(G){for(let J=0;J<G.removed.length;J++){const de=G.removed[J],oe=x.indexOf(de);oe>=0&&(x[oe]=null,y[oe].disconnect(de))}for(let J=0;J<G.added.length;J++){const de=G.added[J];let oe=x.indexOf(de);if(oe===-1){for(let He=0;He<y.length;He++)if(He>=x.length){x.push(de),oe=He;break}else if(x[He]===null){x[He]=de,oe=He;break}if(oe===-1)break}const De=y[oe];De&&De.connect(de)}}const q=new T,Q=new T;function V(G,J,de){q.setFromMatrixPosition(J.matrixWorld),Q.setFromMatrixPosition(de.matrixWorld);const oe=q.distanceTo(Q),De=J.projectionMatrix.elements,He=de.projectionMatrix.elements,Xe=De[14]/(De[10]-1),It=De[14]/(De[10]+1),lt=(De[9]+1)/De[5],zt=(De[9]-1)/De[5],k=(De[8]-1)/De[0],Hn=(He[8]+1)/He[0],st=Xe*k,rt=Xe*Hn,ke=oe/(-k+Hn),Et=ke*-k;if(J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Et),G.translateZ(ke),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),De[10]===-1)G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Ne=Xe+ke,E=It+ke,M=st-Et,F=rt+(oe-Et),j=lt*It/E*Ne,ee=zt*It/E*Ne;G.projectionMatrix.makePerspective(M,F,j,ee,Ne,E),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ce(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let J=G.near,de=G.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(de=v.depthFar)),b.near=C.near=R.near=J,b.far=C.far=R.far=de,(I!==b.near||z!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,z=b.far),R.layers.mask=G.layers.mask|2,C.layers.mask=G.layers.mask|4,b.layers.mask=R.layers.mask|C.layers.mask;const oe=G.parent,De=b.cameras;ce(b,oe);for(let He=0;He<De.length;He++)ce(De[He],oe);De.length===2?V(b,R,C):b.projectionMatrix.copy(R.projectionMatrix),_e(G,b,oe)};function _e(G,J,de){de===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(de.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=vr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let Ie=null;function se(G,J){if(h=J.getViewerPose(c||a),g=J,h!==null){const de=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let oe=!1;de.length!==b.cameras.length&&(b.cameras.length=0,oe=!0);for(let He=0;He<de.length;He++){const Xe=de[He];let It=null;if(d!==null)It=d.getViewport(Xe);else{const zt=u.getViewSubImage(f,Xe);It=zt.viewport,He===0&&(e.setRenderTargetTextures(_,zt.colorTexture,f.ignoreDepthValues?void 0:zt.depthStencilTexture),e.setRenderTarget(_))}let lt=w[He];lt===void 0&&(lt=new fn,lt.layers.enable(He),lt.viewport=new ft,w[He]=lt),lt.matrix.fromArray(Xe.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Xe.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(It.x,It.y,It.width,It.height),He===0&&(b.matrix.copy(lt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),oe===!0&&b.cameras.push(lt)}const De=s.enabledFeatures;if(De&&De.includes("depth-sensing")){const He=u.getDepthInformation(de[0]);He&&He.isValid&&He.texture&&v.init(e,He,s.renderState)}}for(let de=0;de<y.length;de++){const oe=x[de],De=y[de];oe!==null&&De!==void 0&&De.update(oe,J,c||a)}Ie&&Ie(G,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const Ae=new Pd;Ae.setAnimationLoop(se),this.setAnimationLoop=function(G){Ie=G},this.dispose=function(){}}}const ms=new ci,Wx=new Be;function Xx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ad(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,ms.copy(x),ms.x*=-1,ms.y*=-1,ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),m.envMapRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(ms)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $x(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const x=y.program;n.uniformBlockBinding(_,x)}function c(_,y){let x=s[_.id];x===void 0&&(g(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",m));const P=y.program;n.updateUBOMapping(_,P);const A=e.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function h(_){const y=u();_.__bindingPointIndex=y;const x=i.createBuffer(),P=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=s[_.id],x=_.uniforms,P=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,R=x.length;A<R;A++){const C=Array.isArray(x[A])?x[A]:[x[A]];for(let w=0,b=C.length;w<b;w++){const I=C[w];if(d(I,A,w,P)===!0){const z=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let $=0;for(let K=0;K<O.length;K++){const q=O[K],Q=v(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,z+$,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,$),$+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,x,P){const A=_.value,R=y+"_"+x;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{const C=P[R];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return P[R]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(_){const y=_.uniforms;let x=0;const P=16;for(let R=0,C=y.length;R<C;R++){const w=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,I=w.length;b<I;b++){const z=w[b],O=Array.isArray(z.value)?z.value:[z.value];for(let $=0,K=O.length;$<K;$++){const q=O[$],Q=v(q),V=x%P,ce=V%Q.boundary,_e=V+ce;x+=ce,_e!==0&&P-_e<Q.storage&&(x+=P-_e),z.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=Q.storage}}}const A=x%P;return A>0&&(x+=P-A),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class kd{constructor(e={}){const{canvas:t=km(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this.toneMapping=is,this.toneMappingExposure=1;const x=this;let P=!1,A=0,R=0,C=null,w=-1,b=null;const I=new ft,z=new ft;let O=null;const $=new fe(0);let K=0,q=t.width,Q=t.height,V=1,ce=null,_e=null;const Ie=new ft(0,0,q,Q),se=new ft(0,0,q,Q);let Ae=!1;const G=new fh;let J=!1,de=!1;const oe=new Be,De=new Be,He=new T,Xe=new ft,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function zt(){return C===null?V:1}let k=n;function Hn(S,N){return t.getContext(S,N)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${eh}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",pe,!1),k===null){const N="webgl2";if(k=Hn(N,S),k===null)throw Hn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let st,rt,ke,Et,Ne,E,M,F,j,ee,Y,Re,ue,xe,ct,re,ye,Fe,Ge,Me,at,Ke,St,D;function he(){st=new Jv(k),st.init(),Ke=new Fx(k,st),rt=new $v(k,st,e,Ke),ke=new Nx(k,st),rt.reverseDepthBuffer&&f&&ke.buffers.depth.setReversed(!0),Et=new t_(k),Ne=new xx,E=new kx(k,st,ke,Ne,rt,Ke,Et),M=new Yv(x),F=new Zv(x),j=new l0(k),St=new Wv(k,j),ee=new Qv(k,j,Et,St),Y=new i_(k,ee,j,Et),Ge=new n_(k,rt,E),re=new qv(Ne),Re=new _x(x,M,F,st,rt,St,re),ue=new Xx(x,Ne),xe=new Mx,ct=new Ax(st),Fe=new Vv(x,M,F,ke,Y,d,l),ye=new Lx(x,Y,rt),D=new $x(k,Et,rt,ke),Me=new Xv(k,st,Et),at=new e_(k,st,Et),Et.programs=Re.programs,x.capabilities=rt,x.extensions=st,x.properties=Ne,x.renderLists=xe,x.shadowMap=ye,x.state=ke,x.info=Et}he();const W=new Vx(x,k);this.xr=W,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const S=st.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=st.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(q,Q,!1))},this.getSize=function(S){return S.set(q,Q)},this.setSize=function(S,N,B=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,Q=N,t.width=Math.floor(S*V),t.height=Math.floor(N*V),B===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(q*V,Q*V).floor()},this.setDrawingBufferSize=function(S,N,B){q=S,Q=N,V=B,t.width=Math.floor(S*B),t.height=Math.floor(N*B),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Ie)},this.setViewport=function(S,N,B,H){S.isVector4?Ie.set(S.x,S.y,S.z,S.w):Ie.set(S,N,B,H),ke.viewport(I.copy(Ie).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(se)},this.setScissor=function(S,N,B,H){S.isVector4?se.set(S.x,S.y,S.z,S.w):se.set(S,N,B,H),ke.scissor(z.copy(se).multiplyScalar(V).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(S){ke.setScissorTest(Ae=S)},this.setOpaqueSort=function(S){ce=S},this.setTransparentSort=function(S){_e=S},this.getClearColor=function(S){return S.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(S=!0,N=!0,B=!0){let H=0;if(S){let U=!1;if(C!==null){const ae=C.texture.format;U=ae===oh||ae===ah||ae===rh}if(U){const ae=C.texture.type,me=ae===Bi||ae===Cs||ae===va||ae===mr||ae===nh||ae===ih,we=Fe.getClearColor(),Te=Fe.getClearAlpha(),Ve=we.r,qe=we.g,Ee=we.b;me?(g[0]=Ve,g[1]=qe,g[2]=Ee,g[3]=Te,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=Ve,v[1]=qe,v[2]=Ee,v[3]=Te,k.clearBufferiv(k.COLOR,0,v))}else H|=k.COLOR_BUFFER_BIT}N&&(H|=k.DEPTH_BUFFER_BIT),B&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),xe.dispose(),ct.dispose(),Ne.dispose(),M.dispose(),F.dispose(),Y.dispose(),St.dispose(),D.dispose(),Re.dispose(),W.dispose(),W.removeEventListener("sessionstart",Xh),W.removeEventListener("sessionend",$h),cs.stop()};function Z(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const S=Et.autoReset,N=ye.enabled,B=ye.autoUpdate,H=ye.needsUpdate,U=ye.type;he(),Et.autoReset=S,ye.enabled=N,ye.autoUpdate=B,ye.needsUpdate=H,ye.type=U}function pe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function $e(S){const N=S.target;N.removeEventListener("dispose",$e),kt(N)}function kt(S){ln(S),Ne.remove(S)}function ln(S){const N=Ne.get(S).programs;N!==void 0&&(N.forEach(function(B){Re.releaseProgram(B)}),S.isShaderMaterial&&Re.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,B,H,U,ae){N===null&&(N=It);const me=U.isMesh&&U.matrixWorld.determinant()<0,we=Dp(S,N,B,H,U);ke.setMaterial(H,me);let Te=B.index,Ve=1;if(H.wireframe===!0){if(Te=ee.getWireframeAttribute(B),Te===void 0)return;Ve=2}const qe=B.drawRange,Ee=B.attributes.position;let ht=qe.start*Ve,wt=(qe.start+qe.count)*Ve;ae!==null&&(ht=Math.max(ht,ae.start*Ve),wt=Math.min(wt,(ae.start+ae.count)*Ve)),Te!==null?(ht=Math.max(ht,0),wt=Math.min(wt,Te.count)):Ee!=null&&(ht=Math.max(ht,0),wt=Math.min(wt,Ee.count));const At=wt-ht;if(At<0||At===1/0)return;St.setup(U,H,we,B,Te);let wn,pt=Me;if(Te!==null&&(wn=j.get(Te),pt=at,pt.setIndex(wn)),U.isMesh)H.wireframe===!0?(ke.setLineWidth(H.wireframeLinewidth*zt()),pt.setMode(k.LINES)):pt.setMode(k.TRIANGLES);else if(U.isLine){let Ce=H.linewidth;Ce===void 0&&(Ce=1),ke.setLineWidth(Ce*zt()),U.isLineSegments?pt.setMode(k.LINES):U.isLineLoop?pt.setMode(k.LINE_LOOP):pt.setMode(k.LINE_STRIP)}else U.isPoints?pt.setMode(k.POINTS):U.isSprite&&pt.setMode(k.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)pt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))pt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Ce=U._multiDrawStarts,Si=U._multiDrawCounts,mt=U._multiDrawCount,Qn=Te?j.get(Te).bytesPerElement:1,Ds=Ne.get(H).currentProgram.getUniforms();for(let Pn=0;Pn<mt;Pn++)Ds.setValue(k,"_gl_DrawID",Pn),pt.render(Ce[Pn]/Qn,Si[Pn])}else if(U.isInstancedMesh)pt.renderInstances(ht,At,U.count);else if(B.isInstancedBufferGeometry){const Ce=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Si=Math.min(B.instanceCount,Ce);pt.renderInstances(ht,At,Si)}else pt.render(ht,At)};function vt(S,N,B){S.transparent===!0&&S.side===yn&&S.forceSinglePass===!1?(S.side=Mn,S.needsUpdate=!0,La(S,N,B),S.side=Oi,S.needsUpdate=!0,La(S,N,B),S.side=yn):La(S,N,B)}this.compile=function(S,N,B=null){B===null&&(B=S),p=ct.get(B),p.init(N),y.push(p),B.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),S!==B&&S.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const H=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ae=U.material;if(ae)if(Array.isArray(ae))for(let me=0;me<ae.length;me++){const we=ae[me];vt(we,B,U),H.add(we)}else vt(ae,B,U),H.add(ae)}),y.pop(),p=null,H},this.compileAsync=function(S,N,B=null){const H=this.compile(S,N,B);return new Promise(U=>{function ae(){if(H.forEach(function(me){Ne.get(me).currentProgram.isReady()&&H.delete(me)}),H.size===0){U(S);return}setTimeout(ae,10)}st.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Jn=null;function bi(S){Jn&&Jn(S)}function Xh(){cs.stop()}function $h(){cs.start()}const cs=new Pd;cs.setAnimationLoop(bi),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(S){Jn=S,W.setAnimationLoop(S),S===null?cs.stop():cs.start()},W.addEventListener("sessionstart",Xh),W.addEventListener("sessionend",$h),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,N,C),p=ct.get(S,y.length),p.init(N),y.push(p),De.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),G.setFromProjectionMatrix(De),de=this.localClippingEnabled,J=re.init(this.clippingPlanes,de),m=xe.get(S,_.length),m.init(),_.push(m),W.enabled===!0&&W.isPresenting===!0){const ae=x.xr.getDepthSensingMesh();ae!==null&&Jo(ae,N,-1/0,x.sortObjects)}Jo(S,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ce,_e),lt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,lt&&Fe.addToRenderList(m,S),this.info.render.frame++,J===!0&&re.beginShadows();const B=p.state.shadowsArray;ye.render(B,S,N),J===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,U=m.transmissive;if(p.setupLights(),N.isArrayCamera){const ae=N.cameras;if(U.length>0)for(let me=0,we=ae.length;me<we;me++){const Te=ae[me];Yh(H,U,S,Te)}lt&&Fe.render(S);for(let me=0,we=ae.length;me<we;me++){const Te=ae[me];qh(m,S,Te,Te.viewport)}}else U.length>0&&Yh(H,U,S,N),lt&&Fe.render(S),qh(m,S,N);C!==null&&(E.updateMultisampleRenderTarget(C),E.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(x,S,N),St.resetDefaultState(),w=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],J===!0&&re.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Jo(S,N,B,H){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||G.intersectsSprite(S)){H&&Xe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(De);const me=Y.update(S),we=S.material;we.visible&&m.push(S,me,we,B,Xe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||G.intersectsObject(S))){const me=Y.update(S),we=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Xe.copy(S.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Xe.copy(me.boundingSphere.center)),Xe.applyMatrix4(S.matrixWorld).applyMatrix4(De)),Array.isArray(we)){const Te=me.groups;for(let Ve=0,qe=Te.length;Ve<qe;Ve++){const Ee=Te[Ve],ht=we[Ee.materialIndex];ht&&ht.visible&&m.push(S,me,ht,B,Xe.z,Ee)}}else we.visible&&m.push(S,me,we,B,Xe.z,null)}}const ae=S.children;for(let me=0,we=ae.length;me<we;me++)Jo(ae[me],N,B,H)}function qh(S,N,B,H){const U=S.opaque,ae=S.transmissive,me=S.transparent;p.setupLightsView(B),J===!0&&re.setGlobalState(x.clippingPlanes,B),H&&ke.viewport(I.copy(H)),U.length>0&&Ia(U,N,B),ae.length>0&&Ia(ae,N,B),me.length>0&&Ia(me,N,B),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function Yh(S,N,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Zn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?mi:Bi,minFilter:Ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const ae=p.state.transmissionRenderTarget[H.id],me=H.viewport||I;ae.setSize(me.z,me.w);const we=x.getRenderTarget();x.setRenderTarget(ae),x.getClearColor($),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),lt&&Fe.render(B);const Te=x.toneMapping;x.toneMapping=is;const Ve=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),J===!0&&re.setGlobalState(x.clippingPlanes,H),Ia(S,B,H),E.updateMultisampleRenderTarget(ae),E.updateRenderTargetMipmap(ae),st.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Ee=0,ht=N.length;Ee<ht;Ee++){const wt=N[Ee],At=wt.object,wn=wt.geometry,pt=wt.material,Ce=wt.group;if(pt.side===yn&&At.layers.test(H.layers)){const Si=pt.side;pt.side=Mn,pt.needsUpdate=!0,Kh(At,B,H,wn,pt,Ce),pt.side=Si,pt.needsUpdate=!0,qe=!0}}qe===!0&&(E.updateMultisampleRenderTarget(ae),E.updateRenderTargetMipmap(ae))}x.setRenderTarget(we),x.setClearColor($,K),Ve!==void 0&&(H.viewport=Ve),x.toneMapping=Te}function Ia(S,N,B){const H=N.isScene===!0?N.overrideMaterial:null;for(let U=0,ae=S.length;U<ae;U++){const me=S[U],we=me.object,Te=me.geometry,Ve=H===null?me.material:H,qe=me.group;we.layers.test(B.layers)&&Kh(we,N,B,Te,Ve,qe)}}function Kh(S,N,B,H,U,ae){S.onBeforeRender(x,N,B,H,U,ae),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(x,N,B,H,S,ae),U.transparent===!0&&U.side===yn&&U.forceSinglePass===!1?(U.side=Mn,U.needsUpdate=!0,x.renderBufferDirect(B,N,H,U,S,ae),U.side=Oi,U.needsUpdate=!0,x.renderBufferDirect(B,N,H,U,S,ae),U.side=yn):x.renderBufferDirect(B,N,H,U,S,ae),S.onAfterRender(x,N,B,H,U,ae)}function La(S,N,B){N.isScene!==!0&&(N=It);const H=Ne.get(S),U=p.state.lights,ae=p.state.shadowsArray,me=U.state.version,we=Re.getParameters(S,U.state,ae,N,B),Te=Re.getProgramCacheKey(we);let Ve=H.programs;H.environment=S.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(S.isMeshStandardMaterial?F:M).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ve===void 0&&(S.addEventListener("dispose",$e),Ve=new Map,H.programs=Ve);let qe=Ve.get(Te);if(qe!==void 0){if(H.currentProgram===qe&&H.lightsStateVersion===me)return Zh(S,we),qe}else we.uniforms=Re.getUniforms(S),S.onBeforeCompile(we,x),qe=Re.acquireProgram(we,Te),Ve.set(Te,qe),H.uniforms=we.uniforms;const Ee=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ee.clippingPlanes=re.uniform),Zh(S,we),H.needsLights=Up(S),H.lightsStateVersion=me,H.needsLights&&(Ee.ambientLightColor.value=U.state.ambient,Ee.lightProbe.value=U.state.probe,Ee.directionalLights.value=U.state.directional,Ee.directionalLightShadows.value=U.state.directionalShadow,Ee.spotLights.value=U.state.spot,Ee.spotLightShadows.value=U.state.spotShadow,Ee.rectAreaLights.value=U.state.rectArea,Ee.ltc_1.value=U.state.rectAreaLTC1,Ee.ltc_2.value=U.state.rectAreaLTC2,Ee.pointLights.value=U.state.point,Ee.pointLightShadows.value=U.state.pointShadow,Ee.hemisphereLights.value=U.state.hemi,Ee.directionalShadowMap.value=U.state.directionalShadowMap,Ee.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ee.spotShadowMap.value=U.state.spotShadowMap,Ee.spotLightMatrix.value=U.state.spotLightMatrix,Ee.spotLightMap.value=U.state.spotLightMap,Ee.pointShadowMap.value=U.state.pointShadowMap,Ee.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=qe,H.uniformsList=null,qe}function jh(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=wo.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Zh(S,N){const B=Ne.get(S);B.outputColorSpace=N.outputColorSpace,B.batching=N.batching,B.batchingColor=N.batchingColor,B.instancing=N.instancing,B.instancingColor=N.instancingColor,B.instancingMorph=N.instancingMorph,B.skinning=N.skinning,B.morphTargets=N.morphTargets,B.morphNormals=N.morphNormals,B.morphColors=N.morphColors,B.morphTargetsCount=N.morphTargetsCount,B.numClippingPlanes=N.numClippingPlanes,B.numIntersection=N.numClipIntersection,B.vertexAlphas=N.vertexAlphas,B.vertexTangents=N.vertexTangents,B.toneMapping=N.toneMapping}function Dp(S,N,B,H,U){N.isScene!==!0&&(N=It),E.resetTextureUnits();const ae=N.fog,me=H.isMeshStandardMaterial?N.environment:null,we=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Sn,Te=(H.isMeshStandardMaterial?F:M).get(H.envMap||me),Ve=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,qe=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ee=!!B.morphAttributes.position,ht=!!B.morphAttributes.normal,wt=!!B.morphAttributes.color;let At=is;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(At=x.toneMapping);const wn=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pt=wn!==void 0?wn.length:0,Ce=Ne.get(H),Si=p.state.lights;if(J===!0&&(de===!0||S!==b)){const Gn=S===b&&H.id===w;re.setState(H,S,Gn)}let mt=!1;H.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Si.state.version||Ce.outputColorSpace!==we||U.isBatchedMesh&&Ce.batching===!1||!U.isBatchedMesh&&Ce.batching===!0||U.isBatchedMesh&&Ce.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ce.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ce.instancing===!1||!U.isInstancedMesh&&Ce.instancing===!0||U.isSkinnedMesh&&Ce.skinning===!1||!U.isSkinnedMesh&&Ce.skinning===!0||U.isInstancedMesh&&Ce.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ce.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ce.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ce.instancingMorph===!1&&U.morphTexture!==null||Ce.envMap!==Te||H.fog===!0&&Ce.fog!==ae||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==re.numPlanes||Ce.numIntersection!==re.numIntersection)||Ce.vertexAlphas!==Ve||Ce.vertexTangents!==qe||Ce.morphTargets!==Ee||Ce.morphNormals!==ht||Ce.morphColors!==wt||Ce.toneMapping!==At||Ce.morphTargetsCount!==pt)&&(mt=!0):(mt=!0,Ce.__version=H.version);let Qn=Ce.currentProgram;mt===!0&&(Qn=La(H,N,U));let Ds=!1,Pn=!1,Or=!1;const Rt=Qn.getUniforms(),hi=Ce.uniforms;if(ke.useProgram(Qn.program)&&(Ds=!0,Pn=!0,Or=!0),H.id!==w&&(w=H.id,Pn=!0),Ds||b!==S){ke.buffers.depth.getReversed()?(oe.copy(S.projectionMatrix),Om(oe),Bm(oe),Rt.setValue(k,"projectionMatrix",oe)):Rt.setValue(k,"projectionMatrix",S.projectionMatrix),Rt.setValue(k,"viewMatrix",S.matrixWorldInverse);const Gi=Rt.map.cameraPosition;Gi!==void 0&&Gi.setValue(k,He.setFromMatrixPosition(S.matrixWorld)),rt.logarithmicDepthBuffer&&Rt.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Rt.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Pn=!0,Or=!0)}if(U.isSkinnedMesh){Rt.setOptional(k,U,"bindMatrix"),Rt.setOptional(k,U,"bindMatrixInverse");const Gn=U.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),Rt.setValue(k,"boneTexture",Gn.boneTexture,E))}U.isBatchedMesh&&(Rt.setOptional(k,U,"batchingTexture"),Rt.setValue(k,"batchingTexture",U._matricesTexture,E),Rt.setOptional(k,U,"batchingIdTexture"),Rt.setValue(k,"batchingIdTexture",U._indirectTexture,E),Rt.setOptional(k,U,"batchingColorTexture"),U._colorsTexture!==null&&Rt.setValue(k,"batchingColorTexture",U._colorsTexture,E));const Br=B.morphAttributes;if((Br.position!==void 0||Br.normal!==void 0||Br.color!==void 0)&&Ge.update(U,B,Qn),(Pn||Ce.receiveShadow!==U.receiveShadow)&&(Ce.receiveShadow=U.receiveShadow,Rt.setValue(k,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(hi.envMap.value=Te,hi.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(hi.envMapIntensity.value=N.environmentIntensity),Pn&&(Rt.setValue(k,"toneMappingExposure",x.toneMappingExposure),Ce.needsLights&&Np(hi,Or),ae&&H.fog===!0&&ue.refreshFogUniforms(hi,ae),ue.refreshMaterialUniforms(hi,H,V,Q,p.state.transmissionRenderTarget[S.id]),wo.upload(k,jh(Ce),hi,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(wo.upload(k,jh(Ce),hi,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Rt.setValue(k,"center",U.center),Rt.setValue(k,"modelViewMatrix",U.modelViewMatrix),Rt.setValue(k,"normalMatrix",U.normalMatrix),Rt.setValue(k,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Gn=H.uniformsGroups;for(let Gi=0,Vi=Gn.length;Gi<Vi;Gi++){const Jh=Gn[Gi];D.update(Jh,Qn),D.bind(Jh,Qn)}}return Qn}function Np(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Up(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,N,B){Ne.get(S.texture).__webglTexture=N,Ne.get(S.depthTexture).__webglTexture=B;const H=Ne.get(S);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=B===void 0,H.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){const B=Ne.get(S);B.__webglFramebuffer=N,B.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,B=0){C=S,A=N,R=B;let H=!0,U=null,ae=!1,me=!1;if(S){const Te=Ne.get(S);if(Te.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(k.FRAMEBUFFER,null),H=!1;else if(Te.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(Te.__hasExternalTextures)E.rebindTextures(S,Ne.get(S.texture).__webglTexture,Ne.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ee=S.depthTexture;if(Te.__boundDepthTexture!==Ee){if(Ee!==null&&Ne.has(Ee)&&(S.width!==Ee.image.width||S.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}const Ve=S.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(me=!0);const qe=Ne.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(qe[N])?U=qe[N][B]:U=qe[N],ae=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?U=Ne.get(S).__webglMultisampledFramebuffer:Array.isArray(qe)?U=qe[B]:U=qe,I.copy(S.viewport),z.copy(S.scissor),O=S.scissorTest}else I.copy(Ie).multiplyScalar(V).floor(),z.copy(se).multiplyScalar(V).floor(),O=Ae;if(ke.bindFramebuffer(k.FRAMEBUFFER,U)&&H&&ke.drawBuffers(S,U),ke.viewport(I),ke.scissor(z),ke.setScissorTest(O),ae){const Te=Ne.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,Te.__webglTexture,B)}else if(me){const Te=Ne.get(S.texture),Ve=N||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.__webglTexture,B||0,Ve)}w=-1},this.readRenderTargetPixels=function(S,N,B,H,U,ae,me){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&me!==void 0&&(we=we[me]),we){ke.bindFramebuffer(k.FRAMEBUFFER,we);try{const Te=S.texture,Ve=Te.format,qe=Te.type;if(!rt.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-H&&B>=0&&B<=S.height-U&&k.readPixels(N,B,H,U,Ke.convert(Ve),Ke.convert(qe),ae)}finally{const Te=C!==null?Ne.get(C).__webglFramebuffer:null;ke.bindFramebuffer(k.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(S,N,B,H,U,ae,me){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&me!==void 0&&(we=we[me]),we){const Te=S.texture,Ve=Te.format,qe=Te.type;if(!rt.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-H&&B>=0&&B<=S.height-U){ke.bindFramebuffer(k.FRAMEBUFFER,we);const Ee=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ee),k.bufferData(k.PIXEL_PACK_BUFFER,ae.byteLength,k.STREAM_READ),k.readPixels(N,B,H,U,Ke.convert(Ve),Ke.convert(qe),0);const ht=C!==null?Ne.get(C).__webglFramebuffer:null;ke.bindFramebuffer(k.FRAMEBUFFER,ht);const wt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Fm(k,wt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ee),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ae),k.deleteBuffer(Ee),k.deleteSync(wt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,B=0){S.isTexture!==!0&&(ia("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);const H=Math.pow(2,-B),U=Math.floor(S.image.width*H),ae=Math.floor(S.image.height*H),me=N!==null?N.x:0,we=N!==null?N.y:0;E.setTexture2D(S,0),k.copyTexSubImage2D(k.TEXTURE_2D,B,0,0,me,we,U,ae),ke.unbindTexture()},this.copyTextureToTexture=function(S,N,B=null,H=null,U=0){S.isTexture!==!0&&(ia("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,S=arguments[1],N=arguments[2],U=arguments[3]||0,B=null);let ae,me,we,Te,Ve,qe,Ee,ht,wt;const At=S.isCompressedTexture?S.mipmaps[U]:S.image;B!==null?(ae=B.max.x-B.min.x,me=B.max.y-B.min.y,we=B.isBox3?B.max.z-B.min.z:1,Te=B.min.x,Ve=B.min.y,qe=B.isBox3?B.min.z:0):(ae=At.width,me=At.height,we=At.depth||1,Te=0,Ve=0,qe=0),H!==null?(Ee=H.x,ht=H.y,wt=H.z):(Ee=0,ht=0,wt=0);const wn=Ke.convert(N.format),pt=Ke.convert(N.type);let Ce;N.isData3DTexture?(E.setTexture3D(N,0),Ce=k.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),Ce=k.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),Ce=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,N.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,N.unpackAlignment);const Si=k.getParameter(k.UNPACK_ROW_LENGTH),mt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Qn=k.getParameter(k.UNPACK_SKIP_PIXELS),Ds=k.getParameter(k.UNPACK_SKIP_ROWS),Pn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,At.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,At.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Te),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ve),k.pixelStorei(k.UNPACK_SKIP_IMAGES,qe);const Or=S.isDataArrayTexture||S.isData3DTexture,Rt=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const hi=Ne.get(S),Br=Ne.get(N),Gn=Ne.get(hi.__renderTarget),Gi=Ne.get(Br.__renderTarget);ke.bindFramebuffer(k.READ_FRAMEBUFFER,Gn.__webglFramebuffer),ke.bindFramebuffer(k.DRAW_FRAMEBUFFER,Gi.__webglFramebuffer);for(let Vi=0;Vi<we;Vi++)Or&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.get(S).__webglTexture,U,qe+Vi),S.isDepthTexture?(Rt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.get(N).__webglTexture,U,wt+Vi),k.blitFramebuffer(Te,Ve,ae,me,Ee,ht,ae,me,k.DEPTH_BUFFER_BIT,k.NEAREST)):Rt?k.copyTexSubImage3D(Ce,U,Ee,ht,wt+Vi,Te,Ve,ae,me):k.copyTexSubImage2D(Ce,U,Ee,ht,wt+Vi,Te,Ve,ae,me);ke.bindFramebuffer(k.READ_FRAMEBUFFER,null),ke.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Rt?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(Ce,U,Ee,ht,wt,ae,me,we,wn,pt,At.data):N.isCompressedArrayTexture?k.compressedTexSubImage3D(Ce,U,Ee,ht,wt,ae,me,we,wn,At.data):k.texSubImage3D(Ce,U,Ee,ht,wt,ae,me,we,wn,pt,At):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,U,Ee,ht,ae,me,wn,pt,At.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,U,Ee,ht,At.width,At.height,wn,At.data):k.texSubImage2D(k.TEXTURE_2D,U,Ee,ht,ae,me,wn,pt,At);k.pixelStorei(k.UNPACK_ROW_LENGTH,Si),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,mt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Qn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ds),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Pn),U===0&&N.generateMipmaps&&k.generateMipmap(Ce),ke.unbindTexture()},this.copyTextureToTexture3D=function(S,N,B=null,H=null,U=0){return S.isTexture!==!0&&(ia("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,H=arguments[1]||null,S=arguments[2],N=arguments[3],U=arguments[4]||0),ia('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,B,H,U)},this.initRenderTarget=function(S){Ne.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),ke.unbindTexture()},this.resetState=function(){A=0,R=0,C=null,ke.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}class ph{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new fe(e),this.near=t,this.far=n}clone(){return new ph(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class mh extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Fd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uc,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const gn=new T;class Ma{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ma(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Od extends li{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ys;const Wr=new T,Ks=new T,js=new T,Zs=new ie,Xr=new ie,Bd=new Be,Qa=new T,$r=new T,eo=new T,ju=new ie,Al=new ie,Zu=new ie;class qx extends Ct{constructor(e=new Od){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new Ut;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fd(t,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new Ma(n,3,0,!1)),Ys.setAttribute("uv",new Ma(n,2,3,!1))}this.geometry=Ys,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),Bd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-js.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;to(Qa.set(-.5,-.5,0),js,a,Ks,s,r),to($r.set(.5,-.5,0),js,a,Ks,s,r),to(eo.set(.5,.5,0),js,a,Ks,s,r),ju.set(0,0),Al.set(1,0),Zu.set(1,1);let o=e.ray.intersectTriangle(Qa,$r,eo,!1,Wr);if(o===null&&(to($r.set(-.5,.5,0),js,a,Ks,s,r),Al.set(0,1),o=e.ray.intersectTriangle(Qa,eo,$r,!1,Wr),o===null))return;const l=e.ray.origin.distanceTo(Wr);l<e.near||l>e.far||t.push({distance:l,point:Wr.clone(),uv:Yn.getInterpolation(Wr,Qa,$r,eo,ju,Al,Zu,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function to(i,e,t,n,s,r){Zs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Xr.x=r*Zs.x-s*Zs.y,Xr.y=s*Zs.x+r*Zs.y):Xr.copy(Zs),i.copy(e),i.x+=Xr.x,i.y+=Xr.y,i.applyMatrix4(Bd)}const Ju=new T,Qu=new ft,ef=new ft,Yx=new T,tf=new Be,no=new T,Rl=new _i,nf=new Be,Cl=new Ra;class Kx extends Pe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,no),this.boundingBox.expandByPoint(no)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _i),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,no),this.boundingSphere.expandByPoint(no)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rl.copy(this.boundingSphere),Rl.applyMatrix4(s),e.ray.intersectsSphere(Rl)!==!1&&(nf.copy(s).invert(),Cl.copy(e.ray).applyMatrix4(nf),!(this.boundingBox!==null&&Cl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Qu.fromBufferAttribute(s.attributes.skinIndex,e),ef.fromBufferAttribute(s.attributes.skinWeight,e),Ju.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=ef.getComponent(r);if(a!==0){const o=Qu.getComponent(r);tf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Yx.copy(Ju).applyMatrix4(tf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class zd extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Hd extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=bn,h=bn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const sf=new Be,jx=new Be;class gh{constructor(e=[],t=[]){this.uuid=oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:jx;sf.multiplyMatrices(o,t[r]),sf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new gh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Hd(t,e,e,jn,ri);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new zd),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Oc extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Js=new Be,rf=new Be,io=[],af=new vi,Zx=new Be,qr=new Pe,Yr=new _i;class yr extends Pe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),af.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(af)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Yr.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),rf.multiplyMatrices(n,Js),qr.matrixWorld=rf,qr.raycast(e,io);for(let a=0,o=io.length;a<o;a++){const l=io[a];l.instanceId=r,l.object=this,t.push(l)}io.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Oc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hd(new Float32Array(s*this.count),s,this.count,sh,ri));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class vh extends li{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Io=new T,Lo=new T,of=new Be,Kr=new Ra,so=new _i,Pl=new T,lf=new T;class $o extends Ct{constructor(e=new Ut,t=new vh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Io.fromBufferAttribute(t,s-1),Lo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Io.distanceTo(Lo);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,e.ray.intersectsSphere(so)===!1)return;of.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(of);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=h.getX(v),_=h.getX(v+1),y=ro(this,e,Kr,l,p,_);y&&t.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(d),p=ro(this,e,Kr,l,v,m);p&&t.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=ro(this,e,Kr,l,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=ro(this,e,Kr,l,g-1,d);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ro(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(Io.fromBufferAttribute(a,s),Lo.fromBufferAttribute(a,r),t.distanceSqToSegment(Io,Lo,Pl,lf)>n)return;Pl.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Pl);if(!(l<e.near||l>e.far))return{distance:l,point:lf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const cf=new T,hf=new T;class Jx extends $o{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)cf.fromBufferAttribute(t,s),hf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cf.distanceTo(hf);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qx extends $o{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Gd extends li{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const uf=new Be,Bc=new Ra,ao=new _i,oo=new T;class Vd extends Ct{constructor(e=new Ut,t=new Gd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;uf.copy(s).invert(),Bc.copy(e.ray).applyMatrix4(uf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){const m=c.getX(g);oo.fromBufferAttribute(u,m),ff(oo,m,l,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)oo.fromBufferAttribute(u,g),ff(oo,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ff(i,e,t,n,s,r,a){const o=Bc.distanceSqToPoint(i);if(o<t){const l=new T;Bc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class qo extends Qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ie:new T);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new T,s=[],r=[],a=[],o=new T,l=new Be;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new T)}r[0]=new T,a[0]=new T;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Jt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class _h extends xi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ie){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ey extends _h{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function xh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const lo=new T,Il=new xh,Ll=new xh,Dl=new xh;class ty extends xi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new T){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(lo.subVectors(s[0],s[1]).add(s[0]),c=lo);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(lo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=lo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Il.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),Ll.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),Dl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Il.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ll.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Dl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Il.calc(l),Ll.calc(l),Dl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new T().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function df(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function ny(i,e){const t=1-i;return t*t*e}function iy(i,e){return 2*(1-i)*i*e}function sy(i,e){return i*i*e}function pa(i,e,t,n){return ny(i,e)+iy(i,t)+sy(i,n)}function ry(i,e){const t=1-i;return t*t*t*e}function ay(i,e){const t=1-i;return 3*t*t*i*e}function oy(i,e){return 3*(1-i)*i*i*e}function ly(i,e){return i*i*i*e}function ma(i,e,t,n,s){return ry(i,e)+ay(i,t)+oy(i,n)+ly(i,s)}class Wd extends xi{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ma(e,s.x,r.x,a.x,o.x),ma(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cy extends xi{constructor(e=new T,t=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new T){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ma(e,s.x,r.x,a.x,o.x),ma(e,s.y,r.y,a.y,o.y),ma(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xd extends xi{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hy extends xi{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $d extends xi{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(pa(e,s.x,r.x,a.x),pa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uy extends xi{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(pa(e,s.x,r.x,a.x),pa(e,s.y,r.y,a.y),pa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qd extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(df(o,l.x,c.x,h.x,u.x),df(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ie().fromArray(s))}return this}}var pf=Object.freeze({__proto__:null,ArcCurve:ey,CatmullRomCurve3:ty,CubicBezierCurve:Wd,CubicBezierCurve3:cy,EllipseCurve:_h,LineCurve:Xd,LineCurve3:hy,QuadraticBezierCurve:$d,QuadraticBezierCurve3:uy,SplineCurve:qd});class fy extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pf[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new pf[s.type]().fromJSON(s))}return this}}class dy extends fy{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Xd(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new $d(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Wd(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new qd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new _h(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class yh extends Ut{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Jt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new T,f=new ie,d=new T,g=new T,v=new T;let m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=t;_++){const y=n+_*h*s,x=Math.sin(y),P=Math.cos(y);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*x,u.y=e[A].y,u.z=e[A].x*P,a.push(u.x,u.y,u.z),f.x=_/t,f.y=A/(e.length-1),o.push(f.x,f.y);const R=l[3*A+0]*x,C=l[3*A+1],w=l[3*A+0]*P;c.push(R,C,w)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){const x=y+_*e.length,P=x,A=x+e.length,R=x+e.length+1,C=x+1;r.push(P,A,C),r.push(R,C,A)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yh(e.points,e.segments,e.phiStart,e.phiLength)}}class Mh extends yh{constructor(e=1,t=1,n=4,s=8){const r=new dy;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new Mh(e.radius,e.length,e.capSegments,e.radialSegments)}}class ba extends Ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new T,h=new ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ba(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ut extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function _(){const x=new T,P=new T;let A=0;const R=(t-e)/n;for(let C=0;C<=r;C++){const w=[],b=C/r,I=b*(t-e)+e;for(let z=0;z<=s;z++){const O=z/s,$=O*l+o,K=Math.sin($),q=Math.cos($);P.x=I*K,P.y=-b*n+m,P.z=I*q,u.push(P.x,P.y,P.z),x.set(K,R,q).normalize(),f.push(x.x,x.y,x.z),d.push(O,1-b),w.push(g++)}v.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){const b=v[w][C],I=v[w+1][C],z=v[w+1][C+1],O=v[w][C+1];(e>0||w!==0)&&(h.push(b,I,O),A+=3),(t>0||w!==r-1)&&(h.push(I,z,O),A+=3)}c.addGroup(p,A,0),p+=A}function y(x){const P=g,A=new ie,R=new T;let C=0;const w=x===!0?e:t,b=x===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;const I=g;for(let z=0;z<=s;z++){const $=z/s*l+o,K=Math.cos($),q=Math.sin($);R.x=w*q,R.y=m*b,R.z=w*K,u.push(R.x,R.y,R.z),f.push(0,b,0),A.x=K*.5+.5,A.y=q*.5*b+.5,d.push(A.x,A.y),g++}for(let z=0;z<s;z++){const O=P+z,$=I+z;x===!0?h.push($,$+1,O):h.push($+1,$,O),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ut(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ts extends ut{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ts(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ca extends Ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new T,x=new T,P=new T;for(let A=0;A<t.length;A+=3)d(t[A+0],y),d(t[A+1],x),d(t[A+2],P),l(y,x,P,_)}function l(_,y,x,P){const A=P+1,R=[];for(let C=0;C<=A;C++){R[C]=[];const w=_.clone().lerp(x,C/A),b=y.clone().lerp(x,C/A),I=A-C;for(let z=0;z<=I;z++)z===0&&C===A?R[C][z]=w:R[C][z]=w.clone().lerp(b,z/I)}for(let C=0;C<A;C++)for(let w=0;w<2*(A-C)-1;w++){const b=Math.floor(w/2);w%2===0?(f(R[C][b+1]),f(R[C+1][b]),f(R[C][b])):(f(R[C][b+1]),f(R[C+1][b+1]),f(R[C+1][b]))}}function c(_){const y=new T;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const _=new T;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const x=m(_)/2/Math.PI+.5,P=p(_)/Math.PI+.5;a.push(x,1-P)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){const y=a[_+0],x=a[_+2],P=a[_+4],A=Math.max(y,x,P),R=Math.min(y,x,P);A>.9&&R<.1&&(y<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){const x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const _=new T,y=new T,x=new T,P=new T,A=new ie,R=new ie,C=new ie;for(let w=0,b=0;w<r.length;w+=9,b+=6){_.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),A.set(a[b+0],a[b+1]),R.set(a[b+2],a[b+3]),C.set(a[b+4],a[b+5]),P.copy(_).add(y).add(x).divideScalar(3);const I=m(P);v(A,b+0,_,I),v(R,b+2,y,I),v(C,b+4,x,I)}}function v(_,y,x,P){P<0&&_.x===1&&(a[y]=_.x-1),x.x===0&&x.z===0&&(a[y]=P/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ca(e.vertices,e.indices,e.radius,e.details)}}class Yo extends Ca{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Yo(e.radius,e.detail)}}class Dr extends Ca{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Dr(e.radius,e.detail)}}class bh extends Ca{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bh(e.radius,e.detail)}}class Mr extends Ut{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const f=(t-e)/s,d=new T,g=new ie;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const _=p+m,y=_,x=_+n+1,P=_+n+2,A=_+1;o.push(y,x,A),o.push(x,P,A)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class on extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new T,f=new T,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],y=p/n;let x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let P=0;P<=t;P++){const A=P/t;u.x=-e*Math.cos(s+A*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+A*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(A+x,1-y),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const y=h[p][_+1],x=h[p][_],P=h[p+1][_],A=h[p+1][_+1];(p!==0||a>0)&&d.push(y,x,A),(p!==n-1||l<Math.PI)&&d.push(x,P,A)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ss extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new T,u=new T,f=new T;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;a.push(v,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class py extends Yt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Wt extends li{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xd,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yi extends Wt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function co(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function my(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gy(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function mf(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Yd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Pa{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class vy extends Pa{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:er,endingEnd:er}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tr:r=e,o=2*t-n;break;case Co:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tr:a=e,l=2*n-t;break;case Co:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*v+.5*g,x=d*m-d*v;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+_*a[c+P]+y*a[l+P]+x*a[u+P];return r}}class Kd extends Pa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}}class _y extends Pa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Mi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=co(t,this.TimeBufferType),this.values=co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:co(e.times,Array),values:co(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _y(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vy(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _a:t=this.InterpolantFactoryMethodDiscrete;break;case xa:t=this.InterpolantFactoryMethodLinear;break;case Qo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return Qo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&my(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qo,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=xa;class Nr extends Mi{constructor(e,t,n){super(e,t,n)}}Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=_a;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class jd extends Mi{}jd.prototype.ValueTypeName="color";class br extends Mi{}br.prototype.ValueTypeName="number";class xy extends Pa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)An.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Sr extends Mi{InterpolantFactoryMethodLinear(e){return new xy(this.times,this.values,this.getValueSize(),e)}}Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ur extends Mi{constructor(e,t,n){super(e,t,n)}}Ur.prototype.ValueTypeName="string";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=_a;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;class wr extends Mi{}wr.prototype.ValueTypeName="vector";class zc{constructor(e="",t=-1,n=[],s=ch){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=oi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(My(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Mi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=gy(l);l=mf(l,1,h),c=mf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new br(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,v){if(d.length!==0){const m=[],p=[];Yd(d,m,p,g),m.length!==0&&v.push(new u(f,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(const v in d){const m=[],p=[];for(let _=0;_!==f[g].morphTargets.length;++_){const y=f[g];m.push(y.time),p.push(y.morphTarget===v?1:0)}s.push(new br(".morphTargetInfluence["+v+"]",m,p))}l=d.length*a}else{const d=".bones["+t[u].name+"]";n(wr,d+".position",f,"pos",s),n(Sr,d+".quaternion",f,"rot",s),n(wr,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function yy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return br;case"vector":case"vector2":case"vector3":case"vector4":return wr;case"color":return jd;case"quaternion":return Sr;case"bool":case"boolean":return Nr;case"string":return Ur}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function My(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=yy(i.type);if(i.times===void 0){const t=[],n=[];Yd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const ns={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class by{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const Sy=new by;class kr{constructor(e){this.manager=e!==void 0?e:Sy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}kr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ci={};class wy extends Error{constructor(e,t){super(e),this.response=t}}class Zd extends kr{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ns.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ci[e]!==void 0){Ci[e].push({onLoad:t,onProgress:n,onError:s});return}Ci[e]=[],Ci[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Ci[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let v=0;const m=new ReadableStream({start(p){_();function _(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{v+=x.byteLength;const P=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let A=0,R=h.length;A<R;A++){const C=h[A];C.onProgress&&C.onProgress(P)}p.enqueue(x),_()}},y=>{p.error(y)})}}});return new Response(m)}else throw new wy(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ns.add(e,c);const h=Ci[e];delete Ci[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Ci[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ci[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Ty extends kr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ns.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=ya("img");function l(){h(),ns.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class Jd extends kr{constructor(e){super(e)}load(e,t,n,s){const r=new Qt,a=new Ty(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ko extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Qd extends Ko{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Nl=new Be,gf=new T,vf=new T;class Sh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fh,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(gf),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),Nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ey extends Sh{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=vr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class ep extends Ko{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ey}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const _f=new Be,jr=new T,Ul=new T;class Ay extends Sh{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),jr.setFromMatrixPosition(e.matrixWorld),n.position.copy(jr),Ul.copy(n.position),Ul.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ul),n.updateMatrixWorld(),s.makeTranslation(-jr.x,-jr.y,-jr.z),_f.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_f)}}class tp extends Ko{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ay}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ry extends Sh{constructor(){super(new Wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Do extends Ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Ry}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ga{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Cy extends kr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ns.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ns.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ns.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ns.add(e,l),r.manager.itemStart(e)}}class np{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=xf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=xf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function xf(){return performance.now()}class Py{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){An.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const a=this._workIndex*r;An.multiplyQuaternionsFlat(e,a,e,t,e,n),An.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*s}}}const wh="\\[\\]\\.:\\/",Iy=new RegExp("["+wh+"]","g"),Th="[^"+wh+"]",Ly="[^"+wh.replace("\\.","")+"]",Dy=/((?:WC+[\/:])*)/.source.replace("WC",Th),Ny=/(WCOD+)?/.source.replace("WCOD",Ly),Uy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),Fy=new RegExp("^"+Dy+Ny+Uy+ky+"$"),Oy=["material","materials","bones","map"];class By{constructor(e,t,n){const s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new gt.Composite(e,t,n):new gt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Iy,"")}static parseTrackName(e){const t=Fy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Oy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=gt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=By;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class zy{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:er,endingEnd:er};for(let c=0;c!==a;++c){const h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=am,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case lm:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case ch:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const a=n===om;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===lh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=tr,s.endingEnd=tr):(e?s.endingStart=this.zeroSlopeAtStart?tr:er:s.endingStart=Co,t?s.endingEnd=this.zeroSlopeAtEnd?tr:er:s.endingEnd=Co)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const Hy=new Float32Array(1);class Gy extends Is{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const f=s[u],d=f.name;let g=h[d];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}const v=t&&t._propertyBindings[u].binding.parsedPath;g=new Py(gt.create(n,d,v),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Kd(new Float32Array(2),new Float32Array(2),1,Hy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?zc.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=ch),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new zy(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?zc.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const yf=new Be;class Vy{constructor(e,t,n=0,s=1/0){this.ray=new Ra(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new uh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yf),this}intersectObject(e,t=!0,n=[]){return Hc(e,this,n,t),n.sort(Mf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Hc(e[s],this,n,t);return n.sort(Mf),n}}function Mf(i,e){return i.distance-e.distance}function Hc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Hc(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eh);const ip={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Fr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Wy=new Wo(-1,1,1,-1,0,1);class Xy extends Ut{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}}const $y=new Xy;class Eh{constructor(e){this._mesh=new Pe($y,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Wy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Gc extends Fr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xr.clone(e.uniforms),this.material=new Yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Eh(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class bf extends Fr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class qy extends Fr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Yy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ie);this._width=n.width,this._height=n.height,t=new Zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gc(ip),this.copyPass.material.blending=ki,this.clock=new np}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}bf!==void 0&&(a instanceof bf?n=!0:a instanceof qy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ky extends Fr{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new fe}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const jy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Tr extends Fr{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new fe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Zn(r,a,{type:mi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Zn(r,a,{type:mi});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Zn(r,a,{type:mi});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=jy;this.highPassUniforms=xr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ie(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=ip;this.copyUniforms=xr.clone(h.uniforms),this.blendMaterial=new Yt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Fn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new fe,this.oldClearAlpha=1,this.basic=new Ot,this.fsQuad=new Eh(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ie(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Tr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Tr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Yt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Tr.BlurDirectionX=new ie(1,0);Tr.BlurDirectionY=new ie(0,1);const Zy={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Jy extends Fr{constructor(){super();const e=Zy;this.uniforms=xr.clone(e.uniforms),this.material=new py({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Eh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===id?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===sd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ad&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Pt=new URLSearchParams(location.search).get("lang")==="en"?"en":"tr",L=(i,e)=>Pt==="tr"?i:e,Qe={piyade:{tr:"Piyade",en:"Infantry",beats:"sok",hp:260,dmg:30,cd:1,range:1,speed:2.4,armor:2,cost:3,count:3},nisanci:{tr:"Nişancı",en:"Ranged",beats:"piyade",hp:150,dmg:26,cd:1.3,range:7,speed:2.3,armor:0,cost:3,count:2},sok:{tr:"Akıncı",en:"Shock",beats:"nisanci",hp:720,dmg:62,cd:1.3,range:1.3,speed:3.4,armor:2,cost:4,count:1},parali:{tr:"Paralı",en:"Mercenary",beats:null,hp:1250,dmg:95,cd:1.5,range:1.4,speed:2.6,armor:4,cost:5,count:1}},Qy=1.5,e1=.75,t1=1.25,ss=["piyade","nisanci","sok","parali","spell"],dt={kok:{name:["Kök Klanı","Root Clan"],era:["Taş Çağı","Stone Age"],color:13666874,css:"#d08a3a",beats:"vael",trait:["Kalabalık: mangalar +1 asker","Numbers: squads +1 soldier"],vs:["Vael avcısı (+%25)","Hunts the Vael (+25%)"],units:{piyade:{name:["Mağara Savaşçısı","Cave Warrior"],model:"Caveman",right:"axe_1handed",atk:"Melee_1H_Attack_Chop"},nisanci:{name:["Balta Atıcı","Axe Thrower"],model:"OrcRaider",right:"Orc_Axe",atk:"Throw",proj:"axe"},sok:{name:["Ork Zorba","Orc Brute"],model:"OrcBrute",right:"axe_2handed",atk:"Melee_2H_Attack_Chop",idle:"Melee_2H_Idle"},parali:{name:["Kuzey Barbarı","Northern Barbarian"],from:["Demir Çağı","Iron Age"],model:"Barbarian",right:"axe_2handed",atk:"Melee_2H_Attack_Spin",idle:"Melee_2H_Idle"}}},demir:{name:["Demir Hanlık","Iron Khanate"],era:["Ortaçağ","Middle Ages"],color:12729138,css:"#c23b32",beats:"yildiz",trait:["Zırhlı: tüm birlikler +3 zırh","Armored: all units +3 armor"],vs:["Yıldız Kolordusu’nu yakın dövüşte ezer (+%25)","Crushes the Star Corps up close (+25%)"],units:{piyade:{name:["Kalkanlı Şövalye","Shield Knight"],model:"Knight",right:"sword_1handed",left:"shield_round_color",atk:"Melee_1H_Attack_Slice_Diagonal"},nisanci:{name:["Okçu","Archer"],model:"Ranger",left:"bow_withString",atk:"Ranged_Bow_Release",idle:"Ranged_Bow_Idle",proj:"arrow"},sok:{name:["Kara Şövalye","Black Knight"],model:"BlackKnight",right:"sword_1handed",atk:"Melee_1H_Attack_Chop"},parali:{name:["Gölge Ninja","Shadow Ninja"],from:["Feodal Japonya","Feudal Japan"],model:"Ninja",right:"dagger",left:"dagger",atk:"Melee_Dualwield_Attack_Slice",speedK:1.25}}},yildiz:{name:["Yıldız Kolordusu","Star Corps"],era:["Gelecek","Future"],color:3843839,css:"#3aa6ff",beats:"kok",trait:["Ateş gücü: menzil +%30, hasar +%10","Firepower: +30% range, +10% damage"],vs:["Taş Çağı’nı uzaktan biçer (+%25)","Mows down the Stone Age from afar (+25%)"],units:{piyade:{name:["Uzay Korucusu","Space Ranger"],model:"SpaceRanger",right:"shotgun",atk:"Ranged_2H_Shoot",idle:"Ranged_2H_Aiming",proj:"bolt",rangeOverride:3.4},nisanci:{name:["Keskin Nişancı","Marksman"],model:"Marksman",right:"Marksman_Rifle",atk:"Ranged_2H_Shoot",idle:"Ranged_2H_Aiming",proj:"bolt"},sok:{name:["Savaş Robotu","Combat Mech"],model:"CombatMech",right:"CombatMech_Minigun",atk:"Ranged_2H_Shooting",proj:"bolt",rangeOverride:3.6},parali:{name:["Buhar Devi","Steam Clanker"],from:["Sanayi Çağı","Industrial Age"],model:"Clanker",atk:"Melee_Unarmed_Attack_Punch_A",idle:"Melee_Unarmed_Idle"}}},vael:{name:["Vael Sürüsü","Vael Swarm"],era:["Uzaylı","Alien"],color:10509311,css:"#a05bff",beats:"demir",trait:["Canlı doku: can yeniler, %10 hızlı","Living tissue: regenerates, 10% faster"],vs:["Asidi Demir zırhı eritir (+%25)","Acid melts Iron armor (+25%)"],units:{piyade:{name:["Bitki Savaşçısı","Plant Warrior"],model:"PlantWarrior",right:"staff",atk:"Melee_2H_Attack_Slice",idle:"Melee_2H_Idle"},nisanci:{name:["Kırık Büyücüsü","Rift Caster"],model:"Tiefling",atk:"Ranged_Magic_Shoot",idle:"Idle_A",proj:"orb"},sok:{name:["Canavar","Monstrosity"],model:"Monstrosity",atk:"Melee_Unarmed_Attack_Punch_A",idle:"Melee_Unarmed_Idle"},parali:{name:["Buz Devi","Frost Golem"],from:["Buz Çağı","Ice Age"],model:"FrostGolem",atk:"Melee_Unarmed_Attack_Punch_A",idle:"Melee_Unarmed_Idle"}}}},rs=Object.keys(dt),nn={barbar:{home:"kok",rar:1,css:"#d08a3a",color:13666874,...dt.kok.units.parali,wpn:["swingHeavy","chop","blunt"],ab:["Savurma: vuruşu yanındaki düşmanlara da %50 işler","Cleave: hits also deal 50% to nearby foes"],cleave:.5,k:{dmg:1}},ninja:{home:"demir",rar:1,css:"#c23b32",color:12729138,...dt.demir.units.parali,wpn:["swing","slash","metal"],ab:["Gölge adım: çok hızlı, seri saldırır; canı az","Shadow step: very fast, rapid strikes, low HP"],k:{hp:.78,cd:.55,dmg:.88,speed:1.15}},buhar:{home:"yildiz",rar:1,css:"#3aa6ff",color:3843839,...dt.yildiz.units.parali,wpn:["swingHeavy","punchMetal","blunt"],ab:["Kuşatma: kalelere 2 kat hasar, çok dayanıklı","Siege: double damage to forts, very tough"],siege:2,k:{hp:1.18,dmg:.82,speed:.92}},buz:{home:"vael",rar:1,css:"#a05bff",color:10509311,...dt.vael.units.parali,wpn:["swingHeavy","ice","ice"],ab:["Dondurma: vurduğu düşmanı ve yanındakileri 2,5 sn yavaşlatır","Frostbite: slows its target and those nearby for 2.5 s"],chill:2.5,k:{hp:1.12,dmg:1}},muhendis:{home:null,rar:2,css:"#f0b23a",color:15774266,name:["Usta Mühendis","Master Engineer"],from:["Sanayi Çağı","Industrial Age"],model:"Engineer",atk:"Throw",proj:"bomb",wpn:["throw","bomb","blunt"],rangeOverride:6.5,ab:["Bomba: 6,5 m menzil, isabet ettiği yerde alan hasarı","Bombs: 6.5 m range, area damage on impact"],splash:2.2,k:{hp:.85,dmg:1,cd:1.05}}},ir=Object.keys(nn),No=i=>ir.find(e=>nn[e].home===i),sp=[null,["Nadir","Rare"],["Destansı","Epic"]],n1={kok:{tr:"Kalabalık: piyade ve nişancı mangaları +1 asker",en:"Numbers: infantry and ranged squads +1 soldier",size:1},demir:{tr:"Zırhlı: tüm birlikler +3 zırh",en:"Armored: all units +3 armor",armor:3},yildiz:{tr:"Ateş gücü: menzil +%30, hasar +%10",en:"Firepower: +30% range, +10% damage",range:1.3,dmg:1.1},vael:{tr:"Canlı doku: saniyede can yeniler, %10 hızlı",en:"Living tissue: regenerates, 10% faster",regen:.012,speed:1.1}},On={kok:{home:"kok",rar:1,name:["Kaya Yağmuru","Boulder Storm"],radius:3.4,dmg:300,hits:1,delay:.9,color:13666874,kind:"boulder"},demir:{home:"demir",rar:1,name:["Ok Yağmuru","Arrow Storm"],radius:3.8,dmg:110,hits:3,delay:.7,color:16765562,kind:"arrows"},yildiz:{home:"yildiz",rar:1,name:["Yörünge Lazeri","Orbital Lance"],radius:3,dmg:340,hits:1,delay:1.1,color:7327999,kind:"laser"},vael:{home:"vael",rar:1,name:["Asit Sürüsü","Acid Swarm"],radius:3.8,dmg:80,hits:4,delay:.5,color:10354522,kind:"acid",slow:.5},donma:{home:null,rar:1,name:["Zaman Donması","Time Freeze"],radius:3.8,dmg:260,hits:1,delay:.35,color:10479871,kind:"freeze",freeze:3.2,desc:["Alandaki düşmanları 3,2 sn dondurur: ne yürür ne vurur, aldıkları hasar %30 artar. Kuleyi de susturur.","Freezes enemies for 3.2 s: no moving, no attacking, and they take 30% more damage. Silences towers too."]},sifa:{home:null,rar:1,name:["Şifa Pınarı","Healing Spring"],radius:4.2,dmg:0,heal:200,hits:3,delay:.3,color:8257456,kind:"heal",ally:!0,desc:["Kendi askerlerini üç dalgada iyileştirir.","Heals your own troops in three waves."]},simsek:{home:null,rar:2,name:["Zincir Şimşek","Chain Lightning"],radius:7,dmg:330,hits:1,jumps:6,delay:.25,color:12101887,kind:"chain",desc:["Altı düşmana kadar sekip her birini çarpar.","Jumps between up to six enemies, striking each one."]}},zi=4,Vc=.35,Qs=Object.keys(On),pi={fortZ:21,deployZ:4,riftR:4.6},Kt={time:180,overtime:60,eMax:10,eStart:6,eRegen:1/2.4,eRegenOT:2/2.4,fortHP:2600,fortRange:8,fortDmg:46,fortCd:1,fortRadius:3.4,surgeFill:12,surgeTime:10,surgeDmg:1.3},i1=.08,Uo=9,ko=i=>[0,60,120,220,380,600,900,1300,1800][i]??99999,rp=(i,e,t)=>e==="parali"&&t&&nn[t]?nn[t]:dt[i].units[e];function Er(i,e,t=1,n=null){var h;const s=Qe[e],r=n1[i],a=rp(i,e,n),o=e==="parali"&&n&&((h=nn[n])==null?void 0:h.k)||{},l=1+(t-1)*i1;let c=a.rangeOverride??s.range;return(s.range>3||a.rangeOverride)&&(c*=r.range||1),{hp:Math.round(s.hp*l*(o.hp||1)),dmg:s.dmg*l*(r.dmg||1)*(a.dmgK||1)*(o.dmg||1),cd:s.cd*(a.cdK||1)*(o.cd||1),range:c,speed:s.speed*(r.speed||1)*(a.speedK||1)*(o.speed||1),armor:s.armor+(r.armor||0),regen:(r.regen||0)*s.hp*l*(o.hp||1),cost:s.cost,count:s.count+((e==="piyade"||e==="nisanci")&&r.size||0)}}function s1(i,e,t,n){var r,a;let s=1;return(r=Qe[e])!=null&&r.beats&&Qe[e].beats===n?s*=Qy:(a=Qe[n])!=null&&a.beats&&Qe[n].beats===e&&(s*=e1),dt[i].beats===t&&(s*=t1),s}const ls=[{min:0,tr:"Taş Çağı",en:"Stone Age",c:"#b08a60",ai:1},{min:300,tr:"Tunç Çağı",en:"Bronze Age",c:"#d0884a",ai:2},{min:700,tr:"Demir Çağı",en:"Iron Age",c:"#9fb0c0",ai:3},{min:1200,tr:"Sanayi Çağı",en:"Industrial Age",c:"#e0b040",ai:4},{min:1800,tr:"Yıldız Çağı",en:"Star Age",c:"#5ac8ff",ai:6},{min:2600,tr:"Kırık Efsanesi",en:"Rift Legend",c:"#c08bff",ai:8}],r1=i=>{let e=0;return ls.forEach((t,n)=>{i>=t.min&&(e=n)}),e};function jo(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ut;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Sf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);const g=Sf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Sf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Bt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){const v=h.getComponent(f,g);o.setComponent(f+u,g,v)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function wf(i,e){if(e===cm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Nc||e===_d){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Nc)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class a1 extends kr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new u1(t)}),this.register(function(t){return new f1(t)}),this.register(function(t){return new M1(t)}),this.register(function(t){return new b1(t)}),this.register(function(t){return new S1(t)}),this.register(function(t){return new p1(t)}),this.register(function(t){return new m1(t)}),this.register(function(t){return new g1(t)}),this.register(function(t){return new v1(t)}),this.register(function(t){return new h1(t)}),this.register(function(t){return new _1(t)}),this.register(function(t){return new d1(t)}),this.register(function(t){return new y1(t)}),this.register(function(t){return new x1(t)}),this.register(function(t){return new l1(t)}),this.register(function(t){return new w1(t)}),this.register(function(t){return new T1(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=ga.extractUrlBase(e);a=ga.resolveURL(c,this.path)}else a=ga.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Zd(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ap){try{a[et.KHR_BINARY_GLTF]=new E1(e)}catch(u){s&&s(u);return}r=JSON.parse(a[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new B1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:a[u]=new c1;break;case et.KHR_DRACO_MESH_COMPRESSION:a[u]=new A1(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:a[u]=new R1;break;case et.KHR_MESH_QUANTIZATION:a[u]=new C1;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function o1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class l1{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new fe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Sn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Do(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new tp(h),c.distance=u;break;case"spot":c=new ep(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Li(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class c1{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){const s=[];e.color=new fe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Sn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(s)}}class h1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class u1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(o,o)}return Promise.all(r)}}class f1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class d1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class p1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new fe(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Sn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Vt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class m1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class g1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new fe().setRGB(o[0],o[1],o[2],Sn),Promise.all(r)}}class v1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class _1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new fe().setRGB(o[0],o[1],o[2],Sn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Vt)),Promise.all(r)}}class x1{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class y1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class M1{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class b1{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class S1{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class w1{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class T1{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==qn.TRIANGLES&&c.mode!==qn.TRIANGLE_STRIP&&c.mode!==qn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const g of u){const v=new Be,m=new T,p=new An,_=new T(1,1,1),y=new yr(g.geometry,g.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&_.fromBufferAttribute(l.SCALE,x),y.setMatrixAt(x,v.compose(m,p,_));for(const x in l)if(x==="_COLOR_0"){const P=l[x];y.instanceColor=new Oc(P.array,P.itemSize,P.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);Ct.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const ap="glTF",Zr=12,Tf={JSON:1313821514,BIN:5130562};class E1{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Zr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ap)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Zr,r=new DataView(e,Zr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Tf.JSON){const c=new Uint8Array(e,Zr+a,o);this.content=n.decode(c)}else if(l===Tf.BIN){const c=Zr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class A1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=Wc[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=Wc[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[e.attributes[h]],d=lr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const g in d.attributes){const v=d.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(d)},o,c,Sn,f)})})}}class R1{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class C1{constructor(){this.name=et.KHR_MESH_QUANTIZATION}}class op extends Pa{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,v=g-c,m=-2*d+3*f,p=d-f,_=1-m,y=p-f+u;for(let x=0;x!==o;x++){const P=a[v+x+o],A=a[v+x+l]*h,R=a[g+x+o],C=a[g+x]*h;r[x]=_*P+y*A+m*R+p*C}return r}}const P1=new An;class I1 extends op{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return P1.fromArray(r).normalize().toArray(r),r}}const qn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ef={9728:bn,9729:kn,9984:ld,9985:_o,9986:na,9987:Ni},Af={33071:es,33648:Ro,10497:pr},kl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},L1={CUBICSPLINE:void 0,LINEAR:xa,STEP:_a},Fl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function D1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Oi})),i.DefaultMaterial}function gs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Li(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function N1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function U1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function k1(i){let e;const t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ol(t.attributes):e=i.indices+":"+Ol(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ol(i.targets[n]);return e}function Ol(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Xc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function F1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const O1=new Be;class B1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new o1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Jd(this.options.manager):this.textureLoader=new Cy(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return gs(r,o,s),Li(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(ga.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=kl[s.type],o=lr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Bt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=kl[s.type],c=lr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let v,m;if(d&&d!==u){const p=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let y=t.cache.get(_);y||(v=new c(o,p*d,s.count*d/h),y=new Fd(v,d/h),t.cache.add(_,y)),m=new Ma(y,l,f%d/h,g)}else o===null?v=new c(s.count*l):v=new c(o,f,s.count*l),m=new Bt(v,l,g);if(s.sparse!==void 0){const p=kl.SCALAR,_=lr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,P=new _(a[1],y,s.sparse.count*p),A=new c(a[2],x,s.sparse.count*l);o!==null&&(m=new Bt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,C=P.length;R<C;R++){const w=P[R];if(m.setX(w,A[R*l]),l>=2&&m.setY(w,A[R*l+1]),l>=3&&m.setZ(w,A[R*l+2]),l>=4&&m.setW(w,A[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Ef[f.magFilter]||kn,h.minFilter=Ef[f.minFilter]||Ni,h.wrapS=Af[f.wrapS]||pr,h.wrapT=Af[f.wrapT]||pr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==bn&&h.minFilter!==kn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){const m=new Qt(v);m.needsUpdate=!0,f(m)}),t.load(ga.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Li(u,a),u.userData.mimeType=a.mimeType||F1(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Gd,li.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new vh,li.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Wt}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){const u=s[et.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new fe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Sn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Vt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=yn);const h=r.alphaMode||Fl.OPAQUE;if(h===Fl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Fl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ot&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ot&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ot){const u=r.emissiveFactor;o.emissive=new fe().setRGB(u[0],u[1],u[2],Sn)}return r.emissiveTexture!==void 0&&a!==Ot&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),Li(u,r),t.associations.set(u,{materials:e}),r.extensions&&gs(s,u,r),u})}createUniqueName(e){const t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Rf(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=k1(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Rf(new Ut,c,t),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?D1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const v=h[d],m=a[d];let p;const _=c[d];if(m.mode===qn.TRIANGLES||m.mode===qn.TRIANGLE_STRIP||m.mode===qn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Kx(v,_):new Pe(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===qn.TRIANGLE_STRIP?p.geometry=wf(p.geometry,_d):m.mode===qn.TRIANGLE_FAN&&(p.geometry=wf(p.geometry,Nc));else if(m.mode===qn.LINES)p=new Jx(v,_);else if(m.mode===qn.LINE_STRIP)p=new $o(v,_);else if(m.mode===qn.LINE_LOOP)p=new Qx(v,_);else if(m.mode===qn.POINTS)p=new Vd(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&U1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Li(p,r),m.extensions&&gs(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&gs(s,u[0],r),u[0];const f=new pn;r.extensions&&gs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new fn(un.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Wo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Li(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const f=new Be;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new gh(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],g=s.samplers[d.sampler],v=d.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let _=0,y=f.length;_<y;_++){const x=f[_],P=d[_],A=g[_],R=v[_],C=m[_];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const w=n._createAnimationTracks(x,P,A,R,C);if(w)for(let b=0;b<w.length;b++)p.push(w[b])}return new zc(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,O1)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new zd:c.length>1?h=new pn:c.length===1?h=c[0]:h=new Ct,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Li(h,r),r.extensions&&gs(n,h,r),r.matrix!==void 0){const u=new Be;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new pn;n.name&&(r.name=s.createUniqueName(n.name)),Li(r,n),n.extensions&&gs(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof li||f instanceof Qt)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];ji[r.path]===ji.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(ji[r.path]){case ji.weights:c=br;break;case ji.rotation:c=Sr;break;case ji.position:case ji.scale:c=wr;break;default:switch(n.itemSize){case 1:c=br;break;case 2:case 3:default:c=wr;break}break}const h=s.interpolation!==void 0?L1[s.interpolation]:xa,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const g=new c(l[f]+"."+ji[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Xc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Sr?I1:op;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function z1(i,e,t){const n=e.attributes,s=new vi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new T(l[0],l[1],l[2]),new T(c[0],c[1],c[2])),o.normalized){const h=Xc(lr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new T,l=new T;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const v=Xc(lr[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new _i;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Rf(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Wc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return nt.workingColorSpace!==Sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Li(i,e),z1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?N1(i,e.targets,t):i})}function H1(i){const e=new Map,t=new Map,n=i.clone();return lp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function lp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)lp(i.children[n],e.children[n],t)}const Cf="./models/",G1=new a1,V1=i=>new Promise((e,t)=>G1.load(i,e,void 0,t)),Nn={models:{},clips:{},props:{},heights:{}},cp={Engineer:1.05,OrcBrute:1.25,BlackKnight:1.2,CombatMech:1.3,Monstrosity:1.35,FrostGolem:1.4,Clanker:1.3,Barbarian:1.12};async function W1(i){const e=new Set,t=new Set;for(const r of[...Object.values(dt).flatMap(a=>Object.values(a.units)),...Object.values(nn)])e.add(r.model),r.right&&t.add(r.right),r.left&&t.add(r.left);const n=[];for(const r of["General","MovementBasic","CombatMelee","CombatRanged"])n.push(["anim",r,`anims/Rig_Medium_${r}.glb`]);for(const r of e)n.push(["model",r,`units/${r}.glb`]);for(const r of t)n.push(["prop",r,`props/${r}${r==="Orc_Axe"?".gltf.glb":".gltf"}`]);let s=0;await Promise.all(n.map(async([r,a,o])=>{const l=await V1(Cf+o);if(r==="anim")for(const c of l.animations)Nn.clips[c.name]=c;else if(r==="model"){if(a==="OrcRaider"){const u=await new Jd().loadAsync(Cf+"units/orc_texture.png");u.flipY=!1,u.colorSpace=Vt,l.scene.traverse(f=>{f.isMesh&&!f.material.map&&(f.material.map=u,f.material.needsUpdate=!0)})}l.scene.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!1,u.frustumCulled=!1,u.material&&(u.material.roughness=Math.max(.55,u.material.roughness??.8)))});const c=new vi().setFromObject(l.scene),h=c.max.y-c.min.y||1;Nn.models[a]=l.scene,Nn.heights[a]=2.2*(cp[a]||1)/h}else l.scene.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),Nn.props[a]=l.scene;i==null||i(++s/n.length)}));for(const r of Object.values(Nn.clips))r.tracks=r.tracks.filter(a=>!(a.name.startsWith("root.")&&a.name.endsWith(".position")))}function Ah(i,e={}){const t=Nn.models[i],n=H1(t),s=Nn.heights[i];n.scale.setScalar(s);let r=null,a=null;n.traverse(c=>{c.name==="handslot.r"&&(r=c),c.name==="handslot.l"&&(a=c)}),e.right&&Nn.props[e.right]&&r&&r.add(Nn.props[e.right].clone()),e.left&&Nn.props[e.left]&&a&&a.add(Nn.props[e.left].clone());const o=[];n.traverse(c=>{c.isMesh&&(c.material=c.material.clone(),X1(c.material),o.push(c.material))});const l=new Gy(n);return{root:n,mixer:l,mats:o}}function X1(i){const e={value:new fe(0,0,0)},t={value:0};i.userData.rim=e,i.userData.flash=t,i.onBeforeCompile=n=>{n.uniforms.uRim=e,n.uniforms.uFlash=t,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim; uniform float uFlash;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float rimF = pow(1.0 - clamp(abs(dot(normalize(vViewPosition), normal)), 0.0, 1.0), 2.4);
        totalEmissiveRadiance += uRim * rimF * 1.6 + vec3(1.0, 0.92, 0.85) * uFlash;`)}}function To(i,e,t=1){var n;for(const s of i)(n=s.userData.rim)==null||n.value.set(e).multiplyScalar(t)}function $1(i,e){for(const t of i)t.userData.flash&&(t.userData.flash.value=e)}const Sa=i=>Nn.clips[i]||Nn.clips.Idle_A;class wa extends Pe{constructor(){const e=wa.SkyShader,t=new Yt({name:e.name,uniforms:xr.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Mn,depthWrite:!1});super(new Mt(1,1,1),t),this.isSky=!0}}wa.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new T},up:{value:new T(0,1,0)}},vertexShader:`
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

		}`};const hp=`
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
`,q1=`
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
}`;function Y1(i,e,t=1){return i.defines={...i.defines||{},KIND:e},i.customProgramCacheKey=()=>"surf"+e+"_"+t,i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWP = (modelMatrix*vec4(transformed,1.0)).xyz; vWN = normalize(mat3(modelMatrix)*objectNormal);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`+hp+q1).replace("#include <color_fragment>",`#include <color_fragment>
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
          normal = normalize((viewMatrix*vec4(wn,0.0)).xyz); }`)},i}const Bl=new Map;function $t(i,e,t={}){const n=i+":"+e+":"+JSON.stringify(t);if(Bl.has(n))return Bl.get(n);const s=Y1(new Wt({color:e,roughness:.85,metalness:0,...t}),{stone:0,plank:1,log:2,thatch:3,metal:4,flesh:5,tile:6,block:7,rock:8}[i],t.bump??1);return Bl.set(n,s),s}const cr=(i,e=2.5)=>new Wt({color:1118481,emissive:i,emissiveIntensity:e,roughness:.6}),K1=`
uniform vec3 uTeamA; uniform vec3 uTeamB; uniform float uTime;
float pathMask(vec2 p){ float w = 2.3 + 0.5*sin(p.y*0.31) + 0.4*vn(p*0.4);
  float road = 1.0 - smoothstep(w, w+1.2, abs(p.x + sin(p.y*0.12)*0.8));
  road *= step(abs(p.y), 27.0); return road; }
float plaza(vec2 p){ float a = length(p - vec2(0.0, 21.0)), b = length(p - vec2(0.0, -21.0)), c = length(p);
  float n = vn(p*0.9)*1.2; return max(max(1.0 - smoothstep(6.4+n, 7.6+n, a), 1.0 - smoothstep(6.4+n, 7.6+n, b)), 1.0 - smoothstep(5.6+n, 6.8+n, c)); }
vec3 ground(vec2 p, out float h, out float rough){
  float g = fbm(p*0.13), g2 = fbm(p*0.045 + 7.0);
  vec3 grass = mix(vec3(0.17,0.30,0.08), vec3(0.31,0.45,0.13), g);
  grass = mix(grass, vec3(0.46,0.45,0.20), smoothstep(0.5, 0.75, g2)*0.55);
  float blade = vn(p*vec2(11.0, 4.5)) * vn(p*vec2(5.0, 13.0) + 3.0);
  grass *= 0.78 + 0.5*blade; h = blade*0.35; rough = 0.95;
  float fl = h21(floor(p*2.6)); vec2 fc = fract(p*2.6) - 0.5;
  if (fl > 0.982 && length(fc) < 0.16) { grass = mix(vec3(1.0,0.95,0.6), vec3(1.0,0.55,0.75), step(0.991, fl)); h += 0.2; }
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
  // takım bölgeleri: ince renkli kenar çizgisi
  float edge = arena * (1.0 - smoothstep(0.0, 0.12, abs(abs(p.x) - 15.0)));
  col = mix(col, p.y > 0.0 ? uTeamA : uTeamB, edge*0.0);
  return col;
}`;function j1(i){const e=new Wt({color:16777215,roughness:.95});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,i),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWP = (modelMatrix*vec4(transformed,1.0)).xyz; vWN = normalize(mat3(modelMatrix)*objectNormal);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`+hp+K1).replace("#include <color_fragment>",`#include <color_fragment>
        float gH, gR; diffuseColor.rgb = ground(vWP.xz, gH, gR);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*0.8 + vec3(0.04,0.05,0.0), smoothstep(1.5, 8.0, vWP.y));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = gR;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { float e = 0.03, h1, h2, r_; ground(vWP.xz + vec2(e,0.0), h1, r_); ground(vWP.xz + vec2(0.0,e), h2, r_);
          vec3 wn = normalize(normalize(vWN) - vec3((h1-gH)/e, 0.0, (h2-gH)/e)*0.05);
          normal = normalize((viewMatrix*vec4(wn,0.0)).xyz); }`)},e}const Ar={uTime:{value:0},uWind:{value:.4}};let $c=7;const _s=()=>($c=$c*16807%2147483647)/2147483647,Tt=(i,e)=>i+_s()*(e-i);function ho(i,e){const t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}function zl(i,e){const t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(ho(t,n)*(1-a)+ho(t+1,n)*a)*(1-o)+(ho(t,n+1)*(1-a)+ho(t+1,n+1)*a)*o}const Rh=(i,e)=>zl(i,e)*.5+zl(i*2.1,e*2.1)*.3+zl(i*4.3,e*4.3)*.2;function ra(i,e){const t=Math.max(0,Math.abs(i)-17),n=Math.max(0,Math.abs(e)-28.5),s=Math.hypot(t,n);return s<=0?0:Math.min(1,s/10)**2*(2+Rh(i*.06,e*.06)*9)+s*.08}const Z1={day:{sun:[.55,.62,.45],sunC:16773340,sunI:3,hemiS:12375807,hemiG:5916208,hemiI:1.05,exp:.82,fog:13097450,turb:3.5,ray:1.2,env:.35,warm:0},golden:{sun:[-.7,.32,.55],sunC:16762506,sunI:3.2,hemiS:16766640,hemiG:4861984,hemiI:.85,exp:.86,fog:15320218,turb:6,ray:2.2,env:.3,warm:1},dusk:{sun:[.6,.2,-.6],sunC:16751210,sunI:2.2,hemiS:9347288,hemiG:2760752,hemiI:.9,exp:.95,fog:9078440,turb:8,ray:3,env:.28,warm:.5}};function J1(i,e,t,n="day",s=3843839,r=16730698){const a=Z1[n];$c=7;const o={flames:[],braziers:[],banners:[]},l=new wa;l.scale.setScalar(3e3),i.add(l);const c=l.material.uniforms;c.turbidity.value=a.turb,c.rayleigh.value=a.ray,c.mieCoefficient.value=.005,c.mieDirectionalG.value=.82;const h=new T(...a.sun).normalize();c.sunPosition.value.copy(h).multiplyScalar(1e3);const u=new kc(e),f=new mh,d=new wa;d.scale.setScalar(3e3);for(const se of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])d.material.uniforms[se].value=c[se].value;d.material.uniforms.sunPosition.value.copy(c.sunPosition.value),f.add(d),i.environment=u.fromScene(f,0,1,4e3).texture,i.environmentIntensity=a.env;const g=new Do(a.sunC,a.sunI);g.position.copy(h).multiplyScalar(80),g.castShadow=!0;const v=t.high?4096:2048;g.shadow.mapSize.set(v,v),Object.assign(g.shadow.camera,{left:-30,right:30,top:36,bottom:-36,near:10,far:200}),g.shadow.bias=-25e-5,g.shadow.normalBias=.03,g.shadow.radius=3,i.add(g,g.target);const m=new Qd(a.hemiS,a.hemiG,a.hemiI);i.add(m),i.fog=new ph(a.fog,70,190),e.toneMappingExposure=a.exp,o.sun=g,o.preset=a;const p={uTeamA:{value:new fe(s)},uTeamB:{value:new fe(r)},uTime:Ar.uTime},_=150,y=170,x=t.high?220:150,P=new zn(_,y,x,x).rotateX(-Math.PI/2),A=P.attributes.position;for(let se=0;se<A.count;se++)A.setY(se,ra(A.getX(se),A.getZ(se)));P.computeVertexNormals();const R=new Pe(P,j1(p));R.receiveShadow=!0,i.add(R),o.ground=R;const C=$t("stone",10130052),w=$t("stone",8024680);$t("plank",8017462);const b=$t("metal",5920080),I=[],z=(se,Ae,G,J)=>{const de=new Mt(G,.9,.7);de.rotateY(J),de.translate(se,.45,Ae),I.push(de);const oe=new Mt(G+.1,.16,.85);oe.rotateY(J),oe.translate(se,.98,Ae),I.push(oe)};for(const se of[-1,1])z(se*15.9,-13.5,25,Math.PI/2),z(se*15.9,13.5,25,Math.PI/2);for(const se of[-1,1])z(-10.2,se*27.2,11.4,0),z(10.2,se*27.2,11.4,0);const O=new Pe(jo(I),C);O.castShadow=O.receiveShadow=!0,i.add(O);const $=(se,Ae,G)=>{const J=new pn;J.position.set(se,0,Ae);const de=new Pe(new Mt(1.3,2.6,1.3),w);de.position.y=1.3,de.castShadow=de.receiveShadow=!0,J.add(de);const oe=new Pe(new Mt(1.6,.3,1.6),C);oe.position.y=2.75,oe.castShadow=!0,J.add(oe);const De=new Pe(new ut(.62,.38,.45,12),b);De.position.y=3.1,De.castShadow=!0,J.add(De);const He=new Pe(new ut(.52,.52,.06,12),cr(16734746,2.2));if(He.position.y=3.32,J.add(He),o.braziers.push(new T(se,3.4,Ae)),G!=null){const Xe=qc(G?r:s,1,1.9);Xe.position.set(0,2.45,.7*Math.sign(-se||1)),Xe.rotation.y=se<0?Math.PI/2:-Math.PI/2,Xe.position.set(Math.sign(-se)*.66,2.45,0),J.add(Xe),o.banners.push(Xe)}return i.add(J),J};for(const[se,Ae]of[[-15.9,-27.2],[15.9,-27.2],[-15.9,27.2],[15.9,27.2]])$(se,Ae,null);for(const se of[-1,1])for(const Ae of[9,19])$(-15.9,se*Ae,se>0?0:1),$(15.9,se*Ae,se>0?0:1);$(-15.9,0,null),$(15.9,0,null),o.rift=sM(i,C,w);const K=[],q=[],Q=[],V=[];let ce=0;for(;K.length+q.length<(t.high?260:150)&&ce++<8e3;){const se=Tt(-72,72),Ae=Tt(-82,82);if(Math.abs(se)<19.5&&Math.abs(Ae)<31||Math.abs(se)<9&&Math.abs(Ae)<90&&_s()<.7)continue;const G=ra(se,Ae);(G>4||Rh(se*.05+3,Ae*.05)>.55?q:K).push([se,G,Ae,Tt(.85,1.45),_s()*6.28])}for(let se=0;se<(t.high?160:90);se++){const Ae=Tt(-60,60),G=Tt(-70,70);Math.abs(Ae)<17.5&&Math.abs(G)<29||Q.push([Ae,ra(Ae,G),G,Tt(.6,1.3),_s()*6.28])}for(let se=0;se<(t.high?90:55);se++){const Ae=Tt(-65,65),G=Tt(-75,75);Math.abs(Ae)<18&&Math.abs(G)<29.5||V.push([Ae,ra(Ae,G),G,Tt(.5,2.6),_s()*6.28])}for(const[se,Ae]of[[-12.5,-6],[12.5,6],[-12,12],[12,-12]])V.push([se,0,Ae,.55,_s()*6]);uo(i,Q1(),Eo(.05),K,!0),uo(i,eM(),Eo(.035),q,!0),uo(i,tM(),Eo(.08),Q,!0),uo(i,nM(),new Wt({vertexColors:!0,roughness:.95}),V,!1),iM(i,t);const _e=new ts(1,1,7,3),Ie=new Wt({color:6123134,roughness:1,flatShading:!0});for(let se=0;se<18;se++){const Ae=se/18*Math.PI*2,G=Tt(130,170),J=new Pe(_e,Ie);J.position.set(Math.cos(Ae)*G,0,Math.sin(Ae)*G);const de=Tt(25,55);J.scale.set(de*Tt(1,1.8),de*Tt(.8,1.3),de),J.position.y=J.scale.y*.42,J.rotation.y=_s()*6,i.add(J)}return o}function Eo(i){const e=new Wt({vertexColors:!0,roughness:.85});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,Ar),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime, uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 ip = vec3(instanceMatrix[3][0], 0.0, instanceMatrix[3][2]);
        float hk = max(0.0, position.y - 0.4);
        float sw = sin(uTime*(1.4+uWind) + ip.x*0.21 + ip.z*0.17) + 0.35*sin(uTime*3.3 + ip.x);
        transformed.x += sw * uWind * hk * ${i.toFixed(3)}; transformed.z += sw * uWind * hk * ${(i*.6).toFixed(3)};`)},e}function uo(i,e,t,n,s){if(!n.length)return;const r=new yr(e,t,n.length),a=new Be,o=new An,l=new T(0,1,0),c=new fe;return n.forEach(([h,u,f,d,g],v)=>{o.setFromAxisAngle(l,g),r.setMatrixAt(v,a.compose(new T(h,u-.05,f),o,new T(d,d*Tt(.9,1.15),d))),s&&r.setColorAt(v,c.setHSL(Tt(-.02,.04),Tt(0,.15),Tt(.85,1.1)))}),r.castShadow=!0,r.receiveShadow=!0,i.add(r),r}function Ta(i,e,t,n,s,r=.08){i=i.index?i.toNonIndexed():i;const a=i.attributes.position,o=a.count,l=new Float32Array(o*3),c=new fe(e),h=new fe(t),u=new fe;for(let f=0;f<o;f++){const d=un.clamp((a.getY(f)-n)/(s-n),0,1);u.copy(c).lerp(h,d*d*(3-2*d));const g=1+(Math.random()-.5)*r;l[f*3]=u.r*g,l[f*3+1]=u.g*g,l[f*3+2]=u.b*g}return i.setAttribute("color",new Bt(l,3)),i.attributes.uv&&i.deleteAttribute("uv"),i}function Ch(i,e,t=1.6){const n=i.attributes.position,s=new T;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);const a=Rh(s.x*t+10,s.z*t+s.y*1.3);s.multiplyScalar(1+(a-.5)*e),n.setXYZ(r,s.x,s.y,s.z)}return i.computeVertexNormals(),i}function Q1(){const i=[Ta(new ut(.16,.3,2.2,8,3).translate(0,1.1,0),3877404,6966323,0,2.2)],e=[[0,3.1,0,1.55],[.95,2.7,.35,1.05],[-.85,2.85,-.3,1.1],[.2,3.7,-.5,1],[-.3,2.55,.85,.95]];for(const[t,n,s,r]of e){const a=Ch(new Dr(r,2),.45,1.3);a.translate(t,n,s),i.push(Ta(a,2046482,7313973,1.8,4.6,.14))}return jo(i)}function eM(){const i=[Ta(new ut(.12,.22,1.6,7).translate(0,.8,0),3877404,5914672,0,1.6)];return[[1.55,1.6,1.4],[1.25,1.5,2.3],[.95,1.35,3.1],[.62,1.2,3.85]].forEach(([e,t,n])=>{const s=new ts(e,t,11,2,!0),r=s.attributes.position;for(let a=0;a<r.count;a++){const o=r.getY(a);if(o<-t/2+.01){const l=Math.atan2(r.getZ(a),r.getX(a)),c=1+.18*Math.sin(l*11);r.setX(a,r.getX(a)*c),r.setZ(a,r.getZ(a)*c),r.setY(a,o-.12*Math.abs(Math.sin(l*5.5)))}}s.computeVertexNormals(),s.translate(0,n,0),i.push(Ta(s,1058330,4156986,1,4.6,.12))}),jo(i)}function tM(){const i=[];for(const[e,t,n,s]of[[0,.45,0,.7],[.5,.35,.2,.5],[-.45,.38,-.15,.55]]){const r=Ch(new Dr(s,2),.5,2);r.translate(e,t,n),i.push(Ta(r,1914128,6195758,0,1.1,.15))}return jo(i)}function nM(){const i=Ch(new Dr(1,2),.55,.9);i.scale(1,.62,.9);const e=i.toNonIndexed();e.computeVertexNormals();const t=e.attributes.position,n=e.attributes.normal,s=new Float32Array(t.count*3),r=new fe;for(let a=0;a<t.count;a++){const o=n.getY(a),l=.82+Math.random()*.12;r.setRGB(.52*l,.5*l,.47*l),o>.55&&r.lerp(new fe(4876840),(o-.55)*1.6),s.set([r.r,r.g,r.b],a*3)}return e.setAttribute("color",new Bt(s,3)),e.attributes.uv&&e.deleteAttribute("uv"),e}function qc(i,e=1.2,t=2){const n=new zn(e,t,6,8);n.translate(0,-t/2,0);const s=n.attributes.position;for(let l=0;l<s.count;l++){const c=s.getY(l);c<-t+.01&&Math.abs(s.getX(l))<.01&&s.setY(l,c-t*.18)}const r=new Wt({color:i,roughness:.8,side:yn});r.onBeforeCompile=l=>{Object.assign(l.uniforms,Ar),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd = -position.y; transformed.z += sin(dd*2.2 - uTime*(3.0+uWind*4.0) + position.x)*0.12*dd*(0.4+uWind);`)};const a=new Pe(n,r);a.castShadow=!0;const o=new Pe(new ut(.04,.04,e+.2,6).rotateZ(Math.PI/2),$t("metal",9075280));return a.add(o),a}function iM(i,e){const t=new Ut,n=[],s=[],r=new fe(2375695),a=new fe(10273358);for(let m=0;m<4;m++){const p=m/4*Math.PI+Math.random()*.5,_=(Math.random()-.5)*.3,y=(Math.random()-.5)*.3,x=.35+Math.random()*.3,P=.045,A=(Math.random()-.5)*.15,R=Math.cos(p)*P,C=Math.sin(p)*P;n.push(_-R,0,y-C,_+R,0,y+C,_+R*.5+A,x*.55,y+C*.5,_-R,0,y-C,_+R*.5+A,x*.55,y+C*.5,_-R*.5+A,x*.55,y-C*.5,_-R*.5+A,x*.55,y-C*.5,_+R*.5+A,x*.55,y+C*.5,_+A*2.2,x,y);const w=r.clone().lerp(a,.55);s.push(...r.toArray(),...r.toArray(),...w.toArray(),...r.toArray(),...w.toArray(),...w.toArray(),...w.toArray(),...w.toArray(),...a.toArray())}t.setAttribute("position",new ot(n,3)),t.setAttribute("color",new ot(s,3)),t.computeVertexNormals();const o=e.high?42e3:16e3,l=Eo(.4);l.side=yn;const c=new yr(t,l,o),h=new Be,u=new An,f=new T(0,1,0),d=new fe;let g=0,v=0;for(;g<o&&v++<o*5;){const m=Math.random()<.45,p=m?Tt(-15,15):Tt(-55,55),_=m?Tt(-26,26):Tt(-65,65),y=Math.abs(p)<15.2&&Math.abs(_)<26.8;if(y){const P=Math.abs(p+Math.sin(_*.12)*.8)<3.4,A=Math.hypot(p,_-21)<8.2||Math.hypot(p,_+21)<8.2||Math.hypot(p,_)<7.4;if(P||A)continue}else if(Math.abs(p)<16.6&&Math.abs(_)<28)continue;u.setFromAxisAngle(f,Math.random()*6.28);const x=y?Tt(.55,.95):Tt(.8,1.6);c.setMatrixAt(g,h.compose(new T(p,ra(p,_)-.02,_),u,new T(x,x,x))),c.setColorAt(g,d.setHSL(Tt(.2,.27),Tt(.35,.55),Tt(.75,1.05))),g++}c.count=g,c.receiveShadow=!0,i.add(c)}function sM(i,e,t){const n=new pn;i.add(n);const s=new Pe(new ut(3.4,3.8,.35,32),$t("block",8222056));s.position.y=.17,s.receiveShadow=s.castShadow=!0,n.add(s);const r=new Pe(new Mr(2.6,3.1,48).rotateX(-Math.PI/2),cr(9067775,1.6));r.position.y=.36,n.add(r);const a=[];for(let v=0;v<6;v++){const m=v/6*Math.PI*2+.26,p=2.2+v%2*.8,_=new Pe(rM(.7,p,.55),t);_.position.set(Math.cos(m)*4.9,p/2,Math.sin(m)*4.9),_.rotation.y=-m,_.rotation.z=(Math.random()-.5)*.12,_.castShadow=_.receiveShadow=!0,n.add(_);const y=new Pe(new Mt(.08,p*.55,.3),cr(10517503,2));y.position.set(Math.cos(m)*4.62,p*.5,Math.sin(m)*4.62),y.rotation.y=-m,n.add(y),a.push(y)}const o=new Yt({uniforms:{uTime:Ar.uTime,uA:{value:new fe(6962431)},uB:{value:new fe(3794687)},uPower:{value:1}},transparent:!0,depthWrite:!1,side:yn,blending:Fn,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uTime, uPower; uniform vec3 uA, uB;
      void main(){ vec2 p = vUv - 0.5; float r = length(p)*2.0; float a = atan(p.y, p.x);
        float sw = sin(a*3.0 + r*9.0 - uTime*3.0)*0.5 + 0.5; float sw2 = sin(a*5.0 - r*14.0 + uTime*2.0)*0.5 + 0.5;
        float m = smoothstep(1.0, 0.15, r) * (0.35 + 0.65*sw*sw2) + smoothstep(0.35, 0.0, r);
        vec3 c = mix(uA, uB, sw2) * m * 1.6 * uPower; gl_FragColor = vec4(c, m*0.9); }`}),l=new Pe(new ba(2.4,48),o);l.rotation.x=-Math.PI/2,l.position.y=.42,n.add(l);const c=new Pe(new ba(1.5,48),o);c.position.y=2.6,c.rotation.x=-Math.PI/2,n.add(c);const h=new Yt({uniforms:{uTime:Ar.uTime,uC:{value:new fe(10185727)}},transparent:!0,depthWrite:!1,blending:Fn,side:yn,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; uniform float uTime; uniform vec3 uC; void main(){ float e = sin(vUv.x*3.14159); float f = (1.0 - vUv.y); float s = 0.6 + 0.4*sin(vUv.y*20.0 - uTime*5.0); gl_FragColor = vec4(uC*e*e*f*s*0.55, 1.0); }"}),u=new Pe(new ut(.55,1.1,14,24,1,!0),h);u.position.y=7.4,n.add(u);const f=[];for(let v=0;v<5;v++){const m=new Pe(new bh(.32,0),new Wt({color:14207231,emissive:9067775,emissiveIntensity:1.6,roughness:.2,metalness:.3}));m.scale.y=1.8,m.castShadow=!0,n.add(m),f.push(m)}const d=new Yt({uniforms:{uK:{value:0},uC:{value:new fe(3843839)}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; uniform float uK; uniform vec3 uC; void main(){ vec2 p = vUv - 0.5; float a = atan(p.x, -p.y)/6.28318 + 0.5; float on = step(a, abs(uK)); gl_FragColor = vec4(mix(vec3(0.15), uC, on), 0.25 + on*0.6); }"}),g=new Pe(new Mr(4.25,4.6,64).rotateX(-Math.PI/2),d);return g.position.y=.06,n.add(g),{group:n,vortex:o,beam:h,crys:f,stones:a,cap:d,rune:r}}function rM(i,e,t){const n=new Mt(i,e,t,2,4,2),s=n.attributes.position;for(let r=0;r<s.count;r++){const a=s.getY(r);s.setX(r,s.getX(r)*(1-(a/e+.5)*.25)),s.setZ(r,s.getZ(r)*(1-(a/e+.5)*.25))}return n.computeVertexNormals(),n}function Pf(i,e,t,n,s,r){Ar.uTime.value=e;const a=i.rift,o=t<0?10185727:t===s?3843839:16730698;a.beam.uniforms.uC.value.lerp(new fe(o),.05),a.vortex.uniforms.uA.value.lerp(new fe(t<0?6962431:t===s?2780415:16722490),.05),a.vortex.uniforms.uPower.value=1+(r?.8:0)+Math.sin(e*3)*.1,a.cap.uniforms.uK.value=n,a.cap.uniforms.uC.value.set(n*-1>0?16730698:3843839),a.crys.forEach((l,c)=>{const h=e*.6+c/a.crys.length*Math.PI*2;l.position.set(Math.cos(h)*2.2,2.2+Math.sin(e*1.7+c)*.4,Math.sin(h)*2.2),l.rotation.y=e*2+c})}function aM(i,e=.92,t=1,n=-.72,s=.93){const r=new T(0,0,2.2*t),a=[[-15.5,-26],[15.5,-26],[-15.5,27],[15.5,27],[0,-27.5]].map(([h,u])=>new T(h,0,u*t));a.push(new T(0,7,-24*t));const o=h=>{i.position.set(0,Math.sin(e)*h,r.z+Math.cos(e)*h*t),i.lookAt(r),i.updateMatrixWorld(),i.updateProjectionMatrix()},l=()=>a.map(h=>h.clone().project(i));let c=60;for(let h=0;h<8;h++){let u=15,f=200;for(let p=0;p<24;p++){const _=(u+f)/2;o(_),l().every(y=>Math.abs(y.x)<.97&&y.y<s&&y.y>n)?f=_:u=_}c=f,o(c);const d=l().map(p=>p.y),g=Math.max(...d),v=Math.min(...d),m=(s-g-(v-n))/2;if(Math.abs(m)<.01)break;r.z+=m*(55/Math.max(.2,g-v))*.5*t}return o(c),{target:r,dist:c}}function Le(i,e,t,n=0,s=0,r=0,a=0,o=!0){const l=new Pe(e,t);return l.position.set(n,s,r),l.rotation.y=a,l.castShadow=o,l.receiveShadow=!0,i.add(l),l}function oM(i,e,t,n,s,r=.42,a=.5){for(let o=0;o<s;o++){const l=o/s*Math.PI*2;Le(i,new Mt(r,a,.34),e,Math.cos(l)*t,n+a/2,Math.sin(l)*t,-l)}}function lM(i,e,t,n,s,r=.85){for(let a=-t/2+.25;a<=t/2-.2;a+=r)Le(i,new Mt(.42,.5,.36),e,a,s+.25,n/2),Le(i,new Mt(.42,.5,.36),e,a,s+.25,-n/2);for(let a=-n/2+.25;a<=n/2-.2;a+=r)Le(i,new Mt(.36,.5,.42),e,t/2,s+.25,a),Le(i,new Mt(.36,.5,.42),e,-t/2,s+.25,a)}const fo=(i,e=.25)=>{const t=i.attributes.position,n=new T;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);const r=Math.sin(n.x*3.1+n.y*2.3)*Math.sin(n.z*2.7-n.y*1.9);n.multiplyScalar(1+r*e),t.setXYZ(s,n.x,n.y,n.z)}return i.computeVertexNormals(),i};function up(i,e,t,n){const s=new pn;s.position.set(0,0,t),s.rotation.y=n>0?0:Math.PI;const r={group:s,fires:[],turret:null,muzzle:new T(0,6,0),parts:[]},a=$t("block",9077108);Le(s,new ut(4.3,4.7,.6,8),a,0,.3,0,Math.PI/8),Le(s,new Mt(2.6,.3,1.2),a,0,.15,-4.7);const o=(c,h,u,f=1)=>{r.fires.push(new T(c,h,u)),Le(s,new ut(.18*f,.12*f,.5*f,8),$t("metal",4867136),c,h-.2*f,u)},l=new pn;if(r.turret=l,i==="kok"){const c=$t("log",8016434),h=$t("thatch",11770456),u=new Wt({color:15260864,roughness:.6}),f=$t("plank",9068608);for(let m=0;m<30;m++){const p=m/30*Math.PI*2;if(Math.abs(p-Math.PI*1.5)<.32)continue;const _=2.2+Math.random()*.7;Le(s,new ut(.22,.26,_,8),c,Math.cos(p)*4.1,.6+_/2,Math.sin(p)*4.1),Le(s,new ts(.22,.5,8),c,Math.cos(p)*4.1,.6+_+.25,Math.sin(p)*4.1)}Le(s,new ut(2.4,2.7,2.6,16),f,0,1.9,0);const d=new ts(3.4,3.2,18,3);Le(s,d,h,0,4.8,0),Le(s,new ut(3.45,3.3,.35,18,1,!0),h,0,3.3,0);for(const m of[-1,1])Le(s,new Ss(1.2,.13,8,16,Math.PI*.8),u,m*1.4,1.6,-4.2,0).rotation.set(0,0,m>0?.3:Math.PI-.3);for(const[m,p]of[[-2.4,-3],[2.4,-3]])Le(s,new ut(.16,.2,3,8),c,m,2.1,p),Le(s,new on(.38,12,10),u,m,3.8,p),o(m,4.4,p,.8);r.muzzle.set(0,7.6,0),Le(l,new ut(.6,.8,.6,10),c,0,0,0);const g=Le(l,new Mt(.25,.25,2.6),c,0,.5,.2);g.rotation.x=-.5,Le(l,new on(.42,10,8),$t("rock",9078140),0,1.1,-.9),l.position.set(0,6.6,0);const v=qc(e,1.3,2);v.position.set(0,9.4,.2),s.add(v),Le(s,new ut(.06,.06,3,6),c,0,8.3,0)}else if(i==="demir"){const c=$t("stone",10656912),h=$t("stone",8222573),u=$t("tile",e),f=$t("plank",6965802);Le(s,new Mt(4.4,5.2,4.4),c,0,3.2,0),lM(s,c,4.4,4.4,5.8);for(const[g,v]of[[3.2,3.2],[-3.2,3.2],[3.2,-3.2],[-3.2,-3.2]]){Le(s,new ut(1.15,1.3,5.6,16),h,g,3.4,v),oM(s,h,1.15,6.2,8,.36);const m=Le(s,new ts(1.45,2.2,16),u,g,7.6,v);m.position.y=7.4;const p=qc(e,.7,1.1);p.position.set(g,9.7,v),s.add(p),Le(s,new ut(.04,.04,1.4,6),f,g,9.2,v)}for(const[g,v,m,p]of[[0,3.2,4.2,.8],[0,-3.2,4.2,.8],[3.2,0,.8,4.2],[-3.2,0,.8,4.2]])Le(s,new Mt(m,3.2,p),h,g,2.2,v);Le(s,new Mt(1.6,2.4,.3),f,0,1.8,-3.65),Le(s,new Ss(.8,.12,6,16,Math.PI),h,0,3,-3.6,0),o(-1.3,3.4,-3.75,.7),o(1.3,3.4,-3.75,.7),r.muzzle.set(0,7.2,0),Le(l,new Mt(.5,.5,2.4),f,0,.2,0);const d=Le(l,new Ss(1,.08,6,20,Math.PI),f,0,.25,-.7);d.rotation.x=Math.PI/2,Le(l,new ut(.4,.5,.5,8),h,0,-.2,0),l.position.set(0,6.6,0)}else if(i==="yildiz"){const c=$t("metal",12107976),h=$t("metal",5265503),u=cr(e,2.6);Le(s,new ut(3.4,4,2.4,6),c,0,1.8,0,Math.PI/6),Le(s,new ut(2.4,3.2,2.4,6),c,0,4.2,0,Math.PI/6);for(let d=0;d<6;d++){const g=d/6*Math.PI*2;Le(s,new Mt(.16,1.6,.16),u,Math.cos(g)*3.55,1.9,Math.sin(g)*3.55,-g),Le(s,new Mt(1.2,.5,1),h,Math.cos(g+.5)*3.9,.9,Math.sin(g+.5)*3.9,-g)}Le(s,new Ss(2.8,.08,6,36),u,0,3.05,0).rotation.x=Math.PI/2;const f=Le(s,new on(1.1,18,10,0,Math.PI*2,0,Math.PI/2.6),h,2.2,6.2,1.6);f.rotation.x=-.9,Le(s,new ut(.08,.08,1.4,6),c,2.2,5.6,1.6),Le(s,new ut(.05,.05,3,6),c,-1.8,7,1.2),Le(s,new on(.16,10,8),cr(16726586,3),-1.8,8.5,1.2),Le(s,new Mt(1.8,1.9,.3),h,0,1.6,-3.55),Le(s,new Mt(1.4,.12,.32),u,0,2.7,-3.58),r.muzzle.set(0,7,0),Le(l,new on(.9,18,12,0,Math.PI*2,0,Math.PI/2),c,0,0,0);for(const d of[-.3,.3])Le(l,new ut(.12,.14,1.8,10).rotateX(Math.PI/2),h,d,.35,-.9);Le(l,new Mt(.9,.08,.1),u,0,.55,-.45),l.position.set(0,5.5,0)}else{const c=$t("flesh",6961802),h=$t("flesh",3809360),u=cr(12614655,2.4),f=new Wt({color:14207208,roughness:.5});Le(s,fo(new on(3.2,28,18,0,Math.PI*2,0,Math.PI/1.9),.12),c,0,.5,0),Le(s,fo(new on(1.8,22,14),.15),h,0,3.9,0);for(let d=0;d<7;d++){const g=d/7*Math.PI*2;Le(s,new ts(.35,3.2,10),f,Math.cos(g)*3.1,1.8,Math.sin(g)*3.1).rotation.set(Math.sin(g)*.5,0,-Math.cos(g)*.5)}for(let d=0;d<9;d++){const g=d/9*Math.PI*2+.3;Le(s,new on(.32,14,10),u,Math.cos(g)*2.75,1.4+d%3*.55,Math.sin(g)*2.75)}for(const[d,g]of[[-2.8,-2.4],[2.6,2.4],[-2.2,2.6]])Le(s,fo(new on(1,18,12),.18),h,d,1.2,g),Le(s,new on(.25,10,8),u,d,2.1,g);r.muzzle.set(0,6.5,0),Le(l,fo(new on(.75,16,12),.2),c,0,0,0),Le(l,new ut(.25,.4,1,10).rotateX(Math.PI/2),h,0,.1,-.7),Le(l,new on(.22,10,8),u,0,.1,-1.2),l.position.set(0,5.6,0)}return s.add(l),r.damagePts=[[-2,3.5,1.5],[2.2,4.5,-1],[.5,6,.8]].map(([c,h,u])=>new T(c,h,u)),s.updateMatrixWorld(!0),r.worldPt=c=>c.clone().applyMatrix4(s.matrixWorld),r}const cM=`
attribute float size; attribute float alpha; attribute vec3 color;
varying vec3 vC; varying float vA; uniform float uScale;
void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = size * uScale / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }`,hM=`varying vec3 vC; varying float vA;
void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; float a = 1.0 - smoothstep(0.0, 1.0, r); a = a * a; gl_FragColor = vec4(vC * a * vA, 1.0); }`,uM=`varying vec3 vC; varying float vA;
void main(){ vec2 p = gl_PointCoord - 0.5; float r = length(p) * 2.0;
  float n = 0.82 + 0.18 * sin(p.x * 17.0 + p.y * 11.0) * sin(p.y * 13.0 - p.x * 7.0);
  float a = (1.0 - smoothstep(0.25, 1.0, r)) * n; if (a < 0.01) discard; gl_FragColor = vec4(vC * (0.85 + 0.3 * (0.5 - p.y)), a * vA); }`;class If{constructor(e,t,n){this.n=t,this.i=0,this.live=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.a0=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.c0=new Float32Array(t*3),this.c1=new Float32Array(t*3);const s=new Ut;s.setAttribute("position",new Bt(this.pos,3)),s.setAttribute("color",new Bt(this.col,3)),s.setAttribute("size",new Bt(this.size,1)),s.setAttribute("alpha",new Bt(this.alpha,1)),this.mat=new Yt({vertexShader:cM,fragmentShader:n?hM:uM,uniforms:{uScale:{value:400}},transparent:!0,depthWrite:!1,blending:n?Fn:Es}),this.pts=new Vd(s,this.mat),this.pts.frustumCulled=!1,this.pts.renderOrder=n?6:5,e.add(this.pts);for(let r=0;r<t;r++)this.pos[r*3+1]=-999}emit(e,t,n,s,r,a,o,l,c,h,u,f,d=0,g=0){const v=this.i=(this.i+1)%this.n;this.pos[v*3]=e,this.pos[v*3+1]=t,this.pos[v*3+2]=n,this.vel[v*3]=s,this.vel[v*3+1]=r,this.vel[v*3+2]=a,this.life[v]=this.max[v]=o,this.s0[v]=l,this.s1[v]=c,this.a0[v]=h,this.grav[v]=d,this.drag[v]=g,this.c0[v*3]=u.r,this.c0[v*3+1]=u.g,this.c0[v*3+2]=u.b,this.c1[v*3]=f.r,this.c1[v*3+1]=f.g,this.c1[v*3+2]=f.b}update(e){for(let n=0;n<this.n;n++){if(this.life[n]<=0)continue;if(this.life[n]-=e,this.life[n]<=0){this.pos[n*3+1]=-999,this.alpha[n]=0;continue}const s=1-this.life[n]/this.max[n],r=Math.max(0,1-this.drag[n]*e);this.vel[n*3]*=r,this.vel[n*3+2]*=r,this.vel[n*3+1]=this.vel[n*3+1]*r-this.grav[n]*e,this.pos[n*3]+=this.vel[n*3]*e,this.pos[n*3+1]+=this.vel[n*3+1]*e,this.pos[n*3+2]+=this.vel[n*3+2]*e,this.pos[n*3+1]<.05&&this.grav[n]>0&&(this.pos[n*3+1]=.05,this.vel[n*3+1]*=-.3,this.vel[n*3]*=.6,this.vel[n*3+2]*=.6),this.size[n]=this.s0[n]+(this.s1[n]-this.s0[n])*s,this.alpha[n]=this.a0[n]*Math.min(1,(1-s)*2.2)*Math.min(1,s*12+.3);for(let a=0;a<3;a++)this.col[n*3+a]=this.c0[n*3+a]+(this.c1[n*3+a]-this.c0[n*3+a])*s}const t=this.pts.geometry.attributes;t.position.needsUpdate=t.color.needsUpdate=t.size.needsUpdate=t.alpha.needsUpdate=!0}}function fM(i="rgba(255,255,255,1)",e="rgba(255,255,255,0)",t=128){const n=document.createElement("canvas");n.width=n.height=t;const s=n.getContext("2d"),r=s.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);r.addColorStop(0,i),r.addColorStop(.35,i.replace(/[\d.]+\)$/,"0.55)")),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(0,0,t,t);const a=new qo(n);return a.colorSpace=Vt,a}function dM(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");for(let n=0;n<40;n++){const s=10+Math.random()*40,r=Math.random()*6.28,a=Math.random()*24,o=t.createRadialGradient(64+Math.cos(r)*a,64+Math.sin(r)*a,0,64+Math.cos(r)*a,64+Math.sin(r)*a,s);o.addColorStop(0,"rgba(20,14,10,0.22)"),o.addColorStop(1,"rgba(20,14,10,0)"),t.fillStyle=o,t.fillRect(0,0,128,128)}return new qo(e)}const Dn=i=>new fe(i),bt=(i,e)=>i+Math.random()*(e-i);class pM{constructor(e,t){this.q=t,this.scene=e,this.add=new If(e,t.high?2600:1400,!0),this.norm=new If(e,t.high?1400:800,!1),this.rings=[],this.flashes=[],this.scorch=[],this.debris=[];const n=new Mr(.8,1,48).rotateX(-Math.PI/2);for(let c=0;c<18;c++){const h=new Pe(n,new Ot({transparent:!0,depthWrite:!1,blending:Fn,fog:!1}));h.visible=!1,h.renderOrder=4,e.add(h),this.rings.push({m:h,t:0,d:1,r:1})}const s=fM();for(let c=0;c<24;c++){const h=new qx(new Od({map:s,transparent:!0,depthWrite:!1,blending:Fn,fog:!1}));h.visible=!1,h.renderOrder=7,e.add(h),this.flashes.push({s:h,t:0,d:.1,sz:1})}const r=dM(),a=new zn(1,1).rotateX(-Math.PI/2);for(let c=0;c<14;c++){const h=new Pe(a,new Ot({map:r,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));h.visible=!1,h.renderOrder=1,e.add(h),this.scorch.push({m:h,t:0})}const o=new Yo(.16,0),l=new Wt({color:7169372,roughness:.9,flatShading:!0});this.debMesh=new yr(o,l,120),this.debMesh.castShadow=!0,this.debMesh.count=0,this.debMesh.frustumCulled=!1,e.add(this.debMesh),this.m4=new Be,this.qq=new An,this.v=new T,this.e=new ci}setScale(e,t){const s=e.domElement.height/(2*Math.tan(un.degToRad(t.fov)/2));this.add.mat.uniforms.uScale.value=this.norm.mat.uniforms.uScale.value=s}sparks(e,t=16765562,n=10,s=5,r=3,a=.16){const o=Dn(t),l=Dn(t).multiplyScalar(.3);for(let c=0;c<n;c++){const h=Math.random()*6.28,u=bt(.3,1)*s;this.add.emit(e.x,e.y,e.z,Math.cos(h)*u,bt(.4,1)*r,Math.sin(h)*u,bt(.25,.55),a,a*.4,1,o,l,12,1.5)}}smoke(e,t=6,n=1.4,s=1.3,r=4867650,a=2.2,o=.55){const l=Dn(r),c=Dn(r).lerp(Dn(10130830),.5);for(let h=0;h<t;h++)this.norm.emit(e.x+bt(-.4,.4),e.y+bt(0,.4),e.z+bt(-.4,.4),bt(-.5,.5),s*bt(.6,1.2),bt(-.5,.5),a*bt(.7,1.2),n*.5,n*bt(1.6,2.4),o,l,c,-.15,.8)}fire(e,t=6,n=.9,s=2.2){for(let r=0;r<t;r++)this.add.emit(e.x+bt(-.3,.3),e.y+bt(0,.3),e.z+bt(-.3,.3),bt(-.3,.3),s*bt(.6,1.2),bt(-.3,.3),bt(.35,.7),n,n*.25,.9,Dn(16762976),Dn(13643802),-.5,1)}dust(e,t=8,n=.8,s=2.5,r=11902072){const a=Dn(r),o=Dn(r).multiplyScalar(1.15);for(let l=0;l<t;l++){const c=Math.random()*6.28,h=bt(.5,1)*s;this.norm.emit(e.x,e.y+.15,e.z,Math.cos(c)*h,bt(.3,1.2),Math.sin(c)*h,bt(.6,1.1),n*.6,n*1.8,.45,a,o,-.2,2.5)}}magic(e,t,n=14,s=2.5,r=.35){const a=Dn(t),o=Dn(t).lerp(Dn(16777215),.4);for(let l=0;l<n;l++){const c=Math.random()*6.28,h=bt(.3,1)*s;this.add.emit(e.x,e.y,e.z,Math.cos(c)*h,bt(.5,2.5),Math.sin(c)*h,bt(.4,.9),r,r*.2,1,o,a,-1,2)}}trail(e,t,n=.22,s=.25,r=.8){const a=Dn(t);this.add.emit(e.x,e.y,e.z,0,0,0,s,n,n*.2,r,a,a.clone().multiplyScalar(.4))}blood(e,t=16777215,n=6){this.sparks(e,t,n,2.5,2.5,.12)}flash(e,t=16773824,n=1.6,s=.09){const r=this.flashes.find(a=>!a.s.visible)||this.flashes[0];r.s.visible=!0,r.s.position.copy(e),r.s.material.color.set(t),r.t=0,r.d=s,r.sz=n,r.s.scale.setScalar(n)}ring(e,t=16777215,n=3,s=.5,r=.9){const a=this.rings.find(o=>!o.m.visible)||this.rings[0];a.m.visible=!0,a.m.position.set(e.x,.08,e.z),a.m.material.color.set(t),a.t=0,a.d=s,a.r=n,a.o=r}scorchAt(e,t=2.5){const n=this.scorch.reduce((s,r)=>s.t>r.t?s:r);n.m.visible=!0,n.m.position.set(e.x,.04,e.z),n.m.scale.set(t*2,1,t*2),n.m.rotation.y=Math.random()*6,n.t=0,n.m.material.opacity=1}rubble(e,t=14,n=5){for(let s=0;s<t;s++){const r=Math.random()*6.28,a=bt(.4,1)*n;this.debris.push({x:e.x,y:e.y,z:e.z,vx:Math.cos(r)*a,vy:bt(3,8),vz:Math.sin(r)*a,r:Math.random()*6,vr:bt(-8,8),t:0,sc:bt(.7,2.2)})}this.debris.length>120&&this.debris.splice(0,this.debris.length-120)}impact(e,t,n){switch(t){case"metal":this.sparks(e,16773296,9,4.5,3),this.flash(e,16774352,.9,.06);break;case"blunt":this.dust(e,4,.5,1.6,13615272),this.sparks(e,16769712,4,2.5,2);break;case"ice":this.sparks(e,12577535,10,4,3,.18),this.magic(e,10477823,6,2,.25);break;case"zap":this.sparks(e,n||10475775,8,3.5,2.5),this.flash(e,n||10475775,1,.07);break;case"magic":this.magic(e,n||12946431,16,3),this.flash(e,n||12946431,1.6,.12);break;case"arrow":this.dust(e,2,.35,1,14207144),this.sparks(e,16769184,3,2,1.5,.1);break;default:this.sparks(e,16771264,5,3,2)}}explosion(e,t=1,n=16752704){this.flash(Jr(e.x,e.y+1,e.z),16769184,7*t,.18),this.fire(Jr(e.x,e.y+.3,e.z),Math.round(18*t),1.5*t,3.5*t),this.sparks(Jr(e.x,e.y+.5,e.z),n,Math.round(30*t),8*t,7*t,.22),this.smoke(Jr(e.x,e.y+.5,e.z),Math.round(12*t),2.2*t,2.2,3880497,3,.6),this.dust(e,Math.round(14*t),1.4*t,5*t),this.ring(e,16760944,5*t,.55),this.scorchAt(e,2.4*t),this.rubble(Jr(e.x,e.y+.6,e.z),Math.round(10*t),5*t)}update(e){this.add.update(e),this.norm.update(e);for(const n of this.rings)if(n.m.visible){n.t+=e;const s=n.t/n.d;if(s>=1){n.m.visible=!1;continue}const r=n.r*(.2+.8*(1-(1-s)*(1-s)));n.m.scale.set(r,1,r),n.m.material.opacity=(1-s)*n.o}for(const n of this.flashes)if(n.s.visible){n.t+=e;const s=n.t/n.d;if(s>=1){n.s.visible=!1;continue}n.s.material.opacity=1-s,n.s.scale.setScalar(n.sz*(.8+s*.5))}for(const n of this.scorch)n.m.visible&&(n.t+=e,n.t>14&&(n.m.material.opacity=Math.max(0,1-(n.t-14)/4),n.t>18&&(n.m.visible=!1)));let t=0;for(const n of this.debris){if(n.t+=e,n.t>4)continue;(n.y>.12||n.vy>0)&&(n.vy-=18*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.r+=n.vr*e,n.y<.12&&(n.y=.12,n.vy*=-.3,n.vx*=.5,n.vz*=.5,n.vr*=.5));const s=n.t>3?(n.t-3)*.3:0;this.m4.compose(this.v.set(n.x,n.y-s,n.z),this.qq.setFromEuler(this.e.set(n.r,n.r*.7,0)),new T(n.sc,n.sc,n.sc)),this.debMesh.setMatrixAt(t++,this.m4)}this.debris=this.debris.filter(n=>n.t<=4),this.debMesh.count=t,this.debMesh.instanceMatrix.needsUpdate=!0}}const Jr=(i,e,t)=>new T(i,e,t),fi=44100,tt=Math.random,Ze=i=>440*Math.pow(2,(i-69)/12),Hl=new Map;function mM(i,e){const t=e+Math.ceil(i*10);if(Hl.has(t))return Hl.get(t);const n=Math.ceil(Math.ceil(i*10)/10*fi),s=new Float32Array(n);let r=0,a=0,o=0,l=0;for(let c=0;c<n;c++){const h=Math.random()*2-1;e==="brown"?(r=(r+.02*h)/1.02,s[c]=r*3.5):e==="pink"?(a=.99765*a+h*.099046,o=.963*o+h*.2965,l=.57*l+h*1.0526,s[c]=(a+o+l+h*.1848)*.22):s[c]=h}return Hl.set(t,s),s}function Oe(i,e,t,n="white"){const s=mM(t+.1,n),r=i.createBuffer(1,s.length,fi);r.copyToChannel(s,0);const a=i.createBufferSource();return a.buffer=r,a.start(e,Math.random()*.05),a.stop(e+t+.05),a}function ne(i,e,t,n,s,r=0){const a=i.createGain();return a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(n,e+t),r&&a.gain.setValueAtTime(n,e+t+r),a.gain.exponentialRampToValueAtTime(1e-4,e+t+r+s),a}function Ue(i,e,t,n,s,r){const a=i.createOscillator();return a.type=e,a.frequency.setValueAtTime(t,s),n&&n!==t&&a.frequency.exponentialRampToValueAtTime(n,s+r),a.start(s),a.stop(s+r+.05),a}function be(i,e,t,n=1,s,r=0,a=.1){const o=i.createBiquadFilter();return o.type=e,o.frequency.setValueAtTime(t,r),o.Q.value=n,s&&o.frequency.exponentialRampToValueAtTime(s,r+a),o}const te=(...i)=>{for(let e=0;e<i.length-1;e++)i[e].connect(i[e+1]);return i[i.length-1]};function Wn(i,e,t,n,s,r){n.forEach((a,o)=>{const l=s[o]??s[s.length-1];te(Ue(i,"sine",a,a,t,l+.05),ne(i,t,.002,r/(o*.5+1),l),e)})}function gM(i,e=6){const t=i.createWaveShaper(),n=1024,s=new Float32Array(n);for(let r=0;r<n;r++){const a=r/(n-1)*2-1;s[r]=Math.tanh(a*e)/Math.tanh(e)}return t.curve=s,t}function vM(i,e=1.6,t=3){const n=i.createConvolver(),s=Math.floor(e*fi),r=i.createBuffer(2,s,fi);for(let a=0;a<2;a++){const o=r.getChannelData(a);for(let l=0;l<s;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/s,t)}return n.buffer=r,n}function rn(i,e,t=.3,n=1.6){const s=i.createGain();s.gain.value=t;const r=vM(i,n);return s.connect(r),r.connect(e),s}function Qr(i,e,t,n,s,r,a,o,l="white",c=.01){te(Oe(i,t,n,l),be(i,"bandpass",s,a,r,t,n),ne(i,t,c,o,n-c),e)}const Lf=(i,e,t,n)=>(s,r)=>{const o=.85+tt()*.3,l=s.createBiquadFilter();l.type="bandpass",l.Q.value=1.3,l.frequency.setValueAtTime(i*o,.005),l.frequency.exponentialRampToValueAtTime(e*o,.005+t*.4),l.frequency.exponentialRampToValueAtTime(i*1.3*o,.005+t),te(Oe(s,.005,t),l,ne(s,.005,t*.35,n,t*.65),r)};function _t(i,e,t,n,s,r,a,o=0){const l=Ue(i,"sine",n,s,t,r);o?te(l,gM(i,o),ne(i,t,.002,a,r),e):te(l,ne(i,t,.002,a,r),e)}const Di={swing:{d:.4,v:4,f:Lf(500,2600,.32,.55)},swingHeavy:{d:.55,v:3,f:Lf(230,1300,.46,.8)},clang:{d:.9,v:4,f(i,e){const t=520+tt()*220,n=.005;te(Oe(i,n,.05),be(i,"highpass",2500),ne(i,n,.001,.6,.04),e),Wn(i,e,n,[t,t*2.41,t*3.93,t*5.6,t*7.2],[.55,.38,.27,.18,.12],.22),_t(i,e,n,190,90,.08,.35)}},chop:{d:.4,v:4,f(i,e){const n=.9+tt()*.25;_t(i,e,.005,150*n,55,.16,.9,3),te(Oe(i,.005,.1),be(i,"bandpass",900*n,1),ne(i,.005,.001,.7,.08),e),te(Oe(i,.005,.05),be(i,"highpass",3e3),ne(i,.005,.001,.3,.03),e),Wn(i,e,.005,[320*n,710*n],[.09,.06],.14)}},slash:{d:.3,v:4,f(i,e){te(Oe(i,.005,.12),be(i,"bandpass",4200,.8),ne(i,.005,.004,.55,.1),e),Wn(i,e,.005+.01,[3100+tt()*400,4700,6100],[.14,.1,.07],.07),_t(i,e,.005,160,80,.06,.3)}},thud:{d:.35,v:3,f(i,e){_t(i,e,.005,115,45,.2,.9,2),te(Oe(i,.005,.12,"pink"),be(i,"lowpass",600),ne(i,.005,.002,.6,.1),e)}},punch:{d:.4,v:4,f(i,e){_t(i,e,.005,90,38,.22,1,5),te(Oe(i,.005,.08),be(i,"lowpass",900),ne(i,.005,.001,.8,.06),e),te(Oe(i,.005,.03),be(i,"bandpass",2200,1),ne(i,.005,.001,.35,.02),e)}},punchMetal:{d:.8,v:3,f(i,e){Di.punch.f(i,e),Wn(i,e,.01,[190,433,761,1120].map(t=>t*(.9+tt()*.2)),[.6,.45,.3,.2],.2),te(Oe(i,.06,.6),be(i,"highpass",3500),ne(i,.06,.05,.22,.5),e)}},ice:{d:.6,v:3,f(i,e){Di.punch.f(i,e);for(let t=0;t<7;t++){const n=.01+tt()*.16,s=2500+tt()*4500;te(Ue(i,"sine",s,s,n,.4),ne(i,n,.001,.07,.15+tt()*.25),e)}}},bow:{d:.45,v:3,f(i,e){const n=95+tt()*12;te(Ue(i,"sawtooth",n,n*.96,.005,.3),be(i,"lowpass",2600,2,260,.005,.25),ne(i,.005,.001,.5,.28),e),te(Oe(i,.005,.03),be(i,"highpass",2e3),ne(i,.005,.001,.3,.02),e),Qr(i,e,.005+.04,.16,1200,3200,1.5,.22)}},arrowHit:{d:.3,v:4,f(i,e){te(Oe(i,.005,.06),be(i,"bandpass",1400,2),ne(i,.005,.001,.6,.05),e),_t(i,e,.005,240,110,.08,.6),Wn(i,e,.005,[520,880],[.07,.05],.15)}},throw:{d:.5,v:3,f(i,e){const n=Oe(i,.005,.42),s=be(i,"bandpass",900,1.5),r=i.createGain();r.gain.value=.5;const a=Ue(i,"sine",14,14,.005,.45),o=i.createGain();o.gain.value=.5,a.connect(o),o.connect(r.gain),te(n,s,r,ne(i,.005,.12,.6,.3),e)}},shotgun:{d:.5,v:3,f(i,e){te(Oe(i,.005,.3),be(i,"lowpass",3200,.7,400,.005,.25),ne(i,.005,.001,.9,.26),e),_t(i,e,.005,150,45,.25,.9,3),te(Ue(i,"square",1800,250,.005,.12),be(i,"lowpass",4e3),ne(i,.005,.001,.18,.12),e)}},laser:{d:.4,v:4,f(i,e){const n=.9+tt()*.2;te(Ue(i,"square",2600*n,300,.005,.18),be(i,"lowpass",5e3),ne(i,.005,.001,.22,.18),e),te(Ue(i,"sawtooth",1300*n,150,.005,.15),ne(i,.005,.001,.14,.15),e),_t(i,e,.005,120,60,.12,.5)}},minigun:{d:.5,v:2,f(i,e){for(let t=0;t<5;t++){const n=.005+t*.058;te(Ue(i,"square",1100,350,n,.05),be(i,"lowpass",4e3),ne(i,n,.001,.18,.05),e),te(Oe(i,n,.04),be(i,"highpass",1500),ne(i,n,.001,.25,.03),e),_t(i,e,n,110,60,.05,.35)}}},zapHit:{d:.3,v:4,f(i,e){te(Oe(i,.005,.12),be(i,"highpass",1800),ne(i,.005,.001,.45,.1),e),te(Ue(i,"sine",900,160,.005,.12),ne(i,.005,.001,.35,.12),e)}},magic:{d:.8,v:3,f(i,e){const n=rn(i,e,.45,1.2);for(const s of[520,780,1040,1560]){const r=Ue(i,"sine",s,s*1.6,.005,.45),a=Ue(i,"sine",9,9,.005,.5),o=i.createGain();o.gain.value=15,a.connect(o),o.connect(r.frequency);const l=ne(i,.005,.06,.08,.38);te(r,l),l.connect(e),l.connect(n)}te(Oe(i,.005,.4),be(i,"highpass",6e3),ne(i,.005,.05,.12,.33),e)}},magicHit:{d:.7,v:3,f(i,e){te(Oe(i,.005,.4),be(i,"bandpass",700,3,200,.005,.35),ne(i,.005,.001,.9,.35),e),te(Ue(i,"sine",420,90,.005,.35),ne(i,.005,.001,.5,.33),e),Wn(i,e,.005,[2200,3300],[.3,.25],.05)}},deathHuman:{d:.7,v:4,f(i,e){const t=.1+tt()*.05;te(Oe(i,t,.3,"pink"),be(i,"lowpass",420),ne(i,t,.004,1,.26),e),_t(i,e,t,75,38,.2,.7),te(Oe(i,.01,.25),be(i,"bandpass",1500,1),ne(i,.01,.03,.22,.2),e);for(const n of[.14,.2,.27])Wn(i,e,t+n-.1,[2300+tt()*300,3400],[.07,.05],.06)}},deathRobot:{d:1,v:3,f(i,e){Wn(i,e,.01,[140,310,520,890,1300],[.9,.7,.5,.35,.25],.28),te(Oe(i,.01,.35),be(i,"lowpass",2500),ne(i,.01,.001,.8,.3),e);const n=i.createOscillator();n.type="square";for(let s=0;s<16;s++)n.frequency.setValueAtTime(300+tt()*1700,.01+s*.03);n.start(.01),n.stop(.01+.5),te(n,be(i,"highpass",800),ne(i,.01,.001,.14,.45),e)}},deathAlien:{d:.8,v:3,f(i,e){const n=i.createBiquadFilter();n.type="bandpass",n.Q.value=7,n.frequency.setValueAtTime(300,.01),n.frequency.exponentialRampToValueAtTime(1400,.01+.12),n.frequency.exponentialRampToValueAtTime(180,.01+.5),te(Oe(i,.01,.55),n,ne(i,.01,.01,1.2,.45),e);const s=Ue(i,"sine",90,60,.01,.45),r=i.createGain(),a=Ue(i,"sine",18,18,.01,.45),o=i.createGain();o.gain.value=.5,r.gain.value=.5,a.connect(o),o.connect(r.gain),te(s,r,ne(i,.01,.01,.6,.4),e),te(Oe(i,.01,.25),be(i,"lowpass",700),ne(i,.01,.001,.5,.2),e)}},deploy:{d:.7,v:3,f(i,e){_t(i,e,.005,120,40,.3,.9,2),te(Oe(i,.005,.45,"pink"),be(i,"lowpass",900),ne(i,.005,.01,.6,.38),e),te(Ue(i,"sine",600,1300,.005,.3),ne(i,.005,.02,.1,.26),e)}},deployBig:{d:1.2,v:2,f(i,e){Di.deploy.f(i,e);const t=.05,n=rn(i,e,.35);for(const s of[146.8,220]){const r=ne(i,t,.12,.12,.6,.25);te(Ue(i,"sawtooth",s,s*.99,t,1),be(i,"lowpass",400,1,1600,t,.3),r),r.connect(e),r.connect(n)}}},boulder:{d:2.3,v:2,f(i,e){te(Ue(i,"sine",1500,300,.01,.85),ne(i,.01,.2,.12,.65),e);const t=.9;te(Oe(i,t,1.3,"brown"),be(i,"lowpass",700),ne(i,t,.002,1.3,1.2),e),_t(i,e,t,70,28,1,1.1,3),te(Oe(i,t,.5),be(i,"bandpass",2500,1),ne(i,t,.01,.4,.45),e)}},arrows:{d:2,v:2,f(i,e){for(let t=0;t<12;t++){const n=tt()*.55;Qr(i,e,n,.25,4200,2200,3,.08)}for(let t=0;t<14;t++){const n=.7+tt()*.9;te(Oe(i,n,.05),be(i,"bandpass",1300+tt()*600,2),ne(i,n,.001,.35,.05),e),_t(i,e,n,220,110,.06,.3)}}},orbital:{d:2.2,v:2,f(i,e){te(Ue(i,"sawtooth",180,2200,.01,1),be(i,"lowpass",3e3),ne(i,.01,.8,.22,.2),e);const t=1.05,n=rn(i,e,.4,2),s=Oe(i,t,.8),r=ne(i,t,.002,1.1,.7);te(s,be(i,"lowpass",5e3,.7,300,t,.6),r,e),r.connect(n),_t(i,e,t,85,28,1,1.1,4),Wn(i,e,t,[880,1320,1760],[.5,.4,.3],.1)}},acid:{d:2,v:2,f(i,e){for(let t=0;t<28;t++){const n=tt()*1.3,s=260+tt()*700;te(Ue(i,"sine",s,s*2.2,n,.06),ne(i,n,.003,.18,.05),e)}te(Oe(i,.05,1.4),be(i,"bandpass",3e3,.7),ne(i,.05,.2,.28,1.1),e)}},fortShot:{d:.7,v:3,f(i,e){_t(i,e,.005,95,34,.42,1.1,5),te(Oe(i,.005,.4),be(i,"lowpass",1800,.7,260,.005,.35),ne(i,.005,.001,.9,.35),e),te(Oe(i,.005,.05),be(i,"highpass",2500),ne(i,.005,.001,.35,.04),e)}},fortHit:{d:.6,v:3,f(i,e){te(Oe(i,.005,.35,"brown"),be(i,"lowpass",900),ne(i,.005,.001,1,.3),e);for(const n of[.03,.08,.14,.2])te(Oe(i,.005+n,.08),be(i,"bandpass",1300+tt()*900,1.5),ne(i,.005+n,.001,.3,.06),e);_t(i,e,.005,70,45,.25,.6)}},fortDown:{d:3.6,v:1,f(i,e){const n=rn(i,e,.5,2.5),s=ne(i,.01,.002,1.5,2.6);te(Oe(i,.01,2.8,"brown"),be(i,"lowpass",1400,.7,140,.01,2.4),s,e),s.connect(n),_t(i,e,.01,55,24,2,1.3,4);for(let r=0;r<16;r++){const a=.1+tt()*1.8;te(Oe(i,a,.1),be(i,"bandpass",1800+tt()*2500,2),ne(i,a,.001,.22,.08),e)}}},surge:{d:3,v:1,f(i,e){const t=rn(i,e,.6,2.5);_t(i,e,.01,52,28,1.8,1.1,2);const n=Oe(i,.05,1.6),s=ne(i,.05,.9,.35,.7);te(n,be(i,"bandpass",200,2,3200,.05,1.2),s,e),s.connect(t);for(const r of[62,66,69,74]){const a=ne(i,.3,.25,.08,1.8,.4);te(Ue(i,"sawtooth",Ze(r),Ze(r),.3,2.6),be(i,"lowpass",2200),a),a.connect(e),a.connect(t)}}},freeze:{d:1.8,v:2,f(i,e){const t=rn(i,e,.5,2);Qr(i,e,.01,.5,6e3,900,2,.35);const n=.3;_t(i,e,n,160,60,.2,.6,3);for(let s=0;s<16;s++){const r=n+tt()*.5,a=2200+tt()*5200,o=ne(i,r,.001,.09,.25+tt()*.5);te(Ue(i,"sine",a,a*1.01,r,.8),o),o.connect(e),o.connect(t)}te(Oe(i,n,.9),be(i,"highpass",5500),ne(i,n,.01,.12,.8),e)}},heal:{d:2,v:2,f(i,e){const t=rn(i,e,.55,2.2);[72,76,79,84,88].forEach((r,a)=>{const o=.02+a*.07,l=ne(i,o,.01,.13,1);te(Ue(i,"sine",Ze(r),Ze(r),o,1.2),l),l.connect(e),l.connect(t)});const n=Oe(i,.02,1.2),s=ne(i,.02,.4,.1,.8);te(n,be(i,"bandpass",2e3,1,6e3,.02,1),s),s.connect(t)}},chain:{d:1.4,v:3,f(i,e){const n=rn(i,e,.35,1.4);for(let s=0;s<7;s++){const r=.005+s*.06+tt()*.02,a=ne(i,r,.001,.5,.09);te(Oe(i,r,.12),be(i,"bandpass",2500+tt()*3e3,.8),a),a.connect(e),a.connect(n),te(Ue(i,"sawtooth",70+tt()*40,50,r,.1),be(i,"lowpass",1800),ne(i,r,.001,.25,.08),e)}_t(i,e,.005,120,40,.5,.8,4)}},bomb:{d:1.2,v:3,f(i,e){_t(i,e,.005,80,26,.7,1.2,5),te(Oe(i,.005,.8,"brown"),be(i,"lowpass",2400,.7,200,.005,.7),ne(i,.005,.001,1.1,.7),e);for(let n=0;n<6;n++){const s=.05+tt()*.4;te(Oe(i,s,.06),be(i,"bandpass",2e3+tt()*2500,2),ne(i,s,.001,.15,.05),e)}}},newCard:{d:2.6,v:1,f(i,e){const t=rn(i,e,.5,2.2);Qr(i,e,.01,.7,300,5e3,1.5,.25),_t(i,e,.7,70,30,.8,1,3),[60,64,67,72,76,79,84].forEach((n,s)=>{const r=.7+s*.06,a=ne(i,r,.005,.12,1.3);te(Ue(i,"triangle",Ze(n),Ze(n),r,1.5),a),a.connect(e),a.connect(t)});for(let n=0;n<12;n++)Wn(i,t,.8+n*.08,[3e3+tt()*3e3],[.3],.06)}},multi:{d:1.6,v:1,f(i,e){const t=rn(i,e,.45,1.6);[67,71,74,79].forEach((n,s)=>{const r=s*.05,a=ne(i,r,.01,.12,.9,.1);te(Ue(i,"sawtooth",Ze(n),Ze(n),r,1.1),be(i,"lowpass",3e3),a),a.connect(e),a.connect(t)}),_t(i,e,.005,90,40,.4,.8,3)}},riftGain:{d:3,v:1,f(i,e){Df(i,e,[62,69,74,78],[700,1150])}},riftLoss:{d:3,v:1,f(i,e){Df(i,e,[50,53,57,62],[500,900])}},coin:{d:.6,v:3,f(i,e){[0,.06,.12].forEach((t,n)=>Wn(i,e,.005+t,[2100*(1+n*.12),3150*(1+n*.12)],[.3,.22],.16))}},click:{d:.12,v:2,f(i,e){te(Ue(i,"sine",1500,1100,.002,.05),ne(i,.002,.001,.25,.05),e),te(Ue(i,"sine",2600,2600,.002,.03),ne(i,.002,.001,.08,.03),e)}},card:{d:.3,v:2,f(i,e){for(const t of[660,990])te(Ue(i,"triangle",t,t*1.02,.003,.2),ne(i,.003,.002,.18,.16),e);Qr(i,e,.003,.1,2e3,5e3,1,.08)}},error:{d:.35,v:1,f(i,e){for(const t of[.005,.14])te(Ue(i,"square",180,170,t,.1),be(i,"lowpass",1200),ne(i,t,.001,.22,.1),e)}},tick:{d:.12,v:2,f(i,e){te(Ue(i,"sine",1e3,760,.002,.05),ne(i,.002,.001,.35,.05),e),te(Oe(i,.002,.03),be(i,"bandpass",2500,2),ne(i,.002,.001,.2,.02),e)}},horn:{d:2.4,v:1,f(i,e){const t=rn(i,e,.45,2.2);for(const[n,s]of[[146.8,.16],[220,.12],[293.7,.05]]){const r=Ue(i,"sawtooth",n,n,.05,1.9),a=Ue(i,"sine",5,5,.05,1.9),o=i.createGain();o.gain.value=n*.006,a.connect(o),o.connect(r.frequency);const l=i.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(300,.05),l.frequency.exponentialRampToValueAtTime(1800,.4),l.frequency.exponentialRampToValueAtTime(900,1.6);const c=ne(i,.05,.18,s,.9,.8);te(r,l,c),c.connect(e),c.connect(t)}}},victory:{d:3.2,v:1,f(i,e){const t=rn(i,e,.4,2),n=[[0,62,.18],[.18,66,.18],[.36,69,.18],[.54,74,1.6],[.54,69,1.6],[.54,66,1.6]];for(const[s,r,a]of n)for(const o of[.997,1.003]){const l=ne(i,s+.01,.03,.07,a,a*.4);te(Ue(i,"sawtooth",Ze(r)*o,Ze(r)*o,s,a*1.6),be(i,"lowpass",2400),l),l.connect(e),l.connect(t)}for(const s of[0,.36,.54,.6,.66])_t(i,e,s+.01,90,55,.4,.5,2)}},defeat:{d:3.2,v:1,f(i,e){const t=rn(i,e,.5,2.4);[[0,57,.6],[.6,53,.6],[1.2,50,1.6]].forEach(([n,s,r])=>{const a=ne(i,n+.02,.08,.09,r,r*.3);te(Ue(i,"sawtooth",Ze(s),Ze(s),n,r*1.6),be(i,"lowpass",900),a),a.connect(e),a.connect(t)}),_t(i,e,1.2,70,40,.9,.7,2)}},chest:{d:1.6,v:1,f(i,e){te(Ue(i,"sawtooth",120,80,.01,.35),be(i,"bandpass",600,4),ne(i,.01,.05,.2,.3),e),Di.magic.f(i,e);for(let t=0;t<8;t++)Wn(i,e,.3+t*.07,[2e3+t*180,3e3+t*250],[.25,.2],.1)}},upgrade:{d:1.4,v:1,f(i,e){const t=rn(i,e,.4);[62,66,69,74,78].forEach((n,s)=>{const r=s*.08,a=ne(i,r+.005,.005,.16,.6);te(Ue(i,"triangle",Ze(n),Ze(n),r,.7),a),a.connect(e),a.connect(t)})}},bird:{d:.8,v:4,f(i,e){const t=2+Math.floor(tt()*3),n=2600+tt()*1400;for(let s=0;s<t;s++){const r=s*(.09+tt()*.05),a=i.createOscillator();a.type="sine",a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(n*(1.3+tt()*.3),r+.04),a.frequency.exponentialRampToValueAtTime(n*.9,r+.08),a.start(r),a.stop(r+.1),te(a,ne(i,r,.005,.12,.07),e)}}}};function Df(i,e,t,n){const s=rn(i,e,.6,2.4),r=i.createGain();r.gain.value=1,r.connect(e),r.connect(s);for(const a of t)for(const o of[.996,1.004]){const l=Ue(i,"sawtooth",Ze(a)*o,Ze(a)*o,.01,2.6),c=ne(i,.01,.5,.05,1.5,.5);l.connect(c);for(const h of n){const u=be(i,"bandpass",h,5);c.connect(u),u.connect(r)}}}const _M=96,Un=60/_M,xn=Un*4,Rr=16,Gl=xn*Rr,xM=[[50,53,57],[46,50,53],[53,57,60],[48,52,55],[50,53,57],[46,50,53],[43,46,50],[45,49,52]],Ea=i=>xM[Math.floor(i/2)%8],yM=[[8,0,74,1.5],[8,1.5,72,.5],[8,2,69,2],[9,0,70,1],[9,1,69,1],[9,2,67,2],[10,0,65,1.5],[10,1.5,67,.5],[10,2,69,2],[11,0,72,2],[11,2,69,2],[12,0,74,1],[12,1,76,1],[12,2,77,2],[13,0,74,2],[13,2,70,2],[14,0,70,1],[14,1,72,1],[14,2,74,2],[15,0,73,3],[15,3,69,1]];function MM(i,e){const t=rn(i,e,.35,2.4),n=s=>{s.connect(e),s.connect(t)};for(let s=0;s<Rr;s+=2){const r=Ea(s),a=s*xn;for(const o of r)for(const l of[.996,1.004]){const c=ne(i,a,.8,.028,1.2,xn*2-1.3);te(Ue(i,"sawtooth",Ze(o+12)*l,Ze(o+12)*l,a,xn*2+1.5),be(i,"lowpass",1e3,.7),c),n(c)}for(const o of[0,2,4,6]){const l=a+o*Un,c=ne(i,l,.01,.16,.9);te(Ue(i,"triangle",Ze(r[0]-12),Ze(r[0]-12),l,1),c,e)}}for(let s=0;s<Rr;s++){const r=Ea(s);[r[0]+12,r[2]+12,r[0]+24,r[1]+24,r[2]+12,r[0]+24,r[1]+12,r[2]+12].forEach((o,l)=>{const c=s*xn+l*Un/2,h=ne(i,c,.003,.055,.55);te(Ue(i,"sine",Ze(o),Ze(o),c,.6),h),n(h);const u=ne(i,c,.003,.015,.25);te(Ue(i,"triangle",Ze(o)*2,Ze(o)*2,c,.3),u,e)});for(const o of[1,3]){const l=s*xn+o*Un;_t(i,e,l,170,95,.14,.12),te(Oe(i,l,.1),be(i,"bandpass",320,1),ne(i,l,.001,.08,.08),e)}for(let o=0;o<8;o++){const l=s*xn+o*Un/2;te(Oe(i,l,.06),be(i,"highpass",7e3),ne(i,l,.004,o%2?.02:.035,.05),e)}}for(const[s,r,a,o]of yM){const l=s*xn+r*Un,c=o*Un,h=Ue(i,"sine",Ze(a),Ze(a),l,c+.4),u=Ue(i,"sine",5.2,5.2,l,c+.4),f=i.createGain();f.gain.value=Ze(a)*.004,u.connect(f),f.connect(h.frequency);const d=ne(i,l,.06,.07,.35,Math.max(0,c-.3));te(h,d),n(d);const g=ne(i,l,.06,.012,.3,Math.max(0,c-.3));te(Ue(i,"triangle",Ze(a)*2,Ze(a)*2,l,c+.4),g,e)}}function bM(i,e){const t=rn(i,e,.3,1.8),n=s=>{s.connect(e),s.connect(t)};for(let s=0;s<Rr;s++){const r=s*xn,a=Ea(s);for(const[o,l]of[[0,1],[1.5,.6],[2,.8],[3,.7],[3.5,.55]]){const c=r+o*Un;_t(i,e,c,68,38,.5,.55*l,3),te(Oe(i,c,.25,"pink"),be(i,"lowpass",450),ne(i,c,.001,.35*l,.22),e)}if(s%4===3)for(let o=0;o<8;o++){const l=r+2*Un+o*Un/4;_t(i,e,l,120+o*12,70,.15,.18+o*.03,2)}for(let o=0;o<16;o++){const l=r+o*Un/4,c=o%4===2?a[0]:a[0]-12,h=ne(i,l,.003,.06,.11);te(Ue(i,"sawtooth",Ze(c),Ze(c),l,.15),be(i,"lowpass",1500),h,e)}if(s%2===0)for(const o of[0,1.5]){const l=r+o*Un;for(const c of a){const h=i.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(400,l),h.frequency.exponentialRampToValueAtTime(2400,l+.06),h.frequency.exponentialRampToValueAtTime(600,l+.4);const u=ne(i,l,.01,.05,.38);te(Ue(i,"sawtooth",Ze(c+12),Ze(c+12),l,.5),h,u),n(u)}}if(s%4===0){const o=ne(i,r,.002,.12,1.6);te(Oe(i,r,1.8),be(i,"highpass",5e3),o),n(o)}if(s%4===3){const o=i.createGain();o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(.09,r+xn),te(Oe(i,r,xn),be(i,"highpass",4e3),o,e)}}}function SM(i,e){const t=rn(i,e,.5,3),n=s=>{s.connect(e),s.connect(t)};for(let s=0;s<Rr;s+=2){const r=Ea(s),a=s*xn;for(const l of r)for(const c of[.995,1.005]){const h=ne(i,a,1.4,.03,1.6,xn*2-2);te(Ue(i,"sawtooth",Ze(l+12)*c,Ze(l+12)*c,a,xn*2+2),be(i,"lowpass",800,.7),h),n(h)}const o=ne(i,a,.02,.2,2.5);te(Ue(i,"triangle",Ze(r[0]-12),Ze(r[0]-12),a,3),o,e),_t(i,e,a,62,40,1.2,.35,2)}for(let s=0;s<Rr;s++){const r=Ea(s);[0,1.5,3].forEach((a,o)=>{const l=s*xn+a*Un,c=[r[2]+24,r[1]+24,r[0]+24][o],h=ne(i,l,.003,.05,1.1);te(Ue(i,"sine",Ze(c),Ze(c),l,1.2),h),n(h)})}}function wM(i,e){const t=Oe(i,0,12.5,"pink"),n=i.createBiquadFilter();n.type="bandpass",n.Q.value=.5;const s=i.createGain();s.gain.setValueAtTime(.25,0);for(let r=0;r<=12;r++)n.frequency.linearRampToValueAtTime(350+tt()*500,r),s.gain.linearRampToValueAtTime(.18+tt()*.25,r);te(t,n,s,e)}async function ea(i,e,t=1,n=0){const s=Math.ceil((e+n)*fi),r=new OfflineAudioContext(t,s,fi),a=r.createGain();a.connect(r.destination),i(r,a);const o=await r.startRendering();if(n){const l=Math.floor(e*fi),c=Math.floor(n*fi),h=new AudioBuffer({length:l,numberOfChannels:t,sampleRate:fi});for(let u=0;u<t;u++){const f=o.getChannelData(u),d=h.getChannelData(u);d.set(f.subarray(0,l));for(let g=0;g<c&&g<l;g++)d[g]+=f[l+g]}return Nf(h,.85),h}return Nf(o,.9),o}function Nf(i,e){let t=0;for(let s=0;s<i.numberOfChannels;s++){const r=i.getChannelData(s);for(let a=0;a<r.length;a++)t=Math.max(t,Math.abs(r[a]))}if(t<1e-4)return;const n=e/t;for(let s=0;s<i.numberOfChannels;s++){const r=i.getChannelData(s);for(let a=0;a<r.length;a++)r[a]*=n}}const TM={swing:.35,swingHeavy:.45,clang:.4,chop:.45,slash:.38,thud:.4,punch:.5,punchMetal:.5,ice:.45,bow:.35,arrowHit:.3,throw:.35,shotgun:.45,laser:.32,minigun:.35,zapHit:.28,magic:.4,magicHit:.4,deathHuman:.5,deathRobot:.5,deathAlien:.5,deploy:.6,deployBig:.75,boulder:.9,arrows:.8,orbital:.9,acid:.75,fortShot:.5,fortHit:.6,fortDown:1,surge:.85,riftGain:.7,riftLoss:.6,coin:.5,click:.5,card:.5,error:.5,tick:.6,horn:.8,victory:.9,defeat:.8,chest:.8,upgrade:.7,bird:.12,freeze:.8,heal:.7,chain:.85,bomb:.7,newCard:.9,multi:.7},EM={swing:.05,clang:.06,chop:.06,punch:.06,laser:.04,minigun:.08,arrowHit:.05,zapHit:.05,deathHuman:.08,bow:.05},ve={ctx:null,buf:{},ready:!1,loading:null,set:(()=>{try{return Object.assign({sfx:.9,music:.55},JSON.parse(localStorage.getItem("rl_snd")||"{}"))}catch{return{sfx:.9,music:.55}}})(),lis:{x:0,z:0,rx:1,rz:0,range:60},last:{},voices:0,mus:null,musWant:"off",intensity:0,save(){try{localStorage.setItem("rl_snd",JSON.stringify(this.set))}catch{}this.apply()},apply(){this.ctx&&(this.sfxBus.gain.value=this.set.sfx,this.musBus.gain.value=this.set.music,this.ambBus.gain.value=this.set.sfx*.6)},build(i){if(this.loading)return this.loading;const e=Object.keys(Di);let t=0;const n=e.reduce((s,r)=>s+Di[r].v,0);return this.loading=(async()=>{for(const s of e){this.buf[s]=[];for(let r=0;r<Di[s].v;r++){try{this.buf[s].push(await ea(Di[s].f,Di[s].d))}catch(a){console.warn("ses",s,a)}i==null||i(++t/n)}}this.ready=!0,this.buf.musMenu=[await ea(SM,Gl,2,3)],this.buf.musBase=[await ea(MM,Gl,2,3)],this.buf.musBattle=[await ea(bM,Gl,2,3)],this.buf.wind=[await ea(wM,12,1,.5)],this.ctx&&this.musWant!=="off"&&this.music(this.musWant,!0)})(),this.loading},unlock(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const i=window.AudioContext||window.webkitAudioContext;if(!i)return;const e=this.ctx=new i({latencyHint:"interactive"}),t=e.createDynamicsCompressor();t.threshold.value=-6,t.knee.value=6,t.ratio.value=12,t.attack.value=.003,t.release.value=.15,t.connect(e.destination),this.master=e.createGain(),this.master.gain.value=.9,this.master.connect(t),this.sfxBus=e.createGain(),this.musBus=e.createGain(),this.ambBus=e.createGain();for(const s of[this.sfxBus,this.musBus,this.ambBus])s.connect(this.master);this.apply();const n=e.createBufferSource();n.buffer=e.createBuffer(1,1,fi),n.connect(e.destination),n.start(),this.musWant!=="off"&&this.music(this.musWant,!0),document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})},listener(i,e,t,n,s){const r=this.lis;r.x=i,r.z=e,r.rx=t,r.rz=n,r.range=s},play(i,e=null,t=1,n=1){const s=this.ctx,r=this.buf[i];if(!s||!(r!=null&&r.length)||s.state!=="running"||this.set.sfx<=0)return;const a=s.currentTime,o=i;if(a-(this.last[o]||-1)<(EM[i]??.03)||this.voices>30)return;let l=(TM[i]??.5)*t,c=0;if(e){const d=e.x-this.lis.x,g=e.z-this.lis.z,v=Math.hypot(d,g);if(l*=Math.max(0,1-Math.max(0,v-10)/this.lis.range),l<.02)return;c=Math.max(-.8,Math.min(.8,(d*this.lis.rx+g*this.lis.rz)/22))}this.last[o]=a;const h=s.createBufferSource();h.buffer=r[Math.floor(Math.random()*r.length)],h.playbackRate.value=n*(.94+Math.random()*.12);const u=s.createGain();u.gain.value=l;const f=s.createStereoPanner();f.pan.value=c,h.connect(u),u.connect(f),f.connect(this.sfxBus),h.start(),this.voices++,h.onended=()=>{this.voices--}},music(i,e){if(i===this.musWant&&!e)return;this.musWant=i;const t=this.ctx;if(!t)return;const n=t.currentTime;if(this.mus){const l=this.mus;for(const c of l.gains)c.gain.cancelScheduledValues(n),c.gain.setTargetAtTime(1e-4,n,.5);setTimeout(()=>l.srcs.forEach(c=>{try{c.stop()}catch{}}),2500),this.mus=null}if(i==="off")return;const s=i==="menu"?["musMenu"]:["musBase","musBattle"];if(!s.every(l=>this.buf[l]))return;const r=[],a=[],o=n+.1;if(s.forEach((l,c)=>{const h=t.createBufferSource();h.buffer=this.buf[l][0],h.loop=!0;const u=t.createGain();u.gain.setValueAtTime(1e-4,n),u.gain.setTargetAtTime(c===0?.8:1e-4,o,.8),h.connect(u),u.connect(this.musBus),h.start(o),r.push(h),a.push(u)}),this.mus={kind:i,srcs:r,gains:a},i==="battle"&&this.buf.wind&&!this.windSrc){const l=t.createBufferSource();l.buffer=this.buf.wind[0],l.loop=!0;const c=t.createGain();c.gain.value=.25,l.connect(c),c.connect(this.ambBus),l.start(),this.windSrc=l}},setIntensity(i){this.intensity+=(i-this.intensity)*.05;const e=this.mus;!e||e.kind!=="battle"||!this.ctx||(e.gains[1].gain.setTargetAtTime(1e-4+this.intensity*.95,this.ctx.currentTime,.4),e.gains[0].gain.setTargetAtTime(.8-this.intensity*.25,this.ctx.currentTime,.4))},stinger(i){this.music("off"),setTimeout(()=>this.play(i),250)}},Xn=new T,po=1.42;let Vl=null;function AM(){if(Vl)return Vl;const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,0.10)"),t.addColorStop(.62,"rgba(255,255,255,0.28)"),t.addColorStop(.78,"rgba(255,255,255,1)"),t.addColorStop(.86,"rgba(255,255,255,0.9)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Vl=new qo(i)}const Uf=[];function RM(i){return Uf[i]||(Uf[i]=new Ot({map:AM(),color:[4895999,16728128][i],transparent:!0,opacity:.95,depthWrite:!1,fog:!1,blending:Fn}))}const kf=[3112447,16724016],mo=[3843839,16730698],CM={"kok:piyade":["swing","chop","blunt"],"kok:nisanci":["throw","chop","blunt"],"kok:sok":["swingHeavy","chop","blunt"],"kok:parali":["swingHeavy","chop","blunt"],"demir:piyade":["swing","clang","metal"],"demir:nisanci":["bow","arrowHit","arrow"],"demir:sok":["swingHeavy","clang","metal"],"demir:parali":["swing","slash","metal"],"yildiz:piyade":["shotgun","zapHit","zap"],"yildiz:nisanci":["laser","zapHit","zap"],"yildiz:sok":["minigun","zapHit","zap"],"yildiz:parali":["swingHeavy","punchMetal","blunt"],"vael:piyade":["swing","thud","blunt"],"vael:nisanci":["magic","magicHit","magic"],"vael:sok":["swingHeavy","punch","blunt"],"vael:parali":["swingHeavy","ice","ice"]},PM={kok:"deathHuman",demir:"deathHuman",yildiz:"deathHuman",vael:"deathAlien"},Ff=new Set(["CombatMech","Clanker"]),IM={kok:"boulder",demir:"arrow",yildiz:"bolt",vael:"orb"};class LM{constructor(e,t=160){const n=new zn(1,.17);n.translate(.5,0,0),this.bg=new yr(n,new Ot({color:789012,transparent:!0,opacity:.75,depthTest:!1,fog:!1}),t),this.fg=new yr(n,new Ot({color:16777215,depthTest:!1,fog:!1}),t);for(const s of[this.bg,this.fg])s.frustumCulled=!1,s.renderOrder=20,s.count=0,e.add(s);this.fg.setColorAt(0,new fe),this.m=new Be,this.s=new T,this.p=new T,this.c=new fe,this.r=new T}draw(e,t){let n=0;this.r.set(1,0,0).applyQuaternion(t.quaternion);for(const[s,r,a,o,l]of e)this.p.copy(s).addScaledVector(this.r,-o/2),this.p.y+=r,this.bg.setMatrixAt(n,this.m.compose(this.p,t.quaternion,this.s.set(o+.08,1.35,1))),this.p.addScaledVector(this.r,.04),this.fg.setMatrixAt(n,this.m.compose(this.p,t.quaternion,this.s.set(Math.max(.001,o*a),1,1))),this.fg.setColorAt(n,this.c.set(l)),n++;this.bg.count=this.fg.count=n,this.bg.instanceMatrix.needsUpdate=this.fg.instanceMatrix.needsUpdate=!0,this.fg.instanceColor&&(this.fg.instanceColor.needsUpdate=!0)}}const Of={arrow:()=>new Pe(new ut(.03,.03,.9,5).rotateX(Math.PI/2),new Wt({color:9071168})),axe:()=>new Pe(new Mt(.42,.08,.3),new Wt({color:10132122,metalness:.6,roughness:.4})),bolt:()=>new Pe(new Mh(.07,.7,2,8).rotateX(Math.PI/2),new Ot({color:10477823,fog:!1})),orb:()=>new Pe(new on(.22,14,10),new Ot({color:13802495,fog:!1})),boulder:()=>new Pe(new Yo(.45,1),new Wt({color:9077626,roughness:.95,flatShading:!0})),bomb:()=>{const i=new pn;i.add(new Pe(new on(.26,14,10),new Wt({color:2763312,metalness:.5,roughness:.4})));const e=new Pe(new on(.09,8,6),new Ot({color:16760896,fog:!1}));return e.position.y=.3,i.add(e),i}};let DM=1;const NM=new Dr(.5,0),UM=new Wt({color:12577535,emissive:2779802,emissiveIntensity:.5,transparent:!0,opacity:.45,roughness:.1,metalness:.2,flatShading:!0,depthWrite:!1});class fp{constructor(e,t,n){this.scene=e,this.fx=t,this.opts=n,this.fids=[n.me.fid,n.foe.fid],this.levels=[n.me.levels,n.foe.levels],this.mercs=[n.me.merc||No(n.me.fid),n.foe.merc||No(n.foe.fid)],this.spellIds=[n.me.spell||n.me.fid,n.foe.spell||n.foe.fid],this.units=[],this.projs=[],this.spells=[],this.events=[],this.time=n.tutorial?9999:Kt.time,this.overtime=!1,this.over=null,this.elapsed=0,this.energy=[Kt.eStart,Kt.eStart],this.riftK=0,this.riftOwner=-1,this.surge=[0,0],this.surgeT=[0,0],this.strikeT=0,this.stats=[{deployed:0,kills:0,rift:0,fortDmg:0,spells:0},{deployed:0,kills:0,rift:0,fortDmg:0,spells:0}],this.bars=new LM(e),this.forts=[0,1].map(s=>{const r=s===0?pi.fortZ:-21,a=up(this.fids[s],dt[this.fids[s]].color,r,s===0?1:-1);e.add(a.group);const o=Kt.fortHP*(s===1&&n.tutorial?.45:1);return{team:s,isFort:!0,alive:!0,pos:new T(0,0,r),hp:o,maxHp:o,cd:1,radius:Kt.fortRadius,model:a,fid:this.fids[s],smokeT:0,aimY:0}}),this.obstacles=[];for(let s=0;s<6;s++){const r=s/6*Math.PI*2+.26;this.obstacles.push({x:Math.cos(r)*4.9,z:Math.sin(r)*4.9,r:.55})}for(const[s,r]of[[-12.5,-6],[12.5,6],[-12,12],[12,-12]])this.obstacles.push({x:s,z:r,r:.55})}emit(e,t){this.events.push({type:e,data:t})}dispose(){for(const e of this.units)this.b_rm(e.obj);for(const e of this.forts)this.b_rm(e.model.group);for(const e of this.projs)this.b_rm(e.mesh);for(const e of this.spells)e.mesh&&this.b_rm(e.mesh);this.b_rm(this.bars.bg),this.b_rm(this.bars.fg),this.units=[],this.projs=[],this.spells=[]}b_rm(e){this.scene.remove(e)}side(e){return e===0?1:-1}canDeploy(e,t){const n=t==="spell"?zi:Qe[t].cost;return!this.over&&this.energy[e]>=n}clampDeploy(e,t,n,s){const r=this.side(e);if(s==="spell")return{x:un.clamp(t,-15,15),z:un.clamp(n,-26,26)};t=un.clamp(t,-14.2,14.2);let a=n*r;a=un.clamp(a,pi.deployZ,25.2),n=a*r;const o=this.forts[e].pos,l=Math.hypot(t-o.x,n-o.z);if(l<4.9){const c=4.9/Math.max(.01,l);t=o.x+(t-o.x)*c,n=o.z+(n-o.z)*c,Math.abs(n)>25.2&&(n=25.2*r)}return{x:t,z:n}}deploy(e,t,n,s){if(!this.canDeploy(e,t))return!1;const r=this.clampDeploy(e,n,s,t),a=this.fids[e];if(t==="spell")return this.energy[e]-=zi,this.castSpell(e,r.x,r.z),this.stats[e].spells++,!0;const o=Er(a,t,this.levels[e][t]||1,this.mercs[e]);this.energy[e]-=o.cost;const l=o.count;return(l===1?[[0,0]]:l===2?[[-.75,0],[.75,0]]:l===3?[[0,-.6],[-.85,.5],[.85,.5]]:[[-.75,-.6],[.75,-.6],[-.75,.7],[.75,.7]]).forEach(([h,u],f)=>this.units.push(new kM(this,e,t,r.x+h,r.z+u*this.side(e),f*.08))),this.stats[e].deployed++,this.fx.ring(Xn.set(r.x,0,r.z),mo[e],t==="parali"||t==="sok"?3:2.2,.5),this.fx.dust(Xn.set(r.x,0,r.z),t==="parali"?16:9,.9,3),this.emit("deploy",{team:e,key:t,x:r.x,z:r.z}),!0}castSpell(e,t,n){const s=On[this.spellIds[e]],r={team:e,x:t,z:n,S:s,t:0,hits:0,next:s.delay,fid:this.fids[e],mesh:null};this.fx.ring(Xn.set(t,0,n),s.ally?8257456:mo[e],s.radius,.6,.7),s.kind==="boulder"&&(r.mesh=Of.boulder(),r.mesh.scale.setScalar(2.4),r.mesh.castShadow=!0,this.scene.add(r.mesh)),s.kind==="laser"&&(r.mesh=new Pe(new ut(.9,.9,40,20,1,!0),new Ot({color:10479871,transparent:!0,opacity:0,blending:Fn,depthWrite:!1,fog:!1})),r.mesh.position.set(t,20,n),this.scene.add(r.mesh)),this.spells.push(r),this.emit("spell",{team:e,kind:s.kind,x:t,z:n})}damage(e,t,n){if(!e.alive||this.over)return;let s=t,r=1;e.isUnit&&(n!=null&&n.isUnit)&&(r=s1(n.fid,n.role,e.fid,e.role),s*=r),n&&this.surgeT[n.team]>0&&(s*=Kt.surgeDmg),e.freezeT>0&&(s*=1.3),e.isFort&&(n!=null&&n.isUnit)&&n.stats.range>3&&(s*=.6),e.armor&&(s=Math.max(s*.3,s-e.armor));const a=Math.min(s,e.hp);e.hp-=s,e.hitT=.12,e.isFort&&(this.stats[1-e.team].fortDmg+=a,this.emit("fortHit",e)),r>1.2&&(n==null?void 0:n.team)===0&&this.emit("counter",{x:e.pos.x,z:e.pos.z,k:r}),e.hp<=0&&(e.hp=0,e.isUnit?(n&&this.stats[n.team].kills++,e.die()):this.fortDown(e))}fortDown(e){e.alive=!1,e.fallT=0,this.fx.explosion(e.pos.clone().setY(2),2.2),this.fx.explosion(e.pos.clone().add(Xn.set(2,1,1)),1.4),this.emit("fortDown",e),this.finish(1-e.team,"fort")}finish(e,t){this.over||(this.over={winner:e,why:t},this.emit("over",this.over))}fire(e,t,n,s,r){const a=this.projs.find(c=>!c.active&&c.kind===n)||(()=>{const c=Of[n]();this.scene.add(c);const h={mesh:c,kind:n};return this.projs.push(h),h})();n==="bolt"&&a.mesh.material.color.set(e.isFort?16773280:e.team===0?10477823:16751242),n==="boulder"&&a.mesh.scale.setScalar(e.isFort?1:.8);const o=r||e.pos.clone().setY(1.3),l=o.distanceTo(t.pos);Object.assign(a,{active:!0,from:o.clone(),target:t,dmg:s,att:e,t:0,dur:Math.max(.12,l/{arrow:24,axe:16,bolt:48,orb:17,boulder:15,bomb:13}[n])}),a.mesh.visible=!0,a.mesh.position.copy(o),n==="bolt"&&this.fx.flash(o,e.team===0?10477823:16756896,.9,.06)}update(e,t){if(this.over&&(e*=.35),this.elapsed+=e,!this.over&&!this.opts.paused){this.time-=e;const r=(this.overtime||!this.opts.tutorial&&this.time<60?Kt.eRegenOT:Kt.eRegen)*e;for(const a of[0,1])this.energy[a]=Math.min(Kt.eMax,this.energy[a]+r*(a===1&&this.opts.tutorial&&!this.opts.foeActive?0:1));if(this.time<=0){const a=this.forts[0].hp/this.forts[0].maxHp,o=this.forts[1].hp/this.forts[1].maxHp;Math.abs(a-o)>.001?this.finish(a>o?0:1,"time"):this.overtime?this.finish(-1,"draw"):(this.overtime=!0,this.time=Kt.overtime,this.emit("overtime"))}}for(const s of this.units)s.update(e);for(const s of this.forts){if(!s.alive){s.fallT+=e,s.fallT<3&&(s.model.group.position.y=-s.fallT*1.4,s.model.group.rotation.z=s.fallT*.04,Math.random()<.4&&this.fx.smoke(s.pos.clone().setY(2+Math.random()*3),2,2.5,2,3814704,3));continue}if(s.freezeT>0){s.freezeT-=e;continue}s.cd-=e;const r=this.nearestEnemy(s,Kt.fortRange+s.radius,!0),a=s.model.turret;if(r){const l=s.model.group.worldToLocal(r.pos.clone());let h=Math.atan2(-l.x,-l.z)-a.rotation.y;if(h=Math.atan2(Math.sin(h),Math.cos(h)),a.rotation.y+=h*Math.min(1,e*6),s.cd<=0&&Math.abs(h)<.5){s.cd=Kt.fortCd;const u=IM[s.fid],f=s.model.worldPt(s.model.muzzle);this.fire(s,r,u,Kt.fortDmg*(1+((this.levels[s.team].fort||1)-1)*.06),f),this.emit("fortShot",{f:s,kind:u,pos:f})}}else a.rotation.y+=e*.25;const o=s.hp/s.maxHp;if(s.smokeT-=e,o<.66&&s.smokeT<=0){s.smokeT=o<.33?.12:.3;const l=s.model.damagePts.slice(0,o<.33?3:1);for(const c of l){const h=s.model.worldPt(c);this.fx.smoke(h,1,1.3,1.6,3025447,2.6,.5),o<.4&&this.fx.fire(h,2,.8,1.8)}}s.hitT>0&&(s.hitT-=e)}for(const s of this.forts)if(s.alive)for(const r of s.model.fires)Math.random()<.5&&this.fx.fire(s.model.worldPt(r),1,.55,1.4);this.updateProjs(e),this.updateSpells(e),this.updateRift(e),this.units=this.units.filter(s=>!s.gone);const n=[];for(const s of this.units)s.alive&&s.ready&&n.push([s.pos,s.barY,s.hp/s.maxHp,s.role==="parali"||s.role==="sok"?1.25:.85,mo[s.team]]);for(const s of this.forts)s.alive&&n.push([s.pos,10.4,s.hp/s.maxHp,5.2,mo[s.team]]);this.bars.draw(n,t)}nearestEnemy(e,t,n=!1){let s=null,r=t;for(const a of this.units){if(!a.alive||!a.ready||a.team===e.team)continue;const o=Math.hypot(a.pos.x-e.pos.x,a.pos.z-e.pos.z)-(e.radius||0);o<r&&(r=o,s=a)}if(!s&&!n){const a=this.forts[1-e.team];a.alive&&Math.hypot(a.pos.x-e.pos.x,a.pos.z-e.pos.z)-a.radius<t&&(s=a)}return s}updateProjs(e){var t;for(const n of this.projs){if(!n.active)continue;n.t+=e;const s=Math.min(1,n.t/n.dur),r=Xn.copy(n.target.pos);r.y+=n.target.isFort?3:1.1;const a=n.mesh.position.clone();n.mesh.position.lerpVectors(n.from,r,s);const o=n.kind==="arrow"?.15:n.kind==="axe"?.12:n.kind==="boulder"||n.kind==="bomb"?.3:0;if(o&&(n.mesh.position.y+=Math.sin(s*Math.PI)*n.from.distanceTo(r)*o),n.kind==="axe"||n.kind==="boulder"||n.kind==="bomb"?(n.mesh.rotation.x+=e*14,n.kind==="bomb"&&Math.random()<.7&&this.fx.fire(n.mesh.position,1,.5,.25)):n.mesh.lookAt(n.mesh.position.clone().add(n.mesh.position.clone().sub(a))),n.kind==="bolt"?this.fx.trail(n.mesh.position,n.mesh.material.color.getHex(),.3,.16):n.kind==="orb"?this.fx.trail(n.mesh.position,12946431,.45,.3):n.kind==="boulder"&&Math.random()<.5&&this.fx.smoke(n.mesh.position,1,.5,.2,9077368,.6,.35),s>=1){if(n.active=!1,n.mesh.visible=!1,n.target.alive&&this.damage(n.target,n.dmg,n.att),n.kind==="bomb"){const h=((t=n.att.spec)==null?void 0:t.splash)||2;for(const u of this.units)u.alive&&u!==n.target&&u.team!==n.att.team&&Math.hypot(u.pos.x-r.x,u.pos.z-r.z)<h+u.radius&&this.damage(u,n.dmg*.75,n.att);this.fx.explosion(r.clone().setY(.6),.8),this.fx.ring(r.clone().setY(.1),16756816,h,.35,.6)}const l={arrow:"arrow",axe:"blunt",bolt:"zap",orb:"magic",boulder:"blunt",bomb:"blunt"}[n.kind];this.fx.impact(r,l,n.kind==="bolt"?n.mesh.material.color.getHex():null),n.kind==="boulder"&&(this.fx.dust(r.clone().setY(.2),8,1,3),this.fx.ring(r,16765600,1.8,.35,.5));const c=n.att.isFort?"fortHit":(n.att.wpn||[])[1];this.emit("hit",{pos:r.clone(),snd:n.target.isFort?"fortHit":c})}}}updateSpells(e){for(const t of this.spells){t.t+=e;const n=t.S;if(n.kind==="boulder"&&t.mesh){const s=Math.min(1,t.t/n.delay);t.mesh.position.set(t.x,24*(1-s)+.6,t.z-10*(1-s)*this.side(t.team)),t.mesh.rotation.x+=e*5,Math.random()<.8&&this.fx.fire(t.mesh.position,2,1.2,.5)}if(n.kind==="arrows"&&t.t<n.delay+n.hits*.45)for(let s=0;s<3;s++){const r=Math.random()*6.28,a=Math.random()*n.radius;this.fx.trail(Xn.set(t.x+Math.cos(r)*a,6+Math.random()*6,t.z+Math.sin(r)*a),16769184,.25,.25,.6)}if(n.kind==="laser"&&t.mesh){const s=t.t/n.delay;t.mesh.material.opacity=s<1?.15+.2*Math.sin(t.t*40)*s:Math.max(0,1-(t.t-n.delay)*2.5),t.mesh.scale.set(s<1?.25:1.6-(t.t-n.delay),1,s<1?.25:1.6-(t.t-n.delay))}if(n.kind==="acid")for(let s=0;s<4;s++){const r=Math.random()*6.28,a=Math.random()*n.radius;this.fx.magic(Xn.set(t.x+Math.cos(r)*a,.3,t.z+Math.sin(r)*a),10354522,1,1,.5),Math.random()<.3&&this.fx.smoke(Xn.set(t.x+Math.cos(r)*a,.3,t.z+Math.sin(r)*a),1,1.2,.5,5933610,1.4,.35)}if(t.t>=t.next&&t.hits<n.hits){t.hits++,t.next+=n.kind==="acid"?.5:.45;const s=Xn.set(t.x,.5,t.z);if(n.kind==="heal"){for(const a of this.units)if(a.alive&&a.team===t.team&&Math.hypot(a.pos.x-t.x,a.pos.z-t.z)<n.radius+a.radius){const o=Math.min(a.maxHp-a.hp,n.heal*(a.role==="parali"||a.role==="sok"?1.6:1));a.hp+=o,o>0&&this.emit("heal",{pos:a.pos.clone(),n:Math.round(o),team:t.team}),this.fx.magic(a.pos.clone().setY(1.2),8257456,6,1,.5)}this.fx.ring(s,8257456,n.radius,.5,.6);for(let a=0;a<14;a++){const o=Math.random()*6.28,l=Math.random()*n.radius;this.fx.magic(Xn.set(t.x+Math.cos(o)*l,.2,t.z+Math.sin(o)*l),11075528,1,1.4,.8)}this.emit("spellHit",{team:t.team,kind:n.kind,x:t.x,z:t.z,n:t.hits});continue}if(n.kind==="chain"){const a=this.units.filter(u=>u.alive&&u.team!==t.team&&Math.hypot(u.pos.x-t.x,u.pos.z-t.z)<n.radius).sort((u,f)=>Math.hypot(u.pos.x-t.x,u.pos.z-t.z)-Math.hypot(f.pos.x-t.x,f.pos.z-t.z)),o=[];let l={pos:new T(t.x,0,t.z)};for(;o.length<n.jumps&&a.length;)a.sort((u,f)=>u.pos.distanceTo(l.pos)-f.pos.distanceTo(l.pos)),l=a.shift(),o.push(l);const c=[new T(t.x,14,t.z)];o.forEach((u,f)=>{this.damage(u,n.dmg*Math.pow(.88,f),{team:t.team,fid:t.fid}),u.slowT=Math.max(u.slowT,.6),c.push(u.pos.clone().setY(1.2)),this.fx.impact(u.pos.clone().setY(1.2),"zap",13154559)});const h=this.forts[1-t.team];!o.length&&h.alive&&Math.hypot(h.pos.x-t.x,h.pos.z-t.z)<n.radius&&(this.damage(h,n.dmg*1.2*Vc*2,{team:t.team}),c.push(h.pos.clone().setY(3))),this.emit("chain",{team:t.team,pts:c,x:t.x,z:t.z}),this.emit("spellHit",{team:t.team,kind:n.kind,x:t.x,z:t.z,n:o.length});continue}for(const a of this.units)a.alive&&a.team!==t.team&&Math.hypot(a.pos.x-t.x,a.pos.z-t.z)<n.radius+a.radius&&(this.damage(a,n.dmg*(this.surgeT[t.team]>0?1.15:1),{team:t.team,fid:t.fid}),n.slow&&(a.slowT=2.5),n.freeze&&a.alive&&a.freeze(n.freeze));if(n.freeze){const a=this.forts[1-t.team];a.alive&&Math.hypot(a.pos.x-t.x,a.pos.z-t.z)<n.radius+a.radius+2&&(a.freezeT=n.freeze,this.fx.ring(a.pos.clone().setY(.2),13628671,a.radius+1.5,.6,.8))}const r=this.forts[1-t.team];if(r.alive&&Math.hypot(r.pos.x-t.x,r.pos.z-t.z)<n.radius+r.radius&&this.damage(r,n.dmg*Vc,{team:t.team}),n.kind==="boulder")this.fx.explosion(s,1.1,16752720),t.mesh&&(this.scene.remove(t.mesh),t.mesh=null);else if(n.kind==="laser")this.fx.explosion(s,1,10479871),this.fx.ring(s,10479871,n.radius*1.6,.5);else if(n.kind==="freeze"){this.fx.ring(s,13628671,n.radius*1.3,.5,.8);for(let a=0;a<24;a++){const o=Math.random()*6.28,l=Math.random()*n.radius;this.fx.magic(Xn.set(t.x+Math.cos(o)*l,.2+Math.random(),t.z+Math.sin(o)*l),14678271,1,1.2,.7)}}else if(n.kind==="arrows")for(let a=0;a<10;a++){const o=Math.random()*6.28,l=Math.random()*n.radius;this.fx.impact(Xn.set(t.x+Math.cos(o)*l,.3,t.z+Math.sin(o)*l),"arrow")}this.emit("spellHit",{team:t.team,kind:n.kind,x:t.x,z:t.z,n:t.hits})}t.hits>=n.hits&&t.t>t.next+.6&&(t.done=!0,t.mesh&&(this.scene.remove(t.mesh),t.mesh=null))}this.spells=this.spells.filter(t=>!t.done)}updateRift(e){const t=[0,0];for(const r of this.units)r.alive&&r.ready&&r.pos.x*r.pos.x+r.pos.z*r.pos.z<pi.riftR*pi.riftR&&t[r.team]++;const n=t[0]&&!t[1]?-1:t[1]&&!t[0]?1:0;n&&(this.riftK=un.clamp(this.riftK+n*e/4,-1,1));const s=this.riftOwner;this.riftK<=-1?this.riftOwner=0:this.riftK>=1?this.riftOwner=1:Math.abs(this.riftK)<.05&&(this.riftOwner=-1),s!==this.riftOwner&&this.emit("rift",this.riftOwner);for(const r of[0,1])this.surgeT[r]>0?(this.surgeT[r]-=e,this.surgeT[r]<=0&&this.emit("surgeEnd",r)):this.riftOwner===r&&(this.surge[r]+=e/Kt.surgeFill,this.stats[r].rift+=e,this.surge[r]>=1&&(this.surge[r]=0,this.surgeT[r]=Kt.surgeTime,this.strikeT=.3,this.emit("surge",r)));for(const r of[0,1])if(this.surgeT[r]>0&&(this.strikeT-=e,this.strikeT<=0)){this.strikeT=1.4;let a=null,o=14;for(const l of this.units)if(l.alive&&l.team!==r){const c=Math.hypot(l.pos.x,l.pos.z);c<o&&(o=c,a=l)}a&&(this.damage(a,140,{team:r}),this.emit("strike",{from:new T(0,7,0),to:a.pos.clone().setY(1),team:r}),this.fx.impact(a.pos.clone().setY(1),"zap",r===0?10477823:16751242),this.fx.ring(a.pos,r===0?10477823:16747146,2,.35))}}}class kM{constructor(e,t,n,s,r,a=0){this.id=DM++,this.b=e,this.team=t,this.fid=e.fids[t],this.role=n,this.isUnit=!0,this.alive=!0,this.merc=n==="parali"?e.mercs[t]:null;const o=this.stats=Er(this.fid,n,e.levels[t][n]||1,this.merc);this.hp=this.maxHp=o.hp,this.armor=o.armor,this.radius=n==="sok"||n==="parali"?.7:.42,this.spec=rp(this.fid,n,this.merc),this.wpn=this.merc?this.spec.wpn:CM[`${this.fid}:${n}`];const{root:l,mixer:c,mats:h}=Ah(this.spec.model,this.spec);this.mats=h,To(h,kf[t],.95),this.mixer=c,this.root=l,this.obj=new pn,this.obj.add(l);const u=new Pe(new zn(1,1).rotateX(-Math.PI/2),RM(t));u.scale.setScalar(this.radius*3.2),u.position.y=.07,u.renderOrder=2,this.obj.add(u),this.disc=u,e.scene.add(this.obj),this.pos=this.obj.position,this.pos.set(s,0,r),this.barY=(n==="sok"||n==="parali"?3:2.45)*po,this.facing=t===0?Math.PI:0,l.rotation.y=this.facing,this.cd=.3+Math.random()*.3,this.retarget=0,this.target=null,this.moveT=0,this.slowT=0,this.flashT=0,this.spawnT=.55+a,this.ready=!1;const f=d=>c.clipAction(Sa(d));this.act={idle:f(this.spec.idle||"Idle_A"),walk:f(n==="sok"||this.spec.speedK?"Running_A":"Walking_A"),atk:f(this.spec.atk),death:f(Math.random()<.5?"Death_A":"Death_B")};for(const d of["atk","death"])this.act[d].setLoop(lh),this.act[d].clampWhenFinished=!0;this.cur=this.act.idle,this.cur.play(),this.atkDur=Sa(this.spec.atk).duration,this.root.position.y=-2.4,this.root.scale.multiplyScalar(po)}play(e,t=.18){this.cur===e&&e!==this.act.atk||(e.reset(),e.enabled=!0,e.setEffectiveWeight(1),e===this.act.atk&&(e.timeScale=Math.max(1,this.atkDur/Math.max(.4,this.stats.cd*.85))),e.play(),this.cur&&this.cur!==e&&this.cur.crossFadeTo(e,t,!1),this.cur=e)}die(){this.alive=!1,this.deadT=0,this.disc.visible=!1,this.freezeT>0&&(this.freezeT=0,this.mixer.timeScale=1,this.ice&&(this.b.fx.impact(this.pos.clone().setY(1.2),"ice"),this.obj.remove(this.ice),this.ice=null)),this.play(this.act.death,.1);const e=this.pos.clone().setY(1);Ff.has(this.spec.model)?(this.b.fx.sparks(e,16765056,16,5,4),this.b.fx.smoke(e,3,1,1,3815994,1.5)):this.fid==="vael"?this.b.fx.magic(e,10509311,14,2.5):this.b.fx.dust(this.pos,6,.7,2),this.b.emit("death",{pos:this.pos.clone(),snd:Ff.has(this.spec.model)?"deathRobot":PM[this.fid],team:this.team})}update(e){const t=this.b;if(this.mixer.update(e),this.flashT>0&&(this.flashT-=e,$1(this.mats,Math.max(0,this.flashT)*4)),!this.alive){this.deadT+=e,this.deadT>2.2&&(this.obj.position.y-=e*.8),this.deadT>3.6&&(this.gone=!0,t.scene.remove(this.obj));return}if(this.spawnT>0){this.spawnT-=e,this.root.position.y=Math.min(0,this.root.position.y+e*6),this.spawnT<=0&&(this.ready=!0,this.root.position.y=0);return}if(this.hitT>0&&(this.hitT-=e,this.flashT<=0&&(this.flashT=.12),this.hitT=0),this.freezeT>0){this.freezeT-=e,this.freezeT<=0&&(this.mixer.timeScale=1,To(this.mats,kf[this.team],.95),this.ice&&(this.obj.remove(this.ice),this.ice=null));return}this.stats.regen&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+this.stats.regen*e)),this.slowT>0&&(this.slowT-=e),t.surgeT[this.team]>0&&Math.random()<.06&&t.fx.magic(this.pos.clone().setY(1.2),this.team===0?8374527:16747130,1,.6,.3),this.cd-=e,this.retarget-=e;const n=this.stats;if(this.pending){const v=this.pending;v.t-=e,v.t<=0&&(this.pending=null,this.strike(v.tgt,v.charge))}(this.retarget<=0||this.target&&!this.target.alive)&&(this.retarget=.3+Math.random()*.15,this.target=t.nearestEnemy(this,Math.max(n.range+3.5,6.5)));const s=t.forts[1-this.team];let r,a,o=!1;const l=this.target;l?Math.hypot(l.pos.x-this.pos.x,l.pos.z-this.pos.z)-(l.radius||.4)-this.radius>n.range?(r=l.pos.x,a=l.pos.z):(o=!0,this.faceTo(l.pos.x,l.pos.z,e),this.cd<=0&&(this.cd=n.cd*(.9+Math.random()*.2),this.play(this.act.atk,.08),this.pending={t:.24/Math.max(1,this.act.atk.timeScale),tgt:l,charge:this.role==="sok"&&this.moveT>1.2?1.5:1},this.moveT=0,this.wpn&&t.emit("swing",{pos:this.pos,snd:this.wpn[0]}))):s.alive?(r=s.pos.x*.3+this.pos.x*.7,a=s.pos.z):o=!0;let c=0,h=0;if(r!=null&&!o){const v=r-this.pos.x,m=a-this.pos.z,p=Math.hypot(v,m)||1,_=n.speed*(this.slowT>0?.5:1);c=v/p*_,h=m/p*_,this.moveT+=e}else this.moveT=0;let u=0,f=0;for(const v of t.units){if(v===this||!v.alive||!v.ready)continue;const m=this.pos.x-v.pos.x,p=this.pos.z-v.pos.z,_=m*m+p*p,y=this.radius+v.radius+.1;if(_<y*y&&_>1e-5){const x=Math.sqrt(_),P=(y-x)/x;u+=m*P*(v.team===this.team?1:1.6),f+=p*P*(v.team===this.team?1:1.6)}}for(const v of t.obstacles){const m=this.pos.x-v.x,p=this.pos.z-v.z,_=Math.hypot(m,p),y=v.r+this.radius;if(_<y+.6&&_>.001){const x=Math.max(0,y+.6-_)/_;if(u+=m*x*1.5,f+=p*x*1.5,c||h){const P=m*h-p*c>0?1:-1;u+=-p/_*P*.8*(y+.6-_),f+=m/_*P*.8*(y+.6-_)}}}for(const v of t.forts){if(v===l)continue;const m=this.pos.x-v.pos.x,p=this.pos.z-v.pos.z,_=Math.hypot(m,p),y=v.radius+.6+this.radius;_<y&&_>.001&&(u+=m/_*(y-_)*2,f+=p/_*(y-_)*2)}this.pos.x=un.clamp(this.pos.x+(c+u*4)*e,-14.6,14.6),this.pos.z=un.clamp(this.pos.z+(h+f*4)*e,-25.8,25.8);const d=Math.hypot(this.pos.x,this.pos.z);this.pos.y=d<3.4?.35:d<3.8?.35*(3.8-d)/.4:0,(c||h)&&!o?(this.faceTo(this.pos.x+c,this.pos.z+h,e),(this.cur!==this.act.atk||!this.cur.isRunning())&&this.play(this.act.walk),(this.role==="sok"||this.role==="parali")&&Math.random()<e*5&&t.fx.dust(this.pos,1,.5,.6)):(this.cur===this.act.walk||this.cur===this.act.atk&&!this.cur.isRunning())&&this.play(this.act.idle,.25)}strike(e,t){var a,o;const n=this.b;if(!e.alive||!this.alive)return;if(this.spec.proj){const l=this.pos.clone().setY(1.35);l.x+=Math.sin(this.facing)*.5,l.z+=Math.cos(this.facing)*.5,n.fire(this,e,this.spec.proj,this.stats.dmg*t,l);return}const s=this.spec;if(n.damage(e,this.stats.dmg*t*(e.isFort&&s.siege?s.siege:1),this),s.chill&&e.isUnit)for(const l of n.units)l.alive&&l.team!==this.team&&Math.hypot(l.pos.x-e.pos.x,l.pos.z-e.pos.z)<2.2&&(l.slowT=Math.max(l.slowT,s.chill));if(s.chill&&e.isUnit&&e.alive&&n.fx.magic(e.pos.clone().setY(1),12577023,6,.8,.4),s.cleave&&e.isUnit)for(const l of n.units)l!==e&&l.alive&&l.team!==this.team&&Math.hypot(l.pos.x-e.pos.x,l.pos.z-e.pos.z)<1.9&&n.damage(l,this.stats.dmg*s.cleave,this);const r=e.pos.clone();r.y+=e.isFort?1.5:1.1,r.x+=(this.pos.x-r.x)*(e.isFort?0:.3),r.z+=(this.pos.z-r.z)*(e.isFort?0:.3),n.fx.impact(r,((a=this.wpn)==null?void 0:a[2])||"blunt"),t>1&&(n.fx.ring(e.pos,16765562,1.6,.3),n.emit("charge",{pos:e.pos.clone()})),n.emit("hit",{pos:r,snd:e.isFort?"fortHit":((o=this.wpn)==null?void 0:o[1])||"punch",heavy:this.role==="parali"||this.role==="sok"})}freeze(e){this.freezeT=Math.max(this.freezeT||0,e),this.mixer.timeScale=0,this.pending=null,To(this.mats,12578815,1.6),this.ice||(this.ice=new Pe(NM,UM),this.ice.scale.set(this.radius*2.4,2.6*po*(this.radius>.6?1.3:1),this.radius*2.4),this.ice.position.y=1.1*po,this.obj.add(this.ice))}faceTo(e,t,n){let r=Math.atan2(e-this.pos.x,t-this.pos.z)-this.facing;r=Math.atan2(Math.sin(r),Math.cos(r)),this.facing+=r*Math.min(1,n*10),this.root.rotation.y=this.facing}}class dp{constructor(e,t,n){this.b=e,this.team=t,this.lv=n,this.think=2.5,this.save=0,this.plan=null,this.react=Math.max(.35,1.5-n*.14),this.smart=Math.min(.95,.35+n*.08),this.spellIQ=Math.min(.9,.15+n*.1)}side(){return this.team===0?1:-1}update(e){const t=this.b;if(t.over||t.opts.paused||t.opts.tutorial&&!t.opts.foeActive||(this.think-=e,this.think>0))return;this.think=this.react*(.7+Math.random()*.6);const n=this.side(),s=t.energy[this.team],r=this.team,a=1-r,o=t.units.filter(u=>u.alive&&u.team===a),l=o.filter(u=>u.pos.z*n>-2).sort((u,f)=>f.pos.z*n-u.pos.z*n);if(s>=zi&&Math.random()<this.spellIQ){const u=On[t.spellIds[r]],f=u.radius,d=u.ally?t.units.filter(m=>m.alive&&m.team===r&&m.hp<m.maxHp*.7):o;let g=null,v=0;for(const m of d){let p=0,_=0;for(const x of d)Math.hypot(x.pos.x-m.pos.x,x.pos.z-m.pos.z)<f&&(p++,_+=x.hp);const y=p+_/900;y>v&&(v=y,g=m)}if(g&&v>=(this.lv>=5?2.6:3.2)){this.b.deploy(r,"spell",g.pos.x,g.pos.z-.8*n*-1);return}}if(l.length){const u=l[0],f={piyade:0,nisanci:0,sok:0,parali:0};for(const v of l)f[v.role]+=v.role==="parali"?2:1;const d=Object.keys(f).sort((v,m)=>f[m]-f[v])[0];let g;if(Math.random()<this.smart?g=d==="parali"?s>=5?"parali":"nisanci":Object.keys(Qe).find(v=>Qe[v].beats===d):g=["piyade","nisanci","sok"][Math.floor(Math.random()*3)],s>=Qe[g].cost){const v=Math.max(pi.deployZ,Math.min(u.pos.z*n+(g==="nisanci"?6:3),18));this.b.deploy(r,g,u.pos.x*.8+(Math.random()-.5)*2,v*n);return}if(u.pos.z*n>12){const v=s>=3?"piyade":null;v&&this.b.deploy(r,v,u.pos.x,Math.min(19,u.pos.z*n+2)*n)}return}if(!this.plan){const u=[["parali","nisanci"],["sok","piyade"],["piyade","nisanci"],["sok","nisanci"],["parali","piyade"],["piyade","piyade","nisanci"]],f=u[Math.floor(Math.random()*u.length)];this.plan={cards:f,need:f.reduce((d,g)=>d+Qe[g].cost,0),x:(Math.random()-.5)*18}}const c=this.lv<=2?Math.min(this.plan.need,4+Math.random()*3):Math.min(this.plan.need,9.5),h=t.time<60;if(s>=c||h&&s>=Qe[this.plan.cards[0]].cost||s>=9.8){const u=this.plan.cards.shift();if(u&&s>=Qe[u].cost){const f=u==="nisanci"?14:u==="piyade"&&this.plan.cards.length?9:11;this.b.deploy(r,u,this.plan.x+(Math.random()-.5)*2,f*n),this.think=.6}this.plan.cards.length||(this.plan=null)}}}function Wl(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Bf="rl_prof",Pi=()=>new Date().toISOString().slice(0,10),zf=[{id:"win",n:2,tr:"2 maç kazan",en:"Win 2 matches",gold:120},{id:"deploy",n:25,tr:"25 kart oyna",en:"Play 25 cards",gold:80},{id:"spell",n:4,tr:"4 çağ büyüsü kullan",en:"Cast 4 era spells",gold:80},{id:"rift",n:60,tr:"Kırık’ı toplam 60 sn tut",en:"Hold the Rift for 60 s",gold:100},{id:"kills",n:40,tr:"40 düşman askeri yen",en:"Defeat 40 enemy soldiers",gold:90},{id:"fort",n:1,tr:"Bir düşman kalesini yık",en:"Destroy an enemy fort",gold:120},{id:"play",n:3,tr:"3 maç oyna",en:"Play 3 matches",gold:70}],Tn={wood:{tr:"Tahta Sandık",en:"Wooden Chest",time:60,gold:[40,70],c:"#b0834f",card:.12},silver:{tr:"Gümüş Sandık",en:"Silver Chest",time:300,gold:[90,150],c:"#c9d3e6",card:.3},gold:{tr:"Altın Sandık",en:"Golden Chest",time:900,gold:[220,340],c:"#ffcf4a",card:.6},rift:{tr:"Kırık Sandığı",en:"Rift Chest",time:1800,gold:[500,750],c:"#b07bff",card:1}},pp=[{g:60},{g:90},{chest:"wood",g:40},{g:140},{chest:"silver",g:60},{g:200},{card:!0,g:150}];function Hf(i){return i%500===0?{card:!0,g:100+i/5}:i%300===0?{chest:i>=900?"gold":"silver",g:50}:{g:60+Math.round(i/4)}}const FM=()=>new Date(Date.now()-864e5).toISOString().slice(0,10),Xl=["Kaan","Atlas","Zeynep","Ayaz","Mira","Volkan","Ece","Bora","Selin","Deniz","Arda","Nehir","Toprak","Lara","Efe","Yağız","IronMaw","NovaKnight","RiftHunter","StoneFist","Kızıl Yay","Gölge","TaşKafa","Yıldız Avcısı","Buzkıran","Kurt Han","Pixel Paşa","Demirbilek","Lumen","Orion","Vortex","Saga","Kara Kartal","Fırtına","Kuzgun","Tufan","Neo","Mavi Ok","Rüzgar","Ember"];function OM(){const i={};for(const e of rs){i[e]={};for(const t of ss)i[e][t]=1;i[e].fort=1}return{v:1,name:L("Komutan","Commander")+Math.floor(100+Math.random()*900),fid:"demir",trophies:0,best:0,gold:150,levels:i,chests:[null,null,null,null],mercs:{},sel:{},spells:{},ssel:{},cardGot:0,login:{last:"",day:0},fwin:"",road:0,wins:0,losses:0,streak:0,played:0,tut:!1,quests:null,freeChest:0,ads:{},history:[]}}const ze={p:null,load(){let i=null;try{i=JSON.parse(localStorage.getItem(Bf)||"null")}catch{}return this.p=Object.assign(OM(),i||{}),i&&i.road===void 0&&(this.p.road=Math.floor((this.p.best||0)/100)*100),this.daily(),this.p},save(){try{localStorage.setItem(Bf,JSON.stringify(this.p))}catch{}},league(){return r1(this.p.trophies)},daily(){const i=Pi();if(!this.p.quests||this.p.quests.day!==i){const e=Wl(Number(i.replace(/-/g,""))+17),t=zf.slice(),n=[];for(;n.length<3;){const s=t.splice(Math.floor(e()*t.length),1)[0];n.push({id:s.id,n:s.n,have:0,done:!1,claimed:!1})}this.p.quests={day:i,list:n},this.save()}},questInfo(i){return zf.find(e=>e.id===i.id)},bump(i,e=1){for(const t of this.p.quests.list)t.id===i&&!t.claimed&&(t.have=Math.min(t.n,t.have+e),t.done=t.have>=t.n)},claimQuest(i){const e=this.p.quests.list[i];if(!e||!e.done||e.claimed)return 0;e.claimed=!0;const t=this.questInfo(e).gold;return this.p.gold+=t,this.save(),t},loginState(){const i=this.p.login||(this.p.login={last:"",day:0}),e=Pi();return i.last===e?{ready:!1,day:i.day}:{ready:!0,day:i.last===FM()?(i.day+1)%7:0}},claimLogin(){const i=this.loginState();if(!i.ready)return null;this.p.login={last:Pi(),day:i.day};const e=pp[i.day],t=this.grant(e);return t.day=i.day,this.save(),t},grant(i){const e=this.p,t={g:i.g||0,chest:null,card:null};if(i.chest){const n=e.chests.findIndex(s=>!s);n>=0?(e.chests[n]={kind:i.chest,start:0},t.chest=i.chest):t.g+=Tn[i.chest].gold[0]}return i.card&&(t.card=this.dropCard()),e.gold+=t.g,t},firstWinReady(){return this.p.fwin!==Pi()},roadNext(){const i=(Math.floor((this.p.road||0)/100)+1)*100;return{at:i,R:Hf(i)}},opponent(){const i=ls[this.league()],e=Math.max(0,this.p.trophies+Math.round((Math.random()-.5)*80)),t=rs[Math.floor(Math.random()*rs.length)],n=this.p.levels[this.p.fid],s=ss.reduce((c,h)=>c+n[h],0)/ss.length,r={};for(const c of[...ss,"fort"])r[c]=Math.max(1,Math.min(Uo,Math.round(s+(Math.random()-.55)*1.2+this.league()*.15)));const a=Math.random()<.6||this.p.played<3?No(t):ir.filter(c=>c!=="muhendis"||this.league()>=1)[Math.floor(Math.random()*(this.league()>=1?5:4))],o=Math.random()<.65||this.p.played<3?t:Qs[Math.floor(Math.random()*Qs.length)],l=this.p.played<1?1:Math.max(1,Math.min(8,i.ai+(this.p.streak>=3?1:0)-(this.p.streak<=-2?1:0)));return{name:Xl[Math.floor(Math.random()*Xl.length)],fid:t,merc:a,spell:o,trophies:e,levels:r,ai:l}},result(i,e,t,n){const s=this.p;s.played++;let r=0,a=0,o=null;if(e)r=0,a=20,s.streak=0;else if(i){s.wins++,s.streak=Math.max(1,s.streak+1),r=28+Math.round(Math.max(-4,Math.min(4,(n.trophies-s.trophies)/25)))+Math.min(10,(s.streak-1)*2),a=30+this.league()*10;const f=Math.random();o=f<.04+this.league()*.01?"rift":f<.2?"gold":f<.55?"silver":"wood",s.played<=2&&(o="silver")}else s.losses++,s.streak=Math.min(-1,s.streak-1),r=-Math.min(s.trophies,18+this.league()*2),a=10;const l=this.league();s.trophies=Math.max(0,s.trophies+r),s.best=Math.max(s.best,s.trophies),s.gold+=a;let c=null;i&&s.fwin!==Pi()&&(s.fwin=Pi(),c=60+this.league()*15,s.gold+=c,a+=c,(!o||o==="wood")&&(o="silver"));let h=-1;o&&(h=s.chests.findIndex(f=>!f),h>=0&&(s.chests[h]={kind:o,start:0})),this.bump("play"),i&&this.bump("win"),this.bump("deploy",t.deployed),this.bump("spell",t.spells),this.bump("rift",Math.round(t.rift)),this.bump("kills",t.kills),i&&t.fortKill&&this.bump("fort");const u=[];for(;s.best>=(s.road||0)+100;)s.road=(s.road||0)+100,u.push({at:s.road,...this.grant(Hf(s.road))});return s.history.unshift({w:i?1:e?0:-1,dt:r,foe:n.name}),s.history.length=Math.min(s.history.length,10),this.save(),{dt:r,gold:a,first:c,road:u,chest:h>=0?o:null,chestFull:o&&h<0,promoted:this.league()>l,demoted:this.league()<l}},undoLoss(i){i<0&&(this.p.trophies-=i,this.save())},addGold(i){this.p.gold+=i,this.save()},chestState(i,e=Date.now()){const t=this.p.chests[i];if(!t)return null;const n=Tn[t.kind];if(!t.start)return{...t,C:n,state:this.p.chests.some(r=>r&&r.start&&e<r.start+Tn[r.kind].time*1e3)?"locked":"idle"};const s=t.start+n.time*1e3-e;return{...t,C:n,state:s<=0?"ready":"opening",left:s}},startChest(i){const e=this.chestState(i);return(e==null?void 0:e.state)==="idle"?(this.p.chests[i].start=Date.now(),this.save(),!0):!1},openChest(i,e=!1){const t=this.chestState(i);if(!t||t.state!=="ready"&&!e)return 0;const[n,s]=t.C.gold,r=Math.round(n+Math.random()*(s-n));this.p.gold+=r,this.p.chests[i]=null;const a=!this.p.cardGot||Math.random()<t.C.card?this.dropCard():null;return this.save(),{g:r,card:a}},ownsMerc(i,e=this.p.fid){return nn[i].home===e||(this.p.mercs[i]||0)>0},mercOf(i=this.p.fid){const e=this.p.sel[i];return e&&this.ownsMerc(e,i)?e:No(i)},setMerc(i){return this.ownsMerc(i)?(this.p.sel[this.p.fid]=i,this.save(),!0):!1},ownsSpell(i,e=this.p.fid){return On[i].home===e||(this.p.spells[i]||0)>0},spellOf(i=this.p.fid){const e=this.p.ssel[i];return e&&this.ownsSpell(e,i)?e:i},setSpell(i){return this.ownsSpell(i)?(this.p.ssel[this.p.fid]=i,this.save(),!0):!1},collected(){return ir.filter(i=>this.p.mercs[i]).length+Qs.filter(i=>this.p.spells[i]).length},collectTotal(){return ir.length+Qs.length},dropCard(){const i=this.p;i.cardGot=(i.cardGot||0)+1;const e=[...ir.map(l=>({type:"merc",id:l,D:nn[l],own:i.mercs})),...Qs.map(l=>({type:"spell",id:l,D:On[l],own:i.spells}))];let t=e.filter(l=>!l.own[l.id]&&l.D.home!==i.fid);t.length||(t=e.filter(l=>!l.own[l.id])),t.length||(t=e);const n=t.map(l=>l.D.rar>1?.5:1);let s=Math.random()*n.reduce((l,c)=>l+c,0),r=t[t.length-1];for(let l=0;l<t.length;l++)if(s-=n[l],s<=0){r=t[l];break}const a=!r.own[r.id];r.own[r.id]=(r.own[r.id]||0)+1;const o=a?0:40*r.D.rar;return i.gold+=o,{type:r.type,id:r.id,isNew:a,bonus:o}},freeChestReady(){return Date.now()-(this.p.freeChest||0)>4*3600*1e3},claimFree(i=1){if(!this.freeChestReady())return 0;const e=(25+this.league()*8)*i;return this.p.freeChest=Date.now(),this.p.gold+=e,this.save(),e},canUp(i){const e=this.p.levels[this.p.fid][i];return e<Uo&&this.p.gold>=ko(e)},upgrade(i){if(!this.canUp(i))return!1;const e=this.p.levels[this.p.fid];return this.p.gold-=ko(e[i]),e[i]++,this.save(),!0},board(){const i=Number(Pi().replace(/-/g,"")),e=Wl(991),t=Xl.map((n,s)=>{const r=Math.round(Math.pow(e(),1.6)*3200),a=Math.round((Wl(i+s)()-.4)*60);return{name:n,tr:Math.max(0,r+a),fid:rs[s%4]}});return t.push({name:this.p.name,tr:this.p.trophies,fid:this.p.fid,me:!0}),t.sort((n,s)=>s.tr-n.tr),t.forEach((n,s)=>n.rank=s+1),t},adCount(i){const e=Pi(),t=this.p.ads[i];return t&&t.d===e?t.n:0},adUse(i){const e=Pi(),t=this.p.ads[i];this.p.ads[i]={d:e,n:(t&&t.d===e?t.n:0)+1},this.save()}},go={testing:!0,android:{reward:"ca-app-pub-3940256099942544/5224354917"},ios:{reward:"ca-app-pub-3940256099942544/1712485313"},testDevices:[]},BM={double:6,shield:3,chest:4,free:3},Ph=()=>window.Capacitor,Gf=()=>{var i,e;return!!((e=(i=Ph())==null?void 0:i.isNativePlatform)!=null&&e.call(i))},Vf=()=>{var i,e;return((e=(i=Ph())==null?void 0:i.getPlatform)==null?void 0:e.call(i))||"web"},$l=i=>{var e,t;return(t=(e=Ph())==null?void 0:e.Plugins)==null?void 0:t[i]},sr={on:!1,ready:!1,busy:!1,retry:0,async init(){const i=$l("AdMob");if(!(!Gf()||!i||this.on||this.starting)){this.starting=!0;try{try{const e=await i.requestConsentInfo();e!=null&&e.isConsentFormAvailable&&e.status==="REQUIRED"&&await i.showConsentForm()}catch{}if(Vf()==="ios")try{const e=await i.trackingAuthorizationStatus();(e==null?void 0:e.status)==="notDetermined"&&await i.requestTrackingAuthorization()}catch{}await i.initialize({initializeForTesting:go.testing,testingDevices:go.testDevices}),this.on=!0,this.load()}catch{}finally{this.starting=!1}}},async load(){var t;const i=$l("AdMob"),e=(t=go[Vf()])==null?void 0:t.reward;if(!(!i||!e||this.ready))try{await i.prepareRewardVideoAd({adId:e,isTesting:go.testing}),this.ready=!0,this.retry=0}catch{this.retry++,setTimeout(()=>this.load(),Math.min(300,15*this.retry)*1e3)}},left(i){return Math.max(0,(BM[i]??3)-ze.adCount(i))},async reward(i,e){var n;if(this.busy)return!1;if(this.left(i)<=0)return e==null||e(L("Bugünlük reklam hakkın doldu, yarın yenilenir","No more ads today, come back tomorrow"),!0),!1;let t=!1;if(Gf()){const s=$l("AdMob");if(this.on||await this.init(),!s||!this.ready)return e==null||e(L("Reklam hazırlanıyor, birkaç saniye sonra tekrar dene","Ad is loading, try again in a few seconds"),!0),this.load(),!1;this.busy=!0,this.ready=!1,(n=ve.ctx)==null||n.suspend();try{t=!!await s.showRewardVideoAd()}catch{t=!1}this.busy=!1,setTimeout(()=>{var r;return(r=ve.ctx)==null?void 0:r.resume()},300),setTimeout(()=>this.load(),1500),t||e==null||e(L("Ödül için reklamın sonuna kadar izlenmesi gerekir","Watch the whole ad to get the reward"),!0)}else this.busy=!0,t=await zM(),this.busy=!1;return t&&ze.adUse(i),t}};function zM(){return new Promise(i=>{const t=document.createElement("div");t.className="adov",t.innerHTML=`<div class="adbox" role="dialog"><div class="adtop"><span>${L("Ödüllü reklam · test","Rewarded ad · test")}</span><b id="adCnt">4</b></div>
      <div class="adbar"><i></i></div><div class="adart">RIFTLORDS</div>
      <p>${L("Uygulamada burada kısa bir ödüllü reklam oynatılır. Web sürümünde ödül doğrudan verilir.","In the app a short rewarded ad plays here. On the web the reward is granted directly.")}</p>
      <button class="btn gold" id="adGo" disabled>${L("Ödülü al","Claim reward")}</button><button class="lnk" id="adNo">${L("Vazgeç","Cancel")}</button></div>`,document.body.appendChild(t);const n=t.querySelector(".adbar i");requestAnimationFrame(()=>{n.style.transition="width 4s linear",n.style.width="100%"});let s=4;const r=setInterval(()=>{s--,t.querySelector("#adCnt").textContent=Math.max(0,s),s<=0&&(clearInterval(r),t.querySelector("#adGo").disabled=!1)},1e3),a=o=>{clearInterval(r),t.remove(),i(o)};t.querySelector("#adGo").onclick=()=>a(!0),t.querySelector("#adNo").onclick=()=>a(!1)})}let HM=0;const vn=()=>"g"+ ++HM,Ht=(i,e="0 0 32 32")=>`<svg class="ico" viewBox="${e}" aria-hidden="true">${i}</svg>`,Rn={coin(){const i=vn(),e=vn();return Ht(`<defs><radialGradient id="${i}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff6c2"/><stop offset=".35" stop-color="#ffd34d"/><stop offset="1" stop-color="#c47a00"/></radialGradient><linearGradient id="${e}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe58a"/><stop offset="1" stop-color="#a35f00"/></linearGradient></defs>
    <circle cx="16" cy="16" r="13" fill="url(#${e})"/><circle cx="16" cy="16" r="10.5" fill="url(#${i})"/><path d="M16 9.5l1.9 4 4.3.5-3.2 2.9.9 4.3-3.9-2.2-3.9 2.2.9-4.3-3.2-2.9 4.3-.5z" fill="#b86e00" opacity=".75"/><ellipse cx="12" cy="10.5" rx="3.5" ry="1.6" fill="#fff" opacity=".55" transform="rotate(-30 12 10.5)"/>`)},pop(){const i=vn();return Ht(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7ff"/><stop offset=".5" stop-color="#9fb0d6"/><stop offset="1" stop-color="#55648a"/></linearGradient></defs>
    <path d="M6 18c0-6.6 4.5-11 10-11s10 4.4 10 11v3H6z" fill="url(#${i})" stroke="#2c3550" stroke-width="1.2"/><path d="M15 7h2v14h-2z" fill="#e8434b"/><path d="M4 20h24l-2 4H6z" fill="#6b7aa3" stroke="#2c3550" stroke-width="1.2"/><path d="M11 21h10v3H11z" fill="#1d2338"/>`)},caravan(){const i=vn(),e=vn();return Ht(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3d9"/><stop offset="1" stop-color="#d8b98a"/></linearGradient><linearGradient id="${e}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b37a45"/><stop offset="1" stop-color="#6b4422"/></linearGradient></defs>
    <path d="M5 17c0-6 4.5-9.5 11-9.5S27 11 27 17z" fill="url(#${i})" stroke="#7a5a33" stroke-width="1.2"/><path d="M10 9v8M16 7.5V17M22 9v8" stroke="#c9a46e" stroke-width="1"/><rect x="4" y="16.5" width="24" height="5" rx="1.5" fill="url(#${e})"/>
    <circle cx="10" cy="23.5" r="3.6" fill="#3d2a17" stroke="#d9b27a" stroke-width="1.4"/><circle cx="22" cy="23.5" r="3.6" fill="#3d2a17" stroke="#d9b27a" stroke-width="1.4"/><circle cx="10" cy="23.5" r="1" fill="#d9b27a"/><circle cx="22" cy="23.5" r="1" fill="#d9b27a"/>`)},rift(){const i=vn();return Ht(`<defs><radialGradient id="${i}"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#7ef0ff"/><stop offset=".6" stop-color="#8a5cff"/><stop offset="1" stop-color="#3a1a8a" stop-opacity="0"/></radialGradient></defs>
    <circle cx="16" cy="16" r="14" fill="url(#${i})"/><path d="M16 6c6 0 9 4 9 8.5S21 22 16.5 22 10 19 10 15.5 13 10 16 10s4.5 2 4.5 4.5S18.5 18 16.5 18" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`)},sun(){const i=vn();return Ht(`<defs><radialGradient id="${i}"><stop offset="0" stop-color="#fff7c0"/><stop offset=".6" stop-color="#ffc83a"/><stop offset="1" stop-color="#ff8a00"/></radialGradient></defs>
    <g stroke="#ffb020" stroke-width="2.4" stroke-linecap="round"><path d="M16 2.5v4M16 25.5v4M2.5 16h4M25.5 16h4M6.5 6.5l2.8 2.8M22.7 22.7l2.8 2.8M6.5 25.5l2.8-2.8M22.7 9.3l2.8-2.8"/></g><circle cx="16" cy="16" r="7.5" fill="url(#${i})"/>`)},moon(){const i=vn();return Ht(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff8d6"/><stop offset="1" stop-color="#c9b77a"/></linearGradient></defs>
    <path d="M20 4a12 12 0 1 0 8 19A10 10 0 0 1 20 4z" fill="url(#${i})"/><circle cx="14" cy="18" r="1.6" fill="#b5a265"/><circle cx="18" cy="24" r="1" fill="#b5a265"/><path d="M26 6l.8 1.8 1.8.8-1.8.8L26 11.2l-.8-1.8-1.8-.8 1.8-.8z" fill="#fff"/>`)},cloud(i=""){const e=vn();return Ht(`<defs><linearGradient id="${e}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#b9c7dd"/></linearGradient></defs>
    ${i}<path d="M9 22a6 6 0 0 1 .6-12A8 8 0 0 1 25 12.5 5 5 0 0 1 24 22z" fill="url(#${e})" stroke="#8b9bb6" stroke-width="1"/>`)},partly(){return this.cloud('<circle cx="22" cy="10" r="6" fill="#ffc83a"/>')},rain(){return this.cloud("").replace("</svg>",'<g stroke="#5fb4ff" stroke-width="2" stroke-linecap="round"><path d="M11 25l-1.5 4M17 25l-1.5 4M23 25l-1.5 4"/></g></svg>')},storm(){return this.cloud("").replace("</svg>",'<path d="M17 20l-4 6h3.5l-2 5 6-7.5h-3.6l2.3-3.5z" fill="#ffd400" stroke="#b37f00" stroke-width=".8"/></svg>')},sword(){const i=vn();return Ht(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#8fa3c2"/></linearGradient></defs>
    <path d="M25 3l4 0 0 4-13 13-4-4z" fill="url(#${i})" stroke="#40506e" stroke-width="1"/><path d="M8 17l7 7-2 2-2-1.5-4 4-2.5-2.5 4-4L7 19z" fill="#a8742f" stroke="#5a3c14" stroke-width="1"/>`)},shield(){const i=vn();return Ht(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7b6b"/><stop offset="1" stop-color="#a3201a"/></linearGradient></defs>
    <path d="M16 3l11 4v8c0 7-5 12-11 14C10 27 5 22 5 15V7z" fill="url(#${i})" stroke="#ffd27a" stroke-width="1.6"/><path d="M16 8v16M9 14h14" stroke="#ffd27a" stroke-width="2"/>`)},bow(){return Ht('<path d="M9 3c10 4 14 12 10 26" fill="none" stroke="#a8742f" stroke-width="2.6" stroke-linecap="round"/><path d="M9 3l10 26" stroke="#e8e0cc" stroke-width="1"/><path d="M4 16h22" stroke="#d9d4c7" stroke-width="1.6"/><path d="M26 16l-4-2.5v5z" fill="#c9d3e6"/><path d="M4 16l2.5-2M4 16l2.5 2" stroke="#e8434b" stroke-width="1.6"/>')},bolt(){const i=vn();return Ht(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6a8"/><stop offset="1" stop-color="#ff9d00"/></linearGradient></defs><path d="M18 2L6 18h8l-3 12 15-18h-8.5z" fill="url(#${i})" stroke="#9a5b00" stroke-width="1.2" stroke-linejoin="round"/>`)},merc(){const i=vn();return Ht(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ef0ff"/><stop offset="1" stop-color="#a05bff"/></linearGradient></defs><path d="M16 2l3.5 9.5L29 13l-7.5 6.5L24 29l-8-5-8 5 2.5-9.5L3 13l9.5-1.5z" fill="url(#${i})" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/>`)},army(){return Ht('<g fill="#e7ecff" stroke="#2c3550" stroke-width="1"><circle cx="9" cy="10" r="4"/><circle cx="23" cy="10" r="4"/><circle cx="16" cy="8" r="4.5"/><path d="M2 26c0-5 3-8 7-8s5 2 5 2l-2 6zM30 26c0-5-3-8-7-8s-5 2-5 2l2 6zM8 28c0-6 3.5-10 8-10s8 4 8 10z"/></g>')},help(){return Ht('<circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 12.5a4 4 0 1 1 5.5 3.7c-1 .5-1.5 1.2-1.5 2.3v1" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="16" cy="23.5" r="1.6" fill="currentColor"/>')},menu(){return Ht('<g stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 9h20M6 16h20M6 23h20"/></g>')},target(){return Ht('<g fill="none" stroke="#ff6a5a" stroke-width="2.2"><circle cx="16" cy="16" r="11"/><circle cx="16" cy="16" r="5"/></g><circle cx="16" cy="16" r="1.8" fill="#ff6a5a"/>')},crown(){const i=vn();return Ht(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1a0"/><stop offset="1" stop-color="#e09a00"/></linearGradient></defs><path d="M4 24l-1-14 7 6 6-10 6 10 7-6-1 14z" fill="url(#${i})" stroke="#8a5a00" stroke-width="1.2" stroke-linejoin="round"/><rect x="4" y="24" width="24" height="3.5" rx="1" fill="#c98500"/>`)},castle(){const i=vn();return Ht(`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9edf5"/><stop offset="1" stop-color="#8c95a8"/></linearGradient></defs><path d="M4 28V12h4v3h3v-3h4v3h2v-3h4v3h3v-3h4v16z" fill="url(#${i})" stroke="#39425a" stroke-width="1.2"/><path d="M13 28v-6a3 3 0 0 1 6 0v6z" fill="#39425a"/><path d="M16 3v7M16 3l6 2-6 2" stroke="#e8434b" stroke-width="1.6" fill="#e8434b"/>`)},tap(){return Ht('<circle cx="13" cy="9" r="5" fill="none" stroke="#9fe6ff" stroke-width="1.6" opacity=".7"/><path d="M13 9v12l-3-2.5c-1-.8-2.5 0-2 1.3L11 27h11l2-8c.3-1.2-.5-2.3-1.7-2.3H17V9a2 2 0 0 0-4 0z" fill="#ffe3c8" stroke="#7a5a42" stroke-width="1.2"/>')},drag(){return Ht('<path d="M4 16h24M4 16l4-4M4 16l4 4M28 16l-4-4M28 16l-4 4M16 4v24M16 4l-4 4M16 4l4 4M16 28l-4-4M16 28l4-4" fill="none" stroke="#9fe6ff" stroke-width="2" stroke-linecap="round"/>')},pinch(){return Ht('<path d="M6 6l7 7M26 26l-7-7M6 6v5M6 6h5M26 26v-5M26 26h-5" fill="none" stroke="#9fe6ff" stroke-width="2.2" stroke-linecap="round"/><circle cx="16" cy="16" r="3" fill="#ffe3c8"/>')}},GM={piyade:"shield",nisanci:"bow",sok:"bolt",parali:"merc",caravan:"caravan"},Ih={};function VM(i=192){const e=new kd({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setPixelRatio(1),e.setSize(i,i),e.outputColorSpace=Vt,e.toneMapping=Ho,e.toneMappingExposure=1.05;const t=new mh,n=new fn(26,1,.1,50);t.add(new Qd(14674175,3812386,1.4));const s=new Do(16773597,2.6);s.position.set(2,3,3),t.add(s);const r=new Do(16777215,2.2);r.position.set(-2.5,2,-2.5),t.add(r);const a=document.createElement("canvas");a.width=a.height=i;const o=a.getContext("2d"),l=[];for(const[c,h]of Object.entries(dt))for(const[u,f]of Object.entries(h.units))l.push([c,u,f,h]);for(const[c,h]of Object.entries(nn))l.push(["merc",c,h,h]);for(const[c,h,u,f]of l){const{root:d,mixer:g}=Ah(u.model,u);g.clipAction(Sa(u.idle||"Idle_A")).play(),g.update(.6),d.rotation.y=.5,t.add(d),d.updateMatrixWorld(!0);const m=2.2*(cp[u.model]||1);let p=null;d.traverse(R=>{!p&&R.isBone&&/^head/i.test(R.name)&&(p=R)});const _=new T(0,m*.72,0);p&&p.getWorldPosition(_);const y=_.y+m*.1,x=m*1.45;n.position.set(_.x+Math.sin(.15)*x,y+m*.06,_.z+x),n.lookAt(_.x,y-m*.02,_.z),r.color.set(f.color),e.render(t,n);const P=o.createRadialGradient(i*.5,i*.38,i*.05,i*.5,i*.5,i*.75);P.addColorStop(0,f.css),P.addColorStop(.55,WM(f.css,.35)),P.addColorStop(1,"#0c0818"),o.globalCompositeOperation="source-over",o.fillStyle=P,o.fillRect(0,0,i,i),o.globalAlpha=.18,o.fillStyle="#fff";for(let R=0;R<14;R++)o.beginPath(),o.arc(R*53%i,R*97%i,1+R%3,0,7),o.fill();o.globalAlpha=1,o.drawImage(e.domElement,0,0);const A=o.createLinearGradient(0,i*.65,0,i);A.addColorStop(0,"rgba(0,0,0,0)"),A.addColorStop(1,"rgba(0,0,0,.45)"),o.fillStyle=A,o.fillRect(0,0,i,i),Ih[`${c}:${h}`]=a.toDataURL("image/webp",.86),t.remove(d),g.stopAllAction()}e.dispose(),e.forceContextLoss()}function WM(i,e){const t=parseInt(i.slice(1),16),n=t>>16&255,s=t>>8&255,r=t&255;return`rgb(${Math.round(n*e)},${Math.round(s*e)},${Math.round(r*e)})`}const mp=(i,e)=>Ih[`${i}:${e}`]||"",Fo=i=>Ih[`merc:${i}`]||"";{const i=document.getElementById("splash");if(i){const e=()=>{i.classList.add("out"),setTimeout(()=>i.remove(),400)};i.addEventListener("animationend",t=>{t.target===i&&t.animationName==="spOut"&&i.remove()}),i.addEventListener("pointerdown",e,{once:!0})}}const X=i=>document.getElementById(i),ws=i=>{var e,t,n,s,r;try{const a=(t=(e=window.Capacitor)==null?void 0:e.Plugins)==null?void 0:t.Haptics;a&&((s=(n=window.Capacitor).isNativePlatform)!=null&&s.call(n))?a.impact({style:(Array.isArray(i)?Math.max(...i):i)>=40?"HEAVY":"LIGHT"}):(r=navigator.vibrate)==null||r.call(navigator,i)}catch{}},Ao=new URLSearchParams(location.search),Yc=matchMedia("(pointer:coarse)").matches,gi=(()=>{try{return Ao.get("q")==="low"?"low":Ao.get("q")==="high"?"high":Ao.get("q")==="med"?"med":localStorage.getItem("rl_gfx")||(Yc?"med":(navigator.hardwareConcurrency||4)>=4?"high":"med")}catch{return"med"}})(),gp={high:gi==="high",gfx:gi};document.documentElement.lang=Pt;for(const i of document.querySelectorAll("[data-tr]"))i.textContent=Pt==="tr"?i.dataset.tr:i.dataset.en;const an=new kd({antialias:gi==="low",powerPreference:"high-performance"});an.setPixelRatio(Math.min(devicePixelRatio,gi==="high"?2:gi==="med"?1.7:1.4));an.setSize(innerWidth,innerHeight);an.shadowMap.enabled=!0;an.shadowMap.type=ed;an.toneMapping=Ho;an.outputColorSpace=Vt;X("app").appendChild(an.domElement);const Nt=new mh,Ft=new fn(38,innerWidth/innerHeight,.5,4e3),XM={uniforms:{tDiffuse:{value:null},uVig:{value:.32},uSat:{value:1.12},uCon:{value:1.06},uWarm:{value:.02}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uVig, uSat, uCon, uWarm; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 col = c.rgb;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722)); col = mix(vec3(l), col, uSat);
      col = (col - 0.5) * uCon + 0.5; col.r += uWarm; col.b -= uWarm * 0.6;
      vec2 d = vUv - 0.5; col *= 1.0 - uVig * smoothstep(0.25, 0.85, dot(d, d) * 2.2);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), c.a); }`},$M={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb;
      if (any(isnan(x)) || any(isinf(x))) x = vec3(0.0);
      gl_FragColor = vec4(clamp(x, 0.0, 24.0), 1.0); }`};let dn=null,As=null,as=null;if(gi!=="low"){const i=new Zn(innerWidth,innerHeight,{type:mi,samples:gi==="high"?4:2});dn=new Yy(an,i),dn.addPass(new Ky(Nt,Ft)),dn.addPass(new Gc($M));const e=gi==="high"?1:.5;dn.addPass(as=new Tr(new ie(innerWidth*e,innerHeight*e),.42,.55,.88)),dn.addPass(new Jy),dn.addPass(As=new Gc(XM))}dn&&document.documentElement.classList.add("post");const qM=Ao.get("sky")||["day","golden","day","dusk"][Math.floor(Math.random()*4)],Wf=J1(Nt,an,gp,qM,3843839,16730698),qt=new pM(Nt,gp);qt.setScale(an,Ft);let Cn="loading",Se=null,Lh=null,En=null,ta=0,jt=0,Ts=[];const xs=new T,aa=new T(0,0,2.2),it=()=>ze.p;function vp(){if(Ft.aspect=innerWidth/innerHeight,Ft.updateProjectionMatrix(),Cn==="battle"){const i=X("hbot").getBoundingClientRect(),e=X("htop").getBoundingClientRect(),t=1-2*(i.top-4)/innerHeight,n=1-2*(e.bottom+2)/innerHeight,s=aM(Ft,innerWidth>innerHeight*1.25?.86:.8,1,t,Math.min(.96,n-.03));document.documentElement.style.setProperty("--hb",Math.round(innerHeight-i.top)+"px"),xs.copy(Ft.position),aa.copy(s.target),Nt.fog.near=s.dist*1.2,Nt.fog.far=s.dist*3.2}}addEventListener("resize",()=>{an.setSize(innerWidth,innerHeight),dn==null||dn.setSize(innerWidth,innerHeight),vp(),qt.setScale(an,Ft)});const Dt=i=>Math.round(i).toLocaleString(Pt==="tr"?"tr-TR":"en-US"),oa=i=>(i=Math.max(0,Math.ceil(i)),Math.floor(i/60)+":"+String(i%60).padStart(2,"0")),We=i=>Pt==="tr"?i[0]:i[1],Hi=()=>ze.mercOf(),Ls=()=>ze.spellOf(),Kc=i=>We(i==="spell"?On[Ls()].name:i==="parali"?nn[Hi()].name:dt[it().fid].units[i].name),os='<svg class="ico" viewBox="0 0 32 32"><defs><linearGradient id="trg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".5" stop-color="#ffc62e"/><stop offset="1" stop-color="#b86e00"/></linearGradient></defs><path d="M9 4h14v7a7 7 0 0 1-14 0z" fill="url(#trg)" stroke="#7a4a00" stroke-width="1.1"/><path d="M9 6H4c0 5 2 7 5.5 7.5M23 6h5c0 5-2 7-5.5 7.5" fill="none" stroke="#e0a020" stroke-width="2"/><path d="M14 18h4v4h-4z" fill="#c98500"/><path d="M10 22h12l1 5H9z" fill="url(#trg)" stroke="#7a4a00" stroke-width="1.1"/><path d="M13 7l1.5 3 3-.4" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7"/></svg>',Cr=(i,e=!1)=>`<svg class="chest" viewBox="0 0 64 56"><defs><linearGradient id="ch${i.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${i}"/><stop offset="1" stop-color="#3a2614"/></linearGradient></defs>
  <rect x="6" y="24" width="52" height="28" rx="4" fill="url(#ch${i.slice(1)})" stroke="#24160a" stroke-width="2"/>
  <path d="M6 ${e?14:24}c0-${e?4:12} 10-18 26-18s26 6 26 18z" fill="${i}" stroke="#24160a" stroke-width="2" ${e?'transform="rotate(-18 6 24)"':""}/>
  <rect x="4" y="22" width="56" height="6" rx="2" fill="#5a3a1c" stroke="#24160a" stroke-width="1.5"/><rect x="27" y="26" width="10" height="12" rx="2" fill="#ffd35a" stroke="#7a4a00" stroke-width="1.5"/>
  <path d="M14 30v18M50 30v18" stroke="#24160a" stroke-width="2" opacity=".5"/>${e?'<circle cx="32" cy="18" r="10" fill="#fff6c0" opacity=".7"/>':""}</svg>`,_p={boulder:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#3a2414"/><path d="M14 40l6-16 14-6 14 8 4 14-12 10H24z" fill="#9a8a78" stroke="#2a1a10" stroke-width="2"/><path d="M24 30l8 6 8-8M32 36v10" stroke="#5a4a3a" stroke-width="2" fill="none"/><path d="M40 10l6 10M48 14l4 6M20 8l4 8" stroke="#ff9a40" stroke-width="3" stroke-linecap="round"/></svg>',arrows:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#3a1414"/><g stroke="#ffd27a" stroke-width="3" stroke-linecap="round"><path d="M18 8l8 40M32 6v42M46 8l-8 40"/></g><g fill="#e8e0cc"><path d="M26 48l-4-6h7zM32 50l-4-7h8zM38 48l-3-6h7z"/></g></svg>',laser:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0a1a30"/><rect x="27" y="0" width="10" height="46" fill="#9fe8ff" opacity=".9"/><rect x="30" y="0" width="4" height="46" fill="#fff"/><ellipse cx="32" cy="48" rx="20" ry="7" fill="#6fd0ff" opacity=".6"/><ellipse cx="32" cy="48" rx="10" ry="4" fill="#fff"/></svg>',freeze:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0e2a44"/><g stroke="#dff6ff" stroke-width="3.2" stroke-linecap="round"><path d="M32 10v44M13 21l38 22M13 43l38-22"/></g><g stroke="#9fe0ff" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M26 13l6 6 6-6M26 51l6-6 6 6M12 29l8-2-2-8M52 35l-8 2 2 8M12 35l8 2-2 8M52 29l-8-2 2-8"/></g><circle cx="32" cy="32" r="5" fill="#fff"/></svg>',heal:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0e3424"/><path d="M32 52c-12-8-20-16-20-25a10 10 0 0 1 20-3 10 10 0 0 1 20 3c0 9-8 17-20 25z" fill="#5ae08a" stroke="#e8fff0" stroke-width="2.4"/><path d="M32 24v16M24 32h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/><g fill="#c8ffd8"><circle cx="14" cy="14" r="2"/><circle cx="50" cy="12" r="2.5"/><circle cx="54" cy="44" r="1.8"/></g></svg>',chain:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#1e1640"/><path d="M36 6L18 34h12l-6 24 22-32H34z" fill="#e8e0ff" stroke="#8a6cff" stroke-width="2" stroke-linejoin="round"/><path d="M48 40l6 4-4 2 4 6M10 18l6 3-3 3 5 4" stroke="#b8a8ff" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',acid:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#14260a"/><path d="M22 14c6 8 8 13 8 17a8 8 0 0 1-16 0c0-4 2-9 8-17zM42 20c5 7 7 11 7 14a7 7 0 0 1-14 0c0-3 2-7 7-14z" fill="#9dff5a" stroke="#3a6a10" stroke-width="2"/><ellipse cx="32" cy="50" rx="18" ry="5" fill="#7adf3a" opacity=".55"/></svg>'};function mn(i,e){const t=document.createElement("div");t.className="toast"+(e?" bad":""),t.textContent=i,X("toasts").appendChild(t),setTimeout(()=>t.classList.add("out"),2300),setTimeout(()=>t.remove(),2800)}const la=new T;function Pr(i,e=0){return la.set(i.x,(i.y||0)+e,i.z).project(Ft),[(la.x*.5+.5)*innerWidth,(-la.y*.5+.5)*innerHeight,la.z<1]}let ql=0;function ii(i,e,t="",n=2.2){if(ql>18)return;const[s,r,a]=Pr(i,n);if(!a)return;const o=document.createElement("div");o.className="fl "+t,o.textContent=e,o.style.left=s+"px",o.style.top=r+"px",X("floats").appendChild(o),ql++,setTimeout(()=>{o.remove(),ql--},1100)}function Rs(i,e="",t=""){const n=X("banner");n.className="",n.offsetWidth,n.className="show "+e,n.innerHTML=`<b>${i}</b>${t?`<small>${t}</small>`:""}`}function Je(i,e=!0){X(i).classList.toggle("off",!e)}async function YM(){ze.load();const i=X("loadBar");let e=0,t=0;const n=()=>i.style.width=Math.round((e*.7+t*.3)*100)+"%",s=ve.build(r=>{t=r,n()});await W1(r=>{e=r,n()}),VM(160),await Promise.race([s,new Promise(r=>setTimeout(r,9e3))]),X("loading").classList.add("fade"),setTimeout(()=>X("loading").remove(),600),Mp(),setTimeout(rb,1400)}addEventListener("pointerdown",()=>{ve.unlock()},{capture:!0});X("stage").addEventListener("pointerdown",i=>{Cn==="home"&&eb(i.clientX,i.clientY)});let ai=[];const xp=[{role:"sok",x:-1.9,z:5.2},{role:"piyade",x:-.66,z:7.2},{role:"nisanci",x:.7,z:7.25},{role:"parali",x:2,z:5.1}],KM=(()=>{const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new qo(i)})(),Zi=(()=>{const i=new pn,e=new Wt({color:9274488,roughness:.85,metalness:.05}),t=new Wt({color:2236962,emissive:16777215,emissiveIntensity:1.6,roughness:.4}),n=new Ot({map:KM,color:16777215,transparent:!0,opacity:.32,depthWrite:!1,blending:Fn,fog:!1}),s=xp.map(()=>{const o=new pn,l=new Pe(new ut(.95,1.05,.22,40),e);l.position.y=.11,l.receiveShadow=!0,l.castShadow=!0;const c=new Pe(new ut(.86,.95,.08,40),e);c.position.y=.26,c.receiveShadow=!0;const h=new Pe(new Ss(.97,.035,8,64).rotateX(Math.PI/2),t);h.position.y=.2;const u=new Pe(new zn(3.4,3.4).rotateX(-Math.PI/2),n);return u.position.y=.31,u.renderOrder=2,o.add(l,c,h,u),i.add(o),o}),r=new ep(16773596,0,40,.62,.7,1.2);r.position.set(1.5,11,16),r.target.position.set(0,1,6.2),i.add(r,r.target);const a=new tp(16777215,0,14,1.6);return a.position.set(0,3.2,3.2),i.add(a),Nt.add(i),{grp:i,peds:s,spot:r,rim:a,rimM:t,glowM:n,on(o){i.visible=o,r.intensity=o?34:0,a.intensity=o?9:0}}})();Zi.on(!1);function jM(i){const e=i.atk||"";return e.startsWith("Ranged_Bow")?["Ranged_Bow_Draw",e]:e.startsWith("Ranged_Magic")?["Ranged_Magic_Spellcasting",e,"Ranged_Magic_Raise"]:e.startsWith("Ranged_2H")?["Ranged_2H_Reload",e,"Ranged_2H_Shooting"]:e==="Throw"?[e,"Use_Item"]:e.startsWith("Melee_Dualwield")?[e,"Melee_Dualwield_Attack_Stab","Melee_Dualwield_Attack_Chop"]:e.startsWith("Melee_2H")?[e,"Melee_2H_Attack_Spin","Melee_2H_Attack_Stab"]:e.startsWith("Melee_Unarmed")?[e,"Melee_Unarmed_Attack_Kick","Hit_A"]:[e,"Melee_1H_Attack_Slice_Horizontal","Melee_Block_Attack","Melee_1H_Attack_Jump_Chop"]}function Dh(){for(const n of ai)Nt.remove(n.root);if(ai=[],Cn!=="home"){Zi.on(!1);return}const i=it().fid,e=dt[i],t=innerWidth>innerHeight*1.1?1.5:1;Zi.on(!0),Zi.rimM.emissive.set(e.color),Zi.glowM.color.set(e.color),Zi.rim.color.set(e.color),xp.forEach((n,s)=>{const r=n.role,a=r==="parali"?nn[Hi()]:e.units[r],{root:o,mixer:l,mats:c}=Ah(a.model,a),h=r==="parali"||r==="sok",u=n.x*t,f=n.z;Zi.peds[s].position.set(u,0,f),Zi.peds[s].scale.setScalar(h?1.12:.92),To(c,e.color,.16),o.scale.multiplyScalar(1.22),o.position.set(u,.3,f),o.rotation.y=-u*.11;const d=l.clipAction(Sa(a.idle||"Idle_A"));d.play(),d.time=Math.random()*2;const g={root:o,mixer:l,role:r,i:s,U:a,idle:d,ry:-u*.11,ph:Math.random()*6,cur:null,t:1.6+s*.35+Math.random()*2,moves:jM(a),mv:0,fxAt:-1,x:u,z:f,big:h,F:e};o.visible=!1,setTimeout(()=>{ai.includes(g)&&(o.visible=!0,Oo(g,"Spawn_Ground",.05),Cp(u,f,e.color,h?1:.85,4.5),qt.dust(new T(u,.3,f),10,.9,2.4),qt.ring(new T(u,.32,f),e.color,1.6,.45))},120+s*140),Nt.add(o),ai.push(g)})}function Oo(i,e,t=.2){const n=ZM(e);if(!n)return;i.cur&&i.cur.fadeOut(t);const s=i.mixer.clipAction(n);s.reset(),s.setLoop(lh),s.clampWhenFinished=!0,s.setEffectiveWeight(1),s.fadeIn(t),s.play(),i.idle.fadeOut(t),i.cur=s,i.end=n.duration-.25,i.ct=0,i.fxAt=/Attack|Shoot|Release|Throw|Spellcasting|Kick|Punch|Spin/.test(e)?n.duration*(/Spellcasting/.test(e)?.3:.42):-1,i.fxDone=!1,i.name=e}const ZM=i=>{const e=Sa(i);return e&&e.name===i?e:null};function JM(i){const e=new T(i.x-Math.sin(i.root.rotation.y)*-.7,i.big?1.7:1.35,i.z+Math.cos(i.root.rotation.y)*.7),t=i.F.color;/Magic/.test(i.name)?(qt.magic(e,t,18,2.2,.35),qt.flash(e,t,1.4,.15)):/Shoot|Release/.test(i.name)?(qt.flash(e,16773312,1.2,.07),qt.sparks(e,16769184,8,4,1.5,.12)):/Throw|Use_Item/.test(i.name)?qt.sparks(e,16765562,6,3,2):(qt.sparks(e,16773312,10,4.5,2.5),qt.flash(e,t,1,.08),/Spin|Jump/.test(i.name)&&qt.ring(new T(i.x,.33,i.z),t,1.8,.4))}let Xf=9;function QM(i){ai.length&&(Xf-=i)<=0&&(Xf=11+Math.random()*5,ai.forEach((e,t)=>{e.root.visible&&!e.cur&&setTimeout(()=>{ai.includes(e)&&!e.cur&&(Oo(e,e.moves[0]),e.t=3+Math.random()*2,qt.ring(new T(e.x,.33,e.z),e.F.color,1.5,.5))},t*110)}));for(const e of ai)if(e.mixer.update(i),!!e.root.visible){if(e.ph+=i,e.root.rotation.y=e.ry+Math.sin(e.ph*.45)*.22,e.cur){e.ct+=i,e.fxAt>=0&&!e.fxDone&&e.ct>=e.fxAt&&(e.fxDone=!0,JM(e)),e.ct>=e.end&&(e.cur.fadeOut(.35),e.idle.reset().fadeIn(.35).play(),e.cur=null);continue}e.t-=i,e.t<=0&&(e.t=2.2+Math.random()*2.6,Oo(e,Math.random()<.18?"Idle_B":e.moves[e.mv++%e.moves.length]))}}function eb(i,e){let t=null,n=1e9;for(const s of ai){const[r,a]=Pr(s.root.position,s.big?1.6:1.3),o=Math.hypot(r-i,a-e);o<n&&(n=o,t=s)}!t||n>innerWidth*.22||(Oo(t,t.moves[t.mv++%t.moves.length],.12),t.t=4+Math.random()*3,ii(t.root.position,We(t.U.name),"merc",t.big?3.4:2.9),ve.play("card"))}function yp(){for(const e of Ts)Nt.remove(e.group);Ts=[],Dh();const i=rs[(rs.indexOf(it().fid)+2)%4];Ts.push(up(i,dt[i].color,-21,-1));for(const e of Ts)Nt.add(e.group)}function Mp(){Cn="home",ve.music("menu"),Je("hud",!1),Je("res",!1),Je("pause",!1),Je("vs",!1),Je("home"),yp(),Bn()}function Bn(){var a;const i=it(),e=ze.league(),t=ls[e],n=ls[e+1];X("pName").textContent=i.name,X("pTro").innerHTML=os+`<b>${Dt(i.trophies)}</b>`,X("pGold").innerHTML=Rn.coin()+`<b>${Dt(i.gold)}</b>`;const s=n?(i.trophies-t.min)/(n.min-t.min):1;X("lgCard").innerHTML=`<div class="lgb" style="--c:${t.c}">${os}<div><small>${L("LİG","LEAGUE")}</small><b>${Pt==="tr"?t.tr:t.en}</b></div></div>
    <div class="lgp"><div class="pb"><i style="width:${Math.round(s*100)}%;background:${t.c}"></i></div><span>${n?`${Dt(i.trophies)} / ${Dt(n.min)} → ${Pt==="tr"?n.tr:n.en}`:L("En üst lig!","Top league!")}</span></div>
    <div class="lgs"><span>${L("Seri","Streak")} <b>${i.streak>0?"🔥"+i.streak:i.streak<0?i.streak:"–"}</b></span><span>${L("Rekor","Best")} <b>${Dt(i.best)}</b></span><span>${L("G/M","W/L")} <b>${i.wins}/${i.losses}</b></span></div>
    ${(()=>{const o=ze.roadNext(),l=Math.max(0,Math.min(1,(i.best-(o.at-100))/100));return`<div class="road"><span>${L("Kupa yolu","Trophy road")}</span><div class="pb"><i style="width:${Math.round(l*100)}%"></i></div><b>${os}${Dt(o.at)}</b><em>${sb(o.R)}</em></div>`})()}`,X("facs").innerHTML=rs.map(o=>{const l=dt[o];return`<button class="fc${o===i.fid?" on":""}" data-f="${o}" style="--c:${l.css}"><img src="${mp(o,"piyade")}" alt=""><span><i>${We(l.era)}</i><b>${We(l.name)}</b><em>${We(l.trait)}</em></span>${o===i.fid?"<s>✓</s>":""}</button>`}).join(""),X("facHint").textContent=L(`Savaşa ${We(dt[i.fid].name)} ile girersin · ${We(dt[i.fid].trait)}`,`You fight as ${We(dt[i.fid].name)} · ${We(dt[i.fid].trait)}`);for(const o of X("facs").children)o.onclick=()=>{ve.play("click"),i.fid!==o.dataset.f&&(i.fid=o.dataset.f,ze.save(),yp(),Bn(),ve.play("card"))};const r=i.levels[i.fid];X("deck").innerHTML=ss.map(o=>{o==="spell"||Qe[o].cost;const l=r[o],c=ze.canUp(o),h=l>=Uo,u=o==="spell"?null:Er(i.fid,o,l,o==="parali"?Hi():null),f=On[Ls()],d=o==="spell"?f.kind==="heal"?`${L("İyileştirme","Healing")} · ${f.heal*f.hits}`:f.kind==="freeze"?`${L("Dondurur","Freezes")} · ${f.freeze} sn`:`${L("Alan büyüsü","Area spell")} · ${Math.round(f.dmg*f.hits)} ${L("hasar","dmg")}`:`${u.count}× · ${Dt(u.hp)} ${L("can","HP")} · ${Math.round(u.dmg)} ${L("hasar","dmg")}`;return`<div class="dk">${Ps(o,i.fid,l)}<div class="dki"><small>${o==="spell"?"":Pt==="tr"?Qe[o].tr:Qe[o].en}${o!=="spell"&&Qe[o].beats?` › ${Pt==="tr"?Qe[Qe[o].beats].tr:Qe[Qe[o].beats].en}`:""}</small><span>${d}</span></div>
      <button class="up${c?" ok":""}" data-k="${o}" ${h?"disabled":""}>${h?"MAX":`↑ ${Rn.coin()}${Dt(ko(l))}`}</button></div>`}).join("");for(const o of X("deck").querySelectorAll(".cd"))o.onclick=()=>{ve.play("card"),bp(o.dataset.k)};for(const o of X("deck").querySelectorAll(".up"))o.onclick=()=>{ze.upgrade(o.dataset.k)?(ve.play("upgrade"),mn(L(`${Kc(o.dataset.k)} geliştirildi!`,`${Kc(o.dataset.k)} upgraded!`)),Bn()):(ve.play("error"),mn(L("Yeterli altın yok — sandık aç, görev bitir!","Not enough gold — open chests, finish quests!"),!0))};X("playSub").textContent=`${We(dt[i.fid].name)} · ${Pt==="tr"?t.tr:t.en} · 3 ${L("dakika","min")}`,(a=X("playBtn").querySelector(".fwb"))==null||a.remove(),i.tut&&ze.firstWinReady()&&X("playBtn").insertAdjacentHTML("beforeend",`<em class="fwb">⭐ ${L("Günün ilk zaferi","First win of the day")}: +${60+e*15} ${Rn.coin()} + ${L("sandık","chest")}</em>`),tb(),Nh(),ab(),Tp()}function bp(i){const e=it(),t=e.fid,n=dt[t],s=e.levels[t][i],r=s>=Uo,a=(f,d,g)=>`<div class="ir"><span>${f}</span><b>${d}</b>${g!=null&&!r?`<em>→ ${g}</em>`:""}</div>`;let o="",l=[],c=[];if(i==="spell"){const f=On[Ls()];o=`<p class="idesc">${f.desc?We(f.desc):{boulder:L("Gökten dev bir kaya düşer.","A giant boulder falls from the sky."),arrows:L("Üç dalga ok yağar.","Three volleys of arrows rain down."),laser:L("Yörüngeden tek, çok güçlü bir ışın iner.","A single, devastating beam from orbit."),acid:L("Asit bulutu dört kez yakar ve düşmanı yavaşlatır.","An acid cloud burns four times and slows enemies.")}[f.kind]}</p>`+(f.kind==="heal"?a(L("Toplam iyileştirme","Total healing"),f.heal*f.hits):f.kind==="freeze"?a(L("Donma","Freeze"),f.freeze+" sn")+a(L("Hasar","Damage"),f.dmg):a(L("Toplam hasar","Total damage"),Math.round(f.dmg*f.hits)+(f.jumps?` (${f.jumps} ${L("hedef","targets")})`:"")))+a(L("Alan","Radius"),f.radius+" m")+(f.ally?"":a(L("Kaleye","Vs fort"),"%"+Math.round(Vc*100)))+a(L("Enerji","Energy"),zi),l=[L("Kümelenmiş düşmanlar","Clustered enemies"),L("Nişancı ve piyade grupları","Ranged and infantry groups")],c=[L("Tek başına dev birlikler","Lone giant units")]}else{const f=i==="parali"?Hi():null,d=Er(t,i,s,f),g=r?null:Er(t,i,s+1,f),v=f?nn[f]:n.units[i],m=Qe[i];o=`<p class="idesc">${Pt==="tr"?m.tr:m.en}${v.from?` · ${L("Paralı","Mercenary")}: ${We(v.from)}`:""}${v.ab?`<br><b class="ab">★ ${We(v.ab)}</b>`:""}${i==="sok"?` · ${L("Koşarak gelirse hücum ×1,5","Charges for ×1.5 when running in")}`:""}</p>`+a(L("Asker","Soldiers"),d.count)+a(L("Can","HP"),Dt(d.hp),g&&Dt(g.hp))+a(L("Hasar","Damage"),Math.round(d.dmg),g&&Math.round(g.dmg))+a(L("Saldırı hızı","Attack speed"),d.cd.toFixed(1)+" sn")+a(L("Menzil","Range"),d.range>2?d.range.toFixed(1)+" m":L("Yakın dövüş","Melee"))+a(L("Hız","Speed"),d.speed.toFixed(1))+a(L("Zırh","Armor"),d.armor)+a(L("Enerji","Energy"),d.cost),m.beats&&l.push(`${Pt==="tr"?Qe[m.beats].tr:Qe[m.beats].en} (×1,5)`);const p=Object.keys(Qe).find(_=>Qe[_].beats===i);p&&c.push(Pt==="tr"?Qe[p].tr:Qe[p].en),i==="parali"&&(l.push(L("Kale ve kalabalık saldırı","Forts and big pushes")),c.push(L("Nişancı yağmuru, büyüler","Massed ranged, spells")))}const h=dt[n.beats],u=rs.find(f=>dt[f].beats===t);l.push(`${We(h.name)} (+%25)`),c.push(`${We(dt[u].name)} (+%25)`),X("askBody").innerHTML=`<div class="ci">${Ps(i,t,s,"big")}<div><h2>${Kc(i)}</h2><small style="color:${n.css}">${We(n.name)} · ${We(n.era)}</small></div></div>
    <div class="ist">${o}</div>
    <div class="isw"><div class="good"><b>${L("Güçlü","Strong vs")}</b>${l.map(f=>`<span>✔ ${f}</span>`).join("")}</div><div class="bad"><b>${L("Zayıf","Weak vs")}</b>${c.map(f=>`<span>✖ ${f}</span>`).join("")}</div></div>
    <div class="btns">${i==="parali"||i==="spell"?`<button class="btn" id="ciSwap">⇄ ${L("Değiştir","Swap")}</button>`:""}${r?"":`<button class="btn${ze.canUp(i)?" gold":""}" id="ciUp">↑ ${L("Geliştir","Upgrade")} ${Rn.coin()}${Dt(ko(s))}</button>`}<button class="btn" id="askClose">${L("Kapat","Close")}</button></div>`,Je("ask"),X("askClose").onclick=()=>Je("ask",!1),X("ciSwap")&&(X("ciSwap").onclick=()=>{ve.play("click"),nb(i==="spell"?"spell":"merc")}),X("ciUp")&&(X("ciUp").onclick=()=>{ze.upgrade(i)?(ve.play("upgrade"),Bn(),bp(i)):(ve.play("error"),mn(L("Yeterli altın yok","Not enough gold"),!0))})}function Ps(i,e,t,n="",s=Hi(),r=Ls()){const a=i==="spell"?zi:Qe[i].cost,o=dt[e],l=i==="parali"?nn[s]:null,c=On[r];(l&&l.rar>1||i==="spell"&&c.rar>1)&&(n+=" epic");const h=i==="spell"?`<div class="art sp">${_p[c.kind]}</div>`:`<div class="art" style="background-image:url(${l?Fo(s):mp(e,i)})"></div>`;return`<div class="cd ${n}" data-k="${i}" style="--c:${o.css}">${h}<i class="dim"></i><span class="cost">${a}</span><span class="lv">${L("Sv","Lv")}${t}</span>
    ${i!=="spell"&&Qe[i].beats?`<span class="bt">› ${Pt==="tr"?Qe[Qe[i].beats].tr:Qe[Qe[i].beats].en}</span>`:i==="parali"?`<span class="bt dev">${L("Dev","Giant")}</span>`:`<span class="bt sp">${L("Her yere","Anywhere")}</span>`}
    <span class="ri">${i==="spell"?Rn.bolt():Rn[GM[i]]()}</span><span class="nm">${We(i==="spell"?c.name:l?l.name:o.units[i].name)}</span></div>`}function ca(i){const e=it();return i==="merc"?ir.map(t=>({type:i,id:t,D:nn[t],own:ze.ownsMerc(t),on:Hi()===t,n:e.mercs[t]||0})):Qs.map(t=>({type:i,id:t,D:On[t],own:ze.ownsSpell(t),on:Ls()===t,n:e.spells[t]||0}))}function jc(i){const e=i.type==="merc"?`<i class="ma" style="background-image:url(${Fo(i.id)})"></i>`:`<i class="ma sp">${_p[i.D.kind]}</i>`,t=i.D.home?dt[i.D.home].css:"#f0b23a";return`<button class="mc${i.own?"":" lock"}${i.on?" on":""}${i.D.rar>1?" epic":""}" data-t="${i.type}" data-id="${i.id}" style="--c:${t}">${e}${i.own?"":'<b class="lk">?</b>'}${i.on?`<em>${L("Destede","In deck")}</em>`:""}<span>${We(i.D.name)}</span></button>`}function tb(){const i=[...ca("merc"),...ca("spell")],e=i.filter(n=>n.own).length,t=i.length;X("coll").innerHTML=`<h4>${L("Koleksiyon","Collection")} <small>${e}/${t}</small></h4>
    <p class="cdesc">${L("Sandıklardan yeni paralılar ve büyüler çıkar. Birine dokun, destene koy.","Chests drop new mercenaries and spells. Tap one to put it in your deck.")}</p>
    <div class="crow"><small>${L("Paralılar","Mercenaries")}</small><div class="mcs">${ca("merc").map(jc).join("")}</div></div>
    <div class="crow"><small>${L("Büyüler","Spells")}</small><div class="mcs">${ca("spell").map(jc).join("")}</div></div>`;for(const n of X("coll").querySelectorAll(".mc"))n.onclick=()=>Sp(n.dataset.t,n.dataset.id)}function nb(i){X("askBody").innerHTML=`<h2>${i==="merc"?L("Paralı seç","Pick a mercenary"):L("Büyü seç","Pick a spell")}</h2><div class="mcs big">${ca(i).map(jc).join("")}</div><button class="btn" id="askClose">${L("Kapat","Close")}</button>`,Je("ask"),X("askClose").onclick=()=>Je("ask",!1);for(const e of X("askBody").querySelectorAll(".mc"))e.onclick=()=>Sp(e.dataset.t,e.dataset.id)}function Sp(i,e){const t=i==="merc"?nn[e]:On[e],n=i==="merc"?ze.ownsMerc(e):ze.ownsSpell(e),s=i==="merc"?Hi()===e:Ls()===e,r=t.home?dt[t.home]:null,a=it().fid;let o;if(i==="merc"){const h=Er(a,"parali",it().levels[a].parali,e);o=`<p class="idesc"><b class="ab">★ ${We(t.ab)}</b></p><div class="ist">${[[L("Can","HP"),Dt(h.hp)],[L("Hasar","Damage"),Math.round(h.dmg)],[L("Saldırı hızı","Attack speed"),h.cd.toFixed(1)+" sn"],[L("Menzil","Range"),h.range>2?h.range.toFixed(1)+" m":L("Yakın dövüş","Melee")],[L("Hız","Speed"),h.speed.toFixed(1)]].map(([u,f])=>`<div class="ir"><span>${u}</span><b>${f}</b></div>`).join("")}</div>`}else o=`<p class="idesc">${t.desc?We(t.desc):We(r.name)+" "+L("büyüsü","spell")}</p>`;const l=i==="merc"?Ps("parali",a,it().levels[a].parali,"big",e):Ps("spell",a,it().levels[a].spell,"big",void 0,e),c=r?`${We(r.name)} · ${L("kendi kartı","native card")}`:L("Yalnızca sandıktan","Chest only");X("askBody").innerHTML=`<div class="ci">${l}<div><h2>${We(t.name)}</h2><small style="color:${r?r.css:"#f0b23a"}">${t.rar>1?`<b class="rar">${We(sp[2])}</b> · `:""}${t.from?We(t.from)+" · ":""}${c}</small></div></div>${o}
    <div class="btns">${n?s?`<button class="btn" disabled>✓ ${L("Destende","In your deck")}</button>`:`<button class="btn gold" id="ciUse">${L("Desteme koy","Put in deck")}</button>`:`<p class="muted">🔒 ${L("Henüz sende yok. Sandık açarak bulabilirsin.","Not yours yet. Find it in chests.")}</p>`}<button class="btn" id="askClose">${L("Kapat","Close")}</button></div>`,Je("ask"),X("askClose").onclick=()=>Je("ask",!1),X("ciUse")&&(X("ciUse").onclick=()=>{(i==="merc"?ze.setMerc(e):ze.setSpell(e))&&(ve.play("upgrade"),mn(L(`${We(t.name)} destende!`,`${We(t.name)} is in your deck!`)),Je("ask",!1),i==="merc"&&Dh(),Bn())})}function Nh(){const i=it(),e=Date.now();let t="";for(let s=0;s<4;s++){const r=ze.chestState(s,e);if(!r){t+=`<button class="cs empty"><span>${L("Boş","Empty")}</span></button>`;continue}const a=r.state==="ready"?`<b class="go">${L("AÇ!","OPEN!")}</b>`:r.state==="opening"?`<b>${oa(r.left/1e3)}</b><em>📺 ${L("Hemen aç","Open now")}</em>`:r.state==="locked"?`<b>${oa(r.C.time)}</b>`:`<b>${L("Açmaya başla","Unlock")}</b><em>${oa(r.C.time)}</em>`;t+=`<button class="cs ${r.state}" data-i="${s}" style="--c:${r.C.c}">${Cr(r.C.c,r.state==="ready")}<small>${Pt==="tr"?r.C.tr:r.C.en}</small>${a}</button>`}const n=ze.freeChestReady();t+=`<button class="cs free${n?" ready":""}" id="freeChest">${Cr("#7ad07a",n)}<small>${L("Ücretsiz","Free")}</small><b>${n?L("AL","CLAIM"):oa((4*3600*1e3-(e-i.freeChest))/1e3)}</b></button>`,X("chests").innerHTML=t;for(const s of X("chests").querySelectorAll(".cs[data-i]"))s.onclick=()=>ib(+s.dataset.i);X("freeChest").onclick=()=>{if(!ze.freeChestReady())return mn(L("Ücretsiz sandık birkaç saat içinde yenilenir","The free chest refills every few hours"));wp(L("Ücretsiz sandık","Free chest"),L("Normal al ya da reklam izleyip 2 katını kazan.","Claim it, or watch an ad for double."),"free",()=>{const s=ze.claimFree(2);Bo(s,"#7ad07a")},()=>{const s=ze.claimFree(1);Bo(s,"#7ad07a")})}}function ib(i){const e=ze.chestState(i);if(e){if(e.state==="ready"){Bo(ze.openChest(i),e.C.c);return}if(e.state==="idle"){ze.startChest(i),ve.play("click"),mn(L("Sandık açılıyor…","Unlocking…")),Nh();return}if(e.state==="opening"){wp(Pt==="tr"?e.C.tr:e.C.en,L("Kısa bir reklam izle, sandığı hemen aç.","Watch a short ad to open it now."),"chest",()=>Bo(ze.openChest(i,!0),e.C.c));return}mn(L("Önce açılan sandığın bitmesini bekle","Wait for the current chest to finish"))}}function wp(i,e,t,n,s){const r=sr.left(t);X("askBody").innerHTML=`<h2>${i}</h2><p>${e}</p><div class="btns">${r>0?`<button class="btn gold" id="askAd">📺 ${L("Reklam izle","Watch ad")} <small>${r} ${L("hak","left")}</small></button>`:`<p class="muted">${L("Bugünlük reklam hakkın doldu.","No more ads today.")}</p>`}
    ${s?`<button class="btn" id="askFree">${L("Normal al","Claim")}</button>`:""}<button class="lnk" id="askClose">${L("Kapat","Close")}</button></div>`,Je("ask"),X("askAd")&&(X("askAd").onclick=async()=>{Je("ask",!1),await sr.reward(t,mn)&&n()}),X("askFree")&&(X("askFree").onclick=()=>{Je("ask",!1),s()}),X("askClose").onclick=()=>Je("ask",!1)}function sb(i){return i.card?`🃏 ${L("Kart","Card")}`:i.chest?`${Pt==="tr"?Tn[i.chest].tr:Tn[i.chest].en}`:`+${Dt(i.g)} ${Rn.coin()}`}function rb(){const i=ze.loginState();if(!i.ready||!it().tut)return!1;const e=pp.map((t,n)=>`<div class="ld${n<i.day?" got":n===i.day?" now":""}"><small>${L("Gün","Day")} ${n+1}</small><span>${t.card?"🃏":t.chest?Cr(Tn[t.chest].c):Rn.coin()}</span><b>${t.card?L("Kart","Card"):t.chest?Pt==="tr"?Tn[t.chest].tr.split(" ")[0]:Tn[t.chest].en.split(" ")[0]:"+"+t.g}</b>${n<i.day?"<i>✓</i>":""}</div>`).join("");return X("askBody").innerHTML=`<div class="login"><h2>${L("Günlük ödül","Daily reward")}</h2><p>${L("Her gün gel, ödüller büyüsün. 7. gün yeni kart!","Come back daily for bigger rewards. Day 7: a new card!")}</p><div class="lgrid">${e}</div><button class="btn gold" id="lgGet">${L("Ödülü al","Claim")}</button></div>`,Je("ask"),ve.play("card"),X("lgGet").onclick=()=>{const t=ze.claimLogin();if(!t){Je("ask",!1);return}ve.play("chest"),setTimeout(()=>ve.play("coin"),300),ws([15,30,15]),X("askBody").innerHTML=`<div class="pop">${t.card?'<div class="bigi">🃏</div>':Cr(t.chest?Tn[t.chest].c:"#ffcf4a",!0)}<h2>+${Dt(t.g)} ${Rn.coin()}</h2><p>${t.chest?L(`${Tn[t.chest].tr} yuvana eklendi.`,`${Tn[t.chest].en} added to your slots.`):t.card?L("Ve yeni bir kart!","And a new card!"):L("Yarın yine gel!","Come back tomorrow!")}</p><button class="btn gold" id="askClose">${t.card?L("Kartı aç","Reveal card"):L("Harika!","Great!")}</button></div>`,X("askClose").onclick=()=>{t.card?Uh(t.card):(Je("ask",!1),Bn())},Bn()},!0}function Bo(i,e){if(!i)return;const t=typeof i=="number"?i:i.g,n=i.card;ve.play("chest"),setTimeout(()=>ve.play("coin"),350),X("askBody").innerHTML=`<div class="pop">${Cr(e,!0)}<h2>+${Dt(t)} ${Rn.coin()}</h2><p>${n?L("Sandıkta bir kart daha var…","There is a card inside…"):L("Altınla kartlarını geliştir!","Upgrade your cards with gold!")}</p><button class="btn gold" id="askClose">${n?L("Kartı aç","Reveal card"):L("Harika!","Great!")}</button></div>`,Je("ask"),X("askClose").onclick=()=>{n?Uh(n):(Je("ask",!1),Bn())},Bn()}function Uh(i){const e=i.type==="merc"?nn[i.id]:On[i.id],t=it().fid,n=i.type==="merc"?Ps("parali",t,it().levels[t].parali,"big",i.id):Ps("spell",t,it().levels[t].spell,"big",void 0,i.id);ve.play(i.isNew?"newCard":"card"),i.isNew&&ws([20,40,60]),X("askBody").innerHTML=`<div class="reveal${e.rar>1?" epic":""}"><div class="rays"></div><div class="flip">${n}</div>
    <h2>${i.isNew?L("YENİ KART!","NEW CARD!"):L("Kopya kart","Duplicate")}</h2><p><b>${We(e.name)}</b>${e.rar>1?` · <b class="rar">${We(sp[2])}</b>`:""}<br>${i.type==="merc"?We(e.ab):e.desc?We(e.desc):""}</p>
    ${i.isNew?"":`<p class="muted">+${i.bonus} ${L("altın","gold")}</p>`}
    <div class="btns">${i.isNew?`<button class="btn gold" id="rvUse">${L("Desteme koy","Put in deck")}</button>`:""}<button class="btn" id="askClose">${L("Tamam","OK")}</button></div></div>`,Je("ask"),X("askClose").onclick=()=>{Je("ask",!1),Bn()},X("rvUse")&&(X("rvUse").onclick=()=>{i.type==="merc"?(ze.setMerc(i.id),Dh()):ze.setSpell(i.id),ve.play("upgrade"),Je("ask",!1),Bn(),mn(L(`${We(e.name)} destende!`,`${We(e.name)} is in your deck!`))})}function ab(){const i=it().quests.list;X("quests").innerHTML=`<h4>${L("Günlük görevler","Daily quests")}</h4>`+i.map((e,t)=>{const n=ze.questInfo(e);return`<div class="q${e.claimed?" cl":""}"><div><span>${Pt==="tr"?n.tr:n.en}</span><div class="pb"><i style="width:${e.have/e.n*100}%"></i></div></div>
    ${e.claimed?'<b class="ok">✓</b>':e.done?`<button class="btn gold sm" data-i="${t}">+${n.gold}</button>`:`<b>${e.have}/${e.n}</b>`}</div>`}).join("");for(const e of X("quests").querySelectorAll("button"))e.onclick=()=>{const t=ze.claimQuest(+e.dataset.i);t&&(ve.play("coin"),mn(`+${t} ${L("altın","gold")}`),Bn())}}function Tp(i=!1){const e=ze.board(),t=e.find(r=>r.me),n=i?e:e.filter(r=>r.rank<=3||Math.abs(r.rank-t.rank)<=1),s=n.map((r,a)=>`${a&&r.rank-n[a-1].rank>1?'<div class="gap">⋯</div>':""}<div class="br${r.me?" me":""}"><b>${r.rank}</b><i style="background:${dt[r.fid].css}"></i><span>${r.name}</span><em>${os}${Dt(r.tr)}</em></div>`).join("");if(i){X("askBody").innerHTML=`<h2>${L("Sıralama","Leaderboard")}</h2><div class="board full">${s}</div><button class="btn" id="askClose">${L("Kapat","Close")}</button>`,Je("ask"),X("askClose").onclick=()=>Je("ask",!1);return}X("board").innerHTML=`<h4>${L("Sıralama","Leaderboard")} <button class="lnk" id="boardAll">${L("Tümü","All")} ›</button></h4><div class="board">${s}</div>`,X("boardAll").onclick=()=>Tp(!0)}setInterval(()=>{Cn==="home"&&!X("home").classList.contains("off")&&Nh()},1e3);function Ep(){const i=ve.set;X("askBody").innerHTML=`<h2>${L("Ayarlar","Settings")}</h2>
    <label class="sl">${L("Efektler","Effects")}<input type="range" id="sSfx" min="0" max="1" step="0.05" value="${i.sfx}"></label>
    <label class="sl">${L("Müzik","Music")}<input type="range" id="sMus" min="0" max="1" step="0.05" value="${i.music}"></label>
    <label class="sl">${L("Komutan adı","Commander name")}<input type="text" id="sName" maxlength="16" value="${it().name.replace(/"/g,"")}"></label>
    <div class="sl">${L("Grafik kalitesi","Graphics quality")}<div class="gfx">${["low","med","high"].map(e=>`<button data-g="${e}" class="${e===gi?"on":""}">${{low:L("Düşük","Low"),med:L("Orta","Medium"),high:L("Yüksek","High")}[e]}</button>`).join("")}</div></div>
    <div class="btns"><button class="btn" id="sTut">${L("Eğitimi tekrar oyna","Replay tutorial")}</button><button class="btn gold" id="askClose">${L("Tamam","Done")}</button></div>
    <p class="muted">${L("Karakter modelleri: KayKit (CC0). Sesler ve müzik oyun içinde üretilir.","Character models: KayKit (CC0). Sound and music are generated in-game.")}</p>`,Je("ask"),X("sSfx").oninput=e=>{i.sfx=+e.target.value,ve.save(),ve.play("click")},X("sMus").oninput=e=>{i.music=+e.target.value,ve.save()},X("sName").onchange=e=>{const t=e.target.value.trim().slice(0,16);t&&(it().name=t,ze.save(),Bn())},X("sTut").onclick=()=>{it().tut=!1,ze.save(),Je("ask",!1),kh()};for(const e of X("askBody").querySelectorAll(".gfx button"))e.onclick=()=>{try{localStorage.setItem("rl_gfx",e.dataset.g)}catch{}e.dataset.g!==gi&&location.reload()};X("askClose").onclick=()=>Je("ask",!1)}X("setBtn").onclick=Ep;X("playBtn").onclick=()=>kh();function kh(){ve.unlock(),ve.play("click");const i=!it().tut,e={};for(const s of[...ss,"fort"])e[s]=1;En=i?{name:L("Eğitmen Bora","Trainer Bora"),fid:it().fid==="kok"?"demir":"kok",trophies:0,levels:e,ai:1}:ze.opponent(),Je("home",!1);const t=dt[it().fid],n=dt[En.fid];X("vs").innerHTML=`<div class="vsc me" style="--c:#3aa6ff"><img src="${Fo(Hi())}"><b>${it().name}</b><span>${We(t.name)}</span><em>${os}${Dt(it().trophies)}</em></div>
    <div class="vsx">VS</div><div class="vsc foe" style="--c:#ff4a4a"><img src="${Fo(En.merc||Object.keys(nn).find(s=>nn[s].home===En.fid))}"><b>${En.name}</b><span>${We(n.name)}</span><em>${os}${Dt(En.trophies)}</em></div>
    <p class="vst">${i?L("Eğitim maçı","Training match"):`${Pt==="tr"?ls[ze.league()].tr:ls[ze.league()].en}`}</p>`,Je("vs"),ve.play("horn",null,.6),setTimeout(()=>ob(i),2300)}function ob(i){Je("vs",!1);for(const n of Ts)Nt.remove(n.group);Ts=[];for(const n of ai)Nt.remove(n.root);ai=[],Ft.clearViewOffset(),Ft.fov=38,Se==null||Se.dispose(),$n.n=0,Se=new fp(Nt,qt,{me:{fid:it().fid,levels:it().levels[it().fid],merc:i?null:Hi(),spell:i?null:Ls()},foe:{fid:En.fid,levels:En.levels,merc:En.merc,spell:En.spell},tutorial:i,paused:!0,foeActive:!i}),Lh=new dp(Se,1,En.ai),Cn="battle",As&&(As.uniforms.uSat.value=1.12,As.uniforms.uCon.value=1.06,as.threshold=.88,as.strength=.42),Lt=null,rr=null,i?vb():Wh(),lb(),Je("hud"),vp(),ve.music("battle");let e=3;Rs("3","cnt"),ve.play("tick");const t=setInterval(()=>{if(e--,e>0){Rs(String(e),"cnt"),ve.play("tick");return}clearInterval(t),Se.opts.paused=!1,Rs(L("SAVAŞ!","FIGHT!"),"go",i?"":L("Kartı sürükle, mavi alana bırak","Drag a card onto the blue zone")),ve.play("horn"),!i&&it().played<3&&Vh(!0)},800)}function lb(){const i=dt[it().fid],e=dt[En.fid];X("meName").textContent=it().name,X("foeName").textContent=En.name,X("meFac").textContent=We(i.name),X("foeFac").textContent=We(e.name),X("cards").innerHTML=ss.map(t=>Ps(t,it().fid,it().levels[it().fid][t],"",Se.mercs[0],Se.spellIds[0])).join("");for(const t of X("cards").children)t.addEventListener("pointerdown",n=>ub(n,t.dataset.k));X("ticks").innerHTML="<i></i>".repeat(Kt.eMax-1),X("timer").classList.toggle("off",!!Se.opts.tutorial)}let $f=-1,Yl=0;function cb(i){const e=Se,t=e.energy[0];X("efill").style.width=t/Kt.eMax*100+"%",X("enum").textContent=Math.floor(t);for(const u of X("cards").children){const f=u.dataset.k,d=f==="spell"?zi:Qe[f].cost;u.classList.toggle("no",t<d),u.style.setProperty("--p",Math.max(0,1-t/d)),u.classList.toggle("sel",Lt===f)}const n=e.forts[0],s=e.forts[1];X("meHp").style.width=n.hp/n.maxHp*100+"%",X("foeHp").style.width=s.hp/s.maxHp*100+"%",X("meHpN").textContent=Dt(n.hp),X("foeHpN").textContent=Dt(s.hp);const r=e.overtime||e.time<60;X("timer").innerHTML=`<b>${oa(e.time)}</b>${e.overtime?`<small>${L("UZATMA","OVERTIME")}</small>`:r?`<small>×2 ${L("enerji","energy")}</small>`:""}`,X("timer").classList.toggle("hot",e.time<30&&!e.opts.tutorial);const a=Math.ceil(e.time);!e.opts.tutorial&&!e.over&&!e.opts.paused&&a!==$f&&($f=a,a<=10&&a>0&&ve.play("tick"),a===60&&!e.overtime&&(Rs(L("SON DAKİKA","FINAL MINUTE"),"warn",L("Enerji iki kat hızlı!","Energy flows twice as fast!")),ve.play("horn",null,.7)));const o=e.riftOwner,l=e.surge[0],c=e.surgeT[0],h=e.surgeT[1];if(X("rift").className=o===0?"mine":o===1?"foe":"",X("rift").innerHTML=`${Rn.rift()}<span>${c>0?`${L("ÇAĞ DALGASI","ERA SURGE")} ${Math.ceil(c)}s`:h>0?`${L("Düşman dalgası!","Enemy surge!")} ${Math.ceil(h)}s`:o===0?L("Kırık senin","Rift is yours"):o===1?L("Kırık düşmanda","Enemy holds the Rift"):L("Kırık’ı ele geçir","Capture the Rift")}</span><div class="pb"><i style="width:${(c>0?c/Kt.surgeTime:l)*100}%"></i></div>`,Yl-=i,Yl<=0){Yl=.05;const[u,f]=Pr(n.pos,9.6),[d,g]=Pr(s.pos,7.5);X("lab0").style.transform=`translate(${u}px,${f}px)`,X("lab1").style.transform=`translate(${d}px,${g}px)`}}let Lt=null,di=null;const qf=new Vy,hb=new Ji(new T(0,1,0),0),Yf=new T,Kf=new ie,Kn=new pn;Nt.add(Kn);Kn.visible=!1;const Fh=new Pe(new Mr(.9,1,64).rotateX(-Math.PI/2),new Ot({color:8376575,transparent:!0,opacity:.9,depthWrite:!1,fog:!1})),Oh=new Pe(new ba(1,48).rotateX(-Math.PI/2),new Ot({color:3843839,transparent:!0,opacity:.22,depthWrite:!1,fog:!1}));Fh.position.y=Oh.position.y=.12;Kn.add(Fh,Oh);const Bh=(i,e)=>new Ot({color:i,transparent:!0,opacity:e,depthWrite:!1,fog:!1}),zh=new Pe(new zn(28.4,25.2-pi.deployZ).rotateX(-Math.PI/2),Bh(3843839,.16));zh.position.set(0,.09,(25.2+pi.deployZ)/2);const Hh=new Pe(new zn(28.4,25.2+pi.deployZ).rotateX(-Math.PI/2),Bh(16724016,.1));Hh.position.set(0,.09,(-25.2+pi.deployZ)/2);const Gh=new Pe(new zn(28.4,.18).rotateX(-Math.PI/2),Bh(10477823,.9));Gh.position.set(0,.1,pi.deployZ);for(const i of[zh,Hh,Gh])i.visible=!1,i.renderOrder=3,Nt.add(i);function Ap(i,e){return Kf.set(i/innerWidth*2-1,-(e/innerHeight)*2+1),qf.setFromCamera(Kf,Ft),qf.ray.intersectPlane(hb,Yf)?Yf:null}function Zc(i){return i<X("hbot").getBoundingClientRect().top-4&&i>X("htop").getBoundingClientRect().bottom}function ub(i,e){if(!Se||Se.over||Se.opts.paused)return;i.preventDefault(),ve.unlock();const t=e==="spell"?zi:Qe[e].cost;if(Se.energy[0]<t){ve.play("error");const n=X("cards").querySelector(`[data-k="${e}"]`);n.classList.remove("shk"),n.offsetWidth,n.classList.add("shk"),mn(L(`${t} enerji gerekli`,`Needs ${t} energy`),!0)}Lt=e,di={id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1},ve.play("card"),Aa(!0)}function Aa(i){const e=Lt==="spell";zh.visible=Gh.visible=i&&!e,Hh.visible=i&&!e}function Rp(i,e){if(!Lt||!Zc(e)){Kn.visible=!1;return}const t=Ap(i,e);if(!t){Kn.visible=!1;return}const n=Se.clampDeploy(0,t.x,t.z,Lt),s=Lt==="spell"?On[Se.spellIds[0]].radius:Lt==="parali"||Lt==="sok"?1.4:1.8;Kn.position.set(n.x,0,n.z),Kn.scale.setScalar(s),Kn.visible=!0;const r=Se.energy[0]>=(Lt==="spell"?zi:Qe[Lt].cost);Fh.material.color.set(r?Lt==="spell"?16765562:8376575:16736352),Oh.material.color.set(r?Lt==="spell"?16751168:3843839:16724016)}function jf(i,e){const t=Ap(i,e);if(!t||!Lt)return!1;if(!Se.canDeploy(0,Lt))return ve.play("error"),mn(L("Enerji dolmasını bekle","Wait for energy"),!0),!1;const n=Lt,s=Se.deploy(0,n,t.x,t.z);return s&&(Lt=null,Aa(!1),Kn.visible=!1,Vh(!1),Ip("deploy",n),ws(12)),s}addEventListener("pointermove",i=>{Cn==="battle"&&(di&&i.pointerId===di.id&&Math.hypot(i.clientX-di.x,i.clientY-di.y)>12&&(di.moved=!0),Lt&&Rp(i.clientX,i.clientY))});addEventListener("pointerup",i=>{if(!(Cn!=="battle"||!Se)){if(di&&i.pointerId===di.id){const e=di;di=null,e.moved&&Zc(i.clientY)?jf(i.clientX,i.clientY):e.moved,!Yc&&Lt?Rp(i.clientX,i.clientY):Yc&&(Kn.visible=!1);return}Lt&&i.target===an.domElement&&Zc(i.clientY)&&jf(i.clientX,i.clientY)}});addEventListener("keydown",i=>{if(Cn!=="battle")return;const e="12345".indexOf(i.key);e>=0&&(Lt=ss[e],ve.play("card"),Aa(!0)),i.key==="Escape"&&(Lt=null,Aa(!1),Kn.visible=!1)});function Vh(i){X("hint").classList.toggle("off",!i)}const ha=[],ua=[],fb=new ut(1,1,1,24,1,!0).translate(0,.5,0);function Cp(i,e,t,n=1.3,s=9){const r=new Pe(fb,new Ot({color:t,transparent:!0,opacity:.8,blending:Fn,depthWrite:!1,side:yn,fog:!1}));r.position.set(i,0,e),r.scale.set(n,s,n),Nt.add(r),ua.push({m:r,t:0,r:n})}let rr=null;function Kl(i,e,t){const n=[];for(let r=0;r<=10;r++){const a=r/10,o=i.clone().lerp(e,a);r&&r<10&&(o.x+=(Math.random()-.5)*1.2,o.z+=(Math.random()-.5)*1.2,o.y+=(Math.random()-.5)*.6),n.push(o)}const s=new $o(new Ut().setFromPoints(n),new vh({color:t,transparent:!0,blending:Fn,fog:!1,depthWrite:!1}));Nt.add(s),ha.push({m:s,t:0})}let Jc=[0,0],jl=0,Qc=0;const ys={n:0,t:0},db=[[3,["ÜÇLÜ!","TRIPLE!"]],[5,["KATLİAM!","RAMPAGE!"]],[8,["DURDURULAMAZ!","UNSTOPPABLE!"]],[12,["EFSANE!","LEGENDARY!"]]];function vo(i,e=.35,t=260){const n=document.createElement("div");n.className="sflash",n.style.background=i,n.style.opacity=e,document.body.appendChild(n),n.animate([{opacity:e},{opacity:0}],{duration:t,easing:"ease-out"}).onfinish=()=>n.remove()}const pb={arrows:"arrows",acid:"acid",laser:"orbital",boulder:"boulder",freeze:"freeze",heal:"heal",chain:"chain"};function mb(){for(const{type:i,data:e}of Se.events)switch(i){case"deploy":Cp(e.x,e.z,e.team===0?8374527:16743018,e.key==="parali"||e.key==="sok"?1.5:1.9),ve.play(e.key==="parali"||e.key==="sok"?"deployBig":"deploy",e,e.team===0?1:.8),e.key==="parali"&&(jt=Math.max(jt,.35),qt.ring({x:e.x,y:.1,z:e.z},e.team===0?16765562:16743018,4.5,.6),ii({x:e.x,z:e.z},We(nn[Se.mercs[e.team]].name).toUpperCase(),e.team===0?"merc":"foe",3.2)),e.team===1&&ii({x:e.x,z:e.z},"!","foe",1.5);break;case"spell":ve.play(pb[e.kind]||"boulder",e,1),e.team===1&&ii({x:e.x,z:e.z},L("BÜYÜ!","SPELL!"),"foe",2);break;case"spellHit":e.kind==="boulder"||e.kind==="laser"?(jt=Math.max(jt,.6),ve.play("fortHit",e,1.2,.7),vo(e.kind==="laser"?"#bfeaff":"#ffd8a0",.28),ws(25)):e.kind==="freeze"?(jt=Math.max(jt,.3),vo("#cfefff",.32,380)):e.kind==="chain"&&(jt=Math.max(jt,.35),vo("#d8ccff",.3,200),e.n>=4&&e.team===0&&ii(e,`${e.n}× ${L("ZİNCİR!","CHAIN!")}`,"merc",3));break;case"chain":for(let t=1;t<e.pts.length;t++){const n=e.pts[t-1],s=e.pts[t];setTimeout(()=>{Kl(n,s,14208255),Kl(n,s,9071871)},(t-1)*55)}break;case"heal":e.n>=25&&ii(e.pos,"+"+e.n,"heal",2.6);break;case"swing":ve.play(e.snd,e.pos,.7);break;case"hit":e.snd&&ve.play(e.snd,e.pos,e.heavy?1.1:.8),e.heavy&&(jt=Math.max(jt,.05));break;case"death":if(ve.play(e.snd,e.pos,.8),e.team===1){ys.n=ys.t>0?ys.n+1:1,ys.t=1.6;const t=db.find(([n])=>n===ys.n);t&&(ve.play("multi"),ws([15,25,35]),ii(e.pos,We(t[1]),"streak",3.4),ys.n>=5&&(vo("#ffd35a",.18),jt=Math.max(jt,.3)))}break;case"charge":ve.play("punchMetal",e.pos,1),ii(e.pos,L("HÜCUM!","CHARGE!"),"gold");break;case"counter":Qc<=0&&(Qc=.5,ii(e,L("ETKİLİ!","EFFECTIVE!"),"gold",2.6));break;case"fortShot":ve.play("fortShot",e.pos,.9);break;case"fortHit":Jc[e.team]+=1;break;case"fortDown":ve.play("fortDown"),jt=1.4,rr={pos:e.pos.clone(),t:0},ws([60,40,90]),Rs(e.team===1?L("KALE YIKILDI!","FORT DESTROYED!"):L("KALEN DÜŞTÜ","YOUR FORT FELL"),e.team===1?"go":"bad");break;case"rift":e===0?(ve.play("riftGain"),ii({x:0,z:0},L("KIRIK SENİN!","RIFT TAKEN!"),"mine",5),Ip("rift")):e===1&&(ve.play("riftLoss"),ii({x:0,z:0},L("KIRIK KAYBEDİLDİ","RIFT LOST"),"foe",5));break;case"surge":ve.play("surge"),e===0&&ws(30),jt=Math.max(jt,.4),qt.ring({x:0,y:0,z:0},e===0?8374527:16743018,14,.9),Rs(e===0?L("ÇAĞ DALGASI!","ERA SURGE!"):L("DÜŞMAN DALGASI!","ENEMY SURGE!"),e===0?"go":"bad",e===0?L("Askerlerin %30 güçlü, Kırık yıldırım atıyor","Your troops hit 30% harder, the Rift strikes foes"):L("Kırık’ı geri al!","Retake the Rift!"));break;case"strike":Kl(e.from,e.to,e.team===0?12577023:16756896),ve.play("zapHit",e.to,1.4),ve.play("laser",e.to,.6,.6);break;case"overtime":Rs(L("UZATMA!","OVERTIME!"),"warn",L("İlk kale hasarı kazanır","Next fort damage decides")),ve.play("horn");break;case"over":xb(e);break}Se.events.length=0}function gb(i){if(jl-=i,Qc-=i,ys.t-=i,!(jl>0)){jl=.5;for(const e of[0,1])if(Jc[e]){const t=Se.forts[e];ve.play("fortHit",t.pos,.8),t.model.group.position.x=(Math.random()-.5)*.12,Jc[e]=0}}}const Ir=[{k:"piyade",tr:'Bu senin ordun! <b>Piyade</b> kartını sürükle ve <b class="b">mavi alana</b> bırak.',en:'This is your army! Drag the <b>Infantry</b> card onto the <b class="b">blue zone</b>.',wait:"deploy"},{tr:'Askerlerin <b>kendiliğinden yürür</b> ve <b class="r">kırmızı</b> düşmanlara <b>saldırır</b>. Kırmızı halkalılar düşman!',en:'Your soldiers <b>march on their own</b> and <b>attack</b> the <b class="r">red</b> enemies. Red rings = enemy!',time:6},{k:"nisanci",tr:"Düşman geliyor! <b>Nişancı</b> at: piyadeleri uzaktan vurur. Her kart <b>enerji</b> harcar, enerji kendiliğinden dolar.",en:"Enemies incoming! Drop <b>Ranged</b>: they shoot infantry from afar. Cards cost <b>energy</b>, which refills by itself.",wait:"deploy"},{tr:"Ortadaki <b>Kırık</b>’ı tut: dolunca <b>Çağ Dalgası</b> başlar, askerlerin güçlenir!",en:"Hold the <b>Rift</b> in the middle: when it fills, an <b>Era Surge</b> powers up your troops!",wait:"rift",time:16},{k:"spell",tr:"<b>Büyü kartı</b> her yere atılır. Düşman kümesinin üstüne bırak!",en:"The <b>spell card</b> can go anywhere. Drop it on a group of enemies!",wait:"spell",time:18},{tr:'<b class="r">Kırmızı kaleyi</b> yık ve kazan! Kartları karıştır: Piyade › Akıncı › Nişancı › Piyade.',en:'Destroy the <b class="r">red fort</b> to win! Mix cards: Infantry › Shock › Ranged › Infantry.',time:7}];let Zt=null;function vb(){Zt={i:-1,t:0},hr()}function Wh(){Zt=null,X("tip").classList.add("off"),X("hand").classList.add("off");for(const i of X("cards").children)i.classList.remove("hl")}function hr(){if(!Zt)return;Zt.i++,Zt.t=0;const i=Ir[Zt.i];if(!i)return Wh();Zt.i===1&&Se&&(Se.opts.foeActive=!0,Se.energy[1]=6),Zt.i===2&&Se&&(Se.energy[0]=Math.max(Se.energy[0],4)),Zt.i===4&&Se&&(Se.energy[0]=Math.max(Se.energy[0],5)),X("tip").innerHTML=`<span class="st">${Zt.i+1}/${Ir.length}</span>${Pt==="tr"?i.tr:i.en}`,X("tip").classList.remove("off"),ve.play("click"),setTimeout(()=>{for(const e of X("cards").children)e.classList.toggle("hl",e.dataset.k===i.k);Pp(i.k)},30)}function Pp(i){const e=X("hand");if(!i)return e.classList.add("off");const t=X("cards").querySelector(`[data-k="${i}"]`);if(!t)return;const n=t.getBoundingClientRect(),[s,r]=Pr({x:0,z:12});e.style.left=n.left+n.width/2+"px",e.style.top=n.top+n.height*.4+"px",e.style.setProperty("--dx",s-(n.left+n.width/2)+"px"),e.style.setProperty("--dy",r-(n.top+n.height*.4)+"px"),e.classList.remove("off")}function Ip(i,e){if(!Zt)return;const t=Ir[Zt.i];t&&(t.wait==="deploy"&&i==="deploy"&&(!t.k||e===t.k)||t.wait===i||i==="deploy"&&e==="spell"&&t.wait==="spell")&&hr()}function _b(i){if(!Zt)return;const e=Ir[Zt.i];e&&(Zt.t+=i,e.wait==="deploy"&&e.k&&Se.energy[0]<Qe[e.k].cost&&(Se.energy[0]=Math.min(Kt.eMax,Se.energy[0]+i*2)),e.time&&Zt.t>e.time&&hr())}function xb(i){Lt=null,Aa(!1),Kn.visible=!1,Vh(!1),Wh();const e=i.winner===0,t=i.winner===-1;setTimeout(()=>{ve.stinger(e?"victory":"defeat");const n=Se.stats[0];n.fortKill=i.why==="fort"&&e;const s=!it().tut;it().tut=!0;const r=ze.result(e,t,n,En),a=t?L("BERABERE","DRAW"):e?L("ZAFER!","VICTORY!"):L("YENİLGİ","DEFEAT"),o=i.why==="fort"?e?L("Düşman kalesi yıkıldı","Enemy fort destroyed"):L("Kalen yıkıldı","Your fort was destroyed"):i.why==="surrender"?L("Teslim oldun","You surrendered"):L("Süre doldu: kalesi daha sağlam olan kazanır","Time up: the healthier fort wins"),l=r.chest?Tn[r.chest]:null;X("resBody").innerHTML=`<div class="rt ${e?"w":t?"":"l"}">${a}</div><p class="why">${o}</p>
      <div class="rgain"><div class="rtro">${os}<b id="rTro">${r.dt>=0?"+":""}${r.dt}</b></div><div class="rgold">${Rn.coin()}<b id="rGold">+${r.gold}</b></div>
      ${l?`<div class="rch" style="--c:${l.c}">${Cr(l.c)}<small>${Pt==="tr"?l.tr:l.en}</small></div>`:r.chestFull?`<div class="rch"><small>${L("Sandık yuvaları dolu!","Chest slots full!")}</small></div>`:""}</div>
      ${r.first?`<div class="promo fw">⭐ ${L("Günün ilk zaferi","First win of the day")}: <b>+${r.first}</b> ${Rn.coin()}</div>`:""}
      ${r.road.map(h=>`<div class="promo rd">${os} ${L("Kupa yolu","Trophy road")} ${Dt(h.at)}: <b>${h.card?L("Yeni kart!","New card!"):h.chest?Pt==="tr"?Tn[h.chest].tr:Tn[h.chest].en:"+"+Dt(h.g)+" "+Rn.coin()}</b></div>`).join("")}
      ${r.promoted?`<div class="promo">⬆ ${L("Yeni lig","New league")}: <b>${Pt==="tr"?ls[ze.league()].tr:ls[ze.league()].en}</b></div>`:""}
      <div class="rst"><span>${L("Yenilen asker","Kills")}<b>${n.kills}</b></span><span>${L("Oynanan kart","Cards played")}<b>${n.deployed+n.spells}</b></span><span>${L("Kırık süresi","Rift time")}<b>${Math.round(n.rift)}s</b></span><span>${L("Kale hasarı","Fort damage")}<b>${Dt(n.fortDmg)}</b></span></div>
      <div class="btns" id="resBtns"></div>`;const c=X("resBtns");e&&sr.left("double")>0&&c.insertAdjacentHTML("beforeend",`<button class="btn gold" id="adDouble">📺 ${L("Altını 2 katına çıkar","Double the gold")} <small>+${r.gold}</small></button>`),!e&&!t&&r.dt<0&&sr.left("shield")>0&&c.insertAdjacentHTML("beforeend",`<button class="btn gold" id="adShield">📺 ${L("Kupalarını koru","Keep your trophies")} <small>${-r.dt}</small></button>`),c.insertAdjacentHTML("beforeend",`<button class="btn" id="resGo">${L("Devam","Continue")}</button>`),X("adDouble")&&(X("adDouble").onclick=async()=>{await sr.reward("double",mn)&&(ze.addGold(r.gold),X("rGold").textContent="+"+r.gold*2,ve.play("coin"),X("adDouble").remove())}),X("adShield")&&(X("adShield").onclick=async()=>{await sr.reward("shield",mn)&&(ze.undoLoss(r.dt),X("rTro").textContent="±0",ve.play("coin"),X("adShield").remove())}),X("resGo").onclick=()=>{ve.play("click"),Je("res",!1),Se==null||Se.dispose(),Se=null,Lh=null,s&&mn(L("Tebrikler! Artık kupa ligindesin.","Well done! You are now in the trophy league.")),Mp();const h=r.road.find(u=>u.card);h&&setTimeout(()=>Uh(h.card),400)},Je("res"),Je("hud",!1)},2600)}X("pauseBtn").onclick=()=>{!Se||Se.over||(Se.opts.paused=!0,Zo=!0,Je("pause"),ve.play("click"))};X("resumeBtn").onclick=()=>{Zo=!1,Se.opts.paused=!1,Je("pause",!1)};X("quitBtn").onclick=()=>{Zo=!1,Se.opts.paused=!1,Je("pause",!1),Se.finish(1,"surrender")};X("pSet").onclick=()=>Ep();let Zo=!1;const yb=new np,$n={t:0,n:0,black:0,px:new Uint8Array(4)};function Mb(){const i=performance.now();if($n.n>=20||i-$n.t<1500||Cn==="loading")return;$n.t=i,$n.n++;const e=an.getContext(),t=e.drawingBufferWidth,n=e.drawingBufferHeight;let s=0,r=0;for(let a=1;a<=3;a++)for(let o=1;o<=4;o++)e.readPixels(Math.floor(t*a/4),Math.floor(n*(.25+o*.1)),1,1,e.RGBA,e.UNSIGNED_BYTE,$n.px),r++,$n.px[0]+$n.px[1]+$n.px[2]<6&&s++;if($n.black=s>=r-1?$n.black+1:0,$n.black>=2){dn=null,document.documentElement.classList.remove("post");try{localStorage.setItem("rl_gfx","low")}catch{}mn(L("Görüntü sorunu algılandı; grafik kalitesi Düşük’e alındı.","Display issue detected; graphics set to Low."))}}const zo=an.getPixelRatio(),Zf=Math.min(zo,1),Gt={last:0,sum:0,n:0,t:0,good:0,slowAtMin:0,pr:zo};function Jf(i){Gt.pr=i,an.setPixelRatio(i),dn==null||dn.setPixelRatio(i),qt.setScale(an,Ft)}function bb(i){const e=i-Gt.last;if(Gt.last=i,document.hidden||Cn==="loading"||e>100||e<=0||(Gt.sum+=e,Gt.n++,Gt.t+=e,Gt.t<2e3))return;const t=Gt.sum/Gt.n;Gt.sum=Gt.n=Gt.t=0,t>25?(Gt.good=0,Gt.pr>Zf+.01?Jf(Math.max(Zf,+(Gt.pr*.85).toFixed(2))):as&&as.enabled&&++Gt.slowAtMin>=2&&(as.enabled=!1)):t<17.5?++Gt.good>=3&&Gt.pr<zo-.01&&(Gt.good=0,Jf(Math.min(zo,+(Gt.pr+.1).toFixed(2)))):Gt.good=0}let Sb=0;function Lp(i=0){var t;if(requestAnimationFrame(Lp),bb(i),Cn==="home"&&X("home").scrollTop>innerHeight*.55&&(Sb^=1))return;let e=Math.min(.05,yb.getDelta());if(ta+=e,Cn==="battle"&&Se){if(Zo||(Lh.update(e),_b(e),Se.update(e,Ft),mb(),gb(e)),Se){cb(e);let n=0;for(const c of Se.units)c.alive&&c.target&&n++;ve.setIntensity(Math.min(1,n/10+(Se.surgeT[0]>0||Se.surgeT[1]>0?.3:0)+(Se.time<30?.3:0))),Pf(Wf,ta,Se.riftOwner,-Se.riftK,0,Se.surgeT[0]>0||Se.surgeT[1]>0),jt=Math.max(0,jt-e*2.2);const s=jt*jt*.9;let r=xs.x,a=xs.y,o=xs.z,l=aa;if(rr){rr.t+=e;const c=1-Math.pow(1-Math.min(1,rr.t/1.8),3),h=rr.pos,u=h.z>0?1:-1;r=un.lerp(xs.x,h.x+6,c),a=un.lerp(xs.y,13,c),o=un.lerp(xs.z,h.z+17*(u>0?1:.9),c),l=la.set(un.lerp(aa.x,h.x,c),un.lerp(aa.y,2,c),un.lerp(aa.z,h.z,c)).clone()}Ft.position.set(r+(Math.random()-.5)*s,a+(Math.random()-.5)*s,o+(Math.random()-.5)*s),Ft.lookAt(l),Zt&&((t=Ir[Zt.i])!=null&&t.k)&&Pp(Ir[Zt.i].k)}}else{Pf(Wf,ta,-1,0,0,!1),QM(e),As&&(As.uniforms.uSat.value=1.28,As.uniforms.uCon.value=1.1,as.threshold=.97,as.strength=.3);const n=Math.sin(ta*.22)*1.1,s=innerHeight>innerWidth;Ft.fov=s?40:34,Ft.updateProjectionMatrix(),Ft.position.set(n,3.1+Math.sin(ta*.31)*.15,s?21:19),Ft.lookAt(n*.25,1.9,5),Ft.setViewOffset(innerWidth,innerHeight,0,innerHeight*.2,innerWidth,innerHeight),Nt.fog.near=70,Nt.fog.far=190;for(const r of Ts)for(const a of r.fires)Math.random()<.4&&qt.fire(r.worldPt(a),1,.55,1.4)}for(const n of ua){n.t+=e;const s=n.t/.6;n.m.material.opacity=Math.max(0,.85*(1-s)),n.m.scale.x=n.m.scale.z=n.r*(1-s*.7),s>=1&&(Nt.remove(n.m),n.m.material.dispose(),n.dead=!0)}for(let n=ua.length-1;n>=0;n--)ua[n].dead&&ua.splice(n,1);for(const n of ha)n.t+=e,n.m.material.opacity=Math.max(0,1-n.t/.25),n.t>.25&&(Nt.remove(n.m),n.m.geometry.dispose(),n.dead=!0);for(let n=ha.length-1;n>=0;n--)ha[n].dead&&ha.splice(n,1);qt.update(e),ve.listener(0,8,1,0,60),dn?(dn.render(),Mb()):an.render(Nt,Ft)}Lp();YM().catch(i=>{console.error(i),X("loadTxt").textContent="Hata: "+i.message});window.__rl={Battle:fp,Foe:dp,scene:Nt,fx:qt,get battle(){return Se},Meta:ze,camera:Ft,startMatch:kh,get state(){return Cn},tutNext:hr,toScreen:Pr};
